import { Hono } from 'hono'
import { postXAmzTargetPhotonAdminProxyServiceAssociateApplicationFleetHandler } from '../routes'

export const xAmzTargetPhotonAdminProxyServiceAssociateApplicationFleetHandler = new Hono().post(
  '/#X-Amz-Target=PhotonAdminProxyService.AssociateApplicationFleet',
  postXAmzTargetPhotonAdminProxyServiceAssociateApplicationFleetHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
