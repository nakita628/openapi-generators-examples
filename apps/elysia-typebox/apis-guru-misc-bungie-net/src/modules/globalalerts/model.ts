import { t, type UnwrapSchema } from 'elysia'

export const GlobalalertsModel = {
  GetGlobalAlertsQuery: t.Object({ includestreaming: t.Optional(t.Boolean()) }),
} as const

export type GlobalalertsModel = {
  [k in keyof typeof GlobalalertsModel]: UnwrapSchema<(typeof GlobalalertsModel)[k]>
}
