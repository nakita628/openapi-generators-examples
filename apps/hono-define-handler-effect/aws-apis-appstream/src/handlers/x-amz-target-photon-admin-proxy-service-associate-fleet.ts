import { Hono } from 'hono'
import { postXAmzTargetPhotonAdminProxyServiceAssociateFleetHandler } from '../routes'

export const xAmzTargetPhotonAdminProxyServiceAssociateFleetHandler = new Hono().post(
  '/#X-Amz-Target=PhotonAdminProxyService.AssociateFleet',
  postXAmzTargetPhotonAdminProxyServiceAssociateFleetHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
