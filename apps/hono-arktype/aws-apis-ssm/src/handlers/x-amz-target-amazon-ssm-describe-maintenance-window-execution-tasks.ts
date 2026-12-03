import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { DescribeMaintenanceWindowExecutionTasksRequestSchema } from '../components'

export const xAmzTargetAmazonSsmDescribeMaintenanceWindowExecutionTasksHandler = new Hono().post(
  '/#X-Amz-Target=AmazonSSM.DescribeMaintenanceWindowExecutionTasks',
  sValidator('query', type({ 'MaxResults?': 'string', 'NextToken?': 'string' })),
  sValidator(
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
  sValidator('json', DescribeMaintenanceWindowExecutionTasksRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
