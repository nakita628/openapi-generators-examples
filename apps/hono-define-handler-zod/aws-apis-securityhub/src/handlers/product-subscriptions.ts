import { Hono } from 'hono'
import {
  deleteProductSubscriptionsProductSubscriptionArnHandler,
  getProductSubscriptionsHandler,
  postProductSubscriptionsHandler,
} from '../routes'

export const productSubscriptionsHandler = new Hono()
  .delete(
    '/productSubscriptions/:ProductSubscriptionArn',
    deleteProductSubscriptionsProductSubscriptionArnHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/productSubscriptions',
    getProductSubscriptionsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/productSubscriptions',
    postProductSubscriptionsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
