import { Hono } from 'hono'
import { getCriticsResourceTypeJsonHandler } from '../routes'

export const criticsHandler = new Hono().get(
  '/critics/:resource-type.json',
  getCriticsResourceTypeJsonHandler(async (c, { param }) => { throw new Error('Not implemented') }),
)
