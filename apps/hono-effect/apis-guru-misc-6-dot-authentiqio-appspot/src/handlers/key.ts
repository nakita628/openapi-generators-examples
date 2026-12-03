import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const keyHandler = new Hono()
  .post('/key', (c) => { throw new Error('Not implemented') })
  .delete(
    '/key',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          email: Schema.String,
          phone: Schema.String,
          code: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/key/:PK',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ PK: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/key/:PK',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ PK: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/key/:PK',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ PK: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/key/:PK',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ PK: Schema.String }))),
    sValidator('query', Schema.toStandardSchemaV1(Schema.Struct({ secret: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .on(
    'HEAD',
    '/key/:PK',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ PK: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
