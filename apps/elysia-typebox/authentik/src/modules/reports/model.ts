import { t, type UnwrapSchema } from 'elysia'

export const ReportsModel = {
  reports_exports_listQuery: t.Object({
    ordering: t.Optional(t.String()),
    page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    page_size: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    search: t.Optional(t.String()),
  }),
  reports_exports_retrieveParams: t.Object({ id: t.String({ format: 'uuid' }) }),
  reports_exports_destroyParams: t.Object({ id: t.String({ format: 'uuid' }) }),
} as const

export type ReportsModel = {
  [k in keyof typeof ReportsModel]: UnwrapSchema<(typeof ReportsModel)[k]>
}
