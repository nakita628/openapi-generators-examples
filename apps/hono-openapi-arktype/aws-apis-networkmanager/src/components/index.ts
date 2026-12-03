import { resolver } from 'hono-openapi'
import { type } from 'arktype'

declare global {
  interface ArkEnv {
    meta(): { ref?: string }
  }
}

export const CoreNetworkIdSchema = type('string')
  .and(/^core-network-([0-9a-f]{8,17})$/)
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
  .configure({ ref: 'CoreNetworkId' })

export type CoreNetworkId = typeof CoreNetworkIdSchema.infer

export const CoreNetworkArnSchema = type('string')
  .and(/[\s\S]*/)
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'))
  .configure({ ref: 'CoreNetworkArn' })

export type CoreNetworkArn = typeof CoreNetworkArnSchema.infer

export const AttachmentIdSchema = type('string')
  .and(/^attachment-([0-9a-f]{8,17})$/)
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
  .configure({ ref: 'AttachmentId' })

export type AttachmentId = typeof AttachmentIdSchema.infer

export const AWSAccountIdSchema = type('string')
  .and(/[\s\S]*/)
  .narrow((data, ctx) => [...data].length === 12 || ctx.mustBe('exactly 12 characters'))
  .configure({ ref: 'AWSAccountId' })

export type AWSAccountId = typeof AWSAccountIdSchema.infer

export const AttachmentTypeSchema = type(
  "'CONNECT' | 'SITE_TO_SITE_VPN' | 'VPC' | 'TRANSIT_GATEWAY_ROUTE_TABLE'",
).configure({ ref: 'AttachmentType' })

export type AttachmentType = typeof AttachmentTypeSchema.infer

export const AttachmentStateSchema = type(
  "'REJECTED' | 'PENDING_ATTACHMENT_ACCEPTANCE' | 'CREATING' | 'FAILED' | 'AVAILABLE' | 'UPDATING' | 'PENDING_NETWORK_UPDATE' | 'PENDING_TAG_ACCEPTANCE' | 'DELETING'",
).configure({ ref: 'AttachmentState' })

export type AttachmentState = typeof AttachmentStateSchema.infer

export const ExternalRegionCodeSchema = type('string')
  .and(/[\s\S]*/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 63 || ctx.mustBe('at most 63 characters'))
  .configure({ ref: 'ExternalRegionCode' })

export type ExternalRegionCode = typeof ExternalRegionCodeSchema.infer

export const ResourceArnSchema = type('string')
  .and(/[\s\S]*/)
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 1500 || ctx.mustBe('at most 1500 characters'))
  .configure({ ref: 'ResourceArn' })

export type ResourceArn = typeof ResourceArnSchema.infer

export const IntegerSchema = type('number.integer').configure({ ref: 'Integer' })

export type Integer = typeof IntegerSchema.infer

export const ConstrainedStringSchema = type('string')
  .and(/[\s\S]*/)
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
  .configure({ ref: 'ConstrainedString' })

export type ConstrainedString = typeof ConstrainedStringSchema.infer

export const TagKeySchema = type('string')
  .and(/[\s\S]*/)
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 10000000 || ctx.mustBe('at most 10000000 characters'))
  .configure({ ref: 'TagKey' })

export type TagKey = typeof TagKeySchema.infer

export const TagValueSchema = type('string')
  .and(/[\s\S]*/)
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 10000000 || ctx.mustBe('at most 10000000 characters'))
  .configure({ ref: 'TagValue' })

export type TagValue = typeof TagValueSchema.infer

export const TagSchema = type({
  'Key?': type(TagKeySchema).and(
    type('unknown').describe(
      '<p>The tag key.</p> <p>Constraints: Maximum length of 128 characters.</p>',
    ),
  ),
  'Value?': type(TagValueSchema).and(
    type('unknown').describe(
      '<p>The tag value.</p> <p>Constraints: Maximum length of 256 characters.</p>',
    ),
  ),
})
  .describe('Describes a tag.')
  .configure({ ref: 'Tag' })

export type Tag = typeof TagSchema.infer

export const TagListSchema = type(TagSchema).array().configure({ ref: 'TagList' })

export type TagList = typeof TagListSchema.infer

export const ProposedSegmentChangeSchema = type({
  'Tags?': type(TagListSchema).and(
    type('unknown').describe('The list of key-value tags that changed for the segment.'),
  ),
  'AttachmentPolicyRuleNumber?': type(IntegerSchema).and(
    type('unknown').describe('The rule number in the policy document that applies to this change.'),
  ),
  'SegmentName?': type(ConstrainedStringSchema).and(
    type('unknown').describe('The name of the segment to change.'),
  ),
})
  .describe(
    'Describes a proposed segment change. In some cases, the segment change must first be evaluated and accepted. ',
  )
  .configure({ ref: 'ProposedSegmentChange' })

export type ProposedSegmentChange = typeof ProposedSegmentChangeSchema.infer

export const DateTimeSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
).configure({ ref: 'DateTime' })

export type DateTime = typeof DateTimeSchema.infer

export const AttachmentSchema = type({
  'CoreNetworkId?': type(CoreNetworkIdSchema).and(
    type('unknown').describe('The ID of a core network.'),
  ),
  'CoreNetworkArn?': type(CoreNetworkArnSchema).and(
    type('unknown').describe('The ARN of a core network.'),
  ),
  'AttachmentId?': type(AttachmentIdSchema).and(
    type('unknown').describe('The ID of the attachment.'),
  ),
  'OwnerAccountId?': type(AWSAccountIdSchema).and(
    type('unknown').describe('The ID of the attachment account owner.'),
  ),
  'AttachmentType?': type(AttachmentTypeSchema).and(
    type('unknown').describe('The type of attachment.'),
  ),
  'State?': type(AttachmentStateSchema).and(
    type('unknown').describe('The state of the attachment.'),
  ),
  'EdgeLocation?': type(ExternalRegionCodeSchema).and(
    type('unknown').describe('The Region where the edge is located.'),
  ),
  'ResourceArn?': type(ResourceArnSchema).and(
    type('unknown').describe('The attachment resource ARN.'),
  ),
  'AttachmentPolicyRuleNumber?': type(IntegerSchema).and(
    type('unknown').describe('The policy rule number associated with the attachment.'),
  ),
  'SegmentName?': type(ConstrainedStringSchema).and(
    type('unknown').describe('The name of the segment attachment.'),
  ),
  'Tags?': type(TagListSchema).and(
    type('unknown').describe('The tags associated with the attachment.'),
  ),
  'ProposedSegmentChange?': type(ProposedSegmentChangeSchema).and(
    type('unknown').describe('The attachment to move from one segment to another.'),
  ),
  'CreatedAt?': type(DateTimeSchema).and(
    type('unknown').describe('The timestamp when the attachment was created.'),
  ),
  'UpdatedAt?': type(DateTimeSchema).and(
    type('unknown').describe('The timestamp when the attachment was last updated.'),
  ),
})
  .describe('Describes a core network attachment.')
  .configure({ ref: 'Attachment' })

export type Attachment = typeof AttachmentSchema.infer

export const AcceptAttachmentResponseSchema = type({
  'Attachment?': type(AttachmentSchema).and(
    type('unknown').describe('The response to the attachment request. '),
  ),
}).configure({ ref: 'AcceptAttachmentResponse' })

export type AcceptAttachmentResponse = typeof AcceptAttachmentResponseSchema.infer

export const ValidationExceptionSchema = type('unknown').configure({ ref: 'ValidationException' })

export type ValidationException = typeof ValidationExceptionSchema.infer

export const AccessDeniedExceptionSchema = type('unknown').configure({
  ref: 'AccessDeniedException',
})

export type AccessDeniedException = typeof AccessDeniedExceptionSchema.infer

export const ResourceNotFoundExceptionSchema = type('unknown').configure({
  ref: 'ResourceNotFoundException',
})

export type ResourceNotFoundException = typeof ResourceNotFoundExceptionSchema.infer

export const ConflictExceptionSchema = type('unknown').configure({ ref: 'ConflictException' })

export type ConflictException = typeof ConflictExceptionSchema.infer

export const ThrottlingExceptionSchema = type('unknown').configure({ ref: 'ThrottlingException' })

export type ThrottlingException = typeof ThrottlingExceptionSchema.infer

export const InternalServerExceptionSchema = type('unknown').configure({
  ref: 'InternalServerException',
})

export type InternalServerException = typeof InternalServerExceptionSchema.infer

export const ConnectPeerIdSchema = type('string')
  .and(/^connect-peer-([0-9a-f]{8,17})$/)
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
  .configure({ ref: 'ConnectPeerId' })

export type ConnectPeerId = typeof ConnectPeerIdSchema.infer

export const GlobalNetworkIdSchema = type('string')
  .and(/[\s\S]*/)
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
  .configure({ ref: 'GlobalNetworkId' })

export type GlobalNetworkId = typeof GlobalNetworkIdSchema.infer

export const DeviceIdSchema = type('string')
  .and(/[\s\S]*/)
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
  .configure({ ref: 'DeviceId' })

export type DeviceId = typeof DeviceIdSchema.infer

export const LinkIdSchema = type('string')
  .and(/[\s\S]*/)
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
  .configure({ ref: 'LinkId' })

export type LinkId = typeof LinkIdSchema.infer

export const ConnectPeerAssociationStateSchema = type(
  "'PENDING' | 'AVAILABLE' | 'DELETING' | 'DELETED'",
).configure({ ref: 'ConnectPeerAssociationState' })

export type ConnectPeerAssociationState = typeof ConnectPeerAssociationStateSchema.infer

export const ConnectPeerAssociationSchema = type({
  'ConnectPeerId?': type(ConnectPeerIdSchema).and(
    type('unknown').describe('The ID of the Connect peer.'),
  ),
  'GlobalNetworkId?': type(GlobalNetworkIdSchema).and(
    type('unknown').describe('The ID of the global network.'),
  ),
  'DeviceId?': type(DeviceIdSchema).and(
    type('unknown').describe('The ID of the device to connect to.'),
  ),
  'LinkId?': type(LinkIdSchema).and(type('unknown').describe('The ID of the link.')),
  'State?': type(ConnectPeerAssociationStateSchema).and(
    type('unknown').describe('The state of the Connect peer association.'),
  ),
})
  .describe('Describes a core network Connect peer association.')
  .configure({ ref: 'ConnectPeerAssociation' })

export type ConnectPeerAssociation = typeof ConnectPeerAssociationSchema.infer

export const AssociateConnectPeerResponseSchema = type({
  'ConnectPeerAssociation?': type(ConnectPeerAssociationSchema).and(
    type('unknown').describe('The response to the Connect peer request.'),
  ),
}).configure({ ref: 'AssociateConnectPeerResponse' })

export type AssociateConnectPeerResponse = typeof AssociateConnectPeerResponseSchema.infer

export const ServiceQuotaExceededExceptionSchema = type('unknown').configure({
  ref: 'ServiceQuotaExceededException',
})

export type ServiceQuotaExceededException = typeof ServiceQuotaExceededExceptionSchema.infer

export const CustomerGatewayArnSchema = type('string')
  .and(/[\s\S]*/)
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'))
  .configure({ ref: 'CustomerGatewayArn' })

export type CustomerGatewayArn = typeof CustomerGatewayArnSchema.infer

export const CustomerGatewayAssociationStateSchema = type(
  "'PENDING' | 'AVAILABLE' | 'DELETING' | 'DELETED'",
).configure({ ref: 'CustomerGatewayAssociationState' })

export type CustomerGatewayAssociationState = typeof CustomerGatewayAssociationStateSchema.infer

export const CustomerGatewayAssociationSchema = type({
  'CustomerGatewayArn?': type(CustomerGatewayArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the customer gateway.'),
  ),
  'GlobalNetworkId?': type(GlobalNetworkIdSchema).and(
    type('unknown').describe('The ID of the global network.'),
  ),
  'DeviceId?': type(DeviceIdSchema).and(type('unknown').describe('The ID of the device.')),
  'LinkId?': type(LinkIdSchema).and(type('unknown').describe('The ID of the link.')),
  'State?': type(CustomerGatewayAssociationStateSchema).and(
    type('unknown').describe('The association state.'),
  ),
})
  .describe('Describes the association between a customer gateway, a device, and a link.')
  .configure({ ref: 'CustomerGatewayAssociation' })

export type CustomerGatewayAssociation = typeof CustomerGatewayAssociationSchema.infer

export const AssociateCustomerGatewayResponseSchema = type({
  'CustomerGatewayAssociation?': type(CustomerGatewayAssociationSchema).and(
    type('unknown').describe('The customer gateway association.'),
  ),
}).configure({ ref: 'AssociateCustomerGatewayResponse' })

export type AssociateCustomerGatewayResponse = typeof AssociateCustomerGatewayResponseSchema.infer

export const LinkAssociationStateSchema = type(
  "'PENDING' | 'AVAILABLE' | 'DELETING' | 'DELETED'",
).configure({ ref: 'LinkAssociationState' })

export type LinkAssociationState = typeof LinkAssociationStateSchema.infer

export const LinkAssociationSchema = type({
  'GlobalNetworkId?': type(GlobalNetworkIdSchema).and(
    type('unknown').describe('The ID of the global network.'),
  ),
  'DeviceId?': type(DeviceIdSchema).and(
    type('unknown').describe('The device ID for the link association.'),
  ),
  'LinkId?': type(LinkIdSchema).and(type('unknown').describe('The ID of the link.')),
  'LinkAssociationState?': type(LinkAssociationStateSchema).and(
    type('unknown').describe('The state of the association.'),
  ),
})
  .describe('Describes the association between a device and a link.')
  .configure({ ref: 'LinkAssociation' })

export type LinkAssociation = typeof LinkAssociationSchema.infer

export const AssociateLinkResponseSchema = type({
  'LinkAssociation?': type(LinkAssociationSchema).and(
    type('unknown').describe('The link association.'),
  ),
}).configure({ ref: 'AssociateLinkResponse' })

export type AssociateLinkResponse = typeof AssociateLinkResponseSchema.infer

export const TransitGatewayConnectPeerArnSchema = type('string')
  .and(/[\s\S]*/)
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'))
  .configure({ ref: 'TransitGatewayConnectPeerArn' })

export type TransitGatewayConnectPeerArn = typeof TransitGatewayConnectPeerArnSchema.infer

export const TransitGatewayConnectPeerAssociationStateSchema = type(
  "'PENDING' | 'AVAILABLE' | 'DELETING' | 'DELETED'",
).configure({ ref: 'TransitGatewayConnectPeerAssociationState' })

export type TransitGatewayConnectPeerAssociationState =
  typeof TransitGatewayConnectPeerAssociationStateSchema.infer

export const TransitGatewayConnectPeerAssociationSchema = type({
  'TransitGatewayConnectPeerArn?': type(TransitGatewayConnectPeerArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the transit gateway Connect peer.'),
  ),
  'GlobalNetworkId?': type(GlobalNetworkIdSchema).and(
    type('unknown').describe('The ID of the global network.'),
  ),
  'DeviceId?': type(DeviceIdSchema).and(type('unknown').describe('The ID of the device.')),
  'LinkId?': type(LinkIdSchema).and(type('unknown').describe('The ID of the link.')),
  'State?': type(TransitGatewayConnectPeerAssociationStateSchema).and(
    type('unknown').describe('The state of the association.'),
  ),
})
  .describe('Describes a transit gateway Connect peer association.')
  .configure({ ref: 'TransitGatewayConnectPeerAssociation' })

export type TransitGatewayConnectPeerAssociation =
  typeof TransitGatewayConnectPeerAssociationSchema.infer

export const AssociateTransitGatewayConnectPeerResponseSchema = type({
  'TransitGatewayConnectPeerAssociation?': type(TransitGatewayConnectPeerAssociationSchema).and(
    type('unknown').describe('The transit gateway Connect peer association.'),
  ),
}).configure({ ref: 'AssociateTransitGatewayConnectPeerResponse' })

export type AssociateTransitGatewayConnectPeerResponse =
  typeof AssociateTransitGatewayConnectPeerResponseSchema.infer

export const TunnelProtocolSchema = type("'GRE'").configure({ ref: 'TunnelProtocol' })

export type TunnelProtocol = typeof TunnelProtocolSchema.infer

export const ConnectAttachmentOptionsSchema = type({
  'Protocol?': type(TunnelProtocolSchema).and(
    type('unknown').describe('The protocol used for the attachment connection.'),
  ),
})
  .describe('Describes a core network Connect attachment options.')
  .configure({ ref: 'ConnectAttachmentOptions' })

export type ConnectAttachmentOptions = typeof ConnectAttachmentOptionsSchema.infer

export const ConnectAttachmentSchema = type({
  'Attachment?': type(AttachmentSchema).and(type('unknown').describe('The attachment details.')),
  'TransportAttachmentId?': type(AttachmentIdSchema).and(
    type('unknown').describe('The ID of the transport attachment.'),
  ),
  'Options?': type(ConnectAttachmentOptionsSchema).and(
    type('unknown').describe('Options for connecting an attachment.'),
  ),
})
  .describe('Describes a core network Connect attachment.')
  .configure({ ref: 'ConnectAttachment' })

export type ConnectAttachment = typeof ConnectAttachmentSchema.infer

export const CreateConnectAttachmentResponseSchema = type({
  'ConnectAttachment?': type(ConnectAttachmentSchema).and(
    type('unknown').describe('The response to a Connect attachment request.'),
  ),
}).configure({ ref: 'CreateConnectAttachmentResponse' })

export type CreateConnectAttachmentResponse = typeof CreateConnectAttachmentResponseSchema.infer

export const ConnectPeerStateSchema = type(
  "'CREATING' | 'FAILED' | 'AVAILABLE' | 'DELETING'",
).configure({ ref: 'ConnectPeerState' })

export type ConnectPeerState = typeof ConnectPeerStateSchema.infer

