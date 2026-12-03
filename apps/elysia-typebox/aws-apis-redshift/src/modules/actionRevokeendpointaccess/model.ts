import { t, type UnwrapSchema } from 'elysia'

export const ActionRevokeendpointaccessModel = {
  GET_RevokeEndpointAccessQuery: t.Object({
    ClusterIdentifier: t.Optional(t.String({ maxLength: 2147483647 })),
    Account: t.Optional(t.String({ maxLength: 2147483647 })),
    VpcIds: t.Optional(t.Array(t.String({ maxLength: 2147483647 }))),
    Force: t.Optional(t.Boolean()),
    Action: t.Literal('RevokeEndpointAccess'),
    Version: t.Literal('2012-12-01'),
  }),
  GET_RevokeEndpointAccessHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_RevokeEndpointAccessQuery: t.Object({
    Action: t.Literal('RevokeEndpointAccess'),
    Version: t.Literal('2012-12-01'),
  }),
  POST_RevokeEndpointAccessHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionRevokeendpointaccessModel = {
  [k in keyof typeof ActionRevokeendpointaccessModel]: UnwrapSchema<
    (typeof ActionRevokeendpointaccessModel)[k]
  >
}
