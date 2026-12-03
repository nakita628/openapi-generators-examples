import { Hono } from 'hono'
import { postXAmzTargetPhotonAdminProxyServiceListAssociatedStacksHandler } from '../routes'

export const xAmzTargetPhotonAdminProxyServiceListAssociatedStacksHandler = new Hono().post(
  '/#X-Amz-Target=PhotonAdminProxyService.ListAssociatedStacks',
  postXAmzTargetPhotonAdminProxyServiceListAssociatedStacksHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
