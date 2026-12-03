import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const v4Handler = new Hono()
  .get(
    '/v4/domains',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ teamId: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/domains/:name',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ teamId: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
