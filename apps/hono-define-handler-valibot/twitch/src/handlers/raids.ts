import { Hono } from 'hono'
import { postRaidsHandler, deleteRaidsHandler } from '../routes'

export const raidsHandler = new Hono()
  .post(
    '/raids',
    postRaidsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/raids',
    deleteRaidsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
