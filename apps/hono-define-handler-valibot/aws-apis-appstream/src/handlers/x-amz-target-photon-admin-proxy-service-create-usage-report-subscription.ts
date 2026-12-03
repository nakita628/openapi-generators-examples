import { Hono } from 'hono'
import { postXAmzTargetPhotonAdminProxyServiceCreateUsageReportSubscriptionHandler } from '../routes'

export const xAmzTargetPhotonAdminProxyServiceCreateUsageReportSubscriptionHandler =
  new Hono().post(
    '/#X-Amz-Target=PhotonAdminProxyService.CreateUsageReportSubscription',
    postXAmzTargetPhotonAdminProxyServiceCreateUsageReportSubscriptionHandler(
      async (c, { header, json }) => { throw new Error('Not implemented') },
    ),
  )
