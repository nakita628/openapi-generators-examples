import { t, type UnwrapSchema } from 'elysia'

export const CourtcoverageModel = {
  getCourtCoverageParams: t.Object({
    courtId: t.String({ minLength: 18, maxLength: 18, example: 'CORTV4vCEaKrhystBz' }),
  }),
} as const

export type CourtcoverageModel = {
  [k in keyof typeof CourtcoverageModel]: UnwrapSchema<(typeof CourtcoverageModel)[k]>
}
