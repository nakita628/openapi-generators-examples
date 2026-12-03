import { Hono } from 'hono'
import { postXAmzTargetPhotonAdminProxyServiceUpdateApplicationHandler } from '../routes'

export const xAmzTargetPhotonAdminProxyServiceUpdateApplicationHandler = new Hono().post(
  '/#X-Amz-Target=PhotonAdminProxyService.UpdateApplication',
  postXAmzTargetPhotonAdminProxyServiceUpdateApplicationHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
