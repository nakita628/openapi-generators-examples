import { Hono } from 'hono'
import { postXAmzTargetPhotonAdminProxyServiceUpdateDirectoryConfigHandler } from '../routes'

export const xAmzTargetPhotonAdminProxyServiceUpdateDirectoryConfigHandler = new Hono().post(
  '/#X-Amz-Target=PhotonAdminProxyService.UpdateDirectoryConfig',
  postXAmzTargetPhotonAdminProxyServiceUpdateDirectoryConfigHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
