import { Hono } from 'hono'
import { getCaseCountAnalyticsByCaseClassHandler } from '../routes'

export const caseCountAnalyticsByCaseClassHandler = new Hono().get(
  '/caseCountAnalyticsByCaseClass',
  getCaseCountAnalyticsByCaseClassHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
