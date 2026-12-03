import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { ModelResponseOrderShipmentListSchema } from '../components'

export const orderShipmentInfoJsonHandler = new Hono().get(
  '/order.shipment.info.json',
  describeRoute({
    description: 'Get information of shipment.',
    operationId: 'OrderShipmentInfo',
    responses: {
      '200': {
        content: { 'application/json': { schema: resolver(ModelResponseOrderShipmentListSchema) } },
        description: 'successful operation',
      },
    },
    security: [{ api_key: [], store_key: [] }],
    tags: ['order'],
  }),
  validator(
    'query',
    z.object({
      id: z.string(),
      order_id: z.string(),
      start: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .default(0)
        .exactOptional(),
      params: z.string().default('id,order_id,items,tracking_numbers').exactOptional(),
      response_fields: z.string().exactOptional(),
      exclude: z.string().exactOptional(),
      store_id: z.string().exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
