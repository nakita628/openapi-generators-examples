import { Hono } from 'hono'
import { postXAmzTargetPhotonAdminProxyServiceCreateUpdatedImageHandler } from '../routes'

export const xAmzTargetPhotonAdminProxyServiceCreateUpdatedImageHandler = new Hono().post(
  '/#X-Amz-Target=PhotonAdminProxyService.CreateUpdatedImage',
  postXAmzTargetPhotonAdminProxyServiceCreateUpdatedImageHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
