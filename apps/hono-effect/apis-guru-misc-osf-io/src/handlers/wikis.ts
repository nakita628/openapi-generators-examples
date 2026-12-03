import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const wikisHandler = new Hono()
  .get(
    '/wikis/:wiki_id/',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ wiki_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/wikis/:wiki_id/content/',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ wiki_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
