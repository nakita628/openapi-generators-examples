import { t } from 'elysia'

export const DirectConnectGatewayIdSchema = t.String()

export const OwnerAccountSchema = t.String()

export const DirectConnectGatewayAssociationStateSchema = t.UnionEnum(
  ['associating', 'associated', 'disassociating', 'disassociated', 'updating'],
  { default: undefined },
)

export const StateChangeErrorSchema = t.String()

export const GatewayIdentifierSchema = t.String()

export const GatewayTypeSchema = t.UnionEnum(['virtualPrivateGateway', 'transitGateway'], {
  default: undefined,
})

export const RegionSchema = t.String()

export const AssociatedGatewaySchema = t.Object(
  {
    id: t.Optional(t.Intersect([GatewayIdentifierSchema, t.Unknown()])),
    type: t.Optional(t.Intersect([GatewayTypeSchema, t.Unknown()])),
    ownerAccount: t.Optional(t.Intersect([OwnerAccountSchema, t.Unknown()])),
    region: t.Optional(t.Intersect([RegionSchema, t.Unknown()])),
  },
  { description: 'Information about the associated gateway.' },
)

export const DirectConnectGatewayAssociationIdSchema = t.String()

export const CIDRSchema = t.String()

export const RouteFilterPrefixSchema = t.Object(
  { cidr: t.Optional(t.Intersect([CIDRSchema, t.Unknown()])) },
  {
    description:
      'Information about a route filter prefix that a customer can advertise through Border Gateway Protocol (BGP) over a public virtual interface.',
  },
)

export const RouteFilterPrefixListSchema = t.Array(RouteFilterPrefixSchema)

export const VirtualGatewayIdSchema = t.String()

export const VirtualGatewayRegionSchema = t.String({ deprecated: true })

export const DirectConnectGatewayAssociationSchema = t.Object(
  {
    directConnectGatewayId: t.Optional(t.Intersect([DirectConnectGatewayIdSchema, t.Unknown()])),
    directConnectGatewayOwnerAccount: t.Optional(t.Intersect([OwnerAccountSchema, t.Unknown()])),
    associationState: t.Optional(
      t.Intersect([DirectConnectGatewayAssociationStateSchema, t.Unknown()]),
    ),
    stateChangeError: t.Optional(t.Intersect([StateChangeErrorSchema, t.Unknown()])),
    associatedGateway: t.Optional(t.Intersect([AssociatedGatewaySchema, t.Unknown()])),
    associationId: t.Optional(t.Intersect([DirectConnectGatewayAssociationIdSchema, t.Unknown()])),
    allowedPrefixesToDirectConnectGateway: t.Optional(
      t.Intersect([RouteFilterPrefixListSchema, t.Unknown()]),
    ),
    virtualGatewayId: t.Optional(t.Intersect([VirtualGatewayIdSchema, t.Unknown()])),
    virtualGatewayRegion: t.Optional(t.Intersect([VirtualGatewayRegionSchema, t.Unknown()])),
    virtualGatewayOwnerAccount: t.Optional(t.Intersect([OwnerAccountSchema, t.Unknown()])),
  },
  {
    description:
      'Information about an association between a Direct Connect gateway and a virtual private gateway or transit gateway.',
  },
)

export const AcceptDirectConnectGatewayAssociationProposalResultSchema = t.Object({
  directConnectGatewayAssociation: t.Optional(DirectConnectGatewayAssociationSchema),
})

export const DirectConnectGatewayAssociationProposalIdSchema = t.String()

export const AcceptDirectConnectGatewayAssociationProposalRequestSchema = t.Object(
  {
    directConnectGatewayId: t.Intersect([DirectConnectGatewayIdSchema, t.Unknown()]),
    proposalId: t.Intersect([DirectConnectGatewayAssociationProposalIdSchema, t.Unknown()]),
    associatedGatewayOwnerAccount: t.Intersect([OwnerAccountSchema, t.Unknown()]),
    overrideAllowedPrefixesToDirectConnectGateway: t.Optional(
      t.Intersect([RouteFilterPrefixListSchema, t.Unknown()]),
    ),
  },
  { title: 'AcceptDirectConnectGatewayAssociationProposalRequest' },
)

export const DirectConnectServerExceptionSchema = t.Unknown()

export const DirectConnectClientExceptionSchema = t.Unknown()

export const ConnectionIdSchema = t.String()

export const ConnectionNameSchema = t.String()

export const ConnectionStateSchema = t.UnionEnum(
  [
    'ordering',
    'requested',
    'pending',
    'available',
    'down',
    'deleting',
    'deleted',
    'rejected',
    'unknown',
  ],
  { default: undefined },
)

export const LocationCodeSchema = t.String()

export const BandwidthSchema = t.String()

export const VLANSchema = t.Integer({ maximum: 9007199254740991 })

export const PartnerNameSchema = t.String()

export const LoaIssueTimeSchema = t.Date()

export const LagIdSchema = t.String()

export const AwsDeviceSchema = t.String({ deprecated: true })

export const JumboFrameCapableSchema = t.Boolean()

export const AwsDeviceV2Schema = t.String()

export const AwsLogicalDeviceIdSchema = t.String()

export const HasLogicalRedundancySchema = t.UnionEnum(['unknown', 'yes', 'no'], {
  default: undefined,
})

export const TagKeySchema = t.String({
  pattern: '^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*)$',
  minLength: 1,
  maxLength: 128,
})

export const TagValueSchema = t.String({
  pattern: '^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*)$',
  minLength: 0,
  maxLength: 256,
})

export const TagSchema = t.Object(
  {
    key: t.Intersect([TagKeySchema, t.Unknown()]),
    value: t.Optional(t.Intersect([TagValueSchema, t.Unknown()])),
  },
  { description: 'Information about a tag.' },
)

export const TagListSchema = t.Array(TagSchema, { minItems: 1 })

export const ProviderNameSchema = t.String()

export const MacSecCapableSchema = t.Boolean()

export const PortEncryptionStatusSchema = t.String()

export const EncryptionModeSchema = t.String()

export const SecretARNSchema = t.String()

export const CknSchema = t.String()

export const StateSchema = t.String()

export const StartOnDateSchema = t.String()

export const MacSecKeySchema = t.Object(
  {
    secretARN: t.Optional(t.Intersect([SecretARNSchema, t.Unknown()])),
    ckn: t.Optional(t.Intersect([CknSchema, t.Unknown()])),
    state: t.Optional(t.Intersect([StateSchema, t.Unknown()])),
    startOn: t.Optional(t.Intersect([StartOnDateSchema, t.Unknown()])),
  },
  { description: 'Information about the MAC Security (MACsec) secret key.' },
)

export const MacSecKeyListSchema = t.Array(MacSecKeySchema)

export const ConnectionSchema = t.Object(
  {
    ownerAccount: t.Optional(t.Intersect([OwnerAccountSchema, t.Unknown()])),
    connectionId: t.Optional(t.Intersect([ConnectionIdSchema, t.Unknown()])),
    connectionName: t.Optional(t.Intersect([ConnectionNameSchema, t.Unknown()])),
    connectionState: t.Optional(t.Intersect([ConnectionStateSchema, t.Unknown()])),
    region: t.Optional(t.Intersect([RegionSchema, t.Unknown()])),
    location: t.Optional(t.Intersect([LocationCodeSchema, t.Unknown()])),
    bandwidth: t.Optional(t.Intersect([BandwidthSchema, t.Unknown()])),
    vlan: t.Optional(t.Intersect([VLANSchema, t.Unknown()])),
    partnerName: t.Optional(t.Intersect([PartnerNameSchema, t.Unknown()])),
    loaIssueTime: t.Optional(t.Intersect([LoaIssueTimeSchema, t.Unknown()])),
    lagId: t.Optional(t.Intersect([LagIdSchema, t.Unknown()])),
    awsDevice: t.Optional(t.Intersect([AwsDeviceSchema, t.Unknown()])),
    jumboFrameCapable: t.Optional(t.Intersect([JumboFrameCapableSchema, t.Unknown()])),
    awsDeviceV2: t.Optional(t.Intersect([AwsDeviceV2Schema, t.Unknown()])),
    awsLogicalDeviceId: t.Optional(t.Intersect([AwsLogicalDeviceIdSchema, t.Unknown()])),
    hasLogicalRedundancy: t.Optional(t.Intersect([HasLogicalRedundancySchema, t.Unknown()])),
    tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
    providerName: t.Optional(t.Intersect([ProviderNameSchema, t.Unknown()])),
    macSecCapable: t.Optional(t.Intersect([MacSecCapableSchema, t.Unknown()])),
    portEncryptionStatus: t.Optional(t.Intersect([PortEncryptionStatusSchema, t.Unknown()])),
    encryptionMode: t.Optional(t.Intersect([EncryptionModeSchema, t.Unknown()])),
    macSecKeys: t.Optional(t.Intersect([MacSecKeyListSchema, t.Unknown()])),
  },
  { description: 'Information about an Direct Connect connection.' },
)

