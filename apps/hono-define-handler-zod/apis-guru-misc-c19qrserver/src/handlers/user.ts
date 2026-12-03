import { Hono } from 'hono'
import { postUserHandler, getUserUserIdHandler, deleteUserUserIdHandler } from '../routes'

export const userHandler = new Hono()
  .post(
    '/user',
    postUserHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/user/:userId',
    getUserUserIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/user/:userId',
    deleteUserUserIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
