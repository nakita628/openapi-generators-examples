import { Hono } from 'hono'
import { getLoaddataHandler, postLoaddataHandler } from '../routes'

export const loaddataHandler = new Hono()
  .get(
    '/loaddata',
    getLoaddataHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/loaddata',
    postLoaddataHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
