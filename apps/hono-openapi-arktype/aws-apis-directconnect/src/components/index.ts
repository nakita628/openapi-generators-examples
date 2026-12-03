import { resolver } from 'hono-openapi'
import { type } from 'arktype'

declare global {
  interface ArkEnv {
    meta(): { ref?: string }
  }
}

export const DirectConnectGatewayIdSchema = type('string').configure({
  ref: 'DirectConnectGatewayId',
})

export type DirectConnectGatewayId = typeof DirectConnectGatewayIdSchema.infer

export const OwnerAccountSchema = type('string').configure({ ref: 'OwnerAccount' })

export type OwnerAccount = typeof OwnerAccountSchema.infer

export const DirectConnectGatewayAssociationStateSchema = type(
  "'associating' | 'associated' | 'disassociating' | 'disassociated' | 'updating'",
).configure({ ref: 'DirectConnectGatewayAssociationState' })

export type DirectConnectGatewayAssociationState =
  typeof DirectConnectGatewayAssociationStateSchema.infer

export const StateChangeErrorSchema = type('string').configure({ ref: 'StateChangeError' })

export type StateChangeError = typeof StateChangeErrorSchema.infer

export const GatewayIdentifierSchema = type('string').configure({ ref: 'GatewayIdentifier' })

export type GatewayIdentifier = typeof GatewayIdentifierSchema.infer

export const GatewayTypeSchema = type("'virtualPrivateGateway' | 'transitGateway'").configure({
  ref: 'GatewayType',
})

export type GatewayType = typeof GatewayTypeSchema.infer

export const RegionSchema = type('string').configure({ ref: 'Region' })

export type Region = typeof RegionSchema.infer

export const AssociatedGatewaySchema = type({
  'id?': type(GatewayIdentifierSchema).and(
    type('unknown').describe('The ID of the associated gateway.'),
  ),
  'type?': type(GatewayTypeSchema).and(type('unknown').describe('The type of associated gateway.')),
  'ownerAccount?': type(OwnerAccountSchema).and(
    type('unknown').describe(
      'The ID of the Amazon Web Services account that owns the associated virtual private gateway or transit gateway.',
    ),
  ),
  'region?': type(RegionSchema).and(
    type('unknown').describe('The Region where the associated gateway is located.'),
  ),
})
  .describe('Information about the associated gateway.')
  .configure({ ref: 'AssociatedGateway' })

export type AssociatedGateway = typeof AssociatedGatewaySchema.infer

export const DirectConnectGatewayAssociationIdSchema = type('string').configure({
  ref: 'DirectConnectGatewayAssociationId',
})

export type DirectConnectGatewayAssociationId = typeof DirectConnectGatewayAssociationIdSchema.infer

export const CIDRSchema = type('string').configure({ ref: 'CIDR' })

export type CIDR = typeof CIDRSchema.infer

export const RouteFilterPrefixSchema = type({
  'cidr?': type(CIDRSchema).and(
    type('unknown').describe(
      'The CIDR block for the advertised route. Separate multiple routes using commas. An IPv6 CIDR must use /64 or shorter.',
    ),
  ),
})
  .describe(
    'Information about a route filter prefix that a customer can advertise through Border Gateway Protocol (BGP) over a public virtual interface.',
  )
  .configure({ ref: 'RouteFilterPrefix' })

export type RouteFilterPrefix = typeof RouteFilterPrefixSchema.infer

export const RouteFilterPrefixListSchema = type(RouteFilterPrefixSchema)
  .array()
  .configure({ ref: 'RouteFilterPrefixList' })

export type RouteFilterPrefixList = typeof RouteFilterPrefixListSchema.infer

export const VirtualGatewayIdSchema = type('string').configure({ ref: 'VirtualGatewayId' })

export type VirtualGatewayId = typeof VirtualGatewayIdSchema.infer

export const VirtualGatewayRegionSchema = type('string').configure({ ref: 'VirtualGatewayRegion' })

export type VirtualGatewayRegion = typeof VirtualGatewayRegionSchema.infer

export const DirectConnectGatewayAssociationSchema = type({
  'directConnectGatewayId?': type(DirectConnectGatewayIdSchema).and(
    type('unknown').describe('The ID of the Direct Connect gateway.'),
  ),
  'directConnectGatewayOwnerAccount?': type(OwnerAccountSchema).and(
    type('unknown').describe(
      'The ID of the Amazon Web Services account that owns the associated gateway.',
    ),
  ),
  'associationState?': type(DirectConnectGatewayAssociationStateSchema).and(
    type('unknown').describe(
      '<p>The state of the association. The following are the possible values:</p> <ul> <li> <p> <code>associating</code>: The initial state after calling <a>CreateDirectConnectGatewayAssociation</a>.</p> </li> <li> <p> <code>associated</code>: The Direct Connect gateway and virtual private gateway or transit gateway are successfully associated and ready to pass traffic.</p> </li> <li> <p> <code>disassociating</code>: The initial state after calling <a>DeleteDirectConnectGatewayAssociation</a>.</p> </li> <li> <p> <code>disassociated</code>: The virtual private gateway or transit gateway is disassociated from the Direct Connect gateway. Traffic flow between the Direct Connect gateway and virtual private gateway or transit gateway is stopped.</p> </li> <li> <p> <code>updating</code>: The CIDR blocks for the virtual private gateway or transit gateway are currently being updated. This could be new CIDR blocks added or current CIDR blocks removed.</p> </li> </ul>',
    ),
  ),
  'stateChangeError?': type(StateChangeErrorSchema).and(
    type('unknown').describe('The error message if the state of an object failed to advance.'),
  ),
  'associatedGateway?': type(AssociatedGatewaySchema).and(
    type('unknown').describe('Information about the associated gateway.'),
  ),
  'associationId?': type(DirectConnectGatewayAssociationIdSchema).and(
    type('unknown').describe('The ID of the Direct Connect gateway association.'),
  ),
  'allowedPrefixesToDirectConnectGateway?': type(RouteFilterPrefixListSchema).and(
    type('unknown').describe('The Amazon VPC prefixes to advertise to the Direct Connect gateway.'),
  ),
  'virtualGatewayId?': type(VirtualGatewayIdSchema).and(
    type('unknown').describe(
      'The ID of the virtual private gateway. Applies only to private virtual interfaces.',
    ),
  ),
  'virtualGatewayRegion?': type(VirtualGatewayRegionSchema).and(
    type('unknown').describe(
      'The Amazon Web Services Region where the virtual private gateway is located.',
    ),
  ),
  'virtualGatewayOwnerAccount?': type(OwnerAccountSchema).and(
    type('unknown').describe(
      'The ID of the Amazon Web Services account that owns the virtual private gateway.',
    ),
  ),
})
  .describe(
    'Information about an association between a Direct Connect gateway and a virtual private gateway or transit gateway.',
  )
  .configure({ ref: 'DirectConnectGatewayAssociation' })

export type DirectConnectGatewayAssociation = typeof DirectConnectGatewayAssociationSchema.infer

export const AcceptDirectConnectGatewayAssociationProposalResultSchema = type({
  'directConnectGatewayAssociation?': DirectConnectGatewayAssociationSchema,
}).configure({ ref: 'AcceptDirectConnectGatewayAssociationProposalResult' })

export type AcceptDirectConnectGatewayAssociationProposalResult =
  typeof AcceptDirectConnectGatewayAssociationProposalResultSchema.infer

export const DirectConnectGatewayAssociationProposalIdSchema = type('string').configure({
  ref: 'DirectConnectGatewayAssociationProposalId',
})

export type DirectConnectGatewayAssociationProposalId =
  typeof DirectConnectGatewayAssociationProposalIdSchema.infer

export const AcceptDirectConnectGatewayAssociationProposalRequestSchema = type({
  directConnectGatewayId: type(DirectConnectGatewayIdSchema).and(
    type('unknown').describe('The ID of the Direct Connect gateway.'),
  ),
  proposalId: type(DirectConnectGatewayAssociationProposalIdSchema).and(
    type('unknown').describe('The ID of the request proposal.'),
  ),
  associatedGatewayOwnerAccount: type(OwnerAccountSchema).and(
    type('unknown').describe(
      'The ID of the Amazon Web Services account that owns the virtual private gateway or transit gateway.',
    ),
  ),
  'overrideAllowedPrefixesToDirectConnectGateway?': type(RouteFilterPrefixListSchema).and(
    type('unknown').describe(
      '<p>Overrides the Amazon VPC prefixes advertised to the Direct Connect gateway.</p> <p>For information about how to set the prefixes, see <a href="https://docs.aws.amazon.com/directconnect/latest/UserGuide/multi-account-associate-vgw.html#allowed-prefixes">Allowed Prefixes</a> in the <i>Direct Connect User Guide</i>.</p>',
    ),
  ),
}).configure({ ref: 'AcceptDirectConnectGatewayAssociationProposalRequest' })

export type AcceptDirectConnectGatewayAssociationProposalRequest =
  typeof AcceptDirectConnectGatewayAssociationProposalRequestSchema.infer

export const DirectConnectServerExceptionSchema = type('unknown').configure({
  ref: 'DirectConnectServerException',
})

export type DirectConnectServerException = typeof DirectConnectServerExceptionSchema.infer

export const DirectConnectClientExceptionSchema = type('unknown').configure({
  ref: 'DirectConnectClientException',
})

export type DirectConnectClientException = typeof DirectConnectClientExceptionSchema.infer

export const ConnectionIdSchema = type('string').configure({ ref: 'ConnectionId' })

export type ConnectionId = typeof ConnectionIdSchema.infer

export const ConnectionNameSchema = type('string').configure({ ref: 'ConnectionName' })

export type ConnectionName = typeof ConnectionNameSchema.infer

export const ConnectionStateSchema = type(
  "'ordering' | 'requested' | 'pending' | 'available' | 'down' | 'deleting' | 'deleted' | 'rejected' | 'unknown'",
).configure({ ref: 'ConnectionState' })

export type ConnectionState = typeof ConnectionStateSchema.infer

export const LocationCodeSchema = type('string').configure({ ref: 'LocationCode' })

export type LocationCode = typeof LocationCodeSchema.infer

export const BandwidthSchema = type('string').configure({ ref: 'Bandwidth' })

export type Bandwidth = typeof BandwidthSchema.infer

export const VLANSchema = type('number.integer').configure({ ref: 'VLAN' })

export type VLAN = typeof VLANSchema.infer

export const PartnerNameSchema = type('string').configure({ ref: 'PartnerName' })

export type PartnerName = typeof PartnerNameSchema.infer

export const LoaIssueTimeSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
).configure({ ref: 'LoaIssueTime' })

export type LoaIssueTime = typeof LoaIssueTimeSchema.infer

export const LagIdSchema = type('string').configure({ ref: 'LagId' })

export type LagId = typeof LagIdSchema.infer

export const AwsDeviceSchema = type('string').configure({ ref: 'AwsDevice' })

export type AwsDevice = typeof AwsDeviceSchema.infer

export const JumboFrameCapableSchema = type('boolean').configure({ ref: 'JumboFrameCapable' })

export type JumboFrameCapable = typeof JumboFrameCapableSchema.infer

export const AwsDeviceV2Schema = type('string').configure({ ref: 'AwsDeviceV2' })

export type AwsDeviceV2 = typeof AwsDeviceV2Schema.infer

export const AwsLogicalDeviceIdSchema = type('string').configure({ ref: 'AwsLogicalDeviceId' })

export type AwsLogicalDeviceId = typeof AwsLogicalDeviceIdSchema.infer

export const HasLogicalRedundancySchema = type("'unknown' | 'yes' | 'no'").configure({
  ref: 'HasLogicalRedundancy',
})

export type HasLogicalRedundancy = typeof HasLogicalRedundancySchema.infer

export const TagKeySchema = type('string')
  .and(/^([\p{L}\p{Z}\p{N}_.:\/=+\-@]*)$/u)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
  .configure({ ref: 'TagKey' })

export type TagKey = typeof TagKeySchema.infer

export const TagValueSchema = type('string')
  .and(/^([\p{L}\p{Z}\p{N}_.:\/=+\-@]*)$/u)
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
  .configure({ ref: 'TagValue' })

export type TagValue = typeof TagValueSchema.infer

export const TagSchema = type({
  key: type(TagKeySchema).and(type('unknown').describe('The key.')),
  'value?': type(TagValueSchema).and(type('unknown').describe('The value.')),
})
  .describe('Information about a tag.')
  .configure({ ref: 'Tag' })

export type Tag = typeof TagSchema.infer

export const TagListSchema = type(type(TagSchema).array())
  .and(type('unknown[] >= 1'))
  .configure({ ref: 'TagList' })

export type TagList = typeof TagListSchema.infer

export const ProviderNameSchema = type('string').configure({ ref: 'ProviderName' })

export type ProviderName = typeof ProviderNameSchema.infer

export const MacSecCapableSchema = type('boolean').configure({ ref: 'MacSecCapable' })

export type MacSecCapable = typeof MacSecCapableSchema.infer

export const PortEncryptionStatusSchema = type('string').configure({ ref: 'PortEncryptionStatus' })

export type PortEncryptionStatus = typeof PortEncryptionStatusSchema.infer

export const EncryptionModeSchema = type('string').configure({ ref: 'EncryptionMode' })

export type EncryptionMode = typeof EncryptionModeSchema.infer

export const SecretARNSchema = type('string').configure({ ref: 'SecretARN' })

export type SecretARN = typeof SecretARNSchema.infer

export const CknSchema = type('string').configure({ ref: 'Ckn' })

export type Ckn = typeof CknSchema.infer

export const StateSchema = type('string').configure({ ref: 'State' })

export type State = typeof StateSchema.infer

export const StartOnDateSchema = type('string').configure({ ref: 'StartOnDate' })

export type StartOnDate = typeof StartOnDateSchema.infer

export const MacSecKeySchema = type({
  'secretARN?': type(SecretARNSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the MAC Security (MACsec) secret key.',
    ),
  ),
  'ckn?': type(CknSchema).and(
    type('unknown').describe('The Connection Key Name (CKN) for the MAC Security secret key.'),
  ),
  'state?': type(StateSchema).and(
    type('unknown').describe(
      '<p>The state of the MAC Security (MACsec) secret key.</p> <p>The possible values are:</p> <ul> <li> <p> <code>associating</code>: The MAC Security (MACsec) secret key is being validated and not yet associated with the connection or LAG.</p> </li> <li> <p> <code>associated</code>: The MAC Security (MACsec) secret key is validated and associated with the connection or LAG.</p> </li> <li> <p> <code>disassociating</code>: The MAC Security (MACsec) secret key is being disassociated from the connection or LAG</p> </li> <li> <p> <code>disassociated</code>: The MAC Security (MACsec) secret key is no longer associated with the connection or LAG.</p> </li> </ul>',
    ),
  ),
  'startOn?': type(StartOnDateSchema).and(
    type('unknown').describe(
      'The date that the MAC Security (MACsec) secret key takes effect. The value is displayed in UTC format.',
    ),
  ),
})
  .describe('Information about the MAC Security (MACsec) secret key.')
  .configure({ ref: 'MacSecKey' })

export type MacSecKey = typeof MacSecKeySchema.infer

export const MacSecKeyListSchema = type(MacSecKeySchema).array().configure({ ref: 'MacSecKeyList' })

export type MacSecKeyList = typeof MacSecKeyListSchema.infer

export const ConnectionSchema = type({
  'ownerAccount?': type(OwnerAccountSchema).and(
    type('unknown').describe('The ID of the Amazon Web Services account that owns the connection.'),
  ),
  'connectionId?': type(ConnectionIdSchema).and(
    type('unknown').describe('The ID of the connection.'),
  ),
  'connectionName?': type(ConnectionNameSchema).and(
    type('unknown').describe('The name of the connection.'),
  ),
  'connectionState?': type(ConnectionStateSchema).and(
    type('unknown').describe(
      '<p>The state of the connection. The following are the possible values:</p> <ul> <li> <p> <code>ordering</code>: The initial state of a hosted connection provisioned on an interconnect. The connection stays in the ordering state until the owner of the hosted connection confirms or declines the connection order.</p> </li> <li> <p> <code>requested</code>: The initial state of a standard connection. The connection stays in the requested state until the Letter of Authorization (LOA) is sent to the customer.</p> </li> <li> <p> <code>pending</code>: The connection has been approved and is being initialized.</p> </li> <li> <p> <code>available</code>: The network link is up and the connection is ready for use.</p> </li> <li> <p> <code>down</code>: The network link is down.</p> </li> <li> <p> <code>deleting</code>: The connection is being deleted.</p> </li> <li> <p> <code>deleted</code>: The connection has been deleted.</p> </li> <li> <p> <code>rejected</code>: A hosted connection in the <code>ordering</code> state enters the <code>rejected</code> state if it is deleted by the customer.</p> </li> <li> <p> <code>unknown</code>: The state of the connection is not available.</p> </li> </ul>',
    ),
  ),
  'region?': type(RegionSchema).and(
    type('unknown').describe('The Amazon Web Services Region where the connection is located.'),
  ),
  'location?': type(LocationCodeSchema).and(
    type('unknown').describe('The location of the connection.'),
  ),
  'bandwidth?': type(BandwidthSchema).and(
    type('unknown').describe('The bandwidth of the connection.'),
  ),
  'vlan?': type(VLANSchema).and(type('unknown').describe('The ID of the VLAN.')),
  'partnerName?': type(PartnerNameSchema).and(
    type('unknown').describe(
      'The name of the Direct Connect service provider associated with the connection.',
    ),
  ),
  'loaIssueTime?': type(LoaIssueTimeSchema).and(
    type('unknown').describe(
      'The time of the most recent call to <a>DescribeLoa</a> for this connection.',
    ),
  ),
  'lagId?': type(LagIdSchema).and(type('unknown').describe('The ID of the LAG.')),
  'awsDevice?': type(AwsDeviceSchema).and(
    type('unknown').describe(
      'The Direct Connect endpoint on which the physical connection terminates.',
    ),
  ),
  'jumboFrameCapable?': type(JumboFrameCapableSchema).and(
    type('unknown').describe('Indicates whether jumbo frames (9001 MTU) are supported.'),
  ),
  'awsDeviceV2?': type(AwsDeviceV2Schema).and(
    type('unknown').describe(
      'The Direct Connect endpoint that terminates the physical connection.',
    ),
  ),
  'awsLogicalDeviceId?': type(AwsLogicalDeviceIdSchema).and(
    type('unknown').describe(
      'The Direct Connect endpoint that terminates the logical connection. This device might be different than the device that terminates the physical connection.',
    ),
  ),
  'hasLogicalRedundancy?': type(HasLogicalRedundancySchema).and(
    type('unknown').describe(
      'Indicates whether the connection supports a secondary BGP peer in the same address family (IPv4/IPv6).',
    ),
  ),
  'tags?': type(TagListSchema).and(
    type('unknown').describe('The tags associated with the connection.'),
  ),
  'providerName?': type(ProviderNameSchema).and(
    type('unknown').describe('The name of the service provider associated with the connection.'),
  ),
  'macSecCapable?': type(MacSecCapableSchema).and(
    type('unknown').describe('Indicates whether the connection supports MAC Security (MACsec).'),
  ),
  'portEncryptionStatus?': type(PortEncryptionStatusSchema).and(
    type('unknown').describe(
      '<p>The MAC Security (MACsec) port link status of the connection.</p> <p>The valid values are <code>Encryption Up</code>, which means that there is an active Connection Key Name, or <code>Encryption Down</code>.</p>',
    ),
  ),
  'encryptionMode?': type(EncryptionModeSchema).and(
    type('unknown').describe(
      '<p>The MAC Security (MACsec) connection encryption mode.</p> <p>The valid values are <code>no_encrypt</code>, <code>should_encrypt</code>, and <code>must_encrypt</code>.</p>',
    ),
  ),
  'macSecKeys?': type(MacSecKeyListSchema).and(
    type('unknown').describe(
      'The MAC Security (MACsec) security keys associated with the connection.',
    ),
  ),
})
  .describe('Information about an Direct Connect connection.')
  .configure({ ref: 'Connection' })

