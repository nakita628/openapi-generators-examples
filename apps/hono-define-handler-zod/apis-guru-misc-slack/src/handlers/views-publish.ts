import { Hono } from 'hono'
import { getViewsPublishHandler } from '../routes'

export const viewsPublishHandler = new Hono().get(
  '/views.publish',
  getViewsPublishHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
)
