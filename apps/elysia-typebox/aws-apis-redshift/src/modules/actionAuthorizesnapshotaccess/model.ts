import { t, type UnwrapSchema } from 'elysia'

export const ActionAuthorizesnapshotaccessModel = {
  GET_AuthorizeSnapshotAccessQuery: t.Object({
    SnapshotIdentifier: t.Optional(t.String({ maxLength: 2147483647 })),
    SnapshotArn: t.Optional(t.String({ maxLength: 2147483647 })),
    SnapshotClusterIdentifier: t.Optional(t.String({ maxLength: 2147483647 })),
    AccountWithRestoreAccess: t.String({ maxLength: 2147483647 }),
    Action: t.Literal('AuthorizeSnapshotAccess'),
    Version: t.Literal('2012-12-01'),
  }),
  GET_AuthorizeSnapshotAccessHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_AuthorizeSnapshotAccessQuery: t.Object({
    Action: t.Literal('AuthorizeSnapshotAccess'),
    Version: t.Literal('2012-12-01'),
  }),
  POST_AuthorizeSnapshotAccessHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionAuthorizesnapshotaccessModel = {
  [k in keyof typeof ActionAuthorizesnapshotaccessModel]: UnwrapSchema<
    (typeof ActionAuthorizesnapshotaccessModel)[k]
  >
}
