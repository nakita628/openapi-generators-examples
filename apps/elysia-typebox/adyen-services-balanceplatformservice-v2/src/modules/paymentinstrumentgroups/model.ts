import { t, type UnwrapSchema } from 'elysia'

export const PaymentinstrumentgroupsModel = {
  getPaymentInstrumentGroupsIdParams: t.Object({ id: t.String() }),
  getPaymentInstrumentGroupsIdTransactionRulesParams: t.Object({ id: t.String() }),
} as const

export type PaymentinstrumentgroupsModel = {
  [k in keyof typeof PaymentinstrumentgroupsModel]: UnwrapSchema<
    (typeof PaymentinstrumentgroupsModel)[k]
  >
}
