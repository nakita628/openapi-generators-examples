import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
    type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'CodePipeline_20150709.RetryStageExecution'",
    }),
  ),
  validator('json', RetryStageExecutionInputSchema),
  (c) => { throw new Error('Not implemented') },
)
