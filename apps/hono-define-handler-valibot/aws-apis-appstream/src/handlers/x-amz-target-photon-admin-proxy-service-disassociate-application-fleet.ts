import { Hono } from 'hono'
import { postXAmzTargetPhotonAdminProxyServiceDisassociateApplicationFleetHandler } from '../routes'

export const xAmzTargetPhotonAdminProxyServiceDisassociateApplicationFleetHandler = new Hono().post(
  '/#X-Amz-Target=PhotonAdminProxyService.DisassociateApplicationFleet',
  postXAmzTargetPhotonAdminProxyServiceDisassociateApplicationFleetHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
