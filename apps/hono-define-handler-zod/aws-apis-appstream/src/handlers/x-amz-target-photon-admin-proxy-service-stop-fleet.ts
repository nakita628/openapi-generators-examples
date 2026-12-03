import { Hono } from 'hono'
import { postXAmzTargetPhotonAdminProxyServiceStopFleetHandler } from '../routes'

export const xAmzTargetPhotonAdminProxyServiceStopFleetHandler = new Hono().post(
  '/#X-Amz-Target=PhotonAdminProxyService.StopFleet',
  postXAmzTargetPhotonAdminProxyServiceStopFleetHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
