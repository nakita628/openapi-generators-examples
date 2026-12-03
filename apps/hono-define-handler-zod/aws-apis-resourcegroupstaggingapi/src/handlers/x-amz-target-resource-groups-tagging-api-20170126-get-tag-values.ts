import { Hono } from 'hono'
import { postXAmzTargetResourceGroupsTaggingAPI20170126GetTagValuesHandler } from '../routes'

export const xAmzTargetResourceGroupsTaggingApi20170126GetTagValuesHandler = new Hono().post(
  '/#X-Amz-Target=ResourceGroupsTaggingAPI_20170126.GetTagValues',
  postXAmzTargetResourceGroupsTaggingAPI20170126GetTagValuesHandler(
    async (c, { query, header, json }) => { throw new Error('Not implemented') },
  ),
)
