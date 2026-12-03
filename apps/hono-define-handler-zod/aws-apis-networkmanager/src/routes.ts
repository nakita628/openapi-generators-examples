import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const CoreNetworkIdSchema = z
  .string()
  .regex(/^core-network-([0-9a-f]{8,17})$/)
  .min(0)
  .max(50)

export type CoreNetworkId = z.infer<typeof CoreNetworkIdSchema>

export const CoreNetworkArnSchema = z
  .string()
  .regex(/[\s\S]*/)
  .min(0)
  .max(500)

export type CoreNetworkArn = z.infer<typeof CoreNetworkArnSchema>

export const AttachmentIdSchema = z
  .string()
  .regex(/^attachment-([0-9a-f]{8,17})$/)
  .min(0)
  .max(50)

export type AttachmentId = z.infer<typeof AttachmentIdSchema>

export const AWSAccountIdSchema = z
  .string()
  .regex(/[\s\S]*/)
  .length(12)

export type AWSAccountId = z.infer<typeof AWSAccountIdSchema>

export const AttachmentTypeSchema = z.enum([
  'CONNECT',
  'SITE_TO_SITE_VPN',
  'VPC',
  'TRANSIT_GATEWAY_ROUTE_TABLE',
])

export type AttachmentType = z.infer<typeof AttachmentTypeSchema>

export const AttachmentStateSchema = z.enum([
  'REJECTED',
  'PENDING_ATTACHMENT_ACCEPTANCE',
  'CREATING',
  'FAILED',
  'AVAILABLE',
  'UPDATING',
  'PENDING_NETWORK_UPDATE',
  'PENDING_TAG_ACCEPTANCE',
  'DELETING',
])

export type AttachmentState = z.infer<typeof AttachmentStateSchema>

export const ExternalRegionCodeSchema = z
  .string()
  .regex(/[\s\S]*/)
  .min(1)
  .max(63)

export type ExternalRegionCode = z.infer<typeof ExternalRegionCodeSchema>

export const ResourceArnSchema = z
  .string()
  .regex(/[\s\S]*/)
  .min(0)
  .max(1500)

export type ResourceArn = z.infer<typeof ResourceArnSchema>

export const IntegerSchema = z.int()

export type Integer = z.infer<typeof IntegerSchema>

export const ConstrainedStringSchema = z
  .string()
  .regex(/[\s\S]*/)
  .min(0)
  .max(256)

export type ConstrainedString = z.infer<typeof ConstrainedStringSchema>

export const TagKeySchema = z
  .string()
  .regex(/[\s\S]*/)
  .min(0)
  .max(10000000)

export type TagKey = z.infer<typeof TagKeySchema>

export const TagValueSchema = z
  .string()
  .regex(/[\s\S]*/)
  .min(0)
  .max(10000000)

export type TagValue = z.infer<typeof TagValueSchema>

