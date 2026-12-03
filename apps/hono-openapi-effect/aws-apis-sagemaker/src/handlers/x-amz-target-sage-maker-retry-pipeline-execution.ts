import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  ResourceNotFoundSchema,
  ResourceLimitExceededSchema,
  ConflictExceptionSchema,
  RetryPipelineExecutionResponseSchema,
  RetryPipelineExecutionRequestSchema,
} from '../components'

export const xAmzTargetSageMakerRetryPipelineExecutionHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.RetryPipelineExecution',
  describeRoute({
    operationId: 'RetryPipelineExecution',
    description: 'Retry the execution of the pipeline.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(RetryPipelineExecutionResponseSchema)),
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
      '482': {
        description: 'ConflictException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ConflictExceptionSchema)),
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
        'x-amz-target': Schema.Literal('SageMaker.RetryPipelineExecution'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(RetryPipelineExecutionRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
