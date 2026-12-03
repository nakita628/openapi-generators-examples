import { Hono } from 'hono'
import { getDaysSupplyHandler } from '../routes'

export const daysSupplyHandler = new Hono().get(
  '/daysSupply',
  getDaysSupplyHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