export type Connection = typeof ConnectionSchema.infer

export const InterconnectIdSchema = type('string').configure({ ref: 'InterconnectId' })

export type InterconnectId = typeof InterconnectIdSchema.infer

export const AllocateConnectionOnInterconnectRequestSchema = type({
  bandwidth: type(BandwidthSchema).and(
    type('unknown').describe(
      'The bandwidth of the connection. The possible values are 50Mbps, 100Mbps, 200Mbps, 300Mbps, 400Mbps, 500Mbps, 1Gbps, 2Gbps, 5Gbps, and 10Gbps. Note that only those Direct Connect Partners who have met specific requirements are allowed to create a 1Gbps, 2Gbps, 5Gbps or 10Gbps hosted connection.',
    ),
  ),
  connectionName: type(ConnectionNameSchema).and(
    type('unknown').describe('The name of the provisioned connection.'),
  ),
  ownerAccount: type(OwnerAccountSchema).and(
    type('unknown').describe(
      'The ID of the Amazon Web Services account of the customer for whom the connection will be provisioned.',
    ),
  ),
  interconnectId: type(InterconnectIdSchema).and(
    type('unknown').describe(
      'The ID of the interconnect on which the connection will be provisioned.',
    ),
  ),
  vlan: type(VLANSchema).and(
    type('unknown').describe('The dedicated VLAN provisioned to the connection.'),
  ),
}).configure({ ref: 'AllocateConnectionOnInterconnectRequest' })

export type AllocateConnectionOnInterconnectRequest =
  typeof AllocateConnectionOnInterconnectRequestSchema.infer

export const AllocateHostedConnectionRequestSchema = type({
  connectionId: type(ConnectionIdSchema).and(
    type('unknown').describe('The ID of the interconnect or LAG.'),
  ),
  ownerAccount: type(OwnerAccountSchema).and(
    type('unknown').describe(
      'The ID of the Amazon Web Services account ID of the customer for the connection.',
    ),
  ),
  bandwidth: type(BandwidthSchema).and(
    type('unknown').describe(
      'The bandwidth of the connection. The possible values are 50Mbps, 100Mbps, 200Mbps, 300Mbps, 400Mbps, 500Mbps, 1Gbps, 2Gbps, 5Gbps, and 10Gbps. Note that only those Direct Connect Partners who have met specific requirements are allowed to create a 1Gbps, 2Gbps, 5Gbps or 10Gbps hosted connection. ',
    ),
  ),
  connectionName: type(ConnectionNameSchema).and(
    type('unknown').describe('The name of the hosted connection.'),
  ),
  vlan: type(VLANSchema).and(
    type('unknown').describe('The dedicated VLAN provisioned to the hosted connection.'),
  ),
  'tags?': type(TagListSchema).and(
    type('unknown').describe('The tags associated with the connection.'),
  ),
}).configure({ ref: 'AllocateHostedConnectionRequest' })

export type AllocateHostedConnectionRequest = typeof AllocateHostedConnectionRequestSchema.infer

export const DuplicateTagKeysExceptionSchema = type('unknown').configure({
  ref: 'DuplicateTagKeysException',
})

export type DuplicateTagKeysException = typeof DuplicateTagKeysExceptionSchema.infer

export const TooManyTagsExceptionSchema = type('unknown').configure({ ref: 'TooManyTagsException' })

export type TooManyTagsException = typeof TooManyTagsExceptionSchema.infer

export const VirtualInterfaceIdSchema = type('string').configure({ ref: 'VirtualInterfaceId' })

export type VirtualInterfaceId = typeof VirtualInterfaceIdSchema.infer

export const VirtualInterfaceTypeSchema = type('string').configure({ ref: 'VirtualInterfaceType' })

export type VirtualInterfaceType = typeof VirtualInterfaceTypeSchema.infer

export const VirtualInterfaceNameSchema = type('string').configure({ ref: 'VirtualInterfaceName' })

export type VirtualInterfaceName = typeof VirtualInterfaceNameSchema.infer

export const ASNSchema = type('number.integer').configure({ ref: 'ASN' })

export type ASN = typeof ASNSchema.infer

export const LongAsnSchema = type('number.integer').configure({ ref: 'LongAsn' })

export type LongAsn = typeof LongAsnSchema.infer

export const BGPAuthKeySchema = type('string').configure({ ref: 'BGPAuthKey' })

export type BGPAuthKey = typeof BGPAuthKeySchema.infer

export const AmazonAddressSchema = type('string').configure({ ref: 'AmazonAddress' })

export type AmazonAddress = typeof AmazonAddressSchema.infer

export const CustomerAddressSchema = type('string').configure({ ref: 'CustomerAddress' })

export type CustomerAddress = typeof CustomerAddressSchema.infer

export const AddressFamilySchema = type("'ipv4' | 'ipv6'").configure({ ref: 'AddressFamily' })

export type AddressFamily = typeof AddressFamilySchema.infer

export const VirtualInterfaceStateSchema = type(
  "'confirming' | 'verifying' | 'pending' | 'available' | 'down' | 'deleting' | 'deleted' | 'rejected' | 'unknown'",
).configure({ ref: 'VirtualInterfaceState' })

export type VirtualInterfaceState = typeof VirtualInterfaceStateSchema.infer

export const RouterConfigSchema = type('string').configure({ ref: 'RouterConfig' })

export type RouterConfig = typeof RouterConfigSchema.infer

export const MTUSchema = type('number.integer').configure({ ref: 'MTU' })

export type MTU = typeof MTUSchema.infer

export const BGPPeerIdSchema = type('string').configure({ ref: 'BGPPeerId' })

export type BGPPeerId = typeof BGPPeerIdSchema.infer

export const BGPPeerStateSchema = type(
  "'verifying' | 'pending' | 'available' | 'deleting' | 'deleted'",
).configure({ ref: 'BGPPeerState' })

export type BGPPeerState = typeof BGPPeerStateSchema.infer

export const BGPStatusSchema = type("'up' | 'down' | 'unknown'").configure({ ref: 'BGPStatus' })

export type BGPStatus = typeof BGPStatusSchema.infer

export const BGPPeerSchema = type({
  'bgpPeerId?': type(BGPPeerIdSchema).and(type('unknown').describe('The ID of the BGP peer.')),
  'asn?': type(ASNSchema).and(
    type('unknown').describe(
      'The autonomous system (AS) number for Border Gateway Protocol (BGP) configuration.',
    ),
  ),
  'authKey?': type(BGPAuthKeySchema).and(
    type('unknown').describe(
      'The authentication key for BGP configuration. This string has a minimum length of 6 characters and and a maximun lenth of 80 characters.',
    ),
  ),
  'addressFamily?': type(AddressFamilySchema).and(
    type('unknown').describe('The address family for the BGP peer.'),
  ),
  'amazonAddress?': type(AmazonAddressSchema).and(
    type('unknown').describe('The IP address assigned to the Amazon interface.'),
  ),
  'customerAddress?': type(CustomerAddressSchema).and(
    type('unknown').describe('The IP address assigned to the customer interface.'),
  ),
  'bgpPeerState?': type(BGPPeerStateSchema).and(
    type('unknown').describe(
      '<p>The state of the BGP peer. The following are the possible values:</p> <ul> <li> <p> <code>verifying</code>: The BGP peering addresses or ASN require validation before the BGP peer can be created. This state applies only to public virtual interfaces.</p> </li> <li> <p> <code>pending</code>: The BGP peer is created, and remains in this state until it is ready to be established.</p> </li> <li> <p> <code>available</code>: The BGP peer is ready to be established.</p> </li> <li> <p> <code>deleting</code>: The BGP peer is being deleted.</p> </li> <li> <p> <code>deleted</code>: The BGP peer is deleted and cannot be established.</p> </li> </ul>',
    ),
  ),
  'bgpStatus?': type(BGPStatusSchema).and(
    type('unknown').describe(
      '<p>The status of the BGP peer. The following are the possible values:</p> <ul> <li> <p> <code>up</code>: The BGP peer is established. This state does not indicate the state of the routing function. Ensure that you are receiving routes over the BGP session.</p> </li> <li> <p> <code>down</code>: The BGP peer is down.</p> </li> <li> <p> <code>unknown</code>: The BGP peer status is not available.</p> </li> </ul>',
    ),
  ),
  'awsDeviceV2?': type(AwsDeviceV2Schema).and(
    type('unknown').describe('The Direct Connect endpoint that terminates the BGP peer.'),
  ),
  'awsLogicalDeviceId?': type(AwsLogicalDeviceIdSchema).and(
    type('unknown').describe(
      'The Direct Connect endpoint that terminates the logical connection. This device might be different than the device that terminates the physical connection.',
    ),
  ),
})
  .describe('Information about a BGP peer.')
  .configure({ ref: 'BGPPeer' })

export type BGPPeer = typeof BGPPeerSchema.infer

export const BGPPeerListSchema = type(BGPPeerSchema).array().configure({ ref: 'BGPPeerList' })

export type BGPPeerList = typeof BGPPeerListSchema.infer

export const SiteLinkEnabledSchema = type('boolean').configure({ ref: 'SiteLinkEnabled' })

export type SiteLinkEnabled = typeof SiteLinkEnabledSchema.infer

export const VirtualInterfaceSchema = type({
  'ownerAccount?': type(OwnerAccountSchema).and(
    type('unknown').describe(
      'The ID of the Amazon Web Services account that owns the virtual interface.',
    ),
  ),
  'virtualInterfaceId?': type(VirtualInterfaceIdSchema).and(
    type('unknown').describe('The ID of the virtual interface.'),
  ),
  'location?': type(LocationCodeSchema).and(
    type('unknown').describe('The location of the connection.'),
  ),
  'connectionId?': type(ConnectionIdSchema).and(
    type('unknown').describe('The ID of the connection.'),
  ),
  'virtualInterfaceType?': type(VirtualInterfaceTypeSchema).and(
    type('unknown').describe(
      'The type of virtual interface. The possible values are <code>private</code> and <code>public</code>.',
    ),
  ),
  'virtualInterfaceName?': type(VirtualInterfaceNameSchema).and(
    type('unknown').describe(
      'The name of the virtual interface assigned by the customer network. The name has a maximum of 100 characters. The following are valid characters: a-z, 0-9 and a hyphen (-).',
    ),
  ),
  'vlan?': type(VLANSchema).and(type('unknown').describe('The ID of the VLAN.')),
  'asn?': type(ASNSchema).and(
    type('unknown').describe(
      '<p>The autonomous system (AS) number for Border Gateway Protocol (BGP) configuration.</p> <p>The valid values are 1-2147483647.</p>',
    ),
  ),
  'amazonSideAsn?': type(LongAsnSchema).and(
    type('unknown').describe(
      'The autonomous system number (ASN) for the Amazon side of the connection.',
    ),
  ),
  'authKey?': type(BGPAuthKeySchema).and(
    type('unknown').describe(
      'The authentication key for BGP configuration. This string has a minimum length of 6 characters and and a maximun lenth of 80 characters.',
    ),
  ),
  'amazonAddress?': type(AmazonAddressSchema).and(
    type('unknown').describe('The IP address assigned to the Amazon interface.'),
  ),
  'customerAddress?': type(CustomerAddressSchema).and(
    type('unknown').describe('The IP address assigned to the customer interface.'),
  ),
  'addressFamily?': type(AddressFamilySchema).and(
    type('unknown').describe('The address family for the BGP peer.'),
  ),
  'virtualInterfaceState?': type(VirtualInterfaceStateSchema).and(
    type('unknown').describe(
      '<p>The state of the virtual interface. The following are the possible values:</p> <ul> <li> <p> <code>confirming</code>: The creation of the virtual interface is pending confirmation from the virtual interface owner. If the owner of the virtual interface is different from the owner of the connection on which it is provisioned, then the virtual interface will remain in this state until it is confirmed by the virtual interface owner.</p> </li> <li> <p> <code>verifying</code>: This state only applies to public virtual interfaces. Each public virtual interface needs validation before the virtual interface can be created.</p> </li> <li> <p> <code>pending</code>: A virtual interface is in this state from the time that it is created until the virtual interface is ready to forward traffic.</p> </li> <li> <p> <code>available</code>: A virtual interface that is able to forward traffic.</p> </li> <li> <p> <code>down</code>: A virtual interface that is BGP down.</p> </li> <li> <p> <code>deleting</code>: A virtual interface is in this state immediately after calling <a>DeleteVirtualInterface</a> until it can no longer forward traffic.</p> </li> <li> <p> <code>deleted</code>: A virtual interface that cannot forward traffic.</p> </li> <li> <p> <code>rejected</code>: The virtual interface owner has declined creation of the virtual interface. If a virtual interface in the <code>Confirming</code> state is deleted by the virtual interface owner, the virtual interface enters the <code>Rejected</code> state.</p> </li> <li> <p> <code>unknown</code>: The state of the virtual interface is not available.</p> </li> </ul>',
    ),
  ),
  'customerRouterConfig?': type(RouterConfigSchema).and(
    type('unknown').describe('The customer router configuration.'),
  ),
  'mtu?': type(MTUSchema).and(
    type('unknown').describe(
      'The maximum transmission unit (MTU), in bytes. The supported values are 1500 and 9001. The default value is 1500.',
    ),
  ),
  'jumboFrameCapable?': type(JumboFrameCapableSchema).and(
    type('unknown').describe('Indicates whether jumbo frames (9001 MTU) are supported.'),
  ),
  'virtualGatewayId?': type(VirtualGatewayIdSchema).and(
    type('unknown').describe(
      'The ID of the virtual private gateway. Applies only to private virtual interfaces.',
    ),
  ),
  'directConnectGatewayId?': type(DirectConnectGatewayIdSchema).and(
    type('unknown').describe('The ID of the Direct Connect gateway.'),
  ),
  'routeFilterPrefixes?': type(RouteFilterPrefixListSchema).and(
    type('unknown').describe(
      'The routes to be advertised to the Amazon Web Services network in this Region. Applies to public virtual interfaces.',
    ),
  ),
  'bgpPeers?': type(BGPPeerListSchema).and(
    type('unknown').describe('The BGP peers configured on this virtual interface.'),
  ),
  'region?': type(RegionSchema).and(
    type('unknown').describe(
      'The Amazon Web Services Region where the virtual interface is located.',
    ),
  ),
  'awsDeviceV2?': type(AwsDeviceV2Schema).and(
    type('unknown').describe(
      'The Direct Connect endpoint that terminates the physical connection.',
    ),
  ),
  'awsLogicalDeviceId?': type(AwsLogicalDeviceIdSchema).and(
    type('unknown').describe(
      'The Direct Connect endpoint that terminates the logical connection. This device might be different than the device that terminates the physical connection.',
    ),
  ),
  'tags?': type(TagListSchema).and(
    type('unknown').describe('The tags associated with the virtual interface.'),
  ),
  'siteLinkEnabled?': type(SiteLinkEnabledSchema).and(
    type('unknown').describe('Indicates whether SiteLink is enabled.'),
  ),
})
  .describe('Information about a virtual interface.')
  .configure({ ref: 'VirtualInterface' })

export type VirtualInterface = typeof VirtualInterfaceSchema.infer

