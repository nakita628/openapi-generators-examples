import { Hono } from 'hono'
import { postXAmzTargetComprehend20171127ListDocumentClassificationJobsHandler } from '../routes'

export const xAmzTargetComprehend20171127ListDocumentClassificationJobsHandler = new Hono().post(
  '/#X-Amz-Target=Comprehend_20171127.ListDocumentClassificationJobs',
  postXAmzTargetComprehend20171127ListDocumentClassificationJobsHandler(
    async (c, { query, header, json }) => { throw new Error('Not implemented') },
  ),
)
