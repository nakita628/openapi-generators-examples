import { t, type UnwrapSchema } from 'elysia'
import { TagSpecificationSchema } from '../../components/schemas'

export const ActionCopysnapshotModel = {
  GET_CopySnapshotQuery: t.Object({
    Description: t.Optional(t.String()),
    DestinationOutpostArn: t.Optional(t.String()),
    DestinationRegion: t.Optional(t.String()),
    Encrypted: t.Optional(t.Boolean()),
    KmsKeyId: t.Optional(t.String()),
    PresignedUrl: t.Optional(t.String()),
    SourceRegion: t.String(),
    SourceSnapshotId: t.String(),
    TagSpecification: t.Optional(t.Array(t.Intersect([TagSpecificationSchema, t.Unknown()]))),
    DryRun: t.Optional(t.Boolean()),
    Action: t.Literal('CopySnapshot'),
    Version: t.Literal('2016-11-15'),
  }),
  GET_CopySnapshotHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_CopySnapshotQuery: t.Object({
    Action: t.Literal('CopySnapshot'),
    Version: t.Literal('2016-11-15'),
  }),
  POST_CopySnapshotHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionCopysnapshotModel = {
  [k in keyof typeof ActionCopysnapshotModel]: UnwrapSchema<(typeof ActionCopysnapshotModel)[k]>
}
