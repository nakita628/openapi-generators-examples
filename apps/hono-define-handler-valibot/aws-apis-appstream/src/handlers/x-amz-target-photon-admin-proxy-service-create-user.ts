import { Hono } from 'hono'
import { postXAmzTargetPhotonAdminProxyServiceCreateUserHandler } from '../routes'

export const xAmzTargetPhotonAdminProxyServiceCreateUserHandler = new Hono().post(
  '/#X-Amz-Target=PhotonAdminProxyService.CreateUser',
  postXAmzTargetPhotonAdminProxyServiceCreateUserHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
