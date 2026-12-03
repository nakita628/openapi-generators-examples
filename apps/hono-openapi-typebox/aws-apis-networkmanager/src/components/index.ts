import { resolver, validator } from 'hono-openapi'
import { Type, type Static, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const CoreNetworkIdSchema = Type.String({
  ref: 'CoreNetworkId',
  pattern: '^core-network-([0-9a-f]{8,17})$',
  minLength: 0,
  maxLength: 50,
})

export type CoreNetworkId = Static<typeof CoreNetworkIdSchema>

export const CoreNetworkArnSchema = Type.String({
  ref: 'CoreNetworkArn',
  pattern: '[\\s\\S]*',
  minLength: 0,
  maxLength: 500,
})

export type CoreNetworkArn = Static<typeof CoreNetworkArnSchema>

export const AttachmentIdSchema = Type.String({
  ref: 'AttachmentId',
  pattern: '^attachment-([0-9a-f]{8,17})$',
  minLength: 0,
  maxLength: 50,
})

export type AttachmentId = Static<typeof AttachmentIdSchema>

export const AWSAccountIdSchema = Type.String({
  ref: 'AWSAccountId',
  pattern: '[\\s\\S]*',
  minLength: 12,
  maxLength: 12,
})

export type AWSAccountId = Static<typeof AWSAccountIdSchema>

export const AttachmentTypeSchema = Type.Union(
  [
    Type.Literal('CONNECT'),
    Type.Literal('SITE_TO_SITE_VPN'),
    Type.Literal('VPC'),
    Type.Literal('TRANSIT_GATEWAY_ROUTE_TABLE'),
  ],
  { ref: 'AttachmentType' },
)

export type AttachmentType = Static<typeof AttachmentTypeSchema>

export const AttachmentStateSchema = Type.Union(
  [
    Type.Literal('REJECTED'),
    Type.Literal('PENDING_ATTACHMENT_ACCEPTANCE'),
    Type.Literal('CREATING'),
    Type.Literal('FAILED'),
    Type.Literal('AVAILABLE'),
    Type.Literal('UPDATING'),
    Type.Literal('PENDING_NETWORK_UPDATE'),
    Type.Literal('PENDING_TAG_ACCEPTANCE'),
    Type.Literal('DELETING'),
  ],
  { ref: 'AttachmentState' },
)

export type AttachmentState = Static<typeof AttachmentStateSchema>

export const ExternalRegionCodeSchema = Type.String({
  ref: 'ExternalRegionCode',
  pattern: '[\\s\\S]*',
  minLength: 1,
  maxLength: 63,
})

export type ExternalRegionCode = Static<typeof ExternalRegionCodeSchema>

export const ResourceArnSchema = Type.String({
  ref: 'ResourceArn',
  pattern: '[\\s\\S]*',
  minLength: 0,
  maxLength: 1500,
})

export type ResourceArn = Static<typeof ResourceArnSchema>

export const IntegerSchema = Type.Integer({ ref: 'Integer' })

export type Integer = Static<typeof IntegerSchema>

export const ConstrainedStringSchema = Type.String({
  ref: 'ConstrainedString',
  pattern: '[\\s\\S]*',
  minLength: 0,
  maxLength: 256,
})

export type ConstrainedString = Static<typeof ConstrainedStringSchema>

export const TagKeySchema = Type.String({
  ref: 'TagKey',
  pattern: '[\\s\\S]*',
  minLength: 0,
  maxLength: 10000000,
})

export type TagKey = Static<typeof TagKeySchema>

export const TagValueSchema = Type.String({
  ref: 'TagValue',
  pattern: '[\\s\\S]*',
  minLength: 0,
  maxLength: 10000000,
})

export type TagValue = Static<typeof TagValueSchema>

export const TagSchema = Type.Object(
  {
    Key: Type.Optional(
      Type.Intersect([
        TagKeySchema,
        Type.Any({
          description: '<p>The tag key.</p> <p>Constraints: Maximum length of 128 characters.</p>',
        }),
      ]),
    ),
    Value: Type.Optional(
      Type.Intersect([
        TagValueSchema,
        Type.Any({
          description:
            '<p>The tag value.</p> <p>Constraints: Maximum length of 256 characters.</p>',
        }),
      ]),
    ),
  },
  { ref: 'Tag', description: 'Describes a tag.' },
)

export type Tag = Static<typeof TagSchema>

export const TagListSchema = Type.Array(TagSchema, { ref: 'TagList' })

export type TagList = Static<typeof TagListSchema>

export const ProposedSegmentChangeSchema = Type.Object(
  {
    Tags: Type.Optional(
      Type.Intersect([
        TagListSchema,
        Type.Any({ description: 'The list of key-value tags that changed for the segment.' }),
      ]),
    ),
    AttachmentPolicyRuleNumber: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description: 'The rule number in the policy document that applies to this change.',
        }),
      ]),
    ),
    SegmentName: Type.Optional(
      Type.Intersect([
        ConstrainedStringSchema,
        Type.Any({ description: 'The name of the segment to change.' }),
      ]),
    ),
  },
  {
    ref: 'ProposedSegmentChange',
    description:
      'Describes a proposed segment change. In some cases, the segment change must first be evaluated and accepted. ',
  },
)

export type ProposedSegmentChange = Static<typeof ProposedSegmentChangeSchema>

export const DateTimeSchema = Type.String({ ref: 'DateTime', format: 'date-time' })

export type DateTime = Static<typeof DateTimeSchema>

