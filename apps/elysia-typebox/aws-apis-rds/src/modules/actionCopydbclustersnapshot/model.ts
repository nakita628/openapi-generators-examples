import { t, type UnwrapSchema } from 'elysia'
import { TagSchema } from '../../components/schemas'

export const ActionCopydbclustersnapshotModel = {
  GET_CopyDBClusterSnapshotQuery: t.Object({
    SourceDBClusterSnapshotIdentifier: t.String(),
    TargetDBClusterSnapshotIdentifier: t.String(),
    KmsKeyId: t.Optional(t.String()),
    PreSignedUrl: t.Optional(t.String()),
    CopyTags: t.Optional(t.Boolean()),
    Tags: t.Optional(
      t.Array(t.Intersect([TagSchema, t.Unknown()]), {
        description:
          'A list of tags. For more information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_Tagging.html">Tagging Amazon RDS Resources</a> in the <i>Amazon RDS User Guide.</i> ',
      }),
    ),
    SourceRegion: t.Optional(t.String()),
    Action: t.Literal('CopyDBClusterSnapshot'),
    Version: t.Literal('2014-10-31'),
  }),
  GET_CopyDBClusterSnapshotHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_CopyDBClusterSnapshotQuery: t.Object({
    Action: t.Literal('CopyDBClusterSnapshot'),
    Version: t.Literal('2014-10-31'),
  }),
  POST_CopyDBClusterSnapshotHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionCopydbclustersnapshotModel = {
  [k in keyof typeof ActionCopydbclustersnapshotModel]: UnwrapSchema<
    (typeof ActionCopydbclustersnapshotModel)[k]
  >
}
