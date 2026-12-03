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

export const DirectConnectGatewayIdSchema = Type.String({ ref: 'DirectConnectGatewayId' })

export type DirectConnectGatewayId = Static<typeof DirectConnectGatewayIdSchema>

export const OwnerAccountSchema = Type.String({ ref: 'OwnerAccount' })

export type OwnerAccount = Static<typeof OwnerAccountSchema>

export const DirectConnectGatewayAssociationStateSchema = Type.Union(
  [
    Type.Literal('associating'),
    Type.Literal('associated'),
    Type.Literal('disassociating'),
    Type.Literal('disassociated'),
    Type.Literal('updating'),
  ],
  { ref: 'DirectConnectGatewayAssociationState' },
)

export type DirectConnectGatewayAssociationState = Static<
  typeof DirectConnectGatewayAssociationStateSchema
>

export const StateChangeErrorSchema = Type.String({ ref: 'StateChangeError' })

export type StateChangeError = Static<typeof StateChangeErrorSchema>

export const GatewayIdentifierSchema = Type.String({ ref: 'GatewayIdentifier' })

export type GatewayIdentifier = Static<typeof GatewayIdentifierSchema>

export const GatewayTypeSchema = Type.Union(
  [Type.Literal('virtualPrivateGateway'), Type.Literal('transitGateway')],
  { ref: 'GatewayType' },
)

export type GatewayType = Static<typeof GatewayTypeSchema>

export const RegionSchema = Type.String({ ref: 'Region' })

export type Region = Static<typeof RegionSchema>

export const AssociatedGatewaySchema = Type.Object(
  {
    id: Type.Optional(
      Type.Intersect([
        GatewayIdentifierSchema,
        Type.Any({ description: 'The ID of the associated gateway.' }),
      ]),
    ),
    type: Type.Optional(
      Type.Intersect([
        GatewayTypeSchema,
        Type.Any({ description: 'The type of associated gateway.' }),
      ]),
    ),
    ownerAccount: Type.Optional(
      Type.Intersect([
        OwnerAccountSchema,
        Type.Any({
          description:
            'The ID of the Amazon Web Services account that owns the associated virtual private gateway or transit gateway.',
        }),
      ]),
    ),
    region: Type.Optional(
      Type.Intersect([
        RegionSchema,
        Type.Any({ description: 'The Region where the associated gateway is located.' }),
      ]),
    ),
  },
  { ref: 'AssociatedGateway', description: 'Information about the associated gateway.' },
)

export type AssociatedGateway = Static<typeof AssociatedGatewaySchema>

export const DirectConnectGatewayAssociationIdSchema = Type.String({
  ref: 'DirectConnectGatewayAssociationId',
})

export type DirectConnectGatewayAssociationId = Static<
  typeof DirectConnectGatewayAssociationIdSchema
>

export const CIDRSchema = Type.String({ ref: 'CIDR' })

export type CIDR = Static<typeof CIDRSchema>

export const RouteFilterPrefixSchema = Type.Object(
  {
    cidr: Type.Optional(
      Type.Intersect([
        CIDRSchema,
        Type.Any({
          description:
            'The CIDR block for the advertised route. Separate multiple routes using commas. An IPv6 CIDR must use /64 or shorter.',
        }),
      ]),
    ),
  },
  {
    ref: 'RouteFilterPrefix',
    description:
      'Information about a route filter prefix that a customer can advertise through Border Gateway Protocol (BGP) over a public virtual interface.',
  },
)

export type RouteFilterPrefix = Static<typeof RouteFilterPrefixSchema>

export const RouteFilterPrefixListSchema = Type.Array(RouteFilterPrefixSchema, {
  ref: 'RouteFilterPrefixList',
})

export type RouteFilterPrefixList = Static<typeof RouteFilterPrefixListSchema>

export const VirtualGatewayIdSchema = Type.String({ ref: 'VirtualGatewayId' })

export type VirtualGatewayId = Static<typeof VirtualGatewayIdSchema>

export const VirtualGatewayRegionSchema = Type.String({
  ref: 'VirtualGatewayRegion',
  deprecated: true,
})

export type VirtualGatewayRegion = Static<typeof VirtualGatewayRegionSchema>

export const DirectConnectGatewayAssociationSchema = Type.Object(
  {
    directConnectGatewayId: Type.Optional(
      Type.Intersect([
        DirectConnectGatewayIdSchema,
        Type.Any({ description: 'The ID of the Direct Connect gateway.' }),
      ]),
    ),
    directConnectGatewayOwnerAccount: Type.Optional(
      Type.Intersect([
        OwnerAccountSchema,
        Type.Any({
          description:
            'The ID of the Amazon Web Services account that owns the associated gateway.',
        }),
      ]),
    ),
    associationState: Type.Optional(
      Type.Intersect([
        DirectConnectGatewayAssociationStateSchema,
        Type.Any({
          description:
            '<p>The state of the association. The following are the possible values:</p> <ul> <li> <p> <code>associating</code>: The initial state after calling <a>CreateDirectConnectGatewayAssociation</a>.</p> </li> <li> <p> <code>associated</code>: The Direct Connect gateway and virtual private gateway or transit gateway are successfully associated and ready to pass traffic.</p> </li> <li> <p> <code>disassociating</code>: The initial state after calling <a>DeleteDirectConnectGatewayAssociation</a>.</p> </li> <li> <p> <code>disassociated</code>: The virtual private gateway or transit gateway is disassociated from the Direct Connect gateway. Traffic flow between the Direct Connect gateway and virtual private gateway or transit gateway is stopped.</p> </li> <li> <p> <code>updating</code>: The CIDR blocks for the virtual private gateway or transit gateway are currently being updated. This could be new CIDR blocks added or current CIDR blocks removed.</p> </li> </ul>',
        }),
      ]),
    ),
    stateChangeError: Type.Optional(
      Type.Intersect([
        StateChangeErrorSchema,
        Type.Any({ description: 'The error message if the state of an object failed to advance.' }),
      ]),
    ),
    associatedGateway: Type.Optional(
      Type.Intersect([
        AssociatedGatewaySchema,
        Type.Any({ description: 'Information about the associated gateway.' }),
      ]),
    ),
    associationId: Type.Optional(
      Type.Intersect([
        DirectConnectGatewayAssociationIdSchema,
        Type.Any({ description: 'The ID of the Direct Connect gateway association.' }),
      ]),
    ),
    allowedPrefixesToDirectConnectGateway: Type.Optional(
      Type.Intersect([
        RouteFilterPrefixListSchema,
        Type.Any({
          description: 'The Amazon VPC prefixes to advertise to the Direct Connect gateway.',
        }),
      ]),
    ),
    virtualGatewayId: Type.Optional(
      Type.Intersect([
        VirtualGatewayIdSchema,
        Type.Any({
          description:
            'The ID of the virtual private gateway. Applies only to private virtual interfaces.',
        }),
      ]),
    ),
    virtualGatewayRegion: Type.Optional(
      Type.Intersect([
        VirtualGatewayRegionSchema,
        Type.Any({
          description:
            'The Amazon Web Services Region where the virtual private gateway is located.',
        }),
      ]),
    ),
    virtualGatewayOwnerAccount: Type.Optional(
      Type.Intersect([
        OwnerAccountSchema,
        Type.Any({
          description:
            'The ID of the Amazon Web Services account that owns the virtual private gateway.',
        }),
      ]),
    ),
  },
  {
    ref: 'DirectConnectGatewayAssociation',
    description:
      'Information about an association between a Direct Connect gateway and a virtual private gateway or transit gateway.',
  },
)

export type DirectConnectGatewayAssociation = Static<typeof DirectConnectGatewayAssociationSchema>

export const AcceptDirectConnectGatewayAssociationProposalResultSchema = Type.Object(
  { directConnectGatewayAssociation: Type.Optional(DirectConnectGatewayAssociationSchema) },
  { ref: 'AcceptDirectConnectGatewayAssociationProposalResult' },
)

export type AcceptDirectConnectGatewayAssociationProposalResult = Static<
  typeof AcceptDirectConnectGatewayAssociationProposalResultSchema
>

export const DirectConnectGatewayAssociationProposalIdSchema = Type.String({
  ref: 'DirectConnectGatewayAssociationProposalId',
})

export type DirectConnectGatewayAssociationProposalId = Static<
  typeof DirectConnectGatewayAssociationProposalIdSchema
>

export const AcceptDirectConnectGatewayAssociationProposalRequestSchema = Type.Object(
  {
    directConnectGatewayId: Type.Intersect([
      DirectConnectGatewayIdSchema,
      Type.Any({ description: 'The ID of the Direct Connect gateway.' }),
    ]),
    proposalId: Type.Intersect([
      DirectConnectGatewayAssociationProposalIdSchema,
      Type.Any({ description: 'The ID of the request proposal.' }),
    ]),
    associatedGatewayOwnerAccount: Type.Intersect([
      OwnerAccountSchema,
      Type.Any({
        description:
          'The ID of the Amazon Web Services account that owns the virtual private gateway or transit gateway.',
      }),
    ]),
    overrideAllowedPrefixesToDirectConnectGateway: Type.Optional(
      Type.Intersect([
        RouteFilterPrefixListSchema,
        Type.Any({
          description:
            '<p>Overrides the Amazon VPC prefixes advertised to the Direct Connect gateway.</p> <p>For information about how to set the prefixes, see <a href="https://docs.aws.amazon.com/directconnect/latest/UserGuide/multi-account-associate-vgw.html#allowed-prefixes">Allowed Prefixes</a> in the <i>Direct Connect User Guide</i>.</p>',
        }),
      ]),
    ),
  },
  { ref: 'AcceptDirectConnectGatewayAssociationProposalRequest' },
)

export type AcceptDirectConnectGatewayAssociationProposalRequest = Static<
  typeof AcceptDirectConnectGatewayAssociationProposalRequestSchema
>

export const DirectConnectServerExceptionSchema = Type.Any({ ref: 'DirectConnectServerException' })

export type DirectConnectServerException = Static<typeof DirectConnectServerExceptionSchema>

export const DirectConnectClientExceptionSchema = Type.Any({ ref: 'DirectConnectClientException' })

export type DirectConnectClientException = Static<typeof DirectConnectClientExceptionSchema>

export const ConnectionIdSchema = Type.String({ ref: 'ConnectionId' })

export type ConnectionId = Static<typeof ConnectionIdSchema>

export const ConnectionNameSchema = Type.String({ ref: 'ConnectionName' })

export type ConnectionName = Static<typeof ConnectionNameSchema>

export const ConnectionStateSchema = Type.Union(
  [
    Type.Literal('ordering'),
    Type.Literal('requested'),
    Type.Literal('pending'),
    Type.Literal('available'),
    Type.Literal('down'),
    Type.Literal('deleting'),
    Type.Literal('deleted'),
    Type.Literal('rejected'),
    Type.Literal('unknown'),
  ],
  { ref: 'ConnectionState' },
)

export type ConnectionState = Static<typeof ConnectionStateSchema>

export const LocationCodeSchema = Type.String({ ref: 'LocationCode' })

export type LocationCode = Static<typeof LocationCodeSchema>

export const BandwidthSchema = Type.String({ ref: 'Bandwidth' })

export type Bandwidth = Static<typeof BandwidthSchema>

export const VLANSchema = Type.Integer({ ref: 'VLAN' })

export type VLAN = Static<typeof VLANSchema>

export const PartnerNameSchema = Type.String({ ref: 'PartnerName' })

export type PartnerName = Static<typeof PartnerNameSchema>

export const LoaIssueTimeSchema = Type.String({ ref: 'LoaIssueTime', format: 'date-time' })

export type LoaIssueTime = Static<typeof LoaIssueTimeSchema>

export const LagIdSchema = Type.String({ ref: 'LagId' })

export type LagId = Static<typeof LagIdSchema>

export const AwsDeviceSchema = Type.String({ ref: 'AwsDevice', deprecated: true })

export type AwsDevice = Static<typeof AwsDeviceSchema>

export const JumboFrameCapableSchema = Type.Boolean({ ref: 'JumboFrameCapable' })

export type JumboFrameCapable = Static<typeof JumboFrameCapableSchema>

export const AwsDeviceV2Schema = Type.String({ ref: 'AwsDeviceV2' })

export type AwsDeviceV2 = Static<typeof AwsDeviceV2Schema>

export const AwsLogicalDeviceIdSchema = Type.String({ ref: 'AwsLogicalDeviceId' })

export type AwsLogicalDeviceId = Static<typeof AwsLogicalDeviceIdSchema>

export const HasLogicalRedundancySchema = Type.Union(
  [Type.Literal('unknown'), Type.Literal('yes'), Type.Literal('no')],
  { ref: 'HasLogicalRedundancy' },
)

export type HasLogicalRedundancy = Static<typeof HasLogicalRedundancySchema>

export const TagKeySchema = Type.String({
  ref: 'TagKey',
  pattern: '^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*)$',
  minLength: 1,
  maxLength: 128,
})

export type TagKey = Static<typeof TagKeySchema>

export const TagValueSchema = Type.String({
  ref: 'TagValue',
  pattern: '^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*)$',
  minLength: 0,
  maxLength: 256,
})

export type TagValue = Static<typeof TagValueSchema>

export const TagSchema = Type.Object(
  {
    key: Type.Intersect([TagKeySchema, Type.Any({ description: 'The key.' })]),
    value: Type.Optional(Type.Intersect([TagValueSchema, Type.Any({ description: 'The value.' })])),
  },
  { ref: 'Tag', description: 'Information about a tag.' },
)

export type Tag = Static<typeof TagSchema>

export const TagListSchema = Type.Array(TagSchema, { ref: 'TagList', minItems: 1 })

export type TagList = Static<typeof TagListSchema>

export const ProviderNameSchema = Type.String({ ref: 'ProviderName' })

export type ProviderName = Static<typeof ProviderNameSchema>

export const MacSecCapableSchema = Type.Boolean({ ref: 'MacSecCapable' })

export type MacSecCapable = Static<typeof MacSecCapableSchema>

export const PortEncryptionStatusSchema = Type.String({ ref: 'PortEncryptionStatus' })

export type PortEncryptionStatus = Static<typeof PortEncryptionStatusSchema>

export const EncryptionModeSchema = Type.String({ ref: 'EncryptionMode' })

export type EncryptionMode = Static<typeof EncryptionModeSchema>

export const SecretARNSchema = Type.String({ ref: 'SecretARN' })

export type SecretARN = Static<typeof SecretARNSchema>

export const CknSchema = Type.String({ ref: 'Ckn' })

export type Ckn = Static<typeof CknSchema>

export const StateSchema = Type.String({ ref: 'State' })

export type State = Static<typeof StateSchema>

export const StartOnDateSchema = Type.String({ ref: 'StartOnDate' })

export type StartOnDate = Static<typeof StartOnDateSchema>

export const MacSecKeySchema = Type.Object(
  {
    secretARN: Type.Optional(
      Type.Intersect([
        SecretARNSchema,
        Type.Any({
          description: 'The Amazon Resource Name (ARN) of the MAC Security (MACsec) secret key.',
        }),
      ]),
    ),
    ckn: Type.Optional(
      Type.Intersect([
        CknSchema,
        Type.Any({ description: 'The Connection Key Name (CKN) for the MAC Security secret key.' }),
      ]),
    ),
    state: Type.Optional(
      Type.Intersect([
        StateSchema,
        Type.Any({
          description:
            '<p>The state of the MAC Security (MACsec) secret key.</p> <p>The possible values are:</p> <ul> <li> <p> <code>associating</code>: The MAC Security (MACsec) secret key is being validated and not yet associated with the connection or LAG.</p> </li> <li> <p> <code>associated</code>: The MAC Security (MACsec) secret key is validated and associated with the connection or LAG.</p> </li> <li> <p> <code>disassociating</code>: The MAC Security (MACsec) secret key is being disassociated from the connection or LAG</p> </li> <li> <p> <code>disassociated</code>: The MAC Security (MACsec) secret key is no longer associated with the connection or LAG.</p> </li> </ul>',
        }),
      ]),
    ),
    startOn: Type.Optional(
      Type.Intersect([
        StartOnDateSchema,
        Type.Any({
          description:
            'The date that the MAC Security (MACsec) secret key takes effect. The value is displayed in UTC format.',
        }),
      ]),
    ),
  },
  { ref: 'MacSecKey', description: 'Information about the MAC Security (MACsec) secret key.' },
)

export type MacSecKey = Static<typeof MacSecKeySchema>

export const MacSecKeyListSchema = Type.Array(MacSecKeySchema, { ref: 'MacSecKeyList' })

export type MacSecKeyList = Static<typeof MacSecKeyListSchema>

export const ConnectionSchema = Type.Object(
  {
    ownerAccount: Type.Optional(
      Type.Intersect([
        OwnerAccountSchema,
        Type.Any({
          description: 'The ID of the Amazon Web Services account that owns the connection.',
        }),
      ]),
    ),
    connectionId: Type.Optional(
      Type.Intersect([ConnectionIdSchema, Type.Any({ description: 'The ID of the connection.' })]),
    ),
    connectionName: Type.Optional(
      Type.Intersect([
        ConnectionNameSchema,
        Type.Any({ description: 'The name of the connection.' }),
      ]),
    ),
    connectionState: Type.Optional(
      Type.Intersect([
        ConnectionStateSchema,
        Type.Any({
          description:
            '<p>The state of the connection. The following are the possible values:</p> <ul> <li> <p> <code>ordering</code>: The initial state of a hosted connection provisioned on an interconnect. The connection stays in the ordering state until the owner of the hosted connection confirms or declines the connection order.</p> </li> <li> <p> <code>requested</code>: The initial state of a standard connection. The connection stays in the requested state until the Letter of Authorization (LOA) is sent to the customer.</p> </li> <li> <p> <code>pending</code>: The connection has been approved and is being initialized.</p> </li> <li> <p> <code>available</code>: The network link is up and the connection is ready for use.</p> </li> <li> <p> <code>down</code>: The network link is down.</p> </li> <li> <p> <code>deleting</code>: The connection is being deleted.</p> </li> <li> <p> <code>deleted</code>: The connection has been deleted.</p> </li> <li> <p> <code>rejected</code>: A hosted connection in the <code>ordering</code> state enters the <code>rejected</code> state if it is deleted by the customer.</p> </li> <li> <p> <code>unknown</code>: The state of the connection is not available.</p> </li> </ul>',
        }),
      ]),
    ),
    region: Type.Optional(
      Type.Intersect([
        RegionSchema,
        Type.Any({
          description: 'The Amazon Web Services Region where the connection is located.',
        }),
      ]),
    ),
    location: Type.Optional(
      Type.Intersect([
        LocationCodeSchema,
        Type.Any({ description: 'The location of the connection.' }),
      ]),
    ),
    bandwidth: Type.Optional(
      Type.Intersect([
        BandwidthSchema,
        Type.Any({ description: 'The bandwidth of the connection.' }),
      ]),
    ),
    vlan: Type.Optional(
      Type.Intersect([VLANSchema, Type.Any({ description: 'The ID of the VLAN.' })]),
    ),
    partnerName: Type.Optional(
      Type.Intersect([
        PartnerNameSchema,
        Type.Any({
          description:
            'The name of the Direct Connect service provider associated with the connection.',
        }),
      ]),
    ),
    loaIssueTime: Type.Optional(
      Type.Intersect([
        LoaIssueTimeSchema,
        Type.Any({
          description:
            'The time of the most recent call to <a>DescribeLoa</a> for this connection.',
        }),
      ]),
    ),
    lagId: Type.Optional(
      Type.Intersect([LagIdSchema, Type.Any({ description: 'The ID of the LAG.' })]),
    ),
    awsDevice: Type.Optional(
      Type.Intersect([
        AwsDeviceSchema,
        Type.Any({
          description: 'The Direct Connect endpoint on which the physical connection terminates.',
        }),
      ]),
    ),
    jumboFrameCapable: Type.Optional(
      Type.Intersect([
        JumboFrameCapableSchema,
        Type.Any({ description: 'Indicates whether jumbo frames (9001 MTU) are supported.' }),
      ]),
    ),
    awsDeviceV2: Type.Optional(
      Type.Intersect([
        AwsDeviceV2Schema,
        Type.Any({
          description: 'The Direct Connect endpoint that terminates the physical connection.',
        }),
      ]),
    ),
    awsLogicalDeviceId: Type.Optional(
      Type.Intersect([
        AwsLogicalDeviceIdSchema,
        Type.Any({
          description:
            'The Direct Connect endpoint that terminates the logical connection. This device might be different than the device that terminates the physical connection.',
        }),
      ]),
    ),
    hasLogicalRedundancy: Type.Optional(
      Type.Intersect([
        HasLogicalRedundancySchema,
        Type.Any({
          description:
            'Indicates whether the connection supports a secondary BGP peer in the same address family (IPv4/IPv6).',
        }),
      ]),
    ),
    tags: Type.Optional(
      Type.Intersect([
        TagListSchema,
        Type.Any({ description: 'The tags associated with the connection.' }),
      ]),
    ),
    providerName: Type.Optional(
      Type.Intersect([
        ProviderNameSchema,
        Type.Any({
          description: 'The name of the service provider associated with the connection.',
        }),
      ]),
    ),
    macSecCapable: Type.Optional(
      Type.Intersect([
        MacSecCapableSchema,
        Type.Any({
          description: 'Indicates whether the connection supports MAC Security (MACsec).',
        }),
      ]),
    ),
    portEncryptionStatus: Type.Optional(
      Type.Intersect([
        PortEncryptionStatusSchema,
        Type.Any({
          description:
            '<p>The MAC Security (MACsec) port link status of the connection.</p> <p>The valid values are <code>Encryption Up</code>, which means that there is an active Connection Key Name, or <code>Encryption Down</code>.</p>',
        }),
      ]),
    ),
    encryptionMode: Type.Optional(
      Type.Intersect([
        EncryptionModeSchema,
        Type.Any({
          description:
            '<p>The MAC Security (MACsec) connection encryption mode.</p> <p>The valid values are <code>no_encrypt</code>, <code>should_encrypt</code>, and <code>must_encrypt</code>.</p>',
        }),
      ]),
    ),
    macSecKeys: Type.Optional(
      Type.Intersect([
        MacSecKeyListSchema,
        Type.Any({
          description: 'The MAC Security (MACsec) security keys associated with the connection.',
        }),
      ]),
    ),
  },
  { ref: 'Connection', description: 'Information about an Direct Connect connection.' },
)

