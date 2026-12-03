import { Hono } from 'hono'
import { postXAmzTargetIoTSecuredTunnelingRotateTunnelAccessTokenHandler } from '../routes'

export const xAmzTargetIoTSecuredTunnelingRotateTunnelAccessTokenHandler = new Hono().post(
  '/#X-Amz-Target=IoTSecuredTunneling.RotateTunnelAccessToken',
  postXAmzTargetIoTSecuredTunnelingRotateTunnelAccessTokenHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
