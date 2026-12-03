import { Hono } from 'hono'
import { postXAmzTargetAmazonSSMDescribeMaintenanceWindowsForTargetHandler } from '../routes'

export const xAmzTargetAmazonSsmDescribeMaintenanceWindowsForTargetHandler = new Hono().post(
  '/#X-Amz-Target=AmazonSSM.DescribeMaintenanceWindowsForTarget',
  postXAmzTargetAmazonSSMDescribeMaintenanceWindowsForTargetHandler(
    async (c, { query, header, json }) => { throw new Error('Not implemented') },
  ),
)
