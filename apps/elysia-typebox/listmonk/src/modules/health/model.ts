import { t, type UnwrapSchema } from 'elysia'

export const HealthModel = {
  getHealthCheckResponse200: t.Object({ data: t.Optional(t.Boolean()) }),
} as const

export type HealthModel = { [k in keyof typeof HealthModel]: UnwrapSchema<(typeof HealthModel)[k]> }
