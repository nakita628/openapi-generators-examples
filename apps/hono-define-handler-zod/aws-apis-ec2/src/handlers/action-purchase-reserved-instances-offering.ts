import { Hono } from 'hono'
import {
  getActionPurchaseReservedInstancesOfferingHandler,
  postActionPurchaseReservedInstancesOfferingHandler,
} from '../routes'

export const actionPurchaseReservedInstancesOfferingHandler = new Hono()
  .get(
    '/#Action=PurchaseReservedInstancesOffering',
    getActionPurchaseReservedInstancesOfferingHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=PurchaseReservedInstancesOffering',
    postActionPurchaseReservedInstancesOfferingHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
