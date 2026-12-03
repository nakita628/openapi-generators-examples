import { Hono } from 'hono'
import { postXAmzTargetPhotonAdminProxyServiceDeleteFleetHandler } from '../routes'

export const xAmzTargetPhotonAdminProxyServiceDeleteFleetHandler = new Hono().post(
  '/#X-Amz-Target=PhotonAdminProxyService.DeleteFleet',
  postXAmzTargetPhotonAdminProxyServiceDeleteFleetHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
