import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const formsHandler = new Hono()
  .get(
    '/forms',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ query: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/forms/:form_name',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ form_name: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
