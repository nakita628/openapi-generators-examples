import { Hono } from 'hono'
import { postXAmzTargetAmazonPersonalizeDeleteDatasetGroupHandler } from '../routes'

export const xAmzTargetAmazonPersonalizeDeleteDatasetGroupHandler = new Hono().post(
  '/#X-Amz-Target=AmazonPersonalize.DeleteDatasetGroup',
  postXAmzTargetAmazonPersonalizeDeleteDatasetGroupHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
