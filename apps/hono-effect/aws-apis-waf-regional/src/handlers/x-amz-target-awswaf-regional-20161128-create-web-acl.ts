import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { CreateWebACLRequestSchema } from '../components'

export const xAmzTargetAwswafRegional20161128CreateWebAclHandler = new Hono().post(
  '/#X-Amz-Target=AWSWAF_Regional_20161128.CreateWebACL',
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
        'x-amz-target': Schema.Literal('AWSWAF_Regional_20161128.CreateWebACL'),
      }),
    ),
  ),
  sValidator('json', Schema.toStandardSchemaV1(CreateWebACLRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
