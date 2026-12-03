import { Hono } from 'hono'
import { postXAmzTargetPhotonAdminProxyServiceDescribeImagesHandler } from '../routes'

export const xAmzTargetPhotonAdminProxyServiceDescribeImagesHandler = new Hono().post(
  '/#X-Amz-Target=PhotonAdminProxyService.DescribeImages',
  postXAmzTargetPhotonAdminProxyServiceDescribeImagesHandler(
    async (c, { query, header, json }) => { throw new Error('Not implemented') },
  ),
)
