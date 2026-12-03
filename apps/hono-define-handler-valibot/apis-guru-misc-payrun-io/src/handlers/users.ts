import { Hono } from 'hono'
import {
  getUsersHandler,
  postUsersHandler,
  getUsersTagTagIdHandler,
  getUsersTagsHandler,
} from '../routes'

export const usersHandler = new Hono()
  .get(
    '/Users',
    getUsersHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/Users',
    postUsersHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Users/Tag/:TagId',
    getUsersTagTagIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Users/Tags',
    getUsersTagsHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
