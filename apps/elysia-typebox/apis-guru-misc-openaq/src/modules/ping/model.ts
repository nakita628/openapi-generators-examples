import { t, type UnwrapSchema } from 'elysia'

export const PingModel = { pong_ping_getResponse200: t.Unknown() } as const

export type PingModel = { [k in keyof typeof PingModel]: UnwrapSchema<(typeof PingModel)[k]> }
