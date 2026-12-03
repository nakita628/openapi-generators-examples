import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  CancelTaskExecutionResponseSchema,
  CancelTaskExecutionRequestSchema,
  InvalidRequestExceptionSchema,
  InternalExceptionSchema,
} from '../components'

export const xAmzTargetFmrsServiceCancelTaskExecutionHandler = new Hono().post(
  '/#X-Amz-Target=FmrsService.CancelTaskExecution',
  describeRoute({
    operationId: 'CancelTaskExecution',
    description:
      "<p>Stops an DataSync task execution that's in progress. The transfer of some files are abruptly interrupted. File contents that're transferred to the destination might be incomplete or inconsistent with the source files.</p> <p>However, if you start a new task execution using the same task and allow it to finish, file content on the destination will be complete and consistent. This applies to other unexpected failures that interrupt a task execution. In all of these cases, DataSync successfully completes the transfer when you start the next task execution.</p>",
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(CancelTaskExecutionResponseSchema) } },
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
      'x-amz-target': "'FmrsService.CancelTaskExecution'",
    }),
  ),
  validator('json', CancelTaskExecutionRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
