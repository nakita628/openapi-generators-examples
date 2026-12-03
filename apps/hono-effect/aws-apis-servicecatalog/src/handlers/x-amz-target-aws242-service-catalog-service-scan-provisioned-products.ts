import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { ScanProvisionedProductsInputSchema } from '../components'

export const xAmzTargetAws242ServiceCatalogServiceScanProvisionedProductsHandler = new Hono().post(
  '/#X-Amz-Target=AWS242ServiceCatalogService.ScanProvisionedProducts',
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
        'x-amz-target': Schema.Literal('AWS242ServiceCatalogService.ScanProvisionedProducts'),
      }),
    ),
  ),
  sValidator('json', Schema.toStandardSchemaV1(ScanProvisionedProductsInputSchema)),
  (c) => { throw new Error('Not implemented') },
)
