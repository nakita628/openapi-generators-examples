import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import type { StaticDecode, StaticEncode, TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { ApiErrorSchema, TokenSchema, UserCredentialSchema } from '../components'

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

export const authHandler = new Hono()
  .post(
    '/auth/token',
    describeRoute({
      description:
        '<html><body> vRealize Network Insight supports token based authentication.Tokens are non-modifiable identifiers returned by the system when the user has successfully authenticated using valid credentials. Token expires after expiry time returned in the response. All API requests must provide the auth token in Authorization header in following format.<br> Authorization &#58; NetworkInsight {token} <br> If a token is invalid or expired, 401-Unauthorized error gets returned in the response of the API request. </body></html>',
      operationId: 'create',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(TokenSchema)) },
            expiry: { examples: { response: { value: 1509332642427 } } },
            token: { examples: { response: { value: '1rT7tm4riiACSfxrO2BvkA==' } } },
          },
          description: 'Success',
        },
        '400': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) } },
          description: 'Bad Request',
        },
        '401': { description: 'Unauthorized' },
        '500': { description: 'Internal Error' },
      },
      summary: 'Create an auth token',
      tags: ['Authentication'],
    }),
    validator('json', toStandardSchemaV1(UserCredentialSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/auth/token',
    describeRoute({
      description:
        'Deletes the auth token provided in Authorization header.\nDeleting an expired or invalid token will result in 401 Unauthorized error.',
      operationId: 'delete',
      responses: {
        '204': { description: 'Success' },
        '401': { description: 'Unauthorized' },
        '500': { description: 'Internal Error' },
      },
      security: [{ ApiKeyAuth: [] }],
      summary: 'Delete an auth token.',
      tags: ['Authentication'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