export type Connection = Static<typeof ConnectionSchema>

export const InterconnectIdSchema = Type.String({ ref: 'InterconnectId' })

export type InterconnectId = Static<typeof InterconnectIdSchema>

export const AllocateConnectionOnInterconnectRequestSchema = Type.Object(
  {
    bandwidth: Type.Intersect([
      BandwidthSchema,
      Type.Any({
        description:
          'The bandwidth of the connection. The possible values are 50Mbps, 100Mbps, 200Mbps, 300Mbps, 400Mbps, 500Mbps, 1Gbps, 2Gbps, 5Gbps, and 10Gbps. Note that only those Direct Connect Partners who have met specific requirements are allowed to create a 1Gbps, 2Gbps, 5Gbps or 10Gbps hosted connection.',
      }),
    ]),
    connectionName: Type.Intersect([
      ConnectionNameSchema,
      Type.Any({ description: 'The name of the provisioned connection.' }),
    ]),
    ownerAccount: Type.Intersect([
      OwnerAccountSchema,
      Type.Any({
        description:
          'The ID of the Amazon Web Services account of the customer for whom the connection will be provisioned.',
      }),
    ]),
    interconnectId: Type.Intersect([
      InterconnectIdSchema,
      Type.Any({
        description: 'The ID of the interconnect on which the connection will be provisioned.',
      }),
    ]),
    vlan: Type.Intersect([
      VLANSchema,
      Type.Any({ description: 'The dedicated VLAN provisioned to the connection.' }),
    ]),
  },
  { ref: 'AllocateConnectionOnInterconnectRequest' },
)

export type AllocateConnectionOnInterconnectRequest = Static<
  typeof AllocateConnectionOnInterconnectRequestSchema
>

export const AllocateHostedConnectionRequestSchema = Type.Object(
  {
    connectionId: Type.Intersect([
      ConnectionIdSchema,
      Type.Any({ description: 'The ID of the interconnect or LAG.' }),
    ]),
    ownerAccount: Type.Intersect([
      OwnerAccountSchema,
      Type.Any({
        description:
          'The ID of the Amazon Web Services account ID of the customer for the connection.',
      }),
    ]),
    bandwidth: Type.Intersect([
      BandwidthSchema,
      Type.Any({
        description:
          'The bandwidth of the connection. The possible values are 50Mbps, 100Mbps, 200Mbps, 300Mbps, 400Mbps, 500Mbps, 1Gbps, 2Gbps, 5Gbps, and 10Gbps. Note that only those Direct Connect Partners who have met specific requirements are allowed to create a 1Gbps, 2Gbps, 5Gbps or 10Gbps hosted connection. ',
      }),
    ]),
    connectionName: Type.Intersect([
      ConnectionNameSchema,
      Type.Any({ description: 'The name of the hosted connection.' }),
    ]),
    vlan: Type.Intersect([
      VLANSchema,
      Type.Any({ description: 'The dedicated VLAN provisioned to the hosted connection.' }),
    ]),
    tags: Type.Optional(
      Type.Intersect([
        TagListSchema,
        Type.Any({ description: 'The tags associated with the connection.' }),
      ]),
    ),
  },
  { ref: 'AllocateHostedConnectionRequest' },
)

export type AllocateHostedConnectionRequest = Static<typeof AllocateHostedConnectionRequestSchema>

export const DuplicateTagKeysExceptionSchema = Type.Any({ ref: 'DuplicateTagKeysException' })

export type DuplicateTagKeysException = Static<typeof DuplicateTagKeysExceptionSchema>

export const TooManyTagsExceptionSchema = Type.Any({ ref: 'TooManyTagsException' })

export type TooManyTagsException = Static<typeof TooManyTagsExceptionSchema>

export const VirtualInterfaceIdSchema = Type.String({ ref: 'VirtualInterfaceId' })

export type VirtualInterfaceId = Static<typeof VirtualInterfaceIdSchema>

export const VirtualInterfaceTypeSchema = Type.String({ ref: 'VirtualInterfaceType' })

export type VirtualInterfaceType = Static<typeof VirtualInterfaceTypeSchema>

export const VirtualInterfaceNameSchema = Type.String({ ref: 'VirtualInterfaceName' })

export type VirtualInterfaceName = Static<typeof VirtualInterfaceNameSchema>

export const ASNSchema = Type.Integer({ ref: 'ASN' })

export type ASN = Static<typeof ASNSchema>

export const LongAsnSchema = Type.Integer({ ref: 'LongAsn' })

export type LongAsn = Static<typeof LongAsnSchema>

export const BGPAuthKeySchema = Type.String({ ref: 'BGPAuthKey' })

export type BGPAuthKey = Static<typeof BGPAuthKeySchema>

export const AmazonAddressSchema = Type.String({ ref: 'AmazonAddress' })

export type AmazonAddress = Static<typeof AmazonAddressSchema>

export const CustomerAddressSchema = Type.String({ ref: 'CustomerAddress' })

export type CustomerAddress = Static<typeof CustomerAddressSchema>

export const AddressFamilySchema = Type.Union([Type.Literal('ipv4'), Type.Literal('ipv6')], {
  ref: 'AddressFamily',
})

export type AddressFamily = Static<typeof AddressFamilySchema>

export const VirtualInterfaceStateSchema = Type.Union(
  [
    Type.Literal('confirming'),
    Type.Literal('verifying'),
    Type.Literal('pending'),
    Type.Literal('available'),
    Type.Literal('down'),
    Type.Literal('deleting'),
    Type.Literal('deleted'),
    Type.Literal('rejected'),
    Type.Literal('unknown'),
  ],
  { ref: 'VirtualInterfaceState' },
)

export type VirtualInterfaceState = Static<typeof VirtualInterfaceStateSchema>

export const RouterConfigSchema = Type.String({ ref: 'RouterConfig' })

export type RouterConfig = Static<typeof RouterConfigSchema>

export const MTUSchema = Type.Integer({ ref: 'MTU' })

export type MTU = Static<typeof MTUSchema>

export const BGPPeerIdSchema = Type.String({ ref: 'BGPPeerId' })

export type BGPPeerId = Static<typeof BGPPeerIdSchema>

export const BGPPeerStateSchema = Type.Union(
  [
    Type.Literal('verifying'),
    Type.Literal('pending'),
    Type.Literal('available'),
    Type.Literal('deleting'),
    Type.Literal('deleted'),
  ],
  { ref: 'BGPPeerState' },
)

export type BGPPeerState = Static<typeof BGPPeerStateSchema>

export const BGPStatusSchema = Type.Union(
  [Type.Literal('up'), Type.Literal('down'), Type.Literal('unknown')],
  { ref: 'BGPStatus' },
)

export type BGPStatus = Static<typeof BGPStatusSchema>

export const BGPPeerSchema = Type.Object(
  {
    bgpPeerId: Type.Optional(
      Type.Intersect([BGPPeerIdSchema, Type.Any({ description: 'The ID of the BGP peer.' })]),
    ),
    asn: Type.Optional(
      Type.Intersect([
        ASNSchema,
        Type.Any({
          description:
            'The autonomous system (AS) number for Border Gateway Protocol (BGP) configuration.',
        }),
      ]),
    ),
    authKey: Type.Optional(
      Type.Intersect([
        BGPAuthKeySchema,
        Type.Any({
          description:
            'The authentication key for BGP configuration. This string has a minimum length of 6 characters and and a maximun lenth of 80 characters.',
        }),
      ]),
    ),
    addressFamily: Type.Optional(
      Type.Intersect([
        AddressFamilySchema,
        Type.Any({ description: 'The address family for the BGP peer.' }),
      ]),
    ),
    amazonAddress: Type.Optional(
      Type.Intersect([
        AmazonAddressSchema,
        Type.Any({ description: 'The IP address assigned to the Amazon interface.' }),
      ]),
    ),
    customerAddress: Type.Optional(
      Type.Intersect([
        CustomerAddressSchema,
        Type.Any({ description: 'The IP address assigned to the customer interface.' }),
      ]),
    ),
    bgpPeerState: Type.Optional(
      Type.Intersect([
        BGPPeerStateSchema,
        Type.Any({
          description:
            '<p>The state of the BGP peer. The following are the possible values:</p> <ul> <li> <p> <code>verifying</code>: The BGP peering addresses or ASN require validation before the BGP peer can be created. This state applies only to public virtual interfaces.</p> </li> <li> <p> <code>pending</code>: The BGP peer is created, and remains in this state until it is ready to be established.</p> </li> <li> <p> <code>available</code>: The BGP peer is ready to be established.</p> </li> <li> <p> <code>deleting</code>: The BGP peer is being deleted.</p> </li> <li> <p> <code>deleted</code>: The BGP peer is deleted and cannot be established.</p> </li> </ul>',
        }),
      ]),
    ),
    bgpStatus: Type.Optional(
      Type.Intersect([
        BGPStatusSchema,
        Type.Any({
          description:
            '<p>The status of the BGP peer. The following are the possible values:</p> <ul> <li> <p> <code>up</code>: The BGP peer is established. This state does not indicate the state of the routing function. Ensure that you are receiving routes over the BGP session.</p> </li> <li> <p> <code>down</code>: The BGP peer is down.</p> </li> <li> <p> <code>unknown</code>: The BGP peer status is not available.</p> </li> </ul>',
        }),
      ]),
    ),
    awsDeviceV2: Type.Optional(
      Type.Intersect([
        AwsDeviceV2Schema,
        Type.Any({ description: 'The Direct Connect endpoint that terminates the BGP peer.' }),
      ]),
    ),
    awsLogicalDeviceId: Type.Optional(
      Type.Intersect([
        AwsLogicalDeviceIdSchema,
        Type.Any({
          description:
            'The Direct Connect endpoint that terminates the logical connection. This device might be different than the device that terminates the physical connection.',
        }),
      ]),
    ),
  },
  { ref: 'BGPPeer', description: 'Information about a BGP peer.' },
)

export type BGPPeer = Static<typeof BGPPeerSchema>

export const BGPPeerListSchema = Type.Array(BGPPeerSchema, { ref: 'BGPPeerList' })

export type BGPPeerList = Static<typeof BGPPeerListSchema>

export const SiteLinkEnabledSchema = Type.Boolean({ ref: 'SiteLinkEnabled' })

export type SiteLinkEnabled = Static<typeof SiteLinkEnabledSchema>

export const VirtualInterfaceSchema = Type.Object(
  {
    ownerAccount: Type.Optional(
      Type.Intersect([
        OwnerAccountSchema,
        Type.Any({
          description: 'The ID of the Amazon Web Services account that owns the virtual interface.',
        }),
      ]),
    ),
    virtualInterfaceId: Type.Optional(
      Type.Intersect([
        VirtualInterfaceIdSchema,
        Type.Any({ description: 'The ID of the virtual interface.' }),
      ]),
    ),
    location: Type.Optional(
      Type.Intersect([
        LocationCodeSchema,
        Type.Any({ description: 'The location of the connection.' }),
      ]),
    ),
    connectionId: Type.Optional(
      Type.Intersect([ConnectionIdSchema, Type.Any({ description: 'The ID of the connection.' })]),
    ),
    virtualInterfaceType: Type.Optional(
      Type.Intersect([
        VirtualInterfaceTypeSchema,
        Type.Any({
          description:
            'The type of virtual interface. The possible values are <code>private</code> and <code>public</code>.',
        }),
      ]),
    ),
    virtualInterfaceName: Type.Optional(
      Type.Intersect([
        VirtualInterfaceNameSchema,
        Type.Any({
          description:
            'The name of the virtual interface assigned by the customer network. The name has a maximum of 100 characters. The following are valid characters: a-z, 0-9 and a hyphen (-).',
        }),
      ]),
    ),
    vlan: Type.Optional(
      Type.Intersect([VLANSchema, Type.Any({ description: 'The ID of the VLAN.' })]),
    ),
    asn: Type.Optional(
      Type.Intersect([
        ASNSchema,
        Type.Any({
          description:
            '<p>The autonomous system (AS) number for Border Gateway Protocol (BGP) configuration.</p> <p>The valid values are 1-2147483647.</p>',
        }),
      ]),
    ),
    amazonSideAsn: Type.Optional(
      Type.Intersect([
        LongAsnSchema,
        Type.Any({
          description: 'The autonomous system number (ASN) for the Amazon side of the connection.',
        }),
      ]),
    ),
    authKey: Type.Optional(
      Type.Intersect([
        BGPAuthKeySchema,
        Type.Any({
          description:
            'The authentication key for BGP configuration. This string has a minimum length of 6 characters and and a maximun lenth of 80 characters.',
        }),
      ]),
    ),
    amazonAddress: Type.Optional(
      Type.Intersect([
        AmazonAddressSchema,
        Type.Any({ description: 'The IP address assigned to the Amazon interface.' }),
      ]),
    ),
    customerAddress: Type.Optional(
      Type.Intersect([
        CustomerAddressSchema,
        Type.Any({ description: 'The IP address assigned to the customer interface.' }),
      ]),
    ),
    addressFamily: Type.Optional(
      Type.Intersect([
        AddressFamilySchema,
        Type.Any({ description: 'The address family for the BGP peer.' }),
      ]),
    ),
    virtualInterfaceState: Type.Optional(
      Type.Intersect([
        VirtualInterfaceStateSchema,
        Type.Any({
          description:
            '<p>The state of the virtual interface. The following are the possible values:</p> <ul> <li> <p> <code>confirming</code>: The creation of the virtual interface is pending confirmation from the virtual interface owner. If the owner of the virtual interface is different from the owner of the connection on which it is provisioned, then the virtual interface will remain in this state until it is confirmed by the virtual interface owner.</p> </li> <li> <p> <code>verifying</code>: This state only applies to public virtual interfaces. Each public virtual interface needs validation before the virtual interface can be created.</p> </li> <li> <p> <code>pending</code>: A virtual interface is in this state from the time that it is created until the virtual interface is ready to forward traffic.</p> </li> <li> <p> <code>available</code>: A virtual interface that is able to forward traffic.</p> </li> <li> <p> <code>down</code>: A virtual interface that is BGP down.</p> </li> <li> <p> <code>deleting</code>: A virtual interface is in this state immediately after calling <a>DeleteVirtualInterface</a> until it can no longer forward traffic.</p> </li> <li> <p> <code>deleted</code>: A virtual interface that cannot forward traffic.</p> </li> <li> <p> <code>rejected</code>: The virtual interface owner has declined creation of the virtual interface. If a virtual interface in the <code>Confirming</code> state is deleted by the virtual interface owner, the virtual interface enters the <code>Rejected</code> state.</p> </li> <li> <p> <code>unknown</code>: The state of the virtual interface is not available.</p> </li> </ul>',
        }),
      ]),
    ),
    customerRouterConfig: Type.Optional(
      Type.Intersect([
        RouterConfigSchema,
        Type.Any({ description: 'The customer router configuration.' }),
      ]),
    ),
    mtu: Type.Optional(
      Type.Intersect([
        MTUSchema,
        Type.Any({
          description:
            'The maximum transmission unit (MTU), in bytes. The supported values are 1500 and 9001. The default value is 1500.',
        }),
      ]),
    ),
    jumboFrameCapable: Type.Optional(
      Type.Intersect([
        JumboFrameCapableSchema,
        Type.Any({ description: 'Indicates whether jumbo frames (9001 MTU) are supported.' }),
      ]),
    ),
    virtualGatewayId: Type.Optional(
      Type.Intersect([
        VirtualGatewayIdSchema,
        Type.Any({
          description:
            'The ID of the virtual private gateway. Applies only to private virtual interfaces.',
        }),
      ]),
    ),
    directConnectGatewayId: Type.Optional(
      Type.Intersect([
        DirectConnectGatewayIdSchema,
        Type.Any({ description: 'The ID of the Direct Connect gateway.' }),
      ]),
    ),
    routeFilterPrefixes: Type.Optional(
      Type.Intersect([
        RouteFilterPrefixListSchema,
        Type.Any({
          description:
            'The routes to be advertised to the Amazon Web Services network in this Region. Applies to public virtual interfaces.',
        }),
      ]),
    ),
    bgpPeers: Type.Optional(
      Type.Intersect([
        BGPPeerListSchema,
        Type.Any({ description: 'The BGP peers configured on this virtual interface.' }),
      ]),
    ),
    region: Type.Optional(
      Type.Intersect([
        RegionSchema,
        Type.Any({
          description: 'The Amazon Web Services Region where the virtual interface is located.',
        }),
      ]),
    ),
    awsDeviceV2: Type.Optional(
      Type.Intersect([
        AwsDeviceV2Schema,
        Type.Any({
          description: 'The Direct Connect endpoint that terminates the physical connection.',
        }),
      ]),
    ),
    awsLogicalDeviceId: Type.Optional(
      Type.Intersect([
        AwsLogicalDeviceIdSchema,
        Type.Any({
          description:
            'The Direct Connect endpoint that terminates the logical connection. This device might be different than the device that terminates the physical connection.',
        }),
      ]),
    ),
    tags: Type.Optional(
      Type.Intersect([
        TagListSchema,
        Type.Any({ description: 'The tags associated with the virtual interface.' }),
      ]),
    ),
    siteLinkEnabled: Type.Optional(
      Type.Intersect([
        SiteLinkEnabledSchema,
        Type.Any({ description: 'Indicates whether SiteLink is enabled.' }),
      ]),
    ),
  },
  { ref: 'VirtualInterface', description: 'Information about a virtual interface.' },
)

export type VirtualInterface = Static<typeof VirtualInterfaceSchema>

export const NewPrivateVirtualInterfaceAllocationSchema = Type.Object(
  {
    virtualInterfaceName: Type.Intersect([
      VirtualInterfaceNameSchema,
      Type.Any({
        description:
          'The name of the virtual interface assigned by the customer network. The name has a maximum of 100 characters. The following are valid characters: a-z, 0-9 and a hyphen (-).',
      }),
    ]),
    vlan: Type.Intersect([VLANSchema, Type.Any({ description: 'The ID of the VLAN.' })]),
    asn: Type.Intersect([
      ASNSchema,
      Type.Any({
        description:
          '<p>The autonomous system (AS) number for Border Gateway Protocol (BGP) configuration.</p> <p>The valid values are 1-2147483647.</p>',
      }),
    ]),
    mtu: Type.Optional(
      Type.Intersect([
        MTUSchema,
        Type.Any({
          description:
            'The maximum transmission unit (MTU), in bytes. The supported values are 1500 and 9001. The default value is 1500.',
        }),
      ]),
    ),
    authKey: Type.Optional(
      Type.Intersect([
        BGPAuthKeySchema,
        Type.Any({
          description:
            'The authentication key for BGP configuration. This string has a minimum length of 6 characters and and a maximun lenth of 80 characters.',
        }),
      ]),
    ),
    amazonAddress: Type.Optional(
      Type.Intersect([
        AmazonAddressSchema,
        Type.Any({ description: 'The IP address assigned to the Amazon interface.' }),
      ]),
    ),
    addressFamily: Type.Optional(
      Type.Intersect([
        AddressFamilySchema,
        Type.Any({ description: 'The address family for the BGP peer.' }),
      ]),
    ),
    customerAddress: Type.Optional(
      Type.Intersect([
        CustomerAddressSchema,
        Type.Any({ description: 'The IP address assigned to the customer interface.' }),
      ]),
    ),
    tags: Type.Optional(
      Type.Intersect([
        TagListSchema,
        Type.Any({ description: 'The tags associated with the private virtual interface.' }),
      ]),
    ),
  },
  {
    ref: 'NewPrivateVirtualInterfaceAllocation',
    description: 'Information about a private virtual interface to be provisioned on a connection.',
  },
)

