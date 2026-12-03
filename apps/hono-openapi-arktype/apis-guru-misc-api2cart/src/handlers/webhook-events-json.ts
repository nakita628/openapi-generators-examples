import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import { type } from 'arktype'

export const webhookEventsJsonHandler = new Hono().get(
  '/webhook.events.json',
  describeRoute({
    description: 'List all Webhooks that are available on this store.',
    operationId: 'WebhookEvents',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              type({
                'result?': type({
                  'events?': type(
                    type({ 'action?': 'string', 'entity?': 'string', 'webhook_name?': 'string' }),
                  ).array(),
                }),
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
  (c) => { throw new Error('Not implemented') },
)
