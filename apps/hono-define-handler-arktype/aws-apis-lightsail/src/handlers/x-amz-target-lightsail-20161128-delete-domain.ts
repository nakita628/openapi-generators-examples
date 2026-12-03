import { Hono } from 'hono'
import { postXAmzTargetLightsail20161128DeleteDomainHandler } from '../routes'

export const xAmzTargetLightsail20161128DeleteDomainHandler = new Hono().post(
  '/#X-Amz-Target=Lightsail_20161128.DeleteDomain',
  postXAmzTargetLightsail20161128DeleteDomainHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
