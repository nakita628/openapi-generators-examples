import { Hono } from 'hono'
import {
  getArticlesHandler,
  postArticlesHandler,
  getArticlesArticleIdHandler,
  putArticlesArticleIdHandler,
  deleteArticlesArticleIdHandler,
  getArticlesIdDraftHandler,
  putArticlesIdDraftHandler,
  postArticlesIdDraftPublishHandler,
  postArticlesArticleIdTagsHandler,
  deleteArticlesArticleIdTagsIdHandler,
  getArticlesArticleIdVersionsHandler,
  getArticlesArticleIdVersionsIdHandler,
  getArticlesSearchHandler,
} from '../routes'

export const articlesHandler = new Hono()
  .get(
    '/articles',
    getArticlesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/articles',
    postArticlesHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/articles/:article_id',
    getArticlesArticleIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/articles/:article_id',
    putArticlesArticleIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/articles/:article_id',
    deleteArticlesArticleIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/articles/:id/draft',
    getArticlesIdDraftHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/articles/:id/draft',
    putArticlesIdDraftHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/articles/:id/draft/publish',
    postArticlesIdDraftPublishHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/articles/:article_id/tags',
    postArticlesArticleIdTagsHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/articles/:article_id/tags/:id',
    deleteArticlesArticleIdTagsIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/articles/:article_id/versions',
    getArticlesArticleIdVersionsHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/articles/:article_id/versions/:id',
    getArticlesArticleIdVersionsIdHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/articles/search',
    getArticlesSearchHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
