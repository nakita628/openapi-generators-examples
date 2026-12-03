import { Hono } from 'hono'
import { getArticlesHandler, getArticlesCategoriesHandler } from '../routes'

export const articlesHandler = new Hono()
  .get(
    '/articles',
    getArticlesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/articles/categories',
    getArticlesCategoriesHandler(async (c) => { throw new Error('Not implemented') }),
  )
