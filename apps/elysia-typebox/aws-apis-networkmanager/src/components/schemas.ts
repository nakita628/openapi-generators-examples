import { t } from 'elysia'

export const CoreNetworkIdSchema = t.String({
  pattern: '^core-network-([0-9a-f]{8,17})$',
  minLength: 0,
  maxLength: 50,
})

export const CoreNetworkArnSchema = t.String({ pattern: '[\\s\\S]*', minLength: 0, maxLength: 500 })

export const AttachmentIdSchema = t.String({
  pattern: '^attachment-([0-9a-f]{8,17})$',
  minLength: 0,
  maxLength: 50,
})

export const AWSAccountIdSchema = t.String({ pattern: '[\\s\\S]*', minLength: 12, maxLength: 12 })

export const AttachmentTypeSchema = t.UnionEnum(
  ['CONNECT', 'SITE_TO_SITE_VPN', 'VPC', 'TRANSIT_GATEWAY_ROUTE_TABLE'],
  { default: undefined },
)

export const AttachmentStateSchema = t.UnionEnum(
  [
    'REJECTED',
    'PENDING_ATTACHMENT_ACCEPTANCE',
    'CREATING',
    'FAILED',
    'AVAILABLE',
    'UPDATING',
    'PENDING_NETWORK_UPDATE',
    'PENDING_TAG_ACCEPTANCE',
    'DELETING',
  ],
  { default: undefined },
)

export const ExternalRegionCodeSchema = t.String({
  pattern: '[\\s\\S]*',
  minLength: 1,
  maxLength: 63,
})

export const ResourceArnSchema = t.String({ pattern: '[\\s\\S]*', minLength: 0, maxLength: 1500 })

export const IntegerSchema = t.Integer({ maximum: 9007199254740991 })

export const ConstrainedStringSchema = t.String({
  pattern: '[\\s\\S]*',
  minLength: 0,
  maxLength: 256,
})

export const TagKeySchema = t.String({ pattern: '[\\s\\S]*', minLength: 0, maxLength: 10000000 })

export const TagValueSchema = t.String({ pattern: '[\\s\\S]*', minLength: 0, maxLength: 10000000 })

export const TagSchema = t.Object(
  {
    Key: t.Optional(t.Intersect([TagKeySchema, t.Unknown()])),
    Value: t.Optional(t.Intersect([TagValueSchema, t.Unknown()])),
  },
  { description: 'Describes a tag.' },
)

export const TagListSchema = t.Array(TagSchema)

export const ProposedSegmentChangeSchema = t.Object(
  {
    Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
    AttachmentPolicyRuleNumber: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    SegmentName: t.Optional(t.Intersect([ConstrainedStringSchema, t.Unknown()])),
  },
  {
    description:
      'Describes a proposed segment change. In some cases, the segment change must first be evaluated and accepted. ',
  },
)

export const DateTimeSchema = t.Date()

