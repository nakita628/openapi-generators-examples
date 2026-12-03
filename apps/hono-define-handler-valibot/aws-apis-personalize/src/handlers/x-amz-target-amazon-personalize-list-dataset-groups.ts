import { Hono } from 'hono'
import { postXAmzTargetAmazonPersonalizeListDatasetGroupsHandler } from '../routes'

export const xAmzTargetAmazonPersonalizeListDatasetGroupsHandler = new Hono().post(
  '/#X-Amz-Target=AmazonPersonalize.ListDatasetGroups',
  postXAmzTargetAmazonPersonalizeListDatasetGroupsHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)
