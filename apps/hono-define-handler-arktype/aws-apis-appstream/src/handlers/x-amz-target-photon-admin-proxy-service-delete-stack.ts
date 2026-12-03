import { Hono } from 'hono'
import { postXAmzTargetPhotonAdminProxyServiceDeleteStackHandler } from '../routes'

export const xAmzTargetPhotonAdminProxyServiceDeleteStackHandler = new Hono().post(
  '/#X-Amz-Target=PhotonAdminProxyService.DeleteStack',
  postXAmzTargetPhotonAdminProxyServiceDeleteStackHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