export const InterconnectIdSchema = t.String()

export const AllocateConnectionOnInterconnectRequestSchema = t.Object(
  {
    bandwidth: t.Intersect([BandwidthSchema, t.Unknown()]),
    connectionName: t.Intersect([ConnectionNameSchema, t.Unknown()]),
    ownerAccount: t.Intersect([OwnerAccountSchema, t.Unknown()]),
    interconnectId: t.Intersect([InterconnectIdSchema, t.Unknown()]),
    vlan: t.Intersect([VLANSchema, t.Unknown()]),
  },
  { title: 'AllocateConnectionOnInterconnectRequest' },
)

export const AllocateHostedConnectionRequestSchema = t.Object(
  {
    connectionId: t.Intersect([ConnectionIdSchema, t.Unknown()]),
    ownerAccount: t.Intersect([OwnerAccountSchema, t.Unknown()]),
    bandwidth: t.Intersect([BandwidthSchema, t.Unknown()]),
    connectionName: t.Intersect([ConnectionNameSchema, t.Unknown()]),
    vlan: t.Intersect([VLANSchema, t.Unknown()]),
    tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
  },
  { title: 'AllocateHostedConnectionRequest' },
)

export const DuplicateTagKeysExceptionSchema = t.Unknown()

export const TooManyTagsExceptionSchema = t.Unknown()

export const VirtualInterfaceIdSchema = t.String()

export const VirtualInterfaceTypeSchema = t.String()

export const VirtualInterfaceNameSchema = t.String()

export const ASNSchema = t.Integer({ maximum: 9007199254740991 })

export const LongAsnSchema = t.Integer({ maximum: 9007199254740991 })

export const BGPAuthKeySchema = t.String()

export const AmazonAddressSchema = t.String()

export const CustomerAddressSchema = t.String()

export const AddressFamilySchema = t.UnionEnum(['ipv4', 'ipv6'], { default: undefined })

export const VirtualInterfaceStateSchema = t.UnionEnum(
  [
    'confirming',
    'verifying',
    'pending',
    'available',
    'down',
    'deleting',
    'deleted',
    'rejected',
    'unknown',
  ],
  { default: undefined },
)

export const RouterConfigSchema = t.String()

export const MTUSchema = t.Integer({ maximum: 9007199254740991 })

export const BGPPeerIdSchema = t.String()

export const BGPPeerStateSchema = t.UnionEnum(
  ['verifying', 'pending', 'available', 'deleting', 'deleted'],
  { default: undefined },
)

export const BGPStatusSchema = t.UnionEnum(['up', 'down', 'unknown'], { default: undefined })

export const BGPPeerSchema = t.Object(
  {
    bgpPeerId: t.Optional(t.Intersect([BGPPeerIdSchema, t.Unknown()])),
    asn: t.Optional(t.Intersect([ASNSchema, t.Unknown()])),
    authKey: t.Optional(t.Intersect([BGPAuthKeySchema, t.Unknown()])),
    addressFamily: t.Optional(t.Intersect([AddressFamilySchema, t.Unknown()])),
    amazonAddress: t.Optional(t.Intersect([AmazonAddressSchema, t.Unknown()])),
    customerAddress: t.Optional(t.Intersect([CustomerAddressSchema, t.Unknown()])),
    bgpPeerState: t.Optional(t.Intersect([BGPPeerStateSchema, t.Unknown()])),
    bgpStatus: t.Optional(t.Intersect([BGPStatusSchema, t.Unknown()])),
    awsDeviceV2: t.Optional(t.Intersect([AwsDeviceV2Schema, t.Unknown()])),
    awsLogicalDeviceId: t.Optional(t.Intersect([AwsLogicalDeviceIdSchema, t.Unknown()])),
  },
  { description: 'Information about a BGP peer.' },
)

export const BGPPeerListSchema = t.Array(BGPPeerSchema)

export const SiteLinkEnabledSchema = t.Boolean()

export const VirtualInterfaceSchema = t.Object(
  {
    ownerAccount: t.Optional(t.Intersect([OwnerAccountSchema, t.Unknown()])),
    virtualInterfaceId: t.Optional(t.Intersect([VirtualInterfaceIdSchema, t.Unknown()])),
    location: t.Optional(t.Intersect([LocationCodeSchema, t.Unknown()])),
    connectionId: t.Optional(t.Intersect([ConnectionIdSchema, t.Unknown()])),
    virtualInterfaceType: t.Optional(t.Intersect([VirtualInterfaceTypeSchema, t.Unknown()])),
    virtualInterfaceName: t.Optional(t.Intersect([VirtualInterfaceNameSchema, t.Unknown()])),
    vlan: t.Optional(t.Intersect([VLANSchema, t.Unknown()])),
    asn: t.Optional(t.Intersect([ASNSchema, t.Unknown()])),
    amazonSideAsn: t.Optional(t.Intersect([LongAsnSchema, t.Unknown()])),
    authKey: t.Optional(t.Intersect([BGPAuthKeySchema, t.Unknown()])),
    amazonAddress: t.Optional(t.Intersect([AmazonAddressSchema, t.Unknown()])),
    customerAddress: t.Optional(t.Intersect([CustomerAddressSchema, t.Unknown()])),
    addressFamily: t.Optional(t.Intersect([AddressFamilySchema, t.Unknown()])),
    virtualInterfaceState: t.Optional(t.Intersect([VirtualInterfaceStateSchema, t.Unknown()])),
    customerRouterConfig: t.Optional(t.Intersect([RouterConfigSchema, t.Unknown()])),
    mtu: t.Optional(t.Intersect([MTUSchema, t.Unknown()])),
    jumboFrameCapable: t.Optional(t.Intersect([JumboFrameCapableSchema, t.Unknown()])),
    virtualGatewayId: t.Optional(t.Intersect([VirtualGatewayIdSchema, t.Unknown()])),
    directConnectGatewayId: t.Optional(t.Intersect([DirectConnectGatewayIdSchema, t.Unknown()])),
    routeFilterPrefixes: t.Optional(t.Intersect([RouteFilterPrefixListSchema, t.Unknown()])),
    bgpPeers: t.Optional(t.Intersect([BGPPeerListSchema, t.Unknown()])),
    region: t.Optional(t.Intersect([RegionSchema, t.Unknown()])),
    awsDeviceV2: t.Optional(t.Intersect([AwsDeviceV2Schema, t.Unknown()])),
    awsLogicalDeviceId: t.Optional(t.Intersect([AwsLogicalDeviceIdSchema, t.Unknown()])),
    tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
    siteLinkEnabled: t.Optional(t.Intersect([SiteLinkEnabledSchema, t.Unknown()])),
  },
  { description: 'Information about a virtual interface.' },
)

export const NewPrivateVirtualInterfaceAllocationSchema = t.Object(
  {
    virtualInterfaceName: t.Intersect([VirtualInterfaceNameSchema, t.Unknown()]),
    vlan: t.Intersect([VLANSchema, t.Unknown()]),
    asn: t.Intersect([ASNSchema, t.Unknown()]),
    mtu: t.Optional(t.Intersect([MTUSchema, t.Unknown()])),
    authKey: t.Optional(t.Intersect([BGPAuthKeySchema, t.Unknown()])),
    amazonAddress: t.Optional(t.Intersect([AmazonAddressSchema, t.Unknown()])),
    addressFamily: t.Optional(t.Intersect([AddressFamilySchema, t.Unknown()])),
    customerAddress: t.Optional(t.Intersect([CustomerAddressSchema, t.Unknown()])),
    tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
  },
  {
    description: 'Information about a private virtual interface to be provisioned on a connection.',
  },
)

export const AllocatePrivateVirtualInterfaceRequestSchema = t.Object(
  {
    connectionId: t.Intersect([ConnectionIdSchema, t.Unknown()]),
    ownerAccount: t.Intersect([OwnerAccountSchema, t.Unknown()]),
    newPrivateVirtualInterfaceAllocation: t.Intersect([
      NewPrivateVirtualInterfaceAllocationSchema,
      t.Unknown(),
    ]),
  },
  { title: 'AllocatePrivateVirtualInterfaceRequest' },
)

