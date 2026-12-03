import { Hono } from 'hono'
import { getBelegeBelegUuidHandler } from '../routes'

export const belegeHandler = new Hono().get(
  '/belege/:belegUuid',
  getBelegeBelegUuidHandler(async (c, { param }) => { throw new Error('Not implemented') }),
)
