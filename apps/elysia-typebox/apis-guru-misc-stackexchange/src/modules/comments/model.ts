import { t, type UnwrapSchema } from 'elysia'

export const CommentsModel = {
  getCommentsQuery: t.Object({
    order: t.Optional(t.UnionEnum(['desc', 'asc'], { default: undefined })),
    max: t.Optional(t.String()),
    min: t.Optional(t.String()),
    sort: t.Optional(t.UnionEnum(['creation', 'votes'], { default: undefined })),
    fromdate: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    todate: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    pagesize: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    filter: t.Optional(t.String()),
    callback: t.Optional(t.String()),
    site: t.String(),
  }),
  getCommentsByIdsParams: t.Object({ ids: t.String() }),
  getCommentsByIdsQuery: t.Object({
    order: t.Optional(t.UnionEnum(['desc', 'asc'], { default: undefined })),
    max: t.Optional(t.String()),
    min: t.Optional(t.String()),
    sort: t.Optional(t.UnionEnum(['creation', 'votes'], { default: undefined })),
    fromdate: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    todate: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    pagesize: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    filter: t.Optional(t.String()),
    callback: t.Optional(t.String()),
    site: t.String(),
  }),
  postCommentsByIdsDeleteParams: t.Object({ ids: t.Integer({ maximum: 9007199254740991 }) }),
  postCommentsByIdsDeleteQuery: t.Object({
    filter: t.Optional(t.String()),
    callback: t.Optional(t.String()),
    site: t.String(),
    preview: t.Optional(t.Boolean()),
  }),
  postCommentsByIdsEditParams: t.Object({ ids: t.Integer({ maximum: 9007199254740991 }) }),
  postCommentsByIdsEditQuery: t.Object({
    filter: t.Optional(t.String()),
    callback: t.Optional(t.String()),
    site: t.String(),
    body: t.Optional(t.String()),
    preview: t.Optional(t.Boolean()),
  }),
} as const

export type CommentsModel = {
  [k in keyof typeof CommentsModel]: UnwrapSchema<(typeof CommentsModel)[k]>
}
