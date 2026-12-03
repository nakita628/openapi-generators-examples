import { t, type UnwrapSchema } from 'elysia'
import {
  GroupRepresentationSchema,
  RoleRepresentationSchema,
  UserRepresentationSchema,
} from '../../components/schemas'

export const GroupsModel = {
  getByRealmGroupsParams: t.Object({ realm: t.String() }),
  getByRealmGroupsQuery: t.Object({
    briefRepresentation: t.Optional(t.Boolean()),
    first: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    max: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    search: t.Optional(t.String()),
  }),
  getByRealmGroupsResponse2XX: t.Array(GroupRepresentationSchema),
  postByRealmGroupsParams: t.Object({ realm: t.String() }),
  getByRealmGroupsCountParams: t.Object({ realm: t.String() }),
  getByRealmGroupsCountQuery: t.Object({
    search: t.Optional(t.String()),
    top: t.Optional(t.Boolean()),
  }),
  getByRealmGroupsCountResponse2XX: t.Object({}),
  getByRealmGroupsByIdParams: t.Object({ realm: t.String(), id: t.String() }),
  putByRealmGroupsByIdParams: t.Object({ realm: t.String(), id: t.String() }),
  deleteByRealmGroupsByIdParams: t.Object({ realm: t.String(), id: t.String() }),
  postByRealmGroupsByIdChildrenParams: t.Object({ realm: t.String(), id: t.String() }),
  getByRealmGroupsByIdManagementPermissionsParams: t.Object({ realm: t.String(), id: t.String() }),
  putByRealmGroupsByIdManagementPermissionsParams: t.Object({ realm: t.String(), id: t.String() }),
  getByRealmGroupsByIdMembersParams: t.Object({ realm: t.String(), id: t.String() }),
  getByRealmGroupsByIdMembersQuery: t.Object({
    briefRepresentation: t.Optional(t.Boolean()),
    first: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    max: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  }),
  getByRealmGroupsByIdMembersResponse2XX: t.Array(UserRepresentationSchema),
  getByRealmGroupsByIdRoleMappingsParams: t.Object({ realm: t.String(), id: t.String() }),
  getByRealmGroupsByIdRoleMappingsClientsByClientParams: t.Object({
    realm: t.String(),
    id: t.String(),
    client: t.String(),
  }),
  getByRealmGroupsByIdRoleMappingsClientsByClientResponse2XX: t.Array(RoleRepresentationSchema),
  postByRealmGroupsByIdRoleMappingsClientsByClientParams: t.Object({
    realm: t.String(),
    id: t.String(),
    client: t.String(),
  }),
  postByRealmGroupsByIdRoleMappingsClientsByClientBody: t.Array(RoleRepresentationSchema),
  deleteByRealmGroupsByIdRoleMappingsClientsByClientParams: t.Object({
    realm: t.String(),
    id: t.String(),
    client: t.String(),
  }),
  deleteByRealmGroupsByIdRoleMappingsClientsByClientBody: t.Array(RoleRepresentationSchema),
  getByRealmGroupsByIdRoleMappingsClientsByClientAvailableParams: t.Object({
    realm: t.String(),
    id: t.String(),
    client: t.String(),
  }),
  getByRealmGroupsByIdRoleMappingsClientsByClientAvailableResponse2XX:
    t.Array(RoleRepresentationSchema),
  getByRealmGroupsByIdRoleMappingsClientsByClientCompositeParams: t.Object({
    realm: t.String(),
    id: t.String(),
    client: t.String(),
  }),
  getByRealmGroupsByIdRoleMappingsClientsByClientCompositeResponse2XX:
    t.Array(RoleRepresentationSchema),
  getByRealmGroupsByIdRoleMappingsRealmParams: t.Object({ realm: t.String(), id: t.String() }),
  getByRealmGroupsByIdRoleMappingsRealmResponse2XX: t.Array(RoleRepresentationSchema),
  postByRealmGroupsByIdRoleMappingsRealmParams: t.Object({ realm: t.String(), id: t.String() }),
  postByRealmGroupsByIdRoleMappingsRealmBody: t.Array(RoleRepresentationSchema),
  deleteByRealmGroupsByIdRoleMappingsRealmParams: t.Object({ realm: t.String(), id: t.String() }),
  deleteByRealmGroupsByIdRoleMappingsRealmBody: t.Array(RoleRepresentationSchema),
  getByRealmGroupsByIdRoleMappingsRealmAvailableParams: t.Object({
    realm: t.String(),
    id: t.String(),
  }),
  getByRealmGroupsByIdRoleMappingsRealmAvailableResponse2XX: t.Array(RoleRepresentationSchema),
  getByRealmGroupsByIdRoleMappingsRealmCompositeParams: t.Object({
    realm: t.String(),
    id: t.String(),
  }),
  getByRealmGroupsByIdRoleMappingsRealmCompositeResponse2XX: t.Array(RoleRepresentationSchema),
} as const

export type GroupsModel = { [k in keyof typeof GroupsModel]: UnwrapSchema<(typeof GroupsModel)[k]> }