export type NewPrivateVirtualInterfaceAllocation = Static<
  typeof NewPrivateVirtualInterfaceAllocationSchema
>

export const AllocatePrivateVirtualInterfaceRequestSchema = Type.Object(
  {
    connectionId: Type.Intersect([
      ConnectionIdSchema,
      Type.Any({
        description:
          'The ID of the connection on which the private virtual interface is provisioned.',
      }),
    ]),
    ownerAccount: Type.Intersect([
      OwnerAccountSchema,
      Type.Any({
        description:
          'The ID of the Amazon Web Services account that owns the virtual private interface.',
      }),
    ]),
    newPrivateVirtualInterfaceAllocation: Type.Intersect([
      NewPrivateVirtualInterfaceAllocationSchema,
      Type.Any({ description: 'Information about the private virtual interface.' }),
    ]),
  },
  { ref: 'AllocatePrivateVirtualInterfaceRequest' },
)

export type AllocatePrivateVirtualInterfaceRequest = Static<
  typeof AllocatePrivateVirtualInterfaceRequestSchema
>

export const NewPublicVirtualInterfaceAllocationSchema = Type.Object(
  {
    virtualInterfaceName: Type.Intersect([
      VirtualInterfaceNameSchema,
      Type.Any({
        description:
          'The name of the virtual interface assigned by the customer network. The name has a maximum of 100 characters. The following are valid characters: a-z, 0-9 and a hyphen (-).',
      }),
    ]),
    vlan: Type.Intersect([VLANSchema, Type.Any({ description: 'The ID of the VLAN.' })]),
    asn: Type.Intersect([
      ASNSchema,
      Type.Any({
        description:
          '<p>The autonomous system (AS) number for Border Gateway Protocol (BGP) configuration.</p> <p>The valid values are 1-2147483647.</p>',
      }),
    ]),
    authKey: Type.Optional(
      Type.Intersect([
        BGPAuthKeySchema,
        Type.Any({
          description:
            'The authentication key for BGP configuration. This string has a minimum length of 6 characters and and a maximun lenth of 80 characters.',
        }),
      ]),
    ),
    amazonAddress: Type.Optional(
      Type.Intersect([
        AmazonAddressSchema,
        Type.Any({ description: 'The IP address assigned to the Amazon interface.' }),
      ]),
    ),
    customerAddress: Type.Optional(
      Type.Intersect([
        CustomerAddressSchema,
        Type.Any({ description: 'The IP address assigned to the customer interface.' }),
      ]),
    ),
    addressFamily: Type.Optional(
      Type.Intersect([
        AddressFamilySchema,
        Type.Any({ description: 'The address family for the BGP peer.' }),
      ]),
    ),
    routeFilterPrefixes: Type.Optional(
      Type.Intersect([
        RouteFilterPrefixListSchema,
        Type.Any({
          description:
            'The routes to be advertised to the Amazon Web Services network in this Region. Applies to public virtual interfaces.',
        }),
      ]),
    ),
    tags: Type.Optional(
      Type.Intersect([
        TagListSchema,
        Type.Any({ description: 'The tags associated with the public virtual interface.' }),
      ]),
    ),
  },
  {
    ref: 'NewPublicVirtualInterfaceAllocation',
    description: 'Information about a public virtual interface to be provisioned on a connection.',
  },
)

export type NewPublicVirtualInterfaceAllocation = Static<
  typeof NewPublicVirtualInterfaceAllocationSchema
>

export const AllocatePublicVirtualInterfaceRequestSchema = Type.Object(
  {
    connectionId: Type.Intersect([
      ConnectionIdSchema,
      Type.Any({
        description:
          'The ID of the connection on which the public virtual interface is provisioned.',
      }),
    ]),
    ownerAccount: Type.Intersect([
      OwnerAccountSchema,
      Type.Any({
        description:
          'The ID of the Amazon Web Services account that owns the public virtual interface.',
      }),
    ]),
    newPublicVirtualInterfaceAllocation: Type.Intersect([
      NewPublicVirtualInterfaceAllocationSchema,
      Type.Any({ description: 'Information about the public virtual interface.' }),
    ]),
  },
  { ref: 'AllocatePublicVirtualInterfaceRequest' },
)

export type AllocatePublicVirtualInterfaceRequest = Static<
  typeof AllocatePublicVirtualInterfaceRequestSchema
>

export const AllocateTransitVirtualInterfaceResultSchema = Type.Object(
  { virtualInterface: Type.Optional(VirtualInterfaceSchema) },
  { ref: 'AllocateTransitVirtualInterfaceResult' },
)

export type AllocateTransitVirtualInterfaceResult = Static<
  typeof AllocateTransitVirtualInterfaceResultSchema
>

export const NewTransitVirtualInterfaceAllocationSchema = Type.Object(
  {
    virtualInterfaceName: Type.Optional(
      Type.Intersect([
        VirtualInterfaceNameSchema,
        Type.Any({
          description:
            'The name of the virtual interface assigned by the customer network. The name has a maximum of 100 characters. The following are valid characters: a-z, 0-9 and a hyphen (-).',
        }),
      ]),
    ),
    vlan: Type.Optional(
      Type.Intersect([VLANSchema, Type.Any({ description: 'The ID of the VLAN.' })]),
    ),
    asn: Type.Optional(
      Type.Intersect([
        ASNSchema,
        Type.Any({
          description:
            '<p>The autonomous system (AS) number for Border Gateway Protocol (BGP) configuration.</p> <p>The valid values are 1-2147483647.</p>',
        }),
      ]),
    ),
    mtu: Type.Optional(
      Type.Intersect([
        MTUSchema,
        Type.Any({
          description:
            'The maximum transmission unit (MTU), in bytes. The supported values are 1500 and 9001. The default value is 1500. ',
        }),
      ]),
    ),
    authKey: Type.Optional(
      Type.Intersect([
        BGPAuthKeySchema,
        Type.Any({
          description:
            'The authentication key for BGP configuration. This string has a minimum length of 6 characters and and a maximun lenth of 80 characters.',
        }),
      ]),
    ),
    amazonAddress: Type.Optional(
      Type.Intersect([
        AmazonAddressSchema,
        Type.Any({ description: 'The IP address assigned to the Amazon interface.' }),
      ]),
    ),
    customerAddress: Type.Optional(
      Type.Intersect([
        CustomerAddressSchema,
        Type.Any({ description: 'The IP address assigned to the customer interface.' }),
      ]),
    ),
    addressFamily: Type.Optional(
      Type.Intersect([
        AddressFamilySchema,
        Type.Any({ description: 'The address family for the BGP peer.' }),
      ]),
    ),
    tags: Type.Optional(
      Type.Intersect([
        TagListSchema,
        Type.Any({ description: 'The tags associated with the transitive virtual interface.' }),
      ]),
    ),
  },
  {
    ref: 'NewTransitVirtualInterfaceAllocation',
    description: 'Information about a transit virtual interface to be provisioned on a connection.',
  },
)

export type NewTransitVirtualInterfaceAllocation = Static<
  typeof NewTransitVirtualInterfaceAllocationSchema
>

export const AllocateTransitVirtualInterfaceRequestSchema = Type.Object(
  {
    connectionId: Type.Intersect([
      ConnectionIdSchema,
      Type.Any({
        description:
          'The ID of the connection on which the transit virtual interface is provisioned.',
      }),
    ]),
    ownerAccount: Type.Intersect([
      OwnerAccountSchema,
      Type.Any({
        description:
          'The ID of the Amazon Web Services account that owns the transit virtual interface.',
      }),
    ]),
    newTransitVirtualInterfaceAllocation: Type.Intersect([
      NewTransitVirtualInterfaceAllocationSchema,
      Type.Any({ description: 'Information about the transit virtual interface.' }),
    ]),
  },
  { ref: 'AllocateTransitVirtualInterfaceRequest' },
)

export type AllocateTransitVirtualInterfaceRequest = Static<
  typeof AllocateTransitVirtualInterfaceRequestSchema
>

export const AssociateConnectionWithLagRequestSchema = Type.Object(
  {
    connectionId: Type.Intersect([
      ConnectionIdSchema,
      Type.Any({ description: 'The ID of the connection.' }),
    ]),
    lagId: Type.Intersect([
      LagIdSchema,
      Type.Any({ description: 'The ID of the LAG with which to associate the connection.' }),
    ]),
  },
  { ref: 'AssociateConnectionWithLagRequest' },
)

export type AssociateConnectionWithLagRequest = Static<
  typeof AssociateConnectionWithLagRequestSchema
>

export const AssociateHostedConnectionRequestSchema = Type.Object(
  {
    connectionId: Type.Intersect([
      ConnectionIdSchema,
      Type.Any({ description: 'The ID of the hosted connection.' }),
    ]),
    parentConnectionId: Type.Intersect([
      ConnectionIdSchema,
      Type.Any({ description: 'The ID of the interconnect or the LAG.' }),
    ]),
  },
  { ref: 'AssociateHostedConnectionRequest' },
)

export type AssociateHostedConnectionRequest = Static<typeof AssociateHostedConnectionRequestSchema>

export const AssociateMacSecKeyResponseSchema = Type.Object(
  {
    connectionId: Type.Optional(
      Type.Intersect([
        ConnectionIdSchema,
        Type.Any({
          description:
            'The ID of the dedicated connection (dxcon-xxxx), or the ID of the LAG (dxlag-xxxx).',
        }),
      ]),
    ),
    macSecKeys: Type.Optional(
      Type.Intersect([
        MacSecKeyListSchema,
        Type.Any({
          description:
            'The MAC Security (MACsec) security keys associated with the dedicated connection.',
        }),
      ]),
    ),
  },
  { ref: 'AssociateMacSecKeyResponse' },
)

export type AssociateMacSecKeyResponse = Static<typeof AssociateMacSecKeyResponseSchema>

export const CakSchema = Type.String({ ref: 'Cak' })

export type Cak = Static<typeof CakSchema>

export const AssociateMacSecKeyRequestSchema = Type.Object(
  {
    connectionId: Type.Intersect([
      ConnectionIdSchema,
      Type.Any({
        description:
          '<p>The ID of the dedicated connection (dxcon-xxxx), or the ID of the LAG (dxlag-xxxx).</p> <p>You can use <a>DescribeConnections</a> or <a>DescribeLags</a> to retrieve connection ID.</p>',
      }),
    ]),
    secretARN: Type.Optional(
      Type.Intersect([
        SecretARNSchema,
        Type.Any({
          description:
            '<p>The Amazon Resource Name (ARN) of the MAC Security (MACsec) secret key to associate with the dedicated connection.</p> <p>You can use <a>DescribeConnections</a> or <a>DescribeLags</a> to retrieve the MAC Security (MACsec) secret key.</p> <p>If you use this request parameter, you do not use the <code>ckn</code> and <code>cak</code> request parameters.</p>',
        }),
      ]),
    ),
    ckn: Type.Optional(
      Type.Intersect([
        CknSchema,
        Type.Any({
          description:
            '<p>The MAC Security (MACsec) CKN to associate with the dedicated connection.</p> <p>You can create the CKN/CAK pair using an industry standard tool.</p> <p> The valid values are 64 hexadecimal characters (0-9, A-E).</p> <p>If you use this request parameter, you must use the <code>cak</code> request parameter and not use the <code>secretARN</code> request parameter.</p>',
        }),
      ]),
    ),
    cak: Type.Optional(
      Type.Intersect([
        CakSchema,
        Type.Any({
          description:
            '<p>The MAC Security (MACsec) CAK to associate with the dedicated connection.</p> <p>You can create the CKN/CAK pair using an industry standard tool.</p> <p> The valid values are 64 hexadecimal characters (0-9, A-E).</p> <p>If you use this request parameter, you must use the <code>ckn</code> request parameter and not use the <code>secretARN</code> request parameter.</p>',
        }),
      ]),
    ),
  },
  { ref: 'AssociateMacSecKeyRequest' },
)

export type AssociateMacSecKeyRequest = Static<typeof AssociateMacSecKeyRequestSchema>

export const AssociateVirtualInterfaceRequestSchema = Type.Object(
  {
    virtualInterfaceId: Type.Intersect([
      VirtualInterfaceIdSchema,
      Type.Any({ description: 'The ID of the virtual interface.' }),
    ]),
    connectionId: Type.Intersect([
      ConnectionIdSchema,
      Type.Any({ description: 'The ID of the LAG or connection.' }),
    ]),
  },
  { ref: 'AssociateVirtualInterfaceRequest' },
)

export type AssociateVirtualInterfaceRequest = Static<typeof AssociateVirtualInterfaceRequestSchema>

export const ConfirmConnectionResponseSchema = Type.Object(
  {
    connectionState: Type.Optional(
      Type.Intersect([
        ConnectionStateSchema,
        Type.Any({
          description:
            '<p>The state of the connection. The following are the possible values:</p> <ul> <li> <p> <code>ordering</code>: The initial state of a hosted connection provisioned on an interconnect. The connection stays in the ordering state until the owner of the hosted connection confirms or declines the connection order.</p> </li> <li> <p> <code>requested</code>: The initial state of a standard connection. The connection stays in the requested state until the Letter of Authorization (LOA) is sent to the customer.</p> </li> <li> <p> <code>pending</code>: The connection has been approved and is being initialized.</p> </li> <li> <p> <code>available</code>: The network link is up and the connection is ready for use.</p> </li> <li> <p> <code>down</code>: The network link is down.</p> </li> <li> <p> <code>deleting</code>: The connection is being deleted.</p> </li> <li> <p> <code>deleted</code>: The connection has been deleted.</p> </li> <li> <p> <code>rejected</code>: A hosted connection in the <code>ordering</code> state enters the <code>rejected</code> state if it is deleted by the customer.</p> </li> <li> <p> <code>unknown</code>: The state of the connection is not available.</p> </li> </ul>',
        }),
      ]),
    ),
  },
  { ref: 'ConfirmConnectionResponse' },
)

export type ConfirmConnectionResponse = Static<typeof ConfirmConnectionResponseSchema>

export const ConfirmConnectionRequestSchema = Type.Object(
  {
    connectionId: Type.Intersect([
      ConnectionIdSchema,
      Type.Any({ description: 'The ID of the hosted connection.' }),
    ]),
  },
  { ref: 'ConfirmConnectionRequest' },
)

export type ConfirmConnectionRequest = Static<typeof ConfirmConnectionRequestSchema>

export const StatusSchema = Type.String({ ref: 'Status', maxLength: 30 })

export type Status = Static<typeof StatusSchema>

export const ConfirmCustomerAgreementResponseSchema = Type.Object(
  {
    status: Type.Optional(
      Type.Intersect([
        StatusSchema,
        Type.Any({
          description:
            ' The status of the customer agreement when the connection was created. This will be either <code>signed</code> or <code>unsigned</code>. ',
        }),
      ]),
    ),
  },
  { ref: 'ConfirmCustomerAgreementResponse' },
)

export type ConfirmCustomerAgreementResponse = Static<typeof ConfirmCustomerAgreementResponseSchema>

export const AgreementNameSchema = Type.String({ ref: 'AgreementName', maxLength: 100 })

export type AgreementName = Static<typeof AgreementNameSchema>

export const ConfirmCustomerAgreementRequestSchema = Type.Object(
  {
    agreementName: Type.Optional(
      Type.Intersect([
        AgreementNameSchema,
        Type.Any({ description: ' The name of the customer agreement. ' }),
      ]),
    ),
  },
  { ref: 'ConfirmCustomerAgreementRequest' },
)

export type ConfirmCustomerAgreementRequest = Static<typeof ConfirmCustomerAgreementRequestSchema>

export const ConfirmPrivateVirtualInterfaceResponseSchema = Type.Object(
  {
    virtualInterfaceState: Type.Optional(
      Type.Intersect([
        VirtualInterfaceStateSchema,
        Type.Any({
          description:
            '<p>The state of the virtual interface. The following are the possible values:</p> <ul> <li> <p> <code>confirming</code>: The creation of the virtual interface is pending confirmation from the virtual interface owner. If the owner of the virtual interface is different from the owner of the connection on which it is provisioned, then the virtual interface will remain in this state until it is confirmed by the virtual interface owner.</p> </li> <li> <p> <code>verifying</code>: This state only applies to public virtual interfaces. Each public virtual interface needs validation before the virtual interface can be created.</p> </li> <li> <p> <code>pending</code>: A virtual interface is in this state from the time that it is created until the virtual interface is ready to forward traffic.</p> </li> <li> <p> <code>available</code>: A virtual interface that is able to forward traffic.</p> </li> <li> <p> <code>down</code>: A virtual interface that is BGP down.</p> </li> <li> <p> <code>deleting</code>: A virtual interface is in this state immediately after calling <a>DeleteVirtualInterface</a> until it can no longer forward traffic.</p> </li> <li> <p> <code>deleted</code>: A virtual interface that cannot forward traffic.</p> </li> <li> <p> <code>rejected</code>: The virtual interface owner has declined creation of the virtual interface. If a virtual interface in the <code>Confirming</code> state is deleted by the virtual interface owner, the virtual interface enters the <code>Rejected</code> state.</p> </li> <li> <p> <code>unknown</code>: The state of the virtual interface is not available.</p> </li> </ul>',
        }),
      ]),
    ),
  },
  { ref: 'ConfirmPrivateVirtualInterfaceResponse' },
)

export type ConfirmPrivateVirtualInterfaceResponse = Static<
  typeof ConfirmPrivateVirtualInterfaceResponseSchema
>

export const ConfirmPrivateVirtualInterfaceRequestSchema = Type.Object(
  {
    virtualInterfaceId: Type.Intersect([
      VirtualInterfaceIdSchema,
      Type.Any({ description: 'The ID of the virtual interface.' }),
    ]),
    virtualGatewayId: Type.Optional(
      Type.Intersect([
        VirtualGatewayIdSchema,
        Type.Any({ description: 'The ID of the virtual private gateway.' }),
      ]),
    ),
    directConnectGatewayId: Type.Optional(
      Type.Intersect([
        DirectConnectGatewayIdSchema,
        Type.Any({ description: 'The ID of the Direct Connect gateway.' }),
      ]),
    ),
  },
  { ref: 'ConfirmPrivateVirtualInterfaceRequest' },
)

export type ConfirmPrivateVirtualInterfaceRequest = Static<
  typeof ConfirmPrivateVirtualInterfaceRequestSchema
>

export const ConfirmPublicVirtualInterfaceResponseSchema = Type.Object(
  {
    virtualInterfaceState: Type.Optional(
      Type.Intersect([
        VirtualInterfaceStateSchema,
        Type.Any({
          description:
            '<p>The state of the virtual interface. The following are the possible values:</p> <ul> <li> <p> <code>confirming</code>: The creation of the virtual interface is pending confirmation from the virtual interface owner. If the owner of the virtual interface is different from the owner of the connection on which it is provisioned, then the virtual interface will remain in this state until it is confirmed by the virtual interface owner.</p> </li> <li> <p> <code>verifying</code>: This state only applies to public virtual interfaces. Each public virtual interface needs validation before the virtual interface can be created.</p> </li> <li> <p> <code>pending</code>: A virtual interface is in this state from the time that it is created until the virtual interface is ready to forward traffic.</p> </li> <li> <p> <code>available</code>: A virtual interface that is able to forward traffic.</p> </li> <li> <p> <code>down</code>: A virtual interface that is BGP down.</p> </li> <li> <p> <code>deleting</code>: A virtual interface is in this state immediately after calling <a>DeleteVirtualInterface</a> until it can no longer forward traffic.</p> </li> <li> <p> <code>deleted</code>: A virtual interface that cannot forward traffic.</p> </li> <li> <p> <code>rejected</code>: The virtual interface owner has declined creation of the virtual interface. If a virtual interface in the <code>Confirming</code> state is deleted by the virtual interface owner, the virtual interface enters the <code>Rejected</code> state.</p> </li> <li> <p> <code>unknown</code>: The state of the virtual interface is not available.</p> </li> </ul>',
        }),
      ]),
    ),
  },
  { ref: 'ConfirmPublicVirtualInterfaceResponse' },
)

