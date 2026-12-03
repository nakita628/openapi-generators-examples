import { Hono } from 'hono'
import { postXAmzTargetPhotonAdminProxyServiceBatchDisassociateUserStackHandler } from '../routes'

export const xAmzTargetPhotonAdminProxyServiceBatchDisassociateUserStackHandler = new Hono().post(
  '/#X-Amz-Target=PhotonAdminProxyService.BatchDisassociateUserStack',
  postXAmzTargetPhotonAdminProxyServiceBatchDisassociateUserStackHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
