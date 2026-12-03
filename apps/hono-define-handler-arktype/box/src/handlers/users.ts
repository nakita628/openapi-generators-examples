import { Hono } from 'hono'
import {
  getUsersHandler,
  postUsersHandler,
  getUsersMeHandler,
  postUsersTerminateSessionsHandler,
  getUsersUserIdHandler,
  putUsersUserIdHandler,
  deleteUsersUserIdHandler,
  getUsersUserIdAvatarHandler,
  postUsersUserIdAvatarHandler,
  deleteUsersUserIdAvatarHandler,
  putUsersUserIdFolders0Handler,
  getUsersUserIdEmailAliasesHandler,
  postUsersUserIdEmailAliasesHandler,
  deleteUsersUserIdEmailAliasesEmailAliasIdHandler,
  getUsersUserIdMembershipsHandler,
} from '../routes'

export const usersHandler = new Hono()
  .get(
    '/users',
    getUsersHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/users',
    postUsersHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/users/me',
    getUsersMeHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/users/terminate_sessions',
    postUsersTerminateSessionsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/users/:user_id',
    getUsersUserIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/users/:user_id',
    putUsersUserIdHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/users/:user_id',
    deleteUsersUserIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/users/:user_id/avatar',
    getUsersUserIdAvatarHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/users/:user_id/avatar',
    postUsersUserIdAvatarHandler(async (c, { param, form }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/users/:user_id/avatar',
    deleteUsersUserIdAvatarHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/users/:user_id/folders/0',
    putUsersUserIdFolders0Handler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/users/:user_id/email_aliases',
    getUsersUserIdEmailAliasesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/users/:user_id/email_aliases',
    postUsersUserIdEmailAliasesHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/users/:user_id/email_aliases/:email_alias_id',
    deleteUsersUserIdEmailAliasesEmailAliasIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/users/:user_id/memberships',
    getUsersUserIdMembershipsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
