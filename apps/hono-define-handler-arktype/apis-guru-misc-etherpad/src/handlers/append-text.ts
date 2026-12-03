import { Hono } from 'hono'
import { getAppendTextHandler, postAppendTextHandler } from '../routes'

export const appendTextHandler = new Hono()
  .get(
    '/appendText',
    getAppendTextHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/appendText',
    postAppendTextHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
