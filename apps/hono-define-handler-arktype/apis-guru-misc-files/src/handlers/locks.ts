import { Hono } from 'hono'
import { getLocksPathHandler, postLocksPathHandler, deleteLocksPathHandler } from '../routes'

export const locksHandler = new Hono()
  .get(
    '/locks/:path',
    getLocksPathHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/locks/:path',
    postLocksPathHandler(async (c, { param, form }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/locks/:path',
    deleteLocksPathHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
