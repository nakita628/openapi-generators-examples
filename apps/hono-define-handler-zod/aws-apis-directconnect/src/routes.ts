import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const DirectConnectGatewayIdSchema = z.string()

export type DirectConnectGatewayId = z.infer<typeof DirectConnectGatewayIdSchema>

export const OwnerAccountSchema = z.string()

export type OwnerAccount = z.infer<typeof OwnerAccountSchema>

export const DirectConnectGatewayAssociationStateSchema = z.enum([
  'associating',
  'associated',
  'disassociating',
  'disassociated',
  'updating',
])

export type DirectConnectGatewayAssociationState = z.infer<
  typeof DirectConnectGatewayAssociationStateSchema
>

export const StateChangeErrorSchema = z.string()

export type StateChangeError = z.infer<typeof StateChangeErrorSchema>

export const GatewayIdentifierSchema = z.string()

export type GatewayIdentifier = z.infer<typeof GatewayIdentifierSchema>

export const GatewayTypeSchema = z.enum(['virtualPrivateGateway', 'transitGateway'])

export type GatewayType = z.infer<typeof GatewayTypeSchema>

export const RegionSchema = z.string()

export type Region = z.infer<typeof RegionSchema>

export const AssociatedGatewaySchema = z
  .object({
    id: z
      .intersection(
        GatewayIdentifierSchema,
        z.any().meta({ description: 'The ID of the associated gateway.' }),
      )
      .exactOptional(),
    type: z
      .intersection(
        GatewayTypeSchema,
        z.any().meta({ description: 'The type of associated gateway.' }),
      )
      .exactOptional(),
    ownerAccount: z
      .intersection(
        OwnerAccountSchema,
        z
          .any()
          .meta({
            description:
              'The ID of the Amazon Web Services account that owns the associated virtual private gateway or transit gateway.',
          }),
      )
      .exactOptional(),
    region: z
      .intersection(
        RegionSchema,
        z.any().meta({ description: 'The Region where the associated gateway is located.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Information about the associated gateway.' })

export type AssociatedGateway = z.infer<typeof AssociatedGatewaySchema>

export const DirectConnectGatewayAssociationIdSchema = z.string()

export type DirectConnectGatewayAssociationId = z.infer<
  typeof DirectConnectGatewayAssociationIdSchema
>

export const CIDRSchema = z.string()

export type CIDR = z.infer<typeof CIDRSchema>

export const RouteFilterPrefixSchema = z
  .object({
    cidr: z
      .intersection(
        CIDRSchema,
        z
          .any()
          .meta({
            description:
              'The CIDR block for the advertised route. Separate multiple routes using commas. An IPv6 CIDR must use /64 or shorter.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Information about a route filter prefix that a customer can advertise through Border Gateway Protocol (BGP) over a public virtual interface.',
  })

export type RouteFilterPrefix = z.infer<typeof RouteFilterPrefixSchema>

export const RouteFilterPrefixListSchema = z.array(RouteFilterPrefixSchema)

export type RouteFilterPrefixList = z.infer<typeof RouteFilterPrefixListSchema>

export const VirtualGatewayIdSchema = z.string()

export type VirtualGatewayId = z.infer<typeof VirtualGatewayIdSchema>

export const VirtualGatewayRegionSchema = z.string().meta({ deprecated: true })

export type VirtualGatewayRegion = z.infer<typeof VirtualGatewayRegionSchema>

export const DirectConnectGatewayAssociationSchema = z
  .object({
    directConnectGatewayId: z
      .intersection(
        DirectConnectGatewayIdSchema,
        z.any().meta({ description: 'The ID of the Direct Connect gateway.' }),
      )
      .exactOptional(),
    directConnectGatewayOwnerAccount: z
      .intersection(
        OwnerAccountSchema,
        z
          .any()
          .meta({
            description:
              'The ID of the Amazon Web Services account that owns the associated gateway.',
          }),
      )
      .exactOptional(),
    associationState: z
      .intersection(
        DirectConnectGatewayAssociationStateSchema,
        z
          .any()
          .meta({
            description:
              '<p>The state of the association. The following are the possible values:</p> <ul> <li> <p> <code>associating</code>: The initial state after calling <a>CreateDirectConnectGatewayAssociation</a>.</p> </li> <li> <p> <code>associated</code>: The Direct Connect gateway and virtual private gateway or transit gateway are successfully associated and ready to pass traffic.</p> </li> <li> <p> <code>disassociating</code>: The initial state after calling <a>DeleteDirectConnectGatewayAssociation</a>.</p> </li> <li> <p> <code>disassociated</code>: The virtual private gateway or transit gateway is disassociated from the Direct Connect gateway. Traffic flow between the Direct Connect gateway and virtual private gateway or transit gateway is stopped.</p> </li> <li> <p> <code>updating</code>: The CIDR blocks for the virtual private gateway or transit gateway are currently being updated. This could be new CIDR blocks added or current CIDR blocks removed.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
    stateChangeError: z
      .intersection(
        StateChangeErrorSchema,
        z
          .any()
          .meta({ description: 'The error message if the state of an object failed to advance.' }),
      )
      .exactOptional(),
    associatedGateway: z
      .intersection(
        AssociatedGatewaySchema,
        z.any().meta({ description: 'Information about the associated gateway.' }),
      )
      .exactOptional(),
    associationId: z
      .intersection(
        DirectConnectGatewayAssociationIdSchema,
        z.any().meta({ description: 'The ID of the Direct Connect gateway association.' }),
      )
      .exactOptional(),
    allowedPrefixesToDirectConnectGateway: z
      .intersection(
        RouteFilterPrefixListSchema,
        z
          .any()
          .meta({
            description: 'The Amazon VPC prefixes to advertise to the Direct Connect gateway.',
          }),
      )
      .exactOptional(),
    virtualGatewayId: z
      .intersection(
        VirtualGatewayIdSchema,
        z
          .any()
          .meta({
            description:
              'The ID of the virtual private gateway. Applies only to private virtual interfaces.',
          }),
      )
      .exactOptional(),
    virtualGatewayRegion: z
      .intersection(
        VirtualGatewayRegionSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Web Services Region where the virtual private gateway is located.',
          }),
      )
      .exactOptional(),
    virtualGatewayOwnerAccount: z
      .intersection(
        OwnerAccountSchema,
        z
          .any()
          .meta({
            description:
              'The ID of the Amazon Web Services account that owns the virtual private gateway.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Information about an association between a Direct Connect gateway and a virtual private gateway or transit gateway.',
  })

export type DirectConnectGatewayAssociation = z.infer<typeof DirectConnectGatewayAssociationSchema>

export const AcceptDirectConnectGatewayAssociationProposalResultSchema = z.object({
  directConnectGatewayAssociation: DirectConnectGatewayAssociationSchema.exactOptional(),
})

export type AcceptDirectConnectGatewayAssociationProposalResult = z.infer<
  typeof AcceptDirectConnectGatewayAssociationProposalResultSchema
>

export const DirectConnectGatewayAssociationProposalIdSchema = z.string()

export type DirectConnectGatewayAssociationProposalId = z.infer<
  typeof DirectConnectGatewayAssociationProposalIdSchema
>

export const AcceptDirectConnectGatewayAssociationProposalRequestSchema = z.object({
  directConnectGatewayId: z.intersection(
    DirectConnectGatewayIdSchema,
    z.any().meta({ description: 'The ID of the Direct Connect gateway.' }),
  ),
  proposalId: z.intersection(
    DirectConnectGatewayAssociationProposalIdSchema,
    z.any().meta({ description: 'The ID of the request proposal.' }),
  ),
  associatedGatewayOwnerAccount: z.intersection(
    OwnerAccountSchema,
    z
      .any()
      .meta({
        description:
          'The ID of the Amazon Web Services account that owns the virtual private gateway or transit gateway.',
      }),
  ),
  overrideAllowedPrefixesToDirectConnectGateway: z
    .intersection(
      RouteFilterPrefixListSchema,
      z
        .any()
        .meta({
          description:
            '<p>Overrides the Amazon VPC prefixes advertised to the Direct Connect gateway.</p> <p>For information about how to set the prefixes, see <a href="https://docs.aws.amazon.com/directconnect/latest/UserGuide/multi-account-associate-vgw.html#allowed-prefixes">Allowed Prefixes</a> in the <i>Direct Connect User Guide</i>.</p>',
        }),
    )
    .exactOptional(),
})

export type AcceptDirectConnectGatewayAssociationProposalRequest = z.infer<
  typeof AcceptDirectConnectGatewayAssociationProposalRequestSchema
>

export const DirectConnectServerExceptionSchema = z.any()

export type DirectConnectServerException = z.infer<typeof DirectConnectServerExceptionSchema>

export const DirectConnectClientExceptionSchema = z.any()

export type DirectConnectClientException = z.infer<typeof DirectConnectClientExceptionSchema>

export const ConnectionIdSchema = z.string()

export type ConnectionId = z.infer<typeof ConnectionIdSchema>

export const ConnectionNameSchema = z.string()

export type ConnectionName = z.infer<typeof ConnectionNameSchema>

export const ConnectionStateSchema = z.enum([
  'ordering',
  'requested',
  'pending',
  'available',
  'down',
  'deleting',
  'deleted',
  'rejected',
  'unknown',
])

export type ConnectionState = z.infer<typeof ConnectionStateSchema>

export const LocationCodeSchema = z.string()

export type LocationCode = z.infer<typeof LocationCodeSchema>

export const BandwidthSchema = z.string()

export type Bandwidth = z.infer<typeof BandwidthSchema>

export const VLANSchema = z.int()

export type VLAN = z.infer<typeof VLANSchema>

export const PartnerNameSchema = z.string()

export type PartnerName = z.infer<typeof PartnerNameSchema>

export const LoaIssueTimeSchema = z.iso.datetime({ offset: true })

export type LoaIssueTime = z.infer<typeof LoaIssueTimeSchema>

export const LagIdSchema = z.string()

export type LagId = z.infer<typeof LagIdSchema>

export const AwsDeviceSchema = z.string().meta({ deprecated: true })

export type AwsDevice = z.infer<typeof AwsDeviceSchema>

export const JumboFrameCapableSchema = z.boolean()

export type JumboFrameCapable = z.infer<typeof JumboFrameCapableSchema>

export const AwsDeviceV2Schema = z.string()

export type AwsDeviceV2 = z.infer<typeof AwsDeviceV2Schema>

export const AwsLogicalDeviceIdSchema = z.string()

export type AwsLogicalDeviceId = z.infer<typeof AwsLogicalDeviceIdSchema>

export const HasLogicalRedundancySchema = z.enum(['unknown', 'yes', 'no'])

export type HasLogicalRedundancy = z.infer<typeof HasLogicalRedundancySchema>

export const TagKeySchema = z
  .string()
  .regex(/^([\p{L}\p{Z}\p{N}_.:\/=+\-@]*)$/u)
  .min(1)
  .max(128)

export type TagKey = z.infer<typeof TagKeySchema>

export const TagValueSchema = z
  .string()
  .regex(/^([\p{L}\p{Z}\p{N}_.:\/=+\-@]*)$/u)
  .min(0)
  .max(256)

export type TagValue = z.infer<typeof TagValueSchema>

export const TagSchema = z
  .object({
    key: z.intersection(TagKeySchema, z.any().meta({ description: 'The key.' })),
    value: z
      .intersection(TagValueSchema, z.any().meta({ description: 'The value.' }))
      .exactOptional(),
  })
  .meta({ description: 'Information about a tag.' })

export type Tag = z.infer<typeof TagSchema>

export const TagListSchema = z.array(TagSchema).min(1)

export type TagList = z.infer<typeof TagListSchema>

export const ProviderNameSchema = z.string()

export type ProviderName = z.infer<typeof ProviderNameSchema>

export const MacSecCapableSchema = z.boolean()

export type MacSecCapable = z.infer<typeof MacSecCapableSchema>

export const PortEncryptionStatusSchema = z.string()

export type PortEncryptionStatus = z.infer<typeof PortEncryptionStatusSchema>

export const EncryptionModeSchema = z.string()

export type EncryptionMode = z.infer<typeof EncryptionModeSchema>

export const SecretARNSchema = z.string()

export type SecretARN = z.infer<typeof SecretARNSchema>

export const CknSchema = z.string()

export type Ckn = z.infer<typeof CknSchema>

export const StateSchema = z.string()

export type State = z.infer<typeof StateSchema>

export const StartOnDateSchema = z.string()

export type StartOnDate = z.infer<typeof StartOnDateSchema>

export const MacSecKeySchema = z
  .object({
    secretARN: z
      .intersection(
        SecretARNSchema,
        z
          .any()
          .meta({
            description: 'The Amazon Resource Name (ARN) of the MAC Security (MACsec) secret key.',
          }),
      )
      .exactOptional(),
    ckn: z
      .intersection(
        CknSchema,
        z
          .any()
          .meta({ description: 'The Connection Key Name (CKN) for the MAC Security secret key.' }),
      )
      .exactOptional(),
    state: z
      .intersection(
        StateSchema,
        z
          .any()
          .meta({
            description:
              '<p>The state of the MAC Security (MACsec) secret key.</p> <p>The possible values are:</p> <ul> <li> <p> <code>associating</code>: The MAC Security (MACsec) secret key is being validated and not yet associated with the connection or LAG.</p> </li> <li> <p> <code>associated</code>: The MAC Security (MACsec) secret key is validated and associated with the connection or LAG.</p> </li> <li> <p> <code>disassociating</code>: The MAC Security (MACsec) secret key is being disassociated from the connection or LAG</p> </li> <li> <p> <code>disassociated</code>: The MAC Security (MACsec) secret key is no longer associated with the connection or LAG.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
    startOn: z
      .intersection(
        StartOnDateSchema,
        z
          .any()
          .meta({
            description:
              'The date that the MAC Security (MACsec) secret key takes effect. The value is displayed in UTC format.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Information about the MAC Security (MACsec) secret key.' })

export type MacSecKey = z.infer<typeof MacSecKeySchema>

export const MacSecKeyListSchema = z.array(MacSecKeySchema)

export type MacSecKeyList = z.infer<typeof MacSecKeyListSchema>

export const ConnectionSchema = z
  .object({
    ownerAccount: z
      .intersection(
        OwnerAccountSchema,
        z
          .any()
          .meta({
            description: 'The ID of the Amazon Web Services account that owns the connection.',
          }),
      )
      .exactOptional(),
    connectionId: z
      .intersection(ConnectionIdSchema, z.any().meta({ description: 'The ID of the connection.' }))
      .exactOptional(),
    connectionName: z
      .intersection(
        ConnectionNameSchema,
        z.any().meta({ description: 'The name of the connection.' }),
      )
      .exactOptional(),
    connectionState: z
      .intersection(
        ConnectionStateSchema,
        z
          .any()
          .meta({
            description:
              '<p>The state of the connection. The following are the possible values:</p> <ul> <li> <p> <code>ordering</code>: The initial state of a hosted connection provisioned on an interconnect. The connection stays in the ordering state until the owner of the hosted connection confirms or declines the connection order.</p> </li> <li> <p> <code>requested</code>: The initial state of a standard connection. The connection stays in the requested state until the Letter of Authorization (LOA) is sent to the customer.</p> </li> <li> <p> <code>pending</code>: The connection has been approved and is being initialized.</p> </li> <li> <p> <code>available</code>: The network link is up and the connection is ready for use.</p> </li> <li> <p> <code>down</code>: The network link is down.</p> </li> <li> <p> <code>deleting</code>: The connection is being deleted.</p> </li> <li> <p> <code>deleted</code>: The connection has been deleted.</p> </li> <li> <p> <code>rejected</code>: A hosted connection in the <code>ordering</code> state enters the <code>rejected</code> state if it is deleted by the customer.</p> </li> <li> <p> <code>unknown</code>: The state of the connection is not available.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
    region: z
      .intersection(
        RegionSchema,
        z
          .any()
          .meta({ description: 'The Amazon Web Services Region where the connection is located.' }),
      )
      .exactOptional(),
    location: z
      .intersection(
        LocationCodeSchema,
        z.any().meta({ description: 'The location of the connection.' }),
      )
      .exactOptional(),
    bandwidth: z
      .intersection(
        BandwidthSchema,
        z.any().meta({ description: 'The bandwidth of the connection.' }),
      )
      .exactOptional(),
    vlan: z
      .intersection(VLANSchema, z.any().meta({ description: 'The ID of the VLAN.' }))
      .exactOptional(),
    partnerName: z
      .intersection(
        PartnerNameSchema,
        z
          .any()
          .meta({
            description:
              'The name of the Direct Connect service provider associated with the connection.',
          }),
      )
      .exactOptional(),
    loaIssueTime: z
      .intersection(
        LoaIssueTimeSchema,
        z
          .any()
          .meta({
            description:
              'The time of the most recent call to <a>DescribeLoa</a> for this connection.',
          }),
      )
      .exactOptional(),
    lagId: z
      .intersection(LagIdSchema, z.any().meta({ description: 'The ID of the LAG.' }))
      .exactOptional(),
    awsDevice: z
      .intersection(
        AwsDeviceSchema,
        z
          .any()
          .meta({
            description: 'The Direct Connect endpoint on which the physical connection terminates.',
          }),
      )
      .exactOptional(),
    jumboFrameCapable: z
      .intersection(
        JumboFrameCapableSchema,
        z.any().meta({ description: 'Indicates whether jumbo frames (9001 MTU) are supported.' }),
      )
      .exactOptional(),
    awsDeviceV2: z
      .intersection(
        AwsDeviceV2Schema,
        z
          .any()
          .meta({
            description: 'The Direct Connect endpoint that terminates the physical connection.',
          }),
      )
      .exactOptional(),
    awsLogicalDeviceId: z
      .intersection(
        AwsLogicalDeviceIdSchema,
        z
          .any()
          .meta({
            description:
              'The Direct Connect endpoint that terminates the logical connection. This device might be different than the device that terminates the physical connection.',
          }),
      )
      .exactOptional(),
    hasLogicalRedundancy: z
      .intersection(
        HasLogicalRedundancySchema,
        z
          .any()
          .meta({
            description:
              'Indicates whether the connection supports a secondary BGP peer in the same address family (IPv4/IPv6).',
          }),
      )
      .exactOptional(),
    tags: z
      .intersection(
        TagListSchema,
        z.any().meta({ description: 'The tags associated with the connection.' }),
      )
      .exactOptional(),
    providerName: z
      .intersection(
        ProviderNameSchema,
        z
          .any()
          .meta({
            description: 'The name of the service provider associated with the connection.',
          }),
      )
      .exactOptional(),
    macSecCapable: z
      .intersection(
        MacSecCapableSchema,
        z
          .any()
          .meta({
            description: 'Indicates whether the connection supports MAC Security (MACsec).',
          }),
      )
      .exactOptional(),
    portEncryptionStatus: z
      .intersection(
        PortEncryptionStatusSchema,
        z
          .any()
          .meta({
            description:
              '<p>The MAC Security (MACsec) port link status of the connection.</p> <p>The valid values are <code>Encryption Up</code>, which means that there is an active Connection Key Name, or <code>Encryption Down</code>.</p>',
          }),
      )
      .exactOptional(),
    encryptionMode: z
      .intersection(
        EncryptionModeSchema,
        z
          .any()
          .meta({
            description:
              '<p>The MAC Security (MACsec) connection encryption mode.</p> <p>The valid values are <code>no_encrypt</code>, <code>should_encrypt</code>, and <code>must_encrypt</code>.</p>',
          }),
      )
      .exactOptional(),
    macSecKeys: z
      .intersection(
        MacSecKeyListSchema,
        z
          .any()
          .meta({
            description: 'The MAC Security (MACsec) security keys associated with the connection.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Information about an Direct Connect connection.' })

export type Connection = z.infer<typeof ConnectionSchema>

export const InterconnectIdSchema = z.string()

export type InterconnectId = z.infer<typeof InterconnectIdSchema>

export const AllocateConnectionOnInterconnectRequestSchema = z.object({
  bandwidth: z.intersection(
    BandwidthSchema,
    z
      .any()
      .meta({
        description:
          'The bandwidth of the connection. The possible values are 50Mbps, 100Mbps, 200Mbps, 300Mbps, 400Mbps, 500Mbps, 1Gbps, 2Gbps, 5Gbps, and 10Gbps. Note that only those Direct Connect Partners who have met specific requirements are allowed to create a 1Gbps, 2Gbps, 5Gbps or 10Gbps hosted connection.',
      }),
  ),
  connectionName: z.intersection(
    ConnectionNameSchema,
    z.any().meta({ description: 'The name of the provisioned connection.' }),
  ),
  ownerAccount: z.intersection(
    OwnerAccountSchema,
    z
      .any()
      .meta({
        description:
          'The ID of the Amazon Web Services account of the customer for whom the connection will be provisioned.',
      }),
  ),
  interconnectId: z.intersection(
    InterconnectIdSchema,
    z
      .any()
      .meta({
        description: 'The ID of the interconnect on which the connection will be provisioned.',
      }),
  ),
  vlan: z.intersection(
    VLANSchema,
    z.any().meta({ description: 'The dedicated VLAN provisioned to the connection.' }),
  ),
})

export type AllocateConnectionOnInterconnectRequest = z.infer<
  typeof AllocateConnectionOnInterconnectRequestSchema
>

export const AllocateHostedConnectionRequestSchema = z.object({
  connectionId: z.intersection(
    ConnectionIdSchema,
    z.any().meta({ description: 'The ID of the interconnect or LAG.' }),
  ),
  ownerAccount: z.intersection(
    OwnerAccountSchema,
    z
      .any()
      .meta({
        description:
          'The ID of the Amazon Web Services account ID of the customer for the connection.',
      }),
  ),
  bandwidth: z.intersection(
    BandwidthSchema,
    z
      .any()
      .meta({
        description:
          'The bandwidth of the connection. The possible values are 50Mbps, 100Mbps, 200Mbps, 300Mbps, 400Mbps, 500Mbps, 1Gbps, 2Gbps, 5Gbps, and 10Gbps. Note that only those Direct Connect Partners who have met specific requirements are allowed to create a 1Gbps, 2Gbps, 5Gbps or 10Gbps hosted connection. ',
      }),
  ),
  connectionName: z.intersection(
    ConnectionNameSchema,
    z.any().meta({ description: 'The name of the hosted connection.' }),
  ),
  vlan: z.intersection(
    VLANSchema,
    z.any().meta({ description: 'The dedicated VLAN provisioned to the hosted connection.' }),
  ),
  tags: z
    .intersection(
      TagListSchema,
      z.any().meta({ description: 'The tags associated with the connection.' }),
    )
    .exactOptional(),
})

export type AllocateHostedConnectionRequest = z.infer<typeof AllocateHostedConnectionRequestSchema>

export const DuplicateTagKeysExceptionSchema = z.any()

export type DuplicateTagKeysException = z.infer<typeof DuplicateTagKeysExceptionSchema>

export const TooManyTagsExceptionSchema = z.any()

export type TooManyTagsException = z.infer<typeof TooManyTagsExceptionSchema>

export const VirtualInterfaceIdSchema = z.string()

export type VirtualInterfaceId = z.infer<typeof VirtualInterfaceIdSchema>

export const VirtualInterfaceTypeSchema = z.string()

export type VirtualInterfaceType = z.infer<typeof VirtualInterfaceTypeSchema>

export const VirtualInterfaceNameSchema = z.string()

export type VirtualInterfaceName = z.infer<typeof VirtualInterfaceNameSchema>

export const ASNSchema = z.int()

export type ASN = z.infer<typeof ASNSchema>

export const LongAsnSchema = z.int()

export type LongAsn = z.infer<typeof LongAsnSchema>

export const BGPAuthKeySchema = z.string()

export type BGPAuthKey = z.infer<typeof BGPAuthKeySchema>

export const AmazonAddressSchema = z.string()

export type AmazonAddress = z.infer<typeof AmazonAddressSchema>

export const CustomerAddressSchema = z.string()

export type CustomerAddress = z.infer<typeof CustomerAddressSchema>

export const AddressFamilySchema = z.enum(['ipv4', 'ipv6'])

export type AddressFamily = z.infer<typeof AddressFamilySchema>

export const VirtualInterfaceStateSchema = z.enum([
  'confirming',
  'verifying',
  'pending',
  'available',
  'down',
  'deleting',
  'deleted',
  'rejected',
  'unknown',
])

export type VirtualInterfaceState = z.infer<typeof VirtualInterfaceStateSchema>

export const RouterConfigSchema = z.string()

export type RouterConfig = z.infer<typeof RouterConfigSchema>

export const MTUSchema = z.int()

export type MTU = z.infer<typeof MTUSchema>

export const BGPPeerIdSchema = z.string()

export type BGPPeerId = z.infer<typeof BGPPeerIdSchema>

export const BGPPeerStateSchema = z.enum([
  'verifying',
  'pending',
  'available',
  'deleting',
  'deleted',
])

export type BGPPeerState = z.infer<typeof BGPPeerStateSchema>

export const BGPStatusSchema = z.enum(['up', 'down', 'unknown'])

export type BGPStatus = z.infer<typeof BGPStatusSchema>

export const BGPPeerSchema = z
  .object({
    bgpPeerId: z
      .intersection(BGPPeerIdSchema, z.any().meta({ description: 'The ID of the BGP peer.' }))
      .exactOptional(),
    asn: z
      .intersection(
        ASNSchema,
        z
          .any()
          .meta({
            description:
              'The autonomous system (AS) number for Border Gateway Protocol (BGP) configuration.',
          }),
      )
      .exactOptional(),
    authKey: z
      .intersection(
        BGPAuthKeySchema,
        z
          .any()
          .meta({
            description:
              'The authentication key for BGP configuration. This string has a minimum length of 6 characters and and a maximun lenth of 80 characters.',
          }),
      )
      .exactOptional(),
    addressFamily: z
      .intersection(
        AddressFamilySchema,
        z.any().meta({ description: 'The address family for the BGP peer.' }),
      )
      .exactOptional(),
    amazonAddress: z
      .intersection(
        AmazonAddressSchema,
        z.any().meta({ description: 'The IP address assigned to the Amazon interface.' }),
      )
      .exactOptional(),
    customerAddress: z
      .intersection(
        CustomerAddressSchema,
        z.any().meta({ description: 'The IP address assigned to the customer interface.' }),
      )
      .exactOptional(),
    bgpPeerState: z
      .intersection(
        BGPPeerStateSchema,
        z
          .any()
          .meta({
            description:
              '<p>The state of the BGP peer. The following are the possible values:</p> <ul> <li> <p> <code>verifying</code>: The BGP peering addresses or ASN require validation before the BGP peer can be created. This state applies only to public virtual interfaces.</p> </li> <li> <p> <code>pending</code>: The BGP peer is created, and remains in this state until it is ready to be established.</p> </li> <li> <p> <code>available</code>: The BGP peer is ready to be established.</p> </li> <li> <p> <code>deleting</code>: The BGP peer is being deleted.</p> </li> <li> <p> <code>deleted</code>: The BGP peer is deleted and cannot be established.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
    bgpStatus: z
      .intersection(
        BGPStatusSchema,
        z
          .any()
          .meta({
            description:
              '<p>The status of the BGP peer. The following are the possible values:</p> <ul> <li> <p> <code>up</code>: The BGP peer is established. This state does not indicate the state of the routing function. Ensure that you are receiving routes over the BGP session.</p> </li> <li> <p> <code>down</code>: The BGP peer is down.</p> </li> <li> <p> <code>unknown</code>: The BGP peer status is not available.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
    awsDeviceV2: z
      .intersection(
        AwsDeviceV2Schema,
        z.any().meta({ description: 'The Direct Connect endpoint that terminates the BGP peer.' }),
      )
      .exactOptional(),
    awsLogicalDeviceId: z
      .intersection(
        AwsLogicalDeviceIdSchema,
        z
          .any()
          .meta({
            description:
              'The Direct Connect endpoint that terminates the logical connection. This device might be different than the device that terminates the physical connection.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Information about a BGP peer.' })

export type BGPPeer = z.infer<typeof BGPPeerSchema>

export const BGPPeerListSchema = z.array(BGPPeerSchema)

export type BGPPeerList = z.infer<typeof BGPPeerListSchema>

export const SiteLinkEnabledSchema = z.boolean()

export type SiteLinkEnabled = z.infer<typeof SiteLinkEnabledSchema>

export const VirtualInterfaceSchema = z
  .object({
    ownerAccount: z
      .intersection(
        OwnerAccountSchema,
        z
          .any()
          .meta({
            description:
              'The ID of the Amazon Web Services account that owns the virtual interface.',
          }),
      )
      .exactOptional(),
    virtualInterfaceId: z
      .intersection(
        VirtualInterfaceIdSchema,
        z.any().meta({ description: 'The ID of the virtual interface.' }),
      )
      .exactOptional(),
    location: z
      .intersection(
        LocationCodeSchema,
        z.any().meta({ description: 'The location of the connection.' }),
      )
      .exactOptional(),
    connectionId: z
      .intersection(ConnectionIdSchema, z.any().meta({ description: 'The ID of the connection.' }))
      .exactOptional(),
    virtualInterfaceType: z
      .intersection(
        VirtualInterfaceTypeSchema,
        z
          .any()
          .meta({
            description:
              'The type of virtual interface. The possible values are <code>private</code> and <code>public</code>.',
          }),
      )
      .exactOptional(),
    virtualInterfaceName: z
      .intersection(
        VirtualInterfaceNameSchema,
        z
          .any()
          .meta({
            description:
              'The name of the virtual interface assigned by the customer network. The name has a maximum of 100 characters. The following are valid characters: a-z, 0-9 and a hyphen (-).',
          }),
      )
      .exactOptional(),
    vlan: z
      .intersection(VLANSchema, z.any().meta({ description: 'The ID of the VLAN.' }))
      .exactOptional(),
    asn: z
      .intersection(
        ASNSchema,
        z
          .any()
          .meta({
            description:
              '<p>The autonomous system (AS) number for Border Gateway Protocol (BGP) configuration.</p> <p>The valid values are 1-2147483647.</p>',
          }),
      )
      .exactOptional(),
    amazonSideAsn: z
      .intersection(
        LongAsnSchema,
        z
          .any()
          .meta({
            description:
              'The autonomous system number (ASN) for the Amazon side of the connection.',
          }),
      )
      .exactOptional(),
    authKey: z
      .intersection(
        BGPAuthKeySchema,
        z
          .any()
          .meta({
            description:
              'The authentication key for BGP configuration. This string has a minimum length of 6 characters and and a maximun lenth of 80 characters.',
          }),
      )
      .exactOptional(),
    amazonAddress: z
      .intersection(
        AmazonAddressSchema,
        z.any().meta({ description: 'The IP address assigned to the Amazon interface.' }),
      )
      .exactOptional(),
    customerAddress: z
      .intersection(
        CustomerAddressSchema,
        z.any().meta({ description: 'The IP address assigned to the customer interface.' }),
      )
      .exactOptional(),
    addressFamily: z
      .intersection(
        AddressFamilySchema,
        z.any().meta({ description: 'The address family for the BGP peer.' }),
      )
      .exactOptional(),
    virtualInterfaceState: z
      .intersection(
        VirtualInterfaceStateSchema,
        z
          .any()
          .meta({
            description:
              '<p>The state of the virtual interface. The following are the possible values:</p> <ul> <li> <p> <code>confirming</code>: The creation of the virtual interface is pending confirmation from the virtual interface owner. If the owner of the virtual interface is different from the owner of the connection on which it is provisioned, then the virtual interface will remain in this state until it is confirmed by the virtual interface owner.</p> </li> <li> <p> <code>verifying</code>: This state only applies to public virtual interfaces. Each public virtual interface needs validation before the virtual interface can be created.</p> </li> <li> <p> <code>pending</code>: A virtual interface is in this state from the time that it is created until the virtual interface is ready to forward traffic.</p> </li> <li> <p> <code>available</code>: A virtual interface that is able to forward traffic.</p> </li> <li> <p> <code>down</code>: A virtual interface that is BGP down.</p> </li> <li> <p> <code>deleting</code>: A virtual interface is in this state immediately after calling <a>DeleteVirtualInterface</a> until it can no longer forward traffic.</p> </li> <li> <p> <code>deleted</code>: A virtual interface that cannot forward traffic.</p> </li> <li> <p> <code>rejected</code>: The virtual interface owner has declined creation of the virtual interface. If a virtual interface in the <code>Confirming</code> state is deleted by the virtual interface owner, the virtual interface enters the <code>Rejected</code> state.</p> </li> <li> <p> <code>unknown</code>: The state of the virtual interface is not available.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
    customerRouterConfig: z
      .intersection(
        RouterConfigSchema,
        z.any().meta({ description: 'The customer router configuration.' }),
      )
      .exactOptional(),
    mtu: z
      .intersection(
        MTUSchema,
        z
          .any()
          .meta({
            description:
              'The maximum transmission unit (MTU), in bytes. The supported values are 1500 and 9001. The default value is 1500.',
          }),
      )
      .exactOptional(),
    jumboFrameCapable: z
      .intersection(
        JumboFrameCapableSchema,
        z.any().meta({ description: 'Indicates whether jumbo frames (9001 MTU) are supported.' }),
      )
      .exactOptional(),
    virtualGatewayId: z
      .intersection(
        VirtualGatewayIdSchema,
        z
          .any()
          .meta({
            description:
              'The ID of the virtual private gateway. Applies only to private virtual interfaces.',
          }),
      )
      .exactOptional(),
    directConnectGatewayId: z
      .intersection(
        DirectConnectGatewayIdSchema,
        z.any().meta({ description: 'The ID of the Direct Connect gateway.' }),
      )
      .exactOptional(),
    routeFilterPrefixes: z
      .intersection(
        RouteFilterPrefixListSchema,
        z
          .any()
          .meta({
            description:
              'The routes to be advertised to the Amazon Web Services network in this Region. Applies to public virtual interfaces.',
          }),
      )
      .exactOptional(),
    bgpPeers: z
      .intersection(
        BGPPeerListSchema,
        z.any().meta({ description: 'The BGP peers configured on this virtual interface.' }),
      )
      .exactOptional(),
    region: z
      .intersection(
        RegionSchema,
        z
          .any()
          .meta({
            description: 'The Amazon Web Services Region where the virtual interface is located.',
          }),
      )
      .exactOptional(),
    awsDeviceV2: z
      .intersection(
        AwsDeviceV2Schema,
        z
          .any()
          .meta({
            description: 'The Direct Connect endpoint that terminates the physical connection.',
          }),
      )
      .exactOptional(),
    awsLogicalDeviceId: z
      .intersection(
        AwsLogicalDeviceIdSchema,
        z
          .any()
          .meta({
            description:
              'The Direct Connect endpoint that terminates the logical connection. This device might be different than the device that terminates the physical connection.',
          }),
      )
      .exactOptional(),
    tags: z
      .intersection(
        TagListSchema,
        z.any().meta({ description: 'The tags associated with the virtual interface.' }),
      )
      .exactOptional(),
    siteLinkEnabled: z
      .intersection(
        SiteLinkEnabledSchema,
        z.any().meta({ description: 'Indicates whether SiteLink is enabled.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Information about a virtual interface.' })

export type VirtualInterface = z.infer<typeof VirtualInterfaceSchema>

export const NewPrivateVirtualInterfaceAllocationSchema = z
  .object({
    virtualInterfaceName: z.intersection(
      VirtualInterfaceNameSchema,
      z
        .any()
        .meta({
          description:
            'The name of the virtual interface assigned by the customer network. The name has a maximum of 100 characters. The following are valid characters: a-z, 0-9 and a hyphen (-).',
        }),
    ),
    vlan: z.intersection(VLANSchema, z.any().meta({ description: 'The ID of the VLAN.' })),
    asn: z.intersection(
      ASNSchema,
      z
        .any()
        .meta({
          description:
            '<p>The autonomous system (AS) number for Border Gateway Protocol (BGP) configuration.</p> <p>The valid values are 1-2147483647.</p>',
        }),
    ),
    mtu: z
      .intersection(
        MTUSchema,
        z
          .any()
          .meta({
            description:
              'The maximum transmission unit (MTU), in bytes. The supported values are 1500 and 9001. The default value is 1500.',
          }),
      )
      .exactOptional(),
    authKey: z
      .intersection(
        BGPAuthKeySchema,
        z
          .any()
          .meta({
            description:
              'The authentication key for BGP configuration. This string has a minimum length of 6 characters and and a maximun lenth of 80 characters.',
          }),
      )
      .exactOptional(),
    amazonAddress: z
      .intersection(
        AmazonAddressSchema,
        z.any().meta({ description: 'The IP address assigned to the Amazon interface.' }),
      )
      .exactOptional(),
    addressFamily: z
      .intersection(
        AddressFamilySchema,
        z.any().meta({ description: 'The address family for the BGP peer.' }),
      )
      .exactOptional(),
    customerAddress: z
      .intersection(
        CustomerAddressSchema,
        z.any().meta({ description: 'The IP address assigned to the customer interface.' }),
      )
      .exactOptional(),
    tags: z
      .intersection(
        TagListSchema,
        z.any().meta({ description: 'The tags associated with the private virtual interface.' }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'Information about a private virtual interface to be provisioned on a connection.',
  })

export type NewPrivateVirtualInterfaceAllocation = z.infer<
  typeof NewPrivateVirtualInterfaceAllocationSchema
>

export const AllocatePrivateVirtualInterfaceRequestSchema = z.object({
  connectionId: z.intersection(
    ConnectionIdSchema,
    z
      .any()
      .meta({
        description:
          'The ID of the connection on which the private virtual interface is provisioned.',
      }),
  ),
  ownerAccount: z.intersection(
    OwnerAccountSchema,
    z
      .any()
      .meta({
        description:
          'The ID of the Amazon Web Services account that owns the virtual private interface.',
      }),
  ),
  newPrivateVirtualInterfaceAllocation: z.intersection(
    NewPrivateVirtualInterfaceAllocationSchema,
    z.any().meta({ description: 'Information about the private virtual interface.' }),
  ),
})

export type AllocatePrivateVirtualInterfaceRequest = z.infer<
  typeof AllocatePrivateVirtualInterfaceRequestSchema
>

export const NewPublicVirtualInterfaceAllocationSchema = z
  .object({
    virtualInterfaceName: z.intersection(
      VirtualInterfaceNameSchema,
      z
        .any()
        .meta({
          description:
            'The name of the virtual interface assigned by the customer network. The name has a maximum of 100 characters. The following are valid characters: a-z, 0-9 and a hyphen (-).',
        }),
    ),
    vlan: z.intersection(VLANSchema, z.any().meta({ description: 'The ID of the VLAN.' })),
    asn: z.intersection(
      ASNSchema,
      z
        .any()
        .meta({
          description:
            '<p>The autonomous system (AS) number for Border Gateway Protocol (BGP) configuration.</p> <p>The valid values are 1-2147483647.</p>',
        }),
    ),
    authKey: z
      .intersection(
        BGPAuthKeySchema,
        z
          .any()
          .meta({
            description:
              'The authentication key for BGP configuration. This string has a minimum length of 6 characters and and a maximun lenth of 80 characters.',
          }),
      )
      .exactOptional(),
    amazonAddress: z
      .intersection(
        AmazonAddressSchema,
        z.any().meta({ description: 'The IP address assigned to the Amazon interface.' }),
      )
      .exactOptional(),
    customerAddress: z
      .intersection(
        CustomerAddressSchema,
        z.any().meta({ description: 'The IP address assigned to the customer interface.' }),
      )
      .exactOptional(),
    addressFamily: z
      .intersection(
        AddressFamilySchema,
        z.any().meta({ description: 'The address family for the BGP peer.' }),
      )
      .exactOptional(),
    routeFilterPrefixes: z
      .intersection(
        RouteFilterPrefixListSchema,
        z
          .any()
          .meta({
            description:
              'The routes to be advertised to the Amazon Web Services network in this Region. Applies to public virtual interfaces.',
          }),
      )
      .exactOptional(),
    tags: z
      .intersection(
        TagListSchema,
        z.any().meta({ description: 'The tags associated with the public virtual interface.' }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'Information about a public virtual interface to be provisioned on a connection.',
  })

export type NewPublicVirtualInterfaceAllocation = z.infer<
  typeof NewPublicVirtualInterfaceAllocationSchema
>

export const AllocatePublicVirtualInterfaceRequestSchema = z.object({
  connectionId: z.intersection(
    ConnectionIdSchema,
    z
      .any()
      .meta({
        description:
          'The ID of the connection on which the public virtual interface is provisioned.',
      }),
  ),
  ownerAccount: z.intersection(
    OwnerAccountSchema,
    z
      .any()
      .meta({
        description:
          'The ID of the Amazon Web Services account that owns the public virtual interface.',
      }),
  ),
  newPublicVirtualInterfaceAllocation: z.intersection(
    NewPublicVirtualInterfaceAllocationSchema,
    z.any().meta({ description: 'Information about the public virtual interface.' }),
  ),
})

export type AllocatePublicVirtualInterfaceRequest = z.infer<
  typeof AllocatePublicVirtualInterfaceRequestSchema
>

export const AllocateTransitVirtualInterfaceResultSchema = z.object({
  virtualInterface: VirtualInterfaceSchema.exactOptional(),
})

export type AllocateTransitVirtualInterfaceResult = z.infer<
  typeof AllocateTransitVirtualInterfaceResultSchema
>

export const NewTransitVirtualInterfaceAllocationSchema = z
  .object({
    virtualInterfaceName: z
      .intersection(
        VirtualInterfaceNameSchema,
        z
          .any()
          .meta({
            description:
              'The name of the virtual interface assigned by the customer network. The name has a maximum of 100 characters. The following are valid characters: a-z, 0-9 and a hyphen (-).',
          }),
      )
      .exactOptional(),
    vlan: z
      .intersection(VLANSchema, z.any().meta({ description: 'The ID of the VLAN.' }))
      .exactOptional(),
    asn: z
      .intersection(
        ASNSchema,
        z
          .any()
          .meta({
            description:
              '<p>The autonomous system (AS) number for Border Gateway Protocol (BGP) configuration.</p> <p>The valid values are 1-2147483647.</p>',
          }),
      )
      .exactOptional(),
    mtu: z
      .intersection(
        MTUSchema,
        z
          .any()
          .meta({
            description:
              'The maximum transmission unit (MTU), in bytes. The supported values are 1500 and 9001. The default value is 1500. ',
          }),
      )
      .exactOptional(),
    authKey: z
      .intersection(
        BGPAuthKeySchema,
        z
          .any()
          .meta({
            description:
              'The authentication key for BGP configuration. This string has a minimum length of 6 characters and and a maximun lenth of 80 characters.',
          }),
      )
      .exactOptional(),
    amazonAddress: z
      .intersection(
        AmazonAddressSchema,
        z.any().meta({ description: 'The IP address assigned to the Amazon interface.' }),
      )
      .exactOptional(),
    customerAddress: z
      .intersection(
        CustomerAddressSchema,
        z.any().meta({ description: 'The IP address assigned to the customer interface.' }),
      )
      .exactOptional(),
    addressFamily: z
      .intersection(
        AddressFamilySchema,
        z.any().meta({ description: 'The address family for the BGP peer.' }),
      )
      .exactOptional(),
    tags: z
      .intersection(
        TagListSchema,
        z.any().meta({ description: 'The tags associated with the transitive virtual interface.' }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'Information about a transit virtual interface to be provisioned on a connection.',
  })

export type NewTransitVirtualInterfaceAllocation = z.infer<
  typeof NewTransitVirtualInterfaceAllocationSchema
>

export const AllocateTransitVirtualInterfaceRequestSchema = z.object({
  connectionId: z.intersection(
    ConnectionIdSchema,
    z
      .any()
      .meta({
        description:
          'The ID of the connection on which the transit virtual interface is provisioned.',
      }),
  ),
  ownerAccount: z.intersection(
    OwnerAccountSchema,
    z
      .any()
      .meta({
        description:
          'The ID of the Amazon Web Services account that owns the transit virtual interface.',
      }),
  ),
  newTransitVirtualInterfaceAllocation: z.intersection(
    NewTransitVirtualInterfaceAllocationSchema,
    z.any().meta({ description: 'Information about the transit virtual interface.' }),
  ),
})

export type AllocateTransitVirtualInterfaceRequest = z.infer<
  typeof AllocateTransitVirtualInterfaceRequestSchema
>

export const AssociateConnectionWithLagRequestSchema = z.object({
  connectionId: z.intersection(
    ConnectionIdSchema,
    z.any().meta({ description: 'The ID of the connection.' }),
  ),
  lagId: z.intersection(
    LagIdSchema,
    z.any().meta({ description: 'The ID of the LAG with which to associate the connection.' }),
  ),
})

export type AssociateConnectionWithLagRequest = z.infer<
  typeof AssociateConnectionWithLagRequestSchema
>

export const AssociateHostedConnectionRequestSchema = z.object({
  connectionId: z.intersection(
    ConnectionIdSchema,
    z.any().meta({ description: 'The ID of the hosted connection.' }),
  ),
  parentConnectionId: z.intersection(
    ConnectionIdSchema,
    z.any().meta({ description: 'The ID of the interconnect or the LAG.' }),
  ),
})

export type AssociateHostedConnectionRequest = z.infer<
  typeof AssociateHostedConnectionRequestSchema
>

export const AssociateMacSecKeyResponseSchema = z.object({
  connectionId: z
    .intersection(
      ConnectionIdSchema,
      z
        .any()
        .meta({
          description:
            'The ID of the dedicated connection (dxcon-xxxx), or the ID of the LAG (dxlag-xxxx).',
        }),
    )
    .exactOptional(),
  macSecKeys: z
    .intersection(
      MacSecKeyListSchema,
      z
        .any()
        .meta({
          description:
            'The MAC Security (MACsec) security keys associated with the dedicated connection.',
        }),
    )
    .exactOptional(),
})

export type AssociateMacSecKeyResponse = z.infer<typeof AssociateMacSecKeyResponseSchema>

export const CakSchema = z.string()

export type Cak = z.infer<typeof CakSchema>

export const AssociateMacSecKeyRequestSchema = z.object({
  connectionId: z.intersection(
    ConnectionIdSchema,
    z
      .any()
      .meta({
        description:
          '<p>The ID of the dedicated connection (dxcon-xxxx), or the ID of the LAG (dxlag-xxxx).</p> <p>You can use <a>DescribeConnections</a> or <a>DescribeLags</a> to retrieve connection ID.</p>',
      }),
  ),
  secretARN: z
    .intersection(
      SecretARNSchema,
      z
        .any()
        .meta({
          description:
            '<p>The Amazon Resource Name (ARN) of the MAC Security (MACsec) secret key to associate with the dedicated connection.</p> <p>You can use <a>DescribeConnections</a> or <a>DescribeLags</a> to retrieve the MAC Security (MACsec) secret key.</p> <p>If you use this request parameter, you do not use the <code>ckn</code> and <code>cak</code> request parameters.</p>',
        }),
    )
    .exactOptional(),
  ckn: z
    .intersection(
      CknSchema,
      z
        .any()
        .meta({
          description:
            '<p>The MAC Security (MACsec) CKN to associate with the dedicated connection.</p> <p>You can create the CKN/CAK pair using an industry standard tool.</p> <p> The valid values are 64 hexadecimal characters (0-9, A-E).</p> <p>If you use this request parameter, you must use the <code>cak</code> request parameter and not use the <code>secretARN</code> request parameter.</p>',
        }),
    )
    .exactOptional(),
  cak: z
    .intersection(
      CakSchema,
      z
        .any()
        .meta({
          description:
            '<p>The MAC Security (MACsec) CAK to associate with the dedicated connection.</p> <p>You can create the CKN/CAK pair using an industry standard tool.</p> <p> The valid values are 64 hexadecimal characters (0-9, A-E).</p> <p>If you use this request parameter, you must use the <code>ckn</code> request parameter and not use the <code>secretARN</code> request parameter.</p>',
        }),
    )
    .exactOptional(),
})

export type AssociateMacSecKeyRequest = z.infer<typeof AssociateMacSecKeyRequestSchema>

export const AssociateVirtualInterfaceRequestSchema = z.object({
  virtualInterfaceId: z.intersection(
    VirtualInterfaceIdSchema,
    z.any().meta({ description: 'The ID of the virtual interface.' }),
  ),
  connectionId: z.intersection(
    ConnectionIdSchema,
    z.any().meta({ description: 'The ID of the LAG or connection.' }),
  ),
})

export type AssociateVirtualInterfaceRequest = z.infer<
  typeof AssociateVirtualInterfaceRequestSchema
>

export const ConfirmConnectionResponseSchema = z.object({
  connectionState: z
    .intersection(
      ConnectionStateSchema,
      z
        .any()
        .meta({
          description:
            '<p>The state of the connection. The following are the possible values:</p> <ul> <li> <p> <code>ordering</code>: The initial state of a hosted connection provisioned on an interconnect. The connection stays in the ordering state until the owner of the hosted connection confirms or declines the connection order.</p> </li> <li> <p> <code>requested</code>: The initial state of a standard connection. The connection stays in the requested state until the Letter of Authorization (LOA) is sent to the customer.</p> </li> <li> <p> <code>pending</code>: The connection has been approved and is being initialized.</p> </li> <li> <p> <code>available</code>: The network link is up and the connection is ready for use.</p> </li> <li> <p> <code>down</code>: The network link is down.</p> </li> <li> <p> <code>deleting</code>: The connection is being deleted.</p> </li> <li> <p> <code>deleted</code>: The connection has been deleted.</p> </li> <li> <p> <code>rejected</code>: A hosted connection in the <code>ordering</code> state enters the <code>rejected</code> state if it is deleted by the customer.</p> </li> <li> <p> <code>unknown</code>: The state of the connection is not available.</p> </li> </ul>',
        }),
    )
    .exactOptional(),
})

export type ConfirmConnectionResponse = z.infer<typeof ConfirmConnectionResponseSchema>

export const ConfirmConnectionRequestSchema = z.object({
  connectionId: z.intersection(
    ConnectionIdSchema,
    z.any().meta({ description: 'The ID of the hosted connection.' }),
  ),
})

export type ConfirmConnectionRequest = z.infer<typeof ConfirmConnectionRequestSchema>

export const StatusSchema = z.string().max(30)

export type Status = z.infer<typeof StatusSchema>

export const ConfirmCustomerAgreementResponseSchema = z.object({
  status: z
    .intersection(
      StatusSchema,
      z
        .any()
        .meta({
          description:
            ' The status of the customer agreement when the connection was created. This will be either <code>signed</code> or <code>unsigned</code>. ',
        }),
    )
    .exactOptional(),
})

export type ConfirmCustomerAgreementResponse = z.infer<
  typeof ConfirmCustomerAgreementResponseSchema
>

export const AgreementNameSchema = z.string().max(100)

export type AgreementName = z.infer<typeof AgreementNameSchema>

export const ConfirmCustomerAgreementRequestSchema = z.object({
  agreementName: z
    .intersection(
      AgreementNameSchema,
      z.any().meta({ description: ' The name of the customer agreement. ' }),
    )
    .exactOptional(),
})

export type ConfirmCustomerAgreementRequest = z.infer<typeof ConfirmCustomerAgreementRequestSchema>

export const ConfirmPrivateVirtualInterfaceResponseSchema = z.object({
  virtualInterfaceState: z
    .intersection(
      VirtualInterfaceStateSchema,
      z
        .any()
        .meta({
          description:
            '<p>The state of the virtual interface. The following are the possible values:</p> <ul> <li> <p> <code>confirming</code>: The creation of the virtual interface is pending confirmation from the virtual interface owner. If the owner of the virtual interface is different from the owner of the connection on which it is provisioned, then the virtual interface will remain in this state until it is confirmed by the virtual interface owner.</p> </li> <li> <p> <code>verifying</code>: This state only applies to public virtual interfaces. Each public virtual interface needs validation before the virtual interface can be created.</p> </li> <li> <p> <code>pending</code>: A virtual interface is in this state from the time that it is created until the virtual interface is ready to forward traffic.</p> </li> <li> <p> <code>available</code>: A virtual interface that is able to forward traffic.</p> </li> <li> <p> <code>down</code>: A virtual interface that is BGP down.</p> </li> <li> <p> <code>deleting</code>: A virtual interface is in this state immediately after calling <a>DeleteVirtualInterface</a> until it can no longer forward traffic.</p> </li> <li> <p> <code>deleted</code>: A virtual interface that cannot forward traffic.</p> </li> <li> <p> <code>rejected</code>: The virtual interface owner has declined creation of the virtual interface. If a virtual interface in the <code>Confirming</code> state is deleted by the virtual interface owner, the virtual interface enters the <code>Rejected</code> state.</p> </li> <li> <p> <code>unknown</code>: The state of the virtual interface is not available.</p> </li> </ul>',
        }),
    )
    .exactOptional(),
})

export type ConfirmPrivateVirtualInterfaceResponse = z.infer<
  typeof ConfirmPrivateVirtualInterfaceResponseSchema
>

export const ConfirmPrivateVirtualInterfaceRequestSchema = z.object({
  virtualInterfaceId: z.intersection(
    VirtualInterfaceIdSchema,
    z.any().meta({ description: 'The ID of the virtual interface.' }),
  ),
  virtualGatewayId: z
    .intersection(
      VirtualGatewayIdSchema,
      z.any().meta({ description: 'The ID of the virtual private gateway.' }),
    )
    .exactOptional(),
  directConnectGatewayId: z
    .intersection(
      DirectConnectGatewayIdSchema,
      z.any().meta({ description: 'The ID of the Direct Connect gateway.' }),
    )
    .exactOptional(),
})

export type ConfirmPrivateVirtualInterfaceRequest = z.infer<
  typeof ConfirmPrivateVirtualInterfaceRequestSchema
>

export const ConfirmPublicVirtualInterfaceResponseSchema = z.object({
  virtualInterfaceState: z
    .intersection(
      VirtualInterfaceStateSchema,
      z
        .any()
        .meta({
          description:
            '<p>The state of the virtual interface. The following are the possible values:</p> <ul> <li> <p> <code>confirming</code>: The creation of the virtual interface is pending confirmation from the virtual interface owner. If the owner of the virtual interface is different from the owner of the connection on which it is provisioned, then the virtual interface will remain in this state until it is confirmed by the virtual interface owner.</p> </li> <li> <p> <code>verifying</code>: This state only applies to public virtual interfaces. Each public virtual interface needs validation before the virtual interface can be created.</p> </li> <li> <p> <code>pending</code>: A virtual interface is in this state from the time that it is created until the virtual interface is ready to forward traffic.</p> </li> <li> <p> <code>available</code>: A virtual interface that is able to forward traffic.</p> </li> <li> <p> <code>down</code>: A virtual interface that is BGP down.</p> </li> <li> <p> <code>deleting</code>: A virtual interface is in this state immediately after calling <a>DeleteVirtualInterface</a> until it can no longer forward traffic.</p> </li> <li> <p> <code>deleted</code>: A virtual interface that cannot forward traffic.</p> </li> <li> <p> <code>rejected</code>: The virtual interface owner has declined creation of the virtual interface. If a virtual interface in the <code>Confirming</code> state is deleted by the virtual interface owner, the virtual interface enters the <code>Rejected</code> state.</p> </li> <li> <p> <code>unknown</code>: The state of the virtual interface is not available.</p> </li> </ul>',
        }),
    )
    .exactOptional(),
})

export type ConfirmPublicVirtualInterfaceResponse = z.infer<
  typeof ConfirmPublicVirtualInterfaceResponseSchema
>

export const ConfirmPublicVirtualInterfaceRequestSchema = z.object({
  virtualInterfaceId: z.intersection(
    VirtualInterfaceIdSchema,
    z.any().meta({ description: 'The ID of the virtual interface.' }),
  ),
})

export type ConfirmPublicVirtualInterfaceRequest = z.infer<
  typeof ConfirmPublicVirtualInterfaceRequestSchema
>

export const ConfirmTransitVirtualInterfaceResponseSchema = z.object({
  virtualInterfaceState: z
    .intersection(
      VirtualInterfaceStateSchema,
      z
        .any()
        .meta({
          description:
            '<p>The state of the virtual interface. The following are the possible values:</p> <ul> <li> <p> <code>confirming</code>: The creation of the virtual interface is pending confirmation from the virtual interface owner. If the owner of the virtual interface is different from the owner of the connection on which it is provisioned, then the virtual interface will remain in this state until it is confirmed by the virtual interface owner.</p> </li> <li> <p> <code>verifying</code>: This state only applies to public virtual interfaces. Each public virtual interface needs validation before the virtual interface can be created.</p> </li> <li> <p> <code>pending</code>: A virtual interface is in this state from the time that it is created until the virtual interface is ready to forward traffic.</p> </li> <li> <p> <code>available</code>: A virtual interface that is able to forward traffic.</p> </li> <li> <p> <code>down</code>: A virtual interface that is BGP down.</p> </li> <li> <p> <code>deleting</code>: A virtual interface is in this state immediately after calling <a>DeleteVirtualInterface</a> until it can no longer forward traffic.</p> </li> <li> <p> <code>deleted</code>: A virtual interface that cannot forward traffic.</p> </li> <li> <p> <code>rejected</code>: The virtual interface owner has declined creation of the virtual interface. If a virtual interface in the <code>Confirming</code> state is deleted by the virtual interface owner, the virtual interface enters the <code>Rejected</code> state.</p> </li> <li> <p> <code>unknown</code>: The state of the virtual interface is not available.</p> </li> </ul>',
        }),
    )
    .exactOptional(),
})

export type ConfirmTransitVirtualInterfaceResponse = z.infer<
  typeof ConfirmTransitVirtualInterfaceResponseSchema
>

export const ConfirmTransitVirtualInterfaceRequestSchema = z.object({
  virtualInterfaceId: z.intersection(
    VirtualInterfaceIdSchema,
    z.any().meta({ description: 'The ID of the virtual interface.' }),
  ),
  directConnectGatewayId: z.intersection(
    DirectConnectGatewayIdSchema,
    z.any().meta({ description: 'The ID of the Direct Connect gateway.' }),
  ),
})

export type ConfirmTransitVirtualInterfaceRequest = z.infer<
  typeof ConfirmTransitVirtualInterfaceRequestSchema
>

export const CreateBGPPeerResponseSchema = z.object({
  virtualInterface: z
    .intersection(VirtualInterfaceSchema, z.any().meta({ description: 'The virtual interface.' }))
    .exactOptional(),
})

export type CreateBGPPeerResponse = z.infer<typeof CreateBGPPeerResponseSchema>

export const NewBGPPeerSchema = z
  .object({
    asn: z
      .intersection(
        ASNSchema,
        z
          .any()
          .meta({
            description:
              'The autonomous system (AS) number for Border Gateway Protocol (BGP) configuration.',
          }),
      )
      .exactOptional(),
    authKey: z
      .intersection(
        BGPAuthKeySchema,
        z
          .any()
          .meta({
            description:
              'The authentication key for BGP configuration. This string has a minimum length of 6 characters and and a maximun lenth of 80 characters.',
          }),
      )
      .exactOptional(),
    addressFamily: z
      .intersection(
        AddressFamilySchema,
        z.any().meta({ description: 'The address family for the BGP peer.' }),
      )
      .exactOptional(),
    amazonAddress: z
      .intersection(
        AmazonAddressSchema,
        z.any().meta({ description: 'The IP address assigned to the Amazon interface.' }),
      )
      .exactOptional(),
    customerAddress: z
      .intersection(
        CustomerAddressSchema,
        z.any().meta({ description: 'The IP address assigned to the customer interface.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Information about a new BGP peer.' })

export type NewBGPPeer = z.infer<typeof NewBGPPeerSchema>

export const CreateBGPPeerRequestSchema = z.object({
  virtualInterfaceId: z
    .intersection(
      VirtualInterfaceIdSchema,
      z.any().meta({ description: 'The ID of the virtual interface.' }),
    )
    .exactOptional(),
  newBGPPeer: z
    .intersection(
      NewBGPPeerSchema,
      z.any().meta({ description: 'Information about the BGP peer.' }),
    )
    .exactOptional(),
})

export type CreateBGPPeerRequest = z.infer<typeof CreateBGPPeerRequestSchema>

export const RequestMACSecSchema = z.boolean()

export type RequestMACSec = z.infer<typeof RequestMACSecSchema>

export const CreateConnectionRequestSchema = z.object({
  location: z.intersection(
    LocationCodeSchema,
    z.any().meta({ description: 'The location of the connection.' }),
  ),
  bandwidth: z.intersection(
    BandwidthSchema,
    z.any().meta({ description: 'The bandwidth of the connection.' }),
  ),
  connectionName: z.intersection(
    ConnectionNameSchema,
    z.any().meta({ description: 'The name of the connection.' }),
  ),
  lagId: z
    .intersection(LagIdSchema, z.any().meta({ description: 'The ID of the LAG.' }))
    .exactOptional(),
  tags: z
    .intersection(
      TagListSchema,
      z.any().meta({ description: 'The tags to associate with the lag.' }),
    )
    .exactOptional(),
  providerName: z
    .intersection(
      ProviderNameSchema,
      z
        .any()
        .meta({
          description: 'The name of the service provider associated with the requested connection.',
        }),
    )
    .exactOptional(),
  requestMACSec: z
    .intersection(
      RequestMACSecSchema,
      z
        .any()
        .meta({
          description:
            '<p>Indicates whether you want the connection to support MAC Security (MACsec).</p> <p>MAC Security (MACsec) is only available on dedicated connections. For information about MAC Security (MACsec) prerequisties, see <a href="https://docs.aws.amazon.com/directconnect/latest/UserGuide/direct-connect-mac-sec-getting-started.html#mac-sec-prerequisites">MACsec prerequisties</a> in the <i>Direct Connect User Guide</i>.</p>',
        }),
    )
    .exactOptional(),
})

export type CreateConnectionRequest = z.infer<typeof CreateConnectionRequestSchema>

export const DirectConnectGatewayNameSchema = z.string()

export type DirectConnectGatewayName = z.infer<typeof DirectConnectGatewayNameSchema>

export const DirectConnectGatewayStateSchema = z.enum([
  'pending',
  'available',
  'deleting',
  'deleted',
])

export type DirectConnectGatewayState = z.infer<typeof DirectConnectGatewayStateSchema>

export const DirectConnectGatewaySchema = z
  .object({
    directConnectGatewayId: z
      .intersection(
        DirectConnectGatewayIdSchema,
        z.any().meta({ description: 'The ID of the Direct Connect gateway.' }),
      )
      .exactOptional(),
    directConnectGatewayName: z
      .intersection(
        DirectConnectGatewayNameSchema,
        z.any().meta({ description: 'The name of the Direct Connect gateway.' }),
      )
      .exactOptional(),
    amazonSideAsn: z
      .intersection(
        LongAsnSchema,
        z
          .any()
          .meta({
            description:
              'The autonomous system number (ASN) for the Amazon side of the connection.',
          }),
      )
      .exactOptional(),
    ownerAccount: z
      .intersection(
        OwnerAccountSchema,
        z
          .any()
          .meta({
            description:
              'The ID of the Amazon Web Services account that owns the Direct Connect gateway.',
          }),
      )
      .exactOptional(),
    directConnectGatewayState: z
      .intersection(
        DirectConnectGatewayStateSchema,
        z
          .any()
          .meta({
            description:
              '<p>The state of the Direct Connect gateway. The following are the possible values:</p> <ul> <li> <p> <code>pending</code>: The initial state after calling <a>CreateDirectConnectGateway</a>.</p> </li> <li> <p> <code>available</code>: The Direct Connect gateway is ready for use.</p> </li> <li> <p> <code>deleting</code>: The initial state after calling <a>DeleteDirectConnectGateway</a>.</p> </li> <li> <p> <code>deleted</code>: The Direct Connect gateway is deleted and cannot pass traffic.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
    stateChangeError: z
      .intersection(
        StateChangeErrorSchema,
        z
          .any()
          .meta({ description: 'The error message if the state of an object failed to advance.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Information about a Direct Connect gateway, which enables you to connect virtual interfaces and virtual private gateway or transit gateways.',
  })

export type DirectConnectGateway = z.infer<typeof DirectConnectGatewaySchema>

export const CreateDirectConnectGatewayResultSchema = z.object({
  directConnectGateway: z
    .intersection(
      DirectConnectGatewaySchema,
      z.any().meta({ description: 'The Direct Connect gateway.' }),
    )
    .exactOptional(),
})

export type CreateDirectConnectGatewayResult = z.infer<
  typeof CreateDirectConnectGatewayResultSchema
>

export const CreateDirectConnectGatewayRequestSchema = z.object({
  directConnectGatewayName: z.intersection(
    DirectConnectGatewayNameSchema,
    z.any().meta({ description: 'The name of the Direct Connect gateway.' }),
  ),
  amazonSideAsn: z
    .intersection(
      LongAsnSchema,
      z
        .any()
        .meta({
          description:
            'The autonomous system number (ASN) for Border Gateway Protocol (BGP) to be configured on the Amazon side of the connection. The ASN must be in the private range of 64,512 to 65,534 or 4,200,000,000 to 4,294,967,294. The default is 64512.',
        }),
    )
    .exactOptional(),
})

export type CreateDirectConnectGatewayRequest = z.infer<
  typeof CreateDirectConnectGatewayRequestSchema
>

export const CreateDirectConnectGatewayAssociationResultSchema = z.object({
  directConnectGatewayAssociation: z
    .intersection(
      DirectConnectGatewayAssociationSchema,
      z.any().meta({ description: 'The association to be created.' }),
    )
    .exactOptional(),
})

export type CreateDirectConnectGatewayAssociationResult = z.infer<
  typeof CreateDirectConnectGatewayAssociationResultSchema
>

export const GatewayIdToAssociateSchema = z.string()

export type GatewayIdToAssociate = z.infer<typeof GatewayIdToAssociateSchema>

export const CreateDirectConnectGatewayAssociationRequestSchema = z.object({
  directConnectGatewayId: z.intersection(
    DirectConnectGatewayIdSchema,
    z.any().meta({ description: 'The ID of the Direct Connect gateway.' }),
  ),
  gatewayId: z
    .intersection(
      GatewayIdToAssociateSchema,
      z.any().meta({ description: 'The ID of the virtual private gateway or transit gateway.' }),
    )
    .exactOptional(),
  addAllowedPrefixesToDirectConnectGateway: z
    .intersection(
      RouteFilterPrefixListSchema,
      z
        .any()
        .meta({
          description:
            '<p>The Amazon VPC prefixes to advertise to the Direct Connect gateway</p> <p>This parameter is required when you create an association to a transit gateway.</p> <p>For information about how to set the prefixes, see <a href="https://docs.aws.amazon.com/directconnect/latest/UserGuide/multi-account-associate-vgw.html#allowed-prefixes">Allowed Prefixes</a> in the <i>Direct Connect User Guide</i>.</p>',
        }),
    )
    .exactOptional(),
  virtualGatewayId: z
    .intersection(
      VirtualGatewayIdSchema,
      z.any().meta({ description: 'The ID of the virtual private gateway.' }),
    )
    .exactOptional(),
})

export type CreateDirectConnectGatewayAssociationRequest = z.infer<
  typeof CreateDirectConnectGatewayAssociationRequestSchema
>

export const DirectConnectGatewayAssociationProposalStateSchema = z.enum([
  'requested',
  'accepted',
  'deleted',
])

export type DirectConnectGatewayAssociationProposalState = z.infer<
  typeof DirectConnectGatewayAssociationProposalStateSchema
>

export const DirectConnectGatewayAssociationProposalSchema = z
  .object({
    proposalId: z
      .intersection(
        DirectConnectGatewayAssociationProposalIdSchema,
        z.any().meta({ description: 'The ID of the association proposal.' }),
      )
      .exactOptional(),
    directConnectGatewayId: z
      .intersection(
        DirectConnectGatewayIdSchema,
        z.any().meta({ description: 'The ID of the Direct Connect gateway.' }),
      )
      .exactOptional(),
    directConnectGatewayOwnerAccount: z
      .intersection(
        OwnerAccountSchema,
        z
          .any()
          .meta({
            description:
              'The ID of the Amazon Web Services account that owns the Direct Connect gateway.',
          }),
      )
      .exactOptional(),
    proposalState: z
      .intersection(
        DirectConnectGatewayAssociationProposalStateSchema,
        z
          .any()
          .meta({
            description:
              '<p>The state of the proposal. The following are possible values:</p> <ul> <li> <p> <code>accepted</code>: The proposal has been accepted. The Direct Connect gateway association is available to use in this state.</p> </li> <li> <p> <code>deleted</code>: The proposal has been deleted by the owner that made the proposal. The Direct Connect gateway association cannot be used in this state.</p> </li> <li> <p> <code>requested</code>: The proposal has been requested. The Direct Connect gateway association cannot be used in this state.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
    associatedGateway: z
      .intersection(
        AssociatedGatewaySchema,
        z.any().meta({ description: 'Information about the associated gateway.' }),
      )
      .exactOptional(),
    existingAllowedPrefixesToDirectConnectGateway: z
      .intersection(
        RouteFilterPrefixListSchema,
        z
          .any()
          .meta({
            description:
              'The existing Amazon VPC prefixes advertised to the Direct Connect gateway.',
          }),
      )
      .exactOptional(),
    requestedAllowedPrefixesToDirectConnectGateway: z
      .intersection(
        RouteFilterPrefixListSchema,
        z
          .any()
          .meta({
            description: 'The Amazon VPC prefixes to advertise to the Direct Connect gateway.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Information about the proposal request to attach a virtual private gateway to a Direct Connect gateway. ',
  })

export type DirectConnectGatewayAssociationProposal = z.infer<
  typeof DirectConnectGatewayAssociationProposalSchema
>

export const CreateDirectConnectGatewayAssociationProposalResultSchema = z.object({
  directConnectGatewayAssociationProposal: z
    .intersection(
      DirectConnectGatewayAssociationProposalSchema,
      z.any().meta({ description: 'Information about the Direct Connect gateway proposal.' }),
    )
    .exactOptional(),
})

export type CreateDirectConnectGatewayAssociationProposalResult = z.infer<
  typeof CreateDirectConnectGatewayAssociationProposalResultSchema
>

export const CreateDirectConnectGatewayAssociationProposalRequestSchema = z.object({
  directConnectGatewayId: z.intersection(
    DirectConnectGatewayIdSchema,
    z.any().meta({ description: 'The ID of the Direct Connect gateway.' }),
  ),
  directConnectGatewayOwnerAccount: z.intersection(
    OwnerAccountSchema,
    z
      .any()
      .meta({
        description:
          'The ID of the Amazon Web Services account that owns the Direct Connect gateway.',
      }),
  ),
  gatewayId: z.intersection(
    GatewayIdToAssociateSchema,
    z.any().meta({ description: 'The ID of the virtual private gateway or transit gateway.' }),
  ),
  addAllowedPrefixesToDirectConnectGateway: z
    .intersection(
      RouteFilterPrefixListSchema,
      z
        .any()
        .meta({
          description: 'The Amazon VPC prefixes to advertise to the Direct Connect gateway.',
        }),
    )
    .exactOptional(),
  removeAllowedPrefixesToDirectConnectGateway: z
    .intersection(
      RouteFilterPrefixListSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon VPC prefixes to no longer advertise to the Direct Connect gateway.',
        }),
    )
    .exactOptional(),
})

export type CreateDirectConnectGatewayAssociationProposalRequest = z.infer<
  typeof CreateDirectConnectGatewayAssociationProposalRequestSchema
>

export const InterconnectNameSchema = z.string()

export type InterconnectName = z.infer<typeof InterconnectNameSchema>

export const InterconnectStateSchema = z.enum([
  'requested',
  'pending',
  'available',
  'down',
  'deleting',
  'deleted',
  'unknown',
])

export type InterconnectState = z.infer<typeof InterconnectStateSchema>

export const InterconnectSchema = z
  .object({
    interconnectId: z
      .intersection(
        InterconnectIdSchema,
        z.any().meta({ description: 'The ID of the interconnect.' }),
      )
      .exactOptional(),
    interconnectName: z
      .intersection(
        InterconnectNameSchema,
        z.any().meta({ description: 'The name of the interconnect.' }),
      )
      .exactOptional(),
    interconnectState: z
      .intersection(
        InterconnectStateSchema,
        z
          .any()
          .meta({
            description:
              '<p>The state of the interconnect. The following are the possible values:</p> <ul> <li> <p> <code>requested</code>: The initial state of an interconnect. The interconnect stays in the requested state until the Letter of Authorization (LOA) is sent to the customer.</p> </li> <li> <p> <code>pending</code>: The interconnect is approved, and is being initialized.</p> </li> <li> <p> <code>available</code>: The network link is up, and the interconnect is ready for use.</p> </li> <li> <p> <code>down</code>: The network link is down.</p> </li> <li> <p> <code>deleting</code>: The interconnect is being deleted.</p> </li> <li> <p> <code>deleted</code>: The interconnect is deleted.</p> </li> <li> <p> <code>unknown</code>: The state of the interconnect is not available.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
    region: z
      .intersection(
        RegionSchema,
        z
          .any()
          .meta({ description: 'The Amazon Web Services Region where the connection is located.' }),
      )
      .exactOptional(),
    location: z
      .intersection(
        LocationCodeSchema,
        z.any().meta({ description: 'The location of the connection.' }),
      )
      .exactOptional(),
    bandwidth: z
      .intersection(
        BandwidthSchema,
        z.any().meta({ description: 'The bandwidth of the connection.' }),
      )
      .exactOptional(),
    loaIssueTime: z
      .intersection(
        LoaIssueTimeSchema,
        z
          .any()
          .meta({
            description:
              'The time of the most recent call to <a>DescribeLoa</a> for this connection.',
          }),
      )
      .exactOptional(),
    lagId: z
      .intersection(LagIdSchema, z.any().meta({ description: 'The ID of the LAG.' }))
      .exactOptional(),
    awsDevice: z
      .intersection(
        AwsDeviceSchema,
        z
          .any()
          .meta({
            description: 'The Direct Connect endpoint on which the physical connection terminates.',
          }),
      )
      .exactOptional(),
    jumboFrameCapable: z
      .intersection(
        JumboFrameCapableSchema,
        z.any().meta({ description: 'Indicates whether jumbo frames (9001 MTU) are supported.' }),
      )
      .exactOptional(),
    awsDeviceV2: z
      .intersection(
        AwsDeviceV2Schema,
        z
          .any()
          .meta({
            description: 'The Direct Connect endpoint that terminates the physical connection.',
          }),
      )
      .exactOptional(),
    awsLogicalDeviceId: z
      .intersection(
        AwsLogicalDeviceIdSchema,
        z
          .any()
          .meta({
            description:
              'The Direct Connect endpoint that terminates the logical connection. This device might be different than the device that terminates the physical connection.',
          }),
      )
      .exactOptional(),
    hasLogicalRedundancy: z
      .intersection(
        HasLogicalRedundancySchema,
        z
          .any()
          .meta({
            description:
              'Indicates whether the interconnect supports a secondary BGP in the same address family (IPv4/IPv6).',
          }),
      )
      .exactOptional(),
    tags: z
      .intersection(
        TagListSchema,
        z.any().meta({ description: 'The tags associated with the interconnect.' }),
      )
      .exactOptional(),
    providerName: z
      .intersection(
        ProviderNameSchema,
        z
          .any()
          .meta({
            description: 'The name of the service provider associated with the interconnect.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Information about an interconnect.' })

export type Interconnect = z.infer<typeof InterconnectSchema>

export const CreateInterconnectRequestSchema = z.object({
  interconnectName: z.intersection(
    InterconnectNameSchema,
    z.any().meta({ description: 'The name of the interconnect.' }),
  ),
  bandwidth: z.intersection(
    BandwidthSchema,
    z.any().meta({ description: 'The port bandwidth, in Gbps. The possible values are 1 and 10.' }),
  ),
  location: z.intersection(
    LocationCodeSchema,
    z.any().meta({ description: 'The location of the interconnect.' }),
  ),
  lagId: z
    .intersection(LagIdSchema, z.any().meta({ description: 'The ID of the LAG.' }))
    .exactOptional(),
  tags: z
    .intersection(
      TagListSchema,
      z.any().meta({ description: 'The tags to associate with the interconnect.' }),
    )
    .exactOptional(),
  providerName: z
    .intersection(
      ProviderNameSchema,
      z
        .any()
        .meta({
          description: 'The name of the service provider associated with the interconnect.',
        }),
    )
    .exactOptional(),
})

export type CreateInterconnectRequest = z.infer<typeof CreateInterconnectRequestSchema>

export const CountSchema = z.int()

export type Count = z.infer<typeof CountSchema>

export const LagNameSchema = z.string()

export type LagName = z.infer<typeof LagNameSchema>

export const LagStateSchema = z.enum([
  'requested',
  'pending',
  'available',
  'down',
  'deleting',
  'deleted',
  'unknown',
])

export type LagState = z.infer<typeof LagStateSchema>

export const ConnectionListSchema = z.array(ConnectionSchema)

export type ConnectionList = z.infer<typeof ConnectionListSchema>

export const BooleanFlagSchema = z.boolean()

export type BooleanFlag = z.infer<typeof BooleanFlagSchema>

export const LagSchema = z
  .object({
    connectionsBandwidth: z
      .intersection(
        BandwidthSchema,
        z
          .any()
          .meta({
            description:
              'The individual bandwidth of the physical connections bundled by the LAG. The possible values are 1Gbps and 10Gbps. ',
          }),
      )
      .exactOptional(),
    numberOfConnections: z
      .intersection(
        CountSchema,
        z
          .any()
          .meta({
            description:
              'The number of physical dedicated connections bundled by the LAG, up to a maximum of 10.',
          }),
      )
      .exactOptional(),
    lagId: z
      .intersection(LagIdSchema, z.any().meta({ description: 'The ID of the LAG.' }))
      .exactOptional(),
    ownerAccount: z
      .intersection(
        OwnerAccountSchema,
        z
          .any()
          .meta({ description: 'The ID of the Amazon Web Services account that owns the LAG.' }),
      )
      .exactOptional(),
    lagName: z
      .intersection(LagNameSchema, z.any().meta({ description: 'The name of the LAG.' }))
      .exactOptional(),
    lagState: z
      .intersection(
        LagStateSchema,
        z
          .any()
          .meta({
            description:
              '<p>The state of the LAG. The following are the possible values:</p> <ul> <li> <p> <code>requested</code>: The initial state of a LAG. The LAG stays in the requested state until the Letter of Authorization (LOA) is available.</p> </li> <li> <p> <code>pending</code>: The LAG has been approved and is being initialized.</p> </li> <li> <p> <code>available</code>: The network link is established and the LAG is ready for use.</p> </li> <li> <p> <code>down</code>: The network link is down.</p> </li> <li> <p> <code>deleting</code>: The LAG is being deleted.</p> </li> <li> <p> <code>deleted</code>: The LAG is deleted.</p> </li> <li> <p> <code>unknown</code>: The state of the LAG is not available.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
    location: z
      .intersection(LocationCodeSchema, z.any().meta({ description: 'The location of the LAG.' }))
      .exactOptional(),
    region: z
      .intersection(
        RegionSchema,
        z
          .any()
          .meta({ description: 'The Amazon Web Services Region where the connection is located.' }),
      )
      .exactOptional(),
    minimumLinks: z
      .intersection(
        CountSchema,
        z
          .any()
          .meta({
            description:
              'The minimum number of physical dedicated connections that must be operational for the LAG itself to be operational.',
          }),
      )
      .exactOptional(),
    awsDevice: z
      .intersection(
        AwsDeviceSchema,
        z.any().meta({ description: 'The Direct Connect endpoint that hosts the LAG.' }),
      )
      .exactOptional(),
    awsDeviceV2: z
      .intersection(
        AwsDeviceV2Schema,
        z.any().meta({ description: 'The Direct Connect endpoint that hosts the LAG.' }),
      )
      .exactOptional(),
    awsLogicalDeviceId: z
      .intersection(
        AwsLogicalDeviceIdSchema,
        z
          .any()
          .meta({
            description:
              'The Direct Connect endpoint that terminates the logical connection. This device might be different than the device that terminates the physical connection.',
          }),
      )
      .exactOptional(),
    connections: z
      .intersection(
        ConnectionListSchema,
        z.any().meta({ description: 'The connections bundled by the LAG.' }),
      )
      .exactOptional(),
    allowsHostedConnections: z
      .intersection(
        BooleanFlagSchema,
        z.any().meta({ description: 'Indicates whether the LAG can host other connections.' }),
      )
      .exactOptional(),
    jumboFrameCapable: z
      .intersection(
        JumboFrameCapableSchema,
        z.any().meta({ description: 'Indicates whether jumbo frames (9001 MTU) are supported.' }),
      )
      .exactOptional(),
    hasLogicalRedundancy: z
      .intersection(
        HasLogicalRedundancySchema,
        z
          .any()
          .meta({
            description:
              'Indicates whether the LAG supports a secondary BGP peer in the same address family (IPv4/IPv6).',
          }),
      )
      .exactOptional(),
    tags: z
      .intersection(
        TagListSchema,
        z.any().meta({ description: 'The tags associated with the LAG.' }),
      )
      .exactOptional(),
    providerName: z
      .intersection(
        ProviderNameSchema,
        z.any().meta({ description: 'The name of the service provider associated with the LAG.' }),
      )
      .exactOptional(),
    macSecCapable: z
      .intersection(
        MacSecCapableSchema,
        z.any().meta({ description: 'Indicates whether the LAG supports MAC Security (MACsec).' }),
      )
      .exactOptional(),
    encryptionMode: z
      .intersection(
        EncryptionModeSchema,
        z
          .any()
          .meta({
            description:
              '<p>The LAG MAC Security (MACsec) encryption mode.</p> <p>The valid values are <code>no_encrypt</code>, <code>should_encrypt</code>, and <code>must_encrypt</code>.</p>',
          }),
      )
      .exactOptional(),
    macSecKeys: z
      .intersection(
        MacSecKeyListSchema,
        z
          .any()
          .meta({
            description: 'The MAC Security (MACsec) security keys associated with the LAG.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Information about a link aggregation group (LAG).' })

export type Lag = z.infer<typeof LagSchema>

export const CreateLagRequestSchema = z.object({
  numberOfConnections: z.intersection(
    CountSchema,
    z
      .any()
      .meta({
        description:
          'The number of physical dedicated connections initially provisioned and bundled by the LAG.',
      }),
  ),
  location: z.intersection(
    LocationCodeSchema,
    z.any().meta({ description: 'The location for the LAG.' }),
  ),
  connectionsBandwidth: z.intersection(
    BandwidthSchema,
    z
      .any()
      .meta({
        description:
          'The bandwidth of the individual physical dedicated connections bundled by the LAG. The possible values are 1Gbps and 10Gbps. ',
      }),
  ),
  lagName: z.intersection(LagNameSchema, z.any().meta({ description: 'The name of the LAG.' })),
  connectionId: z
    .intersection(
      ConnectionIdSchema,
      z
        .any()
        .meta({ description: 'The ID of an existing dedicated connection to migrate to the LAG.' }),
    )
    .exactOptional(),
  tags: z
    .intersection(
      TagListSchema,
      z.any().meta({ description: 'The tags to associate with the LAG.' }),
    )
    .exactOptional(),
  childConnectionTags: z
    .intersection(
      TagListSchema,
      z.any().meta({ description: 'The tags to associate with the automtically created LAGs.' }),
    )
    .exactOptional(),
  providerName: z
    .intersection(
      ProviderNameSchema,
      z.any().meta({ description: 'The name of the service provider associated with the LAG.' }),
    )
    .exactOptional(),
  requestMACSec: z
    .intersection(
      RequestMACSecSchema,
      z
        .any()
        .meta({
          description:
            '<p>Indicates whether the connection will support MAC Security (MACsec).</p> <note> <p>All connections in the LAG must be capable of supporting MAC Security (MACsec). For information about MAC Security (MACsec) prerequisties, see <a href="https://docs.aws.amazon.com/directconnect/latest/UserGuide/direct-connect-mac-sec-getting-started.html#mac-sec-prerequisites">MACsec prerequisties</a> in the <i>Direct Connect User Guide</i>.</p> </note>',
        }),
    )
    .exactOptional(),
})

export type CreateLagRequest = z.infer<typeof CreateLagRequestSchema>

export const EnableSiteLinkSchema = z.boolean()

export type EnableSiteLink = z.infer<typeof EnableSiteLinkSchema>

export const NewPrivateVirtualInterfaceSchema = z
  .object({
    virtualInterfaceName: z.intersection(
      VirtualInterfaceNameSchema,
      z
        .any()
        .meta({
          description:
            'The name of the virtual interface assigned by the customer network. The name has a maximum of 100 characters. The following are valid characters: a-z, 0-9 and a hyphen (-).',
        }),
    ),
    vlan: z.intersection(VLANSchema, z.any().meta({ description: 'The ID of the VLAN.' })),
    asn: z.intersection(
      ASNSchema,
      z
        .any()
        .meta({
          description:
            '<p>The autonomous system (AS) number for Border Gateway Protocol (BGP) configuration.</p> <p>The valid values are 1-2147483647.</p>',
        }),
    ),
    mtu: z
      .intersection(
        MTUSchema,
        z
          .any()
          .meta({
            description:
              'The maximum transmission unit (MTU), in bytes. The supported values are 1500 and 9001. The default value is 1500.',
          }),
      )
      .exactOptional(),
    authKey: z
      .intersection(
        BGPAuthKeySchema,
        z
          .any()
          .meta({
            description:
              'The authentication key for BGP configuration. This string has a minimum length of 6 characters and and a maximun lenth of 80 characters.',
          }),
      )
      .exactOptional(),
    amazonAddress: z
      .intersection(
        AmazonAddressSchema,
        z.any().meta({ description: 'The IP address assigned to the Amazon interface.' }),
      )
      .exactOptional(),
    customerAddress: z
      .intersection(
        CustomerAddressSchema,
        z.any().meta({ description: 'The IP address assigned to the customer interface.' }),
      )
      .exactOptional(),
    addressFamily: z
      .intersection(
        AddressFamilySchema,
        z.any().meta({ description: 'The address family for the BGP peer.' }),
      )
      .exactOptional(),
    virtualGatewayId: z
      .intersection(
        VirtualGatewayIdSchema,
        z.any().meta({ description: 'The ID of the virtual private gateway.' }),
      )
      .exactOptional(),
    directConnectGatewayId: z
      .intersection(
        DirectConnectGatewayIdSchema,
        z.any().meta({ description: 'The ID of the Direct Connect gateway.' }),
      )
      .exactOptional(),
    tags: z
      .intersection(
        TagListSchema,
        z.any().meta({ description: 'The tags associated with the private virtual interface.' }),
      )
      .exactOptional(),
    enableSiteLink: z
      .intersection(
        EnableSiteLinkSchema,
        z.any().meta({ description: 'Indicates whether to enable or disable SiteLink.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Information about a private virtual interface.' })

export type NewPrivateVirtualInterface = z.infer<typeof NewPrivateVirtualInterfaceSchema>

export const CreatePrivateVirtualInterfaceRequestSchema = z.object({
  connectionId: z.intersection(
    ConnectionIdSchema,
    z.any().meta({ description: 'The ID of the connection.' }),
  ),
  newPrivateVirtualInterface: z.intersection(
    NewPrivateVirtualInterfaceSchema,
    z.any().meta({ description: 'Information about the private virtual interface.' }),
  ),
})

export type CreatePrivateVirtualInterfaceRequest = z.infer<
  typeof CreatePrivateVirtualInterfaceRequestSchema
>

export const NewPublicVirtualInterfaceSchema = z
  .object({
    virtualInterfaceName: z.intersection(
      VirtualInterfaceNameSchema,
      z
        .any()
        .meta({
          description:
            'The name of the virtual interface assigned by the customer network. The name has a maximum of 100 characters. The following are valid characters: a-z, 0-9 and a hyphen (-).',
        }),
    ),
    vlan: z.intersection(VLANSchema, z.any().meta({ description: 'The ID of the VLAN.' })),
    asn: z.intersection(
      ASNSchema,
      z
        .any()
        .meta({
          description:
            '<p>The autonomous system (AS) number for Border Gateway Protocol (BGP) configuration.</p> <p>The valid values are 1-2147483647.</p>',
        }),
    ),
    authKey: z
      .intersection(
        BGPAuthKeySchema,
        z
          .any()
          .meta({
            description:
              'The authentication key for BGP configuration. This string has a minimum length of 6 characters and and a maximun lenth of 80 characters.',
          }),
      )
      .exactOptional(),
    amazonAddress: z
      .intersection(
        AmazonAddressSchema,
        z.any().meta({ description: 'The IP address assigned to the Amazon interface.' }),
      )
      .exactOptional(),
    customerAddress: z
      .intersection(
        CustomerAddressSchema,
        z.any().meta({ description: 'The IP address assigned to the customer interface.' }),
      )
      .exactOptional(),
    addressFamily: z
      .intersection(
        AddressFamilySchema,
        z.any().meta({ description: 'The address family for the BGP peer.' }),
      )
      .exactOptional(),
    routeFilterPrefixes: z
      .intersection(
        RouteFilterPrefixListSchema,
        z
          .any()
          .meta({
            description:
              'The routes to be advertised to the Amazon Web Services network in this Region. Applies to public virtual interfaces.',
          }),
      )
      .exactOptional(),
    tags: z
      .intersection(
        TagListSchema,
        z.any().meta({ description: 'The tags associated with the public virtual interface.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Information about a public virtual interface.' })

export type NewPublicVirtualInterface = z.infer<typeof NewPublicVirtualInterfaceSchema>

export const CreatePublicVirtualInterfaceRequestSchema = z.object({
  connectionId: z.intersection(
    ConnectionIdSchema,
    z.any().meta({ description: 'The ID of the connection.' }),
  ),
  newPublicVirtualInterface: z.intersection(
    NewPublicVirtualInterfaceSchema,
    z.any().meta({ description: 'Information about the public virtual interface.' }),
  ),
})

export type CreatePublicVirtualInterfaceRequest = z.infer<
  typeof CreatePublicVirtualInterfaceRequestSchema
>

export const CreateTransitVirtualInterfaceResultSchema = z.object({
  virtualInterface: VirtualInterfaceSchema.exactOptional(),
})

export type CreateTransitVirtualInterfaceResult = z.infer<
  typeof CreateTransitVirtualInterfaceResultSchema
>

export const NewTransitVirtualInterfaceSchema = z
  .object({
    virtualInterfaceName: z
      .intersection(
        VirtualInterfaceNameSchema,
        z
          .any()
          .meta({
            description:
              'The name of the virtual interface assigned by the customer network. The name has a maximum of 100 characters. The following are valid characters: a-z, 0-9 and a hyphen (-).',
          }),
      )
      .exactOptional(),
    vlan: z
      .intersection(VLANSchema, z.any().meta({ description: 'The ID of the VLAN.' }))
      .exactOptional(),
    asn: z
      .intersection(
        ASNSchema,
        z
          .any()
          .meta({
            description:
              '<p>The autonomous system (AS) number for Border Gateway Protocol (BGP) configuration.</p> <p>The valid values are 1-2147483647.</p>',
          }),
      )
      .exactOptional(),
    mtu: z
      .intersection(
        MTUSchema,
        z
          .any()
          .meta({
            description:
              'The maximum transmission unit (MTU), in bytes. The supported values are 1500 and 9001. The default value is 1500.',
          }),
      )
      .exactOptional(),
    authKey: z
      .intersection(
        BGPAuthKeySchema,
        z
          .any()
          .meta({
            description:
              'The authentication key for BGP configuration. This string has a minimum length of 6 characters and and a maximun lenth of 80 characters.',
          }),
      )
      .exactOptional(),
    amazonAddress: z
      .intersection(
        AmazonAddressSchema,
        z.any().meta({ description: 'The IP address assigned to the Amazon interface.' }),
      )
      .exactOptional(),
    customerAddress: z
      .intersection(
        CustomerAddressSchema,
        z.any().meta({ description: 'The IP address assigned to the customer interface.' }),
      )
      .exactOptional(),
    addressFamily: z
      .intersection(
        AddressFamilySchema,
        z.any().meta({ description: 'The address family for the BGP peer.' }),
      )
      .exactOptional(),
    directConnectGatewayId: z
      .intersection(
        DirectConnectGatewayIdSchema,
        z.any().meta({ description: 'The ID of the Direct Connect gateway.' }),
      )
      .exactOptional(),
    tags: z
      .intersection(
        TagListSchema,
        z.any().meta({ description: 'The tags associated with the transitive virtual interface.' }),
      )
      .exactOptional(),
    enableSiteLink: z
      .intersection(
        EnableSiteLinkSchema,
        z.any().meta({ description: 'Indicates whether to enable or disable SiteLink.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Information about a transit virtual interface.' })

export type NewTransitVirtualInterface = z.infer<typeof NewTransitVirtualInterfaceSchema>

export const CreateTransitVirtualInterfaceRequestSchema = z.object({
  connectionId: z.intersection(
    ConnectionIdSchema,
    z.any().meta({ description: 'The ID of the connection.' }),
  ),
  newTransitVirtualInterface: z.intersection(
    NewTransitVirtualInterfaceSchema,
    z.any().meta({ description: 'Information about the transit virtual interface.' }),
  ),
})

export type CreateTransitVirtualInterfaceRequest = z.infer<
  typeof CreateTransitVirtualInterfaceRequestSchema
>

export const DeleteBGPPeerResponseSchema = z.object({
  virtualInterface: z
    .intersection(VirtualInterfaceSchema, z.any().meta({ description: 'The virtual interface.' }))
    .exactOptional(),
})

export type DeleteBGPPeerResponse = z.infer<typeof DeleteBGPPeerResponseSchema>

export const DeleteBGPPeerRequestSchema = z.object({
  virtualInterfaceId: z
    .intersection(
      VirtualInterfaceIdSchema,
      z.any().meta({ description: 'The ID of the virtual interface.' }),
    )
    .exactOptional(),
  asn: z
    .intersection(
      ASNSchema,
      z
        .any()
        .meta({
          description:
            'The autonomous system (AS) number for Border Gateway Protocol (BGP) configuration.',
        }),
    )
    .exactOptional(),
  customerAddress: z
    .intersection(
      CustomerAddressSchema,
      z.any().meta({ description: 'The IP address assigned to the customer interface.' }),
    )
    .exactOptional(),
  bgpPeerId: z
    .intersection(BGPPeerIdSchema, z.any().meta({ description: 'The ID of the BGP peer.' }))
    .exactOptional(),
})

export type DeleteBGPPeerRequest = z.infer<typeof DeleteBGPPeerRequestSchema>

export const DeleteConnectionRequestSchema = z.object({
  connectionId: z.intersection(
    ConnectionIdSchema,
    z.any().meta({ description: 'The ID of the connection.' }),
  ),
})

export type DeleteConnectionRequest = z.infer<typeof DeleteConnectionRequestSchema>

export const DeleteDirectConnectGatewayResultSchema = z.object({
  directConnectGateway: z
    .intersection(
      DirectConnectGatewaySchema,
      z.any().meta({ description: 'The Direct Connect gateway.' }),
    )
    .exactOptional(),
})

export type DeleteDirectConnectGatewayResult = z.infer<
  typeof DeleteDirectConnectGatewayResultSchema
>

export const DeleteDirectConnectGatewayRequestSchema = z.object({
  directConnectGatewayId: z.intersection(
    DirectConnectGatewayIdSchema,
    z.any().meta({ description: 'The ID of the Direct Connect gateway.' }),
  ),
})

export type DeleteDirectConnectGatewayRequest = z.infer<
  typeof DeleteDirectConnectGatewayRequestSchema
>

export const DeleteDirectConnectGatewayAssociationResultSchema = z.object({
  directConnectGatewayAssociation: z
    .intersection(
      DirectConnectGatewayAssociationSchema,
      z.any().meta({ description: 'Information about the deleted association.' }),
    )
    .exactOptional(),
})

export type DeleteDirectConnectGatewayAssociationResult = z.infer<
  typeof DeleteDirectConnectGatewayAssociationResultSchema
>

export const DeleteDirectConnectGatewayAssociationRequestSchema = z.object({
  associationId: z
    .intersection(
      DirectConnectGatewayAssociationIdSchema,
      z.any().meta({ description: 'The ID of the Direct Connect gateway association.' }),
    )
    .exactOptional(),
  directConnectGatewayId: z
    .intersection(
      DirectConnectGatewayIdSchema,
      z.any().meta({ description: 'The ID of the Direct Connect gateway.' }),
    )
    .exactOptional(),
  virtualGatewayId: z
    .intersection(
      VirtualGatewayIdSchema,
      z.any().meta({ description: 'The ID of the virtual private gateway.' }),
    )
    .exactOptional(),
})

export type DeleteDirectConnectGatewayAssociationRequest = z.infer<
  typeof DeleteDirectConnectGatewayAssociationRequestSchema
>

export const DeleteDirectConnectGatewayAssociationProposalResultSchema = z.object({
  directConnectGatewayAssociationProposal: z
    .intersection(
      DirectConnectGatewayAssociationProposalSchema,
      z.any().meta({ description: 'The ID of the associated gateway.' }),
    )
    .exactOptional(),
})

export type DeleteDirectConnectGatewayAssociationProposalResult = z.infer<
  typeof DeleteDirectConnectGatewayAssociationProposalResultSchema
>

export const DeleteDirectConnectGatewayAssociationProposalRequestSchema = z.object({
  proposalId: z.intersection(
    DirectConnectGatewayAssociationProposalIdSchema,
    z.any().meta({ description: 'The ID of the proposal.' }),
  ),
})

export type DeleteDirectConnectGatewayAssociationProposalRequest = z.infer<
  typeof DeleteDirectConnectGatewayAssociationProposalRequestSchema
>

export const DeleteInterconnectResponseSchema = z.object({
  interconnectState: z
    .intersection(
      InterconnectStateSchema,
      z
        .any()
        .meta({
          description:
            '<p>The state of the interconnect. The following are the possible values:</p> <ul> <li> <p> <code>requested</code>: The initial state of an interconnect. The interconnect stays in the requested state until the Letter of Authorization (LOA) is sent to the customer.</p> </li> <li> <p> <code>pending</code>: The interconnect is approved, and is being initialized.</p> </li> <li> <p> <code>available</code>: The network link is up, and the interconnect is ready for use.</p> </li> <li> <p> <code>down</code>: The network link is down.</p> </li> <li> <p> <code>deleting</code>: The interconnect is being deleted.</p> </li> <li> <p> <code>deleted</code>: The interconnect is deleted.</p> </li> <li> <p> <code>unknown</code>: The state of the interconnect is not available.</p> </li> </ul>',
        }),
    )
    .exactOptional(),
})

export type DeleteInterconnectResponse = z.infer<typeof DeleteInterconnectResponseSchema>

export const DeleteInterconnectRequestSchema = z.object({
  interconnectId: z.intersection(
    InterconnectIdSchema,
    z.any().meta({ description: 'The ID of the interconnect.' }),
  ),
})

export type DeleteInterconnectRequest = z.infer<typeof DeleteInterconnectRequestSchema>

export const DeleteLagRequestSchema = z.object({
  lagId: z.intersection(LagIdSchema, z.any().meta({ description: 'The ID of the LAG.' })),
})

export type DeleteLagRequest = z.infer<typeof DeleteLagRequestSchema>

export const DeleteVirtualInterfaceResponseSchema = z.object({
  virtualInterfaceState: z
    .intersection(
      VirtualInterfaceStateSchema,
      z
        .any()
        .meta({
          description:
            '<p>The state of the virtual interface. The following are the possible values:</p> <ul> <li> <p> <code>confirming</code>: The creation of the virtual interface is pending confirmation from the virtual interface owner. If the owner of the virtual interface is different from the owner of the connection on which it is provisioned, then the virtual interface will remain in this state until it is confirmed by the virtual interface owner.</p> </li> <li> <p> <code>verifying</code>: This state only applies to public virtual interfaces. Each public virtual interface needs validation before the virtual interface can be created.</p> </li> <li> <p> <code>pending</code>: A virtual interface is in this state from the time that it is created until the virtual interface is ready to forward traffic.</p> </li> <li> <p> <code>available</code>: A virtual interface that is able to forward traffic.</p> </li> <li> <p> <code>down</code>: A virtual interface that is BGP down.</p> </li> <li> <p> <code>deleting</code>: A virtual interface is in this state immediately after calling <a>DeleteVirtualInterface</a> until it can no longer forward traffic.</p> </li> <li> <p> <code>deleted</code>: A virtual interface that cannot forward traffic.</p> </li> <li> <p> <code>rejected</code>: The virtual interface owner has declined creation of the virtual interface. If a virtual interface in the <code>Confirming</code> state is deleted by the virtual interface owner, the virtual interface enters the <code>Rejected</code> state.</p> </li> <li> <p> <code>unknown</code>: The state of the virtual interface is not available.</p> </li> </ul>',
        }),
    )
    .exactOptional(),
})

export type DeleteVirtualInterfaceResponse = z.infer<typeof DeleteVirtualInterfaceResponseSchema>

export const DeleteVirtualInterfaceRequestSchema = z.object({
  virtualInterfaceId: z.intersection(
    VirtualInterfaceIdSchema,
    z.any().meta({ description: 'The ID of the virtual interface.' }),
  ),
})

export type DeleteVirtualInterfaceRequest = z.infer<typeof DeleteVirtualInterfaceRequestSchema>

export const LoaContentSchema = z.string()

export type LoaContent = z.infer<typeof LoaContentSchema>

export const LoaContentTypeSchema = z.literal('application/pdf')

export type LoaContentType = z.infer<typeof LoaContentTypeSchema>

export const LoaSchema = z
  .object({
    loaContent: z
      .intersection(
        LoaContentSchema,
        z.any().meta({ description: 'The binary contents of the LOA-CFA document.' }),
      )
      .exactOptional(),
    loaContentType: z
      .intersection(
        LoaContentTypeSchema,
        z
          .any()
          .meta({
            description:
              'The standard media type for the LOA-CFA document. The only supported value is application/pdf.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Information about a Letter of Authorization - Connecting Facility Assignment (LOA-CFA) for a connection.',
  })

export type Loa = z.infer<typeof LoaSchema>

export const DescribeConnectionLoaResponseSchema = z.object({
  loa: z
    .intersection(
      LoaSchema,
      z
        .any()
        .meta({
          description: 'The Letter of Authorization - Connecting Facility Assignment (LOA-CFA).',
        }),
    )
    .exactOptional(),
})

export type DescribeConnectionLoaResponse = z.infer<typeof DescribeConnectionLoaResponseSchema>

export const DescribeConnectionLoaRequestSchema = z.object({
  connectionId: z.intersection(
    ConnectionIdSchema,
    z.any().meta({ description: 'The ID of the connection.' }),
  ),
  providerName: z
    .intersection(
      ProviderNameSchema,
      z
        .any()
        .meta({
          description:
            'The name of the APN partner or service provider who establishes connectivity on your behalf. If you specify this parameter, the LOA-CFA lists the provider name alongside your company name as the requester of the cross connect.',
        }),
    )
    .exactOptional(),
  loaContentType: z
    .intersection(
      LoaContentTypeSchema,
      z
        .any()
        .meta({
          description:
            'The standard media type for the LOA-CFA document. The only supported value is application/pdf.',
        }),
    )
    .exactOptional(),
})

export type DescribeConnectionLoaRequest = z.infer<typeof DescribeConnectionLoaRequestSchema>

export const ConnectionsSchema = z.object({
  connections: z
    .intersection(ConnectionListSchema, z.any().meta({ description: 'The connections.' }))
    .exactOptional(),
})

export type Connections = z.infer<typeof ConnectionsSchema>

export const DescribeConnectionsRequestSchema = z.object({
  connectionId: z
    .intersection(ConnectionIdSchema, z.any().meta({ description: 'The ID of the connection.' }))
    .exactOptional(),
})

export type DescribeConnectionsRequest = z.infer<typeof DescribeConnectionsRequestSchema>

export const DescribeConnectionsOnInterconnectRequestSchema = z.object({
  interconnectId: z.intersection(
    InterconnectIdSchema,
    z.any().meta({ description: 'The ID of the interconnect.' }),
  ),
})

export type DescribeConnectionsOnInterconnectRequest = z.infer<
  typeof DescribeConnectionsOnInterconnectRequestSchema
>

export const CustomerAgreementSchema = z
  .object({
    agreementName: z
      .intersection(
        AgreementNameSchema,
        z.any().meta({ description: 'The name of the agreement.' }),
      )
      .exactOptional(),
    status: z
      .intersection(
        StatusSchema,
        z
          .any()
          .meta({
            description:
              'The status of the customer agreement. This will be either <code>signed</code> or <code>unsigned</code> ',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The name and status of a customer agreement. ' })

export type CustomerAgreement = z.infer<typeof CustomerAgreementSchema>

export const AgreementListSchema = z.array(CustomerAgreementSchema)

export type AgreementList = z.infer<typeof AgreementListSchema>

export const NniPartnerTypeSchema = z.enum(['v1', 'v2', 'nonPartner'])

export type NniPartnerType = z.infer<typeof NniPartnerTypeSchema>

export const DescribeCustomerMetadataResponseSchema = z.object({
  agreements: z
    .intersection(
      AgreementListSchema,
      z.any().meta({ description: 'The list of customer agreements.' }),
    )
    .exactOptional(),
  nniPartnerType: z
    .intersection(
      NniPartnerTypeSchema,
      z
        .any()
        .meta({
          description:
            '<p>The type of network-to-network interface (NNI) partner. The partner type will be one of the following:</p> <ul> <li> <p>V1: This partner can only allocate 50Mbps, 100Mbps, 200Mbps, 300Mbps, 400Mbps, or 500Mbps subgigabit connections.</p> </li> <li> <p>V2: This partner can only allocate 1GB, 2GB, 5GB, or 10GB hosted connections.</p> </li> <li> <p>nonPartner: The customer is not a partner.</p> </li> </ul>',
        }),
    )
    .exactOptional(),
})

export type DescribeCustomerMetadataResponse = z.infer<
  typeof DescribeCustomerMetadataResponseSchema
>

export const DirectConnectGatewayAssociationProposalListSchema = z.array(
  DirectConnectGatewayAssociationProposalSchema,
)

export type DirectConnectGatewayAssociationProposalList = z.infer<
  typeof DirectConnectGatewayAssociationProposalListSchema
>

export const PaginationTokenSchema = z.string()

export type PaginationToken = z.infer<typeof PaginationTokenSchema>

export const DescribeDirectConnectGatewayAssociationProposalsResultSchema = z.object({
  directConnectGatewayAssociationProposals: z
    .intersection(
      DirectConnectGatewayAssociationProposalListSchema,
      z.any().meta({ description: 'Describes the Direct Connect gateway association proposals.' }),
    )
    .exactOptional(),
  nextToken: z
    .intersection(
      PaginationTokenSchema,
      z
        .any()
        .meta({
          description:
            'The token to use to retrieve the next page of results. This value is <code>null</code> when there are no more results to return.',
        }),
    )
    .exactOptional(),
})

export type DescribeDirectConnectGatewayAssociationProposalsResult = z.infer<
  typeof DescribeDirectConnectGatewayAssociationProposalsResultSchema
>

export const AssociatedGatewayIdSchema = z.string()

export type AssociatedGatewayId = z.infer<typeof AssociatedGatewayIdSchema>

export const MaxResultSetSizeSchema = z.int()

export type MaxResultSetSize = z.infer<typeof MaxResultSetSizeSchema>

export const DescribeDirectConnectGatewayAssociationProposalsRequestSchema = z.object({
  directConnectGatewayId: z
    .intersection(
      DirectConnectGatewayIdSchema,
      z.any().meta({ description: 'The ID of the Direct Connect gateway.' }),
    )
    .exactOptional(),
  proposalId: z
    .intersection(
      DirectConnectGatewayAssociationProposalIdSchema,
      z.any().meta({ description: 'The ID of the proposal.' }),
    )
    .exactOptional(),
  associatedGatewayId: z
    .intersection(
      AssociatedGatewayIdSchema,
      z.any().meta({ description: 'The ID of the associated gateway.' }),
    )
    .exactOptional(),
  maxResults: z
    .intersection(
      MaxResultSetSizeSchema,
      z
        .any()
        .meta({
          description:
            '<p>The maximum number of results to return with a single call. To retrieve the remaining results, make another call with the returned <code>nextToken</code> value.</p> <p>If <code>MaxResults</code> is given a value larger than 100, only 100 results are returned.</p>',
        }),
    )
    .exactOptional(),
  nextToken: z
    .intersection(
      PaginationTokenSchema,
      z.any().meta({ description: 'The token for the next page of results.' }),
    )
    .exactOptional(),
})

export type DescribeDirectConnectGatewayAssociationProposalsRequest = z.infer<
  typeof DescribeDirectConnectGatewayAssociationProposalsRequestSchema
>

export const DirectConnectGatewayAssociationListSchema = z.array(
  DirectConnectGatewayAssociationSchema,
)

export type DirectConnectGatewayAssociationList = z.infer<
  typeof DirectConnectGatewayAssociationListSchema
>

export const DescribeDirectConnectGatewayAssociationsResultSchema = z.object({
  directConnectGatewayAssociations: z
    .intersection(
      DirectConnectGatewayAssociationListSchema,
      z.any().meta({ description: 'Information about the associations.' }),
    )
    .exactOptional(),
  nextToken: z
    .intersection(
      PaginationTokenSchema,
      z.any().meta({ description: 'The token to retrieve the next page.' }),
    )
    .exactOptional(),
})

export type DescribeDirectConnectGatewayAssociationsResult = z.infer<
  typeof DescribeDirectConnectGatewayAssociationsResultSchema
>

export const DescribeDirectConnectGatewayAssociationsRequestSchema = z.object({
  associationId: z
    .intersection(
      DirectConnectGatewayAssociationIdSchema,
      z.any().meta({ description: 'The ID of the Direct Connect gateway association.' }),
    )
    .exactOptional(),
  associatedGatewayId: z
    .intersection(
      AssociatedGatewayIdSchema,
      z.any().meta({ description: 'The ID of the associated gateway.' }),
    )
    .exactOptional(),
  directConnectGatewayId: z
    .intersection(
      DirectConnectGatewayIdSchema,
      z.any().meta({ description: 'The ID of the Direct Connect gateway.' }),
    )
    .exactOptional(),
  maxResults: z
    .intersection(
      MaxResultSetSizeSchema,
      z
        .any()
        .meta({
          description:
            '<p>The maximum number of results to return with a single call. To retrieve the remaining results, make another call with the returned <code>nextToken</code> value.</p> <p>If <code>MaxResults</code> is given a value larger than 100, only 100 results are returned.</p>',
        }),
    )
    .exactOptional(),
  nextToken: z
    .intersection(
      PaginationTokenSchema,
      z
        .any()
        .meta({
          description: 'The token provided in the previous call to retrieve the next page.',
        }),
    )
    .exactOptional(),
  virtualGatewayId: z
    .intersection(
      VirtualGatewayIdSchema,
      z.any().meta({ description: 'The ID of the virtual private gateway or transit gateway.' }),
    )
    .exactOptional(),
})

export type DescribeDirectConnectGatewayAssociationsRequest = z.infer<
  typeof DescribeDirectConnectGatewayAssociationsRequestSchema
>

export const VirtualInterfaceRegionSchema = z.string()

export type VirtualInterfaceRegion = z.infer<typeof VirtualInterfaceRegionSchema>

export const DirectConnectGatewayAttachmentStateSchema = z.enum([
  'attaching',
  'attached',
  'detaching',
  'detached',
])

export type DirectConnectGatewayAttachmentState = z.infer<
  typeof DirectConnectGatewayAttachmentStateSchema
>

export const DirectConnectGatewayAttachmentTypeSchema = z.enum([
  'TransitVirtualInterface',
  'PrivateVirtualInterface',
])

export type DirectConnectGatewayAttachmentType = z.infer<
  typeof DirectConnectGatewayAttachmentTypeSchema
>

export const DirectConnectGatewayAttachmentSchema = z
  .object({
    directConnectGatewayId: z
      .intersection(
        DirectConnectGatewayIdSchema,
        z.any().meta({ description: 'The ID of the Direct Connect gateway.' }),
      )
      .exactOptional(),
    virtualInterfaceId: z
      .intersection(
        VirtualInterfaceIdSchema,
        z.any().meta({ description: 'The ID of the virtual interface.' }),
      )
      .exactOptional(),
    virtualInterfaceRegion: z
      .intersection(
        VirtualInterfaceRegionSchema,
        z
          .any()
          .meta({
            description: 'The Amazon Web Services Region where the virtual interface is located.',
          }),
      )
      .exactOptional(),
    virtualInterfaceOwnerAccount: z
      .intersection(
        OwnerAccountSchema,
        z
          .any()
          .meta({
            description:
              'The ID of the Amazon Web Services account that owns the virtual interface.',
          }),
      )
      .exactOptional(),
    attachmentState: z
      .intersection(
        DirectConnectGatewayAttachmentStateSchema,
        z
          .any()
          .meta({
            description:
              '<p>The state of the attachment. The following are the possible values:</p> <ul> <li> <p> <code>attaching</code>: The initial state after a virtual interface is created using the Direct Connect gateway.</p> </li> <li> <p> <code>attached</code>: The Direct Connect gateway and virtual interface are attached and ready to pass traffic.</p> </li> <li> <p> <code>detaching</code>: The initial state after calling <a>DeleteVirtualInterface</a>.</p> </li> <li> <p> <code>detached</code>: The virtual interface is detached from the Direct Connect gateway. Traffic flow between the Direct Connect gateway and virtual interface is stopped.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
    attachmentType: z
      .intersection(
        DirectConnectGatewayAttachmentTypeSchema,
        z.any().meta({ description: 'The type of attachment.' }),
      )
      .exactOptional(),
    stateChangeError: z
      .intersection(
        StateChangeErrorSchema,
        z
          .any()
          .meta({ description: 'The error message if the state of an object failed to advance.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Information about an attachment between a Direct Connect gateway and a virtual interface.',
  })

export type DirectConnectGatewayAttachment = z.infer<typeof DirectConnectGatewayAttachmentSchema>

export const DirectConnectGatewayAttachmentListSchema = z.array(
  DirectConnectGatewayAttachmentSchema,
)

export type DirectConnectGatewayAttachmentList = z.infer<
  typeof DirectConnectGatewayAttachmentListSchema
>

export const DescribeDirectConnectGatewayAttachmentsResultSchema = z.object({
  directConnectGatewayAttachments: z
    .intersection(
      DirectConnectGatewayAttachmentListSchema,
      z.any().meta({ description: 'The attachments.' }),
    )
    .exactOptional(),
  nextToken: z
    .intersection(
      PaginationTokenSchema,
      z.any().meta({ description: 'The token to retrieve the next page.' }),
    )
    .exactOptional(),
})

export type DescribeDirectConnectGatewayAttachmentsResult = z.infer<
  typeof DescribeDirectConnectGatewayAttachmentsResultSchema
>

export const DescribeDirectConnectGatewayAttachmentsRequestSchema = z.object({
  directConnectGatewayId: z
    .intersection(
      DirectConnectGatewayIdSchema,
      z.any().meta({ description: 'The ID of the Direct Connect gateway.' }),
    )
    .exactOptional(),
  virtualInterfaceId: z
    .intersection(
      VirtualInterfaceIdSchema,
      z.any().meta({ description: 'The ID of the virtual interface.' }),
    )
    .exactOptional(),
  maxResults: z
    .intersection(
      MaxResultSetSizeSchema,
      z
        .any()
        .meta({
          description:
            '<p>The maximum number of results to return with a single call. To retrieve the remaining results, make another call with the returned <code>nextToken</code> value.</p> <p>If <code>MaxResults</code> is given a value larger than 100, only 100 results are returned.</p>',
        }),
    )
    .exactOptional(),
  nextToken: z
    .intersection(
      PaginationTokenSchema,
      z
        .any()
        .meta({
          description: 'The token provided in the previous call to retrieve the next page.',
        }),
    )
    .exactOptional(),
})

export type DescribeDirectConnectGatewayAttachmentsRequest = z.infer<
  typeof DescribeDirectConnectGatewayAttachmentsRequestSchema
>

export const DirectConnectGatewayListSchema = z.array(DirectConnectGatewaySchema)

export type DirectConnectGatewayList = z.infer<typeof DirectConnectGatewayListSchema>

export const DescribeDirectConnectGatewaysResultSchema = z.object({
  directConnectGateways: z
    .intersection(
      DirectConnectGatewayListSchema,
      z.any().meta({ description: 'The Direct Connect gateways.' }),
    )
    .exactOptional(),
  nextToken: z
    .intersection(
      PaginationTokenSchema,
      z.any().meta({ description: 'The token to retrieve the next page.' }),
    )
    .exactOptional(),
})

export type DescribeDirectConnectGatewaysResult = z.infer<
  typeof DescribeDirectConnectGatewaysResultSchema
>

export const DescribeDirectConnectGatewaysRequestSchema = z.object({
  directConnectGatewayId: z
    .intersection(
      DirectConnectGatewayIdSchema,
      z.any().meta({ description: 'The ID of the Direct Connect gateway.' }),
    )
    .exactOptional(),
  maxResults: z
    .intersection(
      MaxResultSetSizeSchema,
      z
        .any()
        .meta({
          description:
            '<p>The maximum number of results to return with a single call. To retrieve the remaining results, make another call with the returned <code>nextToken</code> value.</p> <p>If <code>MaxResults</code> is given a value larger than 100, only 100 results are returned.</p>',
        }),
    )
    .exactOptional(),
  nextToken: z
    .intersection(
      PaginationTokenSchema,
      z
        .any()
        .meta({
          description: 'The token provided in the previous call to retrieve the next page.',
        }),
    )
    .exactOptional(),
})

export type DescribeDirectConnectGatewaysRequest = z.infer<
  typeof DescribeDirectConnectGatewaysRequestSchema
>

export const DescribeHostedConnectionsRequestSchema = z.object({
  connectionId: z.intersection(
    ConnectionIdSchema,
    z.any().meta({ description: 'The ID of the interconnect or LAG.' }),
  ),
})

export type DescribeHostedConnectionsRequest = z.infer<
  typeof DescribeHostedConnectionsRequestSchema
>

export const DescribeInterconnectLoaResponseSchema = z.object({
  loa: z
    .intersection(
      LoaSchema,
      z
        .any()
        .meta({
          description: 'The Letter of Authorization - Connecting Facility Assignment (LOA-CFA).',
        }),
    )
    .exactOptional(),
})

export type DescribeInterconnectLoaResponse = z.infer<typeof DescribeInterconnectLoaResponseSchema>

export const DescribeInterconnectLoaRequestSchema = z.object({
  interconnectId: z.intersection(
    InterconnectIdSchema,
    z.any().meta({ description: 'The ID of the interconnect.' }),
  ),
  providerName: z
    .intersection(
      ProviderNameSchema,
      z
        .any()
        .meta({
          description:
            'The name of the service provider who establishes connectivity on your behalf. If you supply this parameter, the LOA-CFA lists the provider name alongside your company name as the requester of the cross connect.',
        }),
    )
    .exactOptional(),
  loaContentType: z
    .intersection(
      LoaContentTypeSchema,
      z
        .any()
        .meta({
          description:
            'The standard media type for the LOA-CFA document. The only supported value is application/pdf.',
        }),
    )
    .exactOptional(),
})

export type DescribeInterconnectLoaRequest = z.infer<typeof DescribeInterconnectLoaRequestSchema>

export const InterconnectListSchema = z.array(InterconnectSchema)

export type InterconnectList = z.infer<typeof InterconnectListSchema>

export const InterconnectsSchema = z.object({
  interconnects: z
    .intersection(InterconnectListSchema, z.any().meta({ description: 'The interconnects.' }))
    .exactOptional(),
})

export type Interconnects = z.infer<typeof InterconnectsSchema>

export const DescribeInterconnectsRequestSchema = z.object({
  interconnectId: z
    .intersection(
      InterconnectIdSchema,
      z.any().meta({ description: 'The ID of the interconnect.' }),
    )
    .exactOptional(),
})

export type DescribeInterconnectsRequest = z.infer<typeof DescribeInterconnectsRequestSchema>

export const LagListSchema = z.array(LagSchema)

export type LagList = z.infer<typeof LagListSchema>

export const LagsSchema = z.object({
  lags: z.intersection(LagListSchema, z.any().meta({ description: 'The LAGs.' })).exactOptional(),
})

export type Lags = z.infer<typeof LagsSchema>

export const DescribeLagsRequestSchema = z.object({
  lagId: z
    .intersection(LagIdSchema, z.any().meta({ description: 'The ID of the LAG.' }))
    .exactOptional(),
})

export type DescribeLagsRequest = z.infer<typeof DescribeLagsRequestSchema>

export const DescribeLoaRequestSchema = z.object({
  connectionId: z.intersection(
    ConnectionIdSchema,
    z.any().meta({ description: 'The ID of a connection, LAG, or interconnect.' }),
  ),
  providerName: z
    .intersection(
      ProviderNameSchema,
      z
        .any()
        .meta({
          description:
            'The name of the service provider who establishes connectivity on your behalf. If you specify this parameter, the LOA-CFA lists the provider name alongside your company name as the requester of the cross connect.',
        }),
    )
    .exactOptional(),
  loaContentType: z
    .intersection(
      LoaContentTypeSchema,
      z
        .any()
        .meta({
          description:
            'The standard media type for the LOA-CFA document. The only supported value is application/pdf.',
        }),
    )
    .exactOptional(),
})

export type DescribeLoaRequest = z.infer<typeof DescribeLoaRequestSchema>

export const LocationNameSchema = z.string()

export type LocationName = z.infer<typeof LocationNameSchema>

export const PortSpeedSchema = z.string()

export type PortSpeed = z.infer<typeof PortSpeedSchema>

export const AvailablePortSpeedsSchema = z.array(PortSpeedSchema)

export type AvailablePortSpeeds = z.infer<typeof AvailablePortSpeedsSchema>

export const ProviderListSchema = z.array(ProviderNameSchema)

export type ProviderList = z.infer<typeof ProviderListSchema>

export const AvailableMacSecPortSpeedsSchema = z.array(PortSpeedSchema)

export type AvailableMacSecPortSpeeds = z.infer<typeof AvailableMacSecPortSpeedsSchema>

export const LocationSchema = z
  .object({
    locationCode: z
      .intersection(LocationCodeSchema, z.any().meta({ description: 'The code for the location.' }))
      .exactOptional(),
    locationName: z
      .intersection(
        LocationNameSchema,
        z
          .any()
          .meta({
            description:
              'The name of the location. This includes the name of the colocation partner and the physical site of the building.',
          }),
      )
      .exactOptional(),
    region: z
      .intersection(
        RegionSchema,
        z.any().meta({ description: 'The Amazon Web Services Region for the location.' }),
      )
      .exactOptional(),
    availablePortSpeeds: z
      .intersection(
        AvailablePortSpeedsSchema,
        z.any().meta({ description: 'The available port speeds for the location.' }),
      )
      .exactOptional(),
    availableProviders: z
      .intersection(
        ProviderListSchema,
        z.any().meta({ description: 'The name of the service provider for the location.' }),
      )
      .exactOptional(),
    availableMacSecPortSpeeds: z
      .intersection(
        AvailableMacSecPortSpeedsSchema,
        z
          .any()
          .meta({
            description: 'The available MAC Security (MACsec) port speeds for the location.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Information about an Direct Connect location.' })

export type Location = z.infer<typeof LocationSchema>

export const LocationListSchema = z.array(LocationSchema)

export type LocationList = z.infer<typeof LocationListSchema>

export const LocationsSchema = z.object({
  locations: z
    .intersection(LocationListSchema, z.any().meta({ description: 'The locations.' }))
    .exactOptional(),
})

export type Locations = z.infer<typeof LocationsSchema>

export const VendorSchema = z.string()

export type Vendor = z.infer<typeof VendorSchema>

export const PlatformSchema = z.string()

export type Platform = z.infer<typeof PlatformSchema>

export const SoftwareSchema = z.string()

export type Software = z.infer<typeof SoftwareSchema>

export const XsltTemplateNameSchema = z.string()

export type XsltTemplateName = z.infer<typeof XsltTemplateNameSchema>

export const XsltTemplateNameForMacSecSchema = z.string()

export type XsltTemplateNameForMacSec = z.infer<typeof XsltTemplateNameForMacSecSchema>

export const RouterTypeIdentifierSchema = z.string()

export type RouterTypeIdentifier = z.infer<typeof RouterTypeIdentifierSchema>

export const RouterTypeSchema = z
  .object({
    vendor: z
      .intersection(
        VendorSchema,
        z.any().meta({ description: "The vendor for the virtual interface's router." }),
      )
      .exactOptional(),
    platform: z
      .intersection(
        PlatformSchema,
        z.any().meta({ description: 'The virtual interface router platform.' }),
      )
      .exactOptional(),
    software: z
      .intersection(SoftwareSchema, z.any().meta({ description: 'The router software. ' }))
      .exactOptional(),
    xsltTemplateName: z
      .intersection(
        XsltTemplateNameSchema,
        z.any().meta({ description: "The template for the virtual interface's router." }),
      )
      .exactOptional(),
    xsltTemplateNameForMacSec: z
      .intersection(
        XsltTemplateNameForMacSecSchema,
        z
          .any()
          .meta({
            description: "The MAC Security (MACsec) template for the virtual interface's router.",
          }),
      )
      .exactOptional(),
    routerTypeIdentifier: z
      .intersection(
        RouterTypeIdentifierSchema,
        z
          .any()
          .meta({
            description:
              'Identifies the router by a combination of vendor, platform, and software version. For example, <code>CiscoSystemsInc-2900SeriesRouters-IOS124</code>.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Information about the virtual router.' })

export type RouterType = z.infer<typeof RouterTypeSchema>

export const DescribeRouterConfigurationResponseSchema = z.object({
  customerRouterConfig: z
    .intersection(
      RouterConfigSchema,
      z.any().meta({ description: 'The customer router configuration.' }),
    )
    .exactOptional(),
  router: z
    .intersection(RouterTypeSchema, z.any().meta({ description: 'The details about the router.' }))
    .exactOptional(),
  virtualInterfaceId: z
    .intersection(
      VirtualInterfaceIdSchema,
      z.any().meta({ description: 'The ID assigned to the virtual interface.' }),
    )
    .exactOptional(),
  virtualInterfaceName: z
    .intersection(
      VirtualInterfaceNameSchema,
      z.any().meta({ description: "Provides the details about a virtual interface's router." }),
    )
    .exactOptional(),
})

export type DescribeRouterConfigurationResponse = z.infer<
  typeof DescribeRouterConfigurationResponseSchema
>

export const DescribeRouterConfigurationRequestSchema = z
  .object({
    virtualInterfaceId: z.intersection(
      VirtualInterfaceIdSchema,
      z.any().meta({ description: 'The ID of the virtual interface.' }),
    ),
    routerTypeIdentifier: z
      .intersection(
        RouterTypeIdentifierSchema,
        z
          .any()
          .meta({
            description:
              'Identifies the router by a combination of vendor, platform, and software version. For example, <code>CiscoSystemsInc-2900SeriesRouters-IOS124</code>.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: "Provides the details about a virtual interface's router." })

export type DescribeRouterConfigurationRequest = z.infer<
  typeof DescribeRouterConfigurationRequestSchema
>

export const ResourceArnSchema = z.string()

export type ResourceArn = z.infer<typeof ResourceArnSchema>

export const ResourceTagSchema = z
  .object({
    resourceArn: z
      .intersection(
        ResourceArnSchema,
        z.any().meta({ description: 'The Amazon Resource Name (ARN) of the resource.' }),
      )
      .exactOptional(),
    tags: z.intersection(TagListSchema, z.any().meta({ description: 'The tags.' })).exactOptional(),
  })
  .meta({ description: 'Information about a tag associated with an Direct Connect resource.' })

export type ResourceTag = z.infer<typeof ResourceTagSchema>

export const ResourceTagListSchema = z.array(ResourceTagSchema)

export type ResourceTagList = z.infer<typeof ResourceTagListSchema>

export const DescribeTagsResponseSchema = z.object({
  resourceTags: z
    .intersection(
      ResourceTagListSchema,
      z.any().meta({ description: 'Information about the tags.' }),
    )
    .exactOptional(),
})

export type DescribeTagsResponse = z.infer<typeof DescribeTagsResponseSchema>

export const ResourceArnListSchema = z.array(ResourceArnSchema)

export type ResourceArnList = z.infer<typeof ResourceArnListSchema>

export const DescribeTagsRequestSchema = z.object({
  resourceArns: z.intersection(
    ResourceArnListSchema,
    z.any().meta({ description: 'The Amazon Resource Names (ARNs) of the resources.' }),
  ),
})

export type DescribeTagsRequest = z.infer<typeof DescribeTagsRequestSchema>

export const VirtualGatewayStateSchema = z.string()

export type VirtualGatewayState = z.infer<typeof VirtualGatewayStateSchema>

export const VirtualGatewaySchema = z
  .object({
    virtualGatewayId: z
      .intersection(
        VirtualGatewayIdSchema,
        z.any().meta({ description: 'The ID of the virtual private gateway.' }),
      )
      .exactOptional(),
    virtualGatewayState: z
      .intersection(
        VirtualGatewayStateSchema,
        z
          .any()
          .meta({
            description:
              '<p>The state of the virtual private gateway. The following are the possible values:</p> <ul> <li> <p> <code>pending</code>: Initial state after creating the virtual private gateway.</p> </li> <li> <p> <code>available</code>: Ready for use by a private virtual interface.</p> </li> <li> <p> <code>deleting</code>: Initial state after deleting the virtual private gateway.</p> </li> <li> <p> <code>deleted</code>: The virtual private gateway is deleted. The private virtual interface is unable to send traffic over this gateway.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'Information about a virtual private gateway for a private virtual interface.',
  })

export type VirtualGateway = z.infer<typeof VirtualGatewaySchema>

export const VirtualGatewayListSchema = z.array(VirtualGatewaySchema)

export type VirtualGatewayList = z.infer<typeof VirtualGatewayListSchema>

export const VirtualGatewaysSchema = z.object({
  virtualGateways: z
    .intersection(
      VirtualGatewayListSchema,
      z.any().meta({ description: 'The virtual private gateways.' }),
    )
    .exactOptional(),
})

export type VirtualGateways = z.infer<typeof VirtualGatewaysSchema>

export const VirtualInterfaceListSchema = z.array(VirtualInterfaceSchema)

export type VirtualInterfaceList = z.infer<typeof VirtualInterfaceListSchema>

export const VirtualInterfacesSchema = z.object({
  virtualInterfaces: z
    .intersection(
      VirtualInterfaceListSchema,
      z.any().meta({ description: 'The virtual interfaces' }),
    )
    .exactOptional(),
})

export type VirtualInterfaces = z.infer<typeof VirtualInterfacesSchema>

export const DescribeVirtualInterfacesRequestSchema = z.object({
  connectionId: z
    .intersection(ConnectionIdSchema, z.any().meta({ description: 'The ID of the connection.' }))
    .exactOptional(),
  virtualInterfaceId: z
    .intersection(
      VirtualInterfaceIdSchema,
      z.any().meta({ description: 'The ID of the virtual interface.' }),
    )
    .exactOptional(),
})

export type DescribeVirtualInterfacesRequest = z.infer<
  typeof DescribeVirtualInterfacesRequestSchema
>

export const DisassociateConnectionFromLagRequestSchema = z.object({
  connectionId: z.intersection(
    ConnectionIdSchema,
    z.any().meta({ description: 'The ID of the connection.' }),
  ),
  lagId: z.intersection(LagIdSchema, z.any().meta({ description: 'The ID of the LAG.' })),
})

export type DisassociateConnectionFromLagRequest = z.infer<
  typeof DisassociateConnectionFromLagRequestSchema
>

export const DisassociateMacSecKeyResponseSchema = z.object({
  connectionId: z
    .intersection(
      ConnectionIdSchema,
      z
        .any()
        .meta({
          description:
            'The ID of the dedicated connection (dxcon-xxxx), or the ID of the LAG (dxlag-xxxx).',
        }),
    )
    .exactOptional(),
  macSecKeys: z
    .intersection(
      MacSecKeyListSchema,
      z
        .any()
        .meta({
          description:
            'The MAC Security (MACsec) security keys no longer associated with the dedicated connection.',
        }),
    )
    .exactOptional(),
})

export type DisassociateMacSecKeyResponse = z.infer<typeof DisassociateMacSecKeyResponseSchema>

export const DisassociateMacSecKeyRequestSchema = z.object({
  connectionId: z.intersection(
    ConnectionIdSchema,
    z
      .any()
      .meta({
        description:
          '<p>The ID of the dedicated connection (dxcon-xxxx), or the ID of the LAG (dxlag-xxxx).</p> <p>You can use <a>DescribeConnections</a> or <a>DescribeLags</a> to retrieve connection ID.</p>',
      }),
  ),
  secretARN: z.intersection(
    SecretARNSchema,
    z
      .any()
      .meta({
        description:
          '<p>The Amazon Resource Name (ARN) of the MAC Security (MACsec) secret key.</p> <p>You can use <a>DescribeConnections</a> to retrieve the ARN of the MAC Security (MACsec) secret key.</p>',
      }),
  ),
})

export type DisassociateMacSecKeyRequest = z.infer<typeof DisassociateMacSecKeyRequestSchema>

export const TestIdSchema = z.string()

export type TestId = z.infer<typeof TestIdSchema>

export const BGPPeerIdListSchema = z.array(BGPPeerIdSchema)

export type BGPPeerIdList = z.infer<typeof BGPPeerIdListSchema>

export const FailureTestHistoryStatusSchema = z.string()

export type FailureTestHistoryStatus = z.infer<typeof FailureTestHistoryStatusSchema>

export const TestDurationSchema = z.int()

export type TestDuration = z.infer<typeof TestDurationSchema>

export const StartTimeSchema = z.iso.datetime({ offset: true })

export type StartTime = z.infer<typeof StartTimeSchema>

export const EndTimeSchema = z.iso.datetime({ offset: true })

export type EndTime = z.infer<typeof EndTimeSchema>

export const VirtualInterfaceTestHistorySchema = z
  .object({
    testId: z
      .intersection(
        TestIdSchema,
        z.any().meta({ description: 'The ID of the virtual interface failover test.' }),
      )
      .exactOptional(),
    virtualInterfaceId: z
      .intersection(
        VirtualInterfaceIdSchema,
        z.any().meta({ description: 'The ID of the tested virtual interface.' }),
      )
      .exactOptional(),
    bgpPeers: z
      .intersection(
        BGPPeerIdListSchema,
        z
          .any()
          .meta({
            description:
              'The BGP peers that were put in the DOWN state as part of the virtual interface failover test.',
          }),
      )
      .exactOptional(),
    status: z
      .intersection(
        FailureTestHistoryStatusSchema,
        z.any().meta({ description: 'The status of the virtual interface failover test.' }),
      )
      .exactOptional(),
    ownerAccount: z
      .intersection(
        OwnerAccountSchema,
        z.any().meta({ description: 'The owner ID of the tested virtual interface.' }),
      )
      .exactOptional(),
    testDurationInMinutes: z
      .intersection(
        TestDurationSchema,
        z
          .any()
          .meta({
            description: 'The time that the virtual interface failover test ran in minutes.',
          }),
      )
      .exactOptional(),
    startTime: z
      .intersection(
        StartTimeSchema,
        z
          .any()
          .meta({ description: 'The time that the virtual interface moves to the DOWN state.' }),
      )
      .exactOptional(),
    endTime: z
      .intersection(
        EndTimeSchema,
        z
          .any()
          .meta({
            description: 'The time that the virtual interface moves out of the DOWN state.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Information about the virtual interface failover test.' })

export type VirtualInterfaceTestHistory = z.infer<typeof VirtualInterfaceTestHistorySchema>

export const VirtualInterfaceTestHistoryListSchema = z.array(VirtualInterfaceTestHistorySchema)

export type VirtualInterfaceTestHistoryList = z.infer<typeof VirtualInterfaceTestHistoryListSchema>

export const ListVirtualInterfaceTestHistoryResponseSchema = z.object({
  virtualInterfaceTestHistory: z
    .intersection(
      VirtualInterfaceTestHistoryListSchema,
      z.any().meta({ description: 'The ID of the tested virtual interface.' }),
    )
    .exactOptional(),
  nextToken: z
    .intersection(
      PaginationTokenSchema,
      z
        .any()
        .meta({
          description:
            'The token to use to retrieve the next page of results. This value is <code>null</code> when there are no more results to return.',
        }),
    )
    .exactOptional(),
})

export type ListVirtualInterfaceTestHistoryResponse = z.infer<
  typeof ListVirtualInterfaceTestHistoryResponseSchema
>

export const ListVirtualInterfaceTestHistoryRequestSchema = z.object({
  testId: z
    .intersection(
      TestIdSchema,
      z.any().meta({ description: 'The ID of the virtual interface failover test.' }),
    )
    .exactOptional(),
  virtualInterfaceId: z
    .intersection(
      VirtualInterfaceIdSchema,
      z.any().meta({ description: 'The ID of the virtual interface that was tested.' }),
    )
    .exactOptional(),
  bgpPeers: z
    .intersection(
      BGPPeerIdListSchema,
      z
        .any()
        .meta({
          description:
            'The BGP peers that were placed in the DOWN state during the virtual interface failover test.',
        }),
    )
    .exactOptional(),
  status: z
    .intersection(
      FailureTestHistoryStatusSchema,
      z.any().meta({ description: 'The status of the virtual interface failover test.' }),
    )
    .exactOptional(),
  maxResults: z
    .intersection(
      MaxResultSetSizeSchema,
      z
        .any()
        .meta({
          description:
            '<p>The maximum number of results to return with a single call. To retrieve the remaining results, make another call with the returned <code>nextToken</code> value.</p> <p>If <code>MaxResults</code> is given a value larger than 100, only 100 results are returned.</p>',
        }),
    )
    .exactOptional(),
  nextToken: z
    .intersection(
      PaginationTokenSchema,
      z.any().meta({ description: 'The token for the next page of results.' }),
    )
    .exactOptional(),
})

export type ListVirtualInterfaceTestHistoryRequest = z.infer<
  typeof ListVirtualInterfaceTestHistoryRequestSchema
>

export const StartBgpFailoverTestResponseSchema = z.object({
  virtualInterfaceTest: z
    .intersection(
      VirtualInterfaceTestHistorySchema,
      z.any().meta({ description: 'Information about the virtual interface failover test.' }),
    )
    .exactOptional(),
})

export type StartBgpFailoverTestResponse = z.infer<typeof StartBgpFailoverTestResponseSchema>

export const StartBgpFailoverTestRequestSchema = z.object({
  virtualInterfaceId: z.intersection(
    VirtualInterfaceIdSchema,
    z.any().meta({ description: 'The ID of the virtual interface you want to test.' }),
  ),
  bgpPeers: z
    .intersection(
      BGPPeerIdListSchema,
      z.any().meta({ description: 'The BGP peers to place in the DOWN state.' }),
    )
    .exactOptional(),
  testDurationInMinutes: z
    .intersection(
      TestDurationSchema,
      z
        .any()
        .meta({
          description:
            '<p>The time in minutes that the virtual interface failover test will last.</p> <p>Maximum value: 4,320 minutes (72 hours).</p> <p>Default: 180 minutes (3 hours).</p>',
        }),
    )
    .exactOptional(),
})

export type StartBgpFailoverTestRequest = z.infer<typeof StartBgpFailoverTestRequestSchema>

export const StopBgpFailoverTestResponseSchema = z.object({
  virtualInterfaceTest: z
    .intersection(
      VirtualInterfaceTestHistorySchema,
      z.any().meta({ description: 'Information about the virtual interface failover test.' }),
    )
    .exactOptional(),
})

export type StopBgpFailoverTestResponse = z.infer<typeof StopBgpFailoverTestResponseSchema>

export const StopBgpFailoverTestRequestSchema = z.object({
  virtualInterfaceId: z.intersection(
    VirtualInterfaceIdSchema,
    z.any().meta({ description: 'The ID of the virtual interface you no longer want to test.' }),
  ),
})

export type StopBgpFailoverTestRequest = z.infer<typeof StopBgpFailoverTestRequestSchema>

export const TagResourceResponseSchema = z.object({})

export type TagResourceResponse = z.infer<typeof TagResourceResponseSchema>

export const TagResourceRequestSchema = z.object({
  resourceArn: z.intersection(
    ResourceArnSchema,
    z.any().meta({ description: 'The Amazon Resource Name (ARN) of the resource.' }),
  ),
  tags: z.intersection(TagListSchema, z.any().meta({ description: 'The tags to add.' })),
})

export type TagResourceRequest = z.infer<typeof TagResourceRequestSchema>

export const UntagResourceResponseSchema = z.object({})

export type UntagResourceResponse = z.infer<typeof UntagResourceResponseSchema>

export const TagKeyListSchema = z.array(TagKeySchema)

export type TagKeyList = z.infer<typeof TagKeyListSchema>

export const UntagResourceRequestSchema = z.object({
  resourceArn: z.intersection(
    ResourceArnSchema,
    z.any().meta({ description: 'The Amazon Resource Name (ARN) of the resource.' }),
  ),
  tagKeys: z.intersection(
    TagKeyListSchema,
    z.any().meta({ description: 'The tag keys of the tags to remove.' }),
  ),
})

export type UntagResourceRequest = z.infer<typeof UntagResourceRequestSchema>

export const UpdateConnectionRequestSchema = z.object({
  connectionId: z.intersection(
    ConnectionIdSchema,
    z
      .any()
      .meta({
        description:
          '<p>The ID of the dedicated connection.</p> <p>You can use <a>DescribeConnections</a> to retrieve the connection ID.</p>',
      }),
  ),
  connectionName: z
    .intersection(
      ConnectionNameSchema,
      z.any().meta({ description: 'The name of the connection.' }),
    )
    .exactOptional(),
  encryptionMode: z
    .intersection(
      EncryptionModeSchema,
      z
        .any()
        .meta({
          description:
            '<p>The connection MAC Security (MACsec) encryption mode.</p> <p>The valid values are <code>no_encrypt</code>, <code>should_encrypt</code>, and <code>must_encrypt</code>.</p>',
        }),
    )
    .exactOptional(),
})

export type UpdateConnectionRequest = z.infer<typeof UpdateConnectionRequestSchema>

export const UpdateDirectConnectGatewayResponseSchema = z.object({
  directConnectGateway: DirectConnectGatewaySchema.exactOptional(),
})

export type UpdateDirectConnectGatewayResponse = z.infer<
  typeof UpdateDirectConnectGatewayResponseSchema
>

export const UpdateDirectConnectGatewayRequestSchema = z.object({
  directConnectGatewayId: z.intersection(
    DirectConnectGatewayIdSchema,
    z.any().meta({ description: 'The ID of the Direct Connect gateway to update.' }),
  ),
  newDirectConnectGatewayName: z.intersection(
    DirectConnectGatewayNameSchema,
    z.any().meta({ description: 'The new name for the Direct Connect gateway.' }),
  ),
})

export type UpdateDirectConnectGatewayRequest = z.infer<
  typeof UpdateDirectConnectGatewayRequestSchema
>

export const UpdateDirectConnectGatewayAssociationResultSchema = z.object({
  directConnectGatewayAssociation: DirectConnectGatewayAssociationSchema.exactOptional(),
})

export type UpdateDirectConnectGatewayAssociationResult = z.infer<
  typeof UpdateDirectConnectGatewayAssociationResultSchema
>

export const UpdateDirectConnectGatewayAssociationRequestSchema = z.object({
  associationId: z
    .intersection(
      DirectConnectGatewayAssociationIdSchema,
      z.any().meta({ description: 'The ID of the Direct Connect gateway association.' }),
    )
    .exactOptional(),
  addAllowedPrefixesToDirectConnectGateway: z
    .intersection(
      RouteFilterPrefixListSchema,
      z
        .any()
        .meta({
          description: 'The Amazon VPC prefixes to advertise to the Direct Connect gateway.',
        }),
    )
    .exactOptional(),
  removeAllowedPrefixesToDirectConnectGateway: z
    .intersection(
      RouteFilterPrefixListSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon VPC prefixes to no longer advertise to the Direct Connect gateway.',
        }),
    )
    .exactOptional(),
})

export type UpdateDirectConnectGatewayAssociationRequest = z.infer<
  typeof UpdateDirectConnectGatewayAssociationRequestSchema
>

export const UpdateLagRequestSchema = z.object({
  lagId: z.intersection(LagIdSchema, z.any().meta({ description: 'The ID of the LAG.' })),
  lagName: z
    .intersection(LagNameSchema, z.any().meta({ description: 'The name of the LAG.' }))
    .exactOptional(),
  minimumLinks: z
    .intersection(
      CountSchema,
      z
        .any()
        .meta({
          description:
            'The minimum number of physical connections that must be operational for the LAG itself to be operational.',
        }),
    )
    .exactOptional(),
  encryptionMode: z
    .intersection(
      EncryptionModeSchema,
      z
        .any()
        .meta({
          description:
            '<p>The LAG MAC Security (MACsec) encryption mode.</p> <p>Amazon Web Services applies the value to all connections which are part of the LAG.</p>',
        }),
    )
    .exactOptional(),
})

export type UpdateLagRequest = z.infer<typeof UpdateLagRequestSchema>

export const UpdateVirtualInterfaceAttributesRequestSchema = z.object({
  virtualInterfaceId: z.intersection(
    VirtualInterfaceIdSchema,
    z.any().meta({ description: 'The ID of the virtual private interface.' }),
  ),
  mtu: z
    .intersection(
      MTUSchema,
      z
        .any()
        .meta({
          description:
            'The maximum transmission unit (MTU), in bytes. The supported values are 1500 and 9001. The default value is 1500.',
        }),
    )
    .exactOptional(),
  enableSiteLink: z
    .intersection(
      EnableSiteLinkSchema,
      z.any().meta({ description: 'Indicates whether to enable or disable SiteLink.' }),
    )
    .exactOptional(),
  virtualInterfaceName: z
    .intersection(
      VirtualInterfaceNameSchema,
      z.any().meta({ description: 'The name of the virtual private interface.' }),
    )
    .exactOptional(),
})

export type UpdateVirtualInterfaceAttributesRequest = z.infer<
  typeof UpdateVirtualInterfaceAttributesRequestSchema
>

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

export const postXAmzTargetOvertureServiceAcceptDirectConnectGatewayAssociationProposalHandler =
  defineHandler({
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('OvertureService.AcceptDirectConnectGatewayAssociationProposal'),
    }),
    json: AcceptDirectConnectGatewayAssociationProposalRequestSchema,
    response: AcceptDirectConnectGatewayAssociationProposalResultSchema,
  })

export const postXAmzTargetOvertureServiceAllocateConnectionOnInterconnectHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('OvertureService.AllocateConnectionOnInterconnect'),
  }),
  json: AllocateConnectionOnInterconnectRequestSchema,
  response: ConnectionSchema,
})

export const postXAmzTargetOvertureServiceAllocateHostedConnectionHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('OvertureService.AllocateHostedConnection'),
  }),
  json: AllocateHostedConnectionRequestSchema,
  response: ConnectionSchema,
})

export const postXAmzTargetOvertureServiceAllocatePrivateVirtualInterfaceHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('OvertureService.AllocatePrivateVirtualInterface'),
  }),
  json: AllocatePrivateVirtualInterfaceRequestSchema,
  response: VirtualInterfaceSchema,
})

export const postXAmzTargetOvertureServiceAllocatePublicVirtualInterfaceHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('OvertureService.AllocatePublicVirtualInterface'),
  }),
  json: AllocatePublicVirtualInterfaceRequestSchema,
  response: VirtualInterfaceSchema,
})

export const postXAmzTargetOvertureServiceAllocateTransitVirtualInterfaceHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('OvertureService.AllocateTransitVirtualInterface'),
  }),
  json: AllocateTransitVirtualInterfaceRequestSchema,
  response: AllocateTransitVirtualInterfaceResultSchema,
})

export const postXAmzTargetOvertureServiceAssociateConnectionWithLagHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('OvertureService.AssociateConnectionWithLag'),
  }),
  json: AssociateConnectionWithLagRequestSchema,
  response: ConnectionSchema,
})

export const postXAmzTargetOvertureServiceAssociateHostedConnectionHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('OvertureService.AssociateHostedConnection'),
  }),
  json: AssociateHostedConnectionRequestSchema,
  response: ConnectionSchema,
})

export const postXAmzTargetOvertureServiceAssociateMacSecKeyHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('OvertureService.AssociateMacSecKey'),
  }),
  json: AssociateMacSecKeyRequestSchema,
  response: AssociateMacSecKeyResponseSchema,
})

export const postXAmzTargetOvertureServiceAssociateVirtualInterfaceHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('OvertureService.AssociateVirtualInterface'),
  }),
  json: AssociateVirtualInterfaceRequestSchema,
  response: VirtualInterfaceSchema,
})

export const postXAmzTargetOvertureServiceConfirmConnectionHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('OvertureService.ConfirmConnection'),
  }),
  json: ConfirmConnectionRequestSchema,
  response: ConfirmConnectionResponseSchema,
})

export const postXAmzTargetOvertureServiceConfirmCustomerAgreementHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('OvertureService.ConfirmCustomerAgreement'),
  }),
  json: ConfirmCustomerAgreementRequestSchema,
  response: ConfirmCustomerAgreementResponseSchema,
})

export const postXAmzTargetOvertureServiceConfirmPrivateVirtualInterfaceHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('OvertureService.ConfirmPrivateVirtualInterface'),
  }),
  json: ConfirmPrivateVirtualInterfaceRequestSchema,
  response: ConfirmPrivateVirtualInterfaceResponseSchema,
})

export const postXAmzTargetOvertureServiceConfirmPublicVirtualInterfaceHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('OvertureService.ConfirmPublicVirtualInterface'),
  }),
  json: ConfirmPublicVirtualInterfaceRequestSchema,
  response: ConfirmPublicVirtualInterfaceResponseSchema,
})

export const postXAmzTargetOvertureServiceConfirmTransitVirtualInterfaceHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('OvertureService.ConfirmTransitVirtualInterface'),
  }),
  json: ConfirmTransitVirtualInterfaceRequestSchema,
  response: ConfirmTransitVirtualInterfaceResponseSchema,
})

export const postXAmzTargetOvertureServiceCreateBGPPeerHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('OvertureService.CreateBGPPeer'),
  }),
  json: CreateBGPPeerRequestSchema,
  response: CreateBGPPeerResponseSchema,
})

export const postXAmzTargetOvertureServiceCreateConnectionHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('OvertureService.CreateConnection'),
  }),
  json: CreateConnectionRequestSchema,
  response: ConnectionSchema,
})

export const postXAmzTargetOvertureServiceCreateDirectConnectGatewayHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('OvertureService.CreateDirectConnectGateway'),
  }),
  json: CreateDirectConnectGatewayRequestSchema,
  response: CreateDirectConnectGatewayResultSchema,
})

export const postXAmzTargetOvertureServiceCreateDirectConnectGatewayAssociationHandler =
  defineHandler({
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('OvertureService.CreateDirectConnectGatewayAssociation'),
    }),
    json: CreateDirectConnectGatewayAssociationRequestSchema,
    response: CreateDirectConnectGatewayAssociationResultSchema,
  })

export const postXAmzTargetOvertureServiceCreateDirectConnectGatewayAssociationProposalHandler =
  defineHandler({
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('OvertureService.CreateDirectConnectGatewayAssociationProposal'),
    }),
    json: CreateDirectConnectGatewayAssociationProposalRequestSchema,
    response: CreateDirectConnectGatewayAssociationProposalResultSchema,
  })

export const postXAmzTargetOvertureServiceCreateInterconnectHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('OvertureService.CreateInterconnect'),
  }),
  json: CreateInterconnectRequestSchema,
  response: InterconnectSchema,
})

export const postXAmzTargetOvertureServiceCreateLagHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('OvertureService.CreateLag'),
  }),
  json: CreateLagRequestSchema,
  response: LagSchema,
})

export const postXAmzTargetOvertureServiceCreatePrivateVirtualInterfaceHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('OvertureService.CreatePrivateVirtualInterface'),
  }),
  json: CreatePrivateVirtualInterfaceRequestSchema,
  response: VirtualInterfaceSchema,
})

export const postXAmzTargetOvertureServiceCreatePublicVirtualInterfaceHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('OvertureService.CreatePublicVirtualInterface'),
  }),
  json: CreatePublicVirtualInterfaceRequestSchema,
  response: VirtualInterfaceSchema,
})

export const postXAmzTargetOvertureServiceCreateTransitVirtualInterfaceHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('OvertureService.CreateTransitVirtualInterface'),
  }),
  json: CreateTransitVirtualInterfaceRequestSchema,
  response: CreateTransitVirtualInterfaceResultSchema,
})

export const postXAmzTargetOvertureServiceDeleteBGPPeerHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('OvertureService.DeleteBGPPeer'),
  }),
  json: DeleteBGPPeerRequestSchema,
  response: DeleteBGPPeerResponseSchema,
})

export const postXAmzTargetOvertureServiceDeleteConnectionHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('OvertureService.DeleteConnection'),
  }),
  json: DeleteConnectionRequestSchema,
  response: ConnectionSchema,
})

export const postXAmzTargetOvertureServiceDeleteDirectConnectGatewayHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('OvertureService.DeleteDirectConnectGateway'),
  }),
  json: DeleteDirectConnectGatewayRequestSchema,
  response: DeleteDirectConnectGatewayResultSchema,
})

