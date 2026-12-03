import { t, type UnwrapSchema } from 'elysia'

export const HealthModel = { healthResponse200: t.Object({}) } as const

export type HealthModel = { [k in keyof typeof HealthModel]: UnwrapSchema<(typeof HealthModel)[k]> }
