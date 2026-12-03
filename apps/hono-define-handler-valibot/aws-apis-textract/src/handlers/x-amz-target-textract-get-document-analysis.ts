import { Hono } from 'hono'
import { postXAmzTargetTextractGetDocumentAnalysisHandler } from '../routes'

export const xAmzTargetTextractGetDocumentAnalysisHandler = new Hono().post(
  '/#X-Amz-Target=Textract.GetDocumentAnalysis',
  postXAmzTargetTextractGetDocumentAnalysisHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
