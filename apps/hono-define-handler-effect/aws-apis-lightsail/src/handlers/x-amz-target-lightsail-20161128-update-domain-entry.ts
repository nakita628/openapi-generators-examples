import { Hono } from 'hono'
import { postXAmzTargetLightsail20161128UpdateDomainEntryHandler } from '../routes'

export const xAmzTargetLightsail20161128UpdateDomainEntryHandler = new Hono().post(
  '/#X-Amz-Target=Lightsail_20161128.UpdateDomainEntry',
  postXAmzTargetLightsail20161128UpdateDomainEntryHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
