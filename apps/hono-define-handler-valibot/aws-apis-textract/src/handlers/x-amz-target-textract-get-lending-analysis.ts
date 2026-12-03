import { Hono } from 'hono'
import { postXAmzTargetTextractGetLendingAnalysisHandler } from '../routes'

export const xAmzTargetTextractGetLendingAnalysisHandler = new Hono().post(
  '/#X-Amz-Target=Textract.GetLendingAnalysis',
  postXAmzTargetTextractGetLendingAnalysisHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