export const NewPrivateVirtualInterfaceAllocationSchema = type({
  virtualInterfaceName: type(VirtualInterfaceNameSchema).and(
    type('unknown').describe(
      'The name of the virtual interface assigned by the customer network. The name has a maximum of 100 characters. The following are valid characters: a-z, 0-9 and a hyphen (-).',
    ),
  ),
  vlan: type(VLANSchema).and(type('unknown').describe('The ID of the VLAN.')),
  asn: type(ASNSchema).and(
    type('unknown').describe(
      '<p>The autonomous system (AS) number for Border Gateway Protocol (BGP) configuration.</p> <p>The valid values are 1-2147483647.</p>',
    ),
  ),
  'mtu?': type(MTUSchema).and(
    type('unknown').describe(
      'The maximum transmission unit (MTU), in bytes. The supported values are 1500 and 9001. The default value is 1500.',
    ),
  ),
  'authKey?': type(BGPAuthKeySchema).and(
    type('unknown').describe(
      'The authentication key for BGP configuration. This string has a minimum length of 6 characters and and a maximun lenth of 80 characters.',
    ),
  ),
  'amazonAddress?': type(AmazonAddressSchema).and(
    type('unknown').describe('The IP address assigned to the Amazon interface.'),
  ),
  'addressFamily?': type(AddressFamilySchema).and(
    type('unknown').describe('The address family for the BGP peer.'),
  ),
  'customerAddress?': type(CustomerAddressSchema).and(
    type('unknown').describe('The IP address assigned to the customer interface.'),
  ),
  'tags?': type(TagListSchema).and(
    type('unknown').describe('The tags associated with the private virtual interface.'),
  ),
})
  .describe('Information about a private virtual interface to be provisioned on a connection.')
  .configure({ ref: 'NewPrivateVirtualInterfaceAllocation' })

export type NewPrivateVirtualInterfaceAllocation =
  typeof NewPrivateVirtualInterfaceAllocationSchema.infer

export const AllocatePrivateVirtualInterfaceRequestSchema = type({
  connectionId: type(ConnectionIdSchema).and(
    type('unknown').describe(
      'The ID of the connection on which the private virtual interface is provisioned.',
    ),
  ),
  ownerAccount: type(OwnerAccountSchema).and(
    type('unknown').describe(
      'The ID of the Amazon Web Services account that owns the virtual private interface.',
    ),
  ),
  newPrivateVirtualInterfaceAllocation: type(NewPrivateVirtualInterfaceAllocationSchema).and(
    type('unknown').describe('Information about the private virtual interface.'),
  ),
}).configure({ ref: 'AllocatePrivateVirtualInterfaceRequest' })

export type AllocatePrivateVirtualInterfaceRequest =
  typeof AllocatePrivateVirtualInterfaceRequestSchema.infer

export const NewPublicVirtualInterfaceAllocationSchema = type({
  virtualInterfaceName: type(VirtualInterfaceNameSchema).and(
    type('unknown').describe(
      'The name of the virtual interface assigned by the customer network. The name has a maximum of 100 characters. The following are valid characters: a-z, 0-9 and a hyphen (-).',
    ),
  ),
  vlan: type(VLANSchema).and(type('unknown').describe('The ID of the VLAN.')),
  asn: type(ASNSchema).and(
    type('unknown').describe(
      '<p>The autonomous system (AS) number for Border Gateway Protocol (BGP) configuration.</p> <p>The valid values are 1-2147483647.</p>',
    ),
  ),
  'authKey?': type(BGPAuthKeySchema).and(
    type('unknown').describe(
      'The authentication key for BGP configuration. This string has a minimum length of 6 characters and and a maximun lenth of 80 characters.',
    ),
  ),
  'amazonAddress?': type(AmazonAddressSchema).and(
    type('unknown').describe('The IP address assigned to the Amazon interface.'),
  ),
  'customerAddress?': type(CustomerAddressSchema).and(
    type('unknown').describe('The IP address assigned to the customer interface.'),
  ),
  'addressFamily?': type(AddressFamilySchema).and(
    type('unknown').describe('The address family for the BGP peer.'),
  ),
  'routeFilterPrefixes?': type(RouteFilterPrefixListSchema).and(
    type('unknown').describe(
      'The routes to be advertised to the Amazon Web Services network in this Region. Applies to public virtual interfaces.',
    ),
  ),
  'tags?': type(TagListSchema).and(
    type('unknown').describe('The tags associated with the public virtual interface.'),
  ),
})
  .describe('Information about a public virtual interface to be provisioned on a connection.')
  .configure({ ref: 'NewPublicVirtualInterfaceAllocation' })

export type NewPublicVirtualInterfaceAllocation =
  typeof NewPublicVirtualInterfaceAllocationSchema.infer

export const AllocatePublicVirtualInterfaceRequestSchema = type({
  connectionId: type(ConnectionIdSchema).and(
    type('unknown').describe(
      'The ID of the connection on which the public virtual interface is provisioned.',
    ),
  ),
  ownerAccount: type(OwnerAccountSchema).and(
    type('unknown').describe(
      'The ID of the Amazon Web Services account that owns the public virtual interface.',
    ),
  ),
  newPublicVirtualInterfaceAllocation: type(NewPublicVirtualInterfaceAllocationSchema).and(
    type('unknown').describe('Information about the public virtual interface.'),
  ),
}).configure({ ref: 'AllocatePublicVirtualInterfaceRequest' })

export type AllocatePublicVirtualInterfaceRequest =
  typeof AllocatePublicVirtualInterfaceRequestSchema.infer

export const AllocateTransitVirtualInterfaceResultSchema = type({
  'virtualInterface?': VirtualInterfaceSchema,
}).configure({ ref: 'AllocateTransitVirtualInterfaceResult' })

export type AllocateTransitVirtualInterfaceResult =
  typeof AllocateTransitVirtualInterfaceResultSchema.infer

export const NewTransitVirtualInterfaceAllocationSchema = type({
  'virtualInterfaceName?': type(VirtualInterfaceNameSchema).and(
    type('unknown').describe(
      'The name of the virtual interface assigned by the customer network. The name has a maximum of 100 characters. The following are valid characters: a-z, 0-9 and a hyphen (-).',
    ),
  ),
  'vlan?': type(VLANSchema).and(type('unknown').describe('The ID of the VLAN.')),
  'asn?': type(ASNSchema).and(
    type('unknown').describe(
      '<p>The autonomous system (AS) number for Border Gateway Protocol (BGP) configuration.</p> <p>The valid values are 1-2147483647.</p>',
    ),
  ),
  'mtu?': type(MTUSchema).and(
    type('unknown').describe(
      'The maximum transmission unit (MTU), in bytes. The supported values are 1500 and 9001. The default value is 1500. ',
    ),
  ),
  'authKey?': type(BGPAuthKeySchema).and(
    type('unknown').describe(
      'The authentication key for BGP configuration. This string has a minimum length of 6 characters and and a maximun lenth of 80 characters.',
    ),
  ),
  'amazonAddress?': type(AmazonAddressSchema).and(
    type('unknown').describe('The IP address assigned to the Amazon interface.'),
  ),
  'customerAddress?': type(CustomerAddressSchema).and(
    type('unknown').describe('The IP address assigned to the customer interface.'),
  ),
  'addressFamily?': type(AddressFamilySchema).and(
    type('unknown').describe('The address family for the BGP peer.'),
  ),
  'tags?': type(TagListSchema).and(
    type('unknown').describe('The tags associated with the transitive virtual interface.'),
  ),
})
  .describe('Information about a transit virtual interface to be provisioned on a connection.')
  .configure({ ref: 'NewTransitVirtualInterfaceAllocation' })

export type NewTransitVirtualInterfaceAllocation =
  typeof NewTransitVirtualInterfaceAllocationSchema.infer

export const AllocateTransitVirtualInterfaceRequestSchema = type({
  connectionId: type(ConnectionIdSchema).and(
    type('unknown').describe(
      'The ID of the connection on which the transit virtual interface is provisioned.',
    ),
  ),
  ownerAccount: type(OwnerAccountSchema).and(
    type('unknown').describe(
      'The ID of the Amazon Web Services account that owns the transit virtual interface.',
    ),
  ),
  newTransitVirtualInterfaceAllocation: type(NewTransitVirtualInterfaceAllocationSchema).and(
    type('unknown').describe('Information about the transit virtual interface.'),
  ),
}).configure({ ref: 'AllocateTransitVirtualInterfaceRequest' })

export type AllocateTransitVirtualInterfaceRequest =
  typeof AllocateTransitVirtualInterfaceRequestSchema.infer

export const AssociateConnectionWithLagRequestSchema = type({
  connectionId: type(ConnectionIdSchema).and(type('unknown').describe('The ID of the connection.')),
  lagId: type(LagIdSchema).and(
    type('unknown').describe('The ID of the LAG with which to associate the connection.'),
  ),
}).configure({ ref: 'AssociateConnectionWithLagRequest' })

export type AssociateConnectionWithLagRequest = typeof AssociateConnectionWithLagRequestSchema.infer

export const AssociateHostedConnectionRequestSchema = type({
  connectionId: type(ConnectionIdSchema).and(
    type('unknown').describe('The ID of the hosted connection.'),
  ),
  parentConnectionId: type(ConnectionIdSchema).and(
    type('unknown').describe('The ID of the interconnect or the LAG.'),
  ),
}).configure({ ref: 'AssociateHostedConnectionRequest' })

export type AssociateHostedConnectionRequest = typeof AssociateHostedConnectionRequestSchema.infer

export const AssociateMacSecKeyResponseSchema = type({
  'connectionId?': type(ConnectionIdSchema).and(
    type('unknown').describe(
      'The ID of the dedicated connection (dxcon-xxxx), or the ID of the LAG (dxlag-xxxx).',
    ),
  ),
  'macSecKeys?': type(MacSecKeyListSchema).and(
    type('unknown').describe(
      'The MAC Security (MACsec) security keys associated with the dedicated connection.',
    ),
  ),
}).configure({ ref: 'AssociateMacSecKeyResponse' })

export type AssociateMacSecKeyResponse = typeof AssociateMacSecKeyResponseSchema.infer

export const CakSchema = type('string').configure({ ref: 'Cak' })

export type Cak = typeof CakSchema.infer

export const AssociateMacSecKeyRequestSchema = type({
  connectionId: type(ConnectionIdSchema).and(
    type('unknown').describe(
      '<p>The ID of the dedicated connection (dxcon-xxxx), or the ID of the LAG (dxlag-xxxx).</p> <p>You can use <a>DescribeConnections</a> or <a>DescribeLags</a> to retrieve connection ID.</p>',
    ),
  ),
  'secretARN?': type(SecretARNSchema).and(
    type('unknown').describe(
      '<p>The Amazon Resource Name (ARN) of the MAC Security (MACsec) secret key to associate with the dedicated connection.</p> <p>You can use <a>DescribeConnections</a> or <a>DescribeLags</a> to retrieve the MAC Security (MACsec) secret key.</p> <p>If you use this request parameter, you do not use the <code>ckn</code> and <code>cak</code> request parameters.</p>',
    ),
  ),
  'ckn?': type(CknSchema).and(
    type('unknown').describe(
      '<p>The MAC Security (MACsec) CKN to associate with the dedicated connection.</p> <p>You can create the CKN/CAK pair using an industry standard tool.</p> <p> The valid values are 64 hexadecimal characters (0-9, A-E).</p> <p>If you use this request parameter, you must use the <code>cak</code> request parameter and not use the <code>secretARN</code> request parameter.</p>',
    ),
  ),
  'cak?': type(CakSchema).and(
    type('unknown').describe(
      '<p>The MAC Security (MACsec) CAK to associate with the dedicated connection.</p> <p>You can create the CKN/CAK pair using an industry standard tool.</p> <p> The valid values are 64 hexadecimal characters (0-9, A-E).</p> <p>If you use this request parameter, you must use the <code>ckn</code> request parameter and not use the <code>secretARN</code> request parameter.</p>',
    ),
  ),
}).configure({ ref: 'AssociateMacSecKeyRequest' })

export type AssociateMacSecKeyRequest = typeof AssociateMacSecKeyRequestSchema.infer

export const AssociateVirtualInterfaceRequestSchema = type({
  virtualInterfaceId: type(VirtualInterfaceIdSchema).and(
    type('unknown').describe('The ID of the virtual interface.'),
  ),
  connectionId: type(ConnectionIdSchema).and(
    type('unknown').describe('The ID of the LAG or connection.'),
  ),
}).configure({ ref: 'AssociateVirtualInterfaceRequest' })

export type AssociateVirtualInterfaceRequest = typeof AssociateVirtualInterfaceRequestSchema.infer

export const ConfirmConnectionResponseSchema = type({
  'connectionState?': type(ConnectionStateSchema).and(
    type('unknown').describe(
      '<p>The state of the connection. The following are the possible values:</p> <ul> <li> <p> <code>ordering</code>: The initial state of a hosted connection provisioned on an interconnect. The connection stays in the ordering state until the owner of the hosted connection confirms or declines the connection order.</p> </li> <li> <p> <code>requested</code>: The initial state of a standard connection. The connection stays in the requested state until the Letter of Authorization (LOA) is sent to the customer.</p> </li> <li> <p> <code>pending</code>: The connection has been approved and is being initialized.</p> </li> <li> <p> <code>available</code>: The network link is up and the connection is ready for use.</p> </li> <li> <p> <code>down</code>: The network link is down.</p> </li> <li> <p> <code>deleting</code>: The connection is being deleted.</p> </li> <li> <p> <code>deleted</code>: The connection has been deleted.</p> </li> <li> <p> <code>rejected</code>: A hosted connection in the <code>ordering</code> state enters the <code>rejected</code> state if it is deleted by the customer.</p> </li> <li> <p> <code>unknown</code>: The state of the connection is not available.</p> </li> </ul>',
    ),
  ),
}).configure({ ref: 'ConfirmConnectionResponse' })

export type ConfirmConnectionResponse = typeof ConfirmConnectionResponseSchema.infer

export const ConfirmConnectionRequestSchema = type({
  connectionId: type(ConnectionIdSchema).and(
    type('unknown').describe('The ID of the hosted connection.'),
  ),
}).configure({ ref: 'ConfirmConnectionRequest' })

export type ConfirmConnectionRequest = typeof ConfirmConnectionRequestSchema.infer

export const StatusSchema = type('string')
  .narrow((data, ctx) => [...data].length <= 30 || ctx.mustBe('at most 30 characters'))
  .configure({ ref: 'Status' })

export type Status = typeof StatusSchema.infer

export const ConfirmCustomerAgreementResponseSchema = type({
  'status?': type(StatusSchema).and(
    type('unknown').describe(
      ' The status of the customer agreement when the connection was created. This will be either <code>signed</code> or <code>unsigned</code>. ',
    ),
  ),
}).configure({ ref: 'ConfirmCustomerAgreementResponse' })

export type ConfirmCustomerAgreementResponse = typeof ConfirmCustomerAgreementResponseSchema.infer

export const AgreementNameSchema = type('string')
  .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
  .configure({ ref: 'AgreementName' })

export type AgreementName = typeof AgreementNameSchema.infer

export const ConfirmCustomerAgreementRequestSchema = type({
  'agreementName?': type(AgreementNameSchema).and(
    type('unknown').describe(' The name of the customer agreement. '),
  ),
}).configure({ ref: 'ConfirmCustomerAgreementRequest' })

export type ConfirmCustomerAgreementRequest = typeof ConfirmCustomerAgreementRequestSchema.infer

export const ConfirmPrivateVirtualInterfaceResponseSchema = type({
  'virtualInterfaceState?': type(VirtualInterfaceStateSchema).and(
    type('unknown').describe(
      '<p>The state of the virtual interface. The following are the possible values:</p> <ul> <li> <p> <code>confirming</code>: The creation of the virtual interface is pending confirmation from the virtual interface owner. If the owner of the virtual interface is different from the owner of the connection on which it is provisioned, then the virtual interface will remain in this state until it is confirmed by the virtual interface owner.</p> </li> <li> <p> <code>verifying</code>: This state only applies to public virtual interfaces. Each public virtual interface needs validation before the virtual interface can be created.</p> </li> <li> <p> <code>pending</code>: A virtual interface is in this state from the time that it is created until the virtual interface is ready to forward traffic.</p> </li> <li> <p> <code>available</code>: A virtual interface that is able to forward traffic.</p> </li> <li> <p> <code>down</code>: A virtual interface that is BGP down.</p> </li> <li> <p> <code>deleting</code>: A virtual interface is in this state immediately after calling <a>DeleteVirtualInterface</a> until it can no longer forward traffic.</p> </li> <li> <p> <code>deleted</code>: A virtual interface that cannot forward traffic.</p> </li> <li> <p> <code>rejected</code>: The virtual interface owner has declined creation of the virtual interface. If a virtual interface in the <code>Confirming</code> state is deleted by the virtual interface owner, the virtual interface enters the <code>Rejected</code> state.</p> </li> <li> <p> <code>unknown</code>: The state of the virtual interface is not available.</p> </li> </ul>',
    ),
  ),
}).configure({ ref: 'ConfirmPrivateVirtualInterfaceResponse' })

export type ConfirmPrivateVirtualInterfaceResponse =
  typeof ConfirmPrivateVirtualInterfaceResponseSchema.infer

export const ConfirmPrivateVirtualInterfaceRequestSchema = type({
  virtualInterfaceId: type(VirtualInterfaceIdSchema).and(
    type('unknown').describe('The ID of the virtual interface.'),
  ),
  'virtualGatewayId?': type(VirtualGatewayIdSchema).and(
    type('unknown').describe('The ID of the virtual private gateway.'),
  ),
  'directConnectGatewayId?': type(DirectConnectGatewayIdSchema).and(
    type('unknown').describe('The ID of the Direct Connect gateway.'),
  ),
}).configure({ ref: 'ConfirmPrivateVirtualInterfaceRequest' })

export type ConfirmPrivateVirtualInterfaceRequest =
  typeof ConfirmPrivateVirtualInterfaceRequestSchema.infer

