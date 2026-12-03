import { t, type UnwrapSchema } from 'elysia'
import { SigninSchema } from '../../components/schemas'

export const SigninsModel = {
  getSigninsQuery: t.Object({
    less_than: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    return_count: t.Optional(t.Integer({ minimum: 1, maximum: 100, default: 100 })),
  }),
  getSigninsResponse200: t.Array(SigninSchema),
} as const

export type SigninsModel = {
  [k in keyof typeof SigninsModel]: UnwrapSchema<(typeof SigninsModel)[k]>
}
