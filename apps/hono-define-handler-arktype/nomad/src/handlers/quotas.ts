import { Hono } from 'hono'
import { getQuotasHandler } from '../routes'

export const quotasHandler = new Hono().get(
  '/quotas',
  getQuotasHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
)
