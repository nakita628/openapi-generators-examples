import { Hono } from 'hono'
import { postXAmzTargetTextractGetLendingAnalysisSummaryHandler } from '../routes'

export const xAmzTargetTextractGetLendingAnalysisSummaryHandler = new Hono().post(
  '/#X-Amz-Target=Textract.GetLendingAnalysisSummary',
  postXAmzTargetTextractGetLendingAnalysisSummaryHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
