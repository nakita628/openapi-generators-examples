import { t, type UnwrapSchema } from 'elysia'

export const ActionRevokesnapshotaccessModel = {
  GET_RevokeSnapshotAccessQuery: t.Object({
    SnapshotIdentifier: t.Optional(t.String({ maxLength: 2147483647 })),
    SnapshotArn: t.Optional(t.String({ maxLength: 2147483647 })),
    SnapshotClusterIdentifier: t.Optional(t.String({ maxLength: 2147483647 })),
    AccountWithRestoreAccess: t.String({ maxLength: 2147483647 }),
    Action: t.Literal('RevokeSnapshotAccess'),
    Version: t.Literal('2012-12-01'),
  }),
  GET_RevokeSnapshotAccessHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_RevokeSnapshotAccessQuery: t.Object({
    Action: t.Literal('RevokeSnapshotAccess'),
    Version: t.Literal('2012-12-01'),
  }),
  POST_RevokeSnapshotAccessHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionRevokesnapshotaccessModel = {
  [k in keyof typeof ActionRevokesnapshotaccessModel]: UnwrapSchema<
    (typeof ActionRevokesnapshotaccessModel)[k]
  >
}
