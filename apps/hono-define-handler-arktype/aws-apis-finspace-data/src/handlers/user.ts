import { Hono } from 'hono'
import {
  postUserHandler,
  postUserUserIdDisableHandler,
  postUserUserIdEnableHandler,
  getUserUserIdHandler,
  putUserUserIdHandler,
  getUserUserIdPermissionGroupsMaxResultsHandler,
  postUserUserIdPasswordHandler,
} from '../routes'

export const userHandler = new Hono()
  .post(
    '/user',
    postUserHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/user/:userId/disable',
    postUserUserIdDisableHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/user/:userId/enable',
    postUserUserIdEnableHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/user/:userId',
    getUserUserIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/user/:userId',
    putUserUserIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/user/:userId/permission-groups#maxResults',
    getUserUserIdPermissionGroupsMaxResultsHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/user/:userId/password',
    postUserUserIdPasswordHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