export const IPAddressSchema = type('string')
  .and(/[\s\S]*/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
  .configure({ ref: 'IPAddress' })

export type IPAddress = typeof IPAddressSchema.infer

export const ConstrainedStringListSchema = type(ConstrainedStringSchema)
  .array()
  .configure({ ref: 'ConstrainedStringList' })

export type ConstrainedStringList = typeof ConstrainedStringListSchema.infer

export const LongSchema = type('number.integer').configure({ ref: 'Long' })

export type Long = typeof LongSchema.infer

export const ConnectPeerBgpConfigurationSchema = type({
  'CoreNetworkAsn?': type(LongSchema).and(
    type('unknown').describe('The ASN of the Coret Network.'),
  ),
  'PeerAsn?': type(LongSchema).and(type('unknown').describe('The ASN of the Connect peer.')),
  'CoreNetworkAddress?': type(IPAddressSchema).and(
    type('unknown').describe('The address of a core network.'),
  ),
  'PeerAddress?': type(IPAddressSchema).and(
    type('unknown').describe('The address of a core network Connect peer.'),
  ),
})
  .describe('Describes a core network BGP configuration.')
  .configure({ ref: 'ConnectPeerBgpConfiguration' })

export type ConnectPeerBgpConfiguration = typeof ConnectPeerBgpConfigurationSchema.infer

export const ConnectPeerBgpConfigurationListSchema = type(ConnectPeerBgpConfigurationSchema)
  .array()
  .configure({ ref: 'ConnectPeerBgpConfigurationList' })

export type ConnectPeerBgpConfigurationList = typeof ConnectPeerBgpConfigurationListSchema.infer

export const ConnectPeerConfigurationSchema = type({
  'CoreNetworkAddress?': type(IPAddressSchema).and(
    type('unknown').describe('The IP address of a core network.'),
  ),
  'PeerAddress?': type(IPAddressSchema).and(
    type('unknown').describe('The IP address of the Connect peer.'),
  ),
  'InsideCidrBlocks?': type(ConstrainedStringListSchema).and(
    type('unknown').describe('The inside IP addresses used for a Connect peer configuration.'),
  ),
  'Protocol?': type(TunnelProtocolSchema).and(
    type('unknown').describe('The protocol used for a Connect peer configuration.'),
  ),
  'BgpConfigurations?': type(ConnectPeerBgpConfigurationListSchema).and(
    type('unknown').describe('The Connect peer BGP configurations.'),
  ),
})
  .describe('Describes a core network Connect peer configuration.')
  .configure({ ref: 'ConnectPeerConfiguration' })

export type ConnectPeerConfiguration = typeof ConnectPeerConfigurationSchema.infer

export const ConnectPeerSchema = type({
  'CoreNetworkId?': type(CoreNetworkIdSchema).and(
    type('unknown').describe('The ID of a core network.'),
  ),
  'ConnectAttachmentId?': type(AttachmentIdSchema).and(
    type('unknown').describe('The ID of the attachment to connect.'),
  ),
  'ConnectPeerId?': type(ConnectPeerIdSchema).and(
    type('unknown').describe('The ID of the Connect peer.'),
  ),
  'EdgeLocation?': type(ExternalRegionCodeSchema).and(
    type('unknown').describe('The Connect peer Regions where edges are located.'),
  ),
  'State?': type(ConnectPeerStateSchema).and(
    type('unknown').describe('The state of the Connect peer.'),
  ),
  'CreatedAt?': type(DateTimeSchema).and(
    type('unknown').describe('The timestamp when the Connect peer was created.'),
  ),
  'Configuration?': type(ConnectPeerConfigurationSchema).and(
    type('unknown').describe('The configuration of the Connect peer.'),
  ),
  'Tags?': type(TagListSchema).and(
    type('unknown').describe('The list of key-value tags associated with the Connect peer.'),
  ),
})
  .describe('Describes a core network Connect peer.')
  .configure({ ref: 'ConnectPeer' })

export type ConnectPeer = typeof ConnectPeerSchema.infer

export const CreateConnectPeerResponseSchema = type({
  'ConnectPeer?': type(ConnectPeerSchema).and(
    type('unknown').describe('The response to the request.'),
  ),
}).configure({ ref: 'CreateConnectPeerResponse' })

export type CreateConnectPeerResponse = typeof CreateConnectPeerResponseSchema.infer

export const ConnectionIdSchema = type('string')
  .and(/[\s\S]*/)
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
  .configure({ ref: 'ConnectionId' })

export type ConnectionId = typeof ConnectionIdSchema.infer

export const ConnectionArnSchema = type('string')
  .and(/[\s\S]*/)
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'))
  .configure({ ref: 'ConnectionArn' })

export type ConnectionArn = typeof ConnectionArnSchema.infer

export const ConnectionStateSchema = type(
  "'PENDING' | 'AVAILABLE' | 'DELETING' | 'UPDATING'",
).configure({ ref: 'ConnectionState' })

export type ConnectionState = typeof ConnectionStateSchema.infer

export const ConnectionSchema = type({
  'ConnectionId?': type(ConnectionIdSchema).and(
    type('unknown').describe('The ID of the connection.'),
  ),
  'ConnectionArn?': type(ConnectionArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the connection.'),
  ),
  'GlobalNetworkId?': type(GlobalNetworkIdSchema).and(
    type('unknown').describe('The ID of the global network.'),
  ),
  'DeviceId?': type(DeviceIdSchema).and(
    type('unknown').describe('The ID of the first device in the connection.'),
  ),
  'ConnectedDeviceId?': type(DeviceIdSchema).and(
    type('unknown').describe('The ID of the second device in the connection.'),
  ),
  'LinkId?': type(LinkIdSchema).and(
    type('unknown').describe('The ID of the link for the first device in the connection.'),
  ),
  'ConnectedLinkId?': type(LinkIdSchema).and(
    type('unknown').describe('The ID of the link for the second device in the connection.'),
  ),
  'Description?': type(ConstrainedStringSchema).and(
    type('unknown').describe('The description of the connection.'),
  ),
  'CreatedAt?': type(DateTimeSchema).and(
    type('unknown').describe('The date and time that the connection was created.'),
  ),
  'State?': type(ConnectionStateSchema).and(
    type('unknown').describe('The state of the connection.'),
  ),
  'Tags?': type(TagListSchema).and(type('unknown').describe('The tags for the connection.')),
})
  .describe('Describes a connection.')
  .configure({ ref: 'Connection' })

export type Connection = typeof ConnectionSchema.infer

export const CreateConnectionResponseSchema = type({
  'Connection?': type(ConnectionSchema).and(
    type('unknown').describe('Information about the connection.'),
  ),
}).configure({ ref: 'CreateConnectionResponse' })

export type CreateConnectionResponse = typeof CreateConnectionResponseSchema.infer

export const CoreNetworkStateSchema = type(
  "'CREATING' | 'UPDATING' | 'AVAILABLE' | 'DELETING'",
).configure({ ref: 'CoreNetworkState' })

export type CoreNetworkState = typeof CoreNetworkStateSchema.infer

export const ExternalRegionCodeListSchema = type(ExternalRegionCodeSchema)
  .array()
  .configure({ ref: 'ExternalRegionCodeList' })

export type ExternalRegionCodeList = typeof ExternalRegionCodeListSchema.infer

export const CoreNetworkSegmentSchema = type({
  'Name?': type(ConstrainedStringSchema).and(
    type('unknown').describe('The name of a core network segment.'),
  ),
  'EdgeLocations?': type(ExternalRegionCodeListSchema).and(
    type('unknown').describe('The Regions where the edges are located.'),
  ),
  'SharedSegments?': type(ConstrainedStringListSchema).and(
    type('unknown').describe('The shared segments of a core network.'),
  ),
})
  .describe(
    'Describes a core network segment, which are dedicated routes. Only attachments within this segment can communicate with each other.',
  )
  .configure({ ref: 'CoreNetworkSegment' })

export type CoreNetworkSegment = typeof CoreNetworkSegmentSchema.infer

export const CoreNetworkSegmentListSchema = type(CoreNetworkSegmentSchema)
  .array()
  .configure({ ref: 'CoreNetworkSegmentList' })

export type CoreNetworkSegmentList = typeof CoreNetworkSegmentListSchema.infer

export const CoreNetworkEdgeSchema = type({
  'EdgeLocation?': type(ExternalRegionCodeSchema).and(
    type('unknown').describe('The Region where a core network edge is located.'),
  ),
  'Asn?': type(LongSchema).and(type('unknown').describe('The ASN of a core network edge.')),
  'InsideCidrBlocks?': type(ConstrainedStringListSchema).and(
    type('unknown').describe('The inside IP addresses used for core network edges.'),
  ),
})
  .describe('Describes a core network edge.')
  .configure({ ref: 'CoreNetworkEdge' })

export type CoreNetworkEdge = typeof CoreNetworkEdgeSchema.infer

export const CoreNetworkEdgeListSchema = type(CoreNetworkEdgeSchema)
  .array()
  .configure({ ref: 'CoreNetworkEdgeList' })

export type CoreNetworkEdgeList = typeof CoreNetworkEdgeListSchema.infer

export const CoreNetworkSchema = type({
  'GlobalNetworkId?': type(GlobalNetworkIdSchema).and(
    type('unknown').describe('The ID of the global network that your core network is a part of. '),
  ),
  'CoreNetworkId?': type(CoreNetworkIdSchema).and(
    type('unknown').describe('The ID of a core network.'),
  ),
  'CoreNetworkArn?': type(CoreNetworkArnSchema).and(
    type('unknown').describe('The ARN of a core network.'),
  ),
  'Description?': type(ConstrainedStringSchema).and(
    type('unknown').describe('The description of a core network.'),
  ),
  'CreatedAt?': type(DateTimeSchema).and(
    type('unknown').describe('The timestamp when a core network was created.'),
  ),
  'State?': type(CoreNetworkStateSchema).and(
    type('unknown').describe('The current state of a core network.'),
  ),
  'Segments?': type(CoreNetworkSegmentListSchema).and(
    type('unknown').describe('The segments within a core network.'),
  ),
  'Edges?': type(CoreNetworkEdgeListSchema).and(
    type('unknown').describe('The edges within a core network.'),
  ),
  'Tags?': type(TagListSchema).and(
    type('unknown').describe('The list of key-value tags associated with a core network.'),
  ),
})
  .describe('Describes a core network.')
  .configure({ ref: 'CoreNetwork' })

export type CoreNetwork = typeof CoreNetworkSchema.infer

export const CreateCoreNetworkResponseSchema = type({
  'CoreNetwork?': type(CoreNetworkSchema).and(
    type('unknown').describe('Returns details about a core network.'),
  ),
}).configure({ ref: 'CreateCoreNetworkResponse' })

export type CreateCoreNetworkResponse = typeof CreateCoreNetworkResponseSchema.infer

export const CoreNetworkPolicyExceptionSchema = type('unknown').configure({
  ref: 'CoreNetworkPolicyException',
})

export type CoreNetworkPolicyException = typeof CoreNetworkPolicyExceptionSchema.infer

export const DeviceArnSchema = type('string')
  .and(/[\s\S]*/)
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'))
  .configure({ ref: 'DeviceArn' })

export type DeviceArn = typeof DeviceArnSchema.infer

export const SubnetArnSchema = type('string')
  .and(/^arn:[^:]{1,63}:ec2:[^:]{0,63}:[^:]{0,63}:subnet\/subnet-[0-9a-f]{8,17}$|^$/)
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'))
  .configure({ ref: 'SubnetArn' })

export type SubnetArn = typeof SubnetArnSchema.infer

export const AWSLocationSchema = type({
  'Zone?': type(ConstrainedStringSchema).and(
    type('unknown').describe(
      'The Zone that the device is located in. Specify the ID of an Availability Zone, Local Zone, Wavelength Zone, or an Outpost.',
    ),
  ),
  'SubnetArn?': type(SubnetArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the subnet that the device is located in.',
    ),
  ),
})
  .describe('Specifies a location in Amazon Web Services.')
  .configure({ ref: 'AWSLocation' })

export type AWSLocation = typeof AWSLocationSchema.infer

export const LocationSchema = type({
  'Address?': type(ConstrainedStringSchema).and(type('unknown').describe('The physical address.')),
  'Latitude?': type(ConstrainedStringSchema).and(type('unknown').describe('The latitude.')),
  'Longitude?': type(ConstrainedStringSchema).and(type('unknown').describe('The longitude.')),
})
  .describe('Describes a location.')
  .configure({ ref: 'Location' })

export type Location = typeof LocationSchema.infer

export const SiteIdSchema = type('string')
  .and(/[\s\S]*/)
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
  .configure({ ref: 'SiteId' })

export type SiteId = typeof SiteIdSchema.infer

export const DeviceStateSchema = type(
  "'PENDING' | 'AVAILABLE' | 'DELETING' | 'UPDATING'",
).configure({ ref: 'DeviceState' })

export type DeviceState = typeof DeviceStateSchema.infer

export const DeviceSchema = type({
  'DeviceId?': type(DeviceIdSchema).and(type('unknown').describe('The ID of the device.')),
  'DeviceArn?': type(DeviceArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the device.'),
  ),
  'GlobalNetworkId?': type(GlobalNetworkIdSchema).and(
    type('unknown').describe('The ID of the global network.'),
  ),
  'AWSLocation?': type(AWSLocationSchema).and(
    type('unknown').describe('The Amazon Web Services location of the device.'),
  ),
  'Description?': type(ConstrainedStringSchema).and(
    type('unknown').describe('The description of the device.'),
  ),
  'Type?': type(ConstrainedStringSchema).and(type('unknown').describe('The device type.')),
  'Vendor?': type(ConstrainedStringSchema).and(type('unknown').describe('The device vendor.')),
  'Model?': type(ConstrainedStringSchema).and(type('unknown').describe('The device model.')),
  'SerialNumber?': type(ConstrainedStringSchema).and(
    type('unknown').describe('The device serial number.'),
  ),
  'Location?': type(LocationSchema).and(type('unknown').describe('The site location.')),
  'SiteId?': type(SiteIdSchema).and(type('unknown').describe('The site ID.')),
  'CreatedAt?': type(DateTimeSchema).and(
    type('unknown').describe('The date and time that the site was created.'),
  ),
  'State?': type(DeviceStateSchema).and(type('unknown').describe('The device state.')),
  'Tags?': type(TagListSchema).and(type('unknown').describe('The tags for the device.')),
})
  .describe('Describes a device.')
  .configure({ ref: 'Device' })

export type Device = typeof DeviceSchema.infer

export const CreateDeviceResponseSchema = type({
  'Device?': type(DeviceSchema).and(type('unknown').describe('Information about the device.')),
}).configure({ ref: 'CreateDeviceResponse' })

export type CreateDeviceResponse = typeof CreateDeviceResponseSchema.infer

export const GlobalNetworkArnSchema = type('string')
  .and(/[\s\S]*/)
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'))
  .configure({ ref: 'GlobalNetworkArn' })

export type GlobalNetworkArn = typeof GlobalNetworkArnSchema.infer

export const GlobalNetworkStateSchema = type(
  "'PENDING' | 'AVAILABLE' | 'DELETING' | 'UPDATING'",
).configure({ ref: 'GlobalNetworkState' })

export type GlobalNetworkState = typeof GlobalNetworkStateSchema.infer

export const GlobalNetworkSchema = type({
  'GlobalNetworkId?': type(GlobalNetworkIdSchema).and(
    type('unknown').describe('The ID of the global network.'),
  ),
  'GlobalNetworkArn?': type(GlobalNetworkArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the global network.'),
  ),
  'Description?': type(ConstrainedStringSchema).and(
    type('unknown').describe('The description of the global network.'),
  ),
  'CreatedAt?': type(DateTimeSchema).and(
    type('unknown').describe('The date and time that the global network was created.'),
  ),
  'State?': type(GlobalNetworkStateSchema).and(
    type('unknown').describe('The state of the global network.'),
  ),
  'Tags?': type(TagListSchema).and(type('unknown').describe('The tags for the global network.')),
})
  .describe(
    'Describes a global network. This is a single private network acting as a high-level container for your network objects, including an Amazon Web Services-managed Core Network.',
  )
  .configure({ ref: 'GlobalNetwork' })

export type GlobalNetwork = typeof GlobalNetworkSchema.infer

export const CreateGlobalNetworkResponseSchema = type({
  'GlobalNetwork?': type(GlobalNetworkSchema).and(
    type('unknown').describe('Information about the global network object.'),
  ),
}).configure({ ref: 'CreateGlobalNetworkResponse' })

export type CreateGlobalNetworkResponse = typeof CreateGlobalNetworkResponseSchema.infer

export const LinkArnSchema = type('string')
  .and(/[\s\S]*/)
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'))
  .configure({ ref: 'LinkArn' })

export type LinkArn = typeof LinkArnSchema.infer

export const BandwidthSchema = type({
  'UploadSpeed?': type(IntegerSchema).and(type('unknown').describe('Upload speed in Mbps.')),
  'DownloadSpeed?': type(IntegerSchema).and(type('unknown').describe('Download speed in Mbps.')),
})
  .describe('Describes bandwidth information.')
  .configure({ ref: 'Bandwidth' })

export type Bandwidth = typeof BandwidthSchema.infer

export const LinkStateSchema = type("'PENDING' | 'AVAILABLE' | 'DELETING' | 'UPDATING'").configure({
  ref: 'LinkState',
})

export type LinkState = typeof LinkStateSchema.infer

export const LinkSchema = type({
  'LinkId?': type(LinkIdSchema).and(type('unknown').describe('The ID of the link.')),
  'LinkArn?': type(LinkArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the link.'),
  ),
  'GlobalNetworkId?': type(GlobalNetworkIdSchema).and(
    type('unknown').describe('The ID of the global network.'),
  ),
  'SiteId?': type(SiteIdSchema).and(type('unknown').describe('The ID of the site.')),
  'Description?': type(ConstrainedStringSchema).and(
    type('unknown').describe('The description of the link.'),
  ),
  'Type?': type(ConstrainedStringSchema).and(type('unknown').describe('The type of the link.')),
  'Bandwidth?': type(BandwidthSchema).and(type('unknown').describe('The bandwidth for the link.')),
  'Provider?': type(ConstrainedStringSchema).and(
    type('unknown').describe('The provider of the link.'),
  ),
  'CreatedAt?': type(DateTimeSchema).and(
    type('unknown').describe('The date and time that the link was created.'),
  ),
  'State?': type(LinkStateSchema).and(type('unknown').describe('The state of the link.')),
  'Tags?': type(TagListSchema).and(type('unknown').describe('The tags for the link.')),
})
  .describe('Describes a link.')
  .configure({ ref: 'Link' })

export type Link = typeof LinkSchema.infer

export const CreateLinkResponseSchema = type({
  'Link?': type(LinkSchema).and(type('unknown').describe('Information about the link.')),
}).configure({ ref: 'CreateLinkResponse' })

export type CreateLinkResponse = typeof CreateLinkResponseSchema.infer

export const SiteArnSchema = type('string')
  .and(/[\s\S]*/)
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'))
  .configure({ ref: 'SiteArn' })

export type SiteArn = typeof SiteArnSchema.infer

export const SiteStateSchema = type("'PENDING' | 'AVAILABLE' | 'DELETING' | 'UPDATING'").configure({
  ref: 'SiteState',
})

export type SiteState = typeof SiteStateSchema.infer

export const SiteSchema = type({
  'SiteId?': type(SiteIdSchema).and(type('unknown').describe('The ID of the site.')),
  'SiteArn?': type(SiteArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the site.'),
  ),
  'GlobalNetworkId?': type(GlobalNetworkIdSchema).and(
    type('unknown').describe('The ID of the global network.'),
  ),
  'Description?': type(ConstrainedStringSchema).and(
    type('unknown').describe('The description of the site.'),
  ),
  'Location?': type(LocationSchema).and(type('unknown').describe('The location of the site.')),
  'CreatedAt?': type(DateTimeSchema).and(
    type('unknown').describe('The date and time that the site was created.'),
  ),
  'State?': type(SiteStateSchema).and(type('unknown').describe('The state of the site.')),
  'Tags?': type(TagListSchema).and(type('unknown').describe('The tags for the site.')),
})
  .describe('Describes a site.')
  .configure({ ref: 'Site' })

export type Site = typeof SiteSchema.infer

export const CreateSiteResponseSchema = type({
  'Site?': type(SiteSchema).and(type('unknown').describe('Information about the site.')),
}).configure({ ref: 'CreateSiteResponse' })

export type CreateSiteResponse = typeof CreateSiteResponseSchema.infer

export const VpnConnectionArnSchema = type('string')
  .and(/^arn:[^:]{1,63}:ec2:[^:]{0,63}:[^:]{0,63}:vpn-connection\/vpn-[0-9a-f]{8,17}$/)
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'))
  .configure({ ref: 'VpnConnectionArn' })

export type VpnConnectionArn = typeof VpnConnectionArnSchema.infer

export const SiteToSiteVpnAttachmentSchema = type({
  'Attachment?': type(AttachmentSchema).and(
    type('unknown').describe('Provides details about a site-to-site VPN attachment.'),
  ),
  'VpnConnectionArn?': type(VpnConnectionArnSchema).and(
    type('unknown').describe('The ARN of the site-to-site VPN attachment. '),
  ),
})
  .describe('Creates a site-to-site VPN attachment.')
  .configure({ ref: 'SiteToSiteVpnAttachment' })

