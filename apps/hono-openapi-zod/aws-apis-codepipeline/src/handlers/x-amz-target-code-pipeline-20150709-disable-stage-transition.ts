import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
    z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('CodePipeline_20150709.DisableStageTransition'),
    }),
  ),
  validator('json', DisableStageTransitionInputSchema),
  (c) => { throw new Error('Not implemented') },
)
