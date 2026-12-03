import { Hono } from 'hono'
import { getDocsSearchHandler, getDocsPageHandler } from '../routes'

export const docsHandler = new Hono()
  .get(
    '/docs/search',
    getDocsSearchHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/docs/page',
    getDocsPageHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
