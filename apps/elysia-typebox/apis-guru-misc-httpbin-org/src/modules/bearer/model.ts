import { t, type UnwrapSchema } from 'elysia'

export const BearerModel = {
  getBearerHeaders: t.Object({ authorization: t.Optional(t.String()) }),
} as const

export type BearerModel = { [k in keyof typeof BearerModel]: UnwrapSchema<(typeof BearerModel)[k]> }
