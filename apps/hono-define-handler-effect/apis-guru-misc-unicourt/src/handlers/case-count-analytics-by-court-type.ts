import { Hono } from 'hono'
import { getCaseCountAnalyticsByCourtTypeHandler } from '../routes'

export const caseCountAnalyticsByCourtTypeHandler = new Hono().get(
  '/caseCountAnalyticsByCourtType',
  getCaseCountAnalyticsByCourtTypeHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
