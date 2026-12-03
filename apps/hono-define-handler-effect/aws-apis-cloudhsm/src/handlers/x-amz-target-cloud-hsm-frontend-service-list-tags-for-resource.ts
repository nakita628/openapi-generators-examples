import { Hono } from 'hono'
import { postXAmzTargetCloudHsmFrontendServiceListTagsForResourceHandler } from '../routes'

export const xAmzTargetCloudHsmFrontendServiceListTagsForResourceHandler = new Hono().post(
  '/#X-Amz-Target=CloudHsmFrontendService.ListTagsForResource',
  postXAmzTargetCloudHsmFrontendServiceListTagsForResourceHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
