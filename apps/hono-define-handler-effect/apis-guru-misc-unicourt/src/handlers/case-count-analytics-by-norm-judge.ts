import { Hono } from 'hono'
import { getCaseCountAnalyticsByNormJudgeHandler } from '../routes'

export const caseCountAnalyticsByNormJudgeHandler = new Hono().get(
  '/caseCountAnalyticsByNormJudge',
  getCaseCountAnalyticsByNormJudgeHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
