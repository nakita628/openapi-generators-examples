import { t, type UnwrapSchema } from 'elysia'

export const CaseexportModel = {
  getCaseExportCallbacksQuery: t.Object({
    date: t.Optional(t.Date({ example: '2022-03-08T10:17:56+00:00' })),
    status: t.Optional(t.UnionEnum(['IN_PROGRESS', 'COMPLETE', 'FAILURE'], { default: undefined })),
    pageNumber: t.Optional(
      t.Integer({ minimum: 1, maximum: 9007199254740991, example: 1, default: 1 }),
    ),
  }),
  getCaseExportCallbackByIdParams: t.Object({
    caseExportCallbackId: t.String({ minLength: 18, maxLength: 18 }),
  }),
  exportCaseParams: t.Object({ caseId: t.String({ minLength: 18, maxLength: 18 }) }),
} as const

export type CaseexportModel = {
  [k in keyof typeof CaseexportModel]: UnwrapSchema<(typeof CaseexportModel)[k]>
}
