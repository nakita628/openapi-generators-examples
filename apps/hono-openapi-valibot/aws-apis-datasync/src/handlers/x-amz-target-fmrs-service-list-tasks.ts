import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  InvalidRequestExceptionSchema,
  InternalExceptionSchema,
  ListTasksResponseSchema,
  ListTasksRequestSchema,
} from '../components'

export const xAmzTargetFmrsServiceListTasksHandler = new Hono().post(
  '/#X-Amz-Target=FmrsService.ListTasks',
  describeRoute({
    operationId: 'ListTasks',
    description: 'Returns a list of the DataSync tasks you created.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(ListTasksResponseSchema) } },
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
  validator('query', v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() }))),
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
      'x-amz-target': v.literal('FmrsService.ListTasks'),
    }),
  ),
  validator('json', ListTasksRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
