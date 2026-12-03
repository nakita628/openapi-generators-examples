import { t, type UnwrapSchema } from 'elysia'
import { TagSchema } from '../../components/schemas'

export const TransitGatewayRouteTableAttachmentsModel = {
  CreateTransitGatewayRouteTableAttachmentHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateTransitGatewayRouteTableAttachmentBody: t.Object({
    PeeringId: t.String({
      pattern: '^peering-([0-9a-f]{8,17})$',
      minLength: 0,
      maxLength: 50,
      description: 'The ID of the peer for the ',
    }),
    TransitGatewayRouteTableArn: t.String({
      pattern: '[\\s\\S]*',
      minLength: 0,
      maxLength: 500,
      description:
        'The ARN of the transit gateway route table for the attachment request. For example, <code>"TransitGatewayRouteTableArn": "arn:aws:ec2:us-west-2:123456789012:transit-gateway-route-table/tgw-rtb-9876543210123456"</code>.',
    }),
    Tags: t.Optional(
      t.Array(TagSchema, {
        description: 'The list of key-value tags associated with the request.',
      }),
    ),
    ClientToken: t.Optional(
      t.String({
        pattern: '[\\s\\S]*',
        minLength: 0,
        maxLength: 256,
        description: 'The client token associated with the request.',
      }),
    ),
  }),
  GetTransitGatewayRouteTableAttachmentParams: t.Object({
    attachmentId: t.String({
      pattern: '^attachment-([0-9a-f]{8,17})$',
      minLength: 0,
      maxLength: 50,
    }),
  }),
  GetTransitGatewayRouteTableAttachmentHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type TransitGatewayRouteTableAttachmentsModel = {
  [k in keyof typeof TransitGatewayRouteTableAttachmentsModel]: UnwrapSchema<
    (typeof TransitGatewayRouteTableAttachmentsModel)[k]
  >
}
