import { Hono } from 'hono'
import { postXAmzTargetPhotonAdminProxyServiceEnableUserHandler } from '../routes'

export const xAmzTargetPhotonAdminProxyServiceEnableUserHandler = new Hono().post(
  '/#X-Amz-Target=PhotonAdminProxyService.EnableUser',
  postXAmzTargetPhotonAdminProxyServiceEnableUserHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
