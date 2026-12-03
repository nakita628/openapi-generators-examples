import { t, type UnwrapSchema } from 'elysia'

export const CmsModel = {
  getCmsUrlRedirects202609CmsUrlRedirectsV3Query: t.Object({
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
  getCmsUrlRedirects202609UrlMappingsIdCmsUrlRedirects202603UrlMappingsIdParams: t.Object({
    id: t.Integer({ format: 'int64', maximum: 9007199254740991, example: null }),
  }),
  deleteCmsUrlRedirects202609UrlMappingsIdCmsUrlRedirects202603UrlMappingsIdParams: t.Object({
    id: t.Integer({ format: 'int64', maximum: 9007199254740991, example: null }),
  }),
  getCmsUrlRedirects202609UrlRedirectIdGetByIdParams: t.Object({
    urlRedirectId: t.String({ example: null }),
  }),
  deleteCmsUrlRedirects202609UrlRedirectIdArchiveParams: t.Object({
    urlRedirectId: t.String({ example: null }),
  }),
  patchCmsUrlRedirects202609UrlRedirectIdUpdateParams: t.Object({
    urlRedirectId: t.String({ example: null }),
  }),
} as const

export type CmsModel = { [k in keyof typeof CmsModel]: UnwrapSchema<(typeof CmsModel)[k]> }
