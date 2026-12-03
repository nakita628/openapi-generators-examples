import { Hono } from 'hono'
import { postXAmzTargetAmazonSSMGetMaintenanceWindowExecutionTaskHandler } from '../routes'

export const xAmzTargetAmazonSsmGetMaintenanceWindowExecutionTaskHandler = new Hono().post(
  '/#X-Amz-Target=AmazonSSM.GetMaintenanceWindowExecutionTask',
  postXAmzTargetAmazonSSMGetMaintenanceWindowExecutionTaskHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
