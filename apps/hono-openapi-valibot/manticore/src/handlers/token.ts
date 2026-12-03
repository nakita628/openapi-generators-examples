import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { ErrorResponseSchema, TokenRequestSchema, TokenResponseSchema } from '../components'

export const tokenHandler = new Hono().post(
  '/token',
  describeRoute({
    summary: 'Create or rotate a bearer token',
    operationId: 'token',
    description:
      'Create or rotate a bearer token for the authenticated HTTP user.\nRequires HTTP Basic authentication with a Manticore user name and password. The endpoint returns the raw token.\nExample:\n\n  ```\n  curl -u admin:password -X POST http://127.0.0.1:9308/token -d "{}"\n  ```\n',
    tags: ['Utils'],
    security: [{ basicAuth: [] }],
    externalDocs: {
      url: 'https://manual.manticoresearch.com/Security/Authentication_and_authorization',
    },
    responses: {
      '200': {
        description: 'Bearer token created or rotated successfully',
        content: {
          'application/json': { schema: resolver(TokenResponseSchema) },
          'text/plain': { schema: resolver(TokenResponseSchema) },
        },
      },
      '401': {
        description: 'Missing or invalid credentials',
        content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
      },
      default: {
        description: 'error',
        content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
      },
    },
  }),
  validator('json', TokenRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
