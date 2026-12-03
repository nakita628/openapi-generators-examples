import { t, type UnwrapSchema } from 'elysia'

export const CheckoutModel = {
  RemoveallpersonaldataParams: t.Object({
    orderFormId: t.String({ default: 'ede846222cd44046ba6c638442c3505a' }),
  }),
  RemoveallpersonaldataHeaders: t.Object({
    'content-type': t.String({ default: 'application/json' }),
    accept: t.String({ default: 'application/json' }),
  }),
} as const

export type CheckoutModel = {
  [k in keyof typeof CheckoutModel]: UnwrapSchema<(typeof CheckoutModel)[k]>
}
