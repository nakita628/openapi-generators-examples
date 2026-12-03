import { t, type UnwrapSchema } from 'elysia'

export const PacerModel = {
  importPacerCaseByCourtUsingCaseNumberQuery: t.Object({
    pacerUserId: t.String({ minLength: 6, maxLength: 20, example: 'johndoe' }),
    pacerClientCode: t.String({ minLength: 1, maxLength: 32, example: 'john' }),
    caseNumber: t.String({ minLength: 3, maxLength: 50, example: '2:15-mc-12345' }),
    courtId: t.String({ minLength: 18, maxLength: 18 }),
  }),
} as const

export type PacerModel = { [k in keyof typeof PacerModel]: UnwrapSchema<(typeof PacerModel)[k]> }
