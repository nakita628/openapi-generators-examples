import { Hono } from 'hono'
import { getListAllPadsHandler, postListAllPadsHandler } from '../routes'

export const listAllPadsHandler = new Hono()
  .get(
    '/listAllPads',
    getListAllPadsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/listAllPads',
    postListAllPadsHandler(async (c) => { throw new Error('Not implemented') }),
  )
