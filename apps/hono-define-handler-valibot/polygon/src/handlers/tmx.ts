import { Hono } from 'hono'
import { getTmxV1CorporateEventsHandler } from '../routes'

export const tmxHandler = new Hono().get(
  '/tmx/v1/corporate-events',
  getTmxV1CorporateEventsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
