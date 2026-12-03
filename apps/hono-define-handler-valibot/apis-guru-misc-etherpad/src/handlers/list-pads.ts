import { Hono } from 'hono'
import { getListPadsHandler, postListPadsHandler } from '../routes'

export const listPadsHandler = new Hono()
  .get(
    '/listPads',
    getListPadsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/listPads',
    postListPadsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
