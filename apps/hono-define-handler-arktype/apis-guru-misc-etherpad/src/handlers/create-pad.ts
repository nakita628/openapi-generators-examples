import { Hono } from 'hono'
import { getCreatePadHandler, postCreatePadHandler } from '../routes'

export const createPadHandler = new Hono()
  .get(
    '/createPad',
    getCreatePadHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/createPad',
    postCreatePadHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
