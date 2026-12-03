import { t, type UnwrapSchema } from 'elysia'

export const StackRegionsModel = {
  getStackRegionsQuery: t.Object({
    countryCode: t.Optional(t.String()),
    direction: t.Optional(t.UnionEnum(['asc', 'desc'], { default: undefined })),
    id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    idIn: t.Optional(t.Array(t.Integer({ maximum: 9007199254740991 }))),
    labels: t.Optional(t.Array(t.String())),
    orderBy: t.Optional(
      t.UnionEnum(['id', 'createdAt', 'updatedAt', 'sortOrder'], { default: undefined }),
    ),
    orgId: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    provider: t.Optional(
      t.UnionEnum(['aws', 'gcp', 'azure', 'fedramp-palantir', 'metal'], { default: undefined }),
    ),
    providerRegion: t.Optional(t.String()),
    slug: t.Optional(t.String()),
    slugIn: t.Optional(t.Array(t.String())),
  }),
  getClosestStackRegionQuery: t.Object({
    orgId: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    provider: t.Optional(
      t.UnionEnum(['aws', 'gcp', 'azure', 'fedramp-palantir', 'metal'], { default: undefined }),
    ),
  }),
} as const

export type StackRegionsModel = {
  [k in keyof typeof StackRegionsModel]: UnwrapSchema<(typeof StackRegionsModel)[k]>
}
