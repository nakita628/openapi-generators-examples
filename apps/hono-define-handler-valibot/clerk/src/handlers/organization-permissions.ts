import { Hono } from 'hono'
import {
  getOrganizationPermissionsHandler,
  postOrganizationPermissionsHandler,
  getOrganizationPermissionsPermissionIdHandler,
  deleteOrganizationPermissionsPermissionIdHandler,
  patchOrganizationPermissionsPermissionIdHandler,
} from '../routes'

export const organizationPermissionsHandler = new Hono()
  .get(
    '/organization_permissions',
    getOrganizationPermissionsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/organization_permissions',
    postOrganizationPermissionsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/organization_permissions/:permission_id',
    getOrganizationPermissionsPermissionIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/organization_permissions/:permission_id',
    deleteOrganizationPermissionsPermissionIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/organization_permissions/:permission_id',
    patchOrganizationPermissionsPermissionIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
