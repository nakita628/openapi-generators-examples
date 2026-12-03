import { Hono } from 'hono'
import { postXAmzTargetPhotonAdminProxyServiceDeleteAppBlockHandler } from '../routes'

export const xAmzTargetPhotonAdminProxyServiceDeleteAppBlockHandler = new Hono().post(
  '/#X-Amz-Target=PhotonAdminProxyService.DeleteAppBlock',
  postXAmzTargetPhotonAdminProxyServiceDeleteAppBlockHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
