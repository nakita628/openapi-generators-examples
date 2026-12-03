import { Hono } from 'hono'
import { postXAmzTargetLightsail20161128OpenInstancePublicPortsHandler } from '../routes'

export const xAmzTargetLightsail20161128OpenInstancePublicPortsHandler = new Hono().post(
  '/#X-Amz-Target=Lightsail_20161128.OpenInstancePublicPorts',
  postXAmzTargetLightsail20161128OpenInstancePublicPortsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
