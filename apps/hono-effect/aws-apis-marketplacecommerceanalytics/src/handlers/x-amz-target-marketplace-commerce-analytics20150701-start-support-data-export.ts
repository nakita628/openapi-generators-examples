import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { StartSupportDataExportRequestSchema } from '../components'

export const xAmzTargetMarketplaceCommerceAnalytics20150701StartSupportDataExportHandler =
  new Hono().post(
    '/#X-Amz-Target=MarketplaceCommerceAnalytics20150701.StartSupportDataExport',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-amz-content-sha256': Schema.optionalKey(Schema.String),
          'x-amz-date': Schema.optionalKey(Schema.String),
          'x-amz-algorithm': Schema.optionalKey(Schema.String),
          'x-amz-credential': Schema.optionalKey(Schema.String),
          'x-amz-security-token': Schema.optionalKey(Schema.String),
          'x-amz-signature': Schema.optionalKey(Schema.String),
          'x-amz-signedheaders': Schema.optionalKey(Schema.String),
          'x-amz-target': Schema.Literal(
            'MarketplaceCommerceAnalytics20150701.StartSupportDataExport',
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(StartSupportDataExportRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