export const NewPublicVirtualInterfaceAllocationSchema = t.Object(
  {
    virtualInterfaceName: t.Intersect([VirtualInterfaceNameSchema, t.Unknown()]),
    vlan: t.Intersect([VLANSchema, t.Unknown()]),
    asn: t.Intersect([ASNSchema, t.Unknown()]),
    authKey: t.Optional(t.Intersect([BGPAuthKeySchema, t.Unknown()])),
    amazonAddress: t.Optional(t.Intersect([AmazonAddressSchema, t.Unknown()])),
    customerAddress: t.Optional(t.Intersect([CustomerAddressSchema, t.Unknown()])),
    addressFamily: t.Optional(t.Intersect([AddressFamilySchema, t.Unknown()])),
    routeFilterPrefixes: t.Optional(t.Intersect([RouteFilterPrefixListSchema, t.Unknown()])),
    tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
  },
  {
    description: 'Information about a public virtual interface to be provisioned on a connection.',
  },
)

export const AllocatePublicVirtualInterfaceRequestSchema = t.Object(
  {
    connectionId: t.Intersect([ConnectionIdSchema, t.Unknown()]),
    ownerAccount: t.Intersect([OwnerAccountSchema, t.Unknown()]),
    newPublicVirtualInterfaceAllocation: t.Intersect([
      NewPublicVirtualInterfaceAllocationSchema,
      t.Unknown(),
    ]),
  },
  { title: 'AllocatePublicVirtualInterfaceRequest' },
)

export const AllocateTransitVirtualInterfaceResultSchema = t.Object({
  virtualInterface: t.Optional(VirtualInterfaceSchema),
})

export const NewTransitVirtualInterfaceAllocationSchema = t.Object(
  {
    virtualInterfaceName: t.Optional(t.Intersect([VirtualInterfaceNameSchema, t.Unknown()])),
    vlan: t.Optional(t.Intersect([VLANSchema, t.Unknown()])),
    asn: t.Optional(t.Intersect([ASNSchema, t.Unknown()])),
    mtu: t.Optional(t.Intersect([MTUSchema, t.Unknown()])),
    authKey: t.Optional(t.Intersect([BGPAuthKeySchema, t.Unknown()])),
    amazonAddress: t.Optional(t.Intersect([AmazonAddressSchema, t.Unknown()])),
    customerAddress: t.Optional(t.Intersect([CustomerAddressSchema, t.Unknown()])),
    addressFamily: t.Optional(t.Intersect([AddressFamilySchema, t.Unknown()])),
    tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
  },
  {
    description: 'Information about a transit virtual interface to be provisioned on a connection.',
  },
)

export const AllocateTransitVirtualInterfaceRequestSchema = t.Object(
  {
    connectionId: t.Intersect([ConnectionIdSchema, t.Unknown()]),
    ownerAccount: t.Intersect([OwnerAccountSchema, t.Unknown()]),
    newTransitVirtualInterfaceAllocation: t.Intersect([
      NewTransitVirtualInterfaceAllocationSchema,
      t.Unknown(),
    ]),
  },
  { title: 'AllocateTransitVirtualInterfaceRequest' },
)

export const AssociateConnectionWithLagRequestSchema = t.Object(
  {
    connectionId: t.Intersect([ConnectionIdSchema, t.Unknown()]),
    lagId: t.Intersect([LagIdSchema, t.Unknown()]),
  },
  { title: 'AssociateConnectionWithLagRequest' },
)

export const AssociateHostedConnectionRequestSchema = t.Object(
  {
    connectionId: t.Intersect([ConnectionIdSchema, t.Unknown()]),
    parentConnectionId: t.Intersect([ConnectionIdSchema, t.Unknown()]),
  },
  { title: 'AssociateHostedConnectionRequest' },
)

export const AssociateMacSecKeyResponseSchema = t.Object({
  connectionId: t.Optional(t.Intersect([ConnectionIdSchema, t.Unknown()])),
  macSecKeys: t.Optional(t.Intersect([MacSecKeyListSchema, t.Unknown()])),
})

export const CakSchema = t.String()

export const AssociateMacSecKeyRequestSchema = t.Object(
  {
    connectionId: t.Intersect([ConnectionIdSchema, t.Unknown()]),
    secretARN: t.Optional(t.Intersect([SecretARNSchema, t.Unknown()])),
    ckn: t.Optional(t.Intersect([CknSchema, t.Unknown()])),
    cak: t.Optional(t.Intersect([CakSchema, t.Unknown()])),
  },
  { title: 'AssociateMacSecKeyRequest' },
)

export const AssociateVirtualInterfaceRequestSchema = t.Object(
  {
    virtualInterfaceId: t.Intersect([VirtualInterfaceIdSchema, t.Unknown()]),
    connectionId: t.Intersect([ConnectionIdSchema, t.Unknown()]),
  },
  { title: 'AssociateVirtualInterfaceRequest' },
)

export const ConfirmConnectionResponseSchema = t.Object({
  connectionState: t.Optional(t.Intersect([ConnectionStateSchema, t.Unknown()])),
})

export const ConfirmConnectionRequestSchema = t.Object(
  { connectionId: t.Intersect([ConnectionIdSchema, t.Unknown()]) },
  { title: 'ConfirmConnectionRequest' },
)

export const StatusSchema = t.String({ maxLength: 30 })

export const ConfirmCustomerAgreementResponseSchema = t.Object({
  status: t.Optional(t.Intersect([StatusSchema, t.Unknown()])),
})

export const AgreementNameSchema = t.String({ maxLength: 100 })

export const ConfirmCustomerAgreementRequestSchema = t.Object(
  { agreementName: t.Optional(t.Intersect([AgreementNameSchema, t.Unknown()])) },
  { title: 'ConfirmCustomerAgreementRequest' },
)

export const ConfirmPrivateVirtualInterfaceResponseSchema = t.Object({
  virtualInterfaceState: t.Optional(t.Intersect([VirtualInterfaceStateSchema, t.Unknown()])),
})

export const ConfirmPrivateVirtualInterfaceRequestSchema = t.Object(
  {
    virtualInterfaceId: t.Intersect([VirtualInterfaceIdSchema, t.Unknown()]),
    virtualGatewayId: t.Optional(t.Intersect([VirtualGatewayIdSchema, t.Unknown()])),
    directConnectGatewayId: t.Optional(t.Intersect([DirectConnectGatewayIdSchema, t.Unknown()])),
  },
  { title: 'ConfirmPrivateVirtualInterfaceRequest' },
)

export const ConfirmPublicVirtualInterfaceResponseSchema = t.Object({
  virtualInterfaceState: t.Optional(t.Intersect([VirtualInterfaceStateSchema, t.Unknown()])),
})

export const ConfirmPublicVirtualInterfaceRequestSchema = t.Object(
  { virtualInterfaceId: t.Intersect([VirtualInterfaceIdSchema, t.Unknown()]) },
  { title: 'ConfirmPublicVirtualInterfaceRequest' },
)

export const ConfirmTransitVirtualInterfaceResponseSchema = t.Object({
  virtualInterfaceState: t.Optional(t.Intersect([VirtualInterfaceStateSchema, t.Unknown()])),
})

export const ConfirmTransitVirtualInterfaceRequestSchema = t.Object(
  {
    virtualInterfaceId: t.Intersect([VirtualInterfaceIdSchema, t.Unknown()]),
    directConnectGatewayId: t.Intersect([DirectConnectGatewayIdSchema, t.Unknown()]),
  },
  { title: 'ConfirmTransitVirtualInterfaceRequest' },
)

export const CreateBGPPeerResponseSchema = t.Object({
  virtualInterface: t.Optional(t.Intersect([VirtualInterfaceSchema, t.Unknown()])),
})

export const NewBGPPeerSchema = t.Object(
  {
    asn: t.Optional(t.Intersect([ASNSchema, t.Unknown()])),
    authKey: t.Optional(t.Intersect([BGPAuthKeySchema, t.Unknown()])),
    addressFamily: t.Optional(t.Intersect([AddressFamilySchema, t.Unknown()])),
    amazonAddress: t.Optional(t.Intersect([AmazonAddressSchema, t.Unknown()])),
    customerAddress: t.Optional(t.Intersect([CustomerAddressSchema, t.Unknown()])),
  },
  { description: 'Information about a new BGP peer.' },
)

export const CreateBGPPeerRequestSchema = t.Object(
  {
    virtualInterfaceId: t.Optional(t.Intersect([VirtualInterfaceIdSchema, t.Unknown()])),
    newBGPPeer: t.Optional(t.Intersect([NewBGPPeerSchema, t.Unknown()])),
  },
  { title: 'CreateBGPPeerRequest' },
)

export const RequestMACSecSchema = t.Boolean()

