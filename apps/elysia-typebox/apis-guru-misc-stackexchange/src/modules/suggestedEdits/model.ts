import { t, type UnwrapSchema } from 'elysia'

export const SuggestedEditsModel = {
  getSuggestedEditsQuery: t.Object({
    order: t.Optional(t.UnionEnum(['desc', 'asc'], { default: undefined })),
    max: t.Optional(t.String()),
    min: t.Optional(t.String()),
    sort: t.Optional(t.UnionEnum(['creation', 'approval', 'rejection'], { default: undefined })),
    fromdate: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    todate: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    pagesize: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    filter: t.Optional(t.String()),
    callback: t.Optional(t.String()),
    site: t.String(),
  }),
  getSuggestedEditsByIdsParams: t.Object({ ids: t.String() }),
  getSuggestedEditsByIdsQuery: t.Object({
    order: t.Optional(t.UnionEnum(['desc', 'asc'], { default: undefined })),
    max: t.Optional(t.String()),
    min: t.Optional(t.String()),
    sort: t.Optional(t.UnionEnum(['creation', 'approval', 'rejection'], { default: undefined })),
    fromdate: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    todate: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    pagesize: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    filter: t.Optional(t.String()),
    callback: t.Optional(t.String()),
    site: t.String(),
  }),
} as const

export type SuggestedEditsModel = {
  [k in keyof typeof SuggestedEditsModel]: UnwrapSchema<(typeof SuggestedEditsModel)[k]>
}
