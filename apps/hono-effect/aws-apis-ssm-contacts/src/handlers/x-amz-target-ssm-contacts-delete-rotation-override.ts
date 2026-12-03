import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { DeleteRotationOverrideRequestSchema } from '../components'

export const xAmzTargetSsmContactsDeleteRotationOverrideHandler = new Hono().post(
  '/#X-Amz-Target=SSMContacts.DeleteRotationOverride',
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
        'x-amz-target': Schema.Literal('SSMContacts.DeleteRotationOverride'),
      }),
    ),
  ),
  sValidator('json', Schema.toStandardSchemaV1(DeleteRotationOverrideRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
