import { Hono } from 'hono'
import { postXAmzTargetLightsail20161128GetOperationsHandler } from '../routes'

export const xAmzTargetLightsail20161128GetOperationsHandler = new Hono().post(
  '/#X-Amz-Target=Lightsail_20161128.GetOperations',
  postXAmzTargetLightsail20161128GetOperationsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
