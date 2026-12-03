import { Hono } from 'hono'
import {
  getArticlesHandler,
  postArticlesSearchHandler,
  getArticlesArticleIdHandler,
  getArticlesArticleIdFilesHandler,
  getArticlesArticleIdFilesFileIdHandler,
  getArticlesArticleIdVersionsHandler,
  getArticlesArticleIdVersionsVNumberHandler,
  getArticlesArticleIdVersionsVNumberConfidentialityHandler,
  getArticlesArticleIdVersionsVNumberEmbargoHandler,
} from '../routes'

export const articlesHandler = new Hono()
  .get(
    '/articles',
    getArticlesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/articles/search',
    postArticlesSearchHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/articles/:article_id',
    getArticlesArticleIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/articles/:article_id/files',
    getArticlesArticleIdFilesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/articles/:article_id/files/:file_id',
    getArticlesArticleIdFilesFileIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/articles/:article_id/versions',
    getArticlesArticleIdVersionsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/articles/:article_id/versions/:v_number',
    getArticlesArticleIdVersionsVNumberHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/articles/:article_id/versions/:v_number/confidentiality',
    getArticlesArticleIdVersionsVNumberConfidentialityHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/articles/:article_id/versions/:v_number/embargo',
    getArticlesArticleIdVersionsVNumberEmbargoHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
