import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { IssueRefundRequestSchema, ShippingFulfillmentDetailsSchema } from '../components'

export const orderHandler = new Hono()
  .get(
    '/order',
    sValidator(
      'query',
      v.partial(
        v.object({
          fieldGroups: v.string(),
          filter: v.string(),
          limit: v.string(),
          offset: v.string(),
          orderIds: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/order/:orderId',
    sValidator('param', v.object({ orderId: v.string() })),
    sValidator('query', v.partial(v.object({ fieldGroups: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/order/:orderId/shipping_fulfillment',
    sValidator('param', v.object({ orderId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/order/:orderId/shipping_fulfillment',
    sValidator('param', v.object({ orderId: v.string() })),
    sValidator(
      'json',
      v.pipe(ShippingFulfillmentDetailsSchema, v.description('fulfillment payload')),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/order/:orderId/shipping_fulfillment/:fulfillmentId',
    sValidator('param', v.object({ fulfillmentId: v.string(), orderId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/order/:order_id/issue_refund',
    sValidator('param', v.object({ order_id: v.string() })),
    sValidator('json', IssueRefundRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
