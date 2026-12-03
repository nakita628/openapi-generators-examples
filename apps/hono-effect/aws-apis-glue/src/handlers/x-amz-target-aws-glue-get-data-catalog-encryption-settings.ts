import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { GetDataCatalogEncryptionSettingsRequestSchema } from '../components'

export const xAmzTargetAwsGlueGetDataCatalogEncryptionSettingsHandler = new Hono().post(
  '/#X-Amz-Target=AWSGlue.GetDataCatalogEncryptionSettings',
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
        'x-amz-target': Schema.Literal('AWSGlue.GetDataCatalogEncryptionSettings'),
      }),
    ),
  ),
  sValidator('json', Schema.toStandardSchemaV1(GetDataCatalogEncryptionSettingsRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
