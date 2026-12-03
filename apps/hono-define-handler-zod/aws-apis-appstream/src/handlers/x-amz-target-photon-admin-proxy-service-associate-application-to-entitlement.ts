import { Hono } from 'hono'
import { postXAmzTargetPhotonAdminProxyServiceAssociateApplicationToEntitlementHandler } from '../routes'

export const xAmzTargetPhotonAdminProxyServiceAssociateApplicationToEntitlementHandler =
  new Hono().post(
    '/#X-Amz-Target=PhotonAdminProxyService.AssociateApplicationToEntitlement',
    postXAmzTargetPhotonAdminProxyServiceAssociateApplicationToEntitlementHandler(
      async (c, { header, json }) => { throw new Error('Not implemented') },
    ),
  )
