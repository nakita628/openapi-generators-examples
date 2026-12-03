import { t, type UnwrapSchema } from 'elysia'

export const SimilarModel = {
  getSimilarQuery: t.Object({
    tagged: t.Optional(t.String()),
    order: t.Optional(t.UnionEnum(['desc', 'asc'], { default: undefined })),
    max: t.Optional(t.String()),
    min: t.Optional(t.String()),
    sort: t.Optional(
      t.UnionEnum(['activity', 'creation', 'votes', 'relevance'], { default: undefined }),
    ),
    fromdate: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    todate: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    pagesize: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    filter: t.Optional(t.String()),
    callback: t.Optional(t.String()),
    site: t.String(),
    nottagged: t.Optional(t.String()),
    title: t.Optional(t.String()),
  }),
} as const

export type SimilarModel = {
  [k in keyof typeof SimilarModel]: UnwrapSchema<(typeof SimilarModel)[k]>
}