export const AttachmentSchema = Type.Object(
  {
    CoreNetworkId: Type.Optional(
      Type.Intersect([CoreNetworkIdSchema, Type.Any({ description: 'The ID of a core network.' })]),
    ),
    CoreNetworkArn: Type.Optional(
      Type.Intersect([
        CoreNetworkArnSchema,
        Type.Any({ description: 'The ARN of a core network.' }),
      ]),
    ),
    AttachmentId: Type.Optional(
      Type.Intersect([AttachmentIdSchema, Type.Any({ description: 'The ID of the attachment.' })]),
    ),
    OwnerAccountId: Type.Optional(
      Type.Intersect([
        AWSAccountIdSchema,
        Type.Any({ description: 'The ID of the attachment account owner.' }),
      ]),
    ),
    AttachmentType: Type.Optional(
      Type.Intersect([AttachmentTypeSchema, Type.Any({ description: 'The type of attachment.' })]),
    ),
    State: Type.Optional(
      Type.Intersect([
        AttachmentStateSchema,
        Type.Any({ description: 'The state of the attachment.' }),
      ]),
    ),
    EdgeLocation: Type.Optional(
      Type.Intersect([
        ExternalRegionCodeSchema,
        Type.Any({ description: 'The Region where the edge is located.' }),
      ]),
    ),
    ResourceArn: Type.Optional(
      Type.Intersect([
        ResourceArnSchema,
        Type.Any({ description: 'The attachment resource ARN.' }),
      ]),
    ),
    AttachmentPolicyRuleNumber: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({ description: 'The policy rule number associated with the attachment.' }),
      ]),
    ),
    SegmentName: Type.Optional(
      Type.Intersect([
        ConstrainedStringSchema,
        Type.Any({ description: 'The name of the segment attachment.' }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([
        TagListSchema,
        Type.Any({ description: 'The tags associated with the attachment.' }),
      ]),
    ),
    ProposedSegmentChange: Type.Optional(
      Type.Intersect([
        ProposedSegmentChangeSchema,
        Type.Any({ description: 'The attachment to move from one segment to another.' }),
      ]),
    ),
    CreatedAt: Type.Optional(
      Type.Intersect([
        DateTimeSchema,
        Type.Any({ description: 'The timestamp when the attachment was created.' }),
      ]),
    ),
    UpdatedAt: Type.Optional(
      Type.Intersect([
        DateTimeSchema,
        Type.Any({ description: 'The timestamp when the attachment was last updated.' }),
      ]),
    ),
  },
  { ref: 'Attachment', description: 'Describes a core network attachment.' },
)

export type Attachment = Static<typeof AttachmentSchema>

export const AcceptAttachmentResponseSchema = Type.Object(
  {
    Attachment: Type.Optional(
      Type.Intersect([
        AttachmentSchema,
        Type.Any({ description: 'The response to the attachment request. ' }),
      ]),
    ),
  },
  { ref: 'AcceptAttachmentResponse' },
)

export type AcceptAttachmentResponse = Static<typeof AcceptAttachmentResponseSchema>

export const ValidationExceptionSchema = Type.Any({ ref: 'ValidationException' })

export type ValidationException = Static<typeof ValidationExceptionSchema>

export const AccessDeniedExceptionSchema = Type.Any({ ref: 'AccessDeniedException' })

export type AccessDeniedException = Static<typeof AccessDeniedExceptionSchema>

export const ResourceNotFoundExceptionSchema = Type.Any({ ref: 'ResourceNotFoundException' })

export type ResourceNotFoundException = Static<typeof ResourceNotFoundExceptionSchema>

export const ConflictExceptionSchema = Type.Any({ ref: 'ConflictException' })

export type ConflictException = Static<typeof ConflictExceptionSchema>

export const ThrottlingExceptionSchema = Type.Any({ ref: 'ThrottlingException' })

export type ThrottlingException = Static<typeof ThrottlingExceptionSchema>

export const InternalServerExceptionSchema = Type.Any({ ref: 'InternalServerException' })

export type InternalServerException = Static<typeof InternalServerExceptionSchema>

export const ConnectPeerIdSchema = Type.String({
  ref: 'ConnectPeerId',
  pattern: '^connect-peer-([0-9a-f]{8,17})$',
  minLength: 0,
  maxLength: 50,
})

export type ConnectPeerId = Static<typeof ConnectPeerIdSchema>

export const GlobalNetworkIdSchema = Type.String({
  ref: 'GlobalNetworkId',
  pattern: '[\\s\\S]*',
  minLength: 0,
  maxLength: 50,
})

export type GlobalNetworkId = Static<typeof GlobalNetworkIdSchema>

export const DeviceIdSchema = Type.String({
  ref: 'DeviceId',
  pattern: '[\\s\\S]*',
  minLength: 0,
  maxLength: 50,
})

export type DeviceId = Static<typeof DeviceIdSchema>

export const LinkIdSchema = Type.String({
  ref: 'LinkId',
  pattern: '[\\s\\S]*',
  minLength: 0,
  maxLength: 50,
})

export type LinkId = Static<typeof LinkIdSchema>

export const ConnectPeerAssociationStateSchema = Type.Union(
  [
    Type.Literal('PENDING'),
    Type.Literal('AVAILABLE'),
    Type.Literal('DELETING'),
    Type.Literal('DELETED'),
  ],
  { ref: 'ConnectPeerAssociationState' },
)

export type ConnectPeerAssociationState = Static<typeof ConnectPeerAssociationStateSchema>

export const ConnectPeerAssociationSchema = Type.Object(
  {
    ConnectPeerId: Type.Optional(
      Type.Intersect([
        ConnectPeerIdSchema,
        Type.Any({ description: 'The ID of the Connect peer.' }),
      ]),
    ),
    GlobalNetworkId: Type.Optional(
      Type.Intersect([
        GlobalNetworkIdSchema,
        Type.Any({ description: 'The ID of the global network.' }),
      ]),
    ),
    DeviceId: Type.Optional(
      Type.Intersect([
        DeviceIdSchema,
        Type.Any({ description: 'The ID of the device to connect to.' }),
      ]),
    ),
    LinkId: Type.Optional(
      Type.Intersect([LinkIdSchema, Type.Any({ description: 'The ID of the link.' })]),
    ),
    State: Type.Optional(
      Type.Intersect([
        ConnectPeerAssociationStateSchema,
        Type.Any({ description: 'The state of the Connect peer association.' }),
      ]),
    ),
  },
  {
    ref: 'ConnectPeerAssociation',
    description: 'Describes a core network Connect peer association.',
  },
)

export type ConnectPeerAssociation = Static<typeof ConnectPeerAssociationSchema>

export const AssociateConnectPeerResponseSchema = Type.Object(
  {
    ConnectPeerAssociation: Type.Optional(
      Type.Intersect([
        ConnectPeerAssociationSchema,
        Type.Any({ description: 'The response to the Connect peer request.' }),
      ]),
    ),
  },
  { ref: 'AssociateConnectPeerResponse' },
)

export type AssociateConnectPeerResponse = Static<typeof AssociateConnectPeerResponseSchema>

export const ServiceQuotaExceededExceptionSchema = Type.Any({
  ref: 'ServiceQuotaExceededException',
})

export type ServiceQuotaExceededException = Static<typeof ServiceQuotaExceededExceptionSchema>

export const CustomerGatewayArnSchema = Type.String({
  ref: 'CustomerGatewayArn',
  pattern: '[\\s\\S]*',
  minLength: 0,
  maxLength: 500,
})

export type CustomerGatewayArn = Static<typeof CustomerGatewayArnSchema>

export const CustomerGatewayAssociationStateSchema = Type.Union(
  [
    Type.Literal('PENDING'),
    Type.Literal('AVAILABLE'),
    Type.Literal('DELETING'),
    Type.Literal('DELETED'),
  ],
  { ref: 'CustomerGatewayAssociationState' },
)

export type CustomerGatewayAssociationState = Static<typeof CustomerGatewayAssociationStateSchema>

export const CustomerGatewayAssociationSchema = Type.Object(
  {
    CustomerGatewayArn: Type.Optional(
      Type.Intersect([
        CustomerGatewayArnSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the customer gateway.' }),
      ]),
    ),
    GlobalNetworkId: Type.Optional(
      Type.Intersect([
        GlobalNetworkIdSchema,
        Type.Any({ description: 'The ID of the global network.' }),
      ]),
    ),
    DeviceId: Type.Optional(
      Type.Intersect([DeviceIdSchema, Type.Any({ description: 'The ID of the device.' })]),
    ),
    LinkId: Type.Optional(
      Type.Intersect([LinkIdSchema, Type.Any({ description: 'The ID of the link.' })]),
    ),
    State: Type.Optional(
      Type.Intersect([
        CustomerGatewayAssociationStateSchema,
        Type.Any({ description: 'The association state.' }),
      ]),
    ),
  },
  {
    ref: 'CustomerGatewayAssociation',
    description: 'Describes the association between a customer gateway, a device, and a link.',
  },
)

export type CustomerGatewayAssociation = Static<typeof CustomerGatewayAssociationSchema>

export const AssociateCustomerGatewayResponseSchema = Type.Object(
  {
    CustomerGatewayAssociation: Type.Optional(
      Type.Intersect([
        CustomerGatewayAssociationSchema,
        Type.Any({ description: 'The customer gateway association.' }),
      ]),
    ),
  },
  { ref: 'AssociateCustomerGatewayResponse' },
)

export type AssociateCustomerGatewayResponse = Static<typeof AssociateCustomerGatewayResponseSchema>

export const LinkAssociationStateSchema = Type.Union(
  [
    Type.Literal('PENDING'),
    Type.Literal('AVAILABLE'),
    Type.Literal('DELETING'),
    Type.Literal('DELETED'),
  ],
  { ref: 'LinkAssociationState' },
)

export type LinkAssociationState = Static<typeof LinkAssociationStateSchema>

export const LinkAssociationSchema = Type.Object(
  {
    GlobalNetworkId: Type.Optional(
      Type.Intersect([
        GlobalNetworkIdSchema,
        Type.Any({ description: 'The ID of the global network.' }),
      ]),
    ),
    DeviceId: Type.Optional(
      Type.Intersect([
        DeviceIdSchema,
        Type.Any({ description: 'The device ID for the link association.' }),
      ]),
    ),
    LinkId: Type.Optional(
      Type.Intersect([LinkIdSchema, Type.Any({ description: 'The ID of the link.' })]),
    ),
    LinkAssociationState: Type.Optional(
      Type.Intersect([
        LinkAssociationStateSchema,
        Type.Any({ description: 'The state of the association.' }),
      ]),
    ),
  },
  { ref: 'LinkAssociation', description: 'Describes the association between a device and a link.' },
)

export type LinkAssociation = Static<typeof LinkAssociationSchema>

export const AssociateLinkResponseSchema = Type.Object(
  {
    LinkAssociation: Type.Optional(
      Type.Intersect([LinkAssociationSchema, Type.Any({ description: 'The link association.' })]),
    ),
  },
  { ref: 'AssociateLinkResponse' },
)

export type AssociateLinkResponse = Static<typeof AssociateLinkResponseSchema>

export const TransitGatewayConnectPeerArnSchema = Type.String({
  ref: 'TransitGatewayConnectPeerArn',
  pattern: '[\\s\\S]*',
  minLength: 0,
  maxLength: 500,
})

export type TransitGatewayConnectPeerArn = Static<typeof TransitGatewayConnectPeerArnSchema>

export const TransitGatewayConnectPeerAssociationStateSchema = Type.Union(
  [
    Type.Literal('PENDING'),
    Type.Literal('AVAILABLE'),
    Type.Literal('DELETING'),
    Type.Literal('DELETED'),
  ],
  { ref: 'TransitGatewayConnectPeerAssociationState' },
)

export type TransitGatewayConnectPeerAssociationState = Static<
  typeof TransitGatewayConnectPeerAssociationStateSchema
>

export const TransitGatewayConnectPeerAssociationSchema = Type.Object(
  {
    TransitGatewayConnectPeerArn: Type.Optional(
      Type.Intersect([
        TransitGatewayConnectPeerArnSchema,
        Type.Any({
          description: 'The Amazon Resource Name (ARN) of the transit gateway Connect peer.',
        }),
      ]),
    ),
    GlobalNetworkId: Type.Optional(
      Type.Intersect([
        GlobalNetworkIdSchema,
        Type.Any({ description: 'The ID of the global network.' }),
      ]),
    ),
    DeviceId: Type.Optional(
      Type.Intersect([DeviceIdSchema, Type.Any({ description: 'The ID of the device.' })]),
    ),
    LinkId: Type.Optional(
      Type.Intersect([LinkIdSchema, Type.Any({ description: 'The ID of the link.' })]),
    ),
    State: Type.Optional(
      Type.Intersect([
        TransitGatewayConnectPeerAssociationStateSchema,
        Type.Any({ description: 'The state of the association.' }),
      ]),
    ),
  },
  {
    ref: 'TransitGatewayConnectPeerAssociation',
    description: 'Describes a transit gateway Connect peer association.',
  },
)

export type TransitGatewayConnectPeerAssociation = Static<
  typeof TransitGatewayConnectPeerAssociationSchema
>

export const AssociateTransitGatewayConnectPeerResponseSchema = Type.Object(
  {
    TransitGatewayConnectPeerAssociation: Type.Optional(
      Type.Intersect([
        TransitGatewayConnectPeerAssociationSchema,
        Type.Any({ description: 'The transit gateway Connect peer association.' }),
      ]),
    ),
  },
  { ref: 'AssociateTransitGatewayConnectPeerResponse' },
)

export type AssociateTransitGatewayConnectPeerResponse = Static<
  typeof AssociateTransitGatewayConnectPeerResponseSchema
>

export const TunnelProtocolSchema = Type.Literal('GRE', { ref: 'TunnelProtocol' })

export type TunnelProtocol = Static<typeof TunnelProtocolSchema>

export const ConnectAttachmentOptionsSchema = Type.Object(
  {
    Protocol: Type.Optional(
      Type.Intersect([
        TunnelProtocolSchema,
        Type.Any({ description: 'The protocol used for the attachment connection.' }),
      ]),
    ),
  },
  {
    ref: 'ConnectAttachmentOptions',
    description: 'Describes a core network Connect attachment options.',
  },
)

export type ConnectAttachmentOptions = Static<typeof ConnectAttachmentOptionsSchema>

export const ConnectAttachmentSchema = Type.Object(
  {
    Attachment: Type.Optional(
      Type.Intersect([AttachmentSchema, Type.Any({ description: 'The attachment details.' })]),
    ),
    TransportAttachmentId: Type.Optional(
      Type.Intersect([
        AttachmentIdSchema,
        Type.Any({ description: 'The ID of the transport attachment.' }),
      ]),
    ),
    Options: Type.Optional(
      Type.Intersect([
        ConnectAttachmentOptionsSchema,
        Type.Any({ description: 'Options for connecting an attachment.' }),
      ]),
    ),
  },
  { ref: 'ConnectAttachment', description: 'Describes a core network Connect attachment.' },
)

export type ConnectAttachment = Static<typeof ConnectAttachmentSchema>

export const CreateConnectAttachmentResponseSchema = Type.Object(
  {
    ConnectAttachment: Type.Optional(
      Type.Intersect([
        ConnectAttachmentSchema,
        Type.Any({ description: 'The response to a Connect attachment request.' }),
      ]),
    ),
  },
  { ref: 'CreateConnectAttachmentResponse' },
)

export type CreateConnectAttachmentResponse = Static<typeof CreateConnectAttachmentResponseSchema>

export const ConnectPeerStateSchema = Type.Union(
  [
    Type.Literal('CREATING'),
    Type.Literal('FAILED'),
    Type.Literal('AVAILABLE'),
    Type.Literal('DELETING'),
  ],
  { ref: 'ConnectPeerState' },
)

export type ConnectPeerState = Static<typeof ConnectPeerStateSchema>

export const IPAddressSchema = Type.String({
  ref: 'IPAddress',
  pattern: '[\\s\\S]*',
  minLength: 1,
  maxLength: 50,
})

export type IPAddress = Static<typeof IPAddressSchema>

export const ConstrainedStringListSchema = Type.Array(ConstrainedStringSchema, {
  ref: 'ConstrainedStringList',
})

export type ConstrainedStringList = Static<typeof ConstrainedStringListSchema>

export const LongSchema = Type.Integer({ ref: 'Long' })

export type Long = Static<typeof LongSchema>

export const ConnectPeerBgpConfigurationSchema = Type.Object(
  {
    CoreNetworkAsn: Type.Optional(
      Type.Intersect([LongSchema, Type.Any({ description: 'The ASN of the Coret Network.' })]),
    ),
    PeerAsn: Type.Optional(
      Type.Intersect([LongSchema, Type.Any({ description: 'The ASN of the Connect peer.' })]),
    ),
    CoreNetworkAddress: Type.Optional(
      Type.Intersect([
        IPAddressSchema,
        Type.Any({ description: 'The address of a core network.' }),
      ]),
    ),
    PeerAddress: Type.Optional(
      Type.Intersect([
        IPAddressSchema,
        Type.Any({ description: 'The address of a core network Connect peer.' }),
      ]),
    ),
  },
  {
    ref: 'ConnectPeerBgpConfiguration',
    description: 'Describes a core network BGP configuration.',
  },
)

export type ConnectPeerBgpConfiguration = Static<typeof ConnectPeerBgpConfigurationSchema>

export const ConnectPeerBgpConfigurationListSchema = Type.Array(ConnectPeerBgpConfigurationSchema, {
  ref: 'ConnectPeerBgpConfigurationList',
})

export type ConnectPeerBgpConfigurationList = Static<typeof ConnectPeerBgpConfigurationListSchema>

export const ConnectPeerConfigurationSchema = Type.Object(
  {
    CoreNetworkAddress: Type.Optional(
      Type.Intersect([
        IPAddressSchema,
        Type.Any({ description: 'The IP address of a core network.' }),
      ]),
    ),
    PeerAddress: Type.Optional(
      Type.Intersect([
        IPAddressSchema,
        Type.Any({ description: 'The IP address of the Connect peer.' }),
      ]),
    ),
    InsideCidrBlocks: Type.Optional(
      Type.Intersect([
        ConstrainedStringListSchema,
        Type.Any({ description: 'The inside IP addresses used for a Connect peer configuration.' }),
      ]),
    ),
    Protocol: Type.Optional(
      Type.Intersect([
        TunnelProtocolSchema,
        Type.Any({ description: 'The protocol used for a Connect peer configuration.' }),
      ]),
    ),
    BgpConfigurations: Type.Optional(
      Type.Intersect([
        ConnectPeerBgpConfigurationListSchema,
        Type.Any({ description: 'The Connect peer BGP configurations.' }),
      ]),
    ),
  },
  {
    ref: 'ConnectPeerConfiguration',
    description: 'Describes a core network Connect peer configuration.',
  },
)

export type ConnectPeerConfiguration = Static<typeof ConnectPeerConfigurationSchema>

export const ConnectPeerSchema = Type.Object(
  {
    CoreNetworkId: Type.Optional(
      Type.Intersect([CoreNetworkIdSchema, Type.Any({ description: 'The ID of a core network.' })]),
    ),
    ConnectAttachmentId: Type.Optional(
      Type.Intersect([
        AttachmentIdSchema,
        Type.Any({ description: 'The ID of the attachment to connect.' }),
      ]),
    ),
    ConnectPeerId: Type.Optional(
      Type.Intersect([
        ConnectPeerIdSchema,
        Type.Any({ description: 'The ID of the Connect peer.' }),
      ]),
    ),
    EdgeLocation: Type.Optional(
      Type.Intersect([
        ExternalRegionCodeSchema,
        Type.Any({ description: 'The Connect peer Regions where edges are located.' }),
      ]),
    ),
    State: Type.Optional(
      Type.Intersect([
        ConnectPeerStateSchema,
        Type.Any({ description: 'The state of the Connect peer.' }),
      ]),
    ),
    CreatedAt: Type.Optional(
      Type.Intersect([
        DateTimeSchema,
        Type.Any({ description: 'The timestamp when the Connect peer was created.' }),
      ]),
    ),
    Configuration: Type.Optional(
      Type.Intersect([
        ConnectPeerConfigurationSchema,
        Type.Any({ description: 'The configuration of the Connect peer.' }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([
        TagListSchema,
        Type.Any({ description: 'The list of key-value tags associated with the Connect peer.' }),
      ]),
    ),
  },
  { ref: 'ConnectPeer', description: 'Describes a core network Connect peer.' },
)

export type ConnectPeer = Static<typeof ConnectPeerSchema>

export const CreateConnectPeerResponseSchema = Type.Object(
  {
    ConnectPeer: Type.Optional(
      Type.Intersect([
        ConnectPeerSchema,
        Type.Any({ description: 'The response to the request.' }),
      ]),
    ),
  },
  { ref: 'CreateConnectPeerResponse' },
)

export type CreateConnectPeerResponse = Static<typeof CreateConnectPeerResponseSchema>

export const ConnectionIdSchema = Type.String({
  ref: 'ConnectionId',
  pattern: '[\\s\\S]*',
  minLength: 0,
  maxLength: 50,
})

export type ConnectionId = Static<typeof ConnectionIdSchema>

export const ConnectionArnSchema = Type.String({
  ref: 'ConnectionArn',
  pattern: '[\\s\\S]*',
  minLength: 0,
  maxLength: 500,
})

export type ConnectionArn = Static<typeof ConnectionArnSchema>

export const ConnectionStateSchema = Type.Union(
  [
    Type.Literal('PENDING'),
    Type.Literal('AVAILABLE'),
    Type.Literal('DELETING'),
    Type.Literal('UPDATING'),
  ],
  { ref: 'ConnectionState' },
)

export type ConnectionState = Static<typeof ConnectionStateSchema>

export const ConnectionSchema = Type.Object(
  {
    ConnectionId: Type.Optional(
      Type.Intersect([ConnectionIdSchema, Type.Any({ description: 'The ID of the connection.' })]),
    ),
    ConnectionArn: Type.Optional(
      Type.Intersect([
        ConnectionArnSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the connection.' }),
      ]),
    ),
    GlobalNetworkId: Type.Optional(
      Type.Intersect([
        GlobalNetworkIdSchema,
        Type.Any({ description: 'The ID of the global network.' }),
      ]),
    ),
    DeviceId: Type.Optional(
      Type.Intersect([
        DeviceIdSchema,
        Type.Any({ description: 'The ID of the first device in the connection.' }),
      ]),
    ),
    ConnectedDeviceId: Type.Optional(
      Type.Intersect([
        DeviceIdSchema,
        Type.Any({ description: 'The ID of the second device in the connection.' }),
      ]),
    ),
    LinkId: Type.Optional(
      Type.Intersect([
        LinkIdSchema,
        Type.Any({ description: 'The ID of the link for the first device in the connection.' }),
      ]),
    ),
    ConnectedLinkId: Type.Optional(
      Type.Intersect([
        LinkIdSchema,
        Type.Any({ description: 'The ID of the link for the second device in the connection.' }),
      ]),
    ),
    Description: Type.Optional(
      Type.Intersect([
        ConstrainedStringSchema,
        Type.Any({ description: 'The description of the connection.' }),
      ]),
    ),
    CreatedAt: Type.Optional(
      Type.Intersect([
        DateTimeSchema,
        Type.Any({ description: 'The date and time that the connection was created.' }),
      ]),
    ),
    State: Type.Optional(
      Type.Intersect([
        ConnectionStateSchema,
        Type.Any({ description: 'The state of the connection.' }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([TagListSchema, Type.Any({ description: 'The tags for the connection.' })]),
    ),
  },
  { ref: 'Connection', description: 'Describes a connection.' },
)

export type Connection = Static<typeof ConnectionSchema>

export const CreateConnectionResponseSchema = Type.Object(
  {
    Connection: Type.Optional(
      Type.Intersect([
        ConnectionSchema,
        Type.Any({ description: 'Information about the connection.' }),
      ]),
    ),
  },
  { ref: 'CreateConnectionResponse' },
)

export type CreateConnectionResponse = Static<typeof CreateConnectionResponseSchema>

export const CoreNetworkStateSchema = Type.Union(
  [
    Type.Literal('CREATING'),
    Type.Literal('UPDATING'),
    Type.Literal('AVAILABLE'),
    Type.Literal('DELETING'),
  ],
  { ref: 'CoreNetworkState' },
)

export type CoreNetworkState = Static<typeof CoreNetworkStateSchema>

export const ExternalRegionCodeListSchema = Type.Array(ExternalRegionCodeSchema, {
  ref: 'ExternalRegionCodeList',
})

export type ExternalRegionCodeList = Static<typeof ExternalRegionCodeListSchema>

export const CoreNetworkSegmentSchema = Type.Object(
  {
    Name: Type.Optional(
      Type.Intersect([
        ConstrainedStringSchema,
        Type.Any({ description: 'The name of a core network segment.' }),
      ]),
    ),
    EdgeLocations: Type.Optional(
      Type.Intersect([
        ExternalRegionCodeListSchema,
        Type.Any({ description: 'The Regions where the edges are located.' }),
      ]),
    ),
    SharedSegments: Type.Optional(
      Type.Intersect([
        ConstrainedStringListSchema,
        Type.Any({ description: 'The shared segments of a core network.' }),
      ]),
    ),
  },
  {
    ref: 'CoreNetworkSegment',
    description:
      'Describes a core network segment, which are dedicated routes. Only attachments within this segment can communicate with each other.',
  },
)

export type CoreNetworkSegment = Static<typeof CoreNetworkSegmentSchema>

export const CoreNetworkSegmentListSchema = Type.Array(CoreNetworkSegmentSchema, {
  ref: 'CoreNetworkSegmentList',
})

export type CoreNetworkSegmentList = Static<typeof CoreNetworkSegmentListSchema>

export const CoreNetworkEdgeSchema = Type.Object(
  {
    EdgeLocation: Type.Optional(
      Type.Intersect([
        ExternalRegionCodeSchema,
        Type.Any({ description: 'The Region where a core network edge is located.' }),
      ]),
    ),
    Asn: Type.Optional(
      Type.Intersect([LongSchema, Type.Any({ description: 'The ASN of a core network edge.' })]),
    ),
    InsideCidrBlocks: Type.Optional(
      Type.Intersect([
        ConstrainedStringListSchema,
        Type.Any({ description: 'The inside IP addresses used for core network edges.' }),
      ]),
    ),
  },
  { ref: 'CoreNetworkEdge', description: 'Describes a core network edge.' },
)

export type CoreNetworkEdge = Static<typeof CoreNetworkEdgeSchema>

export const CoreNetworkEdgeListSchema = Type.Array(CoreNetworkEdgeSchema, {
  ref: 'CoreNetworkEdgeList',
})

export type CoreNetworkEdgeList = Static<typeof CoreNetworkEdgeListSchema>

export const CoreNetworkSchema = Type.Object(
  {
    GlobalNetworkId: Type.Optional(
      Type.Intersect([
        GlobalNetworkIdSchema,
        Type.Any({
          description: 'The ID of the global network that your core network is a part of. ',
        }),
      ]),
    ),
    CoreNetworkId: Type.Optional(
      Type.Intersect([CoreNetworkIdSchema, Type.Any({ description: 'The ID of a core network.' })]),
    ),
    CoreNetworkArn: Type.Optional(
      Type.Intersect([
        CoreNetworkArnSchema,
        Type.Any({ description: 'The ARN of a core network.' }),
      ]),
    ),
    Description: Type.Optional(
      Type.Intersect([
        ConstrainedStringSchema,
        Type.Any({ description: 'The description of a core network.' }),
      ]),
    ),
    CreatedAt: Type.Optional(
      Type.Intersect([
        DateTimeSchema,
        Type.Any({ description: 'The timestamp when a core network was created.' }),
      ]),
    ),
    State: Type.Optional(
      Type.Intersect([
        CoreNetworkStateSchema,
        Type.Any({ description: 'The current state of a core network.' }),
      ]),
    ),
    Segments: Type.Optional(
      Type.Intersect([
        CoreNetworkSegmentListSchema,
        Type.Any({ description: 'The segments within a core network.' }),
      ]),
    ),
    Edges: Type.Optional(
      Type.Intersect([
        CoreNetworkEdgeListSchema,
        Type.Any({ description: 'The edges within a core network.' }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([
        TagListSchema,
        Type.Any({ description: 'The list of key-value tags associated with a core network.' }),
      ]),
    ),
  },
  { ref: 'CoreNetwork', description: 'Describes a core network.' },
)

export type CoreNetwork = Static<typeof CoreNetworkSchema>

export const CreateCoreNetworkResponseSchema = Type.Object(
  {
    CoreNetwork: Type.Optional(
      Type.Intersect([
        CoreNetworkSchema,
        Type.Any({ description: 'Returns details about a core network.' }),
      ]),
    ),
  },
  { ref: 'CreateCoreNetworkResponse' },
)

export type CreateCoreNetworkResponse = Static<typeof CreateCoreNetworkResponseSchema>

export const CoreNetworkPolicyExceptionSchema = Type.Any({ ref: 'CoreNetworkPolicyException' })

export type CoreNetworkPolicyException = Static<typeof CoreNetworkPolicyExceptionSchema>

export const DeviceArnSchema = Type.String({
  ref: 'DeviceArn',
  pattern: '[\\s\\S]*',
  minLength: 0,
  maxLength: 500,
})

export type DeviceArn = Static<typeof DeviceArnSchema>

export const SubnetArnSchema = Type.String({
  ref: 'SubnetArn',
  pattern: '^arn:[^:]{1,63}:ec2:[^:]{0,63}:[^:]{0,63}:subnet\\/subnet-[0-9a-f]{8,17}$|^$',
  minLength: 0,
  maxLength: 500,
})

export type SubnetArn = Static<typeof SubnetArnSchema>

export const AWSLocationSchema = Type.Object(
  {
    Zone: Type.Optional(
      Type.Intersect([
        ConstrainedStringSchema,
        Type.Any({
          description:
            'The Zone that the device is located in. Specify the ID of an Availability Zone, Local Zone, Wavelength Zone, or an Outpost.',
        }),
      ]),
    ),
    SubnetArn: Type.Optional(
      Type.Intersect([
        SubnetArnSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) of the subnet that the device is located in.',
        }),
      ]),
    ),
  },
  { ref: 'AWSLocation', description: 'Specifies a location in Amazon Web Services.' },
)

export type AWSLocation = Static<typeof AWSLocationSchema>

export const LocationSchema = Type.Object(
  {
    Address: Type.Optional(
      Type.Intersect([ConstrainedStringSchema, Type.Any({ description: 'The physical address.' })]),
    ),
    Latitude: Type.Optional(
      Type.Intersect([ConstrainedStringSchema, Type.Any({ description: 'The latitude.' })]),
    ),
    Longitude: Type.Optional(
      Type.Intersect([ConstrainedStringSchema, Type.Any({ description: 'The longitude.' })]),
    ),
  },
  { ref: 'Location', description: 'Describes a location.' },
)

export type Location = Static<typeof LocationSchema>

export const SiteIdSchema = Type.String({
  ref: 'SiteId',
  pattern: '[\\s\\S]*',
  minLength: 0,
  maxLength: 50,
})

export type SiteId = Static<typeof SiteIdSchema>

export const DeviceStateSchema = Type.Union(
  [
    Type.Literal('PENDING'),
    Type.Literal('AVAILABLE'),
    Type.Literal('DELETING'),
    Type.Literal('UPDATING'),
  ],
  { ref: 'DeviceState' },
)

export type DeviceState = Static<typeof DeviceStateSchema>

export const DeviceSchema = Type.Object(
  {
    DeviceId: Type.Optional(
      Type.Intersect([DeviceIdSchema, Type.Any({ description: 'The ID of the device.' })]),
    ),
    DeviceArn: Type.Optional(
      Type.Intersect([
        DeviceArnSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the device.' }),
      ]),
    ),
    GlobalNetworkId: Type.Optional(
      Type.Intersect([
        GlobalNetworkIdSchema,
        Type.Any({ description: 'The ID of the global network.' }),
      ]),
    ),
    AWSLocation: Type.Optional(
      Type.Intersect([
        AWSLocationSchema,
        Type.Any({ description: 'The Amazon Web Services location of the device.' }),
      ]),
    ),
    Description: Type.Optional(
      Type.Intersect([
        ConstrainedStringSchema,
        Type.Any({ description: 'The description of the device.' }),
      ]),
    ),
    Type: Type.Optional(
      Type.Intersect([ConstrainedStringSchema, Type.Any({ description: 'The device type.' })]),
    ),
    Vendor: Type.Optional(
      Type.Intersect([ConstrainedStringSchema, Type.Any({ description: 'The device vendor.' })]),
    ),
    Model: Type.Optional(
      Type.Intersect([ConstrainedStringSchema, Type.Any({ description: 'The device model.' })]),
    ),
    SerialNumber: Type.Optional(
      Type.Intersect([
        ConstrainedStringSchema,
        Type.Any({ description: 'The device serial number.' }),
      ]),
    ),
    Location: Type.Optional(
      Type.Intersect([LocationSchema, Type.Any({ description: 'The site location.' })]),
    ),
    SiteId: Type.Optional(
      Type.Intersect([SiteIdSchema, Type.Any({ description: 'The site ID.' })]),
    ),
    CreatedAt: Type.Optional(
      Type.Intersect([
        DateTimeSchema,
        Type.Any({ description: 'The date and time that the site was created.' }),
      ]),
    ),
    State: Type.Optional(
      Type.Intersect([DeviceStateSchema, Type.Any({ description: 'The device state.' })]),
    ),
    Tags: Type.Optional(
      Type.Intersect([TagListSchema, Type.Any({ description: 'The tags for the device.' })]),
    ),
  },
  { ref: 'Device', description: 'Describes a device.' },
)

export type Device = Static<typeof DeviceSchema>

export const CreateDeviceResponseSchema = Type.Object(
  {
    Device: Type.Optional(
      Type.Intersect([DeviceSchema, Type.Any({ description: 'Information about the device.' })]),
    ),
  },
  { ref: 'CreateDeviceResponse' },
)

export type CreateDeviceResponse = Static<typeof CreateDeviceResponseSchema>

export const GlobalNetworkArnSchema = Type.String({
  ref: 'GlobalNetworkArn',
  pattern: '[\\s\\S]*',
  minLength: 0,
  maxLength: 500,
})

export type GlobalNetworkArn = Static<typeof GlobalNetworkArnSchema>

export const GlobalNetworkStateSchema = Type.Union(
  [
    Type.Literal('PENDING'),
    Type.Literal('AVAILABLE'),
    Type.Literal('DELETING'),
    Type.Literal('UPDATING'),
  ],
  { ref: 'GlobalNetworkState' },
)

export type GlobalNetworkState = Static<typeof GlobalNetworkStateSchema>

export const GlobalNetworkSchema = Type.Object(
  {
    GlobalNetworkId: Type.Optional(
      Type.Intersect([
        GlobalNetworkIdSchema,
        Type.Any({ description: 'The ID of the global network.' }),
      ]),
    ),
    GlobalNetworkArn: Type.Optional(
      Type.Intersect([
        GlobalNetworkArnSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the global network.' }),
      ]),
    ),
    Description: Type.Optional(
      Type.Intersect([
        ConstrainedStringSchema,
        Type.Any({ description: 'The description of the global network.' }),
      ]),
    ),
    CreatedAt: Type.Optional(
      Type.Intersect([
        DateTimeSchema,
        Type.Any({ description: 'The date and time that the global network was created.' }),
      ]),
    ),
    State: Type.Optional(
      Type.Intersect([
        GlobalNetworkStateSchema,
        Type.Any({ description: 'The state of the global network.' }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([
        TagListSchema,
        Type.Any({ description: 'The tags for the global network.' }),
      ]),
    ),
  },
  {
    ref: 'GlobalNetwork',
    description:
      'Describes a global network. This is a single private network acting as a high-level container for your network objects, including an Amazon Web Services-managed Core Network.',
  },
)

export type GlobalNetwork = Static<typeof GlobalNetworkSchema>

export const CreateGlobalNetworkResponseSchema = Type.Object(
  {
    GlobalNetwork: Type.Optional(
      Type.Intersect([
        GlobalNetworkSchema,
        Type.Any({ description: 'Information about the global network object.' }),
      ]),
    ),
  },
  { ref: 'CreateGlobalNetworkResponse' },
)

export type CreateGlobalNetworkResponse = Static<typeof CreateGlobalNetworkResponseSchema>

export const LinkArnSchema = Type.String({
  ref: 'LinkArn',
  pattern: '[\\s\\S]*',
  minLength: 0,
  maxLength: 500,
})

export type LinkArn = Static<typeof LinkArnSchema>

export const BandwidthSchema = Type.Object(
  {
    UploadSpeed: Type.Optional(
      Type.Intersect([IntegerSchema, Type.Any({ description: 'Upload speed in Mbps.' })]),
    ),
    DownloadSpeed: Type.Optional(
      Type.Intersect([IntegerSchema, Type.Any({ description: 'Download speed in Mbps.' })]),
    ),
  },
  { ref: 'Bandwidth', description: 'Describes bandwidth information.' },
)

export type Bandwidth = Static<typeof BandwidthSchema>

export const LinkStateSchema = Type.Union(
  [
    Type.Literal('PENDING'),
    Type.Literal('AVAILABLE'),
    Type.Literal('DELETING'),
    Type.Literal('UPDATING'),
  ],
  { ref: 'LinkState' },
)

export type LinkState = Static<typeof LinkStateSchema>

export const LinkSchema = Type.Object(
  {
    LinkId: Type.Optional(
      Type.Intersect([LinkIdSchema, Type.Any({ description: 'The ID of the link.' })]),
    ),
    LinkArn: Type.Optional(
      Type.Intersect([
        LinkArnSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the link.' }),
      ]),
    ),
    GlobalNetworkId: Type.Optional(
      Type.Intersect([
        GlobalNetworkIdSchema,
        Type.Any({ description: 'The ID of the global network.' }),
      ]),
    ),
    SiteId: Type.Optional(
      Type.Intersect([SiteIdSchema, Type.Any({ description: 'The ID of the site.' })]),
    ),
    Description: Type.Optional(
      Type.Intersect([
        ConstrainedStringSchema,
        Type.Any({ description: 'The description of the link.' }),
      ]),
    ),
    Type: Type.Optional(
      Type.Intersect([ConstrainedStringSchema, Type.Any({ description: 'The type of the link.' })]),
    ),
    Bandwidth: Type.Optional(
      Type.Intersect([BandwidthSchema, Type.Any({ description: 'The bandwidth for the link.' })]),
    ),
    Provider: Type.Optional(
      Type.Intersect([
        ConstrainedStringSchema,
        Type.Any({ description: 'The provider of the link.' }),
      ]),
    ),
    CreatedAt: Type.Optional(
      Type.Intersect([
        DateTimeSchema,
        Type.Any({ description: 'The date and time that the link was created.' }),
      ]),
    ),
    State: Type.Optional(
      Type.Intersect([LinkStateSchema, Type.Any({ description: 'The state of the link.' })]),
    ),
    Tags: Type.Optional(
      Type.Intersect([TagListSchema, Type.Any({ description: 'The tags for the link.' })]),
    ),
  },
  { ref: 'Link', description: 'Describes a link.' },
)

export type Link = Static<typeof LinkSchema>

export const CreateLinkResponseSchema = Type.Object(
  {
    Link: Type.Optional(
      Type.Intersect([LinkSchema, Type.Any({ description: 'Information about the link.' })]),
    ),
  },
  { ref: 'CreateLinkResponse' },
)

export type CreateLinkResponse = Static<typeof CreateLinkResponseSchema>

export const SiteArnSchema = Type.String({
  ref: 'SiteArn',
  pattern: '[\\s\\S]*',
  minLength: 0,
  maxLength: 500,
})

export type SiteArn = Static<typeof SiteArnSchema>

export const SiteStateSchema = Type.Union(
  [
    Type.Literal('PENDING'),
    Type.Literal('AVAILABLE'),
    Type.Literal('DELETING'),
    Type.Literal('UPDATING'),
  ],
  { ref: 'SiteState' },
)

export type SiteState = Static<typeof SiteStateSchema>

export const SiteSchema = Type.Object(
  {
    SiteId: Type.Optional(
      Type.Intersect([SiteIdSchema, Type.Any({ description: 'The ID of the site.' })]),
    ),
    SiteArn: Type.Optional(
      Type.Intersect([
        SiteArnSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the site.' }),
      ]),
    ),
    GlobalNetworkId: Type.Optional(
      Type.Intersect([
        GlobalNetworkIdSchema,
        Type.Any({ description: 'The ID of the global network.' }),
      ]),
    ),
    Description: Type.Optional(
      Type.Intersect([
        ConstrainedStringSchema,
        Type.Any({ description: 'The description of the site.' }),
      ]),
    ),
    Location: Type.Optional(
      Type.Intersect([LocationSchema, Type.Any({ description: 'The location of the site.' })]),
    ),
    CreatedAt: Type.Optional(
      Type.Intersect([
        DateTimeSchema,
        Type.Any({ description: 'The date and time that the site was created.' }),
      ]),
    ),
    State: Type.Optional(
      Type.Intersect([SiteStateSchema, Type.Any({ description: 'The state of the site.' })]),
    ),
    Tags: Type.Optional(
      Type.Intersect([TagListSchema, Type.Any({ description: 'The tags for the site.' })]),
    ),
  },
  { ref: 'Site', description: 'Describes a site.' },
)

export type Site = Static<typeof SiteSchema>

export const CreateSiteResponseSchema = Type.Object(
  {
    Site: Type.Optional(
      Type.Intersect([SiteSchema, Type.Any({ description: 'Information about the site.' })]),
    ),
  },
  { ref: 'CreateSiteResponse' },
)

export type CreateSiteResponse = Static<typeof CreateSiteResponseSchema>

export const VpnConnectionArnSchema = Type.String({
  ref: 'VpnConnectionArn',
  pattern: '^arn:[^:]{1,63}:ec2:[^:]{0,63}:[^:]{0,63}:vpn-connection\\/vpn-[0-9a-f]{8,17}$',
  minLength: 0,
  maxLength: 500,
})

export type VpnConnectionArn = Static<typeof VpnConnectionArnSchema>

export const SiteToSiteVpnAttachmentSchema = Type.Object(
  {
    Attachment: Type.Optional(
      Type.Intersect([
        AttachmentSchema,
        Type.Any({ description: 'Provides details about a site-to-site VPN attachment.' }),
      ]),
    ),
    VpnConnectionArn: Type.Optional(
      Type.Intersect([
        VpnConnectionArnSchema,
        Type.Any({ description: 'The ARN of the site-to-site VPN attachment. ' }),
      ]),
    ),
  },
  { ref: 'SiteToSiteVpnAttachment', description: 'Creates a site-to-site VPN attachment.' },
)

export type SiteToSiteVpnAttachment = Static<typeof SiteToSiteVpnAttachmentSchema>

export const CreateSiteToSiteVpnAttachmentResponseSchema = Type.Object(
  {
    SiteToSiteVpnAttachment: Type.Optional(
      Type.Intersect([
        SiteToSiteVpnAttachmentSchema,
        Type.Any({ description: 'Details about a site-to-site VPN attachment.' }),
      ]),
    ),
  },
  { ref: 'CreateSiteToSiteVpnAttachmentResponse' },
)

export type CreateSiteToSiteVpnAttachmentResponse = Static<
  typeof CreateSiteToSiteVpnAttachmentResponseSchema
>

export const PeeringIdSchema = Type.String({
  ref: 'PeeringId',
  pattern: '^peering-([0-9a-f]{8,17})$',
  minLength: 0,
  maxLength: 50,
})

export type PeeringId = Static<typeof PeeringIdSchema>

export const PeeringTypeSchema = Type.Literal('TRANSIT_GATEWAY', { ref: 'PeeringType' })

export type PeeringType = Static<typeof PeeringTypeSchema>

export const PeeringStateSchema = Type.Union(
  [
    Type.Literal('CREATING'),
    Type.Literal('FAILED'),
    Type.Literal('AVAILABLE'),
    Type.Literal('DELETING'),
  ],
  { ref: 'PeeringState' },
)

export type PeeringState = Static<typeof PeeringStateSchema>

export const PeeringSchema = Type.Object(
  {
    CoreNetworkId: Type.Optional(
      Type.Intersect([
        CoreNetworkIdSchema,
        Type.Any({ description: 'The ID of the core network for the peering request.' }),
      ]),
    ),
    CoreNetworkArn: Type.Optional(
      Type.Intersect([
        CoreNetworkArnSchema,
        Type.Any({ description: 'The ARN of a core network.' }),
      ]),
    ),
    PeeringId: Type.Optional(
      Type.Intersect([
        PeeringIdSchema,
        Type.Any({ description: 'The ID of the peering attachment. ' }),
      ]),
    ),
    OwnerAccountId: Type.Optional(
      Type.Intersect([
        AWSAccountIdSchema,
        Type.Any({ description: 'The ID of the account owner.' }),
      ]),
    ),
    PeeringType: Type.Optional(
      Type.Intersect([
        PeeringTypeSchema,
        Type.Any({
          description: 'The type of peering. This will be <code>TRANSIT_GATEWAY</code>.',
        }),
      ]),
    ),
    State: Type.Optional(
      Type.Intersect([
        PeeringStateSchema,
        Type.Any({ description: 'The current state of the peering connection. ' }),
      ]),
    ),
    EdgeLocation: Type.Optional(
      Type.Intersect([
        ExternalRegionCodeSchema,
        Type.Any({ description: 'The edge location for the peer.' }),
      ]),
    ),
    ResourceArn: Type.Optional(
      Type.Intersect([
        ResourceArnSchema,
        Type.Any({ description: 'The resource ARN of the peer.' }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([
        TagListSchema,
        Type.Any({ description: 'The list of key-value tags associated with the peering.' }),
      ]),
    ),
    CreatedAt: Type.Optional(
      Type.Intersect([
        DateTimeSchema,
        Type.Any({ description: 'The timestamp when the attachment peer was created.' }),
      ]),
    ),
  },
  { ref: 'Peering', description: 'Describes a peering connection.' },
)

export type Peering = Static<typeof PeeringSchema>

export const TransitGatewayArnSchema = Type.String({
  ref: 'TransitGatewayArn',
  pattern: '[\\s\\S]*',
  minLength: 0,
  maxLength: 500,
})

export type TransitGatewayArn = Static<typeof TransitGatewayArnSchema>

export const TransitGatewayPeeringAttachmentIdSchema = Type.String({
  ref: 'TransitGatewayPeeringAttachmentId',
  pattern: '^tgw-attach-([0-9a-f]{8,17})$',
  minLength: 0,
  maxLength: 50,
})

export type TransitGatewayPeeringAttachmentId = Static<
  typeof TransitGatewayPeeringAttachmentIdSchema
>

export const TransitGatewayPeeringSchema = Type.Object(
  {
    Peering: Type.Optional(
      Type.Intersect([
        PeeringSchema,
        Type.Any({ description: 'Describes a transit gateway peer connection.' }),
      ]),
    ),
    TransitGatewayArn: Type.Optional(
      Type.Intersect([
        TransitGatewayArnSchema,
        Type.Any({ description: 'The ARN of the transit gateway.' }),
      ]),
    ),
    TransitGatewayPeeringAttachmentId: Type.Optional(
      Type.Intersect([
        TransitGatewayPeeringAttachmentIdSchema,
        Type.Any({ description: 'The ID of the transit gateway peering attachment.' }),
      ]),
    ),
  },
  { ref: 'TransitGatewayPeering', description: 'Describes a transit gateway peering attachment.' },
)

export type TransitGatewayPeering = Static<typeof TransitGatewayPeeringSchema>

export const CreateTransitGatewayPeeringResponseSchema = Type.Object(
  {
    TransitGatewayPeering: Type.Optional(
      Type.Intersect([
        TransitGatewayPeeringSchema,
        Type.Any({
          description: 'Returns information about the transit gateway peering connection request.',
        }),
      ]),
    ),
  },
  { ref: 'CreateTransitGatewayPeeringResponse' },
)

export type CreateTransitGatewayPeeringResponse = Static<
  typeof CreateTransitGatewayPeeringResponseSchema
>

export const TransitGatewayRouteTableArnSchema = Type.String({
  ref: 'TransitGatewayRouteTableArn',
  pattern: '[\\s\\S]*',
  minLength: 0,
  maxLength: 500,
})

export type TransitGatewayRouteTableArn = Static<typeof TransitGatewayRouteTableArnSchema>

export const TransitGatewayRouteTableAttachmentSchema = Type.Object(
  {
    Attachment: Type.Optional(AttachmentSchema),
    PeeringId: Type.Optional(
      Type.Intersect([
        PeeringIdSchema,
        Type.Any({ description: 'The ID of the peering attachment.' }),
      ]),
    ),
    TransitGatewayRouteTableArn: Type.Optional(
      Type.Intersect([
        TransitGatewayRouteTableArnSchema,
        Type.Any({
          description:
            'The ARN of the transit gateway attachment route table. For example, <code>"TransitGatewayRouteTableArn": "arn:aws:ec2:us-west-2:123456789012:transit-gateway-route-table/tgw-rtb-9876543210123456"</code>.',
        }),
      ]),
    ),
  },
  {
    ref: 'TransitGatewayRouteTableAttachment',
    description: 'Describes a transit gateway route table attachment.',
  },
)

export type TransitGatewayRouteTableAttachment = Static<
  typeof TransitGatewayRouteTableAttachmentSchema
>

export const CreateTransitGatewayRouteTableAttachmentResponseSchema = Type.Object(
  {
    TransitGatewayRouteTableAttachment: Type.Optional(
      Type.Intersect([
        TransitGatewayRouteTableAttachmentSchema,
        Type.Any({
          description:
            'The route table associated with the create transit gateway route table attachment request.',
        }),
      ]),
    ),
  },
  { ref: 'CreateTransitGatewayRouteTableAttachmentResponse' },
)

export type CreateTransitGatewayRouteTableAttachmentResponse = Static<
  typeof CreateTransitGatewayRouteTableAttachmentResponseSchema
>

export const SubnetArnListSchema = Type.Array(SubnetArnSchema, { ref: 'SubnetArnList' })

export type SubnetArnList = Static<typeof SubnetArnListSchema>

export const BooleanSchema = Type.Boolean({ ref: 'Boolean' })

export type Boolean = Static<typeof BooleanSchema>

export const VpcOptionsSchema = Type.Object(
  {
    Ipv6Support: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({ description: 'Indicates whether IPv6 is supported.' }),
      ]),
    ),
    ApplianceModeSupport: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'Indicates whether appliance mode is supported. If enabled, traffic flow between a source and destination use the same Availability Zone for the VPC attachment for the lifetime of that flow. The default value is <code>false</code>.',
        }),
      ]),
    ),
  },
  { ref: 'VpcOptions', description: 'Describes the VPC options.' },
)

export type VpcOptions = Static<typeof VpcOptionsSchema>

export const VpcAttachmentSchema = Type.Object(
  {
    Attachment: Type.Optional(
      Type.Intersect([
        AttachmentSchema,
        Type.Any({ description: 'Provides details about the VPC attachment.' }),
      ]),
    ),
    SubnetArns: Type.Optional(
      Type.Intersect([SubnetArnListSchema, Type.Any({ description: 'The subnet ARNs.' })]),
    ),
    Options: Type.Optional(
      Type.Intersect([
        VpcOptionsSchema,
        Type.Any({ description: 'Provides details about the VPC attachment.' }),
      ]),
    ),
  },
  { ref: 'VpcAttachment', description: 'Describes a VPC attachment.' },
)

export type VpcAttachment = Static<typeof VpcAttachmentSchema>

export const CreateVpcAttachmentResponseSchema = Type.Object(
  {
    VpcAttachment: Type.Optional(
      Type.Intersect([
        VpcAttachmentSchema,
        Type.Any({ description: 'Provides details about the VPC attachment.' }),
      ]),
    ),
  },
  { ref: 'CreateVpcAttachmentResponse' },
)

export type CreateVpcAttachmentResponse = Static<typeof CreateVpcAttachmentResponseSchema>

export const DeleteAttachmentResponseSchema = Type.Object(
  {
    Attachment: Type.Optional(
      Type.Intersect([
        AttachmentSchema,
        Type.Any({ description: 'Information about the deleted attachment.' }),
      ]),
    ),
  },
  { ref: 'DeleteAttachmentResponse' },
)

export type DeleteAttachmentResponse = Static<typeof DeleteAttachmentResponseSchema>

export const DeleteConnectPeerResponseSchema = Type.Object(
  {
    ConnectPeer: Type.Optional(
      Type.Intersect([
        ConnectPeerSchema,
        Type.Any({ description: 'Information about the deleted Connect peer.' }),
      ]),
    ),
  },
  { ref: 'DeleteConnectPeerResponse' },
)

export type DeleteConnectPeerResponse = Static<typeof DeleteConnectPeerResponseSchema>

export const DeleteConnectionResponseSchema = Type.Object(
  {
    Connection: Type.Optional(
      Type.Intersect([
        ConnectionSchema,
        Type.Any({ description: 'Information about the connection.' }),
      ]),
    ),
  },
  { ref: 'DeleteConnectionResponse' },
)

export type DeleteConnectionResponse = Static<typeof DeleteConnectionResponseSchema>

export const DeleteCoreNetworkResponseSchema = Type.Object(
  {
    CoreNetwork: Type.Optional(
      Type.Intersect([
        CoreNetworkSchema,
        Type.Any({ description: 'Information about the deleted core network.' }),
      ]),
    ),
  },
  { ref: 'DeleteCoreNetworkResponse' },
)

export type DeleteCoreNetworkResponse = Static<typeof DeleteCoreNetworkResponseSchema>

export const CoreNetworkPolicyAliasSchema = Type.Union(
  [Type.Literal('LIVE'), Type.Literal('LATEST')],
  { ref: 'CoreNetworkPolicyAlias' },
)

export type CoreNetworkPolicyAlias = Static<typeof CoreNetworkPolicyAliasSchema>

export const ChangeSetStateSchema = Type.Union(
  [
    Type.Literal('PENDING_GENERATION'),
    Type.Literal('FAILED_GENERATION'),
    Type.Literal('READY_TO_EXECUTE'),
    Type.Literal('EXECUTING'),
    Type.Literal('EXECUTION_SUCCEEDED'),
    Type.Literal('OUT_OF_DATE'),
  ],
  { ref: 'ChangeSetState' },
)

export type ChangeSetState = Static<typeof ChangeSetStateSchema>

export const ServerSideStringSchema = Type.String({
  ref: 'ServerSideString',
  pattern: '[\\s\\S]*',
  minLength: 0,
  maxLength: 10000000,
})

export type ServerSideString = Static<typeof ServerSideStringSchema>

export const CoreNetworkPolicyErrorSchema = Type.Object(
  {
    ErrorCode: Type.Intersect([
      ServerSideStringSchema,
      Type.Any({ description: 'The error code associated with a core network policy error.' }),
    ]),
    Message: Type.Intersect([
      ServerSideStringSchema,
      Type.Any({ description: 'The message associated with a core network policy error code.' }),
    ]),
    Path: Type.Optional(
      Type.Intersect([
        ServerSideStringSchema,
        Type.Any({
          description: 'The JSON path where the error was discovered in the policy document.',
        }),
      ]),
    ),
  },
  {
    ref: 'CoreNetworkPolicyError',
    description: 'Provides details about an error in a core network policy.',
  },
)

export type CoreNetworkPolicyError = Static<typeof CoreNetworkPolicyErrorSchema>

export const CoreNetworkPolicyErrorListSchema = Type.Array(CoreNetworkPolicyErrorSchema, {
  ref: 'CoreNetworkPolicyErrorList',
})

export type CoreNetworkPolicyErrorList = Static<typeof CoreNetworkPolicyErrorListSchema>

export const CoreNetworkPolicyDocumentSchema = Type.String({
  ref: 'CoreNetworkPolicyDocument',
  pattern: '[\\s\\S]*',
  minLength: 0,
  maxLength: 10000000,
})

export type CoreNetworkPolicyDocument = Static<typeof CoreNetworkPolicyDocumentSchema>

export const CoreNetworkPolicySchema = Type.Object(
  {
    CoreNetworkId: Type.Optional(
      Type.Intersect([CoreNetworkIdSchema, Type.Any({ description: 'The ID of a core network.' })]),
    ),
    PolicyVersionId: Type.Optional(
      Type.Intersect([IntegerSchema, Type.Any({ description: 'The ID of the policy version.' })]),
    ),
    Alias: Type.Optional(
      Type.Intersect([
        CoreNetworkPolicyAliasSchema,
        Type.Any({
          description:
            'Whether a core network policy is the current LIVE policy or the most recently submitted policy.',
        }),
      ]),
    ),
    Description: Type.Optional(
      Type.Intersect([
        ConstrainedStringSchema,
        Type.Any({ description: 'The description of a core network policy.' }),
      ]),
    ),
    CreatedAt: Type.Optional(
      Type.Intersect([
        DateTimeSchema,
        Type.Any({ description: 'The timestamp when a core network policy was created.' }),
      ]),
    ),
    ChangeSetState: Type.Optional(
      Type.Intersect([
        ChangeSetStateSchema,
        Type.Any({ description: 'The state of a core network policy.' }),
      ]),
    ),
    PolicyErrors: Type.Optional(
      Type.Intersect([
        CoreNetworkPolicyErrorListSchema,
        Type.Any({ description: 'Describes any errors in a core network policy.' }),
      ]),
    ),
    PolicyDocument: Type.Optional(
      Type.Intersect([
        CoreNetworkPolicyDocumentSchema,
        Type.Any({ description: 'Describes a core network policy.' }),
      ]),
    ),
  },
  {
    ref: 'CoreNetworkPolicy',
    description: 'Describes a core network policy. You can have only one LIVE Core Policy.',
  },
)

export type CoreNetworkPolicy = Static<typeof CoreNetworkPolicySchema>

export const DeleteCoreNetworkPolicyVersionResponseSchema = Type.Object(
  {
    CoreNetworkPolicy: Type.Optional(
      Type.Intersect([
        CoreNetworkPolicySchema,
        Type.Any({ description: 'Returns information about the deleted policy version. ' }),
      ]),
    ),
  },
  { ref: 'DeleteCoreNetworkPolicyVersionResponse' },
)

export type DeleteCoreNetworkPolicyVersionResponse = Static<
  typeof DeleteCoreNetworkPolicyVersionResponseSchema
>

export const DeleteDeviceResponseSchema = Type.Object(
  {
    Device: Type.Optional(
      Type.Intersect([DeviceSchema, Type.Any({ description: 'Information about the device.' })]),
    ),
  },
  { ref: 'DeleteDeviceResponse' },
)

export type DeleteDeviceResponse = Static<typeof DeleteDeviceResponseSchema>

export const DeleteGlobalNetworkResponseSchema = Type.Object(
  {
    GlobalNetwork: Type.Optional(
      Type.Intersect([
        GlobalNetworkSchema,
        Type.Any({ description: 'Information about the global network.' }),
      ]),
    ),
  },
  { ref: 'DeleteGlobalNetworkResponse' },
)

export type DeleteGlobalNetworkResponse = Static<typeof DeleteGlobalNetworkResponseSchema>

export const DeleteLinkResponseSchema = Type.Object(
  {
    Link: Type.Optional(
      Type.Intersect([LinkSchema, Type.Any({ description: 'Information about the link.' })]),
    ),
  },
  { ref: 'DeleteLinkResponse' },
)

export type DeleteLinkResponse = Static<typeof DeleteLinkResponseSchema>

export const DeletePeeringResponseSchema = Type.Object(
  {
    Peering: Type.Optional(
      Type.Intersect([
        PeeringSchema,
        Type.Any({ description: 'Information about a deleted peering connection.' }),
      ]),
    ),
  },
  { ref: 'DeletePeeringResponse' },
)

export type DeletePeeringResponse = Static<typeof DeletePeeringResponseSchema>

export const DeleteResourcePolicyResponseSchema = Type.Object(
  {},
  { ref: 'DeleteResourcePolicyResponse' },
)

export type DeleteResourcePolicyResponse = Static<typeof DeleteResourcePolicyResponseSchema>

export const DeleteSiteResponseSchema = Type.Object(
  {
    Site: Type.Optional(
      Type.Intersect([SiteSchema, Type.Any({ description: 'Information about the site.' })]),
    ),
  },
  { ref: 'DeleteSiteResponse' },
)

export type DeleteSiteResponse = Static<typeof DeleteSiteResponseSchema>

export const TransitGatewayRegistrationStateSchema = Type.Union(
  [
    Type.Literal('PENDING'),
    Type.Literal('AVAILABLE'),
    Type.Literal('DELETING'),
    Type.Literal('DELETED'),
    Type.Literal('FAILED'),
  ],
  { ref: 'TransitGatewayRegistrationState' },
)

export type TransitGatewayRegistrationState = Static<typeof TransitGatewayRegistrationStateSchema>

export const TransitGatewayRegistrationStateReasonSchema = Type.Object(
  {
    Code: Type.Optional(
      Type.Intersect([
        TransitGatewayRegistrationStateSchema,
        Type.Any({ description: 'The code for the state reason.' }),
      ]),
    ),
    Message: Type.Optional(
      Type.Intersect([
        ConstrainedStringSchema,
        Type.Any({ description: 'The message for the state reason.' }),
      ]),
    ),
  },
  {
    ref: 'TransitGatewayRegistrationStateReason',
    description: 'Describes the status of a transit gateway registration.',
  },
)

export type TransitGatewayRegistrationStateReason = Static<
  typeof TransitGatewayRegistrationStateReasonSchema
>

export const TransitGatewayRegistrationSchema = Type.Object(
  {
    GlobalNetworkId: Type.Optional(
      Type.Intersect([
        GlobalNetworkIdSchema,
        Type.Any({ description: 'The ID of the global network.' }),
      ]),
    ),
    TransitGatewayArn: Type.Optional(
      Type.Intersect([
        TransitGatewayArnSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the transit gateway.' }),
      ]),
    ),
    State: Type.Optional(
      Type.Intersect([
        TransitGatewayRegistrationStateReasonSchema,
        Type.Any({ description: 'The state of the transit gateway registration.' }),
      ]),
    ),
  },
  {
    ref: 'TransitGatewayRegistration',
    description: 'Describes the registration of a transit gateway to a global network.',
  },
)

export type TransitGatewayRegistration = Static<typeof TransitGatewayRegistrationSchema>

export const DeregisterTransitGatewayResponseSchema = Type.Object(
  {
    TransitGatewayRegistration: Type.Optional(
      Type.Intersect([
        TransitGatewayRegistrationSchema,
        Type.Any({ description: 'The transit gateway registration information.' }),
      ]),
    ),
  },
  { ref: 'DeregisterTransitGatewayResponse' },
)

export type DeregisterTransitGatewayResponse = Static<typeof DeregisterTransitGatewayResponseSchema>

export const GlobalNetworkListSchema = Type.Array(GlobalNetworkSchema, { ref: 'GlobalNetworkList' })

export type GlobalNetworkList = Static<typeof GlobalNetworkListSchema>

export const NextTokenSchema = Type.String({
  ref: 'NextToken',
  pattern: '[\\s\\S]*',
  minLength: 0,
  maxLength: 2048,
})

export type NextToken = Static<typeof NextTokenSchema>

export const DescribeGlobalNetworksResponseSchema = Type.Object(
  {
    GlobalNetworks: Type.Optional(
      Type.Intersect([
        GlobalNetworkListSchema,
        Type.Any({ description: 'Information about the global networks.' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({ description: 'The token for the next page of results.' }),
      ]),
    ),
  },
  { ref: 'DescribeGlobalNetworksResponse' },
)

export type DescribeGlobalNetworksResponse = Static<typeof DescribeGlobalNetworksResponseSchema>

export const DisassociateConnectPeerResponseSchema = Type.Object(
  {
    ConnectPeerAssociation: Type.Optional(
      Type.Intersect([
        ConnectPeerAssociationSchema,
        Type.Any({ description: 'Describes the Connect peer association.' }),
      ]),
    ),
  },
  { ref: 'DisassociateConnectPeerResponse' },
)

export type DisassociateConnectPeerResponse = Static<typeof DisassociateConnectPeerResponseSchema>

export const DisassociateCustomerGatewayResponseSchema = Type.Object(
  {
    CustomerGatewayAssociation: Type.Optional(
      Type.Intersect([
        CustomerGatewayAssociationSchema,
        Type.Any({ description: 'Information about the customer gateway association.' }),
      ]),
    ),
  },
  { ref: 'DisassociateCustomerGatewayResponse' },
)

export type DisassociateCustomerGatewayResponse = Static<
  typeof DisassociateCustomerGatewayResponseSchema
>

export const DisassociateLinkResponseSchema = Type.Object(
  {
    LinkAssociation: Type.Optional(
      Type.Intersect([
        LinkAssociationSchema,
        Type.Any({ description: 'Information about the link association.' }),
      ]),
    ),
  },
  { ref: 'DisassociateLinkResponse' },
)

export type DisassociateLinkResponse = Static<typeof DisassociateLinkResponseSchema>

export const DisassociateTransitGatewayConnectPeerResponseSchema = Type.Object(
  {
    TransitGatewayConnectPeerAssociation: Type.Optional(
      Type.Intersect([
        TransitGatewayConnectPeerAssociationSchema,
        Type.Any({ description: 'The transit gateway Connect peer association.' }),
      ]),
    ),
  },
  { ref: 'DisassociateTransitGatewayConnectPeerResponse' },
)

export type DisassociateTransitGatewayConnectPeerResponse = Static<
  typeof DisassociateTransitGatewayConnectPeerResponseSchema
>

export const ExecuteCoreNetworkChangeSetResponseSchema = Type.Object(
  {},
  { ref: 'ExecuteCoreNetworkChangeSetResponse' },
)

export type ExecuteCoreNetworkChangeSetResponse = Static<
  typeof ExecuteCoreNetworkChangeSetResponseSchema
>

export const GetConnectAttachmentResponseSchema = Type.Object(
  {
    ConnectAttachment: Type.Optional(
      Type.Intersect([
        ConnectAttachmentSchema,
        Type.Any({ description: 'Details about the Connect attachment.' }),
      ]),
    ),
  },
  { ref: 'GetConnectAttachmentResponse' },
)

export type GetConnectAttachmentResponse = Static<typeof GetConnectAttachmentResponseSchema>

export const GetConnectPeerResponseSchema = Type.Object(
  {
    ConnectPeer: Type.Optional(
      Type.Intersect([
        ConnectPeerSchema,
        Type.Any({ description: 'Returns information about a core network Connect peer.' }),
      ]),
    ),
  },
  { ref: 'GetConnectPeerResponse' },
)

export type GetConnectPeerResponse = Static<typeof GetConnectPeerResponseSchema>

export const ConnectPeerAssociationListSchema = Type.Array(ConnectPeerAssociationSchema, {
  ref: 'ConnectPeerAssociationList',
})

export type ConnectPeerAssociationList = Static<typeof ConnectPeerAssociationListSchema>

export const GetConnectPeerAssociationsResponseSchema = Type.Object(
  {
    ConnectPeerAssociations: Type.Optional(
      Type.Intersect([
        ConnectPeerAssociationListSchema,
        Type.Any({ description: 'Displays a list of Connect peer associations.' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({ description: 'The token for the next page of results.' }),
      ]),
    ),
  },
  { ref: 'GetConnectPeerAssociationsResponse' },
)

export type GetConnectPeerAssociationsResponse = Static<
  typeof GetConnectPeerAssociationsResponseSchema
>

export const ConnectionListSchema = Type.Array(ConnectionSchema, { ref: 'ConnectionList' })

export type ConnectionList = Static<typeof ConnectionListSchema>

export const GetConnectionsResponseSchema = Type.Object(
  {
    Connections: Type.Optional(
      Type.Intersect([
        ConnectionListSchema,
        Type.Any({ description: 'Information about the connections.' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({ description: 'The token to use for the next page of results.' }),
      ]),
    ),
  },
  { ref: 'GetConnectionsResponse' },
)

export type GetConnectionsResponse = Static<typeof GetConnectionsResponseSchema>

export const GetCoreNetworkResponseSchema = Type.Object(
  {
    CoreNetwork: Type.Optional(
      Type.Intersect([
        CoreNetworkSchema,
        Type.Any({ description: 'Details about a core network.' }),
      ]),
    ),
  },
  { ref: 'GetCoreNetworkResponse' },
)

export type GetCoreNetworkResponse = Static<typeof GetCoreNetworkResponseSchema>

export const ChangeTypeSchema = Type.Union(
  [
    Type.Literal('CORE_NETWORK_SEGMENT'),
    Type.Literal('CORE_NETWORK_EDGE'),
    Type.Literal('ATTACHMENT_MAPPING'),
    Type.Literal('ATTACHMENT_ROUTE_PROPAGATION'),
    Type.Literal('ATTACHMENT_ROUTE_STATIC'),
    Type.Literal('CORE_NETWORK_CONFIGURATION'),
    Type.Literal('SEGMENTS_CONFIGURATION'),
    Type.Literal('SEGMENT_ACTIONS_CONFIGURATION'),
    Type.Literal('ATTACHMENT_POLICIES_CONFIGURATION'),
  ],
  { ref: 'ChangeType' },
)

export type ChangeType = Static<typeof ChangeTypeSchema>

export const ChangeActionSchema = Type.Union(
  [Type.Literal('ADD'), Type.Literal('MODIFY'), Type.Literal('REMOVE')],
  { ref: 'ChangeAction' },
)

export type ChangeAction = Static<typeof ChangeActionSchema>

export const ChangeStatusSchema = Type.Union(
  [
    Type.Literal('NOT_STARTED'),
    Type.Literal('IN_PROGRESS'),
    Type.Literal('COMPLETE'),
    Type.Literal('FAILED'),
  ],
  { ref: 'ChangeStatus' },
)

export type ChangeStatus = Static<typeof ChangeStatusSchema>

export const CoreNetworkChangeEventValuesSchema = Type.Object(
  {
    EdgeLocation: Type.Optional(
      Type.Intersect([
        ExternalRegionCodeSchema,
        Type.Any({ description: 'The edge location for the core network change event.' }),
      ]),
    ),
    SegmentName: Type.Optional(
      Type.Intersect([
        ConstrainedStringSchema,
        Type.Any({
          description: 'The segment name if the change event is associated with a segment.',
        }),
      ]),
    ),
    AttachmentId: Type.Optional(
      Type.Intersect([
        AttachmentIdSchema,
        Type.Any({
          description:
            'The ID of the attachment if the change event is associated with an attachment. ',
        }),
      ]),
    ),
    Cidr: Type.Optional(
      Type.Intersect([
        ConstrainedStringSchema,
        Type.Any({ description: 'For a <code>STATIC_ROUTE</code> event, this is the IP address.' }),
      ]),
    ),
  },
  { ref: 'CoreNetworkChangeEventValues', description: 'Describes a core network change event.' },
)

export type CoreNetworkChangeEventValues = Static<typeof CoreNetworkChangeEventValuesSchema>

export const CoreNetworkChangeEventSchema = Type.Object(
  {
    Type: Type.Optional(
      Type.Intersect([
        ChangeTypeSchema,
        Type.Any({ description: 'Describes the type of change event. ' }),
      ]),
    ),
    Action: Type.Optional(
      Type.Intersect([
        ChangeActionSchema,
        Type.Any({ description: 'The action taken for the change event.' }),
      ]),
    ),
    IdentifierPath: Type.Optional(
      Type.Intersect([
        ConstrainedStringSchema,
        Type.Any({
          description:
            'Uniquely identifies the path for a change within the changeset. For example, the <code>IdentifierPath</code> for a core network segment change might be <code>"CORE_NETWORK_SEGMENT/us-east-1/devsegment"</code>.',
        }),
      ]),
    ),
    EventTime: Type.Optional(
      Type.Intersect([
        DateTimeSchema,
        Type.Any({ description: 'The timestamp for an event change in status.' }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        ChangeStatusSchema,
        Type.Any({ description: 'The status of the core network change event.' }),
      ]),
    ),
    Values: Type.Optional(
      Type.Intersect([
        CoreNetworkChangeEventValuesSchema,
        Type.Any({ description: 'Details of the change event.' }),
      ]),
    ),
  },
  {
    ref: 'CoreNetworkChangeEvent',
    description:
      'Describes a core network change event. This can be a change to a segment, attachment, route, etc.',
  },
)

export type CoreNetworkChangeEvent = Static<typeof CoreNetworkChangeEventSchema>

export const CoreNetworkChangeEventListSchema = Type.Array(CoreNetworkChangeEventSchema, {
  ref: 'CoreNetworkChangeEventList',
})

export type CoreNetworkChangeEventList = Static<typeof CoreNetworkChangeEventListSchema>

export const GetCoreNetworkChangeEventsResponseSchema = Type.Object(
  {
    CoreNetworkChangeEvents: Type.Optional(
      Type.Intersect([
        CoreNetworkChangeEventListSchema,
        Type.Any({
          description: 'The response to <code>GetCoreNetworkChangeEventsRequest</code>.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({ description: 'The token for the next page of results.' }),
      ]),
    ),
  },
  { ref: 'GetCoreNetworkChangeEventsResponse' },
)

export type GetCoreNetworkChangeEventsResponse = Static<
  typeof GetCoreNetworkChangeEventsResponseSchema
>

export const CoreNetworkChangeValuesSchema = Type.Object(
  {
    SegmentName: Type.Optional(
      Type.Intersect([
        ConstrainedStringSchema,
        Type.Any({ description: 'The names of the segments in a core network.' }),
      ]),
    ),
    EdgeLocations: Type.Optional(
      Type.Intersect([
        ExternalRegionCodeListSchema,
        Type.Any({ description: 'The Regions where edges are located in a core network. ' }),
      ]),
    ),
    Asn: Type.Optional(
      Type.Intersect([LongSchema, Type.Any({ description: 'The ASN of a core network.' })]),
    ),
    Cidr: Type.Optional(
      Type.Intersect([
        ConstrainedStringSchema,
        Type.Any({ description: 'The IP addresses used for a core network.' }),
      ]),
    ),
    DestinationIdentifier: Type.Optional(
      Type.Intersect([
        ConstrainedStringSchema,
        Type.Any({ description: 'The ID of the destination.' }),
      ]),
    ),
    InsideCidrBlocks: Type.Optional(
      Type.Intersect([
        ConstrainedStringListSchema,
        Type.Any({ description: 'The inside IP addresses used for core network change values.' }),
      ]),
    ),
    SharedSegments: Type.Optional(
      Type.Intersect([
        ConstrainedStringListSchema,
        Type.Any({ description: 'The shared segments for a core network change value. ' }),
      ]),
    ),
  },
  { ref: 'CoreNetworkChangeValues', description: 'Describes a core network change.' },
)

export type CoreNetworkChangeValues = Static<typeof CoreNetworkChangeValuesSchema>

export const CoreNetworkChangeSchema = Type.Object(
  {
    Type: Type.Optional(
      Type.Intersect([ChangeTypeSchema, Type.Any({ description: 'The type of change.' })]),
    ),
    Action: Type.Optional(
      Type.Intersect([
        ChangeActionSchema,
        Type.Any({ description: 'The action to take for a core network.' }),
      ]),
    ),
    Identifier: Type.Optional(
      Type.Intersect([
        ConstrainedStringSchema,
        Type.Any({ description: 'The resource identifier.' }),
      ]),
    ),
    PreviousValues: Type.Optional(
      Type.Intersect([
        CoreNetworkChangeValuesSchema,
        Type.Any({ description: 'The previous values for a core network.' }),
      ]),
    ),
    NewValues: Type.Optional(
      Type.Intersect([
        CoreNetworkChangeValuesSchema,
        Type.Any({ description: 'The new value for a core network' }),
      ]),
    ),
    IdentifierPath: Type.Optional(
      Type.Intersect([
        ConstrainedStringSchema,
        Type.Any({
          description:
            'Uniquely identifies the path for a change within the changeset. For example, the <code>IdentifierPath</code> for a core network segment change might be <code>"CORE_NETWORK_SEGMENT/us-east-1/devsegment"</code>.',
        }),
      ]),
    ),
  },
  { ref: 'CoreNetworkChange', description: 'Details describing a core network change.' },
)

export type CoreNetworkChange = Static<typeof CoreNetworkChangeSchema>

export const CoreNetworkChangeListSchema = Type.Array(CoreNetworkChangeSchema, {
  ref: 'CoreNetworkChangeList',
})

export type CoreNetworkChangeList = Static<typeof CoreNetworkChangeListSchema>

export const GetCoreNetworkChangeSetResponseSchema = Type.Object(
  {
    CoreNetworkChanges: Type.Optional(
      Type.Intersect([
        CoreNetworkChangeListSchema,
        Type.Any({ description: 'Describes a core network changes.' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({ description: 'The token for the next page of results.' }),
      ]),
    ),
  },
  { ref: 'GetCoreNetworkChangeSetResponse' },
)

export type GetCoreNetworkChangeSetResponse = Static<typeof GetCoreNetworkChangeSetResponseSchema>

export const GetCoreNetworkPolicyResponseSchema = Type.Object(
  {
    CoreNetworkPolicy: Type.Optional(
      Type.Intersect([
        CoreNetworkPolicySchema,
        Type.Any({ description: 'The details about a core network policy.' }),
      ]),
    ),
  },
  { ref: 'GetCoreNetworkPolicyResponse' },
)

export type GetCoreNetworkPolicyResponse = Static<typeof GetCoreNetworkPolicyResponseSchema>

export const CustomerGatewayAssociationListSchema = Type.Array(CustomerGatewayAssociationSchema, {
  ref: 'CustomerGatewayAssociationList',
})

export type CustomerGatewayAssociationList = Static<typeof CustomerGatewayAssociationListSchema>

export const GetCustomerGatewayAssociationsResponseSchema = Type.Object(
  {
    CustomerGatewayAssociations: Type.Optional(
      Type.Intersect([
        CustomerGatewayAssociationListSchema,
        Type.Any({ description: 'The customer gateway associations.' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({ description: 'The token for the next page of results.' }),
      ]),
    ),
  },
  { ref: 'GetCustomerGatewayAssociationsResponse' },
)

export type GetCustomerGatewayAssociationsResponse = Static<
  typeof GetCustomerGatewayAssociationsResponseSchema
>

export const DeviceListSchema = Type.Array(DeviceSchema, { ref: 'DeviceList' })

export type DeviceList = Static<typeof DeviceListSchema>

export const GetDevicesResponseSchema = Type.Object(
  {
    Devices: Type.Optional(
      Type.Intersect([DeviceListSchema, Type.Any({ description: 'The devices.' })]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({ description: 'The token for the next page of results.' }),
      ]),
    ),
  },
  { ref: 'GetDevicesResponse' },
)

export type GetDevicesResponse = Static<typeof GetDevicesResponseSchema>

export const LinkAssociationListSchema = Type.Array(LinkAssociationSchema, {
  ref: 'LinkAssociationList',
})

export type LinkAssociationList = Static<typeof LinkAssociationListSchema>

export const GetLinkAssociationsResponseSchema = Type.Object(
  {
    LinkAssociations: Type.Optional(
      Type.Intersect([
        LinkAssociationListSchema,
        Type.Any({ description: 'The link associations.' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({ description: 'The token for the next page of results.' }),
      ]),
    ),
  },
  { ref: 'GetLinkAssociationsResponse' },
)

export type GetLinkAssociationsResponse = Static<typeof GetLinkAssociationsResponseSchema>

export const LinkListSchema = Type.Array(LinkSchema, { ref: 'LinkList' })

export type LinkList = Static<typeof LinkListSchema>

export const GetLinksResponseSchema = Type.Object(
  {
    Links: Type.Optional(Type.Intersect([LinkListSchema, Type.Any({ description: 'The links.' })])),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({ description: 'The token for the next page of results.' }),
      ]),
    ),
  },
  { ref: 'GetLinksResponse' },
)

export type GetLinksResponse = Static<typeof GetLinksResponseSchema>

export const NetworkResourceCountSchema = Type.Object(
  {
    ResourceType: Type.Optional(
      Type.Intersect([ConstrainedStringSchema, Type.Any({ description: 'The resource type.' })]),
    ),
    Count: Type.Optional(
      Type.Intersect([IntegerSchema, Type.Any({ description: 'The resource count.' })]),
    ),
  },
  { ref: 'NetworkResourceCount', description: 'Describes a resource count.' },
)

export type NetworkResourceCount = Static<typeof NetworkResourceCountSchema>

export const NetworkResourceCountListSchema = Type.Array(NetworkResourceCountSchema, {
  ref: 'NetworkResourceCountList',
})

export type NetworkResourceCountList = Static<typeof NetworkResourceCountListSchema>

export const GetNetworkResourceCountsResponseSchema = Type.Object(
  {
    NetworkResourceCounts: Type.Optional(
      Type.Intersect([
        NetworkResourceCountListSchema,
        Type.Any({ description: 'The count of resources.' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({ description: 'The token for the next page of results.' }),
      ]),
    ),
  },
  { ref: 'GetNetworkResourceCountsResponse' },
)

export type GetNetworkResourceCountsResponse = Static<typeof GetNetworkResourceCountsResponseSchema>

export const RelationshipSchema = Type.Object(
  {
    From: Type.Optional(
      Type.Intersect([
        ConstrainedStringSchema,
        Type.Any({ description: 'The ARN of the resource.' }),
      ]),
    ),
    To: Type.Optional(
      Type.Intersect([
        ConstrainedStringSchema,
        Type.Any({ description: 'The ARN of the resource.' }),
      ]),
    ),
  },
  { ref: 'Relationship', description: 'Describes a resource relationship.' },
)

export type Relationship = Static<typeof RelationshipSchema>

export const RelationshipListSchema = Type.Array(RelationshipSchema, { ref: 'RelationshipList' })

export type RelationshipList = Static<typeof RelationshipListSchema>

export const GetNetworkResourceRelationshipsResponseSchema = Type.Object(
  {
    Relationships: Type.Optional(
      Type.Intersect([
        RelationshipListSchema,
        Type.Any({ description: 'The resource relationships.' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({ description: 'The token for the next page of results.' }),
      ]),
    ),
  },
  { ref: 'GetNetworkResourceRelationshipsResponse' },
)

export type GetNetworkResourceRelationshipsResponse = Static<
  typeof GetNetworkResourceRelationshipsResponseSchema
>

export const NetworkResourceMetadataMapSchema = Type.Record(
  Type.String(),
  ConstrainedStringSchema,
  { ref: 'NetworkResourceMetadataMap' },
)

export type NetworkResourceMetadataMap = Static<typeof NetworkResourceMetadataMapSchema>

export const NetworkResourceSchema = Type.Object(
  {
    RegisteredGatewayArn: Type.Optional(
      Type.Intersect([ResourceArnSchema, Type.Any({ description: 'The ARN of the gateway.' })]),
    ),
    CoreNetworkId: Type.Optional(
      Type.Intersect([CoreNetworkIdSchema, Type.Any({ description: 'The ID of a core network.' })]),
    ),
    AwsRegion: Type.Optional(
      Type.Intersect([
        ExternalRegionCodeSchema,
        Type.Any({ description: 'The Amazon Web Services Region.' }),
      ]),
    ),
    AccountId: Type.Optional(
      Type.Intersect([
        AWSAccountIdSchema,
        Type.Any({ description: 'The Amazon Web Services account ID.' }),
      ]),
    ),
    ResourceType: Type.Optional(
      Type.Intersect([
        ConstrainedStringSchema,
        Type.Any({
          description:
            '<p>The resource type.</p> <p>The following are the supported resource types for Direct Connect:</p> <ul> <li> <p> <code>dxcon</code> </p> </li> <li> <p> <code>dx-gateway</code> </p> </li> <li> <p> <code>dx-vif</code> </p> </li> </ul> <p>The following are the supported resource types for Network Manager:</p> <ul> <li> <p> <code>connection</code> </p> </li> <li> <p> <code>device</code> </p> </li> <li> <p> <code>link</code> </p> </li> <li> <p> <code>site</code> </p> </li> </ul> <p>The following are the supported resource types for Amazon VPC:</p> <ul> <li> <p> <code>customer-gateway</code> </p> </li> <li> <p> <code>transit-gateway</code> </p> </li> <li> <p> <code>transit-gateway-attachment</code> </p> </li> <li> <p> <code>transit-gateway-connect-peer</code> </p> </li> <li> <p> <code>transit-gateway-route-table</code> </p> </li> <li> <p> <code>vpn-connection</code> </p> </li> </ul>',
        }),
      ]),
    ),
    ResourceId: Type.Optional(
      Type.Intersect([
        ConstrainedStringSchema,
        Type.Any({ description: 'The ID of the resource.' }),
      ]),
    ),
    ResourceArn: Type.Optional(
      Type.Intersect([ResourceArnSchema, Type.Any({ description: 'The ARN of the resource.' })]),
    ),
    Definition: Type.Optional(
      Type.Intersect([
        ConstrainedStringSchema,
        Type.Any({
          description:
            'Information about the resource, in JSON format. Network Manager gets this information by describing the resource using its Describe API call.',
        }),
      ]),
    ),
    DefinitionTimestamp: Type.Optional(
      Type.Intersect([
        DateTimeSchema,
        Type.Any({ description: 'The time that the resource definition was retrieved.' }),
      ]),
    ),
    Tags: Type.Optional(Type.Intersect([TagListSchema, Type.Any({ description: 'The tags.' })])),
    Metadata: Type.Optional(
      Type.Intersect([
        NetworkResourceMetadataMapSchema,
        Type.Any({ description: 'The resource metadata.' }),
      ]),
    ),
  },
  { ref: 'NetworkResource', description: 'Describes a network resource.' },
)

export type NetworkResource = Static<typeof NetworkResourceSchema>

export const NetworkResourceListSchema = Type.Array(NetworkResourceSchema, {
  ref: 'NetworkResourceList',
})

export type NetworkResourceList = Static<typeof NetworkResourceListSchema>

export const GetNetworkResourcesResponseSchema = Type.Object(
  {
    NetworkResources: Type.Optional(
      Type.Intersect([
        NetworkResourceListSchema,
        Type.Any({ description: 'The network resources.' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({ description: 'The token for the next page of results.' }),
      ]),
    ),
  },
  { ref: 'GetNetworkResourcesResponse' },
)

export type GetNetworkResourcesResponse = Static<typeof GetNetworkResourcesResponseSchema>

export const CoreNetworkSegmentEdgeIdentifierSchema = Type.Object(
  {
    CoreNetworkId: Type.Optional(
      Type.Intersect([CoreNetworkIdSchema, Type.Any({ description: 'The ID of a core network.' })]),
    ),
    SegmentName: Type.Optional(
      Type.Intersect([
        ConstrainedStringSchema,
        Type.Any({ description: 'The name of the segment edge.' }),
      ]),
    ),
    EdgeLocation: Type.Optional(
      Type.Intersect([
        ExternalRegionCodeSchema,
        Type.Any({ description: 'The Region where the segment edge is located.' }),
      ]),
    ),
  },
  {
    ref: 'CoreNetworkSegmentEdgeIdentifier',
    description: 'Returns details about a core network edge.',
  },
)

export type CoreNetworkSegmentEdgeIdentifier = Static<typeof CoreNetworkSegmentEdgeIdentifierSchema>

export const RouteTableTypeSchema = Type.Union(
  [Type.Literal('TRANSIT_GATEWAY_ROUTE_TABLE'), Type.Literal('CORE_NETWORK_SEGMENT')],
  { ref: 'RouteTableType' },
)

export type RouteTableType = Static<typeof RouteTableTypeSchema>

export const TransitGatewayAttachmentIdSchema = Type.String({
  ref: 'TransitGatewayAttachmentId',
  pattern: '[\\s\\S]*',
  minLength: 0,
  maxLength: 50,
})

export type TransitGatewayAttachmentId = Static<typeof TransitGatewayAttachmentIdSchema>

export const NetworkRouteDestinationSchema = Type.Object(
  {
    CoreNetworkAttachmentId: Type.Optional(
      Type.Intersect([
        AttachmentIdSchema,
        Type.Any({ description: 'The ID of a core network attachment.' }),
      ]),
    ),
    TransitGatewayAttachmentId: Type.Optional(
      Type.Intersect([
        TransitGatewayAttachmentIdSchema,
        Type.Any({ description: 'The ID of the transit gateway attachment.' }),
      ]),
    ),
    SegmentName: Type.Optional(
      Type.Intersect([
        ConstrainedStringSchema,
        Type.Any({ description: 'The name of the segment.' }),
      ]),
    ),
    EdgeLocation: Type.Optional(
      Type.Intersect([
        ExternalRegionCodeSchema,
        Type.Any({ description: 'The edge location for the network destination.' }),
      ]),
    ),
    ResourceType: Type.Optional(
      Type.Intersect([ConstrainedStringSchema, Type.Any({ description: 'The resource type.' })]),
    ),
    ResourceId: Type.Optional(
      Type.Intersect([
        ConstrainedStringSchema,
        Type.Any({ description: 'The ID of the resource.' }),
      ]),
    ),
  },
  { ref: 'NetworkRouteDestination', description: 'Describes the destination of a network route.' },
)

export type NetworkRouteDestination = Static<typeof NetworkRouteDestinationSchema>

export const NetworkRouteDestinationListSchema = Type.Array(NetworkRouteDestinationSchema, {
  ref: 'NetworkRouteDestinationList',
})

export type NetworkRouteDestinationList = Static<typeof NetworkRouteDestinationListSchema>

export const RouteStateSchema = Type.Union([Type.Literal('ACTIVE'), Type.Literal('BLACKHOLE')], {
  ref: 'RouteState',
})

export type RouteState = Static<typeof RouteStateSchema>

export const RouteTypeSchema = Type.Union([Type.Literal('PROPAGATED'), Type.Literal('STATIC')], {
  ref: 'RouteType',
})

export type RouteType = Static<typeof RouteTypeSchema>

export const NetworkRouteSchema = Type.Object(
  {
    DestinationCidrBlock: Type.Optional(
      Type.Intersect([
        ConstrainedStringSchema,
        Type.Any({ description: 'A unique identifier for the route, such as a CIDR block.' }),
      ]),
    ),
    Destinations: Type.Optional(
      Type.Intersect([
        NetworkRouteDestinationListSchema,
        Type.Any({ description: 'The destinations.' }),
      ]),
    ),
    PrefixListId: Type.Optional(
      Type.Intersect([
        ConstrainedStringSchema,
        Type.Any({ description: 'The ID of the prefix list.' }),
      ]),
    ),
    State: Type.Optional(
      Type.Intersect([
        RouteStateSchema,
        Type.Any({
          description:
            'The route state. The possible values are <code>active</code> and <code>blackhole</code>.',
        }),
      ]),
    ),
    Type: Type.Optional(
      Type.Intersect([
        RouteTypeSchema,
        Type.Any({
          description:
            'The route type. The possible values are <code>propagated</code> and <code>static</code>.',
        }),
      ]),
    ),
  },
  { ref: 'NetworkRoute', description: 'Describes a network route.' },
)

export type NetworkRoute = Static<typeof NetworkRouteSchema>

export const NetworkRouteListSchema = Type.Array(NetworkRouteSchema, { ref: 'NetworkRouteList' })

export type NetworkRouteList = Static<typeof NetworkRouteListSchema>

export const GetNetworkRoutesResponseSchema = Type.Object(
  {
    RouteTableArn: Type.Optional(
      Type.Intersect([ResourceArnSchema, Type.Any({ description: 'The ARN of the route table.' })]),
    ),
    CoreNetworkSegmentEdge: Type.Optional(
      Type.Intersect([
        CoreNetworkSegmentEdgeIdentifierSchema,
        Type.Any({ description: 'Describes a core network segment edge.' }),
      ]),
    ),
    RouteTableType: Type.Optional(
      Type.Intersect([RouteTableTypeSchema, Type.Any({ description: 'The route table type.' })]),
    ),
    RouteTableTimestamp: Type.Optional(
      Type.Intersect([DateTimeSchema, Type.Any({ description: 'The route table creation time.' })]),
    ),
    NetworkRoutes: Type.Optional(
      Type.Intersect([NetworkRouteListSchema, Type.Any({ description: 'The network routes.' })]),
    ),
  },
  { ref: 'GetNetworkRoutesResponse' },
)

export type GetNetworkRoutesResponse = Static<typeof GetNetworkRoutesResponseSchema>

export const FilterValueSchema = Type.String({
  ref: 'FilterValue',
  pattern: '^[0-9a-zA-Z\\*\\.\\\\/\\?-]*$',
  maxLength: 255,
})

export type FilterValue = Static<typeof FilterValueSchema>

export const FilterValuesSchema = Type.Array(FilterValueSchema, { ref: 'FilterValues' })

export type FilterValues = Static<typeof FilterValuesSchema>

export const ConnectionTypeSchema = Type.Union([Type.Literal('BGP'), Type.Literal('IPSEC')], {
  ref: 'ConnectionType',
})

export type ConnectionType = Static<typeof ConnectionTypeSchema>

export const ConnectionStatusSchema = Type.Union([Type.Literal('UP'), Type.Literal('DOWN')], {
  ref: 'ConnectionStatus',
})

export type ConnectionStatus = Static<typeof ConnectionStatusSchema>

export const ConnectionHealthSchema = Type.Object(
  {
    Type: Type.Optional(
      Type.Intersect([ConnectionTypeSchema, Type.Any({ description: 'The connection type.' })]),
    ),
    Status: Type.Optional(
      Type.Intersect([ConnectionStatusSchema, Type.Any({ description: 'The connection status.' })]),
    ),
    Timestamp: Type.Optional(
      Type.Intersect([
        DateTimeSchema,
        Type.Any({ description: 'The time the status was last updated.' }),
      ]),
    ),
  },
  { ref: 'ConnectionHealth', description: 'Describes connection health.' },
)

export type ConnectionHealth = Static<typeof ConnectionHealthSchema>

export const NetworkTelemetrySchema = Type.Object(
  {
    RegisteredGatewayArn: Type.Optional(
      Type.Intersect([ResourceArnSchema, Type.Any({ description: 'The ARN of the gateway.' })]),
    ),
    CoreNetworkId: Type.Optional(
      Type.Intersect([CoreNetworkIdSchema, Type.Any({ description: 'The ID of a core network.' })]),
    ),
    AwsRegion: Type.Optional(
      Type.Intersect([
        ExternalRegionCodeSchema,
        Type.Any({ description: 'The Amazon Web Services Region.' }),
      ]),
    ),
    AccountId: Type.Optional(
      Type.Intersect([
        AWSAccountIdSchema,
        Type.Any({ description: 'The Amazon Web Services account ID.' }),
      ]),
    ),
    ResourceType: Type.Optional(
      Type.Intersect([ConstrainedStringSchema, Type.Any({ description: 'The resource type.' })]),
    ),
    ResourceId: Type.Optional(
      Type.Intersect([
        ConstrainedStringSchema,
        Type.Any({ description: 'The ID of the resource.' }),
      ]),
    ),
    ResourceArn: Type.Optional(
      Type.Intersect([ResourceArnSchema, Type.Any({ description: 'The ARN of the resource.' })]),
    ),
    Address: Type.Optional(
      Type.Intersect([ConstrainedStringSchema, Type.Any({ description: 'The address.' })]),
    ),
    Health: Type.Optional(
      Type.Intersect([ConnectionHealthSchema, Type.Any({ description: 'The connection health.' })]),
    ),
  },
  { ref: 'NetworkTelemetry', description: 'Describes the telemetry information for a resource.' },
)

export type NetworkTelemetry = Static<typeof NetworkTelemetrySchema>

export const NetworkTelemetryListSchema = Type.Array(NetworkTelemetrySchema, {
  ref: 'NetworkTelemetryList',
})

export type NetworkTelemetryList = Static<typeof NetworkTelemetryListSchema>

export const GetNetworkTelemetryResponseSchema = Type.Object(
  {
    NetworkTelemetry: Type.Optional(
      Type.Intersect([
        NetworkTelemetryListSchema,
        Type.Any({ description: 'The network telemetry.' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({ description: 'The token for the next page of results.' }),
      ]),
    ),
  },
  { ref: 'GetNetworkTelemetryResponse' },
)

export type GetNetworkTelemetryResponse = Static<typeof GetNetworkTelemetryResponseSchema>

export const ResourcePolicyDocumentSchema = Type.String({
  ref: 'ResourcePolicyDocument',
  pattern: '[\\s\\S]*',
  minLength: 0,
  maxLength: 10000000,
})

export type ResourcePolicyDocument = Static<typeof ResourcePolicyDocumentSchema>

export const GetResourcePolicyResponseSchema = Type.Object(
  {
    PolicyDocument: Type.Optional(
      Type.Intersect([
        ResourcePolicyDocumentSchema,
        Type.Any({ description: 'The resource policy document.' }),
      ]),
    ),
  },
  { ref: 'GetResourcePolicyResponse' },
)

export type GetResourcePolicyResponse = Static<typeof GetResourcePolicyResponseSchema>

export const RouteAnalysisStatusSchema = Type.Union(
  [Type.Literal('RUNNING'), Type.Literal('COMPLETED'), Type.Literal('FAILED')],
  { ref: 'RouteAnalysisStatus' },
)

export type RouteAnalysisStatus = Static<typeof RouteAnalysisStatusSchema>

export const TransitGatewayAttachmentArnSchema = Type.String({
  ref: 'TransitGatewayAttachmentArn',
  pattern: '[\\s\\S]*',
  minLength: 0,
  maxLength: 500,
})

export type TransitGatewayAttachmentArn = Static<typeof TransitGatewayAttachmentArnSchema>

export const RouteAnalysisEndpointOptionsSchema = Type.Object(
  {
    TransitGatewayAttachmentArn: Type.Optional(
      Type.Intersect([
        TransitGatewayAttachmentArnSchema,
        Type.Any({ description: 'The ARN of the transit gateway attachment.' }),
      ]),
    ),
    TransitGatewayArn: Type.Optional(
      Type.Intersect([
        TransitGatewayArnSchema,
        Type.Any({ description: 'The ARN of the transit gateway.' }),
      ]),
    ),
    IpAddress: Type.Optional(
      Type.Intersect([IPAddressSchema, Type.Any({ description: 'The IP address.' })]),
    ),
  },
  { ref: 'RouteAnalysisEndpointOptions', description: 'Describes a source or a destination.' },
)

export type RouteAnalysisEndpointOptions = Static<typeof RouteAnalysisEndpointOptionsSchema>

export const RouteAnalysisCompletionResultCodeSchema = Type.Union(
  [Type.Literal('CONNECTED'), Type.Literal('NOT_CONNECTED')],
  { ref: 'RouteAnalysisCompletionResultCode' },
)

export type RouteAnalysisCompletionResultCode = Static<
  typeof RouteAnalysisCompletionResultCodeSchema
>

export const RouteAnalysisCompletionReasonCodeSchema = Type.Union(
  [
    Type.Literal('TRANSIT_GATEWAY_ATTACHMENT_NOT_FOUND'),
    Type.Literal('TRANSIT_GATEWAY_ATTACHMENT_NOT_IN_TRANSIT_GATEWAY'),
    Type.Literal('CYCLIC_PATH_DETECTED'),
    Type.Literal('TRANSIT_GATEWAY_ATTACHMENT_STABLE_ROUTE_TABLE_NOT_FOUND'),
    Type.Literal('ROUTE_NOT_FOUND'),
    Type.Literal('BLACKHOLE_ROUTE_FOR_DESTINATION_FOUND'),
    Type.Literal('INACTIVE_ROUTE_FOR_DESTINATION_FOUND'),
    Type.Literal('TRANSIT_GATEWAY_ATTACHMENT_ATTACH_ARN_NO_MATCH'),
    Type.Literal('MAX_HOPS_EXCEEDED'),
    Type.Literal('POSSIBLE_MIDDLEBOX'),
    Type.Literal('NO_DESTINATION_ARN_PROVIDED'),
  ],
  { ref: 'RouteAnalysisCompletionReasonCode' },
)

export type RouteAnalysisCompletionReasonCode = Static<
  typeof RouteAnalysisCompletionReasonCodeSchema
>

export const ReasonContextValueSchema = Type.String({
  ref: 'ReasonContextValue',
  pattern: '[\\s\\S]*',
  minLength: 0,
  maxLength: 10000000,
})

export type ReasonContextValue = Static<typeof ReasonContextValueSchema>

export const ReasonContextMapSchema = Type.Record(Type.String(), ReasonContextValueSchema, {
  ref: 'ReasonContextMap',
})

export type ReasonContextMap = Static<typeof ReasonContextMapSchema>

export const RouteAnalysisCompletionSchema = Type.Object(
  {
    ResultCode: Type.Optional(
      Type.Intersect([
        RouteAnalysisCompletionResultCodeSchema,
        Type.Any({
          description:
            'The result of the analysis. If the status is <code>NOT_CONNECTED</code>, check the reason code.',
        }),
      ]),
    ),
    ReasonCode: Type.Optional(
      Type.Intersect([
        RouteAnalysisCompletionReasonCodeSchema,
        Type.Any({
          description:
            '<p>The reason code. Available only if a connection is not found.</p> <ul> <li> <p> <code>BLACKHOLE_ROUTE_FOR_DESTINATION_FOUND</code> - Found a black hole route with the destination CIDR block.</p> </li> <li> <p> <code>CYCLIC_PATH_DETECTED</code> - Found the same resource multiple times while traversing the path.</p> </li> <li> <p> <code>INACTIVE_ROUTE_FOR_DESTINATION_FOUND</code> - Found an inactive route with the destination CIDR block.</p> </li> <li> <p> <code>MAX_HOPS_EXCEEDED</code> - Analysis exceeded 64 hops without finding the destination.</p> </li> <li> <p> <code>ROUTE_NOT_FOUND</code> - Cannot find a route table with the destination CIDR block.</p> </li> <li> <p> <code>TGW_ATTACH_ARN_NO_MATCH</code> - Found an attachment, but not with the correct destination ARN.</p> </li> <li> <p> <code>TGW_ATTACH_NOT_FOUND</code> - Cannot find an attachment.</p> </li> <li> <p> <code>TGW_ATTACH_NOT_IN_TGW</code> - Found an attachment, but not to the correct transit gateway.</p> </li> <li> <p> <code>TGW_ATTACH_STABLE_ROUTE_TABLE_NOT_FOUND</code> - The state of the route table association is not associated.</p> </li> </ul>',
        }),
      ]),
    ),
    ReasonContext: Type.Optional(
      Type.Intersect([
        ReasonContextMapSchema,
        Type.Any({
          description:
            'Additional information about the path. Available only if a connection is not found.',
        }),
      ]),
    ),
  },
  {
    ref: 'RouteAnalysisCompletion',
    description: 'Describes the status of an analysis at completion.',
  },
)

export type RouteAnalysisCompletion = Static<typeof RouteAnalysisCompletionSchema>

export const NetworkResourceSummarySchema = Type.Object(
  {
    RegisteredGatewayArn: Type.Optional(
      Type.Intersect([ResourceArnSchema, Type.Any({ description: 'The ARN of the gateway.' })]),
    ),
    ResourceArn: Type.Optional(
      Type.Intersect([ResourceArnSchema, Type.Any({ description: 'The ARN of the resource.' })]),
    ),
    ResourceType: Type.Optional(
      Type.Intersect([ConstrainedStringSchema, Type.Any({ description: 'The resource type.' })]),
    ),
    Definition: Type.Optional(
      Type.Intersect([
        ConstrainedStringSchema,
        Type.Any({
          description:
            'Information about the resource, in JSON format. Network Manager gets this information by describing the resource using its Describe API call.',
        }),
      ]),
    ),
    NameTag: Type.Optional(
      Type.Intersect([
        ConstrainedStringSchema,
        Type.Any({ description: 'The value for the Name tag.' }),
      ]),
    ),
    IsMiddlebox: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({ description: 'Indicates whether this is a middlebox appliance.' }),
      ]),
    ),
  },
  { ref: 'NetworkResourceSummary', description: 'Describes a network resource.' },
)

export type NetworkResourceSummary = Static<typeof NetworkResourceSummarySchema>

export const PathComponentSchema = Type.Object(
  {
    Sequence: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({ description: 'The sequence number in the path. The destination is 0.' }),
      ]),
    ),
    Resource: Type.Optional(
      Type.Intersect([NetworkResourceSummarySchema, Type.Any({ description: 'The resource.' })]),
    ),
    DestinationCidrBlock: Type.Optional(
      Type.Intersect([
        ConstrainedStringSchema,
        Type.Any({ description: 'The destination CIDR block in the route table.' }),
      ]),
    ),
  },
  { ref: 'PathComponent', description: 'Describes a path component.' },
)

export type PathComponent = Static<typeof PathComponentSchema>

export const PathComponentListSchema = Type.Array(PathComponentSchema, { ref: 'PathComponentList' })

export type PathComponentList = Static<typeof PathComponentListSchema>

export const RouteAnalysisPathSchema = Type.Object(
  {
    CompletionStatus: Type.Optional(
      Type.Intersect([
        RouteAnalysisCompletionSchema,
        Type.Any({ description: 'The status of the analysis at completion.' }),
      ]),
    ),
    Path: Type.Optional(
      Type.Intersect([
        PathComponentListSchema,
        Type.Any({ description: 'The route analysis path.' }),
      ]),
    ),
  },
  { ref: 'RouteAnalysisPath', description: 'Describes a route analysis path.' },
)

export type RouteAnalysisPath = Static<typeof RouteAnalysisPathSchema>

export const RouteAnalysisSchema = Type.Object(
  {
    GlobalNetworkId: Type.Optional(
      Type.Intersect([
        GlobalNetworkIdSchema,
        Type.Any({ description: 'The ID of the global network.' }),
      ]),
    ),
    OwnerAccountId: Type.Optional(
      Type.Intersect([
        AWSAccountIdSchema,
        Type.Any({ description: 'The ID of the AWS account that created the route analysis.' }),
      ]),
    ),
    RouteAnalysisId: Type.Optional(
      Type.Intersect([
        ConstrainedStringSchema,
        Type.Any({ description: 'The ID of the route analysis.' }),
      ]),
    ),
    StartTimestamp: Type.Optional(
      Type.Intersect([
        DateTimeSchema,
        Type.Any({ description: 'The time that the analysis started.' }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        RouteAnalysisStatusSchema,
        Type.Any({ description: 'The status of the route analysis.' }),
      ]),
    ),
    Source: Type.Optional(
      Type.Intersect([
        RouteAnalysisEndpointOptionsSchema,
        Type.Any({ description: 'The source.' }),
      ]),
    ),
    Destination: Type.Optional(
      Type.Intersect([
        RouteAnalysisEndpointOptionsSchema,
        Type.Any({ description: 'The destination.' }),
      ]),
    ),
    IncludeReturnPath: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'Indicates whether to analyze the return path. The return path is not analyzed if the forward path analysis does not succeed.',
        }),
      ]),
    ),
    UseMiddleboxes: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'Indicates whether to include the location of middlebox appliances in the route analysis.',
        }),
      ]),
    ),
    ForwardPath: Type.Optional(
      Type.Intersect([RouteAnalysisPathSchema, Type.Any({ description: 'The forward path.' })]),
    ),
    ReturnPath: Type.Optional(
      Type.Intersect([RouteAnalysisPathSchema, Type.Any({ description: 'The return path.' })]),
    ),
  },
  { ref: 'RouteAnalysis', description: 'Describes a route analysis.' },
)

export type RouteAnalysis = Static<typeof RouteAnalysisSchema>

export const GetRouteAnalysisResponseSchema = Type.Object(
  {
    RouteAnalysis: Type.Optional(
      Type.Intersect([RouteAnalysisSchema, Type.Any({ description: 'The route analysis.' })]),
    ),
  },
  { ref: 'GetRouteAnalysisResponse' },
)

export type GetRouteAnalysisResponse = Static<typeof GetRouteAnalysisResponseSchema>

export const GetSiteToSiteVpnAttachmentResponseSchema = Type.Object(
  {
    SiteToSiteVpnAttachment: Type.Optional(
      Type.Intersect([
        SiteToSiteVpnAttachmentSchema,
        Type.Any({ description: 'Describes the site-to-site attachment.' }),
      ]),
    ),
  },
  { ref: 'GetSiteToSiteVpnAttachmentResponse' },
)

export type GetSiteToSiteVpnAttachmentResponse = Static<
  typeof GetSiteToSiteVpnAttachmentResponseSchema
>

export const SiteListSchema = Type.Array(SiteSchema, { ref: 'SiteList' })

export type SiteList = Static<typeof SiteListSchema>

export const GetSitesResponseSchema = Type.Object(
  {
    Sites: Type.Optional(Type.Intersect([SiteListSchema, Type.Any({ description: 'The sites.' })])),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({ description: 'The token for the next page of results.' }),
      ]),
    ),
  },
  { ref: 'GetSitesResponse' },
)

export type GetSitesResponse = Static<typeof GetSitesResponseSchema>

export const TransitGatewayConnectPeerAssociationListSchema = Type.Array(
  TransitGatewayConnectPeerAssociationSchema,
  { ref: 'TransitGatewayConnectPeerAssociationList' },
)

export type TransitGatewayConnectPeerAssociationList = Static<
  typeof TransitGatewayConnectPeerAssociationListSchema
>

export const GetTransitGatewayConnectPeerAssociationsResponseSchema = Type.Object(
  {
    TransitGatewayConnectPeerAssociations: Type.Optional(
      Type.Intersect([
        TransitGatewayConnectPeerAssociationListSchema,
        Type.Any({
          description: 'Information about the transit gateway Connect peer associations.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({ description: 'The token to use for the next page of results.' }),
      ]),
    ),
  },
  { ref: 'GetTransitGatewayConnectPeerAssociationsResponse' },
)

export type GetTransitGatewayConnectPeerAssociationsResponse = Static<
  typeof GetTransitGatewayConnectPeerAssociationsResponseSchema
>

export const GetTransitGatewayPeeringResponseSchema = Type.Object(
  {
    TransitGatewayPeering: Type.Optional(
      Type.Intersect([
        TransitGatewayPeeringSchema,
        Type.Any({ description: 'Returns information about a transit gateway peering. ' }),
      ]),
    ),
  },
  { ref: 'GetTransitGatewayPeeringResponse' },
)

export type GetTransitGatewayPeeringResponse = Static<typeof GetTransitGatewayPeeringResponseSchema>

export const TransitGatewayRegistrationListSchema = Type.Array(TransitGatewayRegistrationSchema, {
  ref: 'TransitGatewayRegistrationList',
})

export type TransitGatewayRegistrationList = Static<typeof TransitGatewayRegistrationListSchema>

export const GetTransitGatewayRegistrationsResponseSchema = Type.Object(
  {
    TransitGatewayRegistrations: Type.Optional(
      Type.Intersect([
        TransitGatewayRegistrationListSchema,
        Type.Any({ description: 'The transit gateway registrations.' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({ description: 'The token for the next page of results.' }),
      ]),
    ),
  },
  { ref: 'GetTransitGatewayRegistrationsResponse' },
)

export type GetTransitGatewayRegistrationsResponse = Static<
  typeof GetTransitGatewayRegistrationsResponseSchema
>

export const GetTransitGatewayRouteTableAttachmentResponseSchema = Type.Object(
  {
    TransitGatewayRouteTableAttachment: Type.Optional(
      Type.Intersect([
        TransitGatewayRouteTableAttachmentSchema,
        Type.Any({
          description: 'Returns information about the transit gateway route table attachment.',
        }),
      ]),
    ),
  },
  { ref: 'GetTransitGatewayRouteTableAttachmentResponse' },
)

export type GetTransitGatewayRouteTableAttachmentResponse = Static<
  typeof GetTransitGatewayRouteTableAttachmentResponseSchema
>

export const GetVpcAttachmentResponseSchema = Type.Object(
  {
    VpcAttachment: Type.Optional(
      Type.Intersect([
        VpcAttachmentSchema,
        Type.Any({ description: 'Returns details about a VPC attachment.' }),
      ]),
    ),
  },
  { ref: 'GetVpcAttachmentResponse' },
)

export type GetVpcAttachmentResponse = Static<typeof GetVpcAttachmentResponseSchema>

export const AttachmentListSchema = Type.Array(AttachmentSchema, { ref: 'AttachmentList' })

export type AttachmentList = Static<typeof AttachmentListSchema>

export const ListAttachmentsResponseSchema = Type.Object(
  {
    Attachments: Type.Optional(
      Type.Intersect([
        AttachmentListSchema,
        Type.Any({ description: 'Describes the list of attachments.' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({ description: 'The token for the next page of results.' }),
      ]),
    ),
  },
  { ref: 'ListAttachmentsResponse' },
)

export type ListAttachmentsResponse = Static<typeof ListAttachmentsResponseSchema>

export const ConnectPeerSummarySchema = Type.Object(
  {
    CoreNetworkId: Type.Optional(
      Type.Intersect([CoreNetworkIdSchema, Type.Any({ description: 'The ID of a core network.' })]),
    ),
    ConnectAttachmentId: Type.Optional(
      Type.Intersect([
        AttachmentIdSchema,
        Type.Any({ description: 'The ID of a Connect peer attachment.' }),
      ]),
    ),
    ConnectPeerId: Type.Optional(
      Type.Intersect([ConnectPeerIdSchema, Type.Any({ description: 'The ID of a Connect peer.' })]),
    ),
    EdgeLocation: Type.Optional(
      Type.Intersect([
        ExternalRegionCodeSchema,
        Type.Any({ description: 'The Region where the edge is located.' }),
      ]),
    ),
    ConnectPeerState: Type.Optional(
      Type.Intersect([
        ConnectPeerStateSchema,
        Type.Any({ description: 'The state of a Connect peer.' }),
      ]),
    ),
    CreatedAt: Type.Optional(
      Type.Intersect([
        DateTimeSchema,
        Type.Any({ description: 'The timestamp when a Connect peer was created.' }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([
        TagListSchema,
        Type.Any({
          description: 'The list of key-value tags associated with the Connect peer summary.',
        }),
      ]),
    ),
  },
  { ref: 'ConnectPeerSummary', description: 'Summary description of a Connect peer.' },
)

export type ConnectPeerSummary = Static<typeof ConnectPeerSummarySchema>

export const ConnectPeerSummaryListSchema = Type.Array(ConnectPeerSummarySchema, {
  ref: 'ConnectPeerSummaryList',
})

export type ConnectPeerSummaryList = Static<typeof ConnectPeerSummaryListSchema>

export const ListConnectPeersResponseSchema = Type.Object(
  {
    ConnectPeers: Type.Optional(
      Type.Intersect([
        ConnectPeerSummaryListSchema,
        Type.Any({ description: 'Describes the Connect peers.' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({ description: 'The token for the next page of results.' }),
      ]),
    ),
  },
  { ref: 'ListConnectPeersResponse' },
)

export type ListConnectPeersResponse = Static<typeof ListConnectPeersResponseSchema>

export const CoreNetworkPolicyVersionSchema = Type.Object(
  {
    CoreNetworkId: Type.Optional(
      Type.Intersect([CoreNetworkIdSchema, Type.Any({ description: 'The ID of a core network.' })]),
    ),
    PolicyVersionId: Type.Optional(
      Type.Intersect([IntegerSchema, Type.Any({ description: 'The ID of the policy version.' })]),
    ),
    Alias: Type.Optional(
      Type.Intersect([
        CoreNetworkPolicyAliasSchema,
        Type.Any({
          description:
            'Whether a core network policy is the current policy or the most recently submitted policy.',
        }),
      ]),
    ),
    Description: Type.Optional(
      Type.Intersect([
        ConstrainedStringSchema,
        Type.Any({ description: 'The description of a core network policy version.' }),
      ]),
    ),
    CreatedAt: Type.Optional(
      Type.Intersect([
        DateTimeSchema,
        Type.Any({ description: 'The timestamp when a core network policy version was created.' }),
      ]),
    ),
    ChangeSetState: Type.Optional(
      Type.Intersect([
        ChangeSetStateSchema,
        Type.Any({ description: 'The status of the policy version change set.' }),
      ]),
    ),
  },
  { ref: 'CoreNetworkPolicyVersion', description: 'Describes a core network policy version.' },
)

export type CoreNetworkPolicyVersion = Static<typeof CoreNetworkPolicyVersionSchema>

export const CoreNetworkPolicyVersionListSchema = Type.Array(CoreNetworkPolicyVersionSchema, {
  ref: 'CoreNetworkPolicyVersionList',
})

export type CoreNetworkPolicyVersionList = Static<typeof CoreNetworkPolicyVersionListSchema>

export const ListCoreNetworkPolicyVersionsResponseSchema = Type.Object(
  {
    CoreNetworkPolicyVersions: Type.Optional(
      Type.Intersect([
        CoreNetworkPolicyVersionListSchema,
        Type.Any({ description: 'Describes core network policy versions.' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({ description: 'The token for the next page of results.' }),
      ]),
    ),
  },
  { ref: 'ListCoreNetworkPolicyVersionsResponse' },
)

export type ListCoreNetworkPolicyVersionsResponse = Static<
  typeof ListCoreNetworkPolicyVersionsResponseSchema
>

export const CoreNetworkSummarySchema = Type.Object(
  {
    CoreNetworkId: Type.Optional(
      Type.Intersect([CoreNetworkIdSchema, Type.Any({ description: 'The ID of a core network.' })]),
    ),
    CoreNetworkArn: Type.Optional(
      Type.Intersect([CoreNetworkArnSchema, Type.Any({ description: 'a core network ARN.' })]),
    ),
    GlobalNetworkId: Type.Optional(
      Type.Intersect([GlobalNetworkIdSchema, Type.Any({ description: 'The global network ID.' })]),
    ),
    OwnerAccountId: Type.Optional(
      Type.Intersect([
        AWSAccountIdSchema,
        Type.Any({ description: 'The ID of the account owner.' }),
      ]),
    ),
    State: Type.Optional(
      Type.Intersect([
        CoreNetworkStateSchema,
        Type.Any({ description: 'The state of a core network.' }),
      ]),
    ),
    Description: Type.Optional(
      Type.Intersect([
        ConstrainedStringSchema,
        Type.Any({ description: 'The description of a core network.' }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([
        TagListSchema,
        Type.Any({ description: 'The key-value tags associated with a core network summary.' }),
      ]),
    ),
  },
  { ref: 'CoreNetworkSummary', description: 'Returns summary information about a core network.' },
)

export type CoreNetworkSummary = Static<typeof CoreNetworkSummarySchema>

export const CoreNetworkSummaryListSchema = Type.Array(CoreNetworkSummarySchema, {
  ref: 'CoreNetworkSummaryList',
})

export type CoreNetworkSummaryList = Static<typeof CoreNetworkSummaryListSchema>

export const ListCoreNetworksResponseSchema = Type.Object(
  {
    CoreNetworks: Type.Optional(
      Type.Intersect([
        CoreNetworkSummaryListSchema,
        Type.Any({ description: 'Describes the list of core networks.' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({ description: 'The token for the next page of results.' }),
      ]),
    ),
  },
  { ref: 'ListCoreNetworksResponse' },
)

export type ListCoreNetworksResponse = Static<typeof ListCoreNetworksResponseSchema>

export const OrganizationIdSchema = Type.String({
  ref: 'OrganizationId',
  pattern: '^o-([0-9a-f]{8,17})$',
  minLength: 0,
  maxLength: 50,
})

export type OrganizationId = Static<typeof OrganizationIdSchema>

export const OrganizationAwsServiceAccessStatusSchema = Type.String({
  ref: 'OrganizationAwsServiceAccessStatus',
  minLength: 0,
  maxLength: 50,
})

export type OrganizationAwsServiceAccessStatus = Static<
  typeof OrganizationAwsServiceAccessStatusSchema
>

export const SLRDeploymentStatusSchema = Type.String({
  ref: 'SLRDeploymentStatus',
  minLength: 0,
  maxLength: 50,
})

export type SLRDeploymentStatus = Static<typeof SLRDeploymentStatusSchema>

export const AccountIdSchema = Type.String({ ref: 'AccountId', minLength: 0, maxLength: 50 })

export type AccountId = Static<typeof AccountIdSchema>

export const AccountStatusSchema = Type.Object(
  {
    AccountId: Type.Optional(
      Type.Intersect([
        AccountIdSchema,
        Type.Any({
          description: 'The ID of an account within the Amazon Web Services Organization.',
        }),
      ]),
    ),
    SLRDeploymentStatus: Type.Optional(
      Type.Intersect([
        SLRDeploymentStatusSchema,
        Type.Any({ description: 'The status of SLR deployment for the account.' }),
      ]),
    ),
  },
  {
    ref: 'AccountStatus',
    description:
      'Describes the current status of an account within an Amazon Web Services Organization, including service-linked roles (SLRs).',
  },
)

export type AccountStatus = Static<typeof AccountStatusSchema>

export const AccountStatusListSchema = Type.Array(AccountStatusSchema, { ref: 'AccountStatusList' })

export type AccountStatusList = Static<typeof AccountStatusListSchema>

export const OrganizationStatusSchema = Type.Object(
  {
    OrganizationId: Type.Optional(
      Type.Intersect([
        OrganizationIdSchema,
        Type.Any({ description: 'The ID of an Amazon Web Services Organization.' }),
      ]),
    ),
    OrganizationAwsServiceAccessStatus: Type.Optional(
      Type.Intersect([
        OrganizationAwsServiceAccessStatusSchema,
        Type.Any({
          description:
            "The status of the organization's AWS service access. This will be <code>ENABLED</code> or <code>DISABLED</code>.",
        }),
      ]),
    ),
    SLRDeploymentStatus: Type.Optional(
      Type.Intersect([
        SLRDeploymentStatusSchema,
        Type.Any({
          description:
            'The status of the SLR deployment for the account. This will be either <code>SUCCEEDED</code> or <code>IN_PROGRESS</code>.',
        }),
      ]),
    ),
    AccountStatusList: Type.Optional(
      Type.Intersect([
        AccountStatusListSchema,
        Type.Any({
          description:
            "The current service-linked role (SLR) deployment status for an Amazon Web Services Organization's accounts. This will be either <code>SUCCEEDED</code> or <code>IN_PROGRESS</code>.",
        }),
      ]),
    ),
  },
  {
    ref: 'OrganizationStatus',
    description:
      'The status of an Amazon Web Services Organization and the accounts within that organization.',
  },
)

export type OrganizationStatus = Static<typeof OrganizationStatusSchema>

export const ListOrganizationServiceAccessStatusResponseSchema = Type.Object(
  {
    OrganizationStatus: Type.Optional(
      Type.Intersect([
        OrganizationStatusSchema,
        Type.Any({ description: 'Displays the status of an Amazon Web Services Organization.' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({ description: 'The token for the next page of results.' }),
      ]),
    ),
  },
  { ref: 'ListOrganizationServiceAccessStatusResponse' },
)

export type ListOrganizationServiceAccessStatusResponse = Static<
  typeof ListOrganizationServiceAccessStatusResponseSchema
>

export const PeeringListSchema = Type.Array(PeeringSchema, { ref: 'PeeringList' })

export type PeeringList = Static<typeof PeeringListSchema>

export const ListPeeringsResponseSchema = Type.Object(
  {
    Peerings: Type.Optional(
      Type.Intersect([
        PeeringListSchema,
        Type.Any({
          description:
            'Lists the transit gateway peerings for the <code>ListPeerings</code> request.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({ description: 'The token for the next page of results.' }),
      ]),
    ),
  },
  { ref: 'ListPeeringsResponse' },
)

export type ListPeeringsResponse = Static<typeof ListPeeringsResponseSchema>

export const ListTagsForResourceResponseSchema = Type.Object(
  {
    TagList: Type.Optional(
      Type.Intersect([TagListSchema, Type.Any({ description: 'The list of tags.' })]),
    ),
  },
  { ref: 'ListTagsForResourceResponse' },
)

export type ListTagsForResourceResponse = Static<typeof ListTagsForResourceResponseSchema>

export const PutCoreNetworkPolicyResponseSchema = Type.Object(
  {
    CoreNetworkPolicy: Type.Optional(
      Type.Intersect([
        CoreNetworkPolicySchema,
        Type.Any({ description: 'Describes the changed core network policy.' }),
      ]),
    ),
  },
  { ref: 'PutCoreNetworkPolicyResponse' },
)

export type PutCoreNetworkPolicyResponse = Static<typeof PutCoreNetworkPolicyResponseSchema>

export const PutResourcePolicyResponseSchema = Type.Object({}, { ref: 'PutResourcePolicyResponse' })

export type PutResourcePolicyResponse = Static<typeof PutResourcePolicyResponseSchema>

export const RegisterTransitGatewayResponseSchema = Type.Object(
  {
    TransitGatewayRegistration: Type.Optional(
      Type.Intersect([
        TransitGatewayRegistrationSchema,
        Type.Any({ description: 'Information about the transit gateway registration.' }),
      ]),
    ),
  },
  { ref: 'RegisterTransitGatewayResponse' },
)

export type RegisterTransitGatewayResponse = Static<typeof RegisterTransitGatewayResponseSchema>

export const RejectAttachmentResponseSchema = Type.Object(
  {
    Attachment: Type.Optional(
      Type.Intersect([
        AttachmentSchema,
        Type.Any({ description: 'Describes the rejected attachment request.' }),
      ]),
    ),
  },
  { ref: 'RejectAttachmentResponse' },
)

export type RejectAttachmentResponse = Static<typeof RejectAttachmentResponseSchema>

export const RestoreCoreNetworkPolicyVersionResponseSchema = Type.Object(
  {
    CoreNetworkPolicy: Type.Optional(
      Type.Intersect([
        CoreNetworkPolicySchema,
        Type.Any({ description: 'Describes the restored core network policy.' }),
      ]),
    ),
  },
  { ref: 'RestoreCoreNetworkPolicyVersionResponse' },
)

export type RestoreCoreNetworkPolicyVersionResponse = Static<
  typeof RestoreCoreNetworkPolicyVersionResponseSchema
>

export const StartOrganizationServiceAccessUpdateResponseSchema = Type.Object(
  {
    OrganizationStatus: Type.Optional(
      Type.Intersect([
        OrganizationStatusSchema,
        Type.Any({
          description:
            'The status of the service access update request for an Amazon Web Services Organization.',
        }),
      ]),
    ),
  },
  { ref: 'StartOrganizationServiceAccessUpdateResponse' },
)

export type StartOrganizationServiceAccessUpdateResponse = Static<
  typeof StartOrganizationServiceAccessUpdateResponseSchema
>

export const StartRouteAnalysisResponseSchema = Type.Object(
  {
    RouteAnalysis: Type.Optional(
      Type.Intersect([RouteAnalysisSchema, Type.Any({ description: 'The route analysis.' })]),
    ),
  },
  { ref: 'StartRouteAnalysisResponse' },
)

export type StartRouteAnalysisResponse = Static<typeof StartRouteAnalysisResponseSchema>

export const TagResourceResponseSchema = Type.Object({}, { ref: 'TagResourceResponse' })

export type TagResourceResponse = Static<typeof TagResourceResponseSchema>

export const UntagResourceResponseSchema = Type.Object({}, { ref: 'UntagResourceResponse' })

export type UntagResourceResponse = Static<typeof UntagResourceResponseSchema>

export const UpdateConnectionResponseSchema = Type.Object(
  {
    Connection: Type.Optional(
      Type.Intersect([
        ConnectionSchema,
        Type.Any({ description: 'Information about the connection.' }),
      ]),
    ),
  },
  { ref: 'UpdateConnectionResponse' },
)

export type UpdateConnectionResponse = Static<typeof UpdateConnectionResponseSchema>

export const UpdateCoreNetworkResponseSchema = Type.Object(
  {
    CoreNetwork: Type.Optional(
      Type.Intersect([
        CoreNetworkSchema,
        Type.Any({ description: 'Returns information about a core network update.' }),
      ]),
    ),
  },
  { ref: 'UpdateCoreNetworkResponse' },
)

export type UpdateCoreNetworkResponse = Static<typeof UpdateCoreNetworkResponseSchema>

export const UpdateDeviceResponseSchema = Type.Object(
  {
    Device: Type.Optional(
      Type.Intersect([DeviceSchema, Type.Any({ description: 'Information about the device.' })]),
    ),
  },
  { ref: 'UpdateDeviceResponse' },
)

export type UpdateDeviceResponse = Static<typeof UpdateDeviceResponseSchema>

export const UpdateGlobalNetworkResponseSchema = Type.Object(
  {
    GlobalNetwork: Type.Optional(
      Type.Intersect([
        GlobalNetworkSchema,
        Type.Any({ description: 'Information about the global network object.' }),
      ]),
    ),
  },
  { ref: 'UpdateGlobalNetworkResponse' },
)

export type UpdateGlobalNetworkResponse = Static<typeof UpdateGlobalNetworkResponseSchema>

export const UpdateLinkResponseSchema = Type.Object(
  {
    Link: Type.Optional(
      Type.Intersect([LinkSchema, Type.Any({ description: 'Information about the link.' })]),
    ),
  },
  { ref: 'UpdateLinkResponse' },
)

export type UpdateLinkResponse = Static<typeof UpdateLinkResponseSchema>

export const UpdateNetworkResourceMetadataResponseSchema = Type.Object(
  {
    ResourceArn: Type.Optional(
      Type.Intersect([ResourceArnSchema, Type.Any({ description: 'The ARN of the resource.' })]),
    ),
    Metadata: Type.Optional(
      Type.Intersect([
        NetworkResourceMetadataMapSchema,
        Type.Any({ description: 'The updated resource metadata.' }),
      ]),
    ),
  },
  { ref: 'UpdateNetworkResourceMetadataResponse' },
)

export type UpdateNetworkResourceMetadataResponse = Static<
  typeof UpdateNetworkResourceMetadataResponseSchema
>

export const UpdateSiteResponseSchema = Type.Object(
  {
    Site: Type.Optional(
      Type.Intersect([SiteSchema, Type.Any({ description: 'Information about the site.' })]),
    ),
  },
  { ref: 'UpdateSiteResponse' },
)

export type UpdateSiteResponse = Static<typeof UpdateSiteResponseSchema>

export const UpdateVpcAttachmentResponseSchema = Type.Object(
  {
    VpcAttachment: Type.Optional(
      Type.Intersect([
        VpcAttachmentSchema,
        Type.Any({ description: 'Describes the updated VPC attachment.' }),
      ]),
    ),
  },
  { ref: 'UpdateVpcAttachmentResponse' },
)

export type UpdateVpcAttachmentResponse = Static<typeof UpdateVpcAttachmentResponseSchema>

export const AcceptAttachmentRequestSchema = Type.Object({}, { ref: 'AcceptAttachmentRequest' })

export type AcceptAttachmentRequest = Static<typeof AcceptAttachmentRequestSchema>

export const ActionSchema = Type.String({ ref: 'Action', minLength: 0, maxLength: 50 })

export type Action = Static<typeof ActionSchema>

export const AssociateConnectPeerRequestSchema = Type.Object(
  {
    ConnectPeerId: Type.Intersect([
      ConnectPeerIdSchema,
      Type.Any({ description: 'The ID of the Connect peer.' }),
    ]),
    DeviceId: Type.Intersect([DeviceIdSchema, Type.Any({ description: 'The ID of the device.' })]),
    LinkId: Type.Optional(
      Type.Intersect([LinkIdSchema, Type.Any({ description: 'The ID of the link.' })]),
    ),
  },
  { ref: 'AssociateConnectPeerRequest' },
)

export type AssociateConnectPeerRequest = Static<typeof AssociateConnectPeerRequestSchema>

export const AssociateCustomerGatewayRequestSchema = Type.Object(
  {
    CustomerGatewayArn: Type.Intersect([
      CustomerGatewayArnSchema,
      Type.Any({ description: 'The Amazon Resource Name (ARN) of the customer gateway.' }),
    ]),
    DeviceId: Type.Intersect([DeviceIdSchema, Type.Any({ description: 'The ID of the device.' })]),
    LinkId: Type.Optional(
      Type.Intersect([LinkIdSchema, Type.Any({ description: 'The ID of the link.' })]),
    ),
  },
  { ref: 'AssociateCustomerGatewayRequest' },
)

export type AssociateCustomerGatewayRequest = Static<typeof AssociateCustomerGatewayRequestSchema>

export const AssociateLinkRequestSchema = Type.Object(
  {
    DeviceId: Type.Intersect([DeviceIdSchema, Type.Any({ description: 'The ID of the device.' })]),
    LinkId: Type.Intersect([LinkIdSchema, Type.Any({ description: 'The ID of the link.' })]),
  },
  { ref: 'AssociateLinkRequest' },
)

export type AssociateLinkRequest = Static<typeof AssociateLinkRequestSchema>

export const AssociateTransitGatewayConnectPeerRequestSchema = Type.Object(
  {
    TransitGatewayConnectPeerArn: Type.Intersect([
      TransitGatewayConnectPeerArnSchema,
      Type.Any({ description: 'The Amazon Resource Name (ARN) of the Connect peer.' }),
    ]),
    DeviceId: Type.Intersect([DeviceIdSchema, Type.Any({ description: 'The ID of the device.' })]),
    LinkId: Type.Optional(
      Type.Intersect([LinkIdSchema, Type.Any({ description: 'The ID of the link.' })]),
    ),
  },
  { ref: 'AssociateTransitGatewayConnectPeerRequest' },
)

export type AssociateTransitGatewayConnectPeerRequest = Static<
  typeof AssociateTransitGatewayConnectPeerRequestSchema
>

export const BgpOptionsSchema = Type.Object(
  {
    PeerAsn: Type.Optional(
      Type.Intersect([LongSchema, Type.Any({ description: 'The Peer ASN of the BGP.' })]),
    ),
  },
  { ref: 'BgpOptions', description: 'Describes the BGP options.' },
)

export type BgpOptions = Static<typeof BgpOptionsSchema>

export const ClientTokenSchema = Type.String({
  ref: 'ClientToken',
  pattern: '[\\s\\S]*',
  minLength: 0,
  maxLength: 256,
})

export type ClientToken = Static<typeof ClientTokenSchema>

export const ConnectPeerIdListSchema = Type.Array(ConnectPeerIdSchema, { ref: 'ConnectPeerIdList' })

export type ConnectPeerIdList = Static<typeof ConnectPeerIdListSchema>

export const ConnectionIdListSchema = Type.Array(ConnectionIdSchema, { ref: 'ConnectionIdList' })

export type ConnectionIdList = Static<typeof ConnectionIdListSchema>

export const CreateConnectAttachmentRequestSchema = Type.Object(
  {
    CoreNetworkId: Type.Intersect([
      CoreNetworkIdSchema,
      Type.Any({
        description: 'The ID of a core network where you want to create the attachment. ',
      }),
    ]),
    EdgeLocation: Type.Intersect([
      ExternalRegionCodeSchema,
      Type.Any({ description: 'The Region where the edge is located.' }),
    ]),
    TransportAttachmentId: Type.Intersect([
      AttachmentIdSchema,
      Type.Any({ description: 'The ID of the attachment between the two connections.' }),
    ]),
    Options: Type.Intersect([
      ConnectAttachmentOptionsSchema,
      Type.Any({ description: 'Options for creating an attachment.' }),
    ]),
    Tags: Type.Optional(
      Type.Intersect([
        TagListSchema,
        Type.Any({ description: 'The list of key-value tags associated with the request.' }),
      ]),
    ),
    ClientToken: Type.Optional(
      Type.Intersect([
        ClientTokenSchema,
        Type.Any({ description: 'The client token associated with the request.' }),
      ]),
    ),
  },
  { ref: 'CreateConnectAttachmentRequest' },
)

export type CreateConnectAttachmentRequest = Static<typeof CreateConnectAttachmentRequestSchema>

export const CreateConnectPeerRequestSchema = Type.Object(
  {
    ConnectAttachmentId: Type.Intersect([
      AttachmentIdSchema,
      Type.Any({ description: 'The ID of the connection attachment.' }),
    ]),
    CoreNetworkAddress: Type.Optional(
      Type.Intersect([
        IPAddressSchema,
        Type.Any({ description: 'A Connect peer core network address.' }),
      ]),
    ),
    PeerAddress: Type.Intersect([
      IPAddressSchema,
      Type.Any({ description: 'The Connect peer address.' }),
    ]),
    BgpOptions: Type.Optional(
      Type.Intersect([
        BgpOptionsSchema,
        Type.Any({ description: 'The Connect peer BGP options.' }),
      ]),
    ),
    InsideCidrBlocks: Type.Intersect([
      ConstrainedStringListSchema,
      Type.Any({ description: 'The inside IP addresses used for BGP peering.' }),
    ]),
    Tags: Type.Optional(
      Type.Intersect([
        TagListSchema,
        Type.Any({ description: 'The tags associated with the peer request.' }),
      ]),
    ),
    ClientToken: Type.Optional(
      Type.Intersect([
        ClientTokenSchema,
        Type.Any({ description: 'The client token associated with the request.' }),
      ]),
    ),
  },
  { ref: 'CreateConnectPeerRequest' },
)

export type CreateConnectPeerRequest = Static<typeof CreateConnectPeerRequestSchema>

export const CreateConnectionRequestSchema = Type.Object(
  {
    DeviceId: Type.Intersect([
      DeviceIdSchema,
      Type.Any({ description: 'The ID of the first device in the connection.' }),
    ]),
    ConnectedDeviceId: Type.Intersect([
      DeviceIdSchema,
      Type.Any({ description: 'The ID of the second device in the connection.' }),
    ]),
    LinkId: Type.Optional(
      Type.Intersect([
        LinkIdSchema,
        Type.Any({ description: 'The ID of the link for the first device.' }),
      ]),
    ),
    ConnectedLinkId: Type.Optional(
      Type.Intersect([
        LinkIdSchema,
        Type.Any({ description: 'The ID of the link for the second device.' }),
      ]),
    ),
    Description: Type.Optional(
      Type.Intersect([
        ConstrainedStringSchema,
        Type.Any({
          description:
            '<p>A description of the connection.</p> <p>Length Constraints: Maximum length of 256 characters.</p>',
        }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([
        TagListSchema,
        Type.Any({ description: 'The tags to apply to the resource during creation.' }),
      ]),
    ),
  },
  { ref: 'CreateConnectionRequest' },
)

export type CreateConnectionRequest = Static<typeof CreateConnectionRequestSchema>

export const CreateCoreNetworkRequestSchema = Type.Object(
  {
    GlobalNetworkId: Type.Intersect([
      GlobalNetworkIdSchema,
      Type.Any({
        description: 'The ID of the global network that a core network will be a part of. ',
      }),
    ]),
    Description: Type.Optional(
      Type.Intersect([
        ConstrainedStringSchema,
        Type.Any({ description: 'The description of a core network.' }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([
        TagListSchema,
        Type.Any({ description: 'Key-value tags associated with a core network request.' }),
      ]),
    ),
    PolicyDocument: Type.Optional(
      Type.Intersect([
        CoreNetworkPolicyDocumentSchema,
        Type.Any({ description: 'The policy document for creating a core network.' }),
      ]),
    ),
    ClientToken: Type.Optional(
      Type.Intersect([
        ClientTokenSchema,
        Type.Any({ description: 'The client token associated with a core network request.' }),
      ]),
    ),
  },
  { ref: 'CreateCoreNetworkRequest' },
)

export type CreateCoreNetworkRequest = Static<typeof CreateCoreNetworkRequestSchema>

export const CreateDeviceRequestSchema = Type.Object(
  {
    AWSLocation: Type.Optional(
      Type.Intersect([
        AWSLocationSchema,
        Type.Any({
          description:
            'The Amazon Web Services location of the device, if applicable. For an on-premises device, you can omit this parameter.',
        }),
      ]),
    ),
    Description: Type.Optional(
      Type.Intersect([
        ConstrainedStringSchema,
        Type.Any({
          description:
            '<p>A description of the device.</p> <p>Constraints: Maximum length of 256 characters.</p>',
        }),
      ]),
    ),
    Type: Type.Optional(
      Type.Intersect([
        ConstrainedStringSchema,
        Type.Any({ description: 'The type of the device.' }),
      ]),
    ),
    Vendor: Type.Optional(
      Type.Intersect([
        ConstrainedStringSchema,
        Type.Any({
          description:
            '<p>The vendor of the device.</p> <p>Constraints: Maximum length of 128 characters.</p>',
        }),
      ]),
    ),
    Model: Type.Optional(
      Type.Intersect([
        ConstrainedStringSchema,
        Type.Any({
          description:
            '<p>The model of the device.</p> <p>Constraints: Maximum length of 128 characters.</p>',
        }),
      ]),
    ),
    SerialNumber: Type.Optional(
      Type.Intersect([
        ConstrainedStringSchema,
        Type.Any({
          description:
            '<p>The serial number of the device.</p> <p>Constraints: Maximum length of 128 characters.</p>',
        }),
      ]),
    ),
    Location: Type.Optional(
      Type.Intersect([LocationSchema, Type.Any({ description: 'The location of the device.' })]),
    ),
    SiteId: Type.Optional(
      Type.Intersect([SiteIdSchema, Type.Any({ description: 'The ID of the site.' })]),
    ),
    Tags: Type.Optional(
      Type.Intersect([
        TagListSchema,
        Type.Any({ description: 'The tags to apply to the resource during creation.' }),
      ]),
    ),
  },
  { ref: 'CreateDeviceRequest' },
)

export type CreateDeviceRequest = Static<typeof CreateDeviceRequestSchema>

export const CreateGlobalNetworkRequestSchema = Type.Object(
  {
    Description: Type.Optional(
      Type.Intersect([
        ConstrainedStringSchema,
        Type.Any({
          description:
            '<p>A description of the global network.</p> <p>Constraints: Maximum length of 256 characters.</p>',
        }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([
        TagListSchema,
        Type.Any({ description: 'The tags to apply to the resource during creation.' }),
      ]),
    ),
  },
  { ref: 'CreateGlobalNetworkRequest' },
)

export type CreateGlobalNetworkRequest = Static<typeof CreateGlobalNetworkRequestSchema>

export const CreateLinkRequestSchema = Type.Object(
  {
    Description: Type.Optional(
      Type.Intersect([
        ConstrainedStringSchema,
        Type.Any({
          description:
            '<p>A description of the link.</p> <p>Constraints: Maximum length of 256 characters.</p>',
        }),
      ]),
    ),
    Type: Type.Optional(
      Type.Intersect([
        ConstrainedStringSchema,
        Type.Any({
          description:
            '<p>The type of the link.</p> <p>Constraints: Maximum length of 128 characters. Cannot include the following characters: | \\ ^</p>',
        }),
      ]),
    ),
    Bandwidth: Type.Intersect([
      BandwidthSchema,
      Type.Any({ description: ' The upload speed and download speed in Mbps. ' }),
    ]),
    Provider: Type.Optional(
      Type.Intersect([
        ConstrainedStringSchema,
        Type.Any({
          description:
            '<p>The provider of the link.</p> <p>Constraints: Maximum length of 128 characters. Cannot include the following characters: | \\ ^</p>',
        }),
      ]),
    ),
    SiteId: Type.Intersect([SiteIdSchema, Type.Any({ description: 'The ID of the site.' })]),
    Tags: Type.Optional(
      Type.Intersect([
        TagListSchema,
        Type.Any({ description: 'The tags to apply to the resource during creation.' }),
      ]),
    ),
  },
  { ref: 'CreateLinkRequest' },
)

export type CreateLinkRequest = Static<typeof CreateLinkRequestSchema>

export const CreateSiteRequestSchema = Type.Object(
  {
    Description: Type.Optional(
      Type.Intersect([
        ConstrainedStringSchema,
        Type.Any({
          description:
            '<p>A description of your site.</p> <p>Constraints: Maximum length of 256 characters.</p>',
        }),
      ]),
    ),
    Location: Type.Optional(
      Type.Intersect([
        LocationSchema,
        Type.Any({
          description:
            '<p>The site location. This information is used for visualization in the Network Manager console. If you specify the address, the latitude and longitude are automatically calculated.</p> <ul> <li> <p> <code>Address</code>: The physical address of the site.</p> </li> <li> <p> <code>Latitude</code>: The latitude of the site. </p> </li> <li> <p> <code>Longitude</code>: The longitude of the site.</p> </li> </ul>',
        }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([
        TagListSchema,
        Type.Any({ description: 'The tags to apply to the resource during creation.' }),
      ]),
    ),
  },
  { ref: 'CreateSiteRequest' },
)

export type CreateSiteRequest = Static<typeof CreateSiteRequestSchema>

export const CreateSiteToSiteVpnAttachmentRequestSchema = Type.Object(
  {
    CoreNetworkId: Type.Intersect([
      CoreNetworkIdSchema,
      Type.Any({
        description:
          "The ID of a core network where you're creating a site-to-site VPN attachment.",
      }),
    ]),
    VpnConnectionArn: Type.Intersect([
      VpnConnectionArnSchema,
      Type.Any({ description: 'The ARN identifying the VPN attachment.' }),
    ]),
    Tags: Type.Optional(
      Type.Intersect([
        TagListSchema,
        Type.Any({ description: 'The tags associated with the request.' }),
      ]),
    ),
    ClientToken: Type.Optional(
      Type.Intersect([
        ClientTokenSchema,
        Type.Any({ description: 'The client token associated with the request.' }),
      ]),
    ),
  },
  { ref: 'CreateSiteToSiteVpnAttachmentRequest' },
)

export type CreateSiteToSiteVpnAttachmentRequest = Static<
  typeof CreateSiteToSiteVpnAttachmentRequestSchema
>

export const CreateTransitGatewayPeeringRequestSchema = Type.Object(
  {
    CoreNetworkId: Type.Intersect([
      CoreNetworkIdSchema,
      Type.Any({ description: 'The ID of a core network.' }),
    ]),
    TransitGatewayArn: Type.Intersect([
      TransitGatewayArnSchema,
      Type.Any({ description: 'The ARN of the transit gateway for the peering request.' }),
    ]),
    Tags: Type.Optional(
      Type.Intersect([
        TagListSchema,
        Type.Any({ description: 'The list of key-value tags associated with the request.' }),
      ]),
    ),
    ClientToken: Type.Optional(
      Type.Intersect([
        ClientTokenSchema,
        Type.Any({ description: 'The client token associated with the request.' }),
      ]),
    ),
  },
  { ref: 'CreateTransitGatewayPeeringRequest' },
)

export type CreateTransitGatewayPeeringRequest = Static<
  typeof CreateTransitGatewayPeeringRequestSchema
>

export const CreateTransitGatewayRouteTableAttachmentRequestSchema = Type.Object(
  {
    PeeringId: Type.Intersect([
      PeeringIdSchema,
      Type.Any({ description: 'The ID of the peer for the ' }),
    ]),
    TransitGatewayRouteTableArn: Type.Intersect([
      TransitGatewayRouteTableArnSchema,
      Type.Any({
        description:
          'The ARN of the transit gateway route table for the attachment request. For example, <code>"TransitGatewayRouteTableArn": "arn:aws:ec2:us-west-2:123456789012:transit-gateway-route-table/tgw-rtb-9876543210123456"</code>.',
      }),
    ]),
    Tags: Type.Optional(
      Type.Intersect([
        TagListSchema,
        Type.Any({ description: 'The list of key-value tags associated with the request.' }),
      ]),
    ),
    ClientToken: Type.Optional(
      Type.Intersect([
        ClientTokenSchema,
        Type.Any({ description: 'The client token associated with the request.' }),
      ]),
    ),
  },
  { ref: 'CreateTransitGatewayRouteTableAttachmentRequest' },
)

export type CreateTransitGatewayRouteTableAttachmentRequest = Static<
  typeof CreateTransitGatewayRouteTableAttachmentRequestSchema
>

export const VpcArnSchema = Type.String({
  ref: 'VpcArn',
  pattern: '^arn:[^:]{1,63}:ec2:[^:]{0,63}:[^:]{0,63}:vpc\\/vpc-[0-9a-f]{8,17}$',
  minLength: 0,
  maxLength: 500,
})

export type VpcArn = Static<typeof VpcArnSchema>

export const CreateVpcAttachmentRequestSchema = Type.Object(
  {
    CoreNetworkId: Type.Intersect([
      CoreNetworkIdSchema,
      Type.Any({ description: 'The ID of a core network for the VPC attachment.' }),
    ]),
    VpcArn: Type.Intersect([VpcArnSchema, Type.Any({ description: 'The ARN of the VPC.' })]),
    SubnetArns: Type.Intersect([
      SubnetArnListSchema,
      Type.Any({ description: 'The subnet ARN of the VPC attachment.' }),
    ]),
    Options: Type.Optional(
      Type.Intersect([
        VpcOptionsSchema,
        Type.Any({ description: 'Options for the VPC attachment.' }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([
        TagListSchema,
        Type.Any({ description: 'The key-value tags associated with the request.' }),
      ]),
    ),
    ClientToken: Type.Optional(
      Type.Intersect([
        ClientTokenSchema,
        Type.Any({ description: 'The client token associated with the request.' }),
      ]),
    ),
  },
  { ref: 'CreateVpcAttachmentRequest' },
)

export type CreateVpcAttachmentRequest = Static<typeof CreateVpcAttachmentRequestSchema>

export const CustomerGatewayArnListSchema = Type.Array(CustomerGatewayArnSchema, {
  ref: 'CustomerGatewayArnList',
})

export type CustomerGatewayArnList = Static<typeof CustomerGatewayArnListSchema>

export const DeleteAttachmentRequestSchema = Type.Object({}, { ref: 'DeleteAttachmentRequest' })

export type DeleteAttachmentRequest = Static<typeof DeleteAttachmentRequestSchema>

export const DeleteConnectPeerRequestSchema = Type.Object({}, { ref: 'DeleteConnectPeerRequest' })

export type DeleteConnectPeerRequest = Static<typeof DeleteConnectPeerRequestSchema>

export const DeleteConnectionRequestSchema = Type.Object({}, { ref: 'DeleteConnectionRequest' })

export type DeleteConnectionRequest = Static<typeof DeleteConnectionRequestSchema>

export const DeleteCoreNetworkPolicyVersionRequestSchema = Type.Object(
  {},
  { ref: 'DeleteCoreNetworkPolicyVersionRequest' },
)

export type DeleteCoreNetworkPolicyVersionRequest = Static<
  typeof DeleteCoreNetworkPolicyVersionRequestSchema
>

export const DeleteCoreNetworkRequestSchema = Type.Object({}, { ref: 'DeleteCoreNetworkRequest' })

export type DeleteCoreNetworkRequest = Static<typeof DeleteCoreNetworkRequestSchema>

export const DeleteDeviceRequestSchema = Type.Object({}, { ref: 'DeleteDeviceRequest' })

export type DeleteDeviceRequest = Static<typeof DeleteDeviceRequestSchema>

export const DeleteGlobalNetworkRequestSchema = Type.Object(
  {},
  { ref: 'DeleteGlobalNetworkRequest' },
)

export type DeleteGlobalNetworkRequest = Static<typeof DeleteGlobalNetworkRequestSchema>

export const DeleteLinkRequestSchema = Type.Object({}, { ref: 'DeleteLinkRequest' })

export type DeleteLinkRequest = Static<typeof DeleteLinkRequestSchema>

export const DeletePeeringRequestSchema = Type.Object({}, { ref: 'DeletePeeringRequest' })

export type DeletePeeringRequest = Static<typeof DeletePeeringRequestSchema>

export const DeleteResourcePolicyRequestSchema = Type.Object(
  {},
  { ref: 'DeleteResourcePolicyRequest' },
)

export type DeleteResourcePolicyRequest = Static<typeof DeleteResourcePolicyRequestSchema>

export const DeleteSiteRequestSchema = Type.Object({}, { ref: 'DeleteSiteRequest' })

export type DeleteSiteRequest = Static<typeof DeleteSiteRequestSchema>

export const DeregisterTransitGatewayRequestSchema = Type.Object(
  {},
  { ref: 'DeregisterTransitGatewayRequest' },
)

export type DeregisterTransitGatewayRequest = Static<typeof DeregisterTransitGatewayRequestSchema>

export const GlobalNetworkIdListSchema = Type.Array(GlobalNetworkIdSchema, {
  ref: 'GlobalNetworkIdList',
})

export type GlobalNetworkIdList = Static<typeof GlobalNetworkIdListSchema>

export const MaxResultsSchema = Type.Integer({ ref: 'MaxResults', minimum: 1, maximum: 500 })

export type MaxResults = Static<typeof MaxResultsSchema>

export const DescribeGlobalNetworksRequestSchema = Type.Object(
  {},
  { ref: 'DescribeGlobalNetworksRequest' },
)

export type DescribeGlobalNetworksRequest = Static<typeof DescribeGlobalNetworksRequestSchema>

export const DeviceIdListSchema = Type.Array(DeviceIdSchema, { ref: 'DeviceIdList' })

export type DeviceIdList = Static<typeof DeviceIdListSchema>

export const DisassociateConnectPeerRequestSchema = Type.Object(
  {},
  { ref: 'DisassociateConnectPeerRequest' },
)

export type DisassociateConnectPeerRequest = Static<typeof DisassociateConnectPeerRequestSchema>

export const DisassociateCustomerGatewayRequestSchema = Type.Object(
  {},
  { ref: 'DisassociateCustomerGatewayRequest' },
)

export type DisassociateCustomerGatewayRequest = Static<
  typeof DisassociateCustomerGatewayRequestSchema
>

export const DisassociateLinkRequestSchema = Type.Object({}, { ref: 'DisassociateLinkRequest' })

export type DisassociateLinkRequest = Static<typeof DisassociateLinkRequestSchema>

export const DisassociateTransitGatewayConnectPeerRequestSchema = Type.Object(
  {},
  { ref: 'DisassociateTransitGatewayConnectPeerRequest' },
)

export type DisassociateTransitGatewayConnectPeerRequest = Static<
  typeof DisassociateTransitGatewayConnectPeerRequestSchema
>

export const ExecuteCoreNetworkChangeSetRequestSchema = Type.Object(
  {},
  { ref: 'ExecuteCoreNetworkChangeSetRequest' },
)

export type ExecuteCoreNetworkChangeSetRequest = Static<
  typeof ExecuteCoreNetworkChangeSetRequestSchema
>

export const FilterMapSchema = Type.Record(Type.String(), FilterValuesSchema, { ref: 'FilterMap' })

export type FilterMap = Static<typeof FilterMapSchema>

export const FilterNameSchema = Type.String({
  ref: 'FilterName',
  pattern: '^[0-9a-zA-Z\\.-]*$',
  maxLength: 128,
})

export type FilterName = Static<typeof FilterNameSchema>

export const GetConnectAttachmentRequestSchema = Type.Object(
  {},
  { ref: 'GetConnectAttachmentRequest' },
)

export type GetConnectAttachmentRequest = Static<typeof GetConnectAttachmentRequestSchema>

export const GetConnectPeerAssociationsRequestSchema = Type.Object(
  {},
  { ref: 'GetConnectPeerAssociationsRequest' },
)

export type GetConnectPeerAssociationsRequest = Static<
  typeof GetConnectPeerAssociationsRequestSchema
>

export const GetConnectPeerRequestSchema = Type.Object({}, { ref: 'GetConnectPeerRequest' })

export type GetConnectPeerRequest = Static<typeof GetConnectPeerRequestSchema>

export const GetConnectionsRequestSchema = Type.Object({}, { ref: 'GetConnectionsRequest' })

export type GetConnectionsRequest = Static<typeof GetConnectionsRequestSchema>

export const GetCoreNetworkChangeEventsRequestSchema = Type.Object(
  {},
  { ref: 'GetCoreNetworkChangeEventsRequest' },
)

export type GetCoreNetworkChangeEventsRequest = Static<
  typeof GetCoreNetworkChangeEventsRequestSchema
>

export const GetCoreNetworkChangeSetRequestSchema = Type.Object(
  {},
  { ref: 'GetCoreNetworkChangeSetRequest' },
)

export type GetCoreNetworkChangeSetRequest = Static<typeof GetCoreNetworkChangeSetRequestSchema>

export const GetCoreNetworkPolicyRequestSchema = Type.Object(
  {},
  { ref: 'GetCoreNetworkPolicyRequest' },
)

export type GetCoreNetworkPolicyRequest = Static<typeof GetCoreNetworkPolicyRequestSchema>

export const GetCoreNetworkRequestSchema = Type.Object({}, { ref: 'GetCoreNetworkRequest' })

export type GetCoreNetworkRequest = Static<typeof GetCoreNetworkRequestSchema>

export const GetCustomerGatewayAssociationsRequestSchema = Type.Object(
  {},
  { ref: 'GetCustomerGatewayAssociationsRequest' },
)

export type GetCustomerGatewayAssociationsRequest = Static<
  typeof GetCustomerGatewayAssociationsRequestSchema
>

export const GetDevicesRequestSchema = Type.Object({}, { ref: 'GetDevicesRequest' })

export type GetDevicesRequest = Static<typeof GetDevicesRequestSchema>

export const GetLinkAssociationsRequestSchema = Type.Object(
  {},
  { ref: 'GetLinkAssociationsRequest' },
)

export type GetLinkAssociationsRequest = Static<typeof GetLinkAssociationsRequestSchema>

export const LinkIdListSchema = Type.Array(LinkIdSchema, { ref: 'LinkIdList' })

export type LinkIdList = Static<typeof LinkIdListSchema>

export const GetLinksRequestSchema = Type.Object({}, { ref: 'GetLinksRequest' })

export type GetLinksRequest = Static<typeof GetLinksRequestSchema>

export const GetNetworkResourceCountsRequestSchema = Type.Object(
  {},
  { ref: 'GetNetworkResourceCountsRequest' },
)

export type GetNetworkResourceCountsRequest = Static<typeof GetNetworkResourceCountsRequestSchema>

export const GetNetworkResourceRelationshipsRequestSchema = Type.Object(
  {},
  { ref: 'GetNetworkResourceRelationshipsRequest' },
)

export type GetNetworkResourceRelationshipsRequest = Static<
  typeof GetNetworkResourceRelationshipsRequestSchema
>

export const GetNetworkResourcesRequestSchema = Type.Object(
  {},
  { ref: 'GetNetworkResourcesRequest' },
)

export type GetNetworkResourcesRequest = Static<typeof GetNetworkResourcesRequestSchema>

export const RouteTableIdentifierSchema = Type.Object(
  {
    TransitGatewayRouteTableArn: Type.Optional(
      Type.Intersect([
        TransitGatewayRouteTableArnSchema,
        Type.Any({ description: 'The ARN of the transit gateway route table.' }),
      ]),
    ),
    CoreNetworkSegmentEdge: Type.Optional(
      Type.Intersect([
        CoreNetworkSegmentEdgeIdentifierSchema,
        Type.Any({ description: 'The segment edge in a core network.' }),
      ]),
    ),
  },
  { ref: 'RouteTableIdentifier', description: 'Describes a route table.' },
)

export type RouteTableIdentifier = Static<typeof RouteTableIdentifierSchema>

export const RouteStateListSchema = Type.Array(RouteStateSchema, { ref: 'RouteStateList' })

export type RouteStateList = Static<typeof RouteStateListSchema>

export const RouteTypeListSchema = Type.Array(RouteTypeSchema, { ref: 'RouteTypeList' })

export type RouteTypeList = Static<typeof RouteTypeListSchema>

export const GetNetworkRoutesRequestSchema = Type.Object(
  {
    RouteTableIdentifier: Type.Intersect([
      RouteTableIdentifierSchema,
      Type.Any({ description: 'The ID of the route table.' }),
    ]),
    ExactCidrMatches: Type.Optional(
      Type.Intersect([
        ConstrainedStringListSchema,
        Type.Any({ description: 'An exact CIDR block.' }),
      ]),
    ),
    LongestPrefixMatches: Type.Optional(
      Type.Intersect([
        ConstrainedStringListSchema,
        Type.Any({
          description: 'The most specific route that matches the traffic (longest prefix match).',
        }),
      ]),
    ),
    SubnetOfMatches: Type.Optional(
      Type.Intersect([
        ConstrainedStringListSchema,
        Type.Any({ description: 'The routes with a subnet that match the specified CIDR filter.' }),
      ]),
    ),
    SupernetOfMatches: Type.Optional(
      Type.Intersect([
        ConstrainedStringListSchema,
        Type.Any({
          description:
            'The routes with a CIDR that encompasses the CIDR filter. Example: If you specify 10.0.1.0/30, then the result returns 10.0.1.0/29.',
        }),
      ]),
    ),
    PrefixListIds: Type.Optional(
      Type.Intersect([
        ConstrainedStringListSchema,
        Type.Any({ description: 'The IDs of the prefix lists.' }),
      ]),
    ),
    States: Type.Optional(
      Type.Intersect([RouteStateListSchema, Type.Any({ description: 'The route states.' })]),
    ),
    Types: Type.Optional(
      Type.Intersect([RouteTypeListSchema, Type.Any({ description: 'The route types.' })]),
    ),
    DestinationFilters: Type.Optional(
      Type.Intersect([
        FilterMapSchema,
        Type.Any({
          description:
            'Filter by route table destination. Possible Values: TRANSIT_GATEWAY_ATTACHMENT_ID, RESOURCE_ID, or RESOURCE_TYPE.',
        }),
      ]),
    ),
  },
  { ref: 'GetNetworkRoutesRequest' },
)

export type GetNetworkRoutesRequest = Static<typeof GetNetworkRoutesRequestSchema>

export const GetNetworkTelemetryRequestSchema = Type.Object(
  {},
  { ref: 'GetNetworkTelemetryRequest' },
)

export type GetNetworkTelemetryRequest = Static<typeof GetNetworkTelemetryRequestSchema>

export const GetResourcePolicyRequestSchema = Type.Object({}, { ref: 'GetResourcePolicyRequest' })

export type GetResourcePolicyRequest = Static<typeof GetResourcePolicyRequestSchema>

export const GetRouteAnalysisRequestSchema = Type.Object({}, { ref: 'GetRouteAnalysisRequest' })

export type GetRouteAnalysisRequest = Static<typeof GetRouteAnalysisRequestSchema>

export const GetSiteToSiteVpnAttachmentRequestSchema = Type.Object(
  {},
  { ref: 'GetSiteToSiteVpnAttachmentRequest' },
)

export type GetSiteToSiteVpnAttachmentRequest = Static<
  typeof GetSiteToSiteVpnAttachmentRequestSchema
>

export const SiteIdListSchema = Type.Array(SiteIdSchema, { ref: 'SiteIdList' })

export type SiteIdList = Static<typeof SiteIdListSchema>

export const GetSitesRequestSchema = Type.Object({}, { ref: 'GetSitesRequest' })

export type GetSitesRequest = Static<typeof GetSitesRequestSchema>

export const TransitGatewayConnectPeerArnListSchema = Type.Array(
  TransitGatewayConnectPeerArnSchema,
  { ref: 'TransitGatewayConnectPeerArnList' },
)

export type TransitGatewayConnectPeerArnList = Static<typeof TransitGatewayConnectPeerArnListSchema>

export const GetTransitGatewayConnectPeerAssociationsRequestSchema = Type.Object(
  {},
  { ref: 'GetTransitGatewayConnectPeerAssociationsRequest' },
)

export type GetTransitGatewayConnectPeerAssociationsRequest = Static<
  typeof GetTransitGatewayConnectPeerAssociationsRequestSchema
>

export const GetTransitGatewayPeeringRequestSchema = Type.Object(
  {},
  { ref: 'GetTransitGatewayPeeringRequest' },
)

export type GetTransitGatewayPeeringRequest = Static<typeof GetTransitGatewayPeeringRequestSchema>

export const TransitGatewayArnListSchema = Type.Array(TransitGatewayArnSchema, {
  ref: 'TransitGatewayArnList',
})

export type TransitGatewayArnList = Static<typeof TransitGatewayArnListSchema>

export const GetTransitGatewayRegistrationsRequestSchema = Type.Object(
  {},
  { ref: 'GetTransitGatewayRegistrationsRequest' },
)

export type GetTransitGatewayRegistrationsRequest = Static<
  typeof GetTransitGatewayRegistrationsRequestSchema
>

export const GetTransitGatewayRouteTableAttachmentRequestSchema = Type.Object(
  {},
  { ref: 'GetTransitGatewayRouteTableAttachmentRequest' },
)

export type GetTransitGatewayRouteTableAttachmentRequest = Static<
  typeof GetTransitGatewayRouteTableAttachmentRequestSchema
>

export const GetVpcAttachmentRequestSchema = Type.Object({}, { ref: 'GetVpcAttachmentRequest' })

export type GetVpcAttachmentRequest = Static<typeof GetVpcAttachmentRequestSchema>

export const ListAttachmentsRequestSchema = Type.Object({}, { ref: 'ListAttachmentsRequest' })

export type ListAttachmentsRequest = Static<typeof ListAttachmentsRequestSchema>

export const ListConnectPeersRequestSchema = Type.Object({}, { ref: 'ListConnectPeersRequest' })

export type ListConnectPeersRequest = Static<typeof ListConnectPeersRequestSchema>

export const ListCoreNetworkPolicyVersionsRequestSchema = Type.Object(
  {},
  { ref: 'ListCoreNetworkPolicyVersionsRequest' },
)

export type ListCoreNetworkPolicyVersionsRequest = Static<
  typeof ListCoreNetworkPolicyVersionsRequestSchema
>

export const ListCoreNetworksRequestSchema = Type.Object({}, { ref: 'ListCoreNetworksRequest' })

export type ListCoreNetworksRequest = Static<typeof ListCoreNetworksRequestSchema>

export const ListOrganizationServiceAccessStatusRequestSchema = Type.Object(
  {},
  { ref: 'ListOrganizationServiceAccessStatusRequest' },
)

export type ListOrganizationServiceAccessStatusRequest = Static<
  typeof ListOrganizationServiceAccessStatusRequestSchema
>

export const ListPeeringsRequestSchema = Type.Object({}, { ref: 'ListPeeringsRequest' })

export type ListPeeringsRequest = Static<typeof ListPeeringsRequestSchema>

export const ListTagsForResourceRequestSchema = Type.Object(
  {},
  { ref: 'ListTagsForResourceRequest' },
)

export type ListTagsForResourceRequest = Static<typeof ListTagsForResourceRequestSchema>

export const PutCoreNetworkPolicyRequestSchema = Type.Object(
  {
    PolicyDocument: Type.Intersect([
      CoreNetworkPolicyDocumentSchema,
      Type.Any({ description: 'The policy document.' }),
    ]),
    Description: Type.Optional(
      Type.Intersect([
        ConstrainedStringSchema,
        Type.Any({ description: 'a core network policy description.' }),
      ]),
    ),
    LatestVersionId: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({ description: 'The ID of a core network policy. ' }),
      ]),
    ),
    ClientToken: Type.Optional(
      Type.Intersect([
        ClientTokenSchema,
        Type.Any({ description: 'The client token associated with the request.' }),
      ]),
    ),
  },
  { ref: 'PutCoreNetworkPolicyRequest' },
)

export type PutCoreNetworkPolicyRequest = Static<typeof PutCoreNetworkPolicyRequestSchema>

export const PutResourcePolicyRequestSchema = Type.Object(
  {
    PolicyDocument: Type.Intersect([
      ResourcePolicyDocumentSchema,
      Type.Any({ description: 'The JSON resource policy document.' }),
    ]),
  },
  { ref: 'PutResourcePolicyRequest' },
)

export type PutResourcePolicyRequest = Static<typeof PutResourcePolicyRequestSchema>

export const ReasonContextKeySchema = Type.String({
  ref: 'ReasonContextKey',
  pattern: '[\\s\\S]*',
  minLength: 0,
  maxLength: 10000000,
})

export type ReasonContextKey = Static<typeof ReasonContextKeySchema>

export const RegisterTransitGatewayRequestSchema = Type.Object(
  {
    TransitGatewayArn: Type.Intersect([
      TransitGatewayArnSchema,
      Type.Any({ description: 'The Amazon Resource Name (ARN) of the transit gateway.' }),
    ]),
  },
  { ref: 'RegisterTransitGatewayRequest' },
)

export type RegisterTransitGatewayRequest = Static<typeof RegisterTransitGatewayRequestSchema>

export const RejectAttachmentRequestSchema = Type.Object({}, { ref: 'RejectAttachmentRequest' })

export type RejectAttachmentRequest = Static<typeof RejectAttachmentRequestSchema>

export const RestoreCoreNetworkPolicyVersionRequestSchema = Type.Object(
  {},
  { ref: 'RestoreCoreNetworkPolicyVersionRequest' },
)

export type RestoreCoreNetworkPolicyVersionRequest = Static<
  typeof RestoreCoreNetworkPolicyVersionRequestSchema
>

export const RouteAnalysisEndpointOptionsSpecificationSchema = Type.Object(
  {
    TransitGatewayAttachmentArn: Type.Optional(
      Type.Intersect([
        TransitGatewayAttachmentArnSchema,
        Type.Any({ description: 'The ARN of the transit gateway attachment.' }),
      ]),
    ),
    IpAddress: Type.Optional(
      Type.Intersect([IPAddressSchema, Type.Any({ description: 'The IP address.' })]),
    ),
  },
  {
    ref: 'RouteAnalysisEndpointOptionsSpecification',
    description: 'Describes a source or a destination.',
  },
)

export type RouteAnalysisEndpointOptionsSpecification = Static<
  typeof RouteAnalysisEndpointOptionsSpecificationSchema
>

export const StartOrganizationServiceAccessUpdateRequestSchema = Type.Object(
  {
    Action: Type.Intersect([
      ActionSchema,
      Type.Any({
        description:
          'The action to take for the update request. This can be either <code>ENABLE</code> or <code>DISABLE</code>.',
      }),
    ]),
  },
  { ref: 'StartOrganizationServiceAccessUpdateRequest' },
)

export type StartOrganizationServiceAccessUpdateRequest = Static<
  typeof StartOrganizationServiceAccessUpdateRequestSchema
>

export const StartRouteAnalysisRequestSchema = Type.Object(
  {
    Source: Type.Intersect([
      RouteAnalysisEndpointOptionsSpecificationSchema,
      Type.Any({ description: 'The source from which traffic originates.' }),
    ]),
    Destination: Type.Intersect([
      RouteAnalysisEndpointOptionsSpecificationSchema,
      Type.Any({ description: 'The destination.' }),
    ]),
    IncludeReturnPath: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'Indicates whether to analyze the return path. The default is <code>false</code>.',
        }),
      ]),
    ),
    UseMiddleboxes: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'Indicates whether to include the location of middlebox appliances in the route analysis. The default is <code>false</code>.',
        }),
      ]),
    ),
  },
  { ref: 'StartRouteAnalysisRequest' },
)

export type StartRouteAnalysisRequest = Static<typeof StartRouteAnalysisRequestSchema>

export const TagKeyListSchema = Type.Array(TagKeySchema, { ref: 'TagKeyList' })

export type TagKeyList = Static<typeof TagKeyListSchema>

export const TagResourceRequestSchema = Type.Object(
  {
    Tags: Type.Intersect([
      TagListSchema,
      Type.Any({ description: 'The tags to apply to the specified resource.' }),
    ]),
  },
  { ref: 'TagResourceRequest' },
)

export type TagResourceRequest = Static<typeof TagResourceRequestSchema>

export const UntagResourceRequestSchema = Type.Object({}, { ref: 'UntagResourceRequest' })

export type UntagResourceRequest = Static<typeof UntagResourceRequestSchema>

export const UpdateConnectionRequestSchema = Type.Object(
  {
    LinkId: Type.Optional(
      Type.Intersect([
        LinkIdSchema,
        Type.Any({ description: 'The ID of the link for the first device in the connection.' }),
      ]),
    ),
    ConnectedLinkId: Type.Optional(
      Type.Intersect([
        LinkIdSchema,
        Type.Any({ description: 'The ID of the link for the second device in the connection.' }),
      ]),
    ),
    Description: Type.Optional(
      Type.Intersect([
        ConstrainedStringSchema,
        Type.Any({
          description:
            '<p>A description of the connection.</p> <p>Length Constraints: Maximum length of 256 characters.</p>',
        }),
      ]),
    ),
  },
  { ref: 'UpdateConnectionRequest' },
)

export type UpdateConnectionRequest = Static<typeof UpdateConnectionRequestSchema>

export const UpdateCoreNetworkRequestSchema = Type.Object(
  {
    Description: Type.Optional(
      Type.Intersect([
        ConstrainedStringSchema,
        Type.Any({ description: 'The description of the update.' }),
      ]),
    ),
  },
  { ref: 'UpdateCoreNetworkRequest' },
)

export type UpdateCoreNetworkRequest = Static<typeof UpdateCoreNetworkRequestSchema>

export const UpdateDeviceRequestSchema = Type.Object(
  {
    AWSLocation: Type.Optional(
      Type.Intersect([
        AWSLocationSchema,
        Type.Any({
          description:
            'The Amazon Web Services location of the device, if applicable. For an on-premises device, you can omit this parameter.',
        }),
      ]),
    ),
    Description: Type.Optional(
      Type.Intersect([
        ConstrainedStringSchema,
        Type.Any({
          description:
            '<p>A description of the device.</p> <p>Constraints: Maximum length of 256 characters.</p>',
        }),
      ]),
    ),
    Type: Type.Optional(
      Type.Intersect([
        ConstrainedStringSchema,
        Type.Any({ description: 'The type of the device.' }),
      ]),
    ),
    Vendor: Type.Optional(
      Type.Intersect([
        ConstrainedStringSchema,
        Type.Any({
          description:
            '<p>The vendor of the device.</p> <p>Constraints: Maximum length of 128 characters.</p>',
        }),
      ]),
    ),
    Model: Type.Optional(
      Type.Intersect([
        ConstrainedStringSchema,
        Type.Any({
          description:
            '<p>The model of the device.</p> <p>Constraints: Maximum length of 128 characters.</p>',
        }),
      ]),
    ),
    SerialNumber: Type.Optional(
      Type.Intersect([
        ConstrainedStringSchema,
        Type.Any({
          description:
            '<p>The serial number of the device.</p> <p>Constraints: Maximum length of 128 characters.</p>',
        }),
      ]),
    ),
    Location: Type.Optional(LocationSchema),
    SiteId: Type.Optional(
      Type.Intersect([SiteIdSchema, Type.Any({ description: 'The ID of the site.' })]),
    ),
  },
  { ref: 'UpdateDeviceRequest' },
)

export type UpdateDeviceRequest = Static<typeof UpdateDeviceRequestSchema>

export const UpdateGlobalNetworkRequestSchema = Type.Object(
  {
    Description: Type.Optional(
      Type.Intersect([
        ConstrainedStringSchema,
        Type.Any({
          description:
            '<p>A description of the global network.</p> <p>Constraints: Maximum length of 256 characters.</p>',
        }),
      ]),
    ),
  },
  { ref: 'UpdateGlobalNetworkRequest' },
)

export type UpdateGlobalNetworkRequest = Static<typeof UpdateGlobalNetworkRequestSchema>

export const UpdateLinkRequestSchema = Type.Object(
  {
    Description: Type.Optional(
      Type.Intersect([
        ConstrainedStringSchema,
        Type.Any({
          description:
            '<p>A description of the link.</p> <p>Constraints: Maximum length of 256 characters.</p>',
        }),
      ]),
    ),
    Type: Type.Optional(
      Type.Intersect([
        ConstrainedStringSchema,
        Type.Any({
          description:
            '<p>The type of the link.</p> <p>Constraints: Maximum length of 128 characters.</p>',
        }),
      ]),
    ),
    Bandwidth: Type.Optional(
      Type.Intersect([
        BandwidthSchema,
        Type.Any({ description: 'The upload and download speed in Mbps. ' }),
      ]),
    ),
    Provider: Type.Optional(
      Type.Intersect([
        ConstrainedStringSchema,
        Type.Any({
          description:
            '<p>The provider of the link.</p> <p>Constraints: Maximum length of 128 characters.</p>',
        }),
      ]),
    ),
  },
  { ref: 'UpdateLinkRequest' },
)

export type UpdateLinkRequest = Static<typeof UpdateLinkRequestSchema>

export const UpdateNetworkResourceMetadataRequestSchema = Type.Object(
  {
    Metadata: Type.Intersect([
      NetworkResourceMetadataMapSchema,
      Type.Any({ description: 'The resource metadata.' }),
    ]),
  },
  { ref: 'UpdateNetworkResourceMetadataRequest' },
)

export type UpdateNetworkResourceMetadataRequest = Static<
  typeof UpdateNetworkResourceMetadataRequestSchema
>

export const UpdateSiteRequestSchema = Type.Object(
  {
    Description: Type.Optional(
      Type.Intersect([
        ConstrainedStringSchema,
        Type.Any({
          description:
            '<p>A description of your site.</p> <p>Constraints: Maximum length of 256 characters.</p>',
        }),
      ]),
    ),
    Location: Type.Optional(
      Type.Intersect([
        LocationSchema,
        Type.Any({
          description:
            '<p>The site location:</p> <ul> <li> <p> <code>Address</code>: The physical address of the site.</p> </li> <li> <p> <code>Latitude</code>: The latitude of the site. </p> </li> <li> <p> <code>Longitude</code>: The longitude of the site.</p> </li> </ul>',
        }),
      ]),
    ),
  },
  { ref: 'UpdateSiteRequest' },
)

export type UpdateSiteRequest = Static<typeof UpdateSiteRequestSchema>

export const UpdateVpcAttachmentRequestSchema = Type.Object(
  {
    AddSubnetArns: Type.Optional(
      Type.Intersect([
        SubnetArnListSchema,
        Type.Any({ description: 'Adds a subnet ARN to the VPC attachment.' }),
      ]),
    ),
    RemoveSubnetArns: Type.Optional(
      Type.Intersect([
        SubnetArnListSchema,
        Type.Any({ description: 'Removes a subnet ARN from the attachment.' }),
      ]),
    ),
    Options: Type.Optional(
      Type.Intersect([
        VpcOptionsSchema,
        Type.Any({ description: 'Additional options for updating the VPC attachment. ' }),
      ]),
    ),
  },
  { ref: 'UpdateVpcAttachmentRequest' },
)

export type UpdateVpcAttachmentRequest = Static<typeof UpdateVpcAttachmentRequestSchema>

export const XAmzContentSha256ParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzDateParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzAlgorithmParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzCredentialParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzSecurityTokenParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzSignatureParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzSignedHeadersParamsSchema = resolver(toStandardSchemaV1(Type.String()))

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}
