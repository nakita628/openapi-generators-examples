import { Hono } from 'hono'
import { getEarliestTimestampHandler } from '../routes'

export const earliestTimestampHandler = new Hono().get(
  '/earliest_timestamp',
  getEarliestTimestampHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
