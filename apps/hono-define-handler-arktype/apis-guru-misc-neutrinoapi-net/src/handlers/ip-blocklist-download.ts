import { Hono } from 'hono'
import { getIpBlocklistDownloadHandler } from '../routes'

export const ipBlocklistDownloadHandler = new Hono().get(
  '/ip-blocklist-download',
  getIpBlocklistDownloadHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
