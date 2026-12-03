import { t, type UnwrapSchema } from 'elysia'

export const PaymentinstrumentsModel = {
  getPaymentInstrumentsIdParams: t.Object({ paymentInstrumentId: t.String() }),
  patchPaymentInstrumentsIdParams: t.Object({ paymentInstrumentId: t.String() }),
  getPaymentInstrumentsIdNetworkTokenActivationDataParams: t.Object({
    paymentInstrumentId: t.String(),
  }),
  postPaymentInstrumentsIdNetworkTokenActivationDataParams: t.Object({
    paymentInstrumentId: t.String(),
  }),
  getPaymentInstrumentsIdNetworkTokensParams: t.Object({ paymentInstrumentId: t.String() }),
  getPaymentInstrumentsIdRevealParams: t.Object({ paymentInstrumentId: t.String() }),
  getPaymentInstrumentsIdTransactionRulesParams: t.Object({ paymentInstrumentId: t.String() }),
  getPaymentInstrumentsPaymentInstrumentIdAuthorisedCardUsersParams: t.Object({
    paymentInstrumentId: t.String(),
  }),
  postPaymentInstrumentsPaymentInstrumentIdAuthorisedCardUsersParams: t.Object({
    paymentInstrumentId: t.String(),
  }),
  deletePaymentInstrumentsPaymentInstrumentIdAuthorisedCardUsersParams: t.Object({
    paymentInstrumentId: t.String(),
  }),
  patchPaymentInstrumentsPaymentInstrumentIdAuthorisedCardUsersParams: t.Object({
    paymentInstrumentId: t.String(),
  }),
} as const

export type PaymentinstrumentsModel = {
  [k in keyof typeof PaymentinstrumentsModel]: UnwrapSchema<(typeof PaymentinstrumentsModel)[k]>
}
