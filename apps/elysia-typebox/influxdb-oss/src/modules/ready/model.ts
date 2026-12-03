import { t, type UnwrapSchema } from 'elysia'

export const ReadyModel = {
  GetReadyHeaders: t.Object({ 'zap-trace-span': t.Optional(t.String()) }),
} as const

export type ReadyModel = { [k in keyof typeof ReadyModel]: UnwrapSchema<(typeof ReadyModel)[k]> }
