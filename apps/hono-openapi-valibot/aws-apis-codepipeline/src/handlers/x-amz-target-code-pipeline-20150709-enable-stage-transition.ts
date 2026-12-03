import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  ValidationExceptionSchema,
  PipelineNotFoundExceptionSchema,
  StageNotFoundExceptionSchema,
  EnableStageTransitionInputSchema,
} from '../components'

export const xAmzTargetCodePipeline20150709EnableStageTransitionHandler = new Hono().post(
  '/#X-Amz-Target=CodePipeline_20150709.EnableStageTransition',
  describeRoute({
    operationId: 'EnableStageTransition',
    description: 'Enables artifacts in a pipeline to transition to a stage in a pipeline.',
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
    v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('CodePipeline_20150709.EnableStageTransition'),
    }),
  ),
  validator('json', EnableStageTransitionInputSchema),
  (c) => { throw new Error('Not implemented') },
)
