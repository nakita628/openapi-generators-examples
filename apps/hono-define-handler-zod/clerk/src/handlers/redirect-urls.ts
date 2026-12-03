import { Hono } from 'hono'
import {
  getRedirectUrlsHandler,
  postRedirectUrlsHandler,
  getRedirectUrlsIdHandler,
  deleteRedirectUrlsIdHandler,
} from '../routes'

export const redirectUrlsHandler = new Hono()
  .get(
    '/redirect_urls',
    getRedirectUrlsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/redirect_urls',
    postRedirectUrlsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/redirect_urls/:id',
    getRedirectUrlsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/redirect_urls/:id',
    deleteRedirectUrlsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
