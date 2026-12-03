import { t, type UnwrapSchema } from 'elysia'

export const CasedocumentModel = {
  getDocumentByIdParams: t.Object({
    caseDocumentId: t.String({ minLength: 18, maxLength: 18, example: 'CDOCag3e5eba43b870' }),
  }),
} as const

export type CasedocumentModel = {
  [k in keyof typeof CasedocumentModel]: UnwrapSchema<(typeof CasedocumentModel)[k]>
}
