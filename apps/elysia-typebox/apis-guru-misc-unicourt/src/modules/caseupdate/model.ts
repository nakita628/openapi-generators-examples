import { t, type UnwrapSchema } from 'elysia'

export const CaseupdateModel = {
  getCaseUpdateByCaseIdParams: t.Object({ caseId: t.String({ minLength: 18, maxLength: 18 }) }),
} as const

export type CaseupdateModel = {
  [k in keyof typeof CaseupdateModel]: UnwrapSchema<(typeof CaseupdateModel)[k]>
}
