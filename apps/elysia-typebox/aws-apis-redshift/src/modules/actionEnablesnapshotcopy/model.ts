import { t, type UnwrapSchema } from 'elysia'

export const ActionEnablesnapshotcopyModel = {
  GET_EnableSnapshotCopyQuery: t.Object({
    ClusterIdentifier: t.String({ maxLength: 2147483647 }),
    DestinationRegion: t.String({ maxLength: 2147483647 }),
    RetentionPeriod: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    SnapshotCopyGrantName: t.Optional(t.String({ maxLength: 2147483647 })),
    ManualSnapshotRetentionPeriod: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    Action: t.Literal('EnableSnapshotCopy'),
    Version: t.Literal('2012-12-01'),
  }),
  GET_EnableSnapshotCopyHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_EnableSnapshotCopyQuery: t.Object({
    Action: t.Literal('EnableSnapshotCopy'),
    Version: t.Literal('2012-12-01'),
  }),
  POST_EnableSnapshotCopyHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionEnablesnapshotcopyModel = {
  [k in keyof typeof ActionEnablesnapshotcopyModel]: UnwrapSchema<
    (typeof ActionEnablesnapshotcopyModel)[k]
  >
}
