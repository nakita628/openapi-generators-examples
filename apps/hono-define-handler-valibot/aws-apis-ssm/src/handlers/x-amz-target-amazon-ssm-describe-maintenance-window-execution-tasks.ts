import { Hono } from 'hono'
import { postXAmzTargetAmazonSSMDescribeMaintenanceWindowExecutionTasksHandler } from '../routes'

export const xAmzTargetAmazonSsmDescribeMaintenanceWindowExecutionTasksHandler = new Hono().post(
  '/#X-Amz-Target=AmazonSSM.DescribeMaintenanceWindowExecutionTasks',
  postXAmzTargetAmazonSSMDescribeMaintenanceWindowExecutionTasksHandler(
    async (c, { query, header, json }) => { throw new Error('Not implemented') },
  ),
)
