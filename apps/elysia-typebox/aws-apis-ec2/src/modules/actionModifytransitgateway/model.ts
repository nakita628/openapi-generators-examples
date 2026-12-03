import { t, type UnwrapSchema } from 'elysia'
import {
  AutoAcceptSharedAttachmentsValueSchema,
  DefaultRouteTableAssociationValueSchema,
  DefaultRouteTablePropagationValueSchema,
  DnsSupportValueSchema,
  LongSchema,
  TransitGatewayCidrBlockStringListSchema,
  TransitGatewayRouteTableIdSchema,
  VpnEcmpSupportValueSchema,
} from '../../components/schemas'

export const ActionModifytransitgatewayModel = {
  GET_ModifyTransitGatewayQuery: t.Object({
    TransitGatewayId: t.String(),
    Description: t.Optional(t.String()),
    Options: t.Optional(
      t.ObjectString(
        {
          AddTransitGatewayCidrBlocks: t.Optional(
            t.Intersect([TransitGatewayCidrBlockStringListSchema, t.Unknown()]),
          ),
          RemoveTransitGatewayCidrBlocks: t.Optional(
            t.Intersect([TransitGatewayCidrBlockStringListSchema, t.Unknown()]),
          ),
          VpnEcmpSupport: t.Optional(t.Intersect([VpnEcmpSupportValueSchema, t.Unknown()])),
          DnsSupport: t.Optional(t.Intersect([DnsSupportValueSchema, t.Unknown()])),
          AutoAcceptSharedAttachments: t.Optional(
            t.Intersect([AutoAcceptSharedAttachmentsValueSchema, t.Unknown()]),
          ),
          DefaultRouteTableAssociation: t.Optional(
            t.Intersect([DefaultRouteTableAssociationValueSchema, t.Unknown()]),
          ),
          AssociationDefaultRouteTableId: t.Optional(
            t.Intersect([TransitGatewayRouteTableIdSchema, t.Unknown()]),
          ),
          DefaultRouteTablePropagation: t.Optional(
            t.Intersect([DefaultRouteTablePropagationValueSchema, t.Unknown()]),
          ),
          PropagationDefaultRouteTableId: t.Optional(
            t.Intersect([TransitGatewayRouteTableIdSchema, t.Unknown()]),
          ),
          AmazonSideAsn: t.Optional(t.Intersect([LongSchema, t.Unknown()])),
        },
        { description: 'The transit gateway options.' },
      ),
    ),
    DryRun: t.Optional(t.Boolean()),
    Action: t.Literal('ModifyTransitGateway'),
    Version: t.Literal('2016-11-15'),
  }),
  GET_ModifyTransitGatewayHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_ModifyTransitGatewayQuery: t.Object({
    Action: t.Literal('ModifyTransitGateway'),
    Version: t.Literal('2016-11-15'),
  }),
  POST_ModifyTransitGatewayHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionModifytransitgatewayModel = {
  [k in keyof typeof ActionModifytransitgatewayModel]: UnwrapSchema<
    (typeof ActionModifytransitgatewayModel)[k]
  >
}
