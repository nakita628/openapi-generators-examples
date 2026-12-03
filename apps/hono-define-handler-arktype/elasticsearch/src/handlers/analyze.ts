import { Hono } from 'hono'
import { getAnalyzeHandler, postAnalyzeHandler } from '../routes'

export const analyzeHandler = new Hono()
  .get(
    '/_analyze',
    getAnalyzeHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/_analyze',
    postAnalyzeHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
