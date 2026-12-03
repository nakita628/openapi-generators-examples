import { t, type UnwrapSchema } from 'elysia'
import { FilterSchema } from '../../components/schemas'

export const ActionExporttransitgatewayroutesModel = {
  GET_ExportTransitGatewayRoutesQuery: t.Object({
    TransitGatewayRouteTableId: t.String(),
    Filter: t.Optional(t.Array(t.Intersect([FilterSchema, t.Unknown()]))),
    S3Bucket: t.String(),
    DryRun: t.Optional(t.Boolean()),
    Action: t.Literal('ExportTransitGatewayRoutes'),
    Version: t.Literal('2016-11-15'),
  }),
  GET_ExportTransitGatewayRoutesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_ExportTransitGatewayRoutesQuery: t.Object({
    Action: t.Literal('ExportTransitGatewayRoutes'),
    Version: t.Literal('2016-11-15'),
  }),
  POST_ExportTransitGatewayRoutesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionExporttransitgatewayroutesModel = {
  [k in keyof typeof ActionExporttransitgatewayroutesModel]: UnwrapSchema<
    (typeof ActionExporttransitgatewayroutesModel)[k]
  >
}
