import { Hono } from 'hono'
import { getIdApiHandler, getIdDownloadHandler } from '../routes'

export const idHandler = new Hono()
  .get(
    '/:id/api',
    getIdApiHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:id/download',
    getIdDownloadHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
