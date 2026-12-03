import { Hono } from 'hono'
import { postXAmzTargetAmazonPersonalizeCreateDatasetHandler } from '../routes'

export const xAmzTargetAmazonPersonalizeCreateDatasetHandler = new Hono().post(
  '/#X-Amz-Target=AmazonPersonalize.CreateDataset',
  postXAmzTargetAmazonPersonalizeCreateDatasetHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
