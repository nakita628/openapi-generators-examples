import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
    z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('DataPipeline.CreatePipeline'),
    }),
  ),
  validator('json', CreatePipelineInputSchema),
  (c) => { throw new Error('Not implemented') },
)
