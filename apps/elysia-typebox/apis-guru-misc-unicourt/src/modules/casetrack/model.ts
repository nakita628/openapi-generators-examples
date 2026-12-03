import { t, type UnwrapSchema } from 'elysia'

export const CasetrackModel = {
  getCaseTrackByIdParams: t.Object({ caseId: t.String({ minLength: 18, maxLength: 18 }) }),
  removeCaseTrackByIdParams: t.Object({ caseId: t.String({ minLength: 18, maxLength: 18 }) }),
} as const

export type CasetrackModel = {
  [k in keyof typeof CasetrackModel]: UnwrapSchema<(typeof CasetrackModel)[k]>
}
