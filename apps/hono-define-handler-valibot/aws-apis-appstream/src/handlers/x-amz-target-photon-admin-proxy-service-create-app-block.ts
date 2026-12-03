import { Hono } from 'hono'
import { postXAmzTargetPhotonAdminProxyServiceCreateAppBlockHandler } from '../routes'

export const xAmzTargetPhotonAdminProxyServiceCreateAppBlockHandler = new Hono().post(
  '/#X-Amz-Target=PhotonAdminProxyService.CreateAppBlock',
  postXAmzTargetPhotonAdminProxyServiceCreateAppBlockHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
