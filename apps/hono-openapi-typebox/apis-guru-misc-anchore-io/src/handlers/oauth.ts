import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { ApiErrorResponseSchema, TokenResponseSchema } from '../components'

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

export const oauthHandler = new Hono().post(
  '/oauth/token',
  describeRoute({
    description:
      'Request a jwt token for subsequent operations, this request is authenticated with normal HTTP auth',
    operationId: 'get_oauth_token',
    responses: {
      '200': {
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(TokenResponseSchema)) },
        },
        description: 'Resulting JWT token',
      },
      '500': {
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorResponseSchema)) },
        },
        description: 'Internal error',
      },
    },
  }),
  validator(
    'form',
    toStandardSchemaV1(
      Type.Object({
        client_id: Type.Optional(
          Type.String({
            description: 'The type of client used for the OAuth token',
            default: 'anonymous',
          }),
        ),
        grant_type: Type.Optional(
          Type.String({ description: 'OAuth Grant type for token', default: 'password' }),
        ),
        password: Type.Optional(Type.String({ description: 'Password for corresponding user' })),
        username: Type.Optional(Type.String({ description: 'User to assign OAuth token to' })),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
