import { Hono } from 'hono'
import { postXAmzTargetPhotonAdminProxyServiceUpdateFleetHandler } from '../routes'

export const xAmzTargetPhotonAdminProxyServiceUpdateFleetHandler = new Hono().post(
  '/#X-Amz-Target=PhotonAdminProxyService.UpdateFleet',
  postXAmzTargetPhotonAdminProxyServiceUpdateFleetHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
