import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  PipelineNotFoundExceptionSchema,
  PipelineDeletedExceptionSchema,
  InternalServiceErrorSchema,
  InvalidRequestExceptionSchema,
  SetStatusInputSchema,
} from '../components'

export const xAmzTargetDataPipelineSetStatusHandler = new Hono().post(
  '/#X-Amz-Target=DataPipeline.SetStatus',
  describeRoute({
    operationId: 'SetStatus',
    description:
      'Requests that the status of the specified physical or logical pipeline objects be updated in the specified pipeline. This update might not occur immediately, but is eventually consistent. The status that can be set depends on the type of object (for example, DataNode or Activity). You cannot perform this operation on <code>FINISHED</code> pipelines and attempting to do so returns <code>InvalidRequestException</code>.',
    responses: {
      '200': { description: 'Success' },
      '480': {
        description: 'PipelineNotFoundException',
        content: { 'application/json': { schema: resolver(PipelineNotFoundExceptionSchema) } },
      },
      '481': {
        description: 'PipelineDeletedException',
        content: { 'application/json': { schema: resolver(PipelineDeletedExceptionSchema) } },
      },
      '482': {
        description: 'InternalServiceError',
        content: { 'application/json': { schema: resolver(InternalServiceErrorSchema) } },
      },
      '483': {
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
      'x-amz-target': "'DataPipeline.SetStatus'",
    }),
  ),
  validator('json', SetStatusInputSchema),
  (c) => { throw new Error('Not implemented') },
)
