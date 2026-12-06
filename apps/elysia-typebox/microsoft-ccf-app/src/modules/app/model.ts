import { t, type UnwrapSchema } from 'elysia'

export const AppModel = {
  GetAppCommitQuery: t.Object({
    view_history: t.Optional(t.Boolean()),
    view_history_since: t.Optional(t.Integer({ minimum: 0, maximum: 18446744073709552000 })),
  }),
  GetAppLogBlockingPrivateQuery: t.Object({
    id: t.Integer({ minimum: 0, maximum: 18446744073709552000 }),
  }),
  GetAppLogPrivateQuery: t.Object({ id: t.Integer({ minimum: 0, maximum: 18446744073709552000 }) }),
  DeleteAppLogPrivateQuery: t.Object({
    id: t.Integer({ minimum: 0, maximum: 18446744073709552000 }),
  }),
  GetAppLogPrivateBackupQuery: t.Object({
    id: t.Integer({ minimum: 0, maximum: 18446744073709552000 }),
  }),
  GetAppLogPrivateCommittedQuery: t.Object({
    id: t.Integer({ minimum: 0, maximum: 18446744073709552000 }),
  }),
  GetAppLogPrivateHistoricalQuery: t.Object({
    id: t.Integer({ minimum: 0, maximum: 18446744073709552000 }),
  }),
  GetAppLogPrivateHistoricalHandleQuery: t.Object({
    handle: t.Integer({ minimum: 0, maximum: 18446744073709552000 }),
    seqno: t.Integer({ minimum: 0, maximum: 18446744073709552000 }),
  }),
  GetAppLogPrivateHistoricalSparseQuery: t.Object({
    seqnos: t.String(),
    id: t.Integer({ minimum: 0, maximum: 18446744073709552000 }),
  }),
  GetAppLogPrivateHistoricalReceiptQuery: t.Object({
    id: t.Integer({ minimum: 0, maximum: 18446744073709552000 }),
  }),
  PostAppLogPrivateOptionalCommitQuery: t.Object({ wait_for_commit: t.Optional(t.Boolean()) }),
  PostAppLogPrivateRawTextIdParams: t.Object({ id: t.String() }),
  GetAppLogPublicQuery: t.Object({ id: t.Integer({ minimum: 0, maximum: 18446744073709552000 }) }),
  DeleteAppLogPublicQuery: t.Object({
    id: t.Integer({ minimum: 0, maximum: 18446744073709552000 }),
  }),
  GetAppLogPublicBackupQuery: t.Object({
    id: t.Integer({ minimum: 0, maximum: 18446744073709552000 }),
  }),
  GetAppLogPublicCoseEndorsementsQuery: t.Object({
    identity_type: t.Optional(t.UnionEnum(['CLASSICAL', 'PQ'], { default: undefined })),
  }),
  GetAppLogPublicCoseReceiptQuery: t.Object({
    identity_type: t.Optional(t.UnionEnum(['CLASSICAL', 'PQ'], { default: undefined })),
  }),
  GetAppLogPublicCoseSignatureQuery: t.Object({
    identity_type: t.Optional(t.UnionEnum(['CLASSICAL', 'PQ'], { default: undefined })),
  }),
  GetAppLogPublicHistoricalRangeQuery: t.Object({
    from_seqno: t.Optional(t.Integer({ minimum: 0, maximum: 18446744073709552000 })),
    to_seqno: t.Optional(t.Integer({ minimum: 0, maximum: 18446744073709552000 })),
    id: t.Integer({ minimum: 0, maximum: 18446744073709552000 }),
  }),
  GetAppLogPublicHistoricalReceiptQuery: t.Object({
    id: t.Integer({ minimum: 0, maximum: 18446744073709552000 }),
  }),
  GetAppReceiptQuery: t.Object({ transaction_id: t.String({ pattern: '^[0-9]+\\.[0-9]+$' }) }),
  GetAppReceiptCoseQuery: t.Object({
    transaction_id: t.String({ pattern: '^[0-9]+\\.[0-9]+$' }),
    identity_type: t.Optional(t.UnionEnum(['CLASSICAL', 'PQ'], { default: undefined })),
  }),
  GetAppTxQuery: t.Object({ transaction_id: t.String({ pattern: '^[0-9]+\\.[0-9]+$' }) }),
} as const

export type AppModel = { [k in keyof typeof AppModel]: UnwrapSchema<(typeof AppModel)[k]> }
