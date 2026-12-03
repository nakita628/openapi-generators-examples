import { Hono } from 'hono'
import { postXAmzTargetPhotonAdminProxyServiceCreateStackHandler } from '../routes'

export const xAmzTargetPhotonAdminProxyServiceCreateStackHandler = new Hono().post(
  '/#X-Amz-Target=PhotonAdminProxyService.CreateStack',
  postXAmzTargetPhotonAdminProxyServiceCreateStackHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
