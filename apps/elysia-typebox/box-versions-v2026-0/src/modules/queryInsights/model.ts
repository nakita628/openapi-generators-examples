import { t, type UnwrapSchema } from 'elysia'

export const QueryInsightsModel = {
  postQueryInsightsV20260Headers: t.Object({ 'box-version': t.Literal('2026.0') }),
} as const

export type QueryInsightsModel = {
  [k in keyof typeof QueryInsightsModel]: UnwrapSchema<(typeof QueryInsightsModel)[k]>
}
