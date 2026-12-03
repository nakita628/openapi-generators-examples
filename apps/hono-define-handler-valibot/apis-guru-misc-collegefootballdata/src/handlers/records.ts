import { Hono } from 'hono'
import { getRecordsHandler } from '../routes'

export const recordsHandler = new Hono().get(
  '/records',
  getRecordsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