export const ConfirmPublicVirtualInterfaceResponseSchema = type({
  'virtualInterfaceState?': type(VirtualInterfaceStateSchema).and(
    type('unknown').describe(
      '<p>The state of the virtual interface. The following are the possible values:</p> <ul> <li> <p> <code>confirming</code>: The creation of the virtual interface is pending confirmation from the virtual interface owner. If the owner of the virtual interface is different from the owner of the connection on which it is provisioned, then the virtual interface will remain in this state until it is confirmed by the virtual interface owner.</p> </li> <li> <p> <code>verifying</code>: This state only applies to public virtual interfaces. Each public virtual interface needs validation before the virtual interface can be created.</p> </li> <li> <p> <code>pending</code>: A virtual interface is in this state from the time that it is created until the virtual interface is ready to forward traffic.</p> </li> <li> <p> <code>available</code>: A virtual interface that is able to forward traffic.</p> </li> <li> <p> <code>down</code>: A virtual interface that is BGP down.</p> </li> <li> <p> <code>deleting</code>: A virtual interface is in this state immediately after calling <a>DeleteVirtualInterface</a> until it can no longer forward traffic.</p> </li> <li> <p> <code>deleted</code>: A virtual interface that cannot forward traffic.</p> </li> <li> <p> <code>rejected</code>: The virtual interface owner has declined creation of the virtual interface. If a virtual interface in the <code>Confirming</code> state is deleted by the virtual interface owner, the virtual interface enters the <code>Rejected</code> state.</p> </li> <li> <p> <code>unknown</code>: The state of the virtual interface is not available.</p> </li> </ul>',
    ),
  ),
}).configure({ ref: 'ConfirmPublicVirtualInterfaceResponse' })

export type ConfirmPublicVirtualInterfaceResponse =
  typeof ConfirmPublicVirtualInterfaceResponseSchema.infer

export const ConfirmPublicVirtualInterfaceRequestSchema = type({
  virtualInterfaceId: type(VirtualInterfaceIdSchema).and(
    type('unknown').describe('The ID of the virtual interface.'),
  ),
}).configure({ ref: 'ConfirmPublicVirtualInterfaceRequest' })

export type ConfirmPublicVirtualInterfaceRequest =
  typeof ConfirmPublicVirtualInterfaceRequestSchema.infer

export const ConfirmTransitVirtualInterfaceResponseSchema = type({
  'virtualInterfaceState?': type(VirtualInterfaceStateSchema).and(
    type('unknown').describe(
      '<p>The state of the virtual interface. The following are the possible values:</p> <ul> <li> <p> <code>confirming</code>: The creation of the virtual interface is pending confirmation from the virtual interface owner. If the owner of the virtual interface is different from the owner of the connection on which it is provisioned, then the virtual interface will remain in this state until it is confirmed by the virtual interface owner.</p> </li> <li> <p> <code>verifying</code>: This state only applies to public virtual interfaces. Each public virtual interface needs validation before the virtual interface can be created.</p> </li> <li> <p> <code>pending</code>: A virtual interface is in this state from the time that it is created until the virtual interface is ready to forward traffic.</p> </li> <li> <p> <code>available</code>: A virtual interface that is able to forward traffic.</p> </li> <li> <p> <code>down</code>: A virtual interface that is BGP down.</p> </li> <li> <p> <code>deleting</code>: A virtual interface is in this state immediately after calling <a>DeleteVirtualInterface</a> until it can no longer forward traffic.</p> </li> <li> <p> <code>deleted</code>: A virtual interface that cannot forward traffic.</p> </li> <li> <p> <code>rejected</code>: The virtual interface owner has declined creation of the virtual interface. If a virtual interface in the <code>Confirming</code> state is deleted by the virtual interface owner, the virtual interface enters the <code>Rejected</code> state.</p> </li> <li> <p> <code>unknown</code>: The state of the virtual interface is not available.</p> </li> </ul>',
    ),
  ),
}).configure({ ref: 'ConfirmTransitVirtualInterfaceResponse' })

export type ConfirmTransitVirtualInterfaceResponse =
  typeof ConfirmTransitVirtualInterfaceResponseSchema.infer

export const ConfirmTransitVirtualInterfaceRequestSchema = type({
  virtualInterfaceId: type(VirtualInterfaceIdSchema).and(
    type('unknown').describe('The ID of the virtual interface.'),
  ),
  directConnectGatewayId: type(DirectConnectGatewayIdSchema).and(
    type('unknown').describe('The ID of the Direct Connect gateway.'),
  ),
}).configure({ ref: 'ConfirmTransitVirtualInterfaceRequest' })

export type ConfirmTransitVirtualInterfaceRequest =
  typeof ConfirmTransitVirtualInterfaceRequestSchema.infer

export const CreateBGPPeerResponseSchema = type({
  'virtualInterface?': type(VirtualInterfaceSchema).and(
    type('unknown').describe('The virtual interface.'),
  ),
}).configure({ ref: 'CreateBGPPeerResponse' })

export type CreateBGPPeerResponse = typeof CreateBGPPeerResponseSchema.infer

export const NewBGPPeerSchema = type({
  'asn?': type(ASNSchema).and(
    type('unknown').describe(
      'The autonomous system (AS) number for Border Gateway Protocol (BGP) configuration.',
    ),
  ),
  'authKey?': type(BGPAuthKeySchema).and(
    type('unknown').describe(
      'The authentication key for BGP configuration. This string has a minimum length of 6 characters and and a maximun lenth of 80 characters.',
    ),
  ),
  'addressFamily?': type(AddressFamilySchema).and(
    type('unknown').describe('The address family for the BGP peer.'),
  ),
  'amazonAddress?': type(AmazonAddressSchema).and(
    type('unknown').describe('The IP address assigned to the Amazon interface.'),
  ),
  'customerAddress?': type(CustomerAddressSchema).and(
    type('unknown').describe('The IP address assigned to the customer interface.'),
  ),
})
  .describe('Information about a new BGP peer.')
  .configure({ ref: 'NewBGPPeer' })

export type NewBGPPeer = typeof NewBGPPeerSchema.infer

export const CreateBGPPeerRequestSchema = type({
  'virtualInterfaceId?': type(VirtualInterfaceIdSchema).and(
    type('unknown').describe('The ID of the virtual interface.'),
  ),
  'newBGPPeer?': type(NewBGPPeerSchema).and(
    type('unknown').describe('Information about the BGP peer.'),
  ),
}).configure({ ref: 'CreateBGPPeerRequest' })

export type CreateBGPPeerRequest = typeof CreateBGPPeerRequestSchema.infer

export const RequestMACSecSchema = type('boolean').configure({ ref: 'RequestMACSec' })

export type RequestMACSec = typeof RequestMACSecSchema.infer

export const CreateConnectionRequestSchema = type({
  location: type(LocationCodeSchema).and(
    type('unknown').describe('The location of the connection.'),
  ),
  bandwidth: type(BandwidthSchema).and(
    type('unknown').describe('The bandwidth of the connection.'),
  ),
  connectionName: type(ConnectionNameSchema).and(
    type('unknown').describe('The name of the connection.'),
  ),
  'lagId?': type(LagIdSchema).and(type('unknown').describe('The ID of the LAG.')),
  'tags?': type(TagListSchema).and(type('unknown').describe('The tags to associate with the lag.')),
  'providerName?': type(ProviderNameSchema).and(
    type('unknown').describe(
      'The name of the service provider associated with the requested connection.',
    ),
  ),
  'requestMACSec?': type(RequestMACSecSchema).and(
    type('unknown').describe(
      '<p>Indicates whether you want the connection to support MAC Security (MACsec).</p> <p>MAC Security (MACsec) is only available on dedicated connections. For information about MAC Security (MACsec) prerequisties, see <a href="https://docs.aws.amazon.com/directconnect/latest/UserGuide/direct-connect-mac-sec-getting-started.html#mac-sec-prerequisites">MACsec prerequisties</a> in the <i>Direct Connect User Guide</i>.</p>',
    ),
  ),
}).configure({ ref: 'CreateConnectionRequest' })

export type CreateConnectionRequest = typeof CreateConnectionRequestSchema.infer

export const DirectConnectGatewayNameSchema = type('string').configure({
  ref: 'DirectConnectGatewayName',
})

export type DirectConnectGatewayName = typeof DirectConnectGatewayNameSchema.infer

export const DirectConnectGatewayStateSchema = type(
  "'pending' | 'available' | 'deleting' | 'deleted'",
).configure({ ref: 'DirectConnectGatewayState' })

export type DirectConnectGatewayState = typeof DirectConnectGatewayStateSchema.infer

export const DirectConnectGatewaySchema = type({
  'directConnectGatewayId?': type(DirectConnectGatewayIdSchema).and(
    type('unknown').describe('The ID of the Direct Connect gateway.'),
  ),
  'directConnectGatewayName?': type(DirectConnectGatewayNameSchema).and(
    type('unknown').describe('The name of the Direct Connect gateway.'),
  ),
  'amazonSideAsn?': type(LongAsnSchema).and(
    type('unknown').describe(
      'The autonomous system number (ASN) for the Amazon side of the connection.',
    ),
  ),
  'ownerAccount?': type(OwnerAccountSchema).and(
    type('unknown').describe(
      'The ID of the Amazon Web Services account that owns the Direct Connect gateway.',
    ),
  ),
  'directConnectGatewayState?': type(DirectConnectGatewayStateSchema).and(
    type('unknown').describe(
      '<p>The state of the Direct Connect gateway. The following are the possible values:</p> <ul> <li> <p> <code>pending</code>: The initial state after calling <a>CreateDirectConnectGateway</a>.</p> </li> <li> <p> <code>available</code>: The Direct Connect gateway is ready for use.</p> </li> <li> <p> <code>deleting</code>: The initial state after calling <a>DeleteDirectConnectGateway</a>.</p> </li> <li> <p> <code>deleted</code>: The Direct Connect gateway is deleted and cannot pass traffic.</p> </li> </ul>',
    ),
  ),
  'stateChangeError?': type(StateChangeErrorSchema).and(
    type('unknown').describe('The error message if the state of an object failed to advance.'),
  ),
})
  .describe(
    'Information about a Direct Connect gateway, which enables you to connect virtual interfaces and virtual private gateway or transit gateways.',
  )
  .configure({ ref: 'DirectConnectGateway' })

export type DirectConnectGateway = typeof DirectConnectGatewaySchema.infer

export const CreateDirectConnectGatewayResultSchema = type({
  'directConnectGateway?': type(DirectConnectGatewaySchema).and(
    type('unknown').describe('The Direct Connect gateway.'),
  ),
}).configure({ ref: 'CreateDirectConnectGatewayResult' })

export type CreateDirectConnectGatewayResult = typeof CreateDirectConnectGatewayResultSchema.infer

export const CreateDirectConnectGatewayRequestSchema = type({
  directConnectGatewayName: type(DirectConnectGatewayNameSchema).and(
    type('unknown').describe('The name of the Direct Connect gateway.'),
  ),
  'amazonSideAsn?': type(LongAsnSchema).and(
    type('unknown').describe(
      'The autonomous system number (ASN) for Border Gateway Protocol (BGP) to be configured on the Amazon side of the connection. The ASN must be in the private range of 64,512 to 65,534 or 4,200,000,000 to 4,294,967,294. The default is 64512.',
    ),
  ),
}).configure({ ref: 'CreateDirectConnectGatewayRequest' })

export type CreateDirectConnectGatewayRequest = typeof CreateDirectConnectGatewayRequestSchema.infer

export const CreateDirectConnectGatewayAssociationResultSchema = type({
  'directConnectGatewayAssociation?': type(DirectConnectGatewayAssociationSchema).and(
    type('unknown').describe('The association to be created.'),
  ),
}).configure({ ref: 'CreateDirectConnectGatewayAssociationResult' })

export type CreateDirectConnectGatewayAssociationResult =
  typeof CreateDirectConnectGatewayAssociationResultSchema.infer

export const GatewayIdToAssociateSchema = type('string').configure({ ref: 'GatewayIdToAssociate' })

export type GatewayIdToAssociate = typeof GatewayIdToAssociateSchema.infer

export const CreateDirectConnectGatewayAssociationRequestSchema = type({
  directConnectGatewayId: type(DirectConnectGatewayIdSchema).and(
    type('unknown').describe('The ID of the Direct Connect gateway.'),
  ),
  'gatewayId?': type(GatewayIdToAssociateSchema).and(
    type('unknown').describe('The ID of the virtual private gateway or transit gateway.'),
  ),
  'addAllowedPrefixesToDirectConnectGateway?': type(RouteFilterPrefixListSchema).and(
    type('unknown').describe(
      '<p>The Amazon VPC prefixes to advertise to the Direct Connect gateway</p> <p>This parameter is required when you create an association to a transit gateway.</p> <p>For information about how to set the prefixes, see <a href="https://docs.aws.amazon.com/directconnect/latest/UserGuide/multi-account-associate-vgw.html#allowed-prefixes">Allowed Prefixes</a> in the <i>Direct Connect User Guide</i>.</p>',
    ),
  ),
  'virtualGatewayId?': type(VirtualGatewayIdSchema).and(
    type('unknown').describe('The ID of the virtual private gateway.'),
  ),
}).configure({ ref: 'CreateDirectConnectGatewayAssociationRequest' })

export type CreateDirectConnectGatewayAssociationRequest =
  typeof CreateDirectConnectGatewayAssociationRequestSchema.infer

export const DirectConnectGatewayAssociationProposalStateSchema = type(
  "'requested' | 'accepted' | 'deleted'",
).configure({ ref: 'DirectConnectGatewayAssociationProposalState' })

export type DirectConnectGatewayAssociationProposalState =
  typeof DirectConnectGatewayAssociationProposalStateSchema.infer

export const DirectConnectGatewayAssociationProposalSchema = type({
  'proposalId?': type(DirectConnectGatewayAssociationProposalIdSchema).and(
    type('unknown').describe('The ID of the association proposal.'),
  ),
  'directConnectGatewayId?': type(DirectConnectGatewayIdSchema).and(
    type('unknown').describe('The ID of the Direct Connect gateway.'),
  ),
  'directConnectGatewayOwnerAccount?': type(OwnerAccountSchema).and(
    type('unknown').describe(
      'The ID of the Amazon Web Services account that owns the Direct Connect gateway.',
    ),
  ),
  'proposalState?': type(DirectConnectGatewayAssociationProposalStateSchema).and(
    type('unknown').describe(
      '<p>The state of the proposal. The following are possible values:</p> <ul> <li> <p> <code>accepted</code>: The proposal has been accepted. The Direct Connect gateway association is available to use in this state.</p> </li> <li> <p> <code>deleted</code>: The proposal has been deleted by the owner that made the proposal. The Direct Connect gateway association cannot be used in this state.</p> </li> <li> <p> <code>requested</code>: The proposal has been requested. The Direct Connect gateway association cannot be used in this state.</p> </li> </ul>',
    ),
  ),
  'associatedGateway?': type(AssociatedGatewaySchema).and(
    type('unknown').describe('Information about the associated gateway.'),
  ),
  'existingAllowedPrefixesToDirectConnectGateway?': type(RouteFilterPrefixListSchema).and(
    type('unknown').describe(
      'The existing Amazon VPC prefixes advertised to the Direct Connect gateway.',
    ),
  ),
  'requestedAllowedPrefixesToDirectConnectGateway?': type(RouteFilterPrefixListSchema).and(
    type('unknown').describe('The Amazon VPC prefixes to advertise to the Direct Connect gateway.'),
  ),
})
  .describe(
    'Information about the proposal request to attach a virtual private gateway to a Direct Connect gateway. ',
  )
  .configure({ ref: 'DirectConnectGatewayAssociationProposal' })

export type DirectConnectGatewayAssociationProposal =
  typeof DirectConnectGatewayAssociationProposalSchema.infer

export const CreateDirectConnectGatewayAssociationProposalResultSchema = type({
  'directConnectGatewayAssociationProposal?': type(
    DirectConnectGatewayAssociationProposalSchema,
  ).and(type('unknown').describe('Information about the Direct Connect gateway proposal.')),
}).configure({ ref: 'CreateDirectConnectGatewayAssociationProposalResult' })

export type CreateDirectConnectGatewayAssociationProposalResult =
  typeof CreateDirectConnectGatewayAssociationProposalResultSchema.infer

export const CreateDirectConnectGatewayAssociationProposalRequestSchema = type({
  directConnectGatewayId: type(DirectConnectGatewayIdSchema).and(
    type('unknown').describe('The ID of the Direct Connect gateway.'),
  ),
  directConnectGatewayOwnerAccount: type(OwnerAccountSchema).and(
    type('unknown').describe(
      'The ID of the Amazon Web Services account that owns the Direct Connect gateway.',
    ),
  ),
  gatewayId: type(GatewayIdToAssociateSchema).and(
    type('unknown').describe('The ID of the virtual private gateway or transit gateway.'),
  ),
  'addAllowedPrefixesToDirectConnectGateway?': type(RouteFilterPrefixListSchema).and(
    type('unknown').describe('The Amazon VPC prefixes to advertise to the Direct Connect gateway.'),
  ),
  'removeAllowedPrefixesToDirectConnectGateway?': type(RouteFilterPrefixListSchema).and(
    type('unknown').describe(
      'The Amazon VPC prefixes to no longer advertise to the Direct Connect gateway.',
    ),
  ),
}).configure({ ref: 'CreateDirectConnectGatewayAssociationProposalRequest' })

export type CreateDirectConnectGatewayAssociationProposalRequest =
  typeof CreateDirectConnectGatewayAssociationProposalRequestSchema.infer

export const InterconnectNameSchema = type('string').configure({ ref: 'InterconnectName' })

export type InterconnectName = typeof InterconnectNameSchema.infer

export const InterconnectStateSchema = type(
  "'requested' | 'pending' | 'available' | 'down' | 'deleting' | 'deleted' | 'unknown'",
).configure({ ref: 'InterconnectState' })

export type InterconnectState = typeof InterconnectStateSchema.infer

