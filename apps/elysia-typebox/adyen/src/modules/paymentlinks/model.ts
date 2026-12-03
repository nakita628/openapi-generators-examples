import { t, type UnwrapSchema } from 'elysia'

export const PaymentlinksModel = {
  postPaymentLinksHeaders: t.Object({ 'idempotency-key': t.Optional(t.String()) }),
  getPaymentLinksLinkIdParams: t.Object({ linkId: t.String() }),
  patchPaymentLinksLinkIdParams: t.Object({ linkId: t.String() }),
} as const

export type PaymentlinksModel = {
  [k in keyof typeof PaymentlinksModel]: UnwrapSchema<(typeof PaymentlinksModel)[k]>
}
