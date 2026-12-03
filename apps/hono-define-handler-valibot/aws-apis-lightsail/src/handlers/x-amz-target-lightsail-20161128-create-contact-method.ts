import { Hono } from 'hono'
import { postXAmzTargetLightsail20161128CreateContactMethodHandler } from '../routes'

export const xAmzTargetLightsail20161128CreateContactMethodHandler = new Hono().post(
  '/#X-Amz-Target=Lightsail_20161128.CreateContactMethod',
  postXAmzTargetLightsail20161128CreateContactMethodHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
