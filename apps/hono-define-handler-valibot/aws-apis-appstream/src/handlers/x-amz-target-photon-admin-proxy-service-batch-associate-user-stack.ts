import { Hono } from 'hono'
import { postXAmzTargetPhotonAdminProxyServiceBatchAssociateUserStackHandler } from '../routes'

export const xAmzTargetPhotonAdminProxyServiceBatchAssociateUserStackHandler = new Hono().post(
  '/#X-Amz-Target=PhotonAdminProxyService.BatchAssociateUserStack',
  postXAmzTargetPhotonAdminProxyServiceBatchAssociateUserStackHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
