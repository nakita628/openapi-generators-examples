import { Hono } from 'hono'
import { postXAmzTargetPhotonAdminProxyServiceDescribeImagePermissionsHandler } from '../routes'

export const xAmzTargetPhotonAdminProxyServiceDescribeImagePermissionsHandler = new Hono().post(
  '/#X-Amz-Target=PhotonAdminProxyService.DescribeImagePermissions',
  postXAmzTargetPhotonAdminProxyServiceDescribeImagePermissionsHandler(
    async (c, { query, header, json }) => { throw new Error('Not implemented') },
  ),
)
