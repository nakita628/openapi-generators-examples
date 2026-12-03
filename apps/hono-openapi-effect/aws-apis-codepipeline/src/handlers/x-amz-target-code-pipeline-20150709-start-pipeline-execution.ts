import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  ValidationExceptionSchema,
  PipelineNotFoundExceptionSchema,
  ConflictExceptionSchema,
  StartPipelineExecutionOutputSchema,
  StartPipelineExecutionInputSchema,
} from '../components'

export const xAmzTargetCodePipeline20150709StartPipelineExecutionHandler = new Hono().post(
  '/#X-Amz-Target=CodePipeline_20150709.StartPipelineExecution',
  describeRoute({
    operationId: 'StartPipelineExecution',
    description:
      'Starts the specified pipeline. Specifically, it begins processing the latest commit to the source location specified as part of the pipeline.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(StartPipelineExecutionOutputSchema)),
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
        'x-amz-target': Schema.Literal('CodePipeline_20150709.StartPipelineExecution'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(StartPipelineExecutionInputSchema)),
  (c) => { throw new Error('Not implemented') },
)
