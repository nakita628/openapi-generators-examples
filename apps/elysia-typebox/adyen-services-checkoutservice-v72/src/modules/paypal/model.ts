import { t, type UnwrapSchema } from 'elysia'

export const PaypalModel = {
  postPaypalUpdateOrderHeaders: t.Object({ 'idempotency-key': t.Optional(t.String()) }),
} as const

export type PaypalModel = { [k in keyof typeof PaypalModel]: UnwrapSchema<(typeof PaypalModel)[k]> }
