import { Hono } from 'hono'
import { postXAmzTargetAmazonSSMCancelMaintenanceWindowExecutionHandler } from '../routes'

export const xAmzTargetAmazonSsmCancelMaintenanceWindowExecutionHandler = new Hono().post(
  '/#X-Amz-Target=AmazonSSM.CancelMaintenanceWindowExecution',
  postXAmzTargetAmazonSSMCancelMaintenanceWindowExecutionHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
