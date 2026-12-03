import { Hono } from 'hono'
import {
  getQshowHandler,
  putQshowHandler,
  deleteQshowHandler,
  patchQshowHandler,
  getQshowListHandler,
  getQshowQuotesHandler,
  postQshowQuotesAddHandler,
  postQshowQuotesRemoveHandler,
} from '../routes'

export const qshowHandler = new Hono()
  .get(
    '/qshow',
    getQshowHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/qshow',
    putQshowHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/qshow',
    deleteQshowHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/qshow',
    patchQshowHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/qshow/list',
    getQshowListHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/qshow/quotes',
    getQshowQuotesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/qshow/quotes/add',
    postQshowQuotesAddHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/qshow/quotes/remove',
    postQshowQuotesRemoveHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