export const postXAmzTargetOvertureServiceDeleteDirectConnectGatewayAssociationHandler =
  defineHandler({
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('OvertureService.DeleteDirectConnectGatewayAssociation'),
    }),
    json: DeleteDirectConnectGatewayAssociationRequestSchema,
    response: DeleteDirectConnectGatewayAssociationResultSchema,
  })

export const postXAmzTargetOvertureServiceDeleteDirectConnectGatewayAssociationProposalHandler =
  defineHandler({
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('OvertureService.DeleteDirectConnectGatewayAssociationProposal'),
    }),
    json: DeleteDirectConnectGatewayAssociationProposalRequestSchema,
    response: DeleteDirectConnectGatewayAssociationProposalResultSchema,
  })

export const postXAmzTargetOvertureServiceDeleteInterconnectHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('OvertureService.DeleteInterconnect'),
  }),
  json: DeleteInterconnectRequestSchema,
  response: DeleteInterconnectResponseSchema,
})

export const postXAmzTargetOvertureServiceDeleteLagHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('OvertureService.DeleteLag'),
  }),
  json: DeleteLagRequestSchema,
  response: LagSchema,
})

export const postXAmzTargetOvertureServiceDeleteVirtualInterfaceHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('OvertureService.DeleteVirtualInterface'),
  }),
  json: DeleteVirtualInterfaceRequestSchema,
  response: DeleteVirtualInterfaceResponseSchema,
})

