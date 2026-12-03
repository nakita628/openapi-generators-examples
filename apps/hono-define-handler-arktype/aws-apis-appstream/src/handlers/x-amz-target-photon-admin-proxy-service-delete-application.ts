import { Hono } from 'hono'
import { postXAmzTargetPhotonAdminProxyServiceDeleteApplicationHandler } from '../routes'

export const xAmzTargetPhotonAdminProxyServiceDeleteApplicationHandler = new Hono().post(
  '/#X-Amz-Target=PhotonAdminProxyService.DeleteApplication',
  postXAmzTargetPhotonAdminProxyServiceDeleteApplicationHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
