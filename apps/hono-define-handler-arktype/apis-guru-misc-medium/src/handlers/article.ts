import { Hono } from 'hono'
import {
  getArticleArticleIdHandler,
  getArticleArticleIdContentHandler,
  getArticleArticleIdFansHandler,
  getArticleArticleIdMarkdownHandler,
  getArticleArticleIdRelatedHandler,
  getArticleArticleIdResponsesHandler,
} from '../routes'

export const articleHandler = new Hono()
  .get(
    '/article/:article_id',
    getArticleArticleIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/article/:article_id/content',
    getArticleArticleIdContentHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/article/:article_id/fans',
    getArticleArticleIdFansHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/article/:article_id/markdown',
    getArticleArticleIdMarkdownHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/article/:article_id/related',
    getArticleArticleIdRelatedHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/article/:article_id/responses',
    getArticleArticleIdResponsesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
