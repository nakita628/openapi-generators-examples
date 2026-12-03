import { Hono } from 'hono'
import { getServerHandler, putServerHandler } from '../routes'

export const serverHandler = new Hono()
  .get(
    '/server',
    getServerHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .put(
    '/server',
    putServerHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
