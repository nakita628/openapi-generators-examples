import { Hono } from 'hono'
import { postXAmzTargetAmazonPersonalizeCreateDatasetGroupHandler } from '../routes'

export const xAmzTargetAmazonPersonalizeCreateDatasetGroupHandler = new Hono().post(
  '/#X-Amz-Target=AmazonPersonalize.CreateDatasetGroup',
  postXAmzTargetAmazonPersonalizeCreateDatasetGroupHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
