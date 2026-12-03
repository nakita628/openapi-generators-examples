import { Hono } from 'hono'
import {
  getUsersHandler,
  putUsersHandler,
  getUsersBlocksHandler,
  putUsersBlocksHandler,
  deleteUsersBlocksHandler,
  getUsersExtensionsListHandler,
  getUsersExtensionsHandler,
  putUsersExtensionsHandler,
} from '../routes'

export const usersHandler = new Hono()
  .get(
    '/users',
    getUsersHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/users',
    putUsersHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/users/blocks',
    getUsersBlocksHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/users/blocks',
    putUsersBlocksHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/users/blocks',
    deleteUsersBlocksHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/users/extensions/list',
    getUsersExtensionsListHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/users/extensions',
    getUsersExtensionsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/users/extensions',
    putUsersExtensionsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
