import { t, type UnwrapSchema } from 'elysia'
import { TagSchema } from '../../components/schemas'

export const ActionCopydbsnapshotModel = {
  GET_CopyDBSnapshotQuery: t.Object({
    SourceDBSnapshotIdentifier: t.String(),
    TargetDBSnapshotIdentifier: t.String(),
    KmsKeyId: t.Optional(t.String()),
    Tags: t.Optional(
      t.Array(t.Intersect([TagSchema, t.Unknown()]), {
        description:
          'A list of tags. For more information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_Tagging.html">Tagging Amazon RDS Resources</a> in the <i>Amazon RDS User Guide.</i> ',
      }),
    ),
    CopyTags: t.Optional(t.Boolean()),
    PreSignedUrl: t.Optional(t.String()),
    OptionGroupName: t.Optional(t.String()),
    TargetCustomAvailabilityZone: t.Optional(t.String()),
    CopyOptionGroup: t.Optional(t.Boolean()),
    SourceRegion: t.Optional(t.String()),
    Action: t.Literal('CopyDBSnapshot'),
    Version: t.Literal('2014-10-31'),
  }),
  GET_CopyDBSnapshotHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_CopyDBSnapshotQuery: t.Object({
    Action: t.Literal('CopyDBSnapshot'),
    Version: t.Literal('2014-10-31'),
  }),
  POST_CopyDBSnapshotHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionCopydbsnapshotModel = {
  [k in keyof typeof ActionCopydbsnapshotModel]: UnwrapSchema<(typeof ActionCopydbsnapshotModel)[k]>
}
