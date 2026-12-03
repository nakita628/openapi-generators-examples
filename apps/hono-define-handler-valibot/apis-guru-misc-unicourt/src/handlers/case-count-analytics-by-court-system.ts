import { Hono } from 'hono'
import { getCaseCountAnalyticsByCourtSystemHandler } from '../routes'

export const caseCountAnalyticsByCourtSystemHandler = new Hono().get(
  '/caseCountAnalyticsByCourtSystem',
  getCaseCountAnalyticsByCourtSystemHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
