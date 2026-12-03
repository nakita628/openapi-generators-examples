import { t, type UnwrapSchema } from 'elysia'

export const V1beta1Model = {
  cloudprivatecatalogOrganizationsCatalogsSearchParams: t.Object({ resource: t.String() }),
  cloudprivatecatalogOrganizationsCatalogsSearchQuery: t.Object({
    '$.xgafv': t.Optional(t.UnionEnum(['1', '2'], { default: undefined })),
    oauth_token: t.Optional(t.String()),
    callback: t.Optional(t.String()),
    alt: t.Optional(t.UnionEnum(['json', 'media', 'proto'], { default: 'json' })),
    key: t.Optional(t.String()),
    access_token: t.Optional(t.String()),
    upload_protocol: t.Optional(t.String()),
    prettyPrint: t.Optional(t.Boolean({ default: true })),
    quotaUser: t.Optional(t.String()),
    fields: t.Optional(t.String()),
    uploadType: t.Optional(t.String()),
    pageSize: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    pageToken: t.Optional(t.String()),
    query: t.Optional(t.String()),
  }),
  cloudprivatecatalogOrganizationsProductsSearchParams: t.Object({ resource: t.String() }),
  cloudprivatecatalogOrganizationsProductsSearchQuery: t.Object({
    '$.xgafv': t.Optional(t.UnionEnum(['1', '2'], { default: undefined })),
    oauth_token: t.Optional(t.String()),
    callback: t.Optional(t.String()),
    alt: t.Optional(t.UnionEnum(['json', 'media', 'proto'], { default: 'json' })),
    key: t.Optional(t.String()),
    access_token: t.Optional(t.String()),
    upload_protocol: t.Optional(t.String()),
    prettyPrint: t.Optional(t.Boolean({ default: true })),
    quotaUser: t.Optional(t.String()),
    fields: t.Optional(t.String()),
    uploadType: t.Optional(t.String()),
    pageSize: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    pageToken: t.Optional(t.String()),
    query: t.Optional(t.String()),
  }),
  cloudprivatecatalogOrganizationsVersionsSearchParams: t.Object({ resource: t.String() }),
  cloudprivatecatalogOrganizationsVersionsSearchQuery: t.Object({
    '$.xgafv': t.Optional(t.UnionEnum(['1', '2'], { default: undefined })),
    oauth_token: t.Optional(t.String()),
    callback: t.Optional(t.String()),
    alt: t.Optional(t.UnionEnum(['json', 'media', 'proto'], { default: 'json' })),
    key: t.Optional(t.String()),
    access_token: t.Optional(t.String()),
    upload_protocol: t.Optional(t.String()),
    prettyPrint: t.Optional(t.Boolean({ default: true })),
    quotaUser: t.Optional(t.String()),
    fields: t.Optional(t.String()),
    uploadType: t.Optional(t.String()),
    pageSize: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    pageToken: t.Optional(t.String()),
    query: t.Optional(t.String()),
  }),
} as const

export type V1beta1Model = {
  [k in keyof typeof V1beta1Model]: UnwrapSchema<(typeof V1beta1Model)[k]>
}
