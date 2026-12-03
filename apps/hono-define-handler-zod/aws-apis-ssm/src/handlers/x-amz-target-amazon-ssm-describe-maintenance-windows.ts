import { Hono } from 'hono'
import { postXAmzTargetAmazonSSMDescribeMaintenanceWindowsHandler } from '../routes'

export const xAmzTargetAmazonSsmDescribeMaintenanceWindowsHandler = new Hono().post(
  '/#X-Amz-Target=AmazonSSM.DescribeMaintenanceWindows',
  postXAmzTargetAmazonSSMDescribeMaintenanceWindowsHandler(
    async (c, { query, header, json }) => { throw new Error('Not implemented') },
  ),
)