export type ConfirmPublicVirtualInterfaceResponse = Static<
  typeof ConfirmPublicVirtualInterfaceResponseSchema
>

export const ConfirmPublicVirtualInterfaceRequestSchema = Type.Object(
  {
    virtualInterfaceId: Type.Intersect([
      VirtualInterfaceIdSchema,
      Type.Any({ description: 'The ID of the virtual interface.' }),
    ]),
  },
  { ref: 'ConfirmPublicVirtualInterfaceRequest' },
)

export type ConfirmPublicVirtualInterfaceRequest = Static<
  typeof ConfirmPublicVirtualInterfaceRequestSchema
>

export const ConfirmTransitVirtualInterfaceResponseSchema = Type.Object(
  {
    virtualInterfaceState: Type.Optional(
      Type.Intersect([
        VirtualInterfaceStateSchema,
        Type.Any({
          description:
            '<p>The state of the virtual interface. The following are the possible values:</p> <ul> <li> <p> <code>confirming</code>: The creation of the virtual interface is pending confirmation from the virtual interface owner. If the owner of the virtual interface is different from the owner of the connection on which it is provisioned, then the virtual interface will remain in this state until it is confirmed by the virtual interface owner.</p> </li> <li> <p> <code>verifying</code>: This state only applies to public virtual interfaces. Each public virtual interface needs validation before the virtual interface can be created.</p> </li> <li> <p> <code>pending</code>: A virtual interface is in this state from the time that it is created until the virtual interface is ready to forward traffic.</p> </li> <li> <p> <code>available</code>: A virtual interface that is able to forward traffic.</p> </li> <li> <p> <code>down</code>: A virtual interface that is BGP down.</p> </li> <li> <p> <code>deleting</code>: A virtual interface is in this state immediately after calling <a>DeleteVirtualInterface</a> until it can no longer forward traffic.</p> </li> <li> <p> <code>deleted</code>: A virtual interface that cannot forward traffic.</p> </li> <li> <p> <code>rejected</code>: The virtual interface owner has declined creation of the virtual interface. If a virtual interface in the <code>Confirming</code> state is deleted by the virtual interface owner, the virtual interface enters the <code>Rejected</code> state.</p> </li> <li> <p> <code>unknown</code>: The state of the virtual interface is not available.</p> </li> </ul>',
        }),
      ]),
    ),
  },
  { ref: 'ConfirmTransitVirtualInterfaceResponse' },
)

export type ConfirmTransitVirtualInterfaceResponse = Static<
  typeof ConfirmTransitVirtualInterfaceResponseSchema
>

export const ConfirmTransitVirtualInterfaceRequestSchema = Type.Object(
  {
    virtualInterfaceId: Type.Intersect([
      VirtualInterfaceIdSchema,
      Type.Any({ description: 'The ID of the virtual interface.' }),
    ]),
    directConnectGatewayId: Type.Intersect([
      DirectConnectGatewayIdSchema,
      Type.Any({ description: 'The ID of the Direct Connect gateway.' }),
    ]),
  },
  { ref: 'ConfirmTransitVirtualInterfaceRequest' },
)

export type ConfirmTransitVirtualInterfaceRequest = Static<
  typeof ConfirmTransitVirtualInterfaceRequestSchema
>

export const CreateBGPPeerResponseSchema = Type.Object(
  {
    virtualInterface: Type.Optional(
      Type.Intersect([VirtualInterfaceSchema, Type.Any({ description: 'The virtual interface.' })]),
    ),
  },
  { ref: 'CreateBGPPeerResponse' },
)

export type CreateBGPPeerResponse = Static<typeof CreateBGPPeerResponseSchema>

export const NewBGPPeerSchema = Type.Object(
  {
    asn: Type.Optional(
      Type.Intersect([
        ASNSchema,
        Type.Any({
          description:
            'The autonomous system (AS) number for Border Gateway Protocol (BGP) configuration.',
        }),
      ]),
    ),
    authKey: Type.Optional(
      Type.Intersect([
        BGPAuthKeySchema,
        Type.Any({
          description:
            'The authentication key for BGP configuration. This string has a minimum length of 6 characters and and a maximun lenth of 80 characters.',
        }),
      ]),
    ),
    addressFamily: Type.Optional(
      Type.Intersect([
        AddressFamilySchema,
        Type.Any({ description: 'The address family for the BGP peer.' }),
      ]),
    ),
    amazonAddress: Type.Optional(
      Type.Intersect([
        AmazonAddressSchema,
        Type.Any({ description: 'The IP address assigned to the Amazon interface.' }),
      ]),
    ),
    customerAddress: Type.Optional(
      Type.Intersect([
        CustomerAddressSchema,
        Type.Any({ description: 'The IP address assigned to the customer interface.' }),
      ]),
    ),
  },
  { ref: 'NewBGPPeer', description: 'Information about a new BGP peer.' },
)

export type NewBGPPeer = Static<typeof NewBGPPeerSchema>

export const CreateBGPPeerRequestSchema = Type.Object(
  {
    virtualInterfaceId: Type.Optional(
      Type.Intersect([
        VirtualInterfaceIdSchema,
        Type.Any({ description: 'The ID of the virtual interface.' }),
      ]),
    ),
    newBGPPeer: Type.Optional(
      Type.Intersect([
        NewBGPPeerSchema,
        Type.Any({ description: 'Information about the BGP peer.' }),
      ]),
    ),
  },
  { ref: 'CreateBGPPeerRequest' },
)

export type CreateBGPPeerRequest = Static<typeof CreateBGPPeerRequestSchema>

export const RequestMACSecSchema = Type.Boolean({ ref: 'RequestMACSec' })

export type RequestMACSec = Static<typeof RequestMACSecSchema>

export const CreateConnectionRequestSchema = Type.Object(
  {
    location: Type.Intersect([
      LocationCodeSchema,
      Type.Any({ description: 'The location of the connection.' }),
    ]),
    bandwidth: Type.Intersect([
      BandwidthSchema,
      Type.Any({ description: 'The bandwidth of the connection.' }),
    ]),
    connectionName: Type.Intersect([
      ConnectionNameSchema,
      Type.Any({ description: 'The name of the connection.' }),
    ]),
    lagId: Type.Optional(
      Type.Intersect([LagIdSchema, Type.Any({ description: 'The ID of the LAG.' })]),
    ),
    tags: Type.Optional(
      Type.Intersect([
        TagListSchema,
        Type.Any({ description: 'The tags to associate with the lag.' }),
      ]),
    ),
    providerName: Type.Optional(
      Type.Intersect([
        ProviderNameSchema,
        Type.Any({
          description: 'The name of the service provider associated with the requested connection.',
        }),
      ]),
    ),
    requestMACSec: Type.Optional(
      Type.Intersect([
        RequestMACSecSchema,
        Type.Any({
          description:
            '<p>Indicates whether you want the connection to support MAC Security (MACsec).</p> <p>MAC Security (MACsec) is only available on dedicated connections. For information about MAC Security (MACsec) prerequisties, see <a href="https://docs.aws.amazon.com/directconnect/latest/UserGuide/direct-connect-mac-sec-getting-started.html#mac-sec-prerequisites">MACsec prerequisties</a> in the <i>Direct Connect User Guide</i>.</p>',
        }),
      ]),
    ),
  },
  { ref: 'CreateConnectionRequest' },
)

export type CreateConnectionRequest = Static<typeof CreateConnectionRequestSchema>

export const DirectConnectGatewayNameSchema = Type.String({ ref: 'DirectConnectGatewayName' })

export type DirectConnectGatewayName = Static<typeof DirectConnectGatewayNameSchema>

export const DirectConnectGatewayStateSchema = Type.Union(
  [
    Type.Literal('pending'),
    Type.Literal('available'),
    Type.Literal('deleting'),
    Type.Literal('deleted'),
  ],
  { ref: 'DirectConnectGatewayState' },
)

export type DirectConnectGatewayState = Static<typeof DirectConnectGatewayStateSchema>

export const DirectConnectGatewaySchema = Type.Object(
  {
    directConnectGatewayId: Type.Optional(
      Type.Intersect([
        DirectConnectGatewayIdSchema,
        Type.Any({ description: 'The ID of the Direct Connect gateway.' }),
      ]),
    ),
    directConnectGatewayName: Type.Optional(
      Type.Intersect([
        DirectConnectGatewayNameSchema,
        Type.Any({ description: 'The name of the Direct Connect gateway.' }),
      ]),
    ),
    amazonSideAsn: Type.Optional(
      Type.Intersect([
        LongAsnSchema,
        Type.Any({
          description: 'The autonomous system number (ASN) for the Amazon side of the connection.',
        }),
      ]),
    ),
    ownerAccount: Type.Optional(
      Type.Intersect([
        OwnerAccountSchema,
        Type.Any({
          description:
            'The ID of the Amazon Web Services account that owns the Direct Connect gateway.',
        }),
      ]),
    ),
    directConnectGatewayState: Type.Optional(
      Type.Intersect([
        DirectConnectGatewayStateSchema,
        Type.Any({
          description:
            '<p>The state of the Direct Connect gateway. The following are the possible values:</p> <ul> <li> <p> <code>pending</code>: The initial state after calling <a>CreateDirectConnectGateway</a>.</p> </li> <li> <p> <code>available</code>: The Direct Connect gateway is ready for use.</p> </li> <li> <p> <code>deleting</code>: The initial state after calling <a>DeleteDirectConnectGateway</a>.</p> </li> <li> <p> <code>deleted</code>: The Direct Connect gateway is deleted and cannot pass traffic.</p> </li> </ul>',
        }),
      ]),
    ),
    stateChangeError: Type.Optional(
      Type.Intersect([
        StateChangeErrorSchema,
        Type.Any({ description: 'The error message if the state of an object failed to advance.' }),
      ]),
    ),
  },
  {
    ref: 'DirectConnectGateway',
    description:
      'Information about a Direct Connect gateway, which enables you to connect virtual interfaces and virtual private gateway or transit gateways.',
  },
)

export type DirectConnectGateway = Static<typeof DirectConnectGatewaySchema>

export const CreateDirectConnectGatewayResultSchema = Type.Object(
  {
    directConnectGateway: Type.Optional(
      Type.Intersect([
        DirectConnectGatewaySchema,
        Type.Any({ description: 'The Direct Connect gateway.' }),
      ]),
    ),
  },
  { ref: 'CreateDirectConnectGatewayResult' },
)

export type CreateDirectConnectGatewayResult = Static<typeof CreateDirectConnectGatewayResultSchema>

export const CreateDirectConnectGatewayRequestSchema = Type.Object(
  {
    directConnectGatewayName: Type.Intersect([
      DirectConnectGatewayNameSchema,
      Type.Any({ description: 'The name of the Direct Connect gateway.' }),
    ]),
    amazonSideAsn: Type.Optional(
      Type.Intersect([
        LongAsnSchema,
        Type.Any({
          description:
            'The autonomous system number (ASN) for Border Gateway Protocol (BGP) to be configured on the Amazon side of the connection. The ASN must be in the private range of 64,512 to 65,534 or 4,200,000,000 to 4,294,967,294. The default is 64512.',
        }),
      ]),
    ),
  },
  { ref: 'CreateDirectConnectGatewayRequest' },
)

export type CreateDirectConnectGatewayRequest = Static<
  typeof CreateDirectConnectGatewayRequestSchema
>

export const CreateDirectConnectGatewayAssociationResultSchema = Type.Object(
  {
    directConnectGatewayAssociation: Type.Optional(
      Type.Intersect([
        DirectConnectGatewayAssociationSchema,
        Type.Any({ description: 'The association to be created.' }),
      ]),
    ),
  },
  { ref: 'CreateDirectConnectGatewayAssociationResult' },
)

export type CreateDirectConnectGatewayAssociationResult = Static<
  typeof CreateDirectConnectGatewayAssociationResultSchema
>

export const GatewayIdToAssociateSchema = Type.String({ ref: 'GatewayIdToAssociate' })

export type GatewayIdToAssociate = Static<typeof GatewayIdToAssociateSchema>

export const CreateDirectConnectGatewayAssociationRequestSchema = Type.Object(
  {
    directConnectGatewayId: Type.Intersect([
      DirectConnectGatewayIdSchema,
      Type.Any({ description: 'The ID of the Direct Connect gateway.' }),
    ]),
    gatewayId: Type.Optional(
      Type.Intersect([
        GatewayIdToAssociateSchema,
        Type.Any({ description: 'The ID of the virtual private gateway or transit gateway.' }),
      ]),
    ),
    addAllowedPrefixesToDirectConnectGateway: Type.Optional(
      Type.Intersect([
        RouteFilterPrefixListSchema,
        Type.Any({
          description:
            '<p>The Amazon VPC prefixes to advertise to the Direct Connect gateway</p> <p>This parameter is required when you create an association to a transit gateway.</p> <p>For information about how to set the prefixes, see <a href="https://docs.aws.amazon.com/directconnect/latest/UserGuide/multi-account-associate-vgw.html#allowed-prefixes">Allowed Prefixes</a> in the <i>Direct Connect User Guide</i>.</p>',
        }),
      ]),
    ),
    virtualGatewayId: Type.Optional(
      Type.Intersect([
        VirtualGatewayIdSchema,
        Type.Any({ description: 'The ID of the virtual private gateway.' }),
      ]),
    ),
  },
  { ref: 'CreateDirectConnectGatewayAssociationRequest' },
)

export type CreateDirectConnectGatewayAssociationRequest = Static<
  typeof CreateDirectConnectGatewayAssociationRequestSchema
>

export const DirectConnectGatewayAssociationProposalStateSchema = Type.Union(
  [Type.Literal('requested'), Type.Literal('accepted'), Type.Literal('deleted')],
  { ref: 'DirectConnectGatewayAssociationProposalState' },
)

export type DirectConnectGatewayAssociationProposalState = Static<
  typeof DirectConnectGatewayAssociationProposalStateSchema
>

export const DirectConnectGatewayAssociationProposalSchema = Type.Object(
  {
    proposalId: Type.Optional(
      Type.Intersect([
        DirectConnectGatewayAssociationProposalIdSchema,
        Type.Any({ description: 'The ID of the association proposal.' }),
      ]),
    ),
    directConnectGatewayId: Type.Optional(
      Type.Intersect([
        DirectConnectGatewayIdSchema,
        Type.Any({ description: 'The ID of the Direct Connect gateway.' }),
      ]),
    ),
    directConnectGatewayOwnerAccount: Type.Optional(
      Type.Intersect([
        OwnerAccountSchema,
        Type.Any({
          description:
            'The ID of the Amazon Web Services account that owns the Direct Connect gateway.',
        }),
      ]),
    ),
    proposalState: Type.Optional(
      Type.Intersect([
        DirectConnectGatewayAssociationProposalStateSchema,
        Type.Any({
          description:
            '<p>The state of the proposal. The following are possible values:</p> <ul> <li> <p> <code>accepted</code>: The proposal has been accepted. The Direct Connect gateway association is available to use in this state.</p> </li> <li> <p> <code>deleted</code>: The proposal has been deleted by the owner that made the proposal. The Direct Connect gateway association cannot be used in this state.</p> </li> <li> <p> <code>requested</code>: The proposal has been requested. The Direct Connect gateway association cannot be used in this state.</p> </li> </ul>',
        }),
      ]),
    ),
    associatedGateway: Type.Optional(
      Type.Intersect([
        AssociatedGatewaySchema,
        Type.Any({ description: 'Information about the associated gateway.' }),
      ]),
    ),
    existingAllowedPrefixesToDirectConnectGateway: Type.Optional(
      Type.Intersect([
        RouteFilterPrefixListSchema,
        Type.Any({
          description: 'The existing Amazon VPC prefixes advertised to the Direct Connect gateway.',
        }),
      ]),
    ),
    requestedAllowedPrefixesToDirectConnectGateway: Type.Optional(
      Type.Intersect([
        RouteFilterPrefixListSchema,
        Type.Any({
          description: 'The Amazon VPC prefixes to advertise to the Direct Connect gateway.',
        }),
      ]),
    ),
  },
  {
    ref: 'DirectConnectGatewayAssociationProposal',
    description:
      'Information about the proposal request to attach a virtual private gateway to a Direct Connect gateway. ',
  },
)

export type DirectConnectGatewayAssociationProposal = Static<
  typeof DirectConnectGatewayAssociationProposalSchema
>

export const CreateDirectConnectGatewayAssociationProposalResultSchema = Type.Object(
  {
    directConnectGatewayAssociationProposal: Type.Optional(
      Type.Intersect([
        DirectConnectGatewayAssociationProposalSchema,
        Type.Any({ description: 'Information about the Direct Connect gateway proposal.' }),
      ]),
    ),
  },
  { ref: 'CreateDirectConnectGatewayAssociationProposalResult' },
)

export type CreateDirectConnectGatewayAssociationProposalResult = Static<
  typeof CreateDirectConnectGatewayAssociationProposalResultSchema
>

export const CreateDirectConnectGatewayAssociationProposalRequestSchema = Type.Object(
  {
    directConnectGatewayId: Type.Intersect([
      DirectConnectGatewayIdSchema,
      Type.Any({ description: 'The ID of the Direct Connect gateway.' }),
    ]),
    directConnectGatewayOwnerAccount: Type.Intersect([
      OwnerAccountSchema,
      Type.Any({
        description:
          'The ID of the Amazon Web Services account that owns the Direct Connect gateway.',
      }),
    ]),
    gatewayId: Type.Intersect([
      GatewayIdToAssociateSchema,
      Type.Any({ description: 'The ID of the virtual private gateway or transit gateway.' }),
    ]),
    addAllowedPrefixesToDirectConnectGateway: Type.Optional(
      Type.Intersect([
        RouteFilterPrefixListSchema,
        Type.Any({
          description: 'The Amazon VPC prefixes to advertise to the Direct Connect gateway.',
        }),
      ]),
    ),
    removeAllowedPrefixesToDirectConnectGateway: Type.Optional(
      Type.Intersect([
        RouteFilterPrefixListSchema,
        Type.Any({
          description:
            'The Amazon VPC prefixes to no longer advertise to the Direct Connect gateway.',
        }),
      ]),
    ),
  },
  { ref: 'CreateDirectConnectGatewayAssociationProposalRequest' },
)

export type CreateDirectConnectGatewayAssociationProposalRequest = Static<
  typeof CreateDirectConnectGatewayAssociationProposalRequestSchema
>

export const InterconnectNameSchema = Type.String({ ref: 'InterconnectName' })

export type InterconnectName = Static<typeof InterconnectNameSchema>

export const InterconnectStateSchema = Type.Union(
  [
    Type.Literal('requested'),
    Type.Literal('pending'),
    Type.Literal('available'),
    Type.Literal('down'),
    Type.Literal('deleting'),
    Type.Literal('deleted'),
    Type.Literal('unknown'),
  ],
  { ref: 'InterconnectState' },
)

export type InterconnectState = Static<typeof InterconnectStateSchema>

