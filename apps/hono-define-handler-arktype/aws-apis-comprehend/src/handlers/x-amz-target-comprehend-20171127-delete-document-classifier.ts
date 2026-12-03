import { Hono } from 'hono'
import { postXAmzTargetComprehend20171127DeleteDocumentClassifierHandler } from '../routes'

export const xAmzTargetComprehend20171127DeleteDocumentClassifierHandler = new Hono().post(
  '/#X-Amz-Target=Comprehend_20171127.DeleteDocumentClassifier',
  postXAmzTargetComprehend20171127DeleteDocumentClassifierHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
