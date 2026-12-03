import { t, type UnwrapSchema } from 'elysia'

export const LiveModel = {
  getLivePlaysQuery: t.Object({ id: t.Integer({ maximum: 9007199254740991 }) }),
} as const

export type LiveModel = { [k in keyof typeof LiveModel]: UnwrapSchema<(typeof LiveModel)[k]> }
