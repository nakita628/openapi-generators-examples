import { Hono } from 'hono'
import { postXAmzTargetLightsail20161128CreateDomainHandler } from '../routes'

export const xAmzTargetLightsail20161128CreateDomainHandler = new Hono().post(
  '/#X-Amz-Target=Lightsail_20161128.CreateDomain',
  postXAmzTargetLightsail20161128CreateDomainHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
