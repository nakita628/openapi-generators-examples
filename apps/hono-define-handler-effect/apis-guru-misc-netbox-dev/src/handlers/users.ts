import { Hono } from 'hono'
import {
  getUsersConfigIndexHandler,
  getUsersGroupsIndexHandler,
  putUsersGroupsIndexHandler,
  postUsersGroupsIndexHandler,
  deleteUsersGroupsIndexHandler,
  patchUsersGroupsIndexHandler,
  getUsersGroupsIdIndexHandler,
  putUsersGroupsIdIndexHandler,
  deleteUsersGroupsIdIndexHandler,
  patchUsersGroupsIdIndexHandler,
  getUsersPermissionsIndexHandler,
  putUsersPermissionsIndexHandler,
  postUsersPermissionsIndexHandler,
  deleteUsersPermissionsIndexHandler,
  patchUsersPermissionsIndexHandler,
  getUsersPermissionsIdIndexHandler,
  putUsersPermissionsIdIndexHandler,
  deleteUsersPermissionsIdIndexHandler,
  patchUsersPermissionsIdIndexHandler,
  getUsersTokensIndexHandler,
  putUsersTokensIndexHandler,
  postUsersTokensIndexHandler,
  deleteUsersTokensIndexHandler,
  patchUsersTokensIndexHandler,
  postUsersTokensProvisionIndexHandler,
  getUsersTokensIdIndexHandler,
  putUsersTokensIdIndexHandler,
  deleteUsersTokensIdIndexHandler,
  patchUsersTokensIdIndexHandler,
  getUsersUsersIndexHandler,
  putUsersUsersIndexHandler,
  postUsersUsersIndexHandler,
  deleteUsersUsersIndexHandler,
  patchUsersUsersIndexHandler,
  getUsersUsersIdIndexHandler,
  putUsersUsersIdIndexHandler,
  deleteUsersUsersIdIndexHandler,
  patchUsersUsersIdIndexHandler,
} from '../routes'

export const usersHandler = new Hono()
  .get(
    '/users/config/',
    getUsersConfigIndexHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/users/groups/',
    getUsersGroupsIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/users/groups/',
    putUsersGroupsIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/users/groups/',
    postUsersGroupsIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/users/groups/',
    deleteUsersGroupsIndexHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/users/groups/',
    patchUsersGroupsIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/users/groups/:id/',
    getUsersGroupsIdIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/users/groups/:id/',
    putUsersGroupsIdIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/users/groups/:id/',
    deleteUsersGroupsIdIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/users/groups/:id/',
    patchUsersGroupsIdIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/users/permissions/',
    getUsersPermissionsIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/users/permissions/',
    putUsersPermissionsIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/users/permissions/',
    postUsersPermissionsIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/users/permissions/',
    deleteUsersPermissionsIndexHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/users/permissions/',
    patchUsersPermissionsIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/users/permissions/:id/',
    getUsersPermissionsIdIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/users/permissions/:id/',
    putUsersPermissionsIdIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/users/permissions/:id/',
    deleteUsersPermissionsIdIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/users/permissions/:id/',
    patchUsersPermissionsIdIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/users/tokens/',
    getUsersTokensIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/users/tokens/',
    putUsersTokensIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/users/tokens/',
    postUsersTokensIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/users/tokens/',
    deleteUsersTokensIndexHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/users/tokens/',
    patchUsersTokensIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/users/tokens/provision/',
    postUsersTokensProvisionIndexHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/users/tokens/:id/',
    getUsersTokensIdIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/users/tokens/:id/',
    putUsersTokensIdIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/users/tokens/:id/',
    deleteUsersTokensIdIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/users/tokens/:id/',
    patchUsersTokensIdIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/users/users/',
    getUsersUsersIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/users/users/',
    putUsersUsersIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/users/users/',
    postUsersUsersIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/users/users/',
    deleteUsersUsersIndexHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/users/users/',
    patchUsersUsersIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/users/users/:id/',
    getUsersUsersIdIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/users/users/:id/',
    putUsersUsersIdIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/users/users/:id/',
    deleteUsersUsersIdIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/users/users/:id/',
    patchUsersUsersIdIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
