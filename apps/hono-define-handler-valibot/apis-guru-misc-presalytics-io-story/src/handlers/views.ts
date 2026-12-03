import { Hono } from 'hono'
import { getViewsViewIdHandler, deleteViewsViewIdHandler } from '../routes'

export const viewsHandler = new Hono()
  .get(
    '/views/:view_id',
    getViewsViewIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/views/:view_id',
    deleteViewsViewIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
