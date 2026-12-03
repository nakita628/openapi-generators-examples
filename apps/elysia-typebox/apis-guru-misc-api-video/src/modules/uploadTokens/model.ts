import { t, type UnwrapSchema } from 'elysia'

export const UploadTokensModel = {
  GETUploadTokensQuery: t.Object({
    sortBy: t.Optional(t.UnionEnum(['createdAt', 'ttl'], { default: undefined })),
    sortOrder: t.Optional(t.UnionEnum(['asc', 'desc'], { default: undefined })),
    currentPage: t.Optional(t.Integer({ maximum: 9007199254740991, default: 1 })),
    pageSize: t.Optional(t.Integer({ maximum: 9007199254740991, default: 25 })),
  }),
  GETUploadTokensUploadTokenParams: t.Object({ uploadToken: t.String() }),
  DELETEUploadTokensUploadTokenParams: t.Object({ uploadToken: t.String() }),
} as const

export type UploadTokensModel = {
  [k in keyof typeof UploadTokensModel]: UnwrapSchema<(typeof UploadTokensModel)[k]>
}
