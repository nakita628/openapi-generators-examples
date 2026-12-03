import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const servicesHandler = new Hono()
  .get(
    '/services/active',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ nameEquals: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/all',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ nameEquals: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
