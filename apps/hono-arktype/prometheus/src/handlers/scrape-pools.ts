import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const scrapePoolsHandler = new Hono()
  .get('/scrape_pools', (c) => { throw new Error('Not implemented') })
  .get('/scrape_pools/config', sValidator('query', type({ scrapePool: 'string' })), (c) => { throw new Error('Not implemented') })
