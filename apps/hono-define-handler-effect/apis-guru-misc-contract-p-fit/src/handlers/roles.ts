import { Hono } from 'hono'
import {
  getRolesHandler,
  postRolesHandler,
  getRolesRoleIdHandler,
  deleteRolesRoleIdHandler,
  patchRolesRoleIdHandler,
} from '../routes'

export const rolesHandler = new Hono()
  .get(
    '/roles',
    getRolesHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/roles',
    postRolesHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/roles/:role_id',
    getRolesRoleIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/roles/:role_id',
    deleteRolesRoleIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/roles/:role_id',
    patchRolesRoleIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
