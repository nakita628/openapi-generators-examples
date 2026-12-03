import { Hono } from 'hono'
import { postXAmzTargetIoTSecuredTunnelingOpenTunnelHandler } from '../routes'

export const xAmzTargetIoTSecuredTunnelingOpenTunnelHandler = new Hono().post(
  '/#X-Amz-Target=IoTSecuredTunneling.OpenTunnel',
  postXAmzTargetIoTSecuredTunnelingOpenTunnelHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
