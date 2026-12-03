import { Hono } from 'hono'
import { postXAmzTargetPhotonAdminProxyServiceDescribeEntitlementsHandler } from '../routes'

export const xAmzTargetPhotonAdminProxyServiceDescribeEntitlementsHandler = new Hono().post(
  '/#X-Amz-Target=PhotonAdminProxyService.DescribeEntitlements',
  postXAmzTargetPhotonAdminProxyServiceDescribeEntitlementsHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
