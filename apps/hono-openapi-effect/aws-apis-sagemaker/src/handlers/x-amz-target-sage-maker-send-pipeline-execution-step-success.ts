import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  ResourceNotFoundSchema,
  ResourceLimitExceededSchema,
  SendPipelineExecutionStepSuccessResponseSchema,
  SendPipelineExecutionStepSuccessRequestSchema,
} from '../components'

export const xAmzTargetSageMakerSendPipelineExecutionStepSuccessHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.SendPipelineExecutionStepSuccess',
  describeRoute({
    operationId: 'SendPipelineExecutionStepSuccess',
    description:
      "Notifies the pipeline that the execution of a callback step succeeded and provides a list of the step's output parameters. When a callback step is run, the pipeline generates a callback token and includes the token in a message sent to Amazon Simple Queue Service (Amazon SQS).",
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(
              Schema.toStandardSchemaV1(SendPipelineExecutionStepSuccessResponseSchema),
            ),
          },
        },
      },
      '480': {
        description: 'ResourceNotFound',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ResourceNotFoundSchema)),
          },
        },
      },
      '481': {
        description: 'ResourceLimitExceeded',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ResourceLimitExceededSchema)),
          },
        },
      },
    },
  }),
  validator(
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
        'x-amz-target': Schema.Literal('SageMaker.SendPipelineExecutionStepSuccess'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(SendPipelineExecutionStepSuccessRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
