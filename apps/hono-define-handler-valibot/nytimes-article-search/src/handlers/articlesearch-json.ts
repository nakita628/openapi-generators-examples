import { Hono } from 'hono'
import { getArticlesearchJsonHandler } from '../routes'

export const articlesearchJsonHandler = new Hono().get(
  '/articlesearch.json',
  getArticlesearchJsonHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
