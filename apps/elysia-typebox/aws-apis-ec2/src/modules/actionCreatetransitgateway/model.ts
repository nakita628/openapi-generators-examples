import { t, type UnwrapSchema } from 'elysia'
import {
  AutoAcceptSharedAttachmentsValueSchema,
  DefaultRouteTableAssociationValueSchema,
  DefaultRouteTablePropagationValueSchema,
  DnsSupportValueSchema,
  LongSchema,
  MulticastSupportValueSchema,
  TagSpecificationSchema,
  TransitGatewayCidrBlockStringListSchema,
  VpnEcmpSupportValueSchema,
} from '../../components/schemas'

export const ActionCreatetransitgatewayModel = {
  GET_CreateTransitGatewayQuery: t.Object({
    Description: t.Optional(t.String()),
    Options: t.Optional(
      t.ObjectString(
        {
          AmazonSideAsn: t.Optional(t.Intersect([LongSchema, t.Unknown()])),
          AutoAcceptSharedAttachments: t.Optional(
            t.Intersect([AutoAcceptSharedAttachmentsValueSchema, t.Unknown()]),
          ),
          DefaultRouteTableAssociation: t.Optional(
            t.Intersect([DefaultRouteTableAssociationValueSchema, t.Unknown()]),
          ),
          DefaultRouteTablePropagation: t.Optional(
            t.Intersect([DefaultRouteTablePropagationValueSchema, t.Unknown()]),
          ),
          VpnEcmpSupport: t.Optional(t.Intersect([VpnEcmpSupportValueSchema, t.Unknown()])),
          DnsSupport: t.Optional(t.Intersect([DnsSupportValueSchema, t.Unknown()])),
          MulticastSupport: t.Optional(t.Intersect([MulticastSupportValueSchema, t.Unknown()])),
          TransitGatewayCidrBlocks: t.Optional(
            t.Intersect([TransitGatewayCidrBlockStringListSchema, t.Unknown()]),
          ),
        },
        { description: 'Describes the options for a transit gateway.' },
      ),
    ),
    TagSpecification: t.Optional(t.Array(t.Intersect([TagSpecificationSchema, t.Unknown()]))),
    DryRun: t.Optional(t.Boolean()),
    Action: t.Literal('CreateTransitGateway'),
    Version: t.Literal('2016-11-15'),
  }),
  GET_CreateTransitGatewayHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_CreateTransitGatewayQuery: t.Object({
    Action: t.Literal('CreateTransitGateway'),
    Version: t.Literal('2016-11-15'),
  }),
  POST_CreateTransitGatewayHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionCreatetransitgatewayModel = {
  [k in keyof typeof ActionCreatetransitgatewayModel]: UnwrapSchema<
    (typeof ActionCreatetransitgatewayModel)[k]
  >
}
