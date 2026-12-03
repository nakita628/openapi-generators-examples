import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { DeletePolicyRequestSchema } from '../components'

export const xAmzTargetAwsOrganizationsV20161128DeletePolicyHandler = new Hono().post(
  '/#X-Amz-Target=AWSOrganizationsV20161128.DeletePolicy',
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
        'x-amz-target': Schema.Literal('AWSOrganizationsV20161128.DeletePolicy'),
      }),
    ),
  ),
  sValidator('json', Schema.toStandardSchemaV1(DeletePolicyRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
