import { t, type UnwrapSchema } from 'elysia'

export const TransfersModel = {
  getTransfersQuery: t.Object({
    balancePlatform: t.Optional(t.String()),
    accountHolderId: t.Optional(t.String()),
    balanceAccountId: t.Optional(t.String()),
    paymentInstrumentId: t.Optional(t.String()),
    reference: t.Optional(t.String()),
    category: t.Optional(
      t.UnionEnum(
        [
          'bank',
          'card',
          'grants',
          'interest',
          'internal',
          'issuedCard',
          'migration',
          'platformPayment',
          'topUp',
          'upgrade',
        ],
        { default: undefined },
      ),
    ),
    createdSince: t.Date(),
    createdUntil: t.Date(),
    sortOrder: t.Optional(t.UnionEnum(['asc', 'desc'], { default: undefined })),
    cursor: t.Optional(t.String()),
    limit: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  }),
  postTransfersHeaders: t.Object({
    'idempotency-key': t.Optional(t.String()),
    'www-authenticate': t.Optional(t.String()),
  }),
  postTransfersApproveHeaders: t.Object({
    'idempotency-key': t.Optional(t.String()),
    'www-authenticate': t.Optional(t.String()),
  }),
  postTransfersCancelHeaders: t.Object({ 'idempotency-key': t.Optional(t.String()) }),
  getTransfersIdParams: t.Object({ transferId: t.String() }),
  postTransfersTransferIdReturnsParams: t.Object({ transferId: t.String() }),
  postTransfersTransferIdReturnsHeaders: t.Object({ 'idempotency-key': t.Optional(t.String()) }),
} as const

export type TransfersModel = {
  [k in keyof typeof TransfersModel]: UnwrapSchema<(typeof TransfersModel)[k]>
}
