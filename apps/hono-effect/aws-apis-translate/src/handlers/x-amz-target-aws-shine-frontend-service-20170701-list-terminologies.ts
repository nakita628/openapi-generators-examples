import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { ListTerminologiesRequestSchema } from '../components'

export const xAmzTargetAwsShineFrontendService20170701ListTerminologiesHandler = new Hono().post(
  '/#X-Amz-Target=AWSShineFrontendService_20170701.ListTerminologies',
  sValidator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        MaxResults: Schema.optionalKey(Schema.String),
        NextToken: Schema.optionalKey(Schema.String),
      }),
    ),
  ),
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
        'x-amz-target': Schema.Literal('AWSShineFrontendService_20170701.ListTerminologies'),
      }),
    ),
  ),
  sValidator('json', Schema.toStandardSchemaV1(ListTerminologiesRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
