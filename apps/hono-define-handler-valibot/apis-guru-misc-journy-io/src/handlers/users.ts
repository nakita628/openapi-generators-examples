import { Hono } from 'hono'
import { deleteUsersHandler, postUsersUpsertHandler } from '../routes'

export const usersHandler = new Hono()
  .delete(
    '/users',
    deleteUsersHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/users/upsert',
    postUsersUpsertHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
