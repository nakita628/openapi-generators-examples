import { t, type UnwrapSchema } from 'elysia'

export const AiModel = { getNewsQuery: t.Object({ query: t.Optional(t.String()) }) } as const

export type AiModel = { [k in keyof typeof AiModel]: UnwrapSchema<(typeof AiModel)[k]> }
