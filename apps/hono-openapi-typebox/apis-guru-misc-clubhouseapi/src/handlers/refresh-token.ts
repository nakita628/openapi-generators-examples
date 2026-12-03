import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'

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

export const refreshTokenHandler = new Hono().post(
  '/refresh_token',
  describeRoute({
    responses: {
      '200': {
        content: {
          'application/json': {
            examples: {
              validToken: { value: { access: '<access_token>', refresh: '<refresh_token>' } },
            },
          },
        },
        description: 'returns new access and refresh token',
      },
      '401': {
        content: {
          'application/json': {
            examples: {
              invalidToken: {
                value: { code: 'token_not_valid', detail: 'Token is invalid or expired' },
              },
            },
          },
        },
        description: 'invalid refresh token',
      },
    },
    summary: 'gets an access_token from a refresh_token.',
  }),
  validator('json', toStandardSchemaV1(Type.Object({}))),
  (c) => { throw new Error('Not implemented') },
)
