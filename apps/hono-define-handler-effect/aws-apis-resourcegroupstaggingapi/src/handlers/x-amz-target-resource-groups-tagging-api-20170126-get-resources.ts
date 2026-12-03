import { Hono } from 'hono'
import { postXAmzTargetResourceGroupsTaggingAPI20170126GetResourcesHandler } from '../routes'

export const xAmzTargetResourceGroupsTaggingApi20170126GetResourcesHandler = new Hono().post(
  '/#X-Amz-Target=ResourceGroupsTaggingAPI_20170126.GetResources',
  postXAmzTargetResourceGroupsTaggingAPI20170126GetResourcesHandler(
    async (c, { query, header, json }) => { throw new Error('Not implemented') },
  ),
)
