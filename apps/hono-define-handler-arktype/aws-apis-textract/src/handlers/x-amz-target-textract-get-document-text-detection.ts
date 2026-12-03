import { Hono } from 'hono'
import { postXAmzTargetTextractGetDocumentTextDetectionHandler } from '../routes'

export const xAmzTargetTextractGetDocumentTextDetectionHandler = new Hono().post(
  '/#X-Amz-Target=Textract.GetDocumentTextDetection',
  postXAmzTargetTextractGetDocumentTextDetectionHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
