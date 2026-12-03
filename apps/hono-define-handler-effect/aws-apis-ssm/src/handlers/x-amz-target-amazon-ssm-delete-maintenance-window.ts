import { Hono } from 'hono'
import { postXAmzTargetAmazonSSMDeleteMaintenanceWindowHandler } from '../routes'

export const xAmzTargetAmazonSsmDeleteMaintenanceWindowHandler = new Hono().post(
  '/#X-Amz-Target=AmazonSSM.DeleteMaintenanceWindow',
  postXAmzTargetAmazonSSMDeleteMaintenanceWindowHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