export type SiteToSiteVpnAttachment = typeof SiteToSiteVpnAttachmentSchema.infer

export const CreateSiteToSiteVpnAttachmentResponseSchema = type({
  'SiteToSiteVpnAttachment?': type(SiteToSiteVpnAttachmentSchema).and(
    type('unknown').describe('Details about a site-to-site VPN attachment.'),
  ),
}).configure({ ref: 'CreateSiteToSiteVpnAttachmentResponse' })

export type CreateSiteToSiteVpnAttachmentResponse =
  typeof CreateSiteToSiteVpnAttachmentResponseSchema.infer

export const PeeringIdSchema = type('string')
  .and(/^peering-([0-9a-f]{8,17})$/)
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
  .configure({ ref: 'PeeringId' })

export type PeeringId = typeof PeeringIdSchema.infer

export const PeeringTypeSchema = type("'TRANSIT_GATEWAY'").configure({ ref: 'PeeringType' })

export type PeeringType = typeof PeeringTypeSchema.infer

export const PeeringStateSchema = type(
  "'CREATING' | 'FAILED' | 'AVAILABLE' | 'DELETING'",
).configure({ ref: 'PeeringState' })

export type PeeringState = typeof PeeringStateSchema.infer

export const PeeringSchema = type({
  'CoreNetworkId?': type(CoreNetworkIdSchema).and(
    type('unknown').describe('The ID of the core network for the peering request.'),
  ),
  'CoreNetworkArn?': type(CoreNetworkArnSchema).and(
    type('unknown').describe('The ARN of a core network.'),
  ),
  'PeeringId?': type(PeeringIdSchema).and(
    type('unknown').describe('The ID of the peering attachment. '),
  ),
  'OwnerAccountId?': type(AWSAccountIdSchema).and(
    type('unknown').describe('The ID of the account owner.'),
  ),
  'PeeringType?': type(PeeringTypeSchema).and(
    type('unknown').describe('The type of peering. This will be <code>TRANSIT_GATEWAY</code>.'),
  ),
  'State?': type(PeeringStateSchema).and(
    type('unknown').describe('The current state of the peering connection. '),
  ),
  'EdgeLocation?': type(ExternalRegionCodeSchema).and(
    type('unknown').describe('The edge location for the peer.'),
  ),
  'ResourceArn?': type(ResourceArnSchema).and(
    type('unknown').describe('The resource ARN of the peer.'),
  ),
  'Tags?': type(TagListSchema).and(
    type('unknown').describe('The list of key-value tags associated with the peering.'),
  ),
  'CreatedAt?': type(DateTimeSchema).and(
    type('unknown').describe('The timestamp when the attachment peer was created.'),
  ),
})
  .describe('Describes a peering connection.')
  .configure({ ref: 'Peering' })

export type Peering = typeof PeeringSchema.infer

export const TransitGatewayArnSchema = type('string')
  .and(/[\s\S]*/)
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'))
  .configure({ ref: 'TransitGatewayArn' })

export type TransitGatewayArn = typeof TransitGatewayArnSchema.infer

export const TransitGatewayPeeringAttachmentIdSchema = type('string')
  .and(/^tgw-attach-([0-9a-f]{8,17})$/)
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
  .configure({ ref: 'TransitGatewayPeeringAttachmentId' })

export type TransitGatewayPeeringAttachmentId = typeof TransitGatewayPeeringAttachmentIdSchema.infer

export const TransitGatewayPeeringSchema = type({
  'Peering?': type(PeeringSchema).and(
    type('unknown').describe('Describes a transit gateway peer connection.'),
  ),
  'TransitGatewayArn?': type(TransitGatewayArnSchema).and(
    type('unknown').describe('The ARN of the transit gateway.'),
  ),
  'TransitGatewayPeeringAttachmentId?': type(TransitGatewayPeeringAttachmentIdSchema).and(
    type('unknown').describe('The ID of the transit gateway peering attachment.'),
  ),
})
  .describe('Describes a transit gateway peering attachment.')
  .configure({ ref: 'TransitGatewayPeering' })

export type TransitGatewayPeering = typeof TransitGatewayPeeringSchema.infer

export const CreateTransitGatewayPeeringResponseSchema = type({
  'TransitGatewayPeering?': type(TransitGatewayPeeringSchema).and(
    type('unknown').describe(
      'Returns information about the transit gateway peering connection request.',
    ),
  ),
}).configure({ ref: 'CreateTransitGatewayPeeringResponse' })

export type CreateTransitGatewayPeeringResponse =
  typeof CreateTransitGatewayPeeringResponseSchema.infer

export const TransitGatewayRouteTableArnSchema = type('string')
  .and(/[\s\S]*/)
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'))
  .configure({ ref: 'TransitGatewayRouteTableArn' })

export type TransitGatewayRouteTableArn = typeof TransitGatewayRouteTableArnSchema.infer

export const TransitGatewayRouteTableAttachmentSchema = type({
  'Attachment?': AttachmentSchema,
  'PeeringId?': type(PeeringIdSchema).and(
    type('unknown').describe('The ID of the peering attachment.'),
  ),
  'TransitGatewayRouteTableArn?': type(TransitGatewayRouteTableArnSchema).and(
    type('unknown').describe(
      'The ARN of the transit gateway attachment route table. For example, <code>"TransitGatewayRouteTableArn": "arn:aws:ec2:us-west-2:123456789012:transit-gateway-route-table/tgw-rtb-9876543210123456"</code>.',
    ),
  ),
})
  .describe('Describes a transit gateway route table attachment.')
  .configure({ ref: 'TransitGatewayRouteTableAttachment' })

export type TransitGatewayRouteTableAttachment =
  typeof TransitGatewayRouteTableAttachmentSchema.infer

export const CreateTransitGatewayRouteTableAttachmentResponseSchema = type({
  'TransitGatewayRouteTableAttachment?': type(TransitGatewayRouteTableAttachmentSchema).and(
    type('unknown').describe(
      'The route table associated with the create transit gateway route table attachment request.',
    ),
  ),
}).configure({ ref: 'CreateTransitGatewayRouteTableAttachmentResponse' })

export type CreateTransitGatewayRouteTableAttachmentResponse =
  typeof CreateTransitGatewayRouteTableAttachmentResponseSchema.infer

export const SubnetArnListSchema = type(SubnetArnSchema).array().configure({ ref: 'SubnetArnList' })

export type SubnetArnList = typeof SubnetArnListSchema.infer

export const BooleanSchema = type('boolean').configure({ ref: 'Boolean' })

export type Boolean = typeof BooleanSchema.infer

export const VpcOptionsSchema = type({
  'Ipv6Support?': type(BooleanSchema).and(
    type('unknown').describe('Indicates whether IPv6 is supported.'),
  ),
  'ApplianceModeSupport?': type(BooleanSchema).and(
    type('unknown').describe(
      'Indicates whether appliance mode is supported. If enabled, traffic flow between a source and destination use the same Availability Zone for the VPC attachment for the lifetime of that flow. The default value is <code>false</code>.',
    ),
  ),
})
  .describe('Describes the VPC options.')
  .configure({ ref: 'VpcOptions' })

export type VpcOptions = typeof VpcOptionsSchema.infer

export const VpcAttachmentSchema = type({
  'Attachment?': type(AttachmentSchema).and(
    type('unknown').describe('Provides details about the VPC attachment.'),
  ),
  'SubnetArns?': type(SubnetArnListSchema).and(type('unknown').describe('The subnet ARNs.')),
  'Options?': type(VpcOptionsSchema).and(
    type('unknown').describe('Provides details about the VPC attachment.'),
  ),
})
  .describe('Describes a VPC attachment.')
  .configure({ ref: 'VpcAttachment' })

export type VpcAttachment = typeof VpcAttachmentSchema.infer

export const CreateVpcAttachmentResponseSchema = type({
  'VpcAttachment?': type(VpcAttachmentSchema).and(
    type('unknown').describe('Provides details about the VPC attachment.'),
  ),
}).configure({ ref: 'CreateVpcAttachmentResponse' })

export type CreateVpcAttachmentResponse = typeof CreateVpcAttachmentResponseSchema.infer

export const DeleteAttachmentResponseSchema = type({
  'Attachment?': type(AttachmentSchema).and(
    type('unknown').describe('Information about the deleted attachment.'),
  ),
}).configure({ ref: 'DeleteAttachmentResponse' })

export type DeleteAttachmentResponse = typeof DeleteAttachmentResponseSchema.infer

export const DeleteConnectPeerResponseSchema = type({
  'ConnectPeer?': type(ConnectPeerSchema).and(
    type('unknown').describe('Information about the deleted Connect peer.'),
  ),
}).configure({ ref: 'DeleteConnectPeerResponse' })

export type DeleteConnectPeerResponse = typeof DeleteConnectPeerResponseSchema.infer

export const DeleteConnectionResponseSchema = type({
  'Connection?': type(ConnectionSchema).and(
    type('unknown').describe('Information about the connection.'),
  ),
}).configure({ ref: 'DeleteConnectionResponse' })

export type DeleteConnectionResponse = typeof DeleteConnectionResponseSchema.infer

export const DeleteCoreNetworkResponseSchema = type({
  'CoreNetwork?': type(CoreNetworkSchema).and(
    type('unknown').describe('Information about the deleted core network.'),
  ),
}).configure({ ref: 'DeleteCoreNetworkResponse' })

export type DeleteCoreNetworkResponse = typeof DeleteCoreNetworkResponseSchema.infer

export const CoreNetworkPolicyAliasSchema = type("'LIVE' | 'LATEST'").configure({
  ref: 'CoreNetworkPolicyAlias',
})

export type CoreNetworkPolicyAlias = typeof CoreNetworkPolicyAliasSchema.infer

export const ChangeSetStateSchema = type(
  "'PENDING_GENERATION' | 'FAILED_GENERATION' | 'READY_TO_EXECUTE' | 'EXECUTING' | 'EXECUTION_SUCCEEDED' | 'OUT_OF_DATE'",
).configure({ ref: 'ChangeSetState' })

export type ChangeSetState = typeof ChangeSetStateSchema.infer

export const ServerSideStringSchema = type('string')
  .and(/[\s\S]*/)
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 10000000 || ctx.mustBe('at most 10000000 characters'))
  .configure({ ref: 'ServerSideString' })

export type ServerSideString = typeof ServerSideStringSchema.infer

export const CoreNetworkPolicyErrorSchema = type({
  ErrorCode: type(ServerSideStringSchema).and(
    type('unknown').describe('The error code associated with a core network policy error.'),
  ),
  Message: type(ServerSideStringSchema).and(
    type('unknown').describe('The message associated with a core network policy error code.'),
  ),
  'Path?': type(ServerSideStringSchema).and(
    type('unknown').describe(
      'The JSON path where the error was discovered in the policy document.',
    ),
  ),
})
  .describe('Provides details about an error in a core network policy.')
  .configure({ ref: 'CoreNetworkPolicyError' })

export type CoreNetworkPolicyError = typeof CoreNetworkPolicyErrorSchema.infer

export const CoreNetworkPolicyErrorListSchema = type(CoreNetworkPolicyErrorSchema)
  .array()
  .configure({ ref: 'CoreNetworkPolicyErrorList' })

export type CoreNetworkPolicyErrorList = typeof CoreNetworkPolicyErrorListSchema.infer

export const CoreNetworkPolicyDocumentSchema = type('string')
  .and(/[\s\S]*/)
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 10000000 || ctx.mustBe('at most 10000000 characters'))
  .configure({ ref: 'CoreNetworkPolicyDocument' })

export type CoreNetworkPolicyDocument = typeof CoreNetworkPolicyDocumentSchema.infer

export const CoreNetworkPolicySchema = type({
  'CoreNetworkId?': type(CoreNetworkIdSchema).and(
    type('unknown').describe('The ID of a core network.'),
  ),
  'PolicyVersionId?': type(IntegerSchema).and(
    type('unknown').describe('The ID of the policy version.'),
  ),
  'Alias?': type(CoreNetworkPolicyAliasSchema).and(
    type('unknown').describe(
      'Whether a core network policy is the current LIVE policy or the most recently submitted policy.',
    ),
  ),
  'Description?': type(ConstrainedStringSchema).and(
    type('unknown').describe('The description of a core network policy.'),
  ),
  'CreatedAt?': type(DateTimeSchema).and(
    type('unknown').describe('The timestamp when a core network policy was created.'),
  ),
  'ChangeSetState?': type(ChangeSetStateSchema).and(
    type('unknown').describe('The state of a core network policy.'),
  ),
  'PolicyErrors?': type(CoreNetworkPolicyErrorListSchema).and(
    type('unknown').describe('Describes any errors in a core network policy.'),
  ),
  'PolicyDocument?': type(CoreNetworkPolicyDocumentSchema).and(
    type('unknown').describe('Describes a core network policy.'),
  ),
})
  .describe('Describes a core network policy. You can have only one LIVE Core Policy.')
  .configure({ ref: 'CoreNetworkPolicy' })

export type CoreNetworkPolicy = typeof CoreNetworkPolicySchema.infer

export const DeleteCoreNetworkPolicyVersionResponseSchema = type({
  'CoreNetworkPolicy?': type(CoreNetworkPolicySchema).and(
    type('unknown').describe('Returns information about the deleted policy version. '),
  ),
}).configure({ ref: 'DeleteCoreNetworkPolicyVersionResponse' })

export type DeleteCoreNetworkPolicyVersionResponse =
  typeof DeleteCoreNetworkPolicyVersionResponseSchema.infer

export const DeleteDeviceResponseSchema = type({
  'Device?': type(DeviceSchema).and(type('unknown').describe('Information about the device.')),
}).configure({ ref: 'DeleteDeviceResponse' })

export type DeleteDeviceResponse = typeof DeleteDeviceResponseSchema.infer

export const DeleteGlobalNetworkResponseSchema = type({
  'GlobalNetwork?': type(GlobalNetworkSchema).and(
    type('unknown').describe('Information about the global network.'),
  ),
}).configure({ ref: 'DeleteGlobalNetworkResponse' })

export type DeleteGlobalNetworkResponse = typeof DeleteGlobalNetworkResponseSchema.infer

export const DeleteLinkResponseSchema = type({
  'Link?': type(LinkSchema).and(type('unknown').describe('Information about the link.')),
}).configure({ ref: 'DeleteLinkResponse' })

export type DeleteLinkResponse = typeof DeleteLinkResponseSchema.infer

export const DeletePeeringResponseSchema = type({
  'Peering?': type(PeeringSchema).and(
    type('unknown').describe('Information about a deleted peering connection.'),
  ),
}).configure({ ref: 'DeletePeeringResponse' })

export type DeletePeeringResponse = typeof DeletePeeringResponseSchema.infer

export const DeleteResourcePolicyResponseSchema = type({}).configure({
  ref: 'DeleteResourcePolicyResponse',
})

export type DeleteResourcePolicyResponse = typeof DeleteResourcePolicyResponseSchema.infer

export const DeleteSiteResponseSchema = type({
  'Site?': type(SiteSchema).and(type('unknown').describe('Information about the site.')),
}).configure({ ref: 'DeleteSiteResponse' })

export type DeleteSiteResponse = typeof DeleteSiteResponseSchema.infer

export const TransitGatewayRegistrationStateSchema = type(
  "'PENDING' | 'AVAILABLE' | 'DELETING' | 'DELETED' | 'FAILED'",
).configure({ ref: 'TransitGatewayRegistrationState' })

export type TransitGatewayRegistrationState = typeof TransitGatewayRegistrationStateSchema.infer

export const TransitGatewayRegistrationStateReasonSchema = type({
  'Code?': type(TransitGatewayRegistrationStateSchema).and(
    type('unknown').describe('The code for the state reason.'),
  ),
  'Message?': type(ConstrainedStringSchema).and(
    type('unknown').describe('The message for the state reason.'),
  ),
})
  .describe('Describes the status of a transit gateway registration.')
  .configure({ ref: 'TransitGatewayRegistrationStateReason' })

export type TransitGatewayRegistrationStateReason =
  typeof TransitGatewayRegistrationStateReasonSchema.infer

export const TransitGatewayRegistrationSchema = type({
  'GlobalNetworkId?': type(GlobalNetworkIdSchema).and(
    type('unknown').describe('The ID of the global network.'),
  ),
  'TransitGatewayArn?': type(TransitGatewayArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the transit gateway.'),
  ),
  'State?': type(TransitGatewayRegistrationStateReasonSchema).and(
    type('unknown').describe('The state of the transit gateway registration.'),
  ),
})
  .describe('Describes the registration of a transit gateway to a global network.')
  .configure({ ref: 'TransitGatewayRegistration' })

export type TransitGatewayRegistration = typeof TransitGatewayRegistrationSchema.infer

export const DeregisterTransitGatewayResponseSchema = type({
  'TransitGatewayRegistration?': type(TransitGatewayRegistrationSchema).and(
    type('unknown').describe('The transit gateway registration information.'),
  ),
}).configure({ ref: 'DeregisterTransitGatewayResponse' })

export type DeregisterTransitGatewayResponse = typeof DeregisterTransitGatewayResponseSchema.infer

export const GlobalNetworkListSchema = type(GlobalNetworkSchema)
  .array()
  .configure({ ref: 'GlobalNetworkList' })

export type GlobalNetworkList = typeof GlobalNetworkListSchema.infer

export const NextTokenSchema = type('string')
  .and(/[\s\S]*/)
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
  .configure({ ref: 'NextToken' })

export type NextToken = typeof NextTokenSchema.infer

export const DescribeGlobalNetworksResponseSchema = type({
  'GlobalNetworks?': type(GlobalNetworkListSchema).and(
    type('unknown').describe('Information about the global networks.'),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe('The token for the next page of results.'),
  ),
}).configure({ ref: 'DescribeGlobalNetworksResponse' })

export type DescribeGlobalNetworksResponse = typeof DescribeGlobalNetworksResponseSchema.infer

export const DisassociateConnectPeerResponseSchema = type({
  'ConnectPeerAssociation?': type(ConnectPeerAssociationSchema).and(
    type('unknown').describe('Describes the Connect peer association.'),
  ),
}).configure({ ref: 'DisassociateConnectPeerResponse' })

export type DisassociateConnectPeerResponse = typeof DisassociateConnectPeerResponseSchema.infer

export const DisassociateCustomerGatewayResponseSchema = type({
  'CustomerGatewayAssociation?': type(CustomerGatewayAssociationSchema).and(
    type('unknown').describe('Information about the customer gateway association.'),
  ),
}).configure({ ref: 'DisassociateCustomerGatewayResponse' })

export type DisassociateCustomerGatewayResponse =
  typeof DisassociateCustomerGatewayResponseSchema.infer

export const DisassociateLinkResponseSchema = type({
  'LinkAssociation?': type(LinkAssociationSchema).and(
    type('unknown').describe('Information about the link association.'),
  ),
}).configure({ ref: 'DisassociateLinkResponse' })

export type DisassociateLinkResponse = typeof DisassociateLinkResponseSchema.infer

export const DisassociateTransitGatewayConnectPeerResponseSchema = type({
  'TransitGatewayConnectPeerAssociation?': type(TransitGatewayConnectPeerAssociationSchema).and(
    type('unknown').describe('The transit gateway Connect peer association.'),
  ),
}).configure({ ref: 'DisassociateTransitGatewayConnectPeerResponse' })

export type DisassociateTransitGatewayConnectPeerResponse =
  typeof DisassociateTransitGatewayConnectPeerResponseSchema.infer

export const ExecuteCoreNetworkChangeSetResponseSchema = type({}).configure({
  ref: 'ExecuteCoreNetworkChangeSetResponse',
})

