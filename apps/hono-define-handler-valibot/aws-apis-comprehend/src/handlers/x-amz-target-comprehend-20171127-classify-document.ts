import { Hono } from 'hono'
import { postXAmzTargetComprehend20171127ClassifyDocumentHandler } from '../routes'

export const xAmzTargetComprehend20171127ClassifyDocumentHandler = new Hono().post(
  '/#X-Amz-Target=Comprehend_20171127.ClassifyDocument',
  postXAmzTargetComprehend20171127ClassifyDocumentHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
