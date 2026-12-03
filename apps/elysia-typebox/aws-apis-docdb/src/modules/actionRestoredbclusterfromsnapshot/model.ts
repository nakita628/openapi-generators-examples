import { t, type UnwrapSchema } from 'elysia'
import { TagSchema } from '../../components/schemas'

export const ActionRestoredbclusterfromsnapshotModel = {
  GET_RestoreDBClusterFromSnapshotQuery: t.Object({
    AvailabilityZones: t.Optional(t.Array(t.String())),
    DBClusterIdentifier: t.String(),
    SnapshotIdentifier: t.String(),
    Engine: t.String(),
    EngineVersion: t.Optional(t.String()),
    Port: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    DBSubnetGroupName: t.Optional(t.String()),
    VpcSecurityGroupIds: t.Optional(t.Array(t.String())),
    Tags: t.Optional(t.Array(t.Intersect([TagSchema, t.Unknown()]))),
    KmsKeyId: t.Optional(t.String()),
    EnableCloudwatchLogsExports: t.Optional(t.Array(t.String())),
    DeletionProtection: t.Optional(t.Boolean()),
    DBClusterParameterGroupName: t.Optional(t.String()),
    Action: t.Literal('RestoreDBClusterFromSnapshot'),
    Version: t.Literal('2014-10-31'),
  }),
  GET_RestoreDBClusterFromSnapshotHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_RestoreDBClusterFromSnapshotQuery: t.Object({
    Action: t.Literal('RestoreDBClusterFromSnapshot'),
    Version: t.Literal('2014-10-31'),
  }),
  POST_RestoreDBClusterFromSnapshotHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionRestoredbclusterfromsnapshotModel = {
  [k in keyof typeof ActionRestoredbclusterfromsnapshotModel]: UnwrapSchema<
    (typeof ActionRestoredbclusterfromsnapshotModel)[k]
  >
}
