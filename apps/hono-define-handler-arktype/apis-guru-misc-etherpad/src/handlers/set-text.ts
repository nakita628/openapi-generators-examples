import { Hono } from 'hono'
import { getSetTextHandler, postSetTextHandler } from '../routes'

export const setTextHandler = new Hono()
  .get(
    '/setText',
    getSetTextHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/setText',
    postSetTextHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
