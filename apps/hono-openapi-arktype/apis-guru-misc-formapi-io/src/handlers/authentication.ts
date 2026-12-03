import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import { type } from 'arktype'
import { AuthenticationErrorSchema } from '../components'

export const authenticationHandler = new Hono().get(
  '/authentication',
  describeRoute({
    operationId: 'testAuthentication',
    responses: {
      '200': {
        content: {
          'application/json': {
            examples: { response: { value: { status: 'success' } } },
            schema: resolver(type({ status: "'success'" })),
          },
        },
        description: 'authentication succeeded',
      },
      '401': {
        content: {
          'application/json': {
            examples: { response: { value: { error: 'Unauthorized' } } },
            schema: resolver(AuthenticationErrorSchema),
          },
        },
        description: 'authentication failed',
      },
    },
    security: [{ api_token_basic: [] }],
    summary: 'Test Authentication',
    tags: ['PDF'],
  }),
  (c) => { throw new Error('Not implemented') },
)
