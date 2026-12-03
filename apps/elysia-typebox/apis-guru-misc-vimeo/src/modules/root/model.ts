import { t, type UnwrapSchema } from 'elysia'

export const RootModel = {
  get_endpointsQuery: t.Object({ openapi: t.Optional(t.Boolean({ example: 'true' })) }),
} as const

export type RootModel = { [k in keyof typeof RootModel]: UnwrapSchema<(typeof RootModel)[k]> }
