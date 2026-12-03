import { Hono } from 'hono'
import { getRouteHandler, postRouteHandler } from '../routes'

export const routeHandler = new Hono()
  .get(
    '/route',
    getRouteHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/route',
    postRouteHandler(async (c, { form }) => { throw new Error('Not implemented') }),
  )
