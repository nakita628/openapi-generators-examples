import { t, type UnwrapSchema } from 'elysia'

export const SetupModel = {
  GetSetupHeaders: t.Object({ 'zap-trace-span': t.Optional(t.String()) }),
  PostSetupHeaders: t.Object({ 'zap-trace-span': t.Optional(t.String()) }),
} as const

export type SetupModel = { [k in keyof typeof SetupModel]: UnwrapSchema<(typeof SetupModel)[k]> }
