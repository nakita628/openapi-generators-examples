import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
        content: { 'application/json': { schema: resolver(StopPipelineExecutionOutputSchema) } },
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
        description: 'PipelineExecutionNotStoppableException',
        content: {
          'application/json': { schema: resolver(PipelineExecutionNotStoppableExceptionSchema) },
        },
      },
      '484': {
        description: 'DuplicatedStopRequestException',
        content: { 'application/json': { schema: resolver(DuplicatedStopRequestExceptionSchema) } },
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
      'x-amz-target': "'CodePipeline_20150709.StopPipelineExecution'",
    }),
  ),
  validator('json', StopPipelineExecutionInputSchema),
  (c) => { throw new Error('Not implemented') },
)
