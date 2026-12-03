import { Hono } from 'hono'
import { postXAmzTargetPhotonAdminProxyServiceUpdateStackHandler } from '../routes'

export const xAmzTargetPhotonAdminProxyServiceUpdateStackHandler = new Hono().post(
  '/#X-Amz-Target=PhotonAdminProxyService.UpdateStack',
  postXAmzTargetPhotonAdminProxyServiceUpdateStackHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
