import { Hono } from 'hono'
import { getCaseCountAnalyticsByNormAttorneyHandler } from '../routes'

export const caseCountAnalyticsByNormAttorneyHandler = new Hono().get(
  '/caseCountAnalyticsByNormAttorney',
  getCaseCountAnalyticsByNormAttorneyHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
