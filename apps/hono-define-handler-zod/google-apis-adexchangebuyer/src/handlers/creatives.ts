import { Hono } from 'hono'
import {
  getCreativesHandler,
  postCreativesHandler,
  getCreativesAccountIdBuyerCreativeIdHandler,
  postCreativesAccountIdBuyerCreativeIdAddDealDealIdHandler,
  getCreativesAccountIdBuyerCreativeIdListDealsHandler,
  postCreativesAccountIdBuyerCreativeIdRemoveDealDealIdHandler,
} from '../routes'

export const creativesHandler = new Hono()
  .get(
    '/creatives',
    getCreativesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/creatives',
    postCreativesHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/creatives/:accountId/:buyerCreativeId',
    getCreativesAccountIdBuyerCreativeIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/creatives/:accountId/:buyerCreativeId/addDeal/:dealId',
    postCreativesAccountIdBuyerCreativeIdAddDealDealIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/creatives/:accountId/:buyerCreativeId/listDeals',
    getCreativesAccountIdBuyerCreativeIdListDealsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/creatives/:accountId/:buyerCreativeId/removeDeal/:dealId',
    postCreativesAccountIdBuyerCreativeIdRemoveDealDealIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
