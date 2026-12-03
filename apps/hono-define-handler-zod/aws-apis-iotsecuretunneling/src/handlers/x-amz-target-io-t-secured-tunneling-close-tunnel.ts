import { Hono } from 'hono'
import { postXAmzTargetIoTSecuredTunnelingCloseTunnelHandler } from '../routes'

export const xAmzTargetIoTSecuredTunnelingCloseTunnelHandler = new Hono().post(
  '/#X-Amz-Target=IoTSecuredTunneling.CloseTunnel',
  postXAmzTargetIoTSecuredTunnelingCloseTunnelHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
