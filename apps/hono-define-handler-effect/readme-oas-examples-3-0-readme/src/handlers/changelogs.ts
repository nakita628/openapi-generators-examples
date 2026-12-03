import { Hono } from 'hono'
import {
  getChangelogsHandler,
  postChangelogsHandler,
  getChangelogsSlugHandler,
  putChangelogsSlugHandler,
  deleteChangelogsSlugHandler,
} from '../routes'

export const changelogsHandler = new Hono()
  .get(
    '/changelogs',
    getChangelogsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/changelogs',
    postChangelogsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/changelogs/:slug',
    getChangelogsSlugHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/changelogs/:slug',
    putChangelogsSlugHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/changelogs/:slug',
    deleteChangelogsSlugHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