export type ExecuteCoreNetworkChangeSetResponse =
  typeof ExecuteCoreNetworkChangeSetResponseSchema.infer

export const GetConnectAttachmentResponseSchema = type({
  'ConnectAttachment?': type(ConnectAttachmentSchema).and(
    type('unknown').describe('Details about the Connect attachment.'),
  ),
}).configure({ ref: 'GetConnectAttachmentResponse' })

export type GetConnectAttachmentResponse = typeof GetConnectAttachmentResponseSchema.infer

export const GetConnectPeerResponseSchema = type({
  'ConnectPeer?': type(ConnectPeerSchema).and(
    type('unknown').describe('Returns information about a core network Connect peer.'),
  ),
}).configure({ ref: 'GetConnectPeerResponse' })

export type GetConnectPeerResponse = typeof GetConnectPeerResponseSchema.infer

export const ConnectPeerAssociationListSchema = type(ConnectPeerAssociationSchema)
  .array()
  .configure({ ref: 'ConnectPeerAssociationList' })

export type ConnectPeerAssociationList = typeof ConnectPeerAssociationListSchema.infer

export const GetConnectPeerAssociationsResponseSchema = type({
  'ConnectPeerAssociations?': type(ConnectPeerAssociationListSchema).and(
    type('unknown').describe('Displays a list of Connect peer associations.'),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe('The token for the next page of results.'),
  ),
}).configure({ ref: 'GetConnectPeerAssociationsResponse' })

export type GetConnectPeerAssociationsResponse =
  typeof GetConnectPeerAssociationsResponseSchema.infer

export const ConnectionListSchema = type(ConnectionSchema)
  .array()
  .configure({ ref: 'ConnectionList' })

export type ConnectionList = typeof ConnectionListSchema.infer

export const GetConnectionsResponseSchema = type({
  'Connections?': type(ConnectionListSchema).and(
    type('unknown').describe('Information about the connections.'),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe('The token to use for the next page of results.'),
  ),
}).configure({ ref: 'GetConnectionsResponse' })

export type GetConnectionsResponse = typeof GetConnectionsResponseSchema.infer

export const GetCoreNetworkResponseSchema = type({
  'CoreNetwork?': type(CoreNetworkSchema).and(
    type('unknown').describe('Details about a core network.'),
  ),
}).configure({ ref: 'GetCoreNetworkResponse' })

export type GetCoreNetworkResponse = typeof GetCoreNetworkResponseSchema.infer

export const ChangeTypeSchema = type(
  "'CORE_NETWORK_SEGMENT' | 'CORE_NETWORK_EDGE' | 'ATTACHMENT_MAPPING' | 'ATTACHMENT_ROUTE_PROPAGATION' | 'ATTACHMENT_ROUTE_STATIC' | 'CORE_NETWORK_CONFIGURATION' | 'SEGMENTS_CONFIGURATION' | 'SEGMENT_ACTIONS_CONFIGURATION' | 'ATTACHMENT_POLICIES_CONFIGURATION'",
).configure({ ref: 'ChangeType' })

export type ChangeType = typeof ChangeTypeSchema.infer

export const ChangeActionSchema = type("'ADD' | 'MODIFY' | 'REMOVE'").configure({
  ref: 'ChangeAction',
})

export type ChangeAction = typeof ChangeActionSchema.infer

export const ChangeStatusSchema = type(
  "'NOT_STARTED' | 'IN_PROGRESS' | 'COMPLETE' | 'FAILED'",
).configure({ ref: 'ChangeStatus' })

export type ChangeStatus = typeof ChangeStatusSchema.infer

export const CoreNetworkChangeEventValuesSchema = type({
  'EdgeLocation?': type(ExternalRegionCodeSchema).and(
    type('unknown').describe('The edge location for the core network change event.'),
  ),
  'SegmentName?': type(ConstrainedStringSchema).and(
    type('unknown').describe('The segment name if the change event is associated with a segment.'),
  ),
  'AttachmentId?': type(AttachmentIdSchema).and(
    type('unknown').describe(
      'The ID of the attachment if the change event is associated with an attachment. ',
    ),
  ),
  'Cidr?': type(ConstrainedStringSchema).and(
    type('unknown').describe('For a <code>STATIC_ROUTE</code> event, this is the IP address.'),
  ),
})
  .describe('Describes a core network change event.')
  .configure({ ref: 'CoreNetworkChangeEventValues' })

export type CoreNetworkChangeEventValues = typeof CoreNetworkChangeEventValuesSchema.infer

export const CoreNetworkChangeEventSchema = type({
  'Type?': type(ChangeTypeSchema).and(
    type('unknown').describe('Describes the type of change event. '),
  ),
  'Action?': type(ChangeActionSchema).and(
    type('unknown').describe('The action taken for the change event.'),
  ),
  'IdentifierPath?': type(ConstrainedStringSchema).and(
    type('unknown').describe(
      'Uniquely identifies the path for a change within the changeset. For example, the <code>IdentifierPath</code> for a core network segment change might be <code>"CORE_NETWORK_SEGMENT/us-east-1/devsegment"</code>.',
    ),
  ),
  'EventTime?': type(DateTimeSchema).and(
    type('unknown').describe('The timestamp for an event change in status.'),
  ),
  'Status?': type(ChangeStatusSchema).and(
    type('unknown').describe('The status of the core network change event.'),
  ),
  'Values?': type(CoreNetworkChangeEventValuesSchema).and(
    type('unknown').describe('Details of the change event.'),
  ),
})
  .describe(
    'Describes a core network change event. This can be a change to a segment, attachment, route, etc.',
  )
  .configure({ ref: 'CoreNetworkChangeEvent' })

export type CoreNetworkChangeEvent = typeof CoreNetworkChangeEventSchema.infer

export const CoreNetworkChangeEventListSchema = type(CoreNetworkChangeEventSchema)
  .array()
  .configure({ ref: 'CoreNetworkChangeEventList' })

export type CoreNetworkChangeEventList = typeof CoreNetworkChangeEventListSchema.infer

export const GetCoreNetworkChangeEventsResponseSchema = type({
  'CoreNetworkChangeEvents?': type(CoreNetworkChangeEventListSchema).and(
    type('unknown').describe('The response to <code>GetCoreNetworkChangeEventsRequest</code>.'),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe('The token for the next page of results.'),
  ),
}).configure({ ref: 'GetCoreNetworkChangeEventsResponse' })

export type GetCoreNetworkChangeEventsResponse =
  typeof GetCoreNetworkChangeEventsResponseSchema.infer

export const CoreNetworkChangeValuesSchema = type({
  'SegmentName?': type(ConstrainedStringSchema).and(
    type('unknown').describe('The names of the segments in a core network.'),
  ),
  'EdgeLocations?': type(ExternalRegionCodeListSchema).and(
    type('unknown').describe('The Regions where edges are located in a core network. '),
  ),
  'Asn?': type(LongSchema).and(type('unknown').describe('The ASN of a core network.')),
  'Cidr?': type(ConstrainedStringSchema).and(
    type('unknown').describe('The IP addresses used for a core network.'),
  ),
  'DestinationIdentifier?': type(ConstrainedStringSchema).and(
    type('unknown').describe('The ID of the destination.'),
  ),
  'InsideCidrBlocks?': type(ConstrainedStringListSchema).and(
    type('unknown').describe('The inside IP addresses used for core network change values.'),
  ),
  'SharedSegments?': type(ConstrainedStringListSchema).and(
    type('unknown').describe('The shared segments for a core network change value. '),
  ),
})
  .describe('Describes a core network change.')
  .configure({ ref: 'CoreNetworkChangeValues' })

export type CoreNetworkChangeValues = typeof CoreNetworkChangeValuesSchema.infer

export const CoreNetworkChangeSchema = type({
  'Type?': type(ChangeTypeSchema).and(type('unknown').describe('The type of change.')),
  'Action?': type(ChangeActionSchema).and(
    type('unknown').describe('The action to take for a core network.'),
  ),
  'Identifier?': type(ConstrainedStringSchema).and(
    type('unknown').describe('The resource identifier.'),
  ),
  'PreviousValues?': type(CoreNetworkChangeValuesSchema).and(
    type('unknown').describe('The previous values for a core network.'),
  ),
  'NewValues?': type(CoreNetworkChangeValuesSchema).and(
    type('unknown').describe('The new value for a core network'),
  ),
  'IdentifierPath?': type(ConstrainedStringSchema).and(
    type('unknown').describe(
      'Uniquely identifies the path for a change within the changeset. For example, the <code>IdentifierPath</code> for a core network segment change might be <code>"CORE_NETWORK_SEGMENT/us-east-1/devsegment"</code>.',
    ),
  ),
})
  .describe('Details describing a core network change.')
  .configure({ ref: 'CoreNetworkChange' })

export type CoreNetworkChange = typeof CoreNetworkChangeSchema.infer

export const CoreNetworkChangeListSchema = type(CoreNetworkChangeSchema)
  .array()
  .configure({ ref: 'CoreNetworkChangeList' })

export type CoreNetworkChangeList = typeof CoreNetworkChangeListSchema.infer

export const GetCoreNetworkChangeSetResponseSchema = type({
  'CoreNetworkChanges?': type(CoreNetworkChangeListSchema).and(
    type('unknown').describe('Describes a core network changes.'),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe('The token for the next page of results.'),
  ),
}).configure({ ref: 'GetCoreNetworkChangeSetResponse' })

export type GetCoreNetworkChangeSetResponse = typeof GetCoreNetworkChangeSetResponseSchema.infer

export const GetCoreNetworkPolicyResponseSchema = type({
  'CoreNetworkPolicy?': type(CoreNetworkPolicySchema).and(
    type('unknown').describe('The details about a core network policy.'),
  ),
}).configure({ ref: 'GetCoreNetworkPolicyResponse' })

export type GetCoreNetworkPolicyResponse = typeof GetCoreNetworkPolicyResponseSchema.infer

export const CustomerGatewayAssociationListSchema = type(CustomerGatewayAssociationSchema)
  .array()
  .configure({ ref: 'CustomerGatewayAssociationList' })

export type CustomerGatewayAssociationList = typeof CustomerGatewayAssociationListSchema.infer

export const GetCustomerGatewayAssociationsResponseSchema = type({
  'CustomerGatewayAssociations?': type(CustomerGatewayAssociationListSchema).and(
    type('unknown').describe('The customer gateway associations.'),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe('The token for the next page of results.'),
  ),
}).configure({ ref: 'GetCustomerGatewayAssociationsResponse' })

export type GetCustomerGatewayAssociationsResponse =
  typeof GetCustomerGatewayAssociationsResponseSchema.infer

export const DeviceListSchema = type(DeviceSchema).array().configure({ ref: 'DeviceList' })

export type DeviceList = typeof DeviceListSchema.infer

export const GetDevicesResponseSchema = type({
  'Devices?': type(DeviceListSchema).and(type('unknown').describe('The devices.')),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe('The token for the next page of results.'),
  ),
}).configure({ ref: 'GetDevicesResponse' })

export type GetDevicesResponse = typeof GetDevicesResponseSchema.infer

export const LinkAssociationListSchema = type(LinkAssociationSchema)
  .array()
  .configure({ ref: 'LinkAssociationList' })

export type LinkAssociationList = typeof LinkAssociationListSchema.infer

export const GetLinkAssociationsResponseSchema = type({
  'LinkAssociations?': type(LinkAssociationListSchema).and(
    type('unknown').describe('The link associations.'),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe('The token for the next page of results.'),
  ),
}).configure({ ref: 'GetLinkAssociationsResponse' })

export type GetLinkAssociationsResponse = typeof GetLinkAssociationsResponseSchema.infer

export const LinkListSchema = type(LinkSchema).array().configure({ ref: 'LinkList' })

export type LinkList = typeof LinkListSchema.infer

export const GetLinksResponseSchema = type({
  'Links?': type(LinkListSchema).and(type('unknown').describe('The links.')),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe('The token for the next page of results.'),
  ),
}).configure({ ref: 'GetLinksResponse' })

export type GetLinksResponse = typeof GetLinksResponseSchema.infer

export const NetworkResourceCountSchema = type({
  'ResourceType?': type(ConstrainedStringSchema).and(
    type('unknown').describe('The resource type.'),
  ),
  'Count?': type(IntegerSchema).and(type('unknown').describe('The resource count.')),
})
  .describe('Describes a resource count.')
  .configure({ ref: 'NetworkResourceCount' })

export type NetworkResourceCount = typeof NetworkResourceCountSchema.infer

export const NetworkResourceCountListSchema = type(NetworkResourceCountSchema)
  .array()
  .configure({ ref: 'NetworkResourceCountList' })

export type NetworkResourceCountList = typeof NetworkResourceCountListSchema.infer

export const GetNetworkResourceCountsResponseSchema = type({
  'NetworkResourceCounts?': type(NetworkResourceCountListSchema).and(
    type('unknown').describe('The count of resources.'),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe('The token for the next page of results.'),
  ),
}).configure({ ref: 'GetNetworkResourceCountsResponse' })

export type GetNetworkResourceCountsResponse = typeof GetNetworkResourceCountsResponseSchema.infer

export const RelationshipSchema = type({
  'From?': type(ConstrainedStringSchema).and(type('unknown').describe('The ARN of the resource.')),
  'To?': type(ConstrainedStringSchema).and(type('unknown').describe('The ARN of the resource.')),
})
  .describe('Describes a resource relationship.')
  .configure({ ref: 'Relationship' })

export type Relationship = typeof RelationshipSchema.infer

export const RelationshipListSchema = type(RelationshipSchema)
  .array()
  .configure({ ref: 'RelationshipList' })

export type RelationshipList = typeof RelationshipListSchema.infer

export const GetNetworkResourceRelationshipsResponseSchema = type({
  'Relationships?': type(RelationshipListSchema).and(
    type('unknown').describe('The resource relationships.'),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe('The token for the next page of results.'),
  ),
}).configure({ ref: 'GetNetworkResourceRelationshipsResponse' })

export type GetNetworkResourceRelationshipsResponse =
  typeof GetNetworkResourceRelationshipsResponseSchema.infer

export const NetworkResourceMetadataMapSchema = type({
  '[string]': ConstrainedStringSchema,
}).configure({ ref: 'NetworkResourceMetadataMap' })

export type NetworkResourceMetadataMap = typeof NetworkResourceMetadataMapSchema.infer

export const NetworkResourceSchema = type({
  'RegisteredGatewayArn?': type(ResourceArnSchema).and(
    type('unknown').describe('The ARN of the gateway.'),
  ),
  'CoreNetworkId?': type(CoreNetworkIdSchema).and(
    type('unknown').describe('The ID of a core network.'),
  ),
  'AwsRegion?': type(ExternalRegionCodeSchema).and(
    type('unknown').describe('The Amazon Web Services Region.'),
  ),
  'AccountId?': type(AWSAccountIdSchema).and(
    type('unknown').describe('The Amazon Web Services account ID.'),
  ),
  'ResourceType?': type(ConstrainedStringSchema).and(
    type('unknown').describe(
      '<p>The resource type.</p> <p>The following are the supported resource types for Direct Connect:</p> <ul> <li> <p> <code>dxcon</code> </p> </li> <li> <p> <code>dx-gateway</code> </p> </li> <li> <p> <code>dx-vif</code> </p> </li> </ul> <p>The following are the supported resource types for Network Manager:</p> <ul> <li> <p> <code>connection</code> </p> </li> <li> <p> <code>device</code> </p> </li> <li> <p> <code>link</code> </p> </li> <li> <p> <code>site</code> </p> </li> </ul> <p>The following are the supported resource types for Amazon VPC:</p> <ul> <li> <p> <code>customer-gateway</code> </p> </li> <li> <p> <code>transit-gateway</code> </p> </li> <li> <p> <code>transit-gateway-attachment</code> </p> </li> <li> <p> <code>transit-gateway-connect-peer</code> </p> </li> <li> <p> <code>transit-gateway-route-table</code> </p> </li> <li> <p> <code>vpn-connection</code> </p> </li> </ul>',
    ),
  ),
  'ResourceId?': type(ConstrainedStringSchema).and(
    type('unknown').describe('The ID of the resource.'),
  ),
  'ResourceArn?': type(ResourceArnSchema).and(type('unknown').describe('The ARN of the resource.')),
  'Definition?': type(ConstrainedStringSchema).and(
    type('unknown').describe(
      'Information about the resource, in JSON format. Network Manager gets this information by describing the resource using its Describe API call.',
    ),
  ),
  'DefinitionTimestamp?': type(DateTimeSchema).and(
    type('unknown').describe('The time that the resource definition was retrieved.'),
  ),
  'Tags?': type(TagListSchema).and(type('unknown').describe('The tags.')),
  'Metadata?': type(NetworkResourceMetadataMapSchema).and(
    type('unknown').describe('The resource metadata.'),
  ),
})
  .describe('Describes a network resource.')
  .configure({ ref: 'NetworkResource' })

export type NetworkResource = typeof NetworkResourceSchema.infer

export const NetworkResourceListSchema = type(NetworkResourceSchema)
  .array()
  .configure({ ref: 'NetworkResourceList' })

export type NetworkResourceList = typeof NetworkResourceListSchema.infer

export const GetNetworkResourcesResponseSchema = type({
  'NetworkResources?': type(NetworkResourceListSchema).and(
    type('unknown').describe('The network resources.'),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe('The token for the next page of results.'),
  ),
}).configure({ ref: 'GetNetworkResourcesResponse' })

export type GetNetworkResourcesResponse = typeof GetNetworkResourcesResponseSchema.infer

export const CoreNetworkSegmentEdgeIdentifierSchema = type({
  'CoreNetworkId?': type(CoreNetworkIdSchema).and(
    type('unknown').describe('The ID of a core network.'),
  ),
  'SegmentName?': type(ConstrainedStringSchema).and(
    type('unknown').describe('The name of the segment edge.'),
  ),
  'EdgeLocation?': type(ExternalRegionCodeSchema).and(
    type('unknown').describe('The Region where the segment edge is located.'),
  ),
})
  .describe('Returns details about a core network edge.')
  .configure({ ref: 'CoreNetworkSegmentEdgeIdentifier' })

export type CoreNetworkSegmentEdgeIdentifier = typeof CoreNetworkSegmentEdgeIdentifierSchema.infer

export const RouteTableTypeSchema = type(
  "'TRANSIT_GATEWAY_ROUTE_TABLE' | 'CORE_NETWORK_SEGMENT'",
).configure({ ref: 'RouteTableType' })

export type RouteTableType = typeof RouteTableTypeSchema.infer

export const TransitGatewayAttachmentIdSchema = type('string')
  .and(/[\s\S]*/)
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
  .configure({ ref: 'TransitGatewayAttachmentId' })

export type TransitGatewayAttachmentId = typeof TransitGatewayAttachmentIdSchema.infer

export const NetworkRouteDestinationSchema = type({
  'CoreNetworkAttachmentId?': type(AttachmentIdSchema).and(
    type('unknown').describe('The ID of a core network attachment.'),
  ),
  'TransitGatewayAttachmentId?': type(TransitGatewayAttachmentIdSchema).and(
    type('unknown').describe('The ID of the transit gateway attachment.'),
  ),
  'SegmentName?': type(ConstrainedStringSchema).and(
    type('unknown').describe('The name of the segment.'),
  ),
  'EdgeLocation?': type(ExternalRegionCodeSchema).and(
    type('unknown').describe('The edge location for the network destination.'),
  ),
  'ResourceType?': type(ConstrainedStringSchema).and(
    type('unknown').describe('The resource type.'),
  ),
  'ResourceId?': type(ConstrainedStringSchema).and(
    type('unknown').describe('The ID of the resource.'),
  ),
})
  .describe('Describes the destination of a network route.')
  .configure({ ref: 'NetworkRouteDestination' })

