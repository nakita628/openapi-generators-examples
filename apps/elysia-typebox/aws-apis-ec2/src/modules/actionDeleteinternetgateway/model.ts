import { t, type UnwrapSchema } from 'elysia'

export const ActionDeleteinternetgatewayModel = {
  GET_DeleteInternetGatewayQuery: t.Object({
    DryRun: t.Optional(t.Boolean()),
    InternetGatewayId: t.String(),
    Action: t.Literal('DeleteInternetGateway'),
    Version: t.Literal('2016-11-15'),
  }),
  GET_DeleteInternetGatewayHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_DeleteInternetGatewayQuery: t.Object({
    Action: t.Literal('DeleteInternetGateway'),
    Version: t.Literal('2016-11-15'),
  }),
  POST_DeleteInternetGatewayHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionDeleteinternetgatewayModel = {
  [k in keyof typeof ActionDeleteinternetgatewayModel]: UnwrapSchema<
    (typeof ActionDeleteinternetgatewayModel)[k]
  >
}
