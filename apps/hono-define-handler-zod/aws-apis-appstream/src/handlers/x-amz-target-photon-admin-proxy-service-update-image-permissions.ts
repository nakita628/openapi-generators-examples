import { Hono } from 'hono'
import { postXAmzTargetPhotonAdminProxyServiceUpdateImagePermissionsHandler } from '../routes'

export const xAmzTargetPhotonAdminProxyServiceUpdateImagePermissionsHandler = new Hono().post(
  '/#X-Amz-Target=PhotonAdminProxyService.UpdateImagePermissions',
  postXAmzTargetPhotonAdminProxyServiceUpdateImagePermissionsHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
