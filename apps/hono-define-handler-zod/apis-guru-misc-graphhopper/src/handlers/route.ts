import { Hono } from 'hono'
import { getRouteHandler, postRouteHandler, getRouteInfoHandler } from '../routes'

export const routeHandler = new Hono()
  .get(
    '/route',
    getRouteHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/route',
    postRouteHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/route/info',
    getRouteInfoHandler(async (c) => { throw new Error('Not implemented') }),
  )
