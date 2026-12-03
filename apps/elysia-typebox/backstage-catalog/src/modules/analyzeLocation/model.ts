import { t, type UnwrapSchema } from 'elysia'
import { LocationInputSchema } from '../../components/schemas'

export const AnalyzeLocationModel = {
  AnalyzeLocationBody: t.Object({
    catalogFileName: t.Optional(t.String()),
    location: LocationInputSchema,
  }),
} as const

export type AnalyzeLocationModel = {
  [k in keyof typeof AnalyzeLocationModel]: UnwrapSchema<(typeof AnalyzeLocationModel)[k]>
}
