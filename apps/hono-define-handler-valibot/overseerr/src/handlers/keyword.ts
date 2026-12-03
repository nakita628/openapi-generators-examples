import { Hono } from 'hono'
import { getKeywordKeywordIdHandler } from '../routes'

export const keywordHandler = new Hono().get(
  '/keyword/:keywordId',
  getKeywordKeywordIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
)
