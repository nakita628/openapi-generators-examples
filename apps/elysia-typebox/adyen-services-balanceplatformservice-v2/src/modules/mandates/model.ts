import { t, type UnwrapSchema } from 'elysia'

export const MandatesModel = {
  getMandatesQuery: t.Object({
    balanceAccountId: t.Optional(t.String()),
    paymentInstrumentId: t.Optional(t.String()),
    cursor: t.Optional(t.String()),
  }),
  getMandatesMandateIdParams: t.Object({ mandateId: t.String() }),
  patchMandatesMandateIdParams: t.Object({ mandateId: t.String() }),
  postMandatesMandateIdCancelParams: t.Object({ mandateId: t.String() }),
} as const

export type MandatesModel = {
  [k in keyof typeof MandatesModel]: UnwrapSchema<(typeof MandatesModel)[k]>
}
