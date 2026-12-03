import { t, type UnwrapSchema } from 'elysia'

export const RevisionsModel = {
  getRevisionsByIdsParams: t.Object({ ids: t.String() }),
  getRevisionsByIdsQuery: t.Object({
    fromdate: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    todate: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    pagesize: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    filter: t.Optional(t.String()),
    callback: t.Optional(t.String()),
    site: t.String(),
  }),
} as const

export type RevisionsModel = {
  [k in keyof typeof RevisionsModel]: UnwrapSchema<(typeof RevisionsModel)[k]>
}