export const postXAmzTargetOvertureServiceDescribeConnectionLoaHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('OvertureService.DescribeConnectionLoa'),
  }),
  json: DescribeConnectionLoaRequestSchema,
  response: DescribeConnectionLoaResponseSchema,
})

export const postXAmzTargetOvertureServiceDescribeConnectionsHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('OvertureService.DescribeConnections'),
  }),
  json: DescribeConnectionsRequestSchema,
  response: ConnectionsSchema,
})

export const postXAmzTargetOvertureServiceDescribeConnectionsOnInterconnectHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('OvertureService.DescribeConnectionsOnInterconnect'),
  }),
  json: DescribeConnectionsOnInterconnectRequestSchema,
  response: ConnectionsSchema,
})

export const postXAmzTargetOvertureServiceDescribeCustomerMetadataHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('OvertureService.DescribeCustomerMetadata'),
  }),
  response: DescribeCustomerMetadataResponseSchema,
})

export const postXAmzTargetOvertureServiceDescribeDirectConnectGatewayAssociationProposalsHandler =
  defineHandler({
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('OvertureService.DescribeDirectConnectGatewayAssociationProposals'),
    }),
    json: DescribeDirectConnectGatewayAssociationProposalsRequestSchema,
    response: DescribeDirectConnectGatewayAssociationProposalsResultSchema,
  })

