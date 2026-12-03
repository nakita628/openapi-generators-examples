import { Hono } from 'hono'
import { postXAmzTargetPhotonAdminProxyServiceDisassociateFleetHandler } from '../routes'

export const xAmzTargetPhotonAdminProxyServiceDisassociateFleetHandler = new Hono().post(
  '/#X-Amz-Target=PhotonAdminProxyService.DisassociateFleet',
  postXAmzTargetPhotonAdminProxyServiceDisassociateFleetHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