export const TagSchema = z
  .object({
    Key: z
      .intersection(
        TagKeySchema,
        z
          .any()
          .meta({
            description:
              '<p>The tag key.</p> <p>Constraints: Maximum length of 128 characters.</p>',
          }),
      )
      .exactOptional(),
    Value: z
      .intersection(
        TagValueSchema,
        z
          .any()
          .meta({
            description:
              '<p>The tag value.</p> <p>Constraints: Maximum length of 256 characters.</p>',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Describes a tag.' })

export type Tag = z.infer<typeof TagSchema>

export const TagListSchema = z.array(TagSchema)

export type TagList = z.infer<typeof TagListSchema>

export const ProposedSegmentChangeSchema = z
  .object({
    Tags: z
      .intersection(
        TagListSchema,
        z.any().meta({ description: 'The list of key-value tags that changed for the segment.' }),
      )
      .exactOptional(),
    AttachmentPolicyRuleNumber: z
      .intersection(
        IntegerSchema,
        z
          .any()
          .meta({
            description: 'The rule number in the policy document that applies to this change.',
          }),
      )
      .exactOptional(),
    SegmentName: z
      .intersection(
        ConstrainedStringSchema,
        z.any().meta({ description: 'The name of the segment to change.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Describes a proposed segment change. In some cases, the segment change must first be evaluated and accepted. ',
  })

export type ProposedSegmentChange = z.infer<typeof ProposedSegmentChangeSchema>

export const DateTimeSchema = z.iso.datetime({ offset: true })

export type DateTime = z.infer<typeof DateTimeSchema>

export const AttachmentSchema = z
  .object({
    CoreNetworkId: z
      .intersection(CoreNetworkIdSchema, z.any().meta({ description: 'The ID of a core network.' }))
      .exactOptional(),
    CoreNetworkArn: z
      .intersection(
        CoreNetworkArnSchema,
        z.any().meta({ description: 'The ARN of a core network.' }),
      )
      .exactOptional(),
    AttachmentId: z
      .intersection(AttachmentIdSchema, z.any().meta({ description: 'The ID of the attachment.' }))
      .exactOptional(),
    OwnerAccountId: z
      .intersection(
        AWSAccountIdSchema,
        z.any().meta({ description: 'The ID of the attachment account owner.' }),
      )
      .exactOptional(),
    AttachmentType: z
      .intersection(AttachmentTypeSchema, z.any().meta({ description: 'The type of attachment.' }))
      .exactOptional(),
    State: z
      .intersection(
        AttachmentStateSchema,
        z.any().meta({ description: 'The state of the attachment.' }),
      )
      .exactOptional(),
    EdgeLocation: z
      .intersection(
        ExternalRegionCodeSchema,
        z.any().meta({ description: 'The Region where the edge is located.' }),
      )
      .exactOptional(),
    ResourceArn: z
      .intersection(
        ResourceArnSchema,
        z.any().meta({ description: 'The attachment resource ARN.' }),
      )
      .exactOptional(),
    AttachmentPolicyRuleNumber: z
      .intersection(
        IntegerSchema,
        z.any().meta({ description: 'The policy rule number associated with the attachment.' }),
      )
      .exactOptional(),
    SegmentName: z
      .intersection(
        ConstrainedStringSchema,
        z.any().meta({ description: 'The name of the segment attachment.' }),
      )
      .exactOptional(),
    Tags: z
      .intersection(
        TagListSchema,
        z.any().meta({ description: 'The tags associated with the attachment.' }),
      )
      .exactOptional(),
    ProposedSegmentChange: z
      .intersection(
        ProposedSegmentChangeSchema,
        z.any().meta({ description: 'The attachment to move from one segment to another.' }),
      )
      .exactOptional(),
    CreatedAt: z
      .intersection(
        DateTimeSchema,
        z.any().meta({ description: 'The timestamp when the attachment was created.' }),
      )
      .exactOptional(),
    UpdatedAt: z
      .intersection(
        DateTimeSchema,
        z.any().meta({ description: 'The timestamp when the attachment was last updated.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Describes a core network attachment.' })

export type Attachment = z.infer<typeof AttachmentSchema>

export const AcceptAttachmentResponseSchema = z.object({
  Attachment: z
    .intersection(
      AttachmentSchema,
      z.any().meta({ description: 'The response to the attachment request. ' }),
    )
    .exactOptional(),
})

export type AcceptAttachmentResponse = z.infer<typeof AcceptAttachmentResponseSchema>

export const ValidationExceptionSchema = z.any()

export type ValidationException = z.infer<typeof ValidationExceptionSchema>

export const AccessDeniedExceptionSchema = z.any()

export type AccessDeniedException = z.infer<typeof AccessDeniedExceptionSchema>

export const ResourceNotFoundExceptionSchema = z.any()

export type ResourceNotFoundException = z.infer<typeof ResourceNotFoundExceptionSchema>

export const ConflictExceptionSchema = z.any()

export type ConflictException = z.infer<typeof ConflictExceptionSchema>

export const ThrottlingExceptionSchema = z.any()

export type ThrottlingException = z.infer<typeof ThrottlingExceptionSchema>

export const InternalServerExceptionSchema = z.any()

export type InternalServerException = z.infer<typeof InternalServerExceptionSchema>

export const ConnectPeerIdSchema = z
  .string()
  .regex(/^connect-peer-([0-9a-f]{8,17})$/)
  .min(0)
  .max(50)

export type ConnectPeerId = z.infer<typeof ConnectPeerIdSchema>

export const GlobalNetworkIdSchema = z
  .string()
  .regex(/[\s\S]*/)
  .min(0)
  .max(50)

export type GlobalNetworkId = z.infer<typeof GlobalNetworkIdSchema>

export const DeviceIdSchema = z
  .string()
  .regex(/[\s\S]*/)
  .min(0)
  .max(50)

export type DeviceId = z.infer<typeof DeviceIdSchema>

export const LinkIdSchema = z
  .string()
  .regex(/[\s\S]*/)
  .min(0)
  .max(50)

export type LinkId = z.infer<typeof LinkIdSchema>

export const ConnectPeerAssociationStateSchema = z.enum([
  'PENDING',
  'AVAILABLE',
  'DELETING',
  'DELETED',
])

export type ConnectPeerAssociationState = z.infer<typeof ConnectPeerAssociationStateSchema>

export const ConnectPeerAssociationSchema = z
  .object({
    ConnectPeerId: z
      .intersection(
        ConnectPeerIdSchema,
        z.any().meta({ description: 'The ID of the Connect peer.' }),
      )
      .exactOptional(),
    GlobalNetworkId: z
      .intersection(
        GlobalNetworkIdSchema,
        z.any().meta({ description: 'The ID of the global network.' }),
      )
      .exactOptional(),
    DeviceId: z
      .intersection(
        DeviceIdSchema,
        z.any().meta({ description: 'The ID of the device to connect to.' }),
      )
      .exactOptional(),
    LinkId: z
      .intersection(LinkIdSchema, z.any().meta({ description: 'The ID of the link.' }))
      .exactOptional(),
    State: z
      .intersection(
        ConnectPeerAssociationStateSchema,
        z.any().meta({ description: 'The state of the Connect peer association.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Describes a core network Connect peer association.' })

export type ConnectPeerAssociation = z.infer<typeof ConnectPeerAssociationSchema>

export const AssociateConnectPeerResponseSchema = z.object({
  ConnectPeerAssociation: z
    .intersection(
      ConnectPeerAssociationSchema,
      z.any().meta({ description: 'The response to the Connect peer request.' }),
    )
    .exactOptional(),
})

export type AssociateConnectPeerResponse = z.infer<typeof AssociateConnectPeerResponseSchema>

export const ServiceQuotaExceededExceptionSchema = z.any()

export type ServiceQuotaExceededException = z.infer<typeof ServiceQuotaExceededExceptionSchema>

export const CustomerGatewayArnSchema = z
  .string()
  .regex(/[\s\S]*/)
  .min(0)
  .max(500)

export type CustomerGatewayArn = z.infer<typeof CustomerGatewayArnSchema>

export const CustomerGatewayAssociationStateSchema = z.enum([
  'PENDING',
  'AVAILABLE',
  'DELETING',
  'DELETED',
])

export type CustomerGatewayAssociationState = z.infer<typeof CustomerGatewayAssociationStateSchema>

export const CustomerGatewayAssociationSchema = z
  .object({
    CustomerGatewayArn: z
      .intersection(
        CustomerGatewayArnSchema,
        z.any().meta({ description: 'The Amazon Resource Name (ARN) of the customer gateway.' }),
      )
      .exactOptional(),
    GlobalNetworkId: z
      .intersection(
        GlobalNetworkIdSchema,
        z.any().meta({ description: 'The ID of the global network.' }),
      )
      .exactOptional(),
    DeviceId: z
      .intersection(DeviceIdSchema, z.any().meta({ description: 'The ID of the device.' }))
      .exactOptional(),
    LinkId: z
      .intersection(LinkIdSchema, z.any().meta({ description: 'The ID of the link.' }))
      .exactOptional(),
    State: z
      .intersection(
        CustomerGatewayAssociationStateSchema,
        z.any().meta({ description: 'The association state.' }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'Describes the association between a customer gateway, a device, and a link.',
  })

export type CustomerGatewayAssociation = z.infer<typeof CustomerGatewayAssociationSchema>

export const AssociateCustomerGatewayResponseSchema = z.object({
  CustomerGatewayAssociation: z
    .intersection(
      CustomerGatewayAssociationSchema,
      z.any().meta({ description: 'The customer gateway association.' }),
    )
    .exactOptional(),
})

export type AssociateCustomerGatewayResponse = z.infer<
  typeof AssociateCustomerGatewayResponseSchema
>

export const LinkAssociationStateSchema = z.enum(['PENDING', 'AVAILABLE', 'DELETING', 'DELETED'])

export type LinkAssociationState = z.infer<typeof LinkAssociationStateSchema>

export const LinkAssociationSchema = z
  .object({
    GlobalNetworkId: z
      .intersection(
        GlobalNetworkIdSchema,
        z.any().meta({ description: 'The ID of the global network.' }),
      )
      .exactOptional(),
    DeviceId: z
      .intersection(
        DeviceIdSchema,
        z.any().meta({ description: 'The device ID for the link association.' }),
      )
      .exactOptional(),
    LinkId: z
      .intersection(LinkIdSchema, z.any().meta({ description: 'The ID of the link.' }))
      .exactOptional(),
    LinkAssociationState: z
      .intersection(
        LinkAssociationStateSchema,
        z.any().meta({ description: 'The state of the association.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Describes the association between a device and a link.' })

export type LinkAssociation = z.infer<typeof LinkAssociationSchema>

export const AssociateLinkResponseSchema = z.object({
  LinkAssociation: z
    .intersection(LinkAssociationSchema, z.any().meta({ description: 'The link association.' }))
    .exactOptional(),
})

export type AssociateLinkResponse = z.infer<typeof AssociateLinkResponseSchema>

export const TransitGatewayConnectPeerArnSchema = z
  .string()
  .regex(/[\s\S]*/)
  .min(0)
  .max(500)

export type TransitGatewayConnectPeerArn = z.infer<typeof TransitGatewayConnectPeerArnSchema>

export const TransitGatewayConnectPeerAssociationStateSchema = z.enum([
  'PENDING',
  'AVAILABLE',
  'DELETING',
  'DELETED',
])

export type TransitGatewayConnectPeerAssociationState = z.infer<
  typeof TransitGatewayConnectPeerAssociationStateSchema
>

export const TransitGatewayConnectPeerAssociationSchema = z
  .object({
    TransitGatewayConnectPeerArn: z
      .intersection(
        TransitGatewayConnectPeerArnSchema,
        z
          .any()
          .meta({
            description: 'The Amazon Resource Name (ARN) of the transit gateway Connect peer.',
          }),
      )
      .exactOptional(),
    GlobalNetworkId: z
      .intersection(
        GlobalNetworkIdSchema,
        z.any().meta({ description: 'The ID of the global network.' }),
      )
      .exactOptional(),
    DeviceId: z
      .intersection(DeviceIdSchema, z.any().meta({ description: 'The ID of the device.' }))
      .exactOptional(),
    LinkId: z
      .intersection(LinkIdSchema, z.any().meta({ description: 'The ID of the link.' }))
      .exactOptional(),
    State: z
      .intersection(
        TransitGatewayConnectPeerAssociationStateSchema,
        z.any().meta({ description: 'The state of the association.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Describes a transit gateway Connect peer association.' })

export type TransitGatewayConnectPeerAssociation = z.infer<
  typeof TransitGatewayConnectPeerAssociationSchema
>

export const AssociateTransitGatewayConnectPeerResponseSchema = z.object({
  TransitGatewayConnectPeerAssociation: z
    .intersection(
      TransitGatewayConnectPeerAssociationSchema,
      z.any().meta({ description: 'The transit gateway Connect peer association.' }),
    )
    .exactOptional(),
})

export type AssociateTransitGatewayConnectPeerResponse = z.infer<
  typeof AssociateTransitGatewayConnectPeerResponseSchema
>

export const TunnelProtocolSchema = z.literal('GRE')

export type TunnelProtocol = z.infer<typeof TunnelProtocolSchema>

export const ConnectAttachmentOptionsSchema = z
  .object({
    Protocol: z
      .intersection(
        TunnelProtocolSchema,
        z.any().meta({ description: 'The protocol used for the attachment connection.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Describes a core network Connect attachment options.' })

export type ConnectAttachmentOptions = z.infer<typeof ConnectAttachmentOptionsSchema>

export const ConnectAttachmentSchema = z
  .object({
    Attachment: z
      .intersection(AttachmentSchema, z.any().meta({ description: 'The attachment details.' }))
      .exactOptional(),
    TransportAttachmentId: z
      .intersection(
        AttachmentIdSchema,
        z.any().meta({ description: 'The ID of the transport attachment.' }),
      )
      .exactOptional(),
    Options: z
      .intersection(
        ConnectAttachmentOptionsSchema,
        z.any().meta({ description: 'Options for connecting an attachment.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Describes a core network Connect attachment.' })

export type ConnectAttachment = z.infer<typeof ConnectAttachmentSchema>

export const CreateConnectAttachmentResponseSchema = z.object({
  ConnectAttachment: z
    .intersection(
      ConnectAttachmentSchema,
      z.any().meta({ description: 'The response to a Connect attachment request.' }),
    )
    .exactOptional(),
})

export type CreateConnectAttachmentResponse = z.infer<typeof CreateConnectAttachmentResponseSchema>

export const ConnectPeerStateSchema = z.enum(['CREATING', 'FAILED', 'AVAILABLE', 'DELETING'])

export type ConnectPeerState = z.infer<typeof ConnectPeerStateSchema>

export const IPAddressSchema = z
  .string()
  .regex(/[\s\S]*/)
  .min(1)
  .max(50)

export type IPAddress = z.infer<typeof IPAddressSchema>

export const ConstrainedStringListSchema = z.array(ConstrainedStringSchema)

export type ConstrainedStringList = z.infer<typeof ConstrainedStringListSchema>

export const LongSchema = z.int()

export type Long = z.infer<typeof LongSchema>

export const ConnectPeerBgpConfigurationSchema = z
  .object({
    CoreNetworkAsn: z
      .intersection(LongSchema, z.any().meta({ description: 'The ASN of the Coret Network.' }))
      .exactOptional(),
    PeerAsn: z
      .intersection(LongSchema, z.any().meta({ description: 'The ASN of the Connect peer.' }))
      .exactOptional(),
    CoreNetworkAddress: z
      .intersection(
        IPAddressSchema,
        z.any().meta({ description: 'The address of a core network.' }),
      )
      .exactOptional(),
    PeerAddress: z
      .intersection(
        IPAddressSchema,
        z.any().meta({ description: 'The address of a core network Connect peer.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Describes a core network BGP configuration.' })

export type ConnectPeerBgpConfiguration = z.infer<typeof ConnectPeerBgpConfigurationSchema>

export const ConnectPeerBgpConfigurationListSchema = z.array(ConnectPeerBgpConfigurationSchema)

export type ConnectPeerBgpConfigurationList = z.infer<typeof ConnectPeerBgpConfigurationListSchema>

export const ConnectPeerConfigurationSchema = z
  .object({
    CoreNetworkAddress: z
      .intersection(
        IPAddressSchema,
        z.any().meta({ description: 'The IP address of a core network.' }),
      )
      .exactOptional(),
    PeerAddress: z
      .intersection(
        IPAddressSchema,
        z.any().meta({ description: 'The IP address of the Connect peer.' }),
      )
      .exactOptional(),
    InsideCidrBlocks: z
      .intersection(
        ConstrainedStringListSchema,
        z
          .any()
          .meta({ description: 'The inside IP addresses used for a Connect peer configuration.' }),
      )
      .exactOptional(),
    Protocol: z
      .intersection(
        TunnelProtocolSchema,
        z.any().meta({ description: 'The protocol used for a Connect peer configuration.' }),
      )
      .exactOptional(),
    BgpConfigurations: z
      .intersection(
        ConnectPeerBgpConfigurationListSchema,
        z.any().meta({ description: 'The Connect peer BGP configurations.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Describes a core network Connect peer configuration.' })

export type ConnectPeerConfiguration = z.infer<typeof ConnectPeerConfigurationSchema>

export const ConnectPeerSchema = z
  .object({
    CoreNetworkId: z
      .intersection(CoreNetworkIdSchema, z.any().meta({ description: 'The ID of a core network.' }))
      .exactOptional(),
    ConnectAttachmentId: z
      .intersection(
        AttachmentIdSchema,
        z.any().meta({ description: 'The ID of the attachment to connect.' }),
      )
      .exactOptional(),
    ConnectPeerId: z
      .intersection(
        ConnectPeerIdSchema,
        z.any().meta({ description: 'The ID of the Connect peer.' }),
      )
      .exactOptional(),
    EdgeLocation: z
      .intersection(
        ExternalRegionCodeSchema,
        z.any().meta({ description: 'The Connect peer Regions where edges are located.' }),
      )
      .exactOptional(),
    State: z
      .intersection(
        ConnectPeerStateSchema,
        z.any().meta({ description: 'The state of the Connect peer.' }),
      )
      .exactOptional(),
    CreatedAt: z
      .intersection(
        DateTimeSchema,
        z.any().meta({ description: 'The timestamp when the Connect peer was created.' }),
      )
      .exactOptional(),
    Configuration: z
      .intersection(
        ConnectPeerConfigurationSchema,
        z.any().meta({ description: 'The configuration of the Connect peer.' }),
      )
      .exactOptional(),
    Tags: z
      .intersection(
        TagListSchema,
        z
          .any()
          .meta({ description: 'The list of key-value tags associated with the Connect peer.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Describes a core network Connect peer.' })

export type ConnectPeer = z.infer<typeof ConnectPeerSchema>

export const CreateConnectPeerResponseSchema = z.object({
  ConnectPeer: z
    .intersection(ConnectPeerSchema, z.any().meta({ description: 'The response to the request.' }))
    .exactOptional(),
})

export type CreateConnectPeerResponse = z.infer<typeof CreateConnectPeerResponseSchema>

export const ConnectionIdSchema = z
  .string()
  .regex(/[\s\S]*/)
  .min(0)
  .max(50)

export type ConnectionId = z.infer<typeof ConnectionIdSchema>

export const ConnectionArnSchema = z
  .string()
  .regex(/[\s\S]*/)
  .min(0)
  .max(500)

export type ConnectionArn = z.infer<typeof ConnectionArnSchema>

export const ConnectionStateSchema = z.enum(['PENDING', 'AVAILABLE', 'DELETING', 'UPDATING'])

export type ConnectionState = z.infer<typeof ConnectionStateSchema>

export const ConnectionSchema = z
  .object({
    ConnectionId: z
      .intersection(ConnectionIdSchema, z.any().meta({ description: 'The ID of the connection.' }))
      .exactOptional(),
    ConnectionArn: z
      .intersection(
        ConnectionArnSchema,
        z.any().meta({ description: 'The Amazon Resource Name (ARN) of the connection.' }),
      )
      .exactOptional(),
    GlobalNetworkId: z
      .intersection(
        GlobalNetworkIdSchema,
        z.any().meta({ description: 'The ID of the global network.' }),
      )
      .exactOptional(),
    DeviceId: z
      .intersection(
        DeviceIdSchema,
        z.any().meta({ description: 'The ID of the first device in the connection.' }),
      )
      .exactOptional(),
    ConnectedDeviceId: z
      .intersection(
        DeviceIdSchema,
        z.any().meta({ description: 'The ID of the second device in the connection.' }),
      )
      .exactOptional(),
    LinkId: z
      .intersection(
        LinkIdSchema,
        z.any().meta({ description: 'The ID of the link for the first device in the connection.' }),
      )
      .exactOptional(),
    ConnectedLinkId: z
      .intersection(
        LinkIdSchema,
        z
          .any()
          .meta({ description: 'The ID of the link for the second device in the connection.' }),
      )
      .exactOptional(),
    Description: z
      .intersection(
        ConstrainedStringSchema,
        z.any().meta({ description: 'The description of the connection.' }),
      )
      .exactOptional(),
    CreatedAt: z
      .intersection(
        DateTimeSchema,
        z.any().meta({ description: 'The date and time that the connection was created.' }),
      )
      .exactOptional(),
    State: z
      .intersection(
        ConnectionStateSchema,
        z.any().meta({ description: 'The state of the connection.' }),
      )
      .exactOptional(),
    Tags: z
      .intersection(TagListSchema, z.any().meta({ description: 'The tags for the connection.' }))
      .exactOptional(),
  })
  .meta({ description: 'Describes a connection.' })

export type Connection = z.infer<typeof ConnectionSchema>

export const CreateConnectionResponseSchema = z.object({
  Connection: z
    .intersection(
      ConnectionSchema,
      z.any().meta({ description: 'Information about the connection.' }),
    )
    .exactOptional(),
})

export type CreateConnectionResponse = z.infer<typeof CreateConnectionResponseSchema>

export const CoreNetworkStateSchema = z.enum(['CREATING', 'UPDATING', 'AVAILABLE', 'DELETING'])

export type CoreNetworkState = z.infer<typeof CoreNetworkStateSchema>

export const ExternalRegionCodeListSchema = z.array(ExternalRegionCodeSchema)

export type ExternalRegionCodeList = z.infer<typeof ExternalRegionCodeListSchema>

export const CoreNetworkSegmentSchema = z
  .object({
    Name: z
      .intersection(
        ConstrainedStringSchema,
        z.any().meta({ description: 'The name of a core network segment.' }),
      )
      .exactOptional(),
    EdgeLocations: z
      .intersection(
        ExternalRegionCodeListSchema,
        z.any().meta({ description: 'The Regions where the edges are located.' }),
      )
      .exactOptional(),
    SharedSegments: z
      .intersection(
        ConstrainedStringListSchema,
        z.any().meta({ description: 'The shared segments of a core network.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Describes a core network segment, which are dedicated routes. Only attachments within this segment can communicate with each other.',
  })

export type CoreNetworkSegment = z.infer<typeof CoreNetworkSegmentSchema>

export const CoreNetworkSegmentListSchema = z.array(CoreNetworkSegmentSchema)

export type CoreNetworkSegmentList = z.infer<typeof CoreNetworkSegmentListSchema>

export const CoreNetworkEdgeSchema = z
  .object({
    EdgeLocation: z
      .intersection(
        ExternalRegionCodeSchema,
        z.any().meta({ description: 'The Region where a core network edge is located.' }),
      )
      .exactOptional(),
    Asn: z
      .intersection(LongSchema, z.any().meta({ description: 'The ASN of a core network edge.' }))
      .exactOptional(),
    InsideCidrBlocks: z
      .intersection(
        ConstrainedStringListSchema,
        z.any().meta({ description: 'The inside IP addresses used for core network edges.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Describes a core network edge.' })

export type CoreNetworkEdge = z.infer<typeof CoreNetworkEdgeSchema>

export const CoreNetworkEdgeListSchema = z.array(CoreNetworkEdgeSchema)

export type CoreNetworkEdgeList = z.infer<typeof CoreNetworkEdgeListSchema>

export const CoreNetworkSchema = z
  .object({
    GlobalNetworkId: z
      .intersection(
        GlobalNetworkIdSchema,
        z
          .any()
          .meta({
            description: 'The ID of the global network that your core network is a part of. ',
          }),
      )
      .exactOptional(),
    CoreNetworkId: z
      .intersection(CoreNetworkIdSchema, z.any().meta({ description: 'The ID of a core network.' }))
      .exactOptional(),
    CoreNetworkArn: z
      .intersection(
        CoreNetworkArnSchema,
        z.any().meta({ description: 'The ARN of a core network.' }),
      )
      .exactOptional(),
    Description: z
      .intersection(
        ConstrainedStringSchema,
        z.any().meta({ description: 'The description of a core network.' }),
      )
      .exactOptional(),
    CreatedAt: z
      .intersection(
        DateTimeSchema,
        z.any().meta({ description: 'The timestamp when a core network was created.' }),
      )
      .exactOptional(),
    State: z
      .intersection(
        CoreNetworkStateSchema,
        z.any().meta({ description: 'The current state of a core network.' }),
      )
      .exactOptional(),
    Segments: z
      .intersection(
        CoreNetworkSegmentListSchema,
        z.any().meta({ description: 'The segments within a core network.' }),
      )
      .exactOptional(),
    Edges: z
      .intersection(
        CoreNetworkEdgeListSchema,
        z.any().meta({ description: 'The edges within a core network.' }),
      )
      .exactOptional(),
    Tags: z
      .intersection(
        TagListSchema,
        z.any().meta({ description: 'The list of key-value tags associated with a core network.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Describes a core network.' })

export type CoreNetwork = z.infer<typeof CoreNetworkSchema>

export const CreateCoreNetworkResponseSchema = z.object({
  CoreNetwork: z
    .intersection(
      CoreNetworkSchema,
      z.any().meta({ description: 'Returns details about a core network.' }),
    )
    .exactOptional(),
})

export type CreateCoreNetworkResponse = z.infer<typeof CreateCoreNetworkResponseSchema>

export const CoreNetworkPolicyExceptionSchema = z.any()

export type CoreNetworkPolicyException = z.infer<typeof CoreNetworkPolicyExceptionSchema>

export const DeviceArnSchema = z
  .string()
  .regex(/[\s\S]*/)
  .min(0)
  .max(500)

export type DeviceArn = z.infer<typeof DeviceArnSchema>

export const SubnetArnSchema = z
  .string()
  .regex(/^arn:[^:]{1,63}:ec2:[^:]{0,63}:[^:]{0,63}:subnet\/subnet-[0-9a-f]{8,17}$|^$/)
  .min(0)
  .max(500)

export type SubnetArn = z.infer<typeof SubnetArnSchema>

export const AWSLocationSchema = z
  .object({
    Zone: z
      .intersection(
        ConstrainedStringSchema,
        z
          .any()
          .meta({
            description:
              'The Zone that the device is located in. Specify the ID of an Availability Zone, Local Zone, Wavelength Zone, or an Outpost.',
          }),
      )
      .exactOptional(),
    SubnetArn: z
      .intersection(
        SubnetArnSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Resource Name (ARN) of the subnet that the device is located in.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Specifies a location in Amazon Web Services.' })

export type AWSLocation = z.infer<typeof AWSLocationSchema>

export const LocationSchema = z
  .object({
    Address: z
      .intersection(ConstrainedStringSchema, z.any().meta({ description: 'The physical address.' }))
      .exactOptional(),
    Latitude: z
      .intersection(ConstrainedStringSchema, z.any().meta({ description: 'The latitude.' }))
      .exactOptional(),
    Longitude: z
      .intersection(ConstrainedStringSchema, z.any().meta({ description: 'The longitude.' }))
      .exactOptional(),
  })
  .meta({ description: 'Describes a location.' })

export type Location = z.infer<typeof LocationSchema>

export const SiteIdSchema = z
  .string()
  .regex(/[\s\S]*/)
  .min(0)
  .max(50)

export type SiteId = z.infer<typeof SiteIdSchema>

export const DeviceStateSchema = z.enum(['PENDING', 'AVAILABLE', 'DELETING', 'UPDATING'])

export type DeviceState = z.infer<typeof DeviceStateSchema>

export const DeviceSchema = z
  .object({
    DeviceId: z
      .intersection(DeviceIdSchema, z.any().meta({ description: 'The ID of the device.' }))
      .exactOptional(),
    DeviceArn: z
      .intersection(
        DeviceArnSchema,
        z.any().meta({ description: 'The Amazon Resource Name (ARN) of the device.' }),
      )
      .exactOptional(),
    GlobalNetworkId: z
      .intersection(
        GlobalNetworkIdSchema,
        z.any().meta({ description: 'The ID of the global network.' }),
      )
      .exactOptional(),
    AWSLocation: z
      .intersection(
        AWSLocationSchema,
        z.any().meta({ description: 'The Amazon Web Services location of the device.' }),
      )
      .exactOptional(),
    Description: z
      .intersection(
        ConstrainedStringSchema,
        z.any().meta({ description: 'The description of the device.' }),
      )
      .exactOptional(),
    Type: z
      .intersection(ConstrainedStringSchema, z.any().meta({ description: 'The device type.' }))
      .exactOptional(),
    Vendor: z
      .intersection(ConstrainedStringSchema, z.any().meta({ description: 'The device vendor.' }))
      .exactOptional(),
    Model: z
      .intersection(ConstrainedStringSchema, z.any().meta({ description: 'The device model.' }))
      .exactOptional(),
    SerialNumber: z
      .intersection(
        ConstrainedStringSchema,
        z.any().meta({ description: 'The device serial number.' }),
      )
      .exactOptional(),
    Location: z
      .intersection(LocationSchema, z.any().meta({ description: 'The site location.' }))
      .exactOptional(),
    SiteId: z
      .intersection(SiteIdSchema, z.any().meta({ description: 'The site ID.' }))
      .exactOptional(),
    CreatedAt: z
      .intersection(
        DateTimeSchema,
        z.any().meta({ description: 'The date and time that the site was created.' }),
      )
      .exactOptional(),
    State: z
      .intersection(DeviceStateSchema, z.any().meta({ description: 'The device state.' }))
      .exactOptional(),
    Tags: z
      .intersection(TagListSchema, z.any().meta({ description: 'The tags for the device.' }))
      .exactOptional(),
  })
  .meta({ description: 'Describes a device.' })

export type Device = z.infer<typeof DeviceSchema>

export const CreateDeviceResponseSchema = z.object({
  Device: z
    .intersection(DeviceSchema, z.any().meta({ description: 'Information about the device.' }))
    .exactOptional(),
})

export type CreateDeviceResponse = z.infer<typeof CreateDeviceResponseSchema>

export const GlobalNetworkArnSchema = z
  .string()
  .regex(/[\s\S]*/)
  .min(0)
  .max(500)

export type GlobalNetworkArn = z.infer<typeof GlobalNetworkArnSchema>

export const GlobalNetworkStateSchema = z.enum(['PENDING', 'AVAILABLE', 'DELETING', 'UPDATING'])

export type GlobalNetworkState = z.infer<typeof GlobalNetworkStateSchema>

export const GlobalNetworkSchema = z
  .object({
    GlobalNetworkId: z
      .intersection(
        GlobalNetworkIdSchema,
        z.any().meta({ description: 'The ID of the global network.' }),
      )
      .exactOptional(),
    GlobalNetworkArn: z
      .intersection(
        GlobalNetworkArnSchema,
        z.any().meta({ description: 'The Amazon Resource Name (ARN) of the global network.' }),
      )
      .exactOptional(),
    Description: z
      .intersection(
        ConstrainedStringSchema,
        z.any().meta({ description: 'The description of the global network.' }),
      )
      .exactOptional(),
    CreatedAt: z
      .intersection(
        DateTimeSchema,
        z.any().meta({ description: 'The date and time that the global network was created.' }),
      )
      .exactOptional(),
    State: z
      .intersection(
        GlobalNetworkStateSchema,
        z.any().meta({ description: 'The state of the global network.' }),
      )
      .exactOptional(),
    Tags: z
      .intersection(
        TagListSchema,
        z.any().meta({ description: 'The tags for the global network.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Describes a global network. This is a single private network acting as a high-level container for your network objects, including an Amazon Web Services-managed Core Network.',
  })

export type GlobalNetwork = z.infer<typeof GlobalNetworkSchema>

export const CreateGlobalNetworkResponseSchema = z.object({
  GlobalNetwork: z
    .intersection(
      GlobalNetworkSchema,
      z.any().meta({ description: 'Information about the global network object.' }),
    )
    .exactOptional(),
})

export type CreateGlobalNetworkResponse = z.infer<typeof CreateGlobalNetworkResponseSchema>

export const LinkArnSchema = z
  .string()
  .regex(/[\s\S]*/)
  .min(0)
  .max(500)

export type LinkArn = z.infer<typeof LinkArnSchema>

export const BandwidthSchema = z
  .object({
    UploadSpeed: z
      .intersection(IntegerSchema, z.any().meta({ description: 'Upload speed in Mbps.' }))
      .exactOptional(),
    DownloadSpeed: z
      .intersection(IntegerSchema, z.any().meta({ description: 'Download speed in Mbps.' }))
      .exactOptional(),
  })
  .meta({ description: 'Describes bandwidth information.' })

export type Bandwidth = z.infer<typeof BandwidthSchema>

export const LinkStateSchema = z.enum(['PENDING', 'AVAILABLE', 'DELETING', 'UPDATING'])

export type LinkState = z.infer<typeof LinkStateSchema>

export const LinkSchema = z
  .object({
    LinkId: z
      .intersection(LinkIdSchema, z.any().meta({ description: 'The ID of the link.' }))
      .exactOptional(),
    LinkArn: z
      .intersection(
        LinkArnSchema,
        z.any().meta({ description: 'The Amazon Resource Name (ARN) of the link.' }),
      )
      .exactOptional(),
    GlobalNetworkId: z
      .intersection(
        GlobalNetworkIdSchema,
        z.any().meta({ description: 'The ID of the global network.' }),
      )
      .exactOptional(),
    SiteId: z
      .intersection(SiteIdSchema, z.any().meta({ description: 'The ID of the site.' }))
      .exactOptional(),
    Description: z
      .intersection(
        ConstrainedStringSchema,
        z.any().meta({ description: 'The description of the link.' }),
      )
      .exactOptional(),
    Type: z
      .intersection(ConstrainedStringSchema, z.any().meta({ description: 'The type of the link.' }))
      .exactOptional(),
    Bandwidth: z
      .intersection(BandwidthSchema, z.any().meta({ description: 'The bandwidth for the link.' }))
      .exactOptional(),
    Provider: z
      .intersection(
        ConstrainedStringSchema,
        z.any().meta({ description: 'The provider of the link.' }),
      )
      .exactOptional(),
    CreatedAt: z
      .intersection(
        DateTimeSchema,
        z.any().meta({ description: 'The date and time that the link was created.' }),
      )
      .exactOptional(),
    State: z
      .intersection(LinkStateSchema, z.any().meta({ description: 'The state of the link.' }))
      .exactOptional(),
    Tags: z
      .intersection(TagListSchema, z.any().meta({ description: 'The tags for the link.' }))
      .exactOptional(),
  })
  .meta({ description: 'Describes a link.' })

export type Link = z.infer<typeof LinkSchema>

export const CreateLinkResponseSchema = z.object({
  Link: z
    .intersection(LinkSchema, z.any().meta({ description: 'Information about the link.' }))
    .exactOptional(),
})

export type CreateLinkResponse = z.infer<typeof CreateLinkResponseSchema>

export const SiteArnSchema = z
  .string()
  .regex(/[\s\S]*/)
  .min(0)
  .max(500)

export type SiteArn = z.infer<typeof SiteArnSchema>

export const SiteStateSchema = z.enum(['PENDING', 'AVAILABLE', 'DELETING', 'UPDATING'])

export type SiteState = z.infer<typeof SiteStateSchema>

export const SiteSchema = z
  .object({
    SiteId: z
      .intersection(SiteIdSchema, z.any().meta({ description: 'The ID of the site.' }))
      .exactOptional(),
    SiteArn: z
      .intersection(
        SiteArnSchema,
        z.any().meta({ description: 'The Amazon Resource Name (ARN) of the site.' }),
      )
      .exactOptional(),
    GlobalNetworkId: z
      .intersection(
        GlobalNetworkIdSchema,
        z.any().meta({ description: 'The ID of the global network.' }),
      )
      .exactOptional(),
    Description: z
      .intersection(
        ConstrainedStringSchema,
        z.any().meta({ description: 'The description of the site.' }),
      )
      .exactOptional(),
    Location: z
      .intersection(LocationSchema, z.any().meta({ description: 'The location of the site.' }))
      .exactOptional(),
    CreatedAt: z
      .intersection(
        DateTimeSchema,
        z.any().meta({ description: 'The date and time that the site was created.' }),
      )
      .exactOptional(),
    State: z
      .intersection(SiteStateSchema, z.any().meta({ description: 'The state of the site.' }))
      .exactOptional(),
    Tags: z
      .intersection(TagListSchema, z.any().meta({ description: 'The tags for the site.' }))
      .exactOptional(),
  })
  .meta({ description: 'Describes a site.' })

export type Site = z.infer<typeof SiteSchema>

export const CreateSiteResponseSchema = z.object({
  Site: z
    .intersection(SiteSchema, z.any().meta({ description: 'Information about the site.' }))
    .exactOptional(),
})

export type CreateSiteResponse = z.infer<typeof CreateSiteResponseSchema>

export const VpnConnectionArnSchema = z
  .string()
  .regex(/^arn:[^:]{1,63}:ec2:[^:]{0,63}:[^:]{0,63}:vpn-connection\/vpn-[0-9a-f]{8,17}$/)
  .min(0)
  .max(500)

export type VpnConnectionArn = z.infer<typeof VpnConnectionArnSchema>

export const SiteToSiteVpnAttachmentSchema = z
  .object({
    Attachment: z
      .intersection(
        AttachmentSchema,
        z.any().meta({ description: 'Provides details about a site-to-site VPN attachment.' }),
      )
      .exactOptional(),
    VpnConnectionArn: z
      .intersection(
        VpnConnectionArnSchema,
        z.any().meta({ description: 'The ARN of the site-to-site VPN attachment. ' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Creates a site-to-site VPN attachment.' })

export type SiteToSiteVpnAttachment = z.infer<typeof SiteToSiteVpnAttachmentSchema>

export const CreateSiteToSiteVpnAttachmentResponseSchema = z.object({
  SiteToSiteVpnAttachment: z
    .intersection(
      SiteToSiteVpnAttachmentSchema,
      z.any().meta({ description: 'Details about a site-to-site VPN attachment.' }),
    )
    .exactOptional(),
})

export type CreateSiteToSiteVpnAttachmentResponse = z.infer<
  typeof CreateSiteToSiteVpnAttachmentResponseSchema
>

export const PeeringIdSchema = z
  .string()
  .regex(/^peering-([0-9a-f]{8,17})$/)
  .min(0)
  .max(50)

export type PeeringId = z.infer<typeof PeeringIdSchema>

export const PeeringTypeSchema = z.literal('TRANSIT_GATEWAY')

export type PeeringType = z.infer<typeof PeeringTypeSchema>

export const PeeringStateSchema = z.enum(['CREATING', 'FAILED', 'AVAILABLE', 'DELETING'])

export type PeeringState = z.infer<typeof PeeringStateSchema>

export const PeeringSchema = z
  .object({
    CoreNetworkId: z
      .intersection(
        CoreNetworkIdSchema,
        z.any().meta({ description: 'The ID of the core network for the peering request.' }),
      )
      .exactOptional(),
    CoreNetworkArn: z
      .intersection(
        CoreNetworkArnSchema,
        z.any().meta({ description: 'The ARN of a core network.' }),
      )
      .exactOptional(),
    PeeringId: z
      .intersection(
        PeeringIdSchema,
        z.any().meta({ description: 'The ID of the peering attachment. ' }),
      )
      .exactOptional(),
    OwnerAccountId: z
      .intersection(
        AWSAccountIdSchema,
        z.any().meta({ description: 'The ID of the account owner.' }),
      )
      .exactOptional(),
    PeeringType: z
      .intersection(
        PeeringTypeSchema,
        z
          .any()
          .meta({ description: 'The type of peering. This will be <code>TRANSIT_GATEWAY</code>.' }),
      )
      .exactOptional(),
    State: z
      .intersection(
        PeeringStateSchema,
        z.any().meta({ description: 'The current state of the peering connection. ' }),
      )
      .exactOptional(),
    EdgeLocation: z
      .intersection(
        ExternalRegionCodeSchema,
        z.any().meta({ description: 'The edge location for the peer.' }),
      )
      .exactOptional(),
    ResourceArn: z
      .intersection(
        ResourceArnSchema,
        z.any().meta({ description: 'The resource ARN of the peer.' }),
      )
      .exactOptional(),
    Tags: z
      .intersection(
        TagListSchema,
        z.any().meta({ description: 'The list of key-value tags associated with the peering.' }),
      )
      .exactOptional(),
    CreatedAt: z
      .intersection(
        DateTimeSchema,
        z.any().meta({ description: 'The timestamp when the attachment peer was created.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Describes a peering connection.' })

export type Peering = z.infer<typeof PeeringSchema>

export const TransitGatewayArnSchema = z
  .string()
  .regex(/[\s\S]*/)
  .min(0)
  .max(500)

export type TransitGatewayArn = z.infer<typeof TransitGatewayArnSchema>

export const TransitGatewayPeeringAttachmentIdSchema = z
  .string()
  .regex(/^tgw-attach-([0-9a-f]{8,17})$/)
  .min(0)
  .max(50)

export type TransitGatewayPeeringAttachmentId = z.infer<
  typeof TransitGatewayPeeringAttachmentIdSchema
>

export const TransitGatewayPeeringSchema = z
  .object({
    Peering: z
      .intersection(
        PeeringSchema,
        z.any().meta({ description: 'Describes a transit gateway peer connection.' }),
      )
      .exactOptional(),
    TransitGatewayArn: z
      .intersection(
        TransitGatewayArnSchema,
        z.any().meta({ description: 'The ARN of the transit gateway.' }),
      )
      .exactOptional(),
    TransitGatewayPeeringAttachmentId: z
      .intersection(
        TransitGatewayPeeringAttachmentIdSchema,
        z.any().meta({ description: 'The ID of the transit gateway peering attachment.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Describes a transit gateway peering attachment.' })

export type TransitGatewayPeering = z.infer<typeof TransitGatewayPeeringSchema>

export const CreateTransitGatewayPeeringResponseSchema = z.object({
  TransitGatewayPeering: z
    .intersection(
      TransitGatewayPeeringSchema,
      z
        .any()
        .meta({
          description: 'Returns information about the transit gateway peering connection request.',
        }),
    )
    .exactOptional(),
})

export type CreateTransitGatewayPeeringResponse = z.infer<
  typeof CreateTransitGatewayPeeringResponseSchema
>

export const TransitGatewayRouteTableArnSchema = z
  .string()
  .regex(/[\s\S]*/)
  .min(0)
  .max(500)

export type TransitGatewayRouteTableArn = z.infer<typeof TransitGatewayRouteTableArnSchema>

export const TransitGatewayRouteTableAttachmentSchema = z
  .object({
    Attachment: AttachmentSchema.exactOptional(),
    PeeringId: z
      .intersection(
        PeeringIdSchema,
        z.any().meta({ description: 'The ID of the peering attachment.' }),
      )
      .exactOptional(),
    TransitGatewayRouteTableArn: z
      .intersection(
        TransitGatewayRouteTableArnSchema,
        z
          .any()
          .meta({
            description:
              'The ARN of the transit gateway attachment route table. For example, <code>"TransitGatewayRouteTableArn": "arn:aws:ec2:us-west-2:123456789012:transit-gateway-route-table/tgw-rtb-9876543210123456"</code>.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Describes a transit gateway route table attachment.' })

export type TransitGatewayRouteTableAttachment = z.infer<
  typeof TransitGatewayRouteTableAttachmentSchema
>

export const CreateTransitGatewayRouteTableAttachmentResponseSchema = z.object({
  TransitGatewayRouteTableAttachment: z
    .intersection(
      TransitGatewayRouteTableAttachmentSchema,
      z
        .any()
        .meta({
          description:
            'The route table associated with the create transit gateway route table attachment request.',
        }),
    )
    .exactOptional(),
})

export type CreateTransitGatewayRouteTableAttachmentResponse = z.infer<
  typeof CreateTransitGatewayRouteTableAttachmentResponseSchema
>

export const SubnetArnListSchema = z.array(SubnetArnSchema)

export type SubnetArnList = z.infer<typeof SubnetArnListSchema>

export const BooleanSchema = z.boolean()

export type Boolean = z.infer<typeof BooleanSchema>

export const VpcOptionsSchema = z
  .object({
    Ipv6Support: z
      .intersection(
        BooleanSchema,
        z.any().meta({ description: 'Indicates whether IPv6 is supported.' }),
      )
      .exactOptional(),
    ApplianceModeSupport: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              'Indicates whether appliance mode is supported. If enabled, traffic flow between a source and destination use the same Availability Zone for the VPC attachment for the lifetime of that flow. The default value is <code>false</code>.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Describes the VPC options.' })

export type VpcOptions = z.infer<typeof VpcOptionsSchema>

export const VpcAttachmentSchema = z
  .object({
    Attachment: z
      .intersection(
        AttachmentSchema,
        z.any().meta({ description: 'Provides details about the VPC attachment.' }),
      )
      .exactOptional(),
    SubnetArns: z
      .intersection(SubnetArnListSchema, z.any().meta({ description: 'The subnet ARNs.' }))
      .exactOptional(),
    Options: z
      .intersection(
        VpcOptionsSchema,
        z.any().meta({ description: 'Provides details about the VPC attachment.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Describes a VPC attachment.' })

export type VpcAttachment = z.infer<typeof VpcAttachmentSchema>

export const CreateVpcAttachmentResponseSchema = z.object({
  VpcAttachment: z
    .intersection(
      VpcAttachmentSchema,
      z.any().meta({ description: 'Provides details about the VPC attachment.' }),
    )
    .exactOptional(),
})

export type CreateVpcAttachmentResponse = z.infer<typeof CreateVpcAttachmentResponseSchema>

export const DeleteAttachmentResponseSchema = z.object({
  Attachment: z
    .intersection(
      AttachmentSchema,
      z.any().meta({ description: 'Information about the deleted attachment.' }),
    )
    .exactOptional(),
})

export type DeleteAttachmentResponse = z.infer<typeof DeleteAttachmentResponseSchema>

export const DeleteConnectPeerResponseSchema = z.object({
  ConnectPeer: z
    .intersection(
      ConnectPeerSchema,
      z.any().meta({ description: 'Information about the deleted Connect peer.' }),
    )
    .exactOptional(),
})

export type DeleteConnectPeerResponse = z.infer<typeof DeleteConnectPeerResponseSchema>

export const DeleteConnectionResponseSchema = z.object({
  Connection: z
    .intersection(
      ConnectionSchema,
      z.any().meta({ description: 'Information about the connection.' }),
    )
    .exactOptional(),
})

export type DeleteConnectionResponse = z.infer<typeof DeleteConnectionResponseSchema>

export const DeleteCoreNetworkResponseSchema = z.object({
  CoreNetwork: z
    .intersection(
      CoreNetworkSchema,
      z.any().meta({ description: 'Information about the deleted core network.' }),
    )
    .exactOptional(),
})

export type DeleteCoreNetworkResponse = z.infer<typeof DeleteCoreNetworkResponseSchema>

export const CoreNetworkPolicyAliasSchema = z.enum(['LIVE', 'LATEST'])

export type CoreNetworkPolicyAlias = z.infer<typeof CoreNetworkPolicyAliasSchema>

export const ChangeSetStateSchema = z.enum([
  'PENDING_GENERATION',
  'FAILED_GENERATION',
  'READY_TO_EXECUTE',
  'EXECUTING',
  'EXECUTION_SUCCEEDED',
  'OUT_OF_DATE',
])

export type ChangeSetState = z.infer<typeof ChangeSetStateSchema>

export const ServerSideStringSchema = z
  .string()
  .regex(/[\s\S]*/)
  .min(0)
  .max(10000000)

export type ServerSideString = z.infer<typeof ServerSideStringSchema>

export const CoreNetworkPolicyErrorSchema = z
  .object({
    ErrorCode: z.intersection(
      ServerSideStringSchema,
      z.any().meta({ description: 'The error code associated with a core network policy error.' }),
    ),
    Message: z.intersection(
      ServerSideStringSchema,
      z
        .any()
        .meta({ description: 'The message associated with a core network policy error code.' }),
    ),
    Path: z
      .intersection(
        ServerSideStringSchema,
        z
          .any()
          .meta({
            description: 'The JSON path where the error was discovered in the policy document.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Provides details about an error in a core network policy.' })

export type CoreNetworkPolicyError = z.infer<typeof CoreNetworkPolicyErrorSchema>

export const CoreNetworkPolicyErrorListSchema = z.array(CoreNetworkPolicyErrorSchema)

export type CoreNetworkPolicyErrorList = z.infer<typeof CoreNetworkPolicyErrorListSchema>

export const CoreNetworkPolicyDocumentSchema = z
  .string()
  .regex(/[\s\S]*/)
  .min(0)
  .max(10000000)

export type CoreNetworkPolicyDocument = z.infer<typeof CoreNetworkPolicyDocumentSchema>

export const CoreNetworkPolicySchema = z
  .object({
    CoreNetworkId: z
      .intersection(CoreNetworkIdSchema, z.any().meta({ description: 'The ID of a core network.' }))
      .exactOptional(),
    PolicyVersionId: z
      .intersection(IntegerSchema, z.any().meta({ description: 'The ID of the policy version.' }))
      .exactOptional(),
    Alias: z
      .intersection(
        CoreNetworkPolicyAliasSchema,
        z
          .any()
          .meta({
            description:
              'Whether a core network policy is the current LIVE policy or the most recently submitted policy.',
          }),
      )
      .exactOptional(),
    Description: z
      .intersection(
        ConstrainedStringSchema,
        z.any().meta({ description: 'The description of a core network policy.' }),
      )
      .exactOptional(),
    CreatedAt: z
      .intersection(
        DateTimeSchema,
        z.any().meta({ description: 'The timestamp when a core network policy was created.' }),
      )
      .exactOptional(),
    ChangeSetState: z
      .intersection(
        ChangeSetStateSchema,
        z.any().meta({ description: 'The state of a core network policy.' }),
      )
      .exactOptional(),
    PolicyErrors: z
      .intersection(
        CoreNetworkPolicyErrorListSchema,
        z.any().meta({ description: 'Describes any errors in a core network policy.' }),
      )
      .exactOptional(),
    PolicyDocument: z
      .intersection(
        CoreNetworkPolicyDocumentSchema,
        z.any().meta({ description: 'Describes a core network policy.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Describes a core network policy. You can have only one LIVE Core Policy.' })

export type CoreNetworkPolicy = z.infer<typeof CoreNetworkPolicySchema>

export const DeleteCoreNetworkPolicyVersionResponseSchema = z.object({
  CoreNetworkPolicy: z
    .intersection(
      CoreNetworkPolicySchema,
      z.any().meta({ description: 'Returns information about the deleted policy version. ' }),
    )
    .exactOptional(),
})

export type DeleteCoreNetworkPolicyVersionResponse = z.infer<
  typeof DeleteCoreNetworkPolicyVersionResponseSchema
>

export const DeleteDeviceResponseSchema = z.object({
  Device: z
    .intersection(DeviceSchema, z.any().meta({ description: 'Information about the device.' }))
    .exactOptional(),
})

export type DeleteDeviceResponse = z.infer<typeof DeleteDeviceResponseSchema>

export const DeleteGlobalNetworkResponseSchema = z.object({
  GlobalNetwork: z
    .intersection(
      GlobalNetworkSchema,
      z.any().meta({ description: 'Information about the global network.' }),
    )
    .exactOptional(),
})

export type DeleteGlobalNetworkResponse = z.infer<typeof DeleteGlobalNetworkResponseSchema>

export const DeleteLinkResponseSchema = z.object({
  Link: z
    .intersection(LinkSchema, z.any().meta({ description: 'Information about the link.' }))
    .exactOptional(),
})

export type DeleteLinkResponse = z.infer<typeof DeleteLinkResponseSchema>

export const DeletePeeringResponseSchema = z.object({
  Peering: z
    .intersection(
      PeeringSchema,
      z.any().meta({ description: 'Information about a deleted peering connection.' }),
    )
    .exactOptional(),
})

export type DeletePeeringResponse = z.infer<typeof DeletePeeringResponseSchema>

export const DeleteResourcePolicyResponseSchema = z.object({})

export type DeleteResourcePolicyResponse = z.infer<typeof DeleteResourcePolicyResponseSchema>

export const DeleteSiteResponseSchema = z.object({
  Site: z
    .intersection(SiteSchema, z.any().meta({ description: 'Information about the site.' }))
    .exactOptional(),
})

export type DeleteSiteResponse = z.infer<typeof DeleteSiteResponseSchema>

export const TransitGatewayRegistrationStateSchema = z.enum([
  'PENDING',
  'AVAILABLE',
  'DELETING',
  'DELETED',
  'FAILED',
])

export type TransitGatewayRegistrationState = z.infer<typeof TransitGatewayRegistrationStateSchema>

export const TransitGatewayRegistrationStateReasonSchema = z
  .object({
    Code: z
      .intersection(
        TransitGatewayRegistrationStateSchema,
        z.any().meta({ description: 'The code for the state reason.' }),
      )
      .exactOptional(),
    Message: z
      .intersection(
        ConstrainedStringSchema,
        z.any().meta({ description: 'The message for the state reason.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Describes the status of a transit gateway registration.' })

export type TransitGatewayRegistrationStateReason = z.infer<
  typeof TransitGatewayRegistrationStateReasonSchema
>

export const TransitGatewayRegistrationSchema = z
  .object({
    GlobalNetworkId: z
      .intersection(
        GlobalNetworkIdSchema,
        z.any().meta({ description: 'The ID of the global network.' }),
      )
      .exactOptional(),
    TransitGatewayArn: z
      .intersection(
        TransitGatewayArnSchema,
        z.any().meta({ description: 'The Amazon Resource Name (ARN) of the transit gateway.' }),
      )
      .exactOptional(),
    State: z
      .intersection(
        TransitGatewayRegistrationStateReasonSchema,
        z.any().meta({ description: 'The state of the transit gateway registration.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Describes the registration of a transit gateway to a global network.' })

export type TransitGatewayRegistration = z.infer<typeof TransitGatewayRegistrationSchema>

export const DeregisterTransitGatewayResponseSchema = z.object({
  TransitGatewayRegistration: z
    .intersection(
      TransitGatewayRegistrationSchema,
      z.any().meta({ description: 'The transit gateway registration information.' }),
    )
    .exactOptional(),
})

export type DeregisterTransitGatewayResponse = z.infer<
  typeof DeregisterTransitGatewayResponseSchema
>

export const GlobalNetworkListSchema = z.array(GlobalNetworkSchema)

export type GlobalNetworkList = z.infer<typeof GlobalNetworkListSchema>

export const NextTokenSchema = z
  .string()
  .regex(/[\s\S]*/)
  .min(0)
  .max(2048)

export type NextToken = z.infer<typeof NextTokenSchema>

export const DescribeGlobalNetworksResponseSchema = z.object({
  GlobalNetworks: z
    .intersection(
      GlobalNetworkListSchema,
      z.any().meta({ description: 'Information about the global networks.' }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      NextTokenSchema,
      z.any().meta({ description: 'The token for the next page of results.' }),
    )
    .exactOptional(),
})

export type DescribeGlobalNetworksResponse = z.infer<typeof DescribeGlobalNetworksResponseSchema>

export const DisassociateConnectPeerResponseSchema = z.object({
  ConnectPeerAssociation: z
    .intersection(
      ConnectPeerAssociationSchema,
      z.any().meta({ description: 'Describes the Connect peer association.' }),
    )
    .exactOptional(),
})

export type DisassociateConnectPeerResponse = z.infer<typeof DisassociateConnectPeerResponseSchema>

export const DisassociateCustomerGatewayResponseSchema = z.object({
  CustomerGatewayAssociation: z
    .intersection(
      CustomerGatewayAssociationSchema,
      z.any().meta({ description: 'Information about the customer gateway association.' }),
    )
    .exactOptional(),
})

export type DisassociateCustomerGatewayResponse = z.infer<
  typeof DisassociateCustomerGatewayResponseSchema
>

export const DisassociateLinkResponseSchema = z.object({
  LinkAssociation: z
    .intersection(
      LinkAssociationSchema,
      z.any().meta({ description: 'Information about the link association.' }),
    )
    .exactOptional(),
})

export type DisassociateLinkResponse = z.infer<typeof DisassociateLinkResponseSchema>

export const DisassociateTransitGatewayConnectPeerResponseSchema = z.object({
  TransitGatewayConnectPeerAssociation: z
    .intersection(
      TransitGatewayConnectPeerAssociationSchema,
      z.any().meta({ description: 'The transit gateway Connect peer association.' }),
    )
    .exactOptional(),
})

export type DisassociateTransitGatewayConnectPeerResponse = z.infer<
  typeof DisassociateTransitGatewayConnectPeerResponseSchema
>

export const ExecuteCoreNetworkChangeSetResponseSchema = z.object({})

export type ExecuteCoreNetworkChangeSetResponse = z.infer<
  typeof ExecuteCoreNetworkChangeSetResponseSchema
>

export const GetConnectAttachmentResponseSchema = z.object({
  ConnectAttachment: z
    .intersection(
      ConnectAttachmentSchema,
      z.any().meta({ description: 'Details about the Connect attachment.' }),
    )
    .exactOptional(),
})

export type GetConnectAttachmentResponse = z.infer<typeof GetConnectAttachmentResponseSchema>

export const GetConnectPeerResponseSchema = z.object({
  ConnectPeer: z
    .intersection(
      ConnectPeerSchema,
      z.any().meta({ description: 'Returns information about a core network Connect peer.' }),
    )
    .exactOptional(),
})

export type GetConnectPeerResponse = z.infer<typeof GetConnectPeerResponseSchema>

export const ConnectPeerAssociationListSchema = z.array(ConnectPeerAssociationSchema)

export type ConnectPeerAssociationList = z.infer<typeof ConnectPeerAssociationListSchema>

export const GetConnectPeerAssociationsResponseSchema = z.object({
  ConnectPeerAssociations: z
    .intersection(
      ConnectPeerAssociationListSchema,
      z.any().meta({ description: 'Displays a list of Connect peer associations.' }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      NextTokenSchema,
      z.any().meta({ description: 'The token for the next page of results.' }),
    )
    .exactOptional(),
})

export type GetConnectPeerAssociationsResponse = z.infer<
  typeof GetConnectPeerAssociationsResponseSchema
>

export const ConnectionListSchema = z.array(ConnectionSchema)

export type ConnectionList = z.infer<typeof ConnectionListSchema>

export const GetConnectionsResponseSchema = z.object({
  Connections: z
    .intersection(
      ConnectionListSchema,
      z.any().meta({ description: 'Information about the connections.' }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      NextTokenSchema,
      z.any().meta({ description: 'The token to use for the next page of results.' }),
    )
    .exactOptional(),
})

export type GetConnectionsResponse = z.infer<typeof GetConnectionsResponseSchema>

export const GetCoreNetworkResponseSchema = z.object({
  CoreNetwork: z
    .intersection(CoreNetworkSchema, z.any().meta({ description: 'Details about a core network.' }))
    .exactOptional(),
})

export type GetCoreNetworkResponse = z.infer<typeof GetCoreNetworkResponseSchema>

export const ChangeTypeSchema = z.enum([
  'CORE_NETWORK_SEGMENT',
  'CORE_NETWORK_EDGE',
  'ATTACHMENT_MAPPING',
  'ATTACHMENT_ROUTE_PROPAGATION',
  'ATTACHMENT_ROUTE_STATIC',
  'CORE_NETWORK_CONFIGURATION',
  'SEGMENTS_CONFIGURATION',
  'SEGMENT_ACTIONS_CONFIGURATION',
  'ATTACHMENT_POLICIES_CONFIGURATION',
])

export type ChangeType = z.infer<typeof ChangeTypeSchema>

export const ChangeActionSchema = z.enum(['ADD', 'MODIFY', 'REMOVE'])

export type ChangeAction = z.infer<typeof ChangeActionSchema>

export const ChangeStatusSchema = z.enum(['NOT_STARTED', 'IN_PROGRESS', 'COMPLETE', 'FAILED'])

export type ChangeStatus = z.infer<typeof ChangeStatusSchema>

export const CoreNetworkChangeEventValuesSchema = z
  .object({
    EdgeLocation: z
      .intersection(
        ExternalRegionCodeSchema,
        z.any().meta({ description: 'The edge location for the core network change event.' }),
      )
      .exactOptional(),
    SegmentName: z
      .intersection(
        ConstrainedStringSchema,
        z
          .any()
          .meta({
            description: 'The segment name if the change event is associated with a segment.',
          }),
      )
      .exactOptional(),
    AttachmentId: z
      .intersection(
        AttachmentIdSchema,
        z
          .any()
          .meta({
            description:
              'The ID of the attachment if the change event is associated with an attachment. ',
          }),
      )
      .exactOptional(),
    Cidr: z
      .intersection(
        ConstrainedStringSchema,
        z
          .any()
          .meta({ description: 'For a <code>STATIC_ROUTE</code> event, this is the IP address.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Describes a core network change event.' })

export type CoreNetworkChangeEventValues = z.infer<typeof CoreNetworkChangeEventValuesSchema>

export const CoreNetworkChangeEventSchema = z
  .object({
    Type: z
      .intersection(
        ChangeTypeSchema,
        z.any().meta({ description: 'Describes the type of change event. ' }),
      )
      .exactOptional(),
    Action: z
      .intersection(
        ChangeActionSchema,
        z.any().meta({ description: 'The action taken for the change event.' }),
      )
      .exactOptional(),
    IdentifierPath: z
      .intersection(
        ConstrainedStringSchema,
        z
          .any()
          .meta({
            description:
              'Uniquely identifies the path for a change within the changeset. For example, the <code>IdentifierPath</code> for a core network segment change might be <code>"CORE_NETWORK_SEGMENT/us-east-1/devsegment"</code>.',
          }),
      )
      .exactOptional(),
    EventTime: z
      .intersection(
        DateTimeSchema,
        z.any().meta({ description: 'The timestamp for an event change in status.' }),
      )
      .exactOptional(),
    Status: z
      .intersection(
        ChangeStatusSchema,
        z.any().meta({ description: 'The status of the core network change event.' }),
      )
      .exactOptional(),
    Values: z
      .intersection(
        CoreNetworkChangeEventValuesSchema,
        z.any().meta({ description: 'Details of the change event.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Describes a core network change event. This can be a change to a segment, attachment, route, etc.',
  })

export type CoreNetworkChangeEvent = z.infer<typeof CoreNetworkChangeEventSchema>

export const CoreNetworkChangeEventListSchema = z.array(CoreNetworkChangeEventSchema)

export type CoreNetworkChangeEventList = z.infer<typeof CoreNetworkChangeEventListSchema>

export const GetCoreNetworkChangeEventsResponseSchema = z.object({
  CoreNetworkChangeEvents: z
    .intersection(
      CoreNetworkChangeEventListSchema,
      z
        .any()
        .meta({ description: 'The response to <code>GetCoreNetworkChangeEventsRequest</code>.' }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      NextTokenSchema,
      z.any().meta({ description: 'The token for the next page of results.' }),
    )
    .exactOptional(),
})

export type GetCoreNetworkChangeEventsResponse = z.infer<
  typeof GetCoreNetworkChangeEventsResponseSchema
>

export const CoreNetworkChangeValuesSchema = z
  .object({
    SegmentName: z
      .intersection(
        ConstrainedStringSchema,
        z.any().meta({ description: 'The names of the segments in a core network.' }),
      )
      .exactOptional(),
    EdgeLocations: z
      .intersection(
        ExternalRegionCodeListSchema,
        z.any().meta({ description: 'The Regions where edges are located in a core network. ' }),
      )
      .exactOptional(),
    Asn: z
      .intersection(LongSchema, z.any().meta({ description: 'The ASN of a core network.' }))
      .exactOptional(),
    Cidr: z
      .intersection(
        ConstrainedStringSchema,
        z.any().meta({ description: 'The IP addresses used for a core network.' }),
      )
      .exactOptional(),
    DestinationIdentifier: z
      .intersection(
        ConstrainedStringSchema,
        z.any().meta({ description: 'The ID of the destination.' }),
      )
      .exactOptional(),
    InsideCidrBlocks: z
      .intersection(
        ConstrainedStringListSchema,
        z
          .any()
          .meta({ description: 'The inside IP addresses used for core network change values.' }),
      )
      .exactOptional(),
    SharedSegments: z
      .intersection(
        ConstrainedStringListSchema,
        z.any().meta({ description: 'The shared segments for a core network change value. ' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Describes a core network change.' })

export type CoreNetworkChangeValues = z.infer<typeof CoreNetworkChangeValuesSchema>

export const CoreNetworkChangeSchema = z
  .object({
    Type: z
      .intersection(ChangeTypeSchema, z.any().meta({ description: 'The type of change.' }))
      .exactOptional(),
    Action: z
      .intersection(
        ChangeActionSchema,
        z.any().meta({ description: 'The action to take for a core network.' }),
      )
      .exactOptional(),
    Identifier: z
      .intersection(
        ConstrainedStringSchema,
        z.any().meta({ description: 'The resource identifier.' }),
      )
      .exactOptional(),
    PreviousValues: z
      .intersection(
        CoreNetworkChangeValuesSchema,
        z.any().meta({ description: 'The previous values for a core network.' }),
      )
      .exactOptional(),
    NewValues: z
      .intersection(
        CoreNetworkChangeValuesSchema,
        z.any().meta({ description: 'The new value for a core network' }),
      )
      .exactOptional(),
    IdentifierPath: z
      .intersection(
        ConstrainedStringSchema,
        z
          .any()
          .meta({
            description:
              'Uniquely identifies the path for a change within the changeset. For example, the <code>IdentifierPath</code> for a core network segment change might be <code>"CORE_NETWORK_SEGMENT/us-east-1/devsegment"</code>.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Details describing a core network change.' })

export type CoreNetworkChange = z.infer<typeof CoreNetworkChangeSchema>

export const CoreNetworkChangeListSchema = z.array(CoreNetworkChangeSchema)

export type CoreNetworkChangeList = z.infer<typeof CoreNetworkChangeListSchema>

export const GetCoreNetworkChangeSetResponseSchema = z.object({
  CoreNetworkChanges: z
    .intersection(
      CoreNetworkChangeListSchema,
      z.any().meta({ description: 'Describes a core network changes.' }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      NextTokenSchema,
      z.any().meta({ description: 'The token for the next page of results.' }),
    )
    .exactOptional(),
})

export type GetCoreNetworkChangeSetResponse = z.infer<typeof GetCoreNetworkChangeSetResponseSchema>

export const GetCoreNetworkPolicyResponseSchema = z.object({
  CoreNetworkPolicy: z
    .intersection(
      CoreNetworkPolicySchema,
      z.any().meta({ description: 'The details about a core network policy.' }),
    )
    .exactOptional(),
})

export type GetCoreNetworkPolicyResponse = z.infer<typeof GetCoreNetworkPolicyResponseSchema>

export const CustomerGatewayAssociationListSchema = z.array(CustomerGatewayAssociationSchema)

export type CustomerGatewayAssociationList = z.infer<typeof CustomerGatewayAssociationListSchema>

export const GetCustomerGatewayAssociationsResponseSchema = z.object({
  CustomerGatewayAssociations: z
    .intersection(
      CustomerGatewayAssociationListSchema,
      z.any().meta({ description: 'The customer gateway associations.' }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      NextTokenSchema,
      z.any().meta({ description: 'The token for the next page of results.' }),
    )
    .exactOptional(),
})

export type GetCustomerGatewayAssociationsResponse = z.infer<
  typeof GetCustomerGatewayAssociationsResponseSchema
>

export const DeviceListSchema = z.array(DeviceSchema)

export type DeviceList = z.infer<typeof DeviceListSchema>

export const GetDevicesResponseSchema = z.object({
  Devices: z
    .intersection(DeviceListSchema, z.any().meta({ description: 'The devices.' }))
    .exactOptional(),
  NextToken: z
    .intersection(
      NextTokenSchema,
      z.any().meta({ description: 'The token for the next page of results.' }),
    )
    .exactOptional(),
})

export type GetDevicesResponse = z.infer<typeof GetDevicesResponseSchema>

export const LinkAssociationListSchema = z.array(LinkAssociationSchema)

export type LinkAssociationList = z.infer<typeof LinkAssociationListSchema>

export const GetLinkAssociationsResponseSchema = z.object({
  LinkAssociations: z
    .intersection(
      LinkAssociationListSchema,
      z.any().meta({ description: 'The link associations.' }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      NextTokenSchema,
      z.any().meta({ description: 'The token for the next page of results.' }),
    )
    .exactOptional(),
})

export type GetLinkAssociationsResponse = z.infer<typeof GetLinkAssociationsResponseSchema>

export const LinkListSchema = z.array(LinkSchema)

export type LinkList = z.infer<typeof LinkListSchema>

export const GetLinksResponseSchema = z.object({
  Links: z
    .intersection(LinkListSchema, z.any().meta({ description: 'The links.' }))
    .exactOptional(),
  NextToken: z
    .intersection(
      NextTokenSchema,
      z.any().meta({ description: 'The token for the next page of results.' }),
    )
    .exactOptional(),
})

export type GetLinksResponse = z.infer<typeof GetLinksResponseSchema>

export const NetworkResourceCountSchema = z
  .object({
    ResourceType: z
      .intersection(ConstrainedStringSchema, z.any().meta({ description: 'The resource type.' }))
      .exactOptional(),
    Count: z
      .intersection(IntegerSchema, z.any().meta({ description: 'The resource count.' }))
      .exactOptional(),
  })
  .meta({ description: 'Describes a resource count.' })

export type NetworkResourceCount = z.infer<typeof NetworkResourceCountSchema>

export const NetworkResourceCountListSchema = z.array(NetworkResourceCountSchema)

export type NetworkResourceCountList = z.infer<typeof NetworkResourceCountListSchema>

export const GetNetworkResourceCountsResponseSchema = z.object({
  NetworkResourceCounts: z
    .intersection(
      NetworkResourceCountListSchema,
      z.any().meta({ description: 'The count of resources.' }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      NextTokenSchema,
      z.any().meta({ description: 'The token for the next page of results.' }),
    )
    .exactOptional(),
})

export type GetNetworkResourceCountsResponse = z.infer<
  typeof GetNetworkResourceCountsResponseSchema
>

export const RelationshipSchema = z
  .object({
    From: z
      .intersection(
        ConstrainedStringSchema,
        z.any().meta({ description: 'The ARN of the resource.' }),
      )
      .exactOptional(),
    To: z
      .intersection(
        ConstrainedStringSchema,
        z.any().meta({ description: 'The ARN of the resource.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Describes a resource relationship.' })

export type Relationship = z.infer<typeof RelationshipSchema>

export const RelationshipListSchema = z.array(RelationshipSchema)

export type RelationshipList = z.infer<typeof RelationshipListSchema>

export const GetNetworkResourceRelationshipsResponseSchema = z.object({
  Relationships: z
    .intersection(
      RelationshipListSchema,
      z.any().meta({ description: 'The resource relationships.' }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      NextTokenSchema,
      z.any().meta({ description: 'The token for the next page of results.' }),
    )
    .exactOptional(),
})

export type GetNetworkResourceRelationshipsResponse = z.infer<
  typeof GetNetworkResourceRelationshipsResponseSchema
>

export const NetworkResourceMetadataMapSchema = z.record(z.string(), ConstrainedStringSchema)

export type NetworkResourceMetadataMap = z.infer<typeof NetworkResourceMetadataMapSchema>

export const NetworkResourceSchema = z
  .object({
    RegisteredGatewayArn: z
      .intersection(ResourceArnSchema, z.any().meta({ description: 'The ARN of the gateway.' }))
      .exactOptional(),
    CoreNetworkId: z
      .intersection(CoreNetworkIdSchema, z.any().meta({ description: 'The ID of a core network.' }))
      .exactOptional(),
    AwsRegion: z
      .intersection(
        ExternalRegionCodeSchema,
        z.any().meta({ description: 'The Amazon Web Services Region.' }),
      )
      .exactOptional(),
    AccountId: z
      .intersection(
        AWSAccountIdSchema,
        z.any().meta({ description: 'The Amazon Web Services account ID.' }),
      )
      .exactOptional(),
    ResourceType: z
      .intersection(
        ConstrainedStringSchema,
        z
          .any()
          .meta({
            description:
              '<p>The resource type.</p> <p>The following are the supported resource types for Direct Connect:</p> <ul> <li> <p> <code>dxcon</code> </p> </li> <li> <p> <code>dx-gateway</code> </p> </li> <li> <p> <code>dx-vif</code> </p> </li> </ul> <p>The following are the supported resource types for Network Manager:</p> <ul> <li> <p> <code>connection</code> </p> </li> <li> <p> <code>device</code> </p> </li> <li> <p> <code>link</code> </p> </li> <li> <p> <code>site</code> </p> </li> </ul> <p>The following are the supported resource types for Amazon VPC:</p> <ul> <li> <p> <code>customer-gateway</code> </p> </li> <li> <p> <code>transit-gateway</code> </p> </li> <li> <p> <code>transit-gateway-attachment</code> </p> </li> <li> <p> <code>transit-gateway-connect-peer</code> </p> </li> <li> <p> <code>transit-gateway-route-table</code> </p> </li> <li> <p> <code>vpn-connection</code> </p> </li> </ul>',
          }),
      )
      .exactOptional(),
    ResourceId: z
      .intersection(
        ConstrainedStringSchema,
        z.any().meta({ description: 'The ID of the resource.' }),
      )
      .exactOptional(),
    ResourceArn: z
      .intersection(ResourceArnSchema, z.any().meta({ description: 'The ARN of the resource.' }))
      .exactOptional(),
    Definition: z
      .intersection(
        ConstrainedStringSchema,
        z
          .any()
          .meta({
            description:
              'Information about the resource, in JSON format. Network Manager gets this information by describing the resource using its Describe API call.',
          }),
      )
      .exactOptional(),
    DefinitionTimestamp: z
      .intersection(
        DateTimeSchema,
        z.any().meta({ description: 'The time that the resource definition was retrieved.' }),
      )
      .exactOptional(),
    Tags: z.intersection(TagListSchema, z.any().meta({ description: 'The tags.' })).exactOptional(),
    Metadata: z
      .intersection(
        NetworkResourceMetadataMapSchema,
        z.any().meta({ description: 'The resource metadata.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Describes a network resource.' })

export type NetworkResource = z.infer<typeof NetworkResourceSchema>

export const NetworkResourceListSchema = z.array(NetworkResourceSchema)

export type NetworkResourceList = z.infer<typeof NetworkResourceListSchema>

export const GetNetworkResourcesResponseSchema = z.object({
  NetworkResources: z
    .intersection(
      NetworkResourceListSchema,
      z.any().meta({ description: 'The network resources.' }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      NextTokenSchema,
      z.any().meta({ description: 'The token for the next page of results.' }),
    )
    .exactOptional(),
})

export type GetNetworkResourcesResponse = z.infer<typeof GetNetworkResourcesResponseSchema>

export const CoreNetworkSegmentEdgeIdentifierSchema = z
  .object({
    CoreNetworkId: z
      .intersection(CoreNetworkIdSchema, z.any().meta({ description: 'The ID of a core network.' }))
      .exactOptional(),
    SegmentName: z
      .intersection(
        ConstrainedStringSchema,
        z.any().meta({ description: 'The name of the segment edge.' }),
      )
      .exactOptional(),
    EdgeLocation: z
      .intersection(
        ExternalRegionCodeSchema,
        z.any().meta({ description: 'The Region where the segment edge is located.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Returns details about a core network edge.' })

export type CoreNetworkSegmentEdgeIdentifier = z.infer<
  typeof CoreNetworkSegmentEdgeIdentifierSchema
>

export const RouteTableTypeSchema = z.enum(['TRANSIT_GATEWAY_ROUTE_TABLE', 'CORE_NETWORK_SEGMENT'])

export type RouteTableType = z.infer<typeof RouteTableTypeSchema>

export const TransitGatewayAttachmentIdSchema = z
  .string()
  .regex(/[\s\S]*/)
  .min(0)
  .max(50)

export type TransitGatewayAttachmentId = z.infer<typeof TransitGatewayAttachmentIdSchema>

export const NetworkRouteDestinationSchema = z
  .object({
    CoreNetworkAttachmentId: z
      .intersection(
        AttachmentIdSchema,
        z.any().meta({ description: 'The ID of a core network attachment.' }),
      )
      .exactOptional(),
    TransitGatewayAttachmentId: z
      .intersection(
        TransitGatewayAttachmentIdSchema,
        z.any().meta({ description: 'The ID of the transit gateway attachment.' }),
      )
      .exactOptional(),
    SegmentName: z
      .intersection(
        ConstrainedStringSchema,
        z.any().meta({ description: 'The name of the segment.' }),
      )
      .exactOptional(),
    EdgeLocation: z
      .intersection(
        ExternalRegionCodeSchema,
        z.any().meta({ description: 'The edge location for the network destination.' }),
      )
      .exactOptional(),
    ResourceType: z
      .intersection(ConstrainedStringSchema, z.any().meta({ description: 'The resource type.' }))
      .exactOptional(),
    ResourceId: z
      .intersection(
        ConstrainedStringSchema,
        z.any().meta({ description: 'The ID of the resource.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Describes the destination of a network route.' })

export type NetworkRouteDestination = z.infer<typeof NetworkRouteDestinationSchema>

export const NetworkRouteDestinationListSchema = z.array(NetworkRouteDestinationSchema)

export type NetworkRouteDestinationList = z.infer<typeof NetworkRouteDestinationListSchema>

export const RouteStateSchema = z.enum(['ACTIVE', 'BLACKHOLE'])

export type RouteState = z.infer<typeof RouteStateSchema>

export const RouteTypeSchema = z.enum(['PROPAGATED', 'STATIC'])

export type RouteType = z.infer<typeof RouteTypeSchema>

export const NetworkRouteSchema = z
  .object({
    DestinationCidrBlock: z
      .intersection(
        ConstrainedStringSchema,
        z.any().meta({ description: 'A unique identifier for the route, such as a CIDR block.' }),
      )
      .exactOptional(),
    Destinations: z
      .intersection(
        NetworkRouteDestinationListSchema,
        z.any().meta({ description: 'The destinations.' }),
      )
      .exactOptional(),
    PrefixListId: z
      .intersection(
        ConstrainedStringSchema,
        z.any().meta({ description: 'The ID of the prefix list.' }),
      )
      .exactOptional(),
    State: z
      .intersection(
        RouteStateSchema,
        z
          .any()
          .meta({
            description:
              'The route state. The possible values are <code>active</code> and <code>blackhole</code>.',
          }),
      )
      .exactOptional(),
    Type: z
      .intersection(
        RouteTypeSchema,
        z
          .any()
          .meta({
            description:
              'The route type. The possible values are <code>propagated</code> and <code>static</code>.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Describes a network route.' })

export type NetworkRoute = z.infer<typeof NetworkRouteSchema>

export const NetworkRouteListSchema = z.array(NetworkRouteSchema)

export type NetworkRouteList = z.infer<typeof NetworkRouteListSchema>

export const GetNetworkRoutesResponseSchema = z.object({
  RouteTableArn: z
    .intersection(ResourceArnSchema, z.any().meta({ description: 'The ARN of the route table.' }))
    .exactOptional(),
  CoreNetworkSegmentEdge: z
    .intersection(
      CoreNetworkSegmentEdgeIdentifierSchema,
      z.any().meta({ description: 'Describes a core network segment edge.' }),
    )
    .exactOptional(),
  RouteTableType: z
    .intersection(RouteTableTypeSchema, z.any().meta({ description: 'The route table type.' }))
    .exactOptional(),
  RouteTableTimestamp: z
    .intersection(DateTimeSchema, z.any().meta({ description: 'The route table creation time.' }))
    .exactOptional(),
  NetworkRoutes: z
    .intersection(NetworkRouteListSchema, z.any().meta({ description: 'The network routes.' }))
    .exactOptional(),
})

export type GetNetworkRoutesResponse = z.infer<typeof GetNetworkRoutesResponseSchema>

export const FilterValueSchema = z
  .string()
  .regex(/^[0-9a-zA-Z\*\.\\/\?-]*$/)
  .max(255)

export type FilterValue = z.infer<typeof FilterValueSchema>

export const FilterValuesSchema = z.array(FilterValueSchema)

export type FilterValues = z.infer<typeof FilterValuesSchema>

export const ConnectionTypeSchema = z.enum(['BGP', 'IPSEC'])

export type ConnectionType = z.infer<typeof ConnectionTypeSchema>

export const ConnectionStatusSchema = z.enum(['UP', 'DOWN'])

export type ConnectionStatus = z.infer<typeof ConnectionStatusSchema>

export const ConnectionHealthSchema = z
  .object({
    Type: z
      .intersection(ConnectionTypeSchema, z.any().meta({ description: 'The connection type.' }))
      .exactOptional(),
    Status: z
      .intersection(ConnectionStatusSchema, z.any().meta({ description: 'The connection status.' }))
      .exactOptional(),
    Timestamp: z
      .intersection(
        DateTimeSchema,
        z.any().meta({ description: 'The time the status was last updated.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Describes connection health.' })

export type ConnectionHealth = z.infer<typeof ConnectionHealthSchema>

export const NetworkTelemetrySchema = z
  .object({
    RegisteredGatewayArn: z
      .intersection(ResourceArnSchema, z.any().meta({ description: 'The ARN of the gateway.' }))
      .exactOptional(),
    CoreNetworkId: z
      .intersection(CoreNetworkIdSchema, z.any().meta({ description: 'The ID of a core network.' }))
      .exactOptional(),
    AwsRegion: z
      .intersection(
        ExternalRegionCodeSchema,
        z.any().meta({ description: 'The Amazon Web Services Region.' }),
      )
      .exactOptional(),
    AccountId: z
      .intersection(
        AWSAccountIdSchema,
        z.any().meta({ description: 'The Amazon Web Services account ID.' }),
      )
      .exactOptional(),
    ResourceType: z
      .intersection(ConstrainedStringSchema, z.any().meta({ description: 'The resource type.' }))
      .exactOptional(),
    ResourceId: z
      .intersection(
        ConstrainedStringSchema,
        z.any().meta({ description: 'The ID of the resource.' }),
      )
      .exactOptional(),
    ResourceArn: z
      .intersection(ResourceArnSchema, z.any().meta({ description: 'The ARN of the resource.' }))
      .exactOptional(),
    Address: z
      .intersection(ConstrainedStringSchema, z.any().meta({ description: 'The address.' }))
      .exactOptional(),
    Health: z
      .intersection(ConnectionHealthSchema, z.any().meta({ description: 'The connection health.' }))
      .exactOptional(),
  })
  .meta({ description: 'Describes the telemetry information for a resource.' })

export type NetworkTelemetry = z.infer<typeof NetworkTelemetrySchema>

export const NetworkTelemetryListSchema = z.array(NetworkTelemetrySchema)

export type NetworkTelemetryList = z.infer<typeof NetworkTelemetryListSchema>

export const GetNetworkTelemetryResponseSchema = z.object({
  NetworkTelemetry: z
    .intersection(
      NetworkTelemetryListSchema,
      z.any().meta({ description: 'The network telemetry.' }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      NextTokenSchema,
      z.any().meta({ description: 'The token for the next page of results.' }),
    )
    .exactOptional(),
})

export type GetNetworkTelemetryResponse = z.infer<typeof GetNetworkTelemetryResponseSchema>

export const ResourcePolicyDocumentSchema = z
  .string()
  .regex(/[\s\S]*/)
  .min(0)
  .max(10000000)

export type ResourcePolicyDocument = z.infer<typeof ResourcePolicyDocumentSchema>

export const GetResourcePolicyResponseSchema = z.object({
  PolicyDocument: z
    .intersection(
      ResourcePolicyDocumentSchema,
      z.any().meta({ description: 'The resource policy document.' }),
    )
    .exactOptional(),
})

export type GetResourcePolicyResponse = z.infer<typeof GetResourcePolicyResponseSchema>

export const RouteAnalysisStatusSchema = z.enum(['RUNNING', 'COMPLETED', 'FAILED'])

export type RouteAnalysisStatus = z.infer<typeof RouteAnalysisStatusSchema>

export const TransitGatewayAttachmentArnSchema = z
  .string()
  .regex(/[\s\S]*/)
  .min(0)
  .max(500)

export type TransitGatewayAttachmentArn = z.infer<typeof TransitGatewayAttachmentArnSchema>

export const RouteAnalysisEndpointOptionsSchema = z
  .object({
    TransitGatewayAttachmentArn: z
      .intersection(
        TransitGatewayAttachmentArnSchema,
        z.any().meta({ description: 'The ARN of the transit gateway attachment.' }),
      )
      .exactOptional(),
    TransitGatewayArn: z
      .intersection(
        TransitGatewayArnSchema,
        z.any().meta({ description: 'The ARN of the transit gateway.' }),
      )
      .exactOptional(),
    IpAddress: z
      .intersection(IPAddressSchema, z.any().meta({ description: 'The IP address.' }))
      .exactOptional(),
  })
  .meta({ description: 'Describes a source or a destination.' })

export type RouteAnalysisEndpointOptions = z.infer<typeof RouteAnalysisEndpointOptionsSchema>

export const RouteAnalysisCompletionResultCodeSchema = z.enum(['CONNECTED', 'NOT_CONNECTED'])

export type RouteAnalysisCompletionResultCode = z.infer<
  typeof RouteAnalysisCompletionResultCodeSchema
>

export const RouteAnalysisCompletionReasonCodeSchema = z.enum([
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
])

export type RouteAnalysisCompletionReasonCode = z.infer<
  typeof RouteAnalysisCompletionReasonCodeSchema
>

export const ReasonContextValueSchema = z
  .string()
  .regex(/[\s\S]*/)
  .min(0)
  .max(10000000)

export type ReasonContextValue = z.infer<typeof ReasonContextValueSchema>

export const ReasonContextMapSchema = z.record(z.string(), ReasonContextValueSchema)

export type ReasonContextMap = z.infer<typeof ReasonContextMapSchema>

export const RouteAnalysisCompletionSchema = z
  .object({
    ResultCode: z
      .intersection(
        RouteAnalysisCompletionResultCodeSchema,
        z
          .any()
          .meta({
            description:
              'The result of the analysis. If the status is <code>NOT_CONNECTED</code>, check the reason code.',
          }),
      )
      .exactOptional(),
    ReasonCode: z
      .intersection(
        RouteAnalysisCompletionReasonCodeSchema,
        z
          .any()
          .meta({
            description:
              '<p>The reason code. Available only if a connection is not found.</p> <ul> <li> <p> <code>BLACKHOLE_ROUTE_FOR_DESTINATION_FOUND</code> - Found a black hole route with the destination CIDR block.</p> </li> <li> <p> <code>CYCLIC_PATH_DETECTED</code> - Found the same resource multiple times while traversing the path.</p> </li> <li> <p> <code>INACTIVE_ROUTE_FOR_DESTINATION_FOUND</code> - Found an inactive route with the destination CIDR block.</p> </li> <li> <p> <code>MAX_HOPS_EXCEEDED</code> - Analysis exceeded 64 hops without finding the destination.</p> </li> <li> <p> <code>ROUTE_NOT_FOUND</code> - Cannot find a route table with the destination CIDR block.</p> </li> <li> <p> <code>TGW_ATTACH_ARN_NO_MATCH</code> - Found an attachment, but not with the correct destination ARN.</p> </li> <li> <p> <code>TGW_ATTACH_NOT_FOUND</code> - Cannot find an attachment.</p> </li> <li> <p> <code>TGW_ATTACH_NOT_IN_TGW</code> - Found an attachment, but not to the correct transit gateway.</p> </li> <li> <p> <code>TGW_ATTACH_STABLE_ROUTE_TABLE_NOT_FOUND</code> - The state of the route table association is not associated.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
    ReasonContext: z
      .intersection(
        ReasonContextMapSchema,
        z
          .any()
          .meta({
            description:
              'Additional information about the path. Available only if a connection is not found.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Describes the status of an analysis at completion.' })

export type RouteAnalysisCompletion = z.infer<typeof RouteAnalysisCompletionSchema>

export const NetworkResourceSummarySchema = z
  .object({
    RegisteredGatewayArn: z
      .intersection(ResourceArnSchema, z.any().meta({ description: 'The ARN of the gateway.' }))
      .exactOptional(),
    ResourceArn: z
      .intersection(ResourceArnSchema, z.any().meta({ description: 'The ARN of the resource.' }))
      .exactOptional(),
    ResourceType: z
      .intersection(ConstrainedStringSchema, z.any().meta({ description: 'The resource type.' }))
      .exactOptional(),
    Definition: z
      .intersection(
        ConstrainedStringSchema,
        z
          .any()
          .meta({
            description:
              'Information about the resource, in JSON format. Network Manager gets this information by describing the resource using its Describe API call.',
          }),
      )
      .exactOptional(),
    NameTag: z
      .intersection(
        ConstrainedStringSchema,
        z.any().meta({ description: 'The value for the Name tag.' }),
      )
      .exactOptional(),
    IsMiddlebox: z
      .intersection(
        BooleanSchema,
        z.any().meta({ description: 'Indicates whether this is a middlebox appliance.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Describes a network resource.' })

export type NetworkResourceSummary = z.infer<typeof NetworkResourceSummarySchema>

export const PathComponentSchema = z
  .object({
    Sequence: z
      .intersection(
        IntegerSchema,
        z.any().meta({ description: 'The sequence number in the path. The destination is 0.' }),
      )
      .exactOptional(),
    Resource: z
      .intersection(NetworkResourceSummarySchema, z.any().meta({ description: 'The resource.' }))
      .exactOptional(),
    DestinationCidrBlock: z
      .intersection(
        ConstrainedStringSchema,
        z.any().meta({ description: 'The destination CIDR block in the route table.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Describes a path component.' })

export type PathComponent = z.infer<typeof PathComponentSchema>

export const PathComponentListSchema = z.array(PathComponentSchema)

export type PathComponentList = z.infer<typeof PathComponentListSchema>

export const RouteAnalysisPathSchema = z
  .object({
    CompletionStatus: z
      .intersection(
        RouteAnalysisCompletionSchema,
        z.any().meta({ description: 'The status of the analysis at completion.' }),
      )
      .exactOptional(),
    Path: z
      .intersection(
        PathComponentListSchema,
        z.any().meta({ description: 'The route analysis path.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Describes a route analysis path.' })

export type RouteAnalysisPath = z.infer<typeof RouteAnalysisPathSchema>

export const RouteAnalysisSchema = z
  .object({
    GlobalNetworkId: z
      .intersection(
        GlobalNetworkIdSchema,
        z.any().meta({ description: 'The ID of the global network.' }),
      )
      .exactOptional(),
    OwnerAccountId: z
      .intersection(
        AWSAccountIdSchema,
        z.any().meta({ description: 'The ID of the AWS account that created the route analysis.' }),
      )
      .exactOptional(),
    RouteAnalysisId: z
      .intersection(
        ConstrainedStringSchema,
        z.any().meta({ description: 'The ID of the route analysis.' }),
      )
      .exactOptional(),
    StartTimestamp: z
      .intersection(
        DateTimeSchema,
        z.any().meta({ description: 'The time that the analysis started.' }),
      )
      .exactOptional(),
    Status: z
      .intersection(
        RouteAnalysisStatusSchema,
        z.any().meta({ description: 'The status of the route analysis.' }),
      )
      .exactOptional(),
    Source: z
      .intersection(
        RouteAnalysisEndpointOptionsSchema,
        z.any().meta({ description: 'The source.' }),
      )
      .exactOptional(),
    Destination: z
      .intersection(
        RouteAnalysisEndpointOptionsSchema,
        z.any().meta({ description: 'The destination.' }),
      )
      .exactOptional(),
    IncludeReturnPath: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              'Indicates whether to analyze the return path. The return path is not analyzed if the forward path analysis does not succeed.',
          }),
      )
      .exactOptional(),
    UseMiddleboxes: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              'Indicates whether to include the location of middlebox appliances in the route analysis.',
          }),
      )
      .exactOptional(),
    ForwardPath: z
      .intersection(RouteAnalysisPathSchema, z.any().meta({ description: 'The forward path.' }))
      .exactOptional(),
    ReturnPath: z
      .intersection(RouteAnalysisPathSchema, z.any().meta({ description: 'The return path.' }))
      .exactOptional(),
  })
  .meta({ description: 'Describes a route analysis.' })

export type RouteAnalysis = z.infer<typeof RouteAnalysisSchema>

export const GetRouteAnalysisResponseSchema = z.object({
  RouteAnalysis: z
    .intersection(RouteAnalysisSchema, z.any().meta({ description: 'The route analysis.' }))
    .exactOptional(),
})

export type GetRouteAnalysisResponse = z.infer<typeof GetRouteAnalysisResponseSchema>

export const GetSiteToSiteVpnAttachmentResponseSchema = z.object({
  SiteToSiteVpnAttachment: z
    .intersection(
      SiteToSiteVpnAttachmentSchema,
      z.any().meta({ description: 'Describes the site-to-site attachment.' }),
    )
    .exactOptional(),
})

export type GetSiteToSiteVpnAttachmentResponse = z.infer<
  typeof GetSiteToSiteVpnAttachmentResponseSchema
>

export const SiteListSchema = z.array(SiteSchema)

export type SiteList = z.infer<typeof SiteListSchema>

export const GetSitesResponseSchema = z.object({
  Sites: z
    .intersection(SiteListSchema, z.any().meta({ description: 'The sites.' }))
    .exactOptional(),
  NextToken: z
    .intersection(
      NextTokenSchema,
      z.any().meta({ description: 'The token for the next page of results.' }),
    )
    .exactOptional(),
})

export type GetSitesResponse = z.infer<typeof GetSitesResponseSchema>

export const TransitGatewayConnectPeerAssociationListSchema = z.array(
  TransitGatewayConnectPeerAssociationSchema,
)

export type TransitGatewayConnectPeerAssociationList = z.infer<
  typeof TransitGatewayConnectPeerAssociationListSchema
>

export const GetTransitGatewayConnectPeerAssociationsResponseSchema = z.object({
  TransitGatewayConnectPeerAssociations: z
    .intersection(
      TransitGatewayConnectPeerAssociationListSchema,
      z
        .any()
        .meta({ description: 'Information about the transit gateway Connect peer associations.' }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      NextTokenSchema,
      z.any().meta({ description: 'The token to use for the next page of results.' }),
    )
    .exactOptional(),
})

export type GetTransitGatewayConnectPeerAssociationsResponse = z.infer<
  typeof GetTransitGatewayConnectPeerAssociationsResponseSchema
>

export const GetTransitGatewayPeeringResponseSchema = z.object({
  TransitGatewayPeering: z
    .intersection(
      TransitGatewayPeeringSchema,
      z.any().meta({ description: 'Returns information about a transit gateway peering. ' }),
    )
    .exactOptional(),
})

export type GetTransitGatewayPeeringResponse = z.infer<
  typeof GetTransitGatewayPeeringResponseSchema
>

export const TransitGatewayRegistrationListSchema = z.array(TransitGatewayRegistrationSchema)

export type TransitGatewayRegistrationList = z.infer<typeof TransitGatewayRegistrationListSchema>

export const GetTransitGatewayRegistrationsResponseSchema = z.object({
  TransitGatewayRegistrations: z
    .intersection(
      TransitGatewayRegistrationListSchema,
      z.any().meta({ description: 'The transit gateway registrations.' }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      NextTokenSchema,
      z.any().meta({ description: 'The token for the next page of results.' }),
    )
    .exactOptional(),
})

export type GetTransitGatewayRegistrationsResponse = z.infer<
  typeof GetTransitGatewayRegistrationsResponseSchema
>

export const GetTransitGatewayRouteTableAttachmentResponseSchema = z.object({
  TransitGatewayRouteTableAttachment: z
    .intersection(
      TransitGatewayRouteTableAttachmentSchema,
      z
        .any()
        .meta({
          description: 'Returns information about the transit gateway route table attachment.',
        }),
    )
    .exactOptional(),
})

export type GetTransitGatewayRouteTableAttachmentResponse = z.infer<
  typeof GetTransitGatewayRouteTableAttachmentResponseSchema
>

export const GetVpcAttachmentResponseSchema = z.object({
  VpcAttachment: z
    .intersection(
      VpcAttachmentSchema,
      z.any().meta({ description: 'Returns details about a VPC attachment.' }),
    )
    .exactOptional(),
})

export type GetVpcAttachmentResponse = z.infer<typeof GetVpcAttachmentResponseSchema>

export const AttachmentListSchema = z.array(AttachmentSchema)

export type AttachmentList = z.infer<typeof AttachmentListSchema>

export const ListAttachmentsResponseSchema = z.object({
  Attachments: z
    .intersection(
      AttachmentListSchema,
      z.any().meta({ description: 'Describes the list of attachments.' }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      NextTokenSchema,
      z.any().meta({ description: 'The token for the next page of results.' }),
    )
    .exactOptional(),
})

export type ListAttachmentsResponse = z.infer<typeof ListAttachmentsResponseSchema>

export const ConnectPeerSummarySchema = z
  .object({
    CoreNetworkId: z
      .intersection(CoreNetworkIdSchema, z.any().meta({ description: 'The ID of a core network.' }))
      .exactOptional(),
    ConnectAttachmentId: z
      .intersection(
        AttachmentIdSchema,
        z.any().meta({ description: 'The ID of a Connect peer attachment.' }),
      )
      .exactOptional(),
    ConnectPeerId: z
      .intersection(ConnectPeerIdSchema, z.any().meta({ description: 'The ID of a Connect peer.' }))
      .exactOptional(),
    EdgeLocation: z
      .intersection(
        ExternalRegionCodeSchema,
        z.any().meta({ description: 'The Region where the edge is located.' }),
      )
      .exactOptional(),
    ConnectPeerState: z
      .intersection(
        ConnectPeerStateSchema,
        z.any().meta({ description: 'The state of a Connect peer.' }),
      )
      .exactOptional(),
    CreatedAt: z
      .intersection(
        DateTimeSchema,
        z.any().meta({ description: 'The timestamp when a Connect peer was created.' }),
      )
      .exactOptional(),
    Tags: z
      .intersection(
        TagListSchema,
        z
          .any()
          .meta({
            description: 'The list of key-value tags associated with the Connect peer summary.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Summary description of a Connect peer.' })

export type ConnectPeerSummary = z.infer<typeof ConnectPeerSummarySchema>

export const ConnectPeerSummaryListSchema = z.array(ConnectPeerSummarySchema)

export type ConnectPeerSummaryList = z.infer<typeof ConnectPeerSummaryListSchema>

export const ListConnectPeersResponseSchema = z.object({
  ConnectPeers: z
    .intersection(
      ConnectPeerSummaryListSchema,
      z.any().meta({ description: 'Describes the Connect peers.' }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      NextTokenSchema,
      z.any().meta({ description: 'The token for the next page of results.' }),
    )
    .exactOptional(),
})

export type ListConnectPeersResponse = z.infer<typeof ListConnectPeersResponseSchema>

export const CoreNetworkPolicyVersionSchema = z
  .object({
    CoreNetworkId: z
      .intersection(CoreNetworkIdSchema, z.any().meta({ description: 'The ID of a core network.' }))
      .exactOptional(),
    PolicyVersionId: z
      .intersection(IntegerSchema, z.any().meta({ description: 'The ID of the policy version.' }))
      .exactOptional(),
    Alias: z
      .intersection(
        CoreNetworkPolicyAliasSchema,
        z
          .any()
          .meta({
            description:
              'Whether a core network policy is the current policy or the most recently submitted policy.',
          }),
      )
      .exactOptional(),
    Description: z
      .intersection(
        ConstrainedStringSchema,
        z.any().meta({ description: 'The description of a core network policy version.' }),
      )
      .exactOptional(),
    CreatedAt: z
      .intersection(
        DateTimeSchema,
        z
          .any()
          .meta({ description: 'The timestamp when a core network policy version was created.' }),
      )
      .exactOptional(),
    ChangeSetState: z
      .intersection(
        ChangeSetStateSchema,
        z.any().meta({ description: 'The status of the policy version change set.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Describes a core network policy version.' })

export type CoreNetworkPolicyVersion = z.infer<typeof CoreNetworkPolicyVersionSchema>

export const CoreNetworkPolicyVersionListSchema = z.array(CoreNetworkPolicyVersionSchema)

export type CoreNetworkPolicyVersionList = z.infer<typeof CoreNetworkPolicyVersionListSchema>

export const ListCoreNetworkPolicyVersionsResponseSchema = z.object({
  CoreNetworkPolicyVersions: z
    .intersection(
      CoreNetworkPolicyVersionListSchema,
      z.any().meta({ description: 'Describes core network policy versions.' }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      NextTokenSchema,
      z.any().meta({ description: 'The token for the next page of results.' }),
    )
    .exactOptional(),
})

export type ListCoreNetworkPolicyVersionsResponse = z.infer<
  typeof ListCoreNetworkPolicyVersionsResponseSchema
>

export const CoreNetworkSummarySchema = z
  .object({
    CoreNetworkId: z
      .intersection(CoreNetworkIdSchema, z.any().meta({ description: 'The ID of a core network.' }))
      .exactOptional(),
    CoreNetworkArn: z
      .intersection(CoreNetworkArnSchema, z.any().meta({ description: 'a core network ARN.' }))
      .exactOptional(),
    GlobalNetworkId: z
      .intersection(GlobalNetworkIdSchema, z.any().meta({ description: 'The global network ID.' }))
      .exactOptional(),
    OwnerAccountId: z
      .intersection(
        AWSAccountIdSchema,
        z.any().meta({ description: 'The ID of the account owner.' }),
      )
      .exactOptional(),
    State: z
      .intersection(
        CoreNetworkStateSchema,
        z.any().meta({ description: 'The state of a core network.' }),
      )
      .exactOptional(),
    Description: z
      .intersection(
        ConstrainedStringSchema,
        z.any().meta({ description: 'The description of a core network.' }),
      )
      .exactOptional(),
    Tags: z
      .intersection(
        TagListSchema,
        z.any().meta({ description: 'The key-value tags associated with a core network summary.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Returns summary information about a core network.' })

export type CoreNetworkSummary = z.infer<typeof CoreNetworkSummarySchema>

export const CoreNetworkSummaryListSchema = z.array(CoreNetworkSummarySchema)

export type CoreNetworkSummaryList = z.infer<typeof CoreNetworkSummaryListSchema>

export const ListCoreNetworksResponseSchema = z.object({
  CoreNetworks: z
    .intersection(
      CoreNetworkSummaryListSchema,
      z.any().meta({ description: 'Describes the list of core networks.' }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      NextTokenSchema,
      z.any().meta({ description: 'The token for the next page of results.' }),
    )
    .exactOptional(),
})

export type ListCoreNetworksResponse = z.infer<typeof ListCoreNetworksResponseSchema>

export const OrganizationIdSchema = z
  .string()
  .regex(/^o-([0-9a-f]{8,17})$/)
  .min(0)
  .max(50)

export type OrganizationId = z.infer<typeof OrganizationIdSchema>

export const OrganizationAwsServiceAccessStatusSchema = z.string().min(0).max(50)

export type OrganizationAwsServiceAccessStatus = z.infer<
  typeof OrganizationAwsServiceAccessStatusSchema
>

export const SLRDeploymentStatusSchema = z.string().min(0).max(50)

export type SLRDeploymentStatus = z.infer<typeof SLRDeploymentStatusSchema>

export const AccountIdSchema = z.string().min(0).max(50)

export type AccountId = z.infer<typeof AccountIdSchema>

export const AccountStatusSchema = z
  .object({
    AccountId: z
      .intersection(
        AccountIdSchema,
        z
          .any()
          .meta({
            description: 'The ID of an account within the Amazon Web Services Organization.',
          }),
      )
      .exactOptional(),
    SLRDeploymentStatus: z
      .intersection(
        SLRDeploymentStatusSchema,
        z.any().meta({ description: 'The status of SLR deployment for the account.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Describes the current status of an account within an Amazon Web Services Organization, including service-linked roles (SLRs).',
  })

export type AccountStatus = z.infer<typeof AccountStatusSchema>

export const AccountStatusListSchema = z.array(AccountStatusSchema)

export type AccountStatusList = z.infer<typeof AccountStatusListSchema>

export const OrganizationStatusSchema = z
  .object({
    OrganizationId: z
      .intersection(
        OrganizationIdSchema,
        z.any().meta({ description: 'The ID of an Amazon Web Services Organization.' }),
      )
      .exactOptional(),
    OrganizationAwsServiceAccessStatus: z
      .intersection(
        OrganizationAwsServiceAccessStatusSchema,
        z
          .any()
          .meta({
            description:
              "The status of the organization's AWS service access. This will be <code>ENABLED</code> or <code>DISABLED</code>.",
          }),
      )
      .exactOptional(),
    SLRDeploymentStatus: z
      .intersection(
        SLRDeploymentStatusSchema,
        z
          .any()
          .meta({
            description:
              'The status of the SLR deployment for the account. This will be either <code>SUCCEEDED</code> or <code>IN_PROGRESS</code>.',
          }),
      )
      .exactOptional(),
    AccountStatusList: z
      .intersection(
        AccountStatusListSchema,
        z
          .any()
          .meta({
            description:
              "The current service-linked role (SLR) deployment status for an Amazon Web Services Organization's accounts. This will be either <code>SUCCEEDED</code> or <code>IN_PROGRESS</code>.",
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'The status of an Amazon Web Services Organization and the accounts within that organization.',
  })

export type OrganizationStatus = z.infer<typeof OrganizationStatusSchema>

export const ListOrganizationServiceAccessStatusResponseSchema = z.object({
  OrganizationStatus: z
    .intersection(
      OrganizationStatusSchema,
      z.any().meta({ description: 'Displays the status of an Amazon Web Services Organization.' }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      NextTokenSchema,
      z.any().meta({ description: 'The token for the next page of results.' }),
    )
    .exactOptional(),
})

export type ListOrganizationServiceAccessStatusResponse = z.infer<
  typeof ListOrganizationServiceAccessStatusResponseSchema
>

export const PeeringListSchema = z.array(PeeringSchema)

export type PeeringList = z.infer<typeof PeeringListSchema>

export const ListPeeringsResponseSchema = z.object({
  Peerings: z
    .intersection(
      PeeringListSchema,
      z
        .any()
        .meta({
          description:
            'Lists the transit gateway peerings for the <code>ListPeerings</code> request.',
        }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      NextTokenSchema,
      z.any().meta({ description: 'The token for the next page of results.' }),
    )
    .exactOptional(),
})

export type ListPeeringsResponse = z.infer<typeof ListPeeringsResponseSchema>

export const ListTagsForResourceResponseSchema = z.object({
  TagList: z
    .intersection(TagListSchema, z.any().meta({ description: 'The list of tags.' }))
    .exactOptional(),
})

export type ListTagsForResourceResponse = z.infer<typeof ListTagsForResourceResponseSchema>

export const PutCoreNetworkPolicyResponseSchema = z.object({
  CoreNetworkPolicy: z
    .intersection(
      CoreNetworkPolicySchema,
      z.any().meta({ description: 'Describes the changed core network policy.' }),
    )
    .exactOptional(),
})

export type PutCoreNetworkPolicyResponse = z.infer<typeof PutCoreNetworkPolicyResponseSchema>

export const PutResourcePolicyResponseSchema = z.object({})

export type PutResourcePolicyResponse = z.infer<typeof PutResourcePolicyResponseSchema>

export const RegisterTransitGatewayResponseSchema = z.object({
  TransitGatewayRegistration: z
    .intersection(
      TransitGatewayRegistrationSchema,
      z.any().meta({ description: 'Information about the transit gateway registration.' }),
    )
    .exactOptional(),
})

export type RegisterTransitGatewayResponse = z.infer<typeof RegisterTransitGatewayResponseSchema>

export const RejectAttachmentResponseSchema = z.object({
  Attachment: z
    .intersection(
      AttachmentSchema,
      z.any().meta({ description: 'Describes the rejected attachment request.' }),
    )
    .exactOptional(),
})

export type RejectAttachmentResponse = z.infer<typeof RejectAttachmentResponseSchema>

export const RestoreCoreNetworkPolicyVersionResponseSchema = z.object({
  CoreNetworkPolicy: z
    .intersection(
      CoreNetworkPolicySchema,
      z.any().meta({ description: 'Describes the restored core network policy.' }),
    )
    .exactOptional(),
})

export type RestoreCoreNetworkPolicyVersionResponse = z.infer<
  typeof RestoreCoreNetworkPolicyVersionResponseSchema
>

export const StartOrganizationServiceAccessUpdateResponseSchema = z.object({
  OrganizationStatus: z
    .intersection(
      OrganizationStatusSchema,
      z
        .any()
        .meta({
          description:
            'The status of the service access update request for an Amazon Web Services Organization.',
        }),
    )
    .exactOptional(),
})

export type StartOrganizationServiceAccessUpdateResponse = z.infer<
  typeof StartOrganizationServiceAccessUpdateResponseSchema
>

export const StartRouteAnalysisResponseSchema = z.object({
  RouteAnalysis: z
    .intersection(RouteAnalysisSchema, z.any().meta({ description: 'The route analysis.' }))
    .exactOptional(),
})

export type StartRouteAnalysisResponse = z.infer<typeof StartRouteAnalysisResponseSchema>

export const TagResourceResponseSchema = z.object({})

export type TagResourceResponse = z.infer<typeof TagResourceResponseSchema>

export const UntagResourceResponseSchema = z.object({})

export type UntagResourceResponse = z.infer<typeof UntagResourceResponseSchema>

export const UpdateConnectionResponseSchema = z.object({
  Connection: z
    .intersection(
      ConnectionSchema,
      z.any().meta({ description: 'Information about the connection.' }),
    )
    .exactOptional(),
})

export type UpdateConnectionResponse = z.infer<typeof UpdateConnectionResponseSchema>

export const UpdateCoreNetworkResponseSchema = z.object({
  CoreNetwork: z
    .intersection(
      CoreNetworkSchema,
      z.any().meta({ description: 'Returns information about a core network update.' }),
    )
    .exactOptional(),
})

export type UpdateCoreNetworkResponse = z.infer<typeof UpdateCoreNetworkResponseSchema>

export const UpdateDeviceResponseSchema = z.object({
  Device: z
    .intersection(DeviceSchema, z.any().meta({ description: 'Information about the device.' }))
    .exactOptional(),
})

export type UpdateDeviceResponse = z.infer<typeof UpdateDeviceResponseSchema>

export const UpdateGlobalNetworkResponseSchema = z.object({
  GlobalNetwork: z
    .intersection(
      GlobalNetworkSchema,
      z.any().meta({ description: 'Information about the global network object.' }),
    )
    .exactOptional(),
})

export type UpdateGlobalNetworkResponse = z.infer<typeof UpdateGlobalNetworkResponseSchema>

export const UpdateLinkResponseSchema = z.object({
  Link: z
    .intersection(LinkSchema, z.any().meta({ description: 'Information about the link.' }))
    .exactOptional(),
})

export type UpdateLinkResponse = z.infer<typeof UpdateLinkResponseSchema>

export const UpdateNetworkResourceMetadataResponseSchema = z.object({
  ResourceArn: z
    .intersection(ResourceArnSchema, z.any().meta({ description: 'The ARN of the resource.' }))
    .exactOptional(),
  Metadata: z
    .intersection(
      NetworkResourceMetadataMapSchema,
      z.any().meta({ description: 'The updated resource metadata.' }),
    )
    .exactOptional(),
})

export type UpdateNetworkResourceMetadataResponse = z.infer<
  typeof UpdateNetworkResourceMetadataResponseSchema
>

export const UpdateSiteResponseSchema = z.object({
  Site: z
    .intersection(SiteSchema, z.any().meta({ description: 'Information about the site.' }))
    .exactOptional(),
})

export type UpdateSiteResponse = z.infer<typeof UpdateSiteResponseSchema>

export const UpdateVpcAttachmentResponseSchema = z.object({
  VpcAttachment: z
    .intersection(
      VpcAttachmentSchema,
      z.any().meta({ description: 'Describes the updated VPC attachment.' }),
    )
    .exactOptional(),
})

export type UpdateVpcAttachmentResponse = z.infer<typeof UpdateVpcAttachmentResponseSchema>

export const AcceptAttachmentRequestSchema = z.object({})

export type AcceptAttachmentRequest = z.infer<typeof AcceptAttachmentRequestSchema>

export const ActionSchema = z.string().min(0).max(50)

export type Action = z.infer<typeof ActionSchema>

export const AssociateConnectPeerRequestSchema = z.object({
  ConnectPeerId: z.intersection(
    ConnectPeerIdSchema,
    z.any().meta({ description: 'The ID of the Connect peer.' }),
  ),
  DeviceId: z.intersection(DeviceIdSchema, z.any().meta({ description: 'The ID of the device.' })),
  LinkId: z
    .intersection(LinkIdSchema, z.any().meta({ description: 'The ID of the link.' }))
    .exactOptional(),
})

export type AssociateConnectPeerRequest = z.infer<typeof AssociateConnectPeerRequestSchema>

export const AssociateCustomerGatewayRequestSchema = z.object({
  CustomerGatewayArn: z.intersection(
    CustomerGatewayArnSchema,
    z.any().meta({ description: 'The Amazon Resource Name (ARN) of the customer gateway.' }),
  ),
  DeviceId: z.intersection(DeviceIdSchema, z.any().meta({ description: 'The ID of the device.' })),
  LinkId: z
    .intersection(LinkIdSchema, z.any().meta({ description: 'The ID of the link.' }))
    .exactOptional(),
})

export type AssociateCustomerGatewayRequest = z.infer<typeof AssociateCustomerGatewayRequestSchema>

export const AssociateLinkRequestSchema = z.object({
  DeviceId: z.intersection(DeviceIdSchema, z.any().meta({ description: 'The ID of the device.' })),
  LinkId: z.intersection(LinkIdSchema, z.any().meta({ description: 'The ID of the link.' })),
})

export type AssociateLinkRequest = z.infer<typeof AssociateLinkRequestSchema>

export const AssociateTransitGatewayConnectPeerRequestSchema = z.object({
  TransitGatewayConnectPeerArn: z.intersection(
    TransitGatewayConnectPeerArnSchema,
    z.any().meta({ description: 'The Amazon Resource Name (ARN) of the Connect peer.' }),
  ),
  DeviceId: z.intersection(DeviceIdSchema, z.any().meta({ description: 'The ID of the device.' })),
  LinkId: z
    .intersection(LinkIdSchema, z.any().meta({ description: 'The ID of the link.' }))
    .exactOptional(),
})

export type AssociateTransitGatewayConnectPeerRequest = z.infer<
  typeof AssociateTransitGatewayConnectPeerRequestSchema
>

export const BgpOptionsSchema = z
  .object({
    PeerAsn: z
      .intersection(LongSchema, z.any().meta({ description: 'The Peer ASN of the BGP.' }))
      .exactOptional(),
  })
  .meta({ description: 'Describes the BGP options.' })

export type BgpOptions = z.infer<typeof BgpOptionsSchema>

export const ClientTokenSchema = z
  .string()
  .regex(/[\s\S]*/)
  .min(0)
  .max(256)

export type ClientToken = z.infer<typeof ClientTokenSchema>

export const ConnectPeerIdListSchema = z.array(ConnectPeerIdSchema)

export type ConnectPeerIdList = z.infer<typeof ConnectPeerIdListSchema>

export const ConnectionIdListSchema = z.array(ConnectionIdSchema)

export type ConnectionIdList = z.infer<typeof ConnectionIdListSchema>

export const CreateConnectAttachmentRequestSchema = z.object({
  CoreNetworkId: z.intersection(
    CoreNetworkIdSchema,
    z
      .any()
      .meta({ description: 'The ID of a core network where you want to create the attachment. ' }),
  ),
  EdgeLocation: z.intersection(
    ExternalRegionCodeSchema,
    z.any().meta({ description: 'The Region where the edge is located.' }),
  ),
  TransportAttachmentId: z.intersection(
    AttachmentIdSchema,
    z.any().meta({ description: 'The ID of the attachment between the two connections.' }),
  ),
  Options: z.intersection(
    ConnectAttachmentOptionsSchema,
    z.any().meta({ description: 'Options for creating an attachment.' }),
  ),
  Tags: z
    .intersection(
      TagListSchema,
      z.any().meta({ description: 'The list of key-value tags associated with the request.' }),
    )
    .exactOptional(),
  ClientToken: z
    .intersection(
      ClientTokenSchema,
      z.any().meta({ description: 'The client token associated with the request.' }),
    )
    .exactOptional(),
})

export type CreateConnectAttachmentRequest = z.infer<typeof CreateConnectAttachmentRequestSchema>

export const CreateConnectPeerRequestSchema = z.object({
  ConnectAttachmentId: z.intersection(
    AttachmentIdSchema,
    z.any().meta({ description: 'The ID of the connection attachment.' }),
  ),
  CoreNetworkAddress: z
    .intersection(
      IPAddressSchema,
      z.any().meta({ description: 'A Connect peer core network address.' }),
    )
    .exactOptional(),
  PeerAddress: z.intersection(
    IPAddressSchema,
    z.any().meta({ description: 'The Connect peer address.' }),
  ),
  BgpOptions: z
    .intersection(BgpOptionsSchema, z.any().meta({ description: 'The Connect peer BGP options.' }))
    .exactOptional(),
  InsideCidrBlocks: z.intersection(
    ConstrainedStringListSchema,
    z.any().meta({ description: 'The inside IP addresses used for BGP peering.' }),
  ),
  Tags: z
    .intersection(
      TagListSchema,
      z.any().meta({ description: 'The tags associated with the peer request.' }),
    )
    .exactOptional(),
  ClientToken: z
    .intersection(
      ClientTokenSchema,
      z.any().meta({ description: 'The client token associated with the request.' }),
    )
    .exactOptional(),
})

export type CreateConnectPeerRequest = z.infer<typeof CreateConnectPeerRequestSchema>

export const CreateConnectionRequestSchema = z.object({
  DeviceId: z.intersection(
    DeviceIdSchema,
    z.any().meta({ description: 'The ID of the first device in the connection.' }),
  ),
  ConnectedDeviceId: z.intersection(
    DeviceIdSchema,
    z.any().meta({ description: 'The ID of the second device in the connection.' }),
  ),
  LinkId: z
    .intersection(
      LinkIdSchema,
      z.any().meta({ description: 'The ID of the link for the first device.' }),
    )
    .exactOptional(),
  ConnectedLinkId: z
    .intersection(
      LinkIdSchema,
      z.any().meta({ description: 'The ID of the link for the second device.' }),
    )
    .exactOptional(),
  Description: z
    .intersection(
      ConstrainedStringSchema,
      z
        .any()
        .meta({
          description:
            '<p>A description of the connection.</p> <p>Length Constraints: Maximum length of 256 characters.</p>',
        }),
    )
    .exactOptional(),
  Tags: z
    .intersection(
      TagListSchema,
      z.any().meta({ description: 'The tags to apply to the resource during creation.' }),
    )
    .exactOptional(),
})

export type CreateConnectionRequest = z.infer<typeof CreateConnectionRequestSchema>

export const CreateCoreNetworkRequestSchema = z.object({
  GlobalNetworkId: z.intersection(
    GlobalNetworkIdSchema,
    z
      .any()
      .meta({
        description: 'The ID of the global network that a core network will be a part of. ',
      }),
  ),
  Description: z
    .intersection(
      ConstrainedStringSchema,
      z.any().meta({ description: 'The description of a core network.' }),
    )
    .exactOptional(),
  Tags: z
    .intersection(
      TagListSchema,
      z.any().meta({ description: 'Key-value tags associated with a core network request.' }),
    )
    .exactOptional(),
  PolicyDocument: z
    .intersection(
      CoreNetworkPolicyDocumentSchema,
      z.any().meta({ description: 'The policy document for creating a core network.' }),
    )
    .exactOptional(),
  ClientToken: z
    .intersection(
      ClientTokenSchema,
      z.any().meta({ description: 'The client token associated with a core network request.' }),
    )
    .exactOptional(),
})

export type CreateCoreNetworkRequest = z.infer<typeof CreateCoreNetworkRequestSchema>

export const CreateDeviceRequestSchema = z.object({
  AWSLocation: z
    .intersection(
      AWSLocationSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Web Services location of the device, if applicable. For an on-premises device, you can omit this parameter.',
        }),
    )
    .exactOptional(),
  Description: z
    .intersection(
      ConstrainedStringSchema,
      z
        .any()
        .meta({
          description:
            '<p>A description of the device.</p> <p>Constraints: Maximum length of 256 characters.</p>',
        }),
    )
    .exactOptional(),
  Type: z
    .intersection(ConstrainedStringSchema, z.any().meta({ description: 'The type of the device.' }))
    .exactOptional(),
  Vendor: z
    .intersection(
      ConstrainedStringSchema,
      z
        .any()
        .meta({
          description:
            '<p>The vendor of the device.</p> <p>Constraints: Maximum length of 128 characters.</p>',
        }),
    )
    .exactOptional(),
  Model: z
    .intersection(
      ConstrainedStringSchema,
      z
        .any()
        .meta({
          description:
            '<p>The model of the device.</p> <p>Constraints: Maximum length of 128 characters.</p>',
        }),
    )
    .exactOptional(),
  SerialNumber: z
    .intersection(
      ConstrainedStringSchema,
      z
        .any()
        .meta({
          description:
            '<p>The serial number of the device.</p> <p>Constraints: Maximum length of 128 characters.</p>',
        }),
    )
    .exactOptional(),
  Location: z
    .intersection(LocationSchema, z.any().meta({ description: 'The location of the device.' }))
    .exactOptional(),
  SiteId: z
    .intersection(SiteIdSchema, z.any().meta({ description: 'The ID of the site.' }))
    .exactOptional(),
  Tags: z
    .intersection(
      TagListSchema,
      z.any().meta({ description: 'The tags to apply to the resource during creation.' }),
    )
    .exactOptional(),
})

export type CreateDeviceRequest = z.infer<typeof CreateDeviceRequestSchema>

export const CreateGlobalNetworkRequestSchema = z.object({
  Description: z
    .intersection(
      ConstrainedStringSchema,
      z
        .any()
        .meta({
          description:
            '<p>A description of the global network.</p> <p>Constraints: Maximum length of 256 characters.</p>',
        }),
    )
    .exactOptional(),
  Tags: z
    .intersection(
      TagListSchema,
      z.any().meta({ description: 'The tags to apply to the resource during creation.' }),
    )
    .exactOptional(),
})

export type CreateGlobalNetworkRequest = z.infer<typeof CreateGlobalNetworkRequestSchema>

export const CreateLinkRequestSchema = z.object({
  Description: z
    .intersection(
      ConstrainedStringSchema,
      z
        .any()
        .meta({
          description:
            '<p>A description of the link.</p> <p>Constraints: Maximum length of 256 characters.</p>',
        }),
    )
    .exactOptional(),
  Type: z
    .intersection(
      ConstrainedStringSchema,
      z
        .any()
        .meta({
          description:
            '<p>The type of the link.</p> <p>Constraints: Maximum length of 128 characters. Cannot include the following characters: | \\ ^</p>',
        }),
    )
    .exactOptional(),
  Bandwidth: z.intersection(
    BandwidthSchema,
    z.any().meta({ description: ' The upload speed and download speed in Mbps. ' }),
  ),
  Provider: z
    .intersection(
      ConstrainedStringSchema,
      z
        .any()
        .meta({
          description:
            '<p>The provider of the link.</p> <p>Constraints: Maximum length of 128 characters. Cannot include the following characters: | \\ ^</p>',
        }),
    )
    .exactOptional(),
  SiteId: z.intersection(SiteIdSchema, z.any().meta({ description: 'The ID of the site.' })),
  Tags: z
    .intersection(
      TagListSchema,
      z.any().meta({ description: 'The tags to apply to the resource during creation.' }),
    )
    .exactOptional(),
})

export type CreateLinkRequest = z.infer<typeof CreateLinkRequestSchema>

export const CreateSiteRequestSchema = z.object({
  Description: z
    .intersection(
      ConstrainedStringSchema,
      z
        .any()
        .meta({
          description:
            '<p>A description of your site.</p> <p>Constraints: Maximum length of 256 characters.</p>',
        }),
    )
    .exactOptional(),
  Location: z
    .intersection(
      LocationSchema,
      z
        .any()
        .meta({
          description:
            '<p>The site location. This information is used for visualization in the Network Manager console. If you specify the address, the latitude and longitude are automatically calculated.</p> <ul> <li> <p> <code>Address</code>: The physical address of the site.</p> </li> <li> <p> <code>Latitude</code>: The latitude of the site. </p> </li> <li> <p> <code>Longitude</code>: The longitude of the site.</p> </li> </ul>',
        }),
    )
    .exactOptional(),
  Tags: z
    .intersection(
      TagListSchema,
      z.any().meta({ description: 'The tags to apply to the resource during creation.' }),
    )
    .exactOptional(),
})

export type CreateSiteRequest = z.infer<typeof CreateSiteRequestSchema>

export const CreateSiteToSiteVpnAttachmentRequestSchema = z.object({
  CoreNetworkId: z.intersection(
    CoreNetworkIdSchema,
    z
      .any()
      .meta({
        description:
          "The ID of a core network where you're creating a site-to-site VPN attachment.",
      }),
  ),
  VpnConnectionArn: z.intersection(
    VpnConnectionArnSchema,
    z.any().meta({ description: 'The ARN identifying the VPN attachment.' }),
  ),
  Tags: z
    .intersection(
      TagListSchema,
      z.any().meta({ description: 'The tags associated with the request.' }),
    )
    .exactOptional(),
  ClientToken: z
    .intersection(
      ClientTokenSchema,
      z.any().meta({ description: 'The client token associated with the request.' }),
    )
    .exactOptional(),
})

export type CreateSiteToSiteVpnAttachmentRequest = z.infer<
  typeof CreateSiteToSiteVpnAttachmentRequestSchema
>

export const CreateTransitGatewayPeeringRequestSchema = z.object({
  CoreNetworkId: z.intersection(
    CoreNetworkIdSchema,
    z.any().meta({ description: 'The ID of a core network.' }),
  ),
  TransitGatewayArn: z.intersection(
    TransitGatewayArnSchema,
    z.any().meta({ description: 'The ARN of the transit gateway for the peering request.' }),
  ),
  Tags: z
    .intersection(
      TagListSchema,
      z.any().meta({ description: 'The list of key-value tags associated with the request.' }),
    )
    .exactOptional(),
  ClientToken: z
    .intersection(
      ClientTokenSchema,
      z.any().meta({ description: 'The client token associated with the request.' }),
    )
    .exactOptional(),
})

export type CreateTransitGatewayPeeringRequest = z.infer<
  typeof CreateTransitGatewayPeeringRequestSchema
>

export const CreateTransitGatewayRouteTableAttachmentRequestSchema = z.object({
  PeeringId: z.intersection(
    PeeringIdSchema,
    z.any().meta({ description: 'The ID of the peer for the ' }),
  ),
  TransitGatewayRouteTableArn: z.intersection(
    TransitGatewayRouteTableArnSchema,
    z
      .any()
      .meta({
        description:
          'The ARN of the transit gateway route table for the attachment request. For example, <code>"TransitGatewayRouteTableArn": "arn:aws:ec2:us-west-2:123456789012:transit-gateway-route-table/tgw-rtb-9876543210123456"</code>.',
      }),
  ),
  Tags: z
    .intersection(
      TagListSchema,
      z.any().meta({ description: 'The list of key-value tags associated with the request.' }),
    )
    .exactOptional(),
  ClientToken: z
    .intersection(
      ClientTokenSchema,
      z.any().meta({ description: 'The client token associated with the request.' }),
    )
    .exactOptional(),
})

export type CreateTransitGatewayRouteTableAttachmentRequest = z.infer<
  typeof CreateTransitGatewayRouteTableAttachmentRequestSchema
>

export const VpcArnSchema = z
  .string()
  .regex(/^arn:[^:]{1,63}:ec2:[^:]{0,63}:[^:]{0,63}:vpc\/vpc-[0-9a-f]{8,17}$/)
  .min(0)
  .max(500)

export type VpcArn = z.infer<typeof VpcArnSchema>

export const CreateVpcAttachmentRequestSchema = z.object({
  CoreNetworkId: z.intersection(
    CoreNetworkIdSchema,
    z.any().meta({ description: 'The ID of a core network for the VPC attachment.' }),
  ),
  VpcArn: z.intersection(VpcArnSchema, z.any().meta({ description: 'The ARN of the VPC.' })),
  SubnetArns: z.intersection(
    SubnetArnListSchema,
    z.any().meta({ description: 'The subnet ARN of the VPC attachment.' }),
  ),
  Options: z
    .intersection(
      VpcOptionsSchema,
      z.any().meta({ description: 'Options for the VPC attachment.' }),
    )
    .exactOptional(),
  Tags: z
    .intersection(
      TagListSchema,
      z.any().meta({ description: 'The key-value tags associated with the request.' }),
    )
    .exactOptional(),
  ClientToken: z
    .intersection(
      ClientTokenSchema,
      z.any().meta({ description: 'The client token associated with the request.' }),
    )
    .exactOptional(),
})

export type CreateVpcAttachmentRequest = z.infer<typeof CreateVpcAttachmentRequestSchema>

export const CustomerGatewayArnListSchema = z.array(CustomerGatewayArnSchema)

export type CustomerGatewayArnList = z.infer<typeof CustomerGatewayArnListSchema>

export const DeleteAttachmentRequestSchema = z.object({})

export type DeleteAttachmentRequest = z.infer<typeof DeleteAttachmentRequestSchema>

export const DeleteConnectPeerRequestSchema = z.object({})

export type DeleteConnectPeerRequest = z.infer<typeof DeleteConnectPeerRequestSchema>

export const DeleteConnectionRequestSchema = z.object({})

export type DeleteConnectionRequest = z.infer<typeof DeleteConnectionRequestSchema>

export const DeleteCoreNetworkPolicyVersionRequestSchema = z.object({})

export type DeleteCoreNetworkPolicyVersionRequest = z.infer<
  typeof DeleteCoreNetworkPolicyVersionRequestSchema
>

export const DeleteCoreNetworkRequestSchema = z.object({})

export type DeleteCoreNetworkRequest = z.infer<typeof DeleteCoreNetworkRequestSchema>

export const DeleteDeviceRequestSchema = z.object({})

export type DeleteDeviceRequest = z.infer<typeof DeleteDeviceRequestSchema>

export const DeleteGlobalNetworkRequestSchema = z.object({})

export type DeleteGlobalNetworkRequest = z.infer<typeof DeleteGlobalNetworkRequestSchema>

export const DeleteLinkRequestSchema = z.object({})

export type DeleteLinkRequest = z.infer<typeof DeleteLinkRequestSchema>

export const DeletePeeringRequestSchema = z.object({})

export type DeletePeeringRequest = z.infer<typeof DeletePeeringRequestSchema>

export const DeleteResourcePolicyRequestSchema = z.object({})

export type DeleteResourcePolicyRequest = z.infer<typeof DeleteResourcePolicyRequestSchema>

export const DeleteSiteRequestSchema = z.object({})

export type DeleteSiteRequest = z.infer<typeof DeleteSiteRequestSchema>

export const DeregisterTransitGatewayRequestSchema = z.object({})

export type DeregisterTransitGatewayRequest = z.infer<typeof DeregisterTransitGatewayRequestSchema>

export const GlobalNetworkIdListSchema = z.array(GlobalNetworkIdSchema)

export type GlobalNetworkIdList = z.infer<typeof GlobalNetworkIdListSchema>

export const MaxResultsSchema = z.int().min(1).max(500)

export type MaxResults = z.infer<typeof MaxResultsSchema>

export const DescribeGlobalNetworksRequestSchema = z.object({})

export type DescribeGlobalNetworksRequest = z.infer<typeof DescribeGlobalNetworksRequestSchema>

export const DeviceIdListSchema = z.array(DeviceIdSchema)

export type DeviceIdList = z.infer<typeof DeviceIdListSchema>

export const DisassociateConnectPeerRequestSchema = z.object({})

export type DisassociateConnectPeerRequest = z.infer<typeof DisassociateConnectPeerRequestSchema>

export const DisassociateCustomerGatewayRequestSchema = z.object({})

export type DisassociateCustomerGatewayRequest = z.infer<
  typeof DisassociateCustomerGatewayRequestSchema
>

export const DisassociateLinkRequestSchema = z.object({})

export type DisassociateLinkRequest = z.infer<typeof DisassociateLinkRequestSchema>

export const DisassociateTransitGatewayConnectPeerRequestSchema = z.object({})

export type DisassociateTransitGatewayConnectPeerRequest = z.infer<
  typeof DisassociateTransitGatewayConnectPeerRequestSchema
>

export const ExecuteCoreNetworkChangeSetRequestSchema = z.object({})

export type ExecuteCoreNetworkChangeSetRequest = z.infer<
  typeof ExecuteCoreNetworkChangeSetRequestSchema
>

export const FilterMapSchema = z.record(z.string(), FilterValuesSchema)

export type FilterMap = z.infer<typeof FilterMapSchema>

export const FilterNameSchema = z
  .string()
  .regex(/^[0-9a-zA-Z\.-]*$/)
  .max(128)

export type FilterName = z.infer<typeof FilterNameSchema>

export const GetConnectAttachmentRequestSchema = z.object({})

export type GetConnectAttachmentRequest = z.infer<typeof GetConnectAttachmentRequestSchema>

export const GetConnectPeerAssociationsRequestSchema = z.object({})

export type GetConnectPeerAssociationsRequest = z.infer<
  typeof GetConnectPeerAssociationsRequestSchema
>

export const GetConnectPeerRequestSchema = z.object({})

export type GetConnectPeerRequest = z.infer<typeof GetConnectPeerRequestSchema>

export const GetConnectionsRequestSchema = z.object({})

export type GetConnectionsRequest = z.infer<typeof GetConnectionsRequestSchema>

export const GetCoreNetworkChangeEventsRequestSchema = z.object({})

export type GetCoreNetworkChangeEventsRequest = z.infer<
  typeof GetCoreNetworkChangeEventsRequestSchema
>

export const GetCoreNetworkChangeSetRequestSchema = z.object({})

export type GetCoreNetworkChangeSetRequest = z.infer<typeof GetCoreNetworkChangeSetRequestSchema>

export const GetCoreNetworkPolicyRequestSchema = z.object({})

export type GetCoreNetworkPolicyRequest = z.infer<typeof GetCoreNetworkPolicyRequestSchema>

export const GetCoreNetworkRequestSchema = z.object({})

export type GetCoreNetworkRequest = z.infer<typeof GetCoreNetworkRequestSchema>

export const GetCustomerGatewayAssociationsRequestSchema = z.object({})

export type GetCustomerGatewayAssociationsRequest = z.infer<
  typeof GetCustomerGatewayAssociationsRequestSchema
>

export const GetDevicesRequestSchema = z.object({})

export type GetDevicesRequest = z.infer<typeof GetDevicesRequestSchema>

export const GetLinkAssociationsRequestSchema = z.object({})

export type GetLinkAssociationsRequest = z.infer<typeof GetLinkAssociationsRequestSchema>

export const LinkIdListSchema = z.array(LinkIdSchema)

export type LinkIdList = z.infer<typeof LinkIdListSchema>

export const GetLinksRequestSchema = z.object({})

export type GetLinksRequest = z.infer<typeof GetLinksRequestSchema>

export const GetNetworkResourceCountsRequestSchema = z.object({})

export type GetNetworkResourceCountsRequest = z.infer<typeof GetNetworkResourceCountsRequestSchema>

export const GetNetworkResourceRelationshipsRequestSchema = z.object({})

export type GetNetworkResourceRelationshipsRequest = z.infer<
  typeof GetNetworkResourceRelationshipsRequestSchema
>

export const GetNetworkResourcesRequestSchema = z.object({})

export type GetNetworkResourcesRequest = z.infer<typeof GetNetworkResourcesRequestSchema>

export const RouteTableIdentifierSchema = z
  .object({
    TransitGatewayRouteTableArn: z
      .intersection(
        TransitGatewayRouteTableArnSchema,
        z.any().meta({ description: 'The ARN of the transit gateway route table.' }),
      )
      .exactOptional(),
    CoreNetworkSegmentEdge: z
      .intersection(
        CoreNetworkSegmentEdgeIdentifierSchema,
        z.any().meta({ description: 'The segment edge in a core network.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Describes a route table.' })

export type RouteTableIdentifier = z.infer<typeof RouteTableIdentifierSchema>

export const RouteStateListSchema = z.array(RouteStateSchema)

export type RouteStateList = z.infer<typeof RouteStateListSchema>

export const RouteTypeListSchema = z.array(RouteTypeSchema)

export type RouteTypeList = z.infer<typeof RouteTypeListSchema>

export const GetNetworkRoutesRequestSchema = z.object({
  RouteTableIdentifier: z.intersection(
    RouteTableIdentifierSchema,
    z.any().meta({ description: 'The ID of the route table.' }),
  ),
  ExactCidrMatches: z
    .intersection(
      ConstrainedStringListSchema,
      z.any().meta({ description: 'An exact CIDR block.' }),
    )
    .exactOptional(),
  LongestPrefixMatches: z
    .intersection(
      ConstrainedStringListSchema,
      z
        .any()
        .meta({
          description: 'The most specific route that matches the traffic (longest prefix match).',
        }),
    )
    .exactOptional(),
  SubnetOfMatches: z
    .intersection(
      ConstrainedStringListSchema,
      z
        .any()
        .meta({ description: 'The routes with a subnet that match the specified CIDR filter.' }),
    )
    .exactOptional(),
  SupernetOfMatches: z
    .intersection(
      ConstrainedStringListSchema,
      z
        .any()
        .meta({
          description:
            'The routes with a CIDR that encompasses the CIDR filter. Example: If you specify 10.0.1.0/30, then the result returns 10.0.1.0/29.',
        }),
    )
    .exactOptional(),
  PrefixListIds: z
    .intersection(
      ConstrainedStringListSchema,
      z.any().meta({ description: 'The IDs of the prefix lists.' }),
    )
    .exactOptional(),
  States: z
    .intersection(RouteStateListSchema, z.any().meta({ description: 'The route states.' }))
    .exactOptional(),
  Types: z
    .intersection(RouteTypeListSchema, z.any().meta({ description: 'The route types.' }))
    .exactOptional(),
  DestinationFilters: z
    .intersection(
      FilterMapSchema,
      z
        .any()
        .meta({
          description:
            'Filter by route table destination. Possible Values: TRANSIT_GATEWAY_ATTACHMENT_ID, RESOURCE_ID, or RESOURCE_TYPE.',
        }),
    )
    .exactOptional(),
})

export type GetNetworkRoutesRequest = z.infer<typeof GetNetworkRoutesRequestSchema>

export const GetNetworkTelemetryRequestSchema = z.object({})

export type GetNetworkTelemetryRequest = z.infer<typeof GetNetworkTelemetryRequestSchema>

export const GetResourcePolicyRequestSchema = z.object({})

export type GetResourcePolicyRequest = z.infer<typeof GetResourcePolicyRequestSchema>

export const GetRouteAnalysisRequestSchema = z.object({})

export type GetRouteAnalysisRequest = z.infer<typeof GetRouteAnalysisRequestSchema>

export const GetSiteToSiteVpnAttachmentRequestSchema = z.object({})

export type GetSiteToSiteVpnAttachmentRequest = z.infer<
  typeof GetSiteToSiteVpnAttachmentRequestSchema
>

export const SiteIdListSchema = z.array(SiteIdSchema)

export type SiteIdList = z.infer<typeof SiteIdListSchema>

export const GetSitesRequestSchema = z.object({})

export type GetSitesRequest = z.infer<typeof GetSitesRequestSchema>

export const TransitGatewayConnectPeerArnListSchema = z.array(TransitGatewayConnectPeerArnSchema)

export type TransitGatewayConnectPeerArnList = z.infer<
  typeof TransitGatewayConnectPeerArnListSchema
>

export const GetTransitGatewayConnectPeerAssociationsRequestSchema = z.object({})

export type GetTransitGatewayConnectPeerAssociationsRequest = z.infer<
  typeof GetTransitGatewayConnectPeerAssociationsRequestSchema
>

export const GetTransitGatewayPeeringRequestSchema = z.object({})

export type GetTransitGatewayPeeringRequest = z.infer<typeof GetTransitGatewayPeeringRequestSchema>

export const TransitGatewayArnListSchema = z.array(TransitGatewayArnSchema)

export type TransitGatewayArnList = z.infer<typeof TransitGatewayArnListSchema>

export const GetTransitGatewayRegistrationsRequestSchema = z.object({})

export type GetTransitGatewayRegistrationsRequest = z.infer<
  typeof GetTransitGatewayRegistrationsRequestSchema
>

export const GetTransitGatewayRouteTableAttachmentRequestSchema = z.object({})

export type GetTransitGatewayRouteTableAttachmentRequest = z.infer<
  typeof GetTransitGatewayRouteTableAttachmentRequestSchema
>

export const GetVpcAttachmentRequestSchema = z.object({})

export type GetVpcAttachmentRequest = z.infer<typeof GetVpcAttachmentRequestSchema>

export const ListAttachmentsRequestSchema = z.object({})

export type ListAttachmentsRequest = z.infer<typeof ListAttachmentsRequestSchema>

export const ListConnectPeersRequestSchema = z.object({})

export type ListConnectPeersRequest = z.infer<typeof ListConnectPeersRequestSchema>

export const ListCoreNetworkPolicyVersionsRequestSchema = z.object({})

export type ListCoreNetworkPolicyVersionsRequest = z.infer<
  typeof ListCoreNetworkPolicyVersionsRequestSchema
>

export const ListCoreNetworksRequestSchema = z.object({})

export type ListCoreNetworksRequest = z.infer<typeof ListCoreNetworksRequestSchema>

export const ListOrganizationServiceAccessStatusRequestSchema = z.object({})

export type ListOrganizationServiceAccessStatusRequest = z.infer<
  typeof ListOrganizationServiceAccessStatusRequestSchema
>

export const ListPeeringsRequestSchema = z.object({})

export type ListPeeringsRequest = z.infer<typeof ListPeeringsRequestSchema>

export const ListTagsForResourceRequestSchema = z.object({})

export type ListTagsForResourceRequest = z.infer<typeof ListTagsForResourceRequestSchema>

export const PutCoreNetworkPolicyRequestSchema = z.object({
  PolicyDocument: z.intersection(
    CoreNetworkPolicyDocumentSchema,
    z.any().meta({ description: 'The policy document.' }),
  ),
  Description: z
    .intersection(
      ConstrainedStringSchema,
      z.any().meta({ description: 'a core network policy description.' }),
    )
    .exactOptional(),
  LatestVersionId: z
    .intersection(IntegerSchema, z.any().meta({ description: 'The ID of a core network policy. ' }))
    .exactOptional(),
  ClientToken: z
    .intersection(
      ClientTokenSchema,
      z.any().meta({ description: 'The client token associated with the request.' }),
    )
    .exactOptional(),
})

export type PutCoreNetworkPolicyRequest = z.infer<typeof PutCoreNetworkPolicyRequestSchema>

export const PutResourcePolicyRequestSchema = z.object({
  PolicyDocument: z.intersection(
    ResourcePolicyDocumentSchema,
    z.any().meta({ description: 'The JSON resource policy document.' }),
  ),
})

export type PutResourcePolicyRequest = z.infer<typeof PutResourcePolicyRequestSchema>

export const ReasonContextKeySchema = z
  .string()
  .regex(/[\s\S]*/)
  .min(0)
  .max(10000000)

export type ReasonContextKey = z.infer<typeof ReasonContextKeySchema>

export const RegisterTransitGatewayRequestSchema = z.object({
  TransitGatewayArn: z.intersection(
    TransitGatewayArnSchema,
    z.any().meta({ description: 'The Amazon Resource Name (ARN) of the transit gateway.' }),
  ),
})

export type RegisterTransitGatewayRequest = z.infer<typeof RegisterTransitGatewayRequestSchema>

export const RejectAttachmentRequestSchema = z.object({})

export type RejectAttachmentRequest = z.infer<typeof RejectAttachmentRequestSchema>

export const RestoreCoreNetworkPolicyVersionRequestSchema = z.object({})

export type RestoreCoreNetworkPolicyVersionRequest = z.infer<
  typeof RestoreCoreNetworkPolicyVersionRequestSchema
>

export const RouteAnalysisEndpointOptionsSpecificationSchema = z
  .object({
    TransitGatewayAttachmentArn: z
      .intersection(
        TransitGatewayAttachmentArnSchema,
        z.any().meta({ description: 'The ARN of the transit gateway attachment.' }),
      )
      .exactOptional(),
    IpAddress: z
      .intersection(IPAddressSchema, z.any().meta({ description: 'The IP address.' }))
      .exactOptional(),
  })
  .meta({ description: 'Describes a source or a destination.' })

export type RouteAnalysisEndpointOptionsSpecification = z.infer<
  typeof RouteAnalysisEndpointOptionsSpecificationSchema
>

export const StartOrganizationServiceAccessUpdateRequestSchema = z.object({
  Action: z.intersection(
    ActionSchema,
    z
      .any()
      .meta({
        description:
          'The action to take for the update request. This can be either <code>ENABLE</code> or <code>DISABLE</code>.',
      }),
  ),
})

export type StartOrganizationServiceAccessUpdateRequest = z.infer<
  typeof StartOrganizationServiceAccessUpdateRequestSchema
>

export const StartRouteAnalysisRequestSchema = z.object({
  Source: z.intersection(
    RouteAnalysisEndpointOptionsSpecificationSchema,
    z.any().meta({ description: 'The source from which traffic originates.' }),
  ),
  Destination: z.intersection(
    RouteAnalysisEndpointOptionsSpecificationSchema,
    z.any().meta({ description: 'The destination.' }),
  ),
  IncludeReturnPath: z
    .intersection(
      BooleanSchema,
      z
        .any()
        .meta({
          description:
            'Indicates whether to analyze the return path. The default is <code>false</code>.',
        }),
    )
    .exactOptional(),
  UseMiddleboxes: z
    .intersection(
      BooleanSchema,
      z
        .any()
        .meta({
          description:
            'Indicates whether to include the location of middlebox appliances in the route analysis. The default is <code>false</code>.',
        }),
    )
    .exactOptional(),
})

export type StartRouteAnalysisRequest = z.infer<typeof StartRouteAnalysisRequestSchema>

export const TagKeyListSchema = z.array(TagKeySchema)

export type TagKeyList = z.infer<typeof TagKeyListSchema>

export const TagResourceRequestSchema = z.object({
  Tags: z.intersection(
    TagListSchema,
    z.any().meta({ description: 'The tags to apply to the specified resource.' }),
  ),
})

export type TagResourceRequest = z.infer<typeof TagResourceRequestSchema>

export const UntagResourceRequestSchema = z.object({})

export type UntagResourceRequest = z.infer<typeof UntagResourceRequestSchema>

export const UpdateConnectionRequestSchema = z.object({
  LinkId: z
    .intersection(
      LinkIdSchema,
      z.any().meta({ description: 'The ID of the link for the first device in the connection.' }),
    )
    .exactOptional(),
  ConnectedLinkId: z
    .intersection(
      LinkIdSchema,
      z.any().meta({ description: 'The ID of the link for the second device in the connection.' }),
    )
    .exactOptional(),
  Description: z
    .intersection(
      ConstrainedStringSchema,
      z
        .any()
        .meta({
          description:
            '<p>A description of the connection.</p> <p>Length Constraints: Maximum length of 256 characters.</p>',
        }),
    )
    .exactOptional(),
})

export type UpdateConnectionRequest = z.infer<typeof UpdateConnectionRequestSchema>

export const UpdateCoreNetworkRequestSchema = z.object({
  Description: z
    .intersection(
      ConstrainedStringSchema,
      z.any().meta({ description: 'The description of the update.' }),
    )
    .exactOptional(),
})

export type UpdateCoreNetworkRequest = z.infer<typeof UpdateCoreNetworkRequestSchema>

export const UpdateDeviceRequestSchema = z.object({
  AWSLocation: z
    .intersection(
      AWSLocationSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Web Services location of the device, if applicable. For an on-premises device, you can omit this parameter.',
        }),
    )
    .exactOptional(),
  Description: z
    .intersection(
      ConstrainedStringSchema,
      z
        .any()
        .meta({
          description:
            '<p>A description of the device.</p> <p>Constraints: Maximum length of 256 characters.</p>',
        }),
    )
    .exactOptional(),
  Type: z
    .intersection(ConstrainedStringSchema, z.any().meta({ description: 'The type of the device.' }))
    .exactOptional(),
  Vendor: z
    .intersection(
      ConstrainedStringSchema,
      z
        .any()
        .meta({
          description:
            '<p>The vendor of the device.</p> <p>Constraints: Maximum length of 128 characters.</p>',
        }),
    )
    .exactOptional(),
  Model: z
    .intersection(
      ConstrainedStringSchema,
      z
        .any()
        .meta({
          description:
            '<p>The model of the device.</p> <p>Constraints: Maximum length of 128 characters.</p>',
        }),
    )
    .exactOptional(),
  SerialNumber: z
    .intersection(
      ConstrainedStringSchema,
      z
        .any()
        .meta({
          description:
            '<p>The serial number of the device.</p> <p>Constraints: Maximum length of 128 characters.</p>',
        }),
    )
    .exactOptional(),
  Location: LocationSchema.exactOptional(),
  SiteId: z
    .intersection(SiteIdSchema, z.any().meta({ description: 'The ID of the site.' }))
    .exactOptional(),
})

export type UpdateDeviceRequest = z.infer<typeof UpdateDeviceRequestSchema>

export const UpdateGlobalNetworkRequestSchema = z.object({
  Description: z
    .intersection(
      ConstrainedStringSchema,
      z
        .any()
        .meta({
          description:
            '<p>A description of the global network.</p> <p>Constraints: Maximum length of 256 characters.</p>',
        }),
    )
    .exactOptional(),
})

export type UpdateGlobalNetworkRequest = z.infer<typeof UpdateGlobalNetworkRequestSchema>

export const UpdateLinkRequestSchema = z.object({
  Description: z
    .intersection(
      ConstrainedStringSchema,
      z
        .any()
        .meta({
          description:
            '<p>A description of the link.</p> <p>Constraints: Maximum length of 256 characters.</p>',
        }),
    )
    .exactOptional(),
  Type: z
    .intersection(
      ConstrainedStringSchema,
      z
        .any()
        .meta({
          description:
            '<p>The type of the link.</p> <p>Constraints: Maximum length of 128 characters.</p>',
        }),
    )
    .exactOptional(),
  Bandwidth: z
    .intersection(
      BandwidthSchema,
      z.any().meta({ description: 'The upload and download speed in Mbps. ' }),
    )
    .exactOptional(),
  Provider: z
    .intersection(
      ConstrainedStringSchema,
      z
        .any()
        .meta({
          description:
            '<p>The provider of the link.</p> <p>Constraints: Maximum length of 128 characters.</p>',
        }),
    )
    .exactOptional(),
})

export type UpdateLinkRequest = z.infer<typeof UpdateLinkRequestSchema>

export const UpdateNetworkResourceMetadataRequestSchema = z.object({
  Metadata: z.intersection(
    NetworkResourceMetadataMapSchema,
    z.any().meta({ description: 'The resource metadata.' }),
  ),
})

export type UpdateNetworkResourceMetadataRequest = z.infer<
  typeof UpdateNetworkResourceMetadataRequestSchema
>

export const UpdateSiteRequestSchema = z.object({
  Description: z
    .intersection(
      ConstrainedStringSchema,
      z
        .any()
        .meta({
          description:
            '<p>A description of your site.</p> <p>Constraints: Maximum length of 256 characters.</p>',
        }),
    )
    .exactOptional(),
  Location: z
    .intersection(
      LocationSchema,
      z
        .any()
        .meta({
          description:
            '<p>The site location:</p> <ul> <li> <p> <code>Address</code>: The physical address of the site.</p> </li> <li> <p> <code>Latitude</code>: The latitude of the site. </p> </li> <li> <p> <code>Longitude</code>: The longitude of the site.</p> </li> </ul>',
        }),
    )
    .exactOptional(),
})

export type UpdateSiteRequest = z.infer<typeof UpdateSiteRequestSchema>

export const UpdateVpcAttachmentRequestSchema = z.object({
  AddSubnetArns: z
    .intersection(
      SubnetArnListSchema,
      z.any().meta({ description: 'Adds a subnet ARN to the VPC attachment.' }),
    )
    .exactOptional(),
  RemoveSubnetArns: z
    .intersection(
      SubnetArnListSchema,
      z.any().meta({ description: 'Removes a subnet ARN from the attachment.' }),
    )
    .exactOptional(),
  Options: z
    .intersection(
      VpcOptionsSchema,
      z.any().meta({ description: 'Additional options for updating the VPC attachment. ' }),
    )
    .exactOptional(),
})

export type UpdateVpcAttachmentRequest = z.infer<typeof UpdateVpcAttachmentRequestSchema>

export const XAmzContentSha256ParamsSchema = z.string()
export const XAmzDateParamsSchema = z.string()
export const XAmzAlgorithmParamsSchema = z.string()
export const XAmzCredentialParamsSchema = z.string()
export const XAmzSecurityTokenParamsSchema = z.string()
export const XAmzSignatureParamsSchema = z.string()
export const XAmzSignedHeadersParamsSchema = z.string()

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}

export const postAttachmentsAttachmentIdAcceptHandler = defineHandler({
  param: z.object({
    attachmentId: z
      .string()
      .regex(/^attachment-([0-9a-f]{8,17})$/)
      .min(0)
      .max(50),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: AcceptAttachmentResponseSchema,
})

export const deleteAttachmentsAttachmentIdHandler = defineHandler({
  param: z.object({
    attachmentId: z
      .string()
      .regex(/^attachment-([0-9a-f]{8,17})$/)
      .min(0)
      .max(50),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: DeleteAttachmentResponseSchema,
})

export const getAttachmentsHandler = defineHandler({
  query: z.object({
    coreNetworkId: z
      .string()
      .regex(/^core-network-([0-9a-f]{8,17})$/)
      .min(0)
      .max(50)
      .exactOptional(),
    attachmentType: z
      .enum(['CONNECT', 'SITE_TO_SITE_VPN', 'VPC', 'TRANSIT_GATEWAY_ROUTE_TABLE'])
      .exactOptional(),
    edgeLocation: z
      .string()
      .regex(/[\s\S]*/)
      .min(1)
      .max(63)
      .exactOptional(),
    state: z
      .enum([
        'REJECTED',
        'PENDING_ATTACHMENT_ACCEPTANCE',
        'CREATING',
        'FAILED',
        'AVAILABLE',
        'UPDATING',
        'PENDING_NETWORK_UPDATE',
        'PENDING_TAG_ACCEPTANCE',
        'DELETING',
      ])
      .exactOptional(),
    maxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(500),
      )
      .exactOptional(),
    nextToken: z
      .string()
      .regex(/[\s\S]*/)
      .min(0)
      .max(2048)
      .exactOptional(),
    MaxResults: z.string().exactOptional(),
    NextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: ListAttachmentsResponseSchema,
})

export const postAttachmentsAttachmentIdRejectHandler = defineHandler({
  param: z.object({
    attachmentId: z
      .string()
      .regex(/^attachment-([0-9a-f]{8,17})$/)
      .min(0)
      .max(50),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: RejectAttachmentResponseSchema,
})

export const getGlobalNetworksGlobalNetworkIdConnectPeerAssociationsHandler = defineHandler({
  param: z.object({
    globalNetworkId: z
      .string()
      .regex(/[\s\S]*/)
      .min(0)
      .max(50),
  }),
  query: z.object({
    connectPeerIds: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(ConnectPeerIdSchema),
      )
      .exactOptional(),
    maxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(500),
      )
      .exactOptional(),
    nextToken: z
      .string()
      .regex(/[\s\S]*/)
      .min(0)
      .max(2048)
      .exactOptional(),
    MaxResults: z.string().exactOptional(),
    NextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: GetConnectPeerAssociationsResponseSchema,
})

export const postGlobalNetworksGlobalNetworkIdConnectPeerAssociationsHandler = defineHandler({
  param: z.object({
    globalNetworkId: z
      .string()
      .regex(/[\s\S]*/)
      .min(0)
      .max(50),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    ConnectPeerId: z
      .string()
      .regex(/^connect-peer-([0-9a-f]{8,17})$/)
      .min(0)
      .max(50)
      .meta({ description: 'The ID of the Connect peer.' }),
    DeviceId: z
      .string()
      .regex(/[\s\S]*/)
      .min(0)
      .max(50)
      .meta({ description: 'The ID of the device.' }),
    LinkId: z
      .string()
      .regex(/[\s\S]*/)
      .min(0)
      .max(50)
      .meta({ description: 'The ID of the link.' })
      .exactOptional(),
  }),
  response: AssociateConnectPeerResponseSchema,
})

export const getGlobalNetworksGlobalNetworkIdCustomerGatewayAssociationsHandler = defineHandler({
  param: z.object({
    globalNetworkId: z
      .string()
      .regex(/[\s\S]*/)
      .min(0)
      .max(50),
  }),
  query: z.object({
    customerGatewayArns: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(CustomerGatewayArnSchema),
      )
      .exactOptional(),
    maxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(500),
      )
      .exactOptional(),
    nextToken: z
      .string()
      .regex(/[\s\S]*/)
      .min(0)
      .max(2048)
      .exactOptional(),
    MaxResults: z.string().exactOptional(),
    NextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: GetCustomerGatewayAssociationsResponseSchema,
})

export const postGlobalNetworksGlobalNetworkIdCustomerGatewayAssociationsHandler = defineHandler({
  param: z.object({
    globalNetworkId: z
      .string()
      .regex(/[\s\S]*/)
      .min(0)
      .max(50),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    CustomerGatewayArn: z
      .string()
      .regex(/[\s\S]*/)
      .min(0)
      .max(500)
      .meta({ description: 'The Amazon Resource Name (ARN) of the customer gateway.' }),
    DeviceId: z
      .string()
      .regex(/[\s\S]*/)
      .min(0)
      .max(50)
      .meta({ description: 'The ID of the device.' }),
    LinkId: z
      .string()
      .regex(/[\s\S]*/)
      .min(0)
      .max(50)
      .meta({ description: 'The ID of the link.' })
      .exactOptional(),
  }),
  response: AssociateCustomerGatewayResponseSchema,
})

export const getGlobalNetworksGlobalNetworkIdLinkAssociationsHandler = defineHandler({
  param: z.object({
    globalNetworkId: z
      .string()
      .regex(/[\s\S]*/)
      .min(0)
      .max(50),
  }),
  query: z.object({
    deviceId: z
      .string()
      .regex(/[\s\S]*/)
      .min(0)
      .max(50)
      .exactOptional(),
    linkId: z
      .string()
      .regex(/[\s\S]*/)
      .min(0)
      .max(50)
      .exactOptional(),
    maxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(500),
      )
      .exactOptional(),
    nextToken: z
      .string()
      .regex(/[\s\S]*/)
      .min(0)
      .max(2048)
      .exactOptional(),
    MaxResults: z.string().exactOptional(),
    NextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: GetLinkAssociationsResponseSchema,
})

export const postGlobalNetworksGlobalNetworkIdLinkAssociationsHandler = defineHandler({
  param: z.object({
    globalNetworkId: z
      .string()
      .regex(/[\s\S]*/)
      .min(0)
      .max(50),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    DeviceId: z
      .string()
      .regex(/[\s\S]*/)
      .min(0)
      .max(50)
      .meta({ description: 'The ID of the device.' }),
    LinkId: z
      .string()
      .regex(/[\s\S]*/)
      .min(0)
      .max(50)
      .meta({ description: 'The ID of the link.' }),
  }),
  response: AssociateLinkResponseSchema,
})

export const getGlobalNetworksGlobalNetworkIdTransitGatewayConnectPeerAssociationsHandler =
  defineHandler({
    param: z.object({
      globalNetworkId: z
        .string()
        .regex(/[\s\S]*/)
        .min(0)
        .max(50),
    }),
    query: z.object({
      transitGatewayConnectPeerArns: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(TransitGatewayConnectPeerArnSchema),
        )
        .exactOptional(),
      maxResults: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(500),
        )
        .exactOptional(),
      nextToken: z
        .string()
        .regex(/[\s\S]*/)
        .min(0)
        .max(2048)
        .exactOptional(),
      MaxResults: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
    }),
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
    }),
    response: GetTransitGatewayConnectPeerAssociationsResponseSchema,
  })

export const postGlobalNetworksGlobalNetworkIdTransitGatewayConnectPeerAssociationsHandler =
  defineHandler({
    param: z.object({
      globalNetworkId: z
        .string()
        .regex(/[\s\S]*/)
        .min(0)
        .max(50),
    }),
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
    }),
    json: z.object({
      TransitGatewayConnectPeerArn: z
        .string()
        .regex(/[\s\S]*/)
        .min(0)
        .max(500)
        .meta({ description: 'The Amazon Resource Name (ARN) of the Connect peer.' }),
      DeviceId: z
        .string()
        .regex(/[\s\S]*/)
        .min(0)
        .max(50)
        .meta({ description: 'The ID of the device.' }),
      LinkId: z
        .string()
        .regex(/[\s\S]*/)
        .min(0)
        .max(50)
        .meta({ description: 'The ID of the link.' })
        .exactOptional(),
    }),
    response: AssociateTransitGatewayConnectPeerResponseSchema,
  })

export const getGlobalNetworksGlobalNetworkIdConnectionsHandler = defineHandler({
  param: z.object({
    globalNetworkId: z
      .string()
      .regex(/[\s\S]*/)
      .min(0)
      .max(50),
  }),
  query: z.object({
    connectionIds: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(ConnectionIdSchema),
      )
      .exactOptional(),
    deviceId: z
      .string()
      .regex(/[\s\S]*/)
      .min(0)
      .max(50)
      .exactOptional(),
    maxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(500),
      )
      .exactOptional(),
    nextToken: z
      .string()
      .regex(/[\s\S]*/)
      .min(0)
      .max(2048)
      .exactOptional(),
    MaxResults: z.string().exactOptional(),
    NextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: GetConnectionsResponseSchema,
})

export const postGlobalNetworksGlobalNetworkIdConnectionsHandler = defineHandler({
  param: z.object({
    globalNetworkId: z
      .string()
      .regex(/[\s\S]*/)
      .min(0)
      .max(50),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    DeviceId: z
      .string()
      .regex(/[\s\S]*/)
      .min(0)
      .max(50)
      .meta({ description: 'The ID of the first device in the connection.' }),
    ConnectedDeviceId: z
      .string()
      .regex(/[\s\S]*/)
      .min(0)
      .max(50)
      .meta({ description: 'The ID of the second device in the connection.' }),
    LinkId: z
      .string()
      .regex(/[\s\S]*/)
      .min(0)
      .max(50)
      .meta({ description: 'The ID of the link for the first device.' })
      .exactOptional(),
    ConnectedLinkId: z
      .string()
      .regex(/[\s\S]*/)
      .min(0)
      .max(50)
      .meta({ description: 'The ID of the link for the second device.' })
      .exactOptional(),
    Description: z
      .string()
      .regex(/[\s\S]*/)
      .min(0)
      .max(256)
      .meta({
        description:
          '<p>A description of the connection.</p> <p>Length Constraints: Maximum length of 256 characters.</p>',
      })
      .exactOptional(),
    Tags: z
      .array(TagSchema)
      .meta({ description: 'The tags to apply to the resource during creation.' })
      .exactOptional(),
  }),
  response: CreateConnectionResponseSchema,
})

export const getGlobalNetworksGlobalNetworkIdDevicesHandler = defineHandler({
  param: z.object({
    globalNetworkId: z
      .string()
      .regex(/[\s\S]*/)
      .min(0)
      .max(50),
  }),
  query: z.object({
    deviceIds: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(DeviceIdSchema),
      )
      .exactOptional(),
    siteId: z
      .string()
      .regex(/[\s\S]*/)
      .min(0)
      .max(50)
      .exactOptional(),
    maxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(500),
      )
      .exactOptional(),
    nextToken: z
      .string()
      .regex(/[\s\S]*/)
      .min(0)
      .max(2048)
      .exactOptional(),
    MaxResults: z.string().exactOptional(),
    NextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: GetDevicesResponseSchema,
})

export const postGlobalNetworksGlobalNetworkIdDevicesHandler = defineHandler({
  param: z.object({
    globalNetworkId: z
      .string()
      .regex(/[\s\S]*/)
      .min(0)
      .max(50),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    AWSLocation: z
      .object({
        Zone: z
          .intersection(
            ConstrainedStringSchema,
            z
              .any()
              .meta({
                description:
                  'The Zone that the device is located in. Specify the ID of an Availability Zone, Local Zone, Wavelength Zone, or an Outpost.',
              }),
          )
          .exactOptional(),
        SubnetArn: z
          .intersection(
            SubnetArnSchema,
            z
              .any()
              .meta({
                description:
                  'The Amazon Resource Name (ARN) of the subnet that the device is located in.',
              }),
          )
          .exactOptional(),
      })
      .meta({ description: 'Specifies a location in Amazon Web Services.' })
      .exactOptional(),
    Description: z
      .string()
      .regex(/[\s\S]*/)
      .min(0)
      .max(256)
      .meta({
        description:
          '<p>A description of the device.</p> <p>Constraints: Maximum length of 256 characters.</p>',
      })
      .exactOptional(),
    Type: z
      .string()
      .regex(/[\s\S]*/)
      .min(0)
      .max(256)
      .meta({ description: 'The type of the device.' })
      .exactOptional(),
    Vendor: z
      .string()
      .regex(/[\s\S]*/)
      .min(0)
      .max(256)
      .meta({
        description:
          '<p>The vendor of the device.</p> <p>Constraints: Maximum length of 128 characters.</p>',
      })
      .exactOptional(),
    Model: z
      .string()
      .regex(/[\s\S]*/)
      .min(0)
      .max(256)
      .meta({
        description:
          '<p>The model of the device.</p> <p>Constraints: Maximum length of 128 characters.</p>',
      })
      .exactOptional(),
    SerialNumber: z
      .string()
      .regex(/[\s\S]*/)
      .min(0)
      .max(256)
      .meta({
        description:
          '<p>The serial number of the device.</p> <p>Constraints: Maximum length of 128 characters.</p>',
      })
      .exactOptional(),
    Location: z
      .object({
        Address: z
          .intersection(
            ConstrainedStringSchema,
            z.any().meta({ description: 'The physical address.' }),
          )
          .exactOptional(),
        Latitude: z
          .intersection(ConstrainedStringSchema, z.any().meta({ description: 'The latitude.' }))
          .exactOptional(),
        Longitude: z
          .intersection(ConstrainedStringSchema, z.any().meta({ description: 'The longitude.' }))
          .exactOptional(),
      })
      .meta({ description: 'Describes a location.' })
      .exactOptional(),
    SiteId: z
      .string()
      .regex(/[\s\S]*/)
      .min(0)
      .max(50)
      .meta({ description: 'The ID of the site.' })
      .exactOptional(),
    Tags: z
      .array(TagSchema)
      .meta({ description: 'The tags to apply to the resource during creation.' })
      .exactOptional(),
  }),
  response: CreateDeviceResponseSchema,
})

export const getGlobalNetworksHandler = defineHandler({
  query: z.object({
    globalNetworkIds: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(GlobalNetworkIdSchema),
      )
      .exactOptional(),
    maxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(500),
      )
      .exactOptional(),
    nextToken: z
      .string()
      .regex(/[\s\S]*/)
      .min(0)
      .max(2048)
      .exactOptional(),
    MaxResults: z.string().exactOptional(),
    NextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: DescribeGlobalNetworksResponseSchema,
})

export const postGlobalNetworksHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    Description: z
      .string()
      .regex(/[\s\S]*/)
      .min(0)
      .max(256)
      .meta({
        description:
          '<p>A description of the global network.</p> <p>Constraints: Maximum length of 256 characters.</p>',
      })
      .exactOptional(),
    Tags: z
      .array(TagSchema)
      .meta({ description: 'The tags to apply to the resource during creation.' })
      .exactOptional(),
  }),
  response: CreateGlobalNetworkResponseSchema,
})

export const getGlobalNetworksGlobalNetworkIdLinksHandler = defineHandler({
  param: z.object({
    globalNetworkId: z
      .string()
      .regex(/[\s\S]*/)
      .min(0)
      .max(50),
  }),
  query: z.object({
    linkIds: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(LinkIdSchema),
      )
      .exactOptional(),
    siteId: z
      .string()
      .regex(/[\s\S]*/)
      .min(0)
      .max(50)
      .exactOptional(),
    type: z
      .string()
      .regex(/[\s\S]*/)
      .min(0)
      .max(256)
      .exactOptional(),
    provider: z
      .string()
      .regex(/[\s\S]*/)
      .min(0)
      .max(256)
      .exactOptional(),
    maxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(500),
      )
      .exactOptional(),
    nextToken: z
      .string()
      .regex(/[\s\S]*/)
      .min(0)
      .max(2048)
      .exactOptional(),
    MaxResults: z.string().exactOptional(),
    NextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: GetLinksResponseSchema,
})

export const postGlobalNetworksGlobalNetworkIdLinksHandler = defineHandler({
  param: z.object({
    globalNetworkId: z
      .string()
      .regex(/[\s\S]*/)
      .min(0)
      .max(50),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    Description: z
      .string()
      .regex(/[\s\S]*/)
      .min(0)
      .max(256)
      .meta({
        description:
          '<p>A description of the link.</p> <p>Constraints: Maximum length of 256 characters.</p>',
      })
      .exactOptional(),
    Type: z
      .string()
      .regex(/[\s\S]*/)
      .min(0)
      .max(256)
      .meta({
        description:
          '<p>The type of the link.</p> <p>Constraints: Maximum length of 128 characters. Cannot include the following characters: | \\ ^</p>',
      })
      .exactOptional(),
    Bandwidth: z
      .object({
        UploadSpeed: z
          .intersection(IntegerSchema, z.any().meta({ description: 'Upload speed in Mbps.' }))
          .exactOptional(),
        DownloadSpeed: z
          .intersection(IntegerSchema, z.any().meta({ description: 'Download speed in Mbps.' }))
          .exactOptional(),
      })
      .meta({ description: 'Describes bandwidth information.' }),
    Provider: z
      .string()
      .regex(/[\s\S]*/)
      .min(0)
      .max(256)
      .meta({
        description:
          '<p>The provider of the link.</p> <p>Constraints: Maximum length of 128 characters. Cannot include the following characters: | \\ ^</p>',
      })
      .exactOptional(),
    SiteId: z
      .string()
      .regex(/[\s\S]*/)
      .min(0)
      .max(50)
      .meta({ description: 'The ID of the site.' }),
    Tags: z
      .array(TagSchema)
      .meta({ description: 'The tags to apply to the resource during creation.' })
      .exactOptional(),
  }),
  response: CreateLinkResponseSchema,
})

export const getGlobalNetworksGlobalNetworkIdSitesHandler = defineHandler({
  param: z.object({
    globalNetworkId: z
      .string()
      .regex(/[\s\S]*/)
      .min(0)
      .max(50),
  }),
  query: z.object({
    siteIds: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(SiteIdSchema),
      )
      .exactOptional(),
    maxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(500),
      )
      .exactOptional(),
    nextToken: z
      .string()
      .regex(/[\s\S]*/)
      .min(0)
      .max(2048)
      .exactOptional(),
    MaxResults: z.string().exactOptional(),
    NextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: GetSitesResponseSchema,
})

export const postGlobalNetworksGlobalNetworkIdSitesHandler = defineHandler({
  param: z.object({
    globalNetworkId: z
      .string()
      .regex(/[\s\S]*/)
      .min(0)
      .max(50),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    Description: z
      .string()
      .regex(/[\s\S]*/)
      .min(0)
      .max(256)
      .meta({
        description:
          '<p>A description of your site.</p> <p>Constraints: Maximum length of 256 characters.</p>',
      })
      .exactOptional(),
    Location: z
      .object({
        Address: z
          .intersection(
            ConstrainedStringSchema,
            z.any().meta({ description: 'The physical address.' }),
          )
          .exactOptional(),
        Latitude: z
          .intersection(ConstrainedStringSchema, z.any().meta({ description: 'The latitude.' }))
          .exactOptional(),
        Longitude: z
          .intersection(ConstrainedStringSchema, z.any().meta({ description: 'The longitude.' }))
          .exactOptional(),
      })
      .meta({ description: 'Describes a location.' })
      .exactOptional(),
    Tags: z
      .array(TagSchema)
      .meta({ description: 'The tags to apply to the resource during creation.' })
      .exactOptional(),
  }),
  response: CreateSiteResponseSchema,
})

export const deleteGlobalNetworksGlobalNetworkIdConnectionsConnectionIdHandler = defineHandler({
  param: z.object({
    globalNetworkId: z
      .string()
      .regex(/[\s\S]*/)
      .min(0)
      .max(50),
    connectionId: z
      .string()
      .regex(/[\s\S]*/)
      .min(0)
      .max(50),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: DeleteConnectionResponseSchema,
})

export const patchGlobalNetworksGlobalNetworkIdConnectionsConnectionIdHandler = defineHandler({
  param: z.object({
    globalNetworkId: z
      .string()
      .regex(/[\s\S]*/)
      .min(0)
      .max(50),
    connectionId: z
      .string()
      .regex(/[\s\S]*/)
      .min(0)
      .max(50),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    LinkId: z
      .string()
      .regex(/[\s\S]*/)
      .min(0)
      .max(50)
      .meta({ description: 'The ID of the link for the first device in the connection.' })
      .exactOptional(),
    ConnectedLinkId: z
      .string()
      .regex(/[\s\S]*/)
      .min(0)
      .max(50)
      .meta({ description: 'The ID of the link for the second device in the connection.' })
      .exactOptional(),
    Description: z
      .string()
      .regex(/[\s\S]*/)
      .min(0)
      .max(256)
      .meta({
        description:
          '<p>A description of the connection.</p> <p>Length Constraints: Maximum length of 256 characters.</p>',
      })
      .exactOptional(),
  }),
  response: UpdateConnectionResponseSchema,
})

export const deleteGlobalNetworksGlobalNetworkIdDevicesDeviceIdHandler = defineHandler({
  param: z.object({
    globalNetworkId: z
      .string()
      .regex(/[\s\S]*/)
      .min(0)
      .max(50),
    deviceId: z
      .string()
      .regex(/[\s\S]*/)
      .min(0)
      .max(50),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: DeleteDeviceResponseSchema,
})

export const patchGlobalNetworksGlobalNetworkIdDevicesDeviceIdHandler = defineHandler({
  param: z.object({
    globalNetworkId: z
      .string()
      .regex(/[\s\S]*/)
      .min(0)
      .max(50),
    deviceId: z
      .string()
      .regex(/[\s\S]*/)
      .min(0)
      .max(50),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    AWSLocation: z
      .object({
        Zone: z
          .intersection(
            ConstrainedStringSchema,
            z
              .any()
              .meta({
                description:
                  'The Zone that the device is located in. Specify the ID of an Availability Zone, Local Zone, Wavelength Zone, or an Outpost.',
              }),
          )
          .exactOptional(),
        SubnetArn: z
          .intersection(
            SubnetArnSchema,
            z
              .any()
              .meta({
                description:
                  'The Amazon Resource Name (ARN) of the subnet that the device is located in.',
              }),
          )
          .exactOptional(),
      })
      .meta({ description: 'Specifies a location in Amazon Web Services.' })
      .exactOptional(),
    Description: z
      .string()
      .regex(/[\s\S]*/)
      .min(0)
      .max(256)
      .meta({
        description:
          '<p>A description of the device.</p> <p>Constraints: Maximum length of 256 characters.</p>',
      })
      .exactOptional(),
    Type: z
      .string()
      .regex(/[\s\S]*/)
      .min(0)
      .max(256)
      .meta({ description: 'The type of the device.' })
      .exactOptional(),
    Vendor: z
      .string()
      .regex(/[\s\S]*/)
      .min(0)
      .max(256)
      .meta({
        description:
          '<p>The vendor of the device.</p> <p>Constraints: Maximum length of 128 characters.</p>',
      })
      .exactOptional(),
    Model: z
      .string()
      .regex(/[\s\S]*/)
      .min(0)
      .max(256)
      .meta({
        description:
          '<p>The model of the device.</p> <p>Constraints: Maximum length of 128 characters.</p>',
      })
      .exactOptional(),
    SerialNumber: z
      .string()
      .regex(/[\s\S]*/)
      .min(0)
      .max(256)
      .meta({
        description:
          '<p>The serial number of the device.</p> <p>Constraints: Maximum length of 128 characters.</p>',
      })
      .exactOptional(),
    Location: z
      .object({
        Address: z
          .intersection(
            ConstrainedStringSchema,
            z.any().meta({ description: 'The physical address.' }),
          )
          .exactOptional(),
        Latitude: z
          .intersection(ConstrainedStringSchema, z.any().meta({ description: 'The latitude.' }))
          .exactOptional(),
        Longitude: z
          .intersection(ConstrainedStringSchema, z.any().meta({ description: 'The longitude.' }))
          .exactOptional(),
      })
      .meta({ description: 'Describes a location.' })
      .exactOptional(),
    SiteId: z
      .string()
      .regex(/[\s\S]*/)
      .min(0)
      .max(50)
      .meta({ description: 'The ID of the site.' })
      .exactOptional(),
  }),
  response: UpdateDeviceResponseSchema,
})

export const deleteGlobalNetworksGlobalNetworkIdHandler = defineHandler({
  param: z.object({
    globalNetworkId: z
      .string()
      .regex(/[\s\S]*/)
      .min(0)
      .max(50),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: DeleteGlobalNetworkResponseSchema,
})

export const patchGlobalNetworksGlobalNetworkIdHandler = defineHandler({
  param: z.object({
    globalNetworkId: z
      .string()
      .regex(/[\s\S]*/)
      .min(0)
      .max(50),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    Description: z
      .string()
      .regex(/[\s\S]*/)
      .min(0)
      .max(256)
      .meta({
        description:
          '<p>A description of the global network.</p> <p>Constraints: Maximum length of 256 characters.</p>',
      })
      .exactOptional(),
  }),
  response: UpdateGlobalNetworkResponseSchema,
})

export const deleteGlobalNetworksGlobalNetworkIdLinksLinkIdHandler = defineHandler({
  param: z.object({
    globalNetworkId: z
      .string()
      .regex(/[\s\S]*/)
      .min(0)
      .max(50),
    linkId: z
      .string()
      .regex(/[\s\S]*/)
      .min(0)
      .max(50),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: DeleteLinkResponseSchema,
})

export const patchGlobalNetworksGlobalNetworkIdLinksLinkIdHandler = defineHandler({
  param: z.object({
    globalNetworkId: z
      .string()
      .regex(/[\s\S]*/)
      .min(0)
      .max(50),
    linkId: z
      .string()
      .regex(/[\s\S]*/)
      .min(0)
      .max(50),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    Description: z
      .string()
      .regex(/[\s\S]*/)
      .min(0)
      .max(256)
      .meta({
        description:
          '<p>A description of the link.</p> <p>Constraints: Maximum length of 256 characters.</p>',
      })
      .exactOptional(),
    Type: z
      .string()
      .regex(/[\s\S]*/)
      .min(0)
      .max(256)
      .meta({
        description:
          '<p>The type of the link.</p> <p>Constraints: Maximum length of 128 characters.</p>',
      })
      .exactOptional(),
    Bandwidth: z
      .object({
        UploadSpeed: z
          .intersection(IntegerSchema, z.any().meta({ description: 'Upload speed in Mbps.' }))
          .exactOptional(),
        DownloadSpeed: z
          .intersection(IntegerSchema, z.any().meta({ description: 'Download speed in Mbps.' }))
          .exactOptional(),
      })
      .meta({ description: 'Describes bandwidth information.' })
      .exactOptional(),
    Provider: z
      .string()
      .regex(/[\s\S]*/)
      .min(0)
      .max(256)
      .meta({
        description:
          '<p>The provider of the link.</p> <p>Constraints: Maximum length of 128 characters.</p>',
      })
      .exactOptional(),
  }),
  response: UpdateLinkResponseSchema,
})

export const deleteGlobalNetworksGlobalNetworkIdSitesSiteIdHandler = defineHandler({
  param: z.object({
    globalNetworkId: z
      .string()
      .regex(/[\s\S]*/)
      .min(0)
      .max(50),
    siteId: z
      .string()
      .regex(/[\s\S]*/)
      .min(0)
      .max(50),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: DeleteSiteResponseSchema,
})

export const patchGlobalNetworksGlobalNetworkIdSitesSiteIdHandler = defineHandler({
  param: z.object({
    globalNetworkId: z
      .string()
      .regex(/[\s\S]*/)
      .min(0)
      .max(50),
    siteId: z
      .string()
      .regex(/[\s\S]*/)
      .min(0)
      .max(50),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    Description: z
      .string()
      .regex(/[\s\S]*/)
      .min(0)
      .max(256)
      .meta({
        description:
          '<p>A description of your site.</p> <p>Constraints: Maximum length of 256 characters.</p>',
      })
      .exactOptional(),
    Location: z
      .object({
        Address: z
          .intersection(
            ConstrainedStringSchema,
            z.any().meta({ description: 'The physical address.' }),
          )
          .exactOptional(),
        Latitude: z
          .intersection(ConstrainedStringSchema, z.any().meta({ description: 'The latitude.' }))
          .exactOptional(),
        Longitude: z
          .intersection(ConstrainedStringSchema, z.any().meta({ description: 'The longitude.' }))
          .exactOptional(),
      })
      .meta({ description: 'Describes a location.' })
      .exactOptional(),
  }),
  response: UpdateSiteResponseSchema,
})

export const deleteGlobalNetworksGlobalNetworkIdTransitGatewayRegistrationsTransitGatewayArnHandler =
  defineHandler({
    param: z.object({
      globalNetworkId: z
        .string()
        .regex(/[\s\S]*/)
        .min(0)
        .max(50),
      transitGatewayArn: z
        .string()
        .regex(/[\s\S]*/)
        .min(0)
        .max(500),
    }),
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
    }),
    response: DeregisterTransitGatewayResponseSchema,
  })

export const deleteGlobalNetworksGlobalNetworkIdConnectPeerAssociationsConnectPeerIdHandler =
  defineHandler({
    param: z.object({
      globalNetworkId: z
        .string()
        .regex(/[\s\S]*/)
        .min(0)
        .max(50),
      connectPeerId: z
        .string()
        .regex(/^connect-peer-([0-9a-f]{8,17})$/)
        .min(0)
        .max(50),
    }),
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
    }),
    response: DisassociateConnectPeerResponseSchema,
  })

export const deleteGlobalNetworksGlobalNetworkIdCustomerGatewayAssociationsCustomerGatewayArnHandler =
  defineHandler({
    param: z.object({
      globalNetworkId: z
        .string()
        .regex(/[\s\S]*/)
        .min(0)
        .max(50),
      customerGatewayArn: z
        .string()
        .regex(/[\s\S]*/)
        .min(0)
        .max(500),
    }),
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
    }),
    response: DisassociateCustomerGatewayResponseSchema,
  })

export const deleteGlobalNetworksGlobalNetworkIdLinkAssociationsDeviceIdLinkIdHandler =
  defineHandler({
    param: z.object({
      globalNetworkId: z
        .string()
        .regex(/[\s\S]*/)
        .min(0)
        .max(50),
    }),
    query: z.object({
      deviceId: z
        .string()
        .regex(/[\s\S]*/)
        .min(0)
        .max(50),
      linkId: z
        .string()
        .regex(/[\s\S]*/)
        .min(0)
        .max(50),
    }),
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
    }),
    response: DisassociateLinkResponseSchema,
  })

export const deleteGlobalNetworksGlobalNetworkIdTransitGatewayConnectPeerAssociationsTransitGatewayConnectPeerArnHandler =
  defineHandler({
    param: z.object({
      globalNetworkId: z
        .string()
        .regex(/[\s\S]*/)
        .min(0)
        .max(50),
      transitGatewayConnectPeerArn: z
        .string()
        .regex(/[\s\S]*/)
        .min(0)
        .max(500),
    }),
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
    }),
    response: DisassociateTransitGatewayConnectPeerResponseSchema,
  })

export const getGlobalNetworksGlobalNetworkIdNetworkResourceCountHandler = defineHandler({
  param: z.object({
    globalNetworkId: z
      .string()
      .regex(/[\s\S]*/)
      .min(0)
      .max(50),
  }),
  query: z.object({
    resourceType: z
      .string()
      .regex(/[\s\S]*/)
      .min(0)
      .max(256)
      .exactOptional(),
    maxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(500),
      )
      .exactOptional(),
    nextToken: z
      .string()
      .regex(/[\s\S]*/)
      .min(0)
      .max(2048)
      .exactOptional(),
    MaxResults: z.string().exactOptional(),
    NextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: GetNetworkResourceCountsResponseSchema,
})

export const getGlobalNetworksGlobalNetworkIdNetworkResourceRelationshipsHandler = defineHandler({
  param: z.object({
    globalNetworkId: z
      .string()
      .regex(/[\s\S]*/)
      .min(0)
      .max(50),
  }),
  query: z.object({
    coreNetworkId: z
      .string()
      .regex(/^core-network-([0-9a-f]{8,17})$/)
      .min(0)
      .max(50)
      .exactOptional(),
    registeredGatewayArn: z
      .string()
      .regex(/[\s\S]*/)
      .min(0)
      .max(1500)
      .exactOptional(),
    awsRegion: z
      .string()
      .regex(/[\s\S]*/)
      .min(1)
      .max(63)
      .exactOptional(),
    accountId: z
      .string()
      .regex(/[\s\S]*/)
      .length(12)
      .exactOptional(),
    resourceType: z
      .string()
      .regex(/[\s\S]*/)
      .min(0)
      .max(256)
      .exactOptional(),
    resourceArn: z
      .string()
      .regex(/[\s\S]*/)
      .min(0)
      .max(1500)
      .exactOptional(),
    maxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(500),
      )
      .exactOptional(),
    nextToken: z
      .string()
      .regex(/[\s\S]*/)
      .min(0)
      .max(2048)
      .exactOptional(),
    MaxResults: z.string().exactOptional(),
    NextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: GetNetworkResourceRelationshipsResponseSchema,
})

export const getGlobalNetworksGlobalNetworkIdNetworkResourcesHandler = defineHandler({
  param: z.object({
    globalNetworkId: z
      .string()
      .regex(/[\s\S]*/)
      .min(0)
      .max(50),
  }),
  query: z.object({
    coreNetworkId: z
      .string()
      .regex(/^core-network-([0-9a-f]{8,17})$/)
      .min(0)
      .max(50)
      .exactOptional(),
    registeredGatewayArn: z
      .string()
      .regex(/[\s\S]*/)
      .min(0)
      .max(1500)
      .exactOptional(),
    awsRegion: z
      .string()
      .regex(/[\s\S]*/)
      .min(1)
      .max(63)
      .exactOptional(),
    accountId: z
      .string()
      .regex(/[\s\S]*/)
      .length(12)
      .exactOptional(),
    resourceType: z
      .string()
      .regex(/[\s\S]*/)
      .min(0)
      .max(256)
      .exactOptional(),
    resourceArn: z
      .string()
      .regex(/[\s\S]*/)
      .min(0)
      .max(1500)
      .exactOptional(),
    maxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(500),
      )
      .exactOptional(),
    nextToken: z
      .string()
      .regex(/[\s\S]*/)
      .min(0)
      .max(2048)
      .exactOptional(),
    MaxResults: z.string().exactOptional(),
    NextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: GetNetworkResourcesResponseSchema,
})

export const postGlobalNetworksGlobalNetworkIdNetworkRoutesHandler = defineHandler({
  param: z.object({
    globalNetworkId: z
      .string()
      .regex(/[\s\S]*/)
      .min(0)
      .max(50),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    RouteTableIdentifier: z
      .object({
        TransitGatewayRouteTableArn: z
          .intersection(
            TransitGatewayRouteTableArnSchema,
            z.any().meta({ description: 'The ARN of the transit gateway route table.' }),
          )
          .exactOptional(),
        CoreNetworkSegmentEdge: z
          .intersection(
            CoreNetworkSegmentEdgeIdentifierSchema,
            z.any().meta({ description: 'The segment edge in a core network.' }),
          )
          .exactOptional(),
      })
      .meta({ description: 'Describes a route table.' }),
    ExactCidrMatches: z
      .array(ConstrainedStringSchema)
      .meta({ description: 'An exact CIDR block.' })
      .exactOptional(),
    LongestPrefixMatches: z
      .array(ConstrainedStringSchema)
      .meta({
        description: 'The most specific route that matches the traffic (longest prefix match).',
      })
      .exactOptional(),
    SubnetOfMatches: z
      .array(ConstrainedStringSchema)
      .meta({ description: 'The routes with a subnet that match the specified CIDR filter.' })
      .exactOptional(),
    SupernetOfMatches: z
      .array(ConstrainedStringSchema)
      .meta({
        description:
          'The routes with a CIDR that encompasses the CIDR filter. Example: If you specify 10.0.1.0/30, then the result returns 10.0.1.0/29.',
      })
      .exactOptional(),
    PrefixListIds: z
      .array(ConstrainedStringSchema)
      .meta({ description: 'The IDs of the prefix lists.' })
      .exactOptional(),
    States: z.array(RouteStateSchema).meta({ description: 'The route states.' }).exactOptional(),
    Types: z.array(RouteTypeSchema).meta({ description: 'The route types.' }).exactOptional(),
    DestinationFilters: z
      .record(z.string(), FilterValuesSchema)
      .meta({
        description:
          'Filter by route table destination. Possible Values: TRANSIT_GATEWAY_ATTACHMENT_ID, RESOURCE_ID, or RESOURCE_TYPE.',
      })
      .exactOptional(),
  }),
  response: GetNetworkRoutesResponseSchema,
})

export const getGlobalNetworksGlobalNetworkIdNetworkTelemetryHandler = defineHandler({
  param: z.object({
    globalNetworkId: z
      .string()
      .regex(/[\s\S]*/)
      .min(0)
      .max(50),
  }),
  query: z.object({
    coreNetworkId: z
      .string()
      .regex(/^core-network-([0-9a-f]{8,17})$/)
      .min(0)
      .max(50)
      .exactOptional(),
    registeredGatewayArn: z
      .string()
      .regex(/[\s\S]*/)
      .min(0)
      .max(1500)
      .exactOptional(),
    awsRegion: z
      .string()
      .regex(/[\s\S]*/)
      .min(1)
      .max(63)
      .exactOptional(),
    accountId: z
      .string()
      .regex(/[\s\S]*/)
      .length(12)
      .exactOptional(),
    resourceType: z
      .string()
      .regex(/[\s\S]*/)
      .min(0)
      .max(256)
      .exactOptional(),
    resourceArn: z
      .string()
      .regex(/[\s\S]*/)
      .min(0)
      .max(1500)
      .exactOptional(),
    maxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(500),
      )
      .exactOptional(),
    nextToken: z
      .string()
      .regex(/[\s\S]*/)
      .min(0)
      .max(2048)
      .exactOptional(),
    MaxResults: z.string().exactOptional(),
    NextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: GetNetworkTelemetryResponseSchema,
})

export const getGlobalNetworksGlobalNetworkIdRouteAnalysesRouteAnalysisIdHandler = defineHandler({
  param: z.object({
    globalNetworkId: z
      .string()
      .regex(/[\s\S]*/)
      .min(0)
      .max(50),
    routeAnalysisId: z
      .string()
      .regex(/[\s\S]*/)
      .min(0)
      .max(256),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: GetRouteAnalysisResponseSchema,
})

export const getGlobalNetworksGlobalNetworkIdTransitGatewayRegistrationsHandler = defineHandler({
  param: z.object({
    globalNetworkId: z
      .string()
      .regex(/[\s\S]*/)
      .min(0)
      .max(50),
  }),
  query: z.object({
    transitGatewayArns: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(TransitGatewayArnSchema),
      )
      .exactOptional(),
    maxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(500),
      )
      .exactOptional(),
    nextToken: z
      .string()
      .regex(/[\s\S]*/)
      .min(0)
      .max(2048)
      .exactOptional(),
    MaxResults: z.string().exactOptional(),
    NextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: GetTransitGatewayRegistrationsResponseSchema,
})

export const postGlobalNetworksGlobalNetworkIdTransitGatewayRegistrationsHandler = defineHandler({
  param: z.object({
    globalNetworkId: z
      .string()
      .regex(/[\s\S]*/)
      .min(0)
      .max(50),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    TransitGatewayArn: z
      .string()
      .regex(/[\s\S]*/)
      .min(0)
      .max(500)
      .meta({ description: 'The Amazon Resource Name (ARN) of the transit gateway.' }),
  }),
  response: RegisterTransitGatewayResponseSchema,
})

export const postGlobalNetworksGlobalNetworkIdRouteAnalysesHandler = defineHandler({
  param: z.object({
    globalNetworkId: z
      .string()
      .regex(/[\s\S]*/)
      .min(0)
      .max(50),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    Source: z
      .object({
        TransitGatewayAttachmentArn: z
          .intersection(
            TransitGatewayAttachmentArnSchema,
            z.any().meta({ description: 'The ARN of the transit gateway attachment.' }),
          )
          .exactOptional(),
        IpAddress: z
          .intersection(IPAddressSchema, z.any().meta({ description: 'The IP address.' }))
          .exactOptional(),
      })
      .meta({ description: 'Describes a source or a destination.' }),
    Destination: z
      .object({
        TransitGatewayAttachmentArn: z
          .intersection(
            TransitGatewayAttachmentArnSchema,
            z.any().meta({ description: 'The ARN of the transit gateway attachment.' }),
          )
          .exactOptional(),
        IpAddress: z
          .intersection(IPAddressSchema, z.any().meta({ description: 'The IP address.' }))
          .exactOptional(),
      })
      .meta({ description: 'Describes a source or a destination.' }),
    IncludeReturnPath: z
      .boolean()
      .meta({
        description:
          'Indicates whether to analyze the return path. The default is <code>false</code>.',
      })
      .exactOptional(),
    UseMiddleboxes: z
      .boolean()
      .meta({
        description:
          'Indicates whether to include the location of middlebox appliances in the route analysis. The default is <code>false</code>.',
      })
      .exactOptional(),
  }),
  response: StartRouteAnalysisResponseSchema,
})

export const patchGlobalNetworksGlobalNetworkIdNetworkResourcesResourceArnMetadataHandler =
  defineHandler({
    param: z.object({
      globalNetworkId: z
        .string()
        .regex(/[\s\S]*/)
        .min(0)
        .max(50),
      resourceArn: z
        .string()
        .regex(/[\s\S]*/)
        .min(0)
        .max(1500),
    }),
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
    }),
    json: z.object({
      Metadata: z
        .record(z.string(), ConstrainedStringSchema)
        .meta({ description: 'The resource metadata.' }),
    }),
    response: UpdateNetworkResourceMetadataResponseSchema,
  })

export const postConnectAttachmentsHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    CoreNetworkId: z
      .string()
      .regex(/^core-network-([0-9a-f]{8,17})$/)
      .min(0)
      .max(50)
      .meta({ description: 'The ID of a core network where you want to create the attachment. ' }),
    EdgeLocation: z
      .string()
      .regex(/[\s\S]*/)
      .min(1)
      .max(63)
      .meta({ description: 'The Region where the edge is located.' }),
    TransportAttachmentId: z
      .string()
      .regex(/^attachment-([0-9a-f]{8,17})$/)
      .min(0)
      .max(50)
      .meta({ description: 'The ID of the attachment between the two connections.' }),
    Options: z
      .object({
        Protocol: z
          .intersection(
            TunnelProtocolSchema,
            z.any().meta({ description: 'The protocol used for the attachment connection.' }),
          )
          .exactOptional(),
      })
      .meta({ description: 'Describes a core network Connect attachment options.' }),
    Tags: z
      .array(TagSchema)
      .meta({ description: 'The list of key-value tags associated with the request.' })
      .exactOptional(),
    ClientToken: z
      .string()
      .regex(/[\s\S]*/)
      .min(0)
      .max(256)
      .meta({ description: 'The client token associated with the request.' })
      .exactOptional(),
  }),
  response: CreateConnectAttachmentResponseSchema,
})

export const getConnectAttachmentsAttachmentIdHandler = defineHandler({
  param: z.object({
    attachmentId: z
      .string()
      .regex(/^attachment-([0-9a-f]{8,17})$/)
      .min(0)
      .max(50),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: GetConnectAttachmentResponseSchema,
})

export const getConnectPeersHandler = defineHandler({
  query: z.object({
    coreNetworkId: z
      .string()
      .regex(/^core-network-([0-9a-f]{8,17})$/)
      .min(0)
      .max(50)
      .exactOptional(),
    connectAttachmentId: z
      .string()
      .regex(/^attachment-([0-9a-f]{8,17})$/)
      .min(0)
      .max(50)
      .exactOptional(),
    maxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(500),
      )
      .exactOptional(),
    nextToken: z
      .string()
      .regex(/[\s\S]*/)
      .min(0)
      .max(2048)
      .exactOptional(),
    MaxResults: z.string().exactOptional(),
    NextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: ListConnectPeersResponseSchema,
})

export const postConnectPeersHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    ConnectAttachmentId: z
      .string()
      .regex(/^attachment-([0-9a-f]{8,17})$/)
      .min(0)
      .max(50)
      .meta({ description: 'The ID of the connection attachment.' }),
    CoreNetworkAddress: z
      .string()
      .regex(/[\s\S]*/)
      .min(1)
      .max(50)
      .meta({ description: 'A Connect peer core network address.' })
      .exactOptional(),
    PeerAddress: z
      .string()
      .regex(/[\s\S]*/)
      .min(1)
      .max(50)
      .meta({ description: 'The Connect peer address.' }),
    BgpOptions: z
      .object({
        PeerAsn: z
          .intersection(LongSchema, z.any().meta({ description: 'The Peer ASN of the BGP.' }))
          .exactOptional(),
      })
      .meta({ description: 'Describes the BGP options.' })
      .exactOptional(),
    InsideCidrBlocks: z
      .array(ConstrainedStringSchema)
      .meta({ description: 'The inside IP addresses used for BGP peering.' }),
    Tags: z
      .array(TagSchema)
      .meta({ description: 'The tags associated with the peer request.' })
      .exactOptional(),
    ClientToken: z
      .string()
      .regex(/[\s\S]*/)
      .min(0)
      .max(256)
      .meta({ description: 'The client token associated with the request.' })
      .exactOptional(),
  }),
  response: CreateConnectPeerResponseSchema,
})

export const getConnectPeersConnectPeerIdHandler = defineHandler({
  param: z.object({
    connectPeerId: z
      .string()
      .regex(/^connect-peer-([0-9a-f]{8,17})$/)
      .min(0)
      .max(50),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: GetConnectPeerResponseSchema,
})

export const deleteConnectPeersConnectPeerIdHandler = defineHandler({
  param: z.object({
    connectPeerId: z
      .string()
      .regex(/^connect-peer-([0-9a-f]{8,17})$/)
      .min(0)
      .max(50),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: DeleteConnectPeerResponseSchema,
})

export const getCoreNetworksHandler = defineHandler({
  query: z.object({
    maxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(500),
      )
      .exactOptional(),
    nextToken: z
      .string()
      .regex(/[\s\S]*/)
      .min(0)
      .max(2048)
      .exactOptional(),
    MaxResults: z.string().exactOptional(),
    NextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: ListCoreNetworksResponseSchema,
})

export const postCoreNetworksHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    GlobalNetworkId: z
      .string()
      .regex(/[\s\S]*/)
      .min(0)
      .max(50)
      .meta({
        description: 'The ID of the global network that a core network will be a part of. ',
      }),
    Description: z
      .string()
      .regex(/[\s\S]*/)
      .min(0)
      .max(256)
      .meta({ description: 'The description of a core network.' })
      .exactOptional(),
    Tags: z
      .array(TagSchema)
      .meta({ description: 'Key-value tags associated with a core network request.' })
      .exactOptional(),
    PolicyDocument: z
      .string()
      .regex(/[\s\S]*/)
      .min(0)
      .max(10000000)
      .meta({ description: 'The policy document for creating a core network.' })
      .exactOptional(),
    ClientToken: z
      .string()
      .regex(/[\s\S]*/)
      .min(0)
      .max(256)
      .meta({ description: 'The client token associated with a core network request.' })
      .exactOptional(),
  }),
  response: CreateCoreNetworkResponseSchema,
})

export const getCoreNetworksCoreNetworkIdHandler = defineHandler({
  param: z.object({
    coreNetworkId: z
      .string()
      .regex(/^core-network-([0-9a-f]{8,17})$/)
      .min(0)
      .max(50),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: GetCoreNetworkResponseSchema,
})

export const deleteCoreNetworksCoreNetworkIdHandler = defineHandler({
  param: z.object({
    coreNetworkId: z
      .string()
      .regex(/^core-network-([0-9a-f]{8,17})$/)
      .min(0)
      .max(50),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: DeleteCoreNetworkResponseSchema,
})

export const patchCoreNetworksCoreNetworkIdHandler = defineHandler({
  param: z.object({
    coreNetworkId: z
      .string()
      .regex(/^core-network-([0-9a-f]{8,17})$/)
      .min(0)
      .max(50),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    Description: z
      .string()
      .regex(/[\s\S]*/)
      .min(0)
      .max(256)
      .meta({ description: 'The description of the update.' })
      .exactOptional(),
  }),
  response: UpdateCoreNetworkResponseSchema,
})

export const deleteCoreNetworksCoreNetworkIdCoreNetworkPolicyVersionsPolicyVersionIdHandler =
  defineHandler({
    param: z.object({
      coreNetworkId: z
        .string()
        .regex(/^core-network-([0-9a-f]{8,17})$/)
        .min(0)
        .max(50),
      policyVersionId: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
    }),
    response: DeleteCoreNetworkPolicyVersionResponseSchema,
  })

export const postCoreNetworksCoreNetworkIdCoreNetworkChangeSetsPolicyVersionIdExecuteHandler =
  defineHandler({
    param: z.object({
      coreNetworkId: z
        .string()
        .regex(/^core-network-([0-9a-f]{8,17})$/)
        .min(0)
        .max(50),
      policyVersionId: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
    }),
    response: ExecuteCoreNetworkChangeSetResponseSchema,
  })

export const getCoreNetworksCoreNetworkIdCoreNetworkChangeEventsPolicyVersionIdHandler =
  defineHandler({
    param: z.object({
      coreNetworkId: z
        .string()
        .regex(/^core-network-([0-9a-f]{8,17})$/)
        .min(0)
        .max(50),
      policyVersionId: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
    query: z.object({
      maxResults: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(500),
        )
        .exactOptional(),
      nextToken: z
        .string()
        .regex(/[\s\S]*/)
        .min(0)
        .max(2048)
        .exactOptional(),
      MaxResults: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
    }),
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
    }),
    response: GetCoreNetworkChangeEventsResponseSchema,
  })

export const getCoreNetworksCoreNetworkIdCoreNetworkChangeSetsPolicyVersionIdHandler =
  defineHandler({
    param: z.object({
      coreNetworkId: z
        .string()
        .regex(/^core-network-([0-9a-f]{8,17})$/)
        .min(0)
        .max(50),
      policyVersionId: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
    query: z.object({
      maxResults: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(500),
        )
        .exactOptional(),
      nextToken: z
        .string()
        .regex(/[\s\S]*/)
        .min(0)
        .max(2048)
        .exactOptional(),
      MaxResults: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
    }),
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
    }),
    response: GetCoreNetworkChangeSetResponseSchema,
  })

export const getCoreNetworksCoreNetworkIdCoreNetworkPolicyHandler = defineHandler({
  param: z.object({
    coreNetworkId: z
      .string()
      .regex(/^core-network-([0-9a-f]{8,17})$/)
      .min(0)
      .max(50),
  }),
  query: z.object({
    policyVersionId: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    alias: z.enum(['LIVE', 'LATEST']).exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: GetCoreNetworkPolicyResponseSchema,
})

export const postCoreNetworksCoreNetworkIdCoreNetworkPolicyHandler = defineHandler({
  param: z.object({
    coreNetworkId: z
      .string()
      .regex(/^core-network-([0-9a-f]{8,17})$/)
      .min(0)
      .max(50),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    PolicyDocument: z
      .string()
      .regex(/[\s\S]*/)
      .min(0)
      .max(10000000)
      .meta({ description: 'The policy document.' }),
    Description: z
      .string()
      .regex(/[\s\S]*/)
      .min(0)
      .max(256)
      .meta({ description: 'a core network policy description.' })
      .exactOptional(),
    LatestVersionId: z
      .int()
      .meta({ description: 'The ID of a core network policy. ' })
      .exactOptional(),
    ClientToken: z
      .string()
      .regex(/[\s\S]*/)
      .min(0)
      .max(256)
      .meta({ description: 'The client token associated with the request.' })
      .exactOptional(),
  }),
  response: PutCoreNetworkPolicyResponseSchema,
})

export const getCoreNetworksCoreNetworkIdCoreNetworkPolicyVersionsHandler = defineHandler({
  param: z.object({
    coreNetworkId: z
      .string()
      .regex(/^core-network-([0-9a-f]{8,17})$/)
      .min(0)
      .max(50),
  }),
  query: z.object({
    maxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(500),
      )
      .exactOptional(),
    nextToken: z
      .string()
      .regex(/[\s\S]*/)
      .min(0)
      .max(2048)
      .exactOptional(),
    MaxResults: z.string().exactOptional(),
    NextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: ListCoreNetworkPolicyVersionsResponseSchema,
})

export const postCoreNetworksCoreNetworkIdCoreNetworkPolicyVersionsPolicyVersionIdRestoreHandler =
  defineHandler({
    param: z.object({
      coreNetworkId: z
        .string()
        .regex(/^core-network-([0-9a-f]{8,17})$/)
        .min(0)
        .max(50),
      policyVersionId: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
    }),
    response: RestoreCoreNetworkPolicyVersionResponseSchema,
  })

export const postSiteToSiteVpnAttachmentsHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    CoreNetworkId: z
      .string()
      .regex(/^core-network-([0-9a-f]{8,17})$/)
      .min(0)
      .max(50)
      .meta({
        description:
          "The ID of a core network where you're creating a site-to-site VPN attachment.",
      }),
    VpnConnectionArn: z
      .string()
      .regex(/^arn:[^:]{1,63}:ec2:[^:]{0,63}:[^:]{0,63}:vpn-connection\/vpn-[0-9a-f]{8,17}$/)
      .min(0)
      .max(500)
      .meta({ description: 'The ARN identifying the VPN attachment.' }),
    Tags: z
      .array(TagSchema)
      .meta({ description: 'The tags associated with the request.' })
      .exactOptional(),
    ClientToken: z
      .string()
      .regex(/[\s\S]*/)
      .min(0)
      .max(256)
      .meta({ description: 'The client token associated with the request.' })
      .exactOptional(),
  }),
  response: CreateSiteToSiteVpnAttachmentResponseSchema,
})

export const getSiteToSiteVpnAttachmentsAttachmentIdHandler = defineHandler({
  param: z.object({
    attachmentId: z
      .string()
      .regex(/^attachment-([0-9a-f]{8,17})$/)
      .min(0)
      .max(50),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: GetSiteToSiteVpnAttachmentResponseSchema,
})

export const postTransitGatewayPeeringsHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    CoreNetworkId: z
      .string()
      .regex(/^core-network-([0-9a-f]{8,17})$/)
      .min(0)
      .max(50)
      .meta({ description: 'The ID of a core network.' }),
    TransitGatewayArn: z
      .string()
      .regex(/[\s\S]*/)
      .min(0)
      .max(500)
      .meta({ description: 'The ARN of the transit gateway for the peering request.' }),
    Tags: z
      .array(TagSchema)
      .meta({ description: 'The list of key-value tags associated with the request.' })
      .exactOptional(),
    ClientToken: z
      .string()
      .regex(/[\s\S]*/)
      .min(0)
      .max(256)
      .meta({ description: 'The client token associated with the request.' })
      .exactOptional(),
  }),
  response: CreateTransitGatewayPeeringResponseSchema,
})

export const getTransitGatewayPeeringsPeeringIdHandler = defineHandler({
  param: z.object({
    peeringId: z
      .string()
      .regex(/^peering-([0-9a-f]{8,17})$/)
      .min(0)
      .max(50),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: GetTransitGatewayPeeringResponseSchema,
})

export const postTransitGatewayRouteTableAttachmentsHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    PeeringId: z
      .string()
      .regex(/^peering-([0-9a-f]{8,17})$/)
      .min(0)
      .max(50)
      .meta({ description: 'The ID of the peer for the ' }),
    TransitGatewayRouteTableArn: z
      .string()
      .regex(/[\s\S]*/)
      .min(0)
      .max(500)
      .meta({
        description:
          'The ARN of the transit gateway route table for the attachment request. For example, <code>"TransitGatewayRouteTableArn": "arn:aws:ec2:us-west-2:123456789012:transit-gateway-route-table/tgw-rtb-9876543210123456"</code>.',
      }),
    Tags: z
      .array(TagSchema)
      .meta({ description: 'The list of key-value tags associated with the request.' })
      .exactOptional(),
    ClientToken: z
      .string()
      .regex(/[\s\S]*/)
      .min(0)
      .max(256)
      .meta({ description: 'The client token associated with the request.' })
      .exactOptional(),
  }),
  response: CreateTransitGatewayRouteTableAttachmentResponseSchema,
})

export const getTransitGatewayRouteTableAttachmentsAttachmentIdHandler = defineHandler({
  param: z.object({
    attachmentId: z
      .string()
      .regex(/^attachment-([0-9a-f]{8,17})$/)
      .min(0)
      .max(50),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: GetTransitGatewayRouteTableAttachmentResponseSchema,
})

export const postVpcAttachmentsHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    CoreNetworkId: z
      .string()
      .regex(/^core-network-([0-9a-f]{8,17})$/)
      .min(0)
      .max(50)
      .meta({ description: 'The ID of a core network for the VPC attachment.' }),
    VpcArn: z
      .string()
      .regex(/^arn:[^:]{1,63}:ec2:[^:]{0,63}:[^:]{0,63}:vpc\/vpc-[0-9a-f]{8,17}$/)
      .min(0)
      .max(500)
      .meta({ description: 'The ARN of the VPC.' }),
    SubnetArns: z
      .array(SubnetArnSchema)
      .meta({ description: 'The subnet ARN of the VPC attachment.' }),
    Options: z
      .object({
        Ipv6Support: z
          .intersection(
            BooleanSchema,
            z.any().meta({ description: 'Indicates whether IPv6 is supported.' }),
          )
          .exactOptional(),
        ApplianceModeSupport: z
          .intersection(
            BooleanSchema,
            z
              .any()
              .meta({
                description:
                  'Indicates whether appliance mode is supported. If enabled, traffic flow between a source and destination use the same Availability Zone for the VPC attachment for the lifetime of that flow. The default value is <code>false</code>.',
              }),
          )
          .exactOptional(),
      })
      .meta({ description: 'Describes the VPC options.' })
      .exactOptional(),
    Tags: z
      .array(TagSchema)
      .meta({ description: 'The key-value tags associated with the request.' })
      .exactOptional(),
    ClientToken: z
      .string()
      .regex(/[\s\S]*/)
      .min(0)
      .max(256)
      .meta({ description: 'The client token associated with the request.' })
      .exactOptional(),
  }),
  response: CreateVpcAttachmentResponseSchema,
})

export const getVpcAttachmentsAttachmentIdHandler = defineHandler({
  param: z.object({
    attachmentId: z
      .string()
      .regex(/^attachment-([0-9a-f]{8,17})$/)
      .min(0)
      .max(50),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: GetVpcAttachmentResponseSchema,
})

export const patchVpcAttachmentsAttachmentIdHandler = defineHandler({
  param: z.object({
    attachmentId: z
      .string()
      .regex(/^attachment-([0-9a-f]{8,17})$/)
      .min(0)
      .max(50),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    AddSubnetArns: z
      .array(SubnetArnSchema)
      .meta({ description: 'Adds a subnet ARN to the VPC attachment.' })
      .exactOptional(),
    RemoveSubnetArns: z
      .array(SubnetArnSchema)
      .meta({ description: 'Removes a subnet ARN from the attachment.' })
      .exactOptional(),
    Options: z
      .object({
        Ipv6Support: z
          .intersection(
            BooleanSchema,
            z.any().meta({ description: 'Indicates whether IPv6 is supported.' }),
          )
          .exactOptional(),
        ApplianceModeSupport: z
          .intersection(
            BooleanSchema,
            z
              .any()
              .meta({
                description:
                  'Indicates whether appliance mode is supported. If enabled, traffic flow between a source and destination use the same Availability Zone for the VPC attachment for the lifetime of that flow. The default value is <code>false</code>.',
              }),
          )
          .exactOptional(),
      })
      .meta({ description: 'Describes the VPC options.' })
      .exactOptional(),
  }),
  response: UpdateVpcAttachmentResponseSchema,
})

export const deletePeeringsPeeringIdHandler = defineHandler({
  param: z.object({
    peeringId: z
      .string()
      .regex(/^peering-([0-9a-f]{8,17})$/)
      .min(0)
      .max(50),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: DeletePeeringResponseSchema,
})

export const getPeeringsHandler = defineHandler({
  query: z.object({
    coreNetworkId: z
      .string()
      .regex(/^core-network-([0-9a-f]{8,17})$/)
      .min(0)
      .max(50)
      .exactOptional(),
    peeringType: z.literal('TRANSIT_GATEWAY').exactOptional(),
    edgeLocation: z
      .string()
      .regex(/[\s\S]*/)
      .min(1)
      .max(63)
      .exactOptional(),
    state: z.enum(['CREATING', 'FAILED', 'AVAILABLE', 'DELETING']).exactOptional(),
    maxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(500),
      )
      .exactOptional(),
    nextToken: z
      .string()
      .regex(/[\s\S]*/)
      .min(0)
      .max(2048)
      .exactOptional(),
    MaxResults: z.string().exactOptional(),
    NextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: ListPeeringsResponseSchema,
})

export const getResourcePolicyResourceArnHandler = defineHandler({
  param: z.object({
    resourceArn: z
      .string()
      .regex(/[\s\S]*/)
      .min(0)
      .max(1500),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: GetResourcePolicyResponseSchema,
})

export const postResourcePolicyResourceArnHandler = defineHandler({
  param: z.object({
    resourceArn: z
      .string()
      .regex(/[\s\S]*/)
      .min(0)
      .max(1500),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    PolicyDocument: z
      .string()
      .regex(/[\s\S]*/)
      .min(0)
      .max(10000000)
      .meta({ description: 'The JSON resource policy document.' }),
  }),
  response: PutResourcePolicyResponseSchema,
})

export const deleteResourcePolicyResourceArnHandler = defineHandler({
  param: z.object({
    resourceArn: z
      .string()
      .regex(/[\s\S]*/)
      .min(0)
      .max(1500),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: DeleteResourcePolicyResponseSchema,
})

export const getOrganizationsServiceAccessHandler = defineHandler({
  query: z.object({
    maxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(500),
      )
      .exactOptional(),
    nextToken: z
      .string()
      .regex(/[\s\S]*/)
      .min(0)
      .max(2048)
      .exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: ListOrganizationServiceAccessStatusResponseSchema,
})

export const postOrganizationsServiceAccessHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    Action: z
      .string()
      .min(0)
      .max(50)
      .meta({
        description:
          'The action to take for the update request. This can be either <code>ENABLE</code> or <code>DISABLE</code>.',
      }),
  }),
  response: StartOrganizationServiceAccessUpdateResponseSchema,
})

export const getTagsResourceArnHandler = defineHandler({
  param: z.object({
    resourceArn: z
      .string()
      .regex(/[\s\S]*/)
      .min(0)
      .max(1500),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: ListTagsForResourceResponseSchema,
})

export const postTagsResourceArnHandler = defineHandler({
  param: z.object({
    resourceArn: z
      .string()
      .regex(/[\s\S]*/)
      .min(0)
      .max(1500),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    Tags: z.array(TagSchema).meta({ description: 'The tags to apply to the specified resource.' }),
  }),
  response: TagResourceResponseSchema,
})

export const deleteTagsResourceArnTagKeysHandler = defineHandler({
  param: z.object({
    resourceArn: z
      .string()
      .regex(/[\s\S]*/)
      .min(0)
      .max(1500),
  }),
  query: z.object({
    tagKeys: z.preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z.array(TagKeySchema),
    ),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: UntagResourceResponseSchema,
})
