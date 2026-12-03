import { Hono } from 'hono'
import { postXAmzTargetPhotonAdminProxyServiceDeleteImagePermissionsHandler } from '../routes'

export const xAmzTargetPhotonAdminProxyServiceDeleteImagePermissionsHandler = new Hono().post(
  '/#X-Amz-Target=PhotonAdminProxyService.DeleteImagePermissions',
  postXAmzTargetPhotonAdminProxyServiceDeleteImagePermissionsHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
