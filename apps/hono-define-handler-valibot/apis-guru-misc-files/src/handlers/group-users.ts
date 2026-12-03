import { Hono } from 'hono'
import {
  getGroupUsersHandler,
  postGroupUsersHandler,
  deleteGroupUsersIdHandler,
  patchGroupUsersIdHandler,
} from '../routes'

export const groupUsersHandler = new Hono()
  .get(
    '/group_users',
    getGroupUsersHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/group_users',
    postGroupUsersHandler(async (c, { form }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/group_users/:id',
    deleteGroupUsersIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/group_users/:id',
    patchGroupUsersIdHandler(async (c, { param, form }) => { throw new Error('Not implemented') }),
  )
