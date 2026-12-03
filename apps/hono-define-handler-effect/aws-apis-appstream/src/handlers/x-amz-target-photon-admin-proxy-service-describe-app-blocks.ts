import { Hono } from 'hono'
import { postXAmzTargetPhotonAdminProxyServiceDescribeAppBlocksHandler } from '../routes'

export const xAmzTargetPhotonAdminProxyServiceDescribeAppBlocksHandler = new Hono().post(
  '/#X-Amz-Target=PhotonAdminProxyService.DescribeAppBlocks',
  postXAmzTargetPhotonAdminProxyServiceDescribeAppBlocksHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
