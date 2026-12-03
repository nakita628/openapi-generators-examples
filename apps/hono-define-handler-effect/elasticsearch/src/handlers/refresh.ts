import { Hono } from 'hono'
import { getRefreshHandler, postRefreshHandler } from '../routes'

export const refreshHandler = new Hono()
  .get(
    '/_refresh',
    getRefreshHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/_refresh',
    postRefreshHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