export const postXAmzTargetOvertureServiceDescribeDirectConnectGatewayAssociationsHandler =
  defineHandler({
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('OvertureService.DescribeDirectConnectGatewayAssociations'),
    }),
    json: DescribeDirectConnectGatewayAssociationsRequestSchema,
    response: DescribeDirectConnectGatewayAssociationsResultSchema,
  })

export const postXAmzTargetOvertureServiceDescribeDirectConnectGatewayAttachmentsHandler =
  defineHandler({
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('OvertureService.DescribeDirectConnectGatewayAttachments'),
    }),
    json: DescribeDirectConnectGatewayAttachmentsRequestSchema,
    response: DescribeDirectConnectGatewayAttachmentsResultSchema,
  })

export const postXAmzTargetOvertureServiceDescribeDirectConnectGatewaysHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('OvertureService.DescribeDirectConnectGateways'),
  }),
  json: DescribeDirectConnectGatewaysRequestSchema,
  response: DescribeDirectConnectGatewaysResultSchema,
})

export const postXAmzTargetOvertureServiceDescribeHostedConnectionsHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('OvertureService.DescribeHostedConnections'),
  }),
  json: DescribeHostedConnectionsRequestSchema,
  response: ConnectionsSchema,
})

export const postXAmzTargetOvertureServiceDescribeInterconnectLoaHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('OvertureService.DescribeInterconnectLoa'),
  }),
  json: DescribeInterconnectLoaRequestSchema,
  response: DescribeInterconnectLoaResponseSchema,
})

