import { Hono } from 'hono'
import { postXAmzTargetTextractStartDocumentAnalysisHandler } from '../routes'

export const xAmzTargetTextractStartDocumentAnalysisHandler = new Hono().post(
  '/#X-Amz-Target=Textract.StartDocumentAnalysis',
  postXAmzTargetTextractStartDocumentAnalysisHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
