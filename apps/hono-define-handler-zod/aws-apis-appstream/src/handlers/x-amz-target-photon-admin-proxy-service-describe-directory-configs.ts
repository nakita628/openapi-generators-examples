import { Hono } from 'hono'
import { postXAmzTargetPhotonAdminProxyServiceDescribeDirectoryConfigsHandler } from '../routes'

export const xAmzTargetPhotonAdminProxyServiceDescribeDirectoryConfigsHandler = new Hono().post(
  '/#X-Amz-Target=PhotonAdminProxyService.DescribeDirectoryConfigs',
  postXAmzTargetPhotonAdminProxyServiceDescribeDirectoryConfigsHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
