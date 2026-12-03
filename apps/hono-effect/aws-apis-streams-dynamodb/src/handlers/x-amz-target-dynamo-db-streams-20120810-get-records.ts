import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { GetRecordsInputSchema } from '../components'

export const xAmzTargetDynamoDbStreams20120810GetRecordsHandler = new Hono().post(
  '/#X-Amz-Target=DynamoDBStreams_20120810.GetRecords',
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
        'x-amz-target': Schema.Literal('DynamoDBStreams_20120810.GetRecords'),
      }),
    ),
  ),
  sValidator('json', Schema.toStandardSchemaV1(GetRecordsInputSchema)),
  (c) => { throw new Error('Not implemented') },
)
