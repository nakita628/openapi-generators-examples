import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { UntagResourceRequestSchema } from '../components'

export const xAmzTargetRoute53AutoNamingV20170314UntagResourceHandler = new Hono().post(
  '/#X-Amz-Target=Route53AutoNaming_v20170314.UntagResource',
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
        'x-amz-target': Schema.Literal('Route53AutoNaming_v20170314.UntagResource'),
      }),
    ),
  ),
  sValidator('json', Schema.toStandardSchemaV1(UntagResourceRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
