import { Hono } from 'hono'
import { getScrapePoolsHandler, getScrapePoolsConfigHandler } from '../routes'

export const scrapePoolsHandler = new Hono()
  .get(
    '/scrape_pools',
    getScrapePoolsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/scrape_pools/config',
    getScrapePoolsConfigHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