export const CreateConnectionRequestSchema = t.Object(
  {
    location: t.Intersect([LocationCodeSchema, t.Unknown()]),
    bandwidth: t.Intersect([BandwidthSchema, t.Unknown()]),
    connectionName: t.Intersect([ConnectionNameSchema, t.Unknown()]),
    lagId: t.Optional(t.Intersect([LagIdSchema, t.Unknown()])),
    tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
    providerName: t.Optional(t.Intersect([ProviderNameSchema, t.Unknown()])),
    requestMACSec: t.Optional(t.Intersect([RequestMACSecSchema, t.Unknown()])),
  },
  { title: 'CreateConnectionRequest' },
)

export const DirectConnectGatewayNameSchema = t.String()

export const DirectConnectGatewayStateSchema = t.UnionEnum(
  ['pending', 'available', 'deleting', 'deleted'],
  { default: undefined },
)

export const DirectConnectGatewaySchema = t.Object(
  {
    directConnectGatewayId: t.Optional(t.Intersect([DirectConnectGatewayIdSchema, t.Unknown()])),
    directConnectGatewayName: t.Optional(
      t.Intersect([DirectConnectGatewayNameSchema, t.Unknown()]),
    ),
    amazonSideAsn: t.Optional(t.Intersect([LongAsnSchema, t.Unknown()])),
    ownerAccount: t.Optional(t.Intersect([OwnerAccountSchema, t.Unknown()])),
    directConnectGatewayState: t.Optional(
      t.Intersect([DirectConnectGatewayStateSchema, t.Unknown()]),
    ),
    stateChangeError: t.Optional(t.Intersect([StateChangeErrorSchema, t.Unknown()])),
  },
  {
    description:
      'Information about a Direct Connect gateway, which enables you to connect virtual interfaces and virtual private gateway or transit gateways.',
  },
)

export const CreateDirectConnectGatewayResultSchema = t.Object({
  directConnectGateway: t.Optional(t.Intersect([DirectConnectGatewaySchema, t.Unknown()])),
})

export const CreateDirectConnectGatewayRequestSchema = t.Object(
  {
    directConnectGatewayName: t.Intersect([DirectConnectGatewayNameSchema, t.Unknown()]),
    amazonSideAsn: t.Optional(t.Intersect([LongAsnSchema, t.Unknown()])),
  },
  { title: 'CreateDirectConnectGatewayRequest' },
)

export const CreateDirectConnectGatewayAssociationResultSchema = t.Object({
  directConnectGatewayAssociation: t.Optional(
    t.Intersect([DirectConnectGatewayAssociationSchema, t.Unknown()]),
  ),
})

export const GatewayIdToAssociateSchema = t.String()

export const CreateDirectConnectGatewayAssociationRequestSchema = t.Object(
  {
    directConnectGatewayId: t.Intersect([DirectConnectGatewayIdSchema, t.Unknown()]),
    gatewayId: t.Optional(t.Intersect([GatewayIdToAssociateSchema, t.Unknown()])),
    addAllowedPrefixesToDirectConnectGateway: t.Optional(
      t.Intersect([RouteFilterPrefixListSchema, t.Unknown()]),
    ),
    virtualGatewayId: t.Optional(t.Intersect([VirtualGatewayIdSchema, t.Unknown()])),
  },
  { title: 'CreateDirectConnectGatewayAssociationRequest' },
)

export const DirectConnectGatewayAssociationProposalStateSchema = t.UnionEnum(
  ['requested', 'accepted', 'deleted'],
  { default: undefined },
)

export const DirectConnectGatewayAssociationProposalSchema = t.Object(
  {
    proposalId: t.Optional(
      t.Intersect([DirectConnectGatewayAssociationProposalIdSchema, t.Unknown()]),
    ),
    directConnectGatewayId: t.Optional(t.Intersect([DirectConnectGatewayIdSchema, t.Unknown()])),
    directConnectGatewayOwnerAccount: t.Optional(t.Intersect([OwnerAccountSchema, t.Unknown()])),
    proposalState: t.Optional(
      t.Intersect([DirectConnectGatewayAssociationProposalStateSchema, t.Unknown()]),
    ),
    associatedGateway: t.Optional(t.Intersect([AssociatedGatewaySchema, t.Unknown()])),
    existingAllowedPrefixesToDirectConnectGateway: t.Optional(
      t.Intersect([RouteFilterPrefixListSchema, t.Unknown()]),
    ),
    requestedAllowedPrefixesToDirectConnectGateway: t.Optional(
      t.Intersect([RouteFilterPrefixListSchema, t.Unknown()]),
    ),
  },
  {
    description:
      'Information about the proposal request to attach a virtual private gateway to a Direct Connect gateway. ',
  },
)

export const CreateDirectConnectGatewayAssociationProposalResultSchema = t.Object({
  directConnectGatewayAssociationProposal: t.Optional(
    t.Intersect([DirectConnectGatewayAssociationProposalSchema, t.Unknown()]),
  ),
})

export const CreateDirectConnectGatewayAssociationProposalRequestSchema = t.Object(
  {
    directConnectGatewayId: t.Intersect([DirectConnectGatewayIdSchema, t.Unknown()]),
    directConnectGatewayOwnerAccount: t.Intersect([OwnerAccountSchema, t.Unknown()]),
    gatewayId: t.Intersect([GatewayIdToAssociateSchema, t.Unknown()]),
    addAllowedPrefixesToDirectConnectGateway: t.Optional(
      t.Intersect([RouteFilterPrefixListSchema, t.Unknown()]),
    ),
    removeAllowedPrefixesToDirectConnectGateway: t.Optional(
      t.Intersect([RouteFilterPrefixListSchema, t.Unknown()]),
    ),
  },
  { title: 'CreateDirectConnectGatewayAssociationProposalRequest' },
)

export const InterconnectNameSchema = t.String()

export const InterconnectStateSchema = t.UnionEnum(
  ['requested', 'pending', 'available', 'down', 'deleting', 'deleted', 'unknown'],
  { default: undefined },
)

export const InterconnectSchema = t.Object(
  {
    interconnectId: t.Optional(t.Intersect([InterconnectIdSchema, t.Unknown()])),
    interconnectName: t.Optional(t.Intersect([InterconnectNameSchema, t.Unknown()])),
    interconnectState: t.Optional(t.Intersect([InterconnectStateSchema, t.Unknown()])),
    region: t.Optional(t.Intersect([RegionSchema, t.Unknown()])),
    location: t.Optional(t.Intersect([LocationCodeSchema, t.Unknown()])),
    bandwidth: t.Optional(t.Intersect([BandwidthSchema, t.Unknown()])),
    loaIssueTime: t.Optional(t.Intersect([LoaIssueTimeSchema, t.Unknown()])),
    lagId: t.Optional(t.Intersect([LagIdSchema, t.Unknown()])),
    awsDevice: t.Optional(t.Intersect([AwsDeviceSchema, t.Unknown()])),
    jumboFrameCapable: t.Optional(t.Intersect([JumboFrameCapableSchema, t.Unknown()])),
    awsDeviceV2: t.Optional(t.Intersect([AwsDeviceV2Schema, t.Unknown()])),
    awsLogicalDeviceId: t.Optional(t.Intersect([AwsLogicalDeviceIdSchema, t.Unknown()])),
    hasLogicalRedundancy: t.Optional(t.Intersect([HasLogicalRedundancySchema, t.Unknown()])),
    tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
    providerName: t.Optional(t.Intersect([ProviderNameSchema, t.Unknown()])),
  },
  { description: 'Information about an interconnect.' },
)

export const CreateInterconnectRequestSchema = t.Object(
  {
    interconnectName: t.Intersect([InterconnectNameSchema, t.Unknown()]),
    bandwidth: t.Intersect([BandwidthSchema, t.Unknown()]),
    location: t.Intersect([LocationCodeSchema, t.Unknown()]),
    lagId: t.Optional(t.Intersect([LagIdSchema, t.Unknown()])),
    tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
    providerName: t.Optional(t.Intersect([ProviderNameSchema, t.Unknown()])),
  },
  { title: 'CreateInterconnectRequest' },
)

export const CountSchema = t.Integer({ maximum: 9007199254740991 })

export const LagNameSchema = t.String()

export const LagStateSchema = t.UnionEnum(
  ['requested', 'pending', 'available', 'down', 'deleting', 'deleted', 'unknown'],
  { default: undefined },
)

export const ConnectionListSchema = t.Array(ConnectionSchema)

export const BooleanFlagSchema = t.Boolean()