export const AttachmentSchema = t.Object(
  {
    CoreNetworkId: t.Optional(t.Intersect([CoreNetworkIdSchema, t.Unknown()])),
    CoreNetworkArn: t.Optional(t.Intersect([CoreNetworkArnSchema, t.Unknown()])),
    AttachmentId: t.Optional(t.Intersect([AttachmentIdSchema, t.Unknown()])),
    OwnerAccountId: t.Optional(t.Intersect([AWSAccountIdSchema, t.Unknown()])),
    AttachmentType: t.Optional(t.Intersect([AttachmentTypeSchema, t.Unknown()])),
    State: t.Optional(t.Intersect([AttachmentStateSchema, t.Unknown()])),
    EdgeLocation: t.Optional(t.Intersect([ExternalRegionCodeSchema, t.Unknown()])),
    ResourceArn: t.Optional(t.Intersect([ResourceArnSchema, t.Unknown()])),
    AttachmentPolicyRuleNumber: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    SegmentName: t.Optional(t.Intersect([ConstrainedStringSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
    ProposedSegmentChange: t.Optional(t.Intersect([ProposedSegmentChangeSchema, t.Unknown()])),
    CreatedAt: t.Optional(t.Intersect([DateTimeSchema, t.Unknown()])),
    UpdatedAt: t.Optional(t.Intersect([DateTimeSchema, t.Unknown()])),
  },
  { description: 'Describes a core network attachment.' },
)

export const AcceptAttachmentResponseSchema = t.Object({
  Attachment: t.Optional(t.Intersect([AttachmentSchema, t.Unknown()])),
})

export const ValidationExceptionSchema = t.Unknown()

export const AccessDeniedExceptionSchema = t.Unknown()

export const ResourceNotFoundExceptionSchema = t.Unknown()

export const ConflictExceptionSchema = t.Unknown()

export const ThrottlingExceptionSchema = t.Unknown()

export const InternalServerExceptionSchema = t.Unknown()

export const ConnectPeerIdSchema = t.String({
  pattern: '^connect-peer-([0-9a-f]{8,17})$',
  minLength: 0,
  maxLength: 50,
})

export const GlobalNetworkIdSchema = t.String({ pattern: '[\\s\\S]*', minLength: 0, maxLength: 50 })

export const DeviceIdSchema = t.String({ pattern: '[\\s\\S]*', minLength: 0, maxLength: 50 })

export const LinkIdSchema = t.String({ pattern: '[\\s\\S]*', minLength: 0, maxLength: 50 })

export const ConnectPeerAssociationStateSchema = t.UnionEnum(
  ['PENDING', 'AVAILABLE', 'DELETING', 'DELETED'],
  { default: undefined },
)

export const ConnectPeerAssociationSchema = t.Object(
  {
    ConnectPeerId: t.Optional(t.Intersect([ConnectPeerIdSchema, t.Unknown()])),
    GlobalNetworkId: t.Optional(t.Intersect([GlobalNetworkIdSchema, t.Unknown()])),
    DeviceId: t.Optional(t.Intersect([DeviceIdSchema, t.Unknown()])),
    LinkId: t.Optional(t.Intersect([LinkIdSchema, t.Unknown()])),
    State: t.Optional(t.Intersect([ConnectPeerAssociationStateSchema, t.Unknown()])),
  },
  { description: 'Describes a core network Connect peer association.' },
)

export const AssociateConnectPeerResponseSchema = t.Object({
  ConnectPeerAssociation: t.Optional(t.Intersect([ConnectPeerAssociationSchema, t.Unknown()])),
})

export const ServiceQuotaExceededExceptionSchema = t.Unknown()

export const CustomerGatewayArnSchema = t.String({
  pattern: '[\\s\\S]*',
  minLength: 0,
  maxLength: 500,
})

export const CustomerGatewayAssociationStateSchema = t.UnionEnum(
  ['PENDING', 'AVAILABLE', 'DELETING', 'DELETED'],
  { default: undefined },
)

export const CustomerGatewayAssociationSchema = t.Object(
  {
    CustomerGatewayArn: t.Optional(t.Intersect([CustomerGatewayArnSchema, t.Unknown()])),
    GlobalNetworkId: t.Optional(t.Intersect([GlobalNetworkIdSchema, t.Unknown()])),
    DeviceId: t.Optional(t.Intersect([DeviceIdSchema, t.Unknown()])),
    LinkId: t.Optional(t.Intersect([LinkIdSchema, t.Unknown()])),
    State: t.Optional(t.Intersect([CustomerGatewayAssociationStateSchema, t.Unknown()])),
  },
  { description: 'Describes the association between a customer gateway, a device, and a link.' },
)

export const AssociateCustomerGatewayResponseSchema = t.Object({
  CustomerGatewayAssociation: t.Optional(
    t.Intersect([CustomerGatewayAssociationSchema, t.Unknown()]),
  ),
})

export const LinkAssociationStateSchema = t.UnionEnum(
  ['PENDING', 'AVAILABLE', 'DELETING', 'DELETED'],
  { default: undefined },
)

export const LinkAssociationSchema = t.Object(
  {
    GlobalNetworkId: t.Optional(t.Intersect([GlobalNetworkIdSchema, t.Unknown()])),
    DeviceId: t.Optional(t.Intersect([DeviceIdSchema, t.Unknown()])),
    LinkId: t.Optional(t.Intersect([LinkIdSchema, t.Unknown()])),
    LinkAssociationState: t.Optional(t.Intersect([LinkAssociationStateSchema, t.Unknown()])),
  },
  { description: 'Describes the association between a device and a link.' },
)

export const AssociateLinkResponseSchema = t.Object({
  LinkAssociation: t.Optional(t.Intersect([LinkAssociationSchema, t.Unknown()])),
})

export const TransitGatewayConnectPeerArnSchema = t.String({
  pattern: '[\\s\\S]*',
  minLength: 0,
  maxLength: 500,
})

export const TransitGatewayConnectPeerAssociationStateSchema = t.UnionEnum(
  ['PENDING', 'AVAILABLE', 'DELETING', 'DELETED'],
  { default: undefined },
)

export const TransitGatewayConnectPeerAssociationSchema = t.Object(
  {
    TransitGatewayConnectPeerArn: t.Optional(
      t.Intersect([TransitGatewayConnectPeerArnSchema, t.Unknown()]),
    ),
    GlobalNetworkId: t.Optional(t.Intersect([GlobalNetworkIdSchema, t.Unknown()])),
    DeviceId: t.Optional(t.Intersect([DeviceIdSchema, t.Unknown()])),
    LinkId: t.Optional(t.Intersect([LinkIdSchema, t.Unknown()])),
    State: t.Optional(t.Intersect([TransitGatewayConnectPeerAssociationStateSchema, t.Unknown()])),
  },
  { description: 'Describes a transit gateway Connect peer association.' },
)

export const AssociateTransitGatewayConnectPeerResponseSchema = t.Object({
  TransitGatewayConnectPeerAssociation: t.Optional(
    t.Intersect([TransitGatewayConnectPeerAssociationSchema, t.Unknown()]),
  ),
})

export const TunnelProtocolSchema = t.Literal('GRE')

export const ConnectAttachmentOptionsSchema = t.Object(
  { Protocol: t.Optional(t.Intersect([TunnelProtocolSchema, t.Unknown()])) },
  { description: 'Describes a core network Connect attachment options.' },
)

export const ConnectAttachmentSchema = t.Object(
  {
    Attachment: t.Optional(t.Intersect([AttachmentSchema, t.Unknown()])),
    TransportAttachmentId: t.Optional(t.Intersect([AttachmentIdSchema, t.Unknown()])),
    Options: t.Optional(t.Intersect([ConnectAttachmentOptionsSchema, t.Unknown()])),
  },
  { description: 'Describes a core network Connect attachment.' },
)

export const CreateConnectAttachmentResponseSchema = t.Object({
  ConnectAttachment: t.Optional(t.Intersect([ConnectAttachmentSchema, t.Unknown()])),
})

export const ConnectPeerStateSchema = t.UnionEnum(['CREATING', 'FAILED', 'AVAILABLE', 'DELETING'], {
  default: undefined,
})

export const IPAddressSchema = t.String({ pattern: '[\\s\\S]*', minLength: 1, maxLength: 50 })

export const ConstrainedStringListSchema = t.Array(ConstrainedStringSchema)

export const LongSchema = t.Integer({ maximum: 9007199254740991 })

export const ConnectPeerBgpConfigurationSchema = t.Object(
  {
    CoreNetworkAsn: t.Optional(t.Intersect([LongSchema, t.Unknown()])),
    PeerAsn: t.Optional(t.Intersect([LongSchema, t.Unknown()])),
    CoreNetworkAddress: t.Optional(t.Intersect([IPAddressSchema, t.Unknown()])),
    PeerAddress: t.Optional(t.Intersect([IPAddressSchema, t.Unknown()])),
  },
  { description: 'Describes a core network BGP configuration.' },
)

export const ConnectPeerBgpConfigurationListSchema = t.Array(ConnectPeerBgpConfigurationSchema)

export const ConnectPeerConfigurationSchema = t.Object(
  {
    CoreNetworkAddress: t.Optional(t.Intersect([IPAddressSchema, t.Unknown()])),
    PeerAddress: t.Optional(t.Intersect([IPAddressSchema, t.Unknown()])),
    InsideCidrBlocks: t.Optional(t.Intersect([ConstrainedStringListSchema, t.Unknown()])),
    Protocol: t.Optional(t.Intersect([TunnelProtocolSchema, t.Unknown()])),
    BgpConfigurations: t.Optional(
      t.Intersect([ConnectPeerBgpConfigurationListSchema, t.Unknown()]),
    ),
  },
  { description: 'Describes a core network Connect peer configuration.' },
)

export const ConnectPeerSchema = t.Object(
  {
    CoreNetworkId: t.Optional(t.Intersect([CoreNetworkIdSchema, t.Unknown()])),
    ConnectAttachmentId: t.Optional(t.Intersect([AttachmentIdSchema, t.Unknown()])),
    ConnectPeerId: t.Optional(t.Intersect([ConnectPeerIdSchema, t.Unknown()])),
    EdgeLocation: t.Optional(t.Intersect([ExternalRegionCodeSchema, t.Unknown()])),
    State: t.Optional(t.Intersect([ConnectPeerStateSchema, t.Unknown()])),
    CreatedAt: t.Optional(t.Intersect([DateTimeSchema, t.Unknown()])),
    Configuration: t.Optional(t.Intersect([ConnectPeerConfigurationSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
  },
  { description: 'Describes a core network Connect peer.' },
)

export const CreateConnectPeerResponseSchema = t.Object({
  ConnectPeer: t.Optional(t.Intersect([ConnectPeerSchema, t.Unknown()])),
})

export const ConnectionIdSchema = t.String({ pattern: '[\\s\\S]*', minLength: 0, maxLength: 50 })

export const ConnectionArnSchema = t.String({ pattern: '[\\s\\S]*', minLength: 0, maxLength: 500 })

export const ConnectionStateSchema = t.UnionEnum(['PENDING', 'AVAILABLE', 'DELETING', 'UPDATING'], {
  default: undefined,
})

export const ConnectionSchema = t.Object(
  {
    ConnectionId: t.Optional(t.Intersect([ConnectionIdSchema, t.Unknown()])),
    ConnectionArn: t.Optional(t.Intersect([ConnectionArnSchema, t.Unknown()])),
    GlobalNetworkId: t.Optional(t.Intersect([GlobalNetworkIdSchema, t.Unknown()])),
    DeviceId: t.Optional(t.Intersect([DeviceIdSchema, t.Unknown()])),
    ConnectedDeviceId: t.Optional(t.Intersect([DeviceIdSchema, t.Unknown()])),
    LinkId: t.Optional(t.Intersect([LinkIdSchema, t.Unknown()])),
    ConnectedLinkId: t.Optional(t.Intersect([LinkIdSchema, t.Unknown()])),
    Description: t.Optional(t.Intersect([ConstrainedStringSchema, t.Unknown()])),
    CreatedAt: t.Optional(t.Intersect([DateTimeSchema, t.Unknown()])),
    State: t.Optional(t.Intersect([ConnectionStateSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
  },
  { description: 'Describes a connection.' },
)

export const CreateConnectionResponseSchema = t.Object({
  Connection: t.Optional(t.Intersect([ConnectionSchema, t.Unknown()])),
})

export const CoreNetworkStateSchema = t.UnionEnum(
  ['CREATING', 'UPDATING', 'AVAILABLE', 'DELETING'],
  { default: undefined },
)

export const ExternalRegionCodeListSchema = t.Array(ExternalRegionCodeSchema)

export const CoreNetworkSegmentSchema = t.Object(
  {
    Name: t.Optional(t.Intersect([ConstrainedStringSchema, t.Unknown()])),
    EdgeLocations: t.Optional(t.Intersect([ExternalRegionCodeListSchema, t.Unknown()])),
    SharedSegments: t.Optional(t.Intersect([ConstrainedStringListSchema, t.Unknown()])),
  },
  {
    description:
      'Describes a core network segment, which are dedicated routes. Only attachments within this segment can communicate with each other.',
  },
)

export const CoreNetworkSegmentListSchema = t.Array(CoreNetworkSegmentSchema)

export const CoreNetworkEdgeSchema = t.Object(
  {
    EdgeLocation: t.Optional(t.Intersect([ExternalRegionCodeSchema, t.Unknown()])),
    Asn: t.Optional(t.Intersect([LongSchema, t.Unknown()])),
    InsideCidrBlocks: t.Optional(t.Intersect([ConstrainedStringListSchema, t.Unknown()])),
  },
  { description: 'Describes a core network edge.' },
)

export const CoreNetworkEdgeListSchema = t.Array(CoreNetworkEdgeSchema)

export const CoreNetworkSchema = t.Object(
  {
    GlobalNetworkId: t.Optional(t.Intersect([GlobalNetworkIdSchema, t.Unknown()])),
    CoreNetworkId: t.Optional(t.Intersect([CoreNetworkIdSchema, t.Unknown()])),
    CoreNetworkArn: t.Optional(t.Intersect([CoreNetworkArnSchema, t.Unknown()])),
    Description: t.Optional(t.Intersect([ConstrainedStringSchema, t.Unknown()])),
    CreatedAt: t.Optional(t.Intersect([DateTimeSchema, t.Unknown()])),
    State: t.Optional(t.Intersect([CoreNetworkStateSchema, t.Unknown()])),
    Segments: t.Optional(t.Intersect([CoreNetworkSegmentListSchema, t.Unknown()])),
    Edges: t.Optional(t.Intersect([CoreNetworkEdgeListSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
  },
  { description: 'Describes a core network.' },
)

export const CreateCoreNetworkResponseSchema = t.Object({
  CoreNetwork: t.Optional(t.Intersect([CoreNetworkSchema, t.Unknown()])),
})

export const CoreNetworkPolicyExceptionSchema = t.Unknown()

export const DeviceArnSchema = t.String({ pattern: '[\\s\\S]*', minLength: 0, maxLength: 500 })

export const SubnetArnSchema = t.String({
  pattern: '^arn:[^:]{1,63}:ec2:[^:]{0,63}:[^:]{0,63}:subnet\\/subnet-[0-9a-f]{8,17}$|^$',
  minLength: 0,
  maxLength: 500,
})

export const AWSLocationSchema = t.Object(
  {
    Zone: t.Optional(t.Intersect([ConstrainedStringSchema, t.Unknown()])),
    SubnetArn: t.Optional(t.Intersect([SubnetArnSchema, t.Unknown()])),
  },
  { description: 'Specifies a location in Amazon Web Services.' },
)

export const LocationSchema = t.Object(
  {
    Address: t.Optional(t.Intersect([ConstrainedStringSchema, t.Unknown()])),
    Latitude: t.Optional(t.Intersect([ConstrainedStringSchema, t.Unknown()])),
    Longitude: t.Optional(t.Intersect([ConstrainedStringSchema, t.Unknown()])),
  },
  { description: 'Describes a location.' },
)

export const SiteIdSchema = t.String({ pattern: '[\\s\\S]*', minLength: 0, maxLength: 50 })

export const DeviceStateSchema = t.UnionEnum(['PENDING', 'AVAILABLE', 'DELETING', 'UPDATING'], {
  default: undefined,
})

export const DeviceSchema = t.Object(
  {
    DeviceId: t.Optional(t.Intersect([DeviceIdSchema, t.Unknown()])),
    DeviceArn: t.Optional(t.Intersect([DeviceArnSchema, t.Unknown()])),
    GlobalNetworkId: t.Optional(t.Intersect([GlobalNetworkIdSchema, t.Unknown()])),
    AWSLocation: t.Optional(t.Intersect([AWSLocationSchema, t.Unknown()])),
    Description: t.Optional(t.Intersect([ConstrainedStringSchema, t.Unknown()])),
    Type: t.Optional(t.Intersect([ConstrainedStringSchema, t.Unknown()])),
    Vendor: t.Optional(t.Intersect([ConstrainedStringSchema, t.Unknown()])),
    Model: t.Optional(t.Intersect([ConstrainedStringSchema, t.Unknown()])),
    SerialNumber: t.Optional(t.Intersect([ConstrainedStringSchema, t.Unknown()])),
    Location: t.Optional(t.Intersect([LocationSchema, t.Unknown()])),
    SiteId: t.Optional(t.Intersect([SiteIdSchema, t.Unknown()])),
    CreatedAt: t.Optional(t.Intersect([DateTimeSchema, t.Unknown()])),
    State: t.Optional(t.Intersect([DeviceStateSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
  },
  { description: 'Describes a device.' },
)

export const CreateDeviceResponseSchema = t.Object({
  Device: t.Optional(t.Intersect([DeviceSchema, t.Unknown()])),
})

export const GlobalNetworkArnSchema = t.String({
  pattern: '[\\s\\S]*',
  minLength: 0,
  maxLength: 500,
})

export const GlobalNetworkStateSchema = t.UnionEnum(
  ['PENDING', 'AVAILABLE', 'DELETING', 'UPDATING'],
  { default: undefined },
)

export const GlobalNetworkSchema = t.Object(
  {
    GlobalNetworkId: t.Optional(t.Intersect([GlobalNetworkIdSchema, t.Unknown()])),
    GlobalNetworkArn: t.Optional(t.Intersect([GlobalNetworkArnSchema, t.Unknown()])),
    Description: t.Optional(t.Intersect([ConstrainedStringSchema, t.Unknown()])),
    CreatedAt: t.Optional(t.Intersect([DateTimeSchema, t.Unknown()])),
    State: t.Optional(t.Intersect([GlobalNetworkStateSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
  },
  {
    description:
      'Describes a global network. This is a single private network acting as a high-level container for your network objects, including an Amazon Web Services-managed Core Network.',
  },
)

export const CreateGlobalNetworkResponseSchema = t.Object({
  GlobalNetwork: t.Optional(t.Intersect([GlobalNetworkSchema, t.Unknown()])),
})

export const LinkArnSchema = t.String({ pattern: '[\\s\\S]*', minLength: 0, maxLength: 500 })

export const BandwidthSchema = t.Object(
  {
    UploadSpeed: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    DownloadSpeed: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
  },
  { description: 'Describes bandwidth information.' },
)

export const LinkStateSchema = t.UnionEnum(['PENDING', 'AVAILABLE', 'DELETING', 'UPDATING'], {
  default: undefined,
})

export const LinkSchema = t.Object(
  {
    LinkId: t.Optional(t.Intersect([LinkIdSchema, t.Unknown()])),
    LinkArn: t.Optional(t.Intersect([LinkArnSchema, t.Unknown()])),
    GlobalNetworkId: t.Optional(t.Intersect([GlobalNetworkIdSchema, t.Unknown()])),
    SiteId: t.Optional(t.Intersect([SiteIdSchema, t.Unknown()])),
    Description: t.Optional(t.Intersect([ConstrainedStringSchema, t.Unknown()])),
    Type: t.Optional(t.Intersect([ConstrainedStringSchema, t.Unknown()])),
    Bandwidth: t.Optional(t.Intersect([BandwidthSchema, t.Unknown()])),
    Provider: t.Optional(t.Intersect([ConstrainedStringSchema, t.Unknown()])),
    CreatedAt: t.Optional(t.Intersect([DateTimeSchema, t.Unknown()])),
    State: t.Optional(t.Intersect([LinkStateSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
  },
  { description: 'Describes a link.' },
)

export const CreateLinkResponseSchema = t.Object({
  Link: t.Optional(t.Intersect([LinkSchema, t.Unknown()])),
})

export const SiteArnSchema = t.String({ pattern: '[\\s\\S]*', minLength: 0, maxLength: 500 })

export const SiteStateSchema = t.UnionEnum(['PENDING', 'AVAILABLE', 'DELETING', 'UPDATING'], {
  default: undefined,
})

export const SiteSchema = t.Object(
  {
    SiteId: t.Optional(t.Intersect([SiteIdSchema, t.Unknown()])),
    SiteArn: t.Optional(t.Intersect([SiteArnSchema, t.Unknown()])),
    GlobalNetworkId: t.Optional(t.Intersect([GlobalNetworkIdSchema, t.Unknown()])),
    Description: t.Optional(t.Intersect([ConstrainedStringSchema, t.Unknown()])),
    Location: t.Optional(t.Intersect([LocationSchema, t.Unknown()])),
    CreatedAt: t.Optional(t.Intersect([DateTimeSchema, t.Unknown()])),
    State: t.Optional(t.Intersect([SiteStateSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
  },
  { description: 'Describes a site.' },
)

export const CreateSiteResponseSchema = t.Object({
  Site: t.Optional(t.Intersect([SiteSchema, t.Unknown()])),
})

export const VpnConnectionArnSchema = t.String({
  pattern: '^arn:[^:]{1,63}:ec2:[^:]{0,63}:[^:]{0,63}:vpn-connection\\/vpn-[0-9a-f]{8,17}$',
  minLength: 0,
  maxLength: 500,
})

export const SiteToSiteVpnAttachmentSchema = t.Object(
  {
    Attachment: t.Optional(t.Intersect([AttachmentSchema, t.Unknown()])),
    VpnConnectionArn: t.Optional(t.Intersect([VpnConnectionArnSchema, t.Unknown()])),
  },
  { description: 'Creates a site-to-site VPN attachment.' },
)

export const CreateSiteToSiteVpnAttachmentResponseSchema = t.Object({
  SiteToSiteVpnAttachment: t.Optional(t.Intersect([SiteToSiteVpnAttachmentSchema, t.Unknown()])),
})

export const PeeringIdSchema = t.String({
  pattern: '^peering-([0-9a-f]{8,17})$',
  minLength: 0,
  maxLength: 50,
})

export const PeeringTypeSchema = t.Literal('TRANSIT_GATEWAY')

export const PeeringStateSchema = t.UnionEnum(['CREATING', 'FAILED', 'AVAILABLE', 'DELETING'], {
  default: undefined,
})

export const PeeringSchema = t.Object(
  {
    CoreNetworkId: t.Optional(t.Intersect([CoreNetworkIdSchema, t.Unknown()])),
    CoreNetworkArn: t.Optional(t.Intersect([CoreNetworkArnSchema, t.Unknown()])),
    PeeringId: t.Optional(t.Intersect([PeeringIdSchema, t.Unknown()])),
    OwnerAccountId: t.Optional(t.Intersect([AWSAccountIdSchema, t.Unknown()])),
    PeeringType: t.Optional(t.Intersect([PeeringTypeSchema, t.Unknown()])),
    State: t.Optional(t.Intersect([PeeringStateSchema, t.Unknown()])),
    EdgeLocation: t.Optional(t.Intersect([ExternalRegionCodeSchema, t.Unknown()])),
    ResourceArn: t.Optional(t.Intersect([ResourceArnSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
    CreatedAt: t.Optional(t.Intersect([DateTimeSchema, t.Unknown()])),
  },
  { description: 'Describes a peering connection.' },
)

export const TransitGatewayArnSchema = t.String({
  pattern: '[\\s\\S]*',
  minLength: 0,
  maxLength: 500,
})

export const TransitGatewayPeeringAttachmentIdSchema = t.String({
  pattern: '^tgw-attach-([0-9a-f]{8,17})$',
  minLength: 0,
  maxLength: 50,
})

export const TransitGatewayPeeringSchema = t.Object(
  {
    Peering: t.Optional(t.Intersect([PeeringSchema, t.Unknown()])),
    TransitGatewayArn: t.Optional(t.Intersect([TransitGatewayArnSchema, t.Unknown()])),
    TransitGatewayPeeringAttachmentId: t.Optional(
      t.Intersect([TransitGatewayPeeringAttachmentIdSchema, t.Unknown()]),
    ),
  },
  { description: 'Describes a transit gateway peering attachment.' },
)

export const CreateTransitGatewayPeeringResponseSchema = t.Object({
  TransitGatewayPeering: t.Optional(t.Intersect([TransitGatewayPeeringSchema, t.Unknown()])),
})

export const TransitGatewayRouteTableArnSchema = t.String({
  pattern: '[\\s\\S]*',
  minLength: 0,
  maxLength: 500,
})

export const TransitGatewayRouteTableAttachmentSchema = t.Object(
  {
    Attachment: t.Optional(AttachmentSchema),
    PeeringId: t.Optional(t.Intersect([PeeringIdSchema, t.Unknown()])),
    TransitGatewayRouteTableArn: t.Optional(
      t.Intersect([TransitGatewayRouteTableArnSchema, t.Unknown()]),
    ),
  },
  { description: 'Describes a transit gateway route table attachment.' },
)

export const CreateTransitGatewayRouteTableAttachmentResponseSchema = t.Object({
  TransitGatewayRouteTableAttachment: t.Optional(
    t.Intersect([TransitGatewayRouteTableAttachmentSchema, t.Unknown()]),
  ),
})

export const SubnetArnListSchema = t.Array(SubnetArnSchema)

export const BooleanSchema = t.Boolean()

export const VpcOptionsSchema = t.Object(
  {
    Ipv6Support: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    ApplianceModeSupport: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  { description: 'Describes the VPC options.' },
)

export const VpcAttachmentSchema = t.Object(
  {
    Attachment: t.Optional(t.Intersect([AttachmentSchema, t.Unknown()])),
    SubnetArns: t.Optional(t.Intersect([SubnetArnListSchema, t.Unknown()])),
    Options: t.Optional(t.Intersect([VpcOptionsSchema, t.Unknown()])),
  },
  { description: 'Describes a VPC attachment.' },
)

export const CreateVpcAttachmentResponseSchema = t.Object({
  VpcAttachment: t.Optional(t.Intersect([VpcAttachmentSchema, t.Unknown()])),
})

export const DeleteAttachmentResponseSchema = t.Object({
  Attachment: t.Optional(t.Intersect([AttachmentSchema, t.Unknown()])),
})

export const DeleteConnectPeerResponseSchema = t.Object({
  ConnectPeer: t.Optional(t.Intersect([ConnectPeerSchema, t.Unknown()])),
})

export const DeleteConnectionResponseSchema = t.Object({
  Connection: t.Optional(t.Intersect([ConnectionSchema, t.Unknown()])),
})

export const DeleteCoreNetworkResponseSchema = t.Object({
  CoreNetwork: t.Optional(t.Intersect([CoreNetworkSchema, t.Unknown()])),
})

export const CoreNetworkPolicyAliasSchema = t.UnionEnum(['LIVE', 'LATEST'], { default: undefined })

export const ChangeSetStateSchema = t.UnionEnum(
  [
    'PENDING_GENERATION',
    'FAILED_GENERATION',
    'READY_TO_EXECUTE',
    'EXECUTING',
    'EXECUTION_SUCCEEDED',
    'OUT_OF_DATE',
  ],
  { default: undefined },
)

export const ServerSideStringSchema = t.String({
  pattern: '[\\s\\S]*',
  minLength: 0,
  maxLength: 10000000,
})

export const CoreNetworkPolicyErrorSchema = t.Object(
  {
    ErrorCode: t.Intersect([ServerSideStringSchema, t.Unknown()]),
    Message: t.Intersect([ServerSideStringSchema, t.Unknown()]),
    Path: t.Optional(t.Intersect([ServerSideStringSchema, t.Unknown()])),
  },
  { description: 'Provides details about an error in a core network policy.' },
)

export const CoreNetworkPolicyErrorListSchema = t.Array(CoreNetworkPolicyErrorSchema)

export const CoreNetworkPolicyDocumentSchema = t.String({
  pattern: '[\\s\\S]*',
  minLength: 0,
  maxLength: 10000000,
})

export const CoreNetworkPolicySchema = t.Object(
  {
    CoreNetworkId: t.Optional(t.Intersect([CoreNetworkIdSchema, t.Unknown()])),
    PolicyVersionId: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    Alias: t.Optional(t.Intersect([CoreNetworkPolicyAliasSchema, t.Unknown()])),
    Description: t.Optional(t.Intersect([ConstrainedStringSchema, t.Unknown()])),
    CreatedAt: t.Optional(t.Intersect([DateTimeSchema, t.Unknown()])),
    ChangeSetState: t.Optional(t.Intersect([ChangeSetStateSchema, t.Unknown()])),
    PolicyErrors: t.Optional(t.Intersect([CoreNetworkPolicyErrorListSchema, t.Unknown()])),
    PolicyDocument: t.Optional(t.Intersect([CoreNetworkPolicyDocumentSchema, t.Unknown()])),
  },
  { description: 'Describes a core network policy. You can have only one LIVE Core Policy.' },
)

export const DeleteCoreNetworkPolicyVersionResponseSchema = t.Object({
  CoreNetworkPolicy: t.Optional(t.Intersect([CoreNetworkPolicySchema, t.Unknown()])),
})

export const DeleteDeviceResponseSchema = t.Object({
  Device: t.Optional(t.Intersect([DeviceSchema, t.Unknown()])),
})

export const DeleteGlobalNetworkResponseSchema = t.Object({
  GlobalNetwork: t.Optional(t.Intersect([GlobalNetworkSchema, t.Unknown()])),
})

export const DeleteLinkResponseSchema = t.Object({
  Link: t.Optional(t.Intersect([LinkSchema, t.Unknown()])),
})

export const DeletePeeringResponseSchema = t.Object({
  Peering: t.Optional(t.Intersect([PeeringSchema, t.Unknown()])),
})

export const DeleteResourcePolicyResponseSchema = t.Object({})

export const DeleteSiteResponseSchema = t.Object({
  Site: t.Optional(t.Intersect([SiteSchema, t.Unknown()])),
})

export const TransitGatewayRegistrationStateSchema = t.UnionEnum(
  ['PENDING', 'AVAILABLE', 'DELETING', 'DELETED', 'FAILED'],
  { default: undefined },
)

export const TransitGatewayRegistrationStateReasonSchema = t.Object(
  {
    Code: t.Optional(t.Intersect([TransitGatewayRegistrationStateSchema, t.Unknown()])),
    Message: t.Optional(t.Intersect([ConstrainedStringSchema, t.Unknown()])),
  },
  { description: 'Describes the status of a transit gateway registration.' },
)

export const TransitGatewayRegistrationSchema = t.Object(
  {
    GlobalNetworkId: t.Optional(t.Intersect([GlobalNetworkIdSchema, t.Unknown()])),
    TransitGatewayArn: t.Optional(t.Intersect([TransitGatewayArnSchema, t.Unknown()])),
    State: t.Optional(t.Intersect([TransitGatewayRegistrationStateReasonSchema, t.Unknown()])),
  },
  { description: 'Describes the registration of a transit gateway to a global network.' },
)

export const DeregisterTransitGatewayResponseSchema = t.Object({
  TransitGatewayRegistration: t.Optional(
    t.Intersect([TransitGatewayRegistrationSchema, t.Unknown()]),
  ),
})

export const GlobalNetworkListSchema = t.Array(GlobalNetworkSchema)

export const NextTokenSchema = t.String({ pattern: '[\\s\\S]*', minLength: 0, maxLength: 2048 })

export const DescribeGlobalNetworksResponseSchema = t.Object({
  GlobalNetworks: t.Optional(t.Intersect([GlobalNetworkListSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const DisassociateConnectPeerResponseSchema = t.Object({
  ConnectPeerAssociation: t.Optional(t.Intersect([ConnectPeerAssociationSchema, t.Unknown()])),
})

export const DisassociateCustomerGatewayResponseSchema = t.Object({
  CustomerGatewayAssociation: t.Optional(
    t.Intersect([CustomerGatewayAssociationSchema, t.Unknown()]),
  ),
})

export const DisassociateLinkResponseSchema = t.Object({
  LinkAssociation: t.Optional(t.Intersect([LinkAssociationSchema, t.Unknown()])),
})

export const DisassociateTransitGatewayConnectPeerResponseSchema = t.Object({
  TransitGatewayConnectPeerAssociation: t.Optional(
    t.Intersect([TransitGatewayConnectPeerAssociationSchema, t.Unknown()]),
  ),
})

export const ExecuteCoreNetworkChangeSetResponseSchema = t.Object({})

export const GetConnectAttachmentResponseSchema = t.Object({
  ConnectAttachment: t.Optional(t.Intersect([ConnectAttachmentSchema, t.Unknown()])),
})

export const GetConnectPeerResponseSchema = t.Object({
  ConnectPeer: t.Optional(t.Intersect([ConnectPeerSchema, t.Unknown()])),
})

export const ConnectPeerAssociationListSchema = t.Array(ConnectPeerAssociationSchema)

export const GetConnectPeerAssociationsResponseSchema = t.Object({
  ConnectPeerAssociations: t.Optional(t.Intersect([ConnectPeerAssociationListSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const ConnectionListSchema = t.Array(ConnectionSchema)

export const GetConnectionsResponseSchema = t.Object({
  Connections: t.Optional(t.Intersect([ConnectionListSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const GetCoreNetworkResponseSchema = t.Object({
  CoreNetwork: t.Optional(t.Intersect([CoreNetworkSchema, t.Unknown()])),
})

export const ChangeTypeSchema = t.UnionEnum(
  [
    'CORE_NETWORK_SEGMENT',
    'CORE_NETWORK_EDGE',
    'ATTACHMENT_MAPPING',
    'ATTACHMENT_ROUTE_PROPAGATION',
    'ATTACHMENT_ROUTE_STATIC',
    'CORE_NETWORK_CONFIGURATION',
    'SEGMENTS_CONFIGURATION',
    'SEGMENT_ACTIONS_CONFIGURATION',
    'ATTACHMENT_POLICIES_CONFIGURATION',
  ],
  { default: undefined },
)

export const ChangeActionSchema = t.UnionEnum(['ADD', 'MODIFY', 'REMOVE'], { default: undefined })

export const ChangeStatusSchema = t.UnionEnum(
  ['NOT_STARTED', 'IN_PROGRESS', 'COMPLETE', 'FAILED'],
  { default: undefined },
)

export const CoreNetworkChangeEventValuesSchema = t.Object(
  {
    EdgeLocation: t.Optional(t.Intersect([ExternalRegionCodeSchema, t.Unknown()])),
    SegmentName: t.Optional(t.Intersect([ConstrainedStringSchema, t.Unknown()])),
    AttachmentId: t.Optional(t.Intersect([AttachmentIdSchema, t.Unknown()])),
    Cidr: t.Optional(t.Intersect([ConstrainedStringSchema, t.Unknown()])),
  },
  { description: 'Describes a core network change event.' },
)

export const CoreNetworkChangeEventSchema = t.Object(
  {
    Type: t.Optional(t.Intersect([ChangeTypeSchema, t.Unknown()])),
    Action: t.Optional(t.Intersect([ChangeActionSchema, t.Unknown()])),
    IdentifierPath: t.Optional(t.Intersect([ConstrainedStringSchema, t.Unknown()])),
    EventTime: t.Optional(t.Intersect([DateTimeSchema, t.Unknown()])),
    Status: t.Optional(t.Intersect([ChangeStatusSchema, t.Unknown()])),
    Values: t.Optional(t.Intersect([CoreNetworkChangeEventValuesSchema, t.Unknown()])),
  },
  {
    description:
      'Describes a core network change event. This can be a change to a segment, attachment, route, etc.',
  },
)

export const CoreNetworkChangeEventListSchema = t.Array(CoreNetworkChangeEventSchema)

export const GetCoreNetworkChangeEventsResponseSchema = t.Object({
  CoreNetworkChangeEvents: t.Optional(t.Intersect([CoreNetworkChangeEventListSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const CoreNetworkChangeValuesSchema = t.Object(
  {
    SegmentName: t.Optional(t.Intersect([ConstrainedStringSchema, t.Unknown()])),
    EdgeLocations: t.Optional(t.Intersect([ExternalRegionCodeListSchema, t.Unknown()])),
    Asn: t.Optional(t.Intersect([LongSchema, t.Unknown()])),
    Cidr: t.Optional(t.Intersect([ConstrainedStringSchema, t.Unknown()])),
    DestinationIdentifier: t.Optional(t.Intersect([ConstrainedStringSchema, t.Unknown()])),
    InsideCidrBlocks: t.Optional(t.Intersect([ConstrainedStringListSchema, t.Unknown()])),
    SharedSegments: t.Optional(t.Intersect([ConstrainedStringListSchema, t.Unknown()])),
  },
  { description: 'Describes a core network change.' },
)

export const CoreNetworkChangeSchema = t.Object(
  {
    Type: t.Optional(t.Intersect([ChangeTypeSchema, t.Unknown()])),
    Action: t.Optional(t.Intersect([ChangeActionSchema, t.Unknown()])),
    Identifier: t.Optional(t.Intersect([ConstrainedStringSchema, t.Unknown()])),
    PreviousValues: t.Optional(t.Intersect([CoreNetworkChangeValuesSchema, t.Unknown()])),
    NewValues: t.Optional(t.Intersect([CoreNetworkChangeValuesSchema, t.Unknown()])),
    IdentifierPath: t.Optional(t.Intersect([ConstrainedStringSchema, t.Unknown()])),
  },
  { description: 'Details describing a core network change.' },
)

export const CoreNetworkChangeListSchema = t.Array(CoreNetworkChangeSchema)

export const GetCoreNetworkChangeSetResponseSchema = t.Object({
  CoreNetworkChanges: t.Optional(t.Intersect([CoreNetworkChangeListSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const GetCoreNetworkPolicyResponseSchema = t.Object({
  CoreNetworkPolicy: t.Optional(t.Intersect([CoreNetworkPolicySchema, t.Unknown()])),
})

export const CustomerGatewayAssociationListSchema = t.Array(CustomerGatewayAssociationSchema)

export const GetCustomerGatewayAssociationsResponseSchema = t.Object({
  CustomerGatewayAssociations: t.Optional(
    t.Intersect([CustomerGatewayAssociationListSchema, t.Unknown()]),
  ),
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const DeviceListSchema = t.Array(DeviceSchema)

export const GetDevicesResponseSchema = t.Object({
  Devices: t.Optional(t.Intersect([DeviceListSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const LinkAssociationListSchema = t.Array(LinkAssociationSchema)

export const GetLinkAssociationsResponseSchema = t.Object({
  LinkAssociations: t.Optional(t.Intersect([LinkAssociationListSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const LinkListSchema = t.Array(LinkSchema)

export const GetLinksResponseSchema = t.Object({
  Links: t.Optional(t.Intersect([LinkListSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const NetworkResourceCountSchema = t.Object(
  {
    ResourceType: t.Optional(t.Intersect([ConstrainedStringSchema, t.Unknown()])),
    Count: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
  },
  { description: 'Describes a resource count.' },
)

export const NetworkResourceCountListSchema = t.Array(NetworkResourceCountSchema)

export const GetNetworkResourceCountsResponseSchema = t.Object({
  NetworkResourceCounts: t.Optional(t.Intersect([NetworkResourceCountListSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const RelationshipSchema = t.Object(
  {
    From: t.Optional(t.Intersect([ConstrainedStringSchema, t.Unknown()])),
    To: t.Optional(t.Intersect([ConstrainedStringSchema, t.Unknown()])),
  },
  { description: 'Describes a resource relationship.' },
)

export const RelationshipListSchema = t.Array(RelationshipSchema)

export const GetNetworkResourceRelationshipsResponseSchema = t.Object({
  Relationships: t.Optional(t.Intersect([RelationshipListSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const NetworkResourceMetadataMapSchema = t.Record(t.String(), ConstrainedStringSchema)

export const NetworkResourceSchema = t.Object(
  {
    RegisteredGatewayArn: t.Optional(t.Intersect([ResourceArnSchema, t.Unknown()])),
    CoreNetworkId: t.Optional(t.Intersect([CoreNetworkIdSchema, t.Unknown()])),
    AwsRegion: t.Optional(t.Intersect([ExternalRegionCodeSchema, t.Unknown()])),
    AccountId: t.Optional(t.Intersect([AWSAccountIdSchema, t.Unknown()])),
    ResourceType: t.Optional(t.Intersect([ConstrainedStringSchema, t.Unknown()])),
    ResourceId: t.Optional(t.Intersect([ConstrainedStringSchema, t.Unknown()])),
    ResourceArn: t.Optional(t.Intersect([ResourceArnSchema, t.Unknown()])),
    Definition: t.Optional(t.Intersect([ConstrainedStringSchema, t.Unknown()])),
    DefinitionTimestamp: t.Optional(t.Intersect([DateTimeSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
    Metadata: t.Optional(t.Intersect([NetworkResourceMetadataMapSchema, t.Unknown()])),
  },
  { description: 'Describes a network resource.' },
)

export const NetworkResourceListSchema = t.Array(NetworkResourceSchema)

export const GetNetworkResourcesResponseSchema = t.Object({
  NetworkResources: t.Optional(t.Intersect([NetworkResourceListSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const CoreNetworkSegmentEdgeIdentifierSchema = t.Object(
  {
    CoreNetworkId: t.Optional(t.Intersect([CoreNetworkIdSchema, t.Unknown()])),
    SegmentName: t.Optional(t.Intersect([ConstrainedStringSchema, t.Unknown()])),
    EdgeLocation: t.Optional(t.Intersect([ExternalRegionCodeSchema, t.Unknown()])),
  },
  { description: 'Returns details about a core network edge.' },
)

export const RouteTableTypeSchema = t.UnionEnum(
  ['TRANSIT_GATEWAY_ROUTE_TABLE', 'CORE_NETWORK_SEGMENT'],
  { default: undefined },
)

export const TransitGatewayAttachmentIdSchema = t.String({
  pattern: '[\\s\\S]*',
  minLength: 0,
  maxLength: 50,
})

export const NetworkRouteDestinationSchema = t.Object(
  {
    CoreNetworkAttachmentId: t.Optional(t.Intersect([AttachmentIdSchema, t.Unknown()])),
    TransitGatewayAttachmentId: t.Optional(
      t.Intersect([TransitGatewayAttachmentIdSchema, t.Unknown()]),
    ),
    SegmentName: t.Optional(t.Intersect([ConstrainedStringSchema, t.Unknown()])),
    EdgeLocation: t.Optional(t.Intersect([ExternalRegionCodeSchema, t.Unknown()])),
    ResourceType: t.Optional(t.Intersect([ConstrainedStringSchema, t.Unknown()])),
    ResourceId: t.Optional(t.Intersect([ConstrainedStringSchema, t.Unknown()])),
  },
  { description: 'Describes the destination of a network route.' },
)

export const NetworkRouteDestinationListSchema = t.Array(NetworkRouteDestinationSchema)

export const RouteStateSchema = t.UnionEnum(['ACTIVE', 'BLACKHOLE'], { default: undefined })

export const RouteTypeSchema = t.UnionEnum(['PROPAGATED', 'STATIC'], { default: undefined })

export const NetworkRouteSchema = t.Object(
  {
    DestinationCidrBlock: t.Optional(t.Intersect([ConstrainedStringSchema, t.Unknown()])),
    Destinations: t.Optional(t.Intersect([NetworkRouteDestinationListSchema, t.Unknown()])),
    PrefixListId: t.Optional(t.Intersect([ConstrainedStringSchema, t.Unknown()])),
    State: t.Optional(t.Intersect([RouteStateSchema, t.Unknown()])),
    Type: t.Optional(t.Intersect([RouteTypeSchema, t.Unknown()])),
  },
  { description: 'Describes a network route.' },
)

export const NetworkRouteListSchema = t.Array(NetworkRouteSchema)

export const GetNetworkRoutesResponseSchema = t.Object({
  RouteTableArn: t.Optional(t.Intersect([ResourceArnSchema, t.Unknown()])),
  CoreNetworkSegmentEdge: t.Optional(
    t.Intersect([CoreNetworkSegmentEdgeIdentifierSchema, t.Unknown()]),
  ),
  RouteTableType: t.Optional(t.Intersect([RouteTableTypeSchema, t.Unknown()])),
  RouteTableTimestamp: t.Optional(t.Intersect([DateTimeSchema, t.Unknown()])),
  NetworkRoutes: t.Optional(t.Intersect([NetworkRouteListSchema, t.Unknown()])),
})

export const FilterValueSchema = t.String({
  pattern: '^[0-9a-zA-Z\\*\\.\\\\/\\?-]*$',
  maxLength: 255,
})

export const FilterValuesSchema = t.Array(FilterValueSchema)

export const ConnectionTypeSchema = t.UnionEnum(['BGP', 'IPSEC'], { default: undefined })

export const ConnectionStatusSchema = t.UnionEnum(['UP', 'DOWN'], { default: undefined })

export const ConnectionHealthSchema = t.Object(
  {
    Type: t.Optional(t.Intersect([ConnectionTypeSchema, t.Unknown()])),
    Status: t.Optional(t.Intersect([ConnectionStatusSchema, t.Unknown()])),
    Timestamp: t.Optional(t.Intersect([DateTimeSchema, t.Unknown()])),
  },
  { description: 'Describes connection health.' },
)

export const NetworkTelemetrySchema = t.Object(
  {
    RegisteredGatewayArn: t.Optional(t.Intersect([ResourceArnSchema, t.Unknown()])),
    CoreNetworkId: t.Optional(t.Intersect([CoreNetworkIdSchema, t.Unknown()])),
    AwsRegion: t.Optional(t.Intersect([ExternalRegionCodeSchema, t.Unknown()])),
    AccountId: t.Optional(t.Intersect([AWSAccountIdSchema, t.Unknown()])),
    ResourceType: t.Optional(t.Intersect([ConstrainedStringSchema, t.Unknown()])),
    ResourceId: t.Optional(t.Intersect([ConstrainedStringSchema, t.Unknown()])),
    ResourceArn: t.Optional(t.Intersect([ResourceArnSchema, t.Unknown()])),
    Address: t.Optional(t.Intersect([ConstrainedStringSchema, t.Unknown()])),
    Health: t.Optional(t.Intersect([ConnectionHealthSchema, t.Unknown()])),
  },
  { description: 'Describes the telemetry information for a resource.' },
)

export const NetworkTelemetryListSchema = t.Array(NetworkTelemetrySchema)

export const GetNetworkTelemetryResponseSchema = t.Object({
  NetworkTelemetry: t.Optional(t.Intersect([NetworkTelemetryListSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const ResourcePolicyDocumentSchema = t.String({
  pattern: '[\\s\\S]*',
  minLength: 0,
  maxLength: 10000000,
})

export const GetResourcePolicyResponseSchema = t.Object({
  PolicyDocument: t.Optional(t.Intersect([ResourcePolicyDocumentSchema, t.Unknown()])),
})

export const RouteAnalysisStatusSchema = t.UnionEnum(['RUNNING', 'COMPLETED', 'FAILED'], {
  default: undefined,
})

export const TransitGatewayAttachmentArnSchema = t.String({
  pattern: '[\\s\\S]*',
  minLength: 0,
  maxLength: 500,
})

export const RouteAnalysisEndpointOptionsSchema = t.Object(
  {
    TransitGatewayAttachmentArn: t.Optional(
      t.Intersect([TransitGatewayAttachmentArnSchema, t.Unknown()]),
    ),
    TransitGatewayArn: t.Optional(t.Intersect([TransitGatewayArnSchema, t.Unknown()])),
    IpAddress: t.Optional(t.Intersect([IPAddressSchema, t.Unknown()])),
  },
  { description: 'Describes a source or a destination.' },
)

export const RouteAnalysisCompletionResultCodeSchema = t.UnionEnum(['CONNECTED', 'NOT_CONNECTED'], {
  default: undefined,
})

export const RouteAnalysisCompletionReasonCodeSchema = t.UnionEnum(
  [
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
  ],
  { default: undefined },
)

export const ReasonContextValueSchema = t.String({
  pattern: '[\\s\\S]*',
  minLength: 0,
  maxLength: 10000000,
})

export const ReasonContextMapSchema = t.Record(t.String(), ReasonContextValueSchema)

export const RouteAnalysisCompletionSchema = t.Object(
  {
    ResultCode: t.Optional(t.Intersect([RouteAnalysisCompletionResultCodeSchema, t.Unknown()])),
    ReasonCode: t.Optional(t.Intersect([RouteAnalysisCompletionReasonCodeSchema, t.Unknown()])),
    ReasonContext: t.Optional(t.Intersect([ReasonContextMapSchema, t.Unknown()])),
  },
  { description: 'Describes the status of an analysis at completion.' },
)

export const NetworkResourceSummarySchema = t.Object(
  {
    RegisteredGatewayArn: t.Optional(t.Intersect([ResourceArnSchema, t.Unknown()])),
    ResourceArn: t.Optional(t.Intersect([ResourceArnSchema, t.Unknown()])),
    ResourceType: t.Optional(t.Intersect([ConstrainedStringSchema, t.Unknown()])),
    Definition: t.Optional(t.Intersect([ConstrainedStringSchema, t.Unknown()])),
    NameTag: t.Optional(t.Intersect([ConstrainedStringSchema, t.Unknown()])),
    IsMiddlebox: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  { description: 'Describes a network resource.' },
)

export const PathComponentSchema = t.Object(
  {
    Sequence: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    Resource: t.Optional(t.Intersect([NetworkResourceSummarySchema, t.Unknown()])),
    DestinationCidrBlock: t.Optional(t.Intersect([ConstrainedStringSchema, t.Unknown()])),
  },
  { description: 'Describes a path component.' },
)

export const PathComponentListSchema = t.Array(PathComponentSchema)

export const RouteAnalysisPathSchema = t.Object(
  {
    CompletionStatus: t.Optional(t.Intersect([RouteAnalysisCompletionSchema, t.Unknown()])),
    Path: t.Optional(t.Intersect([PathComponentListSchema, t.Unknown()])),
  },
  { description: 'Describes a route analysis path.' },
)

export const RouteAnalysisSchema = t.Object(
  {
    GlobalNetworkId: t.Optional(t.Intersect([GlobalNetworkIdSchema, t.Unknown()])),
    OwnerAccountId: t.Optional(t.Intersect([AWSAccountIdSchema, t.Unknown()])),
    RouteAnalysisId: t.Optional(t.Intersect([ConstrainedStringSchema, t.Unknown()])),
    StartTimestamp: t.Optional(t.Intersect([DateTimeSchema, t.Unknown()])),
    Status: t.Optional(t.Intersect([RouteAnalysisStatusSchema, t.Unknown()])),
    Source: t.Optional(t.Intersect([RouteAnalysisEndpointOptionsSchema, t.Unknown()])),
    Destination: t.Optional(t.Intersect([RouteAnalysisEndpointOptionsSchema, t.Unknown()])),
    IncludeReturnPath: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    UseMiddleboxes: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    ForwardPath: t.Optional(t.Intersect([RouteAnalysisPathSchema, t.Unknown()])),
    ReturnPath: t.Optional(t.Intersect([RouteAnalysisPathSchema, t.Unknown()])),
  },
  { description: 'Describes a route analysis.' },
)

export const GetRouteAnalysisResponseSchema = t.Object({
  RouteAnalysis: t.Optional(t.Intersect([RouteAnalysisSchema, t.Unknown()])),
})

export const GetSiteToSiteVpnAttachmentResponseSchema = t.Object({
  SiteToSiteVpnAttachment: t.Optional(t.Intersect([SiteToSiteVpnAttachmentSchema, t.Unknown()])),
})

export const SiteListSchema = t.Array(SiteSchema)

export const GetSitesResponseSchema = t.Object({
  Sites: t.Optional(t.Intersect([SiteListSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const TransitGatewayConnectPeerAssociationListSchema = t.Array(
  TransitGatewayConnectPeerAssociationSchema,
)

export const GetTransitGatewayConnectPeerAssociationsResponseSchema = t.Object({
  TransitGatewayConnectPeerAssociations: t.Optional(
    t.Intersect([TransitGatewayConnectPeerAssociationListSchema, t.Unknown()]),
  ),
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const GetTransitGatewayPeeringResponseSchema = t.Object({
  TransitGatewayPeering: t.Optional(t.Intersect([TransitGatewayPeeringSchema, t.Unknown()])),
})

export const TransitGatewayRegistrationListSchema = t.Array(TransitGatewayRegistrationSchema)

export const GetTransitGatewayRegistrationsResponseSchema = t.Object({
  TransitGatewayRegistrations: t.Optional(
    t.Intersect([TransitGatewayRegistrationListSchema, t.Unknown()]),
  ),
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const GetTransitGatewayRouteTableAttachmentResponseSchema = t.Object({
  TransitGatewayRouteTableAttachment: t.Optional(
    t.Intersect([TransitGatewayRouteTableAttachmentSchema, t.Unknown()]),
  ),
})

export const GetVpcAttachmentResponseSchema = t.Object({
  VpcAttachment: t.Optional(t.Intersect([VpcAttachmentSchema, t.Unknown()])),
})

export const AttachmentListSchema = t.Array(AttachmentSchema)

export const ListAttachmentsResponseSchema = t.Object({
  Attachments: t.Optional(t.Intersect([AttachmentListSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const ConnectPeerSummarySchema = t.Object(
  {
    CoreNetworkId: t.Optional(t.Intersect([CoreNetworkIdSchema, t.Unknown()])),
    ConnectAttachmentId: t.Optional(t.Intersect([AttachmentIdSchema, t.Unknown()])),
    ConnectPeerId: t.Optional(t.Intersect([ConnectPeerIdSchema, t.Unknown()])),
    EdgeLocation: t.Optional(t.Intersect([ExternalRegionCodeSchema, t.Unknown()])),
    ConnectPeerState: t.Optional(t.Intersect([ConnectPeerStateSchema, t.Unknown()])),
    CreatedAt: t.Optional(t.Intersect([DateTimeSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
  },
  { description: 'Summary description of a Connect peer.' },
)

export const ConnectPeerSummaryListSchema = t.Array(ConnectPeerSummarySchema)

export const ListConnectPeersResponseSchema = t.Object({
  ConnectPeers: t.Optional(t.Intersect([ConnectPeerSummaryListSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const CoreNetworkPolicyVersionSchema = t.Object(
  {
    CoreNetworkId: t.Optional(t.Intersect([CoreNetworkIdSchema, t.Unknown()])),
    PolicyVersionId: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    Alias: t.Optional(t.Intersect([CoreNetworkPolicyAliasSchema, t.Unknown()])),
    Description: t.Optional(t.Intersect([ConstrainedStringSchema, t.Unknown()])),
    CreatedAt: t.Optional(t.Intersect([DateTimeSchema, t.Unknown()])),
    ChangeSetState: t.Optional(t.Intersect([ChangeSetStateSchema, t.Unknown()])),
  },
  { description: 'Describes a core network policy version.' },
)

export const CoreNetworkPolicyVersionListSchema = t.Array(CoreNetworkPolicyVersionSchema)

export const ListCoreNetworkPolicyVersionsResponseSchema = t.Object({
  CoreNetworkPolicyVersions: t.Optional(
    t.Intersect([CoreNetworkPolicyVersionListSchema, t.Unknown()]),
  ),
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const CoreNetworkSummarySchema = t.Object(
  {
    CoreNetworkId: t.Optional(t.Intersect([CoreNetworkIdSchema, t.Unknown()])),
    CoreNetworkArn: t.Optional(t.Intersect([CoreNetworkArnSchema, t.Unknown()])),
    GlobalNetworkId: t.Optional(t.Intersect([GlobalNetworkIdSchema, t.Unknown()])),
    OwnerAccountId: t.Optional(t.Intersect([AWSAccountIdSchema, t.Unknown()])),
    State: t.Optional(t.Intersect([CoreNetworkStateSchema, t.Unknown()])),
    Description: t.Optional(t.Intersect([ConstrainedStringSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
  },
  { description: 'Returns summary information about a core network.' },
)

export const CoreNetworkSummaryListSchema = t.Array(CoreNetworkSummarySchema)

export const ListCoreNetworksResponseSchema = t.Object({
  CoreNetworks: t.Optional(t.Intersect([CoreNetworkSummaryListSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const OrganizationIdSchema = t.String({
  pattern: '^o-([0-9a-f]{8,17})$',
  minLength: 0,
  maxLength: 50,
})

export const OrganizationAwsServiceAccessStatusSchema = t.String({ minLength: 0, maxLength: 50 })

export const SLRDeploymentStatusSchema = t.String({ minLength: 0, maxLength: 50 })

export const AccountIdSchema = t.String({ minLength: 0, maxLength: 50 })

export const AccountStatusSchema = t.Object(
  {
    AccountId: t.Optional(t.Intersect([AccountIdSchema, t.Unknown()])),
    SLRDeploymentStatus: t.Optional(t.Intersect([SLRDeploymentStatusSchema, t.Unknown()])),
  },
  {
    description:
      'Describes the current status of an account within an Amazon Web Services Organization, including service-linked roles (SLRs).',
  },
)

export const AccountStatusListSchema = t.Array(AccountStatusSchema)

export const OrganizationStatusSchema = t.Object(
  {
    OrganizationId: t.Optional(t.Intersect([OrganizationIdSchema, t.Unknown()])),
    OrganizationAwsServiceAccessStatus: t.Optional(
      t.Intersect([OrganizationAwsServiceAccessStatusSchema, t.Unknown()]),
    ),
    SLRDeploymentStatus: t.Optional(t.Intersect([SLRDeploymentStatusSchema, t.Unknown()])),
    AccountStatusList: t.Optional(t.Intersect([AccountStatusListSchema, t.Unknown()])),
  },
  {
    description:
      'The status of an Amazon Web Services Organization and the accounts within that organization.',
  },
)

export const ListOrganizationServiceAccessStatusResponseSchema = t.Object({
  OrganizationStatus: t.Optional(t.Intersect([OrganizationStatusSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const PeeringListSchema = t.Array(PeeringSchema)

export const ListPeeringsResponseSchema = t.Object({
  Peerings: t.Optional(t.Intersect([PeeringListSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const ListTagsForResourceResponseSchema = t.Object({
  TagList: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
})

export const PutCoreNetworkPolicyResponseSchema = t.Object({
  CoreNetworkPolicy: t.Optional(t.Intersect([CoreNetworkPolicySchema, t.Unknown()])),
})

export const PutResourcePolicyResponseSchema = t.Object({})

export const RegisterTransitGatewayResponseSchema = t.Object({
  TransitGatewayRegistration: t.Optional(
    t.Intersect([TransitGatewayRegistrationSchema, t.Unknown()]),
  ),
})

export const RejectAttachmentResponseSchema = t.Object({
  Attachment: t.Optional(t.Intersect([AttachmentSchema, t.Unknown()])),
})

export const RestoreCoreNetworkPolicyVersionResponseSchema = t.Object({
  CoreNetworkPolicy: t.Optional(t.Intersect([CoreNetworkPolicySchema, t.Unknown()])),
})

export const StartOrganizationServiceAccessUpdateResponseSchema = t.Object({
  OrganizationStatus: t.Optional(t.Intersect([OrganizationStatusSchema, t.Unknown()])),
})

export const StartRouteAnalysisResponseSchema = t.Object({
  RouteAnalysis: t.Optional(t.Intersect([RouteAnalysisSchema, t.Unknown()])),
})

export const TagResourceResponseSchema = t.Object({})

export const UntagResourceResponseSchema = t.Object({})

export const UpdateConnectionResponseSchema = t.Object({
  Connection: t.Optional(t.Intersect([ConnectionSchema, t.Unknown()])),
})

export const UpdateCoreNetworkResponseSchema = t.Object({
  CoreNetwork: t.Optional(t.Intersect([CoreNetworkSchema, t.Unknown()])),
})

export const UpdateDeviceResponseSchema = t.Object({
  Device: t.Optional(t.Intersect([DeviceSchema, t.Unknown()])),
})

export const UpdateGlobalNetworkResponseSchema = t.Object({
  GlobalNetwork: t.Optional(t.Intersect([GlobalNetworkSchema, t.Unknown()])),
})

export const UpdateLinkResponseSchema = t.Object({
  Link: t.Optional(t.Intersect([LinkSchema, t.Unknown()])),
})

export const UpdateNetworkResourceMetadataResponseSchema = t.Object({
  ResourceArn: t.Optional(t.Intersect([ResourceArnSchema, t.Unknown()])),
  Metadata: t.Optional(t.Intersect([NetworkResourceMetadataMapSchema, t.Unknown()])),
})

export const UpdateSiteResponseSchema = t.Object({
  Site: t.Optional(t.Intersect([SiteSchema, t.Unknown()])),
})

export const UpdateVpcAttachmentResponseSchema = t.Object({
  VpcAttachment: t.Optional(t.Intersect([VpcAttachmentSchema, t.Unknown()])),
})

export const AcceptAttachmentRequestSchema = t.Object({}, { title: 'AcceptAttachmentRequest' })

export const ActionSchema = t.String({ minLength: 0, maxLength: 50 })

export const AssociateConnectPeerRequestSchema = t.Object(
  {
    ConnectPeerId: t.Intersect([ConnectPeerIdSchema, t.Unknown()]),
    DeviceId: t.Intersect([DeviceIdSchema, t.Unknown()]),
    LinkId: t.Optional(t.Intersect([LinkIdSchema, t.Unknown()])),
  },
  { title: 'AssociateConnectPeerRequest' },
)

export const AssociateCustomerGatewayRequestSchema = t.Object(
  {
    CustomerGatewayArn: t.Intersect([CustomerGatewayArnSchema, t.Unknown()]),
    DeviceId: t.Intersect([DeviceIdSchema, t.Unknown()]),
    LinkId: t.Optional(t.Intersect([LinkIdSchema, t.Unknown()])),
  },
  { title: 'AssociateCustomerGatewayRequest' },
)

export const AssociateLinkRequestSchema = t.Object(
  {
    DeviceId: t.Intersect([DeviceIdSchema, t.Unknown()]),
    LinkId: t.Intersect([LinkIdSchema, t.Unknown()]),
  },
  { title: 'AssociateLinkRequest' },
)

export const AssociateTransitGatewayConnectPeerRequestSchema = t.Object(
  {
    TransitGatewayConnectPeerArn: t.Intersect([TransitGatewayConnectPeerArnSchema, t.Unknown()]),
    DeviceId: t.Intersect([DeviceIdSchema, t.Unknown()]),
    LinkId: t.Optional(t.Intersect([LinkIdSchema, t.Unknown()])),
  },
  { title: 'AssociateTransitGatewayConnectPeerRequest' },
)

export const BgpOptionsSchema = t.Object(
  { PeerAsn: t.Optional(t.Intersect([LongSchema, t.Unknown()])) },
  { description: 'Describes the BGP options.' },
)

export const ClientTokenSchema = t.String({ pattern: '[\\s\\S]*', minLength: 0, maxLength: 256 })

export const ConnectPeerIdListSchema = t.Array(ConnectPeerIdSchema)

export const ConnectionIdListSchema = t.Array(ConnectionIdSchema)

export const CreateConnectAttachmentRequestSchema = t.Object(
  {
    CoreNetworkId: t.Intersect([CoreNetworkIdSchema, t.Unknown()]),
    EdgeLocation: t.Intersect([ExternalRegionCodeSchema, t.Unknown()]),
    TransportAttachmentId: t.Intersect([AttachmentIdSchema, t.Unknown()]),
    Options: t.Intersect([ConnectAttachmentOptionsSchema, t.Unknown()]),
    Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
    ClientToken: t.Optional(t.Intersect([ClientTokenSchema, t.Unknown()])),
  },
  { title: 'CreateConnectAttachmentRequest' },
)

export const CreateConnectPeerRequestSchema = t.Object(
  {
    ConnectAttachmentId: t.Intersect([AttachmentIdSchema, t.Unknown()]),
    CoreNetworkAddress: t.Optional(t.Intersect([IPAddressSchema, t.Unknown()])),
    PeerAddress: t.Intersect([IPAddressSchema, t.Unknown()]),
    BgpOptions: t.Optional(t.Intersect([BgpOptionsSchema, t.Unknown()])),
    InsideCidrBlocks: t.Intersect([ConstrainedStringListSchema, t.Unknown()]),
    Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
    ClientToken: t.Optional(t.Intersect([ClientTokenSchema, t.Unknown()])),
  },
  { title: 'CreateConnectPeerRequest' },
)

export const CreateConnectionRequestSchema = t.Object(
  {
    DeviceId: t.Intersect([DeviceIdSchema, t.Unknown()]),
    ConnectedDeviceId: t.Intersect([DeviceIdSchema, t.Unknown()]),
    LinkId: t.Optional(t.Intersect([LinkIdSchema, t.Unknown()])),
    ConnectedLinkId: t.Optional(t.Intersect([LinkIdSchema, t.Unknown()])),
    Description: t.Optional(t.Intersect([ConstrainedStringSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
  },
  { title: 'CreateConnectionRequest' },
)

export const CreateCoreNetworkRequestSchema = t.Object(
  {
    GlobalNetworkId: t.Intersect([GlobalNetworkIdSchema, t.Unknown()]),
    Description: t.Optional(t.Intersect([ConstrainedStringSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
    PolicyDocument: t.Optional(t.Intersect([CoreNetworkPolicyDocumentSchema, t.Unknown()])),
    ClientToken: t.Optional(t.Intersect([ClientTokenSchema, t.Unknown()])),
  },
  { title: 'CreateCoreNetworkRequest' },
)

export const CreateDeviceRequestSchema = t.Object(
  {
    AWSLocation: t.Optional(t.Intersect([AWSLocationSchema, t.Unknown()])),
    Description: t.Optional(t.Intersect([ConstrainedStringSchema, t.Unknown()])),
    Type: t.Optional(t.Intersect([ConstrainedStringSchema, t.Unknown()])),
    Vendor: t.Optional(t.Intersect([ConstrainedStringSchema, t.Unknown()])),
    Model: t.Optional(t.Intersect([ConstrainedStringSchema, t.Unknown()])),
    SerialNumber: t.Optional(t.Intersect([ConstrainedStringSchema, t.Unknown()])),
    Location: t.Optional(t.Intersect([LocationSchema, t.Unknown()])),
    SiteId: t.Optional(t.Intersect([SiteIdSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
  },
  { title: 'CreateDeviceRequest' },
)

export const CreateGlobalNetworkRequestSchema = t.Object(
  {
    Description: t.Optional(t.Intersect([ConstrainedStringSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
  },
  { title: 'CreateGlobalNetworkRequest' },
)

export const CreateLinkRequestSchema = t.Object(
  {
    Description: t.Optional(t.Intersect([ConstrainedStringSchema, t.Unknown()])),
    Type: t.Optional(t.Intersect([ConstrainedStringSchema, t.Unknown()])),
    Bandwidth: t.Intersect([BandwidthSchema, t.Unknown()]),
    Provider: t.Optional(t.Intersect([ConstrainedStringSchema, t.Unknown()])),
    SiteId: t.Intersect([SiteIdSchema, t.Unknown()]),
    Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
  },
  { title: 'CreateLinkRequest' },
)

export const CreateSiteRequestSchema = t.Object(
  {
    Description: t.Optional(t.Intersect([ConstrainedStringSchema, t.Unknown()])),
    Location: t.Optional(t.Intersect([LocationSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
  },
  { title: 'CreateSiteRequest' },
)

export const CreateSiteToSiteVpnAttachmentRequestSchema = t.Object(
  {
    CoreNetworkId: t.Intersect([CoreNetworkIdSchema, t.Unknown()]),
    VpnConnectionArn: t.Intersect([VpnConnectionArnSchema, t.Unknown()]),
    Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
    ClientToken: t.Optional(t.Intersect([ClientTokenSchema, t.Unknown()])),
  },
  { title: 'CreateSiteToSiteVpnAttachmentRequest' },
)

export const CreateTransitGatewayPeeringRequestSchema = t.Object(
  {
    CoreNetworkId: t.Intersect([CoreNetworkIdSchema, t.Unknown()]),
    TransitGatewayArn: t.Intersect([TransitGatewayArnSchema, t.Unknown()]),
    Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
    ClientToken: t.Optional(t.Intersect([ClientTokenSchema, t.Unknown()])),
  },
  { title: 'CreateTransitGatewayPeeringRequest' },
)

export const CreateTransitGatewayRouteTableAttachmentRequestSchema = t.Object(
  {
    PeeringId: t.Intersect([PeeringIdSchema, t.Unknown()]),
    TransitGatewayRouteTableArn: t.Intersect([TransitGatewayRouteTableArnSchema, t.Unknown()]),
    Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
    ClientToken: t.Optional(t.Intersect([ClientTokenSchema, t.Unknown()])),
  },
  { title: 'CreateTransitGatewayRouteTableAttachmentRequest' },
)

export const VpcArnSchema = t.String({
  pattern: '^arn:[^:]{1,63}:ec2:[^:]{0,63}:[^:]{0,63}:vpc\\/vpc-[0-9a-f]{8,17}$',
  minLength: 0,
  maxLength: 500,
})

export const CreateVpcAttachmentRequestSchema = t.Object(
  {
    CoreNetworkId: t.Intersect([CoreNetworkIdSchema, t.Unknown()]),
    VpcArn: t.Intersect([VpcArnSchema, t.Unknown()]),
    SubnetArns: t.Intersect([SubnetArnListSchema, t.Unknown()]),
    Options: t.Optional(t.Intersect([VpcOptionsSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
    ClientToken: t.Optional(t.Intersect([ClientTokenSchema, t.Unknown()])),
  },
  { title: 'CreateVpcAttachmentRequest' },
)

export const CustomerGatewayArnListSchema = t.Array(CustomerGatewayArnSchema)

export const DeleteAttachmentRequestSchema = t.Object({}, { title: 'DeleteAttachmentRequest' })

export const DeleteConnectPeerRequestSchema = t.Object({}, { title: 'DeleteConnectPeerRequest' })

export const DeleteConnectionRequestSchema = t.Object({}, { title: 'DeleteConnectionRequest' })

export const DeleteCoreNetworkPolicyVersionRequestSchema = t.Object(
  {},
  { title: 'DeleteCoreNetworkPolicyVersionRequest' },
)

export const DeleteCoreNetworkRequestSchema = t.Object({}, { title: 'DeleteCoreNetworkRequest' })

export const DeleteDeviceRequestSchema = t.Object({}, { title: 'DeleteDeviceRequest' })

export const DeleteGlobalNetworkRequestSchema = t.Object(
  {},
  { title: 'DeleteGlobalNetworkRequest' },
)

export const DeleteLinkRequestSchema = t.Object({}, { title: 'DeleteLinkRequest' })

export const DeletePeeringRequestSchema = t.Object({}, { title: 'DeletePeeringRequest' })

export const DeleteResourcePolicyRequestSchema = t.Object(
  {},
  { title: 'DeleteResourcePolicyRequest' },
)

export const DeleteSiteRequestSchema = t.Object({}, { title: 'DeleteSiteRequest' })

export const DeregisterTransitGatewayRequestSchema = t.Object(
  {},
  { title: 'DeregisterTransitGatewayRequest' },
)

export const GlobalNetworkIdListSchema = t.Array(GlobalNetworkIdSchema)

export const MaxResultsSchema = t.Integer({ minimum: 1, maximum: 500 })

export const DescribeGlobalNetworksRequestSchema = t.Object(
  {},
  { title: 'DescribeGlobalNetworksRequest' },
)

export const DeviceIdListSchema = t.Array(DeviceIdSchema)

export const DisassociateConnectPeerRequestSchema = t.Object(
  {},
  { title: 'DisassociateConnectPeerRequest' },
)

export const DisassociateCustomerGatewayRequestSchema = t.Object(
  {},
  { title: 'DisassociateCustomerGatewayRequest' },
)

export const DisassociateLinkRequestSchema = t.Object({}, { title: 'DisassociateLinkRequest' })

export const DisassociateTransitGatewayConnectPeerRequestSchema = t.Object(
  {},
  { title: 'DisassociateTransitGatewayConnectPeerRequest' },
)

export const ExecuteCoreNetworkChangeSetRequestSchema = t.Object(
  {},
  { title: 'ExecuteCoreNetworkChangeSetRequest' },
)

export const FilterMapSchema = t.Record(t.String(), FilterValuesSchema)

export const FilterNameSchema = t.String({ pattern: '^[0-9a-zA-Z\\.-]*$', maxLength: 128 })

export const GetConnectAttachmentRequestSchema = t.Object(
  {},
  { title: 'GetConnectAttachmentRequest' },
)

export const GetConnectPeerAssociationsRequestSchema = t.Object(
  {},
  { title: 'GetConnectPeerAssociationsRequest' },
)

export const GetConnectPeerRequestSchema = t.Object({}, { title: 'GetConnectPeerRequest' })

export const GetConnectionsRequestSchema = t.Object({}, { title: 'GetConnectionsRequest' })

export const GetCoreNetworkChangeEventsRequestSchema = t.Object(
  {},
  { title: 'GetCoreNetworkChangeEventsRequest' },
)

export const GetCoreNetworkChangeSetRequestSchema = t.Object(
  {},
  { title: 'GetCoreNetworkChangeSetRequest' },
)

export const GetCoreNetworkPolicyRequestSchema = t.Object(
  {},
  { title: 'GetCoreNetworkPolicyRequest' },
)

export const GetCoreNetworkRequestSchema = t.Object({}, { title: 'GetCoreNetworkRequest' })

export const GetCustomerGatewayAssociationsRequestSchema = t.Object(
  {},
  { title: 'GetCustomerGatewayAssociationsRequest' },
)

export const GetDevicesRequestSchema = t.Object({}, { title: 'GetDevicesRequest' })

export const GetLinkAssociationsRequestSchema = t.Object(
  {},
  { title: 'GetLinkAssociationsRequest' },
)

export const LinkIdListSchema = t.Array(LinkIdSchema)

export const GetLinksRequestSchema = t.Object({}, { title: 'GetLinksRequest' })

export const GetNetworkResourceCountsRequestSchema = t.Object(
  {},
  { title: 'GetNetworkResourceCountsRequest' },
)

export const GetNetworkResourceRelationshipsRequestSchema = t.Object(
  {},
  { title: 'GetNetworkResourceRelationshipsRequest' },
)

export const GetNetworkResourcesRequestSchema = t.Object(
  {},
  { title: 'GetNetworkResourcesRequest' },
)

export const RouteTableIdentifierSchema = t.Object(
  {
    TransitGatewayRouteTableArn: t.Optional(
      t.Intersect([TransitGatewayRouteTableArnSchema, t.Unknown()]),
    ),
    CoreNetworkSegmentEdge: t.Optional(
      t.Intersect([CoreNetworkSegmentEdgeIdentifierSchema, t.Unknown()]),
    ),
  },
  { description: 'Describes a route table.' },
)

export const RouteStateListSchema = t.Array(RouteStateSchema)

export const RouteTypeListSchema = t.Array(RouteTypeSchema)

export const GetNetworkRoutesRequestSchema = t.Object(
  {
    RouteTableIdentifier: t.Intersect([RouteTableIdentifierSchema, t.Unknown()]),
    ExactCidrMatches: t.Optional(t.Intersect([ConstrainedStringListSchema, t.Unknown()])),
    LongestPrefixMatches: t.Optional(t.Intersect([ConstrainedStringListSchema, t.Unknown()])),
    SubnetOfMatches: t.Optional(t.Intersect([ConstrainedStringListSchema, t.Unknown()])),
    SupernetOfMatches: t.Optional(t.Intersect([ConstrainedStringListSchema, t.Unknown()])),
    PrefixListIds: t.Optional(t.Intersect([ConstrainedStringListSchema, t.Unknown()])),
    States: t.Optional(t.Intersect([RouteStateListSchema, t.Unknown()])),
    Types: t.Optional(t.Intersect([RouteTypeListSchema, t.Unknown()])),
    DestinationFilters: t.Optional(t.Intersect([FilterMapSchema, t.Unknown()])),
  },
  { title: 'GetNetworkRoutesRequest' },
)

export const GetNetworkTelemetryRequestSchema = t.Object(
  {},
  { title: 'GetNetworkTelemetryRequest' },
)

export const GetResourcePolicyRequestSchema = t.Object({}, { title: 'GetResourcePolicyRequest' })

export const GetRouteAnalysisRequestSchema = t.Object({}, { title: 'GetRouteAnalysisRequest' })

export const GetSiteToSiteVpnAttachmentRequestSchema = t.Object(
  {},
  { title: 'GetSiteToSiteVpnAttachmentRequest' },
)

export const SiteIdListSchema = t.Array(SiteIdSchema)

export const GetSitesRequestSchema = t.Object({}, { title: 'GetSitesRequest' })

export const TransitGatewayConnectPeerArnListSchema = t.Array(TransitGatewayConnectPeerArnSchema)

export const GetTransitGatewayConnectPeerAssociationsRequestSchema = t.Object(
  {},
  { title: 'GetTransitGatewayConnectPeerAssociationsRequest' },
)

export const GetTransitGatewayPeeringRequestSchema = t.Object(
  {},
  { title: 'GetTransitGatewayPeeringRequest' },
)

export const TransitGatewayArnListSchema = t.Array(TransitGatewayArnSchema)

export const GetTransitGatewayRegistrationsRequestSchema = t.Object(
  {},
  { title: 'GetTransitGatewayRegistrationsRequest' },
)

export const GetTransitGatewayRouteTableAttachmentRequestSchema = t.Object(
  {},
  { title: 'GetTransitGatewayRouteTableAttachmentRequest' },
)

export const GetVpcAttachmentRequestSchema = t.Object({}, { title: 'GetVpcAttachmentRequest' })

export const ListAttachmentsRequestSchema = t.Object({}, { title: 'ListAttachmentsRequest' })

export const ListConnectPeersRequestSchema = t.Object({}, { title: 'ListConnectPeersRequest' })

export const ListCoreNetworkPolicyVersionsRequestSchema = t.Object(
  {},
  { title: 'ListCoreNetworkPolicyVersionsRequest' },
)

export const ListCoreNetworksRequestSchema = t.Object({}, { title: 'ListCoreNetworksRequest' })

export const ListOrganizationServiceAccessStatusRequestSchema = t.Object(
  {},
  { title: 'ListOrganizationServiceAccessStatusRequest' },
)

export const ListPeeringsRequestSchema = t.Object({}, { title: 'ListPeeringsRequest' })

export const ListTagsForResourceRequestSchema = t.Object(
  {},
  { title: 'ListTagsForResourceRequest' },
)

export const PutCoreNetworkPolicyRequestSchema = t.Object(
  {
    PolicyDocument: t.Intersect([CoreNetworkPolicyDocumentSchema, t.Unknown()]),
    Description: t.Optional(t.Intersect([ConstrainedStringSchema, t.Unknown()])),
    LatestVersionId: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    ClientToken: t.Optional(t.Intersect([ClientTokenSchema, t.Unknown()])),
  },
  { title: 'PutCoreNetworkPolicyRequest' },
)

export const PutResourcePolicyRequestSchema = t.Object(
  { PolicyDocument: t.Intersect([ResourcePolicyDocumentSchema, t.Unknown()]) },
  { title: 'PutResourcePolicyRequest' },
)

export const ReasonContextKeySchema = t.String({
  pattern: '[\\s\\S]*',
  minLength: 0,
  maxLength: 10000000,
})

export const RegisterTransitGatewayRequestSchema = t.Object(
  { TransitGatewayArn: t.Intersect([TransitGatewayArnSchema, t.Unknown()]) },
  { title: 'RegisterTransitGatewayRequest' },
)

export const RejectAttachmentRequestSchema = t.Object({}, { title: 'RejectAttachmentRequest' })

export const RestoreCoreNetworkPolicyVersionRequestSchema = t.Object(
  {},
  { title: 'RestoreCoreNetworkPolicyVersionRequest' },
)

export const RouteAnalysisEndpointOptionsSpecificationSchema = t.Object(
  {
    TransitGatewayAttachmentArn: t.Optional(
      t.Intersect([TransitGatewayAttachmentArnSchema, t.Unknown()]),
    ),
    IpAddress: t.Optional(t.Intersect([IPAddressSchema, t.Unknown()])),
  },
  { description: 'Describes a source or a destination.' },
)

export const StartOrganizationServiceAccessUpdateRequestSchema = t.Object(
  { Action: t.Intersect([ActionSchema, t.Unknown()]) },
  { title: 'StartOrganizationServiceAccessUpdateRequest' },
)

export const StartRouteAnalysisRequestSchema = t.Object(
  {
    Source: t.Intersect([RouteAnalysisEndpointOptionsSpecificationSchema, t.Unknown()]),
    Destination: t.Intersect([RouteAnalysisEndpointOptionsSpecificationSchema, t.Unknown()]),
    IncludeReturnPath: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    UseMiddleboxes: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  { title: 'StartRouteAnalysisRequest' },
)

export const TagKeyListSchema = t.Array(TagKeySchema)

export const TagResourceRequestSchema = t.Object(
  { Tags: t.Intersect([TagListSchema, t.Unknown()]) },
  { title: 'TagResourceRequest' },
)

export const UntagResourceRequestSchema = t.Object({}, { title: 'UntagResourceRequest' })

export const UpdateConnectionRequestSchema = t.Object(
  {
    LinkId: t.Optional(t.Intersect([LinkIdSchema, t.Unknown()])),
    ConnectedLinkId: t.Optional(t.Intersect([LinkIdSchema, t.Unknown()])),
    Description: t.Optional(t.Intersect([ConstrainedStringSchema, t.Unknown()])),
  },
  { title: 'UpdateConnectionRequest' },
)

export const UpdateCoreNetworkRequestSchema = t.Object(
  { Description: t.Optional(t.Intersect([ConstrainedStringSchema, t.Unknown()])) },
  { title: 'UpdateCoreNetworkRequest' },
)

export const UpdateDeviceRequestSchema = t.Object(
  {
    AWSLocation: t.Optional(t.Intersect([AWSLocationSchema, t.Unknown()])),
    Description: t.Optional(t.Intersect([ConstrainedStringSchema, t.Unknown()])),
    Type: t.Optional(t.Intersect([ConstrainedStringSchema, t.Unknown()])),
    Vendor: t.Optional(t.Intersect([ConstrainedStringSchema, t.Unknown()])),
    Model: t.Optional(t.Intersect([ConstrainedStringSchema, t.Unknown()])),
    SerialNumber: t.Optional(t.Intersect([ConstrainedStringSchema, t.Unknown()])),
    Location: t.Optional(LocationSchema),
    SiteId: t.Optional(t.Intersect([SiteIdSchema, t.Unknown()])),
  },
  { title: 'UpdateDeviceRequest' },
)

export const UpdateGlobalNetworkRequestSchema = t.Object(
  { Description: t.Optional(t.Intersect([ConstrainedStringSchema, t.Unknown()])) },
  { title: 'UpdateGlobalNetworkRequest' },
)

export const UpdateLinkRequestSchema = t.Object(
  {
    Description: t.Optional(t.Intersect([ConstrainedStringSchema, t.Unknown()])),
    Type: t.Optional(t.Intersect([ConstrainedStringSchema, t.Unknown()])),
    Bandwidth: t.Optional(t.Intersect([BandwidthSchema, t.Unknown()])),
    Provider: t.Optional(t.Intersect([ConstrainedStringSchema, t.Unknown()])),
  },
  { title: 'UpdateLinkRequest' },
)

export const UpdateNetworkResourceMetadataRequestSchema = t.Object(
  { Metadata: t.Intersect([NetworkResourceMetadataMapSchema, t.Unknown()]) },
  { title: 'UpdateNetworkResourceMetadataRequest' },
)

export const UpdateSiteRequestSchema = t.Object(
  {
    Description: t.Optional(t.Intersect([ConstrainedStringSchema, t.Unknown()])),
    Location: t.Optional(t.Intersect([LocationSchema, t.Unknown()])),
  },
  { title: 'UpdateSiteRequest' },
)

export const UpdateVpcAttachmentRequestSchema = t.Object(
  {
    AddSubnetArns: t.Optional(t.Intersect([SubnetArnListSchema, t.Unknown()])),
    RemoveSubnetArns: t.Optional(t.Intersect([SubnetArnListSchema, t.Unknown()])),
    Options: t.Optional(t.Intersect([VpcOptionsSchema, t.Unknown()])),
  },
  { title: 'UpdateVpcAttachmentRequest' },
)
