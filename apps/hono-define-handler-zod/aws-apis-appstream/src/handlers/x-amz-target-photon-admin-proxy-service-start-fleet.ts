import { Hono } from 'hono'
import { postXAmzTargetPhotonAdminProxyServiceStartFleetHandler } from '../routes'

export const xAmzTargetPhotonAdminProxyServiceStartFleetHandler = new Hono().post(
  '/#X-Amz-Target=PhotonAdminProxyService.StartFleet',
  postXAmzTargetPhotonAdminProxyServiceStartFleetHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
