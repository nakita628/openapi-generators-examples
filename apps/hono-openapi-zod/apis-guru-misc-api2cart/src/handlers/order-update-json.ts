import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'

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
              z.object({
                result: z.object({ updated_items: z.int().exactOptional() }).exactOptional(),
                return_code: z.int().exactOptional(),
                return_message: z.string().exactOptional(),
              }),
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
    z.object({
      order_id: z.string(),
      store_id: z.string().exactOptional(),
      order_status: z.string().exactOptional(),
      comment: z.string().exactOptional(),
      admin_comment: z.string().exactOptional(),
      admin_private_comment: z.string().exactOptional(),
      date_modified: z.string().exactOptional(),
      date_finished: z.string().exactOptional(),
      financial_status: z.string().exactOptional(),
      fulfillment_status: z.string().exactOptional(),
      order_payment_method: z.string().exactOptional(),
      send_notifications: z.stringbool().default(false).exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
