import { Hono } from 'hono'
import {
  getActionPurchaseReservedCacheNodesOfferingHandler,
  postActionPurchaseReservedCacheNodesOfferingHandler,
} from '../routes'

export const actionPurchaseReservedCacheNodesOfferingHandler = new Hono()
  .get(
    '/#Action=PurchaseReservedCacheNodesOffering',
    getActionPurchaseReservedCacheNodesOfferingHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=PurchaseReservedCacheNodesOffering',
    postActionPurchaseReservedCacheNodesOfferingHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
