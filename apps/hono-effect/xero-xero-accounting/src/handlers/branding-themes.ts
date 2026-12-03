import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { PaymentServicesSchema } from '../components'

export const brandingThemesHandler = new Hono()
  .get(
    '/BrandingThemes',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'xero-tenant-id': Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/BrandingThemes/:BrandingThemeID',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ BrandingThemeID: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'xero-tenant-id': Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/BrandingThemes/:BrandingThemeID/PaymentServices',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ BrandingThemeID: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'xero-tenant-id': Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/BrandingThemes/:BrandingThemeID/PaymentServices',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ BrandingThemeID: Schema.String.check(Schema.isUUID()) }),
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
    sValidator('json', Schema.toStandardSchemaV1(PaymentServicesSchema)),
    (c) => { throw new Error('Not implemented') },
  )
