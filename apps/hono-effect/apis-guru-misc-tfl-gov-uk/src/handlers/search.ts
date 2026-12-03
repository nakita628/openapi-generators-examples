import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const searchHandler = new Hono()
  .get(
    '/Search',
    sValidator('query', Schema.toStandardSchemaV1(Schema.Struct({ query: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Search/BusSchedules',
    sValidator('query', Schema.toStandardSchemaV1(Schema.Struct({ query: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/Search/Meta/Categories', (c) => { throw new Error('Not implemented') })
  .get('/Search/Meta/SearchProviders', (c) => { throw new Error('Not implemented') })
  .get('/Search/Meta/Sorts', (c) => { throw new Error('Not implemented') })
