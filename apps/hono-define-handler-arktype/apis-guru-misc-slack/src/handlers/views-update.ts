import { Hono } from 'hono'
import { getViewsUpdateHandler } from '../routes'

export const viewsUpdateHandler = new Hono().get(
  '/views.update',
  getViewsUpdateHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
)
