import { Hono } from 'hono'
import { getFoldersPathHandler, postFoldersPathHandler } from '../routes'

export const foldersHandler = new Hono()
  .get(
    '/folders/:path',
    getFoldersPathHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/folders/:path',
    postFoldersPathHandler(async (c, { param, form }) => { throw new Error('Not implemented') }),
  )
