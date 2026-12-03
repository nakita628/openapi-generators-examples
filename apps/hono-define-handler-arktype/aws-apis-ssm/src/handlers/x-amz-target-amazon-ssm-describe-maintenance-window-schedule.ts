import { Hono } from 'hono'
import { postXAmzTargetAmazonSSMDescribeMaintenanceWindowScheduleHandler } from '../routes'

export const xAmzTargetAmazonSsmDescribeMaintenanceWindowScheduleHandler = new Hono().post(
  '/#X-Amz-Target=AmazonSSM.DescribeMaintenanceWindowSchedule',
  postXAmzTargetAmazonSSMDescribeMaintenanceWindowScheduleHandler(
    async (c, { query, header, json }) => { throw new Error('Not implemented') },
  ),
)
