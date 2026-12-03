import { Hono } from 'hono'
import { postXAmzTargetLightsail20161128DeleteDomainEntryHandler } from '../routes'

export const xAmzTargetLightsail20161128DeleteDomainEntryHandler = new Hono().post(
  '/#X-Amz-Target=Lightsail_20161128.DeleteDomainEntry',
  postXAmzTargetLightsail20161128DeleteDomainEntryHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
