import { Hono } from 'hono'
import {
  getApiV1ChaptersHandler,
  getApiV1ChaptersChapterNumberHandler,
  getApiV1ChaptersChapterNumberVersesHandler,
  getApiV1ChaptersChapterNumberVersesVerseNumberHandler,
  getApiV1VersesHandler,
} from '../routes'

export const apiHandler = new Hono()
  .get(
    '/api/v1/chapters',
    getApiV1ChaptersHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/chapters/:chapter_number',
    getApiV1ChaptersChapterNumberHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/chapters/:chapter_number/verses',
    getApiV1ChaptersChapterNumberVersesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/chapters/:chapter_number/verses/:verse_number',
    getApiV1ChaptersChapterNumberVersesVerseNumberHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/verses',
    getApiV1VersesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
