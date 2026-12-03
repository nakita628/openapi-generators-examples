import { t, type UnwrapSchema } from 'elysia'

export const HealthModel = {
  getHealthResponse200: t.Object({
    status: t.UnionEnum(['healthy', 'degraded', 'unhealthy'], {
      description: 'Overall health status',
      default: undefined,
    }),
    timestamp: t.Date({ description: 'Current server time' }),
  }),
  getHealthResponse503: t.Object({
    status: t.UnionEnum(['healthy', 'degraded', 'unhealthy'], {
      description: 'Overall health status',
      default: undefined,
    }),
    timestamp: t.Date({ description: 'Current server time' }),
  }),
} as const

export type HealthModel = { [k in keyof typeof HealthModel]: UnwrapSchema<(typeof HealthModel)[k]> }
