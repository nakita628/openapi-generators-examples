import { Hono } from 'hono'
import {
  getRolesHandler,
  postRolesHandler,
  getRolesRoleIdHandler,
  deleteRolesRoleIdHandler,
  patchRolesRoleIdHandler,
  getRolesRoleIdMembersHandler,
  postRolesRoleIdMembersHandler,
  deleteRolesRoleIdMembersMemberIdHandler,
} from '../routes'

export const rolesHandler = new Hono()
  .get(
    '/roles',
    getRolesHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/roles',
    postRolesHandler(async (c, { form, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/roles/:roleId',
    getRolesRoleIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/roles/:roleId',
    deleteRolesRoleIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/roles/:roleId',
    patchRolesRoleIdHandler(async (c, { param, form, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/roles/:roleId/members',
    getRolesRoleIdMembersHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/roles/:roleId/members',
    postRolesRoleIdMembersHandler(async (c, { param, form, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/roles/:roleId/members/:memberId',
    deleteRolesRoleIdMembersMemberIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
