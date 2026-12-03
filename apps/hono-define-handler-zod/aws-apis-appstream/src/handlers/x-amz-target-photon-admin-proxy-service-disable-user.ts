import { Hono } from 'hono'
import { postXAmzTargetPhotonAdminProxyServiceDisableUserHandler } from '../routes'

export const xAmzTargetPhotonAdminProxyServiceDisableUserHandler = new Hono().post(
  '/#X-Amz-Target=PhotonAdminProxyService.DisableUser',
  postXAmzTargetPhotonAdminProxyServiceDisableUserHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
