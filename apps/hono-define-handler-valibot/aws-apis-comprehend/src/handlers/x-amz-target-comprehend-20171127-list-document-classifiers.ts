import { Hono } from 'hono'
import { postXAmzTargetComprehend20171127ListDocumentClassifiersHandler } from '../routes'

export const xAmzTargetComprehend20171127ListDocumentClassifiersHandler = new Hono().post(
  '/#X-Amz-Target=Comprehend_20171127.ListDocumentClassifiers',
  postXAmzTargetComprehend20171127ListDocumentClassifiersHandler(
    async (c, { query, header, json }) => { throw new Error('Not implemented') },
  ),
)
