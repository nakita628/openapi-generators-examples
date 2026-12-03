import { Hono } from 'hono'
import { getOptimalRouteOutputFormatHandler, postOptimalRouteOutputFormatHandler } from '../routes'

export const optimalRouteOutputFormatHandler = new Hono()
  .get(
    '/optimalRoute.:outputFormat',
    getOptimalRouteOutputFormatHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/optimalRoute.:outputFormat',
    postOptimalRouteOutputFormatHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
