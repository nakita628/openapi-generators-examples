import { t, type UnwrapSchema } from 'elysia'

export const ActionResetsnapshotattributeModel = {
  GET_ResetSnapshotAttributeQuery: t.Object({
    Attribute: t.UnionEnum(['productCodes', 'createVolumePermission'], { default: undefined }),
    SnapshotId: t.String(),
    DryRun: t.Optional(t.Boolean()),
    Action: t.Literal('ResetSnapshotAttribute'),
    Version: t.Literal('2016-11-15'),
  }),
  GET_ResetSnapshotAttributeHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_ResetSnapshotAttributeQuery: t.Object({
    Action: t.Literal('ResetSnapshotAttribute'),
    Version: t.Literal('2016-11-15'),
  }),
  POST_ResetSnapshotAttributeHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionResetsnapshotattributeModel = {
  [k in keyof typeof ActionResetsnapshotattributeModel]: UnwrapSchema<
    (typeof ActionResetsnapshotattributeModel)[k]
  >
}
