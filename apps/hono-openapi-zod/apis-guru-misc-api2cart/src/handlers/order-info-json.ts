import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { OrderSchema } from '../components'

export const orderInfoJsonHandler = new Hono().get(
  '/order.info.json',
  describeRoute({
    description: 'Info about a specific order by ID',
    operationId: 'OrderInfo',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              z.object({
                result: OrderSchema.exactOptional(),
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
      order_id: z.string().exactOptional(),
      id: z.string().exactOptional(),
      params: z
        .string()
        .default('order_id,customer,totals,address,items,bundles,status')
        .exactOptional(),
      response_fields: z.string().exactOptional(),
      exclude: z.string().exactOptional(),
      store_id: z.string().exactOptional(),
      enable_cache: z.stringbool().default(false).exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
