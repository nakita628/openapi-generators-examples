import { Hono } from 'hono'
import { postXAmzTargetAmazonSSMCreateMaintenanceWindowHandler } from '../routes'

export const xAmzTargetAmazonSsmCreateMaintenanceWindowHandler = new Hono().post(
  '/#X-Amz-Target=AmazonSSM.CreateMaintenanceWindow',
  postXAmzTargetAmazonSSMCreateMaintenanceWindowHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
