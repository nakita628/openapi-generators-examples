import { Hono } from 'hono'
import {
  getUsersHandler,
  postUsersHandler,
  getUsersIdHandler,
  putUsersIdHandler,
  deleteUsersIdHandler,
  getUsersIdEffectiveAccessHandler,
  getUsersIdHelmRepositoriesHandler,
  postUsersIdHelmRepositoriesHandler,
  deleteUsersIdHelmRepositoriesRepositoryIDHandler,
  getUsersIdMembershipsHandler,
  putUsersIdPasswdHandler,
  getUsersIdTokensHandler,
  postUsersIdTokensHandler,
  deleteUsersIdTokensKeyIDHandler,
  getUsersAdminCheckHandler,
  postUsersAdminInitHandler,
  getUsersMeHandler,
} from '../routes'

export const usersHandler = new Hono()
  .get(
    '/users',
    getUsersHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/users',
    postUsersHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/users/:id',
    getUsersIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/users/:id',
    putUsersIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/users/:id',
    deleteUsersIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/users/:id/effective-access',
    getUsersIdEffectiveAccessHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/users/:id/helm/repositories',
    getUsersIdHelmRepositoriesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/users/:id/helm/repositories',
    postUsersIdHelmRepositoriesHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/users/:id/helm/repositories/:repositoryID',
    deleteUsersIdHelmRepositoriesRepositoryIDHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/users/:id/memberships',
    getUsersIdMembershipsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/users/:id/passwd',
    putUsersIdPasswdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/users/:id/tokens',
    getUsersIdTokensHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/users/:id/tokens',
    postUsersIdTokensHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/users/:id/tokens/:keyID',
    deleteUsersIdTokensKeyIDHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/users/admin/check',
    getUsersAdminCheckHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/users/admin/init',
    postUsersAdminInitHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/users/me',
    getUsersMeHandler(async (c) => { throw new Error('Not implemented') }),
  )
