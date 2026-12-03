import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema, SchemaTransformation } from 'effect'
import { TrackingCategorySchema, TrackingOptionSchema } from '../components'

export const trackingCategoriesHandler = new Hono()
  .get(
    '/TrackingCategories',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          where: Schema.optionalKey(Schema.String),
          order: Schema.optionalKey(Schema.String),
          includeArchived: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'xero-tenant-id': Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/TrackingCategories',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'xero-tenant-id': Schema.String,
          'idempotency-key': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(TrackingCategorySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/TrackingCategories/:TrackingCategoryID',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ TrackingCategoryID: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'xero-tenant-id': Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/TrackingCategories/:TrackingCategoryID',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ TrackingCategoryID: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'xero-tenant-id': Schema.String,
          'idempotency-key': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(TrackingCategorySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/TrackingCategories/:TrackingCategoryID',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ TrackingCategoryID: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'xero-tenant-id': Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/TrackingCategories/:TrackingCategoryID/Options',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ TrackingCategoryID: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'xero-tenant-id': Schema.String,
          'idempotency-key': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(TrackingOptionSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/TrackingCategories/:TrackingCategoryID/Options/:TrackingOptionID',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          TrackingCategoryID: Schema.String.check(Schema.isUUID()),
          TrackingOptionID: Schema.String.check(Schema.isUUID()),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'xero-tenant-id': Schema.String,
          'idempotency-key': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(TrackingOptionSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/TrackingCategories/:TrackingCategoryID/Options/:TrackingOptionID',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          TrackingCategoryID: Schema.String.check(Schema.isUUID()),
          TrackingOptionID: Schema.String.check(Schema.isUUID()),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'xero-tenant-id': Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
