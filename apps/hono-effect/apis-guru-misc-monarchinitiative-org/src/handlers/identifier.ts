import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const identifierHandler = new Hono()
  .get(
    '/identifier/mapper/:source/:target/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ source: Schema.String, target: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/identifier/prefixes/', (c) => { throw new Error('Not implemented') })
  .get(
    '/identifier/prefixes/contract/:uri',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ uri: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/identifier/prefixes/expand/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
