import { Hono } from 'hono'
import { postXAmzTargetAmazonSSMUpdateMaintenanceWindowTargetHandler } from '../routes'

export const xAmzTargetAmazonSsmUpdateMaintenanceWindowTargetHandler = new Hono().post(
  '/#X-Amz-Target=AmazonSSM.UpdateMaintenanceWindowTarget',
  postXAmzTargetAmazonSSMUpdateMaintenanceWindowTargetHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
