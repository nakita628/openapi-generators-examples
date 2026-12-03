import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { DescribeEntitlementsRequestSchema } from '../components'

export const xAmzTargetPhotonAdminProxyServiceDescribeEntitlementsHandler = new Hono().post(
  '/#X-Amz-Target=PhotonAdminProxyService.DescribeEntitlements',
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
      'x-amz-target': "'PhotonAdminProxyService.DescribeEntitlements'",
    }),
  ),
  sValidator('json', DescribeEntitlementsRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
