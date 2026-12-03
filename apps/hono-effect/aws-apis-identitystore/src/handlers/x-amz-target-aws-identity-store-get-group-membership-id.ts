import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { GetGroupMembershipIdRequestSchema } from '../components'

export const xAmzTargetAwsIdentityStoreGetGroupMembershipIdHandler = new Hono().post(
  '/#X-Amz-Target=AWSIdentityStore.GetGroupMembershipId',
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
        'x-amz-target': Schema.Literal('AWSIdentityStore.GetGroupMembershipId'),
      }),
    ),
  ),
  sValidator('json', Schema.toStandardSchemaV1(GetGroupMembershipIdRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
