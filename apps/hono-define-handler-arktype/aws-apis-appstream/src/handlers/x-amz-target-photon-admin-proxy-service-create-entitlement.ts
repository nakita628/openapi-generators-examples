import { Hono } from 'hono'
import { postXAmzTargetPhotonAdminProxyServiceCreateEntitlementHandler } from '../routes'

export const xAmzTargetPhotonAdminProxyServiceCreateEntitlementHandler = new Hono().post(
  '/#X-Amz-Target=PhotonAdminProxyService.CreateEntitlement',
  postXAmzTargetPhotonAdminProxyServiceCreateEntitlementHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
