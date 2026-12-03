import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
        content: { 'application/json': { schema: resolver(RetryStageExecutionOutputSchema) } },
      },
      '480': {
        description: 'ValidationException',
        content: { 'application/json': { schema: resolver(ValidationExceptionSchema) } },
      },
      '481': {
        description: 'ConflictException',
        content: { 'application/json': { schema: resolver(ConflictExceptionSchema) } },
      },
      '482': {
        description: 'PipelineNotFoundException',
        content: { 'application/json': { schema: resolver(PipelineNotFoundExceptionSchema) } },
      },
      '483': {
        description: 'StageNotFoundException',
        content: { 'application/json': { schema: resolver(StageNotFoundExceptionSchema) } },
      },
      '484': {
        description: 'StageNotRetryableException',
        content: { 'application/json': { schema: resolver(StageNotRetryableExceptionSchema) } },
      },
      '485': {
        description: 'NotLatestPipelineExecutionException',
        content: {
          'application/json': { schema: resolver(NotLatestPipelineExecutionExceptionSchema) },
        },
      },
    },
  }),
  validator(
    'header',
    v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('CodePipeline_20150709.RetryStageExecution'),
    }),
  ),
  validator('json', RetryStageExecutionInputSchema),
  (c) => { throw new Error('Not implemented') },
)