export const postXAmzTargetOvertureServiceDescribeInterconnectsHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('OvertureService.DescribeInterconnects'),
  }),
  json: DescribeInterconnectsRequestSchema,
  response: InterconnectsSchema,
})

export const postXAmzTargetOvertureServiceDescribeLagsHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('OvertureService.DescribeLags'),
  }),
  json: DescribeLagsRequestSchema,
  response: LagsSchema,
})

export const postXAmzTargetOvertureServiceDescribeLoaHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('OvertureService.DescribeLoa'),
  }),
  json: DescribeLoaRequestSchema,
  response: LoaSchema,
})

export const postXAmzTargetOvertureServiceDescribeLocationsHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('OvertureService.DescribeLocations'),
  }),
  response: LocationsSchema,
})

export const postXAmzTargetOvertureServiceDescribeRouterConfigurationHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('OvertureService.DescribeRouterConfiguration'),
  }),
  json: DescribeRouterConfigurationRequestSchema,
  response: DescribeRouterConfigurationResponseSchema,
})

export const postXAmzTargetOvertureServiceDescribeTagsHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('OvertureService.DescribeTags'),
  }),
  json: DescribeTagsRequestSchema,
  response: DescribeTagsResponseSchema,
})

export const postXAmzTargetOvertureServiceDescribeVirtualGatewaysHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('OvertureService.DescribeVirtualGateways'),
  }),
  response: VirtualGatewaysSchema,
})

