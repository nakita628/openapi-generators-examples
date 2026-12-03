import { t, type UnwrapSchema } from 'elysia'
import { FilterSchema } from '../../components/schemas'

export const ActionSearchlocalgatewayroutesModel = {
  GET_SearchLocalGatewayRoutesQuery: t.Object({
    LocalGatewayRouteTableId: t.String(),
    Filter: t.Optional(t.Array(t.Intersect([FilterSchema, t.Unknown()]))),
    MaxResults: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    NextToken: t.Optional(t.String()),
    DryRun: t.Optional(t.Boolean()),
    Action: t.Literal('SearchLocalGatewayRoutes'),
    Version: t.Literal('2016-11-15'),
  }),
  GET_SearchLocalGatewayRoutesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_SearchLocalGatewayRoutesQuery: t.Object({
    MaxResults: t.Optional(t.String()),
    NextToken: t.Optional(t.String()),
    Action: t.Literal('SearchLocalGatewayRoutes'),
    Version: t.Literal('2016-11-15'),
  }),
  POST_SearchLocalGatewayRoutesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionSearchlocalgatewayroutesModel = {
  [k in keyof typeof ActionSearchlocalgatewayroutesModel]: UnwrapSchema<
    (typeof ActionSearchlocalgatewayroutesModel)[k]
  >
}
