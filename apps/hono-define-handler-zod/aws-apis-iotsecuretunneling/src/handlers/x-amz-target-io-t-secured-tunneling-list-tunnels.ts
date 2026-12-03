import { Hono } from 'hono'
import { postXAmzTargetIoTSecuredTunnelingListTunnelsHandler } from '../routes'

export const xAmzTargetIoTSecuredTunnelingListTunnelsHandler = new Hono().post(
  '/#X-Amz-Target=IoTSecuredTunneling.ListTunnels',
  postXAmzTargetIoTSecuredTunnelingListTunnelsHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)
