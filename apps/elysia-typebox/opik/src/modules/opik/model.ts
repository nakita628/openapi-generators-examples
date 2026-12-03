import { t, type UnwrapSchema } from 'elysia'

export const OpikModel = {
  validateOAuthTokenHeaders: t.Object({ authorization: t.Optional(t.String()) }),
} as const

export type OpikModel = { [k in keyof typeof OpikModel]: UnwrapSchema<(typeof OpikModel)[k]> }
