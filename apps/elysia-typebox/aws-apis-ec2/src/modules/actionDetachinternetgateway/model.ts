import { t, type UnwrapSchema } from 'elysia'

export const ActionDetachinternetgatewayModel = {
  GET_DetachInternetGatewayQuery: t.Object({
    DryRun: t.Optional(t.Boolean()),
    InternetGatewayId: t.String(),
    VpcId: t.String(),
    Action: t.Literal('DetachInternetGateway'),
    Version: t.Literal('2016-11-15'),
  }),
  GET_DetachInternetGatewayHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_DetachInternetGatewayQuery: t.Object({
    Action: t.Literal('DetachInternetGateway'),
    Version: t.Literal('2016-11-15'),
  }),
  POST_DetachInternetGatewayHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionDetachinternetgatewayModel = {
  [k in keyof typeof ActionDetachinternetgatewayModel]: UnwrapSchema<
    (typeof ActionDetachinternetgatewayModel)[k]
  >
}
