import { Hono } from 'hono'
import { postXAmzTargetAmazonPersonalizeDeleteDatasetHandler } from '../routes'

export const xAmzTargetAmazonPersonalizeDeleteDatasetHandler = new Hono().post(
  '/#X-Amz-Target=AmazonPersonalize.DeleteDataset',
  postXAmzTargetAmazonPersonalizeDeleteDatasetHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
