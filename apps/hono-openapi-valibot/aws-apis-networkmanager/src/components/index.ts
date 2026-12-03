import { resolver } from 'hono-openapi'
import * as v from 'valibot'

export const CoreNetworkIdSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(/^core-network-([0-9a-f]{8,17})$/),
    v.minCodePoints(0),
    v.maxCodePoints(50),
  ),
  v.metadata({ ref: 'CoreNetworkId' }),
)

export type CoreNetworkId = v.InferOutput<typeof CoreNetworkIdSchema>

export const CoreNetworkArnSchema = v.pipe(
  v.pipe(v.string(), v.regex(/[\s\S]*/), v.minCodePoints(0), v.maxCodePoints(500)),
  v.metadata({ ref: 'CoreNetworkArn' }),
)

export type CoreNetworkArn = v.InferOutput<typeof CoreNetworkArnSchema>

export const AttachmentIdSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(/^attachment-([0-9a-f]{8,17})$/),
    v.minCodePoints(0),
    v.maxCodePoints(50),
  ),
  v.metadata({ ref: 'AttachmentId' }),
)

export type AttachmentId = v.InferOutput<typeof AttachmentIdSchema>

export const AWSAccountIdSchema = v.pipe(
  v.pipe(v.string(), v.regex(/[\s\S]*/), v.codePoints(12)),
  v.metadata({ ref: 'AWSAccountId' }),
)

export type AWSAccountId = v.InferOutput<typeof AWSAccountIdSchema>

export const AttachmentTypeSchema = v.pipe(
  v.picklist(['CONNECT', 'SITE_TO_SITE_VPN', 'VPC', 'TRANSIT_GATEWAY_ROUTE_TABLE']),
  v.metadata({ ref: 'AttachmentType' }),
)

export type AttachmentType = v.InferOutput<typeof AttachmentTypeSchema>

export const AttachmentStateSchema = v.pipe(
  v.picklist([
    'REJECTED',
    'PENDING_ATTACHMENT_ACCEPTANCE',
    'CREATING',
    'FAILED',
    'AVAILABLE',
    'UPDATING',
    'PENDING_NETWORK_UPDATE',
    'PENDING_TAG_ACCEPTANCE',
    'DELETING',
  ]),
  v.metadata({ ref: 'AttachmentState' }),
)

export type AttachmentState = v.InferOutput<typeof AttachmentStateSchema>

export const ExternalRegionCodeSchema = v.pipe(
  v.pipe(v.string(), v.regex(/[\s\S]*/), v.minCodePoints(1), v.maxCodePoints(63)),
  v.metadata({ ref: 'ExternalRegionCode' }),
)

export type ExternalRegionCode = v.InferOutput<typeof ExternalRegionCodeSchema>

export const ResourceArnSchema = v.pipe(
  v.pipe(v.string(), v.regex(/[\s\S]*/), v.minCodePoints(0), v.maxCodePoints(1500)),
  v.metadata({ ref: 'ResourceArn' }),
)

export type ResourceArn = v.InferOutput<typeof ResourceArnSchema>

export const IntegerSchema = v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ ref: 'Integer' }))

export type Integer = v.InferOutput<typeof IntegerSchema>

export const ConstrainedStringSchema = v.pipe(
  v.pipe(v.string(), v.regex(/[\s\S]*/), v.minCodePoints(0), v.maxCodePoints(256)),
  v.metadata({ ref: 'ConstrainedString' }),
)

export type ConstrainedString = v.InferOutput<typeof ConstrainedStringSchema>

export const TagKeySchema = v.pipe(
  v.pipe(v.string(), v.regex(/[\s\S]*/), v.minCodePoints(0), v.maxCodePoints(10000000)),
  v.metadata({ ref: 'TagKey' }),
)

export type TagKey = v.InferOutput<typeof TagKeySchema>

export const TagValueSchema = v.pipe(
  v.pipe(v.string(), v.regex(/[\s\S]*/), v.minCodePoints(0), v.maxCodePoints(10000000)),
  v.metadata({ ref: 'TagValue' }),
)

export type TagValue = v.InferOutput<typeof TagValueSchema>

export const TagSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Key: v.intersect([
          TagKeySchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The tag key.</p> <p>Constraints: Maximum length of 128 characters.</p>',
            ),
          ),
        ]),
        Value: v.intersect([
          TagValueSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The tag value.</p> <p>Constraints: Maximum length of 256 characters.</p>',
            ),
          ),
        ]),
      }),
    ),
    v.description('Describes a tag.'),
  ),
  v.metadata({ ref: 'Tag' }),
)

export type Tag = v.InferOutput<typeof TagSchema>

export const TagListSchema = v.pipe(v.array(TagSchema), v.metadata({ ref: 'TagList' }))

export type TagList = v.InferOutput<typeof TagListSchema>

export const ProposedSegmentChangeSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Tags: v.intersect([
          TagListSchema,
          v.pipe(
            v.any(),
            v.description('The list of key-value tags that changed for the segment.'),
          ),
        ]),
        AttachmentPolicyRuleNumber: v.intersect([
          IntegerSchema,
          v.pipe(
            v.any(),
            v.description('The rule number in the policy document that applies to this change.'),
          ),
        ]),
        SegmentName: v.intersect([
          ConstrainedStringSchema,
          v.pipe(v.any(), v.description('The name of the segment to change.')),
        ]),
      }),
    ),
    v.description(
      'Describes a proposed segment change. In some cases, the segment change must first be evaluated and accepted. ',
    ),
  ),
  v.metadata({ ref: 'ProposedSegmentChange' }),
)

export type ProposedSegmentChange = v.InferOutput<typeof ProposedSegmentChangeSchema>

export const DateTimeSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  v.metadata({ ref: 'DateTime' }),
)

export type DateTime = v.InferOutput<typeof DateTimeSchema>

export const AttachmentSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        CoreNetworkId: v.intersect([
          CoreNetworkIdSchema,
          v.pipe(v.any(), v.description('The ID of a core network.')),
        ]),
        CoreNetworkArn: v.intersect([
          CoreNetworkArnSchema,
          v.pipe(v.any(), v.description('The ARN of a core network.')),
        ]),
        AttachmentId: v.intersect([
          AttachmentIdSchema,
          v.pipe(v.any(), v.description('The ID of the attachment.')),
        ]),
        OwnerAccountId: v.intersect([
          AWSAccountIdSchema,
          v.pipe(v.any(), v.description('The ID of the attachment account owner.')),
        ]),
        AttachmentType: v.intersect([
          AttachmentTypeSchema,
          v.pipe(v.any(), v.description('The type of attachment.')),
        ]),
        State: v.intersect([
          AttachmentStateSchema,
          v.pipe(v.any(), v.description('The state of the attachment.')),
        ]),
        EdgeLocation: v.intersect([
          ExternalRegionCodeSchema,
          v.pipe(v.any(), v.description('The Region where the edge is located.')),
        ]),
        ResourceArn: v.intersect([
          ResourceArnSchema,
          v.pipe(v.any(), v.description('The attachment resource ARN.')),
        ]),
        AttachmentPolicyRuleNumber: v.intersect([
          IntegerSchema,
          v.pipe(v.any(), v.description('The policy rule number associated with the attachment.')),
        ]),
        SegmentName: v.intersect([
          ConstrainedStringSchema,
          v.pipe(v.any(), v.description('The name of the segment attachment.')),
        ]),
        Tags: v.intersect([
          TagListSchema,
          v.pipe(v.any(), v.description('The tags associated with the attachment.')),
        ]),
        ProposedSegmentChange: v.intersect([
          ProposedSegmentChangeSchema,
          v.pipe(v.any(), v.description('The attachment to move from one segment to another.')),
        ]),
        CreatedAt: v.intersect([
          DateTimeSchema,
          v.pipe(v.any(), v.description('The timestamp when the attachment was created.')),
        ]),
        UpdatedAt: v.intersect([
          DateTimeSchema,
          v.pipe(v.any(), v.description('The timestamp when the attachment was last updated.')),
        ]),
      }),
    ),
    v.description('Describes a core network attachment.'),
  ),
  v.metadata({ ref: 'Attachment' }),
)

export type Attachment = v.InferOutput<typeof AttachmentSchema>

export const AcceptAttachmentResponseSchema = v.pipe(
  v.partial(
    v.object({
      Attachment: v.intersect([
        AttachmentSchema,
        v.pipe(v.any(), v.description('The response to the attachment request. ')),
      ]),
    }),
  ),
  v.metadata({ ref: 'AcceptAttachmentResponse' }),
)

export type AcceptAttachmentResponse = v.InferOutput<typeof AcceptAttachmentResponseSchema>

export const ValidationExceptionSchema = v.pipe(v.any(), v.metadata({ ref: 'ValidationException' }))

export type ValidationException = v.InferOutput<typeof ValidationExceptionSchema>

export const AccessDeniedExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'AccessDeniedException' }),
)

export type AccessDeniedException = v.InferOutput<typeof AccessDeniedExceptionSchema>

export const ResourceNotFoundExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'ResourceNotFoundException' }),
)

export type ResourceNotFoundException = v.InferOutput<typeof ResourceNotFoundExceptionSchema>

export const ConflictExceptionSchema = v.pipe(v.any(), v.metadata({ ref: 'ConflictException' }))

export type ConflictException = v.InferOutput<typeof ConflictExceptionSchema>

export const ThrottlingExceptionSchema = v.pipe(v.any(), v.metadata({ ref: 'ThrottlingException' }))

export type ThrottlingException = v.InferOutput<typeof ThrottlingExceptionSchema>

export const InternalServerExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'InternalServerException' }),
)

export type InternalServerException = v.InferOutput<typeof InternalServerExceptionSchema>

export const ConnectPeerIdSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(/^connect-peer-([0-9a-f]{8,17})$/),
    v.minCodePoints(0),
    v.maxCodePoints(50),
  ),
  v.metadata({ ref: 'ConnectPeerId' }),
)

export type ConnectPeerId = v.InferOutput<typeof ConnectPeerIdSchema>

export const GlobalNetworkIdSchema = v.pipe(
  v.pipe(v.string(), v.regex(/[\s\S]*/), v.minCodePoints(0), v.maxCodePoints(50)),
  v.metadata({ ref: 'GlobalNetworkId' }),
)

export type GlobalNetworkId = v.InferOutput<typeof GlobalNetworkIdSchema>

export const DeviceIdSchema = v.pipe(
  v.pipe(v.string(), v.regex(/[\s\S]*/), v.minCodePoints(0), v.maxCodePoints(50)),
  v.metadata({ ref: 'DeviceId' }),
)

export type DeviceId = v.InferOutput<typeof DeviceIdSchema>

export const LinkIdSchema = v.pipe(
  v.pipe(v.string(), v.regex(/[\s\S]*/), v.minCodePoints(0), v.maxCodePoints(50)),
  v.metadata({ ref: 'LinkId' }),
)

export type LinkId = v.InferOutput<typeof LinkIdSchema>

export const ConnectPeerAssociationStateSchema = v.pipe(
  v.picklist(['PENDING', 'AVAILABLE', 'DELETING', 'DELETED']),
  v.metadata({ ref: 'ConnectPeerAssociationState' }),
)

export type ConnectPeerAssociationState = v.InferOutput<typeof ConnectPeerAssociationStateSchema>

export const ConnectPeerAssociationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        ConnectPeerId: v.intersect([
          ConnectPeerIdSchema,
          v.pipe(v.any(), v.description('The ID of the Connect peer.')),
        ]),
        GlobalNetworkId: v.intersect([
          GlobalNetworkIdSchema,
          v.pipe(v.any(), v.description('The ID of the global network.')),
        ]),
        DeviceId: v.intersect([
          DeviceIdSchema,
          v.pipe(v.any(), v.description('The ID of the device to connect to.')),
        ]),
        LinkId: v.intersect([LinkIdSchema, v.pipe(v.any(), v.description('The ID of the link.'))]),
        State: v.intersect([
          ConnectPeerAssociationStateSchema,
          v.pipe(v.any(), v.description('The state of the Connect peer association.')),
        ]),
      }),
    ),
    v.description('Describes a core network Connect peer association.'),
  ),
  v.metadata({ ref: 'ConnectPeerAssociation' }),
)

export type ConnectPeerAssociation = v.InferOutput<typeof ConnectPeerAssociationSchema>

export const AssociateConnectPeerResponseSchema = v.pipe(
  v.partial(
    v.object({
      ConnectPeerAssociation: v.intersect([
        ConnectPeerAssociationSchema,
        v.pipe(v.any(), v.description('The response to the Connect peer request.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'AssociateConnectPeerResponse' }),
)

export type AssociateConnectPeerResponse = v.InferOutput<typeof AssociateConnectPeerResponseSchema>

export const ServiceQuotaExceededExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'ServiceQuotaExceededException' }),
)

export type ServiceQuotaExceededException = v.InferOutput<
  typeof ServiceQuotaExceededExceptionSchema
>

export const CustomerGatewayArnSchema = v.pipe(
  v.pipe(v.string(), v.regex(/[\s\S]*/), v.minCodePoints(0), v.maxCodePoints(500)),
  v.metadata({ ref: 'CustomerGatewayArn' }),
)

export type CustomerGatewayArn = v.InferOutput<typeof CustomerGatewayArnSchema>

export const CustomerGatewayAssociationStateSchema = v.pipe(
  v.picklist(['PENDING', 'AVAILABLE', 'DELETING', 'DELETED']),
  v.metadata({ ref: 'CustomerGatewayAssociationState' }),
)

export type CustomerGatewayAssociationState = v.InferOutput<
  typeof CustomerGatewayAssociationStateSchema
>

export const CustomerGatewayAssociationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        CustomerGatewayArn: v.intersect([
          CustomerGatewayArnSchema,
          v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the customer gateway.')),
        ]),
        GlobalNetworkId: v.intersect([
          GlobalNetworkIdSchema,
          v.pipe(v.any(), v.description('The ID of the global network.')),
        ]),
        DeviceId: v.intersect([
          DeviceIdSchema,
          v.pipe(v.any(), v.description('The ID of the device.')),
        ]),
        LinkId: v.intersect([LinkIdSchema, v.pipe(v.any(), v.description('The ID of the link.'))]),
        State: v.intersect([
          CustomerGatewayAssociationStateSchema,
          v.pipe(v.any(), v.description('The association state.')),
        ]),
      }),
    ),
    v.description('Describes the association between a customer gateway, a device, and a link.'),
  ),
  v.metadata({ ref: 'CustomerGatewayAssociation' }),
)

export type CustomerGatewayAssociation = v.InferOutput<typeof CustomerGatewayAssociationSchema>

export const AssociateCustomerGatewayResponseSchema = v.pipe(
  v.partial(
    v.object({
      CustomerGatewayAssociation: v.intersect([
        CustomerGatewayAssociationSchema,
        v.pipe(v.any(), v.description('The customer gateway association.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'AssociateCustomerGatewayResponse' }),
)

export type AssociateCustomerGatewayResponse = v.InferOutput<
  typeof AssociateCustomerGatewayResponseSchema
>

export const LinkAssociationStateSchema = v.pipe(
  v.picklist(['PENDING', 'AVAILABLE', 'DELETING', 'DELETED']),
  v.metadata({ ref: 'LinkAssociationState' }),
)

export type LinkAssociationState = v.InferOutput<typeof LinkAssociationStateSchema>

export const LinkAssociationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        GlobalNetworkId: v.intersect([
          GlobalNetworkIdSchema,
          v.pipe(v.any(), v.description('The ID of the global network.')),
        ]),
        DeviceId: v.intersect([
          DeviceIdSchema,
          v.pipe(v.any(), v.description('The device ID for the link association.')),
        ]),
        LinkId: v.intersect([LinkIdSchema, v.pipe(v.any(), v.description('The ID of the link.'))]),
        LinkAssociationState: v.intersect([
          LinkAssociationStateSchema,
          v.pipe(v.any(), v.description('The state of the association.')),
        ]),
      }),
    ),
    v.description('Describes the association between a device and a link.'),
  ),
  v.metadata({ ref: 'LinkAssociation' }),
)

export type LinkAssociation = v.InferOutput<typeof LinkAssociationSchema>

export const AssociateLinkResponseSchema = v.pipe(
  v.partial(
    v.object({
      LinkAssociation: v.intersect([
        LinkAssociationSchema,
        v.pipe(v.any(), v.description('The link association.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'AssociateLinkResponse' }),
)

export type AssociateLinkResponse = v.InferOutput<typeof AssociateLinkResponseSchema>

export const TransitGatewayConnectPeerArnSchema = v.pipe(
  v.pipe(v.string(), v.regex(/[\s\S]*/), v.minCodePoints(0), v.maxCodePoints(500)),
  v.metadata({ ref: 'TransitGatewayConnectPeerArn' }),
)

export type TransitGatewayConnectPeerArn = v.InferOutput<typeof TransitGatewayConnectPeerArnSchema>

export const TransitGatewayConnectPeerAssociationStateSchema = v.pipe(
  v.picklist(['PENDING', 'AVAILABLE', 'DELETING', 'DELETED']),
  v.metadata({ ref: 'TransitGatewayConnectPeerAssociationState' }),
)

export type TransitGatewayConnectPeerAssociationState = v.InferOutput<
  typeof TransitGatewayConnectPeerAssociationStateSchema
>

export const TransitGatewayConnectPeerAssociationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        TransitGatewayConnectPeerArn: v.intersect([
          TransitGatewayConnectPeerArnSchema,
          v.pipe(
            v.any(),
            v.description('The Amazon Resource Name (ARN) of the transit gateway Connect peer.'),
          ),
        ]),
        GlobalNetworkId: v.intersect([
          GlobalNetworkIdSchema,
          v.pipe(v.any(), v.description('The ID of the global network.')),
        ]),
        DeviceId: v.intersect([
          DeviceIdSchema,
          v.pipe(v.any(), v.description('The ID of the device.')),
        ]),
        LinkId: v.intersect([LinkIdSchema, v.pipe(v.any(), v.description('The ID of the link.'))]),
        State: v.intersect([
          TransitGatewayConnectPeerAssociationStateSchema,
          v.pipe(v.any(), v.description('The state of the association.')),
        ]),
      }),
    ),
    v.description('Describes a transit gateway Connect peer association.'),
  ),
  v.metadata({ ref: 'TransitGatewayConnectPeerAssociation' }),
)

export type TransitGatewayConnectPeerAssociation = v.InferOutput<
  typeof TransitGatewayConnectPeerAssociationSchema
>

export const AssociateTransitGatewayConnectPeerResponseSchema = v.pipe(
  v.partial(
    v.object({
      TransitGatewayConnectPeerAssociation: v.intersect([
        TransitGatewayConnectPeerAssociationSchema,
        v.pipe(v.any(), v.description('The transit gateway Connect peer association.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'AssociateTransitGatewayConnectPeerResponse' }),
)

export type AssociateTransitGatewayConnectPeerResponse = v.InferOutput<
  typeof AssociateTransitGatewayConnectPeerResponseSchema
>

export const TunnelProtocolSchema = v.pipe(v.literal('GRE'), v.metadata({ ref: 'TunnelProtocol' }))

export type TunnelProtocol = v.InferOutput<typeof TunnelProtocolSchema>

export const ConnectAttachmentOptionsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Protocol: v.intersect([
          TunnelProtocolSchema,
          v.pipe(v.any(), v.description('The protocol used for the attachment connection.')),
        ]),
      }),
    ),
    v.description('Describes a core network Connect attachment options.'),
  ),
  v.metadata({ ref: 'ConnectAttachmentOptions' }),
)

export type ConnectAttachmentOptions = v.InferOutput<typeof ConnectAttachmentOptionsSchema>

export const ConnectAttachmentSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Attachment: v.intersect([
          AttachmentSchema,
          v.pipe(v.any(), v.description('The attachment details.')),
        ]),
        TransportAttachmentId: v.intersect([
          AttachmentIdSchema,
          v.pipe(v.any(), v.description('The ID of the transport attachment.')),
        ]),
        Options: v.intersect([
          ConnectAttachmentOptionsSchema,
          v.pipe(v.any(), v.description('Options for connecting an attachment.')),
        ]),
      }),
    ),
    v.description('Describes a core network Connect attachment.'),
  ),
  v.metadata({ ref: 'ConnectAttachment' }),
)

export type ConnectAttachment = v.InferOutput<typeof ConnectAttachmentSchema>

export const CreateConnectAttachmentResponseSchema = v.pipe(
  v.partial(
    v.object({
      ConnectAttachment: v.intersect([
        ConnectAttachmentSchema,
        v.pipe(v.any(), v.description('The response to a Connect attachment request.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'CreateConnectAttachmentResponse' }),
)

export type CreateConnectAttachmentResponse = v.InferOutput<
  typeof CreateConnectAttachmentResponseSchema
>

export const ConnectPeerStateSchema = v.pipe(
  v.picklist(['CREATING', 'FAILED', 'AVAILABLE', 'DELETING']),
  v.metadata({ ref: 'ConnectPeerState' }),
)

export type ConnectPeerState = v.InferOutput<typeof ConnectPeerStateSchema>

export const IPAddressSchema = v.pipe(
  v.pipe(v.string(), v.regex(/[\s\S]*/), v.minCodePoints(1), v.maxCodePoints(50)),
  v.metadata({ ref: 'IPAddress' }),
)

export type IPAddress = v.InferOutput<typeof IPAddressSchema>

export const ConstrainedStringListSchema = v.pipe(
  v.array(ConstrainedStringSchema),
  v.metadata({ ref: 'ConstrainedStringList' }),
)

export type ConstrainedStringList = v.InferOutput<typeof ConstrainedStringListSchema>

export const LongSchema = v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ ref: 'Long' }))

export type Long = v.InferOutput<typeof LongSchema>

export const ConnectPeerBgpConfigurationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        CoreNetworkAsn: v.intersect([
          LongSchema,
          v.pipe(v.any(), v.description('The ASN of the Coret Network.')),
        ]),
        PeerAsn: v.intersect([
          LongSchema,
          v.pipe(v.any(), v.description('The ASN of the Connect peer.')),
        ]),
        CoreNetworkAddress: v.intersect([
          IPAddressSchema,
          v.pipe(v.any(), v.description('The address of a core network.')),
        ]),
        PeerAddress: v.intersect([
          IPAddressSchema,
          v.pipe(v.any(), v.description('The address of a core network Connect peer.')),
        ]),
      }),
    ),
    v.description('Describes a core network BGP configuration.'),
  ),
  v.metadata({ ref: 'ConnectPeerBgpConfiguration' }),
)

export type ConnectPeerBgpConfiguration = v.InferOutput<typeof ConnectPeerBgpConfigurationSchema>

export const ConnectPeerBgpConfigurationListSchema = v.pipe(
  v.array(ConnectPeerBgpConfigurationSchema),
  v.metadata({ ref: 'ConnectPeerBgpConfigurationList' }),
)

export type ConnectPeerBgpConfigurationList = v.InferOutput<
  typeof ConnectPeerBgpConfigurationListSchema
