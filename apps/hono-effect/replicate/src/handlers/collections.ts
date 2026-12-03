import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const collectionsHandler = new Hono()
  .get('/collections', (c) => { throw new Error('Not implemented') })
  .get(
    '/collections/:collection_slug',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ collection_slug: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
