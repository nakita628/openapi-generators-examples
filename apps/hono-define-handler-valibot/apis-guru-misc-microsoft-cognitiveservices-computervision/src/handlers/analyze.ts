import { Hono } from 'hono'
import { postAnalyzeHandler } from '../routes'

export const analyzeHandler = new Hono().post(
  '/analyze',
  postAnalyzeHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
)
