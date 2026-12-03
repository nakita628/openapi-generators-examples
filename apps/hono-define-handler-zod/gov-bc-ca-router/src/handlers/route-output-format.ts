import { Hono } from 'hono'
import { getRouteOutputFormatHandler, postRouteOutputFormatHandler } from '../routes'

export const routeOutputFormatHandler = new Hono()
  .get(
    '/route.:outputFormat',
    getRouteOutputFormatHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/route.:outputFormat',
    postRouteOutputFormatHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
