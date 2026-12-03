import { Hono } from 'hono'
import {
  getRolesHandler,
  postRolesHandler,
  getRolesRoleNameHandler,
  deleteRolesRoleNameHandler,
  patchRolesRoleNameHandler,
} from '../routes'

export const rolesHandler = new Hono()
  .get(
    '/roles',
    getRolesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/roles',
    postRolesHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/roles/:role_name',
    getRolesRoleNameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/roles/:role_name',
    deleteRolesRoleNameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/roles/:role_name',
    patchRolesRoleNameHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
