import { Hono } from 'hono'
import { postXAmzTargetCloudHsmFrontendServiceAddTagsToResourceHandler } from '../routes'

export const xAmzTargetCloudHsmFrontendServiceAddTagsToResourceHandler = new Hono().post(
  '/#X-Amz-Target=CloudHsmFrontendService.AddTagsToResource',
  postXAmzTargetCloudHsmFrontendServiceAddTagsToResourceHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
