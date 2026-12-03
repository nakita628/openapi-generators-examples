import { Hono } from 'hono'
import { postXAmzTargetTextractStartLendingAnalysisHandler } from '../routes'

export const xAmzTargetTextractStartLendingAnalysisHandler = new Hono().post(
  '/#X-Amz-Target=Textract.StartLendingAnalysis',
  postXAmzTargetTextractStartLendingAnalysisHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
