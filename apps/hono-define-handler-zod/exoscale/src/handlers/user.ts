import { Hono } from 'hono'
import { putUserIdHandler, deleteUserIdHandler, getUserHandler, postUserHandler } from '../routes'

export const userHandler = new Hono()
  .put(
    '/user/:id',
    putUserIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/user/:id',
    deleteUserIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/user',
    getUserHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/user',
    postUserHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
