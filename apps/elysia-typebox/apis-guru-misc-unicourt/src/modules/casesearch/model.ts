import { t, type UnwrapSchema } from 'elysia'

export const CasesearchModel = {
  searchCasesQuery: t.Object({
    q: t.String({ minLength: 3, maxLength: 2000 }),
    sort: t.Optional(
      t.UnionEnum(['filedDate', 'relevancy'], { example: 'filedDate', default: 'filedDate' }),
    ),
    order: t.Optional(t.UnionEnum(['asc', 'desc'], { example: 'desc', default: 'desc' })),
    pageNumber: t.Optional(t.Integer({ minimum: 1, maximum: 1000, example: 1 })),
  }),
  searchCasesByIdParams: t.Object({ caseSearchId: t.String({ minLength: 18, maxLength: 18 }) }),
  searchCasesByIdQuery: t.Object({
    pageNumber: t.Optional(t.Integer({ minimum: 1, maximum: 1000, example: 1 })),
  }),
} as const

export type CasesearchModel = {
  [k in keyof typeof CasesearchModel]: UnwrapSchema<(typeof CasesearchModel)[k]>
}
