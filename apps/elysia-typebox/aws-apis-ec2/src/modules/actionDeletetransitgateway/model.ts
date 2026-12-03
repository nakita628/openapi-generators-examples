import { t, type UnwrapSchema } from 'elysia'

export const ActionDeletetransitgatewayModel = {
  GET_DeleteTransitGatewayQuery: t.Object({
    TransitGatewayId: t.String(),
    DryRun: t.Optional(t.Boolean()),
    Action: t.Literal('DeleteTransitGateway'),
    Version: t.Literal('2016-11-15'),
  }),
  GET_DeleteTransitGatewayHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_DeleteTransitGatewayQuery: t.Object({
    Action: t.Literal('DeleteTransitGateway'),
    Version: t.Literal('2016-11-15'),
  }),
  POST_DeleteTransitGatewayHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionDeletetransitgatewayModel = {
  [k in keyof typeof ActionDeletetransitgatewayModel]: UnwrapSchema<
    (typeof ActionDeletetransitgatewayModel)[k]
  >
}
