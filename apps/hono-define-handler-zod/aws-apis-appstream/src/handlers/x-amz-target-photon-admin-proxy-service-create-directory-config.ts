import { Hono } from 'hono'
import { postXAmzTargetPhotonAdminProxyServiceCreateDirectoryConfigHandler } from '../routes'

export const xAmzTargetPhotonAdminProxyServiceCreateDirectoryConfigHandler = new Hono().post(
  '/#X-Amz-Target=PhotonAdminProxyService.CreateDirectoryConfig',
  postXAmzTargetPhotonAdminProxyServiceCreateDirectoryConfigHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
