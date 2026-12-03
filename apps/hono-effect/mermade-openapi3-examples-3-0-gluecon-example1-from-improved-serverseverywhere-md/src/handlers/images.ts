import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const imagesHandler = new Hono()
  .get(
    '/images/:filename',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ filename: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/images/:filename',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ filename: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/images/:filename',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ filename: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
