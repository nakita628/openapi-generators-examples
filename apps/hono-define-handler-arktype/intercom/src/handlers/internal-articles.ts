import { Hono } from 'hono'
import {
  getInternalArticlesHandler,
  postInternalArticlesHandler,
  getInternalArticlesInternalArticleIdHandler,
  putInternalArticlesInternalArticleIdHandler,
  deleteInternalArticlesInternalArticleIdHandler,
  postInternalArticlesInternalArticleIdTagsHandler,
  deleteInternalArticlesInternalArticleIdTagsIdHandler,
  getInternalArticlesSearchHandler,
} from '../routes'

export const internalArticlesHandler = new Hono()
  .get(
    '/internal_articles',
    getInternalArticlesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/internal_articles',
    postInternalArticlesHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/internal_articles/:internal_article_id',
    getInternalArticlesInternalArticleIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/internal_articles/:internal_article_id',
    putInternalArticlesInternalArticleIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/internal_articles/:internal_article_id',
    deleteInternalArticlesInternalArticleIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/internal_articles/:internal_article_id/tags',
    postInternalArticlesInternalArticleIdTagsHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/internal_articles/:internal_article_id/tags/:id',
    deleteInternalArticlesInternalArticleIdTagsIdHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/internal_articles/search',
    getInternalArticlesSearchHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
