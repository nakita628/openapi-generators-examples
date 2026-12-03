import { Hono } from 'hono'
import { getRouteHandler, postRouteBatchHandler } from '../routes'

export const routeHandler = new Hono()
  .get(
    '/route',
    getRouteHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/route/batch',
    postRouteBatchHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
