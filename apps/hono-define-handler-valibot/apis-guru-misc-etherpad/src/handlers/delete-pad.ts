import { Hono } from 'hono'
import { getDeletePadHandler, postDeletePadHandler } from '../routes'

export const deletePadHandler = new Hono()
  .get(
    '/deletePad',
    getDeletePadHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/deletePad',
    postDeletePadHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
