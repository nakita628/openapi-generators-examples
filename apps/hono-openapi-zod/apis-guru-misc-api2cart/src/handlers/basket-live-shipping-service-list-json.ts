import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { BasketLiveShippingServiceSchema } from '../components'

export const basketLiveShippingServiceListJsonHandler = new Hono().get(
  '/basket.live_shipping_service.list.json',
  describeRoute({
    description: 'Retrieve a list of live shipping rate services. (Beta)',
    operationId: 'BasketLiveShippingServiceList',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              z.object({
                result: z
                  .object({
                    live_shipping_services: z
                      .array(BasketLiveShippingServiceSchema)
                      .exactOptional(),
                  })
                  .exactOptional(),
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
    tags: ['basket'],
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
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
