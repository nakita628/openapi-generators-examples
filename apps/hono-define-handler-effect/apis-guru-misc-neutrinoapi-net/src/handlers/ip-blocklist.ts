import { Hono } from 'hono'
import { getIpBlocklistHandler } from '../routes'

export const ipBlocklistHandler = new Hono().get(
  '/ip-blocklist',
  getIpBlocklistHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
