import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  ValidationExceptionSchema,
  PipelineNotFoundExceptionSchema,
  GetPipelineOutputSchema,
  GetPipelineInputSchema,
  PipelineVersionNotFoundExceptionSchema,
} from '../components'

export const xAmzTargetCodePipeline20150709GetPipelineHandler = new Hono().post(
  '/#X-Amz-Target=CodePipeline_20150709.GetPipeline',
  describeRoute({
    operationId: 'GetPipeline',
    description:
      'Returns the metadata, structure, stages, and actions of a pipeline. Can be used to return the entire structure of a pipeline in JSON format, which can then be modified and used to update the pipeline structure with <a>UpdatePipeline</a>.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(GetPipelineOutputSchema) } },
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
        description: 'PipelineVersionNotFoundException',
        content: {
          'application/json': { schema: resolver(PipelineVersionNotFoundExceptionSchema) },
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
      'x-amz-target': "'CodePipeline_20150709.GetPipeline'",
    }),
  ),
  validator('json', GetPipelineInputSchema),
  (c) => { throw new Error('Not implemented') },
)
