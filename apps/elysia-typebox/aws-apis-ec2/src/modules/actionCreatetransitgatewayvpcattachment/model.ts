import { t, type UnwrapSchema } from 'elysia'
import {
  ApplianceModeSupportValueSchema,
  DnsSupportValueSchema,
  Ipv6SupportValueSchema,
  TagSpecificationSchema,
} from '../../components/schemas'

export const ActionCreatetransitgatewayvpcattachmentModel = {
  GET_CreateTransitGatewayVpcAttachmentQuery: t.Object({
    TransitGatewayId: t.String(),
    VpcId: t.String(),
    SubnetIds: t.Array(t.String()),
    Options: t.Optional(
      t.ObjectString(
        {
          DnsSupport: t.Optional(t.Intersect([DnsSupportValueSchema, t.Unknown()])),
          Ipv6Support: t.Optional(t.Intersect([Ipv6SupportValueSchema, t.Unknown()])),
          ApplianceModeSupport: t.Optional(
            t.Intersect([ApplianceModeSupportValueSchema, t.Unknown()]),
          ),
        },
        { description: 'Describes the options for a VPC attachment.' },
      ),
    ),
    TagSpecifications: t.Optional(t.Array(t.Intersect([TagSpecificationSchema, t.Unknown()]))),
    DryRun: t.Optional(t.Boolean()),
    Action: t.Literal('CreateTransitGatewayVpcAttachment'),
    Version: t.Literal('2016-11-15'),
  }),
  GET_CreateTransitGatewayVpcAttachmentHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_CreateTransitGatewayVpcAttachmentQuery: t.Object({
    Action: t.Literal('CreateTransitGatewayVpcAttachment'),
    Version: t.Literal('2016-11-15'),
  }),
  POST_CreateTransitGatewayVpcAttachmentHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionCreatetransitgatewayvpcattachmentModel = {
  [k in keyof typeof ActionCreatetransitgatewayvpcattachmentModel]: UnwrapSchema<
    (typeof ActionCreatetransitgatewayvpcattachmentModel)[k]
  >
}
