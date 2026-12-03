import { t, type UnwrapSchema } from 'elysia'

export const ActionDisablesnapshotcopyModel = {
  GET_DisableSnapshotCopyQuery: t.Object({
    ClusterIdentifier: t.String({ maxLength: 2147483647 }),
    Action: t.Literal('DisableSnapshotCopy'),
    Version: t.Literal('2012-12-01'),
  }),
  GET_DisableSnapshotCopyHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_DisableSnapshotCopyQuery: t.Object({
    Action: t.Literal('DisableSnapshotCopy'),
    Version: t.Literal('2012-12-01'),
  }),
  POST_DisableSnapshotCopyHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionDisablesnapshotcopyModel = {
  [k in keyof typeof ActionDisablesnapshotcopyModel]: UnwrapSchema<
    (typeof ActionDisablesnapshotcopyModel)[k]
  >
}
