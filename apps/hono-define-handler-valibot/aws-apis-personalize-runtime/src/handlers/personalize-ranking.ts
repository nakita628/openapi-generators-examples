import { Hono } from 'hono'
import { postPersonalizeRankingHandler } from '../routes'

export const personalizeRankingHandler = new Hono().post(
  '/personalize-ranking',
  postPersonalizeRankingHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
