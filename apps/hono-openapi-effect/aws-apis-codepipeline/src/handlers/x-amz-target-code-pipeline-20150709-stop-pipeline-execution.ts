import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  ValidationExceptionSchema,
  PipelineNotFoundExceptionSchema,
  ConflictExceptionSchema,
  StopPipelineExecutionOutputSchema,
  StopPipelineExecutionInputSchema,
  PipelineExecutionNotStoppableExceptionSchema,
  DuplicatedStopRequestExceptionSchema,
} from '../components'

export const xAmzTargetCodePipeline20150709StopPipelineExecutionHandler = new Hono().post(
  '/#X-Amz-Target=CodePipeline_20150709.StopPipelineExecution',
  describeRoute({
    operationId: 'StopPipelineExecution',
    description:
      'Stops the specified pipeline execution. You choose to either stop the pipeline execution by completing in-progress actions without starting subsequent actions, or by abandoning in-progress actions. While completing or abandoning in-progress actions, the pipeline execution is in a <code>Stopping</code> state. After all in-progress actions are completed or abandoned, the pipeline execution is in a <code>Stopped</code> state.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(StopPipelineExecutionOutputSchema)),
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
        description: 'PipelineExecutionNotStoppableException',
        content: {
          'application/json': {
            schema: resolver(
              Schema.toStandardSchemaV1(PipelineExecutionNotStoppableExceptionSchema),
            ),
          },
        },
      },
      '484': {
        description: 'DuplicatedStopRequestException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(DuplicatedStopRequestExceptionSchema)),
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
        'x-amz-target': Schema.Literal('CodePipeline_20150709.StopPipelineExecution'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(StopPipelineExecutionInputSchema)),
  (c) => { throw new Error('Not implemented') },
)
