import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const salesHandler = new Hono()
  .get('/sales/reverb', (c) => { throw new Error('Not implemented') })
  .get('/sales/seller', (c) => { throw new Error('Not implemented') })
  .post(
    '/sales/:sale_id/listings',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ sale_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/sales/:sale_id/listings',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ sale_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sales/:slug',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ slug: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
