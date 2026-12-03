import { t, type UnwrapSchema } from 'elysia'

export const SqlModel = {
  sqlQuery: t.Object({ raw_response: t.Optional(t.Boolean({ default: true })) }),
} as const

export type SqlModel = { [k in keyof typeof SqlModel]: UnwrapSchema<(typeof SqlModel)[k]> }
