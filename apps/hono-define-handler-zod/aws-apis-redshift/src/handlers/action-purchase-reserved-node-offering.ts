import { Hono } from 'hono'
import {
  getActionPurchaseReservedNodeOfferingHandler,
  postActionPurchaseReservedNodeOfferingHandler,
} from '../routes'

export const actionPurchaseReservedNodeOfferingHandler = new Hono()
  .get(
    '/#Action=PurchaseReservedNodeOffering',
    getActionPurchaseReservedNodeOfferingHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=PurchaseReservedNodeOffering',
    postActionPurchaseReservedNodeOfferingHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