export type NetworkRouteDestination = typeof NetworkRouteDestinationSchema.infer

export const NetworkRouteDestinationListSchema = type(NetworkRouteDestinationSchema)
  .array()
  .configure({ ref: 'NetworkRouteDestinationList' })

export type NetworkRouteDestinationList = typeof NetworkRouteDestinationListSchema.infer

export const RouteStateSchema = type("'ACTIVE' | 'BLACKHOLE'").configure({ ref: 'RouteState' })

export type RouteState = typeof RouteStateSchema.infer

export const RouteTypeSchema = type("'PROPAGATED' | 'STATIC'").configure({ ref: 'RouteType' })

export type RouteType = typeof RouteTypeSchema.infer

export const NetworkRouteSchema = type({
  'DestinationCidrBlock?': type(ConstrainedStringSchema).and(
    type('unknown').describe('A unique identifier for the route, such as a CIDR block.'),
  ),
  'Destinations?': type(NetworkRouteDestinationListSchema).and(
    type('unknown').describe('The destinations.'),
  ),
  'PrefixListId?': type(ConstrainedStringSchema).and(
    type('unknown').describe('The ID of the prefix list.'),
  ),
  'State?': type(RouteStateSchema).and(
    type('unknown').describe(
      'The route state. The possible values are <code>active</code> and <code>blackhole</code>.',
    ),
  ),
  'Type?': type(RouteTypeSchema).and(
    type('unknown').describe(
      'The route type. The possible values are <code>propagated</code> and <code>static</code>.',
    ),
  ),
})
  .describe('Describes a network route.')
  .configure({ ref: 'NetworkRoute' })

export type NetworkRoute = typeof NetworkRouteSchema.infer

export const NetworkRouteListSchema = type(NetworkRouteSchema)
  .array()
  .configure({ ref: 'NetworkRouteList' })

export type NetworkRouteList = typeof NetworkRouteListSchema.infer

export const GetNetworkRoutesResponseSchema = type({
  'RouteTableArn?': type(ResourceArnSchema).and(
    type('unknown').describe('The ARN of the route table.'),
  ),
  'CoreNetworkSegmentEdge?': type(CoreNetworkSegmentEdgeIdentifierSchema).and(
    type('unknown').describe('Describes a core network segment edge.'),
  ),
  'RouteTableType?': type(RouteTableTypeSchema).and(
    type('unknown').describe('The route table type.'),
  ),
  'RouteTableTimestamp?': type(DateTimeSchema).and(
    type('unknown').describe('The route table creation time.'),
  ),
  'NetworkRoutes?': type(NetworkRouteListSchema).and(
    type('unknown').describe('The network routes.'),
  ),
}).configure({ ref: 'GetNetworkRoutesResponse' })

export type GetNetworkRoutesResponse = typeof GetNetworkRoutesResponseSchema.infer

export const FilterValueSchema = type('string')
  .and(/^[0-9a-zA-Z\*\.\\/\?-]*$/)
  .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
  .configure({ ref: 'FilterValue' })

export type FilterValue = typeof FilterValueSchema.infer

export const FilterValuesSchema = type(FilterValueSchema).array().configure({ ref: 'FilterValues' })

export type FilterValues = typeof FilterValuesSchema.infer

export const ConnectionTypeSchema = type("'BGP' | 'IPSEC'").configure({ ref: 'ConnectionType' })

export type ConnectionType = typeof ConnectionTypeSchema.infer

export const ConnectionStatusSchema = type("'UP' | 'DOWN'").configure({ ref: 'ConnectionStatus' })

export type ConnectionStatus = typeof ConnectionStatusSchema.infer

export const ConnectionHealthSchema = type({
  'Type?': type(ConnectionTypeSchema).and(type('unknown').describe('The connection type.')),
  'Status?': type(ConnectionStatusSchema).and(type('unknown').describe('The connection status.')),
  'Timestamp?': type(DateTimeSchema).and(
    type('unknown').describe('The time the status was last updated.'),
  ),
})
  .describe('Describes connection health.')
  .configure({ ref: 'ConnectionHealth' })

export type ConnectionHealth = typeof ConnectionHealthSchema.infer

export const NetworkTelemetrySchema = type({
  'RegisteredGatewayArn?': type(ResourceArnSchema).and(
    type('unknown').describe('The ARN of the gateway.'),
  ),
  'CoreNetworkId?': type(CoreNetworkIdSchema).and(
    type('unknown').describe('The ID of a core network.'),
  ),
  'AwsRegion?': type(ExternalRegionCodeSchema).and(
    type('unknown').describe('The Amazon Web Services Region.'),
  ),
  'AccountId?': type(AWSAccountIdSchema).and(
    type('unknown').describe('The Amazon Web Services account ID.'),
  ),
  'ResourceType?': type(ConstrainedStringSchema).and(
    type('unknown').describe('The resource type.'),
  ),
  'ResourceId?': type(ConstrainedStringSchema).and(
    type('unknown').describe('The ID of the resource.'),
  ),
  'ResourceArn?': type(ResourceArnSchema).and(type('unknown').describe('The ARN of the resource.')),
  'Address?': type(ConstrainedStringSchema).and(type('unknown').describe('The address.')),
  'Health?': type(ConnectionHealthSchema).and(type('unknown').describe('The connection health.')),
})
  .describe('Describes the telemetry information for a resource.')
  .configure({ ref: 'NetworkTelemetry' })

export type NetworkTelemetry = typeof NetworkTelemetrySchema.infer

export const NetworkTelemetryListSchema = type(NetworkTelemetrySchema)
  .array()
  .configure({ ref: 'NetworkTelemetryList' })

export type NetworkTelemetryList = typeof NetworkTelemetryListSchema.infer

export const GetNetworkTelemetryResponseSchema = type({
  'NetworkTelemetry?': type(NetworkTelemetryListSchema).and(
    type('unknown').describe('The network telemetry.'),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe('The token for the next page of results.'),
  ),
}).configure({ ref: 'GetNetworkTelemetryResponse' })

export type GetNetworkTelemetryResponse = typeof GetNetworkTelemetryResponseSchema.infer

export const ResourcePolicyDocumentSchema = type('string')
  .and(/[\s\S]*/)
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 10000000 || ctx.mustBe('at most 10000000 characters'))
  .configure({ ref: 'ResourcePolicyDocument' })

export type ResourcePolicyDocument = typeof ResourcePolicyDocumentSchema.infer

export const GetResourcePolicyResponseSchema = type({
  'PolicyDocument?': type(ResourcePolicyDocumentSchema).and(
    type('unknown').describe('The resource policy document.'),
  ),
}).configure({ ref: 'GetResourcePolicyResponse' })

export type GetResourcePolicyResponse = typeof GetResourcePolicyResponseSchema.infer

export const RouteAnalysisStatusSchema = type("'RUNNING' | 'COMPLETED' | 'FAILED'").configure({
  ref: 'RouteAnalysisStatus',
})

export type RouteAnalysisStatus = typeof RouteAnalysisStatusSchema.infer

export const TransitGatewayAttachmentArnSchema = type('string')
  .and(/[\s\S]*/)
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'))
  .configure({ ref: 'TransitGatewayAttachmentArn' })

export type TransitGatewayAttachmentArn = typeof TransitGatewayAttachmentArnSchema.infer

export const RouteAnalysisEndpointOptionsSchema = type({
  'TransitGatewayAttachmentArn?': type(TransitGatewayAttachmentArnSchema).and(
    type('unknown').describe('The ARN of the transit gateway attachment.'),
  ),
  'TransitGatewayArn?': type(TransitGatewayArnSchema).and(
    type('unknown').describe('The ARN of the transit gateway.'),
  ),
  'IpAddress?': type(IPAddressSchema).and(type('unknown').describe('The IP address.')),
})
  .describe('Describes a source or a destination.')
  .configure({ ref: 'RouteAnalysisEndpointOptions' })

export type RouteAnalysisEndpointOptions = typeof RouteAnalysisEndpointOptionsSchema.infer

export const RouteAnalysisCompletionResultCodeSchema = type(
  "'CONNECTED' | 'NOT_CONNECTED'",
).configure({ ref: 'RouteAnalysisCompletionResultCode' })

export type RouteAnalysisCompletionResultCode = typeof RouteAnalysisCompletionResultCodeSchema.infer

export const RouteAnalysisCompletionReasonCodeSchema = type(
  "'TRANSIT_GATEWAY_ATTACHMENT_NOT_FOUND' | 'TRANSIT_GATEWAY_ATTACHMENT_NOT_IN_TRANSIT_GATEWAY' | 'CYCLIC_PATH_DETECTED' | 'TRANSIT_GATEWAY_ATTACHMENT_STABLE_ROUTE_TABLE_NOT_FOUND' | 'ROUTE_NOT_FOUND' | 'BLACKHOLE_ROUTE_FOR_DESTINATION_FOUND' | 'INACTIVE_ROUTE_FOR_DESTINATION_FOUND' | 'TRANSIT_GATEWAY_ATTACHMENT_ATTACH_ARN_NO_MATCH' | 'MAX_HOPS_EXCEEDED' | 'POSSIBLE_MIDDLEBOX' | 'NO_DESTINATION_ARN_PROVIDED'",
).configure({ ref: 'RouteAnalysisCompletionReasonCode' })

export type RouteAnalysisCompletionReasonCode = typeof RouteAnalysisCompletionReasonCodeSchema.infer

export const ReasonContextValueSchema = type('string')
  .and(/[\s\S]*/)
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 10000000 || ctx.mustBe('at most 10000000 characters'))
  .configure({ ref: 'ReasonContextValue' })

export type ReasonContextValue = typeof ReasonContextValueSchema.infer

export const ReasonContextMapSchema = type({ '[string]': ReasonContextValueSchema }).configure({
  ref: 'ReasonContextMap',
})

export type ReasonContextMap = typeof ReasonContextMapSchema.infer

export const RouteAnalysisCompletionSchema = type({
  'ResultCode?': type(RouteAnalysisCompletionResultCodeSchema).and(
    type('unknown').describe(
      'The result of the analysis. If the status is <code>NOT_CONNECTED</code>, check the reason code.',
    ),
  ),
  'ReasonCode?': type(RouteAnalysisCompletionReasonCodeSchema).and(
    type('unknown').describe(
      '<p>The reason code. Available only if a connection is not found.</p> <ul> <li> <p> <code>BLACKHOLE_ROUTE_FOR_DESTINATION_FOUND</code> - Found a black hole route with the destination CIDR block.</p> </li> <li> <p> <code>CYCLIC_PATH_DETECTED</code> - Found the same resource multiple times while traversing the path.</p> </li> <li> <p> <code>INACTIVE_ROUTE_FOR_DESTINATION_FOUND</code> - Found an inactive route with the destination CIDR block.</p> </li> <li> <p> <code>MAX_HOPS_EXCEEDED</code> - Analysis exceeded 64 hops without finding the destination.</p> </li> <li> <p> <code>ROUTE_NOT_FOUND</code> - Cannot find a route table with the destination CIDR block.</p> </li> <li> <p> <code>TGW_ATTACH_ARN_NO_MATCH</code> - Found an attachment, but not with the correct destination ARN.</p> </li> <li> <p> <code>TGW_ATTACH_NOT_FOUND</code> - Cannot find an attachment.</p> </li> <li> <p> <code>TGW_ATTACH_NOT_IN_TGW</code> - Found an attachment, but not to the correct transit gateway.</p> </li> <li> <p> <code>TGW_ATTACH_STABLE_ROUTE_TABLE_NOT_FOUND</code> - The state of the route table association is not associated.</p> </li> </ul>',
    ),
  ),
  'ReasonContext?': type(ReasonContextMapSchema).and(
    type('unknown').describe(
      'Additional information about the path. Available only if a connection is not found.',
    ),
  ),
})
  .describe('Describes the status of an analysis at completion.')
  .configure({ ref: 'RouteAnalysisCompletion' })

export type RouteAnalysisCompletion = typeof RouteAnalysisCompletionSchema.infer

export const NetworkResourceSummarySchema = type({
  'RegisteredGatewayArn?': type(ResourceArnSchema).and(
    type('unknown').describe('The ARN of the gateway.'),
  ),
  'ResourceArn?': type(ResourceArnSchema).and(type('unknown').describe('The ARN of the resource.')),
  'ResourceType?': type(ConstrainedStringSchema).and(
    type('unknown').describe('The resource type.'),
  ),
  'Definition?': type(ConstrainedStringSchema).and(
    type('unknown').describe(
      'Information about the resource, in JSON format. Network Manager gets this information by describing the resource using its Describe API call.',
    ),
  ),
  'NameTag?': type(ConstrainedStringSchema).and(
    type('unknown').describe('The value for the Name tag.'),
  ),
  'IsMiddlebox?': type(BooleanSchema).and(
    type('unknown').describe('Indicates whether this is a middlebox appliance.'),
  ),
})
  .describe('Describes a network resource.')
  .configure({ ref: 'NetworkResourceSummary' })

export type NetworkResourceSummary = typeof NetworkResourceSummarySchema.infer

export const PathComponentSchema = type({
  'Sequence?': type(IntegerSchema).and(
    type('unknown').describe('The sequence number in the path. The destination is 0.'),
  ),
  'Resource?': type(NetworkResourceSummarySchema).and(type('unknown').describe('The resource.')),
  'DestinationCidrBlock?': type(ConstrainedStringSchema).and(
    type('unknown').describe('The destination CIDR block in the route table.'),
  ),
})
  .describe('Describes a path component.')
  .configure({ ref: 'PathComponent' })

export type PathComponent = typeof PathComponentSchema.infer

export const PathComponentListSchema = type(PathComponentSchema)
  .array()
  .configure({ ref: 'PathComponentList' })

export type PathComponentList = typeof PathComponentListSchema.infer

export const RouteAnalysisPathSchema = type({
  'CompletionStatus?': type(RouteAnalysisCompletionSchema).and(
    type('unknown').describe('The status of the analysis at completion.'),
  ),
  'Path?': type(PathComponentListSchema).and(type('unknown').describe('The route analysis path.')),
})
  .describe('Describes a route analysis path.')
  .configure({ ref: 'RouteAnalysisPath' })

export type RouteAnalysisPath = typeof RouteAnalysisPathSchema.infer

export const RouteAnalysisSchema = type({
  'GlobalNetworkId?': type(GlobalNetworkIdSchema).and(
    type('unknown').describe('The ID of the global network.'),
  ),
  'OwnerAccountId?': type(AWSAccountIdSchema).and(
    type('unknown').describe('The ID of the AWS account that created the route analysis.'),
  ),
  'RouteAnalysisId?': type(ConstrainedStringSchema).and(
    type('unknown').describe('The ID of the route analysis.'),
  ),
  'StartTimestamp?': type(DateTimeSchema).and(
    type('unknown').describe('The time that the analysis started.'),
  ),
  'Status?': type(RouteAnalysisStatusSchema).and(
    type('unknown').describe('The status of the route analysis.'),
  ),
  'Source?': type(RouteAnalysisEndpointOptionsSchema).and(type('unknown').describe('The source.')),
  'Destination?': type(RouteAnalysisEndpointOptionsSchema).and(
    type('unknown').describe('The destination.'),
  ),
  'IncludeReturnPath?': type(BooleanSchema).and(
    type('unknown').describe(
      'Indicates whether to analyze the return path. The return path is not analyzed if the forward path analysis does not succeed.',
    ),
  ),
  'UseMiddleboxes?': type(BooleanSchema).and(
    type('unknown').describe(
      'Indicates whether to include the location of middlebox appliances in the route analysis.',
    ),
  ),
  'ForwardPath?': type(RouteAnalysisPathSchema).and(type('unknown').describe('The forward path.')),
  'ReturnPath?': type(RouteAnalysisPathSchema).and(type('unknown').describe('The return path.')),
})
  .describe('Describes a route analysis.')
  .configure({ ref: 'RouteAnalysis' })

export type RouteAnalysis = typeof RouteAnalysisSchema.infer

export const GetRouteAnalysisResponseSchema = type({
  'RouteAnalysis?': type(RouteAnalysisSchema).and(type('unknown').describe('The route analysis.')),
}).configure({ ref: 'GetRouteAnalysisResponse' })

export type GetRouteAnalysisResponse = typeof GetRouteAnalysisResponseSchema.infer

export const GetSiteToSiteVpnAttachmentResponseSchema = type({
  'SiteToSiteVpnAttachment?': type(SiteToSiteVpnAttachmentSchema).and(
    type('unknown').describe('Describes the site-to-site attachment.'),
  ),
}).configure({ ref: 'GetSiteToSiteVpnAttachmentResponse' })

export type GetSiteToSiteVpnAttachmentResponse =
  typeof GetSiteToSiteVpnAttachmentResponseSchema.infer

export const SiteListSchema = type(SiteSchema).array().configure({ ref: 'SiteList' })

export type SiteList = typeof SiteListSchema.infer

export const GetSitesResponseSchema = type({
  'Sites?': type(SiteListSchema).and(type('unknown').describe('The sites.')),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe('The token for the next page of results.'),
  ),
}).configure({ ref: 'GetSitesResponse' })

export type GetSitesResponse = typeof GetSitesResponseSchema.infer

export const TransitGatewayConnectPeerAssociationListSchema = type(
  TransitGatewayConnectPeerAssociationSchema,
)
  .array()
  .configure({ ref: 'TransitGatewayConnectPeerAssociationList' })

export type TransitGatewayConnectPeerAssociationList =
  typeof TransitGatewayConnectPeerAssociationListSchema.infer

export const GetTransitGatewayConnectPeerAssociationsResponseSchema = type({
  'TransitGatewayConnectPeerAssociations?': type(
    TransitGatewayConnectPeerAssociationListSchema,
  ).and(
    type('unknown').describe('Information about the transit gateway Connect peer associations.'),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe('The token to use for the next page of results.'),
  ),
}).configure({ ref: 'GetTransitGatewayConnectPeerAssociationsResponse' })

export type GetTransitGatewayConnectPeerAssociationsResponse =
  typeof GetTransitGatewayConnectPeerAssociationsResponseSchema.infer

export const GetTransitGatewayPeeringResponseSchema = type({
  'TransitGatewayPeering?': type(TransitGatewayPeeringSchema).and(
    type('unknown').describe('Returns information about a transit gateway peering. '),
  ),
}).configure({ ref: 'GetTransitGatewayPeeringResponse' })

export type GetTransitGatewayPeeringResponse = typeof GetTransitGatewayPeeringResponseSchema.infer

export const TransitGatewayRegistrationListSchema = type(TransitGatewayRegistrationSchema)
  .array()
  .configure({ ref: 'TransitGatewayRegistrationList' })

export type TransitGatewayRegistrationList = typeof TransitGatewayRegistrationListSchema.infer

export const GetTransitGatewayRegistrationsResponseSchema = type({
  'TransitGatewayRegistrations?': type(TransitGatewayRegistrationListSchema).and(
    type('unknown').describe('The transit gateway registrations.'),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe('The token for the next page of results.'),
  ),
}).configure({ ref: 'GetTransitGatewayRegistrationsResponse' })

export type GetTransitGatewayRegistrationsResponse =
  typeof GetTransitGatewayRegistrationsResponseSchema.infer

export const GetTransitGatewayRouteTableAttachmentResponseSchema = type({
  'TransitGatewayRouteTableAttachment?': type(TransitGatewayRouteTableAttachmentSchema).and(
    type('unknown').describe(
      'Returns information about the transit gateway route table attachment.',
    ),
  ),
}).configure({ ref: 'GetTransitGatewayRouteTableAttachmentResponse' })

