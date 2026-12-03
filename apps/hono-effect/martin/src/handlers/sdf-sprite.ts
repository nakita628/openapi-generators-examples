import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const sdfSpriteHandler = new Hono()
  .get(
    '/sdf_sprite/:source_ids.json',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ source_ids: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sdf_sprite/:source_ids.png',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ source_ids: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
