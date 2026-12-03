import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { DeleteLicenseRequestSchema } from '../components'

export const xAmzTargetAwsLicenseManagerDeleteLicenseHandler = new Hono().post(
  '/#X-Amz-Target=AWSLicenseManager.DeleteLicense',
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
        'x-amz-target': Schema.Literal('AWSLicenseManager.DeleteLicense'),
      }),
    ),
  ),
  sValidator('json', Schema.toStandardSchemaV1(DeleteLicenseRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
