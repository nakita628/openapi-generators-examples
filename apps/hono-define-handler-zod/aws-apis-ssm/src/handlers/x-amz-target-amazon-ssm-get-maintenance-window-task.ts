import { Hono } from 'hono'
import { postXAmzTargetAmazonSSMGetMaintenanceWindowTaskHandler } from '../routes'

export const xAmzTargetAmazonSsmGetMaintenanceWindowTaskHandler = new Hono().post(
  '/#X-Amz-Target=AmazonSSM.GetMaintenanceWindowTask',
  postXAmzTargetAmazonSSMGetMaintenanceWindowTaskHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
