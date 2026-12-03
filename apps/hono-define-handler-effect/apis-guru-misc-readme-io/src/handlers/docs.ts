import { Hono } from 'hono'
import {
  postDocsHandler,
  postDocsSearchHandler,
  getDocsSlugHandler,
  putDocsSlugHandler,
  deleteDocsSlugHandler,
} from '../routes'

export const docsHandler = new Hono()
  .post(
    '/docs',
    postDocsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/docs/search',
    postDocsSearchHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/docs/:slug',
    getDocsSlugHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/docs/:slug',
    putDocsSlugHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/docs/:slug',
    deleteDocsSlugHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
