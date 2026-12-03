import { Hono } from 'hono'
import { getBatchHandler } from '../routes'

export const batchHandler = new Hono().get(
  '/batch',
  getBatchHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
