import { Hono } from 'hono'
import { postXAmzTargetAmazonSSMDescribeMaintenanceWindowExecutionsHandler } from '../routes'

export const xAmzTargetAmazonSsmDescribeMaintenanceWindowExecutionsHandler = new Hono().post(
  '/#X-Amz-Target=AmazonSSM.DescribeMaintenanceWindowExecutions',
  postXAmzTargetAmazonSSMDescribeMaintenanceWindowExecutionsHandler(
    async (c, { query, header, json }) => { throw new Error('Not implemented') },
  ),
)
