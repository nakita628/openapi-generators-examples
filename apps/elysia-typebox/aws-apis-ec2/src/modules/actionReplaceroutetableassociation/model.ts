import { t, type UnwrapSchema } from 'elysia'

export const ActionReplaceroutetableassociationModel = {
  GET_ReplaceRouteTableAssociationQuery: t.Object({
    AssociationId: t.String(),
    DryRun: t.Optional(t.Boolean()),
    RouteTableId: t.String(),
    Action: t.Literal('ReplaceRouteTableAssociation'),
    Version: t.Literal('2016-11-15'),
  }),
  GET_ReplaceRouteTableAssociationHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_ReplaceRouteTableAssociationQuery: t.Object({
    Action: t.Literal('ReplaceRouteTableAssociation'),
    Version: t.Literal('2016-11-15'),
  }),
  POST_ReplaceRouteTableAssociationHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionReplaceroutetableassociationModel = {
  [k in keyof typeof ActionReplaceroutetableassociationModel]: UnwrapSchema<
    (typeof ActionReplaceroutetableassociationModel)[k]
  >
}
