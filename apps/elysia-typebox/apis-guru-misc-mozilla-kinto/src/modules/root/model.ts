import { t, type UnwrapSchema } from 'elysia'

export const RootModel = {
  server_infoResponse200: t.Record(t.String(), t.Unknown(), { title: 'SchemaNode' }),
} as const

export type RootModel = { [k in keyof typeof RootModel]: UnwrapSchema<(typeof RootModel)[k]> }
