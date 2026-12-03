import { Hono } from 'hono'
import {
  getOrganizationRolesHandler,
  postOrganizationRolesHandler,
  getOrganizationRolesOrganizationRoleIdHandler,
  deleteOrganizationRolesOrganizationRoleIdHandler,
  patchOrganizationRolesOrganizationRoleIdHandler,
  postOrganizationRolesOrganizationRoleIdPermissionsPermissionIdHandler,
  deleteOrganizationRolesOrganizationRoleIdPermissionsPermissionIdHandler,
} from '../routes'

export const organizationRolesHandler = new Hono()
  .get(
    '/organization_roles',
    getOrganizationRolesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/organization_roles',
    postOrganizationRolesHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/organization_roles/:organization_role_id',
    getOrganizationRolesOrganizationRoleIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/organization_roles/:organization_role_id',
    deleteOrganizationRolesOrganizationRoleIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/organization_roles/:organization_role_id',
    patchOrganizationRolesOrganizationRoleIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/organization_roles/:organization_role_id/permissions/:permission_id',
    postOrganizationRolesOrganizationRoleIdPermissionsPermissionIdHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/organization_roles/:organization_role_id/permissions/:permission_id',
    deleteOrganizationRolesOrganizationRoleIdPermissionsPermissionIdHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
