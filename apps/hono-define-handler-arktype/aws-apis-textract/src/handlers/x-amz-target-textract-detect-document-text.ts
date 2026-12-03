import { Hono } from 'hono'
import { postXAmzTargetTextractDetectDocumentTextHandler } from '../routes'

export const xAmzTargetTextractDetectDocumentTextHandler = new Hono().post(
  '/#X-Amz-Target=Textract.DetectDocumentText',
  postXAmzTargetTextractDetectDocumentTextHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
