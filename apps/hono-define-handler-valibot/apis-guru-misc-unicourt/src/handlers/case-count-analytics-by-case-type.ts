import { Hono } from 'hono'
import { getCaseCountAnalyticsByCaseTypeHandler } from '../routes'

export const caseCountAnalyticsByCaseTypeHandler = new Hono().get(
  '/caseCountAnalyticsByCaseType',
  getCaseCountAnalyticsByCaseTypeHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
