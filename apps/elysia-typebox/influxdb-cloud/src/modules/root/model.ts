import { t, type UnwrapSchema } from 'elysia'

export const RootModel = {
  GetRoutesHeaders: t.Object({ 'zap-trace-span': t.Optional(t.String()) }),
} as const

export type RootModel = { [k in keyof typeof RootModel]: UnwrapSchema<(typeof RootModel)[k]> }