export const LagSchema = t.Object(
  {
    connectionsBandwidth: t.Optional(t.Intersect([BandwidthSchema, t.Unknown()])),
    numberOfConnections: t.Optional(t.Intersect([CountSchema, t.Unknown()])),
    lagId: t.Optional(t.Intersect([LagIdSchema, t.Unknown()])),
    ownerAccount: t.Optional(t.Intersect([OwnerAccountSchema, t.Unknown()])),
    lagName: t.Optional(t.Intersect([LagNameSchema, t.Unknown()])),
    lagState: t.Optional(t.Intersect([LagStateSchema, t.Unknown()])),
    location: t.Optional(t.Intersect([LocationCodeSchema, t.Unknown()])),
    region: t.Optional(t.Intersect([RegionSchema, t.Unknown()])),
    minimumLinks: t.Optional(t.Intersect([CountSchema, t.Unknown()])),
    awsDevice: t.Optional(t.Intersect([AwsDeviceSchema, t.Unknown()])),
    awsDeviceV2: t.Optional(t.Intersect([AwsDeviceV2Schema, t.Unknown()])),
    awsLogicalDeviceId: t.Optional(t.Intersect([AwsLogicalDeviceIdSchema, t.Unknown()])),
    connections: t.Optional(t.Intersect([ConnectionListSchema, t.Unknown()])),
    allowsHostedConnections: t.Optional(t.Intersect([BooleanFlagSchema, t.Unknown()])),
    jumboFrameCapable: t.Optional(t.Intersect([JumboFrameCapableSchema, t.Unknown()])),
    hasLogicalRedundancy: t.Optional(t.Intersect([HasLogicalRedundancySchema, t.Unknown()])),
    tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
    providerName: t.Optional(t.Intersect([ProviderNameSchema, t.Unknown()])),
    macSecCapable: t.Optional(t.Intersect([MacSecCapableSchema, t.Unknown()])),
    encryptionMode: t.Optional(t.Intersect([EncryptionModeSchema, t.Unknown()])),
    macSecKeys: t.Optional(t.Intersect([MacSecKeyListSchema, t.Unknown()])),
  },
  { description: 'Information about a link aggregation group (LAG).' },
)

export const CreateLagRequestSchema = t.Object(
  {
    numberOfConnections: t.Intersect([CountSchema, t.Unknown()]),
    location: t.Intersect([LocationCodeSchema, t.Unknown()]),
    connectionsBandwidth: t.Intersect([BandwidthSchema, t.Unknown()]),
    lagName: t.Intersect([LagNameSchema, t.Unknown()]),
    connectionId: t.Optional(t.Intersect([ConnectionIdSchema, t.Unknown()])),
    tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
    childConnectionTags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
    providerName: t.Optional(t.Intersect([ProviderNameSchema, t.Unknown()])),
    requestMACSec: t.Optional(t.Intersect([RequestMACSecSchema, t.Unknown()])),
  },
  { title: 'CreateLagRequest' },
)

export const EnableSiteLinkSchema = t.Boolean()

export const NewPrivateVirtualInterfaceSchema = t.Object(
  {
    virtualInterfaceName: t.Intersect([VirtualInterfaceNameSchema, t.Unknown()]),
    vlan: t.Intersect([VLANSchema, t.Unknown()]),
    asn: t.Intersect([ASNSchema, t.Unknown()]),
    mtu: t.Optional(t.Intersect([MTUSchema, t.Unknown()])),
    authKey: t.Optional(t.Intersect([BGPAuthKeySchema, t.Unknown()])),
    amazonAddress: t.Optional(t.Intersect([AmazonAddressSchema, t.Unknown()])),
    customerAddress: t.Optional(t.Intersect([CustomerAddressSchema, t.Unknown()])),
    addressFamily: t.Optional(t.Intersect([AddressFamilySchema, t.Unknown()])),
    virtualGatewayId: t.Optional(t.Intersect([VirtualGatewayIdSchema, t.Unknown()])),
    directConnectGatewayId: t.Optional(t.Intersect([DirectConnectGatewayIdSchema, t.Unknown()])),
    tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
    enableSiteLink: t.Optional(t.Intersect([EnableSiteLinkSchema, t.Unknown()])),
  },
  { description: 'Information about a private virtual interface.' },
)

export const CreatePrivateVirtualInterfaceRequestSchema = t.Object(
  {
    connectionId: t.Intersect([ConnectionIdSchema, t.Unknown()]),
    newPrivateVirtualInterface: t.Intersect([NewPrivateVirtualInterfaceSchema, t.Unknown()]),
  },
  { title: 'CreatePrivateVirtualInterfaceRequest' },
)

export const NewPublicVirtualInterfaceSchema = t.Object(
  {
    virtualInterfaceName: t.Intersect([VirtualInterfaceNameSchema, t.Unknown()]),
    vlan: t.Intersect([VLANSchema, t.Unknown()]),
    asn: t.Intersect([ASNSchema, t.Unknown()]),
    authKey: t.Optional(t.Intersect([BGPAuthKeySchema, t.Unknown()])),
    amazonAddress: t.Optional(t.Intersect([AmazonAddressSchema, t.Unknown()])),
    customerAddress: t.Optional(t.Intersect([CustomerAddressSchema, t.Unknown()])),
    addressFamily: t.Optional(t.Intersect([AddressFamilySchema, t.Unknown()])),
    routeFilterPrefixes: t.Optional(t.Intersect([RouteFilterPrefixListSchema, t.Unknown()])),
    tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
  },
  { description: 'Information about a public virtual interface.' },
)

export const CreatePublicVirtualInterfaceRequestSchema = t.Object(
  {
    connectionId: t.Intersect([ConnectionIdSchema, t.Unknown()]),
    newPublicVirtualInterface: t.Intersect([NewPublicVirtualInterfaceSchema, t.Unknown()]),
  },
  { title: 'CreatePublicVirtualInterfaceRequest' },
)

export const CreateTransitVirtualInterfaceResultSchema = t.Object({
  virtualInterface: t.Optional(VirtualInterfaceSchema),
})

export const NewTransitVirtualInterfaceSchema = t.Object(
  {
    virtualInterfaceName: t.Optional(t.Intersect([VirtualInterfaceNameSchema, t.Unknown()])),
    vlan: t.Optional(t.Intersect([VLANSchema, t.Unknown()])),
    asn: t.Optional(t.Intersect([ASNSchema, t.Unknown()])),
    mtu: t.Optional(t.Intersect([MTUSchema, t.Unknown()])),
    authKey: t.Optional(t.Intersect([BGPAuthKeySchema, t.Unknown()])),
    amazonAddress: t.Optional(t.Intersect([AmazonAddressSchema, t.Unknown()])),
    customerAddress: t.Optional(t.Intersect([CustomerAddressSchema, t.Unknown()])),
    addressFamily: t.Optional(t.Intersect([AddressFamilySchema, t.Unknown()])),
    directConnectGatewayId: t.Optional(t.Intersect([DirectConnectGatewayIdSchema, t.Unknown()])),
    tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
    enableSiteLink: t.Optional(t.Intersect([EnableSiteLinkSchema, t.Unknown()])),
  },
  { description: 'Information about a transit virtual interface.' },
)

export const CreateTransitVirtualInterfaceRequestSchema = t.Object(
  {
    connectionId: t.Intersect([ConnectionIdSchema, t.Unknown()]),
    newTransitVirtualInterface: t.Intersect([NewTransitVirtualInterfaceSchema, t.Unknown()]),
  },
  { title: 'CreateTransitVirtualInterfaceRequest' },
)

export const DeleteBGPPeerResponseSchema = t.Object({
  virtualInterface: t.Optional(t.Intersect([VirtualInterfaceSchema, t.Unknown()])),
})

export const DeleteBGPPeerRequestSchema = t.Object(
  {
    virtualInterfaceId: t.Optional(t.Intersect([VirtualInterfaceIdSchema, t.Unknown()])),
    asn: t.Optional(t.Intersect([ASNSchema, t.Unknown()])),
    customerAddress: t.Optional(t.Intersect([CustomerAddressSchema, t.Unknown()])),
    bgpPeerId: t.Optional(t.Intersect([BGPPeerIdSchema, t.Unknown()])),
  },
  { title: 'DeleteBGPPeerRequest' },
)

export const DeleteConnectionRequestSchema = t.Object(
  { connectionId: t.Intersect([ConnectionIdSchema, t.Unknown()]) },
  { title: 'DeleteConnectionRequest' },
)

export const DeleteDirectConnectGatewayResultSchema = t.Object({
  directConnectGateway: t.Optional(t.Intersect([DirectConnectGatewaySchema, t.Unknown()])),
})

export const DeleteDirectConnectGatewayRequestSchema = t.Object(
  { directConnectGatewayId: t.Intersect([DirectConnectGatewayIdSchema, t.Unknown()]) },
  { title: 'DeleteDirectConnectGatewayRequest' },
)

export const DeleteDirectConnectGatewayAssociationResultSchema = t.Object({
  directConnectGatewayAssociation: t.Optional(
    t.Intersect([DirectConnectGatewayAssociationSchema, t.Unknown()]),
  ),
})

