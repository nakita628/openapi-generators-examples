import { Hono } from 'hono'
import { postXAmzTargetAmazonSSMDeregisterTargetFromMaintenanceWindowHandler } from '../routes'

export const xAmzTargetAmazonSsmDeregisterTargetFromMaintenanceWindowHandler = new Hono().post(
  '/#X-Amz-Target=AmazonSSM.DeregisterTargetFromMaintenanceWindow',
  postXAmzTargetAmazonSSMDeregisterTargetFromMaintenanceWindowHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