>

export const ConnectPeerConfigurationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        CoreNetworkAddress: v.intersect([
          IPAddressSchema,
          v.pipe(v.any(), v.description('The IP address of a core network.')),
        ]),
        PeerAddress: v.intersect([
          IPAddressSchema,
          v.pipe(v.any(), v.description('The IP address of the Connect peer.')),
        ]),
        InsideCidrBlocks: v.intersect([
          ConstrainedStringListSchema,
          v.pipe(
            v.any(),
            v.description('The inside IP addresses used for a Connect peer configuration.'),
          ),
        ]),
        Protocol: v.intersect([
          TunnelProtocolSchema,
          v.pipe(v.any(), v.description('The protocol used for a Connect peer configuration.')),
        ]),
        BgpConfigurations: v.intersect([
          ConnectPeerBgpConfigurationListSchema,
          v.pipe(v.any(), v.description('The Connect peer BGP configurations.')),
        ]),
      }),
    ),
    v.description('Describes a core network Connect peer configuration.'),
  ),
  v.metadata({ ref: 'ConnectPeerConfiguration' }),
)

export type ConnectPeerConfiguration = v.InferOutput<typeof ConnectPeerConfigurationSchema>

export const ConnectPeerSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        CoreNetworkId: v.intersect([
          CoreNetworkIdSchema,
          v.pipe(v.any(), v.description('The ID of a core network.')),
        ]),
        ConnectAttachmentId: v.intersect([
          AttachmentIdSchema,
          v.pipe(v.any(), v.description('The ID of the attachment to connect.')),
        ]),
        ConnectPeerId: v.intersect([
          ConnectPeerIdSchema,
          v.pipe(v.any(), v.description('The ID of the Connect peer.')),
        ]),
        EdgeLocation: v.intersect([
          ExternalRegionCodeSchema,
          v.pipe(v.any(), v.description('The Connect peer Regions where edges are located.')),
        ]),
        State: v.intersect([
          ConnectPeerStateSchema,
          v.pipe(v.any(), v.description('The state of the Connect peer.')),
        ]),
        CreatedAt: v.intersect([
          DateTimeSchema,
          v.pipe(v.any(), v.description('The timestamp when the Connect peer was created.')),
        ]),
        Configuration: v.intersect([
          ConnectPeerConfigurationSchema,
          v.pipe(v.any(), v.description('The configuration of the Connect peer.')),
        ]),
        Tags: v.intersect([
          TagListSchema,
          v.pipe(
            v.any(),
            v.description('The list of key-value tags associated with the Connect peer.'),
          ),
        ]),
      }),
    ),
    v.description('Describes a core network Connect peer.'),
  ),
  v.metadata({ ref: 'ConnectPeer' }),
)

export type ConnectPeer = v.InferOutput<typeof ConnectPeerSchema>

export const CreateConnectPeerResponseSchema = v.pipe(
  v.partial(
    v.object({
      ConnectPeer: v.intersect([
        ConnectPeerSchema,
        v.pipe(v.any(), v.description('The response to the request.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'CreateConnectPeerResponse' }),
)

export type CreateConnectPeerResponse = v.InferOutput<typeof CreateConnectPeerResponseSchema>

export const ConnectionIdSchema = v.pipe(
  v.pipe(v.string(), v.regex(/[\s\S]*/), v.minCodePoints(0), v.maxCodePoints(50)),
  v.metadata({ ref: 'ConnectionId' }),
)

export type ConnectionId = v.InferOutput<typeof ConnectionIdSchema>

export const ConnectionArnSchema = v.pipe(
  v.pipe(v.string(), v.regex(/[\s\S]*/), v.minCodePoints(0), v.maxCodePoints(500)),
  v.metadata({ ref: 'ConnectionArn' }),
)

export type ConnectionArn = v.InferOutput<typeof ConnectionArnSchema>

export const ConnectionStateSchema = v.pipe(
  v.picklist(['PENDING', 'AVAILABLE', 'DELETING', 'UPDATING']),
  v.metadata({ ref: 'ConnectionState' }),
)

export type ConnectionState = v.InferOutput<typeof ConnectionStateSchema>

export const ConnectionSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        ConnectionId: v.intersect([
          ConnectionIdSchema,
          v.pipe(v.any(), v.description('The ID of the connection.')),
        ]),
        ConnectionArn: v.intersect([
          ConnectionArnSchema,
          v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the connection.')),
        ]),
        GlobalNetworkId: v.intersect([
          GlobalNetworkIdSchema,
          v.pipe(v.any(), v.description('The ID of the global network.')),
        ]),
        DeviceId: v.intersect([
          DeviceIdSchema,
          v.pipe(v.any(), v.description('The ID of the first device in the connection.')),
        ]),
        ConnectedDeviceId: v.intersect([
          DeviceIdSchema,
          v.pipe(v.any(), v.description('The ID of the second device in the connection.')),
        ]),
        LinkId: v.intersect([
          LinkIdSchema,
          v.pipe(
            v.any(),
            v.description('The ID of the link for the first device in the connection.'),
          ),
        ]),
        ConnectedLinkId: v.intersect([
          LinkIdSchema,
          v.pipe(
            v.any(),
            v.description('The ID of the link for the second device in the connection.'),
          ),
        ]),
        Description: v.intersect([
          ConstrainedStringSchema,
          v.pipe(v.any(), v.description('The description of the connection.')),
        ]),
        CreatedAt: v.intersect([
          DateTimeSchema,
          v.pipe(v.any(), v.description('The date and time that the connection was created.')),
        ]),
        State: v.intersect([
          ConnectionStateSchema,
          v.pipe(v.any(), v.description('The state of the connection.')),
        ]),
        Tags: v.intersect([
          TagListSchema,
          v.pipe(v.any(), v.description('The tags for the connection.')),
        ]),
      }),
    ),
    v.description('Describes a connection.'),
  ),
  v.metadata({ ref: 'Connection' }),
)

export type Connection = v.InferOutput<typeof ConnectionSchema>

export const CreateConnectionResponseSchema = v.pipe(
  v.partial(
    v.object({
      Connection: v.intersect([
        ConnectionSchema,
        v.pipe(v.any(), v.description('Information about the connection.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'CreateConnectionResponse' }),
)

export type CreateConnectionResponse = v.InferOutput<typeof CreateConnectionResponseSchema>

export const CoreNetworkStateSchema = v.pipe(
  v.picklist(['CREATING', 'UPDATING', 'AVAILABLE', 'DELETING']),
  v.metadata({ ref: 'CoreNetworkState' }),
)

export type CoreNetworkState = v.InferOutput<typeof CoreNetworkStateSchema>

export const ExternalRegionCodeListSchema = v.pipe(
  v.array(ExternalRegionCodeSchema),
  v.metadata({ ref: 'ExternalRegionCodeList' }),
)

export type ExternalRegionCodeList = v.InferOutput<typeof ExternalRegionCodeListSchema>

export const CoreNetworkSegmentSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Name: v.intersect([
          ConstrainedStringSchema,
          v.pipe(v.any(), v.description('The name of a core network segment.')),
        ]),
        EdgeLocations: v.intersect([
          ExternalRegionCodeListSchema,
          v.pipe(v.any(), v.description('The Regions where the edges are located.')),
        ]),
        SharedSegments: v.intersect([
          ConstrainedStringListSchema,
          v.pipe(v.any(), v.description('The shared segments of a core network.')),
        ]),
      }),
    ),
    v.description(
      'Describes a core network segment, which are dedicated routes. Only attachments within this segment can communicate with each other.',
    ),
  ),
  v.metadata({ ref: 'CoreNetworkSegment' }),
)

export type CoreNetworkSegment = v.InferOutput<typeof CoreNetworkSegmentSchema>

export const CoreNetworkSegmentListSchema = v.pipe(
  v.array(CoreNetworkSegmentSchema),
  v.metadata({ ref: 'CoreNetworkSegmentList' }),
)

export type CoreNetworkSegmentList = v.InferOutput<typeof CoreNetworkSegmentListSchema>

export const CoreNetworkEdgeSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        EdgeLocation: v.intersect([
          ExternalRegionCodeSchema,
          v.pipe(v.any(), v.description('The Region where a core network edge is located.')),
        ]),
        Asn: v.intersect([
          LongSchema,
          v.pipe(v.any(), v.description('The ASN of a core network edge.')),
        ]),
        InsideCidrBlocks: v.intersect([
          ConstrainedStringListSchema,
          v.pipe(v.any(), v.description('The inside IP addresses used for core network edges.')),
        ]),
      }),
    ),
    v.description('Describes a core network edge.'),
  ),
  v.metadata({ ref: 'CoreNetworkEdge' }),
)

export type CoreNetworkEdge = v.InferOutput<typeof CoreNetworkEdgeSchema>

export const CoreNetworkEdgeListSchema = v.pipe(
  v.array(CoreNetworkEdgeSchema),
  v.metadata({ ref: 'CoreNetworkEdgeList' }),
)

export type CoreNetworkEdgeList = v.InferOutput<typeof CoreNetworkEdgeListSchema>

export const CoreNetworkSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        GlobalNetworkId: v.intersect([
          GlobalNetworkIdSchema,
          v.pipe(
            v.any(),
            v.description('The ID of the global network that your core network is a part of. '),
          ),
        ]),
        CoreNetworkId: v.intersect([
          CoreNetworkIdSchema,
          v.pipe(v.any(), v.description('The ID of a core network.')),
        ]),
        CoreNetworkArn: v.intersect([
          CoreNetworkArnSchema,
          v.pipe(v.any(), v.description('The ARN of a core network.')),
        ]),
        Description: v.intersect([
          ConstrainedStringSchema,
          v.pipe(v.any(), v.description('The description of a core network.')),
        ]),
        CreatedAt: v.intersect([
          DateTimeSchema,
          v.pipe(v.any(), v.description('The timestamp when a core network was created.')),
        ]),
        State: v.intersect([
          CoreNetworkStateSchema,
          v.pipe(v.any(), v.description('The current state of a core network.')),
        ]),
        Segments: v.intersect([
          CoreNetworkSegmentListSchema,
          v.pipe(v.any(), v.description('The segments within a core network.')),
        ]),
        Edges: v.intersect([
          CoreNetworkEdgeListSchema,
          v.pipe(v.any(), v.description('The edges within a core network.')),
        ]),
        Tags: v.intersect([
          TagListSchema,
          v.pipe(
            v.any(),
            v.description('The list of key-value tags associated with a core network.'),
          ),
        ]),
      }),
    ),
    v.description('Describes a core network.'),
  ),
  v.metadata({ ref: 'CoreNetwork' }),
)

export type CoreNetwork = v.InferOutput<typeof CoreNetworkSchema>

export const CreateCoreNetworkResponseSchema = v.pipe(
  v.partial(
    v.object({
      CoreNetwork: v.intersect([
        CoreNetworkSchema,
        v.pipe(v.any(), v.description('Returns details about a core network.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'CreateCoreNetworkResponse' }),
)

export type CreateCoreNetworkResponse = v.InferOutput<typeof CreateCoreNetworkResponseSchema>

export const CoreNetworkPolicyExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'CoreNetworkPolicyException' }),
)

export type CoreNetworkPolicyException = v.InferOutput<typeof CoreNetworkPolicyExceptionSchema>

export const DeviceArnSchema = v.pipe(
  v.pipe(v.string(), v.regex(/[\s\S]*/), v.minCodePoints(0), v.maxCodePoints(500)),
  v.metadata({ ref: 'DeviceArn' }),
)

export type DeviceArn = v.InferOutput<typeof DeviceArnSchema>

export const SubnetArnSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(/^arn:[^:]{1,63}:ec2:[^:]{0,63}:[^:]{0,63}:subnet\/subnet-[0-9a-f]{8,17}$|^$/),
    v.minCodePoints(0),
    v.maxCodePoints(500),
  ),
  v.metadata({ ref: 'SubnetArn' }),
)

export type SubnetArn = v.InferOutput<typeof SubnetArnSchema>

export const AWSLocationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Zone: v.intersect([
          ConstrainedStringSchema,
          v.pipe(
            v.any(),
            v.description(
              'The Zone that the device is located in. Specify the ID of an Availability Zone, Local Zone, Wavelength Zone, or an Outpost.',
            ),
          ),
        ]),
        SubnetArn: v.intersect([
          SubnetArnSchema,
          v.pipe(
            v.any(),
            v.description(
              'The Amazon Resource Name (ARN) of the subnet that the device is located in.',
            ),
          ),
        ]),
      }),
    ),
    v.description('Specifies a location in Amazon Web Services.'),
  ),
  v.metadata({ ref: 'AWSLocation' }),
)

export type AWSLocation = v.InferOutput<typeof AWSLocationSchema>

export const LocationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Address: v.intersect([
          ConstrainedStringSchema,
          v.pipe(v.any(), v.description('The physical address.')),
        ]),
        Latitude: v.intersect([
          ConstrainedStringSchema,
          v.pipe(v.any(), v.description('The latitude.')),
        ]),
        Longitude: v.intersect([
          ConstrainedStringSchema,
          v.pipe(v.any(), v.description('The longitude.')),
        ]),
      }),
    ),
    v.description('Describes a location.'),
  ),
  v.metadata({ ref: 'Location' }),
)

export type Location = v.InferOutput<typeof LocationSchema>

export const SiteIdSchema = v.pipe(
  v.pipe(v.string(), v.regex(/[\s\S]*/), v.minCodePoints(0), v.maxCodePoints(50)),
  v.metadata({ ref: 'SiteId' }),
)

export type SiteId = v.InferOutput<typeof SiteIdSchema>

export const DeviceStateSchema = v.pipe(
  v.picklist(['PENDING', 'AVAILABLE', 'DELETING', 'UPDATING']),
  v.metadata({ ref: 'DeviceState' }),
)

export type DeviceState = v.InferOutput<typeof DeviceStateSchema>

export const DeviceSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        DeviceId: v.intersect([
          DeviceIdSchema,
          v.pipe(v.any(), v.description('The ID of the device.')),
        ]),
        DeviceArn: v.intersect([
          DeviceArnSchema,
          v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the device.')),
        ]),
        GlobalNetworkId: v.intersect([
          GlobalNetworkIdSchema,
          v.pipe(v.any(), v.description('The ID of the global network.')),
        ]),
        AWSLocation: v.intersect([
          AWSLocationSchema,
          v.pipe(v.any(), v.description('The Amazon Web Services location of the device.')),
        ]),
        Description: v.intersect([
          ConstrainedStringSchema,
          v.pipe(v.any(), v.description('The description of the device.')),
        ]),
        Type: v.intersect([
          ConstrainedStringSchema,
          v.pipe(v.any(), v.description('The device type.')),
        ]),
        Vendor: v.intersect([
          ConstrainedStringSchema,
          v.pipe(v.any(), v.description('The device vendor.')),
        ]),
        Model: v.intersect([
          ConstrainedStringSchema,
          v.pipe(v.any(), v.description('The device model.')),
        ]),
        SerialNumber: v.intersect([
          ConstrainedStringSchema,
          v.pipe(v.any(), v.description('The device serial number.')),
        ]),
        Location: v.intersect([
          LocationSchema,
          v.pipe(v.any(), v.description('The site location.')),
        ]),
        SiteId: v.intersect([SiteIdSchema, v.pipe(v.any(), v.description('The site ID.'))]),
        CreatedAt: v.intersect([
          DateTimeSchema,
          v.pipe(v.any(), v.description('The date and time that the site was created.')),
        ]),
        State: v.intersect([
          DeviceStateSchema,
          v.pipe(v.any(), v.description('The device state.')),
        ]),
        Tags: v.intersect([
          TagListSchema,
          v.pipe(v.any(), v.description('The tags for the device.')),
        ]),
      }),
    ),
    v.description('Describes a device.'),
  ),
  v.metadata({ ref: 'Device' }),
)

export type Device = v.InferOutput<typeof DeviceSchema>

export const CreateDeviceResponseSchema = v.pipe(
  v.partial(
    v.object({
      Device: v.intersect([
        DeviceSchema,
        v.pipe(v.any(), v.description('Information about the device.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'CreateDeviceResponse' }),
)

export type CreateDeviceResponse = v.InferOutput<typeof CreateDeviceResponseSchema>

export const GlobalNetworkArnSchema = v.pipe(
  v.pipe(v.string(), v.regex(/[\s\S]*/), v.minCodePoints(0), v.maxCodePoints(500)),
  v.metadata({ ref: 'GlobalNetworkArn' }),
)

export type GlobalNetworkArn = v.InferOutput<typeof GlobalNetworkArnSchema>

export const GlobalNetworkStateSchema = v.pipe(
  v.picklist(['PENDING', 'AVAILABLE', 'DELETING', 'UPDATING']),
  v.metadata({ ref: 'GlobalNetworkState' }),
)

export type GlobalNetworkState = v.InferOutput<typeof GlobalNetworkStateSchema>

export const GlobalNetworkSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        GlobalNetworkId: v.intersect([
          GlobalNetworkIdSchema,
          v.pipe(v.any(), v.description('The ID of the global network.')),
        ]),
        GlobalNetworkArn: v.intersect([
          GlobalNetworkArnSchema,
          v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the global network.')),
        ]),
        Description: v.intersect([
          ConstrainedStringSchema,
          v.pipe(v.any(), v.description('The description of the global network.')),
        ]),
        CreatedAt: v.intersect([
          DateTimeSchema,
          v.pipe(v.any(), v.description('The date and time that the global network was created.')),
        ]),
        State: v.intersect([
          GlobalNetworkStateSchema,
          v.pipe(v.any(), v.description('The state of the global network.')),
        ]),
        Tags: v.intersect([
          TagListSchema,
          v.pipe(v.any(), v.description('The tags for the global network.')),
        ]),
      }),
    ),
    v.description(
      'Describes a global network. This is a single private network acting as a high-level container for your network objects, including an Amazon Web Services-managed Core Network.',
    ),
  ),
  v.metadata({ ref: 'GlobalNetwork' }),
)

export type GlobalNetwork = v.InferOutput<typeof GlobalNetworkSchema>

export const CreateGlobalNetworkResponseSchema = v.pipe(
  v.partial(
    v.object({
      GlobalNetwork: v.intersect([
        GlobalNetworkSchema,
        v.pipe(v.any(), v.description('Information about the global network object.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'CreateGlobalNetworkResponse' }),
)

export type CreateGlobalNetworkResponse = v.InferOutput<typeof CreateGlobalNetworkResponseSchema>

export const LinkArnSchema = v.pipe(
  v.pipe(v.string(), v.regex(/[\s\S]*/), v.minCodePoints(0), v.maxCodePoints(500)),
  v.metadata({ ref: 'LinkArn' }),
)

export type LinkArn = v.InferOutput<typeof LinkArnSchema>

export const BandwidthSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        UploadSpeed: v.intersect([
          IntegerSchema,
          v.pipe(v.any(), v.description('Upload speed in Mbps.')),
        ]),
        DownloadSpeed: v.intersect([
          IntegerSchema,
          v.pipe(v.any(), v.description('Download speed in Mbps.')),
        ]),
      }),
    ),
    v.description('Describes bandwidth information.'),
  ),
  v.metadata({ ref: 'Bandwidth' }),
)

export type Bandwidth = v.InferOutput<typeof BandwidthSchema>

export const LinkStateSchema = v.pipe(
  v.picklist(['PENDING', 'AVAILABLE', 'DELETING', 'UPDATING']),
  v.metadata({ ref: 'LinkState' }),
)

export type LinkState = v.InferOutput<typeof LinkStateSchema>

export const LinkSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        LinkId: v.intersect([LinkIdSchema, v.pipe(v.any(), v.description('The ID of the link.'))]),
        LinkArn: v.intersect([
          LinkArnSchema,
          v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the link.')),
        ]),
        GlobalNetworkId: v.intersect([
          GlobalNetworkIdSchema,
          v.pipe(v.any(), v.description('The ID of the global network.')),
        ]),
        SiteId: v.intersect([SiteIdSchema, v.pipe(v.any(), v.description('The ID of the site.'))]),
        Description: v.intersect([
          ConstrainedStringSchema,
          v.pipe(v.any(), v.description('The description of the link.')),
        ]),
        Type: v.intersect([
          ConstrainedStringSchema,
          v.pipe(v.any(), v.description('The type of the link.')),
        ]),
        Bandwidth: v.intersect([
          BandwidthSchema,
          v.pipe(v.any(), v.description('The bandwidth for the link.')),
        ]),
        Provider: v.intersect([
          ConstrainedStringSchema,
          v.pipe(v.any(), v.description('The provider of the link.')),
        ]),
        CreatedAt: v.intersect([
          DateTimeSchema,
          v.pipe(v.any(), v.description('The date and time that the link was created.')),
        ]),
        State: v.intersect([
          LinkStateSchema,
          v.pipe(v.any(), v.description('The state of the link.')),
        ]),
        Tags: v.intersect([
          TagListSchema,
          v.pipe(v.any(), v.description('The tags for the link.')),
        ]),
      }),
    ),
    v.description('Describes a link.'),
  ),
  v.metadata({ ref: 'Link' }),
)

export type Link = v.InferOutput<typeof LinkSchema>

