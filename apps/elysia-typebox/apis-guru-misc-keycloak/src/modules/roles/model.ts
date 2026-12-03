import { t, type UnwrapSchema } from 'elysia'
import {
  GroupRepresentationSchema,
  RoleRepresentationSchema,
  UserRepresentationSchema,
} from '../../components/schemas'

export const RolesModel = {
  getByRealmRolesParams: t.Object({ realm: t.String() }),
  getByRealmRolesQuery: t.Object({
    briefRepresentation: t.Optional(t.Boolean()),
    first: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    max: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    search: t.Optional(t.String()),
  }),
  getByRealmRolesResponse2XX: t.Array(RoleRepresentationSchema),
  postByRealmRolesParams: t.Object({ realm: t.String() }),
  getByRealmRolesByRoleNameParams: t.Object({ realm: t.String(), 'role-name': t.String() }),
  putByRealmRolesByRoleNameParams: t.Object({ realm: t.String(), 'role-name': t.String() }),
  deleteByRealmRolesByRoleNameParams: t.Object({ realm: t.String(), 'role-name': t.String() }),
  getByRealmRolesByRoleNameCompositesParams: t.Object({
    realm: t.String(),
    'role-name': t.String(),
  }),
  getByRealmRolesByRoleNameCompositesResponse2XX: t.Array(RoleRepresentationSchema),
  postByRealmRolesByRoleNameCompositesParams: t.Object({
    realm: t.String(),
    'role-name': t.String(),
  }),
  postByRealmRolesByRoleNameCompositesBody: t.Array(RoleRepresentationSchema),
  deleteByRealmRolesByRoleNameCompositesParams: t.Object({
    realm: t.String(),
    'role-name': t.String(),
  }),
  deleteByRealmRolesByRoleNameCompositesBody: t.Array(RoleRepresentationSchema),
  getByRealmRolesByRoleNameCompositesClientsByClientParams: t.Object({
    realm: t.String(),
    'role-name': t.String(),
    client: t.String(),
  }),
  getByRealmRolesByRoleNameCompositesClientsByClientResponse2XX: t.Array(RoleRepresentationSchema),
  getByRealmRolesByRoleNameCompositesRealmParams: t.Object({
    realm: t.String(),
    'role-name': t.String(),
  }),
  getByRealmRolesByRoleNameCompositesRealmResponse2XX: t.Array(RoleRepresentationSchema),
  getByRealmRolesByRoleNameGroupsParams: t.Object({ realm: t.String(), 'role-name': t.String() }),
  getByRealmRolesByRoleNameGroupsQuery: t.Object({
    briefRepresentation: t.Optional(t.Boolean()),
    first: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    max: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  }),
  getByRealmRolesByRoleNameGroupsResponse2XX: t.Array(GroupRepresentationSchema),
  getByRealmRolesByRoleNameManagementPermissionsParams: t.Object({
    realm: t.String(),
    'role-name': t.String(),
  }),
  putByRealmRolesByRoleNameManagementPermissionsParams: t.Object({
    realm: t.String(),
    'role-name': t.String(),
  }),
  getByRealmRolesByRoleNameUsersParams: t.Object({ realm: t.String(), 'role-name': t.String() }),
  getByRealmRolesByRoleNameUsersQuery: t.Object({
    first: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    max: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  }),
  getByRealmRolesByRoleNameUsersResponse2XX: t.Array(UserRepresentationSchema),
} as const

export type RolesModel = { [k in keyof typeof RolesModel]: UnwrapSchema<(typeof RolesModel)[k]> }
