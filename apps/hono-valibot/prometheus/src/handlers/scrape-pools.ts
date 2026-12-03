import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const scrapePoolsHandler = new Hono()
  .get('/scrape_pools', (c) => { throw new Error('Not implemented') })
  .get('/scrape_pools/config', sValidator('query', v.object({ scrapePool: v.string() })), (c) => { throw new Error('Not implemented') })
