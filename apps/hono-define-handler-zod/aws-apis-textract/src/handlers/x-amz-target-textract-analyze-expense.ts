import { Hono } from 'hono'
import { postXAmzTargetTextractAnalyzeExpenseHandler } from '../routes'

export const xAmzTargetTextractAnalyzeExpenseHandler = new Hono().post(
  '/#X-Amz-Target=Textract.AnalyzeExpense',
  postXAmzTargetTextractAnalyzeExpenseHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
