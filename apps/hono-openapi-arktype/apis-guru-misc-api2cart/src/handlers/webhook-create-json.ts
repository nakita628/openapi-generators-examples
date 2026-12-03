import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'

export const webhookCreateJsonHandler = new Hono().post(
  '/webhook.create.json',
  describeRoute({
    description: 'Create webhook on the store and subscribe to it.',
    operationId: 'WebhookCreate',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              type({
                'result?': type({ 'id?': 'string' }),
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
  validator(
    'query',
    type({
      entity: 'string',
      action: 'string',
      'callback?': 'string',
      'label?': 'string',
      'fields?': 'string',
      'active?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'store_id?': 'string',
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
