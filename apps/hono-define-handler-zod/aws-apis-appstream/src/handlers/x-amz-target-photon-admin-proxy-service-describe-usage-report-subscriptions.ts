import { Hono } from 'hono'
import { postXAmzTargetPhotonAdminProxyServiceDescribeUsageReportSubscriptionsHandler } from '../routes'

export const xAmzTargetPhotonAdminProxyServiceDescribeUsageReportSubscriptionsHandler =
  new Hono().post(
    '/#X-Amz-Target=PhotonAdminProxyService.DescribeUsageReportSubscriptions',
    postXAmzTargetPhotonAdminProxyServiceDescribeUsageReportSubscriptionsHandler(
      async (c, { header, json }) => { throw new Error('Not implemented') },
    ),
  )
