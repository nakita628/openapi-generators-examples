import { t, type UnwrapSchema } from 'elysia'

export const CaseupdatesModel = {
  getCaseUpdatesQuery: t.Object({
    caseId: t.Optional(t.String({ minLength: 18, maxLength: 18 })),
    requestedDate: t.Optional(t.Date()),
    status: t.Optional(t.UnionEnum(['IN_PROGRESS', 'COMPLETE', 'FAILURE'], { default: undefined })),
    pageNumber: t.Optional(
      t.Integer({ minimum: 1, maximum: 9007199254740991, example: 1, default: 1 }),
    ),
  }),
} as const

export type CaseupdatesModel = {
  [k in keyof typeof CaseupdatesModel]: UnwrapSchema<(typeof CaseupdatesModel)[k]>
}
