import { Hono } from 'hono'
import { getCaseCountAnalyticsByCaseFiledDateHandler } from '../routes'

export const caseCountAnalyticsByCaseFiledDateHandler = new Hono().get(
  '/caseCountAnalyticsByCaseFiledDate',
  getCaseCountAnalyticsByCaseFiledDateHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
