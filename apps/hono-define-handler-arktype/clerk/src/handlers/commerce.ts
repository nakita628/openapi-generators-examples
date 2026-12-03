import { Hono } from 'hono'
import {
  getCommercePlansHandler,
  getCommerceSubscriptionItemsHandler,
  deleteCommerceSubscriptionItemsSubscriptionItemIdHandler,
} from '../routes'

export const commerceHandler = new Hono()
  .get(
    '/commerce/plans',
    getCommercePlansHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/commerce/subscription_items',
    getCommerceSubscriptionItemsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/commerce/subscription_items/:subscription_item_id',
    deleteCommerceSubscriptionItemsSubscriptionItemIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
