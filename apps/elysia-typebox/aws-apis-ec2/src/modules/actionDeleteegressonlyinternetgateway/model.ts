import { t, type UnwrapSchema } from 'elysia'

export const ActionDeleteegressonlyinternetgatewayModel = {
  GET_DeleteEgressOnlyInternetGatewayQuery: t.Object({
    DryRun: t.Optional(t.Boolean()),
    EgressOnlyInternetGatewayId: t.String(),
    Action: t.Literal('DeleteEgressOnlyInternetGateway'),
    Version: t.Literal('2016-11-15'),
  }),
  GET_DeleteEgressOnlyInternetGatewayHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_DeleteEgressOnlyInternetGatewayQuery: t.Object({
    Action: t.Literal('DeleteEgressOnlyInternetGateway'),
    Version: t.Literal('2016-11-15'),
  }),
  POST_DeleteEgressOnlyInternetGatewayHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionDeleteegressonlyinternetgatewayModel = {
  [k in keyof typeof ActionDeleteegressonlyinternetgatewayModel]: UnwrapSchema<
    (typeof ActionDeleteegressonlyinternetgatewayModel)[k]
  >
}