export const DeleteDirectConnectGatewayAssociationRequestSchema = t.Object(
  {
    associationId: t.Optional(t.Intersect([DirectConnectGatewayAssociationIdSchema, t.Unknown()])),
    directConnectGatewayId: t.Optional(t.Intersect([DirectConnectGatewayIdSchema, t.Unknown()])),
    virtualGatewayId: t.Optional(t.Intersect([VirtualGatewayIdSchema, t.Unknown()])),
  },
  { title: 'DeleteDirectConnectGatewayAssociationRequest' },
)

export const DeleteDirectConnectGatewayAssociationProposalResultSchema = t.Object({
  directConnectGatewayAssociationProposal: t.Optional(
    t.Intersect([DirectConnectGatewayAssociationProposalSchema, t.Unknown()]),
  ),
})

export const DeleteDirectConnectGatewayAssociationProposalRequestSchema = t.Object(
  { proposalId: t.Intersect([DirectConnectGatewayAssociationProposalIdSchema, t.Unknown()]) },
  { title: 'DeleteDirectConnectGatewayAssociationProposalRequest' },
)

export const DeleteInterconnectResponseSchema = t.Object({
  interconnectState: t.Optional(t.Intersect([InterconnectStateSchema, t.Unknown()])),
})

export const DeleteInterconnectRequestSchema = t.Object(
  { interconnectId: t.Intersect([InterconnectIdSchema, t.Unknown()]) },
  { title: 'DeleteInterconnectRequest' },
)

export const DeleteLagRequestSchema = t.Object(
  { lagId: t.Intersect([LagIdSchema, t.Unknown()]) },
  { title: 'DeleteLagRequest' },
)

export const DeleteVirtualInterfaceResponseSchema = t.Object({
  virtualInterfaceState: t.Optional(t.Intersect([VirtualInterfaceStateSchema, t.Unknown()])),
})

export const DeleteVirtualInterfaceRequestSchema = t.Object(
  { virtualInterfaceId: t.Intersect([VirtualInterfaceIdSchema, t.Unknown()]) },
  { title: 'DeleteVirtualInterfaceRequest' },
)

export const LoaContentSchema = t.String()

export const LoaContentTypeSchema = t.Literal('application/pdf')

export const LoaSchema = t.Object(
  {
    loaContent: t.Optional(t.Intersect([LoaContentSchema, t.Unknown()])),
    loaContentType: t.Optional(t.Intersect([LoaContentTypeSchema, t.Unknown()])),
  },
  {
    description:
      'Information about a Letter of Authorization - Connecting Facility Assignment (LOA-CFA) for a connection.',
  },
)

export const DescribeConnectionLoaResponseSchema = t.Object({
  loa: t.Optional(t.Intersect([LoaSchema, t.Unknown()])),
})

export const DescribeConnectionLoaRequestSchema = t.Object(
  {
    connectionId: t.Intersect([ConnectionIdSchema, t.Unknown()]),
    providerName: t.Optional(t.Intersect([ProviderNameSchema, t.Unknown()])),
    loaContentType: t.Optional(t.Intersect([LoaContentTypeSchema, t.Unknown()])),
  },
  { title: 'DescribeConnectionLoaRequest' },
)

export const ConnectionsSchema = t.Object({
  connections: t.Optional(t.Intersect([ConnectionListSchema, t.Unknown()])),
})

export const DescribeConnectionsRequestSchema = t.Object(
  { connectionId: t.Optional(t.Intersect([ConnectionIdSchema, t.Unknown()])) },
  { title: 'DescribeConnectionsRequest' },
)

export const DescribeConnectionsOnInterconnectRequestSchema = t.Object(
  { interconnectId: t.Intersect([InterconnectIdSchema, t.Unknown()]) },
  { title: 'DescribeConnectionsOnInterconnectRequest' },
)

export const CustomerAgreementSchema = t.Object(
  {
    agreementName: t.Optional(t.Intersect([AgreementNameSchema, t.Unknown()])),
    status: t.Optional(t.Intersect([StatusSchema, t.Unknown()])),
  },
  { description: 'The name and status of a customer agreement. ' },
)

export const AgreementListSchema = t.Array(CustomerAgreementSchema)

export const NniPartnerTypeSchema = t.UnionEnum(['v1', 'v2', 'nonPartner'], { default: undefined })

export const DescribeCustomerMetadataResponseSchema = t.Object({
  agreements: t.Optional(t.Intersect([AgreementListSchema, t.Unknown()])),
  nniPartnerType: t.Optional(t.Intersect([NniPartnerTypeSchema, t.Unknown()])),
})

export const DirectConnectGatewayAssociationProposalListSchema = t.Array(
  DirectConnectGatewayAssociationProposalSchema,
)

export const PaginationTokenSchema = t.String()

export const DescribeDirectConnectGatewayAssociationProposalsResultSchema = t.Object({
  directConnectGatewayAssociationProposals: t.Optional(
    t.Intersect([DirectConnectGatewayAssociationProposalListSchema, t.Unknown()]),
  ),
  nextToken: t.Optional(t.Intersect([PaginationTokenSchema, t.Unknown()])),
})

export const AssociatedGatewayIdSchema = t.String()

export const MaxResultSetSizeSchema = t.Integer({ maximum: 9007199254740991 })

export const DescribeDirectConnectGatewayAssociationProposalsRequestSchema = t.Object(
  {
    directConnectGatewayId: t.Optional(t.Intersect([DirectConnectGatewayIdSchema, t.Unknown()])),
    proposalId: t.Optional(
      t.Intersect([DirectConnectGatewayAssociationProposalIdSchema, t.Unknown()]),
    ),
    associatedGatewayId: t.Optional(t.Intersect([AssociatedGatewayIdSchema, t.Unknown()])),
    maxResults: t.Optional(t.Intersect([MaxResultSetSizeSchema, t.Unknown()])),
    nextToken: t.Optional(t.Intersect([PaginationTokenSchema, t.Unknown()])),
  },
  { title: 'DescribeDirectConnectGatewayAssociationProposalsRequest' },
)

export const DirectConnectGatewayAssociationListSchema = t.Array(
  DirectConnectGatewayAssociationSchema,
)

export const DescribeDirectConnectGatewayAssociationsResultSchema = t.Object({
  directConnectGatewayAssociations: t.Optional(
    t.Intersect([DirectConnectGatewayAssociationListSchema, t.Unknown()]),
  ),
  nextToken: t.Optional(t.Intersect([PaginationTokenSchema, t.Unknown()])),
})

export const DescribeDirectConnectGatewayAssociationsRequestSchema = t.Object(
  {
    associationId: t.Optional(t.Intersect([DirectConnectGatewayAssociationIdSchema, t.Unknown()])),
    associatedGatewayId: t.Optional(t.Intersect([AssociatedGatewayIdSchema, t.Unknown()])),
    directConnectGatewayId: t.Optional(t.Intersect([DirectConnectGatewayIdSchema, t.Unknown()])),
    maxResults: t.Optional(t.Intersect([MaxResultSetSizeSchema, t.Unknown()])),
    nextToken: t.Optional(t.Intersect([PaginationTokenSchema, t.Unknown()])),
    virtualGatewayId: t.Optional(t.Intersect([VirtualGatewayIdSchema, t.Unknown()])),
  },
  { title: 'DescribeDirectConnectGatewayAssociationsRequest' },
)

export const VirtualInterfaceRegionSchema = t.String()

export const DirectConnectGatewayAttachmentStateSchema = t.UnionEnum(
  ['attaching', 'attached', 'detaching', 'detached'],
  { default: undefined },
)

export const DirectConnectGatewayAttachmentTypeSchema = t.UnionEnum(
  ['TransitVirtualInterface', 'PrivateVirtualInterface'],
  { default: undefined },
)

export const DirectConnectGatewayAttachmentSchema = t.Object(
  {
    directConnectGatewayId: t.Optional(t.Intersect([DirectConnectGatewayIdSchema, t.Unknown()])),
    virtualInterfaceId: t.Optional(t.Intersect([VirtualInterfaceIdSchema, t.Unknown()])),
    virtualInterfaceRegion: t.Optional(t.Intersect([VirtualInterfaceRegionSchema, t.Unknown()])),
    virtualInterfaceOwnerAccount: t.Optional(t.Intersect([OwnerAccountSchema, t.Unknown()])),
    attachmentState: t.Optional(
      t.Intersect([DirectConnectGatewayAttachmentStateSchema, t.Unknown()]),
    ),
    attachmentType: t.Optional(
      t.Intersect([DirectConnectGatewayAttachmentTypeSchema, t.Unknown()]),
    ),
    stateChangeError: t.Optional(t.Intersect([StateChangeErrorSchema, t.Unknown()])),
  },
  {
    description:
      'Information about an attachment between a Direct Connect gateway and a virtual interface.',
  },
)

