import { Hono } from 'hono'
import {
  getDocsSlugHandler,
  putDocsSlugHandler,
  deleteDocsSlugHandler,
  getDocsSlugProductionHandler,
  postDocsHandler,
  postDocsSearchHandler,
} from '../routes'

export const docsHandler = new Hono()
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
  .get(
    '/docs/:slug/production',
    getDocsSlugProductionHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/docs',
    postDocsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/docs/search',
    postDocsSearchHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
