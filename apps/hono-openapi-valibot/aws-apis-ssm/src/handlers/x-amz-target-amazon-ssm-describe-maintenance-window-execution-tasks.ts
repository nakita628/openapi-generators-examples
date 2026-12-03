import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  InternalServerErrorSchema,
  DoesNotExistExceptionSchema,
  DescribeMaintenanceWindowExecutionTasksResultSchema,
  DescribeMaintenanceWindowExecutionTasksRequestSchema,
} from '../components'

export const xAmzTargetAmazonSsmDescribeMaintenanceWindowExecutionTasksHandler = new Hono().post(
  '/#X-Amz-Target=AmazonSSM.DescribeMaintenanceWindowExecutionTasks',
  describeRoute({
    operationId: 'DescribeMaintenanceWindowExecutionTasks',
    description: 'For a given maintenance window execution, lists the tasks that were run.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(DescribeMaintenanceWindowExecutionTasksResultSchema),
          },
        },
      },
      '480': {
        description: 'DoesNotExistException',
        content: { 'application/json': { schema: resolver(DoesNotExistExceptionSchema) } },
      },
      '481': {
        description: 'InternalServerError',
        content: { 'application/json': { schema: resolver(InternalServerErrorSchema) } },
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
      'x-amz-target': v.literal('AmazonSSM.DescribeMaintenanceWindowExecutionTasks'),
    }),
  ),
  validator('json', DescribeMaintenanceWindowExecutionTasksRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
