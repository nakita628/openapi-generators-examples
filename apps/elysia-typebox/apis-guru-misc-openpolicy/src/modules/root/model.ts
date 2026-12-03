import { t, type UnwrapSchema } from 'elysia'

export const RootModel = {
  postSimpleQueryQuery: t.Object({ pretty: t.Optional(t.Boolean()) }),
} as const

export type RootModel = { [k in keyof typeof RootModel]: UnwrapSchema<(typeof RootModel)[k]> }
