import { t, type UnwrapSchema } from 'elysia'

export const CreditModel = {
  getCreditQuery: t.Object({
    keyid: t.String(),
    credit: t.UnionEnum(['1', '2'], { default: undefined }),
  }),
} as const

export type CreditModel = { [k in keyof typeof CreditModel]: UnwrapSchema<(typeof CreditModel)[k]> }
