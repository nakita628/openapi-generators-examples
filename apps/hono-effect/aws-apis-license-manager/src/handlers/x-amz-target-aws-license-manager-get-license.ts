import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { GetLicenseRequestSchema } from '../components'

export const xAmzTargetAwsLicenseManagerGetLicenseHandler = new Hono().post(
  '/#X-Amz-Target=AWSLicenseManager.GetLicense',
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
        'x-amz-target': Schema.Literal('AWSLicenseManager.GetLicense'),
      }),
    ),
  ),
  sValidator('json', Schema.toStandardSchemaV1(GetLicenseRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
