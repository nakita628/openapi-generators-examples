import { Hono } from 'hono'
import { getCaseCountAnalyticsByCourtLocationHandler } from '../routes'

export const caseCountAnalyticsByCourtLocationHandler = new Hono().get(
  '/caseCountAnalyticsByCourtLocation',
  getCaseCountAnalyticsByCourtLocationHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
