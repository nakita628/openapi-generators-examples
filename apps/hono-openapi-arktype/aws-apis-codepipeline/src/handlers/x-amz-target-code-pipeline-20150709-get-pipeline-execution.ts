import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
    type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'CodePipeline_20150709.GetPipelineExecution'",
    }),
  ),
  validator('json', GetPipelineExecutionInputSchema),
  (c) => { throw new Error('Not implemented') },
)
