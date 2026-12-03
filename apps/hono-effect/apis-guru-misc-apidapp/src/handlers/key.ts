import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const keyHandler = new Hono()
  .get(
    '/key',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ token: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/key', (c) => { throw new Error('Not implemented') })
  .options('/key', (c) => { throw new Error('Not implemented') })
  .delete(
    '/key/:key',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .options(
    '/key/:key',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
