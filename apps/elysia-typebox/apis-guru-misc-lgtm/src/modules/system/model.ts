import { t, type UnwrapSchema } from 'elysia'

export const SystemModel = { getMetricParams: t.Object({ 'metric-id': t.String() }) } as const

export type SystemModel = { [k in keyof typeof SystemModel]: UnwrapSchema<(typeof SystemModel)[k]> }
