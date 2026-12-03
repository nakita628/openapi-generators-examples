import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
    type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'FmrsService.UpdateTask'",
    }),
  ),
  validator('json', UpdateTaskRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
