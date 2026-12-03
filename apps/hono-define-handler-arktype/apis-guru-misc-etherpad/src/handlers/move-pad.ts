import { Hono } from 'hono'
import { getMovePadHandler, postMovePadHandler } from '../routes'

export const movePadHandler = new Hono()
  .get(
    '/movePad',
    getMovePadHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/movePad',
    postMovePadHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
