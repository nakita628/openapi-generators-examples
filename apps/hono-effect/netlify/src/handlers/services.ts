import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const servicesHandler = new Hono()
  .get(
    '/services/',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ search: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/:addonName',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ addonName: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/:addonName/manifest',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ addonName: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
