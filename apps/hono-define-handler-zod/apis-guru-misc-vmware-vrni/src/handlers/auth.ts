import { Hono } from 'hono'
import { postAuthTokenHandler, deleteAuthTokenHandler } from '../routes'

export const authHandler = new Hono()
  .post(
    '/auth/token',
    postAuthTokenHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/auth/token',
    deleteAuthTokenHandler(async (c) => { throw new Error('Not implemented') }),
  )
