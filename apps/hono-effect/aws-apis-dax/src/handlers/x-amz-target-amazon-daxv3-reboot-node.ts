import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { RebootNodeRequestSchema } from '../components'

export const xAmzTargetAmazonDaxv3RebootNodeHandler = new Hono().post(
  '/#X-Amz-Target=AmazonDAXV3.RebootNode',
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
        'x-amz-target': Schema.Literal('AmazonDAXV3.RebootNode'),
      }),
    ),
  ),
  sValidator('json', Schema.toStandardSchemaV1(RebootNodeRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
