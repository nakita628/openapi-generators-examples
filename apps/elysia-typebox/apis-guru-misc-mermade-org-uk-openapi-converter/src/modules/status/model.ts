import { t, type UnwrapSchema } from 'elysia'

export const StatusModel = { getStatusResponse200: t.Unknown() } as const

export type StatusModel = { [k in keyof typeof StatusModel]: UnwrapSchema<(typeof StatusModel)[k]> }
