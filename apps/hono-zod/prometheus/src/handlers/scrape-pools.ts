import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const scrapePoolsHandler = new Hono()
  .get('/scrape_pools', (c) => { throw new Error('Not implemented') })
  .get('/scrape_pools/config', sValidator('query', z.object({ scrapePool: z.string() })), (c) => { throw new Error('Not implemented') })