export const InterconnectSchema = type({
  'interconnectId?': type(InterconnectIdSchema).and(
    type('unknown').describe('The ID of the interconnect.'),
  ),
  'interconnectName?': type(InterconnectNameSchema).and(
    type('unknown').describe('The name of the interconnect.'),
  ),
  'interconnectState?': type(InterconnectStateSchema).and(
    type('unknown').describe(
      '<p>The state of the interconnect. The following are the possible values:</p> <ul> <li> <p> <code>requested</code>: The initial state of an interconnect. The interconnect stays in the requested state until the Letter of Authorization (LOA) is sent to the customer.</p> </li> <li> <p> <code>pending</code>: The interconnect is approved, and is being initialized.</p> </li> <li> <p> <code>available</code>: The network link is up, and the interconnect is ready for use.</p> </li> <li> <p> <code>down</code>: The network link is down.</p> </li> <li> <p> <code>deleting</code>: The interconnect is being deleted.</p> </li> <li> <p> <code>deleted</code>: The interconnect is deleted.</p> </li> <li> <p> <code>unknown</code>: The state of the interconnect is not available.</p> </li> </ul>',
    ),
  ),
  'region?': type(RegionSchema).and(
    type('unknown').describe('The Amazon Web Services Region where the connection is located.'),
  ),
  'location?': type(LocationCodeSchema).and(
    type('unknown').describe('The location of the connection.'),
  ),
  'bandwidth?': type(BandwidthSchema).and(
    type('unknown').describe('The bandwidth of the connection.'),
  ),
  'loaIssueTime?': type(LoaIssueTimeSchema).and(
    type('unknown').describe(
      'The time of the most recent call to <a>DescribeLoa</a> for this connection.',
    ),
  ),
  'lagId?': type(LagIdSchema).and(type('unknown').describe('The ID of the LAG.')),
  'awsDevice?': type(AwsDeviceSchema).and(
    type('unknown').describe(
      'The Direct Connect endpoint on which the physical connection terminates.',
    ),
  ),
  'jumboFrameCapable?': type(JumboFrameCapableSchema).and(
    type('unknown').describe('Indicates whether jumbo frames (9001 MTU) are supported.'),
  ),
  'awsDeviceV2?': type(AwsDeviceV2Schema).and(
    type('unknown').describe(
      'The Direct Connect endpoint that terminates the physical connection.',
    ),
  ),
  'awsLogicalDeviceId?': type(AwsLogicalDeviceIdSchema).and(
    type('unknown').describe(
      'The Direct Connect endpoint that terminates the logical connection. This device might be different than the device that terminates the physical connection.',
    ),
  ),
  'hasLogicalRedundancy?': type(HasLogicalRedundancySchema).and(
    type('unknown').describe(
      'Indicates whether the interconnect supports a secondary BGP in the same address family (IPv4/IPv6).',
    ),
  ),
  'tags?': type(TagListSchema).and(
    type('unknown').describe('The tags associated with the interconnect.'),
  ),
  'providerName?': type(ProviderNameSchema).and(
    type('unknown').describe('The name of the service provider associated with the interconnect.'),
  ),
})
  .describe('Information about an interconnect.')
  .configure({ ref: 'Interconnect' })

export type Interconnect = typeof InterconnectSchema.infer

export const CreateInterconnectRequestSchema = type({
  interconnectName: type(InterconnectNameSchema).and(
    type('unknown').describe('The name of the interconnect.'),
  ),
  bandwidth: type(BandwidthSchema).and(
    type('unknown').describe('The port bandwidth, in Gbps. The possible values are 1 and 10.'),
  ),
  location: type(LocationCodeSchema).and(
    type('unknown').describe('The location of the interconnect.'),
  ),
  'lagId?': type(LagIdSchema).and(type('unknown').describe('The ID of the LAG.')),
  'tags?': type(TagListSchema).and(
    type('unknown').describe('The tags to associate with the interconnect.'),
  ),
  'providerName?': type(ProviderNameSchema).and(
    type('unknown').describe('The name of the service provider associated with the interconnect.'),
  ),
}).configure({ ref: 'CreateInterconnectRequest' })

export type CreateInterconnectRequest = typeof CreateInterconnectRequestSchema.infer

export const CountSchema = type('number.integer').configure({ ref: 'Count' })

export type Count = typeof CountSchema.infer

export const LagNameSchema = type('string').configure({ ref: 'LagName' })

export type LagName = typeof LagNameSchema.infer

export const LagStateSchema = type(
  "'requested' | 'pending' | 'available' | 'down' | 'deleting' | 'deleted' | 'unknown'",
).configure({ ref: 'LagState' })

export type LagState = typeof LagStateSchema.infer

export const ConnectionListSchema = type(ConnectionSchema)
  .array()
  .configure({ ref: 'ConnectionList' })

export type ConnectionList = typeof ConnectionListSchema.infer

export const BooleanFlagSchema = type('boolean').configure({ ref: 'BooleanFlag' })

export type BooleanFlag = typeof BooleanFlagSchema.infer

export const LagSchema = type({
  'connectionsBandwidth?': type(BandwidthSchema).and(
    type('unknown').describe(
      'The individual bandwidth of the physical connections bundled by the LAG. The possible values are 1Gbps and 10Gbps. ',
    ),
  ),
  'numberOfConnections?': type(CountSchema).and(
    type('unknown').describe(
      'The number of physical dedicated connections bundled by the LAG, up to a maximum of 10.',
    ),
  ),
  'lagId?': type(LagIdSchema).and(type('unknown').describe('The ID of the LAG.')),
  'ownerAccount?': type(OwnerAccountSchema).and(
    type('unknown').describe('The ID of the Amazon Web Services account that owns the LAG.'),
  ),
  'lagName?': type(LagNameSchema).and(type('unknown').describe('The name of the LAG.')),
  'lagState?': type(LagStateSchema).and(
    type('unknown').describe(
      '<p>The state of the LAG. The following are the possible values:</p> <ul> <li> <p> <code>requested</code>: The initial state of a LAG. The LAG stays in the requested state until the Letter of Authorization (LOA) is available.</p> </li> <li> <p> <code>pending</code>: The LAG has been approved and is being initialized.</p> </li> <li> <p> <code>available</code>: The network link is established and the LAG is ready for use.</p> </li> <li> <p> <code>down</code>: The network link is down.</p> </li> <li> <p> <code>deleting</code>: The LAG is being deleted.</p> </li> <li> <p> <code>deleted</code>: The LAG is deleted.</p> </li> <li> <p> <code>unknown</code>: The state of the LAG is not available.</p> </li> </ul>',
    ),
  ),
  'location?': type(LocationCodeSchema).and(type('unknown').describe('The location of the LAG.')),
  'region?': type(RegionSchema).and(
    type('unknown').describe('The Amazon Web Services Region where the connection is located.'),
  ),
  'minimumLinks?': type(CountSchema).and(
    type('unknown').describe(
      'The minimum number of physical dedicated connections that must be operational for the LAG itself to be operational.',
    ),
  ),
  'awsDevice?': type(AwsDeviceSchema).and(
    type('unknown').describe('The Direct Connect endpoint that hosts the LAG.'),
  ),
  'awsDeviceV2?': type(AwsDeviceV2Schema).and(
    type('unknown').describe('The Direct Connect endpoint that hosts the LAG.'),
  ),
  'awsLogicalDeviceId?': type(AwsLogicalDeviceIdSchema).and(
    type('unknown').describe(
      'The Direct Connect endpoint that terminates the logical connection. This device might be different than the device that terminates the physical connection.',
    ),
  ),
  'connections?': type(ConnectionListSchema).and(
    type('unknown').describe('The connections bundled by the LAG.'),
  ),
  'allowsHostedConnections?': type(BooleanFlagSchema).and(
    type('unknown').describe('Indicates whether the LAG can host other connections.'),
  ),
  'jumboFrameCapable?': type(JumboFrameCapableSchema).and(
    type('unknown').describe('Indicates whether jumbo frames (9001 MTU) are supported.'),
  ),
  'hasLogicalRedundancy?': type(HasLogicalRedundancySchema).and(
    type('unknown').describe(
      'Indicates whether the LAG supports a secondary BGP peer in the same address family (IPv4/IPv6).',
    ),
  ),
  'tags?': type(TagListSchema).and(type('unknown').describe('The tags associated with the LAG.')),
  'providerName?': type(ProviderNameSchema).and(
    type('unknown').describe('The name of the service provider associated with the LAG.'),
  ),
  'macSecCapable?': type(MacSecCapableSchema).and(
    type('unknown').describe('Indicates whether the LAG supports MAC Security (MACsec).'),
  ),
  'encryptionMode?': type(EncryptionModeSchema).and(
    type('unknown').describe(
      '<p>The LAG MAC Security (MACsec) encryption mode.</p> <p>The valid values are <code>no_encrypt</code>, <code>should_encrypt</code>, and <code>must_encrypt</code>.</p>',
    ),
  ),
  'macSecKeys?': type(MacSecKeyListSchema).and(
    type('unknown').describe('The MAC Security (MACsec) security keys associated with the LAG.'),
  ),
})
  .describe('Information about a link aggregation group (LAG).')
  .configure({ ref: 'Lag' })

export type Lag = typeof LagSchema.infer

export const CreateLagRequestSchema = type({
  numberOfConnections: type(CountSchema).and(
    type('unknown').describe(
      'The number of physical dedicated connections initially provisioned and bundled by the LAG.',
    ),
  ),
  location: type(LocationCodeSchema).and(type('unknown').describe('The location for the LAG.')),
  connectionsBandwidth: type(BandwidthSchema).and(
    type('unknown').describe(
      'The bandwidth of the individual physical dedicated connections bundled by the LAG. The possible values are 1Gbps and 10Gbps. ',
    ),
  ),
  lagName: type(LagNameSchema).and(type('unknown').describe('The name of the LAG.')),
  'connectionId?': type(ConnectionIdSchema).and(
    type('unknown').describe('The ID of an existing dedicated connection to migrate to the LAG.'),
  ),
  'tags?': type(TagListSchema).and(type('unknown').describe('The tags to associate with the LAG.')),
  'childConnectionTags?': type(TagListSchema).and(
    type('unknown').describe('The tags to associate with the automtically created LAGs.'),
  ),
  'providerName?': type(ProviderNameSchema).and(
    type('unknown').describe('The name of the service provider associated with the LAG.'),
  ),
  'requestMACSec?': type(RequestMACSecSchema).and(
    type('unknown').describe(
      '<p>Indicates whether the connection will support MAC Security (MACsec).</p> <note> <p>All connections in the LAG must be capable of supporting MAC Security (MACsec). For information about MAC Security (MACsec) prerequisties, see <a href="https://docs.aws.amazon.com/directconnect/latest/UserGuide/direct-connect-mac-sec-getting-started.html#mac-sec-prerequisites">MACsec prerequisties</a> in the <i>Direct Connect User Guide</i>.</p> </note>',
    ),
  ),
}).configure({ ref: 'CreateLagRequest' })

export type CreateLagRequest = typeof CreateLagRequestSchema.infer

export const EnableSiteLinkSchema = type('boolean').configure({ ref: 'EnableSiteLink' })

export type EnableSiteLink = typeof EnableSiteLinkSchema.infer

export const NewPrivateVirtualInterfaceSchema = type({
  virtualInterfaceName: type(VirtualInterfaceNameSchema).and(
    type('unknown').describe(
      'The name of the virtual interface assigned by the customer network. The name has a maximum of 100 characters. The following are valid characters: a-z, 0-9 and a hyphen (-).',
    ),
  ),
  vlan: type(VLANSchema).and(type('unknown').describe('The ID of the VLAN.')),
  asn: type(ASNSchema).and(
    type('unknown').describe(
      '<p>The autonomous system (AS) number for Border Gateway Protocol (BGP) configuration.</p> <p>The valid values are 1-2147483647.</p>',
    ),
  ),
  'mtu?': type(MTUSchema).and(
    type('unknown').describe(
      'The maximum transmission unit (MTU), in bytes. The supported values are 1500 and 9001. The default value is 1500.',
    ),
  ),
  'authKey?': type(BGPAuthKeySchema).and(
    type('unknown').describe(
      'The authentication key for BGP configuration. This string has a minimum length of 6 characters and and a maximun lenth of 80 characters.',
    ),
  ),
  'amazonAddress?': type(AmazonAddressSchema).and(
    type('unknown').describe('The IP address assigned to the Amazon interface.'),
  ),
  'customerAddress?': type(CustomerAddressSchema).and(
    type('unknown').describe('The IP address assigned to the customer interface.'),
  ),
  'addressFamily?': type(AddressFamilySchema).and(
    type('unknown').describe('The address family for the BGP peer.'),
  ),
  'virtualGatewayId?': type(VirtualGatewayIdSchema).and(
    type('unknown').describe('The ID of the virtual private gateway.'),
  ),
  'directConnectGatewayId?': type(DirectConnectGatewayIdSchema).and(
    type('unknown').describe('The ID of the Direct Connect gateway.'),
  ),
  'tags?': type(TagListSchema).and(
    type('unknown').describe('The tags associated with the private virtual interface.'),
  ),
  'enableSiteLink?': type(EnableSiteLinkSchema).and(
    type('unknown').describe('Indicates whether to enable or disable SiteLink.'),
  ),
})
  .describe('Information about a private virtual interface.')
  .configure({ ref: 'NewPrivateVirtualInterface' })

export type NewPrivateVirtualInterface = typeof NewPrivateVirtualInterfaceSchema.infer

export const CreatePrivateVirtualInterfaceRequestSchema = type({
  connectionId: type(ConnectionIdSchema).and(type('unknown').describe('The ID of the connection.')),
  newPrivateVirtualInterface: type(NewPrivateVirtualInterfaceSchema).and(
    type('unknown').describe('Information about the private virtual interface.'),
  ),
}).configure({ ref: 'CreatePrivateVirtualInterfaceRequest' })

export type CreatePrivateVirtualInterfaceRequest =
  typeof CreatePrivateVirtualInterfaceRequestSchema.infer

export const NewPublicVirtualInterfaceSchema = type({
  virtualInterfaceName: type(VirtualInterfaceNameSchema).and(
    type('unknown').describe(
      'The name of the virtual interface assigned by the customer network. The name has a maximum of 100 characters. The following are valid characters: a-z, 0-9 and a hyphen (-).',
    ),
  ),
  vlan: type(VLANSchema).and(type('unknown').describe('The ID of the VLAN.')),
  asn: type(ASNSchema).and(
    type('unknown').describe(
      '<p>The autonomous system (AS) number for Border Gateway Protocol (BGP) configuration.</p> <p>The valid values are 1-2147483647.</p>',
    ),
  ),
  'authKey?': type(BGPAuthKeySchema).and(
    type('unknown').describe(
      'The authentication key for BGP configuration. This string has a minimum length of 6 characters and and a maximun lenth of 80 characters.',
    ),
  ),
  'amazonAddress?': type(AmazonAddressSchema).and(
    type('unknown').describe('The IP address assigned to the Amazon interface.'),
  ),
  'customerAddress?': type(CustomerAddressSchema).and(
    type('unknown').describe('The IP address assigned to the customer interface.'),
  ),
  'addressFamily?': type(AddressFamilySchema).and(
    type('unknown').describe('The address family for the BGP peer.'),
  ),
  'routeFilterPrefixes?': type(RouteFilterPrefixListSchema).and(
    type('unknown').describe(
      'The routes to be advertised to the Amazon Web Services network in this Region. Applies to public virtual interfaces.',
    ),
  ),
  'tags?': type(TagListSchema).and(
    type('unknown').describe('The tags associated with the public virtual interface.'),
  ),
})
  .describe('Information about a public virtual interface.')
  .configure({ ref: 'NewPublicVirtualInterface' })

export type NewPublicVirtualInterface = typeof NewPublicVirtualInterfaceSchema.infer

export const CreatePublicVirtualInterfaceRequestSchema = type({
  connectionId: type(ConnectionIdSchema).and(type('unknown').describe('The ID of the connection.')),
  newPublicVirtualInterface: type(NewPublicVirtualInterfaceSchema).and(
    type('unknown').describe('Information about the public virtual interface.'),
  ),
}).configure({ ref: 'CreatePublicVirtualInterfaceRequest' })

export type CreatePublicVirtualInterfaceRequest =
  typeof CreatePublicVirtualInterfaceRequestSchema.infer

export const CreateTransitVirtualInterfaceResultSchema = type({
  'virtualInterface?': VirtualInterfaceSchema,
}).configure({ ref: 'CreateTransitVirtualInterfaceResult' })

export type CreateTransitVirtualInterfaceResult =
  typeof CreateTransitVirtualInterfaceResultSchema.infer

export const NewTransitVirtualInterfaceSchema = type({
  'virtualInterfaceName?': type(VirtualInterfaceNameSchema).and(
    type('unknown').describe(
      'The name of the virtual interface assigned by the customer network. The name has a maximum of 100 characters. The following are valid characters: a-z, 0-9 and a hyphen (-).',
    ),
  ),
  'vlan?': type(VLANSchema).and(type('unknown').describe('The ID of the VLAN.')),
  'asn?': type(ASNSchema).and(
    type('unknown').describe(
      '<p>The autonomous system (AS) number for Border Gateway Protocol (BGP) configuration.</p> <p>The valid values are 1-2147483647.</p>',
    ),
  ),
  'mtu?': type(MTUSchema).and(
    type('unknown').describe(
      'The maximum transmission unit (MTU), in bytes. The supported values are 1500 and 9001. The default value is 1500.',
    ),
  ),
  'authKey?': type(BGPAuthKeySchema).and(
    type('unknown').describe(
      'The authentication key for BGP configuration. This string has a minimum length of 6 characters and and a maximun lenth of 80 characters.',
    ),
  ),
  'amazonAddress?': type(AmazonAddressSchema).and(
    type('unknown').describe('The IP address assigned to the Amazon interface.'),
  ),
  'customerAddress?': type(CustomerAddressSchema).and(
    type('unknown').describe('The IP address assigned to the customer interface.'),
  ),
  'addressFamily?': type(AddressFamilySchema).and(
    type('unknown').describe('The address family for the BGP peer.'),
  ),
  'directConnectGatewayId?': type(DirectConnectGatewayIdSchema).and(
    type('unknown').describe('The ID of the Direct Connect gateway.'),
  ),
  'tags?': type(TagListSchema).and(
    type('unknown').describe('The tags associated with the transitive virtual interface.'),
  ),
  'enableSiteLink?': type(EnableSiteLinkSchema).and(
    type('unknown').describe('Indicates whether to enable or disable SiteLink.'),
  ),
})
  .describe('Information about a transit virtual interface.')
  .configure({ ref: 'NewTransitVirtualInterface' })

