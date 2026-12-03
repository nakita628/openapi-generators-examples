import { t, type UnwrapSchema } from 'elysia'

export const ActionRejectvpcendpointconnectionsModel = {
  GET_RejectVpcEndpointConnectionsQuery: t.Object({
    DryRun: t.Optional(t.Boolean()),
    ServiceId: t.String(),
    VpcEndpointId: t.Array(t.String()),
    Action: t.Literal('RejectVpcEndpointConnections'),
    Version: t.Literal('2016-11-15'),
  }),
  GET_RejectVpcEndpointConnectionsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_RejectVpcEndpointConnectionsQuery: t.Object({
    Action: t.Literal('RejectVpcEndpointConnections'),
    Version: t.Literal('2016-11-15'),
  }),
  POST_RejectVpcEndpointConnectionsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionRejectvpcendpointconnectionsModel = {
  [k in keyof typeof ActionRejectvpcendpointconnectionsModel]: UnwrapSchema<
    (typeof ActionRejectvpcendpointconnectionsModel)[k]
  >
}
