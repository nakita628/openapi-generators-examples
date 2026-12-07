import { t, type UnwrapSchema } from 'elysia'

export const NodeModel = {
  GetNodeCommitQuery: t.Object({
    view_history: t.Optional(t.Boolean()),
    view_history_since: t.Optional(t.Integer({ minimum: 0, maximum: 18446744073709552000 })),
  }),
  GetNodeLedgerChunkQuery: t.Object({
    since: t.Integer({ minimum: 0, maximum: 18446744073709552000 }),
    include_committed_prefix: t.Optional(t.Boolean()),
  }),
  HeadNodeLedgerChunkQuery: t.Object({
    since: t.Integer({ minimum: 0, maximum: 18446744073709552000 }),
    include_committed_prefix: t.Optional(t.Boolean()),
  }),
  GetNodeLedgerChunkCommittedPrefixChunkNameParams: t.Object({ chunk_name: t.String() }),
  HeadNodeLedgerChunkCommittedPrefixChunkNameParams: t.Object({ chunk_name: t.String() }),
  GetNodeLedgerChunkChunkNameParams: t.Object({ chunk_name: t.String() }),
  HeadNodeLedgerChunkChunkNameParams: t.Object({ chunk_name: t.String() }),
  GetNodeNetworkNodesQuery: t.Object({
    host: t.Optional(t.String()),
    port: t.Optional(t.String()),
    status: t.Optional(t.String()),
  }),
  GetNodeNetworkNodesNodeIdParams: t.Object({ node_id: t.String() }),
  DeleteNodeNetworkNodesNodeIdParams: t.Object({ node_id: t.String() }),
  GetNodeReceiptQuery: t.Object({ transaction_id: t.String({ pattern: '^[0-9]+\\.[0-9]+$' }) }),
  GetNodeReceiptCoseQuery: t.Object({
    transaction_id: t.String({ pattern: '^[0-9]+\\.[0-9]+$' }),
    identity_type: t.Optional(t.UnionEnum(['CLASSICAL', 'PQ'], { default: undefined })),
  }),
  GetNodeSnapshotQuery: t.Object({
    since: t.Optional(t.Integer({ minimum: 0, maximum: 18446744073709552000 })),
  }),
  HeadNodeSnapshotQuery: t.Object({
    since: t.Optional(t.Integer({ minimum: 0, maximum: 18446744073709552000 })),
  }),
  GetNodeSnapshotSnapshotNameParams: t.Object({ snapshot_name: t.String() }),
  HeadNodeSnapshotSnapshotNameParams: t.Object({ snapshot_name: t.String() }),
  GetNodeTxQuery: t.Object({ transaction_id: t.String({ pattern: '^[0-9]+\\.[0-9]+$' }) }),
} as const

export type NodeModel = { [k in keyof typeof NodeModel]: UnwrapSchema<(typeof NodeModel)[k]> }
