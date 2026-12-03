import { t, type UnwrapSchema } from 'elysia'

export const AnswersModel = {
  getAnswersQuery: t.Object({
    order: t.Optional(t.UnionEnum(['desc', 'asc'], { default: undefined })),
    max: t.Optional(t.String()),
    min: t.Optional(t.String()),
    sort: t.Optional(t.UnionEnum(['activity', 'creation', 'votes'], { default: undefined })),
    fromdate: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    todate: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    pagesize: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    filter: t.Optional(t.String()),
    callback: t.Optional(t.String()),
    site: t.String(),
  }),
  getAnswersByIdsParams: t.Object({ ids: t.String() }),
  getAnswersByIdsQuery: t.Object({
    order: t.Optional(t.UnionEnum(['desc', 'asc'], { default: undefined })),
    max: t.Optional(t.String()),
    min: t.Optional(t.String()),
    sort: t.Optional(t.UnionEnum(['activity', 'creation', 'votes'], { default: undefined })),
    fromdate: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    todate: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    pagesize: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    filter: t.Optional(t.String()),
    callback: t.Optional(t.String()),
    site: t.String(),
  }),
  getAnswersByIdsCommentsParams: t.Object({ ids: t.String() }),
  getAnswersByIdsCommentsQuery: t.Object({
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
} as const

export type AnswersModel = {
  [k in keyof typeof AnswersModel]: UnwrapSchema<(typeof AnswersModel)[k]>
}
