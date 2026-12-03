import { t, type UnwrapSchema } from 'elysia'

export const ActionEnablefastsnapshotrestoresModel = {
  GET_EnableFastSnapshotRestoresQuery: t.Object({
    AvailabilityZone: t.Array(t.String()),
    SourceSnapshotId: t.Array(t.String()),
    DryRun: t.Optional(t.Boolean()),
    Action: t.Literal('EnableFastSnapshotRestores'),
    Version: t.Literal('2016-11-15'),
  }),
  GET_EnableFastSnapshotRestoresHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_EnableFastSnapshotRestoresQuery: t.Object({
    Action: t.Literal('EnableFastSnapshotRestores'),
    Version: t.Literal('2016-11-15'),
  }),
  POST_EnableFastSnapshotRestoresHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionEnablefastsnapshotrestoresModel = {
  [k in keyof typeof ActionEnablefastsnapshotrestoresModel]: UnwrapSchema<
    (typeof ActionEnablefastsnapshotrestoresModel)[k]
  >
}
