import { t, type UnwrapSchema } from 'elysia'

export const HealthModel = {
  GetHealthHeaders: t.Object({ 'zap-trace-span': t.Optional(t.String()) }),
} as const

export type HealthModel = { [k in keyof typeof HealthModel]: UnwrapSchema<(typeof HealthModel)[k]> }
