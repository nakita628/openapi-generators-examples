import { Hono } from 'hono'
import {
  getOrderHandler,
  getOrderOrderIdHandler,
  getOrderOrderIdShippingFulfillmentHandler,
  postOrderOrderIdShippingFulfillmentHandler,
  getOrderOrderIdShippingFulfillmentFulfillmentIdHandler,
  postOrderOrderIdIssueRefundHandler,
} from '../routes'

export const orderHandler = new Hono()
  .get(
    '/order',
    getOrderHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/order/:orderId',
    getOrderOrderIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/order/:orderId/shipping_fulfillment',
    getOrderOrderIdShippingFulfillmentHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/order/:orderId/shipping_fulfillment',
    postOrderOrderIdShippingFulfillmentHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/order/:orderId/shipping_fulfillment/:fulfillmentId',
    getOrderOrderIdShippingFulfillmentFulfillmentIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/order/:order_id/issue_refund',
    postOrderOrderIdIssueRefundHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
