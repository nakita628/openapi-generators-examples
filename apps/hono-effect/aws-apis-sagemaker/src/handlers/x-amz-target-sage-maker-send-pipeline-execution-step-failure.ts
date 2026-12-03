import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { SendPipelineExecutionStepFailureRequestSchema } from '../components'

export const xAmzTargetSageMakerSendPipelineExecutionStepFailureHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.SendPipelineExecutionStepFailure',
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
        'x-amz-target': Schema.Literal('SageMaker.SendPipelineExecutionStepFailure'),
      }),
    ),
  ),
  sValidator('json', Schema.toStandardSchemaV1(SendPipelineExecutionStepFailureRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
