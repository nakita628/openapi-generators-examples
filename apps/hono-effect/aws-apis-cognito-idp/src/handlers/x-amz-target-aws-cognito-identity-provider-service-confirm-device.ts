import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { ConfirmDeviceRequestSchema } from '../components'

export const xAmzTargetAwsCognitoIdentityProviderServiceConfirmDeviceHandler = new Hono().post(
  '/#X-Amz-Target=AWSCognitoIdentityProviderService.ConfirmDevice',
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
        'x-amz-target': Schema.Literal('AWSCognitoIdentityProviderService.ConfirmDevice'),
      }),
    ),
  ),
  sValidator('json', Schema.toStandardSchemaV1(ConfirmDeviceRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
