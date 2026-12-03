import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const applicationHandler = new Hono()
  .get(
    '/application/:appId/environment',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ appId: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ token: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/application/:appId/environment',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ appId: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ token: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
