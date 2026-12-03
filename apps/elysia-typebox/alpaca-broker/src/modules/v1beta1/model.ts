import { t, type UnwrapSchema } from 'elysia'

export const V1beta1Model = {
  listACATSTransfersQuery: t.Object({
    account_number: t.Optional(t.String()),
    transfer_type: t.Optional(
      t.UnionEnum(['FUL', 'FRV', 'MFC', 'PTD', 'PTR', 'RCL', 'RCR', 'PTF'], {
        description: 'ACATS transfer type',
        default: undefined,
      }),
    ),
    transfer_direction: t.Optional(
      t.UnionEnum(['INCOMING', 'OUTGOING'], {
        description: 'Transfer direction',
        default: undefined,
      }),
    ),
    transfer_status: t.Optional(
      t.UnionEnum(['PENDING', 'IN_PROGRESS', 'REJECTED', 'SETTLED'], {
        description: 'Transfer status as tracked by Alpaca',
        default: undefined,
      }),
    ),
    dtcc_status: t.Optional(
      t.UnionEnum(
        [
          'REQUEST',
          'REQUEST_ADJUST',
          'REQUEST_ADJUST_PAST',
          'REQUEST_PAST',
          'REQUEST_REJECT',
          'REVIEW',
          'REVIEW_ADJUST_DELIVERER',
          'REVIEW_ERROR',
          'REVIEW_ACCELERATE',
          'REVIEW_ADJUST_RECEIVER_ACCELERATE',
          'SETTLE_PREP',
          'SETTLE_CLOSE',
          'CLOSE_PURGE',
          'REQUEST_PTR',
          'MEMO_PURGE_PARTIAL_TRANSFER_REQUEST_RECEIVER',
          'REJECT',
          'SYSTEM_REJECTED',
        ],
        { description: 'Transfer status as tracked by DTCC', default: undefined },
      ),
    ),
    contra_broker_number: t.Optional(t.String()),
    since: t.Optional(
      t.Date({
        example: '2026-01-01T00:00:00Z',
        description: 'Timestamp in RFC-3339 format with microsecond precision',
      }),
    ),
    until: t.Optional(
      t.Date({
        example: '2026-01-01T00:00:00Z',
        description: 'Timestamp in RFC-3339 format with microsecond precision',
      }),
    ),
    sort_direction: t.Optional(
      t.UnionEnum(['ASC', 'DESC'], {
        description: 'Sort direction for list results.',
        default: 'DESC',
      }),
    ),
    sort_by: t.Optional(
      t.UnionEnum(
        [
          'account_number',
          'total_transfer_value',
          'created_at',
          'contra_account_number',
          'contra_broker_number',
          'external_transfer_id',
          'settled_at',
          'status',
          'transfer_type',
          'updated_at',
        ],
        { default: 'created_at' },
      ),
    ),
    limit: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    page_token: t.Optional(
      t.String({
        example: 'eyJjcmVhdGVkX2F0IjoiMjAyNi0wNC0yOFQxNDozMDowMFoiLCJpZCI6IjAxQUJDIn0=',
        description:
          'Page token, pass it back unchanged in the `page_token` query parameter to fetch the next or previous page.',
      }),
    ),
  }),
  listACATSTransfersByAccountParams: t.Object({ account_id: t.String({ format: 'uuid' }) }),
  listACATSTransfersByAccountQuery: t.Object({
    limit: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    page_token: t.Optional(
      t.String({
        example: 'eyJjcmVhdGVkX2F0IjoiMjAyNi0wNC0yOFQxNDozMDowMFoiLCJpZCI6IjAxQUJDIn0=',
        description:
          'Page token, pass it back unchanged in the `page_token` query parameter to fetch the next or previous page.',
      }),
    ),
  }),
  requestACATSTransferParams: t.Object({ account_id: t.String({ format: 'uuid' }) }),
  getACATSTransferParams: t.Object({
    account_id: t.String({ format: 'uuid' }),
    acats_id: t.String({ format: 'uuid' }),
  }),
  listACATSAssetsParams: t.Object({
    account_id: t.String({ format: 'uuid' }),
    acats_id: t.String({ format: 'uuid' }),
  }),
  getV1beta1LogosSymbolParams: t.Object({ symbol: t.String() }),
  getV1beta1LogosSymbolQuery: t.Object({ placeholder: t.Optional(t.String()) }),
} as const

export type V1beta1Model = {
  [k in keyof typeof V1beta1Model]: UnwrapSchema<(typeof V1beta1Model)[k]>
}
