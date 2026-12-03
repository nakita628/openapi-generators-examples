import { Hono } from 'hono'
import { getUserHandler, putUserHandler } from '../routes'

export const userHandler = new Hono()
  .get(
    '/user',
    getUserHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .put(
    '/user',
    putUserHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
