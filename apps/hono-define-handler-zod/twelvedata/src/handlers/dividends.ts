import { Hono } from 'hono'
import { getDividendsHandler } from '../routes'

export const dividendsHandler = new Hono().get(
  '/dividends',
  getDividendsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
