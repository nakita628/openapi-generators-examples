import { t, type UnwrapSchema } from 'elysia'
import {
  IdentityProviderMapperRepresentationSchema,
  IdentityProviderRepresentationSchema,
} from '../../components/schemas'

export const IdentityProviderModel = {
  postByRealmIdentityProviderImportConfigParams: t.Object({ realm: t.String() }),
  postByRealmIdentityProviderImportConfigResponse2XX: t.Object({}),
  getByRealmIdentityProviderInstancesParams: t.Object({ realm: t.String() }),
  getByRealmIdentityProviderInstancesResponse2XX: t.Array(IdentityProviderRepresentationSchema),
  postByRealmIdentityProviderInstancesParams: t.Object({ realm: t.String() }),
  getByRealmIdentityProviderInstancesByAliasParams: t.Object({
    realm: t.String(),
    alias: t.String(),
  }),
  putByRealmIdentityProviderInstancesByAliasParams: t.Object({
    realm: t.String(),
    alias: t.String(),
  }),
  deleteByRealmIdentityProviderInstancesByAliasParams: t.Object({
    realm: t.String(),
    alias: t.String(),
  }),
  getByRealmIdentityProviderInstancesByAliasExportParams: t.Object({
    realm: t.String(),
    alias: t.String(),
  }),
  getByRealmIdentityProviderInstancesByAliasExportQuery: t.Object({
    format: t.Optional(t.String()),
  }),
  getByRealmIdentityProviderInstancesByAliasManagementPermissionsParams: t.Object({
    realm: t.String(),
    alias: t.String(),
  }),
  putByRealmIdentityProviderInstancesByAliasManagementPermissionsParams: t.Object({
    realm: t.String(),
    alias: t.String(),
  }),
  getByRealmIdentityProviderInstancesByAliasMapperTypesParams: t.Object({
    realm: t.String(),
    alias: t.String(),
  }),
  getByRealmIdentityProviderInstancesByAliasMappersParams: t.Object({
    realm: t.String(),
    alias: t.String(),
  }),
  getByRealmIdentityProviderInstancesByAliasMappersResponse2XX: t.Array(
    IdentityProviderMapperRepresentationSchema,
  ),
  postByRealmIdentityProviderInstancesByAliasMappersParams: t.Object({
    realm: t.String(),
    alias: t.String(),
  }),
  getByRealmIdentityProviderInstancesByAliasMappersByIdParams: t.Object({
    realm: t.String(),
    alias: t.String(),
    id: t.String(),
  }),
  putByRealmIdentityProviderInstancesByAliasMappersByIdParams: t.Object({
    realm: t.String(),
    alias: t.String(),
    id: t.String(),
  }),
  deleteByRealmIdentityProviderInstancesByAliasMappersByIdParams: t.Object({
    realm: t.String(),
    alias: t.String(),
    id: t.String(),
  }),
  getByRealmIdentityProviderProvidersByProvider_idParams: t.Object({
    realm: t.String(),
    provider_id: t.String(),
  }),
} as const

export type IdentityProviderModel = {
  [k in keyof typeof IdentityProviderModel]: UnwrapSchema<(typeof IdentityProviderModel)[k]>
}
