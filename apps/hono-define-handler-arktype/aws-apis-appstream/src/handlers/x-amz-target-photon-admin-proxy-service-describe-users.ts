import { Hono } from 'hono'
import { postXAmzTargetPhotonAdminProxyServiceDescribeUsersHandler } from '../routes'

export const xAmzTargetPhotonAdminProxyServiceDescribeUsersHandler = new Hono().post(
  '/#X-Amz-Target=PhotonAdminProxyService.DescribeUsers',
  postXAmzTargetPhotonAdminProxyServiceDescribeUsersHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
