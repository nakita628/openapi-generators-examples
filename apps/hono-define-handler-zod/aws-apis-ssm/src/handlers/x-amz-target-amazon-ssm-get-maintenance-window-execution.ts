import { Hono } from 'hono'
import { postXAmzTargetAmazonSSMGetMaintenanceWindowExecutionHandler } from '../routes'

export const xAmzTargetAmazonSsmGetMaintenanceWindowExecutionHandler = new Hono().post(
  '/#X-Amz-Target=AmazonSSM.GetMaintenanceWindowExecution',
  postXAmzTargetAmazonSSMGetMaintenanceWindowExecutionHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
