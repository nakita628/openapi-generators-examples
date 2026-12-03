import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { ModelResponseCartCouponListSchema } from '../components'

export const cartCouponListJsonHandler = new Hono().get(
  '/cart.coupon.list.json',
  describeRoute({
    description: 'Get cart coupon discounts.',
    operationId: 'CartCouponList',
    responses: {
      '200': {
        content: { 'application/json': { schema: resolver(ModelResponseCartCouponListSchema) } },
        description: 'successful operation',
      },
    },
    security: [{ api_key: [], store_key: [] }],
    tags: ['cart'],
  }),
  validator(
    'query',
    z.object({
      page_cursor: z.string().exactOptional(),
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
      coupons_ids: z.string().exactOptional(),
      store_id: z.string().exactOptional(),
      date_start_from: z.string().exactOptional(),
      date_start_to: z.string().exactOptional(),
      date_end_from: z.string().exactOptional(),
      date_end_to: z.string().exactOptional(),
      avail: z.stringbool().exactOptional(),
      lang_id: z.string().exactOptional(),
      params: z.string().default('id,code,name,description').exactOptional(),
      response_fields: z.string().exactOptional(),
      exclude: z.string().exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
