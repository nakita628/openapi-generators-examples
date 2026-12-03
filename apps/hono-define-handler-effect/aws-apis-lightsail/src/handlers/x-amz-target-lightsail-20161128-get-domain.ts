import { Hono } from 'hono'
import { postXAmzTargetLightsail20161128GetDomainHandler } from '../routes'

export const xAmzTargetLightsail20161128GetDomainHandler = new Hono().post(
  '/#X-Amz-Target=Lightsail_20161128.GetDomain',
  postXAmzTargetLightsail20161128GetDomainHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
