import { Hono } from 'hono'
import { postXAmzTargetLightsail20161128GetOperationHandler } from '../routes'

export const xAmzTargetLightsail20161128GetOperationHandler = new Hono().post(
  '/#X-Amz-Target=Lightsail_20161128.GetOperation',
  postXAmzTargetLightsail20161128GetOperationHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
