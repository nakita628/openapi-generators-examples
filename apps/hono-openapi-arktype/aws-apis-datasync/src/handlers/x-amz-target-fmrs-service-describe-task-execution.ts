import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  InvalidRequestExceptionSchema,
  InternalExceptionSchema,
  DescribeTaskExecutionResponseSchema,
  DescribeTaskExecutionRequestSchema,
} from '../components'

export const xAmzTargetFmrsServiceDescribeTaskExecutionHandler = new Hono().post(
  '/#X-Amz-Target=FmrsService.DescribeTaskExecution',
  describeRoute({
    operationId: 'DescribeTaskExecution',
    description: 'Returns detailed metadata about a task that is being executed.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(DescribeTaskExecutionResponseSchema) } },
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
      'x-amz-target': "'FmrsService.DescribeTaskExecution'",
    }),
  ),
  validator('json', DescribeTaskExecutionRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
