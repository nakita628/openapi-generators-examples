import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'

export const webhookDeleteJsonHandler = new Hono().delete(
  '/webhook.delete.json',
  describeRoute({
    description: 'Delete registered webhook on the store.',
    operationId: 'WebhookDelete',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              type({
                'result?': type({ 'deleted?': 'string' }),
                'return_code?': 'number.integer',
                'return_message?': 'string',
              }),
            ),
          },
        },
        description: 'successful operation',
      },
    },
    security: [{ api_key: [], store_key: [] }],
    tags: ['webhook'],
  }),
  validator('query', type({ id: 'string' })),
  (c) => { throw new Error('Not implemented') },
)
