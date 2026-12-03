import { Hono } from 'hono'
import { getCaseCountAnalyticsByCaseTypeGroupHandler } from '../routes'

export const caseCountAnalyticsByCaseTypeGroupHandler = new Hono().get(
  '/caseCountAnalyticsByCaseTypeGroup',
  getCaseCountAnalyticsByCaseTypeGroupHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
