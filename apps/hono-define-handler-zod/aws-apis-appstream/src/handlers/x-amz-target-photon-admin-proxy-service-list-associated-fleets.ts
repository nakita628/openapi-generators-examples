import { Hono } from 'hono'
import { postXAmzTargetPhotonAdminProxyServiceListAssociatedFleetsHandler } from '../routes'

export const xAmzTargetPhotonAdminProxyServiceListAssociatedFleetsHandler = new Hono().post(
  '/#X-Amz-Target=PhotonAdminProxyService.ListAssociatedFleets',
  postXAmzTargetPhotonAdminProxyServiceListAssociatedFleetsHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
