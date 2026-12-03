import { Hono } from 'hono'
import { postXAmzTargetPhotonAdminProxyServiceUntagResourceHandler } from '../routes'

export const xAmzTargetPhotonAdminProxyServiceUntagResourceHandler = new Hono().post(
  '/#X-Amz-Target=PhotonAdminProxyService.UntagResource',
  postXAmzTargetPhotonAdminProxyServiceUntagResourceHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
