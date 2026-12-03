import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { ApiErrorSchema, TokenSchema, UserCredentialSchema } from '../components'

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
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(TokenSchema)) },
            expiry: { examples: { response: { value: 1509332642427 } } },
            token: { examples: { response: { value: '1rT7tm4riiACSfxrO2BvkA==' } } },
          },
          description: 'Success',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Bad Request',
        },
        '401': { description: 'Unauthorized' },
        '500': { description: 'Internal Error' },
      },
      summary: 'Create an auth token',
      tags: ['Authentication'],
    }),
    validator('json', Schema.toStandardSchemaV1(UserCredentialSchema)),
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
