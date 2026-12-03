import { Hono } from 'hono'
import { postXAmzTargetAmazonSSMRegisterTaskWithMaintenanceWindowHandler } from '../routes'

export const xAmzTargetAmazonSsmRegisterTaskWithMaintenanceWindowHandler = new Hono().post(
  '/#X-Amz-Target=AmazonSSM.RegisterTaskWithMaintenanceWindow',
  postXAmzTargetAmazonSSMRegisterTaskWithMaintenanceWindowHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
