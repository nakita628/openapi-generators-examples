import { Hono } from 'hono'
import { postXAmzTargetPhotonAdminProxyServiceDeleteDirectoryConfigHandler } from '../routes'

export const xAmzTargetPhotonAdminProxyServiceDeleteDirectoryConfigHandler = new Hono().post(
  '/#X-Amz-Target=PhotonAdminProxyService.DeleteDirectoryConfig',
  postXAmzTargetPhotonAdminProxyServiceDeleteDirectoryConfigHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
