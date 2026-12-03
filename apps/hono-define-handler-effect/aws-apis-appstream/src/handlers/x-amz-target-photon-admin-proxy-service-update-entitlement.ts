import { Hono } from 'hono'
import { postXAmzTargetPhotonAdminProxyServiceUpdateEntitlementHandler } from '../routes'

export const xAmzTargetPhotonAdminProxyServiceUpdateEntitlementHandler = new Hono().post(
  '/#X-Amz-Target=PhotonAdminProxyService.UpdateEntitlement',
  postXAmzTargetPhotonAdminProxyServiceUpdateEntitlementHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
