import { Hono } from 'hono'
import { postXAmzTargetAmazonPersonalizeCreateDatasetImportJobHandler } from '../routes'

export const xAmzTargetAmazonPersonalizeCreateDatasetImportJobHandler = new Hono().post(
  '/#X-Amz-Target=AmazonPersonalize.CreateDatasetImportJob',
  postXAmzTargetAmazonPersonalizeCreateDatasetImportJobHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
