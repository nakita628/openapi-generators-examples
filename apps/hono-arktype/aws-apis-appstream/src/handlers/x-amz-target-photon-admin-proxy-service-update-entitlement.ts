import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { UpdateEntitlementRequestSchema } from '../components'

export const xAmzTargetPhotonAdminProxyServiceUpdateEntitlementHandler = new Hono().post(
  '/#X-Amz-Target=PhotonAdminProxyService.UpdateEntitlement',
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
      'x-amz-target': "'PhotonAdminProxyService.UpdateEntitlement'",
    }),
  ),
  sValidator('json', UpdateEntitlementRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
