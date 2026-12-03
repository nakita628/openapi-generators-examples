import { t, type UnwrapSchema } from 'elysia'

export const Oauth2permissiongrantsModel = {
  OAuth2PermissionGrant_ListParams: t.Object({ tenantID: t.String() }),
  OAuth2PermissionGrant_ListQuery: t.Object({
    $filter: t.Optional(t.String()),
    'api-version': t.String(),
  }),
  OAuth2PermissionGrant_CreateParams: t.Object({ tenantID: t.String() }),
  OAuth2PermissionGrant_CreateQuery: t.Object({ 'api-version': t.String() }),
  OAuth2PermissionGrant_DeleteParams: t.Object({ objectId: t.String(), tenantID: t.String() }),
  OAuth2PermissionGrant_DeleteQuery: t.Object({ 'api-version': t.String() }),
} as const

export type Oauth2permissiongrantsModel = {
  [k in keyof typeof Oauth2permissiongrantsModel]: UnwrapSchema<
    (typeof Oauth2permissiongrantsModel)[k]
  >
}
