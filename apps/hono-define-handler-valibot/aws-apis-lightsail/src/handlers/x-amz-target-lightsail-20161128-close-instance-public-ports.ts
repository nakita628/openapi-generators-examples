import { Hono } from 'hono'
import { postXAmzTargetLightsail20161128CloseInstancePublicPortsHandler } from '../routes'

export const xAmzTargetLightsail20161128CloseInstancePublicPortsHandler = new Hono().post(
  '/#X-Amz-Target=Lightsail_20161128.CloseInstancePublicPorts',
  postXAmzTargetLightsail20161128CloseInstancePublicPortsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
