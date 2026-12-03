import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const blockchainHandler = new Hono()
  .get('/blockchain', (c) => { throw new Error('Not implemented') })
  .options('/blockchain', (c) => { throw new Error('Not implemented') })
  .get(
    '/blockchain/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .options(
    '/blockchain/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
