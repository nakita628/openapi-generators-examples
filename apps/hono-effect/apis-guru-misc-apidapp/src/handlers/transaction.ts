import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const transactionHandler = new Hono()
  .post('/transaction', (c) => { throw new Error('Not implemented') })
  .options('/transaction', (c) => { throw new Error('Not implemented') })
  .get(
    '/transaction/:hash',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ hash: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .options(
    '/transaction/:hash',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ hash: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/transaction/:hash/receipt',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ hash: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .options(
    '/transaction/:hash/receipt',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ hash: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