export type NewTransitVirtualInterface = typeof NewTransitVirtualInterfaceSchema.infer

export const CreateTransitVirtualInterfaceRequestSchema = type({
  connectionId: type(ConnectionIdSchema).and(type('unknown').describe('The ID of the connection.')),
  newTransitVirtualInterface: type(NewTransitVirtualInterfaceSchema).and(
    type('unknown').describe('Information about the transit virtual interface.'),
  ),
}).configure({ ref: 'CreateTransitVirtualInterfaceRequest' })

export type CreateTransitVirtualInterfaceRequest =
  typeof CreateTransitVirtualInterfaceRequestSchema.infer

export const DeleteBGPPeerResponseSchema = type({
  'virtualInterface?': type(VirtualInterfaceSchema).and(
    type('unknown').describe('The virtual interface.'),
  ),
}).configure({ ref: 'DeleteBGPPeerResponse' })

export type DeleteBGPPeerResponse = typeof DeleteBGPPeerResponseSchema.infer

export const DeleteBGPPeerRequestSchema = type({
  'virtualInterfaceId?': type(VirtualInterfaceIdSchema).and(
    type('unknown').describe('The ID of the virtual interface.'),
  ),
  'asn?': type(ASNSchema).and(
    type('unknown').describe(
      'The autonomous system (AS) number for Border Gateway Protocol (BGP) configuration.',
    ),
  ),
  'customerAddress?': type(CustomerAddressSchema).and(
    type('unknown').describe('The IP address assigned to the customer interface.'),
  ),
  'bgpPeerId?': type(BGPPeerIdSchema).and(type('unknown').describe('The ID of the BGP peer.')),
}).configure({ ref: 'DeleteBGPPeerRequest' })

export type DeleteBGPPeerRequest = typeof DeleteBGPPeerRequestSchema.infer

export const DeleteConnectionRequestSchema = type({
  connectionId: type(ConnectionIdSchema).and(type('unknown').describe('The ID of the connection.')),
}).configure({ ref: 'DeleteConnectionRequest' })

export type DeleteConnectionRequest = typeof DeleteConnectionRequestSchema.infer

export const DeleteDirectConnectGatewayResultSchema = type({
  'directConnectGateway?': type(DirectConnectGatewaySchema).and(
    type('unknown').describe('The Direct Connect gateway.'),
  ),
}).configure({ ref: 'DeleteDirectConnectGatewayResult' })

export type DeleteDirectConnectGatewayResult = typeof DeleteDirectConnectGatewayResultSchema.infer

export const DeleteDirectConnectGatewayRequestSchema = type({
  directConnectGatewayId: type(DirectConnectGatewayIdSchema).and(
    type('unknown').describe('The ID of the Direct Connect gateway.'),
  ),
}).configure({ ref: 'DeleteDirectConnectGatewayRequest' })

export type DeleteDirectConnectGatewayRequest = typeof DeleteDirectConnectGatewayRequestSchema.infer

export const DeleteDirectConnectGatewayAssociationResultSchema = type({
  'directConnectGatewayAssociation?': type(DirectConnectGatewayAssociationSchema).and(
    type('unknown').describe('Information about the deleted association.'),
  ),
}).configure({ ref: 'DeleteDirectConnectGatewayAssociationResult' })

export type DeleteDirectConnectGatewayAssociationResult =
  typeof DeleteDirectConnectGatewayAssociationResultSchema.infer

export const DeleteDirectConnectGatewayAssociationRequestSchema = type({
  'associationId?': type(DirectConnectGatewayAssociationIdSchema).and(
    type('unknown').describe('The ID of the Direct Connect gateway association.'),
  ),
  'directConnectGatewayId?': type(DirectConnectGatewayIdSchema).and(
    type('unknown').describe('The ID of the Direct Connect gateway.'),
  ),
  'virtualGatewayId?': type(VirtualGatewayIdSchema).and(
    type('unknown').describe('The ID of the virtual private gateway.'),
  ),
}).configure({ ref: 'DeleteDirectConnectGatewayAssociationRequest' })

export type DeleteDirectConnectGatewayAssociationRequest =
  typeof DeleteDirectConnectGatewayAssociationRequestSchema.infer

export const DeleteDirectConnectGatewayAssociationProposalResultSchema = type({
  'directConnectGatewayAssociationProposal?': type(
    DirectConnectGatewayAssociationProposalSchema,
  ).and(type('unknown').describe('The ID of the associated gateway.')),
}).configure({ ref: 'DeleteDirectConnectGatewayAssociationProposalResult' })

export type DeleteDirectConnectGatewayAssociationProposalResult =
  typeof DeleteDirectConnectGatewayAssociationProposalResultSchema.infer

export const DeleteDirectConnectGatewayAssociationProposalRequestSchema = type({
  proposalId: type(DirectConnectGatewayAssociationProposalIdSchema).and(
    type('unknown').describe('The ID of the proposal.'),
  ),
}).configure({ ref: 'DeleteDirectConnectGatewayAssociationProposalRequest' })

export type DeleteDirectConnectGatewayAssociationProposalRequest =
  typeof DeleteDirectConnectGatewayAssociationProposalRequestSchema.infer

export const DeleteInterconnectResponseSchema = type({
  'interconnectState?': type(InterconnectStateSchema).and(
    type('unknown').describe(
      '<p>The state of the interconnect. The following are the possible values:</p> <ul> <li> <p> <code>requested</code>: The initial state of an interconnect. The interconnect stays in the requested state until the Letter of Authorization (LOA) is sent to the customer.</p> </li> <li> <p> <code>pending</code>: The interconnect is approved, and is being initialized.</p> </li> <li> <p> <code>available</code>: The network link is up, and the interconnect is ready for use.</p> </li> <li> <p> <code>down</code>: The network link is down.</p> </li> <li> <p> <code>deleting</code>: The interconnect is being deleted.</p> </li> <li> <p> <code>deleted</code>: The interconnect is deleted.</p> </li> <li> <p> <code>unknown</code>: The state of the interconnect is not available.</p> </li> </ul>',
    ),
  ),
}).configure({ ref: 'DeleteInterconnectResponse' })

export type DeleteInterconnectResponse = typeof DeleteInterconnectResponseSchema.infer

export const DeleteInterconnectRequestSchema = type({
  interconnectId: type(InterconnectIdSchema).and(
    type('unknown').describe('The ID of the interconnect.'),
  ),
}).configure({ ref: 'DeleteInterconnectRequest' })

export type DeleteInterconnectRequest = typeof DeleteInterconnectRequestSchema.infer

export const DeleteLagRequestSchema = type({
  lagId: type(LagIdSchema).and(type('unknown').describe('The ID of the LAG.')),
}).configure({ ref: 'DeleteLagRequest' })

export type DeleteLagRequest = typeof DeleteLagRequestSchema.infer

export const DeleteVirtualInterfaceResponseSchema = type({
  'virtualInterfaceState?': type(VirtualInterfaceStateSchema).and(
    type('unknown').describe(
      '<p>The state of the virtual interface. The following are the possible values:</p> <ul> <li> <p> <code>confirming</code>: The creation of the virtual interface is pending confirmation from the virtual interface owner. If the owner of the virtual interface is different from the owner of the connection on which it is provisioned, then the virtual interface will remain in this state until it is confirmed by the virtual interface owner.</p> </li> <li> <p> <code>verifying</code>: This state only applies to public virtual interfaces. Each public virtual interface needs validation before the virtual interface can be created.</p> </li> <li> <p> <code>pending</code>: A virtual interface is in this state from the time that it is created until the virtual interface is ready to forward traffic.</p> </li> <li> <p> <code>available</code>: A virtual interface that is able to forward traffic.</p> </li> <li> <p> <code>down</code>: A virtual interface that is BGP down.</p> </li> <li> <p> <code>deleting</code>: A virtual interface is in this state immediately after calling <a>DeleteVirtualInterface</a> until it can no longer forward traffic.</p> </li> <li> <p> <code>deleted</code>: A virtual interface that cannot forward traffic.</p> </li> <li> <p> <code>rejected</code>: The virtual interface owner has declined creation of the virtual interface. If a virtual interface in the <code>Confirming</code> state is deleted by the virtual interface owner, the virtual interface enters the <code>Rejected</code> state.</p> </li> <li> <p> <code>unknown</code>: The state of the virtual interface is not available.</p> </li> </ul>',
    ),
  ),
}).configure({ ref: 'DeleteVirtualInterfaceResponse' })

export type DeleteVirtualInterfaceResponse = typeof DeleteVirtualInterfaceResponseSchema.infer

export const DeleteVirtualInterfaceRequestSchema = type({
  virtualInterfaceId: type(VirtualInterfaceIdSchema).and(
    type('unknown').describe('The ID of the virtual interface.'),
  ),
}).configure({ ref: 'DeleteVirtualInterfaceRequest' })

export type DeleteVirtualInterfaceRequest = typeof DeleteVirtualInterfaceRequestSchema.infer

export const LoaContentSchema = type('string').configure({ ref: 'LoaContent' })

export type LoaContent = typeof LoaContentSchema.infer

export const LoaContentTypeSchema = type("'application/pdf'").configure({ ref: 'LoaContentType' })

export type LoaContentType = typeof LoaContentTypeSchema.infer

export const LoaSchema = type({
  'loaContent?': type(LoaContentSchema).and(
    type('unknown').describe('The binary contents of the LOA-CFA document.'),
  ),
  'loaContentType?': type(LoaContentTypeSchema).and(
    type('unknown').describe(
      'The standard media type for the LOA-CFA document. The only supported value is application/pdf.',
    ),
  ),
})
  .describe(
    'Information about a Letter of Authorization - Connecting Facility Assignment (LOA-CFA) for a connection.',
  )
  .configure({ ref: 'Loa' })

export type Loa = typeof LoaSchema.infer

export const DescribeConnectionLoaResponseSchema = type({
  'loa?': type(LoaSchema).and(
    type('unknown').describe(
      'The Letter of Authorization - Connecting Facility Assignment (LOA-CFA).',
    ),
  ),
}).configure({ ref: 'DescribeConnectionLoaResponse' })

export type DescribeConnectionLoaResponse = typeof DescribeConnectionLoaResponseSchema.infer

export const DescribeConnectionLoaRequestSchema = type({
  connectionId: type(ConnectionIdSchema).and(type('unknown').describe('The ID of the connection.')),
  'providerName?': type(ProviderNameSchema).and(
    type('unknown').describe(
      'The name of the APN partner or service provider who establishes connectivity on your behalf. If you specify this parameter, the LOA-CFA lists the provider name alongside your company name as the requester of the cross connect.',
    ),
  ),
  'loaContentType?': type(LoaContentTypeSchema).and(
    type('unknown').describe(
      'The standard media type for the LOA-CFA document. The only supported value is application/pdf.',
    ),
  ),
}).configure({ ref: 'DescribeConnectionLoaRequest' })

export type DescribeConnectionLoaRequest = typeof DescribeConnectionLoaRequestSchema.infer

export const ConnectionsSchema = type({
  'connections?': type(ConnectionListSchema).and(type('unknown').describe('The connections.')),
}).configure({ ref: 'Connections' })

export type Connections = typeof ConnectionsSchema.infer

export const DescribeConnectionsRequestSchema = type({
  'connectionId?': type(ConnectionIdSchema).and(
    type('unknown').describe('The ID of the connection.'),
  ),
}).configure({ ref: 'DescribeConnectionsRequest' })

export type DescribeConnectionsRequest = typeof DescribeConnectionsRequestSchema.infer

export const DescribeConnectionsOnInterconnectRequestSchema = type({
  interconnectId: type(InterconnectIdSchema).and(
    type('unknown').describe('The ID of the interconnect.'),
  ),
}).configure({ ref: 'DescribeConnectionsOnInterconnectRequest' })

export type DescribeConnectionsOnInterconnectRequest =
  typeof DescribeConnectionsOnInterconnectRequestSchema.infer

export const CustomerAgreementSchema = type({
  'agreementName?': type(AgreementNameSchema).and(
    type('unknown').describe('The name of the agreement.'),
  ),
  'status?': type(StatusSchema).and(
    type('unknown').describe(
      'The status of the customer agreement. This will be either <code>signed</code> or <code>unsigned</code> ',
    ),
  ),
})
  .describe('The name and status of a customer agreement. ')
  .configure({ ref: 'CustomerAgreement' })

export type CustomerAgreement = typeof CustomerAgreementSchema.infer

export const AgreementListSchema = type(CustomerAgreementSchema)
  .array()
  .configure({ ref: 'AgreementList' })

export type AgreementList = typeof AgreementListSchema.infer

export const NniPartnerTypeSchema = type("'v1' | 'v2' | 'nonPartner'").configure({
  ref: 'NniPartnerType',
})

export type NniPartnerType = typeof NniPartnerTypeSchema.infer

export const DescribeCustomerMetadataResponseSchema = type({
  'agreements?': type(AgreementListSchema).and(
    type('unknown').describe('The list of customer agreements.'),
  ),
  'nniPartnerType?': type(NniPartnerTypeSchema).and(
    type('unknown').describe(
      '<p>The type of network-to-network interface (NNI) partner. The partner type will be one of the following:</p> <ul> <li> <p>V1: This partner can only allocate 50Mbps, 100Mbps, 200Mbps, 300Mbps, 400Mbps, or 500Mbps subgigabit connections.</p> </li> <li> <p>V2: This partner can only allocate 1GB, 2GB, 5GB, or 10GB hosted connections.</p> </li> <li> <p>nonPartner: The customer is not a partner.</p> </li> </ul>',
    ),
  ),
}).configure({ ref: 'DescribeCustomerMetadataResponse' })

export type DescribeCustomerMetadataResponse = typeof DescribeCustomerMetadataResponseSchema.infer

export const DirectConnectGatewayAssociationProposalListSchema = type(
  DirectConnectGatewayAssociationProposalSchema,
)
  .array()
  .configure({ ref: 'DirectConnectGatewayAssociationProposalList' })

export type DirectConnectGatewayAssociationProposalList =
  typeof DirectConnectGatewayAssociationProposalListSchema.infer

export const PaginationTokenSchema = type('string').configure({ ref: 'PaginationToken' })

export type PaginationToken = typeof PaginationTokenSchema.infer

export const DescribeDirectConnectGatewayAssociationProposalsResultSchema = type({
  'directConnectGatewayAssociationProposals?': type(
    DirectConnectGatewayAssociationProposalListSchema,
  ).and(type('unknown').describe('Describes the Direct Connect gateway association proposals.')),
  'nextToken?': type(PaginationTokenSchema).and(
    type('unknown').describe(
      'The token to use to retrieve the next page of results. This value is <code>null</code> when there are no more results to return.',
    ),
  ),
}).configure({ ref: 'DescribeDirectConnectGatewayAssociationProposalsResult' })

export type DescribeDirectConnectGatewayAssociationProposalsResult =
  typeof DescribeDirectConnectGatewayAssociationProposalsResultSchema.infer

export const AssociatedGatewayIdSchema = type('string').configure({ ref: 'AssociatedGatewayId' })

export type AssociatedGatewayId = typeof AssociatedGatewayIdSchema.infer

export const MaxResultSetSizeSchema = type('number.integer').configure({ ref: 'MaxResultSetSize' })

export type MaxResultSetSize = typeof MaxResultSetSizeSchema.infer

export const DescribeDirectConnectGatewayAssociationProposalsRequestSchema = type({
  'directConnectGatewayId?': type(DirectConnectGatewayIdSchema).and(
    type('unknown').describe('The ID of the Direct Connect gateway.'),
  ),
  'proposalId?': type(DirectConnectGatewayAssociationProposalIdSchema).and(
    type('unknown').describe('The ID of the proposal.'),
  ),
  'associatedGatewayId?': type(AssociatedGatewayIdSchema).and(
    type('unknown').describe('The ID of the associated gateway.'),
  ),
  'maxResults?': type(MaxResultSetSizeSchema).and(
    type('unknown').describe(
      '<p>The maximum number of results to return with a single call. To retrieve the remaining results, make another call with the returned <code>nextToken</code> value.</p> <p>If <code>MaxResults</code> is given a value larger than 100, only 100 results are returned.</p>',
    ),
  ),
  'nextToken?': type(PaginationTokenSchema).and(
    type('unknown').describe('The token for the next page of results.'),
  ),
}).configure({ ref: 'DescribeDirectConnectGatewayAssociationProposalsRequest' })

export type DescribeDirectConnectGatewayAssociationProposalsRequest =
  typeof DescribeDirectConnectGatewayAssociationProposalsRequestSchema.infer

export const DirectConnectGatewayAssociationListSchema = type(DirectConnectGatewayAssociationSchema)
  .array()
  .configure({ ref: 'DirectConnectGatewayAssociationList' })

export type DirectConnectGatewayAssociationList =
  typeof DirectConnectGatewayAssociationListSchema.infer

export const DescribeDirectConnectGatewayAssociationsResultSchema = type({
  'directConnectGatewayAssociations?': type(DirectConnectGatewayAssociationListSchema).and(
    type('unknown').describe('Information about the associations.'),
  ),
  'nextToken?': type(PaginationTokenSchema).and(
    type('unknown').describe('The token to retrieve the next page.'),
  ),
}).configure({ ref: 'DescribeDirectConnectGatewayAssociationsResult' })

export type DescribeDirectConnectGatewayAssociationsResult =
  typeof DescribeDirectConnectGatewayAssociationsResultSchema.infer

