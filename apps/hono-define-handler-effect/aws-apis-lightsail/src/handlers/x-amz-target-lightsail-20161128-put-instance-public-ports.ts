import { Hono } from 'hono'
import { postXAmzTargetLightsail20161128PutInstancePublicPortsHandler } from '../routes'

export const xAmzTargetLightsail20161128PutInstancePublicPortsHandler = new Hono().post(
  '/#X-Amz-Target=Lightsail_20161128.PutInstancePublicPorts',
  postXAmzTargetLightsail20161128PutInstancePublicPortsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
