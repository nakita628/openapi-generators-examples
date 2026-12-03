import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { DetachPolicyRequestSchema } from '../components'

export const xAmzTargetAwsOrganizationsV20161128DetachPolicyHandler = new Hono().post(
  '/#X-Amz-Target=AWSOrganizationsV20161128.DetachPolicy',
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
        'x-amz-target': Schema.Literal('AWSOrganizationsV20161128.DetachPolicy'),
      }),
    ),
  ),
  sValidator('json', Schema.toStandardSchemaV1(DetachPolicyRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
