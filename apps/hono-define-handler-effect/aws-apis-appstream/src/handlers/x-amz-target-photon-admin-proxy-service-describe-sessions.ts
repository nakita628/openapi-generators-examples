import { Hono } from 'hono'
import { postXAmzTargetPhotonAdminProxyServiceDescribeSessionsHandler } from '../routes'

export const xAmzTargetPhotonAdminProxyServiceDescribeSessionsHandler = new Hono().post(
  '/#X-Amz-Target=PhotonAdminProxyService.DescribeSessions',
  postXAmzTargetPhotonAdminProxyServiceDescribeSessionsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
