import { Hono } from 'hono'
import { postXAmzTargetAmazonPersonalizeListDatasetImportJobsHandler } from '../routes'

export const xAmzTargetAmazonPersonalizeListDatasetImportJobsHandler = new Hono().post(
  '/#X-Amz-Target=AmazonPersonalize.ListDatasetImportJobs',
  postXAmzTargetAmazonPersonalizeListDatasetImportJobsHandler(
    async (c, { query, header, json }) => { throw new Error('Not implemented') },
  ),
)
