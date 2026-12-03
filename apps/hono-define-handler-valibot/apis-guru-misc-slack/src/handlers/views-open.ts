import { Hono } from 'hono'
import { getViewsOpenHandler } from '../routes'

export const viewsOpenHandler = new Hono().get(
  '/views.open',
  getViewsOpenHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
)
