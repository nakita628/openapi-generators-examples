import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { OrderSchema } from '../components'

export const orderFindJsonHandler = new Hono().get(
  '/order.find.json',
  describeRoute({
    deprecated: true,
    description:
      'This method is deprecated and won\'t be supported in the future. Please use "order.list" instead.',
    operationId: 'OrderFind',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              z.object({
                result: z.object({ order: z.array(OrderSchema).exactOptional() }).exactOptional(),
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
      customer_id: z.string().exactOptional(),
      customer_email: z.string().exactOptional(),
      order_status: z.string().exactOptional(),
      start: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .default(0)
        .exactOptional(),
      count: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .default(10)
        .exactOptional(),
      params: z
        .string()
        .default('order_id,customer,totals,address,items,bundles,status')
        .exactOptional(),
      exclude: z.string().exactOptional(),
      created_to: z.string().exactOptional(),
      created_from: z.string().exactOptional(),
      modified_to: z.string().exactOptional(),
      modified_from: z.string().exactOptional(),
      financial_status: z.string().exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