export const InterconnectSchema = Type.Object(
  {
    interconnectId: Type.Optional(
      Type.Intersect([
        InterconnectIdSchema,
        Type.Any({ description: 'The ID of the interconnect.' }),
      ]),
    ),
    interconnectName: Type.Optional(
      Type.Intersect([
        InterconnectNameSchema,
        Type.Any({ description: 'The name of the interconnect.' }),
      ]),
    ),
    interconnectState: Type.Optional(
      Type.Intersect([
        InterconnectStateSchema,
        Type.Any({
          description:
            '<p>The state of the interconnect. The following are the possible values:</p> <ul> <li> <p> <code>requested</code>: The initial state of an interconnect. The interconnect stays in the requested state until the Letter of Authorization (LOA) is sent to the customer.</p> </li> <li> <p> <code>pending</code>: The interconnect is approved, and is being initialized.</p> </li> <li> <p> <code>available</code>: The network link is up, and the interconnect is ready for use.</p> </li> <li> <p> <code>down</code>: The network link is down.</p> </li> <li> <p> <code>deleting</code>: The interconnect is being deleted.</p> </li> <li> <p> <code>deleted</code>: The interconnect is deleted.</p> </li> <li> <p> <code>unknown</code>: The state of the interconnect is not available.</p> </li> </ul>',
        }),
      ]),
    ),
    region: Type.Optional(
      Type.Intersect([
        RegionSchema,
        Type.Any({
          description: 'The Amazon Web Services Region where the connection is located.',
        }),
      ]),
    ),
    location: Type.Optional(
      Type.Intersect([
        LocationCodeSchema,
        Type.Any({ description: 'The location of the connection.' }),
      ]),
    ),
    bandwidth: Type.Optional(
      Type.Intersect([
        BandwidthSchema,
        Type.Any({ description: 'The bandwidth of the connection.' }),
      ]),
    ),
    loaIssueTime: Type.Optional(
      Type.Intersect([
        LoaIssueTimeSchema,
        Type.Any({
          description:
            'The time of the most recent call to <a>DescribeLoa</a> for this connection.',
        }),
      ]),
    ),
    lagId: Type.Optional(
      Type.Intersect([LagIdSchema, Type.Any({ description: 'The ID of the LAG.' })]),
    ),
    awsDevice: Type.Optional(
      Type.Intersect([
        AwsDeviceSchema,
        Type.Any({
          description: 'The Direct Connect endpoint on which the physical connection terminates.',
        }),
      ]),
    ),
    jumboFrameCapable: Type.Optional(
      Type.Intersect([
        JumboFrameCapableSchema,
        Type.Any({ description: 'Indicates whether jumbo frames (9001 MTU) are supported.' }),
      ]),
    ),
    awsDeviceV2: Type.Optional(
      Type.Intersect([
        AwsDeviceV2Schema,
        Type.Any({
          description: 'The Direct Connect endpoint that terminates the physical connection.',
        }),
      ]),
    ),
    awsLogicalDeviceId: Type.Optional(
      Type.Intersect([
        AwsLogicalDeviceIdSchema,
        Type.Any({
          description:
            'The Direct Connect endpoint that terminates the logical connection. This device might be different than the device that terminates the physical connection.',
        }),
      ]),
    ),
    hasLogicalRedundancy: Type.Optional(
      Type.Intersect([
        HasLogicalRedundancySchema,
        Type.Any({
          description:
            'Indicates whether the interconnect supports a secondary BGP in the same address family (IPv4/IPv6).',
        }),
      ]),
    ),
    tags: Type.Optional(
      Type.Intersect([
        TagListSchema,
        Type.Any({ description: 'The tags associated with the interconnect.' }),
      ]),
    ),
    providerName: Type.Optional(
      Type.Intersect([
        ProviderNameSchema,
        Type.Any({
          description: 'The name of the service provider associated with the interconnect.',
        }),
      ]),
    ),
  },
  { ref: 'Interconnect', description: 'Information about an interconnect.' },
)

export type Interconnect = Static<typeof InterconnectSchema>

export const CreateInterconnectRequestSchema = Type.Object(
  {
    interconnectName: Type.Intersect([
      InterconnectNameSchema,
      Type.Any({ description: 'The name of the interconnect.' }),
    ]),
    bandwidth: Type.Intersect([
      BandwidthSchema,
      Type.Any({ description: 'The port bandwidth, in Gbps. The possible values are 1 and 10.' }),
    ]),
    location: Type.Intersect([
      LocationCodeSchema,
      Type.Any({ description: 'The location of the interconnect.' }),
    ]),
    lagId: Type.Optional(
      Type.Intersect([LagIdSchema, Type.Any({ description: 'The ID of the LAG.' })]),
    ),
    tags: Type.Optional(
      Type.Intersect([
        TagListSchema,
        Type.Any({ description: 'The tags to associate with the interconnect.' }),
      ]),
    ),
    providerName: Type.Optional(
      Type.Intersect([
        ProviderNameSchema,
        Type.Any({
          description: 'The name of the service provider associated with the interconnect.',
        }),
      ]),
    ),
  },
  { ref: 'CreateInterconnectRequest' },
)

export type CreateInterconnectRequest = Static<typeof CreateInterconnectRequestSchema>

export const CountSchema = Type.Integer({ ref: 'Count' })

export type Count = Static<typeof CountSchema>

export const LagNameSchema = Type.String({ ref: 'LagName' })

export type LagName = Static<typeof LagNameSchema>

export const LagStateSchema = Type.Union(
  [
    Type.Literal('requested'),
    Type.Literal('pending'),
    Type.Literal('available'),
    Type.Literal('down'),
    Type.Literal('deleting'),
    Type.Literal('deleted'),
    Type.Literal('unknown'),
  ],
  { ref: 'LagState' },
)

export type LagState = Static<typeof LagStateSchema>

export const ConnectionListSchema = Type.Array(ConnectionSchema, { ref: 'ConnectionList' })

export type ConnectionList = Static<typeof ConnectionListSchema>

export const BooleanFlagSchema = Type.Boolean({ ref: 'BooleanFlag' })

export type BooleanFlag = Static<typeof BooleanFlagSchema>

export const LagSchema = Type.Object(
  {
    connectionsBandwidth: Type.Optional(
      Type.Intersect([
        BandwidthSchema,
        Type.Any({
          description:
            'The individual bandwidth of the physical connections bundled by the LAG. The possible values are 1Gbps and 10Gbps. ',
        }),
      ]),
    ),
    numberOfConnections: Type.Optional(
      Type.Intersect([
        CountSchema,
        Type.Any({
          description:
            'The number of physical dedicated connections bundled by the LAG, up to a maximum of 10.',
        }),
      ]),
    ),
    lagId: Type.Optional(
      Type.Intersect([LagIdSchema, Type.Any({ description: 'The ID of the LAG.' })]),
    ),
    ownerAccount: Type.Optional(
      Type.Intersect([
        OwnerAccountSchema,
        Type.Any({ description: 'The ID of the Amazon Web Services account that owns the LAG.' }),
      ]),
    ),
    lagName: Type.Optional(
      Type.Intersect([LagNameSchema, Type.Any({ description: 'The name of the LAG.' })]),
    ),
    lagState: Type.Optional(
      Type.Intersect([
        LagStateSchema,
        Type.Any({
          description:
            '<p>The state of the LAG. The following are the possible values:</p> <ul> <li> <p> <code>requested</code>: The initial state of a LAG. The LAG stays in the requested state until the Letter of Authorization (LOA) is available.</p> </li> <li> <p> <code>pending</code>: The LAG has been approved and is being initialized.</p> </li> <li> <p> <code>available</code>: The network link is established and the LAG is ready for use.</p> </li> <li> <p> <code>down</code>: The network link is down.</p> </li> <li> <p> <code>deleting</code>: The LAG is being deleted.</p> </li> <li> <p> <code>deleted</code>: The LAG is deleted.</p> </li> <li> <p> <code>unknown</code>: The state of the LAG is not available.</p> </li> </ul>',
        }),
      ]),
    ),
    location: Type.Optional(
      Type.Intersect([LocationCodeSchema, Type.Any({ description: 'The location of the LAG.' })]),
    ),
    region: Type.Optional(
      Type.Intersect([
        RegionSchema,
        Type.Any({
          description: 'The Amazon Web Services Region where the connection is located.',
        }),
      ]),
    ),
    minimumLinks: Type.Optional(
      Type.Intersect([
        CountSchema,
        Type.Any({
          description:
            'The minimum number of physical dedicated connections that must be operational for the LAG itself to be operational.',
        }),
      ]),
    ),
    awsDevice: Type.Optional(
      Type.Intersect([
        AwsDeviceSchema,
        Type.Any({ description: 'The Direct Connect endpoint that hosts the LAG.' }),
      ]),
    ),
    awsDeviceV2: Type.Optional(
      Type.Intersect([
        AwsDeviceV2Schema,
        Type.Any({ description: 'The Direct Connect endpoint that hosts the LAG.' }),
      ]),
    ),
    awsLogicalDeviceId: Type.Optional(
      Type.Intersect([
        AwsLogicalDeviceIdSchema,
        Type.Any({
          description:
            'The Direct Connect endpoint that terminates the logical connection. This device might be different than the device that terminates the physical connection.',
        }),
      ]),
    ),
    connections: Type.Optional(
      Type.Intersect([
        ConnectionListSchema,
        Type.Any({ description: 'The connections bundled by the LAG.' }),
      ]),
    ),
    allowsHostedConnections: Type.Optional(
      Type.Intersect([
        BooleanFlagSchema,
        Type.Any({ description: 'Indicates whether the LAG can host other connections.' }),
      ]),
    ),
    jumboFrameCapable: Type.Optional(
      Type.Intersect([
        JumboFrameCapableSchema,
        Type.Any({ description: 'Indicates whether jumbo frames (9001 MTU) are supported.' }),
      ]),
    ),
    hasLogicalRedundancy: Type.Optional(
      Type.Intersect([
        HasLogicalRedundancySchema,
        Type.Any({
          description:
            'Indicates whether the LAG supports a secondary BGP peer in the same address family (IPv4/IPv6).',
        }),
      ]),
    ),
    tags: Type.Optional(
      Type.Intersect([
        TagListSchema,
        Type.Any({ description: 'The tags associated with the LAG.' }),
      ]),
    ),
    providerName: Type.Optional(
      Type.Intersect([
        ProviderNameSchema,
        Type.Any({ description: 'The name of the service provider associated with the LAG.' }),
      ]),
    ),
    macSecCapable: Type.Optional(
      Type.Intersect([
        MacSecCapableSchema,
        Type.Any({ description: 'Indicates whether the LAG supports MAC Security (MACsec).' }),
      ]),
    ),
    encryptionMode: Type.Optional(
      Type.Intersect([
        EncryptionModeSchema,
        Type.Any({
          description:
            '<p>The LAG MAC Security (MACsec) encryption mode.</p> <p>The valid values are <code>no_encrypt</code>, <code>should_encrypt</code>, and <code>must_encrypt</code>.</p>',
        }),
      ]),
    ),
    macSecKeys: Type.Optional(
      Type.Intersect([
        MacSecKeyListSchema,
        Type.Any({
          description: 'The MAC Security (MACsec) security keys associated with the LAG.',
        }),
      ]),
    ),
  },
  { ref: 'Lag', description: 'Information about a link aggregation group (LAG).' },
)

export type Lag = Static<typeof LagSchema>

export const CreateLagRequestSchema = Type.Object(
  {
    numberOfConnections: Type.Intersect([
      CountSchema,
      Type.Any({
        description:
          'The number of physical dedicated connections initially provisioned and bundled by the LAG.',
      }),
    ]),
    location: Type.Intersect([
      LocationCodeSchema,
      Type.Any({ description: 'The location for the LAG.' }),
    ]),
    connectionsBandwidth: Type.Intersect([
      BandwidthSchema,
      Type.Any({
        description:
          'The bandwidth of the individual physical dedicated connections bundled by the LAG. The possible values are 1Gbps and 10Gbps. ',
      }),
    ]),
    lagName: Type.Intersect([LagNameSchema, Type.Any({ description: 'The name of the LAG.' })]),
    connectionId: Type.Optional(
      Type.Intersect([
        ConnectionIdSchema,
        Type.Any({
          description: 'The ID of an existing dedicated connection to migrate to the LAG.',
        }),
      ]),
    ),
    tags: Type.Optional(
      Type.Intersect([
        TagListSchema,
        Type.Any({ description: 'The tags to associate with the LAG.' }),
      ]),
    ),
    childConnectionTags: Type.Optional(
      Type.Intersect([
        TagListSchema,
        Type.Any({ description: 'The tags to associate with the automtically created LAGs.' }),
      ]),
    ),
    providerName: Type.Optional(
      Type.Intersect([
        ProviderNameSchema,
        Type.Any({ description: 'The name of the service provider associated with the LAG.' }),
      ]),
    ),
    requestMACSec: Type.Optional(
      Type.Intersect([
        RequestMACSecSchema,
        Type.Any({
          description:
            '<p>Indicates whether the connection will support MAC Security (MACsec).</p> <note> <p>All connections in the LAG must be capable of supporting MAC Security (MACsec). For information about MAC Security (MACsec) prerequisties, see <a href="https://docs.aws.amazon.com/directconnect/latest/UserGuide/direct-connect-mac-sec-getting-started.html#mac-sec-prerequisites">MACsec prerequisties</a> in the <i>Direct Connect User Guide</i>.</p> </note>',
        }),
      ]),
    ),
  },
  { ref: 'CreateLagRequest' },
)

export type CreateLagRequest = Static<typeof CreateLagRequestSchema>

export const EnableSiteLinkSchema = Type.Boolean({ ref: 'EnableSiteLink' })

export type EnableSiteLink = Static<typeof EnableSiteLinkSchema>

export const NewPrivateVirtualInterfaceSchema = Type.Object(
  {
    virtualInterfaceName: Type.Intersect([
      VirtualInterfaceNameSchema,
      Type.Any({
        description:
          'The name of the virtual interface assigned by the customer network. The name has a maximum of 100 characters. The following are valid characters: a-z, 0-9 and a hyphen (-).',
      }),
    ]),
    vlan: Type.Intersect([VLANSchema, Type.Any({ description: 'The ID of the VLAN.' })]),
    asn: Type.Intersect([
      ASNSchema,
      Type.Any({
        description:
          '<p>The autonomous system (AS) number for Border Gateway Protocol (BGP) configuration.</p> <p>The valid values are 1-2147483647.</p>',
      }),
    ]),
    mtu: Type.Optional(
      Type.Intersect([
        MTUSchema,
        Type.Any({
          description:
            'The maximum transmission unit (MTU), in bytes. The supported values are 1500 and 9001. The default value is 1500.',
        }),
      ]),
    ),
    authKey: Type.Optional(
      Type.Intersect([
        BGPAuthKeySchema,
        Type.Any({
          description:
            'The authentication key for BGP configuration. This string has a minimum length of 6 characters and and a maximun lenth of 80 characters.',
        }),
      ]),
    ),
    amazonAddress: Type.Optional(
      Type.Intersect([
        AmazonAddressSchema,
        Type.Any({ description: 'The IP address assigned to the Amazon interface.' }),
      ]),
    ),
    customerAddress: Type.Optional(
      Type.Intersect([
        CustomerAddressSchema,
        Type.Any({ description: 'The IP address assigned to the customer interface.' }),
      ]),
    ),
    addressFamily: Type.Optional(
      Type.Intersect([
        AddressFamilySchema,
        Type.Any({ description: 'The address family for the BGP peer.' }),
      ]),
    ),
    virtualGatewayId: Type.Optional(
      Type.Intersect([
        VirtualGatewayIdSchema,
        Type.Any({ description: 'The ID of the virtual private gateway.' }),
      ]),
    ),
    directConnectGatewayId: Type.Optional(
      Type.Intersect([
        DirectConnectGatewayIdSchema,
        Type.Any({ description: 'The ID of the Direct Connect gateway.' }),
      ]),
    ),
    tags: Type.Optional(
      Type.Intersect([
        TagListSchema,
        Type.Any({ description: 'The tags associated with the private virtual interface.' }),
      ]),
    ),
    enableSiteLink: Type.Optional(
      Type.Intersect([
        EnableSiteLinkSchema,
        Type.Any({ description: 'Indicates whether to enable or disable SiteLink.' }),
      ]),
    ),
  },
  {
    ref: 'NewPrivateVirtualInterface',
    description: 'Information about a private virtual interface.',
  },
)

export type NewPrivateVirtualInterface = Static<typeof NewPrivateVirtualInterfaceSchema>

export const CreatePrivateVirtualInterfaceRequestSchema = Type.Object(
  {
    connectionId: Type.Intersect([
      ConnectionIdSchema,
      Type.Any({ description: 'The ID of the connection.' }),
    ]),
    newPrivateVirtualInterface: Type.Intersect([
      NewPrivateVirtualInterfaceSchema,
      Type.Any({ description: 'Information about the private virtual interface.' }),
    ]),
  },
  { ref: 'CreatePrivateVirtualInterfaceRequest' },
)

export type CreatePrivateVirtualInterfaceRequest = Static<
  typeof CreatePrivateVirtualInterfaceRequestSchema
>

export const NewPublicVirtualInterfaceSchema = Type.Object(
  {
    virtualInterfaceName: Type.Intersect([
      VirtualInterfaceNameSchema,
      Type.Any({
        description:
          'The name of the virtual interface assigned by the customer network. The name has a maximum of 100 characters. The following are valid characters: a-z, 0-9 and a hyphen (-).',
      }),
    ]),
    vlan: Type.Intersect([VLANSchema, Type.Any({ description: 'The ID of the VLAN.' })]),
    asn: Type.Intersect([
      ASNSchema,
      Type.Any({
        description:
          '<p>The autonomous system (AS) number for Border Gateway Protocol (BGP) configuration.</p> <p>The valid values are 1-2147483647.</p>',
      }),
    ]),
    authKey: Type.Optional(
      Type.Intersect([
        BGPAuthKeySchema,
        Type.Any({
          description:
            'The authentication key for BGP configuration. This string has a minimum length of 6 characters and and a maximun lenth of 80 characters.',
        }),
      ]),
    ),
    amazonAddress: Type.Optional(
      Type.Intersect([
        AmazonAddressSchema,
        Type.Any({ description: 'The IP address assigned to the Amazon interface.' }),
      ]),
    ),
    customerAddress: Type.Optional(
      Type.Intersect([
        CustomerAddressSchema,
        Type.Any({ description: 'The IP address assigned to the customer interface.' }),
      ]),
    ),
    addressFamily: Type.Optional(
      Type.Intersect([
        AddressFamilySchema,
        Type.Any({ description: 'The address family for the BGP peer.' }),
      ]),
    ),
    routeFilterPrefixes: Type.Optional(
      Type.Intersect([
        RouteFilterPrefixListSchema,
        Type.Any({
          description:
            'The routes to be advertised to the Amazon Web Services network in this Region. Applies to public virtual interfaces.',
        }),
      ]),
    ),
    tags: Type.Optional(
      Type.Intersect([
        TagListSchema,
        Type.Any({ description: 'The tags associated with the public virtual interface.' }),
      ]),
    ),
  },
  {
    ref: 'NewPublicVirtualInterface',
    description: 'Information about a public virtual interface.',
  },
)

export type NewPublicVirtualInterface = Static<typeof NewPublicVirtualInterfaceSchema>

export const CreatePublicVirtualInterfaceRequestSchema = Type.Object(
  {
    connectionId: Type.Intersect([
      ConnectionIdSchema,
      Type.Any({ description: 'The ID of the connection.' }),
    ]),
    newPublicVirtualInterface: Type.Intersect([
      NewPublicVirtualInterfaceSchema,
      Type.Any({ description: 'Information about the public virtual interface.' }),
    ]),
  },
  { ref: 'CreatePublicVirtualInterfaceRequest' },
)

export type CreatePublicVirtualInterfaceRequest = Static<
  typeof CreatePublicVirtualInterfaceRequestSchema
>

export const CreateTransitVirtualInterfaceResultSchema = Type.Object(
  { virtualInterface: Type.Optional(VirtualInterfaceSchema) },
  { ref: 'CreateTransitVirtualInterfaceResult' },
)

export type CreateTransitVirtualInterfaceResult = Static<
  typeof CreateTransitVirtualInterfaceResultSchema
>

export const NewTransitVirtualInterfaceSchema = Type.Object(
  {
    virtualInterfaceName: Type.Optional(
      Type.Intersect([
        VirtualInterfaceNameSchema,
        Type.Any({
          description:
            'The name of the virtual interface assigned by the customer network. The name has a maximum of 100 characters. The following are valid characters: a-z, 0-9 and a hyphen (-).',
        }),
      ]),
    ),
    vlan: Type.Optional(
      Type.Intersect([VLANSchema, Type.Any({ description: 'The ID of the VLAN.' })]),
    ),
    asn: Type.Optional(
      Type.Intersect([
        ASNSchema,
        Type.Any({
          description:
            '<p>The autonomous system (AS) number for Border Gateway Protocol (BGP) configuration.</p> <p>The valid values are 1-2147483647.</p>',
        }),
      ]),
    ),
    mtu: Type.Optional(
      Type.Intersect([
        MTUSchema,
        Type.Any({
          description:
            'The maximum transmission unit (MTU), in bytes. The supported values are 1500 and 9001. The default value is 1500.',
        }),
      ]),
    ),
    authKey: Type.Optional(
      Type.Intersect([
        BGPAuthKeySchema,
        Type.Any({
          description:
            'The authentication key for BGP configuration. This string has a minimum length of 6 characters and and a maximun lenth of 80 characters.',
        }),
      ]),
    ),
    amazonAddress: Type.Optional(
      Type.Intersect([
        AmazonAddressSchema,
        Type.Any({ description: 'The IP address assigned to the Amazon interface.' }),
      ]),
    ),
    customerAddress: Type.Optional(
      Type.Intersect([
        CustomerAddressSchema,
        Type.Any({ description: 'The IP address assigned to the customer interface.' }),
      ]),
    ),
    addressFamily: Type.Optional(
      Type.Intersect([
        AddressFamilySchema,
        Type.Any({ description: 'The address family for the BGP peer.' }),
      ]),
    ),
    directConnectGatewayId: Type.Optional(
      Type.Intersect([
        DirectConnectGatewayIdSchema,
        Type.Any({ description: 'The ID of the Direct Connect gateway.' }),
      ]),
    ),
    tags: Type.Optional(
      Type.Intersect([
        TagListSchema,
        Type.Any({ description: 'The tags associated with the transitive virtual interface.' }),
      ]),
    ),
    enableSiteLink: Type.Optional(
      Type.Intersect([
        EnableSiteLinkSchema,
        Type.Any({ description: 'Indicates whether to enable or disable SiteLink.' }),
      ]),
    ),
  },
  {
    ref: 'NewTransitVirtualInterface',
    description: 'Information about a transit virtual interface.',
  },
)

