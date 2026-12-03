import { t, type UnwrapSchema } from 'elysia'

export const FlagsModel = {
  GetFlagsHeaders: t.Object({ 'zap-trace-span': t.Optional(t.String()) }),
} as const

export type FlagsModel = { [k in keyof typeof FlagsModel]: UnwrapSchema<(typeof FlagsModel)[k]> }
