import { Hono } from 'hono'
import { postXAmzTargetPhotonAdminProxyServiceListTagsForResourceHandler } from '../routes'

export const xAmzTargetPhotonAdminProxyServiceListTagsForResourceHandler = new Hono().post(
  '/#X-Amz-Target=PhotonAdminProxyService.ListTagsForResource',
  postXAmzTargetPhotonAdminProxyServiceListTagsForResourceHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
