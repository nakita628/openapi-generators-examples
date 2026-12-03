import { Hono } from 'hono'
import { postXAmzTargetPhotonAdminProxyServiceTagResourceHandler } from '../routes'

export const xAmzTargetPhotonAdminProxyServiceTagResourceHandler = new Hono().post(
  '/#X-Amz-Target=PhotonAdminProxyService.TagResource',
  postXAmzTargetPhotonAdminProxyServiceTagResourceHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
