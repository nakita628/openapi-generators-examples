import { Hono } from 'hono'
import { postXAmzTargetComprehend20171127ListDocumentClassifierSummariesHandler } from '../routes'

export const xAmzTargetComprehend20171127ListDocumentClassifierSummariesHandler = new Hono().post(
  '/#X-Amz-Target=Comprehend_20171127.ListDocumentClassifierSummaries',
  postXAmzTargetComprehend20171127ListDocumentClassifierSummariesHandler(
    async (c, { query, header, json }) => { throw new Error('Not implemented') },
  ),
)
