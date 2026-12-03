import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
  validator('query', type({ 'MaxResults?': 'string', 'NextToken?': 'string' })),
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
      'x-amz-target': "'AmazonSSM.DescribeMaintenanceWindowSchedule'",
    }),
  ),
  validator('json', DescribeMaintenanceWindowScheduleRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