export type GetTransitGatewayRouteTableAttachmentResponse =
  typeof GetTransitGatewayRouteTableAttachmentResponseSchema.infer

export const GetVpcAttachmentResponseSchema = type({
  'VpcAttachment?': type(VpcAttachmentSchema).and(
    type('unknown').describe('Returns details about a VPC attachment.'),
  ),
}).configure({ ref: 'GetVpcAttachmentResponse' })

export type GetVpcAttachmentResponse = typeof GetVpcAttachmentResponseSchema.infer

export const AttachmentListSchema = type(AttachmentSchema)
  .array()
  .configure({ ref: 'AttachmentList' })

export type AttachmentList = typeof AttachmentListSchema.infer

export const ListAttachmentsResponseSchema = type({
  'Attachments?': type(AttachmentListSchema).and(
    type('unknown').describe('Describes the list of attachments.'),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe('The token for the next page of results.'),
  ),
}).configure({ ref: 'ListAttachmentsResponse' })

export type ListAttachmentsResponse = typeof ListAttachmentsResponseSchema.infer

export const ConnectPeerSummarySchema = type({
  'CoreNetworkId?': type(CoreNetworkIdSchema).and(
    type('unknown').describe('The ID of a core network.'),
  ),
  'ConnectAttachmentId?': type(AttachmentIdSchema).and(
    type('unknown').describe('The ID of a Connect peer attachment.'),
  ),
  'ConnectPeerId?': type(ConnectPeerIdSchema).and(
    type('unknown').describe('The ID of a Connect peer.'),
  ),
  'EdgeLocation?': type(ExternalRegionCodeSchema).and(
    type('unknown').describe('The Region where the edge is located.'),
  ),
  'ConnectPeerState?': type(ConnectPeerStateSchema).and(
    type('unknown').describe('The state of a Connect peer.'),
  ),
  'CreatedAt?': type(DateTimeSchema).and(
    type('unknown').describe('The timestamp when a Connect peer was created.'),
  ),
  'Tags?': type(TagListSchema).and(
    type('unknown').describe(
      'The list of key-value tags associated with the Connect peer summary.',
    ),
  ),
})
  .describe('Summary description of a Connect peer.')
  .configure({ ref: 'ConnectPeerSummary' })

export type ConnectPeerSummary = typeof ConnectPeerSummarySchema.infer

export const ConnectPeerSummaryListSchema = type(ConnectPeerSummarySchema)
  .array()
  .configure({ ref: 'ConnectPeerSummaryList' })

export type ConnectPeerSummaryList = typeof ConnectPeerSummaryListSchema.infer

export const ListConnectPeersResponseSchema = type({
  'ConnectPeers?': type(ConnectPeerSummaryListSchema).and(
    type('unknown').describe('Describes the Connect peers.'),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe('The token for the next page of results.'),
  ),
}).configure({ ref: 'ListConnectPeersResponse' })

export type ListConnectPeersResponse = typeof ListConnectPeersResponseSchema.infer

export const CoreNetworkPolicyVersionSchema = type({
  'CoreNetworkId?': type(CoreNetworkIdSchema).and(
    type('unknown').describe('The ID of a core network.'),
  ),
  'PolicyVersionId?': type(IntegerSchema).and(
    type('unknown').describe('The ID of the policy version.'),
  ),
  'Alias?': type(CoreNetworkPolicyAliasSchema).and(
    type('unknown').describe(
      'Whether a core network policy is the current policy or the most recently submitted policy.',
    ),
  ),
  'Description?': type(ConstrainedStringSchema).and(
    type('unknown').describe('The description of a core network policy version.'),
  ),
  'CreatedAt?': type(DateTimeSchema).and(
    type('unknown').describe('The timestamp when a core network policy version was created.'),
  ),
  'ChangeSetState?': type(ChangeSetStateSchema).and(
    type('unknown').describe('The status of the policy version change set.'),
  ),
})
  .describe('Describes a core network policy version.')
  .configure({ ref: 'CoreNetworkPolicyVersion' })

export type CoreNetworkPolicyVersion = typeof CoreNetworkPolicyVersionSchema.infer

export const CoreNetworkPolicyVersionListSchema = type(CoreNetworkPolicyVersionSchema)
  .array()
  .configure({ ref: 'CoreNetworkPolicyVersionList' })

export type CoreNetworkPolicyVersionList = typeof CoreNetworkPolicyVersionListSchema.infer

export const ListCoreNetworkPolicyVersionsResponseSchema = type({
  'CoreNetworkPolicyVersions?': type(CoreNetworkPolicyVersionListSchema).and(
    type('unknown').describe('Describes core network policy versions.'),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe('The token for the next page of results.'),
  ),
}).configure({ ref: 'ListCoreNetworkPolicyVersionsResponse' })

export type ListCoreNetworkPolicyVersionsResponse =
  typeof ListCoreNetworkPolicyVersionsResponseSchema.infer

export const CoreNetworkSummarySchema = type({
  'CoreNetworkId?': type(CoreNetworkIdSchema).and(
    type('unknown').describe('The ID of a core network.'),
  ),
  'CoreNetworkArn?': type(CoreNetworkArnSchema).and(
    type('unknown').describe('a core network ARN.'),
  ),
  'GlobalNetworkId?': type(GlobalNetworkIdSchema).and(
    type('unknown').describe('The global network ID.'),
  ),
  'OwnerAccountId?': type(AWSAccountIdSchema).and(
    type('unknown').describe('The ID of the account owner.'),
  ),
  'State?': type(CoreNetworkStateSchema).and(
    type('unknown').describe('The state of a core network.'),
  ),
  'Description?': type(ConstrainedStringSchema).and(
    type('unknown').describe('The description of a core network.'),
  ),
  'Tags?': type(TagListSchema).and(
    type('unknown').describe('The key-value tags associated with a core network summary.'),
  ),
})
  .describe('Returns summary information about a core network.')
  .configure({ ref: 'CoreNetworkSummary' })

export type CoreNetworkSummary = typeof CoreNetworkSummarySchema.infer

export const CoreNetworkSummaryListSchema = type(CoreNetworkSummarySchema)
  .array()
  .configure({ ref: 'CoreNetworkSummaryList' })

export type CoreNetworkSummaryList = typeof CoreNetworkSummaryListSchema.infer

export const ListCoreNetworksResponseSchema = type({
  'CoreNetworks?': type(CoreNetworkSummaryListSchema).and(
    type('unknown').describe('Describes the list of core networks.'),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe('The token for the next page of results.'),
  ),
}).configure({ ref: 'ListCoreNetworksResponse' })

export type ListCoreNetworksResponse = typeof ListCoreNetworksResponseSchema.infer

export const OrganizationIdSchema = type('string')
  .and(/^o-([0-9a-f]{8,17})$/)
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
  .configure({ ref: 'OrganizationId' })

export type OrganizationId = typeof OrganizationIdSchema.infer

export const OrganizationAwsServiceAccessStatusSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
  .configure({ ref: 'OrganizationAwsServiceAccessStatus' })

export type OrganizationAwsServiceAccessStatus =
  typeof OrganizationAwsServiceAccessStatusSchema.infer

export const SLRDeploymentStatusSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
  .configure({ ref: 'SLRDeploymentStatus' })

export type SLRDeploymentStatus = typeof SLRDeploymentStatusSchema.infer

export const AccountIdSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
  .configure({ ref: 'AccountId' })

export type AccountId = typeof AccountIdSchema.infer

export const AccountStatusSchema = type({
  'AccountId?': type(AccountIdSchema).and(
    type('unknown').describe('The ID of an account within the Amazon Web Services Organization.'),
  ),
  'SLRDeploymentStatus?': type(SLRDeploymentStatusSchema).and(
    type('unknown').describe('The status of SLR deployment for the account.'),
  ),
})
  .describe(
    'Describes the current status of an account within an Amazon Web Services Organization, including service-linked roles (SLRs).',
  )
  .configure({ ref: 'AccountStatus' })

export type AccountStatus = typeof AccountStatusSchema.infer

export const AccountStatusListSchema = type(AccountStatusSchema)
  .array()
  .configure({ ref: 'AccountStatusList' })

export type AccountStatusList = typeof AccountStatusListSchema.infer

export const OrganizationStatusSchema = type({
  'OrganizationId?': type(OrganizationIdSchema).and(
    type('unknown').describe('The ID of an Amazon Web Services Organization.'),
  ),
  'OrganizationAwsServiceAccessStatus?': type(OrganizationAwsServiceAccessStatusSchema).and(
    type('unknown').describe(
      "The status of the organization's AWS service access. This will be <code>ENABLED</code> or <code>DISABLED</code>.",
    ),
  ),
  'SLRDeploymentStatus?': type(SLRDeploymentStatusSchema).and(
    type('unknown').describe(
      'The status of the SLR deployment for the account. This will be either <code>SUCCEEDED</code> or <code>IN_PROGRESS</code>.',
    ),
  ),
  'AccountStatusList?': type(AccountStatusListSchema).and(
    type('unknown').describe(
      "The current service-linked role (SLR) deployment status for an Amazon Web Services Organization's accounts. This will be either <code>SUCCEEDED</code> or <code>IN_PROGRESS</code>.",
    ),
  ),
})
  .describe(
    'The status of an Amazon Web Services Organization and the accounts within that organization.',
  )
  .configure({ ref: 'OrganizationStatus' })

export type OrganizationStatus = typeof OrganizationStatusSchema.infer

export const ListOrganizationServiceAccessStatusResponseSchema = type({
  'OrganizationStatus?': type(OrganizationStatusSchema).and(
    type('unknown').describe('Displays the status of an Amazon Web Services Organization.'),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe('The token for the next page of results.'),
  ),
}).configure({ ref: 'ListOrganizationServiceAccessStatusResponse' })

export type ListOrganizationServiceAccessStatusResponse =
  typeof ListOrganizationServiceAccessStatusResponseSchema.infer

export const PeeringListSchema = type(PeeringSchema).array().configure({ ref: 'PeeringList' })

export type PeeringList = typeof PeeringListSchema.infer

export const ListPeeringsResponseSchema = type({
  'Peerings?': type(PeeringListSchema).and(
    type('unknown').describe(
      'Lists the transit gateway peerings for the <code>ListPeerings</code> request.',
    ),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe('The token for the next page of results.'),
  ),
}).configure({ ref: 'ListPeeringsResponse' })

export type ListPeeringsResponse = typeof ListPeeringsResponseSchema.infer

export const ListTagsForResourceResponseSchema = type({
  'TagList?': type(TagListSchema).and(type('unknown').describe('The list of tags.')),
}).configure({ ref: 'ListTagsForResourceResponse' })

export type ListTagsForResourceResponse = typeof ListTagsForResourceResponseSchema.infer

export const PutCoreNetworkPolicyResponseSchema = type({
  'CoreNetworkPolicy?': type(CoreNetworkPolicySchema).and(
    type('unknown').describe('Describes the changed core network policy.'),
  ),
}).configure({ ref: 'PutCoreNetworkPolicyResponse' })

export type PutCoreNetworkPolicyResponse = typeof PutCoreNetworkPolicyResponseSchema.infer

export const PutResourcePolicyResponseSchema = type({}).configure({
  ref: 'PutResourcePolicyResponse',
})

export type PutResourcePolicyResponse = typeof PutResourcePolicyResponseSchema.infer

export const RegisterTransitGatewayResponseSchema = type({
  'TransitGatewayRegistration?': type(TransitGatewayRegistrationSchema).and(
    type('unknown').describe('Information about the transit gateway registration.'),
  ),
}).configure({ ref: 'RegisterTransitGatewayResponse' })

export type RegisterTransitGatewayResponse = typeof RegisterTransitGatewayResponseSchema.infer

export const RejectAttachmentResponseSchema = type({
  'Attachment?': type(AttachmentSchema).and(
    type('unknown').describe('Describes the rejected attachment request.'),
  ),
}).configure({ ref: 'RejectAttachmentResponse' })

export type RejectAttachmentResponse = typeof RejectAttachmentResponseSchema.infer

export const RestoreCoreNetworkPolicyVersionResponseSchema = type({
  'CoreNetworkPolicy?': type(CoreNetworkPolicySchema).and(
    type('unknown').describe('Describes the restored core network policy.'),
  ),
}).configure({ ref: 'RestoreCoreNetworkPolicyVersionResponse' })

export type RestoreCoreNetworkPolicyVersionResponse =
  typeof RestoreCoreNetworkPolicyVersionResponseSchema.infer

export const StartOrganizationServiceAccessUpdateResponseSchema = type({
  'OrganizationStatus?': type(OrganizationStatusSchema).and(
    type('unknown').describe(
      'The status of the service access update request for an Amazon Web Services Organization.',
    ),
  ),
}).configure({ ref: 'StartOrganizationServiceAccessUpdateResponse' })

export type StartOrganizationServiceAccessUpdateResponse =
  typeof StartOrganizationServiceAccessUpdateResponseSchema.infer

export const StartRouteAnalysisResponseSchema = type({
  'RouteAnalysis?': type(RouteAnalysisSchema).and(type('unknown').describe('The route analysis.')),
}).configure({ ref: 'StartRouteAnalysisResponse' })

export type StartRouteAnalysisResponse = typeof StartRouteAnalysisResponseSchema.infer

export const TagResourceResponseSchema = type({}).configure({ ref: 'TagResourceResponse' })

export type TagResourceResponse = typeof TagResourceResponseSchema.infer

export const UntagResourceResponseSchema = type({}).configure({ ref: 'UntagResourceResponse' })

export type UntagResourceResponse = typeof UntagResourceResponseSchema.infer

export const UpdateConnectionResponseSchema = type({
  'Connection?': type(ConnectionSchema).and(
    type('unknown').describe('Information about the connection.'),
  ),
}).configure({ ref: 'UpdateConnectionResponse' })

export type UpdateConnectionResponse = typeof UpdateConnectionResponseSchema.infer

export const UpdateCoreNetworkResponseSchema = type({
  'CoreNetwork?': type(CoreNetworkSchema).and(
    type('unknown').describe('Returns information about a core network update.'),
  ),
}).configure({ ref: 'UpdateCoreNetworkResponse' })

export type UpdateCoreNetworkResponse = typeof UpdateCoreNetworkResponseSchema.infer

export const UpdateDeviceResponseSchema = type({
  'Device?': type(DeviceSchema).and(type('unknown').describe('Information about the device.')),
}).configure({ ref: 'UpdateDeviceResponse' })

export type UpdateDeviceResponse = typeof UpdateDeviceResponseSchema.infer

export const UpdateGlobalNetworkResponseSchema = type({
  'GlobalNetwork?': type(GlobalNetworkSchema).and(
    type('unknown').describe('Information about the global network object.'),
  ),
}).configure({ ref: 'UpdateGlobalNetworkResponse' })

export type UpdateGlobalNetworkResponse = typeof UpdateGlobalNetworkResponseSchema.infer

export const UpdateLinkResponseSchema = type({
  'Link?': type(LinkSchema).and(type('unknown').describe('Information about the link.')),
}).configure({ ref: 'UpdateLinkResponse' })

export type UpdateLinkResponse = typeof UpdateLinkResponseSchema.infer

export const UpdateNetworkResourceMetadataResponseSchema = type({
  'ResourceArn?': type(ResourceArnSchema).and(type('unknown').describe('The ARN of the resource.')),
  'Metadata?': type(NetworkResourceMetadataMapSchema).and(
    type('unknown').describe('The updated resource metadata.'),
  ),
}).configure({ ref: 'UpdateNetworkResourceMetadataResponse' })

export type UpdateNetworkResourceMetadataResponse =
  typeof UpdateNetworkResourceMetadataResponseSchema.infer

export const UpdateSiteResponseSchema = type({
  'Site?': type(SiteSchema).and(type('unknown').describe('Information about the site.')),
}).configure({ ref: 'UpdateSiteResponse' })

export type UpdateSiteResponse = typeof UpdateSiteResponseSchema.infer

export const UpdateVpcAttachmentResponseSchema = type({
  'VpcAttachment?': type(VpcAttachmentSchema).and(
    type('unknown').describe('Describes the updated VPC attachment.'),
  ),
}).configure({ ref: 'UpdateVpcAttachmentResponse' })

export type UpdateVpcAttachmentResponse = typeof UpdateVpcAttachmentResponseSchema.infer

export const AcceptAttachmentRequestSchema = type({}).configure({ ref: 'AcceptAttachmentRequest' })

export type AcceptAttachmentRequest = typeof AcceptAttachmentRequestSchema.infer

export const ActionSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
  .configure({ ref: 'Action' })

export type Action = typeof ActionSchema.infer

export const AssociateConnectPeerRequestSchema = type({
  ConnectPeerId: type(ConnectPeerIdSchema).and(
    type('unknown').describe('The ID of the Connect peer.'),
  ),
  DeviceId: type(DeviceIdSchema).and(type('unknown').describe('The ID of the device.')),
  'LinkId?': type(LinkIdSchema).and(type('unknown').describe('The ID of the link.')),
}).configure({ ref: 'AssociateConnectPeerRequest' })

export type AssociateConnectPeerRequest = typeof AssociateConnectPeerRequestSchema.infer

export const AssociateCustomerGatewayRequestSchema = type({
  CustomerGatewayArn: type(CustomerGatewayArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the customer gateway.'),
  ),
  DeviceId: type(DeviceIdSchema).and(type('unknown').describe('The ID of the device.')),
  'LinkId?': type(LinkIdSchema).and(type('unknown').describe('The ID of the link.')),
}).configure({ ref: 'AssociateCustomerGatewayRequest' })

export type AssociateCustomerGatewayRequest = typeof AssociateCustomerGatewayRequestSchema.infer

export const AssociateLinkRequestSchema = type({
  DeviceId: type(DeviceIdSchema).and(type('unknown').describe('The ID of the device.')),
  LinkId: type(LinkIdSchema).and(type('unknown').describe('The ID of the link.')),
}).configure({ ref: 'AssociateLinkRequest' })

export type AssociateLinkRequest = typeof AssociateLinkRequestSchema.infer

export const AssociateTransitGatewayConnectPeerRequestSchema = type({
  TransitGatewayConnectPeerArn: type(TransitGatewayConnectPeerArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the Connect peer.'),
  ),
  DeviceId: type(DeviceIdSchema).and(type('unknown').describe('The ID of the device.')),
  'LinkId?': type(LinkIdSchema).and(type('unknown').describe('The ID of the link.')),
}).configure({ ref: 'AssociateTransitGatewayConnectPeerRequest' })

export type AssociateTransitGatewayConnectPeerRequest =
  typeof AssociateTransitGatewayConnectPeerRequestSchema.infer

export const BgpOptionsSchema = type({
  'PeerAsn?': type(LongSchema).and(type('unknown').describe('The Peer ASN of the BGP.')),
})
  .describe('Describes the BGP options.')
  .configure({ ref: 'BgpOptions' })

export type BgpOptions = typeof BgpOptionsSchema.infer

export const ClientTokenSchema = type('string')
  .and(/[\s\S]*/)
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
  .configure({ ref: 'ClientToken' })

export type ClientToken = typeof ClientTokenSchema.infer

export const ConnectPeerIdListSchema = type(ConnectPeerIdSchema)
  .array()
  .configure({ ref: 'ConnectPeerIdList' })

export type ConnectPeerIdList = typeof ConnectPeerIdListSchema.infer

export const ConnectionIdListSchema = type(ConnectionIdSchema)
  .array()
  .configure({ ref: 'ConnectionIdList' })

export type ConnectionIdList = typeof ConnectionIdListSchema.infer

