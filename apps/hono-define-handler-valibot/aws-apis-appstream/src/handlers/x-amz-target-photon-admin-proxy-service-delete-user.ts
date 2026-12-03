import { Hono } from 'hono'
import { postXAmzTargetPhotonAdminProxyServiceDeleteUserHandler } from '../routes'

export const xAmzTargetPhotonAdminProxyServiceDeleteUserHandler = new Hono().post(
  '/#X-Amz-Target=PhotonAdminProxyService.DeleteUser',
  postXAmzTargetPhotonAdminProxyServiceDeleteUserHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
