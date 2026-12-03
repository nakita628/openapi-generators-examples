import { Hono } from 'hono'
import { postXAmzTargetAmazonSSMUpdateMaintenanceWindowTaskHandler } from '../routes'

export const xAmzTargetAmazonSsmUpdateMaintenanceWindowTaskHandler = new Hono().post(
  '/#X-Amz-Target=AmazonSSM.UpdateMaintenanceWindowTask',
  postXAmzTargetAmazonSSMUpdateMaintenanceWindowTaskHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
