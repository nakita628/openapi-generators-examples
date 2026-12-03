import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  JwtTokenResponse,
  BadRequestResponse,
  UnauthorizedResponse,
  MethodNotAllowedResponse,
  InternalErrorResponse,
  ApiDisabledResponse,
  HttpsRequiredResponse,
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

export const authorizeTokenHandler = new Hono().post(
  '/authorizeToken',
  describeRoute({
    operationId: 'authorizeToken',
    summary: 'Get a JWT from a Personal Access Token (OAuth2/SSO users)',
    security: [],
    responses: {
      '200': JwtTokenResponse,
      '400': BadRequestResponse,
      '401': UnauthorizedResponse,
      '403': HttpsRequiredResponse,
      '405': MethodNotAllowedResponse,
      '500': InternalErrorResponse,
      '503': ApiDisabledResponse,
    },
  }),
  validator(
    'json',
    toStandardSchemaV1(
      Type.Object({ login: Type.String(), token: Type.String({ pattern: '^[a-f0-9]{64}$' }) }),
    ),
  ),
  validator(
    'form',
    toStandardSchemaV1(
      Type.Object({ login: Type.String(), token: Type.String({ pattern: '^[a-f0-9]{64}$' }) }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
