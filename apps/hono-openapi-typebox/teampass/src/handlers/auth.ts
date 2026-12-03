import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  UnauthorizedResponse,
  MethodNotAllowedResponse,
  InternalErrorResponse,
  RateLimitedResponse,
} from '../components'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const authHandler = new Hono().post(
  '/auth/logout',
  describeRoute({
    operationId: 'authLogout',
    summary: 'Revoke the current API session',
    description:
      "Flags the api_sessions row matching the token's jti as revoked — the JWT is then rejected on every endpoint until it expires. Legacy tokens without a session row invalidate the user's single legacy API session instead.",
    responses: {
      '200': {
        description: 'Session revoked',
        content: {
          'application/json': {
            schema: resolver(
              toStandardSchemaV1(
                Type.Object({
                  error: Type.Optional(Type.Boolean()),
                  message: Type.Optional(Type.String()),
                }),
              ),
            ),
          },
        },
      },
      '401': UnauthorizedResponse,
      '405': MethodNotAllowedResponse,
      '429': RateLimitedResponse,
      '500': InternalErrorResponse,
    },
  }),
  (c) => { throw new Error('Not implemented') },
)
