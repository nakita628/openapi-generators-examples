import { t, type UnwrapSchema } from 'elysia'

export const ActionDisablevgwroutepropagationModel = {
  GET_DisableVgwRoutePropagationQuery: t.Object({
    GatewayId: t.String(),
    RouteTableId: t.String(),
    DryRun: t.Optional(t.Boolean()),
    Action: t.Literal('DisableVgwRoutePropagation'),
    Version: t.Literal('2016-11-15'),
  }),
  GET_DisableVgwRoutePropagationHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_DisableVgwRoutePropagationQuery: t.Object({
    Action: t.Literal('DisableVgwRoutePropagation'),
    Version: t.Literal('2016-11-15'),
  }),
  POST_DisableVgwRoutePropagationHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionDisablevgwroutepropagationModel = {
  [k in keyof typeof ActionDisablevgwroutepropagationModel]: UnwrapSchema<
    (typeof ActionDisablevgwroutepropagationModel)[k]
  >
}
