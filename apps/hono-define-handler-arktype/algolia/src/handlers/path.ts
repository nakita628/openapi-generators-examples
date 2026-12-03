import { Hono } from 'hono'
import { getPathHandler, putPathHandler, postPathHandler, deletePathHandler } from '../routes'

export const pathHandler = new Hono()
  .get(
    '/:path',
    getPathHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/:path',
    putPathHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/:path',
    postPathHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/:path',
    deletePathHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
