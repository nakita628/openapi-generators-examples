import { Hono } from 'hono'
import { postXAmzTargetIoTSecuredTunnelingDescribeTunnelHandler } from '../routes'

export const xAmzTargetIoTSecuredTunnelingDescribeTunnelHandler = new Hono().post(
  '/#X-Amz-Target=IoTSecuredTunneling.DescribeTunnel',
  postXAmzTargetIoTSecuredTunnelingDescribeTunnelHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
