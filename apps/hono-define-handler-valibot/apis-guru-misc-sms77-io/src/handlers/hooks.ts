import { Hono } from 'hono'
import { getHooksHandler, postHooksHandler } from '../routes'

export const hooksHandler = new Hono()
  .get(
    '/hooks',
    getHooksHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/hooks',
    postHooksHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
