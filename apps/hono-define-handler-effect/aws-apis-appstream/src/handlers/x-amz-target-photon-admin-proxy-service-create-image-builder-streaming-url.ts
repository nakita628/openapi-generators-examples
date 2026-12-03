import { Hono } from 'hono'
import { postXAmzTargetPhotonAdminProxyServiceCreateImageBuilderStreamingURLHandler } from '../routes'

export const xAmzTargetPhotonAdminProxyServiceCreateImageBuilderStreamingUrlHandler =
  new Hono().post(
    '/#X-Amz-Target=PhotonAdminProxyService.CreateImageBuilderStreamingURL',
    postXAmzTargetPhotonAdminProxyServiceCreateImageBuilderStreamingURLHandler(
      async (c, { header, json }) => { throw new Error('Not implemented') },
    ),
  )
