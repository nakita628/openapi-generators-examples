import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  ValidationExceptionSchema,
  PipelineNotFoundExceptionSchema,
  StageNotFoundExceptionSchema,
  RetryStageExecutionOutputSchema,
  RetryStageExecutionInputSchema,
  ConflictExceptionSchema,
  StageNotRetryableExceptionSchema,
  NotLatestPipelineExecutionExceptionSchema,
} from '../components'

export const xAmzTargetCodePipeline20150709RetryStageExecutionHandler = new Hono().post(
  '/#X-Amz-Target=CodePipeline_20150709.RetryStageExecution',
  describeRoute({
    operationId: 'RetryStageExecution',
    description:
      'Resumes the pipeline execution by retrying the last failed actions in a stage. You can retry a stage immediately if any of the actions in the stage fail. When you retry, all actions that are still in progress continue working, and failed actions are triggered again.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(RetryStageExecutionOutputSchema)),
          },
        },
      },
      '480': {
        description: 'ValidationException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ValidationExceptionSchema)),
          },
        },
      },
      '481': {
        description: 'ConflictException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ConflictExceptionSchema)),
          },
        },
      },
      '482': {
        description: 'PipelineNotFoundException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(PipelineNotFoundExceptionSchema)),
          },
        },
      },
      '483': {
        description: 'StageNotFoundException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(StageNotFoundExceptionSchema)),
          },
        },
      },
      '484': {
        description: 'StageNotRetryableException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(StageNotRetryableExceptionSchema)),
          },
        },
      },
      '485': {
        description: 'NotLatestPipelineExecutionException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(NotLatestPipelineExecutionExceptionSchema)),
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
        'x-amz-target': Schema.Literal('CodePipeline_20150709.RetryStageExecution'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(RetryStageExecutionInputSchema)),
  (c) => { throw new Error('Not implemented') },
)
