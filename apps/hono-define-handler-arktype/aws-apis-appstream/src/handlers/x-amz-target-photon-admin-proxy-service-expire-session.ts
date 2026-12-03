import { Hono } from 'hono'
import { postXAmzTargetPhotonAdminProxyServiceExpireSessionHandler } from '../routes'

export const xAmzTargetPhotonAdminProxyServiceExpireSessionHandler = new Hono().post(
  '/#X-Amz-Target=PhotonAdminProxyService.ExpireSession',
  postXAmzTargetPhotonAdminProxyServiceExpireSessionHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
