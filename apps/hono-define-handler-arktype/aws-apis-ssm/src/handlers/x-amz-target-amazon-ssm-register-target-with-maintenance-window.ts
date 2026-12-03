import { Hono } from 'hono'
import { postXAmzTargetAmazonSSMRegisterTargetWithMaintenanceWindowHandler } from '../routes'

export const xAmzTargetAmazonSsmRegisterTargetWithMaintenanceWindowHandler = new Hono().post(
  '/#X-Amz-Target=AmazonSSM.RegisterTargetWithMaintenanceWindow',
  postXAmzTargetAmazonSSMRegisterTargetWithMaintenanceWindowHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
