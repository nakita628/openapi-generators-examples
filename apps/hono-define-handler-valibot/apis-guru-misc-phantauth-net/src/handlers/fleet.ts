import { Hono } from 'hono'
import { getFleetFleetnameHandler } from '../routes'

export const fleetHandler = new Hono().get(
  '/fleet/:fleetname',
  getFleetFleetnameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
)
