import { Hono } from 'hono'
import {
  getRoleAliasesRoleAliasHandler,
  putRoleAliasesRoleAliasHandler,
  postRoleAliasesRoleAliasHandler,
  deleteRoleAliasesRoleAliasHandler,
  getRoleAliasesHandler,
} from '../routes'

export const roleAliasesHandler = new Hono()
  .get(
    '/role-aliases/:roleAlias',
    getRoleAliasesRoleAliasHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/role-aliases/:roleAlias',
    putRoleAliasesRoleAliasHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/role-aliases/:roleAlias',
    postRoleAliasesRoleAliasHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/role-aliases/:roleAlias',
    deleteRoleAliasesRoleAliasHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/role-aliases',
    getRoleAliasesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
