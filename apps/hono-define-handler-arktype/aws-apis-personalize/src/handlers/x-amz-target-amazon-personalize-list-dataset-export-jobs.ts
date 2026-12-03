import { Hono } from 'hono'
import { postXAmzTargetAmazonPersonalizeListDatasetExportJobsHandler } from '../routes'

export const xAmzTargetAmazonPersonalizeListDatasetExportJobsHandler = new Hono().post(
  '/#X-Amz-Target=AmazonPersonalize.ListDatasetExportJobs',
  postXAmzTargetAmazonPersonalizeListDatasetExportJobsHandler(
    async (c, { query, header, json }) => { throw new Error('Not implemented') },
  ),
)
