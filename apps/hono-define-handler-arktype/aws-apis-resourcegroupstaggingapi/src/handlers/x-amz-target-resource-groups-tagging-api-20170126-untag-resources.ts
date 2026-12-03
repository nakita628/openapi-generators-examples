import { Hono } from 'hono'
import { postXAmzTargetResourceGroupsTaggingAPI20170126UntagResourcesHandler } from '../routes'

export const xAmzTargetResourceGroupsTaggingApi20170126UntagResourcesHandler = new Hono().post(
  '/#X-Amz-Target=ResourceGroupsTaggingAPI_20170126.UntagResources',
  postXAmzTargetResourceGroupsTaggingAPI20170126UntagResourcesHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
