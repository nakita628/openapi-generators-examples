import { Hono } from 'hono'
import { getCaseCountAnalyticsByAreaOfLawHandler } from '../routes'

export const caseCountAnalyticsByAreaOfLawHandler = new Hono().get(
  '/caseCountAnalyticsByAreaOfLaw',
  getCaseCountAnalyticsByAreaOfLawHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
