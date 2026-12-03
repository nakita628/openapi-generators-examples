import { Hono } from 'hono'
import { postXAmzTargetResourceGroupsTaggingAPI20170126TagResourcesHandler } from '../routes'

export const xAmzTargetResourceGroupsTaggingApi20170126TagResourcesHandler = new Hono().post(
  '/#X-Amz-Target=ResourceGroupsTaggingAPI_20170126.TagResources',
  postXAmzTargetResourceGroupsTaggingAPI20170126TagResourcesHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
