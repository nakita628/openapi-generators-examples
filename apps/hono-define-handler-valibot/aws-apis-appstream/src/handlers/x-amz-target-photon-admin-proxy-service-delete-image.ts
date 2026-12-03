import { Hono } from 'hono'
import { postXAmzTargetPhotonAdminProxyServiceDeleteImageHandler } from '../routes'

export const xAmzTargetPhotonAdminProxyServiceDeleteImageHandler = new Hono().post(
  '/#X-Amz-Target=PhotonAdminProxyService.DeleteImage',
  postXAmzTargetPhotonAdminProxyServiceDeleteImageHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
