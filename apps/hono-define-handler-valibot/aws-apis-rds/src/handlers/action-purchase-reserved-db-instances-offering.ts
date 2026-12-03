import { Hono } from 'hono'
import {
  getActionPurchaseReservedDBInstancesOfferingHandler,
  postActionPurchaseReservedDBInstancesOfferingHandler,
} from '../routes'

export const actionPurchaseReservedDbInstancesOfferingHandler = new Hono()
  .get(
    '/#Action=PurchaseReservedDBInstancesOffering',
    getActionPurchaseReservedDBInstancesOfferingHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=PurchaseReservedDBInstancesOffering',
    postActionPurchaseReservedDBInstancesOfferingHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
