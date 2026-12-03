import { Hono } from 'hono'
import { postXAmzTargetPhotonAdminProxyServiceCreateStreamingURLHandler } from '../routes'

export const xAmzTargetPhotonAdminProxyServiceCreateStreamingUrlHandler = new Hono().post(
  '/#X-Amz-Target=PhotonAdminProxyService.CreateStreamingURL',
  postXAmzTargetPhotonAdminProxyServiceCreateStreamingURLHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
