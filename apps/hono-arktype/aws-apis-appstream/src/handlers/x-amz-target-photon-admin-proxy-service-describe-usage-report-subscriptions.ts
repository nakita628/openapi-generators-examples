import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { DescribeUsageReportSubscriptionsRequestSchema } from '../components'

export const xAmzTargetPhotonAdminProxyServiceDescribeUsageReportSubscriptionsHandler =
  new Hono().post(
    '/#X-Amz-Target=PhotonAdminProxyService.DescribeUsageReportSubscriptions',
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'PhotonAdminProxyService.DescribeUsageReportSubscriptions'",
      }),
    ),
    sValidator('json', DescribeUsageReportSubscriptionsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
