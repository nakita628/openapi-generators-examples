import { t, type UnwrapSchema } from 'elysia'

export const ActionDeleteclientvpnendpointModel = {
  GET_DeleteClientVpnEndpointQuery: t.Object({
    ClientVpnEndpointId: t.String(),
    DryRun: t.Optional(t.Boolean()),
    Action: t.Literal('DeleteClientVpnEndpoint'),
    Version: t.Literal('2016-11-15'),
  }),
  GET_DeleteClientVpnEndpointHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_DeleteClientVpnEndpointQuery: t.Object({
    Action: t.Literal('DeleteClientVpnEndpoint'),
    Version: t.Literal('2016-11-15'),
  }),
  POST_DeleteClientVpnEndpointHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionDeleteclientvpnendpointModel = {
  [k in keyof typeof ActionDeleteclientvpnendpointModel]: UnwrapSchema<
    (typeof ActionDeleteclientvpnendpointModel)[k]
  >
}
