import { Hono } from 'hono'
import { getKeywordHandler } from '../routes'

export const keywordHandler = new Hono().get(
  '/keyword',
  getKeywordHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
