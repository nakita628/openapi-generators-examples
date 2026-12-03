import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const scrapePoolsHandler = new Hono()
  .get('/scrape_pools', (c) => { throw new Error('Not implemented') })
  .get(
    '/scrape_pools/config',
    tbValidator('query', Type.Object({ scrapePool: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
