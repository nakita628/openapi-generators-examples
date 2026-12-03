import { Hono } from 'hono'
import { postXAmzTargetPhotonAdminProxyServiceDescribeApplicationsHandler } from '../routes'

export const xAmzTargetPhotonAdminProxyServiceDescribeApplicationsHandler = new Hono().post(
  '/#X-Amz-Target=PhotonAdminProxyService.DescribeApplications',
  postXAmzTargetPhotonAdminProxyServiceDescribeApplicationsHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
