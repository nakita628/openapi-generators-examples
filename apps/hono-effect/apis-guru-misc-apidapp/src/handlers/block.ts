import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const blockHandler = new Hono()
  .get('/block', (c) => { throw new Error('Not implemented') })
  .options('/block', (c) => { throw new Error('Not implemented') })
  .get(
    '/block/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .options(
    '/block/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/block/:id/transaction',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .options(
    '/block/:id/transaction',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/block/:id/transaction/:index',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ index: Schema.String, id: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .options(
    '/block/:id/transaction/:index',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String, index: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
