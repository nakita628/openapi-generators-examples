import { t, type UnwrapSchema } from 'elysia'
import {
  AutoAcceptSharedAssociationsValueSchema,
  Igmpv2SupportValueSchema,
  StaticSourcesSupportValueSchema,
  TagSpecificationSchema,
} from '../../components/schemas'

export const ActionCreatetransitgatewaymulticastdomainModel = {
  GET_CreateTransitGatewayMulticastDomainQuery: t.Object({
    TransitGatewayId: t.String(),
    Options: t.Optional(
      t.ObjectString(
        {
          Igmpv2Support: t.Optional(t.Intersect([Igmpv2SupportValueSchema, t.Unknown()])),
          StaticSourcesSupport: t.Optional(
            t.Intersect([StaticSourcesSupportValueSchema, t.Unknown()]),
          ),
          AutoAcceptSharedAssociations: t.Optional(
            t.Intersect([AutoAcceptSharedAssociationsValueSchema, t.Unknown()]),
          ),
        },
        { description: 'The options for the transit gateway multicast domain.' },
      ),
    ),
    TagSpecification: t.Optional(t.Array(t.Intersect([TagSpecificationSchema, t.Unknown()]))),
    DryRun: t.Optional(t.Boolean()),
    Action: t.Literal('CreateTransitGatewayMulticastDomain'),
    Version: t.Literal('2016-11-15'),
  }),
  GET_CreateTransitGatewayMulticastDomainHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_CreateTransitGatewayMulticastDomainQuery: t.Object({
    Action: t.Literal('CreateTransitGatewayMulticastDomain'),
    Version: t.Literal('2016-11-15'),
  }),
  POST_CreateTransitGatewayMulticastDomainHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionCreatetransitgatewaymulticastdomainModel = {
  [k in keyof typeof ActionCreatetransitgatewaymulticastdomainModel]: UnwrapSchema<
    (typeof ActionCreatetransitgatewaymulticastdomainModel)[k]
  >
}
