import { Hono } from 'hono'
import {
  getNegativeKeywordHandler,
  postNegativeKeywordHandler,
  getNegativeKeywordNegativeKeywordIdHandler,
  putNegativeKeywordNegativeKeywordIdHandler,
} from '../routes'

export const negativeKeywordHandler = new Hono()
  .get(
    '/negative_keyword',
    getNegativeKeywordHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/negative_keyword',
    postNegativeKeywordHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/negative_keyword/:negative_keyword_id',
    getNegativeKeywordNegativeKeywordIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/negative_keyword/:negative_keyword_id',
    putNegativeKeywordNegativeKeywordIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
