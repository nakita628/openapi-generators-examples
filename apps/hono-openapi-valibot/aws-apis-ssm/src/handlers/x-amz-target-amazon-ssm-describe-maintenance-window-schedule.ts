import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  InternalServerErrorSchema,
  DoesNotExistExceptionSchema,
  DescribeMaintenanceWindowScheduleResultSchema,
  DescribeMaintenanceWindowScheduleRequestSchema,
} from '../components'

export const xAmzTargetAmazonSsmDescribeMaintenanceWindowScheduleHandler = new Hono().post(
  '/#X-Amz-Target=AmazonSSM.DescribeMaintenanceWindowSchedule',
  describeRoute({
    operationId: 'DescribeMaintenanceWindowSchedule',
    description: 'Retrieves information about upcoming executions of a maintenance window.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': { schema: resolver(DescribeMaintenanceWindowScheduleResultSchema) },
        },
      },
      '480': {
        description: 'InternalServerError',
        content: { 'application/json': { schema: resolver(InternalServerErrorSchema) } },
      },
      '481': {
        description: 'DoesNotExistException',
        content: { 'application/json': { schema: resolver(DoesNotExistExceptionSchema) } },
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
      'x-amz-target': v.literal('AmazonSSM.DescribeMaintenanceWindowSchedule'),
    }),
  ),
  validator('json', DescribeMaintenanceWindowScheduleRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
