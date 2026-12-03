import { t, type UnwrapSchema } from 'elysia'

export const CmsModel = {
  getCmsDomains202609CmsDomainsV3Query: t.Object({
    after: t.Optional(t.String({ example: null })),
    archived: t.Optional(t.Boolean({ example: null })),
    createdAfter: t.Optional(t.Date({ example: null })),
    createdAt: t.Optional(t.Date({ example: null })),
    createdBefore: t.Optional(t.Date({ example: null })),
    limit: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, example: null }),
    ),
    sort: t.Optional(t.Array(t.String({ example: null }), { example: null })),
    updatedAfter: t.Optional(t.Date({ example: null })),
    updatedAt: t.Optional(t.Date({ example: null })),
    updatedBefore: t.Optional(t.Date({ example: null })),
  }),
  getCmsDomains202609DomainIdGetByIdParams: t.Object({ domainId: t.String({ example: null }) }),
} as const

export type CmsModel = { [k in keyof typeof CmsModel]: UnwrapSchema<(typeof CmsModel)[k]> }
