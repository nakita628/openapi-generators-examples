import { Hono } from 'hono'
import { getCaseCountAnalyticsByNormLawFirmHandler } from '../routes'

export const caseCountAnalyticsByNormLawFirmHandler = new Hono().get(
  '/caseCountAnalyticsByNormLawFirm',
  getCaseCountAnalyticsByNormLawFirmHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
