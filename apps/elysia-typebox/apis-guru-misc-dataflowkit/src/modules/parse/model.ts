import { t, type UnwrapSchema } from 'elysia'

export const ParseModel = { parseResponse200: t.Object({}) } as const

export type ParseModel = { [k in keyof typeof ParseModel]: UnwrapSchema<(typeof ParseModel)[k]> }
