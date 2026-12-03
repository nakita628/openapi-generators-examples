import { Hono } from 'hono'
import { postXAmzTargetLightsail20161128GetOperationsForResourceHandler } from '../routes'

export const xAmzTargetLightsail20161128GetOperationsForResourceHandler = new Hono().post(
  '/#X-Amz-Target=Lightsail_20161128.GetOperationsForResource',
  postXAmzTargetLightsail20161128GetOperationsForResourceHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