export type NewTransitVirtualInterface = Static<typeof NewTransitVirtualInterfaceSchema>

export const CreateTransitVirtualInterfaceRequestSchema = Type.Object(
  {
    connectionId: Type.Intersect([
      ConnectionIdSchema,
      Type.Any({ description: 'The ID of the connection.' }),
    ]),
    newTransitVirtualInterface: Type.Intersect([
      NewTransitVirtualInterfaceSchema,
      Type.Any({ description: 'Information about the transit virtual interface.' }),
    ]),
  },
  { ref: 'CreateTransitVirtualInterfaceRequest' },
)

export type CreateTransitVirtualInterfaceRequest = Static<
  typeof CreateTransitVirtualInterfaceRequestSchema
>

export const DeleteBGPPeerResponseSchema = Type.Object(
  {
    virtualInterface: Type.Optional(
      Type.Intersect([VirtualInterfaceSchema, Type.Any({ description: 'The virtual interface.' })]),
    ),
  },
  { ref: 'DeleteBGPPeerResponse' },
)

export type DeleteBGPPeerResponse = Static<typeof DeleteBGPPeerResponseSchema>

export const DeleteBGPPeerRequestSchema = Type.Object(
  {
    virtualInterfaceId: Type.Optional(
      Type.Intersect([
        VirtualInterfaceIdSchema,
        Type.Any({ description: 'The ID of the virtual interface.' }),
      ]),
    ),
    asn: Type.Optional(
      Type.Intersect([
        ASNSchema,
        Type.Any({
          description:
            'The autonomous system (AS) number for Border Gateway Protocol (BGP) configuration.',
        }),
      ]),
    ),
    customerAddress: Type.Optional(
      Type.Intersect([
        CustomerAddressSchema,
        Type.Any({ description: 'The IP address assigned to the customer interface.' }),
      ]),
    ),
    bgpPeerId: Type.Optional(
      Type.Intersect([BGPPeerIdSchema, Type.Any({ description: 'The ID of the BGP peer.' })]),
    ),
  },
  { ref: 'DeleteBGPPeerRequest' },
)

export type DeleteBGPPeerRequest = Static<typeof DeleteBGPPeerRequestSchema>

export const DeleteConnectionRequestSchema = Type.Object(
  {
    connectionId: Type.Intersect([
      ConnectionIdSchema,
      Type.Any({ description: 'The ID of the connection.' }),
    ]),
  },
  { ref: 'DeleteConnectionRequest' },
)

export type DeleteConnectionRequest = Static<typeof DeleteConnectionRequestSchema>

export const DeleteDirectConnectGatewayResultSchema = Type.Object(
  {
    directConnectGateway: Type.Optional(
      Type.Intersect([
        DirectConnectGatewaySchema,
        Type.Any({ description: 'The Direct Connect gateway.' }),
      ]),
    ),
  },
  { ref: 'DeleteDirectConnectGatewayResult' },
)

export type DeleteDirectConnectGatewayResult = Static<typeof DeleteDirectConnectGatewayResultSchema>

export const DeleteDirectConnectGatewayRequestSchema = Type.Object(
  {
    directConnectGatewayId: Type.Intersect([
      DirectConnectGatewayIdSchema,
      Type.Any({ description: 'The ID of the Direct Connect gateway.' }),
    ]),
  },
  { ref: 'DeleteDirectConnectGatewayRequest' },
)

export type DeleteDirectConnectGatewayRequest = Static<
  typeof DeleteDirectConnectGatewayRequestSchema
>

export const DeleteDirectConnectGatewayAssociationResultSchema = Type.Object(
  {
    directConnectGatewayAssociation: Type.Optional(
      Type.Intersect([
        DirectConnectGatewayAssociationSchema,
        Type.Any({ description: 'Information about the deleted association.' }),
      ]),
    ),
  },
  { ref: 'DeleteDirectConnectGatewayAssociationResult' },
)

export type DeleteDirectConnectGatewayAssociationResult = Static<
  typeof DeleteDirectConnectGatewayAssociationResultSchema
>

export const DeleteDirectConnectGatewayAssociationRequestSchema = Type.Object(
  {
    associationId: Type.Optional(
      Type.Intersect([
        DirectConnectGatewayAssociationIdSchema,
        Type.Any({ description: 'The ID of the Direct Connect gateway association.' }),
      ]),
    ),
    directConnectGatewayId: Type.Optional(
      Type.Intersect([
        DirectConnectGatewayIdSchema,
        Type.Any({ description: 'The ID of the Direct Connect gateway.' }),
      ]),
    ),
    virtualGatewayId: Type.Optional(
      Type.Intersect([
        VirtualGatewayIdSchema,
        Type.Any({ description: 'The ID of the virtual private gateway.' }),
      ]),
    ),
  },
  { ref: 'DeleteDirectConnectGatewayAssociationRequest' },
)

export type DeleteDirectConnectGatewayAssociationRequest = Static<
  typeof DeleteDirectConnectGatewayAssociationRequestSchema
>

export const DeleteDirectConnectGatewayAssociationProposalResultSchema = Type.Object(
  {
    directConnectGatewayAssociationProposal: Type.Optional(
      Type.Intersect([
        DirectConnectGatewayAssociationProposalSchema,
        Type.Any({ description: 'The ID of the associated gateway.' }),
      ]),
    ),
  },
  { ref: 'DeleteDirectConnectGatewayAssociationProposalResult' },
)

export type DeleteDirectConnectGatewayAssociationProposalResult = Static<
  typeof DeleteDirectConnectGatewayAssociationProposalResultSchema
>

export const DeleteDirectConnectGatewayAssociationProposalRequestSchema = Type.Object(
  {
    proposalId: Type.Intersect([
      DirectConnectGatewayAssociationProposalIdSchema,
      Type.Any({ description: 'The ID of the proposal.' }),
    ]),
  },
  { ref: 'DeleteDirectConnectGatewayAssociationProposalRequest' },
)

export type DeleteDirectConnectGatewayAssociationProposalRequest = Static<
  typeof DeleteDirectConnectGatewayAssociationProposalRequestSchema
>

export const DeleteInterconnectResponseSchema = Type.Object(
  {
    interconnectState: Type.Optional(
      Type.Intersect([
        InterconnectStateSchema,
        Type.Any({
          description:
            '<p>The state of the interconnect. The following are the possible values:</p> <ul> <li> <p> <code>requested</code>: The initial state of an interconnect. The interconnect stays in the requested state until the Letter of Authorization (LOA) is sent to the customer.</p> </li> <li> <p> <code>pending</code>: The interconnect is approved, and is being initialized.</p> </li> <li> <p> <code>available</code>: The network link is up, and the interconnect is ready for use.</p> </li> <li> <p> <code>down</code>: The network link is down.</p> </li> <li> <p> <code>deleting</code>: The interconnect is being deleted.</p> </li> <li> <p> <code>deleted</code>: The interconnect is deleted.</p> </li> <li> <p> <code>unknown</code>: The state of the interconnect is not available.</p> </li> </ul>',
        }),
      ]),
    ),
  },
  { ref: 'DeleteInterconnectResponse' },
)

export type DeleteInterconnectResponse = Static<typeof DeleteInterconnectResponseSchema>

export const DeleteInterconnectRequestSchema = Type.Object(
  {
    interconnectId: Type.Intersect([
      InterconnectIdSchema,
      Type.Any({ description: 'The ID of the interconnect.' }),
    ]),
  },
  { ref: 'DeleteInterconnectRequest' },
)

export type DeleteInterconnectRequest = Static<typeof DeleteInterconnectRequestSchema>

export const DeleteLagRequestSchema = Type.Object(
  { lagId: Type.Intersect([LagIdSchema, Type.Any({ description: 'The ID of the LAG.' })]) },
  { ref: 'DeleteLagRequest' },
)

export type DeleteLagRequest = Static<typeof DeleteLagRequestSchema>

export const DeleteVirtualInterfaceResponseSchema = Type.Object(
  {
    virtualInterfaceState: Type.Optional(
      Type.Intersect([
        VirtualInterfaceStateSchema,
        Type.Any({
          description:
            '<p>The state of the virtual interface. The following are the possible values:</p> <ul> <li> <p> <code>confirming</code>: The creation of the virtual interface is pending confirmation from the virtual interface owner. If the owner of the virtual interface is different from the owner of the connection on which it is provisioned, then the virtual interface will remain in this state until it is confirmed by the virtual interface owner.</p> </li> <li> <p> <code>verifying</code>: This state only applies to public virtual interfaces. Each public virtual interface needs validation before the virtual interface can be created.</p> </li> <li> <p> <code>pending</code>: A virtual interface is in this state from the time that it is created until the virtual interface is ready to forward traffic.</p> </li> <li> <p> <code>available</code>: A virtual interface that is able to forward traffic.</p> </li> <li> <p> <code>down</code>: A virtual interface that is BGP down.</p> </li> <li> <p> <code>deleting</code>: A virtual interface is in this state immediately after calling <a>DeleteVirtualInterface</a> until it can no longer forward traffic.</p> </li> <li> <p> <code>deleted</code>: A virtual interface that cannot forward traffic.</p> </li> <li> <p> <code>rejected</code>: The virtual interface owner has declined creation of the virtual interface. If a virtual interface in the <code>Confirming</code> state is deleted by the virtual interface owner, the virtual interface enters the <code>Rejected</code> state.</p> </li> <li> <p> <code>unknown</code>: The state of the virtual interface is not available.</p> </li> </ul>',
        }),
      ]),
    ),
  },
  { ref: 'DeleteVirtualInterfaceResponse' },
)

export type DeleteVirtualInterfaceResponse = Static<typeof DeleteVirtualInterfaceResponseSchema>

export const DeleteVirtualInterfaceRequestSchema = Type.Object(
  {
    virtualInterfaceId: Type.Intersect([
      VirtualInterfaceIdSchema,
      Type.Any({ description: 'The ID of the virtual interface.' }),
    ]),
  },
  { ref: 'DeleteVirtualInterfaceRequest' },
)

export type DeleteVirtualInterfaceRequest = Static<typeof DeleteVirtualInterfaceRequestSchema>

export const LoaContentSchema = Type.String({ ref: 'LoaContent' })

export type LoaContent = Static<typeof LoaContentSchema>

export const LoaContentTypeSchema = Type.Literal('application/pdf', { ref: 'LoaContentType' })

export type LoaContentType = Static<typeof LoaContentTypeSchema>

export const LoaSchema = Type.Object(
  {
    loaContent: Type.Optional(
      Type.Intersect([
        LoaContentSchema,
        Type.Any({ description: 'The binary contents of the LOA-CFA document.' }),
      ]),
    ),
    loaContentType: Type.Optional(
      Type.Intersect([
        LoaContentTypeSchema,
        Type.Any({
          description:
            'The standard media type for the LOA-CFA document. The only supported value is application/pdf.',
        }),
      ]),
    ),
  },
  {
    ref: 'Loa',
    description:
      'Information about a Letter of Authorization - Connecting Facility Assignment (LOA-CFA) for a connection.',
  },
)

export type Loa = Static<typeof LoaSchema>

export const DescribeConnectionLoaResponseSchema = Type.Object(
  {
    loa: Type.Optional(
      Type.Intersect([
        LoaSchema,
        Type.Any({
          description: 'The Letter of Authorization - Connecting Facility Assignment (LOA-CFA).',
        }),
      ]),
    ),
  },
  { ref: 'DescribeConnectionLoaResponse' },
)

export type DescribeConnectionLoaResponse = Static<typeof DescribeConnectionLoaResponseSchema>

export const DescribeConnectionLoaRequestSchema = Type.Object(
  {
    connectionId: Type.Intersect([
      ConnectionIdSchema,
      Type.Any({ description: 'The ID of the connection.' }),
    ]),
    providerName: Type.Optional(
      Type.Intersect([
        ProviderNameSchema,
        Type.Any({
          description:
            'The name of the APN partner or service provider who establishes connectivity on your behalf. If you specify this parameter, the LOA-CFA lists the provider name alongside your company name as the requester of the cross connect.',
        }),
      ]),
    ),
    loaContentType: Type.Optional(
      Type.Intersect([
        LoaContentTypeSchema,
        Type.Any({
          description:
            'The standard media type for the LOA-CFA document. The only supported value is application/pdf.',
        }),
      ]),
    ),
  },
  { ref: 'DescribeConnectionLoaRequest' },
)

export type DescribeConnectionLoaRequest = Static<typeof DescribeConnectionLoaRequestSchema>

export const ConnectionsSchema = Type.Object(
  {
    connections: Type.Optional(
      Type.Intersect([ConnectionListSchema, Type.Any({ description: 'The connections.' })]),
    ),
  },
  { ref: 'Connections' },
)

export type Connections = Static<typeof ConnectionsSchema>

export const DescribeConnectionsRequestSchema = Type.Object(
  {
    connectionId: Type.Optional(
      Type.Intersect([ConnectionIdSchema, Type.Any({ description: 'The ID of the connection.' })]),
    ),
  },
  { ref: 'DescribeConnectionsRequest' },
)

export type DescribeConnectionsRequest = Static<typeof DescribeConnectionsRequestSchema>

export const DescribeConnectionsOnInterconnectRequestSchema = Type.Object(
  {
    interconnectId: Type.Intersect([
      InterconnectIdSchema,
      Type.Any({ description: 'The ID of the interconnect.' }),
    ]),
  },
  { ref: 'DescribeConnectionsOnInterconnectRequest' },
)

export type DescribeConnectionsOnInterconnectRequest = Static<
  typeof DescribeConnectionsOnInterconnectRequestSchema
>

export const CustomerAgreementSchema = Type.Object(
  {
    agreementName: Type.Optional(
      Type.Intersect([
        AgreementNameSchema,
        Type.Any({ description: 'The name of the agreement.' }),
      ]),
    ),
    status: Type.Optional(
      Type.Intersect([
        StatusSchema,
        Type.Any({
          description:
            'The status of the customer agreement. This will be either <code>signed</code> or <code>unsigned</code> ',
        }),
      ]),
    ),
  },
  { ref: 'CustomerAgreement', description: 'The name and status of a customer agreement. ' },
)

export type CustomerAgreement = Static<typeof CustomerAgreementSchema>

export const AgreementListSchema = Type.Array(CustomerAgreementSchema, { ref: 'AgreementList' })

export type AgreementList = Static<typeof AgreementListSchema>

export const NniPartnerTypeSchema = Type.Union(
  [Type.Literal('v1'), Type.Literal('v2'), Type.Literal('nonPartner')],
  { ref: 'NniPartnerType' },
)

export type NniPartnerType = Static<typeof NniPartnerTypeSchema>

export const DescribeCustomerMetadataResponseSchema = Type.Object(
  {
    agreements: Type.Optional(
      Type.Intersect([
        AgreementListSchema,
        Type.Any({ description: 'The list of customer agreements.' }),
      ]),
    ),
    nniPartnerType: Type.Optional(
      Type.Intersect([
        NniPartnerTypeSchema,
        Type.Any({
          description:
            '<p>The type of network-to-network interface (NNI) partner. The partner type will be one of the following:</p> <ul> <li> <p>V1: This partner can only allocate 50Mbps, 100Mbps, 200Mbps, 300Mbps, 400Mbps, or 500Mbps subgigabit connections.</p> </li> <li> <p>V2: This partner can only allocate 1GB, 2GB, 5GB, or 10GB hosted connections.</p> </li> <li> <p>nonPartner: The customer is not a partner.</p> </li> </ul>',
        }),
      ]),
    ),
  },
  { ref: 'DescribeCustomerMetadataResponse' },
)

export type DescribeCustomerMetadataResponse = Static<typeof DescribeCustomerMetadataResponseSchema>

export const DirectConnectGatewayAssociationProposalListSchema = Type.Array(
  DirectConnectGatewayAssociationProposalSchema,
  { ref: 'DirectConnectGatewayAssociationProposalList' },
)

export type DirectConnectGatewayAssociationProposalList = Static<
  typeof DirectConnectGatewayAssociationProposalListSchema
>

export const PaginationTokenSchema = Type.String({ ref: 'PaginationToken' })

export type PaginationToken = Static<typeof PaginationTokenSchema>

