import { Hono } from 'hono'
import { postXAmzTargetLightsail20161128GetContactMethodsHandler } from '../routes'

export const xAmzTargetLightsail20161128GetContactMethodsHandler = new Hono().post(
  '/#X-Amz-Target=Lightsail_20161128.GetContactMethods',
  postXAmzTargetLightsail20161128GetContactMethodsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