export const CreateLinkResponseSchema = v.pipe(
  v.partial(
    v.object({
      Link: v.intersect([
        LinkSchema,
        v.pipe(v.any(), v.description('Information about the link.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'CreateLinkResponse' }),
)

export type CreateLinkResponse = v.InferOutput<typeof CreateLinkResponseSchema>

export const SiteArnSchema = v.pipe(
  v.pipe(v.string(), v.regex(/[\s\S]*/), v.minCodePoints(0), v.maxCodePoints(500)),
  v.metadata({ ref: 'SiteArn' }),
)

export type SiteArn = v.InferOutput<typeof SiteArnSchema>

export const SiteStateSchema = v.pipe(
  v.picklist(['PENDING', 'AVAILABLE', 'DELETING', 'UPDATING']),
  v.metadata({ ref: 'SiteState' }),
)

export type SiteState = v.InferOutput<typeof SiteStateSchema>

export const SiteSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        SiteId: v.intersect([SiteIdSchema, v.pipe(v.any(), v.description('The ID of the site.'))]),
        SiteArn: v.intersect([
          SiteArnSchema,
          v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the site.')),
        ]),
        GlobalNetworkId: v.intersect([
          GlobalNetworkIdSchema,
          v.pipe(v.any(), v.description('The ID of the global network.')),
        ]),
        Description: v.intersect([
          ConstrainedStringSchema,
          v.pipe(v.any(), v.description('The description of the site.')),
        ]),
        Location: v.intersect([
          LocationSchema,
          v.pipe(v.any(), v.description('The location of the site.')),
        ]),
        CreatedAt: v.intersect([
          DateTimeSchema,
          v.pipe(v.any(), v.description('The date and time that the site was created.')),
        ]),
        State: v.intersect([
          SiteStateSchema,
          v.pipe(v.any(), v.description('The state of the site.')),
        ]),
        Tags: v.intersect([
          TagListSchema,
          v.pipe(v.any(), v.description('The tags for the site.')),
        ]),
      }),
    ),
    v.description('Describes a site.'),
  ),
  v.metadata({ ref: 'Site' }),
)

export type Site = v.InferOutput<typeof SiteSchema>

export const CreateSiteResponseSchema = v.pipe(
  v.partial(
    v.object({
      Site: v.intersect([
        SiteSchema,
        v.pipe(v.any(), v.description('Information about the site.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'CreateSiteResponse' }),
)

export type CreateSiteResponse = v.InferOutput<typeof CreateSiteResponseSchema>

export const VpnConnectionArnSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(/^arn:[^:]{1,63}:ec2:[^:]{0,63}:[^:]{0,63}:vpn-connection\/vpn-[0-9a-f]{8,17}$/),
    v.minCodePoints(0),
    v.maxCodePoints(500),
  ),
  v.metadata({ ref: 'VpnConnectionArn' }),
)

export type VpnConnectionArn = v.InferOutput<typeof VpnConnectionArnSchema>

export const SiteToSiteVpnAttachmentSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Attachment: v.intersect([
          AttachmentSchema,
          v.pipe(v.any(), v.description('Provides details about a site-to-site VPN attachment.')),
        ]),
        VpnConnectionArn: v.intersect([
          VpnConnectionArnSchema,
          v.pipe(v.any(), v.description('The ARN of the site-to-site VPN attachment. ')),
        ]),
      }),
    ),
    v.description('Creates a site-to-site VPN attachment.'),
  ),
  v.metadata({ ref: 'SiteToSiteVpnAttachment' }),
)

export type SiteToSiteVpnAttachment = v.InferOutput<typeof SiteToSiteVpnAttachmentSchema>

export const CreateSiteToSiteVpnAttachmentResponseSchema = v.pipe(
  v.partial(
    v.object({
      SiteToSiteVpnAttachment: v.intersect([
        SiteToSiteVpnAttachmentSchema,
        v.pipe(v.any(), v.description('Details about a site-to-site VPN attachment.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'CreateSiteToSiteVpnAttachmentResponse' }),
)

export type CreateSiteToSiteVpnAttachmentResponse = v.InferOutput<
  typeof CreateSiteToSiteVpnAttachmentResponseSchema
>

export const PeeringIdSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(/^peering-([0-9a-f]{8,17})$/),
    v.minCodePoints(0),
    v.maxCodePoints(50),
  ),
  v.metadata({ ref: 'PeeringId' }),
)

export type PeeringId = v.InferOutput<typeof PeeringIdSchema>

export const PeeringTypeSchema = v.pipe(
  v.literal('TRANSIT_GATEWAY'),
  v.metadata({ ref: 'PeeringType' }),
)

export type PeeringType = v.InferOutput<typeof PeeringTypeSchema>

export const PeeringStateSchema = v.pipe(
  v.picklist(['CREATING', 'FAILED', 'AVAILABLE', 'DELETING']),
  v.metadata({ ref: 'PeeringState' }),
)

export type PeeringState = v.InferOutput<typeof PeeringStateSchema>

export const PeeringSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        CoreNetworkId: v.intersect([
          CoreNetworkIdSchema,
          v.pipe(v.any(), v.description('The ID of the core network for the peering request.')),
        ]),
        CoreNetworkArn: v.intersect([
          CoreNetworkArnSchema,
          v.pipe(v.any(), v.description('The ARN of a core network.')),
        ]),
        PeeringId: v.intersect([
          PeeringIdSchema,
          v.pipe(v.any(), v.description('The ID of the peering attachment. ')),
        ]),
        OwnerAccountId: v.intersect([
          AWSAccountIdSchema,
          v.pipe(v.any(), v.description('The ID of the account owner.')),
        ]),
        PeeringType: v.intersect([
          PeeringTypeSchema,
          v.pipe(
            v.any(),
            v.description('The type of peering. This will be <code>TRANSIT_GATEWAY</code>.'),
          ),
        ]),
        State: v.intersect([
          PeeringStateSchema,
          v.pipe(v.any(), v.description('The current state of the peering connection. ')),
        ]),
        EdgeLocation: v.intersect([
          ExternalRegionCodeSchema,
          v.pipe(v.any(), v.description('The edge location for the peer.')),
        ]),
        ResourceArn: v.intersect([
          ResourceArnSchema,
          v.pipe(v.any(), v.description('The resource ARN of the peer.')),
        ]),
        Tags: v.intersect([
          TagListSchema,
          v.pipe(v.any(), v.description('The list of key-value tags associated with the peering.')),
        ]),
        CreatedAt: v.intersect([
          DateTimeSchema,
          v.pipe(v.any(), v.description('The timestamp when the attachment peer was created.')),
        ]),
      }),
    ),
    v.description('Describes a peering connection.'),
  ),
  v.metadata({ ref: 'Peering' }),
)

export type Peering = v.InferOutput<typeof PeeringSchema>

export const TransitGatewayArnSchema = v.pipe(
  v.pipe(v.string(), v.regex(/[\s\S]*/), v.minCodePoints(0), v.maxCodePoints(500)),
  v.metadata({ ref: 'TransitGatewayArn' }),
)

export type TransitGatewayArn = v.InferOutput<typeof TransitGatewayArnSchema>

export const TransitGatewayPeeringAttachmentIdSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(/^tgw-attach-([0-9a-f]{8,17})$/),
    v.minCodePoints(0),
    v.maxCodePoints(50),
  ),
  v.metadata({ ref: 'TransitGatewayPeeringAttachmentId' }),
)

export type TransitGatewayPeeringAttachmentId = v.InferOutput<
  typeof TransitGatewayPeeringAttachmentIdSchema
>

export const TransitGatewayPeeringSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Peering: v.intersect([
          PeeringSchema,
          v.pipe(v.any(), v.description('Describes a transit gateway peer connection.')),
        ]),
        TransitGatewayArn: v.intersect([
          TransitGatewayArnSchema,
          v.pipe(v.any(), v.description('The ARN of the transit gateway.')),
        ]),
        TransitGatewayPeeringAttachmentId: v.intersect([
          TransitGatewayPeeringAttachmentIdSchema,
          v.pipe(v.any(), v.description('The ID of the transit gateway peering attachment.')),
        ]),
      }),
    ),
    v.description('Describes a transit gateway peering attachment.'),
  ),
  v.metadata({ ref: 'TransitGatewayPeering' }),
)

export type TransitGatewayPeering = v.InferOutput<typeof TransitGatewayPeeringSchema>

export const CreateTransitGatewayPeeringResponseSchema = v.pipe(
  v.partial(
    v.object({
      TransitGatewayPeering: v.intersect([
        TransitGatewayPeeringSchema,
        v.pipe(
          v.any(),
          v.description(
            'Returns information about the transit gateway peering connection request.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'CreateTransitGatewayPeeringResponse' }),
)

export type CreateTransitGatewayPeeringResponse = v.InferOutput<
  typeof CreateTransitGatewayPeeringResponseSchema
>

export const TransitGatewayRouteTableArnSchema = v.pipe(
  v.pipe(v.string(), v.regex(/[\s\S]*/), v.minCodePoints(0), v.maxCodePoints(500)),
  v.metadata({ ref: 'TransitGatewayRouteTableArn' }),
)

export type TransitGatewayRouteTableArn = v.InferOutput<typeof TransitGatewayRouteTableArnSchema>

export const TransitGatewayRouteTableAttachmentSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Attachment: AttachmentSchema,
        PeeringId: v.intersect([
          PeeringIdSchema,
          v.pipe(v.any(), v.description('The ID of the peering attachment.')),
        ]),
        TransitGatewayRouteTableArn: v.intersect([
          TransitGatewayRouteTableArnSchema,
          v.pipe(
            v.any(),
            v.description(
              'The ARN of the transit gateway attachment route table. For example, <code>"TransitGatewayRouteTableArn": "arn:aws:ec2:us-west-2:123456789012:transit-gateway-route-table/tgw-rtb-9876543210123456"</code>.',
            ),
          ),
        ]),
      }),
    ),
    v.description('Describes a transit gateway route table attachment.'),
  ),
  v.metadata({ ref: 'TransitGatewayRouteTableAttachment' }),
)

export type TransitGatewayRouteTableAttachment = v.InferOutput<
  typeof TransitGatewayRouteTableAttachmentSchema
>

export const CreateTransitGatewayRouteTableAttachmentResponseSchema = v.pipe(
  v.partial(
    v.object({
      TransitGatewayRouteTableAttachment: v.intersect([
        TransitGatewayRouteTableAttachmentSchema,
        v.pipe(
          v.any(),
          v.description(
            'The route table associated with the create transit gateway route table attachment request.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'CreateTransitGatewayRouteTableAttachmentResponse' }),
)

export type CreateTransitGatewayRouteTableAttachmentResponse = v.InferOutput<
  typeof CreateTransitGatewayRouteTableAttachmentResponseSchema
>

export const SubnetArnListSchema = v.pipe(
  v.array(SubnetArnSchema),
  v.metadata({ ref: 'SubnetArnList' }),
)

export type SubnetArnList = v.InferOutput<typeof SubnetArnListSchema>

export const BooleanSchema = v.pipe(v.boolean(), v.metadata({ ref: 'Boolean' }))

export type Boolean = v.InferOutput<typeof BooleanSchema>

export const VpcOptionsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Ipv6Support: v.intersect([
          BooleanSchema,
          v.pipe(v.any(), v.description('Indicates whether IPv6 is supported.')),
        ]),
        ApplianceModeSupport: v.intersect([
          BooleanSchema,
          v.pipe(
            v.any(),
            v.description(
              'Indicates whether appliance mode is supported. If enabled, traffic flow between a source and destination use the same Availability Zone for the VPC attachment for the lifetime of that flow. The default value is <code>false</code>.',
            ),
          ),
        ]),
      }),
    ),
    v.description('Describes the VPC options.'),
  ),
  v.metadata({ ref: 'VpcOptions' }),
)

export type VpcOptions = v.InferOutput<typeof VpcOptionsSchema>

export const VpcAttachmentSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Attachment: v.intersect([
          AttachmentSchema,
          v.pipe(v.any(), v.description('Provides details about the VPC attachment.')),
        ]),
        SubnetArns: v.intersect([
          SubnetArnListSchema,
          v.pipe(v.any(), v.description('The subnet ARNs.')),
        ]),
        Options: v.intersect([
          VpcOptionsSchema,
          v.pipe(v.any(), v.description('Provides details about the VPC attachment.')),
        ]),
      }),
    ),
    v.description('Describes a VPC attachment.'),
  ),
  v.metadata({ ref: 'VpcAttachment' }),
)

export type VpcAttachment = v.InferOutput<typeof VpcAttachmentSchema>