export const DescribeDirectConnectGatewayAssociationProposalsResultSchema = Type.Object(
  {
    directConnectGatewayAssociationProposals: Type.Optional(
      Type.Intersect([
        DirectConnectGatewayAssociationProposalListSchema,
        Type.Any({ description: 'Describes the Direct Connect gateway association proposals.' }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        PaginationTokenSchema,
        Type.Any({
          description:
            'The token to use to retrieve the next page of results. This value is <code>null</code> when there are no more results to return.',
        }),
      ]),
    ),
  },
  { ref: 'DescribeDirectConnectGatewayAssociationProposalsResult' },
)

export type DescribeDirectConnectGatewayAssociationProposalsResult = Static<
  typeof DescribeDirectConnectGatewayAssociationProposalsResultSchema
>

export const AssociatedGatewayIdSchema = Type.String({ ref: 'AssociatedGatewayId' })

export type AssociatedGatewayId = Static<typeof AssociatedGatewayIdSchema>

export const MaxResultSetSizeSchema = Type.Integer({ ref: 'MaxResultSetSize' })

export type MaxResultSetSize = Static<typeof MaxResultSetSizeSchema>

export const DescribeDirectConnectGatewayAssociationProposalsRequestSchema = Type.Object(
  {
    directConnectGatewayId: Type.Optional(
      Type.Intersect([
        DirectConnectGatewayIdSchema,
        Type.Any({ description: 'The ID of the Direct Connect gateway.' }),
      ]),
    ),
    proposalId: Type.Optional(
      Type.Intersect([
        DirectConnectGatewayAssociationProposalIdSchema,
        Type.Any({ description: 'The ID of the proposal.' }),
      ]),
    ),
    associatedGatewayId: Type.Optional(
      Type.Intersect([
        AssociatedGatewayIdSchema,
        Type.Any({ description: 'The ID of the associated gateway.' }),
      ]),
    ),
    maxResults: Type.Optional(
      Type.Intersect([
        MaxResultSetSizeSchema,
        Type.Any({
          description:
            '<p>The maximum number of results to return with a single call. To retrieve the remaining results, make another call with the returned <code>nextToken</code> value.</p> <p>If <code>MaxResults</code> is given a value larger than 100, only 100 results are returned.</p>',
        }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        PaginationTokenSchema,
        Type.Any({ description: 'The token for the next page of results.' }),
      ]),
    ),
  },
  { ref: 'DescribeDirectConnectGatewayAssociationProposalsRequest' },
)

export type DescribeDirectConnectGatewayAssociationProposalsRequest = Static<
  typeof DescribeDirectConnectGatewayAssociationProposalsRequestSchema
>

export const DirectConnectGatewayAssociationListSchema = Type.Array(
  DirectConnectGatewayAssociationSchema,
  { ref: 'DirectConnectGatewayAssociationList' },
)

export type DirectConnectGatewayAssociationList = Static<
  typeof DirectConnectGatewayAssociationListSchema
>

export const DescribeDirectConnectGatewayAssociationsResultSchema = Type.Object(
  {
    directConnectGatewayAssociations: Type.Optional(
      Type.Intersect([
        DirectConnectGatewayAssociationListSchema,
        Type.Any({ description: 'Information about the associations.' }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        PaginationTokenSchema,
        Type.Any({ description: 'The token to retrieve the next page.' }),
      ]),
    ),
  },
  { ref: 'DescribeDirectConnectGatewayAssociationsResult' },
)

export type DescribeDirectConnectGatewayAssociationsResult = Static<
  typeof DescribeDirectConnectGatewayAssociationsResultSchema
>

export const DescribeDirectConnectGatewayAssociationsRequestSchema = Type.Object(
  {
    associationId: Type.Optional(
      Type.Intersect([
        DirectConnectGatewayAssociationIdSchema,
        Type.Any({ description: 'The ID of the Direct Connect gateway association.' }),
      ]),
    ),
    associatedGatewayId: Type.Optional(
      Type.Intersect([
        AssociatedGatewayIdSchema,
        Type.Any({ description: 'The ID of the associated gateway.' }),
      ]),
    ),
    directConnectGatewayId: Type.Optional(
      Type.Intersect([
        DirectConnectGatewayIdSchema,
        Type.Any({ description: 'The ID of the Direct Connect gateway.' }),
      ]),
    ),
    maxResults: Type.Optional(
      Type.Intersect([
        MaxResultSetSizeSchema,
        Type.Any({
          description:
            '<p>The maximum number of results to return with a single call. To retrieve the remaining results, make another call with the returned <code>nextToken</code> value.</p> <p>If <code>MaxResults</code> is given a value larger than 100, only 100 results are returned.</p>',
        }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        PaginationTokenSchema,
        Type.Any({
          description: 'The token provided in the previous call to retrieve the next page.',
        }),
      ]),
    ),
    virtualGatewayId: Type.Optional(
      Type.Intersect([
        VirtualGatewayIdSchema,
        Type.Any({ description: 'The ID of the virtual private gateway or transit gateway.' }),
      ]),
    ),
  },
  { ref: 'DescribeDirectConnectGatewayAssociationsRequest' },
)

export type DescribeDirectConnectGatewayAssociationsRequest = Static<
  typeof DescribeDirectConnectGatewayAssociationsRequestSchema
>

export const VirtualInterfaceRegionSchema = Type.String({ ref: 'VirtualInterfaceRegion' })

export type VirtualInterfaceRegion = Static<typeof VirtualInterfaceRegionSchema>

export const DirectConnectGatewayAttachmentStateSchema = Type.Union(
  [
    Type.Literal('attaching'),
    Type.Literal('attached'),
    Type.Literal('detaching'),
    Type.Literal('detached'),
  ],
  { ref: 'DirectConnectGatewayAttachmentState' },
)

export type DirectConnectGatewayAttachmentState = Static<
  typeof DirectConnectGatewayAttachmentStateSchema
>

export const DirectConnectGatewayAttachmentTypeSchema = Type.Union(
  [Type.Literal('TransitVirtualInterface'), Type.Literal('PrivateVirtualInterface')],
  { ref: 'DirectConnectGatewayAttachmentType' },
)

export type DirectConnectGatewayAttachmentType = Static<
  typeof DirectConnectGatewayAttachmentTypeSchema
>

export const DirectConnectGatewayAttachmentSchema = Type.Object(
  {
    directConnectGatewayId: Type.Optional(
      Type.Intersect([
        DirectConnectGatewayIdSchema,
        Type.Any({ description: 'The ID of the Direct Connect gateway.' }),
      ]),
    ),
    virtualInterfaceId: Type.Optional(
      Type.Intersect([
        VirtualInterfaceIdSchema,
        Type.Any({ description: 'The ID of the virtual interface.' }),
      ]),
    ),
    virtualInterfaceRegion: Type.Optional(
      Type.Intersect([
        VirtualInterfaceRegionSchema,
        Type.Any({
          description: 'The Amazon Web Services Region where the virtual interface is located.',
        }),
      ]),
    ),
    virtualInterfaceOwnerAccount: Type.Optional(
      Type.Intersect([
        OwnerAccountSchema,
        Type.Any({
          description: 'The ID of the Amazon Web Services account that owns the virtual interface.',
        }),
      ]),
    ),
    attachmentState: Type.Optional(
      Type.Intersect([
        DirectConnectGatewayAttachmentStateSchema,
        Type.Any({
          description:
            '<p>The state of the attachment. The following are the possible values:</p> <ul> <li> <p> <code>attaching</code>: The initial state after a virtual interface is created using the Direct Connect gateway.</p> </li> <li> <p> <code>attached</code>: The Direct Connect gateway and virtual interface are attached and ready to pass traffic.</p> </li> <li> <p> <code>detaching</code>: The initial state after calling <a>DeleteVirtualInterface</a>.</p> </li> <li> <p> <code>detached</code>: The virtual interface is detached from the Direct Connect gateway. Traffic flow between the Direct Connect gateway and virtual interface is stopped.</p> </li> </ul>',
        }),
      ]),
    ),
    attachmentType: Type.Optional(
      Type.Intersect([
        DirectConnectGatewayAttachmentTypeSchema,
        Type.Any({ description: 'The type of attachment.' }),
      ]),
    ),
    stateChangeError: Type.Optional(
      Type.Intersect([
        StateChangeErrorSchema,
        Type.Any({ description: 'The error message if the state of an object failed to advance.' }),
      ]),
    ),
  },
  {
    ref: 'DirectConnectGatewayAttachment',
    description:
      'Information about an attachment between a Direct Connect gateway and a virtual interface.',
  },
)

export type DirectConnectGatewayAttachment = Static<typeof DirectConnectGatewayAttachmentSchema>

export const DirectConnectGatewayAttachmentListSchema = Type.Array(
  DirectConnectGatewayAttachmentSchema,
  { ref: 'DirectConnectGatewayAttachmentList' },
)

export type DirectConnectGatewayAttachmentList = Static<
  typeof DirectConnectGatewayAttachmentListSchema
>

export const DescribeDirectConnectGatewayAttachmentsResultSchema = Type.Object(
  {
    directConnectGatewayAttachments: Type.Optional(
      Type.Intersect([
        DirectConnectGatewayAttachmentListSchema,
        Type.Any({ description: 'The attachments.' }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        PaginationTokenSchema,
        Type.Any({ description: 'The token to retrieve the next page.' }),
      ]),
    ),
  },
  { ref: 'DescribeDirectConnectGatewayAttachmentsResult' },
)

export type DescribeDirectConnectGatewayAttachmentsResult = Static<
  typeof DescribeDirectConnectGatewayAttachmentsResultSchema
>

export const DescribeDirectConnectGatewayAttachmentsRequestSchema = Type.Object(
  {
    directConnectGatewayId: Type.Optional(
      Type.Intersect([
        DirectConnectGatewayIdSchema,
        Type.Any({ description: 'The ID of the Direct Connect gateway.' }),
      ]),
    ),
    virtualInterfaceId: Type.Optional(
      Type.Intersect([
        VirtualInterfaceIdSchema,
        Type.Any({ description: 'The ID of the virtual interface.' }),
      ]),
    ),
    maxResults: Type.Optional(
      Type.Intersect([
        MaxResultSetSizeSchema,
        Type.Any({
          description:
            '<p>The maximum number of results to return with a single call. To retrieve the remaining results, make another call with the returned <code>nextToken</code> value.</p> <p>If <code>MaxResults</code> is given a value larger than 100, only 100 results are returned.</p>',
        }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        PaginationTokenSchema,
        Type.Any({
          description: 'The token provided in the previous call to retrieve the next page.',
        }),
      ]),
    ),
  },
  { ref: 'DescribeDirectConnectGatewayAttachmentsRequest' },
)

export type DescribeDirectConnectGatewayAttachmentsRequest = Static<
  typeof DescribeDirectConnectGatewayAttachmentsRequestSchema
>

export const DirectConnectGatewayListSchema = Type.Array(DirectConnectGatewaySchema, {
  ref: 'DirectConnectGatewayList',
})

export type DirectConnectGatewayList = Static<typeof DirectConnectGatewayListSchema>

export const DescribeDirectConnectGatewaysResultSchema = Type.Object(
  {
    directConnectGateways: Type.Optional(
      Type.Intersect([
        DirectConnectGatewayListSchema,
        Type.Any({ description: 'The Direct Connect gateways.' }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        PaginationTokenSchema,
        Type.Any({ description: 'The token to retrieve the next page.' }),
      ]),
    ),
  },
  { ref: 'DescribeDirectConnectGatewaysResult' },
)

export type DescribeDirectConnectGatewaysResult = Static<
  typeof DescribeDirectConnectGatewaysResultSchema
>

export const DescribeDirectConnectGatewaysRequestSchema = Type.Object(
  {
    directConnectGatewayId: Type.Optional(
      Type.Intersect([
        DirectConnectGatewayIdSchema,
        Type.Any({ description: 'The ID of the Direct Connect gateway.' }),
      ]),
    ),
    maxResults: Type.Optional(
      Type.Intersect([
        MaxResultSetSizeSchema,
        Type.Any({
          description:
            '<p>The maximum number of results to return with a single call. To retrieve the remaining results, make another call with the returned <code>nextToken</code> value.</p> <p>If <code>MaxResults</code> is given a value larger than 100, only 100 results are returned.</p>',
        }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        PaginationTokenSchema,
        Type.Any({
          description: 'The token provided in the previous call to retrieve the next page.',
        }),
      ]),
    ),
  },
  { ref: 'DescribeDirectConnectGatewaysRequest' },
)

export type DescribeDirectConnectGatewaysRequest = Static<
  typeof DescribeDirectConnectGatewaysRequestSchema
>

export const DescribeHostedConnectionsRequestSchema = Type.Object(
  {
    connectionId: Type.Intersect([
      ConnectionIdSchema,
      Type.Any({ description: 'The ID of the interconnect or LAG.' }),
    ]),
  },
  { ref: 'DescribeHostedConnectionsRequest' },
)

export type DescribeHostedConnectionsRequest = Static<typeof DescribeHostedConnectionsRequestSchema>

export const DescribeInterconnectLoaResponseSchema = Type.Object(
  {
    loa: Type.Optional(
      Type.Intersect([
        LoaSchema,
        Type.Any({
          description: 'The Letter of Authorization - Connecting Facility Assignment (LOA-CFA).',
        }),
      ]),
    ),
  },
  { ref: 'DescribeInterconnectLoaResponse' },
)

export type DescribeInterconnectLoaResponse = Static<typeof DescribeInterconnectLoaResponseSchema>

export const DescribeInterconnectLoaRequestSchema = Type.Object(
  {
    interconnectId: Type.Intersect([
      InterconnectIdSchema,
      Type.Any({ description: 'The ID of the interconnect.' }),
    ]),
    providerName: Type.Optional(
      Type.Intersect([
        ProviderNameSchema,
        Type.Any({
          description:
            'The name of the service provider who establishes connectivity on your behalf. If you supply this parameter, the LOA-CFA lists the provider name alongside your company name as the requester of the cross connect.',
        }),
      ]),
    ),
    loaContentType: Type.Optional(
      Type.Intersect([
        LoaContentTypeSchema,
        Type.Any({
          description:
            'The standard media type for the LOA-CFA document. The only supported value is application/pdf.',
        }),
      ]),
    ),
  },
  { ref: 'DescribeInterconnectLoaRequest' },
)

export type DescribeInterconnectLoaRequest = Static<typeof DescribeInterconnectLoaRequestSchema>

export const InterconnectListSchema = Type.Array(InterconnectSchema, { ref: 'InterconnectList' })

export type InterconnectList = Static<typeof InterconnectListSchema>

export const InterconnectsSchema = Type.Object(
  {
    interconnects: Type.Optional(
      Type.Intersect([InterconnectListSchema, Type.Any({ description: 'The interconnects.' })]),
    ),
  },
  { ref: 'Interconnects' },
)

export type Interconnects = Static<typeof InterconnectsSchema>

export const DescribeInterconnectsRequestSchema = Type.Object(
  {
    interconnectId: Type.Optional(
      Type.Intersect([
        InterconnectIdSchema,
        Type.Any({ description: 'The ID of the interconnect.' }),
      ]),
    ),
  },
  { ref: 'DescribeInterconnectsRequest' },
)

export type DescribeInterconnectsRequest = Static<typeof DescribeInterconnectsRequestSchema>

export const LagListSchema = Type.Array(LagSchema, { ref: 'LagList' })

export type LagList = Static<typeof LagListSchema>

export const LagsSchema = Type.Object(
  { lags: Type.Optional(Type.Intersect([LagListSchema, Type.Any({ description: 'The LAGs.' })])) },
  { ref: 'Lags' },
)

export type Lags = Static<typeof LagsSchema>

export const DescribeLagsRequestSchema = Type.Object(
  {
    lagId: Type.Optional(
      Type.Intersect([LagIdSchema, Type.Any({ description: 'The ID of the LAG.' })]),
    ),
  },
  { ref: 'DescribeLagsRequest' },
)

export type DescribeLagsRequest = Static<typeof DescribeLagsRequestSchema>

export const DescribeLoaRequestSchema = Type.Object(
  {
    connectionId: Type.Intersect([
      ConnectionIdSchema,
      Type.Any({ description: 'The ID of a connection, LAG, or interconnect.' }),
    ]),
    providerName: Type.Optional(
      Type.Intersect([
        ProviderNameSchema,
        Type.Any({
          description:
            'The name of the service provider who establishes connectivity on your behalf. If you specify this parameter, the LOA-CFA lists the provider name alongside your company name as the requester of the cross connect.',
        }),
      ]),
    ),
    loaContentType: Type.Optional(
      Type.Intersect([
        LoaContentTypeSchema,
        Type.Any({
          description:
            'The standard media type for the LOA-CFA document. The only supported value is application/pdf.',
        }),
      ]),
    ),
  },
  { ref: 'DescribeLoaRequest' },
)

export type DescribeLoaRequest = Static<typeof DescribeLoaRequestSchema>

export const LocationNameSchema = Type.String({ ref: 'LocationName' })

export type LocationName = Static<typeof LocationNameSchema>

export const PortSpeedSchema = Type.String({ ref: 'PortSpeed' })

export type PortSpeed = Static<typeof PortSpeedSchema>

export const AvailablePortSpeedsSchema = Type.Array(PortSpeedSchema, { ref: 'AvailablePortSpeeds' })

export type AvailablePortSpeeds = Static<typeof AvailablePortSpeedsSchema>

export const ProviderListSchema = Type.Array(ProviderNameSchema, { ref: 'ProviderList' })

export type ProviderList = Static<typeof ProviderListSchema>

export const AvailableMacSecPortSpeedsSchema = Type.Array(PortSpeedSchema, {
  ref: 'AvailableMacSecPortSpeeds',
})

export type AvailableMacSecPortSpeeds = Static<typeof AvailableMacSecPortSpeedsSchema>

export const LocationSchema = Type.Object(
  {
    locationCode: Type.Optional(
      Type.Intersect([LocationCodeSchema, Type.Any({ description: 'The code for the location.' })]),
    ),
    locationName: Type.Optional(
      Type.Intersect([
        LocationNameSchema,
        Type.Any({
          description:
            'The name of the location. This includes the name of the colocation partner and the physical site of the building.',
        }),
      ]),
    ),
    region: Type.Optional(
      Type.Intersect([
        RegionSchema,
        Type.Any({ description: 'The Amazon Web Services Region for the location.' }),
      ]),
    ),
    availablePortSpeeds: Type.Optional(
      Type.Intersect([
        AvailablePortSpeedsSchema,
        Type.Any({ description: 'The available port speeds for the location.' }),
      ]),
    ),
    availableProviders: Type.Optional(
      Type.Intersect([
        ProviderListSchema,
        Type.Any({ description: 'The name of the service provider for the location.' }),
      ]),
    ),
    availableMacSecPortSpeeds: Type.Optional(
      Type.Intersect([
        AvailableMacSecPortSpeedsSchema,
        Type.Any({
          description: 'The available MAC Security (MACsec) port speeds for the location.',
        }),
      ]),
    ),
  },
  { ref: 'Location', description: 'Information about an Direct Connect location.' },
)

export type Location = Static<typeof LocationSchema>

export const LocationListSchema = Type.Array(LocationSchema, { ref: 'LocationList' })

export type LocationList = Static<typeof LocationListSchema>

export const LocationsSchema = Type.Object(
  {
    locations: Type.Optional(
      Type.Intersect([LocationListSchema, Type.Any({ description: 'The locations.' })]),
    ),
  },
  { ref: 'Locations' },
)

export type Locations = Static<typeof LocationsSchema>

export const VendorSchema = Type.String({ ref: 'Vendor' })

export type Vendor = Static<typeof VendorSchema>

export const PlatformSchema = Type.String({ ref: 'Platform' })

export type Platform = Static<typeof PlatformSchema>

export const SoftwareSchema = Type.String({ ref: 'Software' })

export type Software = Static<typeof SoftwareSchema>

export const XsltTemplateNameSchema = Type.String({ ref: 'XsltTemplateName' })

export type XsltTemplateName = Static<typeof XsltTemplateNameSchema>

export const XsltTemplateNameForMacSecSchema = Type.String({ ref: 'XsltTemplateNameForMacSec' })

export type XsltTemplateNameForMacSec = Static<typeof XsltTemplateNameForMacSecSchema>

export const RouterTypeIdentifierSchema = Type.String({ ref: 'RouterTypeIdentifier' })

export type RouterTypeIdentifier = Static<typeof RouterTypeIdentifierSchema>

export const RouterTypeSchema = Type.Object(
  {
    vendor: Type.Optional(
      Type.Intersect([
        VendorSchema,
        Type.Any({ description: "The vendor for the virtual interface's router." }),
      ]),
    ),
    platform: Type.Optional(
      Type.Intersect([
        PlatformSchema,
        Type.Any({ description: 'The virtual interface router platform.' }),
      ]),
    ),
    software: Type.Optional(
      Type.Intersect([SoftwareSchema, Type.Any({ description: 'The router software. ' })]),
    ),
    xsltTemplateName: Type.Optional(
      Type.Intersect([
        XsltTemplateNameSchema,
        Type.Any({ description: "The template for the virtual interface's router." }),
      ]),
    ),
    xsltTemplateNameForMacSec: Type.Optional(
      Type.Intersect([
        XsltTemplateNameForMacSecSchema,
        Type.Any({
          description: "The MAC Security (MACsec) template for the virtual interface's router.",
        }),
      ]),
    ),
    routerTypeIdentifier: Type.Optional(
      Type.Intersect([
        RouterTypeIdentifierSchema,
        Type.Any({
          description:
            'Identifies the router by a combination of vendor, platform, and software version. For example, <code>CiscoSystemsInc-2900SeriesRouters-IOS124</code>.',
        }),
      ]),
    ),
  },
  { ref: 'RouterType', description: 'Information about the virtual router.' },
)

export type RouterType = Static<typeof RouterTypeSchema>

export const DescribeRouterConfigurationResponseSchema = Type.Object(
  {
    customerRouterConfig: Type.Optional(
      Type.Intersect([
        RouterConfigSchema,
        Type.Any({ description: 'The customer router configuration.' }),
      ]),
    ),
    router: Type.Optional(
      Type.Intersect([
        RouterTypeSchema,
        Type.Any({ description: 'The details about the router.' }),
      ]),
    ),
    virtualInterfaceId: Type.Optional(
      Type.Intersect([
        VirtualInterfaceIdSchema,
        Type.Any({ description: 'The ID assigned to the virtual interface.' }),
      ]),
    ),
    virtualInterfaceName: Type.Optional(
      Type.Intersect([
        VirtualInterfaceNameSchema,
        Type.Any({ description: "Provides the details about a virtual interface's router." }),
      ]),
    ),
  },
  { ref: 'DescribeRouterConfigurationResponse' },
)

export type DescribeRouterConfigurationResponse = Static<
  typeof DescribeRouterConfigurationResponseSchema
>

export const DescribeRouterConfigurationRequestSchema = Type.Object(
  {
    virtualInterfaceId: Type.Intersect([
      VirtualInterfaceIdSchema,
      Type.Any({ description: 'The ID of the virtual interface.' }),
    ]),
    routerTypeIdentifier: Type.Optional(
      Type.Intersect([
        RouterTypeIdentifierSchema,
        Type.Any({
          description:
            'Identifies the router by a combination of vendor, platform, and software version. For example, <code>CiscoSystemsInc-2900SeriesRouters-IOS124</code>.',
        }),
      ]),
    ),
  },
  {
    ref: 'DescribeRouterConfigurationRequest',
    description: "Provides the details about a virtual interface's router.",
  },
)

export type DescribeRouterConfigurationRequest = Static<
  typeof DescribeRouterConfigurationRequestSchema
>

export const ResourceArnSchema = Type.String({ ref: 'ResourceArn' })

export type ResourceArn = Static<typeof ResourceArnSchema>

export const ResourceTagSchema = Type.Object(
  {
    resourceArn: Type.Optional(
      Type.Intersect([
        ResourceArnSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the resource.' }),
      ]),
    ),
    tags: Type.Optional(Type.Intersect([TagListSchema, Type.Any({ description: 'The tags.' })])),
  },
  {
    ref: 'ResourceTag',
    description: 'Information about a tag associated with an Direct Connect resource.',
  },
)

export type ResourceTag = Static<typeof ResourceTagSchema>

export const ResourceTagListSchema = Type.Array(ResourceTagSchema, { ref: 'ResourceTagList' })

export type ResourceTagList = Static<typeof ResourceTagListSchema>

export const DescribeTagsResponseSchema = Type.Object(
  {
    resourceTags: Type.Optional(
      Type.Intersect([
        ResourceTagListSchema,
        Type.Any({ description: 'Information about the tags.' }),
      ]),
    ),
  },
  { ref: 'DescribeTagsResponse' },
)

export type DescribeTagsResponse = Static<typeof DescribeTagsResponseSchema>

export const ResourceArnListSchema = Type.Array(ResourceArnSchema, { ref: 'ResourceArnList' })

export type ResourceArnList = Static<typeof ResourceArnListSchema>

export const DescribeTagsRequestSchema = Type.Object(
  {
    resourceArns: Type.Intersect([
      ResourceArnListSchema,
      Type.Any({ description: 'The Amazon Resource Names (ARNs) of the resources.' }),
    ]),
  },
  { ref: 'DescribeTagsRequest' },
)

export type DescribeTagsRequest = Static<typeof DescribeTagsRequestSchema>

export const VirtualGatewayStateSchema = Type.String({ ref: 'VirtualGatewayState' })

export type VirtualGatewayState = Static<typeof VirtualGatewayStateSchema>

export const VirtualGatewaySchema = Type.Object(
  {
    virtualGatewayId: Type.Optional(
      Type.Intersect([
        VirtualGatewayIdSchema,
        Type.Any({ description: 'The ID of the virtual private gateway.' }),
      ]),
    ),
    virtualGatewayState: Type.Optional(
      Type.Intersect([
        VirtualGatewayStateSchema,
        Type.Any({
          description:
            '<p>The state of the virtual private gateway. The following are the possible values:</p> <ul> <li> <p> <code>pending</code>: Initial state after creating the virtual private gateway.</p> </li> <li> <p> <code>available</code>: Ready for use by a private virtual interface.</p> </li> <li> <p> <code>deleting</code>: Initial state after deleting the virtual private gateway.</p> </li> <li> <p> <code>deleted</code>: The virtual private gateway is deleted. The private virtual interface is unable to send traffic over this gateway.</p> </li> </ul>',
        }),
      ]),
    ),
  },
  {
    ref: 'VirtualGateway',
    description: 'Information about a virtual private gateway for a private virtual interface.',
  },
)

export type VirtualGateway = Static<typeof VirtualGatewaySchema>

export const VirtualGatewayListSchema = Type.Array(VirtualGatewaySchema, {
  ref: 'VirtualGatewayList',
})

export type VirtualGatewayList = Static<typeof VirtualGatewayListSchema>

export const VirtualGatewaysSchema = Type.Object(
  {
    virtualGateways: Type.Optional(
      Type.Intersect([
        VirtualGatewayListSchema,
        Type.Any({ description: 'The virtual private gateways.' }),
      ]),
    ),
  },
  { ref: 'VirtualGateways' },
)

export type VirtualGateways = Static<typeof VirtualGatewaysSchema>

export const VirtualInterfaceListSchema = Type.Array(VirtualInterfaceSchema, {
  ref: 'VirtualInterfaceList',
})

export type VirtualInterfaceList = Static<typeof VirtualInterfaceListSchema>

export const VirtualInterfacesSchema = Type.Object(
  {
    virtualInterfaces: Type.Optional(
      Type.Intersect([
        VirtualInterfaceListSchema,
        Type.Any({ description: 'The virtual interfaces' }),
      ]),
    ),
  },
  { ref: 'VirtualInterfaces' },
)

export type VirtualInterfaces = Static<typeof VirtualInterfacesSchema>

export const DescribeVirtualInterfacesRequestSchema = Type.Object(
  {
    connectionId: Type.Optional(
      Type.Intersect([ConnectionIdSchema, Type.Any({ description: 'The ID of the connection.' })]),
    ),
    virtualInterfaceId: Type.Optional(
      Type.Intersect([
        VirtualInterfaceIdSchema,
        Type.Any({ description: 'The ID of the virtual interface.' }),
      ]),
    ),
  },
  { ref: 'DescribeVirtualInterfacesRequest' },
)

export type DescribeVirtualInterfacesRequest = Static<typeof DescribeVirtualInterfacesRequestSchema>

export const DisassociateConnectionFromLagRequestSchema = Type.Object(
  {
    connectionId: Type.Intersect([
      ConnectionIdSchema,
      Type.Any({ description: 'The ID of the connection.' }),
    ]),
    lagId: Type.Intersect([LagIdSchema, Type.Any({ description: 'The ID of the LAG.' })]),
  },
  { ref: 'DisassociateConnectionFromLagRequest' },
)

export type DisassociateConnectionFromLagRequest = Static<
  typeof DisassociateConnectionFromLagRequestSchema
>

export const DisassociateMacSecKeyResponseSchema = Type.Object(
  {
    connectionId: Type.Optional(
      Type.Intersect([
        ConnectionIdSchema,
        Type.Any({
          description:
            'The ID of the dedicated connection (dxcon-xxxx), or the ID of the LAG (dxlag-xxxx).',
        }),
      ]),
    ),
    macSecKeys: Type.Optional(
      Type.Intersect([
        MacSecKeyListSchema,
        Type.Any({
          description:
            'The MAC Security (MACsec) security keys no longer associated with the dedicated connection.',
        }),
      ]),
    ),
  },
  { ref: 'DisassociateMacSecKeyResponse' },
)

export type DisassociateMacSecKeyResponse = Static<typeof DisassociateMacSecKeyResponseSchema>

export const DisassociateMacSecKeyRequestSchema = Type.Object(
  {
    connectionId: Type.Intersect([
      ConnectionIdSchema,
      Type.Any({
        description:
          '<p>The ID of the dedicated connection (dxcon-xxxx), or the ID of the LAG (dxlag-xxxx).</p> <p>You can use <a>DescribeConnections</a> or <a>DescribeLags</a> to retrieve connection ID.</p>',
      }),
    ]),
    secretARN: Type.Intersect([
      SecretARNSchema,
      Type.Any({
        description:
          '<p>The Amazon Resource Name (ARN) of the MAC Security (MACsec) secret key.</p> <p>You can use <a>DescribeConnections</a> to retrieve the ARN of the MAC Security (MACsec) secret key.</p>',
      }),
    ]),
  },
  { ref: 'DisassociateMacSecKeyRequest' },
)

export type DisassociateMacSecKeyRequest = Static<typeof DisassociateMacSecKeyRequestSchema>

export const TestIdSchema = Type.String({ ref: 'TestId' })

export type TestId = Static<typeof TestIdSchema>

export const BGPPeerIdListSchema = Type.Array(BGPPeerIdSchema, { ref: 'BGPPeerIdList' })

export type BGPPeerIdList = Static<typeof BGPPeerIdListSchema>

export const FailureTestHistoryStatusSchema = Type.String({ ref: 'FailureTestHistoryStatus' })

export type FailureTestHistoryStatus = Static<typeof FailureTestHistoryStatusSchema>

export const TestDurationSchema = Type.Integer({ ref: 'TestDuration' })

export type TestDuration = Static<typeof TestDurationSchema>

export const StartTimeSchema = Type.String({ ref: 'StartTime', format: 'date-time' })

export type StartTime = Static<typeof StartTimeSchema>

export const EndTimeSchema = Type.String({ ref: 'EndTime', format: 'date-time' })

export type EndTime = Static<typeof EndTimeSchema>

export const VirtualInterfaceTestHistorySchema = Type.Object(
  {
    testId: Type.Optional(
      Type.Intersect([
        TestIdSchema,
        Type.Any({ description: 'The ID of the virtual interface failover test.' }),
      ]),
    ),
    virtualInterfaceId: Type.Optional(
      Type.Intersect([
        VirtualInterfaceIdSchema,
        Type.Any({ description: 'The ID of the tested virtual interface.' }),
      ]),
    ),
    bgpPeers: Type.Optional(
      Type.Intersect([
        BGPPeerIdListSchema,
        Type.Any({
          description:
            'The BGP peers that were put in the DOWN state as part of the virtual interface failover test.',
        }),
      ]),
    ),
    status: Type.Optional(
      Type.Intersect([
        FailureTestHistoryStatusSchema,
        Type.Any({ description: 'The status of the virtual interface failover test.' }),
      ]),
    ),
    ownerAccount: Type.Optional(
      Type.Intersect([
        OwnerAccountSchema,
        Type.Any({ description: 'The owner ID of the tested virtual interface.' }),
      ]),
    ),
    testDurationInMinutes: Type.Optional(
      Type.Intersect([
        TestDurationSchema,
        Type.Any({
          description: 'The time that the virtual interface failover test ran in minutes.',
        }),
      ]),
    ),
    startTime: Type.Optional(
      Type.Intersect([
        StartTimeSchema,
        Type.Any({ description: 'The time that the virtual interface moves to the DOWN state.' }),
      ]),
    ),
    endTime: Type.Optional(
      Type.Intersect([
        EndTimeSchema,
        Type.Any({
          description: 'The time that the virtual interface moves out of the DOWN state.',
        }),
      ]),
    ),
  },
  {
    ref: 'VirtualInterfaceTestHistory',
    description: 'Information about the virtual interface failover test.',
  },
)

export type VirtualInterfaceTestHistory = Static<typeof VirtualInterfaceTestHistorySchema>

export const VirtualInterfaceTestHistoryListSchema = Type.Array(VirtualInterfaceTestHistorySchema, {
  ref: 'VirtualInterfaceTestHistoryList',
})

export type VirtualInterfaceTestHistoryList = Static<typeof VirtualInterfaceTestHistoryListSchema>

export const ListVirtualInterfaceTestHistoryResponseSchema = Type.Object(
  {
    virtualInterfaceTestHistory: Type.Optional(
      Type.Intersect([
        VirtualInterfaceTestHistoryListSchema,
        Type.Any({ description: 'The ID of the tested virtual interface.' }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        PaginationTokenSchema,
        Type.Any({
          description:
            'The token to use to retrieve the next page of results. This value is <code>null</code> when there are no more results to return.',
        }),
      ]),
    ),
  },
  { ref: 'ListVirtualInterfaceTestHistoryResponse' },
)

export type ListVirtualInterfaceTestHistoryResponse = Static<
  typeof ListVirtualInterfaceTestHistoryResponseSchema
>

export const ListVirtualInterfaceTestHistoryRequestSchema = Type.Object(
  {
    testId: Type.Optional(
      Type.Intersect([
        TestIdSchema,
        Type.Any({ description: 'The ID of the virtual interface failover test.' }),
      ]),
    ),
    virtualInterfaceId: Type.Optional(
      Type.Intersect([
        VirtualInterfaceIdSchema,
        Type.Any({ description: 'The ID of the virtual interface that was tested.' }),
      ]),
    ),
    bgpPeers: Type.Optional(
      Type.Intersect([
        BGPPeerIdListSchema,
        Type.Any({
          description:
            'The BGP peers that were placed in the DOWN state during the virtual interface failover test.',
        }),
      ]),
    ),
    status: Type.Optional(
      Type.Intersect([
        FailureTestHistoryStatusSchema,
        Type.Any({ description: 'The status of the virtual interface failover test.' }),
      ]),
    ),
    maxResults: Type.Optional(
      Type.Intersect([
        MaxResultSetSizeSchema,
        Type.Any({
          description:
            '<p>The maximum number of results to return with a single call. To retrieve the remaining results, make another call with the returned <code>nextToken</code> value.</p> <p>If <code>MaxResults</code> is given a value larger than 100, only 100 results are returned.</p>',
        }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        PaginationTokenSchema,
        Type.Any({ description: 'The token for the next page of results.' }),
      ]),
    ),
  },
  { ref: 'ListVirtualInterfaceTestHistoryRequest' },
)

export type ListVirtualInterfaceTestHistoryRequest = Static<
  typeof ListVirtualInterfaceTestHistoryRequestSchema
>

export const StartBgpFailoverTestResponseSchema = Type.Object(
  {
    virtualInterfaceTest: Type.Optional(
      Type.Intersect([
        VirtualInterfaceTestHistorySchema,
        Type.Any({ description: 'Information about the virtual interface failover test.' }),
      ]),
    ),
  },
  { ref: 'StartBgpFailoverTestResponse' },
)

export type StartBgpFailoverTestResponse = Static<typeof StartBgpFailoverTestResponseSchema>

export const StartBgpFailoverTestRequestSchema = Type.Object(
  {
    virtualInterfaceId: Type.Intersect([
      VirtualInterfaceIdSchema,
      Type.Any({ description: 'The ID of the virtual interface you want to test.' }),
    ]),
    bgpPeers: Type.Optional(
      Type.Intersect([
        BGPPeerIdListSchema,
        Type.Any({ description: 'The BGP peers to place in the DOWN state.' }),
      ]),
    ),
    testDurationInMinutes: Type.Optional(
      Type.Intersect([
        TestDurationSchema,
        Type.Any({
          description:
            '<p>The time in minutes that the virtual interface failover test will last.</p> <p>Maximum value: 4,320 minutes (72 hours).</p> <p>Default: 180 minutes (3 hours).</p>',
        }),
      ]),
    ),
  },
  { ref: 'StartBgpFailoverTestRequest' },
)

export type StartBgpFailoverTestRequest = Static<typeof StartBgpFailoverTestRequestSchema>

export const StopBgpFailoverTestResponseSchema = Type.Object(
  {
    virtualInterfaceTest: Type.Optional(
      Type.Intersect([
        VirtualInterfaceTestHistorySchema,
        Type.Any({ description: 'Information about the virtual interface failover test.' }),
      ]),
    ),
  },
  { ref: 'StopBgpFailoverTestResponse' },
)

export type StopBgpFailoverTestResponse = Static<typeof StopBgpFailoverTestResponseSchema>

export const StopBgpFailoverTestRequestSchema = Type.Object(
  {
    virtualInterfaceId: Type.Intersect([
      VirtualInterfaceIdSchema,
      Type.Any({ description: 'The ID of the virtual interface you no longer want to test.' }),
    ]),
  },
  { ref: 'StopBgpFailoverTestRequest' },
)

export type StopBgpFailoverTestRequest = Static<typeof StopBgpFailoverTestRequestSchema>

export const TagResourceResponseSchema = Type.Object({}, { ref: 'TagResourceResponse' })

export type TagResourceResponse = Static<typeof TagResourceResponseSchema>

export const TagResourceRequestSchema = Type.Object(
  {
    resourceArn: Type.Intersect([
      ResourceArnSchema,
      Type.Any({ description: 'The Amazon Resource Name (ARN) of the resource.' }),
    ]),
    tags: Type.Intersect([TagListSchema, Type.Any({ description: 'The tags to add.' })]),
  },
  { ref: 'TagResourceRequest' },
)

export type TagResourceRequest = Static<typeof TagResourceRequestSchema>

export const UntagResourceResponseSchema = Type.Object({}, { ref: 'UntagResourceResponse' })

export type UntagResourceResponse = Static<typeof UntagResourceResponseSchema>

export const TagKeyListSchema = Type.Array(TagKeySchema, { ref: 'TagKeyList' })

export type TagKeyList = Static<typeof TagKeyListSchema>

export const UntagResourceRequestSchema = Type.Object(
  {
    resourceArn: Type.Intersect([
      ResourceArnSchema,
      Type.Any({ description: 'The Amazon Resource Name (ARN) of the resource.' }),
    ]),
    tagKeys: Type.Intersect([
      TagKeyListSchema,
      Type.Any({ description: 'The tag keys of the tags to remove.' }),
    ]),
  },
  { ref: 'UntagResourceRequest' },
)

export type UntagResourceRequest = Static<typeof UntagResourceRequestSchema>

export const UpdateConnectionRequestSchema = Type.Object(
  {
    connectionId: Type.Intersect([
      ConnectionIdSchema,
      Type.Any({
        description:
          '<p>The ID of the dedicated connection.</p> <p>You can use <a>DescribeConnections</a> to retrieve the connection ID.</p>',
      }),
    ]),
    connectionName: Type.Optional(
      Type.Intersect([
        ConnectionNameSchema,
        Type.Any({ description: 'The name of the connection.' }),
      ]),
    ),
    encryptionMode: Type.Optional(
      Type.Intersect([
        EncryptionModeSchema,
        Type.Any({
          description:
            '<p>The connection MAC Security (MACsec) encryption mode.</p> <p>The valid values are <code>no_encrypt</code>, <code>should_encrypt</code>, and <code>must_encrypt</code>.</p>',
        }),
      ]),
    ),
  },
  { ref: 'UpdateConnectionRequest' },
)

export type UpdateConnectionRequest = Static<typeof UpdateConnectionRequestSchema>

export const UpdateDirectConnectGatewayResponseSchema = Type.Object(
  { directConnectGateway: Type.Optional(DirectConnectGatewaySchema) },
  { ref: 'UpdateDirectConnectGatewayResponse' },
)

export type UpdateDirectConnectGatewayResponse = Static<
  typeof UpdateDirectConnectGatewayResponseSchema
>

export const UpdateDirectConnectGatewayRequestSchema = Type.Object(
  {
    directConnectGatewayId: Type.Intersect([
      DirectConnectGatewayIdSchema,
      Type.Any({ description: 'The ID of the Direct Connect gateway to update.' }),
    ]),
    newDirectConnectGatewayName: Type.Intersect([
      DirectConnectGatewayNameSchema,
      Type.Any({ description: 'The new name for the Direct Connect gateway.' }),
    ]),
  },
  { ref: 'UpdateDirectConnectGatewayRequest' },
)

export type UpdateDirectConnectGatewayRequest = Static<
  typeof UpdateDirectConnectGatewayRequestSchema
>

export const UpdateDirectConnectGatewayAssociationResultSchema = Type.Object(
  { directConnectGatewayAssociation: Type.Optional(DirectConnectGatewayAssociationSchema) },
  { ref: 'UpdateDirectConnectGatewayAssociationResult' },
)

export type UpdateDirectConnectGatewayAssociationResult = Static<
  typeof UpdateDirectConnectGatewayAssociationResultSchema
>

export const UpdateDirectConnectGatewayAssociationRequestSchema = Type.Object(
  {
    associationId: Type.Optional(
      Type.Intersect([
        DirectConnectGatewayAssociationIdSchema,
        Type.Any({ description: 'The ID of the Direct Connect gateway association.' }),
      ]),
    ),
    addAllowedPrefixesToDirectConnectGateway: Type.Optional(
      Type.Intersect([
        RouteFilterPrefixListSchema,
        Type.Any({
          description: 'The Amazon VPC prefixes to advertise to the Direct Connect gateway.',
        }),
      ]),
    ),
    removeAllowedPrefixesToDirectConnectGateway: Type.Optional(
      Type.Intersect([
        RouteFilterPrefixListSchema,
        Type.Any({
          description:
            'The Amazon VPC prefixes to no longer advertise to the Direct Connect gateway.',
        }),
      ]),
    ),
  },
  { ref: 'UpdateDirectConnectGatewayAssociationRequest' },
)

export type UpdateDirectConnectGatewayAssociationRequest = Static<
  typeof UpdateDirectConnectGatewayAssociationRequestSchema
>

export const UpdateLagRequestSchema = Type.Object(
  {
    lagId: Type.Intersect([LagIdSchema, Type.Any({ description: 'The ID of the LAG.' })]),
    lagName: Type.Optional(
      Type.Intersect([LagNameSchema, Type.Any({ description: 'The name of the LAG.' })]),
    ),
    minimumLinks: Type.Optional(
      Type.Intersect([
        CountSchema,
        Type.Any({
          description:
            'The minimum number of physical connections that must be operational for the LAG itself to be operational.',
        }),
      ]),
    ),
    encryptionMode: Type.Optional(
      Type.Intersect([
        EncryptionModeSchema,
        Type.Any({
          description:
            '<p>The LAG MAC Security (MACsec) encryption mode.</p> <p>Amazon Web Services applies the value to all connections which are part of the LAG.</p>',
        }),
      ]),
    ),
  },
  { ref: 'UpdateLagRequest' },
)

export type UpdateLagRequest = Static<typeof UpdateLagRequestSchema>

export const UpdateVirtualInterfaceAttributesRequestSchema = Type.Object(
  {
    virtualInterfaceId: Type.Intersect([
      VirtualInterfaceIdSchema,
      Type.Any({ description: 'The ID of the virtual private interface.' }),
    ]),
    mtu: Type.Optional(
      Type.Intersect([
        MTUSchema,
        Type.Any({
          description:
            'The maximum transmission unit (MTU), in bytes. The supported values are 1500 and 9001. The default value is 1500.',
        }),
      ]),
    ),
    enableSiteLink: Type.Optional(
      Type.Intersect([
        EnableSiteLinkSchema,
        Type.Any({ description: 'Indicates whether to enable or disable SiteLink.' }),
      ]),
    ),
    virtualInterfaceName: Type.Optional(
      Type.Intersect([
        VirtualInterfaceNameSchema,
        Type.Any({ description: 'The name of the virtual private interface.' }),
      ]),
    ),
  },
  { ref: 'UpdateVirtualInterfaceAttributesRequest' },
)

export type UpdateVirtualInterfaceAttributesRequest = Static<
  typeof UpdateVirtualInterfaceAttributesRequestSchema
>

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
