import { Hono } from 'hono'
import { postXAmzTargetPhotonAdminProxyServiceDeleteUsageReportSubscriptionHandler } from '../routes'

export const xAmzTargetPhotonAdminProxyServiceDeleteUsageReportSubscriptionHandler =
  new Hono().post(
    '/#X-Amz-Target=PhotonAdminProxyService.DeleteUsageReportSubscription',
    postXAmzTargetPhotonAdminProxyServiceDeleteUsageReportSubscriptionHandler(
      async (c, { header, json }) => { throw new Error('Not implemented') },
    ),
  )
