import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  InvalidRequestExceptionSchema,
  InternalExceptionSchema,
  UpdateTaskResponseSchema,
  UpdateTaskRequestSchema,
} from '../components'

export const xAmzTargetFmrsServiceUpdateTaskHandler = new Hono().post(
  '/#X-Amz-Target=FmrsService.UpdateTask',
  describeRoute({
    operationId: 'UpdateTask',
    description: 'Updates the metadata associated with a task.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(UpdateTaskResponseSchema) } },
      },
      '480': {
        description: 'InvalidRequestException',
        content: { 'application/json': { schema: resolver(InvalidRequestExceptionSchema) } },
      },
      '481': {
        description: 'InternalException',
        content: { 'application/json': { schema: resolver(InternalExceptionSchema) } },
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
      'x-amz-target': z.literal('FmrsService.UpdateTask'),
    }),
  ),
  validator('json', UpdateTaskRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
