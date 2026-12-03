import { t, type UnwrapSchema } from 'elysia'

export const HealthModel = {
  getHealthResponse200: t.Object({ status: t.Optional(t.String({ example: 'ok' })) }),
  getHealthResponse500: t.Object({
    status: t.Optional(t.String({ example: 'error' })),
    message: t.Optional(t.String({ example: 'Cluster status check failed' })),
  }),
} as const

export type HealthModel = { [k in keyof typeof HealthModel]: UnwrapSchema<(typeof HealthModel)[k]> }