export const postXAmzTargetOvertureServiceDescribeVirtualInterfacesHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('OvertureService.DescribeVirtualInterfaces'),
  }),
  json: DescribeVirtualInterfacesRequestSchema,
  response: VirtualInterfacesSchema,
})

export const postXAmzTargetOvertureServiceDisassociateConnectionFromLagHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('OvertureService.DisassociateConnectionFromLag'),
  }),
  json: DisassociateConnectionFromLagRequestSchema,
  response: ConnectionSchema,
})

export const postXAmzTargetOvertureServiceDisassociateMacSecKeyHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('OvertureService.DisassociateMacSecKey'),
  }),
  json: DisassociateMacSecKeyRequestSchema,
  response: DisassociateMacSecKeyResponseSchema,
})

export const postXAmzTargetOvertureServiceListVirtualInterfaceTestHistoryHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('OvertureService.ListVirtualInterfaceTestHistory'),
  }),
  json: ListVirtualInterfaceTestHistoryRequestSchema,
  response: ListVirtualInterfaceTestHistoryResponseSchema,
})

export const postXAmzTargetOvertureServiceStartBgpFailoverTestHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('OvertureService.StartBgpFailoverTest'),
  }),
  json: StartBgpFailoverTestRequestSchema,
  response: StartBgpFailoverTestResponseSchema,
})

