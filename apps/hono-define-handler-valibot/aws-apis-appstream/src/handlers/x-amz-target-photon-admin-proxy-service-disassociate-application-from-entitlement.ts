import { Hono } from 'hono'
import { postXAmzTargetPhotonAdminProxyServiceDisassociateApplicationFromEntitlementHandler } from '../routes'

export const xAmzTargetPhotonAdminProxyServiceDisassociateApplicationFromEntitlementHandler =
  new Hono().post(
    '/#X-Amz-Target=PhotonAdminProxyService.DisassociateApplicationFromEntitlement',
    postXAmzTargetPhotonAdminProxyServiceDisassociateApplicationFromEntitlementHandler(
      async (c, { header, json }) => { throw new Error('Not implemented') },
    ),
  )
