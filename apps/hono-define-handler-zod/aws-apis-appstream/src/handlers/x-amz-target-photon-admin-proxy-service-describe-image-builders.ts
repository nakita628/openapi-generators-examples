import { Hono } from 'hono'
import { postXAmzTargetPhotonAdminProxyServiceDescribeImageBuildersHandler } from '../routes'

export const xAmzTargetPhotonAdminProxyServiceDescribeImageBuildersHandler = new Hono().post(
  '/#X-Amz-Target=PhotonAdminProxyService.DescribeImageBuilders',
  postXAmzTargetPhotonAdminProxyServiceDescribeImageBuildersHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
