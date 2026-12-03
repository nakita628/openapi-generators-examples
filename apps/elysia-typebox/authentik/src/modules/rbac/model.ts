import { t, type UnwrapSchema } from 'elysia'
import {
  EndpointSchema,
  PermissionAssignResultSchema,
  UsedBySchema,
} from '../../components/schemas'

export const RbacModel = {
  rbac_custom_permissions_listQuery: t.Object({
    codename: t.Optional(t.String()),
    ordering: t.Optional(t.String()),
    page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    page_size: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    search: t.Optional(t.String()),
  }),
  rbac_custom_permissions_retrieveParams: t.Object({
    id: t.Integer({ maximum: 9007199254740991 }),
  }),
  rbac_custom_permissions_updateParams: t.Object({ id: t.Integer({ maximum: 9007199254740991 }) }),
  rbac_custom_permissions_destroyParams: t.Object({ id: t.Integer({ maximum: 9007199254740991 }) }),
  rbac_custom_permissions_partial_updateParams: t.Object({
    id: t.Integer({ maximum: 9007199254740991 }),
  }),
  rbac_endpoints_listResponse200: t.Array(EndpointSchema),
  rbac_initial_permissions_listQuery: t.Object({
    name: t.Optional(t.String()),
    ordering: t.Optional(t.String()),
    page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    page_size: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    search: t.Optional(t.String()),
  }),
  rbac_initial_permissions_retrieveParams: t.Object({
    id: t.Integer({ maximum: 9007199254740991 }),
  }),
  rbac_initial_permissions_updateParams: t.Object({ id: t.Integer({ maximum: 9007199254740991 }) }),
  rbac_initial_permissions_destroyParams: t.Object({
    id: t.Integer({ maximum: 9007199254740991 }),
  }),
  rbac_initial_permissions_partial_updateParams: t.Object({
    id: t.Integer({ maximum: 9007199254740991 }),
  }),
  rbac_initial_permissions_used_by_listParams: t.Object({
    id: t.Integer({ maximum: 9007199254740991 }),
  }),
  rbac_initial_permissions_used_by_listResponse200: t.Array(UsedBySchema),
  rbac_permission_checks_listQuery: t.Object({
    name: t.Optional(t.String()),
    ordering: t.Optional(t.String()),
    page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    page_size: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    search: t.Optional(t.String()),
  }),
  rbac_permission_checks_retrieveParams: t.Object({ check_uuid: t.String({ format: 'uuid' }) }),
  rbac_permission_checks_updateParams: t.Object({ check_uuid: t.String({ format: 'uuid' }) }),
  rbac_permission_checks_destroyParams: t.Object({ check_uuid: t.String({ format: 'uuid' }) }),
  rbac_permission_checks_partial_updateParams: t.Object({
    check_uuid: t.String({ format: 'uuid' }),
  }),
  rbac_permission_checks_used_by_listParams: t.Object({ check_uuid: t.String({ format: 'uuid' }) }),
  rbac_permission_checks_used_by_listResponse200: t.Array(UsedBySchema),
  rbac_permissions_listQuery: t.Object({
    codename: t.Optional(t.String()),
    content_type__app_label: t.Optional(t.String()),
    content_type__model: t.Optional(t.String()),
    ordering: t.Optional(t.String()),
    page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    page_size: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    role: t.Optional(t.String()),
    search: t.Optional(t.String()),
  }),
  rbac_permissions_retrieveParams: t.Object({ id: t.Integer({ maximum: 9007199254740991 }) }),
  rbac_permissions_assigned_by_roles_listQuery: t.Object({
    model: t.String(),
    object_pk: t.Optional(t.String()),
    ordering: t.Optional(t.String()),
    page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    page_size: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    search: t.Optional(t.String()),
  }),
  rbac_permissions_assigned_by_roles_assignParams: t.Object({ uuid: t.String({ format: 'uuid' }) }),
  rbac_permissions_assigned_by_roles_assignResponse200: t.Array(PermissionAssignResultSchema),
  rbac_permissions_assigned_by_roles_unassign_partial_updateParams: t.Object({
    uuid: t.String({ format: 'uuid' }),
  }),
  rbac_permissions_roles_listQuery: t.Object({
    ordering: t.Optional(t.String()),
    page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    page_size: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    search: t.Optional(t.String()),
    uuid: t.Optional(t.String({ format: 'uuid' })),
  }),
  rbac_roles_listQuery: t.Object({
    groups: t.Optional(t.String({ format: 'uuid' })),
    inherited: t.Optional(t.Boolean()),
    managed: t.Optional(t.Array(t.String())),
    managed__isnull: t.Optional(t.Boolean()),
    name: t.Optional(t.String()),
    ordering: t.Optional(t.String()),
    page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    page_size: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    search: t.Optional(t.String()),
    users: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  rbac_roles_retrieveParams: t.Object({ uuid: t.String({ format: 'uuid' }) }),
  rbac_roles_updateParams: t.Object({ uuid: t.String({ format: 'uuid' }) }),
  rbac_roles_destroyParams: t.Object({ uuid: t.String({ format: 'uuid' }) }),
  rbac_roles_partial_updateParams: t.Object({ uuid: t.String({ format: 'uuid' }) }),
  rbac_roles_add_user_createParams: t.Object({ uuid: t.String({ format: 'uuid' }) }),
  rbac_roles_remove_user_createParams: t.Object({ uuid: t.String({ format: 'uuid' }) }),
  rbac_roles_used_by_listParams: t.Object({ uuid: t.String({ format: 'uuid' }) }),
  rbac_roles_used_by_listResponse200: t.Array(UsedBySchema),
} as const

export type RbacModel = { [k in keyof typeof RbacModel]: UnwrapSchema<(typeof RbacModel)[k]> }
