import { t, type UnwrapSchema } from 'elysia'

export const StatusModel = { statusResponse200: t.Object({}) } as const

export type StatusModel = { [k in keyof typeof StatusModel]: UnwrapSchema<(typeof StatusModel)[k]> }
