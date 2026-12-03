import { Hono } from 'hono'
import { postAnalyzeLocationHandler } from '../routes'

export const analyzeLocationHandler = new Hono().post(
  '/analyze-location',
  postAnalyzeLocationHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
