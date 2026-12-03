import { Hono } from 'hono'
import { postXAmzTargetTextractGetExpenseAnalysisHandler } from '../routes'

export const xAmzTargetTextractGetExpenseAnalysisHandler = new Hono().post(
  '/#X-Amz-Target=Textract.GetExpenseAnalysis',
  postXAmzTargetTextractGetExpenseAnalysisHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
