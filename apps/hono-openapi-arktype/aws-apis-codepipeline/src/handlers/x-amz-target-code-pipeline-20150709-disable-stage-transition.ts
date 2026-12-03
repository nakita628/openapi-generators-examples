import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  ValidationExceptionSchema,
  DisableStageTransitionInputSchema,
  PipelineNotFoundExceptionSchema,
  StageNotFoundExceptionSchema,
} from '../components'

export const xAmzTargetCodePipeline20150709DisableStageTransitionHandler = new Hono().post(
  '/#X-Amz-Target=CodePipeline_20150709.DisableStageTransition',
  describeRoute({
    operationId: 'DisableStageTransition',
    description:
      'Prevents artifacts in a pipeline from transitioning to the next stage in the pipeline.',
    responses: {
      '200': { description: 'Success' },
      '480': {
        description: 'ValidationException',
        content: { 'application/json': { schema: resolver(ValidationExceptionSchema) } },
      },
      '481': {
        description: 'PipelineNotFoundException',
        content: { 'application/json': { schema: resolver(PipelineNotFoundExceptionSchema) } },
      },
      '482': {
        description: 'StageNotFoundException',
        content: { 'application/json': { schema: resolver(StageNotFoundExceptionSchema) } },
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
      'x-amz-target': "'CodePipeline_20150709.DisableStageTransition'",
    }),
  ),
  validator('json', DisableStageTransitionInputSchema),
  (c) => { throw new Error('Not implemented') },
)
