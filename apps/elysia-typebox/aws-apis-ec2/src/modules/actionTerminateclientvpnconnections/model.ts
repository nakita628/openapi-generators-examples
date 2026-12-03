import { t, type UnwrapSchema } from 'elysia'

export const ActionTerminateclientvpnconnectionsModel = {
  GET_TerminateClientVpnConnectionsQuery: t.Object({
    ClientVpnEndpointId: t.String(),
    ConnectionId: t.Optional(t.String()),
    Username: t.Optional(t.String()),
    DryRun: t.Optional(t.Boolean()),
    Action: t.Literal('TerminateClientVpnConnections'),
    Version: t.Literal('2016-11-15'),
  }),
  GET_TerminateClientVpnConnectionsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_TerminateClientVpnConnectionsQuery: t.Object({
    Action: t.Literal('TerminateClientVpnConnections'),
    Version: t.Literal('2016-11-15'),
  }),
  POST_TerminateClientVpnConnectionsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionTerminateclientvpnconnectionsModel = {
  [k in keyof typeof ActionTerminateclientvpnconnectionsModel]: UnwrapSchema<
    (typeof ActionTerminateclientvpnconnectionsModel)[k]
  >
}
