import { Hono } from 'hono'
import {
  getRolesHandler,
  postRolesHandler,
  getRolesRoleGidHandler,
  putRolesRoleGidHandler,
  deleteRolesRoleGidHandler,
} from '../routes'

export const rolesHandler = new Hono()
  .get(
    '/roles',
    getRolesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/roles',
    postRolesHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/roles/:role_gid',
    getRolesRoleGidHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/roles/:role_gid',
    putRolesRoleGidHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/roles/:role_gid',
    deleteRolesRoleGidHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
