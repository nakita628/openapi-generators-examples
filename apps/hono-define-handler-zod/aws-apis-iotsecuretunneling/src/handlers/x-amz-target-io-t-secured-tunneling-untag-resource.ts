import { Hono } from 'hono'
import { postXAmzTargetIoTSecuredTunnelingUntagResourceHandler } from '../routes'

export const xAmzTargetIoTSecuredTunnelingUntagResourceHandler = new Hono().post(
  '/#X-Amz-Target=IoTSecuredTunneling.UntagResource',
  postXAmzTargetIoTSecuredTunnelingUntagResourceHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
