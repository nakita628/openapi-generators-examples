import { Hono } from 'hono'
import { postXAmzTargetTextractStartDocumentTextDetectionHandler } from '../routes'

export const xAmzTargetTextractStartDocumentTextDetectionHandler = new Hono().post(
  '/#X-Amz-Target=Textract.StartDocumentTextDetection',
  postXAmzTargetTextractStartDocumentTextDetectionHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
