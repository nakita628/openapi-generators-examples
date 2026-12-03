import { Hono } from 'hono'
import { getEdgarFilingsArchiveHandler } from '../routes'

export const edgarFilingsHandler = new Hono().get(
  '/edgar_filings/archive',
  getEdgarFilingsArchiveHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
