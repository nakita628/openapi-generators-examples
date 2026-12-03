import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import { Schema } from 'effect'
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
            schema: resolver(
              Schema.toStandardSchemaV1(Schema.Struct({ status: Schema.Literal('success') })),
            ),
          },
        },
        description: 'authentication succeeded',
      },
      '401': {
        content: {
          'application/json': {
            examples: { response: { value: { error: 'Unauthorized' } } },
            schema: resolver(Schema.toStandardSchemaV1(AuthenticationErrorSchema)),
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
