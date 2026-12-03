import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { StartSyncExecutionInputSchema } from '../components'

export const xAmzTargetAwsStepFunctionsStartSyncExecutionHandler = new Hono().post(
  '/#X-Amz-Target=AWSStepFunctions.StartSyncExecution',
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
        'x-amz-target': Schema.Literal('AWSStepFunctions.StartSyncExecution'),
      }),
    ),
  ),
  sValidator('json', Schema.toStandardSchemaV1(StartSyncExecutionInputSchema)),
  (c) => { throw new Error('Not implemented') },
)
