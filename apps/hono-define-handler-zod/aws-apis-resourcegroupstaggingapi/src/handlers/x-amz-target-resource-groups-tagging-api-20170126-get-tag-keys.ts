import { Hono } from 'hono'
import { postXAmzTargetResourceGroupsTaggingAPI20170126GetTagKeysHandler } from '../routes'

export const xAmzTargetResourceGroupsTaggingApi20170126GetTagKeysHandler = new Hono().post(
  '/#X-Amz-Target=ResourceGroupsTaggingAPI_20170126.GetTagKeys',
  postXAmzTargetResourceGroupsTaggingAPI20170126GetTagKeysHandler(
    async (c, { query, header, json }) => { throw new Error('Not implemented') },
  ),
)
