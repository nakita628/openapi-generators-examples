import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  InternalServiceErrorSchema,
  InvalidRequestExceptionSchema,
  CreatePipelineOutputSchema,
  CreatePipelineInputSchema,
} from '../components'

export const xAmzTargetDataPipelineCreatePipelineHandler = new Hono().post(
  '/#X-Amz-Target=DataPipeline.CreatePipeline',
  describeRoute({
    operationId: 'CreatePipeline',
    description:
      'Creates a new, empty pipeline. Use <a>PutPipelineDefinition</a> to populate the pipeline.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(CreatePipelineOutputSchema) } },
      },
      '480': {
        description: 'InternalServiceError',
        content: { 'application/json': { schema: resolver(InternalServiceErrorSchema) } },
      },
      '481': {
        description: 'InvalidRequestException',
        content: { 'application/json': { schema: resolver(InvalidRequestExceptionSchema) } },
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
      'x-amz-target': "'DataPipeline.CreatePipeline'",
    }),
  ),
  validator('json', CreatePipelineInputSchema),
  (c) => { throw new Error('Not implemented') },
)
