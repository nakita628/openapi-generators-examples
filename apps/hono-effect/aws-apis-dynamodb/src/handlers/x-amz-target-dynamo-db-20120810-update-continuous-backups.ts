import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { UpdateContinuousBackupsInputSchema } from '../components'

export const xAmzTargetDynamoDb20120810UpdateContinuousBackupsHandler = new Hono().post(
  '/#X-Amz-Target=DynamoDB_20120810.UpdateContinuousBackups',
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
        'x-amz-target': Schema.Literal('DynamoDB_20120810.UpdateContinuousBackups'),
      }),
    ),
  ),
  sValidator('json', Schema.toStandardSchemaV1(UpdateContinuousBackupsInputSchema)),
  (c) => { throw new Error('Not implemented') },
)
