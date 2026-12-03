import { Hono } from 'hono'
import { postXAmzTargetCloudHsmFrontendServiceRemoveTagsFromResourceHandler } from '../routes'

export const xAmzTargetCloudHsmFrontendServiceRemoveTagsFromResourceHandler = new Hono().post(
  '/#X-Amz-Target=CloudHsmFrontendService.RemoveTagsFromResource',
  postXAmzTargetCloudHsmFrontendServiceRemoveTagsFromResourceHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
