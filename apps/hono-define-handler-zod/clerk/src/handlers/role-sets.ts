import { Hono } from 'hono'
import {
  getRoleSetsHandler,
  postRoleSetsHandler,
  getRoleSetsRoleSetKeyOrIdHandler,
  patchRoleSetsRoleSetKeyOrIdHandler,
  postRoleSetsRoleSetKeyOrIdReplaceHandler,
  postRoleSetsRoleSetKeyOrIdRolesHandler,
  postRoleSetsRoleSetKeyOrIdRolesReplaceHandler,
} from '../routes'

export const roleSetsHandler = new Hono()
  .get(
    '/role_sets',
    getRoleSetsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/role_sets',
    postRoleSetsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/role_sets/:role_set_key_or_id',
    getRoleSetsRoleSetKeyOrIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/role_sets/:role_set_key_or_id',
    patchRoleSetsRoleSetKeyOrIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/role_sets/:role_set_key_or_id/replace',
    postRoleSetsRoleSetKeyOrIdReplaceHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/role_sets/:role_set_key_or_id/roles',
    postRoleSetsRoleSetKeyOrIdRolesHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/role_sets/:role_set_key_or_id/roles/replace',
    postRoleSetsRoleSetKeyOrIdRolesReplaceHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
