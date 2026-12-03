import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { AssociateApplicationToEntitlementRequestSchema } from '../components'

export const xAmzTargetPhotonAdminProxyServiceAssociateApplicationToEntitlementHandler =
  new Hono().post(
    '/#X-Amz-Target=PhotonAdminProxyService.AssociateApplicationToEntitlement',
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
        'x-amz-target': "'PhotonAdminProxyService.AssociateApplicationToEntitlement'",
      }),
    ),
    sValidator('json', AssociateApplicationToEntitlementRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
