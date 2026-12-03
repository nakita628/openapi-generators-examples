import { t, type UnwrapSchema } from 'elysia'
import {
  ApplianceModeSupportValueSchema,
  DnsSupportValueSchema,
  Ipv6SupportValueSchema,
} from '../../components/schemas'

export const ActionModifytransitgatewayvpcattachmentModel = {
  GET_ModifyTransitGatewayVpcAttachmentQuery: t.Object({
    TransitGatewayAttachmentId: t.String(),
    AddSubnetIds: t.Optional(t.Array(t.String())),
    RemoveSubnetIds: t.Optional(t.Array(t.String())),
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
    DryRun: t.Optional(t.Boolean()),
    Action: t.Literal('ModifyTransitGatewayVpcAttachment'),
    Version: t.Literal('2016-11-15'),
  }),
  GET_ModifyTransitGatewayVpcAttachmentHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_ModifyTransitGatewayVpcAttachmentQuery: t.Object({
    Action: t.Literal('ModifyTransitGatewayVpcAttachment'),
    Version: t.Literal('2016-11-15'),
  }),
  POST_ModifyTransitGatewayVpcAttachmentHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionModifytransitgatewayvpcattachmentModel = {
  [k in keyof typeof ActionModifytransitgatewayvpcattachmentModel]: UnwrapSchema<
    (typeof ActionModifytransitgatewayvpcattachmentModel)[k]
  >
}
