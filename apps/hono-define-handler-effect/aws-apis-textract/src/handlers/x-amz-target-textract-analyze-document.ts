import { Hono } from 'hono'
import { postXAmzTargetTextractAnalyzeDocumentHandler } from '../routes'

export const xAmzTargetTextractAnalyzeDocumentHandler = new Hono().post(
  '/#X-Amz-Target=Textract.AnalyzeDocument',
  postXAmzTargetTextractAnalyzeDocumentHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