export const DirectConnectGatewayAttachmentListSchema = t.Array(
  DirectConnectGatewayAttachmentSchema,
)

export const DescribeDirectConnectGatewayAttachmentsResultSchema = t.Object({
  directConnectGatewayAttachments: t.Optional(
    t.Intersect([DirectConnectGatewayAttachmentListSchema, t.Unknown()]),
  ),
  nextToken: t.Optional(t.Intersect([PaginationTokenSchema, t.Unknown()])),
})

export const DescribeDirectConnectGatewayAttachmentsRequestSchema = t.Object(
  {
    directConnectGatewayId: t.Optional(t.Intersect([DirectConnectGatewayIdSchema, t.Unknown()])),
    virtualInterfaceId: t.Optional(t.Intersect([VirtualInterfaceIdSchema, t.Unknown()])),
    maxResults: t.Optional(t.Intersect([MaxResultSetSizeSchema, t.Unknown()])),
    nextToken: t.Optional(t.Intersect([PaginationTokenSchema, t.Unknown()])),
  },
  { title: 'DescribeDirectConnectGatewayAttachmentsRequest' },
)

export const DirectConnectGatewayListSchema = t.Array(DirectConnectGatewaySchema)

export const DescribeDirectConnectGatewaysResultSchema = t.Object({
  directConnectGateways: t.Optional(t.Intersect([DirectConnectGatewayListSchema, t.Unknown()])),
  nextToken: t.Optional(t.Intersect([PaginationTokenSchema, t.Unknown()])),
})

export const DescribeDirectConnectGatewaysRequestSchema = t.Object(
  {
    directConnectGatewayId: t.Optional(t.Intersect([DirectConnectGatewayIdSchema, t.Unknown()])),
    maxResults: t.Optional(t.Intersect([MaxResultSetSizeSchema, t.Unknown()])),
    nextToken: t.Optional(t.Intersect([PaginationTokenSchema, t.Unknown()])),
  },
  { title: 'DescribeDirectConnectGatewaysRequest' },
)

export const DescribeHostedConnectionsRequestSchema = t.Object(
  { connectionId: t.Intersect([ConnectionIdSchema, t.Unknown()]) },
  { title: 'DescribeHostedConnectionsRequest' },
)

export const DescribeInterconnectLoaResponseSchema = t.Object({
  loa: t.Optional(t.Intersect([LoaSchema, t.Unknown()])),
})

export const DescribeInterconnectLoaRequestSchema = t.Object(
  {
    interconnectId: t.Intersect([InterconnectIdSchema, t.Unknown()]),
    providerName: t.Optional(t.Intersect([ProviderNameSchema, t.Unknown()])),
    loaContentType: t.Optional(t.Intersect([LoaContentTypeSchema, t.Unknown()])),
  },
  { title: 'DescribeInterconnectLoaRequest' },
)

export const InterconnectListSchema = t.Array(InterconnectSchema)

export const InterconnectsSchema = t.Object({
  interconnects: t.Optional(t.Intersect([InterconnectListSchema, t.Unknown()])),
})

export const DescribeInterconnectsRequestSchema = t.Object(
  { interconnectId: t.Optional(t.Intersect([InterconnectIdSchema, t.Unknown()])) },
  { title: 'DescribeInterconnectsRequest' },
)

export const LagListSchema = t.Array(LagSchema)

export const LagsSchema = t.Object({ lags: t.Optional(t.Intersect([LagListSchema, t.Unknown()])) })

export const DescribeLagsRequestSchema = t.Object(
  { lagId: t.Optional(t.Intersect([LagIdSchema, t.Unknown()])) },
  { title: 'DescribeLagsRequest' },
)

export const DescribeLoaRequestSchema = t.Object(
  {
    connectionId: t.Intersect([ConnectionIdSchema, t.Unknown()]),
    providerName: t.Optional(t.Intersect([ProviderNameSchema, t.Unknown()])),
    loaContentType: t.Optional(t.Intersect([LoaContentTypeSchema, t.Unknown()])),
  },
  { title: 'DescribeLoaRequest' },
)

export const LocationNameSchema = t.String()

export const PortSpeedSchema = t.String()

export const AvailablePortSpeedsSchema = t.Array(PortSpeedSchema)

export const ProviderListSchema = t.Array(ProviderNameSchema)

export const AvailableMacSecPortSpeedsSchema = t.Array(PortSpeedSchema)

export const LocationSchema = t.Object(
  {
    locationCode: t.Optional(t.Intersect([LocationCodeSchema, t.Unknown()])),
    locationName: t.Optional(t.Intersect([LocationNameSchema, t.Unknown()])),
    region: t.Optional(t.Intersect([RegionSchema, t.Unknown()])),
    availablePortSpeeds: t.Optional(t.Intersect([AvailablePortSpeedsSchema, t.Unknown()])),
    availableProviders: t.Optional(t.Intersect([ProviderListSchema, t.Unknown()])),
    availableMacSecPortSpeeds: t.Optional(
      t.Intersect([AvailableMacSecPortSpeedsSchema, t.Unknown()]),
    ),
  },
  { description: 'Information about an Direct Connect location.' },
)

export const LocationListSchema = t.Array(LocationSchema)

export const LocationsSchema = t.Object({
  locations: t.Optional(t.Intersect([LocationListSchema, t.Unknown()])),
})

export const VendorSchema = t.String()

export const PlatformSchema = t.String()

export const SoftwareSchema = t.String()

export const XsltTemplateNameSchema = t.String()

export const XsltTemplateNameForMacSecSchema = t.String()

export const RouterTypeIdentifierSchema = t.String()

export const RouterTypeSchema = t.Object(
  {
    vendor: t.Optional(t.Intersect([VendorSchema, t.Unknown()])),
    platform: t.Optional(t.Intersect([PlatformSchema, t.Unknown()])),
    software: t.Optional(t.Intersect([SoftwareSchema, t.Unknown()])),
    xsltTemplateName: t.Optional(t.Intersect([XsltTemplateNameSchema, t.Unknown()])),
    xsltTemplateNameForMacSec: t.Optional(
      t.Intersect([XsltTemplateNameForMacSecSchema, t.Unknown()]),
    ),
    routerTypeIdentifier: t.Optional(t.Intersect([RouterTypeIdentifierSchema, t.Unknown()])),
  },
  { description: 'Information about the virtual router.' },
)

export const DescribeRouterConfigurationResponseSchema = t.Object({
  customerRouterConfig: t.Optional(t.Intersect([RouterConfigSchema, t.Unknown()])),
  router: t.Optional(t.Intersect([RouterTypeSchema, t.Unknown()])),
  virtualInterfaceId: t.Optional(t.Intersect([VirtualInterfaceIdSchema, t.Unknown()])),
  virtualInterfaceName: t.Optional(t.Intersect([VirtualInterfaceNameSchema, t.Unknown()])),
})

export const DescribeRouterConfigurationRequestSchema = t.Object(
  {
    virtualInterfaceId: t.Intersect([VirtualInterfaceIdSchema, t.Unknown()]),
    routerTypeIdentifier: t.Optional(t.Intersect([RouterTypeIdentifierSchema, t.Unknown()])),
  },
  {
    title: 'DescribeRouterConfigurationRequest',
    description: "Provides the details about a virtual interface's router.",
  },
)

export const ResourceArnSchema = t.String()

export const ResourceTagSchema = t.Object(
  {
    resourceArn: t.Optional(t.Intersect([ResourceArnSchema, t.Unknown()])),
    tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
  },
  { description: 'Information about a tag associated with an Direct Connect resource.' },
)

export const ResourceTagListSchema = t.Array(ResourceTagSchema)

export const DescribeTagsResponseSchema = t.Object({
  resourceTags: t.Optional(t.Intersect([ResourceTagListSchema, t.Unknown()])),
})

export const ResourceArnListSchema = t.Array(ResourceArnSchema)

export const DescribeTagsRequestSchema = t.Object(
  { resourceArns: t.Intersect([ResourceArnListSchema, t.Unknown()]) },
  { title: 'DescribeTagsRequest' },
)

export const VirtualGatewayStateSchema = t.String()

export const VirtualGatewaySchema = t.Object(
  {
    virtualGatewayId: t.Optional(t.Intersect([VirtualGatewayIdSchema, t.Unknown()])),
    virtualGatewayState: t.Optional(t.Intersect([VirtualGatewayStateSchema, t.Unknown()])),
  },
  { description: 'Information about a virtual private gateway for a private virtual interface.' },
)

export const VirtualGatewayListSchema = t.Array(VirtualGatewaySchema)

export const VirtualGatewaysSchema = t.Object({
  virtualGateways: t.Optional(t.Intersect([VirtualGatewayListSchema, t.Unknown()])),
})

