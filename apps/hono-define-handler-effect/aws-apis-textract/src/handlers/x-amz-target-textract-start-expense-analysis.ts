import { Hono } from 'hono'
import { postXAmzTargetTextractStartExpenseAnalysisHandler } from '../routes'

export const xAmzTargetTextractStartExpenseAnalysisHandler = new Hono().post(
  '/#X-Amz-Target=Textract.StartExpenseAnalysis',
  postXAmzTargetTextractStartExpenseAnalysisHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