export const DescribeDirectConnectGatewayAssociationsRequestSchema = type({
  'associationId?': type(DirectConnectGatewayAssociationIdSchema).and(
    type('unknown').describe('The ID of the Direct Connect gateway association.'),
  ),
  'associatedGatewayId?': type(AssociatedGatewayIdSchema).and(
    type('unknown').describe('The ID of the associated gateway.'),
  ),
  'directConnectGatewayId?': type(DirectConnectGatewayIdSchema).and(
    type('unknown').describe('The ID of the Direct Connect gateway.'),
  ),
  'maxResults?': type(MaxResultSetSizeSchema).and(
    type('unknown').describe(
      '<p>The maximum number of results to return with a single call. To retrieve the remaining results, make another call with the returned <code>nextToken</code> value.</p> <p>If <code>MaxResults</code> is given a value larger than 100, only 100 results are returned.</p>',
    ),
  ),
  'nextToken?': type(PaginationTokenSchema).and(
    type('unknown').describe('The token provided in the previous call to retrieve the next page.'),
  ),
  'virtualGatewayId?': type(VirtualGatewayIdSchema).and(
    type('unknown').describe('The ID of the virtual private gateway or transit gateway.'),
  ),
}).configure({ ref: 'DescribeDirectConnectGatewayAssociationsRequest' })

export type DescribeDirectConnectGatewayAssociationsRequest =
  typeof DescribeDirectConnectGatewayAssociationsRequestSchema.infer

export const VirtualInterfaceRegionSchema = type('string').configure({
  ref: 'VirtualInterfaceRegion',
})

export type VirtualInterfaceRegion = typeof VirtualInterfaceRegionSchema.infer

export const DirectConnectGatewayAttachmentStateSchema = type(
  "'attaching' | 'attached' | 'detaching' | 'detached'",
).configure({ ref: 'DirectConnectGatewayAttachmentState' })

export type DirectConnectGatewayAttachmentState =
  typeof DirectConnectGatewayAttachmentStateSchema.infer

export const DirectConnectGatewayAttachmentTypeSchema = type(
  "'TransitVirtualInterface' | 'PrivateVirtualInterface'",
).configure({ ref: 'DirectConnectGatewayAttachmentType' })

export type DirectConnectGatewayAttachmentType =
  typeof DirectConnectGatewayAttachmentTypeSchema.infer

export const DirectConnectGatewayAttachmentSchema = type({
  'directConnectGatewayId?': type(DirectConnectGatewayIdSchema).and(
    type('unknown').describe('The ID of the Direct Connect gateway.'),
  ),
  'virtualInterfaceId?': type(VirtualInterfaceIdSchema).and(
    type('unknown').describe('The ID of the virtual interface.'),
  ),
  'virtualInterfaceRegion?': type(VirtualInterfaceRegionSchema).and(
    type('unknown').describe(
      'The Amazon Web Services Region where the virtual interface is located.',
    ),
  ),
  'virtualInterfaceOwnerAccount?': type(OwnerAccountSchema).and(
    type('unknown').describe(
      'The ID of the Amazon Web Services account that owns the virtual interface.',
    ),
  ),
  'attachmentState?': type(DirectConnectGatewayAttachmentStateSchema).and(
    type('unknown').describe(
      '<p>The state of the attachment. The following are the possible values:</p> <ul> <li> <p> <code>attaching</code>: The initial state after a virtual interface is created using the Direct Connect gateway.</p> </li> <li> <p> <code>attached</code>: The Direct Connect gateway and virtual interface are attached and ready to pass traffic.</p> </li> <li> <p> <code>detaching</code>: The initial state after calling <a>DeleteVirtualInterface</a>.</p> </li> <li> <p> <code>detached</code>: The virtual interface is detached from the Direct Connect gateway. Traffic flow between the Direct Connect gateway and virtual interface is stopped.</p> </li> </ul>',
    ),
  ),
  'attachmentType?': type(DirectConnectGatewayAttachmentTypeSchema).and(
    type('unknown').describe('The type of attachment.'),
  ),
  'stateChangeError?': type(StateChangeErrorSchema).and(
    type('unknown').describe('The error message if the state of an object failed to advance.'),
  ),
})
  .describe(
    'Information about an attachment between a Direct Connect gateway and a virtual interface.',
  )
  .configure({ ref: 'DirectConnectGatewayAttachment' })

export type DirectConnectGatewayAttachment = typeof DirectConnectGatewayAttachmentSchema.infer

export const DirectConnectGatewayAttachmentListSchema = type(DirectConnectGatewayAttachmentSchema)
  .array()
  .configure({ ref: 'DirectConnectGatewayAttachmentList' })

export type DirectConnectGatewayAttachmentList =
  typeof DirectConnectGatewayAttachmentListSchema.infer

export const DescribeDirectConnectGatewayAttachmentsResultSchema = type({
  'directConnectGatewayAttachments?': type(DirectConnectGatewayAttachmentListSchema).and(
    type('unknown').describe('The attachments.'),
  ),
  'nextToken?': type(PaginationTokenSchema).and(
    type('unknown').describe('The token to retrieve the next page.'),
  ),
}).configure({ ref: 'DescribeDirectConnectGatewayAttachmentsResult' })

export type DescribeDirectConnectGatewayAttachmentsResult =
  typeof DescribeDirectConnectGatewayAttachmentsResultSchema.infer

export const DescribeDirectConnectGatewayAttachmentsRequestSchema = type({
  'directConnectGatewayId?': type(DirectConnectGatewayIdSchema).and(
    type('unknown').describe('The ID of the Direct Connect gateway.'),
  ),
  'virtualInterfaceId?': type(VirtualInterfaceIdSchema).and(
    type('unknown').describe('The ID of the virtual interface.'),
  ),
  'maxResults?': type(MaxResultSetSizeSchema).and(
    type('unknown').describe(
      '<p>The maximum number of results to return with a single call. To retrieve the remaining results, make another call with the returned <code>nextToken</code> value.</p> <p>If <code>MaxResults</code> is given a value larger than 100, only 100 results are returned.</p>',
    ),
  ),
  'nextToken?': type(PaginationTokenSchema).and(
    type('unknown').describe('The token provided in the previous call to retrieve the next page.'),
  ),
}).configure({ ref: 'DescribeDirectConnectGatewayAttachmentsRequest' })

export type DescribeDirectConnectGatewayAttachmentsRequest =
  typeof DescribeDirectConnectGatewayAttachmentsRequestSchema.infer

export const DirectConnectGatewayListSchema = type(DirectConnectGatewaySchema)
  .array()
  .configure({ ref: 'DirectConnectGatewayList' })

export type DirectConnectGatewayList = typeof DirectConnectGatewayListSchema.infer

export const DescribeDirectConnectGatewaysResultSchema = type({
  'directConnectGateways?': type(DirectConnectGatewayListSchema).and(
    type('unknown').describe('The Direct Connect gateways.'),
  ),
  'nextToken?': type(PaginationTokenSchema).and(
    type('unknown').describe('The token to retrieve the next page.'),
  ),
}).configure({ ref: 'DescribeDirectConnectGatewaysResult' })

export type DescribeDirectConnectGatewaysResult =
  typeof DescribeDirectConnectGatewaysResultSchema.infer

export const DescribeDirectConnectGatewaysRequestSchema = type({
  'directConnectGatewayId?': type(DirectConnectGatewayIdSchema).and(
    type('unknown').describe('The ID of the Direct Connect gateway.'),
  ),
  'maxResults?': type(MaxResultSetSizeSchema).and(
    type('unknown').describe(
      '<p>The maximum number of results to return with a single call. To retrieve the remaining results, make another call with the returned <code>nextToken</code> value.</p> <p>If <code>MaxResults</code> is given a value larger than 100, only 100 results are returned.</p>',
    ),
  ),
  'nextToken?': type(PaginationTokenSchema).and(
    type('unknown').describe('The token provided in the previous call to retrieve the next page.'),
  ),
}).configure({ ref: 'DescribeDirectConnectGatewaysRequest' })

export type DescribeDirectConnectGatewaysRequest =
  typeof DescribeDirectConnectGatewaysRequestSchema.infer

export const DescribeHostedConnectionsRequestSchema = type({
  connectionId: type(ConnectionIdSchema).and(
    type('unknown').describe('The ID of the interconnect or LAG.'),
  ),
}).configure({ ref: 'DescribeHostedConnectionsRequest' })

export type DescribeHostedConnectionsRequest = typeof DescribeHostedConnectionsRequestSchema.infer

export const DescribeInterconnectLoaResponseSchema = type({
  'loa?': type(LoaSchema).and(
    type('unknown').describe(
      'The Letter of Authorization - Connecting Facility Assignment (LOA-CFA).',
    ),
  ),
}).configure({ ref: 'DescribeInterconnectLoaResponse' })

export type DescribeInterconnectLoaResponse = typeof DescribeInterconnectLoaResponseSchema.infer

export const DescribeInterconnectLoaRequestSchema = type({
  interconnectId: type(InterconnectIdSchema).and(
    type('unknown').describe('The ID of the interconnect.'),
  ),
  'providerName?': type(ProviderNameSchema).and(
    type('unknown').describe(
      'The name of the service provider who establishes connectivity on your behalf. If you supply this parameter, the LOA-CFA lists the provider name alongside your company name as the requester of the cross connect.',
    ),
  ),
  'loaContentType?': type(LoaContentTypeSchema).and(
    type('unknown').describe(
      'The standard media type for the LOA-CFA document. The only supported value is application/pdf.',
    ),
  ),
}).configure({ ref: 'DescribeInterconnectLoaRequest' })

export type DescribeInterconnectLoaRequest = typeof DescribeInterconnectLoaRequestSchema.infer

export const InterconnectListSchema = type(InterconnectSchema)
  .array()
  .configure({ ref: 'InterconnectList' })

export type InterconnectList = typeof InterconnectListSchema.infer

export const InterconnectsSchema = type({
  'interconnects?': type(InterconnectListSchema).and(
    type('unknown').describe('The interconnects.'),
  ),
}).configure({ ref: 'Interconnects' })

export type Interconnects = typeof InterconnectsSchema.infer

export const DescribeInterconnectsRequestSchema = type({
  'interconnectId?': type(InterconnectIdSchema).and(
    type('unknown').describe('The ID of the interconnect.'),
  ),
}).configure({ ref: 'DescribeInterconnectsRequest' })

export type DescribeInterconnectsRequest = typeof DescribeInterconnectsRequestSchema.infer

export const LagListSchema = type(LagSchema).array().configure({ ref: 'LagList' })

export type LagList = typeof LagListSchema.infer

export const LagsSchema = type({
  'lags?': type(LagListSchema).and(type('unknown').describe('The LAGs.')),
}).configure({ ref: 'Lags' })

export type Lags = typeof LagsSchema.infer

export const DescribeLagsRequestSchema = type({
  'lagId?': type(LagIdSchema).and(type('unknown').describe('The ID of the LAG.')),
}).configure({ ref: 'DescribeLagsRequest' })

export type DescribeLagsRequest = typeof DescribeLagsRequestSchema.infer

export const DescribeLoaRequestSchema = type({
  connectionId: type(ConnectionIdSchema).and(
    type('unknown').describe('The ID of a connection, LAG, or interconnect.'),
  ),
  'providerName?': type(ProviderNameSchema).and(
    type('unknown').describe(
      'The name of the service provider who establishes connectivity on your behalf. If you specify this parameter, the LOA-CFA lists the provider name alongside your company name as the requester of the cross connect.',
    ),
  ),
  'loaContentType?': type(LoaContentTypeSchema).and(
    type('unknown').describe(
      'The standard media type for the LOA-CFA document. The only supported value is application/pdf.',
    ),
  ),
}).configure({ ref: 'DescribeLoaRequest' })

export type DescribeLoaRequest = typeof DescribeLoaRequestSchema.infer

export const LocationNameSchema = type('string').configure({ ref: 'LocationName' })

export type LocationName = typeof LocationNameSchema.infer

export const PortSpeedSchema = type('string').configure({ ref: 'PortSpeed' })

export type PortSpeed = typeof PortSpeedSchema.infer

export const AvailablePortSpeedsSchema = type(PortSpeedSchema)
  .array()
  .configure({ ref: 'AvailablePortSpeeds' })

export type AvailablePortSpeeds = typeof AvailablePortSpeedsSchema.infer

export const ProviderListSchema = type(ProviderNameSchema)
  .array()
  .configure({ ref: 'ProviderList' })

export type ProviderList = typeof ProviderListSchema.infer

export const AvailableMacSecPortSpeedsSchema = type(PortSpeedSchema)
  .array()
  .configure({ ref: 'AvailableMacSecPortSpeeds' })

export type AvailableMacSecPortSpeeds = typeof AvailableMacSecPortSpeedsSchema.infer

export const LocationSchema = type({
  'locationCode?': type(LocationCodeSchema).and(
    type('unknown').describe('The code for the location.'),
  ),
  'locationName?': type(LocationNameSchema).and(
    type('unknown').describe(
      'The name of the location. This includes the name of the colocation partner and the physical site of the building.',
    ),
  ),
  'region?': type(RegionSchema).and(
    type('unknown').describe('The Amazon Web Services Region for the location.'),
  ),
  'availablePortSpeeds?': type(AvailablePortSpeedsSchema).and(
    type('unknown').describe('The available port speeds for the location.'),
  ),
  'availableProviders?': type(ProviderListSchema).and(
    type('unknown').describe('The name of the service provider for the location.'),
  ),
  'availableMacSecPortSpeeds?': type(AvailableMacSecPortSpeedsSchema).and(
    type('unknown').describe('The available MAC Security (MACsec) port speeds for the location.'),
  ),
})
  .describe('Information about an Direct Connect location.')
  .configure({ ref: 'Location' })

export type Location = typeof LocationSchema.infer

export const LocationListSchema = type(LocationSchema).array().configure({ ref: 'LocationList' })

export type LocationList = typeof LocationListSchema.infer

export const LocationsSchema = type({
  'locations?': type(LocationListSchema).and(type('unknown').describe('The locations.')),
}).configure({ ref: 'Locations' })

export type Locations = typeof LocationsSchema.infer

export const VendorSchema = type('string').configure({ ref: 'Vendor' })

export type Vendor = typeof VendorSchema.infer

export const PlatformSchema = type('string').configure({ ref: 'Platform' })

export type Platform = typeof PlatformSchema.infer

export const SoftwareSchema = type('string').configure({ ref: 'Software' })

export type Software = typeof SoftwareSchema.infer

export const XsltTemplateNameSchema = type('string').configure({ ref: 'XsltTemplateName' })

export type XsltTemplateName = typeof XsltTemplateNameSchema.infer

export const XsltTemplateNameForMacSecSchema = type('string').configure({
  ref: 'XsltTemplateNameForMacSec',
})

export type XsltTemplateNameForMacSec = typeof XsltTemplateNameForMacSecSchema.infer

export const RouterTypeIdentifierSchema = type('string').configure({ ref: 'RouterTypeIdentifier' })

export type RouterTypeIdentifier = typeof RouterTypeIdentifierSchema.infer

export const RouterTypeSchema = type({
  'vendor?': type(VendorSchema).and(
    type('unknown').describe("The vendor for the virtual interface's router."),
  ),
  'platform?': type(PlatformSchema).and(
    type('unknown').describe('The virtual interface router platform.'),
  ),
  'software?': type(SoftwareSchema).and(type('unknown').describe('The router software. ')),
  'xsltTemplateName?': type(XsltTemplateNameSchema).and(
    type('unknown').describe("The template for the virtual interface's router."),
  ),
  'xsltTemplateNameForMacSec?': type(XsltTemplateNameForMacSecSchema).and(
    type('unknown').describe(
      "The MAC Security (MACsec) template for the virtual interface's router.",
    ),
  ),
  'routerTypeIdentifier?': type(RouterTypeIdentifierSchema).and(
    type('unknown').describe(
      'Identifies the router by a combination of vendor, platform, and software version. For example, <code>CiscoSystemsInc-2900SeriesRouters-IOS124</code>.',
    ),
  ),
})
  .describe('Information about the virtual router.')
  .configure({ ref: 'RouterType' })

export type RouterType = typeof RouterTypeSchema.infer

export const DescribeRouterConfigurationResponseSchema = type({
  'customerRouterConfig?': type(RouterConfigSchema).and(
    type('unknown').describe('The customer router configuration.'),
  ),
  'router?': type(RouterTypeSchema).and(type('unknown').describe('The details about the router.')),
  'virtualInterfaceId?': type(VirtualInterfaceIdSchema).and(
    type('unknown').describe('The ID assigned to the virtual interface.'),
  ),
  'virtualInterfaceName?': type(VirtualInterfaceNameSchema).and(
    type('unknown').describe("Provides the details about a virtual interface's router."),
  ),
}).configure({ ref: 'DescribeRouterConfigurationResponse' })

export type DescribeRouterConfigurationResponse =
  typeof DescribeRouterConfigurationResponseSchema.infer

export const DescribeRouterConfigurationRequestSchema = type({
  virtualInterfaceId: type(VirtualInterfaceIdSchema).and(
    type('unknown').describe('The ID of the virtual interface.'),
  ),
  'routerTypeIdentifier?': type(RouterTypeIdentifierSchema).and(
    type('unknown').describe(
      'Identifies the router by a combination of vendor, platform, and software version. For example, <code>CiscoSystemsInc-2900SeriesRouters-IOS124</code>.',
    ),
  ),
})
  .describe("Provides the details about a virtual interface's router.")
  .configure({ ref: 'DescribeRouterConfigurationRequest' })

export type DescribeRouterConfigurationRequest =
  typeof DescribeRouterConfigurationRequestSchema.infer

export const ResourceArnSchema = type('string').configure({ ref: 'ResourceArn' })

export type ResourceArn = typeof ResourceArnSchema.infer

export const ResourceTagSchema = type({
  'resourceArn?': type(ResourceArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the resource.'),
  ),
  'tags?': type(TagListSchema).and(type('unknown').describe('The tags.')),
})
  .describe('Information about a tag associated with an Direct Connect resource.')
  .configure({ ref: 'ResourceTag' })

export type ResourceTag = typeof ResourceTagSchema.infer

export const ResourceTagListSchema = type(ResourceTagSchema)
  .array()
  .configure({ ref: 'ResourceTagList' })

export type ResourceTagList = typeof ResourceTagListSchema.infer

export const DescribeTagsResponseSchema = type({
  'resourceTags?': type(ResourceTagListSchema).and(
    type('unknown').describe('Information about the tags.'),
  ),
}).configure({ ref: 'DescribeTagsResponse' })

