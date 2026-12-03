import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const docsHandler = new Hono()
  .get(
    '/docs/search',
    sValidator('query', Schema.toStandardSchemaV1(Schema.Struct({ query: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/docs/page',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ url: Schema.String, section: Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
