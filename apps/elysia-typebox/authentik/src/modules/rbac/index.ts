import { Elysia, t } from 'elysia'
import {
  AutocompleteSchema,
  CustomPermissionSchema,
  CustomPermissionRequestSchema,
  EndpointSchema,
  ExtraRoleObjectPermissionSchema,
  GenericErrorSchema,
  InitialPermissionsSchema,
  InitialPermissionsRequestSchema,
  ModelEnumSchema,
  PaginatedCustomPermissionListSchema,
  PaginatedExtraRoleObjectPermissionListSchema,
  PaginatedInitialPermissionsListSchema,
  PaginatedPermissionCheckListSchema,
  PaginatedPermissionListSchema,
  PaginatedRoleAssignedObjectPermissionListSchema,
  PaginatedRoleListSchema,
  PaginationSchema,
  PatchedCustomPermissionRequestSchema,
  PatchedInitialPermissionsRequestSchema,
  PatchedPermissionAssignRequestSchema,
  PatchedPermissionCheckRequestSchema,
  PatchedRoleRequestSchema,
  PermissionSchema,
  PermissionAssignRequestSchema,
  PermissionAssignResultSchema,
  PermissionCheckSchema,
  PermissionCheckRequestSchema,
  RoleSchema,
  RoleAssignedObjectPermissionSchema,
  RoleModelPermissionSchema,
  RoleObjectPermissionSchema,
  RoleRequestSchema,
  UsedBySchema,
  UsedByActionEnumSchema,
  UserAccountSerializerForRoleRequestSchema,
  ValidationErrorSchema,
} from '../../components/schemas'
import { RbacModel } from './model'