export type DescribeTagsResponse = typeof DescribeTagsResponseSchema.infer

export const ResourceArnListSchema = type(ResourceArnSchema)
  .array()
  .configure({ ref: 'ResourceArnList' })

export type ResourceArnList = typeof ResourceArnListSchema.infer

export const DescribeTagsRequestSchema = type({
  resourceArns: type(ResourceArnListSchema).and(
    type('unknown').describe('The Amazon Resource Names (ARNs) of the resources.'),
  ),
}).configure({ ref: 'DescribeTagsRequest' })

export type DescribeTagsRequest = typeof DescribeTagsRequestSchema.infer

export const VirtualGatewayStateSchema = type('string').configure({ ref: 'VirtualGatewayState' })

export type VirtualGatewayState = typeof VirtualGatewayStateSchema.infer

export const VirtualGatewaySchema = type({
  'virtualGatewayId?': type(VirtualGatewayIdSchema).and(
    type('unknown').describe('The ID of the virtual private gateway.'),
  ),
  'virtualGatewayState?': type(VirtualGatewayStateSchema).and(
    type('unknown').describe(
      '<p>The state of the virtual private gateway. The following are the possible values:</p> <ul> <li> <p> <code>pending</code>: Initial state after creating the virtual private gateway.</p> </li> <li> <p> <code>available</code>: Ready for use by a private virtual interface.</p> </li> <li> <p> <code>deleting</code>: Initial state after deleting the virtual private gateway.</p> </li> <li> <p> <code>deleted</code>: The virtual private gateway is deleted. The private virtual interface is unable to send traffic over this gateway.</p> </li> </ul>',
    ),
  ),
})
  .describe('Information about a virtual private gateway for a private virtual interface.')
  .configure({ ref: 'VirtualGateway' })

export type VirtualGateway = typeof VirtualGatewaySchema.infer

export const VirtualGatewayListSchema = type(VirtualGatewaySchema)
  .array()
  .configure({ ref: 'VirtualGatewayList' })

export type VirtualGatewayList = typeof VirtualGatewayListSchema.infer

export const VirtualGatewaysSchema = type({
  'virtualGateways?': type(VirtualGatewayListSchema).and(
    type('unknown').describe('The virtual private gateways.'),
  ),
}).configure({ ref: 'VirtualGateways' })

export type VirtualGateways = typeof VirtualGatewaysSchema.infer

export const VirtualInterfaceListSchema = type(VirtualInterfaceSchema)
  .array()
  .configure({ ref: 'VirtualInterfaceList' })

export type VirtualInterfaceList = typeof VirtualInterfaceListSchema.infer

export const VirtualInterfacesSchema = type({
  'virtualInterfaces?': type(VirtualInterfaceListSchema).and(
    type('unknown').describe('The virtual interfaces'),
  ),
}).configure({ ref: 'VirtualInterfaces' })

export type VirtualInterfaces = typeof VirtualInterfacesSchema.infer

export const DescribeVirtualInterfacesRequestSchema = type({
  'connectionId?': type(ConnectionIdSchema).and(
    type('unknown').describe('The ID of the connection.'),
  ),
  'virtualInterfaceId?': type(VirtualInterfaceIdSchema).and(
    type('unknown').describe('The ID of the virtual interface.'),
  ),
}).configure({ ref: 'DescribeVirtualInterfacesRequest' })

export type DescribeVirtualInterfacesRequest = typeof DescribeVirtualInterfacesRequestSchema.infer

export const DisassociateConnectionFromLagRequestSchema = type({
  connectionId: type(ConnectionIdSchema).and(type('unknown').describe('The ID of the connection.')),
  lagId: type(LagIdSchema).and(type('unknown').describe('The ID of the LAG.')),
}).configure({ ref: 'DisassociateConnectionFromLagRequest' })

export type DisassociateConnectionFromLagRequest =
  typeof DisassociateConnectionFromLagRequestSchema.infer

export const DisassociateMacSecKeyResponseSchema = type({
  'connectionId?': type(ConnectionIdSchema).and(
    type('unknown').describe(
      'The ID of the dedicated connection (dxcon-xxxx), or the ID of the LAG (dxlag-xxxx).',
    ),
  ),
  'macSecKeys?': type(MacSecKeyListSchema).and(
    type('unknown').describe(
      'The MAC Security (MACsec) security keys no longer associated with the dedicated connection.',
    ),
  ),
}).configure({ ref: 'DisassociateMacSecKeyResponse' })

export type DisassociateMacSecKeyResponse = typeof DisassociateMacSecKeyResponseSchema.infer

export const DisassociateMacSecKeyRequestSchema = type({
  connectionId: type(ConnectionIdSchema).and(
    type('unknown').describe(
      '<p>The ID of the dedicated connection (dxcon-xxxx), or the ID of the LAG (dxlag-xxxx).</p> <p>You can use <a>DescribeConnections</a> or <a>DescribeLags</a> to retrieve connection ID.</p>',
    ),
  ),
  secretARN: type(SecretARNSchema).and(
    type('unknown').describe(
      '<p>The Amazon Resource Name (ARN) of the MAC Security (MACsec) secret key.</p> <p>You can use <a>DescribeConnections</a> to retrieve the ARN of the MAC Security (MACsec) secret key.</p>',
    ),
  ),
}).configure({ ref: 'DisassociateMacSecKeyRequest' })

export type DisassociateMacSecKeyRequest = typeof DisassociateMacSecKeyRequestSchema.infer

export const TestIdSchema = type('string').configure({ ref: 'TestId' })

export type TestId = typeof TestIdSchema.infer

export const BGPPeerIdListSchema = type(BGPPeerIdSchema).array().configure({ ref: 'BGPPeerIdList' })

export type BGPPeerIdList = typeof BGPPeerIdListSchema.infer

export const FailureTestHistoryStatusSchema = type('string').configure({
  ref: 'FailureTestHistoryStatus',
})

export type FailureTestHistoryStatus = typeof FailureTestHistoryStatusSchema.infer

export const TestDurationSchema = type('number.integer').configure({ ref: 'TestDuration' })

export type TestDuration = typeof TestDurationSchema.infer

export const StartTimeSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
).configure({ ref: 'StartTime' })

export type StartTime = typeof StartTimeSchema.infer

export const EndTimeSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
).configure({ ref: 'EndTime' })

export type EndTime = typeof EndTimeSchema.infer

export const VirtualInterfaceTestHistorySchema = type({
  'testId?': type(TestIdSchema).and(
    type('unknown').describe('The ID of the virtual interface failover test.'),
  ),
  'virtualInterfaceId?': type(VirtualInterfaceIdSchema).and(
    type('unknown').describe('The ID of the tested virtual interface.'),
  ),
  'bgpPeers?': type(BGPPeerIdListSchema).and(
    type('unknown').describe(
      'The BGP peers that were put in the DOWN state as part of the virtual interface failover test.',
    ),
  ),
  'status?': type(FailureTestHistoryStatusSchema).and(
    type('unknown').describe('The status of the virtual interface failover test.'),
  ),
  'ownerAccount?': type(OwnerAccountSchema).and(
    type('unknown').describe('The owner ID of the tested virtual interface.'),
  ),
  'testDurationInMinutes?': type(TestDurationSchema).and(
    type('unknown').describe('The time that the virtual interface failover test ran in minutes.'),
  ),
  'startTime?': type(StartTimeSchema).and(
    type('unknown').describe('The time that the virtual interface moves to the DOWN state.'),
  ),
  'endTime?': type(EndTimeSchema).and(
    type('unknown').describe('The time that the virtual interface moves out of the DOWN state.'),
  ),
})
  .describe('Information about the virtual interface failover test.')
  .configure({ ref: 'VirtualInterfaceTestHistory' })

export type VirtualInterfaceTestHistory = typeof VirtualInterfaceTestHistorySchema.infer

export const VirtualInterfaceTestHistoryListSchema = type(VirtualInterfaceTestHistorySchema)
  .array()
  .configure({ ref: 'VirtualInterfaceTestHistoryList' })

export type VirtualInterfaceTestHistoryList = typeof VirtualInterfaceTestHistoryListSchema.infer

export const ListVirtualInterfaceTestHistoryResponseSchema = type({
  'virtualInterfaceTestHistory?': type(VirtualInterfaceTestHistoryListSchema).and(
    type('unknown').describe('The ID of the tested virtual interface.'),
  ),
  'nextToken?': type(PaginationTokenSchema).and(
    type('unknown').describe(
      'The token to use to retrieve the next page of results. This value is <code>null</code> when there are no more results to return.',
    ),
  ),
}).configure({ ref: 'ListVirtualInterfaceTestHistoryResponse' })

export type ListVirtualInterfaceTestHistoryResponse =
  typeof ListVirtualInterfaceTestHistoryResponseSchema.infer

export const ListVirtualInterfaceTestHistoryRequestSchema = type({
  'testId?': type(TestIdSchema).and(
    type('unknown').describe('The ID of the virtual interface failover test.'),
  ),
  'virtualInterfaceId?': type(VirtualInterfaceIdSchema).and(
    type('unknown').describe('The ID of the virtual interface that was tested.'),
  ),
  'bgpPeers?': type(BGPPeerIdListSchema).and(
    type('unknown').describe(
      'The BGP peers that were placed in the DOWN state during the virtual interface failover test.',
    ),
  ),
  'status?': type(FailureTestHistoryStatusSchema).and(
    type('unknown').describe('The status of the virtual interface failover test.'),
  ),
  'maxResults?': type(MaxResultSetSizeSchema).and(
    type('unknown').describe(
      '<p>The maximum number of results to return with a single call. To retrieve the remaining results, make another call with the returned <code>nextToken</code> value.</p> <p>If <code>MaxResults</code> is given a value larger than 100, only 100 results are returned.</p>',
    ),
  ),
  'nextToken?': type(PaginationTokenSchema).and(
    type('unknown').describe('The token for the next page of results.'),
  ),
}).configure({ ref: 'ListVirtualInterfaceTestHistoryRequest' })

export type ListVirtualInterfaceTestHistoryRequest =
  typeof ListVirtualInterfaceTestHistoryRequestSchema.infer

export const StartBgpFailoverTestResponseSchema = type({
  'virtualInterfaceTest?': type(VirtualInterfaceTestHistorySchema).and(
    type('unknown').describe('Information about the virtual interface failover test.'),
  ),
}).configure({ ref: 'StartBgpFailoverTestResponse' })

export type StartBgpFailoverTestResponse = typeof StartBgpFailoverTestResponseSchema.infer

export const StartBgpFailoverTestRequestSchema = type({
  virtualInterfaceId: type(VirtualInterfaceIdSchema).and(
    type('unknown').describe('The ID of the virtual interface you want to test.'),
  ),
  'bgpPeers?': type(BGPPeerIdListSchema).and(
    type('unknown').describe('The BGP peers to place in the DOWN state.'),
  ),
  'testDurationInMinutes?': type(TestDurationSchema).and(
    type('unknown').describe(
      '<p>The time in minutes that the virtual interface failover test will last.</p> <p>Maximum value: 4,320 minutes (72 hours).</p> <p>Default: 180 minutes (3 hours).</p>',
    ),
  ),
}).configure({ ref: 'StartBgpFailoverTestRequest' })

export type StartBgpFailoverTestRequest = typeof StartBgpFailoverTestRequestSchema.infer

export const StopBgpFailoverTestResponseSchema = type({
  'virtualInterfaceTest?': type(VirtualInterfaceTestHistorySchema).and(
    type('unknown').describe('Information about the virtual interface failover test.'),
  ),
}).configure({ ref: 'StopBgpFailoverTestResponse' })

export type StopBgpFailoverTestResponse = typeof StopBgpFailoverTestResponseSchema.infer

export const StopBgpFailoverTestRequestSchema = type({
  virtualInterfaceId: type(VirtualInterfaceIdSchema).and(
    type('unknown').describe('The ID of the virtual interface you no longer want to test.'),
  ),
}).configure({ ref: 'StopBgpFailoverTestRequest' })

export type StopBgpFailoverTestRequest = typeof StopBgpFailoverTestRequestSchema.infer

export const TagResourceResponseSchema = type({}).configure({ ref: 'TagResourceResponse' })

export type TagResourceResponse = typeof TagResourceResponseSchema.infer

export const TagResourceRequestSchema = type({
  resourceArn: type(ResourceArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the resource.'),
  ),
  tags: type(TagListSchema).and(type('unknown').describe('The tags to add.')),
}).configure({ ref: 'TagResourceRequest' })

export type TagResourceRequest = typeof TagResourceRequestSchema.infer

export const UntagResourceResponseSchema = type({}).configure({ ref: 'UntagResourceResponse' })

export type UntagResourceResponse = typeof UntagResourceResponseSchema.infer

export const TagKeyListSchema = type(TagKeySchema).array().configure({ ref: 'TagKeyList' })

export type TagKeyList = typeof TagKeyListSchema.infer

export const UntagResourceRequestSchema = type({
  resourceArn: type(ResourceArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the resource.'),
  ),
  tagKeys: type(TagKeyListSchema).and(
    type('unknown').describe('The tag keys of the tags to remove.'),
  ),
}).configure({ ref: 'UntagResourceRequest' })

export type UntagResourceRequest = typeof UntagResourceRequestSchema.infer

export const UpdateConnectionRequestSchema = type({
  connectionId: type(ConnectionIdSchema).and(
    type('unknown').describe(
      '<p>The ID of the dedicated connection.</p> <p>You can use <a>DescribeConnections</a> to retrieve the connection ID.</p>',
    ),
  ),
  'connectionName?': type(ConnectionNameSchema).and(
    type('unknown').describe('The name of the connection.'),
  ),
  'encryptionMode?': type(EncryptionModeSchema).and(
    type('unknown').describe(
      '<p>The connection MAC Security (MACsec) encryption mode.</p> <p>The valid values are <code>no_encrypt</code>, <code>should_encrypt</code>, and <code>must_encrypt</code>.</p>',
    ),
  ),
}).configure({ ref: 'UpdateConnectionRequest' })

export type UpdateConnectionRequest = typeof UpdateConnectionRequestSchema.infer

export const UpdateDirectConnectGatewayResponseSchema = type({
  'directConnectGateway?': DirectConnectGatewaySchema,
}).configure({ ref: 'UpdateDirectConnectGatewayResponse' })

export type UpdateDirectConnectGatewayResponse =
  typeof UpdateDirectConnectGatewayResponseSchema.infer

export const UpdateDirectConnectGatewayRequestSchema = type({
  directConnectGatewayId: type(DirectConnectGatewayIdSchema).and(
    type('unknown').describe('The ID of the Direct Connect gateway to update.'),
  ),
  newDirectConnectGatewayName: type(DirectConnectGatewayNameSchema).and(
    type('unknown').describe('The new name for the Direct Connect gateway.'),
  ),
}).configure({ ref: 'UpdateDirectConnectGatewayRequest' })

export type UpdateDirectConnectGatewayRequest = typeof UpdateDirectConnectGatewayRequestSchema.infer

export const UpdateDirectConnectGatewayAssociationResultSchema = type({
  'directConnectGatewayAssociation?': DirectConnectGatewayAssociationSchema,
}).configure({ ref: 'UpdateDirectConnectGatewayAssociationResult' })

export type UpdateDirectConnectGatewayAssociationResult =
  typeof UpdateDirectConnectGatewayAssociationResultSchema.infer

export const UpdateDirectConnectGatewayAssociationRequestSchema = type({
  'associationId?': type(DirectConnectGatewayAssociationIdSchema).and(
    type('unknown').describe('The ID of the Direct Connect gateway association.'),
  ),
  'addAllowedPrefixesToDirectConnectGateway?': type(RouteFilterPrefixListSchema).and(
    type('unknown').describe('The Amazon VPC prefixes to advertise to the Direct Connect gateway.'),
  ),
  'removeAllowedPrefixesToDirectConnectGateway?': type(RouteFilterPrefixListSchema).and(
    type('unknown').describe(
      'The Amazon VPC prefixes to no longer advertise to the Direct Connect gateway.',
    ),
  ),
}).configure({ ref: 'UpdateDirectConnectGatewayAssociationRequest' })

export type UpdateDirectConnectGatewayAssociationRequest =
  typeof UpdateDirectConnectGatewayAssociationRequestSchema.infer

export const UpdateLagRequestSchema = type({
  lagId: type(LagIdSchema).and(type('unknown').describe('The ID of the LAG.')),
  'lagName?': type(LagNameSchema).and(type('unknown').describe('The name of the LAG.')),
  'minimumLinks?': type(CountSchema).and(
    type('unknown').describe(
      'The minimum number of physical connections that must be operational for the LAG itself to be operational.',
    ),
  ),
  'encryptionMode?': type(EncryptionModeSchema).and(
    type('unknown').describe(
      '<p>The LAG MAC Security (MACsec) encryption mode.</p> <p>Amazon Web Services applies the value to all connections which are part of the LAG.</p>',
    ),
  ),
}).configure({ ref: 'UpdateLagRequest' })

export type UpdateLagRequest = typeof UpdateLagRequestSchema.infer

export const UpdateVirtualInterfaceAttributesRequestSchema = type({
  virtualInterfaceId: type(VirtualInterfaceIdSchema).and(
    type('unknown').describe('The ID of the virtual private interface.'),
  ),
  'mtu?': type(MTUSchema).and(
    type('unknown').describe(
      'The maximum transmission unit (MTU), in bytes. The supported values are 1500 and 9001. The default value is 1500.',
    ),
  ),
  'enableSiteLink?': type(EnableSiteLinkSchema).and(
    type('unknown').describe('Indicates whether to enable or disable SiteLink.'),
  ),
  'virtualInterfaceName?': type(VirtualInterfaceNameSchema).and(
    type('unknown').describe('The name of the virtual private interface.'),
  ),
}).configure({ ref: 'UpdateVirtualInterfaceAttributesRequest' })

export type UpdateVirtualInterfaceAttributesRequest =
  typeof UpdateVirtualInterfaceAttributesRequestSchema.infer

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
