import { Hono } from 'hono'
import { postXAmzTargetAmazonSSMDescribeMaintenanceWindowTasksHandler } from '../routes'

export const xAmzTargetAmazonSsmDescribeMaintenanceWindowTasksHandler = new Hono().post(
  '/#X-Amz-Target=AmazonSSM.DescribeMaintenanceWindowTasks',
  postXAmzTargetAmazonSSMDescribeMaintenanceWindowTasksHandler(
    async (c, { query, header, json }) => { throw new Error('Not implemented') },
  ),
)
