import { Hono } from 'hono'
import { getRankEvalHandler, postRankEvalHandler } from '../routes'

export const rankEvalHandler = new Hono()
  .get(
    '/_rank_eval',
    getRankEvalHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/_rank_eval',
    postRankEvalHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
