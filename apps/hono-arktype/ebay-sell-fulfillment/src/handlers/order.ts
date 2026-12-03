import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { IssueRefundRequestSchema, ShippingFulfillmentDetailsSchema } from '../components'

export const orderHandler = new Hono()
  .get(
    '/order',
    sValidator(
      'query',
      type({
        'fieldGroups?': 'string',
        'filter?': 'string',
        'limit?': 'string',
        'offset?': 'string',
        'orderIds?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/order/:orderId',
    sValidator('param', type({ orderId: 'string' })),
    sValidator('query', type({ 'fieldGroups?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/order/:orderId/shipping_fulfillment',
    sValidator('param', type({ orderId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/order/:orderId/shipping_fulfillment',
    sValidator('param', type({ orderId: 'string' })),
    sValidator('json', ShippingFulfillmentDetailsSchema.describe('fulfillment payload')),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/order/:orderId/shipping_fulfillment/:fulfillmentId',
    sValidator('param', type({ fulfillmentId: 'string', orderId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/order/:order_id/issue_refund',
    sValidator('param', type({ order_id: 'string' })),
    sValidator('json', IssueRefundRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
