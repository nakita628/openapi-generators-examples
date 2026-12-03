import { Hono } from 'hono'
import { getNormJudgeSearchHandler, getNormJudgeSearchNormJudgeSearchIdHandler } from '../routes'

export const normJudgeSearchHandler = new Hono()
  .get(
    '/normJudgeSearch',
    getNormJudgeSearchHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/normJudgeSearch/:normJudgeSearchId',
    getNormJudgeSearchNormJudgeSearchIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
