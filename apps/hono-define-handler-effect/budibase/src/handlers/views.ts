import { Hono } from 'hono'
import {
  postViewsHandler,
  getViewsViewIdHandler,
  putViewsViewIdHandler,
  deleteViewsViewIdHandler,
  postViewsSearchHandler,
  postViewsViewIdRowsSearchHandler,
} from '../routes'

export const viewsHandler = new Hono()
  .post(
    '/views',
    postViewsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/views/:viewId',
    getViewsViewIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/views/:viewId',
    putViewsViewIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/views/:viewId',
    deleteViewsViewIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/views/search',
    postViewsSearchHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/views/:viewId/rows/search',
    postViewsViewIdRowsSearchHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
