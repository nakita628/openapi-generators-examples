import { Hono } from 'hono'
import {
  getRbacCustomPermissionsIndexHandler,
  postRbacCustomPermissionsIndexHandler,
  getRbacCustomPermissionsIdIndexHandler,
  putRbacCustomPermissionsIdIndexHandler,
  deleteRbacCustomPermissionsIdIndexHandler,
  patchRbacCustomPermissionsIdIndexHandler,
  getRbacEndpointsIndexHandler,
  getRbacInitialPermissionsIndexHandler,
  postRbacInitialPermissionsIndexHandler,
  getRbacInitialPermissionsIdIndexHandler,
  putRbacInitialPermissionsIdIndexHandler,
  deleteRbacInitialPermissionsIdIndexHandler,
  patchRbacInitialPermissionsIdIndexHandler,
  getRbacInitialPermissionsIdUsedByIndexHandler,
  getRbacPermissionChecksIndexHandler,
  postRbacPermissionChecksIndexHandler,
  getRbacPermissionChecksCheckUuidIndexHandler,
  putRbacPermissionChecksCheckUuidIndexHandler,
  deleteRbacPermissionChecksCheckUuidIndexHandler,
  patchRbacPermissionChecksCheckUuidIndexHandler,
  getRbacPermissionChecksCheckUuidUsedByIndexHandler,
  getRbacPermissionsIndexHandler,
  getRbacPermissionsIdIndexHandler,
  getRbacPermissionsAssignedByRolesIndexHandler,
  postRbacPermissionsAssignedByRolesUuidAssignIndexHandler,
  patchRbacPermissionsAssignedByRolesUuidUnassignIndexHandler,
  getRbacPermissionsRolesIndexHandler,
  getRbacRolesIndexHandler,
  postRbacRolesIndexHandler,
  getRbacRolesUuidIndexHandler,
  putRbacRolesUuidIndexHandler,
  deleteRbacRolesUuidIndexHandler,
  patchRbacRolesUuidIndexHandler,
  postRbacRolesUuidAddUserIndexHandler,
  postRbacRolesUuidRemoveUserIndexHandler,
  getRbacRolesUuidUsedByIndexHandler,
} from '../routes'

export const rbacHandler = new Hono()
  .get(
    '/rbac/custom_permissions/',
    getRbacCustomPermissionsIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/rbac/custom_permissions/',
    postRbacCustomPermissionsIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/rbac/custom_permissions/:id/',
    getRbacCustomPermissionsIdIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/rbac/custom_permissions/:id/',
    putRbacCustomPermissionsIdIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/rbac/custom_permissions/:id/',
    deleteRbacCustomPermissionsIdIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/rbac/custom_permissions/:id/',
    patchRbacCustomPermissionsIdIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/rbac/endpoints/',
    getRbacEndpointsIndexHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/rbac/initial_permissions/',
    getRbacInitialPermissionsIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/rbac/initial_permissions/',
    postRbacInitialPermissionsIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/rbac/initial_permissions/:id/',
    getRbacInitialPermissionsIdIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/rbac/initial_permissions/:id/',
    putRbacInitialPermissionsIdIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/rbac/initial_permissions/:id/',
    deleteRbacInitialPermissionsIdIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/rbac/initial_permissions/:id/',
    patchRbacInitialPermissionsIdIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/rbac/initial_permissions/:id/used_by/',
    getRbacInitialPermissionsIdUsedByIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/rbac/permission_checks/',
    getRbacPermissionChecksIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/rbac/permission_checks/',
    postRbacPermissionChecksIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/rbac/permission_checks/:check_uuid/',
    getRbacPermissionChecksCheckUuidIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/rbac/permission_checks/:check_uuid/',
    putRbacPermissionChecksCheckUuidIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/rbac/permission_checks/:check_uuid/',
    deleteRbacPermissionChecksCheckUuidIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/rbac/permission_checks/:check_uuid/',
    patchRbacPermissionChecksCheckUuidIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/rbac/permission_checks/:check_uuid/used_by/',
    getRbacPermissionChecksCheckUuidUsedByIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/rbac/permissions/',
    getRbacPermissionsIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/rbac/permissions/:id/',
    getRbacPermissionsIdIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/rbac/permissions/assigned_by_roles/',
    getRbacPermissionsAssignedByRolesIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/rbac/permissions/assigned_by_roles/:uuid/assign/',
    postRbacPermissionsAssignedByRolesUuidAssignIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/rbac/permissions/assigned_by_roles/:uuid/unassign/',
    patchRbacPermissionsAssignedByRolesUuidUnassignIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/rbac/permissions/roles/',
    getRbacPermissionsRolesIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/rbac/roles/',
    getRbacRolesIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/rbac/roles/',
    postRbacRolesIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/rbac/roles/:uuid/',
    getRbacRolesUuidIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/rbac/roles/:uuid/',
    putRbacRolesUuidIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/rbac/roles/:uuid/',
    deleteRbacRolesUuidIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/rbac/roles/:uuid/',
    patchRbacRolesUuidIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/rbac/roles/:uuid/add_user/',
    postRbacRolesUuidAddUserIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/rbac/roles/:uuid/remove_user/',
    postRbacRolesUuidRemoveUserIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/rbac/roles/:uuid/used_by/',
    getRbacRolesUuidUsedByIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
