import { t, type UnwrapSchema } from 'elysia'

export const RootModel = {
  getQuery: t.Object({ test: t.Optional(t.String({ deprecated: true })) }),
} as const

export type RootModel = { [k in keyof typeof RootModel]: UnwrapSchema<(typeof RootModel)[k]> }