export const postXAmzTargetOvertureServiceStopBgpFailoverTestHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('OvertureService.StopBgpFailoverTest'),
  }),
  json: StopBgpFailoverTestRequestSchema,
  response: StopBgpFailoverTestResponseSchema,
})

export const postXAmzTargetOvertureServiceTagResourceHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('OvertureService.TagResource'),
  }),
  json: TagResourceRequestSchema,
  response: TagResourceResponseSchema,
})

export const postXAmzTargetOvertureServiceUntagResourceHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('OvertureService.UntagResource'),
  }),
  json: UntagResourceRequestSchema,
  response: UntagResourceResponseSchema,
})

export const postXAmzTargetOvertureServiceUpdateConnectionHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('OvertureService.UpdateConnection'),
  }),
  json: UpdateConnectionRequestSchema,
  response: ConnectionSchema,
})

export const postXAmzTargetOvertureServiceUpdateDirectConnectGatewayHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('OvertureService.UpdateDirectConnectGateway'),
  }),
  json: UpdateDirectConnectGatewayRequestSchema,
  response: UpdateDirectConnectGatewayResponseSchema,
})

export const postXAmzTargetOvertureServiceUpdateDirectConnectGatewayAssociationHandler =
  defineHandler({
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('OvertureService.UpdateDirectConnectGatewayAssociation'),
    }),
    json: UpdateDirectConnectGatewayAssociationRequestSchema,
    response: UpdateDirectConnectGatewayAssociationResultSchema,
  })

export const postXAmzTargetOvertureServiceUpdateLagHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('OvertureService.UpdateLag'),
  }),
  json: UpdateLagRequestSchema,
  response: LagSchema,
})

export const postXAmzTargetOvertureServiceUpdateVirtualInterfaceAttributesHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('OvertureService.UpdateVirtualInterfaceAttributes'),
  }),
  json: UpdateVirtualInterfaceAttributesRequestSchema,
  response: VirtualInterfaceSchema,
})