export const CreateVpcAttachmentResponseSchema = v.pipe(
  v.partial(
    v.object({
      VpcAttachment: v.intersect([
        VpcAttachmentSchema,
        v.pipe(v.any(), v.description('Provides details about the VPC attachment.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'CreateVpcAttachmentResponse' }),
)

export type CreateVpcAttachmentResponse = v.InferOutput<typeof CreateVpcAttachmentResponseSchema>

export const DeleteAttachmentResponseSchema = v.pipe(
  v.partial(
    v.object({
      Attachment: v.intersect([
        AttachmentSchema,
        v.pipe(v.any(), v.description('Information about the deleted attachment.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'DeleteAttachmentResponse' }),
)

export type DeleteAttachmentResponse = v.InferOutput<typeof DeleteAttachmentResponseSchema>

export const DeleteConnectPeerResponseSchema = v.pipe(
  v.partial(
    v.object({
      ConnectPeer: v.intersect([
        ConnectPeerSchema,
        v.pipe(v.any(), v.description('Information about the deleted Connect peer.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'DeleteConnectPeerResponse' }),
)

export type DeleteConnectPeerResponse = v.InferOutput<typeof DeleteConnectPeerResponseSchema>

export const DeleteConnectionResponseSchema = v.pipe(
  v.partial(
    v.object({
      Connection: v.intersect([
        ConnectionSchema,
        v.pipe(v.any(), v.description('Information about the connection.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'DeleteConnectionResponse' }),
)

export type DeleteConnectionResponse = v.InferOutput<typeof DeleteConnectionResponseSchema>

export const DeleteCoreNetworkResponseSchema = v.pipe(
  v.partial(
    v.object({
      CoreNetwork: v.intersect([
        CoreNetworkSchema,
        v.pipe(v.any(), v.description('Information about the deleted core network.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'DeleteCoreNetworkResponse' }),
)

export type DeleteCoreNetworkResponse = v.InferOutput<typeof DeleteCoreNetworkResponseSchema>

export const CoreNetworkPolicyAliasSchema = v.pipe(
  v.picklist(['LIVE', 'LATEST']),
  v.metadata({ ref: 'CoreNetworkPolicyAlias' }),
)

export type CoreNetworkPolicyAlias = v.InferOutput<typeof CoreNetworkPolicyAliasSchema>

export const ChangeSetStateSchema = v.pipe(
  v.picklist([
    'PENDING_GENERATION',
    'FAILED_GENERATION',
    'READY_TO_EXECUTE',
    'EXECUTING',
    'EXECUTION_SUCCEEDED',
    'OUT_OF_DATE',
  ]),
  v.metadata({ ref: 'ChangeSetState' }),
)

export type ChangeSetState = v.InferOutput<typeof ChangeSetStateSchema>

export const ServerSideStringSchema = v.pipe(
  v.pipe(v.string(), v.regex(/[\s\S]*/), v.minCodePoints(0), v.maxCodePoints(10000000)),
  v.metadata({ ref: 'ServerSideString' }),
)

export type ServerSideString = v.InferOutput<typeof ServerSideStringSchema>

export const CoreNetworkPolicyErrorSchema = v.pipe(
  v.pipe(
    v.object({
      ErrorCode: v.intersect([
        ServerSideStringSchema,
        v.pipe(
          v.any(),
          v.description('The error code associated with a core network policy error.'),
        ),
      ]),
      Message: v.intersect([
        ServerSideStringSchema,
        v.pipe(
          v.any(),
          v.description('The message associated with a core network policy error code.'),
        ),
      ]),
      Path: v.optional(
        v.intersect([
          ServerSideStringSchema,
          v.pipe(
            v.any(),
            v.description('The JSON path where the error was discovered in the policy document.'),
          ),
        ]),
      ),
    }),
    v.description('Provides details about an error in a core network policy.'),
  ),
  v.metadata({ ref: 'CoreNetworkPolicyError' }),
)

export type CoreNetworkPolicyError = v.InferOutput<typeof CoreNetworkPolicyErrorSchema>

export const CoreNetworkPolicyErrorListSchema = v.pipe(
  v.array(CoreNetworkPolicyErrorSchema),
  v.metadata({ ref: 'CoreNetworkPolicyErrorList' }),
)

export type CoreNetworkPolicyErrorList = v.InferOutput<typeof CoreNetworkPolicyErrorListSchema>

export const CoreNetworkPolicyDocumentSchema = v.pipe(
  v.pipe(v.string(), v.regex(/[\s\S]*/), v.minCodePoints(0), v.maxCodePoints(10000000)),
  v.metadata({ ref: 'CoreNetworkPolicyDocument' }),
)

export type CoreNetworkPolicyDocument = v.InferOutput<typeof CoreNetworkPolicyDocumentSchema>

export const CoreNetworkPolicySchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        CoreNetworkId: v.intersect([
          CoreNetworkIdSchema,
          v.pipe(v.any(), v.description('The ID of a core network.')),
        ]),
        PolicyVersionId: v.intersect([
          IntegerSchema,
          v.pipe(v.any(), v.description('The ID of the policy version.')),
        ]),
        Alias: v.intersect([
          CoreNetworkPolicyAliasSchema,
          v.pipe(
            v.any(),
            v.description(
              'Whether a core network policy is the current LIVE policy or the most recently submitted policy.',
            ),
          ),
        ]),
        Description: v.intersect([
          ConstrainedStringSchema,
          v.pipe(v.any(), v.description('The description of a core network policy.')),
        ]),
        CreatedAt: v.intersect([
          DateTimeSchema,
          v.pipe(v.any(), v.description('The timestamp when a core network policy was created.')),
        ]),
        ChangeSetState: v.intersect([
          ChangeSetStateSchema,
          v.pipe(v.any(), v.description('The state of a core network policy.')),
        ]),
        PolicyErrors: v.intersect([
          CoreNetworkPolicyErrorListSchema,
          v.pipe(v.any(), v.description('Describes any errors in a core network policy.')),
        ]),
        PolicyDocument: v.intersect([
          CoreNetworkPolicyDocumentSchema,
          v.pipe(v.any(), v.description('Describes a core network policy.')),
        ]),
      }),
    ),
    v.description('Describes a core network policy. You can have only one LIVE Core Policy.'),
  ),
  v.metadata({ ref: 'CoreNetworkPolicy' }),
)

export type CoreNetworkPolicy = v.InferOutput<typeof CoreNetworkPolicySchema>

export const DeleteCoreNetworkPolicyVersionResponseSchema = v.pipe(
  v.partial(
    v.object({
      CoreNetworkPolicy: v.intersect([
        CoreNetworkPolicySchema,
        v.pipe(v.any(), v.description('Returns information about the deleted policy version. ')),
      ]),
    }),
  ),
  v.metadata({ ref: 'DeleteCoreNetworkPolicyVersionResponse' }),
)

export type DeleteCoreNetworkPolicyVersionResponse = v.InferOutput<
  typeof DeleteCoreNetworkPolicyVersionResponseSchema
>

export const DeleteDeviceResponseSchema = v.pipe(
  v.partial(
    v.object({
      Device: v.intersect([
        DeviceSchema,
        v.pipe(v.any(), v.description('Information about the device.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'DeleteDeviceResponse' }),
)

export type DeleteDeviceResponse = v.InferOutput<typeof DeleteDeviceResponseSchema>

export const DeleteGlobalNetworkResponseSchema = v.pipe(
  v.partial(
    v.object({
      GlobalNetwork: v.intersect([
        GlobalNetworkSchema,
        v.pipe(v.any(), v.description('Information about the global network.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'DeleteGlobalNetworkResponse' }),
)

export type DeleteGlobalNetworkResponse = v.InferOutput<typeof DeleteGlobalNetworkResponseSchema>

export const DeleteLinkResponseSchema = v.pipe(
  v.partial(
    v.object({
      Link: v.intersect([
        LinkSchema,
        v.pipe(v.any(), v.description('Information about the link.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'DeleteLinkResponse' }),
)

export type DeleteLinkResponse = v.InferOutput<typeof DeleteLinkResponseSchema>

export const DeletePeeringResponseSchema = v.pipe(
  v.partial(
    v.object({
      Peering: v.intersect([
        PeeringSchema,
        v.pipe(v.any(), v.description('Information about a deleted peering connection.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'DeletePeeringResponse' }),
)

export type DeletePeeringResponse = v.InferOutput<typeof DeletePeeringResponseSchema>

export const DeleteResourcePolicyResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DeleteResourcePolicyResponse' }),
)

export type DeleteResourcePolicyResponse = v.InferOutput<typeof DeleteResourcePolicyResponseSchema>

export const DeleteSiteResponseSchema = v.pipe(
  v.partial(
    v.object({
      Site: v.intersect([
        SiteSchema,
        v.pipe(v.any(), v.description('Information about the site.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'DeleteSiteResponse' }),
)

export type DeleteSiteResponse = v.InferOutput<typeof DeleteSiteResponseSchema>

export const TransitGatewayRegistrationStateSchema = v.pipe(
  v.picklist(['PENDING', 'AVAILABLE', 'DELETING', 'DELETED', 'FAILED']),
  v.metadata({ ref: 'TransitGatewayRegistrationState' }),
)

export type TransitGatewayRegistrationState = v.InferOutput<
  typeof TransitGatewayRegistrationStateSchema
>

export const TransitGatewayRegistrationStateReasonSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Code: v.intersect([
          TransitGatewayRegistrationStateSchema,
          v.pipe(v.any(), v.description('The code for the state reason.')),
        ]),
        Message: v.intersect([
          ConstrainedStringSchema,
          v.pipe(v.any(), v.description('The message for the state reason.')),
        ]),
      }),
    ),
    v.description('Describes the status of a transit gateway registration.'),
  ),
  v.metadata({ ref: 'TransitGatewayRegistrationStateReason' }),
)

export type TransitGatewayRegistrationStateReason = v.InferOutput<
  typeof TransitGatewayRegistrationStateReasonSchema
>

export const TransitGatewayRegistrationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        GlobalNetworkId: v.intersect([
          GlobalNetworkIdSchema,
          v.pipe(v.any(), v.description('The ID of the global network.')),
        ]),
        TransitGatewayArn: v.intersect([
          TransitGatewayArnSchema,
          v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the transit gateway.')),
        ]),
        State: v.intersect([
          TransitGatewayRegistrationStateReasonSchema,
          v.pipe(v.any(), v.description('The state of the transit gateway registration.')),
        ]),
      }),
    ),
    v.description('Describes the registration of a transit gateway to a global network.'),
  ),
  v.metadata({ ref: 'TransitGatewayRegistration' }),
)

export type TransitGatewayRegistration = v.InferOutput<typeof TransitGatewayRegistrationSchema>

export const DeregisterTransitGatewayResponseSchema = v.pipe(
  v.partial(
    v.object({
      TransitGatewayRegistration: v.intersect([
        TransitGatewayRegistrationSchema,
        v.pipe(v.any(), v.description('The transit gateway registration information.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'DeregisterTransitGatewayResponse' }),
)

export type DeregisterTransitGatewayResponse = v.InferOutput<
  typeof DeregisterTransitGatewayResponseSchema
>

export const GlobalNetworkListSchema = v.pipe(
  v.array(GlobalNetworkSchema),
  v.metadata({ ref: 'GlobalNetworkList' }),
)

export type GlobalNetworkList = v.InferOutput<typeof GlobalNetworkListSchema>

export const NextTokenSchema = v.pipe(
  v.pipe(v.string(), v.regex(/[\s\S]*/), v.minCodePoints(0), v.maxCodePoints(2048)),
  v.metadata({ ref: 'NextToken' }),
)

export type NextToken = v.InferOutput<typeof NextTokenSchema>

export const DescribeGlobalNetworksResponseSchema = v.pipe(
  v.partial(
    v.object({
      GlobalNetworks: v.intersect([
        GlobalNetworkListSchema,
        v.pipe(v.any(), v.description('Information about the global networks.')),
      ]),
      NextToken: v.intersect([
        NextTokenSchema,
        v.pipe(v.any(), v.description('The token for the next page of results.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'DescribeGlobalNetworksResponse' }),
)

export type DescribeGlobalNetworksResponse = v.InferOutput<
  typeof DescribeGlobalNetworksResponseSchema
>

export const DisassociateConnectPeerResponseSchema = v.pipe(
  v.partial(
    v.object({
      ConnectPeerAssociation: v.intersect([
        ConnectPeerAssociationSchema,
        v.pipe(v.any(), v.description('Describes the Connect peer association.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'DisassociateConnectPeerResponse' }),
)

export type DisassociateConnectPeerResponse = v.InferOutput<
  typeof DisassociateConnectPeerResponseSchema
>

export const DisassociateCustomerGatewayResponseSchema = v.pipe(
  v.partial(
    v.object({
      CustomerGatewayAssociation: v.intersect([
        CustomerGatewayAssociationSchema,
        v.pipe(v.any(), v.description('Information about the customer gateway association.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'DisassociateCustomerGatewayResponse' }),
)

export type DisassociateCustomerGatewayResponse = v.InferOutput<
  typeof DisassociateCustomerGatewayResponseSchema
>

export const DisassociateLinkResponseSchema = v.pipe(
  v.partial(
    v.object({
      LinkAssociation: v.intersect([
        LinkAssociationSchema,
        v.pipe(v.any(), v.description('Information about the link association.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'DisassociateLinkResponse' }),
)

export type DisassociateLinkResponse = v.InferOutput<typeof DisassociateLinkResponseSchema>

export const DisassociateTransitGatewayConnectPeerResponseSchema = v.pipe(
  v.partial(
    v.object({
      TransitGatewayConnectPeerAssociation: v.intersect([
        TransitGatewayConnectPeerAssociationSchema,
        v.pipe(v.any(), v.description('The transit gateway Connect peer association.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'DisassociateTransitGatewayConnectPeerResponse' }),
)

export type DisassociateTransitGatewayConnectPeerResponse = v.InferOutput<
  typeof DisassociateTransitGatewayConnectPeerResponseSchema
>

export const ExecuteCoreNetworkChangeSetResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'ExecuteCoreNetworkChangeSetResponse' }),
)

export type ExecuteCoreNetworkChangeSetResponse = v.InferOutput<
  typeof ExecuteCoreNetworkChangeSetResponseSchema
>

export const GetConnectAttachmentResponseSchema = v.pipe(
  v.partial(
    v.object({
      ConnectAttachment: v.intersect([
        ConnectAttachmentSchema,
        v.pipe(v.any(), v.description('Details about the Connect attachment.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'GetConnectAttachmentResponse' }),
)

export type GetConnectAttachmentResponse = v.InferOutput<typeof GetConnectAttachmentResponseSchema>

export const GetConnectPeerResponseSchema = v.pipe(
  v.partial(
    v.object({
      ConnectPeer: v.intersect([
        ConnectPeerSchema,
        v.pipe(v.any(), v.description('Returns information about a core network Connect peer.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'GetConnectPeerResponse' }),
)

export type GetConnectPeerResponse = v.InferOutput<typeof GetConnectPeerResponseSchema>

export const ConnectPeerAssociationListSchema = v.pipe(
  v.array(ConnectPeerAssociationSchema),
  v.metadata({ ref: 'ConnectPeerAssociationList' }),
)

export type ConnectPeerAssociationList = v.InferOutput<typeof ConnectPeerAssociationListSchema>

export const GetConnectPeerAssociationsResponseSchema = v.pipe(
  v.partial(
    v.object({
      ConnectPeerAssociations: v.intersect([
        ConnectPeerAssociationListSchema,
        v.pipe(v.any(), v.description('Displays a list of Connect peer associations.')),
      ]),
      NextToken: v.intersect([
        NextTokenSchema,
        v.pipe(v.any(), v.description('The token for the next page of results.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'GetConnectPeerAssociationsResponse' }),
)

export type GetConnectPeerAssociationsResponse = v.InferOutput<
  typeof GetConnectPeerAssociationsResponseSchema
>

export const ConnectionListSchema = v.pipe(
  v.array(ConnectionSchema),
  v.metadata({ ref: 'ConnectionList' }),
)

export type ConnectionList = v.InferOutput<typeof ConnectionListSchema>

export const GetConnectionsResponseSchema = v.pipe(
  v.partial(
    v.object({
      Connections: v.intersect([
        ConnectionListSchema,
        v.pipe(v.any(), v.description('Information about the connections.')),
      ]),
      NextToken: v.intersect([
        NextTokenSchema,
        v.pipe(v.any(), v.description('The token to use for the next page of results.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'GetConnectionsResponse' }),
)

export type GetConnectionsResponse = v.InferOutput<typeof GetConnectionsResponseSchema>

export const GetCoreNetworkResponseSchema = v.pipe(
  v.partial(
    v.object({
      CoreNetwork: v.intersect([
        CoreNetworkSchema,
        v.pipe(v.any(), v.description('Details about a core network.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'GetCoreNetworkResponse' }),
)

export type GetCoreNetworkResponse = v.InferOutput<typeof GetCoreNetworkResponseSchema>

export const ChangeTypeSchema = v.pipe(
  v.picklist([
    'CORE_NETWORK_SEGMENT',
    'CORE_NETWORK_EDGE',
    'ATTACHMENT_MAPPING',
    'ATTACHMENT_ROUTE_PROPAGATION',
    'ATTACHMENT_ROUTE_STATIC',
    'CORE_NETWORK_CONFIGURATION',
    'SEGMENTS_CONFIGURATION',
    'SEGMENT_ACTIONS_CONFIGURATION',
    'ATTACHMENT_POLICIES_CONFIGURATION',
  ]),
  v.metadata({ ref: 'ChangeType' }),
)

export type ChangeType = v.InferOutput<typeof ChangeTypeSchema>

export const ChangeActionSchema = v.pipe(
  v.picklist(['ADD', 'MODIFY', 'REMOVE']),
  v.metadata({ ref: 'ChangeAction' }),
)

export type ChangeAction = v.InferOutput<typeof ChangeActionSchema>

export const ChangeStatusSchema = v.pipe(
  v.picklist(['NOT_STARTED', 'IN_PROGRESS', 'COMPLETE', 'FAILED']),
  v.metadata({ ref: 'ChangeStatus' }),
)

export type ChangeStatus = v.InferOutput<typeof ChangeStatusSchema>

export const CoreNetworkChangeEventValuesSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        EdgeLocation: v.intersect([
          ExternalRegionCodeSchema,
          v.pipe(v.any(), v.description('The edge location for the core network change event.')),
        ]),
        SegmentName: v.intersect([
          ConstrainedStringSchema,
          v.pipe(
            v.any(),
            v.description('The segment name if the change event is associated with a segment.'),
          ),
        ]),
        AttachmentId: v.intersect([
          AttachmentIdSchema,
          v.pipe(
            v.any(),
            v.description(
              'The ID of the attachment if the change event is associated with an attachment. ',
            ),
          ),
        ]),
        Cidr: v.intersect([
          ConstrainedStringSchema,
          v.pipe(
            v.any(),
            v.description('For a <code>STATIC_ROUTE</code> event, this is the IP address.'),
          ),
        ]),
      }),
    ),
    v.description('Describes a core network change event.'),
  ),
  v.metadata({ ref: 'CoreNetworkChangeEventValues' }),
)

export type CoreNetworkChangeEventValues = v.InferOutput<typeof CoreNetworkChangeEventValuesSchema>

export const CoreNetworkChangeEventSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Type: v.intersect([
          ChangeTypeSchema,
          v.pipe(v.any(), v.description('Describes the type of change event. ')),
        ]),
        Action: v.intersect([
          ChangeActionSchema,
          v.pipe(v.any(), v.description('The action taken for the change event.')),
        ]),
        IdentifierPath: v.intersect([
          ConstrainedStringSchema,
          v.pipe(
            v.any(),
            v.description(
              'Uniquely identifies the path for a change within the changeset. For example, the <code>IdentifierPath</code> for a core network segment change might be <code>"CORE_NETWORK_SEGMENT/us-east-1/devsegment"</code>.',
            ),
          ),
        ]),
        EventTime: v.intersect([
          DateTimeSchema,
          v.pipe(v.any(), v.description('The timestamp for an event change in status.')),
        ]),
        Status: v.intersect([
          ChangeStatusSchema,
          v.pipe(v.any(), v.description('The status of the core network change event.')),
        ]),
        Values: v.intersect([
          CoreNetworkChangeEventValuesSchema,
          v.pipe(v.any(), v.description('Details of the change event.')),
        ]),
      }),
    ),
    v.description(
      'Describes a core network change event. This can be a change to a segment, attachment, route, etc.',
    ),
  ),
  v.metadata({ ref: 'CoreNetworkChangeEvent' }),
)

export type CoreNetworkChangeEvent = v.InferOutput<typeof CoreNetworkChangeEventSchema>

export const CoreNetworkChangeEventListSchema = v.pipe(
  v.array(CoreNetworkChangeEventSchema),
  v.metadata({ ref: 'CoreNetworkChangeEventList' }),
)

export type CoreNetworkChangeEventList = v.InferOutput<typeof CoreNetworkChangeEventListSchema>

export const GetCoreNetworkChangeEventsResponseSchema = v.pipe(
  v.partial(
    v.object({
      CoreNetworkChangeEvents: v.intersect([
        CoreNetworkChangeEventListSchema,
        v.pipe(
          v.any(),
          v.description('The response to <code>GetCoreNetworkChangeEventsRequest</code>.'),
        ),
      ]),
      NextToken: v.intersect([
        NextTokenSchema,
        v.pipe(v.any(), v.description('The token for the next page of results.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'GetCoreNetworkChangeEventsResponse' }),
)

export type GetCoreNetworkChangeEventsResponse = v.InferOutput<
  typeof GetCoreNetworkChangeEventsResponseSchema
>

export const CoreNetworkChangeValuesSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        SegmentName: v.intersect([
          ConstrainedStringSchema,
          v.pipe(v.any(), v.description('The names of the segments in a core network.')),
        ]),
        EdgeLocations: v.intersect([
          ExternalRegionCodeListSchema,
          v.pipe(v.any(), v.description('The Regions where edges are located in a core network. ')),
        ]),
        Asn: v.intersect([
          LongSchema,
          v.pipe(v.any(), v.description('The ASN of a core network.')),
        ]),
        Cidr: v.intersect([
          ConstrainedStringSchema,
          v.pipe(v.any(), v.description('The IP addresses used for a core network.')),
        ]),
        DestinationIdentifier: v.intersect([
          ConstrainedStringSchema,
          v.pipe(v.any(), v.description('The ID of the destination.')),
        ]),
        InsideCidrBlocks: v.intersect([
          ConstrainedStringListSchema,
          v.pipe(
            v.any(),
            v.description('The inside IP addresses used for core network change values.'),
          ),
        ]),
        SharedSegments: v.intersect([
          ConstrainedStringListSchema,
          v.pipe(v.any(), v.description('The shared segments for a core network change value. ')),
        ]),
      }),
    ),
    v.description('Describes a core network change.'),
  ),
  v.metadata({ ref: 'CoreNetworkChangeValues' }),
)

export type CoreNetworkChangeValues = v.InferOutput<typeof CoreNetworkChangeValuesSchema>

export const CoreNetworkChangeSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Type: v.intersect([
          ChangeTypeSchema,
          v.pipe(v.any(), v.description('The type of change.')),
        ]),
        Action: v.intersect([
          ChangeActionSchema,
          v.pipe(v.any(), v.description('The action to take for a core network.')),
        ]),
        Identifier: v.intersect([
          ConstrainedStringSchema,
          v.pipe(v.any(), v.description('The resource identifier.')),
        ]),
        PreviousValues: v.intersect([
          CoreNetworkChangeValuesSchema,
          v.pipe(v.any(), v.description('The previous values for a core network.')),
        ]),
        NewValues: v.intersect([
          CoreNetworkChangeValuesSchema,
          v.pipe(v.any(), v.description('The new value for a core network')),
        ]),
        IdentifierPath: v.intersect([
          ConstrainedStringSchema,
          v.pipe(
            v.any(),
            v.description(
              'Uniquely identifies the path for a change within the changeset. For example, the <code>IdentifierPath</code> for a core network segment change might be <code>"CORE_NETWORK_SEGMENT/us-east-1/devsegment"</code>.',
            ),
          ),
        ]),
      }),
    ),
    v.description('Details describing a core network change.'),
  ),
  v.metadata({ ref: 'CoreNetworkChange' }),
)

export type CoreNetworkChange = v.InferOutput<typeof CoreNetworkChangeSchema>

export const CoreNetworkChangeListSchema = v.pipe(
  v.array(CoreNetworkChangeSchema),
  v.metadata({ ref: 'CoreNetworkChangeList' }),
)

export type CoreNetworkChangeList = v.InferOutput<typeof CoreNetworkChangeListSchema>

export const GetCoreNetworkChangeSetResponseSchema = v.pipe(
  v.partial(
    v.object({
      CoreNetworkChanges: v.intersect([
        CoreNetworkChangeListSchema,
        v.pipe(v.any(), v.description('Describes a core network changes.')),
      ]),
      NextToken: v.intersect([
        NextTokenSchema,
        v.pipe(v.any(), v.description('The token for the next page of results.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'GetCoreNetworkChangeSetResponse' }),
)

export type GetCoreNetworkChangeSetResponse = v.InferOutput<
  typeof GetCoreNetworkChangeSetResponseSchema
>

export const GetCoreNetworkPolicyResponseSchema = v.pipe(
  v.partial(
    v.object({
      CoreNetworkPolicy: v.intersect([
        CoreNetworkPolicySchema,
        v.pipe(v.any(), v.description('The details about a core network policy.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'GetCoreNetworkPolicyResponse' }),
)

export type GetCoreNetworkPolicyResponse = v.InferOutput<typeof GetCoreNetworkPolicyResponseSchema>

export const CustomerGatewayAssociationListSchema = v.pipe(
  v.array(CustomerGatewayAssociationSchema),
  v.metadata({ ref: 'CustomerGatewayAssociationList' }),
)

export type CustomerGatewayAssociationList = v.InferOutput<
  typeof CustomerGatewayAssociationListSchema
>

export const GetCustomerGatewayAssociationsResponseSchema = v.pipe(
  v.partial(
    v.object({
      CustomerGatewayAssociations: v.intersect([
        CustomerGatewayAssociationListSchema,
        v.pipe(v.any(), v.description('The customer gateway associations.')),
      ]),
      NextToken: v.intersect([
        NextTokenSchema,
        v.pipe(v.any(), v.description('The token for the next page of results.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'GetCustomerGatewayAssociationsResponse' }),
)

export type GetCustomerGatewayAssociationsResponse = v.InferOutput<
  typeof GetCustomerGatewayAssociationsResponseSchema
>

export const DeviceListSchema = v.pipe(v.array(DeviceSchema), v.metadata({ ref: 'DeviceList' }))

export type DeviceList = v.InferOutput<typeof DeviceListSchema>

export const GetDevicesResponseSchema = v.pipe(
  v.partial(
    v.object({
      Devices: v.intersect([DeviceListSchema, v.pipe(v.any(), v.description('The devices.'))]),
      NextToken: v.intersect([
        NextTokenSchema,
        v.pipe(v.any(), v.description('The token for the next page of results.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'GetDevicesResponse' }),
)

export type GetDevicesResponse = v.InferOutput<typeof GetDevicesResponseSchema>

export const LinkAssociationListSchema = v.pipe(
  v.array(LinkAssociationSchema),
  v.metadata({ ref: 'LinkAssociationList' }),
)

export type LinkAssociationList = v.InferOutput<typeof LinkAssociationListSchema>

export const GetLinkAssociationsResponseSchema = v.pipe(
  v.partial(
    v.object({
      LinkAssociations: v.intersect([
        LinkAssociationListSchema,
        v.pipe(v.any(), v.description('The link associations.')),
      ]),
      NextToken: v.intersect([
        NextTokenSchema,
        v.pipe(v.any(), v.description('The token for the next page of results.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'GetLinkAssociationsResponse' }),
)

export type GetLinkAssociationsResponse = v.InferOutput<typeof GetLinkAssociationsResponseSchema>

export const LinkListSchema = v.pipe(v.array(LinkSchema), v.metadata({ ref: 'LinkList' }))

export type LinkList = v.InferOutput<typeof LinkListSchema>

export const GetLinksResponseSchema = v.pipe(
  v.partial(
    v.object({
      Links: v.intersect([LinkListSchema, v.pipe(v.any(), v.description('The links.'))]),
      NextToken: v.intersect([
        NextTokenSchema,
        v.pipe(v.any(), v.description('The token for the next page of results.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'GetLinksResponse' }),
)

export type GetLinksResponse = v.InferOutput<typeof GetLinksResponseSchema>

export const NetworkResourceCountSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        ResourceType: v.intersect([
          ConstrainedStringSchema,
          v.pipe(v.any(), v.description('The resource type.')),
        ]),
        Count: v.intersect([IntegerSchema, v.pipe(v.any(), v.description('The resource count.'))]),
      }),
    ),
    v.description('Describes a resource count.'),
  ),
  v.metadata({ ref: 'NetworkResourceCount' }),
)

export type NetworkResourceCount = v.InferOutput<typeof NetworkResourceCountSchema>

export const NetworkResourceCountListSchema = v.pipe(
  v.array(NetworkResourceCountSchema),
  v.metadata({ ref: 'NetworkResourceCountList' }),
)

export type NetworkResourceCountList = v.InferOutput<typeof NetworkResourceCountListSchema>

export const GetNetworkResourceCountsResponseSchema = v.pipe(
  v.partial(
    v.object({
      NetworkResourceCounts: v.intersect([
        NetworkResourceCountListSchema,
        v.pipe(v.any(), v.description('The count of resources.')),
      ]),
      NextToken: v.intersect([
        NextTokenSchema,
        v.pipe(v.any(), v.description('The token for the next page of results.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'GetNetworkResourceCountsResponse' }),
)

export type GetNetworkResourceCountsResponse = v.InferOutput<
  typeof GetNetworkResourceCountsResponseSchema
>

export const RelationshipSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        From: v.intersect([
          ConstrainedStringSchema,
          v.pipe(v.any(), v.description('The ARN of the resource.')),
        ]),
        To: v.intersect([
          ConstrainedStringSchema,
          v.pipe(v.any(), v.description('The ARN of the resource.')),
        ]),
      }),
    ),
    v.description('Describes a resource relationship.'),
  ),
  v.metadata({ ref: 'Relationship' }),
)

export type Relationship = v.InferOutput<typeof RelationshipSchema>

export const RelationshipListSchema = v.pipe(
  v.array(RelationshipSchema),
  v.metadata({ ref: 'RelationshipList' }),
)

export type RelationshipList = v.InferOutput<typeof RelationshipListSchema>

export const GetNetworkResourceRelationshipsResponseSchema = v.pipe(
  v.partial(
    v.object({
      Relationships: v.intersect([
        RelationshipListSchema,
        v.pipe(v.any(), v.description('The resource relationships.')),
      ]),
      NextToken: v.intersect([
        NextTokenSchema,
        v.pipe(v.any(), v.description('The token for the next page of results.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'GetNetworkResourceRelationshipsResponse' }),
)

export type GetNetworkResourceRelationshipsResponse = v.InferOutput<
  typeof GetNetworkResourceRelationshipsResponseSchema
>

export const NetworkResourceMetadataMapSchema = v.pipe(
  v.record(v.string(), ConstrainedStringSchema),
  v.metadata({ ref: 'NetworkResourceMetadataMap' }),
)

export type NetworkResourceMetadataMap = v.InferOutput<typeof NetworkResourceMetadataMapSchema>

export const NetworkResourceSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        RegisteredGatewayArn: v.intersect([
          ResourceArnSchema,
          v.pipe(v.any(), v.description('The ARN of the gateway.')),
        ]),
        CoreNetworkId: v.intersect([
          CoreNetworkIdSchema,
          v.pipe(v.any(), v.description('The ID of a core network.')),
        ]),
        AwsRegion: v.intersect([
          ExternalRegionCodeSchema,
          v.pipe(v.any(), v.description('The Amazon Web Services Region.')),
        ]),
        AccountId: v.intersect([
          AWSAccountIdSchema,
          v.pipe(v.any(), v.description('The Amazon Web Services account ID.')),
        ]),
        ResourceType: v.intersect([
          ConstrainedStringSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The resource type.</p> <p>The following are the supported resource types for Direct Connect:</p> <ul> <li> <p> <code>dxcon</code> </p> </li> <li> <p> <code>dx-gateway</code> </p> </li> <li> <p> <code>dx-vif</code> </p> </li> </ul> <p>The following are the supported resource types for Network Manager:</p> <ul> <li> <p> <code>connection</code> </p> </li> <li> <p> <code>device</code> </p> </li> <li> <p> <code>link</code> </p> </li> <li> <p> <code>site</code> </p> </li> </ul> <p>The following are the supported resource types for Amazon VPC:</p> <ul> <li> <p> <code>customer-gateway</code> </p> </li> <li> <p> <code>transit-gateway</code> </p> </li> <li> <p> <code>transit-gateway-attachment</code> </p> </li> <li> <p> <code>transit-gateway-connect-peer</code> </p> </li> <li> <p> <code>transit-gateway-route-table</code> </p> </li> <li> <p> <code>vpn-connection</code> </p> </li> </ul>',
            ),
          ),
        ]),
        ResourceId: v.intersect([
          ConstrainedStringSchema,
          v.pipe(v.any(), v.description('The ID of the resource.')),
        ]),
        ResourceArn: v.intersect([
          ResourceArnSchema,
          v.pipe(v.any(), v.description('The ARN of the resource.')),
        ]),
        Definition: v.intersect([
          ConstrainedStringSchema,
          v.pipe(
            v.any(),
            v.description(
              'Information about the resource, in JSON format. Network Manager gets this information by describing the resource using its Describe API call.',
            ),
          ),
        ]),
        DefinitionTimestamp: v.intersect([
          DateTimeSchema,
          v.pipe(v.any(), v.description('The time that the resource definition was retrieved.')),
        ]),
        Tags: v.intersect([TagListSchema, v.pipe(v.any(), v.description('The tags.'))]),
        Metadata: v.intersect([
          NetworkResourceMetadataMapSchema,
          v.pipe(v.any(), v.description('The resource metadata.')),
        ]),
      }),
    ),
    v.description('Describes a network resource.'),
  ),
  v.metadata({ ref: 'NetworkResource' }),
)

export type NetworkResource = v.InferOutput<typeof NetworkResourceSchema>

export const NetworkResourceListSchema = v.pipe(
  v.array(NetworkResourceSchema),
  v.metadata({ ref: 'NetworkResourceList' }),
)

export type NetworkResourceList = v.InferOutput<typeof NetworkResourceListSchema>

export const GetNetworkResourcesResponseSchema = v.pipe(
  v.partial(
    v.object({
      NetworkResources: v.intersect([
        NetworkResourceListSchema,
        v.pipe(v.any(), v.description('The network resources.')),
      ]),
      NextToken: v.intersect([
        NextTokenSchema,
        v.pipe(v.any(), v.description('The token for the next page of results.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'GetNetworkResourcesResponse' }),
)

export type GetNetworkResourcesResponse = v.InferOutput<typeof GetNetworkResourcesResponseSchema>

export const CoreNetworkSegmentEdgeIdentifierSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        CoreNetworkId: v.intersect([
          CoreNetworkIdSchema,
          v.pipe(v.any(), v.description('The ID of a core network.')),
        ]),
        SegmentName: v.intersect([
          ConstrainedStringSchema,
          v.pipe(v.any(), v.description('The name of the segment edge.')),
        ]),
        EdgeLocation: v.intersect([
          ExternalRegionCodeSchema,
          v.pipe(v.any(), v.description('The Region where the segment edge is located.')),
        ]),
      }),
    ),
    v.description('Returns details about a core network edge.'),
  ),
  v.metadata({ ref: 'CoreNetworkSegmentEdgeIdentifier' }),
)

export type CoreNetworkSegmentEdgeIdentifier = v.InferOutput<
  typeof CoreNetworkSegmentEdgeIdentifierSchema
>

export const RouteTableTypeSchema = v.pipe(
  v.picklist(['TRANSIT_GATEWAY_ROUTE_TABLE', 'CORE_NETWORK_SEGMENT']),
  v.metadata({ ref: 'RouteTableType' }),
)

export type RouteTableType = v.InferOutput<typeof RouteTableTypeSchema>

export const TransitGatewayAttachmentIdSchema = v.pipe(
  v.pipe(v.string(), v.regex(/[\s\S]*/), v.minCodePoints(0), v.maxCodePoints(50)),
  v.metadata({ ref: 'TransitGatewayAttachmentId' }),
)

export type TransitGatewayAttachmentId = v.InferOutput<typeof TransitGatewayAttachmentIdSchema>

export const NetworkRouteDestinationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        CoreNetworkAttachmentId: v.intersect([
          AttachmentIdSchema,
          v.pipe(v.any(), v.description('The ID of a core network attachment.')),
        ]),
        TransitGatewayAttachmentId: v.intersect([
          TransitGatewayAttachmentIdSchema,
          v.pipe(v.any(), v.description('The ID of the transit gateway attachment.')),
        ]),
        SegmentName: v.intersect([
          ConstrainedStringSchema,
          v.pipe(v.any(), v.description('The name of the segment.')),
        ]),
        EdgeLocation: v.intersect([
          ExternalRegionCodeSchema,
          v.pipe(v.any(), v.description('The edge location for the network destination.')),
        ]),
        ResourceType: v.intersect([
          ConstrainedStringSchema,
          v.pipe(v.any(), v.description('The resource type.')),
        ]),
        ResourceId: v.intersect([
          ConstrainedStringSchema,
          v.pipe(v.any(), v.description('The ID of the resource.')),
        ]),
      }),
    ),
    v.description('Describes the destination of a network route.'),
  ),
  v.metadata({ ref: 'NetworkRouteDestination' }),
)

export type NetworkRouteDestination = v.InferOutput<typeof NetworkRouteDestinationSchema>

export const NetworkRouteDestinationListSchema = v.pipe(
  v.array(NetworkRouteDestinationSchema),
  v.metadata({ ref: 'NetworkRouteDestinationList' }),
)

export type NetworkRouteDestinationList = v.InferOutput<typeof NetworkRouteDestinationListSchema>

export const RouteStateSchema = v.pipe(
  v.picklist(['ACTIVE', 'BLACKHOLE']),
  v.metadata({ ref: 'RouteState' }),
)

export type RouteState = v.InferOutput<typeof RouteStateSchema>

export const RouteTypeSchema = v.pipe(
  v.picklist(['PROPAGATED', 'STATIC']),
  v.metadata({ ref: 'RouteType' }),
)

export type RouteType = v.InferOutput<typeof RouteTypeSchema>

export const NetworkRouteSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        DestinationCidrBlock: v.intersect([
          ConstrainedStringSchema,
          v.pipe(
            v.any(),
            v.description('A unique identifier for the route, such as a CIDR block.'),
          ),
        ]),
        Destinations: v.intersect([
          NetworkRouteDestinationListSchema,
          v.pipe(v.any(), v.description('The destinations.')),
        ]),
        PrefixListId: v.intersect([
          ConstrainedStringSchema,
          v.pipe(v.any(), v.description('The ID of the prefix list.')),
        ]),
        State: v.intersect([
          RouteStateSchema,
          v.pipe(
            v.any(),
            v.description(
              'The route state. The possible values are <code>active</code> and <code>blackhole</code>.',
            ),
          ),
        ]),
        Type: v.intersect([
          RouteTypeSchema,
          v.pipe(
            v.any(),
            v.description(
              'The route type. The possible values are <code>propagated</code> and <code>static</code>.',
            ),
          ),
        ]),
      }),
    ),
    v.description('Describes a network route.'),
  ),
  v.metadata({ ref: 'NetworkRoute' }),
)

export type NetworkRoute = v.InferOutput<typeof NetworkRouteSchema>

export const NetworkRouteListSchema = v.pipe(
  v.array(NetworkRouteSchema),
  v.metadata({ ref: 'NetworkRouteList' }),
)

export type NetworkRouteList = v.InferOutput<typeof NetworkRouteListSchema>

export const GetNetworkRoutesResponseSchema = v.pipe(
  v.partial(
    v.object({
      RouteTableArn: v.intersect([
        ResourceArnSchema,
        v.pipe(v.any(), v.description('The ARN of the route table.')),
      ]),
      CoreNetworkSegmentEdge: v.intersect([
        CoreNetworkSegmentEdgeIdentifierSchema,
        v.pipe(v.any(), v.description('Describes a core network segment edge.')),
      ]),
      RouteTableType: v.intersect([
        RouteTableTypeSchema,
        v.pipe(v.any(), v.description('The route table type.')),
      ]),
      RouteTableTimestamp: v.intersect([
        DateTimeSchema,
        v.pipe(v.any(), v.description('The route table creation time.')),
      ]),
      NetworkRoutes: v.intersect([
        NetworkRouteListSchema,
        v.pipe(v.any(), v.description('The network routes.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'GetNetworkRoutesResponse' }),
)

export type GetNetworkRoutesResponse = v.InferOutput<typeof GetNetworkRoutesResponseSchema>

export const FilterValueSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^[0-9a-zA-Z\*\.\\/\?-]*$/), v.maxCodePoints(255)),
  v.metadata({ ref: 'FilterValue' }),
)

export type FilterValue = v.InferOutput<typeof FilterValueSchema>

export const FilterValuesSchema = v.pipe(
  v.array(FilterValueSchema),
  v.metadata({ ref: 'FilterValues' }),
)

export type FilterValues = v.InferOutput<typeof FilterValuesSchema>

export const ConnectionTypeSchema = v.pipe(
  v.picklist(['BGP', 'IPSEC']),
  v.metadata({ ref: 'ConnectionType' }),
)

export type ConnectionType = v.InferOutput<typeof ConnectionTypeSchema>

export const ConnectionStatusSchema = v.pipe(
  v.picklist(['UP', 'DOWN']),
  v.metadata({ ref: 'ConnectionStatus' }),
)

export type ConnectionStatus = v.InferOutput<typeof ConnectionStatusSchema>

export const ConnectionHealthSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Type: v.intersect([
          ConnectionTypeSchema,
          v.pipe(v.any(), v.description('The connection type.')),
        ]),
        Status: v.intersect([
          ConnectionStatusSchema,
          v.pipe(v.any(), v.description('The connection status.')),
        ]),
        Timestamp: v.intersect([
          DateTimeSchema,
          v.pipe(v.any(), v.description('The time the status was last updated.')),
        ]),
      }),
    ),
    v.description('Describes connection health.'),
  ),
  v.metadata({ ref: 'ConnectionHealth' }),
)

export type ConnectionHealth = v.InferOutput<typeof ConnectionHealthSchema>

export const NetworkTelemetrySchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        RegisteredGatewayArn: v.intersect([
          ResourceArnSchema,
          v.pipe(v.any(), v.description('The ARN of the gateway.')),
        ]),
        CoreNetworkId: v.intersect([
          CoreNetworkIdSchema,
          v.pipe(v.any(), v.description('The ID of a core network.')),
        ]),
        AwsRegion: v.intersect([
          ExternalRegionCodeSchema,
          v.pipe(v.any(), v.description('The Amazon Web Services Region.')),
        ]),
        AccountId: v.intersect([
          AWSAccountIdSchema,
          v.pipe(v.any(), v.description('The Amazon Web Services account ID.')),
        ]),
        ResourceType: v.intersect([
          ConstrainedStringSchema,
          v.pipe(v.any(), v.description('The resource type.')),
        ]),
        ResourceId: v.intersect([
          ConstrainedStringSchema,
          v.pipe(v.any(), v.description('The ID of the resource.')),
        ]),
        ResourceArn: v.intersect([
          ResourceArnSchema,
          v.pipe(v.any(), v.description('The ARN of the resource.')),
        ]),
        Address: v.intersect([
          ConstrainedStringSchema,
          v.pipe(v.any(), v.description('The address.')),
        ]),
        Health: v.intersect([
          ConnectionHealthSchema,
          v.pipe(v.any(), v.description('The connection health.')),
        ]),
      }),
    ),
    v.description('Describes the telemetry information for a resource.'),
  ),
  v.metadata({ ref: 'NetworkTelemetry' }),
)

export type NetworkTelemetry = v.InferOutput<typeof NetworkTelemetrySchema>

export const NetworkTelemetryListSchema = v.pipe(
  v.array(NetworkTelemetrySchema),
  v.metadata({ ref: 'NetworkTelemetryList' }),
)

export type NetworkTelemetryList = v.InferOutput<typeof NetworkTelemetryListSchema>

export const GetNetworkTelemetryResponseSchema = v.pipe(
  v.partial(
    v.object({
      NetworkTelemetry: v.intersect([
        NetworkTelemetryListSchema,
        v.pipe(v.any(), v.description('The network telemetry.')),
      ]),
      NextToken: v.intersect([
        NextTokenSchema,
        v.pipe(v.any(), v.description('The token for the next page of results.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'GetNetworkTelemetryResponse' }),
)

export type GetNetworkTelemetryResponse = v.InferOutput<typeof GetNetworkTelemetryResponseSchema>

export const ResourcePolicyDocumentSchema = v.pipe(
  v.pipe(v.string(), v.regex(/[\s\S]*/), v.minCodePoints(0), v.maxCodePoints(10000000)),
  v.metadata({ ref: 'ResourcePolicyDocument' }),
)

export type ResourcePolicyDocument = v.InferOutput<typeof ResourcePolicyDocumentSchema>

export const GetResourcePolicyResponseSchema = v.pipe(
  v.partial(
    v.object({
      PolicyDocument: v.intersect([
        ResourcePolicyDocumentSchema,
        v.pipe(v.any(), v.description('The resource policy document.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'GetResourcePolicyResponse' }),
)

export type GetResourcePolicyResponse = v.InferOutput<typeof GetResourcePolicyResponseSchema>

export const RouteAnalysisStatusSchema = v.pipe(
  v.picklist(['RUNNING', 'COMPLETED', 'FAILED']),
  v.metadata({ ref: 'RouteAnalysisStatus' }),
)

export type RouteAnalysisStatus = v.InferOutput<typeof RouteAnalysisStatusSchema>

export const TransitGatewayAttachmentArnSchema = v.pipe(
  v.pipe(v.string(), v.regex(/[\s\S]*/), v.minCodePoints(0), v.maxCodePoints(500)),
  v.metadata({ ref: 'TransitGatewayAttachmentArn' }),
)

export type TransitGatewayAttachmentArn = v.InferOutput<typeof TransitGatewayAttachmentArnSchema>

export const RouteAnalysisEndpointOptionsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        TransitGatewayAttachmentArn: v.intersect([
          TransitGatewayAttachmentArnSchema,
          v.pipe(v.any(), v.description('The ARN of the transit gateway attachment.')),
        ]),
        TransitGatewayArn: v.intersect([
          TransitGatewayArnSchema,
          v.pipe(v.any(), v.description('The ARN of the transit gateway.')),
        ]),
        IpAddress: v.intersect([
          IPAddressSchema,
          v.pipe(v.any(), v.description('The IP address.')),
        ]),
      }),
    ),
    v.description('Describes a source or a destination.'),
  ),
  v.metadata({ ref: 'RouteAnalysisEndpointOptions' }),
)

export type RouteAnalysisEndpointOptions = v.InferOutput<typeof RouteAnalysisEndpointOptionsSchema>

export const RouteAnalysisCompletionResultCodeSchema = v.pipe(
  v.picklist(['CONNECTED', 'NOT_CONNECTED']),
  v.metadata({ ref: 'RouteAnalysisCompletionResultCode' }),
)

export type RouteAnalysisCompletionResultCode = v.InferOutput<
  typeof RouteAnalysisCompletionResultCodeSchema
>

export const RouteAnalysisCompletionReasonCodeSchema = v.pipe(
  v.picklist([
    'TRANSIT_GATEWAY_ATTACHMENT_NOT_FOUND',
    'TRANSIT_GATEWAY_ATTACHMENT_NOT_IN_TRANSIT_GATEWAY',
    'CYCLIC_PATH_DETECTED',
    'TRANSIT_GATEWAY_ATTACHMENT_STABLE_ROUTE_TABLE_NOT_FOUND',
    'ROUTE_NOT_FOUND',
    'BLACKHOLE_ROUTE_FOR_DESTINATION_FOUND',
    'INACTIVE_ROUTE_FOR_DESTINATION_FOUND',
    'TRANSIT_GATEWAY_ATTACHMENT_ATTACH_ARN_NO_MATCH',
    'MAX_HOPS_EXCEEDED',
    'POSSIBLE_MIDDLEBOX',
    'NO_DESTINATION_ARN_PROVIDED',
  ]),
  v.metadata({ ref: 'RouteAnalysisCompletionReasonCode' }),
)

export type RouteAnalysisCompletionReasonCode = v.InferOutput<
  typeof RouteAnalysisCompletionReasonCodeSchema
>

export const ReasonContextValueSchema = v.pipe(
  v.pipe(v.string(), v.regex(/[\s\S]*/), v.minCodePoints(0), v.maxCodePoints(10000000)),
  v.metadata({ ref: 'ReasonContextValue' }),
)

export type ReasonContextValue = v.InferOutput<typeof ReasonContextValueSchema>

export const ReasonContextMapSchema = v.pipe(
  v.record(v.string(), ReasonContextValueSchema),
  v.metadata({ ref: 'ReasonContextMap' }),
)

export type ReasonContextMap = v.InferOutput<typeof ReasonContextMapSchema>

export const RouteAnalysisCompletionSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        ResultCode: v.intersect([
          RouteAnalysisCompletionResultCodeSchema,
          v.pipe(
            v.any(),
            v.description(
              'The result of the analysis. If the status is <code>NOT_CONNECTED</code>, check the reason code.',
            ),
          ),
        ]),
        ReasonCode: v.intersect([
          RouteAnalysisCompletionReasonCodeSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The reason code. Available only if a connection is not found.</p> <ul> <li> <p> <code>BLACKHOLE_ROUTE_FOR_DESTINATION_FOUND</code> - Found a black hole route with the destination CIDR block.</p> </li> <li> <p> <code>CYCLIC_PATH_DETECTED</code> - Found the same resource multiple times while traversing the path.</p> </li> <li> <p> <code>INACTIVE_ROUTE_FOR_DESTINATION_FOUND</code> - Found an inactive route with the destination CIDR block.</p> </li> <li> <p> <code>MAX_HOPS_EXCEEDED</code> - Analysis exceeded 64 hops without finding the destination.</p> </li> <li> <p> <code>ROUTE_NOT_FOUND</code> - Cannot find a route table with the destination CIDR block.</p> </li> <li> <p> <code>TGW_ATTACH_ARN_NO_MATCH</code> - Found an attachment, but not with the correct destination ARN.</p> </li> <li> <p> <code>TGW_ATTACH_NOT_FOUND</code> - Cannot find an attachment.</p> </li> <li> <p> <code>TGW_ATTACH_NOT_IN_TGW</code> - Found an attachment, but not to the correct transit gateway.</p> </li> <li> <p> <code>TGW_ATTACH_STABLE_ROUTE_TABLE_NOT_FOUND</code> - The state of the route table association is not associated.</p> </li> </ul>',
            ),
          ),
        ]),
        ReasonContext: v.intersect([
          ReasonContextMapSchema,
          v.pipe(
            v.any(),
            v.description(
              'Additional information about the path. Available only if a connection is not found.',
            ),
          ),
        ]),
      }),
    ),
    v.description('Describes the status of an analysis at completion.'),
  ),
  v.metadata({ ref: 'RouteAnalysisCompletion' }),
)

export type RouteAnalysisCompletion = v.InferOutput<typeof RouteAnalysisCompletionSchema>

export const NetworkResourceSummarySchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        RegisteredGatewayArn: v.intersect([
          ResourceArnSchema,
          v.pipe(v.any(), v.description('The ARN of the gateway.')),
        ]),
        ResourceArn: v.intersect([
          ResourceArnSchema,
          v.pipe(v.any(), v.description('The ARN of the resource.')),
        ]),
        ResourceType: v.intersect([
          ConstrainedStringSchema,
          v.pipe(v.any(), v.description('The resource type.')),
        ]),
        Definition: v.intersect([
          ConstrainedStringSchema,
          v.pipe(
            v.any(),
            v.description(
              'Information about the resource, in JSON format. Network Manager gets this information by describing the resource using its Describe API call.',
            ),
          ),
        ]),
        NameTag: v.intersect([
          ConstrainedStringSchema,
          v.pipe(v.any(), v.description('The value for the Name tag.')),
        ]),
        IsMiddlebox: v.intersect([
          BooleanSchema,
          v.pipe(v.any(), v.description('Indicates whether this is a middlebox appliance.')),
        ]),
      }),
    ),
    v.description('Describes a network resource.'),
  ),
  v.metadata({ ref: 'NetworkResourceSummary' }),
)

export type NetworkResourceSummary = v.InferOutput<typeof NetworkResourceSummarySchema>

export const PathComponentSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Sequence: v.intersect([
          IntegerSchema,
          v.pipe(v.any(), v.description('The sequence number in the path. The destination is 0.')),
        ]),
        Resource: v.intersect([
          NetworkResourceSummarySchema,
          v.pipe(v.any(), v.description('The resource.')),
        ]),
        DestinationCidrBlock: v.intersect([
          ConstrainedStringSchema,
          v.pipe(v.any(), v.description('The destination CIDR block in the route table.')),
        ]),
      }),
    ),
    v.description('Describes a path component.'),
  ),
  v.metadata({ ref: 'PathComponent' }),
)

export type PathComponent = v.InferOutput<typeof PathComponentSchema>

export const PathComponentListSchema = v.pipe(
  v.array(PathComponentSchema),
  v.metadata({ ref: 'PathComponentList' }),
)

export type PathComponentList = v.InferOutput<typeof PathComponentListSchema>

export const RouteAnalysisPathSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        CompletionStatus: v.intersect([
          RouteAnalysisCompletionSchema,
          v.pipe(v.any(), v.description('The status of the analysis at completion.')),
        ]),
        Path: v.intersect([
          PathComponentListSchema,
          v.pipe(v.any(), v.description('The route analysis path.')),
        ]),
      }),
    ),
    v.description('Describes a route analysis path.'),
  ),
  v.metadata({ ref: 'RouteAnalysisPath' }),
)

export type RouteAnalysisPath = v.InferOutput<typeof RouteAnalysisPathSchema>

export const RouteAnalysisSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        GlobalNetworkId: v.intersect([
          GlobalNetworkIdSchema,
          v.pipe(v.any(), v.description('The ID of the global network.')),
        ]),
        OwnerAccountId: v.intersect([
          AWSAccountIdSchema,
          v.pipe(
            v.any(),
            v.description('The ID of the AWS account that created the route analysis.'),
          ),
        ]),
        RouteAnalysisId: v.intersect([
          ConstrainedStringSchema,
          v.pipe(v.any(), v.description('The ID of the route analysis.')),
        ]),
        StartTimestamp: v.intersect([
          DateTimeSchema,
          v.pipe(v.any(), v.description('The time that the analysis started.')),
        ]),
        Status: v.intersect([
          RouteAnalysisStatusSchema,
          v.pipe(v.any(), v.description('The status of the route analysis.')),
        ]),
        Source: v.intersect([
          RouteAnalysisEndpointOptionsSchema,
          v.pipe(v.any(), v.description('The source.')),
        ]),
        Destination: v.intersect([
          RouteAnalysisEndpointOptionsSchema,
          v.pipe(v.any(), v.description('The destination.')),
        ]),
        IncludeReturnPath: v.intersect([
          BooleanSchema,
          v.pipe(
            v.any(),
            v.description(
              'Indicates whether to analyze the return path. The return path is not analyzed if the forward path analysis does not succeed.',
            ),
          ),
        ]),
        UseMiddleboxes: v.intersect([
          BooleanSchema,
          v.pipe(
            v.any(),
            v.description(
              'Indicates whether to include the location of middlebox appliances in the route analysis.',
            ),
          ),
        ]),
        ForwardPath: v.intersect([
          RouteAnalysisPathSchema,
          v.pipe(v.any(), v.description('The forward path.')),
        ]),
        ReturnPath: v.intersect([
          RouteAnalysisPathSchema,
          v.pipe(v.any(), v.description('The return path.')),
        ]),
      }),
    ),
    v.description('Describes a route analysis.'),
  ),
  v.metadata({ ref: 'RouteAnalysis' }),
)

export type RouteAnalysis = v.InferOutput<typeof RouteAnalysisSchema>

export const GetRouteAnalysisResponseSchema = v.pipe(
  v.partial(
    v.object({
      RouteAnalysis: v.intersect([
        RouteAnalysisSchema,
        v.pipe(v.any(), v.description('The route analysis.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'GetRouteAnalysisResponse' }),
)

export type GetRouteAnalysisResponse = v.InferOutput<typeof GetRouteAnalysisResponseSchema>

export const GetSiteToSiteVpnAttachmentResponseSchema = v.pipe(
  v.partial(
    v.object({
      SiteToSiteVpnAttachment: v.intersect([
        SiteToSiteVpnAttachmentSchema,
        v.pipe(v.any(), v.description('Describes the site-to-site attachment.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'GetSiteToSiteVpnAttachmentResponse' }),
)

export type GetSiteToSiteVpnAttachmentResponse = v.InferOutput<
  typeof GetSiteToSiteVpnAttachmentResponseSchema
>

export const SiteListSchema = v.pipe(v.array(SiteSchema), v.metadata({ ref: 'SiteList' }))

export type SiteList = v.InferOutput<typeof SiteListSchema>

export const GetSitesResponseSchema = v.pipe(
  v.partial(
    v.object({
      Sites: v.intersect([SiteListSchema, v.pipe(v.any(), v.description('The sites.'))]),
      NextToken: v.intersect([
        NextTokenSchema,
        v.pipe(v.any(), v.description('The token for the next page of results.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'GetSitesResponse' }),
)

export type GetSitesResponse = v.InferOutput<typeof GetSitesResponseSchema>

export const TransitGatewayConnectPeerAssociationListSchema = v.pipe(
  v.array(TransitGatewayConnectPeerAssociationSchema),
  v.metadata({ ref: 'TransitGatewayConnectPeerAssociationList' }),
)

export type TransitGatewayConnectPeerAssociationList = v.InferOutput<
  typeof TransitGatewayConnectPeerAssociationListSchema
>

export const GetTransitGatewayConnectPeerAssociationsResponseSchema = v.pipe(
  v.partial(
    v.object({
      TransitGatewayConnectPeerAssociations: v.intersect([
        TransitGatewayConnectPeerAssociationListSchema,
        v.pipe(
          v.any(),
          v.description('Information about the transit gateway Connect peer associations.'),
        ),
      ]),
      NextToken: v.intersect([
        NextTokenSchema,
        v.pipe(v.any(), v.description('The token to use for the next page of results.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'GetTransitGatewayConnectPeerAssociationsResponse' }),
)

export type GetTransitGatewayConnectPeerAssociationsResponse = v.InferOutput<
  typeof GetTransitGatewayConnectPeerAssociationsResponseSchema
>

export const GetTransitGatewayPeeringResponseSchema = v.pipe(
  v.partial(
    v.object({
      TransitGatewayPeering: v.intersect([
        TransitGatewayPeeringSchema,
        v.pipe(v.any(), v.description('Returns information about a transit gateway peering. ')),
      ]),
    }),
  ),
  v.metadata({ ref: 'GetTransitGatewayPeeringResponse' }),
)

export type GetTransitGatewayPeeringResponse = v.InferOutput<
  typeof GetTransitGatewayPeeringResponseSchema
>

export const TransitGatewayRegistrationListSchema = v.pipe(
  v.array(TransitGatewayRegistrationSchema),
  v.metadata({ ref: 'TransitGatewayRegistrationList' }),
)

export type TransitGatewayRegistrationList = v.InferOutput<
  typeof TransitGatewayRegistrationListSchema
>

export const GetTransitGatewayRegistrationsResponseSchema = v.pipe(
  v.partial(
    v.object({
      TransitGatewayRegistrations: v.intersect([
        TransitGatewayRegistrationListSchema,
        v.pipe(v.any(), v.description('The transit gateway registrations.')),
      ]),
      NextToken: v.intersect([
        NextTokenSchema,
        v.pipe(v.any(), v.description('The token for the next page of results.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'GetTransitGatewayRegistrationsResponse' }),
)

export type GetTransitGatewayRegistrationsResponse = v.InferOutput<
  typeof GetTransitGatewayRegistrationsResponseSchema
>

export const GetTransitGatewayRouteTableAttachmentResponseSchema = v.pipe(
  v.partial(
    v.object({
      TransitGatewayRouteTableAttachment: v.intersect([
        TransitGatewayRouteTableAttachmentSchema,
        v.pipe(
          v.any(),
          v.description('Returns information about the transit gateway route table attachment.'),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'GetTransitGatewayRouteTableAttachmentResponse' }),
)

export type GetTransitGatewayRouteTableAttachmentResponse = v.InferOutput<
  typeof GetTransitGatewayRouteTableAttachmentResponseSchema
>

export const GetVpcAttachmentResponseSchema = v.pipe(
  v.partial(
    v.object({
      VpcAttachment: v.intersect([
        VpcAttachmentSchema,
        v.pipe(v.any(), v.description('Returns details about a VPC attachment.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'GetVpcAttachmentResponse' }),
)

export type GetVpcAttachmentResponse = v.InferOutput<typeof GetVpcAttachmentResponseSchema>

export const AttachmentListSchema = v.pipe(
  v.array(AttachmentSchema),
  v.metadata({ ref: 'AttachmentList' }),
)

export type AttachmentList = v.InferOutput<typeof AttachmentListSchema>

export const ListAttachmentsResponseSchema = v.pipe(
  v.partial(
    v.object({
      Attachments: v.intersect([
        AttachmentListSchema,
        v.pipe(v.any(), v.description('Describes the list of attachments.')),
      ]),
      NextToken: v.intersect([
        NextTokenSchema,
        v.pipe(v.any(), v.description('The token for the next page of results.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListAttachmentsResponse' }),
)

export type ListAttachmentsResponse = v.InferOutput<typeof ListAttachmentsResponseSchema>

export const ConnectPeerSummarySchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        CoreNetworkId: v.intersect([
          CoreNetworkIdSchema,
          v.pipe(v.any(), v.description('The ID of a core network.')),
        ]),
        ConnectAttachmentId: v.intersect([
          AttachmentIdSchema,
          v.pipe(v.any(), v.description('The ID of a Connect peer attachment.')),
        ]),
        ConnectPeerId: v.intersect([
          ConnectPeerIdSchema,
          v.pipe(v.any(), v.description('The ID of a Connect peer.')),
        ]),
        EdgeLocation: v.intersect([
          ExternalRegionCodeSchema,
          v.pipe(v.any(), v.description('The Region where the edge is located.')),
        ]),
        ConnectPeerState: v.intersect([
          ConnectPeerStateSchema,
          v.pipe(v.any(), v.description('The state of a Connect peer.')),
        ]),
        CreatedAt: v.intersect([
          DateTimeSchema,
          v.pipe(v.any(), v.description('The timestamp when a Connect peer was created.')),
        ]),
        Tags: v.intersect([
          TagListSchema,
          v.pipe(
            v.any(),
            v.description('The list of key-value tags associated with the Connect peer summary.'),
          ),
        ]),
      }),
    ),
    v.description('Summary description of a Connect peer.'),
  ),
  v.metadata({ ref: 'ConnectPeerSummary' }),
)

export type ConnectPeerSummary = v.InferOutput<typeof ConnectPeerSummarySchema>

export const ConnectPeerSummaryListSchema = v.pipe(
  v.array(ConnectPeerSummarySchema),
  v.metadata({ ref: 'ConnectPeerSummaryList' }),
)

export type ConnectPeerSummaryList = v.InferOutput<typeof ConnectPeerSummaryListSchema>

export const ListConnectPeersResponseSchema = v.pipe(
  v.partial(
    v.object({
      ConnectPeers: v.intersect([
        ConnectPeerSummaryListSchema,
        v.pipe(v.any(), v.description('Describes the Connect peers.')),
      ]),
      NextToken: v.intersect([
        NextTokenSchema,
        v.pipe(v.any(), v.description('The token for the next page of results.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListConnectPeersResponse' }),
)

export type ListConnectPeersResponse = v.InferOutput<typeof ListConnectPeersResponseSchema>

export const CoreNetworkPolicyVersionSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        CoreNetworkId: v.intersect([
          CoreNetworkIdSchema,
          v.pipe(v.any(), v.description('The ID of a core network.')),
        ]),
        PolicyVersionId: v.intersect([
          IntegerSchema,
          v.pipe(v.any(), v.description('The ID of the policy version.')),
        ]),
        Alias: v.intersect([
          CoreNetworkPolicyAliasSchema,
          v.pipe(
            v.any(),
            v.description(
              'Whether a core network policy is the current policy or the most recently submitted policy.',
            ),
          ),
        ]),
        Description: v.intersect([
          ConstrainedStringSchema,
          v.pipe(v.any(), v.description('The description of a core network policy version.')),
        ]),
        CreatedAt: v.intersect([
          DateTimeSchema,
          v.pipe(
            v.any(),
            v.description('The timestamp when a core network policy version was created.'),
          ),
        ]),
        ChangeSetState: v.intersect([
          ChangeSetStateSchema,
          v.pipe(v.any(), v.description('The status of the policy version change set.')),
        ]),
      }),
    ),
    v.description('Describes a core network policy version.'),
  ),
  v.metadata({ ref: 'CoreNetworkPolicyVersion' }),
)

export type CoreNetworkPolicyVersion = v.InferOutput<typeof CoreNetworkPolicyVersionSchema>

export const CoreNetworkPolicyVersionListSchema = v.pipe(
  v.array(CoreNetworkPolicyVersionSchema),
  v.metadata({ ref: 'CoreNetworkPolicyVersionList' }),
)

export type CoreNetworkPolicyVersionList = v.InferOutput<typeof CoreNetworkPolicyVersionListSchema>

export const ListCoreNetworkPolicyVersionsResponseSchema = v.pipe(
  v.partial(
    v.object({
      CoreNetworkPolicyVersions: v.intersect([
        CoreNetworkPolicyVersionListSchema,
        v.pipe(v.any(), v.description('Describes core network policy versions.')),
      ]),
      NextToken: v.intersect([
        NextTokenSchema,
        v.pipe(v.any(), v.description('The token for the next page of results.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListCoreNetworkPolicyVersionsResponse' }),
)

export type ListCoreNetworkPolicyVersionsResponse = v.InferOutput<
  typeof ListCoreNetworkPolicyVersionsResponseSchema
>

export const CoreNetworkSummarySchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        CoreNetworkId: v.intersect([
          CoreNetworkIdSchema,
          v.pipe(v.any(), v.description('The ID of a core network.')),
        ]),
        CoreNetworkArn: v.intersect([
          CoreNetworkArnSchema,
          v.pipe(v.any(), v.description('a core network ARN.')),
        ]),
        GlobalNetworkId: v.intersect([
          GlobalNetworkIdSchema,
          v.pipe(v.any(), v.description('The global network ID.')),
        ]),
        OwnerAccountId: v.intersect([
          AWSAccountIdSchema,
          v.pipe(v.any(), v.description('The ID of the account owner.')),
        ]),
        State: v.intersect([
          CoreNetworkStateSchema,
          v.pipe(v.any(), v.description('The state of a core network.')),
        ]),
        Description: v.intersect([
          ConstrainedStringSchema,
          v.pipe(v.any(), v.description('The description of a core network.')),
        ]),
        Tags: v.intersect([
          TagListSchema,
          v.pipe(
            v.any(),
            v.description('The key-value tags associated with a core network summary.'),
          ),
        ]),
      }),
    ),
    v.description('Returns summary information about a core network.'),
  ),
  v.metadata({ ref: 'CoreNetworkSummary' }),
)

export type CoreNetworkSummary = v.InferOutput<typeof CoreNetworkSummarySchema>

export const CoreNetworkSummaryListSchema = v.pipe(
  v.array(CoreNetworkSummarySchema),
  v.metadata({ ref: 'CoreNetworkSummaryList' }),
)

export type CoreNetworkSummaryList = v.InferOutput<typeof CoreNetworkSummaryListSchema>

export const ListCoreNetworksResponseSchema = v.pipe(
  v.partial(
    v.object({
      CoreNetworks: v.intersect([
        CoreNetworkSummaryListSchema,
        v.pipe(v.any(), v.description('Describes the list of core networks.')),
      ]),
      NextToken: v.intersect([
        NextTokenSchema,
        v.pipe(v.any(), v.description('The token for the next page of results.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListCoreNetworksResponse' }),
)

export type ListCoreNetworksResponse = v.InferOutput<typeof ListCoreNetworksResponseSchema>

export const OrganizationIdSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^o-([0-9a-f]{8,17})$/), v.minCodePoints(0), v.maxCodePoints(50)),
  v.metadata({ ref: 'OrganizationId' }),
)

export type OrganizationId = v.InferOutput<typeof OrganizationIdSchema>

export const OrganizationAwsServiceAccessStatusSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(50)),
  v.metadata({ ref: 'OrganizationAwsServiceAccessStatus' }),
)

export type OrganizationAwsServiceAccessStatus = v.InferOutput<
  typeof OrganizationAwsServiceAccessStatusSchema
>

export const SLRDeploymentStatusSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(50)),
  v.metadata({ ref: 'SLRDeploymentStatus' }),
)

export type SLRDeploymentStatus = v.InferOutput<typeof SLRDeploymentStatusSchema>

export const AccountIdSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(50)),
  v.metadata({ ref: 'AccountId' }),
)

export type AccountId = v.InferOutput<typeof AccountIdSchema>

export const AccountStatusSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        AccountId: v.intersect([
          AccountIdSchema,
          v.pipe(
            v.any(),
            v.description('The ID of an account within the Amazon Web Services Organization.'),
          ),
        ]),
        SLRDeploymentStatus: v.intersect([
          SLRDeploymentStatusSchema,
          v.pipe(v.any(), v.description('The status of SLR deployment for the account.')),
        ]),
      }),
    ),
    v.description(
      'Describes the current status of an account within an Amazon Web Services Organization, including service-linked roles (SLRs).',
    ),
  ),
  v.metadata({ ref: 'AccountStatus' }),
)

export type AccountStatus = v.InferOutput<typeof AccountStatusSchema>

export const AccountStatusListSchema = v.pipe(
  v.array(AccountStatusSchema),
  v.metadata({ ref: 'AccountStatusList' }),
)

export type AccountStatusList = v.InferOutput<typeof AccountStatusListSchema>

export const OrganizationStatusSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        OrganizationId: v.intersect([
          OrganizationIdSchema,
          v.pipe(v.any(), v.description('The ID of an Amazon Web Services Organization.')),
        ]),
        OrganizationAwsServiceAccessStatus: v.intersect([
          OrganizationAwsServiceAccessStatusSchema,
          v.pipe(
            v.any(),
            v.description(
              "The status of the organization's AWS service access. This will be <code>ENABLED</code> or <code>DISABLED</code>.",
            ),
          ),
        ]),
        SLRDeploymentStatus: v.intersect([
          SLRDeploymentStatusSchema,
          v.pipe(
            v.any(),
            v.description(
              'The status of the SLR deployment for the account. This will be either <code>SUCCEEDED</code> or <code>IN_PROGRESS</code>.',
            ),
          ),
        ]),
        AccountStatusList: v.intersect([
          AccountStatusListSchema,
          v.pipe(
            v.any(),
            v.description(
              "The current service-linked role (SLR) deployment status for an Amazon Web Services Organization's accounts. This will be either <code>SUCCEEDED</code> or <code>IN_PROGRESS</code>.",
            ),
          ),
        ]),
      }),
    ),
    v.description(
      'The status of an Amazon Web Services Organization and the accounts within that organization.',
    ),
  ),
  v.metadata({ ref: 'OrganizationStatus' }),
)

export type OrganizationStatus = v.InferOutput<typeof OrganizationStatusSchema>

export const ListOrganizationServiceAccessStatusResponseSchema = v.pipe(
  v.partial(
    v.object({
      OrganizationStatus: v.intersect([
        OrganizationStatusSchema,
        v.pipe(
          v.any(),
          v.description('Displays the status of an Amazon Web Services Organization.'),
        ),
      ]),
      NextToken: v.intersect([
        NextTokenSchema,
        v.pipe(v.any(), v.description('The token for the next page of results.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListOrganizationServiceAccessStatusResponse' }),
)

export type ListOrganizationServiceAccessStatusResponse = v.InferOutput<
  typeof ListOrganizationServiceAccessStatusResponseSchema
>

export const PeeringListSchema = v.pipe(v.array(PeeringSchema), v.metadata({ ref: 'PeeringList' }))

export type PeeringList = v.InferOutput<typeof PeeringListSchema>

export const ListPeeringsResponseSchema = v.pipe(
  v.partial(
    v.object({
      Peerings: v.intersect([
        PeeringListSchema,
        v.pipe(
          v.any(),
          v.description(
            'Lists the transit gateway peerings for the <code>ListPeerings</code> request.',
          ),
        ),
      ]),
      NextToken: v.intersect([
        NextTokenSchema,
        v.pipe(v.any(), v.description('The token for the next page of results.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListPeeringsResponse' }),
)

export type ListPeeringsResponse = v.InferOutput<typeof ListPeeringsResponseSchema>

export const ListTagsForResourceResponseSchema = v.pipe(
  v.partial(
    v.object({
      TagList: v.intersect([TagListSchema, v.pipe(v.any(), v.description('The list of tags.'))]),
    }),
  ),
  v.metadata({ ref: 'ListTagsForResourceResponse' }),
)

export type ListTagsForResourceResponse = v.InferOutput<typeof ListTagsForResourceResponseSchema>

export const PutCoreNetworkPolicyResponseSchema = v.pipe(
  v.partial(
    v.object({
      CoreNetworkPolicy: v.intersect([
        CoreNetworkPolicySchema,
        v.pipe(v.any(), v.description('Describes the changed core network policy.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'PutCoreNetworkPolicyResponse' }),
)

export type PutCoreNetworkPolicyResponse = v.InferOutput<typeof PutCoreNetworkPolicyResponseSchema>

export const PutResourcePolicyResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'PutResourcePolicyResponse' }),
)

export type PutResourcePolicyResponse = v.InferOutput<typeof PutResourcePolicyResponseSchema>

export const RegisterTransitGatewayResponseSchema = v.pipe(
  v.partial(
    v.object({
      TransitGatewayRegistration: v.intersect([
        TransitGatewayRegistrationSchema,
        v.pipe(v.any(), v.description('Information about the transit gateway registration.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'RegisterTransitGatewayResponse' }),
)

export type RegisterTransitGatewayResponse = v.InferOutput<
  typeof RegisterTransitGatewayResponseSchema
>

export const RejectAttachmentResponseSchema = v.pipe(
  v.partial(
    v.object({
      Attachment: v.intersect([
        AttachmentSchema,
        v.pipe(v.any(), v.description('Describes the rejected attachment request.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'RejectAttachmentResponse' }),
)

export type RejectAttachmentResponse = v.InferOutput<typeof RejectAttachmentResponseSchema>

export const RestoreCoreNetworkPolicyVersionResponseSchema = v.pipe(
  v.partial(
    v.object({
      CoreNetworkPolicy: v.intersect([
        CoreNetworkPolicySchema,
        v.pipe(v.any(), v.description('Describes the restored core network policy.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'RestoreCoreNetworkPolicyVersionResponse' }),
)

export type RestoreCoreNetworkPolicyVersionResponse = v.InferOutput<
  typeof RestoreCoreNetworkPolicyVersionResponseSchema
>

export const StartOrganizationServiceAccessUpdateResponseSchema = v.pipe(
  v.partial(
    v.object({
      OrganizationStatus: v.intersect([
        OrganizationStatusSchema,
        v.pipe(
          v.any(),
          v.description(
            'The status of the service access update request for an Amazon Web Services Organization.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'StartOrganizationServiceAccessUpdateResponse' }),
)

export type StartOrganizationServiceAccessUpdateResponse = v.InferOutput<
  typeof StartOrganizationServiceAccessUpdateResponseSchema
>

export const StartRouteAnalysisResponseSchema = v.pipe(
  v.partial(
    v.object({
      RouteAnalysis: v.intersect([
        RouteAnalysisSchema,
        v.pipe(v.any(), v.description('The route analysis.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'StartRouteAnalysisResponse' }),
)

export type StartRouteAnalysisResponse = v.InferOutput<typeof StartRouteAnalysisResponseSchema>

export const TagResourceResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'TagResourceResponse' }),
)

export type TagResourceResponse = v.InferOutput<typeof TagResourceResponseSchema>

export const UntagResourceResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'UntagResourceResponse' }),
)

export type UntagResourceResponse = v.InferOutput<typeof UntagResourceResponseSchema>

export const UpdateConnectionResponseSchema = v.pipe(
  v.partial(
    v.object({
      Connection: v.intersect([
        ConnectionSchema,
        v.pipe(v.any(), v.description('Information about the connection.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'UpdateConnectionResponse' }),
)

export type UpdateConnectionResponse = v.InferOutput<typeof UpdateConnectionResponseSchema>

export const UpdateCoreNetworkResponseSchema = v.pipe(
  v.partial(
    v.object({
      CoreNetwork: v.intersect([
        CoreNetworkSchema,
        v.pipe(v.any(), v.description('Returns information about a core network update.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'UpdateCoreNetworkResponse' }),
)

export type UpdateCoreNetworkResponse = v.InferOutput<typeof UpdateCoreNetworkResponseSchema>

export const UpdateDeviceResponseSchema = v.pipe(
  v.partial(
    v.object({
      Device: v.intersect([
        DeviceSchema,
        v.pipe(v.any(), v.description('Information about the device.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'UpdateDeviceResponse' }),
)

export type UpdateDeviceResponse = v.InferOutput<typeof UpdateDeviceResponseSchema>

export const UpdateGlobalNetworkResponseSchema = v.pipe(
  v.partial(
    v.object({
      GlobalNetwork: v.intersect([
        GlobalNetworkSchema,
        v.pipe(v.any(), v.description('Information about the global network object.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'UpdateGlobalNetworkResponse' }),
)

export type UpdateGlobalNetworkResponse = v.InferOutput<typeof UpdateGlobalNetworkResponseSchema>

export const UpdateLinkResponseSchema = v.pipe(
  v.partial(
    v.object({
      Link: v.intersect([
        LinkSchema,
        v.pipe(v.any(), v.description('Information about the link.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'UpdateLinkResponse' }),
)

export type UpdateLinkResponse = v.InferOutput<typeof UpdateLinkResponseSchema>

export const UpdateNetworkResourceMetadataResponseSchema = v.pipe(
  v.partial(
    v.object({
      ResourceArn: v.intersect([
        ResourceArnSchema,
        v.pipe(v.any(), v.description('The ARN of the resource.')),
      ]),
      Metadata: v.intersect([
        NetworkResourceMetadataMapSchema,
        v.pipe(v.any(), v.description('The updated resource metadata.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'UpdateNetworkResourceMetadataResponse' }),
)

export type UpdateNetworkResourceMetadataResponse = v.InferOutput<
  typeof UpdateNetworkResourceMetadataResponseSchema
>

export const UpdateSiteResponseSchema = v.pipe(
  v.partial(
    v.object({
      Site: v.intersect([
        SiteSchema,
        v.pipe(v.any(), v.description('Information about the site.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'UpdateSiteResponse' }),
)

export type UpdateSiteResponse = v.InferOutput<typeof UpdateSiteResponseSchema>

export const UpdateVpcAttachmentResponseSchema = v.pipe(
  v.partial(
    v.object({
      VpcAttachment: v.intersect([
        VpcAttachmentSchema,
        v.pipe(v.any(), v.description('Describes the updated VPC attachment.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'UpdateVpcAttachmentResponse' }),
)

export type UpdateVpcAttachmentResponse = v.InferOutput<typeof UpdateVpcAttachmentResponseSchema>

export const AcceptAttachmentRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'AcceptAttachmentRequest' }),
)

export type AcceptAttachmentRequest = v.InferOutput<typeof AcceptAttachmentRequestSchema>

export const ActionSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(50)),
  v.metadata({ ref: 'Action' }),
)

export type Action = v.InferOutput<typeof ActionSchema>

export const AssociateConnectPeerRequestSchema = v.pipe(
  v.object({
    ConnectPeerId: v.intersect([
      ConnectPeerIdSchema,
      v.pipe(v.any(), v.description('The ID of the Connect peer.')),
    ]),
    DeviceId: v.intersect([
      DeviceIdSchema,
      v.pipe(v.any(), v.description('The ID of the device.')),
    ]),
    LinkId: v.optional(
      v.intersect([LinkIdSchema, v.pipe(v.any(), v.description('The ID of the link.'))]),
    ),
  }),
  v.metadata({ ref: 'AssociateConnectPeerRequest' }),
)

export type AssociateConnectPeerRequest = v.InferOutput<typeof AssociateConnectPeerRequestSchema>

export const AssociateCustomerGatewayRequestSchema = v.pipe(
  v.object({
    CustomerGatewayArn: v.intersect([
      CustomerGatewayArnSchema,
      v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the customer gateway.')),
    ]),
    DeviceId: v.intersect([
      DeviceIdSchema,
      v.pipe(v.any(), v.description('The ID of the device.')),
    ]),
    LinkId: v.optional(
      v.intersect([LinkIdSchema, v.pipe(v.any(), v.description('The ID of the link.'))]),
    ),
  }),
  v.metadata({ ref: 'AssociateCustomerGatewayRequest' }),
)

export type AssociateCustomerGatewayRequest = v.InferOutput<
  typeof AssociateCustomerGatewayRequestSchema
>

export const AssociateLinkRequestSchema = v.pipe(
  v.object({
    DeviceId: v.intersect([
      DeviceIdSchema,
      v.pipe(v.any(), v.description('The ID of the device.')),
    ]),
    LinkId: v.intersect([LinkIdSchema, v.pipe(v.any(), v.description('The ID of the link.'))]),
  }),
  v.metadata({ ref: 'AssociateLinkRequest' }),
)

export type AssociateLinkRequest = v.InferOutput<typeof AssociateLinkRequestSchema>

export const AssociateTransitGatewayConnectPeerRequestSchema = v.pipe(
  v.object({
    TransitGatewayConnectPeerArn: v.intersect([
      TransitGatewayConnectPeerArnSchema,
      v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the Connect peer.')),
    ]),
    DeviceId: v.intersect([
      DeviceIdSchema,
      v.pipe(v.any(), v.description('The ID of the device.')),
    ]),
    LinkId: v.optional(
      v.intersect([LinkIdSchema, v.pipe(v.any(), v.description('The ID of the link.'))]),
    ),
  }),
  v.metadata({ ref: 'AssociateTransitGatewayConnectPeerRequest' }),
)

export type AssociateTransitGatewayConnectPeerRequest = v.InferOutput<
  typeof AssociateTransitGatewayConnectPeerRequestSchema
>

export const BgpOptionsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        PeerAsn: v.intersect([
          LongSchema,
          v.pipe(v.any(), v.description('The Peer ASN of the BGP.')),
        ]),
      }),
    ),
    v.description('Describes the BGP options.'),
  ),
  v.metadata({ ref: 'BgpOptions' }),
)

export type BgpOptions = v.InferOutput<typeof BgpOptionsSchema>

export const ClientTokenSchema = v.pipe(
  v.pipe(v.string(), v.regex(/[\s\S]*/), v.minCodePoints(0), v.maxCodePoints(256)),
  v.metadata({ ref: 'ClientToken' }),
)

export type ClientToken = v.InferOutput<typeof ClientTokenSchema>

export const ConnectPeerIdListSchema = v.pipe(
  v.array(ConnectPeerIdSchema),
  v.metadata({ ref: 'ConnectPeerIdList' }),
)

export type ConnectPeerIdList = v.InferOutput<typeof ConnectPeerIdListSchema>

export const ConnectionIdListSchema = v.pipe(
  v.array(ConnectionIdSchema),
  v.metadata({ ref: 'ConnectionIdList' }),
)

export type ConnectionIdList = v.InferOutput<typeof ConnectionIdListSchema>

export const CreateConnectAttachmentRequestSchema = v.pipe(
  v.object({
    CoreNetworkId: v.intersect([
      CoreNetworkIdSchema,
      v.pipe(
        v.any(),
        v.description('The ID of a core network where you want to create the attachment. '),
      ),
    ]),
    EdgeLocation: v.intersect([
      ExternalRegionCodeSchema,
      v.pipe(v.any(), v.description('The Region where the edge is located.')),
    ]),
    TransportAttachmentId: v.intersect([
      AttachmentIdSchema,
      v.pipe(v.any(), v.description('The ID of the attachment between the two connections.')),
    ]),
    Options: v.intersect([
      ConnectAttachmentOptionsSchema,
      v.pipe(v.any(), v.description('Options for creating an attachment.')),
    ]),
    Tags: v.optional(
      v.intersect([
        TagListSchema,
        v.pipe(v.any(), v.description('The list of key-value tags associated with the request.')),
      ]),
    ),
    ClientToken: v.optional(
      v.intersect([
        ClientTokenSchema,
        v.pipe(v.any(), v.description('The client token associated with the request.')),
      ]),
    ),
  }),
  v.metadata({ ref: 'CreateConnectAttachmentRequest' }),
)

export type CreateConnectAttachmentRequest = v.InferOutput<
  typeof CreateConnectAttachmentRequestSchema
>

export const CreateConnectPeerRequestSchema = v.pipe(
  v.object({
    ConnectAttachmentId: v.intersect([
      AttachmentIdSchema,
      v.pipe(v.any(), v.description('The ID of the connection attachment.')),
    ]),
    CoreNetworkAddress: v.optional(
      v.intersect([
        IPAddressSchema,
        v.pipe(v.any(), v.description('A Connect peer core network address.')),
      ]),
    ),
    PeerAddress: v.intersect([
      IPAddressSchema,
      v.pipe(v.any(), v.description('The Connect peer address.')),
    ]),
    BgpOptions: v.optional(
      v.intersect([
        BgpOptionsSchema,
        v.pipe(v.any(), v.description('The Connect peer BGP options.')),
      ]),
    ),
    InsideCidrBlocks: v.intersect([
      ConstrainedStringListSchema,
      v.pipe(v.any(), v.description('The inside IP addresses used for BGP peering.')),
    ]),
    Tags: v.optional(
      v.intersect([
        TagListSchema,
        v.pipe(v.any(), v.description('The tags associated with the peer request.')),
      ]),
    ),
    ClientToken: v.optional(
      v.intersect([
        ClientTokenSchema,
        v.pipe(v.any(), v.description('The client token associated with the request.')),
      ]),
    ),
  }),
  v.metadata({ ref: 'CreateConnectPeerRequest' }),
)

export type CreateConnectPeerRequest = v.InferOutput<typeof CreateConnectPeerRequestSchema>

export const CreateConnectionRequestSchema = v.pipe(
  v.object({
    DeviceId: v.intersect([
      DeviceIdSchema,
      v.pipe(v.any(), v.description('The ID of the first device in the connection.')),
    ]),
    ConnectedDeviceId: v.intersect([
      DeviceIdSchema,
      v.pipe(v.any(), v.description('The ID of the second device in the connection.')),
    ]),
    LinkId: v.optional(
      v.intersect([
        LinkIdSchema,
        v.pipe(v.any(), v.description('The ID of the link for the first device.')),
      ]),
    ),
    ConnectedLinkId: v.optional(
      v.intersect([
        LinkIdSchema,
        v.pipe(v.any(), v.description('The ID of the link for the second device.')),
      ]),
    ),
    Description: v.optional(
      v.intersect([
        ConstrainedStringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>A description of the connection.</p> <p>Length Constraints: Maximum length of 256 characters.</p>',
          ),
        ),
      ]),
    ),
    Tags: v.optional(
      v.intersect([
        TagListSchema,
        v.pipe(v.any(), v.description('The tags to apply to the resource during creation.')),
      ]),
    ),
  }),
  v.metadata({ ref: 'CreateConnectionRequest' }),
)

export type CreateConnectionRequest = v.InferOutput<typeof CreateConnectionRequestSchema>

export const CreateCoreNetworkRequestSchema = v.pipe(
  v.object({
    GlobalNetworkId: v.intersect([
      GlobalNetworkIdSchema,
      v.pipe(
        v.any(),
        v.description('The ID of the global network that a core network will be a part of. '),
      ),
    ]),
    Description: v.optional(
      v.intersect([
        ConstrainedStringSchema,
        v.pipe(v.any(), v.description('The description of a core network.')),
      ]),
    ),
    Tags: v.optional(
      v.intersect([
        TagListSchema,
        v.pipe(v.any(), v.description('Key-value tags associated with a core network request.')),
      ]),
    ),
    PolicyDocument: v.optional(
      v.intersect([
        CoreNetworkPolicyDocumentSchema,
        v.pipe(v.any(), v.description('The policy document for creating a core network.')),
      ]),
    ),
    ClientToken: v.optional(
      v.intersect([
        ClientTokenSchema,
        v.pipe(v.any(), v.description('The client token associated with a core network request.')),
      ]),
    ),
  }),
  v.metadata({ ref: 'CreateCoreNetworkRequest' }),
)

export type CreateCoreNetworkRequest = v.InferOutput<typeof CreateCoreNetworkRequestSchema>

export const CreateDeviceRequestSchema = v.pipe(
  v.partial(
    v.object({
      AWSLocation: v.intersect([
        AWSLocationSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Web Services location of the device, if applicable. For an on-premises device, you can omit this parameter.',
          ),
        ),
      ]),
      Description: v.intersect([
        ConstrainedStringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>A description of the device.</p> <p>Constraints: Maximum length of 256 characters.</p>',
          ),
        ),
      ]),
      Type: v.intersect([
        ConstrainedStringSchema,
        v.pipe(v.any(), v.description('The type of the device.')),
      ]),
      Vendor: v.intersect([
        ConstrainedStringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The vendor of the device.</p> <p>Constraints: Maximum length of 128 characters.</p>',
          ),
        ),
      ]),
      Model: v.intersect([
        ConstrainedStringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The model of the device.</p> <p>Constraints: Maximum length of 128 characters.</p>',
          ),
        ),
      ]),
      SerialNumber: v.intersect([
        ConstrainedStringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The serial number of the device.</p> <p>Constraints: Maximum length of 128 characters.</p>',
          ),
        ),
      ]),
      Location: v.intersect([
        LocationSchema,
        v.pipe(v.any(), v.description('The location of the device.')),
      ]),
      SiteId: v.intersect([SiteIdSchema, v.pipe(v.any(), v.description('The ID of the site.'))]),
      Tags: v.intersect([
        TagListSchema,
        v.pipe(v.any(), v.description('The tags to apply to the resource during creation.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'CreateDeviceRequest' }),
)

export type CreateDeviceRequest = v.InferOutput<typeof CreateDeviceRequestSchema>

export const CreateGlobalNetworkRequestSchema = v.pipe(
  v.partial(
    v.object({
      Description: v.intersect([
        ConstrainedStringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>A description of the global network.</p> <p>Constraints: Maximum length of 256 characters.</p>',
          ),
        ),
      ]),
      Tags: v.intersect([
        TagListSchema,
        v.pipe(v.any(), v.description('The tags to apply to the resource during creation.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'CreateGlobalNetworkRequest' }),
)

export type CreateGlobalNetworkRequest = v.InferOutput<typeof CreateGlobalNetworkRequestSchema>

export const CreateLinkRequestSchema = v.pipe(
  v.object({
    Description: v.optional(
      v.intersect([
        ConstrainedStringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>A description of the link.</p> <p>Constraints: Maximum length of 256 characters.</p>',
          ),
        ),
      ]),
    ),
    Type: v.optional(
      v.intersect([
        ConstrainedStringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The type of the link.</p> <p>Constraints: Maximum length of 128 characters. Cannot include the following characters: | \\ ^</p>',
          ),
        ),
      ]),
    ),
    Bandwidth: v.intersect([
      BandwidthSchema,
      v.pipe(v.any(), v.description(' The upload speed and download speed in Mbps. ')),
    ]),
    Provider: v.optional(
      v.intersect([
        ConstrainedStringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The provider of the link.</p> <p>Constraints: Maximum length of 128 characters. Cannot include the following characters: | \\ ^</p>',
          ),
        ),
      ]),
    ),
    SiteId: v.intersect([SiteIdSchema, v.pipe(v.any(), v.description('The ID of the site.'))]),
    Tags: v.optional(
      v.intersect([
        TagListSchema,
        v.pipe(v.any(), v.description('The tags to apply to the resource during creation.')),
      ]),
    ),
  }),
  v.metadata({ ref: 'CreateLinkRequest' }),
)

export type CreateLinkRequest = v.InferOutput<typeof CreateLinkRequestSchema>

export const CreateSiteRequestSchema = v.pipe(
  v.partial(
    v.object({
      Description: v.intersect([
        ConstrainedStringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>A description of your site.</p> <p>Constraints: Maximum length of 256 characters.</p>',
          ),
        ),
      ]),
      Location: v.intersect([
        LocationSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The site location. This information is used for visualization in the Network Manager console. If you specify the address, the latitude and longitude are automatically calculated.</p> <ul> <li> <p> <code>Address</code>: The physical address of the site.</p> </li> <li> <p> <code>Latitude</code>: The latitude of the site. </p> </li> <li> <p> <code>Longitude</code>: The longitude of the site.</p> </li> </ul>',
          ),
        ),
      ]),
      Tags: v.intersect([
        TagListSchema,
        v.pipe(v.any(), v.description('The tags to apply to the resource during creation.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'CreateSiteRequest' }),
)

export type CreateSiteRequest = v.InferOutput<typeof CreateSiteRequestSchema>

export const CreateSiteToSiteVpnAttachmentRequestSchema = v.pipe(
  v.object({
    CoreNetworkId: v.intersect([
      CoreNetworkIdSchema,
      v.pipe(
        v.any(),
        v.description(
          "The ID of a core network where you're creating a site-to-site VPN attachment.",
        ),
      ),
    ]),
    VpnConnectionArn: v.intersect([
      VpnConnectionArnSchema,
      v.pipe(v.any(), v.description('The ARN identifying the VPN attachment.')),
    ]),
    Tags: v.optional(
      v.intersect([
        TagListSchema,
        v.pipe(v.any(), v.description('The tags associated with the request.')),
      ]),
    ),
    ClientToken: v.optional(
      v.intersect([
        ClientTokenSchema,
        v.pipe(v.any(), v.description('The client token associated with the request.')),
      ]),
    ),
  }),
  v.metadata({ ref: 'CreateSiteToSiteVpnAttachmentRequest' }),
)

export type CreateSiteToSiteVpnAttachmentRequest = v.InferOutput<
  typeof CreateSiteToSiteVpnAttachmentRequestSchema
>

export const CreateTransitGatewayPeeringRequestSchema = v.pipe(
  v.object({
    CoreNetworkId: v.intersect([
      CoreNetworkIdSchema,
      v.pipe(v.any(), v.description('The ID of a core network.')),
    ]),
    TransitGatewayArn: v.intersect([
      TransitGatewayArnSchema,
      v.pipe(v.any(), v.description('The ARN of the transit gateway for the peering request.')),
    ]),
    Tags: v.optional(
      v.intersect([
        TagListSchema,
        v.pipe(v.any(), v.description('The list of key-value tags associated with the request.')),
      ]),
    ),
    ClientToken: v.optional(
      v.intersect([
        ClientTokenSchema,
        v.pipe(v.any(), v.description('The client token associated with the request.')),
      ]),
    ),
  }),
  v.metadata({ ref: 'CreateTransitGatewayPeeringRequest' }),
)

export type CreateTransitGatewayPeeringRequest = v.InferOutput<
  typeof CreateTransitGatewayPeeringRequestSchema
>

export const CreateTransitGatewayRouteTableAttachmentRequestSchema = v.pipe(
  v.object({
    PeeringId: v.intersect([
      PeeringIdSchema,
      v.pipe(v.any(), v.description('The ID of the peer for the ')),
    ]),
    TransitGatewayRouteTableArn: v.intersect([
      TransitGatewayRouteTableArnSchema,
      v.pipe(
        v.any(),
        v.description(
          'The ARN of the transit gateway route table for the attachment request. For example, <code>"TransitGatewayRouteTableArn": "arn:aws:ec2:us-west-2:123456789012:transit-gateway-route-table/tgw-rtb-9876543210123456"</code>.',
        ),
      ),
    ]),
    Tags: v.optional(
      v.intersect([
        TagListSchema,
        v.pipe(v.any(), v.description('The list of key-value tags associated with the request.')),
      ]),
    ),
    ClientToken: v.optional(
      v.intersect([
        ClientTokenSchema,
        v.pipe(v.any(), v.description('The client token associated with the request.')),
      ]),
    ),
  }),
  v.metadata({ ref: 'CreateTransitGatewayRouteTableAttachmentRequest' }),
)

export type CreateTransitGatewayRouteTableAttachmentRequest = v.InferOutput<
  typeof CreateTransitGatewayRouteTableAttachmentRequestSchema
>

export const VpcArnSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(/^arn:[^:]{1,63}:ec2:[^:]{0,63}:[^:]{0,63}:vpc\/vpc-[0-9a-f]{8,17}$/),
    v.minCodePoints(0),
    v.maxCodePoints(500),
  ),
  v.metadata({ ref: 'VpcArn' }),
)

export type VpcArn = v.InferOutput<typeof VpcArnSchema>

export const CreateVpcAttachmentRequestSchema = v.pipe(
  v.object({
    CoreNetworkId: v.intersect([
      CoreNetworkIdSchema,
      v.pipe(v.any(), v.description('The ID of a core network for the VPC attachment.')),
    ]),
    VpcArn: v.intersect([VpcArnSchema, v.pipe(v.any(), v.description('The ARN of the VPC.'))]),
    SubnetArns: v.intersect([
      SubnetArnListSchema,
      v.pipe(v.any(), v.description('The subnet ARN of the VPC attachment.')),
    ]),
    Options: v.optional(
      v.intersect([
        VpcOptionsSchema,
        v.pipe(v.any(), v.description('Options for the VPC attachment.')),
      ]),
    ),
    Tags: v.optional(
      v.intersect([
        TagListSchema,
        v.pipe(v.any(), v.description('The key-value tags associated with the request.')),
      ]),
    ),
    ClientToken: v.optional(
      v.intersect([
        ClientTokenSchema,
        v.pipe(v.any(), v.description('The client token associated with the request.')),
      ]),
    ),
  }),
  v.metadata({ ref: 'CreateVpcAttachmentRequest' }),
)

export type CreateVpcAttachmentRequest = v.InferOutput<typeof CreateVpcAttachmentRequestSchema>

export const CustomerGatewayArnListSchema = v.pipe(
  v.array(CustomerGatewayArnSchema),
  v.metadata({ ref: 'CustomerGatewayArnList' }),
)

export type CustomerGatewayArnList = v.InferOutput<typeof CustomerGatewayArnListSchema>

export const DeleteAttachmentRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DeleteAttachmentRequest' }),
)

export type DeleteAttachmentRequest = v.InferOutput<typeof DeleteAttachmentRequestSchema>

export const DeleteConnectPeerRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DeleteConnectPeerRequest' }),
)

export type DeleteConnectPeerRequest = v.InferOutput<typeof DeleteConnectPeerRequestSchema>

export const DeleteConnectionRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DeleteConnectionRequest' }),
)

export type DeleteConnectionRequest = v.InferOutput<typeof DeleteConnectionRequestSchema>

export const DeleteCoreNetworkPolicyVersionRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DeleteCoreNetworkPolicyVersionRequest' }),
)

export type DeleteCoreNetworkPolicyVersionRequest = v.InferOutput<
  typeof DeleteCoreNetworkPolicyVersionRequestSchema
>

export const DeleteCoreNetworkRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DeleteCoreNetworkRequest' }),
)

export type DeleteCoreNetworkRequest = v.InferOutput<typeof DeleteCoreNetworkRequestSchema>

export const DeleteDeviceRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DeleteDeviceRequest' }),
)

export type DeleteDeviceRequest = v.InferOutput<typeof DeleteDeviceRequestSchema>

export const DeleteGlobalNetworkRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DeleteGlobalNetworkRequest' }),
)

export type DeleteGlobalNetworkRequest = v.InferOutput<typeof DeleteGlobalNetworkRequestSchema>

export const DeleteLinkRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DeleteLinkRequest' }),
)

export type DeleteLinkRequest = v.InferOutput<typeof DeleteLinkRequestSchema>

export const DeletePeeringRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DeletePeeringRequest' }),
)

export type DeletePeeringRequest = v.InferOutput<typeof DeletePeeringRequestSchema>

export const DeleteResourcePolicyRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DeleteResourcePolicyRequest' }),
)

export type DeleteResourcePolicyRequest = v.InferOutput<typeof DeleteResourcePolicyRequestSchema>

export const DeleteSiteRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DeleteSiteRequest' }),
)

export type DeleteSiteRequest = v.InferOutput<typeof DeleteSiteRequestSchema>

export const DeregisterTransitGatewayRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DeregisterTransitGatewayRequest' }),
)

export type DeregisterTransitGatewayRequest = v.InferOutput<
  typeof DeregisterTransitGatewayRequestSchema
>

export const GlobalNetworkIdListSchema = v.pipe(
  v.array(GlobalNetworkIdSchema),
  v.metadata({ ref: 'GlobalNetworkIdList' }),
)

export type GlobalNetworkIdList = v.InferOutput<typeof GlobalNetworkIdListSchema>

export const MaxResultsSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(500)),
  v.metadata({ ref: 'MaxResults' }),
)

export type MaxResults = v.InferOutput<typeof MaxResultsSchema>

export const DescribeGlobalNetworksRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DescribeGlobalNetworksRequest' }),
)

export type DescribeGlobalNetworksRequest = v.InferOutput<
  typeof DescribeGlobalNetworksRequestSchema
>

export const DeviceIdListSchema = v.pipe(
  v.array(DeviceIdSchema),
  v.metadata({ ref: 'DeviceIdList' }),
)

export type DeviceIdList = v.InferOutput<typeof DeviceIdListSchema>

export const DisassociateConnectPeerRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DisassociateConnectPeerRequest' }),
)

export type DisassociateConnectPeerRequest = v.InferOutput<
  typeof DisassociateConnectPeerRequestSchema
>

export const DisassociateCustomerGatewayRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DisassociateCustomerGatewayRequest' }),
)

export type DisassociateCustomerGatewayRequest = v.InferOutput<
  typeof DisassociateCustomerGatewayRequestSchema
>

export const DisassociateLinkRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DisassociateLinkRequest' }),
)

export type DisassociateLinkRequest = v.InferOutput<typeof DisassociateLinkRequestSchema>

export const DisassociateTransitGatewayConnectPeerRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DisassociateTransitGatewayConnectPeerRequest' }),
)

export type DisassociateTransitGatewayConnectPeerRequest = v.InferOutput<
  typeof DisassociateTransitGatewayConnectPeerRequestSchema
>

export const ExecuteCoreNetworkChangeSetRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'ExecuteCoreNetworkChangeSetRequest' }),
)

export type ExecuteCoreNetworkChangeSetRequest = v.InferOutput<
  typeof ExecuteCoreNetworkChangeSetRequestSchema
>

export const FilterMapSchema = v.pipe(
  v.record(v.string(), FilterValuesSchema),
  v.metadata({ ref: 'FilterMap' }),
)

export type FilterMap = v.InferOutput<typeof FilterMapSchema>

export const FilterNameSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^[0-9a-zA-Z\.-]*$/), v.maxCodePoints(128)),
  v.metadata({ ref: 'FilterName' }),
)

export type FilterName = v.InferOutput<typeof FilterNameSchema>

export const GetConnectAttachmentRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'GetConnectAttachmentRequest' }),
)

export type GetConnectAttachmentRequest = v.InferOutput<typeof GetConnectAttachmentRequestSchema>

export const GetConnectPeerAssociationsRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'GetConnectPeerAssociationsRequest' }),
)

export type GetConnectPeerAssociationsRequest = v.InferOutput<
  typeof GetConnectPeerAssociationsRequestSchema
>

export const GetConnectPeerRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'GetConnectPeerRequest' }),
)

export type GetConnectPeerRequest = v.InferOutput<typeof GetConnectPeerRequestSchema>

export const GetConnectionsRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'GetConnectionsRequest' }),
)

export type GetConnectionsRequest = v.InferOutput<typeof GetConnectionsRequestSchema>

export const GetCoreNetworkChangeEventsRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'GetCoreNetworkChangeEventsRequest' }),
)

export type GetCoreNetworkChangeEventsRequest = v.InferOutput<
  typeof GetCoreNetworkChangeEventsRequestSchema
>

export const GetCoreNetworkChangeSetRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'GetCoreNetworkChangeSetRequest' }),
)

export type GetCoreNetworkChangeSetRequest = v.InferOutput<
  typeof GetCoreNetworkChangeSetRequestSchema
>

export const GetCoreNetworkPolicyRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'GetCoreNetworkPolicyRequest' }),
)

export type GetCoreNetworkPolicyRequest = v.InferOutput<typeof GetCoreNetworkPolicyRequestSchema>

export const GetCoreNetworkRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'GetCoreNetworkRequest' }),
)

export type GetCoreNetworkRequest = v.InferOutput<typeof GetCoreNetworkRequestSchema>

export const GetCustomerGatewayAssociationsRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'GetCustomerGatewayAssociationsRequest' }),
)

export type GetCustomerGatewayAssociationsRequest = v.InferOutput<
  typeof GetCustomerGatewayAssociationsRequestSchema
>

export const GetDevicesRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'GetDevicesRequest' }),
)

export type GetDevicesRequest = v.InferOutput<typeof GetDevicesRequestSchema>

export const GetLinkAssociationsRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'GetLinkAssociationsRequest' }),
)

export type GetLinkAssociationsRequest = v.InferOutput<typeof GetLinkAssociationsRequestSchema>

export const LinkIdListSchema = v.pipe(v.array(LinkIdSchema), v.metadata({ ref: 'LinkIdList' }))

export type LinkIdList = v.InferOutput<typeof LinkIdListSchema>

export const GetLinksRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'GetLinksRequest' }),
)

export type GetLinksRequest = v.InferOutput<typeof GetLinksRequestSchema>

export const GetNetworkResourceCountsRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'GetNetworkResourceCountsRequest' }),
)

export type GetNetworkResourceCountsRequest = v.InferOutput<
  typeof GetNetworkResourceCountsRequestSchema
>

export const GetNetworkResourceRelationshipsRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'GetNetworkResourceRelationshipsRequest' }),
)

export type GetNetworkResourceRelationshipsRequest = v.InferOutput<
  typeof GetNetworkResourceRelationshipsRequestSchema
>

export const GetNetworkResourcesRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'GetNetworkResourcesRequest' }),
)

export type GetNetworkResourcesRequest = v.InferOutput<typeof GetNetworkResourcesRequestSchema>

export const RouteTableIdentifierSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        TransitGatewayRouteTableArn: v.intersect([
          TransitGatewayRouteTableArnSchema,
          v.pipe(v.any(), v.description('The ARN of the transit gateway route table.')),
        ]),
        CoreNetworkSegmentEdge: v.intersect([
          CoreNetworkSegmentEdgeIdentifierSchema,
          v.pipe(v.any(), v.description('The segment edge in a core network.')),
        ]),
      }),
    ),
    v.description('Describes a route table.'),
  ),
  v.metadata({ ref: 'RouteTableIdentifier' }),
)

export type RouteTableIdentifier = v.InferOutput<typeof RouteTableIdentifierSchema>

export const RouteStateListSchema = v.pipe(
  v.array(RouteStateSchema),
  v.metadata({ ref: 'RouteStateList' }),
)

export type RouteStateList = v.InferOutput<typeof RouteStateListSchema>

export const RouteTypeListSchema = v.pipe(
  v.array(RouteTypeSchema),
  v.metadata({ ref: 'RouteTypeList' }),
)

export type RouteTypeList = v.InferOutput<typeof RouteTypeListSchema>

export const GetNetworkRoutesRequestSchema = v.pipe(
  v.object({
    RouteTableIdentifier: v.intersect([
      RouteTableIdentifierSchema,
      v.pipe(v.any(), v.description('The ID of the route table.')),
    ]),
    ExactCidrMatches: v.optional(
      v.intersect([
        ConstrainedStringListSchema,
        v.pipe(v.any(), v.description('An exact CIDR block.')),
      ]),
    ),
    LongestPrefixMatches: v.optional(
      v.intersect([
        ConstrainedStringListSchema,
        v.pipe(
          v.any(),
          v.description('The most specific route that matches the traffic (longest prefix match).'),
        ),
      ]),
    ),
    SubnetOfMatches: v.optional(
      v.intersect([
        ConstrainedStringListSchema,
        v.pipe(
          v.any(),
          v.description('The routes with a subnet that match the specified CIDR filter.'),
        ),
      ]),
    ),
    SupernetOfMatches: v.optional(
      v.intersect([
        ConstrainedStringListSchema,
        v.pipe(
          v.any(),
          v.description(
            'The routes with a CIDR that encompasses the CIDR filter. Example: If you specify 10.0.1.0/30, then the result returns 10.0.1.0/29.',
          ),
        ),
      ]),
    ),
    PrefixListIds: v.optional(
      v.intersect([
        ConstrainedStringListSchema,
        v.pipe(v.any(), v.description('The IDs of the prefix lists.')),
      ]),
    ),
    States: v.optional(
      v.intersect([RouteStateListSchema, v.pipe(v.any(), v.description('The route states.'))]),
    ),
    Types: v.optional(
      v.intersect([RouteTypeListSchema, v.pipe(v.any(), v.description('The route types.'))]),
    ),
    DestinationFilters: v.optional(
      v.intersect([
        FilterMapSchema,
        v.pipe(
          v.any(),
          v.description(
            'Filter by route table destination. Possible Values: TRANSIT_GATEWAY_ATTACHMENT_ID, RESOURCE_ID, or RESOURCE_TYPE.',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'GetNetworkRoutesRequest' }),
)

export type GetNetworkRoutesRequest = v.InferOutput<typeof GetNetworkRoutesRequestSchema>

export const GetNetworkTelemetryRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'GetNetworkTelemetryRequest' }),
)

export type GetNetworkTelemetryRequest = v.InferOutput<typeof GetNetworkTelemetryRequestSchema>

export const GetResourcePolicyRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'GetResourcePolicyRequest' }),
)

export type GetResourcePolicyRequest = v.InferOutput<typeof GetResourcePolicyRequestSchema>

export const GetRouteAnalysisRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'GetRouteAnalysisRequest' }),
)

export type GetRouteAnalysisRequest = v.InferOutput<typeof GetRouteAnalysisRequestSchema>

export const GetSiteToSiteVpnAttachmentRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'GetSiteToSiteVpnAttachmentRequest' }),
)

export type GetSiteToSiteVpnAttachmentRequest = v.InferOutput<
  typeof GetSiteToSiteVpnAttachmentRequestSchema
>

export const SiteIdListSchema = v.pipe(v.array(SiteIdSchema), v.metadata({ ref: 'SiteIdList' }))

export type SiteIdList = v.InferOutput<typeof SiteIdListSchema>

export const GetSitesRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'GetSitesRequest' }),
)

export type GetSitesRequest = v.InferOutput<typeof GetSitesRequestSchema>

export const TransitGatewayConnectPeerArnListSchema = v.pipe(
  v.array(TransitGatewayConnectPeerArnSchema),
  v.metadata({ ref: 'TransitGatewayConnectPeerArnList' }),
)

export type TransitGatewayConnectPeerArnList = v.InferOutput<
  typeof TransitGatewayConnectPeerArnListSchema
>

export const GetTransitGatewayConnectPeerAssociationsRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'GetTransitGatewayConnectPeerAssociationsRequest' }),
)

export type GetTransitGatewayConnectPeerAssociationsRequest = v.InferOutput<
  typeof GetTransitGatewayConnectPeerAssociationsRequestSchema
>

export const GetTransitGatewayPeeringRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'GetTransitGatewayPeeringRequest' }),
)

export type GetTransitGatewayPeeringRequest = v.InferOutput<
  typeof GetTransitGatewayPeeringRequestSchema
>

export const TransitGatewayArnListSchema = v.pipe(
  v.array(TransitGatewayArnSchema),
  v.metadata({ ref: 'TransitGatewayArnList' }),
)

export type TransitGatewayArnList = v.InferOutput<typeof TransitGatewayArnListSchema>

export const GetTransitGatewayRegistrationsRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'GetTransitGatewayRegistrationsRequest' }),
)

export type GetTransitGatewayRegistrationsRequest = v.InferOutput<
  typeof GetTransitGatewayRegistrationsRequestSchema
>

export const GetTransitGatewayRouteTableAttachmentRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'GetTransitGatewayRouteTableAttachmentRequest' }),
)

export type GetTransitGatewayRouteTableAttachmentRequest = v.InferOutput<
  typeof GetTransitGatewayRouteTableAttachmentRequestSchema
>

export const GetVpcAttachmentRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'GetVpcAttachmentRequest' }),
)

export type GetVpcAttachmentRequest = v.InferOutput<typeof GetVpcAttachmentRequestSchema>

export const ListAttachmentsRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'ListAttachmentsRequest' }),
)

export type ListAttachmentsRequest = v.InferOutput<typeof ListAttachmentsRequestSchema>

export const ListConnectPeersRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'ListConnectPeersRequest' }),
)

export type ListConnectPeersRequest = v.InferOutput<typeof ListConnectPeersRequestSchema>

export const ListCoreNetworkPolicyVersionsRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'ListCoreNetworkPolicyVersionsRequest' }),
)

export type ListCoreNetworkPolicyVersionsRequest = v.InferOutput<
  typeof ListCoreNetworkPolicyVersionsRequestSchema
>

export const ListCoreNetworksRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'ListCoreNetworksRequest' }),
)

export type ListCoreNetworksRequest = v.InferOutput<typeof ListCoreNetworksRequestSchema>

export const ListOrganizationServiceAccessStatusRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'ListOrganizationServiceAccessStatusRequest' }),
)

export type ListOrganizationServiceAccessStatusRequest = v.InferOutput<
  typeof ListOrganizationServiceAccessStatusRequestSchema
>

export const ListPeeringsRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'ListPeeringsRequest' }),
)

export type ListPeeringsRequest = v.InferOutput<typeof ListPeeringsRequestSchema>

export const ListTagsForResourceRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'ListTagsForResourceRequest' }),
)

export type ListTagsForResourceRequest = v.InferOutput<typeof ListTagsForResourceRequestSchema>

export const PutCoreNetworkPolicyRequestSchema = v.pipe(
  v.object({
    PolicyDocument: v.intersect([
      CoreNetworkPolicyDocumentSchema,
      v.pipe(v.any(), v.description('The policy document.')),
    ]),
    Description: v.optional(
      v.intersect([
        ConstrainedStringSchema,
        v.pipe(v.any(), v.description('a core network policy description.')),
      ]),
    ),
    LatestVersionId: v.optional(
      v.intersect([
        IntegerSchema,
        v.pipe(v.any(), v.description('The ID of a core network policy. ')),
      ]),
    ),
    ClientToken: v.optional(
      v.intersect([
        ClientTokenSchema,
        v.pipe(v.any(), v.description('The client token associated with the request.')),
      ]),
    ),
  }),
  v.metadata({ ref: 'PutCoreNetworkPolicyRequest' }),
)

export type PutCoreNetworkPolicyRequest = v.InferOutput<typeof PutCoreNetworkPolicyRequestSchema>

export const PutResourcePolicyRequestSchema = v.pipe(
  v.object({
    PolicyDocument: v.intersect([
      ResourcePolicyDocumentSchema,
      v.pipe(v.any(), v.description('The JSON resource policy document.')),
    ]),
  }),
  v.metadata({ ref: 'PutResourcePolicyRequest' }),
)

export type PutResourcePolicyRequest = v.InferOutput<typeof PutResourcePolicyRequestSchema>

export const ReasonContextKeySchema = v.pipe(
  v.pipe(v.string(), v.regex(/[\s\S]*/), v.minCodePoints(0), v.maxCodePoints(10000000)),
  v.metadata({ ref: 'ReasonContextKey' }),
)

export type ReasonContextKey = v.InferOutput<typeof ReasonContextKeySchema>

export const RegisterTransitGatewayRequestSchema = v.pipe(
  v.object({
    TransitGatewayArn: v.intersect([
      TransitGatewayArnSchema,
      v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the transit gateway.')),
    ]),
  }),
  v.metadata({ ref: 'RegisterTransitGatewayRequest' }),
)

export type RegisterTransitGatewayRequest = v.InferOutput<
  typeof RegisterTransitGatewayRequestSchema
>

export const RejectAttachmentRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'RejectAttachmentRequest' }),
)

export type RejectAttachmentRequest = v.InferOutput<typeof RejectAttachmentRequestSchema>

export const RestoreCoreNetworkPolicyVersionRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'RestoreCoreNetworkPolicyVersionRequest' }),
)

export type RestoreCoreNetworkPolicyVersionRequest = v.InferOutput<
  typeof RestoreCoreNetworkPolicyVersionRequestSchema
>

export const RouteAnalysisEndpointOptionsSpecificationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        TransitGatewayAttachmentArn: v.intersect([
          TransitGatewayAttachmentArnSchema,
          v.pipe(v.any(), v.description('The ARN of the transit gateway attachment.')),
        ]),
        IpAddress: v.intersect([
          IPAddressSchema,
          v.pipe(v.any(), v.description('The IP address.')),
        ]),
      }),
    ),
    v.description('Describes a source or a destination.'),
  ),
  v.metadata({ ref: 'RouteAnalysisEndpointOptionsSpecification' }),
)

export type RouteAnalysisEndpointOptionsSpecification = v.InferOutput<
  typeof RouteAnalysisEndpointOptionsSpecificationSchema
>

export const StartOrganizationServiceAccessUpdateRequestSchema = v.pipe(
  v.object({
    Action: v.intersect([
      ActionSchema,
      v.pipe(
        v.any(),
        v.description(
          'The action to take for the update request. This can be either <code>ENABLE</code> or <code>DISABLE</code>.',
        ),
      ),
    ]),
  }),
  v.metadata({ ref: 'StartOrganizationServiceAccessUpdateRequest' }),
)

export type StartOrganizationServiceAccessUpdateRequest = v.InferOutput<
  typeof StartOrganizationServiceAccessUpdateRequestSchema
>

export const StartRouteAnalysisRequestSchema = v.pipe(
  v.object({
    Source: v.intersect([
      RouteAnalysisEndpointOptionsSpecificationSchema,
      v.pipe(v.any(), v.description('The source from which traffic originates.')),
    ]),
    Destination: v.intersect([
      RouteAnalysisEndpointOptionsSpecificationSchema,
      v.pipe(v.any(), v.description('The destination.')),
    ]),
    IncludeReturnPath: v.optional(
      v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            'Indicates whether to analyze the return path. The default is <code>false</code>.',
          ),
        ),
      ]),
    ),
    UseMiddleboxes: v.optional(
      v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            'Indicates whether to include the location of middlebox appliances in the route analysis. The default is <code>false</code>.',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'StartRouteAnalysisRequest' }),
)

export type StartRouteAnalysisRequest = v.InferOutput<typeof StartRouteAnalysisRequestSchema>

export const TagKeyListSchema = v.pipe(v.array(TagKeySchema), v.metadata({ ref: 'TagKeyList' }))

export type TagKeyList = v.InferOutput<typeof TagKeyListSchema>

export const TagResourceRequestSchema = v.pipe(
  v.object({
    Tags: v.intersect([
      TagListSchema,
      v.pipe(v.any(), v.description('The tags to apply to the specified resource.')),
    ]),
  }),
  v.metadata({ ref: 'TagResourceRequest' }),
)

export type TagResourceRequest = v.InferOutput<typeof TagResourceRequestSchema>

export const UntagResourceRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'UntagResourceRequest' }),
)

export type UntagResourceRequest = v.InferOutput<typeof UntagResourceRequestSchema>

export const UpdateConnectionRequestSchema = v.pipe(
  v.partial(
    v.object({
      LinkId: v.intersect([
        LinkIdSchema,
        v.pipe(
          v.any(),
          v.description('The ID of the link for the first device in the connection.'),
        ),
      ]),
      ConnectedLinkId: v.intersect([
        LinkIdSchema,
        v.pipe(
          v.any(),
          v.description('The ID of the link for the second device in the connection.'),
        ),
      ]),
      Description: v.intersect([
        ConstrainedStringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>A description of the connection.</p> <p>Length Constraints: Maximum length of 256 characters.</p>',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'UpdateConnectionRequest' }),
)

export type UpdateConnectionRequest = v.InferOutput<typeof UpdateConnectionRequestSchema>

export const UpdateCoreNetworkRequestSchema = v.pipe(
  v.partial(
    v.object({
      Description: v.intersect([
        ConstrainedStringSchema,
        v.pipe(v.any(), v.description('The description of the update.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'UpdateCoreNetworkRequest' }),
)

export type UpdateCoreNetworkRequest = v.InferOutput<typeof UpdateCoreNetworkRequestSchema>

export const UpdateDeviceRequestSchema = v.pipe(
  v.partial(
    v.object({
      AWSLocation: v.intersect([
        AWSLocationSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Web Services location of the device, if applicable. For an on-premises device, you can omit this parameter.',
          ),
        ),
      ]),
      Description: v.intersect([
        ConstrainedStringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>A description of the device.</p> <p>Constraints: Maximum length of 256 characters.</p>',
          ),
        ),
      ]),
      Type: v.intersect([
        ConstrainedStringSchema,
        v.pipe(v.any(), v.description('The type of the device.')),
      ]),
      Vendor: v.intersect([
        ConstrainedStringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The vendor of the device.</p> <p>Constraints: Maximum length of 128 characters.</p>',
          ),
        ),
      ]),
      Model: v.intersect([
        ConstrainedStringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The model of the device.</p> <p>Constraints: Maximum length of 128 characters.</p>',
          ),
        ),
      ]),
      SerialNumber: v.intersect([
        ConstrainedStringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The serial number of the device.</p> <p>Constraints: Maximum length of 128 characters.</p>',
          ),
        ),
      ]),
      Location: LocationSchema,
      SiteId: v.intersect([SiteIdSchema, v.pipe(v.any(), v.description('The ID of the site.'))]),
    }),
  ),
  v.metadata({ ref: 'UpdateDeviceRequest' }),
)

export type UpdateDeviceRequest = v.InferOutput<typeof UpdateDeviceRequestSchema>

export const UpdateGlobalNetworkRequestSchema = v.pipe(
  v.partial(
    v.object({
      Description: v.intersect([
        ConstrainedStringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>A description of the global network.</p> <p>Constraints: Maximum length of 256 characters.</p>',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'UpdateGlobalNetworkRequest' }),
)

export type UpdateGlobalNetworkRequest = v.InferOutput<typeof UpdateGlobalNetworkRequestSchema>

export const UpdateLinkRequestSchema = v.pipe(
  v.partial(
    v.object({
      Description: v.intersect([
        ConstrainedStringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>A description of the link.</p> <p>Constraints: Maximum length of 256 characters.</p>',
          ),
        ),
      ]),
      Type: v.intersect([
        ConstrainedStringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The type of the link.</p> <p>Constraints: Maximum length of 128 characters.</p>',
          ),
        ),
      ]),
      Bandwidth: v.intersect([
        BandwidthSchema,
        v.pipe(v.any(), v.description('The upload and download speed in Mbps. ')),
      ]),
      Provider: v.intersect([
        ConstrainedStringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The provider of the link.</p> <p>Constraints: Maximum length of 128 characters.</p>',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'UpdateLinkRequest' }),
)

export type UpdateLinkRequest = v.InferOutput<typeof UpdateLinkRequestSchema>

export const UpdateNetworkResourceMetadataRequestSchema = v.pipe(
  v.object({
    Metadata: v.intersect([
      NetworkResourceMetadataMapSchema,
      v.pipe(v.any(), v.description('The resource metadata.')),
    ]),
  }),
  v.metadata({ ref: 'UpdateNetworkResourceMetadataRequest' }),
)

export type UpdateNetworkResourceMetadataRequest = v.InferOutput<
  typeof UpdateNetworkResourceMetadataRequestSchema
>

export const UpdateSiteRequestSchema = v.pipe(
  v.partial(
    v.object({
      Description: v.intersect([
        ConstrainedStringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>A description of your site.</p> <p>Constraints: Maximum length of 256 characters.</p>',
          ),
        ),
      ]),
      Location: v.intersect([
        LocationSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The site location:</p> <ul> <li> <p> <code>Address</code>: The physical address of the site.</p> </li> <li> <p> <code>Latitude</code>: The latitude of the site. </p> </li> <li> <p> <code>Longitude</code>: The longitude of the site.</p> </li> </ul>',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'UpdateSiteRequest' }),
)

export type UpdateSiteRequest = v.InferOutput<typeof UpdateSiteRequestSchema>

export const UpdateVpcAttachmentRequestSchema = v.pipe(
  v.partial(
    v.object({
      AddSubnetArns: v.intersect([
        SubnetArnListSchema,
        v.pipe(v.any(), v.description('Adds a subnet ARN to the VPC attachment.')),
      ]),
      RemoveSubnetArns: v.intersect([
        SubnetArnListSchema,
        v.pipe(v.any(), v.description('Removes a subnet ARN from the attachment.')),
      ]),
      Options: v.intersect([
        VpcOptionsSchema,
        v.pipe(v.any(), v.description('Additional options for updating the VPC attachment. ')),
      ]),
    }),
  ),
  v.metadata({ ref: 'UpdateVpcAttachmentRequest' }),
)

export type UpdateVpcAttachmentRequest = v.InferOutput<typeof UpdateVpcAttachmentRequestSchema>

export const XAmzContentSha256ParamsSchema = resolver(v.string())
export const XAmzDateParamsSchema = resolver(v.string())
export const XAmzAlgorithmParamsSchema = resolver(v.string())
export const XAmzCredentialParamsSchema = resolver(v.string())
export const XAmzSecurityTokenParamsSchema = resolver(v.string())
export const XAmzSignatureParamsSchema = resolver(v.string())
export const XAmzSignedHeadersParamsSchema = resolver(v.string())

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}
