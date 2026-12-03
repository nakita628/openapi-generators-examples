import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'

export const orderUpdateJsonHandler = new Hono().put(
  '/order.update.json',
  describeRoute({
    description: 'Update existing order.',
    operationId: 'OrderUpdate',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              v.partial(
                v.object({
                  result: v.partial(v.object({ updated_items: v.pipe(v.number(), v.integer()) })),
                  return_code: v.pipe(v.number(), v.integer()),
                  return_message: v.string(),
                }),
              ),
            ),
          },
        },
        description: 'successful operation',
      },
    },
    security: [{ api_key: [], store_key: [] }],
    tags: ['order'],
  }),
  validator(
    'query',
    v.object({
      order_id: v.string(),
      store_id: v.optional(v.string()),
      order_status: v.optional(v.string()),
      comment: v.optional(v.string()),
      admin_comment: v.optional(v.string()),
      admin_private_comment: v.optional(v.string()),
      date_modified: v.optional(v.string()),
      date_finished: v.optional(v.string()),
      financial_status: v.optional(v.string()),
      fulfillment_status: v.optional(v.string()),
      order_payment_method: v.optional(v.string()),
      send_notifications: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        'false',
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
