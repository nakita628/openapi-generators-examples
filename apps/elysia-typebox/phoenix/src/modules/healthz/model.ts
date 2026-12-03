import { t, type UnwrapSchema } from 'elysia'

export const HealthzModel = { check_healthz_healthz_getResponse200: t.Unknown() } as const

export type HealthzModel = {
  [k in keyof typeof HealthzModel]: UnwrapSchema<(typeof HealthzModel)[k]>
}
