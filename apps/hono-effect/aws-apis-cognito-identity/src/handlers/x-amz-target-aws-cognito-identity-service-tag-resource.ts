import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { TagResourceInputSchema } from '../components'

export const xAmzTargetAwsCognitoIdentityServiceTagResourceHandler = new Hono().post(
  '/#X-Amz-Target=AWSCognitoIdentityService.TagResource',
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
        'x-amz-target': Schema.Literal('AWSCognitoIdentityService.TagResource'),
      }),
    ),
  ),
  sValidator('json', Schema.toStandardSchemaV1(TagResourceInputSchema)),
  (c) => { throw new Error('Not implemented') },
)
