import { Hono } from 'hono'
import { postXAmzTargetPhotonAdminProxyServiceCreateFleetHandler } from '../routes'

export const xAmzTargetPhotonAdminProxyServiceCreateFleetHandler = new Hono().post(
  '/#X-Amz-Target=PhotonAdminProxyService.CreateFleet',
  postXAmzTargetPhotonAdminProxyServiceCreateFleetHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
