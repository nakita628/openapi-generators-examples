import { Hono } from 'hono'
import { postXAmzTargetAmazonPersonalizeCreateDatasetExportJobHandler } from '../routes'

export const xAmzTargetAmazonPersonalizeCreateDatasetExportJobHandler = new Hono().post(
  '/#X-Amz-Target=AmazonPersonalize.CreateDatasetExportJob',
  postXAmzTargetAmazonPersonalizeCreateDatasetExportJobHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