export const VirtualInterfaceListSchema = t.Array(VirtualInterfaceSchema)

export const VirtualInterfacesSchema = t.Object({
  virtualInterfaces: t.Optional(t.Intersect([VirtualInterfaceListSchema, t.Unknown()])),
})

export const DescribeVirtualInterfacesRequestSchema = t.Object(
  {
    connectionId: t.Optional(t.Intersect([ConnectionIdSchema, t.Unknown()])),
    virtualInterfaceId: t.Optional(t.Intersect([VirtualInterfaceIdSchema, t.Unknown()])),
  },
  { title: 'DescribeVirtualInterfacesRequest' },
)

export const DisassociateConnectionFromLagRequestSchema = t.Object(
  {
    connectionId: t.Intersect([ConnectionIdSchema, t.Unknown()]),
    lagId: t.Intersect([LagIdSchema, t.Unknown()]),
  },
  { title: 'DisassociateConnectionFromLagRequest' },
)

export const DisassociateMacSecKeyResponseSchema = t.Object({
  connectionId: t.Optional(t.Intersect([ConnectionIdSchema, t.Unknown()])),
  macSecKeys: t.Optional(t.Intersect([MacSecKeyListSchema, t.Unknown()])),
})

export const DisassociateMacSecKeyRequestSchema = t.Object(
  {
    connectionId: t.Intersect([ConnectionIdSchema, t.Unknown()]),
    secretARN: t.Intersect([SecretARNSchema, t.Unknown()]),
  },
  { title: 'DisassociateMacSecKeyRequest' },
)

export const TestIdSchema = t.String()

export const BGPPeerIdListSchema = t.Array(BGPPeerIdSchema)

export const FailureTestHistoryStatusSchema = t.String()

export const TestDurationSchema = t.Integer({ maximum: 9007199254740991 })

export const StartTimeSchema = t.Date()

export const EndTimeSchema = t.Date()

export const VirtualInterfaceTestHistorySchema = t.Object(
  {
    testId: t.Optional(t.Intersect([TestIdSchema, t.Unknown()])),
    virtualInterfaceId: t.Optional(t.Intersect([VirtualInterfaceIdSchema, t.Unknown()])),
    bgpPeers: t.Optional(t.Intersect([BGPPeerIdListSchema, t.Unknown()])),
    status: t.Optional(t.Intersect([FailureTestHistoryStatusSchema, t.Unknown()])),
    ownerAccount: t.Optional(t.Intersect([OwnerAccountSchema, t.Unknown()])),
    testDurationInMinutes: t.Optional(t.Intersect([TestDurationSchema, t.Unknown()])),
    startTime: t.Optional(t.Intersect([StartTimeSchema, t.Unknown()])),
    endTime: t.Optional(t.Intersect([EndTimeSchema, t.Unknown()])),
  },
  { description: 'Information about the virtual interface failover test.' },
)

export const VirtualInterfaceTestHistoryListSchema = t.Array(VirtualInterfaceTestHistorySchema)

export const ListVirtualInterfaceTestHistoryResponseSchema = t.Object({
  virtualInterfaceTestHistory: t.Optional(
    t.Intersect([VirtualInterfaceTestHistoryListSchema, t.Unknown()]),
  ),
  nextToken: t.Optional(t.Intersect([PaginationTokenSchema, t.Unknown()])),
})

export const ListVirtualInterfaceTestHistoryRequestSchema = t.Object(
  {
    testId: t.Optional(t.Intersect([TestIdSchema, t.Unknown()])),
    virtualInterfaceId: t.Optional(t.Intersect([VirtualInterfaceIdSchema, t.Unknown()])),
    bgpPeers: t.Optional(t.Intersect([BGPPeerIdListSchema, t.Unknown()])),
    status: t.Optional(t.Intersect([FailureTestHistoryStatusSchema, t.Unknown()])),
    maxResults: t.Optional(t.Intersect([MaxResultSetSizeSchema, t.Unknown()])),
    nextToken: t.Optional(t.Intersect([PaginationTokenSchema, t.Unknown()])),
  },
  { title: 'ListVirtualInterfaceTestHistoryRequest' },
)

export const StartBgpFailoverTestResponseSchema = t.Object({
  virtualInterfaceTest: t.Optional(t.Intersect([VirtualInterfaceTestHistorySchema, t.Unknown()])),
})

export const StartBgpFailoverTestRequestSchema = t.Object(
  {
    virtualInterfaceId: t.Intersect([VirtualInterfaceIdSchema, t.Unknown()]),
    bgpPeers: t.Optional(t.Intersect([BGPPeerIdListSchema, t.Unknown()])),
    testDurationInMinutes: t.Optional(t.Intersect([TestDurationSchema, t.Unknown()])),
  },
  { title: 'StartBgpFailoverTestRequest' },
)

export const StopBgpFailoverTestResponseSchema = t.Object({
  virtualInterfaceTest: t.Optional(t.Intersect([VirtualInterfaceTestHistorySchema, t.Unknown()])),
})

export const StopBgpFailoverTestRequestSchema = t.Object(
  { virtualInterfaceId: t.Intersect([VirtualInterfaceIdSchema, t.Unknown()]) },
  { title: 'StopBgpFailoverTestRequest' },
)

export const TagResourceResponseSchema = t.Object({})

export const TagResourceRequestSchema = t.Object(
  {
    resourceArn: t.Intersect([ResourceArnSchema, t.Unknown()]),
    tags: t.Intersect([TagListSchema, t.Unknown()]),
  },
  { title: 'TagResourceRequest' },
)

export const UntagResourceResponseSchema = t.Object({})

export const TagKeyListSchema = t.Array(TagKeySchema)

export const UntagResourceRequestSchema = t.Object(
  {
    resourceArn: t.Intersect([ResourceArnSchema, t.Unknown()]),
    tagKeys: t.Intersect([TagKeyListSchema, t.Unknown()]),
  },
  { title: 'UntagResourceRequest' },
)

export const UpdateConnectionRequestSchema = t.Object(
  {
    connectionId: t.Intersect([ConnectionIdSchema, t.Unknown()]),
    connectionName: t.Optional(t.Intersect([ConnectionNameSchema, t.Unknown()])),
    encryptionMode: t.Optional(t.Intersect([EncryptionModeSchema, t.Unknown()])),
  },
  { title: 'UpdateConnectionRequest' },
)

export const UpdateDirectConnectGatewayResponseSchema = t.Object({
  directConnectGateway: t.Optional(DirectConnectGatewaySchema),
})

export const UpdateDirectConnectGatewayRequestSchema = t.Object(
  {
    directConnectGatewayId: t.Intersect([DirectConnectGatewayIdSchema, t.Unknown()]),
    newDirectConnectGatewayName: t.Intersect([DirectConnectGatewayNameSchema, t.Unknown()]),
  },
  { title: 'UpdateDirectConnectGatewayRequest' },
)

export const UpdateDirectConnectGatewayAssociationResultSchema = t.Object({
  directConnectGatewayAssociation: t.Optional(DirectConnectGatewayAssociationSchema),
})

export const UpdateDirectConnectGatewayAssociationRequestSchema = t.Object(
  {
    associationId: t.Optional(t.Intersect([DirectConnectGatewayAssociationIdSchema, t.Unknown()])),
    addAllowedPrefixesToDirectConnectGateway: t.Optional(
      t.Intersect([RouteFilterPrefixListSchema, t.Unknown()]),
    ),
    removeAllowedPrefixesToDirectConnectGateway: t.Optional(
      t.Intersect([RouteFilterPrefixListSchema, t.Unknown()]),
    ),
  },
  { title: 'UpdateDirectConnectGatewayAssociationRequest' },
)

export const UpdateLagRequestSchema = t.Object(
  {
    lagId: t.Intersect([LagIdSchema, t.Unknown()]),
    lagName: t.Optional(t.Intersect([LagNameSchema, t.Unknown()])),
    minimumLinks: t.Optional(t.Intersect([CountSchema, t.Unknown()])),
    encryptionMode: t.Optional(t.Intersect([EncryptionModeSchema, t.Unknown()])),
  },
  { title: 'UpdateLagRequest' },
)

export const UpdateVirtualInterfaceAttributesRequestSchema = t.Object(
  {
    virtualInterfaceId: t.Intersect([VirtualInterfaceIdSchema, t.Unknown()]),
    mtu: t.Optional(t.Intersect([MTUSchema, t.Unknown()])),
    enableSiteLink: t.Optional(t.Intersect([EnableSiteLinkSchema, t.Unknown()])),
    virtualInterfaceName: t.Optional(t.Intersect([VirtualInterfaceNameSchema, t.Unknown()])),
  },
  { title: 'UpdateVirtualInterfaceAttributesRequest' },
)
