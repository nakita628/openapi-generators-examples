import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { A2CDateTimeSchema } from '../components'

export const accountFailedWebhooksJsonHandler = new Hono().get(
  '/account.failed_webhooks.json',
  describeRoute({
    description: 'List webhooks that was not delivered to the callback.',
    operationId: 'AccountFailedWebhooks',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              type({
                'result?': type({
                  'all_failed_webhook?': 'string',
                  'webhook?': type(
                    type({
                      'entity_id?': 'string',
                      'time?': A2CDateTimeSchema,
                      'webhook_id?': 'number.integer',
                    }),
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
    security: [{ api_key: [] }],
    tags: ['account'],
  }),
  validator(
    'query',
    type({
      'count?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'start?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'ids?': 'string',
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
