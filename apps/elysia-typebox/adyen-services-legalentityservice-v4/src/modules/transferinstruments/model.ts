import { t, type UnwrapSchema } from 'elysia'

export const TransferinstrumentsModel = {
  postTransferInstrumentsHeaders: t.Object({
    'x-requested-verification-code': t.Optional(t.String()),
  }),
  getTransferInstrumentsIdParams: t.Object({ id: t.String() }),
  deleteTransferInstrumentsIdParams: t.Object({ id: t.String() }),
  patchTransferInstrumentsIdParams: t.Object({ id: t.String() }),
  patchTransferInstrumentsIdHeaders: t.Object({
    'x-requested-verification-code': t.Optional(t.String()),
  }),
} as const

export type TransferinstrumentsModel = {
  [k in keyof typeof TransferinstrumentsModel]: UnwrapSchema<(typeof TransferinstrumentsModel)[k]>
}
