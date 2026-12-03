import { Hono } from 'hono'
import {
  getConsumerSpendingEuV1MerchantAggregatesHandler,
  getConsumerSpendingEuV1MerchantHierarchyHandler,
} from '../routes'

export const consumerSpendingHandler = new Hono()
  .get(
    '/consumer-spending/eu/v1/merchant-aggregates',
    getConsumerSpendingEuV1MerchantAggregatesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/consumer-spending/eu/v1/merchant-hierarchy',
    getConsumerSpendingEuV1MerchantHierarchyHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
