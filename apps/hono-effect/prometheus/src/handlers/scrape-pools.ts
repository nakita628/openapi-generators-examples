import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const scrapePoolsHandler = new Hono()
  .get('/scrape_pools', (c) => { throw new Error('Not implemented') })
  .get(
    '/scrape_pools/config',
    sValidator('query', Schema.toStandardSchemaV1(Schema.Struct({ scrapePool: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
