import { Hono } from 'hono'
import { getJudgeJudgeIdHandler } from '../routes'

export const judgeHandler = new Hono().get(
  '/judge/:judgeId',
  getJudgeJudgeIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
)