export const CreateConnectAttachmentRequestSchema = type({
  CoreNetworkId: type(CoreNetworkIdSchema).and(
    type('unknown').describe('The ID of a core network where you want to create the attachment. '),
  ),
  EdgeLocation: type(ExternalRegionCodeSchema).and(
    type('unknown').describe('The Region where the edge is located.'),
  ),
  TransportAttachmentId: type(AttachmentIdSchema).and(
    type('unknown').describe('The ID of the attachment between the two connections.'),
  ),
  Options: type(ConnectAttachmentOptionsSchema).and(
    type('unknown').describe('Options for creating an attachment.'),
  ),
  'Tags?': type(TagListSchema).and(
    type('unknown').describe('The list of key-value tags associated with the request.'),
  ),
  'ClientToken?': type(ClientTokenSchema).and(
    type('unknown').describe('The client token associated with the request.'),
  ),
}).configure({ ref: 'CreateConnectAttachmentRequest' })

export type CreateConnectAttachmentRequest = typeof CreateConnectAttachmentRequestSchema.infer

export const CreateConnectPeerRequestSchema = type({
  ConnectAttachmentId: type(AttachmentIdSchema).and(
    type('unknown').describe('The ID of the connection attachment.'),
  ),
  'CoreNetworkAddress?': type(IPAddressSchema).and(
    type('unknown').describe('A Connect peer core network address.'),
  ),
  PeerAddress: type(IPAddressSchema).and(type('unknown').describe('The Connect peer address.')),
  'BgpOptions?': type(BgpOptionsSchema).and(
    type('unknown').describe('The Connect peer BGP options.'),
  ),
  InsideCidrBlocks: type(ConstrainedStringListSchema).and(
    type('unknown').describe('The inside IP addresses used for BGP peering.'),
  ),
  'Tags?': type(TagListSchema).and(
    type('unknown').describe('The tags associated with the peer request.'),
  ),
  'ClientToken?': type(ClientTokenSchema).and(
    type('unknown').describe('The client token associated with the request.'),
  ),
}).configure({ ref: 'CreateConnectPeerRequest' })

export type CreateConnectPeerRequest = typeof CreateConnectPeerRequestSchema.infer

export const CreateConnectionRequestSchema = type({
  DeviceId: type(DeviceIdSchema).and(
    type('unknown').describe('The ID of the first device in the connection.'),
  ),
  ConnectedDeviceId: type(DeviceIdSchema).and(
    type('unknown').describe('The ID of the second device in the connection.'),
  ),
  'LinkId?': type(LinkIdSchema).and(
    type('unknown').describe('The ID of the link for the first device.'),
  ),
  'ConnectedLinkId?': type(LinkIdSchema).and(
    type('unknown').describe('The ID of the link for the second device.'),
  ),
  'Description?': type(ConstrainedStringSchema).and(
    type('unknown').describe(
      '<p>A description of the connection.</p> <p>Length Constraints: Maximum length of 256 characters.</p>',
    ),
  ),
  'Tags?': type(TagListSchema).and(
    type('unknown').describe('The tags to apply to the resource during creation.'),
  ),
}).configure({ ref: 'CreateConnectionRequest' })

export type CreateConnectionRequest = typeof CreateConnectionRequestSchema.infer

export const CreateCoreNetworkRequestSchema = type({
  GlobalNetworkId: type(GlobalNetworkIdSchema).and(
    type('unknown').describe(
      'The ID of the global network that a core network will be a part of. ',
    ),
  ),
  'Description?': type(ConstrainedStringSchema).and(
    type('unknown').describe('The description of a core network.'),
  ),
  'Tags?': type(TagListSchema).and(
    type('unknown').describe('Key-value tags associated with a core network request.'),
  ),
  'PolicyDocument?': type(CoreNetworkPolicyDocumentSchema).and(
    type('unknown').describe('The policy document for creating a core network.'),
  ),
  'ClientToken?': type(ClientTokenSchema).and(
    type('unknown').describe('The client token associated with a core network request.'),
  ),
}).configure({ ref: 'CreateCoreNetworkRequest' })

export type CreateCoreNetworkRequest = typeof CreateCoreNetworkRequestSchema.infer

export const CreateDeviceRequestSchema = type({
  'AWSLocation?': type(AWSLocationSchema).and(
    type('unknown').describe(
      'The Amazon Web Services location of the device, if applicable. For an on-premises device, you can omit this parameter.',
    ),
  ),
  'Description?': type(ConstrainedStringSchema).and(
    type('unknown').describe(
      '<p>A description of the device.</p> <p>Constraints: Maximum length of 256 characters.</p>',
    ),
  ),
  'Type?': type(ConstrainedStringSchema).and(type('unknown').describe('The type of the device.')),
  'Vendor?': type(ConstrainedStringSchema).and(
    type('unknown').describe(
      '<p>The vendor of the device.</p> <p>Constraints: Maximum length of 128 characters.</p>',
    ),
  ),
  'Model?': type(ConstrainedStringSchema).and(
    type('unknown').describe(
      '<p>The model of the device.</p> <p>Constraints: Maximum length of 128 characters.</p>',
    ),
  ),
  'SerialNumber?': type(ConstrainedStringSchema).and(
    type('unknown').describe(
      '<p>The serial number of the device.</p> <p>Constraints: Maximum length of 128 characters.</p>',
    ),
  ),
  'Location?': type(LocationSchema).and(type('unknown').describe('The location of the device.')),
  'SiteId?': type(SiteIdSchema).and(type('unknown').describe('The ID of the site.')),
  'Tags?': type(TagListSchema).and(
    type('unknown').describe('The tags to apply to the resource during creation.'),
  ),
}).configure({ ref: 'CreateDeviceRequest' })

export type CreateDeviceRequest = typeof CreateDeviceRequestSchema.infer

export const CreateGlobalNetworkRequestSchema = type({
  'Description?': type(ConstrainedStringSchema).and(
    type('unknown').describe(
      '<p>A description of the global network.</p> <p>Constraints: Maximum length of 256 characters.</p>',
    ),
  ),
  'Tags?': type(TagListSchema).and(
    type('unknown').describe('The tags to apply to the resource during creation.'),
  ),
}).configure({ ref: 'CreateGlobalNetworkRequest' })

export type CreateGlobalNetworkRequest = typeof CreateGlobalNetworkRequestSchema.infer

export const CreateLinkRequestSchema = type({
  'Description?': type(ConstrainedStringSchema).and(
    type('unknown').describe(
      '<p>A description of the link.</p> <p>Constraints: Maximum length of 256 characters.</p>',
    ),
  ),
  'Type?': type(ConstrainedStringSchema).and(
    type('unknown').describe(
      '<p>The type of the link.</p> <p>Constraints: Maximum length of 128 characters. Cannot include the following characters: | \\ ^</p>',
    ),
  ),
  Bandwidth: type(BandwidthSchema).and(
    type('unknown').describe(' The upload speed and download speed in Mbps. '),
  ),
  'Provider?': type(ConstrainedStringSchema).and(
    type('unknown').describe(
      '<p>The provider of the link.</p> <p>Constraints: Maximum length of 128 characters. Cannot include the following characters: | \\ ^</p>',
    ),
  ),
  SiteId: type(SiteIdSchema).and(type('unknown').describe('The ID of the site.')),
  'Tags?': type(TagListSchema).and(
    type('unknown').describe('The tags to apply to the resource during creation.'),
  ),
}).configure({ ref: 'CreateLinkRequest' })

export type CreateLinkRequest = typeof CreateLinkRequestSchema.infer

export const CreateSiteRequestSchema = type({
  'Description?': type(ConstrainedStringSchema).and(
    type('unknown').describe(
      '<p>A description of your site.</p> <p>Constraints: Maximum length of 256 characters.</p>',
    ),
  ),
  'Location?': type(LocationSchema).and(
    type('unknown').describe(
      '<p>The site location. This information is used for visualization in the Network Manager console. If you specify the address, the latitude and longitude are automatically calculated.</p> <ul> <li> <p> <code>Address</code>: The physical address of the site.</p> </li> <li> <p> <code>Latitude</code>: The latitude of the site. </p> </li> <li> <p> <code>Longitude</code>: The longitude of the site.</p> </li> </ul>',
    ),
  ),
  'Tags?': type(TagListSchema).and(
    type('unknown').describe('The tags to apply to the resource during creation.'),
  ),
}).configure({ ref: 'CreateSiteRequest' })

export type CreateSiteRequest = typeof CreateSiteRequestSchema.infer

export const CreateSiteToSiteVpnAttachmentRequestSchema = type({
  CoreNetworkId: type(CoreNetworkIdSchema).and(
    type('unknown').describe(
      "The ID of a core network where you're creating a site-to-site VPN attachment.",
    ),
  ),
  VpnConnectionArn: type(VpnConnectionArnSchema).and(
    type('unknown').describe('The ARN identifying the VPN attachment.'),
  ),
  'Tags?': type(TagListSchema).and(
    type('unknown').describe('The tags associated with the request.'),
  ),
  'ClientToken?': type(ClientTokenSchema).and(
    type('unknown').describe('The client token associated with the request.'),
  ),
}).configure({ ref: 'CreateSiteToSiteVpnAttachmentRequest' })

export type CreateSiteToSiteVpnAttachmentRequest =
  typeof CreateSiteToSiteVpnAttachmentRequestSchema.infer

export const CreateTransitGatewayPeeringRequestSchema = type({
  CoreNetworkId: type(CoreNetworkIdSchema).and(
    type('unknown').describe('The ID of a core network.'),
  ),
  TransitGatewayArn: type(TransitGatewayArnSchema).and(
    type('unknown').describe('The ARN of the transit gateway for the peering request.'),
  ),
  'Tags?': type(TagListSchema).and(
    type('unknown').describe('The list of key-value tags associated with the request.'),
  ),
  'ClientToken?': type(ClientTokenSchema).and(
    type('unknown').describe('The client token associated with the request.'),
  ),
}).configure({ ref: 'CreateTransitGatewayPeeringRequest' })

export type CreateTransitGatewayPeeringRequest =
  typeof CreateTransitGatewayPeeringRequestSchema.infer

export const CreateTransitGatewayRouteTableAttachmentRequestSchema = type({
  PeeringId: type(PeeringIdSchema).and(type('unknown').describe('The ID of the peer for the ')),
  TransitGatewayRouteTableArn: type(TransitGatewayRouteTableArnSchema).and(
    type('unknown').describe(
      'The ARN of the transit gateway route table for the attachment request. For example, <code>"TransitGatewayRouteTableArn": "arn:aws:ec2:us-west-2:123456789012:transit-gateway-route-table/tgw-rtb-9876543210123456"</code>.',
    ),
  ),
  'Tags?': type(TagListSchema).and(
    type('unknown').describe('The list of key-value tags associated with the request.'),
  ),
  'ClientToken?': type(ClientTokenSchema).and(
    type('unknown').describe('The client token associated with the request.'),
  ),
}).configure({ ref: 'CreateTransitGatewayRouteTableAttachmentRequest' })

export type CreateTransitGatewayRouteTableAttachmentRequest =
  typeof CreateTransitGatewayRouteTableAttachmentRequestSchema.infer

export const VpcArnSchema = type('string')
  .and(/^arn:[^:]{1,63}:ec2:[^:]{0,63}:[^:]{0,63}:vpc\/vpc-[0-9a-f]{8,17}$/)
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'))
  .configure({ ref: 'VpcArn' })

export type VpcArn = typeof VpcArnSchema.infer

export const CreateVpcAttachmentRequestSchema = type({
  CoreNetworkId: type(CoreNetworkIdSchema).and(
    type('unknown').describe('The ID of a core network for the VPC attachment.'),
  ),
  VpcArn: type(VpcArnSchema).and(type('unknown').describe('The ARN of the VPC.')),
  SubnetArns: type(SubnetArnListSchema).and(
    type('unknown').describe('The subnet ARN of the VPC attachment.'),
  ),
  'Options?': type(VpcOptionsSchema).and(
    type('unknown').describe('Options for the VPC attachment.'),
  ),
  'Tags?': type(TagListSchema).and(
    type('unknown').describe('The key-value tags associated with the request.'),
  ),
  'ClientToken?': type(ClientTokenSchema).and(
    type('unknown').describe('The client token associated with the request.'),
  ),
}).configure({ ref: 'CreateVpcAttachmentRequest' })

export type CreateVpcAttachmentRequest = typeof CreateVpcAttachmentRequestSchema.infer

export const CustomerGatewayArnListSchema = type(CustomerGatewayArnSchema)
  .array()
  .configure({ ref: 'CustomerGatewayArnList' })

export type CustomerGatewayArnList = typeof CustomerGatewayArnListSchema.infer

export const DeleteAttachmentRequestSchema = type({}).configure({ ref: 'DeleteAttachmentRequest' })

export type DeleteAttachmentRequest = typeof DeleteAttachmentRequestSchema.infer

export const DeleteConnectPeerRequestSchema = type({}).configure({
  ref: 'DeleteConnectPeerRequest',
})

export type DeleteConnectPeerRequest = typeof DeleteConnectPeerRequestSchema.infer

export const DeleteConnectionRequestSchema = type({}).configure({ ref: 'DeleteConnectionRequest' })

export type DeleteConnectionRequest = typeof DeleteConnectionRequestSchema.infer

export const DeleteCoreNetworkPolicyVersionRequestSchema = type({}).configure({
  ref: 'DeleteCoreNetworkPolicyVersionRequest',
})

export type DeleteCoreNetworkPolicyVersionRequest =
  typeof DeleteCoreNetworkPolicyVersionRequestSchema.infer

export const DeleteCoreNetworkRequestSchema = type({}).configure({
  ref: 'DeleteCoreNetworkRequest',
})

export type DeleteCoreNetworkRequest = typeof DeleteCoreNetworkRequestSchema.infer

export const DeleteDeviceRequestSchema = type({}).configure({ ref: 'DeleteDeviceRequest' })

export type DeleteDeviceRequest = typeof DeleteDeviceRequestSchema.infer

export const DeleteGlobalNetworkRequestSchema = type({}).configure({
  ref: 'DeleteGlobalNetworkRequest',
})

export type DeleteGlobalNetworkRequest = typeof DeleteGlobalNetworkRequestSchema.infer

export const DeleteLinkRequestSchema = type({}).configure({ ref: 'DeleteLinkRequest' })

export type DeleteLinkRequest = typeof DeleteLinkRequestSchema.infer

export const DeletePeeringRequestSchema = type({}).configure({ ref: 'DeletePeeringRequest' })

export type DeletePeeringRequest = typeof DeletePeeringRequestSchema.infer

export const DeleteResourcePolicyRequestSchema = type({}).configure({
  ref: 'DeleteResourcePolicyRequest',
})

export type DeleteResourcePolicyRequest = typeof DeleteResourcePolicyRequestSchema.infer

export const DeleteSiteRequestSchema = type({}).configure({ ref: 'DeleteSiteRequest' })

export type DeleteSiteRequest = typeof DeleteSiteRequestSchema.infer

export const DeregisterTransitGatewayRequestSchema = type({}).configure({
  ref: 'DeregisterTransitGatewayRequest',
})

export type DeregisterTransitGatewayRequest = typeof DeregisterTransitGatewayRequestSchema.infer

export const GlobalNetworkIdListSchema = type(GlobalNetworkIdSchema)
  .array()
  .configure({ ref: 'GlobalNetworkIdList' })

export type GlobalNetworkIdList = typeof GlobalNetworkIdListSchema.infer

export const MaxResultsSchema = type('number.integer >= 1 & number.integer <= 500').configure({
  ref: 'MaxResults',
})

export type MaxResults = typeof MaxResultsSchema.infer

export const DescribeGlobalNetworksRequestSchema = type({}).configure({
  ref: 'DescribeGlobalNetworksRequest',
})

export type DescribeGlobalNetworksRequest = typeof DescribeGlobalNetworksRequestSchema.infer

export const DeviceIdListSchema = type(DeviceIdSchema).array().configure({ ref: 'DeviceIdList' })

export type DeviceIdList = typeof DeviceIdListSchema.infer

export const DisassociateConnectPeerRequestSchema = type({}).configure({
  ref: 'DisassociateConnectPeerRequest',
})

export type DisassociateConnectPeerRequest = typeof DisassociateConnectPeerRequestSchema.infer

export const DisassociateCustomerGatewayRequestSchema = type({}).configure({
  ref: 'DisassociateCustomerGatewayRequest',
})

export type DisassociateCustomerGatewayRequest =
  typeof DisassociateCustomerGatewayRequestSchema.infer

export const DisassociateLinkRequestSchema = type({}).configure({ ref: 'DisassociateLinkRequest' })

export type DisassociateLinkRequest = typeof DisassociateLinkRequestSchema.infer

export const DisassociateTransitGatewayConnectPeerRequestSchema = type({}).configure({
  ref: 'DisassociateTransitGatewayConnectPeerRequest',
})

export type DisassociateTransitGatewayConnectPeerRequest =
  typeof DisassociateTransitGatewayConnectPeerRequestSchema.infer

export const ExecuteCoreNetworkChangeSetRequestSchema = type({}).configure({
  ref: 'ExecuteCoreNetworkChangeSetRequest',
})

export type ExecuteCoreNetworkChangeSetRequest =
  typeof ExecuteCoreNetworkChangeSetRequestSchema.infer

export const FilterMapSchema = type({ '[string]': FilterValuesSchema }).configure({
  ref: 'FilterMap',
})

export type FilterMap = typeof FilterMapSchema.infer

export const FilterNameSchema = type('string')
  .and(/^[0-9a-zA-Z\.-]*$/)
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
  .configure({ ref: 'FilterName' })

export type FilterName = typeof FilterNameSchema.infer

export const GetConnectAttachmentRequestSchema = type({}).configure({
  ref: 'GetConnectAttachmentRequest',
})

export type GetConnectAttachmentRequest = typeof GetConnectAttachmentRequestSchema.infer

export const GetConnectPeerAssociationsRequestSchema = type({}).configure({
  ref: 'GetConnectPeerAssociationsRequest',
})

export type GetConnectPeerAssociationsRequest = typeof GetConnectPeerAssociationsRequestSchema.infer

export const GetConnectPeerRequestSchema = type({}).configure({ ref: 'GetConnectPeerRequest' })

export type GetConnectPeerRequest = typeof GetConnectPeerRequestSchema.infer

export const GetConnectionsRequestSchema = type({}).configure({ ref: 'GetConnectionsRequest' })

export type GetConnectionsRequest = typeof GetConnectionsRequestSchema.infer

export const GetCoreNetworkChangeEventsRequestSchema = type({}).configure({
  ref: 'GetCoreNetworkChangeEventsRequest',
})

export type GetCoreNetworkChangeEventsRequest = typeof GetCoreNetworkChangeEventsRequestSchema.infer

export const GetCoreNetworkChangeSetRequestSchema = type({}).configure({
  ref: 'GetCoreNetworkChangeSetRequest',
})

export type GetCoreNetworkChangeSetRequest = typeof GetCoreNetworkChangeSetRequestSchema.infer

export const GetCoreNetworkPolicyRequestSchema = type({}).configure({
  ref: 'GetCoreNetworkPolicyRequest',
})

export type GetCoreNetworkPolicyRequest = typeof GetCoreNetworkPolicyRequestSchema.infer

export const GetCoreNetworkRequestSchema = type({}).configure({ ref: 'GetCoreNetworkRequest' })

export type GetCoreNetworkRequest = typeof GetCoreNetworkRequestSchema.infer

export const GetCustomerGatewayAssociationsRequestSchema = type({}).configure({
  ref: 'GetCustomerGatewayAssociationsRequest',
})

export type GetCustomerGatewayAssociationsRequest =
  typeof GetCustomerGatewayAssociationsRequestSchema.infer

