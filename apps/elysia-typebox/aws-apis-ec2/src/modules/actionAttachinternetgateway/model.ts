import { t, type UnwrapSchema } from 'elysia'

export const ActionAttachinternetgatewayModel = {
  GET_AttachInternetGatewayQuery: t.Object({
    DryRun: t.Optional(t.Boolean()),
    InternetGatewayId: t.String(),
    VpcId: t.String(),
    Action: t.Literal('AttachInternetGateway'),
    Version: t.Literal('2016-11-15'),
  }),
  GET_AttachInternetGatewayHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_AttachInternetGatewayQuery: t.Object({
    Action: t.Literal('AttachInternetGateway'),
    Version: t.Literal('2016-11-15'),
  }),
  POST_AttachInternetGatewayHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionAttachinternetgatewayModel = {
  [k in keyof typeof ActionAttachinternetgatewayModel]: UnwrapSchema<
    (typeof ActionAttachinternetgatewayModel)[k]
  >
}
