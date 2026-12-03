import { t, type UnwrapSchema } from 'elysia'

export const WebModel = {
  createWebInsightsToggleQuery: t.Object({ projectId: t.String() }),
  createWebInsightsToggleBody: t.Object({ value: t.Boolean() }),
  createWebInsightsToggleResponse200: t.Object({
    value: t.Union([t.Literal(false), t.Literal(true)]),
  }),
} as const

export type WebModel = { [k in keyof typeof WebModel]: UnwrapSchema<(typeof WebModel)[k]> }
