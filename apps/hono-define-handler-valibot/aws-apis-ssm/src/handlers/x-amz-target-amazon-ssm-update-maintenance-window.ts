import { Hono } from 'hono'
import { postXAmzTargetAmazonSSMUpdateMaintenanceWindowHandler } from '../routes'

export const xAmzTargetAmazonSsmUpdateMaintenanceWindowHandler = new Hono().post(
  '/#X-Amz-Target=AmazonSSM.UpdateMaintenanceWindow',
  postXAmzTargetAmazonSSMUpdateMaintenanceWindowHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
