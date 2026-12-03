import { Hono } from 'hono'
import { postXAmzTargetComprehend20171127CreateDocumentClassifierHandler } from '../routes'

export const xAmzTargetComprehend20171127CreateDocumentClassifierHandler = new Hono().post(
  '/#X-Amz-Target=Comprehend_20171127.CreateDocumentClassifier',
  postXAmzTargetComprehend20171127CreateDocumentClassifierHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
