import { Hono } from 'hono'
import {
  postPathIndexHandler,
  getPathNameHandler,
  postPathNameHandler,
  deletePathNameHandler,
  postPathNameRwHtmlHandler,
} from '../routes'

export const pathHandler = new Hono()
  .post(
    '/:path/',
    postPathIndexHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:path/:name',
    getPathNameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/:path/:name',
    postPathNameHandler(async (c, { param, query, form }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/:path/:name',
    deletePathNameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/:path/:name.rw.html',
    postPathNameRwHtmlHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
