import { Hono } from 'hono'
import { getCaseCountAnalyticsByCourtHandler } from '../routes'

export const caseCountAnalyticsByCourtHandler = new Hono().get(
  '/caseCountAnalyticsByCourt',
  getCaseCountAnalyticsByCourtHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
