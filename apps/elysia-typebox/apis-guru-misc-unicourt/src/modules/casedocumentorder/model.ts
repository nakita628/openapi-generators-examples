import { t, type UnwrapSchema } from 'elysia'

export const CasedocumentorderModel = {
  getCaseDocumentOrderCallbacksQuery: t.Object({
    date: t.Optional(t.Date()),
    status: t.Optional(t.UnionEnum(['IN_PROGRESS', 'COMPLETE', 'FAILURE'], { default: undefined })),
    pageNumber: t.Optional(t.Integer({ minimum: 1, maximum: 9007199254740991, default: 1 })),
  }),
  getCaseDocumentOrderCallbackByIdParams: t.Object({
    caseDocumentOrderCallbackId: t.String({ minLength: 18, maxLength: 18 }),
  }),
} as const

export type CasedocumentorderModel = {
  [k in keyof typeof CasedocumentorderModel]: UnwrapSchema<(typeof CasedocumentorderModel)[k]>
}
