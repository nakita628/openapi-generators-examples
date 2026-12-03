import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { CartShippingZoneSchema } from '../components'

export const cartShippingZonesListJsonHandler = new Hono().get(
  '/cart.shipping_zones.list.json',
  describeRoute({
    description: 'Get list of shipping zones',
    operationId: 'CartShippingZonesList',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              z.object({
                result: CartShippingZoneSchema.exactOptional(),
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
    tags: ['cart'],
  }),
  validator(
    'query',
    z.object({
      store_id: z.string().exactOptional(),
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
      params: z.string().default('id,name,enabled').exactOptional(),
      response_fields: z.string().exactOptional(),
      exclude: z.string().exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