export const rbac = new Elysia()
  .model({
    Autocomplete: AutocompleteSchema,
    CustomPermission: CustomPermissionSchema,
    CustomPermissionRequest: CustomPermissionRequestSchema,
    Endpoint: EndpointSchema,
    ExtraRoleObjectPermission: ExtraRoleObjectPermissionSchema,
    GenericError: GenericErrorSchema,
    InitialPermissions: InitialPermissionsSchema,
    InitialPermissionsRequest: InitialPermissionsRequestSchema,
    ModelEnum: ModelEnumSchema,
    PaginatedCustomPermissionList: PaginatedCustomPermissionListSchema,
    PaginatedExtraRoleObjectPermissionList: PaginatedExtraRoleObjectPermissionListSchema,
    PaginatedInitialPermissionsList: PaginatedInitialPermissionsListSchema,
    PaginatedPermissionCheckList: PaginatedPermissionCheckListSchema,
    PaginatedPermissionList: PaginatedPermissionListSchema,
    PaginatedRoleAssignedObjectPermissionList: PaginatedRoleAssignedObjectPermissionListSchema,
    PaginatedRoleList: PaginatedRoleListSchema,
    Pagination: PaginationSchema,
    PatchedCustomPermissionRequest: PatchedCustomPermissionRequestSchema,
    PatchedInitialPermissionsRequest: PatchedInitialPermissionsRequestSchema,
    PatchedPermissionAssignRequest: PatchedPermissionAssignRequestSchema,
    PatchedPermissionCheckRequest: PatchedPermissionCheckRequestSchema,
    PatchedRoleRequest: PatchedRoleRequestSchema,
    Permission: PermissionSchema,
    PermissionAssignRequest: PermissionAssignRequestSchema,
    PermissionAssignResult: PermissionAssignResultSchema,
    PermissionCheck: PermissionCheckSchema,
    PermissionCheckRequest: PermissionCheckRequestSchema,
    Role: RoleSchema,
    RoleAssignedObjectPermission: RoleAssignedObjectPermissionSchema,
    RoleModelPermission: RoleModelPermissionSchema,
    RoleObjectPermission: RoleObjectPermissionSchema,
    RoleRequest: RoleRequestSchema,
    UsedBy: UsedBySchema,
    UsedByActionEnum: UsedByActionEnumSchema,
    UserAccountSerializerForRoleRequest: UserAccountSerializerForRoleRequestSchema,
    ValidationError: ValidationErrorSchema,
  })
  .get('/rbac/custom_permissions', ({ query }) => { throw new Error('Not implemented') }, {
    query: RbacModel.rbac_custom_permissions_listQuery,
    response: { 200: 'PaginatedCustomPermissionList', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['rbac'],
      description: 'Custom permissions',
      operationId: 'rbac_custom_permissions_list',
      security: [{ authentik: [] }],
    },
  })
  .post('/rbac/custom_permissions', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'CustomPermissionRequest',
    response: { 201: 'CustomPermission', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['rbac'],
      description: 'Custom permissions',
      operationId: 'rbac_custom_permissions_create',
      security: [{ authentik: [] }],
    },
  })
  .get('/rbac/custom_permissions/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: RbacModel.rbac_custom_permissions_retrieveParams,
    response: { 200: 'CustomPermission', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['rbac'],
      description: 'Custom permissions',
      operationId: 'rbac_custom_permissions_retrieve',
      security: [{ authentik: [] }],
    },
  })
  .put('/rbac/custom_permissions/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: RbacModel.rbac_custom_permissions_updateParams,
    body: 'CustomPermissionRequest',
    response: { 200: 'CustomPermission', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['rbac'],
      description: 'Custom permissions',
      operationId: 'rbac_custom_permissions_update',
      security: [{ authentik: [] }],
    },
  })
  .delete('/rbac/custom_permissions/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: RbacModel.rbac_custom_permissions_destroyParams,
    response: { 204: t.Void(), 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['rbac'],
      description: 'Custom permissions',
      operationId: 'rbac_custom_permissions_destroy',
      security: [{ authentik: [] }],
    },
  })
  .patch('/rbac/custom_permissions/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: RbacModel.rbac_custom_permissions_partial_updateParams,
    body: 'PatchedCustomPermissionRequest',
    response: { 200: 'CustomPermission', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['rbac'],
      description: 'Custom permissions',
      operationId: 'rbac_custom_permissions_partial_update',
      security: [{ authentik: [] }],
    },
  })
  .get('/rbac/endpoints', () => { throw new Error('Not implemented') }, {
    response: {
      200: RbacModel.rbac_endpoints_listResponse200,
      400: 'ValidationError',
      403: 'GenericError',
    },
    detail: { tags: ['rbac'], operationId: 'rbac_endpoints_list', security: [{ authentik: [] }] },
  })
  .get('/rbac/initial_permissions', ({ query }) => { throw new Error('Not implemented') }, {
    query: RbacModel.rbac_initial_permissions_listQuery,
    response: {
      200: 'PaginatedInitialPermissionsList',
      400: 'ValidationError',
      403: 'GenericError',
    },
    detail: {
      tags: ['rbac'],
      description: 'InitialPermissions viewset',
      operationId: 'rbac_initial_permissions_list',
      security: [{ authentik: [] }],
    },
  })
  .post('/rbac/initial_permissions', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'InitialPermissionsRequest',
    response: { 201: 'InitialPermissions', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['rbac'],
      description: 'InitialPermissions viewset',
      operationId: 'rbac_initial_permissions_create',
      security: [{ authentik: [] }],
    },
  })
  .get('/rbac/initial_permissions/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: RbacModel.rbac_initial_permissions_retrieveParams,
    response: { 200: 'InitialPermissions', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['rbac'],
      description: 'InitialPermissions viewset',
      operationId: 'rbac_initial_permissions_retrieve',
      security: [{ authentik: [] }],
    },
  })
  .put('/rbac/initial_permissions/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: RbacModel.rbac_initial_permissions_updateParams,
    body: 'InitialPermissionsRequest',
    response: { 200: 'InitialPermissions', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['rbac'],
      description: 'InitialPermissions viewset',
      operationId: 'rbac_initial_permissions_update',
      security: [{ authentik: [] }],
    },
  })
  .delete('/rbac/initial_permissions/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: RbacModel.rbac_initial_permissions_destroyParams,
    response: { 204: t.Void(), 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['rbac'],
      description: 'InitialPermissions viewset',
      operationId: 'rbac_initial_permissions_destroy',
      security: [{ authentik: [] }],
    },
  })
  .patch('/rbac/initial_permissions/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: RbacModel.rbac_initial_permissions_partial_updateParams,
    body: 'PatchedInitialPermissionsRequest',
    response: { 200: 'InitialPermissions', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['rbac'],
      description: 'InitialPermissions viewset',
      operationId: 'rbac_initial_permissions_partial_update',
      security: [{ authentik: [] }],
    },
  })
  .get('/rbac/initial_permissions/:id/used_by', ({ params }) => { throw new Error('Not implemented') }, {
    params: RbacModel.rbac_initial_permissions_used_by_listParams,
    response: {
      200: RbacModel.rbac_initial_permissions_used_by_listResponse200,
      400: 'ValidationError',
      403: 'GenericError',
    },
    detail: {
      tags: ['rbac'],
      description: 'Get a list of all objects that use this object',
      operationId: 'rbac_initial_permissions_used_by_list',
      security: [{ authentik: [] }],
    },
  })
  .get('/rbac/permission_checks', ({ query }) => { throw new Error('Not implemented') }, {
    query: RbacModel.rbac_permission_checks_listQuery,
    response: { 200: 'PaginatedPermissionCheckList', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['rbac'],
      description:
        'Mixin to add a used_by endpoint to return a list of all objects using this object',
      operationId: 'rbac_permission_checks_list',
      security: [{ authentik: [] }],
    },
  })
  .post('/rbac/permission_checks', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'PermissionCheckRequest',
    response: { 201: 'PermissionCheck', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['rbac'],
      description:
        'Mixin to add a used_by endpoint to return a list of all objects using this object',
      operationId: 'rbac_permission_checks_create',
      security: [{ authentik: [] }],
    },
  })
  .get('/rbac/permission_checks/:check_uuid', ({ params }) => { throw new Error('Not implemented') }, {
    params: RbacModel.rbac_permission_checks_retrieveParams,
    response: { 200: 'PermissionCheck', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['rbac'],
      description:
        'Mixin to add a used_by endpoint to return a list of all objects using this object',
      operationId: 'rbac_permission_checks_retrieve',
      security: [{ authentik: [] }],
    },
  })
  .put('/rbac/permission_checks/:check_uuid', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: RbacModel.rbac_permission_checks_updateParams,
    body: 'PermissionCheckRequest',
    response: { 200: 'PermissionCheck', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['rbac'],
      description:
        'Mixin to add a used_by endpoint to return a list of all objects using this object',
      operationId: 'rbac_permission_checks_update',
      security: [{ authentik: [] }],
    },
  })
  .delete('/rbac/permission_checks/:check_uuid', ({ params }) => { throw new Error('Not implemented') }, {
    params: RbacModel.rbac_permission_checks_destroyParams,
    response: { 204: t.Void(), 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['rbac'],
      description:
        'Mixin to add a used_by endpoint to return a list of all objects using this object',
      operationId: 'rbac_permission_checks_destroy',
      security: [{ authentik: [] }],
    },
  })
  .patch('/rbac/permission_checks/:check_uuid', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: RbacModel.rbac_permission_checks_partial_updateParams,
    body: 'PatchedPermissionCheckRequest',
    response: { 200: 'PermissionCheck', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['rbac'],
      description:
        'Mixin to add a used_by endpoint to return a list of all objects using this object',
      operationId: 'rbac_permission_checks_partial_update',
      security: [{ authentik: [] }],
    },
  })
  .get('/rbac/permission_checks/:check_uuid/used_by', ({ params }) => { throw new Error('Not implemented') }, {
    params: RbacModel.rbac_permission_checks_used_by_listParams,
    response: {
      200: RbacModel.rbac_permission_checks_used_by_listResponse200,
      400: 'ValidationError',
      403: 'GenericError',
    },
    detail: {
      tags: ['rbac'],
      description: 'Get a list of all objects that use this object',
      operationId: 'rbac_permission_checks_used_by_list',
      security: [{ authentik: [] }],
    },
  })
  .get('/rbac/permissions', ({ query }) => { throw new Error('Not implemented') }, {
    query: RbacModel.rbac_permissions_listQuery,
    response: { 200: 'PaginatedPermissionList', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['rbac'],
      description: 'Read-only list of all permissions, filterable by model and app',
      operationId: 'rbac_permissions_list',
      security: [{ authentik: [] }],
    },
  })
  .get('/rbac/permissions/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: RbacModel.rbac_permissions_retrieveParams,
    response: { 200: 'Permission', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['rbac'],
      description: 'Read-only list of all permissions, filterable by model and app',
      operationId: 'rbac_permissions_retrieve',
      security: [{ authentik: [] }],
    },
  })
  .get('/rbac/permissions/assigned_by_roles', ({ query }) => { throw new Error('Not implemented') }, {
    query: RbacModel.rbac_permissions_assigned_by_roles_listQuery,
    response: {
      200: 'PaginatedRoleAssignedObjectPermissionList',
      400: 'ValidationError',
      403: 'GenericError',
    },
    detail: {
      tags: ['rbac'],
      description: 'Get assigned object permissions for a single object',
      operationId: 'rbac_permissions_assigned_by_roles_list',
      security: [{ authentik: [] }],
    },
  })
  .post('/rbac/permissions/assigned_by_roles/:uuid/assign', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: RbacModel.rbac_permissions_assigned_by_roles_assignParams,
    body: 'PermissionAssignRequest',
    response: {
      200: RbacModel.rbac_permissions_assigned_by_roles_assignResponse200,
      400: 'ValidationError',
      403: 'GenericError',
    },
    detail: {
      tags: ['rbac'],
      description:
        'Assign permission(s) to role. When `object_pk` is set, the permissions\nare only assigned to the specific object, otherwise they are assigned globally.',
      operationId: 'rbac_permissions_assigned_by_roles_assign',
      security: [{ authentik: [] }],
    },
  })
  .patch('/rbac/permissions/assigned_by_roles/:uuid/unassign', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: RbacModel.rbac_permissions_assigned_by_roles_unassign_partial_updateParams,
    body: 'PatchedPermissionAssignRequest',
    response: { 204: t.Void(), 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['rbac'],
      description:
        'Unassign permission(s) to role. When `object_pk` is set, the permissions\nare only assigned to the specific object, otherwise they are assigned globally.',
      operationId: 'rbac_permissions_assigned_by_roles_unassign_partial_update',
      security: [{ authentik: [] }],
    },
  })
  .get('/rbac/permissions/roles', ({ query }) => { throw new Error('Not implemented') }, {
    query: RbacModel.rbac_permissions_roles_listQuery,
    response: {
      200: 'PaginatedExtraRoleObjectPermissionList',
      400: 'ValidationError',
      403: 'GenericError',
    },
    detail: {
      tags: ['rbac'],
      description: "Get a role's assigned object permissions",
      operationId: 'rbac_permissions_roles_list',
      security: [{ authentik: [] }],
    },
  })
  .get('/rbac/roles', ({ query }) => { throw new Error('Not implemented') }, {
    query: RbacModel.rbac_roles_listQuery,
    response: { 200: 'PaginatedRoleList', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['rbac'],
      description: 'Role viewset',
      operationId: 'rbac_roles_list',
      security: [{ authentik: [] }],
    },
  })
  .post('/rbac/roles', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'RoleRequest',
    response: { 201: 'Role', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['rbac'],
      description: 'Role viewset',
      operationId: 'rbac_roles_create',
      security: [{ authentik: [] }],
    },
  })
  .get('/rbac/roles/:uuid', ({ params }) => { throw new Error('Not implemented') }, {
    params: RbacModel.rbac_roles_retrieveParams,
    response: { 200: 'Role', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['rbac'],
      description: 'Role viewset',
      operationId: 'rbac_roles_retrieve',
      security: [{ authentik: [] }],
    },
  })
  .put('/rbac/roles/:uuid', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: RbacModel.rbac_roles_updateParams,
    body: 'RoleRequest',
    response: { 200: 'Role', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['rbac'],
      description: 'Role viewset',
      operationId: 'rbac_roles_update',
      security: [{ authentik: [] }],
    },
  })
  .delete('/rbac/roles/:uuid', ({ params }) => { throw new Error('Not implemented') }, {
    params: RbacModel.rbac_roles_destroyParams,
    response: { 204: t.Void(), 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['rbac'],
      description: 'Role viewset',
      operationId: 'rbac_roles_destroy',
      security: [{ authentik: [] }],
    },
  })
  .patch('/rbac/roles/:uuid', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: RbacModel.rbac_roles_partial_updateParams,
    body: 'PatchedRoleRequest',
    response: { 200: 'Role', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['rbac'],
      description: 'Role viewset',
      operationId: 'rbac_roles_partial_update',
      security: [{ authentik: [] }],
    },
  })
  .post('/rbac/roles/:uuid/add_user', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: RbacModel.rbac_roles_add_user_createParams,
    body: 'UserAccountSerializerForRoleRequest',
    response: { 204: t.Void(), 400: 'ValidationError', 403: 'GenericError', 404: t.Void() },
    detail: {
      tags: ['rbac'],
      description: 'Add user to role',
      operationId: 'rbac_roles_add_user_create',
      security: [{ authentik: [] }],
    },
  })
  .post('/rbac/roles/:uuid/remove_user', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: RbacModel.rbac_roles_remove_user_createParams,
    body: 'UserAccountSerializerForRoleRequest',
    response: { 204: t.Void(), 400: 'ValidationError', 403: 'GenericError', 404: t.Void() },
    detail: {
      tags: ['rbac'],
      description: 'Remove user from role',
      operationId: 'rbac_roles_remove_user_create',
      security: [{ authentik: [] }],
    },
  })
  .get('/rbac/roles/:uuid/used_by', ({ params }) => { throw new Error('Not implemented') }, {
    params: RbacModel.rbac_roles_used_by_listParams,
    response: {
      200: RbacModel.rbac_roles_used_by_listResponse200,
      400: 'ValidationError',
      403: 'GenericError',
    },
    detail: {
      tags: ['rbac'],
      description: 'Get a list of all objects that use this object',
      operationId: 'rbac_roles_used_by_list',
      security: [{ authentik: [] }],
    },
  })
