import { t, type UnwrapSchema } from 'elysia'

export const ActionRestoretablefromclustersnapshotModel = {
  GET_RestoreTableFromClusterSnapshotQuery: t.Object({
    ClusterIdentifier: t.String({ maxLength: 2147483647 }),
    SnapshotIdentifier: t.String({ maxLength: 2147483647 }),
    SourceDatabaseName: t.String({ maxLength: 2147483647 }),
    SourceSchemaName: t.Optional(t.String({ maxLength: 2147483647 })),
    SourceTableName: t.String({ maxLength: 2147483647 }),
    TargetDatabaseName: t.Optional(t.String({ maxLength: 2147483647 })),
    TargetSchemaName: t.Optional(t.String({ maxLength: 2147483647 })),
    NewTableName: t.String({ maxLength: 2147483647 }),
    EnableCaseSensitiveIdentifier: t.Optional(t.Boolean()),
    Action: t.Literal('RestoreTableFromClusterSnapshot'),
    Version: t.Literal('2012-12-01'),
  }),
  GET_RestoreTableFromClusterSnapshotHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_RestoreTableFromClusterSnapshotQuery: t.Object({
    Action: t.Literal('RestoreTableFromClusterSnapshot'),
    Version: t.Literal('2012-12-01'),
  }),
  POST_RestoreTableFromClusterSnapshotHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionRestoretablefromclustersnapshotModel = {
  [k in keyof typeof ActionRestoretablefromclustersnapshotModel]: UnwrapSchema<
    (typeof ActionRestoretablefromclustersnapshotModel)[k]
  >
}
