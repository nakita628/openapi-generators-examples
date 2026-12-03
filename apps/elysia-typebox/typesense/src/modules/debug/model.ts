import { t, type UnwrapSchema } from 'elysia'

export const DebugModel = {
  debugResponse200: t.Object({ version: t.Optional(t.String()) }),
} as const

export type DebugModel = { [k in keyof typeof DebugModel]: UnwrapSchema<(typeof DebugModel)[k]> }
