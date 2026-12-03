import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { IssueRefundRequestSchema, ShippingFulfillmentDetailsSchema } from '../components'

export const orderHandler = new Hono()
  .get(
    '/order',
    sValidator(
      'query',
      z.object({
        fieldGroups: z.string().exactOptional(),
        filter: z.string().exactOptional(),
        limit: z.string().exactOptional(),
        offset: z.string().exactOptional(),
        orderIds: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/order/:orderId',
    sValidator('param', z.object({ orderId: z.string() })),
    sValidator('query', z.object({ fieldGroups: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/order/:orderId/shipping_fulfillment',
    sValidator('param', z.object({ orderId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/order/:orderId/shipping_fulfillment',
    sValidator('param', z.object({ orderId: z.string() })),
    sValidator(
      'json',
      ShippingFulfillmentDetailsSchema.meta({ description: 'fulfillment payload' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/order/:orderId/shipping_fulfillment/:fulfillmentId',
    sValidator('param', z.object({ fulfillmentId: z.string(), orderId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/order/:order_id/issue_refund',
    sValidator('param', z.object({ order_id: z.string() })),
    sValidator('json', IssueRefundRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
