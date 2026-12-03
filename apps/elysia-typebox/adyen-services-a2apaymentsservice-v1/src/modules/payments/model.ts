import { t, type UnwrapSchema } from 'elysia'

export const PaymentsModel = {
  postPaymentsConfirmHeaders: t.Object({ 'www-authenticate': t.Optional(t.String()) }),
} as const

export type PaymentsModel = {
  [k in keyof typeof PaymentsModel]: UnwrapSchema<(typeof PaymentsModel)[k]>
}
