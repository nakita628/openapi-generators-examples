import { Hono } from 'hono'
import { postViewsListHandler } from '../routes'

export const viewsListHandler = new Hono().post(
  '/views.list',
  postViewsListHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
