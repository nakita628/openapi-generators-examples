import { t, type UnwrapSchema } from 'elysia'

export const ActionDisablefastsnapshotrestoresModel = {
  GET_DisableFastSnapshotRestoresQuery: t.Object({
    AvailabilityZone: t.Array(t.String()),
    SourceSnapshotId: t.Array(t.String()),
    DryRun: t.Optional(t.Boolean()),
    Action: t.Literal('DisableFastSnapshotRestores'),
    Version: t.Literal('2016-11-15'),
  }),
  GET_DisableFastSnapshotRestoresHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_DisableFastSnapshotRestoresQuery: t.Object({
    Action: t.Literal('DisableFastSnapshotRestores'),
    Version: t.Literal('2016-11-15'),
  }),
  POST_DisableFastSnapshotRestoresHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionDisablefastsnapshotrestoresModel = {
  [k in keyof typeof ActionDisablefastsnapshotrestoresModel]: UnwrapSchema<
    (typeof ActionDisablefastsnapshotrestoresModel)[k]
  >
}
