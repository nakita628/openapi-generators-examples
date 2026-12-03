import { Hono } from 'hono'
import {
  getOrdersOrderIdFeedbackBuyerHandler,
  postOrdersOrderIdFeedbackBuyerHandler,
  getOrdersOrderIdFeedbackSellerHandler,
  postOrdersOrderIdFeedbackSellerHandler,
} from '../routes'

export const ordersHandler = new Hono()
  .get(
    '/orders/:order_id/feedback/buyer',
    getOrdersOrderIdFeedbackBuyerHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/orders/:order_id/feedback/buyer',
    postOrdersOrderIdFeedbackBuyerHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/orders/:order_id/feedback/seller',
    getOrdersOrderIdFeedbackSellerHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/orders/:order_id/feedback/seller',
    postOrdersOrderIdFeedbackSellerHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
