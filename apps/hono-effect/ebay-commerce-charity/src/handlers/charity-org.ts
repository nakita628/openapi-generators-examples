import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const charityOrgHandler = new Hono()
  .get(
    '/charity_org',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.optionalKey(Schema.String),
          offset: Schema.optionalKey(Schema.String),
          q: Schema.optionalKey(Schema.String),
          registration_ids: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'x-ebay-c-marketplace-id': Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/charity_org/:charity_org_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ charity_org_id: Schema.String })),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'x-ebay-c-marketplace-id': Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
