import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  PipelineNotFoundExceptionSchema,
  PipelineDeletedExceptionSchema,
  InternalServiceErrorSchema,
  InvalidRequestExceptionSchema,
  TaskNotFoundExceptionSchema,
  SetTaskStatusOutputSchema,
  SetTaskStatusInputSchema,
} from '../components'

export const xAmzTargetDataPipelineSetTaskStatusHandler = new Hono().post(
  '/#X-Amz-Target=DataPipeline.SetTaskStatus',
  describeRoute({
    operationId: 'SetTaskStatus',
    description:
      'Task runners call <code>SetTaskStatus</code> to notify AWS Data Pipeline that a task is completed and provide information about the final status. A task runner makes this call regardless of whether the task was sucessful. A task runner does not need to call <code>SetTaskStatus</code> for tasks that are canceled by the web service during a call to <a>ReportTaskProgress</a>.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(SetTaskStatusOutputSchema) } },
      },
      '480': {
        description: 'InternalServiceError',
        content: { 'application/json': { schema: resolver(InternalServiceErrorSchema) } },
      },
      '481': {
        description: 'TaskNotFoundException',
        content: { 'application/json': { schema: resolver(TaskNotFoundExceptionSchema) } },
      },
      '482': {
        description: 'InvalidRequestException',
        content: { 'application/json': { schema: resolver(InvalidRequestExceptionSchema) } },
      },
      '483': {
        description: 'PipelineNotFoundException',
        content: { 'application/json': { schema: resolver(PipelineNotFoundExceptionSchema) } },
      },
      '484': {
        description: 'PipelineDeletedException',
        content: { 'application/json': { schema: resolver(PipelineDeletedExceptionSchema) } },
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
      'x-amz-target': z.literal('DataPipeline.SetTaskStatus'),
    }),
  ),
  validator('json', SetTaskStatusInputSchema),
  (c) => { throw new Error('Not implemented') },
)
