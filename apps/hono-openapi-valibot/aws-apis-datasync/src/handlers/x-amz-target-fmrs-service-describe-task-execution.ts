import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
    v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('FmrsService.DescribeTaskExecution'),
    }),
  ),
  validator('json', DescribeTaskExecutionRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
