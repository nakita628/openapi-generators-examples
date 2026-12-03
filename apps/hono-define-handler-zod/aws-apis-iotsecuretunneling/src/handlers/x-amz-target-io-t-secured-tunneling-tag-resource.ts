import { Hono } from 'hono'
import { postXAmzTargetIoTSecuredTunnelingTagResourceHandler } from '../routes'

export const xAmzTargetIoTSecuredTunnelingTagResourceHandler = new Hono().post(
  '/#X-Amz-Target=IoTSecuredTunneling.TagResource',
  postXAmzTargetIoTSecuredTunnelingTagResourceHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