export const GetDevicesRequestSchema = type({}).configure({ ref: 'GetDevicesRequest' })

export type GetDevicesRequest = typeof GetDevicesRequestSchema.infer

export const GetLinkAssociationsRequestSchema = type({}).configure({
  ref: 'GetLinkAssociationsRequest',
})

export type GetLinkAssociationsRequest = typeof GetLinkAssociationsRequestSchema.infer

export const LinkIdListSchema = type(LinkIdSchema).array().configure({ ref: 'LinkIdList' })

export type LinkIdList = typeof LinkIdListSchema.infer

export const GetLinksRequestSchema = type({}).configure({ ref: 'GetLinksRequest' })

export type GetLinksRequest = typeof GetLinksRequestSchema.infer

export const GetNetworkResourceCountsRequestSchema = type({}).configure({
  ref: 'GetNetworkResourceCountsRequest',
})

export type GetNetworkResourceCountsRequest = typeof GetNetworkResourceCountsRequestSchema.infer

export const GetNetworkResourceRelationshipsRequestSchema = type({}).configure({
  ref: 'GetNetworkResourceRelationshipsRequest',
})

export type GetNetworkResourceRelationshipsRequest =
  typeof GetNetworkResourceRelationshipsRequestSchema.infer

export const GetNetworkResourcesRequestSchema = type({}).configure({
  ref: 'GetNetworkResourcesRequest',
})

export type GetNetworkResourcesRequest = typeof GetNetworkResourcesRequestSchema.infer

export const RouteTableIdentifierSchema = type({
  'TransitGatewayRouteTableArn?': type(TransitGatewayRouteTableArnSchema).and(
    type('unknown').describe('The ARN of the transit gateway route table.'),
  ),
  'CoreNetworkSegmentEdge?': type(CoreNetworkSegmentEdgeIdentifierSchema).and(
    type('unknown').describe('The segment edge in a core network.'),
  ),
})
  .describe('Describes a route table.')
  .configure({ ref: 'RouteTableIdentifier' })

export type RouteTableIdentifier = typeof RouteTableIdentifierSchema.infer

export const RouteStateListSchema = type(RouteStateSchema)
  .array()
  .configure({ ref: 'RouteStateList' })

export type RouteStateList = typeof RouteStateListSchema.infer

export const RouteTypeListSchema = type(RouteTypeSchema).array().configure({ ref: 'RouteTypeList' })

export type RouteTypeList = typeof RouteTypeListSchema.infer

export const GetNetworkRoutesRequestSchema = type({
  RouteTableIdentifier: type(RouteTableIdentifierSchema).and(
    type('unknown').describe('The ID of the route table.'),
  ),
  'ExactCidrMatches?': type(ConstrainedStringListSchema).and(
    type('unknown').describe('An exact CIDR block.'),
  ),
  'LongestPrefixMatches?': type(ConstrainedStringListSchema).and(
    type('unknown').describe(
      'The most specific route that matches the traffic (longest prefix match).',
    ),
  ),
  'SubnetOfMatches?': type(ConstrainedStringListSchema).and(
    type('unknown').describe('The routes with a subnet that match the specified CIDR filter.'),
  ),
  'SupernetOfMatches?': type(ConstrainedStringListSchema).and(
    type('unknown').describe(
      'The routes with a CIDR that encompasses the CIDR filter. Example: If you specify 10.0.1.0/30, then the result returns 10.0.1.0/29.',
    ),
  ),
  'PrefixListIds?': type(ConstrainedStringListSchema).and(
    type('unknown').describe('The IDs of the prefix lists.'),
  ),
  'States?': type(RouteStateListSchema).and(type('unknown').describe('The route states.')),
  'Types?': type(RouteTypeListSchema).and(type('unknown').describe('The route types.')),
  'DestinationFilters?': type(FilterMapSchema).and(
    type('unknown').describe(
      'Filter by route table destination. Possible Values: TRANSIT_GATEWAY_ATTACHMENT_ID, RESOURCE_ID, or RESOURCE_TYPE.',
    ),
  ),
}).configure({ ref: 'GetNetworkRoutesRequest' })

export type GetNetworkRoutesRequest = typeof GetNetworkRoutesRequestSchema.infer

export const GetNetworkTelemetryRequestSchema = type({}).configure({
  ref: 'GetNetworkTelemetryRequest',
})

export type GetNetworkTelemetryRequest = typeof GetNetworkTelemetryRequestSchema.infer

export const GetResourcePolicyRequestSchema = type({}).configure({
  ref: 'GetResourcePolicyRequest',
})

export type GetResourcePolicyRequest = typeof GetResourcePolicyRequestSchema.infer

export const GetRouteAnalysisRequestSchema = type({}).configure({ ref: 'GetRouteAnalysisRequest' })

export type GetRouteAnalysisRequest = typeof GetRouteAnalysisRequestSchema.infer

export const GetSiteToSiteVpnAttachmentRequestSchema = type({}).configure({
  ref: 'GetSiteToSiteVpnAttachmentRequest',
})

export type GetSiteToSiteVpnAttachmentRequest = typeof GetSiteToSiteVpnAttachmentRequestSchema.infer

export const SiteIdListSchema = type(SiteIdSchema).array().configure({ ref: 'SiteIdList' })

export type SiteIdList = typeof SiteIdListSchema.infer

export const GetSitesRequestSchema = type({}).configure({ ref: 'GetSitesRequest' })

export type GetSitesRequest = typeof GetSitesRequestSchema.infer

export const TransitGatewayConnectPeerArnListSchema = type(TransitGatewayConnectPeerArnSchema)
  .array()
  .configure({ ref: 'TransitGatewayConnectPeerArnList' })

export type TransitGatewayConnectPeerArnList = typeof TransitGatewayConnectPeerArnListSchema.infer

export const GetTransitGatewayConnectPeerAssociationsRequestSchema = type({}).configure({
  ref: 'GetTransitGatewayConnectPeerAssociationsRequest',
})

export type GetTransitGatewayConnectPeerAssociationsRequest =
  typeof GetTransitGatewayConnectPeerAssociationsRequestSchema.infer

export const GetTransitGatewayPeeringRequestSchema = type({}).configure({
  ref: 'GetTransitGatewayPeeringRequest',
})

export type GetTransitGatewayPeeringRequest = typeof GetTransitGatewayPeeringRequestSchema.infer

export const TransitGatewayArnListSchema = type(TransitGatewayArnSchema)
  .array()
  .configure({ ref: 'TransitGatewayArnList' })

export type TransitGatewayArnList = typeof TransitGatewayArnListSchema.infer

export const GetTransitGatewayRegistrationsRequestSchema = type({}).configure({
  ref: 'GetTransitGatewayRegistrationsRequest',
})

export type GetTransitGatewayRegistrationsRequest =
  typeof GetTransitGatewayRegistrationsRequestSchema.infer

export const GetTransitGatewayRouteTableAttachmentRequestSchema = type({}).configure({
  ref: 'GetTransitGatewayRouteTableAttachmentRequest',
})

export type GetTransitGatewayRouteTableAttachmentRequest =
  typeof GetTransitGatewayRouteTableAttachmentRequestSchema.infer

export const GetVpcAttachmentRequestSchema = type({}).configure({ ref: 'GetVpcAttachmentRequest' })

export type GetVpcAttachmentRequest = typeof GetVpcAttachmentRequestSchema.infer

export const ListAttachmentsRequestSchema = type({}).configure({ ref: 'ListAttachmentsRequest' })

export type ListAttachmentsRequest = typeof ListAttachmentsRequestSchema.infer

export const ListConnectPeersRequestSchema = type({}).configure({ ref: 'ListConnectPeersRequest' })

export type ListConnectPeersRequest = typeof ListConnectPeersRequestSchema.infer

export const ListCoreNetworkPolicyVersionsRequestSchema = type({}).configure({
  ref: 'ListCoreNetworkPolicyVersionsRequest',
})

export type ListCoreNetworkPolicyVersionsRequest =
  typeof ListCoreNetworkPolicyVersionsRequestSchema.infer

export const ListCoreNetworksRequestSchema = type({}).configure({ ref: 'ListCoreNetworksRequest' })

export type ListCoreNetworksRequest = typeof ListCoreNetworksRequestSchema.infer

export const ListOrganizationServiceAccessStatusRequestSchema = type({}).configure({
  ref: 'ListOrganizationServiceAccessStatusRequest',
})

export type ListOrganizationServiceAccessStatusRequest =
  typeof ListOrganizationServiceAccessStatusRequestSchema.infer

export const ListPeeringsRequestSchema = type({}).configure({ ref: 'ListPeeringsRequest' })

export type ListPeeringsRequest = typeof ListPeeringsRequestSchema.infer

export const ListTagsForResourceRequestSchema = type({}).configure({
  ref: 'ListTagsForResourceRequest',
})

export type ListTagsForResourceRequest = typeof ListTagsForResourceRequestSchema.infer

export const PutCoreNetworkPolicyRequestSchema = type({
  PolicyDocument: type(CoreNetworkPolicyDocumentSchema).and(
    type('unknown').describe('The policy document.'),
  ),
  'Description?': type(ConstrainedStringSchema).and(
    type('unknown').describe('a core network policy description.'),
  ),
  'LatestVersionId?': type(IntegerSchema).and(
    type('unknown').describe('The ID of a core network policy. '),
  ),
  'ClientToken?': type(ClientTokenSchema).and(
    type('unknown').describe('The client token associated with the request.'),
  ),
}).configure({ ref: 'PutCoreNetworkPolicyRequest' })

export type PutCoreNetworkPolicyRequest = typeof PutCoreNetworkPolicyRequestSchema.infer

export const PutResourcePolicyRequestSchema = type({
  PolicyDocument: type(ResourcePolicyDocumentSchema).and(
    type('unknown').describe('The JSON resource policy document.'),
  ),
}).configure({ ref: 'PutResourcePolicyRequest' })

export type PutResourcePolicyRequest = typeof PutResourcePolicyRequestSchema.infer

export const ReasonContextKeySchema = type('string')
  .and(/[\s\S]*/)
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 10000000 || ctx.mustBe('at most 10000000 characters'))
  .configure({ ref: 'ReasonContextKey' })

export type ReasonContextKey = typeof ReasonContextKeySchema.infer

export const RegisterTransitGatewayRequestSchema = type({
  TransitGatewayArn: type(TransitGatewayArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the transit gateway.'),
  ),
}).configure({ ref: 'RegisterTransitGatewayRequest' })

export type RegisterTransitGatewayRequest = typeof RegisterTransitGatewayRequestSchema.infer

export const RejectAttachmentRequestSchema = type({}).configure({ ref: 'RejectAttachmentRequest' })

export type RejectAttachmentRequest = typeof RejectAttachmentRequestSchema.infer

export const RestoreCoreNetworkPolicyVersionRequestSchema = type({}).configure({
  ref: 'RestoreCoreNetworkPolicyVersionRequest',
})

export type RestoreCoreNetworkPolicyVersionRequest =
  typeof RestoreCoreNetworkPolicyVersionRequestSchema.infer

export const RouteAnalysisEndpointOptionsSpecificationSchema = type({
  'TransitGatewayAttachmentArn?': type(TransitGatewayAttachmentArnSchema).and(
    type('unknown').describe('The ARN of the transit gateway attachment.'),
  ),
  'IpAddress?': type(IPAddressSchema).and(type('unknown').describe('The IP address.')),
})
  .describe('Describes a source or a destination.')
  .configure({ ref: 'RouteAnalysisEndpointOptionsSpecification' })

export type RouteAnalysisEndpointOptionsSpecification =
  typeof RouteAnalysisEndpointOptionsSpecificationSchema.infer

export const StartOrganizationServiceAccessUpdateRequestSchema = type({
  Action: type(ActionSchema).and(
    type('unknown').describe(
      'The action to take for the update request. This can be either <code>ENABLE</code> or <code>DISABLE</code>.',
    ),
  ),
}).configure({ ref: 'StartOrganizationServiceAccessUpdateRequest' })

export type StartOrganizationServiceAccessUpdateRequest =
  typeof StartOrganizationServiceAccessUpdateRequestSchema.infer

export const StartRouteAnalysisRequestSchema = type({
  Source: type(RouteAnalysisEndpointOptionsSpecificationSchema).and(
    type('unknown').describe('The source from which traffic originates.'),
  ),
  Destination: type(RouteAnalysisEndpointOptionsSpecificationSchema).and(
    type('unknown').describe('The destination.'),
  ),
  'IncludeReturnPath?': type(BooleanSchema).and(
    type('unknown').describe(
      'Indicates whether to analyze the return path. The default is <code>false</code>.',
    ),
  ),
  'UseMiddleboxes?': type(BooleanSchema).and(
    type('unknown').describe(
      'Indicates whether to include the location of middlebox appliances in the route analysis. The default is <code>false</code>.',
    ),
  ),
}).configure({ ref: 'StartRouteAnalysisRequest' })

export type StartRouteAnalysisRequest = typeof StartRouteAnalysisRequestSchema.infer

export const TagKeyListSchema = type(TagKeySchema).array().configure({ ref: 'TagKeyList' })

export type TagKeyList = typeof TagKeyListSchema.infer

export const TagResourceRequestSchema = type({
  Tags: type(TagListSchema).and(
    type('unknown').describe('The tags to apply to the specified resource.'),
  ),
}).configure({ ref: 'TagResourceRequest' })

export type TagResourceRequest = typeof TagResourceRequestSchema.infer

export const UntagResourceRequestSchema = type({}).configure({ ref: 'UntagResourceRequest' })

export type UntagResourceRequest = typeof UntagResourceRequestSchema.infer

export const UpdateConnectionRequestSchema = type({
  'LinkId?': type(LinkIdSchema).and(
    type('unknown').describe('The ID of the link for the first device in the connection.'),
  ),
  'ConnectedLinkId?': type(LinkIdSchema).and(
    type('unknown').describe('The ID of the link for the second device in the connection.'),
  ),
  'Description?': type(ConstrainedStringSchema).and(
    type('unknown').describe(
      '<p>A description of the connection.</p> <p>Length Constraints: Maximum length of 256 characters.</p>',
    ),
  ),
}).configure({ ref: 'UpdateConnectionRequest' })

export type UpdateConnectionRequest = typeof UpdateConnectionRequestSchema.infer

export const UpdateCoreNetworkRequestSchema = type({
  'Description?': type(ConstrainedStringSchema).and(
    type('unknown').describe('The description of the update.'),
  ),
}).configure({ ref: 'UpdateCoreNetworkRequest' })

export type UpdateCoreNetworkRequest = typeof UpdateCoreNetworkRequestSchema.infer

export const UpdateDeviceRequestSchema = type({
  'AWSLocation?': type(AWSLocationSchema).and(
    type('unknown').describe(
      'The Amazon Web Services location of the device, if applicable. For an on-premises device, you can omit this parameter.',
    ),
  ),
  'Description?': type(ConstrainedStringSchema).and(
    type('unknown').describe(
      '<p>A description of the device.</p> <p>Constraints: Maximum length of 256 characters.</p>',
    ),
  ),
  'Type?': type(ConstrainedStringSchema).and(type('unknown').describe('The type of the device.')),
  'Vendor?': type(ConstrainedStringSchema).and(
    type('unknown').describe(
      '<p>The vendor of the device.</p> <p>Constraints: Maximum length of 128 characters.</p>',
    ),
  ),
  'Model?': type(ConstrainedStringSchema).and(
    type('unknown').describe(
      '<p>The model of the device.</p> <p>Constraints: Maximum length of 128 characters.</p>',
    ),
  ),
  'SerialNumber?': type(ConstrainedStringSchema).and(
    type('unknown').describe(
      '<p>The serial number of the device.</p> <p>Constraints: Maximum length of 128 characters.</p>',
    ),
  ),
  'Location?': LocationSchema,
  'SiteId?': type(SiteIdSchema).and(type('unknown').describe('The ID of the site.')),
}).configure({ ref: 'UpdateDeviceRequest' })

export type UpdateDeviceRequest = typeof UpdateDeviceRequestSchema.infer

export const UpdateGlobalNetworkRequestSchema = type({
  'Description?': type(ConstrainedStringSchema).and(
    type('unknown').describe(
      '<p>A description of the global network.</p> <p>Constraints: Maximum length of 256 characters.</p>',
    ),
  ),
}).configure({ ref: 'UpdateGlobalNetworkRequest' })

export type UpdateGlobalNetworkRequest = typeof UpdateGlobalNetworkRequestSchema.infer

export const UpdateLinkRequestSchema = type({
  'Description?': type(ConstrainedStringSchema).and(
    type('unknown').describe(
      '<p>A description of the link.</p> <p>Constraints: Maximum length of 256 characters.</p>',
    ),
  ),
  'Type?': type(ConstrainedStringSchema).and(
    type('unknown').describe(
      '<p>The type of the link.</p> <p>Constraints: Maximum length of 128 characters.</p>',
    ),
  ),
  'Bandwidth?': type(BandwidthSchema).and(
    type('unknown').describe('The upload and download speed in Mbps. '),
  ),
  'Provider?': type(ConstrainedStringSchema).and(
    type('unknown').describe(
      '<p>The provider of the link.</p> <p>Constraints: Maximum length of 128 characters.</p>',
    ),
  ),
}).configure({ ref: 'UpdateLinkRequest' })

export type UpdateLinkRequest = typeof UpdateLinkRequestSchema.infer

export const UpdateNetworkResourceMetadataRequestSchema = type({
  Metadata: type(NetworkResourceMetadataMapSchema).and(
    type('unknown').describe('The resource metadata.'),
  ),
}).configure({ ref: 'UpdateNetworkResourceMetadataRequest' })

export type UpdateNetworkResourceMetadataRequest =
  typeof UpdateNetworkResourceMetadataRequestSchema.infer

export const UpdateSiteRequestSchema = type({
  'Description?': type(ConstrainedStringSchema).and(
    type('unknown').describe(
      '<p>A description of your site.</p> <p>Constraints: Maximum length of 256 characters.</p>',
    ),
  ),
  'Location?': type(LocationSchema).and(
    type('unknown').describe(
      '<p>The site location:</p> <ul> <li> <p> <code>Address</code>: The physical address of the site.</p> </li> <li> <p> <code>Latitude</code>: The latitude of the site. </p> </li> <li> <p> <code>Longitude</code>: The longitude of the site.</p> </li> </ul>',
    ),
  ),
}).configure({ ref: 'UpdateSiteRequest' })

export type UpdateSiteRequest = typeof UpdateSiteRequestSchema.infer

export const UpdateVpcAttachmentRequestSchema = type({
  'AddSubnetArns?': type(SubnetArnListSchema).and(
    type('unknown').describe('Adds a subnet ARN to the VPC attachment.'),
  ),
  'RemoveSubnetArns?': type(SubnetArnListSchema).and(
    type('unknown').describe('Removes a subnet ARN from the attachment.'),
  ),
  'Options?': type(VpcOptionsSchema).and(
    type('unknown').describe('Additional options for updating the VPC attachment. '),
  ),
}).configure({ ref: 'UpdateVpcAttachmentRequest' })

export type UpdateVpcAttachmentRequest = typeof UpdateVpcAttachmentRequestSchema.infer

export const XAmzContentSha256ParamsSchema = resolver(type('string'))
export const XAmzDateParamsSchema = resolver(type('string'))
export const XAmzAlgorithmParamsSchema = resolver(type('string'))
export const XAmzCredentialParamsSchema = resolver(type('string'))
export const XAmzSecurityTokenParamsSchema = resolver(type('string'))
export const XAmzSignatureParamsSchema = resolver(type('string'))
export const XAmzSignedHeadersParamsSchema = resolver(type('string'))

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}
