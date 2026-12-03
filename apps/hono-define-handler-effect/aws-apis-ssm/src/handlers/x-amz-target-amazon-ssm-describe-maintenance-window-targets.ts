import { Hono } from 'hono'
import { postXAmzTargetAmazonSSMDescribeMaintenanceWindowTargetsHandler } from '../routes'

export const xAmzTargetAmazonSsmDescribeMaintenanceWindowTargetsHandler = new Hono().post(
  '/#X-Amz-Target=AmazonSSM.DescribeMaintenanceWindowTargets',
  postXAmzTargetAmazonSSMDescribeMaintenanceWindowTargetsHandler(
    async (c, { query, header, json }) => { throw new Error('Not implemented') },
  ),
)
