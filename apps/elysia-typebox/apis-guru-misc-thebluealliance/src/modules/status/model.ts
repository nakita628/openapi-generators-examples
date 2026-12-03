import { t, type UnwrapSchema } from 'elysia'

export const StatusModel = {
  getStatusHeaders: t.Object({ 'if-none-match': t.Optional(t.String()) }),
} as const

export type StatusModel = { [k in keyof typeof StatusModel]: UnwrapSchema<(typeof StatusModel)[k]> }
