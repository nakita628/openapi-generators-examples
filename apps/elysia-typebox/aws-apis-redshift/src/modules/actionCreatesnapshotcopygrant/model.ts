import { t, type UnwrapSchema } from 'elysia'
import { TagSchema } from '../../components/schemas'

export const ActionCreatesnapshotcopygrantModel = {
  GET_CreateSnapshotCopyGrantQuery: t.Object({
    SnapshotCopyGrantName: t.String({ maxLength: 2147483647 }),
    KmsKeyId: t.Optional(t.String({ maxLength: 2147483647 })),
    Tags: t.Optional(t.Array(t.Intersect([TagSchema, t.Unknown()]))),
    Action: t.Literal('CreateSnapshotCopyGrant'),
    Version: t.Literal('2012-12-01'),
  }),
  GET_CreateSnapshotCopyGrantHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_CreateSnapshotCopyGrantQuery: t.Object({
    Action: t.Literal('CreateSnapshotCopyGrant'),
    Version: t.Literal('2012-12-01'),
  }),
  POST_CreateSnapshotCopyGrantHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionCreatesnapshotcopygrantModel = {
  [k in keyof typeof ActionCreatesnapshotcopygrantModel]: UnwrapSchema<
    (typeof ActionCreatesnapshotcopygrantModel)[k]
  >
}
