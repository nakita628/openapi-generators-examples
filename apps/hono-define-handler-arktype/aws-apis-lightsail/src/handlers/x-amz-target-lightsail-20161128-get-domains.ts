import { Hono } from 'hono'
import { postXAmzTargetLightsail20161128GetDomainsHandler } from '../routes'

export const xAmzTargetLightsail20161128GetDomainsHandler = new Hono().post(
  '/#X-Amz-Target=Lightsail_20161128.GetDomains',
  postXAmzTargetLightsail20161128GetDomainsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
