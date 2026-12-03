import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
      'x-amz-target': "'AmazonSSM.DescribeMaintenanceWindowExecutionTasks'",
    }),
  ),
  validator('json', DescribeMaintenanceWindowExecutionTasksRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
