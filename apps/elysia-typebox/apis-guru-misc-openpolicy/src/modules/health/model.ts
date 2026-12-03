import { t, type UnwrapSchema } from 'elysia'

export const HealthModel = {
  getHealthQuery: t.Object({ bundles: t.Optional(t.Boolean()), plugins: t.Optional(t.Boolean()) }),
} as const

export type HealthModel = { [k in keyof typeof HealthModel]: UnwrapSchema<(typeof HealthModel)[k]> }
