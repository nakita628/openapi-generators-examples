import { Hono } from 'hono'
import { getCopyPadHandler, postCopyPadHandler } from '../routes'

export const copyPadHandler = new Hono()
  .get(
    '/copyPad',
    getCopyPadHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/copyPad',
    postCopyPadHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
