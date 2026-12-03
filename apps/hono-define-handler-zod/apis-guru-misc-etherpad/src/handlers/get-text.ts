import { Hono } from 'hono'
import { getGetTextHandler, postGetTextHandler } from '../routes'

export const getTextHandler = new Hono()
  .get(
    '/getText',
    getGetTextHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/getText',
    postGetTextHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
