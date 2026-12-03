import { Hono } from 'hono'
import { postXAmzTargetPhotonAdminProxyServiceDescribeStacksHandler } from '../routes'

export const xAmzTargetPhotonAdminProxyServiceDescribeStacksHandler = new Hono().post(
  '/#X-Amz-Target=PhotonAdminProxyService.DescribeStacks',
  postXAmzTargetPhotonAdminProxyServiceDescribeStacksHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
