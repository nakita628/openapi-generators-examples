import { Hono } from 'hono'
import { postXAmzTargetIoTSecuredTunnelingListTagsForResourceHandler } from '../routes'

export const xAmzTargetIoTSecuredTunnelingListTagsForResourceHandler = new Hono().post(
  '/#X-Amz-Target=IoTSecuredTunneling.ListTagsForResource',
  postXAmzTargetIoTSecuredTunnelingListTagsForResourceHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
