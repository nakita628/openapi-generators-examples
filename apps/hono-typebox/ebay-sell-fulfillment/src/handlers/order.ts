import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { IssueRefundRequestSchema, ShippingFulfillmentDetailsSchema } from '../components'

export const orderHandler = new Hono()
  .get(
    '/order',
    tbValidator(
      'query',
      Type.Object({
        fieldGroups: Type.Optional(Type.String()),
        filter: Type.Optional(Type.String()),
        limit: Type.Optional(Type.String()),
        offset: Type.Optional(Type.String()),
        orderIds: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/order/:orderId',
    tbValidator('param', Type.Object({ orderId: Type.String() })),
    tbValidator('query', Type.Object({ fieldGroups: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/order/:orderId/shipping_fulfillment',
    tbValidator('param', Type.Object({ orderId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/order/:orderId/shipping_fulfillment',
    tbValidator('param', Type.Object({ orderId: Type.String() })),
    tbValidator('json', ShippingFulfillmentDetailsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/order/:orderId/shipping_fulfillment/:fulfillmentId',
    tbValidator('param', Type.Object({ fulfillmentId: Type.String(), orderId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/order/:order_id/issue_refund',
    tbValidator('param', Type.Object({ order_id: Type.String() })),
    tbValidator('json', IssueRefundRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
