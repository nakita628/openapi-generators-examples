import { Hono } from 'hono'
import { postXAmzTargetAmazonSSMDeregisterTaskFromMaintenanceWindowHandler } from '../routes'

export const xAmzTargetAmazonSsmDeregisterTaskFromMaintenanceWindowHandler = new Hono().post(
  '/#X-Amz-Target=AmazonSSM.DeregisterTaskFromMaintenanceWindow',
  postXAmzTargetAmazonSSMDeregisterTaskFromMaintenanceWindowHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
