import { Hono } from 'hono'
import {
  getActionPurchaseScheduledInstancesHandler,
  postActionPurchaseScheduledInstancesHandler,
} from '../routes'

export const actionPurchaseScheduledInstancesHandler = new Hono()
  .get(
    '/#Action=PurchaseScheduledInstances',
    getActionPurchaseScheduledInstancesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=PurchaseScheduledInstances',
    postActionPurchaseScheduledInstancesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
