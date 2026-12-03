import { Hono } from 'hono'
import { postXAmzTargetAmazonSSMGetMaintenanceWindowHandler } from '../routes'

export const xAmzTargetAmazonSsmGetMaintenanceWindowHandler = new Hono().post(
  '/#X-Amz-Target=AmazonSSM.GetMaintenanceWindow',
  postXAmzTargetAmazonSSMGetMaintenanceWindowHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
