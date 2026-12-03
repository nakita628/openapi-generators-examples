import { t, type UnwrapSchema } from 'elysia'

export const SpeedInsightsModel = {
  createSpeedInsightsToggleQuery: t.Object({ projectId: t.String() }),
  createSpeedInsightsToggleBody: t.Object({ value: t.Boolean() }),
  createSpeedInsightsToggleResponse200: t.Object({
    changed: t.Union([t.Literal(false), t.Literal(true)]),
    value: t.Union([t.Literal(false), t.Literal(true)]),
  }),
} as const

export type SpeedInsightsModel = {
  [k in keyof typeof SpeedInsightsModel]: UnwrapSchema<(typeof SpeedInsightsModel)[k]>
}
