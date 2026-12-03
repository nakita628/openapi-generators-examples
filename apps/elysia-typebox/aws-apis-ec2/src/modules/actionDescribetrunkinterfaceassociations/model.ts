import { t, type UnwrapSchema } from 'elysia'
import { FilterSchema } from '../../components/schemas'

export const ActionDescribetrunkinterfaceassociationsModel = {
  GET_DescribeTrunkInterfaceAssociationsQuery: t.Object({
    AssociationId: t.Optional(t.Array(t.String())),
    DryRun: t.Optional(t.Boolean()),
    Filter: t.Optional(t.Array(t.Intersect([FilterSchema, t.Unknown()]))),
    NextToken: t.Optional(t.String()),
    MaxResults: t.Optional(t.Integer({ minimum: 5, maximum: 255 })),
    Action: t.Literal('DescribeTrunkInterfaceAssociations'),
    Version: t.Literal('2016-11-15'),
  }),
  GET_DescribeTrunkInterfaceAssociationsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_DescribeTrunkInterfaceAssociationsQuery: t.Object({
    MaxResults: t.Optional(t.String()),
    NextToken: t.Optional(t.String()),
    Action: t.Literal('DescribeTrunkInterfaceAssociations'),
    Version: t.Literal('2016-11-15'),
  }),
  POST_DescribeTrunkInterfaceAssociationsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionDescribetrunkinterfaceassociationsModel = {
  [k in keyof typeof ActionDescribetrunkinterfaceassociationsModel]: UnwrapSchema<
    (typeof ActionDescribetrunkinterfaceassociationsModel)[k]
  >
}
