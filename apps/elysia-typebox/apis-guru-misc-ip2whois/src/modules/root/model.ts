import { t, type UnwrapSchema } from 'elysia'

export const RootModel = {
  getQuery: t.Object({ domain: t.String(), key: t.String(), format: t.Optional(t.String()) }),
} as const

export type RootModel = { [k in keyof typeof RootModel]: UnwrapSchema<(typeof RootModel)[k]> }
