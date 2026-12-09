import { t, type UnwrapSchema } from 'elysia'

export const HealthModel = {
  healthCheckResponse200: t.Object({
    status: t.Optional(t.Literal('ok', { example: 'ok' })),
    timestamp: t.Optional(t.Date({ example: '2025-12-08T10:30:00.000Z' })),
  }),
} as const

export type HealthModel = { [k in keyof typeof HealthModel]: UnwrapSchema<(typeof HealthModel)[k]> }
