import { Hono } from 'hono'
import { postXAmzTargetLightsail20161128CreateDomainEntryHandler } from '../routes'

export const xAmzTargetLightsail20161128CreateDomainEntryHandler = new Hono().post(
  '/#X-Amz-Target=Lightsail_20161128.CreateDomainEntry',
  postXAmzTargetLightsail20161128CreateDomainEntryHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
