import { t, type UnwrapSchema } from 'elysia'

export const HealthModel = {
  getHealthStatusQuery: t.Object({ force: t.Optional(t.Boolean({ default: false })) }),
} as const

export type HealthModel = { [k in keyof typeof HealthModel]: UnwrapSchema<(typeof HealthModel)[k]> }
