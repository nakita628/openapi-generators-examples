import { Hono } from 'hono'
import { postXAmzTargetPhotonAdminProxyServiceDeleteEntitlementHandler } from '../routes'

export const xAmzTargetPhotonAdminProxyServiceDeleteEntitlementHandler = new Hono().post(
  '/#X-Amz-Target=PhotonAdminProxyService.DeleteEntitlement',
  postXAmzTargetPhotonAdminProxyServiceDeleteEntitlementHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
