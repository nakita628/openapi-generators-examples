import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  ValidationExceptionSchema,
  PipelineNotFoundExceptionSchema,
  GetPipelineExecutionOutputSchema,
  GetPipelineExecutionInputSchema,
  PipelineExecutionNotFoundExceptionSchema,
} from '../components'

export const xAmzTargetCodePipeline20150709GetPipelineExecutionHandler = new Hono().post(
  '/#X-Amz-Target=CodePipeline_20150709.GetPipelineExecution',
  describeRoute({
    operationId: 'GetPipelineExecution',
    description:
      'Returns information about an execution of a pipeline, including details about artifacts, the pipeline execution ID, and the name, version, and status of the pipeline.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(GetPipelineExecutionOutputSchema) } },
      },
      '480': {
        description: 'ValidationException',
        content: { 'application/json': { schema: resolver(ValidationExceptionSchema) } },
      },
      '481': {
        description: 'PipelineNotFoundException',
        content: { 'application/json': { schema: resolver(PipelineNotFoundExceptionSchema) } },
      },
      '482': {
        description: 'PipelineExecutionNotFoundException',
        content: {
          'application/json': { schema: resolver(PipelineExecutionNotFoundExceptionSchema) },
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
      'x-amz-target': v.literal('CodePipeline_20150709.GetPipelineExecution'),
    }),
  ),
  validator('json', GetPipelineExecutionInputSchema),
  (c) => { throw new Error('Not implemented') },
)
