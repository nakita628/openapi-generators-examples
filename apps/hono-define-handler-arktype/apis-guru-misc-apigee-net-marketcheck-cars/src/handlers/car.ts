import { Hono } from 'hono'
import { getCarDealerInventoryActiveHandler, getCarRecallVinHandler } from '../routes'

export const carHandler = new Hono()
  .get(
    '/car/dealer/inventory/active',
    getCarDealerInventoryActiveHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/car/recall/:vin',
    getCarRecallVinHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
