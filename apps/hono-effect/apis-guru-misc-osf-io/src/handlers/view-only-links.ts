import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const viewOnlyLinksHandler = new Hono()
  .get(
    '/view_only_links/:link_id/',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ link_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/view_only_links/:link_id/nodes/',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ link_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
