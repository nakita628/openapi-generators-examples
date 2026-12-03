import { t, type UnwrapSchema } from 'elysia'
import { RoleRepresentationSchema } from '../../components/schemas'

export const RolesByIdModel = {
  getByRealmRolesByIdByRoleIdParams: t.Object({ realm: t.String(), 'role-id': t.String() }),
  putByRealmRolesByIdByRoleIdParams: t.Object({ realm: t.String(), 'role-id': t.String() }),
  deleteByRealmRolesByIdByRoleIdParams: t.Object({ realm: t.String(), 'role-id': t.String() }),
  getByRealmRolesByIdByRoleIdCompositesParams: t.Object({
    realm: t.String(),
    'role-id': t.String(),
  }),
  getByRealmRolesByIdByRoleIdCompositesResponse2XX: t.Array(RoleRepresentationSchema),
  postByRealmRolesByIdByRoleIdCompositesParams: t.Object({
    realm: t.String(),
    'role-id': t.String(),
  }),
  postByRealmRolesByIdByRoleIdCompositesBody: t.Array(RoleRepresentationSchema),
  deleteByRealmRolesByIdByRoleIdCompositesParams: t.Object({
    realm: t.String(),
    'role-id': t.String(),
  }),
  deleteByRealmRolesByIdByRoleIdCompositesBody: t.Array(RoleRepresentationSchema),
  getByRealmRolesByIdByRoleIdCompositesClientsByClientParams: t.Object({
    realm: t.String(),
    'role-id': t.String(),
    client: t.String(),
  }),
  getByRealmRolesByIdByRoleIdCompositesClientsByClientResponse2XX:
    t.Array(RoleRepresentationSchema),
  getByRealmRolesByIdByRoleIdCompositesRealmParams: t.Object({
    realm: t.String(),
    'role-id': t.String(),
  }),
  getByRealmRolesByIdByRoleIdCompositesRealmResponse2XX: t.Array(RoleRepresentationSchema),
  getByRealmRolesByIdByRoleIdManagementPermissionsParams: t.Object({
    realm: t.String(),
    'role-id': t.String(),
  }),
  putByRealmRolesByIdByRoleIdManagementPermissionsParams: t.Object({
    realm: t.String(),
    'role-id': t.String(),
  }),
} as const

export type RolesByIdModel = {
  [k in keyof typeof RolesByIdModel]: UnwrapSchema<(typeof RolesByIdModel)[k]>
}
