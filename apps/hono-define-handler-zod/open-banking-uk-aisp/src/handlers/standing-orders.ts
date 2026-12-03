import { Hono } from 'hono'
import { getStandingOrdersHandler } from '../routes'

export const standingOrdersHandler = new Hono().get(
  '/standing-orders',
  getStandingOrdersHandler(async (c, { header }) => { throw new Error('Not implemented') }),
)
