import { Hono } from 'hono'
import { postXAmzTargetPhotonAdminProxyServiceCopyImageHandler } from '../routes'

export const xAmzTargetPhotonAdminProxyServiceCopyImageHandler = new Hono().post(
  '/#X-Amz-Target=PhotonAdminProxyService.CopyImage',
  postXAmzTargetPhotonAdminProxyServiceCopyImageHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
