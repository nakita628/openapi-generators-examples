import { t } from 'elysia'

export const StringSchema = t.String()

export const MillisecondDateTimeSchema = t.Date()

export const AddressTransferStatusSchema = t.UnionEnum(['pending', 'disabled', 'accepted'], {
  default: undefined,
})

export const AddressTransferSchema = t.Object(
  {
    PublicIp: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    AllocationId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    TransferAccountId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    TransferOfferExpirationTimestamp: t.Optional(
      t.Intersect([MillisecondDateTimeSchema, t.Unknown()]),
    ),
    TransferOfferAcceptedTimestamp: t.Optional(
      t.Intersect([MillisecondDateTimeSchema, t.Unknown()]),
    ),
    AddressTransferStatus: t.Optional(t.Intersect([AddressTransferStatusSchema, t.Unknown()])),
  },
  {
    description:
      'Details on the Elastic IP address transfer. For more information, see <a href="https://docs.aws.amazon.com/vpc/latest/userguide/vpc-eips.html#transfer-EIPs-intro">Transfer Elastic IP addresses</a> in the <i>Amazon Virtual Private Cloud User Guide</i>.',
  },
)

export const AcceptAddressTransferResultSchema = t.Object({
  AddressTransfer: t.Optional(t.Intersect([AddressTransferSchema, t.Unknown()])),
})

export const ResourceTypeSchema = t.UnionEnum(
  [
    'capacity-reservation',
    'client-vpn-endpoint',
    'customer-gateway',
    'carrier-gateway',
    'coip-pool',
    'dedicated-host',
    'dhcp-options',
    'egress-only-internet-gateway',
    'elastic-ip',
    'elastic-gpu',
    'export-image-task',
    'export-instance-task',
    'fleet',
    'fpga-image',
    'host-reservation',
    'image',
    'import-image-task',
    'import-snapshot-task',
    'instance',
    'instance-event-window',
    'internet-gateway',
    'ipam',
    'ipam-pool',
    'ipam-scope',
    'ipv4pool-ec2',
    'ipv6pool-ec2',
    'key-pair',
    'launch-template',
    'local-gateway',
    'local-gateway-route-table',
    'local-gateway-virtual-interface',
    'local-gateway-virtual-interface-group',
    'local-gateway-route-table-vpc-association',
    'local-gateway-route-table-virtual-interface-group-association',
    'natgateway',
    'network-acl',
    'network-interface',
    'network-insights-analysis',
    'network-insights-path',
    'network-insights-access-scope',
    'network-insights-access-scope-analysis',
    'placement-group',
    'prefix-list',
    'replace-root-volume-task',
    'reserved-instances',
    'route-table',
    'security-group',
    'security-group-rule',
    'snapshot',
    'spot-fleet-request',
    'spot-instances-request',
    'subnet',
    'subnet-cidr-reservation',
    'traffic-mirror-filter',
    'traffic-mirror-session',
    'traffic-mirror-target',
    'transit-gateway',
    'transit-gateway-attachment',
    'transit-gateway-connect-peer',
    'transit-gateway-multicast-domain',
    'transit-gateway-policy-table',
    'transit-gateway-route-table',
    'transit-gateway-route-table-announcement',
    'volume',
    'vpc',
    'vpc-endpoint',
    'vpc-endpoint-connection',
    'vpc-endpoint-service',
    'vpc-endpoint-service-permission',
    'vpc-peering-connection',
    'vpn-connection',
    'vpn-gateway',
    'vpc-flow-log',
    'capacity-reservation-fleet',
    'traffic-mirror-filter-rule',
    'vpc-endpoint-connection-device-type',
    'verified-access-instance',
    'verified-access-group',
    'verified-access-endpoint',
    'verified-access-policy',
    'verified-access-trust-provider',
    'vpn-connection-device-type',
    'vpc-block-public-access-exclusion',
    'ipam-resource-discovery',
    'ipam-resource-discovery-association',
  ],
  { default: undefined },
)

export const TagSchema = t.Object(
  {
    Key: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Value: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'Describes a tag.' },
)

export const TagListSchema = t.Array(t.Intersect([TagSchema, t.Unknown()]))

export const TagSpecificationSchema = t.Object(
  {
    ResourceType: t.Optional(t.Intersect([ResourceTypeSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
  },
  {
    description:
      "<p>The tags to apply to a resource when the resource is being created. When you specify a tag, you must specify the resource type to tag, otherwise the request will fail.</p> <note> <p>The <code>Valid Values</code> lists all the resource types that can be tagged. However, the action you're using might not support tagging all of these resource types. If you try to tag a resource type that is unsupported for the action you're using, you'll get an error.</p> </note>",
  },
)

export const AcceptReservedInstancesExchangeQuoteResultSchema = t.Object(
  { ExchangeId: t.Optional(t.Intersect([StringSchema, t.Unknown()])) },
  { description: 'The result of the exchange and whether it was <code>successful</code>.' },
)

export const ReservationIdSchema = t.String()

export const IntegerSchema = t.Integer({ maximum: 9007199254740991 })

export const ReservedInstancesOfferingIdSchema = t.String()

export const TargetConfigurationRequestSchema = t.Object(
  {
    InstanceCount: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    OfferingId: t.Intersect([ReservedInstancesOfferingIdSchema, t.Unknown()]),
  },
  { description: 'Details about the target configuration.' },
)

export const TransitGatewayAttachmentResourceTypeSchema = t.UnionEnum(
  ['vpc', 'vpn', 'direct-connect-gateway', 'connect', 'peering', 'tgw-peering'],
  { default: undefined },
)

export const TransitGatewayMulitcastDomainAssociationStateSchema = t.UnionEnum(
  [
    'pendingAcceptance',
    'associating',
    'associated',
    'disassociating',
    'disassociated',
    'rejected',
    'failed',
  ],
  { default: undefined },
)

export const SubnetAssociationSchema = t.Object(
  {
    SubnetId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    State: t.Optional(
      t.Intersect([TransitGatewayMulitcastDomainAssociationStateSchema, t.Unknown()]),
    ),
  },
  { description: 'Describes the subnet association with the transit gateway multicast domain.' },
)

export const SubnetAssociationListSchema = t.Array(
  t.Intersect([SubnetAssociationSchema, t.Unknown()]),
)

export const TransitGatewayMulticastDomainAssociationsSchema = t.Object(
  {
    TransitGatewayMulticastDomainId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    TransitGatewayAttachmentId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ResourceId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ResourceType: t.Optional(
      t.Intersect([TransitGatewayAttachmentResourceTypeSchema, t.Unknown()]),
    ),
    ResourceOwnerId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Subnets: t.Optional(t.Intersect([SubnetAssociationListSchema, t.Unknown()])),
  },
  { description: 'Describes the multicast domain associations.' },
)

export const AcceptTransitGatewayMulticastDomainAssociationsResultSchema = t.Object({
  Associations: t.Optional(
    t.Intersect([TransitGatewayMulticastDomainAssociationsSchema, t.Unknown()]),
  ),
})

export const PeeringTgwInfoSchema = t.Object(
  {
    TransitGatewayId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    CoreNetworkId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    OwnerId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Region: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'Information about the transit gateway in the peering attachment.' },
)

export const DynamicRoutingValueSchema = t.UnionEnum(['enable', 'disable'], { default: undefined })

export const TransitGatewayPeeringAttachmentOptionsSchema = t.Object(
  { DynamicRouting: t.Optional(t.Intersect([DynamicRoutingValueSchema, t.Unknown()])) },
  { description: 'Describes dynamic routing for the transit gateway peering attachment.' },
)

export const PeeringAttachmentStatusSchema = t.Object(
  {
    Code: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Message: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'The status of the transit gateway peering attachment.' },
)

export const TransitGatewayAttachmentStateSchema = t.UnionEnum(
  [
    'initiating',
    'initiatingRequest',
    'pendingAcceptance',
    'rollingBack',
    'pending',
    'available',
    'modifying',
    'deleting',
    'deleted',
    'failed',
    'rejected',
    'rejecting',
    'failing',
  ],
  { default: undefined },
)

export const DateTimeSchema = t.Date()

export const TransitGatewayPeeringAttachmentSchema = t.Object(
  {
    TransitGatewayAttachmentId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    AccepterTransitGatewayAttachmentId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    RequesterTgwInfo: t.Optional(t.Intersect([PeeringTgwInfoSchema, t.Unknown()])),
    AccepterTgwInfo: t.Optional(t.Intersect([PeeringTgwInfoSchema, t.Unknown()])),
    Options: t.Optional(t.Intersect([TransitGatewayPeeringAttachmentOptionsSchema, t.Unknown()])),
    Status: t.Optional(t.Intersect([PeeringAttachmentStatusSchema, t.Unknown()])),
    State: t.Optional(t.Intersect([TransitGatewayAttachmentStateSchema, t.Unknown()])),
    CreationTime: t.Optional(t.Intersect([DateTimeSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
  },
  { description: 'Describes the transit gateway peering attachment.' },
)

export const AcceptTransitGatewayPeeringAttachmentResultSchema = t.Object({
  TransitGatewayPeeringAttachment: t.Optional(
    t.Intersect([TransitGatewayPeeringAttachmentSchema, t.Unknown()]),
  ),
})

export const ValueStringListSchema = t.Array(t.Intersect([StringSchema, t.Unknown()]))

export const DnsSupportValueSchema = t.UnionEnum(['enable', 'disable'], { default: undefined })

export const Ipv6SupportValueSchema = t.UnionEnum(['enable', 'disable'], { default: undefined })

export const ApplianceModeSupportValueSchema = t.UnionEnum(['enable', 'disable'], {
  default: undefined,
})

export const TransitGatewayVpcAttachmentOptionsSchema = t.Object(
  {
    DnsSupport: t.Optional(t.Intersect([DnsSupportValueSchema, t.Unknown()])),
    Ipv6Support: t.Optional(t.Intersect([Ipv6SupportValueSchema, t.Unknown()])),
    ApplianceModeSupport: t.Optional(t.Intersect([ApplianceModeSupportValueSchema, t.Unknown()])),
  },
  { description: 'Describes the VPC attachment options.' },
)

export const TransitGatewayVpcAttachmentSchema = t.Object(
  {
    TransitGatewayAttachmentId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    TransitGatewayId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    VpcId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    VpcOwnerId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    State: t.Optional(t.Intersect([TransitGatewayAttachmentStateSchema, t.Unknown()])),
    SubnetIds: t.Optional(t.Intersect([ValueStringListSchema, t.Unknown()])),
    CreationTime: t.Optional(t.Intersect([DateTimeSchema, t.Unknown()])),
    Options: t.Optional(t.Intersect([TransitGatewayVpcAttachmentOptionsSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
  },
  { description: 'Describes a VPC attachment.' },
)

export const AcceptTransitGatewayVpcAttachmentResultSchema = t.Object({
  TransitGatewayVpcAttachment: t.Optional(
    t.Intersect([TransitGatewayVpcAttachmentSchema, t.Unknown()]),
  ),
})

export const UnsuccessfulItemErrorSchema = t.Object(
  {
    Code: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Message: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  {
    description:
      'Information about the error that occurred. For more information about errors, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/errors-overview.html">Error codes</a>.',
  },
)

export const UnsuccessfulItemSchema = t.Object(
  {
    Error: t.Optional(t.Intersect([UnsuccessfulItemErrorSchema, t.Unknown()])),
    ResourceId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'Information about items that were not successfully processed in a batch call.' },
)

export const UnsuccessfulItemSetSchema = t.Array(t.Intersect([UnsuccessfulItemSchema, t.Unknown()]))

export const AcceptVpcEndpointConnectionsResultSchema = t.Object({
  Unsuccessful: t.Optional(t.Intersect([UnsuccessfulItemSetSchema, t.Unknown()])),
})

export const VpcEndpointIdSchema = t.String()

export const Ipv6CidrBlockSchema = t.Object(
  { Ipv6CidrBlock: t.Optional(t.Intersect([StringSchema, t.Unknown()])) },
  { description: 'Describes an IPv6 CIDR block.' },
)

export const Ipv6CidrBlockSetSchema = t.Array(t.Intersect([Ipv6CidrBlockSchema, t.Unknown()]))

export const CidrBlockSchema = t.Object(
  { CidrBlock: t.Optional(t.Intersect([StringSchema, t.Unknown()])) },
  { description: 'Describes an IPv4 CIDR block.' },
)

export const CidrBlockSetSchema = t.Array(t.Intersect([CidrBlockSchema, t.Unknown()]))

export const BooleanSchema = t.Boolean()

export const VpcPeeringConnectionOptionsDescriptionSchema = t.Object(
  {
    AllowDnsResolutionFromRemoteVpc: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    AllowEgressFromLocalClassicLinkToRemoteVpc: t.Optional(
      t.Intersect([BooleanSchema, t.Unknown()]),
    ),
    AllowEgressFromLocalVpcToRemoteClassicLink: t.Optional(
      t.Intersect([BooleanSchema, t.Unknown()]),
    ),
  },
  {
    description:
      '<note> <p>We are retiring EC2-Classic. We recommend that you migrate from EC2-Classic to a VPC. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/vpc-migrate.html">Migrate from EC2-Classic to a VPC</a> in the <i>Amazon Elastic Compute Cloud User Guide</i>.</p> </note> <p>Describes the VPC peering connection options.</p>',
  },
)

export const VpcPeeringConnectionVpcInfoSchema = t.Object(
  {
    CidrBlock: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Ipv6CidrBlockSet: t.Optional(t.Intersect([Ipv6CidrBlockSetSchema, t.Unknown()])),
    CidrBlockSet: t.Optional(t.Intersect([CidrBlockSetSchema, t.Unknown()])),
    OwnerId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    PeeringOptions: t.Optional(
      t.Intersect([VpcPeeringConnectionOptionsDescriptionSchema, t.Unknown()]),
    ),
    VpcId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Region: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'Describes a VPC in a VPC peering connection.' },
)

export const VpcPeeringConnectionStateReasonCodeSchema = t.UnionEnum(
  [
    'initiating-request',
    'pending-acceptance',
    'active',
    'deleted',
    'rejected',
    'failed',
    'expired',
    'provisioning',
    'deleting',
  ],
  { default: undefined },
)

export const VpcPeeringConnectionStateReasonSchema = t.Object(
  {
    Code: t.Optional(t.Intersect([VpcPeeringConnectionStateReasonCodeSchema, t.Unknown()])),
    Message: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'Describes the status of a VPC peering connection.' },
)

export const VpcPeeringConnectionSchema = t.Object(
  {
    AccepterVpcInfo: t.Optional(t.Intersect([VpcPeeringConnectionVpcInfoSchema, t.Unknown()])),
    ExpirationTime: t.Optional(t.Intersect([DateTimeSchema, t.Unknown()])),
    RequesterVpcInfo: t.Optional(t.Intersect([VpcPeeringConnectionVpcInfoSchema, t.Unknown()])),
    Status: t.Optional(t.Intersect([VpcPeeringConnectionStateReasonSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
    VpcPeeringConnectionId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'Describes a VPC peering connection.' },
)

export const AcceptVpcPeeringConnectionResultSchema = t.Object({
  VpcPeeringConnection: t.Optional(t.Intersect([VpcPeeringConnectionSchema, t.Unknown()])),
})

export const ByoipCidrStateSchema = t.UnionEnum(
  [
    'advertised',
    'deprovisioned',
    'failed-deprovision',
    'failed-provision',
    'pending-deprovision',
    'pending-provision',
    'provisioned',
    'provisioned-not-publicly-advertisable',
  ],
  { default: undefined },
)

export const ByoipCidrSchema = t.Object(
  {
    Cidr: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Description: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    StatusMessage: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    State: t.Optional(t.Intersect([ByoipCidrStateSchema, t.Unknown()])),
  },
  {
    description:
      'Information about an address range that is provisioned for use with your Amazon Web Services resources through bring your own IP addresses (BYOIP).',
  },
)

export const AdvertiseByoipCidrResultSchema = t.Object({
  ByoipCidr: t.Optional(t.Intersect([ByoipCidrSchema, t.Unknown()])),
})

export const DomainTypeSchema = t.UnionEnum(['vpc', 'standard'], { default: undefined })

export const AllocateAddressResultSchema = t.Object(
  {
    PublicIp: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    AllocationId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    PublicIpv4Pool: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    NetworkBorderGroup: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Domain: t.Optional(t.Intersect([DomainTypeSchema, t.Unknown()])),
    CustomerOwnedIp: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    CustomerOwnedIpv4Pool: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    CarrierIp: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { example: { Domain: 'standard', PublicIp: '198.51.100.0' } },
)

export const ResponseHostIdListSchema = t.Array(t.Intersect([StringSchema, t.Unknown()]))

export const AllocateHostsResultSchema = t.Object(
  { HostIds: t.Optional(t.Intersect([ResponseHostIdListSchema, t.Unknown()])) },
  { description: 'Contains the output of AllocateHosts.' },
)

export const IpamPoolAllocationIdSchema = t.String()

export const IpamPoolAllocationResourceTypeSchema = t.UnionEnum(
  ['ipam-pool', 'vpc', 'ec2-public-ipv4-pool', 'custom'],
  { default: undefined },
)

export const IpamPoolAllocationSchema = t.Object(
  {
    Cidr: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    IpamPoolAllocationId: t.Optional(t.Intersect([IpamPoolAllocationIdSchema, t.Unknown()])),
    Description: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ResourceId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ResourceType: t.Optional(t.Intersect([IpamPoolAllocationResourceTypeSchema, t.Unknown()])),
    ResourceRegion: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ResourceOwner: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  {
    description:
      'In IPAM, an allocation is a CIDR assignment from an IPAM pool to another IPAM pool or to a resource.',
  },
)

export const AllocateIpamPoolCidrResultSchema = t.Object({
  IpamPoolAllocation: t.Optional(t.Intersect([IpamPoolAllocationSchema, t.Unknown()])),
})

export const SecurityGroupIdSchema = t.String()

export const ClientVpnSecurityGroupIdSetSchema = t.Array(
  t.Intersect([SecurityGroupIdSchema, t.Unknown()]),
)

export const ApplySecurityGroupsToClientVpnTargetNetworkResultSchema = t.Object({
  SecurityGroupIds: t.Optional(t.Intersect([ClientVpnSecurityGroupIdSetSchema, t.Unknown()])),
})

export const Ipv6AddressListSchema = t.Array(t.Intersect([StringSchema, t.Unknown()]))

export const IpPrefixListSchema = t.Array(t.Intersect([StringSchema, t.Unknown()]))

export const AssignIpv6AddressesResultSchema = t.Object({
  AssignedIpv6Addresses: t.Optional(t.Intersect([Ipv6AddressListSchema, t.Unknown()])),
  AssignedIpv6Prefixes: t.Optional(t.Intersect([IpPrefixListSchema, t.Unknown()])),
  NetworkInterfaceId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const AssignedPrivateIpAddressSchema = t.Object(
  { PrivateIpAddress: t.Optional(t.Intersect([StringSchema, t.Unknown()])) },
  { description: 'Describes the private IP addresses assigned to a network interface.' },
)

export const AssignedPrivateIpAddressListSchema = t.Array(
  t.Intersect([AssignedPrivateIpAddressSchema, t.Unknown()]),
)

export const Ipv4PrefixSpecificationSchema = t.Object(
  { Ipv4Prefix: t.Optional(t.Intersect([StringSchema, t.Unknown()])) },
  { description: 'Describes an IPv4 prefix.' },
)

export const Ipv4PrefixesListSchema = t.Array(
  t.Intersect([Ipv4PrefixSpecificationSchema, t.Unknown()]),
)

export const AssignPrivateIpAddressesResultSchema = t.Object({
  NetworkInterfaceId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  AssignedPrivateIpAddresses: t.Optional(
    t.Intersect([AssignedPrivateIpAddressListSchema, t.Unknown()]),
  ),
  AssignedIpv4Prefixes: t.Optional(t.Intersect([Ipv4PrefixesListSchema, t.Unknown()])),
})

export const NatGatewayIdSchema = t.String()

export const NatGatewayAddressStatusSchema = t.UnionEnum(
  ['assigning', 'unassigning', 'associating', 'disassociating', 'succeeded', 'failed'],
  { default: undefined },
)

export const NatGatewayAddressSchema = t.Object(
  {
    AllocationId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    NetworkInterfaceId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    PrivateIp: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    PublicIp: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    AssociationId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    IsPrimary: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    FailureMessage: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Status: t.Optional(t.Intersect([NatGatewayAddressStatusSchema, t.Unknown()])),
  },
  {
    description: 'Describes the IP addresses and network interface associated with a NAT gateway.',
  },
)

export const NatGatewayAddressListSchema = t.Array(
  t.Intersect([NatGatewayAddressSchema, t.Unknown()]),
)

export const AssignPrivateNatGatewayAddressResultSchema = t.Object({
  NatGatewayId: t.Optional(t.Intersect([NatGatewayIdSchema, t.Unknown()])),
  NatGatewayAddresses: t.Optional(t.Intersect([NatGatewayAddressListSchema, t.Unknown()])),
})

export const AssociateAddressResultSchema = t.Object(
  { AssociationId: t.Optional(t.Intersect([StringSchema, t.Unknown()])) },
  { example: { AssociationId: 'eipassoc-2bebb745' } },
)

export const AssociationStatusCodeSchema = t.UnionEnum(
  ['associating', 'associated', 'association-failed', 'disassociating', 'disassociated'],
  { default: undefined },
)

export const AssociationStatusSchema = t.Object(
  {
    Code: t.Optional(t.Intersect([AssociationStatusCodeSchema, t.Unknown()])),
    Message: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'Describes the state of a target network association.' },
)

export const AssociateClientVpnTargetNetworkResultSchema = t.Object({
  AssociationId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  Status: t.Optional(t.Intersect([AssociationStatusSchema, t.Unknown()])),
})

export const AssociateEnclaveCertificateIamRoleResultSchema = t.Object({
  CertificateS3BucketName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  CertificateS3ObjectKey: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  EncryptionKmsKeyId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const IamInstanceProfileSchema = t.Object(
  {
    Arn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Id: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'Describes an IAM instance profile.' },
)

export const IamInstanceProfileAssociationStateSchema = t.UnionEnum(
  ['associating', 'associated', 'disassociating', 'disassociated'],
  { default: undefined },
)

export const IamInstanceProfileAssociationSchema = t.Object(
  {
    AssociationId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    InstanceId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    IamInstanceProfile: t.Optional(t.Intersect([IamInstanceProfileSchema, t.Unknown()])),
    State: t.Optional(t.Intersect([IamInstanceProfileAssociationStateSchema, t.Unknown()])),
    Timestamp: t.Optional(t.Intersect([DateTimeSchema, t.Unknown()])),
  },
  { description: 'Describes an association between an IAM instance profile and an instance.' },
)

export const AssociateIamInstanceProfileResultSchema = t.Object(
  {
    IamInstanceProfileAssociation: t.Optional(
      t.Intersect([IamInstanceProfileAssociationSchema, t.Unknown()]),
    ),
  },
  {
    example: {
      IamInstanceProfileAssociation: {
        AssociationId: 'iip-assoc-0e7736511a163c209',
        IamInstanceProfile: {
          Arn: 'arn:aws:iam::123456789012:instance-profile/admin-role',
          Id: 'AIPAJBLK7RKJKWDXVHIEC',
        },
        InstanceId: 'i-123456789abcde123',
        State: 'associating',
      },
    },
  },
)

export const InstanceEventWindowIdSchema = t.String()

export const WeekDaySchema = t.UnionEnum(
  ['sunday', 'monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday'],
  { default: undefined },
)

export const HourSchema = t.Integer({ minimum: 0, maximum: 23 })

export const InstanceEventWindowTimeRangeSchema = t.Object(
  {
    StartWeekDay: t.Optional(t.Intersect([WeekDaySchema, t.Unknown()])),
    StartHour: t.Optional(t.Intersect([HourSchema, t.Unknown()])),
    EndWeekDay: t.Optional(t.Intersect([WeekDaySchema, t.Unknown()])),
    EndHour: t.Optional(t.Intersect([HourSchema, t.Unknown()])),
  },
  { description: 'The start day and time and the end day and time of the time range, in UTC.' },
)

export const InstanceEventWindowTimeRangeListSchema = t.Array(
  t.Intersect([InstanceEventWindowTimeRangeSchema, t.Unknown()]),
)

export const InstanceEventWindowCronExpressionSchema = t.String()

export const InstanceIdSchema = t.String()

export const InstanceIdListSchema = t.Array(t.Intersect([InstanceIdSchema, t.Unknown()]))

export const DedicatedHostIdSchema = t.String()

export const DedicatedHostIdListSchema = t.Array(t.Intersect([DedicatedHostIdSchema, t.Unknown()]))

export const InstanceEventWindowAssociationTargetSchema = t.Object(
  {
    InstanceIds: t.Optional(t.Intersect([InstanceIdListSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
    DedicatedHostIds: t.Optional(t.Intersect([DedicatedHostIdListSchema, t.Unknown()])),
  },
  { description: 'One or more targets associated with the event window.' },
)

export const InstanceEventWindowStateSchema = t.UnionEnum(
  ['creating', 'deleting', 'active', 'deleted'],
  { default: undefined },
)

export const InstanceEventWindowSchema = t.Object(
  {
    InstanceEventWindowId: t.Optional(t.Intersect([InstanceEventWindowIdSchema, t.Unknown()])),
    TimeRanges: t.Optional(t.Intersect([InstanceEventWindowTimeRangeListSchema, t.Unknown()])),
    Name: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    CronExpression: t.Optional(t.Intersect([InstanceEventWindowCronExpressionSchema, t.Unknown()])),
    AssociationTarget: t.Optional(
      t.Intersect([InstanceEventWindowAssociationTargetSchema, t.Unknown()]),
    ),
    State: t.Optional(t.Intersect([InstanceEventWindowStateSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
  },
  { description: 'The event window.' },
)

export const AssociateInstanceEventWindowResultSchema = t.Object({
  InstanceEventWindow: t.Optional(t.Intersect([InstanceEventWindowSchema, t.Unknown()])),
})

export const IpamResourceDiscoveryAssociationIdSchema = t.String()

export const IpamResourceDiscoveryIdSchema = t.String()

export const IpamIdSchema = t.String()

export const ResourceArnSchema = t.String({ minLength: 1, maxLength: 1283 })

export const IpamAssociatedResourceDiscoveryStatusSchema = t.UnionEnum(['active', 'not-found'], {
  default: undefined,
})

export const IpamResourceDiscoveryAssociationStateSchema = t.UnionEnum(
  [
    'associate-in-progress',
    'associate-complete',
    'associate-failed',
    'disassociate-in-progress',
    'disassociate-complete',
    'disassociate-failed',
    'isolate-in-progress',
    'isolate-complete',
    'restore-in-progress',
  ],
  { default: undefined },
)

export const IpamResourceDiscoveryAssociationSchema = t.Object(
  {
    OwnerId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    IpamResourceDiscoveryAssociationId: t.Optional(
      t.Intersect([IpamResourceDiscoveryAssociationIdSchema, t.Unknown()]),
    ),
    IpamResourceDiscoveryAssociationArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    IpamResourceDiscoveryId: t.Optional(t.Intersect([IpamResourceDiscoveryIdSchema, t.Unknown()])),
    IpamId: t.Optional(t.Intersect([IpamIdSchema, t.Unknown()])),
    IpamArn: t.Optional(t.Intersect([ResourceArnSchema, t.Unknown()])),
    IpamRegion: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    IsDefault: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    ResourceDiscoveryStatus: t.Optional(
      t.Intersect([IpamAssociatedResourceDiscoveryStatusSchema, t.Unknown()]),
    ),
    State: t.Optional(t.Intersect([IpamResourceDiscoveryAssociationStateSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
  },
  {
    description:
      'An IPAM resource discovery association. An associated resource discovery is a resource discovery that has been associated with an IPAM. IPAM aggregates the resource CIDRs discovered by the associated resource discovery.',
  },
)

export const AssociateIpamResourceDiscoveryResultSchema = t.Object({
  IpamResourceDiscoveryAssociation: t.Optional(
    t.Intersect([IpamResourceDiscoveryAssociationSchema, t.Unknown()]),
  ),
})

export const AssociateNatGatewayAddressResultSchema = t.Object({
  NatGatewayId: t.Optional(t.Intersect([NatGatewayIdSchema, t.Unknown()])),
  NatGatewayAddresses: t.Optional(t.Intersect([NatGatewayAddressListSchema, t.Unknown()])),
})

export const AllocationIdSchema = t.String()

export const RouteTableAssociationStateCodeSchema = t.UnionEnum(
  ['associating', 'associated', 'disassociating', 'disassociated', 'failed'],
  { default: undefined },
)

export const RouteTableAssociationStateSchema = t.Object(
  {
    State: t.Optional(t.Intersect([RouteTableAssociationStateCodeSchema, t.Unknown()])),
    StatusMessage: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  {
    description:
      'Describes the state of an association between a route table and a subnet or gateway.',
  },
)

export const AssociateRouteTableResultSchema = t.Object(
  {
    AssociationId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    AssociationState: t.Optional(t.Intersect([RouteTableAssociationStateSchema, t.Unknown()])),
  },
  { example: { AssociationId: 'rtbassoc-781d0d1a' } },
)

export const SubnetCidrAssociationIdSchema = t.String()

export const SubnetCidrBlockStateCodeSchema = t.UnionEnum(
  ['associating', 'associated', 'disassociating', 'disassociated', 'failing', 'failed'],
  { default: undefined },
)

export const SubnetCidrBlockStateSchema = t.Object(
  {
    State: t.Optional(t.Intersect([SubnetCidrBlockStateCodeSchema, t.Unknown()])),
    StatusMessage: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'Describes the state of a CIDR block.' },
)

export const SubnetIpv6CidrBlockAssociationSchema = t.Object(
  {
    AssociationId: t.Optional(t.Intersect([SubnetCidrAssociationIdSchema, t.Unknown()])),
    Ipv6CidrBlock: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Ipv6CidrBlockState: t.Optional(t.Intersect([SubnetCidrBlockStateSchema, t.Unknown()])),
  },
  { description: 'Describes an association between a subnet and an IPv6 CIDR block.' },
)

export const AssociateSubnetCidrBlockResultSchema = t.Object({
  Ipv6CidrBlockAssociation: t.Optional(
    t.Intersect([SubnetIpv6CidrBlockAssociationSchema, t.Unknown()]),
  ),
  SubnetId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const AssociateTransitGatewayMulticastDomainResultSchema = t.Object({
  Associations: t.Optional(
    t.Intersect([TransitGatewayMulticastDomainAssociationsSchema, t.Unknown()]),
  ),
})

export const SubnetIdSchema = t.String()

export const TransitGatewayPolicyTableIdSchema = t.String()

export const TransitGatewayAttachmentIdSchema = t.String()

export const TransitGatewayAssociationStateSchema = t.UnionEnum(
  ['associating', 'associated', 'disassociating', 'disassociated'],
  { default: undefined },
)

export const TransitGatewayPolicyTableAssociationSchema = t.Object(
  {
    TransitGatewayPolicyTableId: t.Optional(
      t.Intersect([TransitGatewayPolicyTableIdSchema, t.Unknown()]),
    ),
    TransitGatewayAttachmentId: t.Optional(
      t.Intersect([TransitGatewayAttachmentIdSchema, t.Unknown()]),
    ),
    ResourceId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ResourceType: t.Optional(
      t.Intersect([TransitGatewayAttachmentResourceTypeSchema, t.Unknown()]),
    ),
    State: t.Optional(t.Intersect([TransitGatewayAssociationStateSchema, t.Unknown()])),
  },
  { description: 'Describes a transit gateway policy table association.' },
)

export const AssociateTransitGatewayPolicyTableResultSchema = t.Object({
  Association: t.Optional(t.Intersect([TransitGatewayPolicyTableAssociationSchema, t.Unknown()])),
})

export const TransitGatewayRouteTableIdSchema = t.String()

export const TransitGatewayAssociationSchema = t.Object(
  {
    TransitGatewayRouteTableId: t.Optional(
      t.Intersect([TransitGatewayRouteTableIdSchema, t.Unknown()]),
    ),
    TransitGatewayAttachmentId: t.Optional(
      t.Intersect([TransitGatewayAttachmentIdSchema, t.Unknown()]),
    ),
    ResourceId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ResourceType: t.Optional(
      t.Intersect([TransitGatewayAttachmentResourceTypeSchema, t.Unknown()]),
    ),
    State: t.Optional(t.Intersect([TransitGatewayAssociationStateSchema, t.Unknown()])),
  },
  {
    description:
      'Describes an association between a resource attachment and a transit gateway route table.',
  },
)

export const AssociateTransitGatewayRouteTableResultSchema = t.Object({
  Association: t.Optional(t.Intersect([TransitGatewayAssociationSchema, t.Unknown()])),
})

export const TrunkInterfaceAssociationIdSchema = t.String()

export const InterfaceProtocolTypeSchema = t.UnionEnum(['VLAN', 'GRE'], { default: undefined })

export const TrunkInterfaceAssociationSchema = t.Object(
  {
    AssociationId: t.Optional(t.Intersect([TrunkInterfaceAssociationIdSchema, t.Unknown()])),
    BranchInterfaceId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    TrunkInterfaceId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    InterfaceProtocol: t.Optional(t.Intersect([InterfaceProtocolTypeSchema, t.Unknown()])),
    VlanId: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    GreKey: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
  },
  {
    description:
      '<note> <p>Currently available in <b>limited preview only</b>. If you are interested in using this feature, contact your account manager.</p> </note> <p>Information about an association between a branch network interface with a trunk network interface.</p>',
  },
)

export const AssociateTrunkInterfaceResultSchema = t.Object({
  InterfaceAssociation: t.Optional(t.Intersect([TrunkInterfaceAssociationSchema, t.Unknown()])),
  ClientToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const VpcCidrBlockStateCodeSchema = t.UnionEnum(
  ['associating', 'associated', 'disassociating', 'disassociated', 'failing', 'failed'],
  { default: undefined },
)

export const VpcCidrBlockStateSchema = t.Object(
  {
    State: t.Optional(t.Intersect([VpcCidrBlockStateCodeSchema, t.Unknown()])),
    StatusMessage: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'Describes the state of a CIDR block.' },
)

export const VpcIpv6CidrBlockAssociationSchema = t.Object(
  {
    AssociationId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Ipv6CidrBlock: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Ipv6CidrBlockState: t.Optional(t.Intersect([VpcCidrBlockStateSchema, t.Unknown()])),
    NetworkBorderGroup: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Ipv6Pool: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'Describes an IPv6 CIDR block associated with a VPC.' },
)

export const VpcCidrBlockAssociationSchema = t.Object(
  {
    AssociationId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    CidrBlock: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    CidrBlockState: t.Optional(t.Intersect([VpcCidrBlockStateSchema, t.Unknown()])),
  },
  { description: 'Describes an IPv4 CIDR block associated with a VPC.' },
)

export const AssociateVpcCidrBlockResultSchema = t.Object({
  Ipv6CidrBlockAssociation: t.Optional(
    t.Intersect([VpcIpv6CidrBlockAssociationSchema, t.Unknown()]),
  ),
  CidrBlockAssociation: t.Optional(t.Intersect([VpcCidrBlockAssociationSchema, t.Unknown()])),
  VpcId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const AttachClassicLinkVpcResultSchema = t.Object({
  Return: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
})

export const AttachNetworkInterfaceResultSchema = t.Object(
  {
    AttachmentId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    NetworkCardIndex: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
  },
  {
    example: { AttachmentId: 'eni-attach-66c4350a' },
    description: 'Contains the output of AttachNetworkInterface.',
  },
)

export const EnaSrdUdpSpecificationSchema = t.Object(
  { EnaSrdUdpEnabled: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])) },
  {
    description:
      'ENA Express is compatible with both TCP and UDP transport protocols. When it’s enabled, TCP traffic automatically uses it. However, some UDP-based applications are designed to handle network packets that are out of order, without a need for retransmission, such as live video broadcasting or other near-real-time applications. For UDP traffic, you can specify whether to use ENA Express, based on your application environment needs.',
  },
)

export const TrustProviderTypeSchema = t.UnionEnum(['user', 'device'], { default: undefined })

export const UserTrustProviderTypeSchema = t.UnionEnum(['iam-identity-center', 'oidc'], {
  default: undefined,
})

export const DeviceTrustProviderTypeSchema = t.UnionEnum(['jamf', 'crowdstrike'], {
  default: undefined,
})

export const OidcOptionsSchema = t.Object(
  {
    Issuer: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    AuthorizationEndpoint: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    TokenEndpoint: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    UserInfoEndpoint: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ClientId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ClientSecret: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Scope: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'Options for OIDC-based, user-identity type trust provider.' },
)

export const DeviceOptionsSchema = t.Object(
  { TenantId: t.Optional(t.Intersect([StringSchema, t.Unknown()])) },
  {
    description:
      'Options for an Amazon Web Services Verified Access device-identity based trust provider.',
  },
)

export const VerifiedAccessTrustProviderSchema = t.Object(
  {
    VerifiedAccessTrustProviderId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Description: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    TrustProviderType: t.Optional(t.Intersect([TrustProviderTypeSchema, t.Unknown()])),
    UserTrustProviderType: t.Optional(t.Intersect([UserTrustProviderTypeSchema, t.Unknown()])),
    DeviceTrustProviderType: t.Optional(t.Intersect([DeviceTrustProviderTypeSchema, t.Unknown()])),
    OidcOptions: t.Optional(t.Intersect([OidcOptionsSchema, t.Unknown()])),
    DeviceOptions: t.Optional(t.Intersect([DeviceOptionsSchema, t.Unknown()])),
    PolicyReferenceName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    CreationTime: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    LastUpdatedTime: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
  },
  { description: 'Describes a Verified Access trust provider.' },
)

export const VerifiedAccessTrustProviderCondensedSchema = t.Object(
  {
    VerifiedAccessTrustProviderId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Description: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    TrustProviderType: t.Optional(t.Intersect([TrustProviderTypeSchema, t.Unknown()])),
    UserTrustProviderType: t.Optional(t.Intersect([UserTrustProviderTypeSchema, t.Unknown()])),
    DeviceTrustProviderType: t.Optional(t.Intersect([DeviceTrustProviderTypeSchema, t.Unknown()])),
  },
  { description: 'Condensed information about a trust provider.' },
)

export const VerifiedAccessTrustProviderCondensedListSchema = t.Array(
  t.Intersect([VerifiedAccessTrustProviderCondensedSchema, t.Unknown()]),
)

export const VerifiedAccessInstanceSchema = t.Object(
  {
    VerifiedAccessInstanceId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Description: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    VerifiedAccessTrustProviders: t.Optional(
      t.Intersect([VerifiedAccessTrustProviderCondensedListSchema, t.Unknown()]),
    ),
    CreationTime: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    LastUpdatedTime: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
  },
  { description: 'Describes a Verified Access instance.' },
)

export const AttachVerifiedAccessTrustProviderResultSchema = t.Object({
  VerifiedAccessTrustProvider: t.Optional(
    t.Intersect([VerifiedAccessTrustProviderSchema, t.Unknown()]),
  ),
  VerifiedAccessInstance: t.Optional(t.Intersect([VerifiedAccessInstanceSchema, t.Unknown()])),
})

export const VolumeAttachmentStateSchema = t.UnionEnum(
  ['attaching', 'attached', 'detaching', 'detached', 'busy'],
  { default: undefined },
)

export const VolumeAttachmentSchema = t.Object(
  {
    AttachTime: t.Optional(t.Intersect([DateTimeSchema, t.Unknown()])),
    Device: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    InstanceId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    State: t.Optional(t.Intersect([VolumeAttachmentStateSchema, t.Unknown()])),
    VolumeId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    DeleteOnTermination: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  {
    example: {
      AttachTime: '2014-02-27T19:23:06.000Z',
      Device: '/dev/sdb',
      InstanceId: 'i-1234567890abcdef0',
      State: 'detaching',
      VolumeId: 'vol-049df61146c4d7901',
    },
    description: 'Describes volume attachment details.',
  },
)

export const AttachmentStatusSchema = t.UnionEnum(
  ['attaching', 'attached', 'detaching', 'detached'],
  { default: undefined },
)

export const VpcAttachmentSchema = t.Object(
  {
    State: t.Optional(t.Intersect([AttachmentStatusSchema, t.Unknown()])),
    VpcId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'Describes an attachment between a virtual private gateway and a VPC.' },
)

export const AttachVpnGatewayResultSchema = t.Object(
  { VpcAttachment: t.Optional(t.Intersect([VpcAttachmentSchema, t.Unknown()])) },
  { description: 'Contains the output of AttachVpnGateway.' },
)

export const ClientVpnAuthorizationRuleStatusCodeSchema = t.UnionEnum(
  ['authorizing', 'active', 'failed', 'revoking'],
  { default: undefined },
)

export const ClientVpnAuthorizationRuleStatusSchema = t.Object(
  {
    Code: t.Optional(t.Intersect([ClientVpnAuthorizationRuleStatusCodeSchema, t.Unknown()])),
    Message: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'Describes the state of an authorization rule.' },
)

export const AuthorizeClientVpnIngressResultSchema = t.Object({
  Status: t.Optional(t.Intersect([ClientVpnAuthorizationRuleStatusSchema, t.Unknown()])),
})

export const SecurityGroupRuleIdSchema = t.String()

export const PrefixListResourceIdSchema = t.String()

export const ReferencedSecurityGroupSchema = t.Object(
  {
    GroupId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    PeeringStatus: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    UserId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    VpcId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    VpcPeeringConnectionId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: ' Describes the security group that is referenced in the security group rule.' },
)

export const SecurityGroupRuleSchema = t.Object(
  {
    SecurityGroupRuleId: t.Optional(t.Intersect([SecurityGroupRuleIdSchema, t.Unknown()])),
    GroupId: t.Optional(t.Intersect([SecurityGroupIdSchema, t.Unknown()])),
    GroupOwnerId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    IsEgress: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    IpProtocol: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    FromPort: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    ToPort: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    CidrIpv4: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    CidrIpv6: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    PrefixListId: t.Optional(t.Intersect([PrefixListResourceIdSchema, t.Unknown()])),
    ReferencedGroupInfo: t.Optional(t.Intersect([ReferencedSecurityGroupSchema, t.Unknown()])),
    Description: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
  },
  { description: 'Describes a security group rule.' },
)

export const SecurityGroupRuleListSchema = t.Array(
  t.Intersect([SecurityGroupRuleSchema, t.Unknown()]),
)

export const AuthorizeSecurityGroupEgressResultSchema = t.Object(
  {
    Return: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    SecurityGroupRules: t.Optional(t.Intersect([SecurityGroupRuleListSchema, t.Unknown()])),
  },
  { example: {} },
)

export const IpRangeSchema = t.Object(
  {
    CidrIp: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Description: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'Describes an IPv4 range.' },
)

export const IpRangeListSchema = t.Array(t.Intersect([IpRangeSchema, t.Unknown()]))

export const Ipv6RangeSchema = t.Object(
  {
    CidrIpv6: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Description: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: '[EC2-VPC only] Describes an IPv6 range.' },
)

export const Ipv6RangeListSchema = t.Array(t.Intersect([Ipv6RangeSchema, t.Unknown()]))

export const PrefixListIdSchema = t.Object(
  {
    Description: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    PrefixListId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'Describes a prefix list ID.' },
)

export const PrefixListIdListSchema = t.Array(t.Intersect([PrefixListIdSchema, t.Unknown()]))

export const UserIdGroupPairSchema = t.Object(
  {
    Description: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    GroupId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    GroupName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    PeeringStatus: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    UserId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    VpcId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    VpcPeeringConnectionId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  {
    description:
      '<p>Describes a security group and Amazon Web Services account ID pair.</p> <note> <p>We are retiring EC2-Classic. We recommend that you migrate from EC2-Classic to a VPC. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/vpc-migrate.html">Migrate from EC2-Classic to a VPC</a> in the <i>Amazon Elastic Compute Cloud User Guide</i>.</p> </note>',
  },
)

export const UserIdGroupPairListSchema = t.Array(t.Intersect([UserIdGroupPairSchema, t.Unknown()]))

export const IpPermissionSchema = t.Object(
  {
    FromPort: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    IpProtocol: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    IpRanges: t.Optional(t.Intersect([IpRangeListSchema, t.Unknown()])),
    Ipv6Ranges: t.Optional(t.Intersect([Ipv6RangeListSchema, t.Unknown()])),
    PrefixListIds: t.Optional(t.Intersect([PrefixListIdListSchema, t.Unknown()])),
    ToPort: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    UserIdGroupPairs: t.Optional(t.Intersect([UserIdGroupPairListSchema, t.Unknown()])),
  },
  { description: 'Describes a set of permissions for a security group rule.' },
)

export const AuthorizeSecurityGroupIngressResultSchema = t.Object(
  {
    Return: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    SecurityGroupRules: t.Optional(t.Intersect([SecurityGroupRuleListSchema, t.Unknown()])),
  },
  { example: {} },
)

export const BundleTaskErrorSchema = t.Object(
  {
    Code: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Message: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'Describes an error for <a>BundleInstance</a>.' },
)

export const BundleTaskStateSchema = t.UnionEnum(
  ['pending', 'waiting-for-shutdown', 'bundling', 'storing', 'cancelling', 'complete', 'failed'],
  { default: undefined },
)

export const BlobSchema = t.String()

export const S3StorageSchema = t.Object(
  {
    AWSAccessKeyId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Bucket: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Prefix: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    UploadPolicy: t.Optional(t.Intersect([BlobSchema, t.Unknown()])),
    UploadPolicySignature: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  {
    description:
      'Describes the storage parameters for Amazon S3 and Amazon S3 buckets for an instance store-backed AMI.',
  },
)

export const StorageSchema = t.Object(
  { S3: t.Optional(t.Intersect([S3StorageSchema, t.Unknown()])) },
  { description: 'Describes the storage location for an instance store-backed AMI.' },
)

export const BundleTaskSchema = t.Object(
  {
    BundleId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    BundleTaskError: t.Optional(t.Intersect([BundleTaskErrorSchema, t.Unknown()])),
    InstanceId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Progress: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    StartTime: t.Optional(t.Intersect([DateTimeSchema, t.Unknown()])),
    State: t.Optional(t.Intersect([BundleTaskStateSchema, t.Unknown()])),
    Storage: t.Optional(t.Intersect([StorageSchema, t.Unknown()])),
    UpdateTime: t.Optional(t.Intersect([DateTimeSchema, t.Unknown()])),
  },
  { description: 'Describes a bundle task.' },
)

export const BundleInstanceResultSchema = t.Object(
  { BundleTask: t.Optional(t.Intersect([BundleTaskSchema, t.Unknown()])) },
  { description: 'Contains the output of BundleInstance.' },
)

export const CancelBundleTaskResultSchema = t.Object(
  { BundleTask: t.Optional(t.Intersect([BundleTaskSchema, t.Unknown()])) },
  { description: 'Contains the output of CancelBundleTask.' },
)

export const CancelCapacityReservationResultSchema = t.Object({
  Return: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
})

export const CapacityReservationFleetStateSchema = t.UnionEnum(
  [
    'submitted',
    'modifying',
    'active',
    'partially_fulfilled',
    'expiring',
    'expired',
    'cancelling',
    'cancelled',
    'failed',
  ],
  { default: undefined },
)

export const CapacityReservationFleetIdSchema = t.String()

export const CapacityReservationFleetCancellationStateSchema = t.Object(
  {
    CurrentFleetState: t.Optional(t.Intersect([CapacityReservationFleetStateSchema, t.Unknown()])),
    PreviousFleetState: t.Optional(t.Intersect([CapacityReservationFleetStateSchema, t.Unknown()])),
    CapacityReservationFleetId: t.Optional(
      t.Intersect([CapacityReservationFleetIdSchema, t.Unknown()]),
    ),
  },
  { description: 'Describes a Capacity Reservation Fleet that was successfully cancelled.' },
)

export const CapacityReservationFleetCancellationStateSetSchema = t.Array(
  t.Intersect([CapacityReservationFleetCancellationStateSchema, t.Unknown()]),
)

export const CancelCapacityReservationFleetErrorCodeSchema = t.String()

export const CancelCapacityReservationFleetErrorMessageSchema = t.String()

export const CancelCapacityReservationFleetErrorSchema = t.Object(
  {
    Code: t.Optional(t.Intersect([CancelCapacityReservationFleetErrorCodeSchema, t.Unknown()])),
    Message: t.Optional(
      t.Intersect([CancelCapacityReservationFleetErrorMessageSchema, t.Unknown()]),
    ),
  },
  { description: 'Describes a Capacity Reservation Fleet cancellation error.' },
)

export const FailedCapacityReservationFleetCancellationResultSchema = t.Object(
  {
    CapacityReservationFleetId: t.Optional(
      t.Intersect([CapacityReservationFleetIdSchema, t.Unknown()]),
    ),
    CancelCapacityReservationFleetError: t.Optional(
      t.Intersect([CancelCapacityReservationFleetErrorSchema, t.Unknown()]),
    ),
  },
  { description: 'Describes a Capacity Reservation Fleet that could not be cancelled.' },
)

export const FailedCapacityReservationFleetCancellationResultSetSchema = t.Array(
  t.Intersect([FailedCapacityReservationFleetCancellationResultSchema, t.Unknown()]),
)

export const CancelCapacityReservationFleetsResultSchema = t.Object({
  SuccessfulFleetCancellations: t.Optional(
    t.Intersect([CapacityReservationFleetCancellationStateSetSchema, t.Unknown()]),
  ),
  FailedFleetCancellations: t.Optional(
    t.Intersect([FailedCapacityReservationFleetCancellationResultSetSchema, t.Unknown()]),
  ),
})

export const CancelImageLaunchPermissionResultSchema = t.Object({
  Return: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
})

export const CancelImportTaskResultSchema = t.Object({
  ImportTaskId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  PreviousState: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  State: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const ListingStateSchema = t.UnionEnum(['available', 'sold', 'cancelled', 'pending'], {
  default: undefined,
})

export const InstanceCountSchema = t.Object(
  {
    InstanceCount: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    State: t.Optional(t.Intersect([ListingStateSchema, t.Unknown()])),
  },
  { description: 'Describes a Reserved Instance listing state.' },
)

export const InstanceCountListSchema = t.Array(t.Intersect([InstanceCountSchema, t.Unknown()]))

export const CurrencyCodeValuesSchema = t.Literal('USD')

export const DoubleSchema = t.Number({ format: 'double' })

export const LongSchema = t.Integer({ maximum: 9007199254740991 })

export const PriceScheduleSchema = t.Object(
  {
    Active: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    CurrencyCode: t.Optional(t.Intersect([CurrencyCodeValuesSchema, t.Unknown()])),
    Price: t.Optional(t.Intersect([DoubleSchema, t.Unknown()])),
    Term: t.Optional(t.Intersect([LongSchema, t.Unknown()])),
  },
  { description: 'Describes the price for a Reserved Instance.' },
)

export const PriceScheduleListSchema = t.Array(t.Intersect([PriceScheduleSchema, t.Unknown()]))

export const ListingStatusSchema = t.UnionEnum(['active', 'pending', 'cancelled', 'closed'], {
  default: undefined,
})

export const ReservedInstancesListingSchema = t.Object(
  {
    ClientToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    CreateDate: t.Optional(t.Intersect([DateTimeSchema, t.Unknown()])),
    InstanceCounts: t.Optional(t.Intersect([InstanceCountListSchema, t.Unknown()])),
    PriceSchedules: t.Optional(t.Intersect([PriceScheduleListSchema, t.Unknown()])),
    ReservedInstancesId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ReservedInstancesListingId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Status: t.Optional(t.Intersect([ListingStatusSchema, t.Unknown()])),
    StatusMessage: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
    UpdateDate: t.Optional(t.Intersect([DateTimeSchema, t.Unknown()])),
  },
  { description: 'Describes a Reserved Instance listing.' },
)

export const ReservedInstancesListingListSchema = t.Array(
  t.Intersect([ReservedInstancesListingSchema, t.Unknown()]),
)

export const CancelReservedInstancesListingResultSchema = t.Object(
  {
    ReservedInstancesListings: t.Optional(
      t.Intersect([ReservedInstancesListingListSchema, t.Unknown()]),
    ),
  },
  { description: 'Contains the output of CancelReservedInstancesListing.' },
)

export const BatchStateSchema = t.UnionEnum(
  [
    'submitted',
    'active',
    'cancelled',
    'failed',
    'cancelled_running',
    'cancelled_terminating',
    'modifying',
  ],
  { default: undefined },
)

export const CancelSpotFleetRequestsSuccessItemSchema = t.Object(
  {
    CurrentSpotFleetRequestState: t.Optional(t.Intersect([BatchStateSchema, t.Unknown()])),
    PreviousSpotFleetRequestState: t.Optional(t.Intersect([BatchStateSchema, t.Unknown()])),
    SpotFleetRequestId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'Describes a Spot Fleet request that was successfully canceled.' },
)

export const CancelSpotFleetRequestsSuccessSetSchema = t.Array(
  t.Intersect([CancelSpotFleetRequestsSuccessItemSchema, t.Unknown()]),
)

export const CancelBatchErrorCodeSchema = t.UnionEnum(
  [
    'fleetRequestIdDoesNotExist',
    'fleetRequestIdMalformed',
    'fleetRequestNotInCancellableState',
    'unexpectedError',
  ],
  { default: undefined },
)

export const CancelSpotFleetRequestsErrorSchema = t.Object(
  {
    Code: t.Optional(t.Intersect([CancelBatchErrorCodeSchema, t.Unknown()])),
    Message: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'Describes a Spot Fleet error.' },
)

export const CancelSpotFleetRequestsErrorItemSchema = t.Object(
  {
    Error: t.Optional(t.Intersect([CancelSpotFleetRequestsErrorSchema, t.Unknown()])),
    SpotFleetRequestId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'Describes a Spot Fleet request that was not successfully canceled.' },
)

export const CancelSpotFleetRequestsErrorSetSchema = t.Array(
  t.Intersect([CancelSpotFleetRequestsErrorItemSchema, t.Unknown()]),
)

export const CancelSpotFleetRequestsResponseSchema = t.Object(
  {
    SuccessfulFleetRequests: t.Optional(
      t.Intersect([CancelSpotFleetRequestsSuccessSetSchema, t.Unknown()]),
    ),
    UnsuccessfulFleetRequests: t.Optional(
      t.Intersect([CancelSpotFleetRequestsErrorSetSchema, t.Unknown()]),
    ),
  },
  {
    example: {
      SuccessfulFleetRequests: [
        {
          CurrentSpotFleetRequestState: 'cancelled_terminating',
          PreviousSpotFleetRequestState: 'active',
          SpotFleetRequestId: 'sfr-73fbd2ce-aa30-494c-8788-1cee4EXAMPLE',
        },
      ],
    },
    description: 'Contains the output of CancelSpotFleetRequests.',
  },
)

export const SpotFleetRequestIdSchema = t.String()

export const CancelSpotInstanceRequestStateSchema = t.UnionEnum(
  ['active', 'open', 'closed', 'cancelled', 'completed'],
  { default: undefined },
)

export const CancelledSpotInstanceRequestSchema = t.Object(
  {
    SpotInstanceRequestId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    State: t.Optional(t.Intersect([CancelSpotInstanceRequestStateSchema, t.Unknown()])),
  },
  { description: 'Describes a request to cancel a Spot Instance.' },
)

export const CancelledSpotInstanceRequestListSchema = t.Array(
  t.Intersect([CancelledSpotInstanceRequestSchema, t.Unknown()]),
)

export const CancelSpotInstanceRequestsResultSchema = t.Object(
  {
    CancelledSpotInstanceRequests: t.Optional(
      t.Intersect([CancelledSpotInstanceRequestListSchema, t.Unknown()]),
    ),
  },
  {
    example: {
      CancelledSpotInstanceRequests: [
        { SpotInstanceRequestId: 'sir-08b93456', State: 'cancelled' },
      ],
    },
    description: 'Contains the output of CancelSpotInstanceRequests.',
  },
)

export const SpotInstanceRequestIdSchema = t.String()

export const ConfirmProductInstanceResultSchema = t.Object(
  {
    OwnerId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Return: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  { example: { OwnerId: '123456789012' } },
)

export const CopyFpgaImageResultSchema = t.Object({
  FpgaImageId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const CopyImageResultSchema = t.Object(
  { ImageId: t.Optional(t.Intersect([StringSchema, t.Unknown()])) },
  { example: { ImageId: 'ami-438bea42' }, description: 'Contains the output of CopyImage.' },
)

export const CopySnapshotResultSchema = t.Object(
  {
    SnapshotId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
  },
  { example: { SnapshotId: 'snap-066877671789bd71b' } },
)

export const CapacityReservationInstancePlatformSchema = t.UnionEnum(
  [
    'Linux/UNIX',
    'Red Hat Enterprise Linux',
    'SUSE Linux',
    'Windows',
    'Windows with SQL Server',
    'Windows with SQL Server Enterprise',
    'Windows with SQL Server Standard',
    'Windows with SQL Server Web',
    'Linux with SQL Server Standard',
    'Linux with SQL Server Web',
    'Linux with SQL Server Enterprise',
    'RHEL with SQL Server Standard',
    'RHEL with SQL Server Enterprise',
    'RHEL with SQL Server Web',
    'RHEL with HA',
    'RHEL with HA and SQL Server Standard',
    'RHEL with HA and SQL Server Enterprise',
  ],
  { default: undefined },
)

export const CapacityReservationTenancySchema = t.UnionEnum(['default', 'dedicated'], {
  default: undefined,
})

export const CapacityReservationStateSchema = t.UnionEnum(
  ['active', 'expired', 'cancelled', 'pending', 'failed'],
  { default: undefined },
)

export const EndDateTypeSchema = t.UnionEnum(['unlimited', 'limited'], { default: undefined })

export const InstanceMatchCriteriaSchema = t.UnionEnum(['open', 'targeted'], { default: undefined })

export const OutpostArnSchema = t.String({
  pattern: '^arn:aws([a-z-]+)?:outposts:[a-z\\d-]+:\\d{12}:outpost/op-[a-f0-9]{17}$',
})

export const PlacementGroupArnSchema = t.String({
  pattern: '^arn:aws([a-z-]+)?:ec2:[a-z\\d-]+:\\d{12}:placement-group/([^\\s].+[^\\s]){1,255}$',
})

export const AllocationTypeSchema = t.Literal('used')

export const CapacityAllocationSchema = t.Object(
  {
    AllocationType: t.Optional(t.Intersect([AllocationTypeSchema, t.Unknown()])),
    Count: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
  },
  { description: 'Information about instance capacity usage for a Capacity Reservation.' },
)

export const CapacityAllocationsSchema = t.Array(
  t.Intersect([CapacityAllocationSchema, t.Unknown()]),
)

export const CapacityReservationSchema = t.Object(
  {
    CapacityReservationId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    OwnerId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    CapacityReservationArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    AvailabilityZoneId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    InstanceType: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    InstancePlatform: t.Optional(
      t.Intersect([CapacityReservationInstancePlatformSchema, t.Unknown()]),
    ),
    AvailabilityZone: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Tenancy: t.Optional(t.Intersect([CapacityReservationTenancySchema, t.Unknown()])),
    TotalInstanceCount: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    AvailableInstanceCount: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    EbsOptimized: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    EphemeralStorage: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    State: t.Optional(t.Intersect([CapacityReservationStateSchema, t.Unknown()])),
    StartDate: t.Optional(t.Intersect([MillisecondDateTimeSchema, t.Unknown()])),
    EndDate: t.Optional(t.Intersect([DateTimeSchema, t.Unknown()])),
    EndDateType: t.Optional(t.Intersect([EndDateTypeSchema, t.Unknown()])),
    InstanceMatchCriteria: t.Optional(t.Intersect([InstanceMatchCriteriaSchema, t.Unknown()])),
    CreateDate: t.Optional(t.Intersect([DateTimeSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
    OutpostArn: t.Optional(t.Intersect([OutpostArnSchema, t.Unknown()])),
    CapacityReservationFleetId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    PlacementGroupArn: t.Optional(t.Intersect([PlacementGroupArnSchema, t.Unknown()])),
    CapacityAllocations: t.Optional(t.Intersect([CapacityAllocationsSchema, t.Unknown()])),
  },
  { description: 'Describes a Capacity Reservation.' },
)

export const CreateCapacityReservationResultSchema = t.Object({
  CapacityReservation: t.Optional(t.Intersect([CapacityReservationSchema, t.Unknown()])),
})

export const FleetInstanceMatchCriteriaSchema = t.Literal('open')

export const FleetCapacityReservationTenancySchema = t.Literal('default')

export const CapacityReservationIdSchema = t.String()

export const InstanceTypeSchema = t.UnionEnum(
  [
    'a1.medium',
    'a1.large',
    'a1.xlarge',
    'a1.2xlarge',
    'a1.4xlarge',
    'a1.metal',
    'c1.medium',
    'c1.xlarge',
    'c3.large',
    'c3.xlarge',
    'c3.2xlarge',
    'c3.4xlarge',
    'c3.8xlarge',
    'c4.large',
    'c4.xlarge',
    'c4.2xlarge',
    'c4.4xlarge',
    'c4.8xlarge',
    'c5.large',
    'c5.xlarge',
    'c5.2xlarge',
    'c5.4xlarge',
    'c5.9xlarge',
    'c5.12xlarge',
    'c5.18xlarge',
    'c5.24xlarge',
    'c5.metal',
    'c5a.large',
    'c5a.xlarge',
    'c5a.2xlarge',
    'c5a.4xlarge',
    'c5a.8xlarge',
    'c5a.12xlarge',
    'c5a.16xlarge',
    'c5a.24xlarge',
    'c5ad.large',
    'c5ad.xlarge',
    'c5ad.2xlarge',
    'c5ad.4xlarge',
    'c5ad.8xlarge',
    'c5ad.12xlarge',
    'c5ad.16xlarge',
    'c5ad.24xlarge',
    'c5d.large',
    'c5d.xlarge',
    'c5d.2xlarge',
    'c5d.4xlarge',
    'c5d.9xlarge',
    'c5d.12xlarge',
    'c5d.18xlarge',
    'c5d.24xlarge',
    'c5d.metal',
    'c5n.large',
    'c5n.xlarge',
    'c5n.2xlarge',
    'c5n.4xlarge',
    'c5n.9xlarge',
    'c5n.18xlarge',
    'c5n.metal',
    'c6g.medium',
    'c6g.large',
    'c6g.xlarge',
    'c6g.2xlarge',
    'c6g.4xlarge',
    'c6g.8xlarge',
    'c6g.12xlarge',
    'c6g.16xlarge',
    'c6g.metal',
    'c6gd.medium',
    'c6gd.large',
    'c6gd.xlarge',
    'c6gd.2xlarge',
    'c6gd.4xlarge',
    'c6gd.8xlarge',
    'c6gd.12xlarge',
    'c6gd.16xlarge',
    'c6gd.metal',
    'c6gn.medium',
    'c6gn.large',
    'c6gn.xlarge',
    'c6gn.2xlarge',
    'c6gn.4xlarge',
    'c6gn.8xlarge',
    'c6gn.12xlarge',
    'c6gn.16xlarge',
    'c6i.large',
    'c6i.xlarge',
    'c6i.2xlarge',
    'c6i.4xlarge',
    'c6i.8xlarge',
    'c6i.12xlarge',
    'c6i.16xlarge',
    'c6i.24xlarge',
    'c6i.32xlarge',
    'c6i.metal',
    'cc1.4xlarge',
    'cc2.8xlarge',
    'cg1.4xlarge',
    'cr1.8xlarge',
    'd2.xlarge',
    'd2.2xlarge',
    'd2.4xlarge',
    'd2.8xlarge',
    'd3.xlarge',
    'd3.2xlarge',
    'd3.4xlarge',
    'd3.8xlarge',
    'd3en.xlarge',
    'd3en.2xlarge',
    'd3en.4xlarge',
    'd3en.6xlarge',
    'd3en.8xlarge',
    'd3en.12xlarge',
    'dl1.24xlarge',
    'f1.2xlarge',
    'f1.4xlarge',
    'f1.16xlarge',
    'g2.2xlarge',
    'g2.8xlarge',
    'g3.4xlarge',
    'g3.8xlarge',
    'g3.16xlarge',
    'g3s.xlarge',
    'g4ad.xlarge',
    'g4ad.2xlarge',
    'g4ad.4xlarge',
    'g4ad.8xlarge',
    'g4ad.16xlarge',
    'g4dn.xlarge',
    'g4dn.2xlarge',
    'g4dn.4xlarge',
    'g4dn.8xlarge',
    'g4dn.12xlarge',
    'g4dn.16xlarge',
    'g4dn.metal',
    'g5.xlarge',
    'g5.2xlarge',
    'g5.4xlarge',
    'g5.8xlarge',
    'g5.12xlarge',
    'g5.16xlarge',
    'g5.24xlarge',
    'g5.48xlarge',
    'g5g.xlarge',
    'g5g.2xlarge',
    'g5g.4xlarge',
    'g5g.8xlarge',
    'g5g.16xlarge',
    'g5g.metal',
    'hi1.4xlarge',
    'hpc6a.48xlarge',
    'hs1.8xlarge',
    'h1.2xlarge',
    'h1.4xlarge',
    'h1.8xlarge',
    'h1.16xlarge',
    'i2.xlarge',
    'i2.2xlarge',
    'i2.4xlarge',
    'i2.8xlarge',
    'i3.large',
    'i3.xlarge',
    'i3.2xlarge',
    'i3.4xlarge',
    'i3.8xlarge',
    'i3.16xlarge',
    'i3.metal',
    'i3en.large',
    'i3en.xlarge',
    'i3en.2xlarge',
    'i3en.3xlarge',
    'i3en.6xlarge',
    'i3en.12xlarge',
    'i3en.24xlarge',
    'i3en.metal',
    'im4gn.large',
    'im4gn.xlarge',
    'im4gn.2xlarge',
    'im4gn.4xlarge',
    'im4gn.8xlarge',
    'im4gn.16xlarge',
    'inf1.xlarge',
    'inf1.2xlarge',
    'inf1.6xlarge',
    'inf1.24xlarge',
    'is4gen.medium',
    'is4gen.large',
    'is4gen.xlarge',
    'is4gen.2xlarge',
    'is4gen.4xlarge',
    'is4gen.8xlarge',
    'm1.small',
    'm1.medium',
    'm1.large',
    'm1.xlarge',
    'm2.xlarge',
    'm2.2xlarge',
    'm2.4xlarge',
    'm3.medium',
    'm3.large',
    'm3.xlarge',
    'm3.2xlarge',
    'm4.large',
    'm4.xlarge',
    'm4.2xlarge',
    'm4.4xlarge',
    'm4.10xlarge',
    'm4.16xlarge',
    'm5.large',
    'm5.xlarge',
    'm5.2xlarge',
    'm5.4xlarge',
    'm5.8xlarge',
    'm5.12xlarge',
    'm5.16xlarge',
    'm5.24xlarge',
    'm5.metal',
    'm5a.large',
    'm5a.xlarge',
    'm5a.2xlarge',
    'm5a.4xlarge',
    'm5a.8xlarge',
    'm5a.12xlarge',
    'm5a.16xlarge',
    'm5a.24xlarge',
    'm5ad.large',
    'm5ad.xlarge',
    'm5ad.2xlarge',
    'm5ad.4xlarge',
    'm5ad.8xlarge',
    'm5ad.12xlarge',
    'm5ad.16xlarge',
    'm5ad.24xlarge',
    'm5d.large',
    'm5d.xlarge',
    'm5d.2xlarge',
    'm5d.4xlarge',
    'm5d.8xlarge',
    'm5d.12xlarge',
    'm5d.16xlarge',
    'm5d.24xlarge',
    'm5d.metal',
    'm5dn.large',
    'm5dn.xlarge',
    'm5dn.2xlarge',
    'm5dn.4xlarge',
    'm5dn.8xlarge',
    'm5dn.12xlarge',
    'm5dn.16xlarge',
    'm5dn.24xlarge',
    'm5dn.metal',
    'm5n.large',
    'm5n.xlarge',
    'm5n.2xlarge',
    'm5n.4xlarge',
    'm5n.8xlarge',
    'm5n.12xlarge',
    'm5n.16xlarge',
    'm5n.24xlarge',
    'm5n.metal',
    'm5zn.large',
    'm5zn.xlarge',
    'm5zn.2xlarge',
    'm5zn.3xlarge',
    'm5zn.6xlarge',
    'm5zn.12xlarge',
    'm5zn.metal',
    'm6a.large',
    'm6a.xlarge',
    'm6a.2xlarge',
    'm6a.4xlarge',
    'm6a.8xlarge',
    'm6a.12xlarge',
    'm6a.16xlarge',
    'm6a.24xlarge',
    'm6a.32xlarge',
    'm6a.48xlarge',
    'm6g.metal',
    'm6g.medium',
    'm6g.large',
    'm6g.xlarge',
    'm6g.2xlarge',
    'm6g.4xlarge',
    'm6g.8xlarge',
    'm6g.12xlarge',
    'm6g.16xlarge',
    'm6gd.metal',
    'm6gd.medium',
    'm6gd.large',
    'm6gd.xlarge',
    'm6gd.2xlarge',
    'm6gd.4xlarge',
    'm6gd.8xlarge',
    'm6gd.12xlarge',
    'm6gd.16xlarge',
    'm6i.large',
    'm6i.xlarge',
    'm6i.2xlarge',
    'm6i.4xlarge',
    'm6i.8xlarge',
    'm6i.12xlarge',
    'm6i.16xlarge',
    'm6i.24xlarge',
    'm6i.32xlarge',
    'm6i.metal',
    'mac1.metal',
    'p2.xlarge',
    'p2.8xlarge',
    'p2.16xlarge',
    'p3.2xlarge',
    'p3.8xlarge',
    'p3.16xlarge',
    'p3dn.24xlarge',
    'p4d.24xlarge',
    'r3.large',
    'r3.xlarge',
    'r3.2xlarge',
    'r3.4xlarge',
    'r3.8xlarge',
    'r4.large',
    'r4.xlarge',
    'r4.2xlarge',
    'r4.4xlarge',
    'r4.8xlarge',
    'r4.16xlarge',
    'r5.large',
    'r5.xlarge',
    'r5.2xlarge',
    'r5.4xlarge',
    'r5.8xlarge',
    'r5.12xlarge',
    'r5.16xlarge',
    'r5.24xlarge',
    'r5.metal',
    'r5a.large',
    'r5a.xlarge',
    'r5a.2xlarge',
    'r5a.4xlarge',
    'r5a.8xlarge',
    'r5a.12xlarge',
    'r5a.16xlarge',
    'r5a.24xlarge',
    'r5ad.large',
    'r5ad.xlarge',
    'r5ad.2xlarge',
    'r5ad.4xlarge',
    'r5ad.8xlarge',
    'r5ad.12xlarge',
    'r5ad.16xlarge',
    'r5ad.24xlarge',
    'r5b.large',
    'r5b.xlarge',
    'r5b.2xlarge',
    'r5b.4xlarge',
    'r5b.8xlarge',
    'r5b.12xlarge',
    'r5b.16xlarge',
    'r5b.24xlarge',
    'r5b.metal',
    'r5d.large',
    'r5d.xlarge',
    'r5d.2xlarge',
    'r5d.4xlarge',
    'r5d.8xlarge',
    'r5d.12xlarge',
    'r5d.16xlarge',
    'r5d.24xlarge',
    'r5d.metal',
    'r5dn.large',
    'r5dn.xlarge',
    'r5dn.2xlarge',
    'r5dn.4xlarge',
    'r5dn.8xlarge',
    'r5dn.12xlarge',
    'r5dn.16xlarge',
    'r5dn.24xlarge',
    'r5dn.metal',
    'r5n.large',
    'r5n.xlarge',
    'r5n.2xlarge',
    'r5n.4xlarge',
    'r5n.8xlarge',
    'r5n.12xlarge',
    'r5n.16xlarge',
    'r5n.24xlarge',
    'r5n.metal',
    'r6g.medium',
    'r6g.large',
    'r6g.xlarge',
    'r6g.2xlarge',
    'r6g.4xlarge',
    'r6g.8xlarge',
    'r6g.12xlarge',
    'r6g.16xlarge',
    'r6g.metal',
    'r6gd.medium',
    'r6gd.large',
    'r6gd.xlarge',
    'r6gd.2xlarge',
    'r6gd.4xlarge',
    'r6gd.8xlarge',
    'r6gd.12xlarge',
    'r6gd.16xlarge',
    'r6gd.metal',
    'r6i.large',
    'r6i.xlarge',
    'r6i.2xlarge',
    'r6i.4xlarge',
    'r6i.8xlarge',
    'r6i.12xlarge',
    'r6i.16xlarge',
    'r6i.24xlarge',
    'r6i.32xlarge',
    'r6i.metal',
    't1.micro',
    't2.nano',
    't2.micro',
    't2.small',
    't2.medium',
    't2.large',
    't2.xlarge',
    't2.2xlarge',
    't3.nano',
    't3.micro',
    't3.small',
    't3.medium',
    't3.large',
    't3.xlarge',
    't3.2xlarge',
    't3a.nano',
    't3a.micro',
    't3a.small',
    't3a.medium',
    't3a.large',
    't3a.xlarge',
    't3a.2xlarge',
    't4g.nano',
    't4g.micro',
    't4g.small',
    't4g.medium',
    't4g.large',
    't4g.xlarge',
    't4g.2xlarge',
    'u-6tb1.56xlarge',
    'u-6tb1.112xlarge',
    'u-9tb1.112xlarge',
    'u-12tb1.112xlarge',
    'u-6tb1.metal',
    'u-9tb1.metal',
    'u-12tb1.metal',
    'u-18tb1.metal',
    'u-24tb1.metal',
    'vt1.3xlarge',
    'vt1.6xlarge',
    'vt1.24xlarge',
    'x1.16xlarge',
    'x1.32xlarge',
    'x1e.xlarge',
    'x1e.2xlarge',
    'x1e.4xlarge',
    'x1e.8xlarge',
    'x1e.16xlarge',
    'x1e.32xlarge',
    'x2iezn.2xlarge',
    'x2iezn.4xlarge',
    'x2iezn.6xlarge',
    'x2iezn.8xlarge',
    'x2iezn.12xlarge',
    'x2iezn.metal',
    'x2gd.medium',
    'x2gd.large',
    'x2gd.xlarge',
    'x2gd.2xlarge',
    'x2gd.4xlarge',
    'x2gd.8xlarge',
    'x2gd.12xlarge',
    'x2gd.16xlarge',
    'x2gd.metal',
    'z1d.large',
    'z1d.xlarge',
    'z1d.2xlarge',
    'z1d.3xlarge',
    'z1d.6xlarge',
    'z1d.12xlarge',
    'z1d.metal',
    'x2idn.16xlarge',
    'x2idn.24xlarge',
    'x2idn.32xlarge',
    'x2iedn.xlarge',
    'x2iedn.2xlarge',
    'x2iedn.4xlarge',
    'x2iedn.8xlarge',
    'x2iedn.16xlarge',
    'x2iedn.24xlarge',
    'x2iedn.32xlarge',
    'c6a.large',
    'c6a.xlarge',
    'c6a.2xlarge',
    'c6a.4xlarge',
    'c6a.8xlarge',
    'c6a.12xlarge',
    'c6a.16xlarge',
    'c6a.24xlarge',
    'c6a.32xlarge',
    'c6a.48xlarge',
    'c6a.metal',
    'm6a.metal',
    'i4i.large',
    'i4i.xlarge',
    'i4i.2xlarge',
    'i4i.4xlarge',
    'i4i.8xlarge',
    'i4i.16xlarge',
    'i4i.32xlarge',
    'i4i.metal',
    'x2idn.metal',
    'x2iedn.metal',
    'c7g.medium',
    'c7g.large',
    'c7g.xlarge',
    'c7g.2xlarge',
    'c7g.4xlarge',
    'c7g.8xlarge',
    'c7g.12xlarge',
    'c7g.16xlarge',
    'mac2.metal',
    'c6id.large',
    'c6id.xlarge',
    'c6id.2xlarge',
    'c6id.4xlarge',
    'c6id.8xlarge',
    'c6id.12xlarge',
    'c6id.16xlarge',
    'c6id.24xlarge',
    'c6id.32xlarge',
    'c6id.metal',
    'm6id.large',
    'm6id.xlarge',
    'm6id.2xlarge',
    'm6id.4xlarge',
    'm6id.8xlarge',
    'm6id.12xlarge',
    'm6id.16xlarge',
    'm6id.24xlarge',
    'm6id.32xlarge',
    'm6id.metal',
    'r6id.large',
    'r6id.xlarge',
    'r6id.2xlarge',
    'r6id.4xlarge',
    'r6id.8xlarge',
    'r6id.12xlarge',
    'r6id.16xlarge',
    'r6id.24xlarge',
    'r6id.32xlarge',
    'r6id.metal',
    'r6a.large',
    'r6a.xlarge',
    'r6a.2xlarge',
    'r6a.4xlarge',
    'r6a.8xlarge',
    'r6a.12xlarge',
    'r6a.16xlarge',
    'r6a.24xlarge',
    'r6a.32xlarge',
    'r6a.48xlarge',
    'r6a.metal',
    'p4de.24xlarge',
    'u-3tb1.56xlarge',
    'u-18tb1.112xlarge',
    'u-24tb1.112xlarge',
    'trn1.2xlarge',
    'trn1.32xlarge',
    'hpc6id.32xlarge',
    'c6in.large',
    'c6in.xlarge',
    'c6in.2xlarge',
    'c6in.4xlarge',
    'c6in.8xlarge',
    'c6in.12xlarge',
    'c6in.16xlarge',
    'c6in.24xlarge',
    'c6in.32xlarge',
    'm6in.large',
    'm6in.xlarge',
    'm6in.2xlarge',
    'm6in.4xlarge',
    'm6in.8xlarge',
    'm6in.12xlarge',
    'm6in.16xlarge',
    'm6in.24xlarge',
    'm6in.32xlarge',
    'm6idn.large',
    'm6idn.xlarge',
    'm6idn.2xlarge',
    'm6idn.4xlarge',
    'm6idn.8xlarge',
    'm6idn.12xlarge',
    'm6idn.16xlarge',
    'm6idn.24xlarge',
    'm6idn.32xlarge',
    'r6in.large',
    'r6in.xlarge',
    'r6in.2xlarge',
    'r6in.4xlarge',
    'r6in.8xlarge',
    'r6in.12xlarge',
    'r6in.16xlarge',
    'r6in.24xlarge',
    'r6in.32xlarge',
    'r6idn.large',
    'r6idn.xlarge',
    'r6idn.2xlarge',
    'r6idn.4xlarge',
    'r6idn.8xlarge',
    'r6idn.12xlarge',
    'r6idn.16xlarge',
    'r6idn.24xlarge',
    'r6idn.32xlarge',
    'c7g.metal',
    'm7g.medium',
    'm7g.large',
    'm7g.xlarge',
    'm7g.2xlarge',
    'm7g.4xlarge',
    'm7g.8xlarge',
    'm7g.12xlarge',
    'm7g.16xlarge',
    'm7g.metal',
    'r7g.medium',
    'r7g.large',
    'r7g.xlarge',
    'r7g.2xlarge',
    'r7g.4xlarge',
    'r7g.8xlarge',
    'r7g.12xlarge',
    'r7g.16xlarge',
    'r7g.metal',
    'c6in.metal',
    'm6in.metal',
    'm6idn.metal',
    'r6in.metal',
    'r6idn.metal',
  ],
  { default: undefined },
)

export const DoubleWithConstraintsSchema = t.Number({
  format: 'double',
  minimum: 0.001,
  maximum: 99.999,
})

export const IntegerWithConstraintsSchema = t.Integer({ minimum: 0, maximum: 9007199254740991 })

export const FleetCapacityReservationSchema = t.Object(
  {
    CapacityReservationId: t.Optional(t.Intersect([CapacityReservationIdSchema, t.Unknown()])),
    AvailabilityZoneId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    InstanceType: t.Optional(t.Intersect([InstanceTypeSchema, t.Unknown()])),
    InstancePlatform: t.Optional(
      t.Intersect([CapacityReservationInstancePlatformSchema, t.Unknown()]),
    ),
    AvailabilityZone: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    TotalInstanceCount: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    FulfilledCapacity: t.Optional(t.Intersect([DoubleSchema, t.Unknown()])),
    EbsOptimized: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    CreateDate: t.Optional(t.Intersect([MillisecondDateTimeSchema, t.Unknown()])),
    Weight: t.Optional(t.Intersect([DoubleWithConstraintsSchema, t.Unknown()])),
    Priority: t.Optional(t.Intersect([IntegerWithConstraintsSchema, t.Unknown()])),
  },
  { description: 'Information about a Capacity Reservation in a Capacity Reservation Fleet.' },
)

export const FleetCapacityReservationSetSchema = t.Array(
  t.Intersect([FleetCapacityReservationSchema, t.Unknown()]),
)

export const CreateCapacityReservationFleetResultSchema = t.Object({
  CapacityReservationFleetId: t.Optional(
    t.Intersect([CapacityReservationFleetIdSchema, t.Unknown()]),
  ),
  State: t.Optional(t.Intersect([CapacityReservationFleetStateSchema, t.Unknown()])),
  TotalTargetCapacity: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
  TotalFulfilledCapacity: t.Optional(t.Intersect([DoubleSchema, t.Unknown()])),
  InstanceMatchCriteria: t.Optional(t.Intersect([FleetInstanceMatchCriteriaSchema, t.Unknown()])),
  AllocationStrategy: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  CreateTime: t.Optional(t.Intersect([MillisecondDateTimeSchema, t.Unknown()])),
  EndDate: t.Optional(t.Intersect([MillisecondDateTimeSchema, t.Unknown()])),
  Tenancy: t.Optional(t.Intersect([FleetCapacityReservationTenancySchema, t.Unknown()])),
  FleetCapacityReservations: t.Optional(
    t.Intersect([FleetCapacityReservationSetSchema, t.Unknown()]),
  ),
  Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
})

export const ReservationFleetInstanceSpecificationSchema = t.Object(
  {
    InstanceType: t.Optional(t.Intersect([InstanceTypeSchema, t.Unknown()])),
    InstancePlatform: t.Optional(
      t.Intersect([CapacityReservationInstancePlatformSchema, t.Unknown()]),
    ),
    Weight: t.Optional(t.Intersect([DoubleWithConstraintsSchema, t.Unknown()])),
    AvailabilityZone: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    AvailabilityZoneId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    EbsOptimized: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    Priority: t.Optional(t.Intersect([IntegerWithConstraintsSchema, t.Unknown()])),
  },
  { description: 'Information about an instance type to use in a Capacity Reservation Fleet.' },
)

export const CarrierGatewayIdSchema = t.String()

export const VpcIdSchema = t.String()

export const CarrierGatewayStateSchema = t.UnionEnum(
  ['pending', 'available', 'deleting', 'deleted'],
  { default: undefined },
)

export const CarrierGatewaySchema = t.Object(
  {
    CarrierGatewayId: t.Optional(t.Intersect([CarrierGatewayIdSchema, t.Unknown()])),
    VpcId: t.Optional(t.Intersect([VpcIdSchema, t.Unknown()])),
    State: t.Optional(t.Intersect([CarrierGatewayStateSchema, t.Unknown()])),
    OwnerId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
  },
  { description: 'Describes a carrier gateway.' },
)

export const CreateCarrierGatewayResultSchema = t.Object({
  CarrierGateway: t.Optional(t.Intersect([CarrierGatewaySchema, t.Unknown()])),
})

export const ClientVpnEndpointStatusCodeSchema = t.UnionEnum(
  ['pending-associate', 'available', 'deleting', 'deleted'],
  { default: undefined },
)

export const ClientVpnEndpointStatusSchema = t.Object(
  {
    Code: t.Optional(t.Intersect([ClientVpnEndpointStatusCodeSchema, t.Unknown()])),
    Message: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'Describes the state of a Client VPN endpoint.' },
)

export const CreateClientVpnEndpointResultSchema = t.Object({
  ClientVpnEndpointId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  Status: t.Optional(t.Intersect([ClientVpnEndpointStatusSchema, t.Unknown()])),
  DnsName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const ClientVpnAuthenticationTypeSchema = t.UnionEnum(
  ['certificate-authentication', 'directory-service-authentication', 'federated-authentication'],
  { default: undefined },
)

export const DirectoryServiceAuthenticationRequestSchema = t.Object(
  { DirectoryId: t.Optional(t.Intersect([StringSchema, t.Unknown()])) },
  { description: 'Describes the Active Directory to be used for client authentication.' },
)

export const CertificateAuthenticationRequestSchema = t.Object(
  { ClientRootCertificateChainArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])) },
  { description: 'Information about the client certificate to be used for authentication.' },
)

export const FederatedAuthenticationRequestSchema = t.Object(
  {
    SAMLProviderArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    SelfServiceSAMLProviderArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'The IAM SAML identity provider used for federated authentication.' },
)

export const ClientVpnAuthenticationRequestSchema = t.Object(
  {
    Type: t.Optional(t.Intersect([ClientVpnAuthenticationTypeSchema, t.Unknown()])),
    ActiveDirectory: t.Optional(
      t.Intersect([DirectoryServiceAuthenticationRequestSchema, t.Unknown()]),
    ),
    MutualAuthentication: t.Optional(
      t.Intersect([CertificateAuthenticationRequestSchema, t.Unknown()]),
    ),
    FederatedAuthentication: t.Optional(
      t.Intersect([FederatedAuthenticationRequestSchema, t.Unknown()]),
    ),
  },
  {
    description:
      'Describes the authentication method to be used by a Client VPN endpoint. For more information, see <a href="https://docs.aws.amazon.com/vpn/latest/clientvpn-admin/authentication-authrization.html#client-authentication">Authentication</a> in the <i>Client VPN Administrator Guide</i>.',
  },
)

export const ClientVpnRouteStatusCodeSchema = t.UnionEnum(
  ['creating', 'active', 'failed', 'deleting'],
  { default: undefined },
)

export const ClientVpnRouteStatusSchema = t.Object(
  {
    Code: t.Optional(t.Intersect([ClientVpnRouteStatusCodeSchema, t.Unknown()])),
    Message: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'Describes the state of a Client VPN endpoint route.' },
)

export const CreateClientVpnRouteResultSchema = t.Object({
  Status: t.Optional(t.Intersect([ClientVpnRouteStatusSchema, t.Unknown()])),
})

export const Ipv4PoolCoipIdSchema = t.String()

export const CoipCidrSchema = t.Object(
  {
    Cidr: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    CoipPoolId: t.Optional(t.Intersect([Ipv4PoolCoipIdSchema, t.Unknown()])),
    LocalGatewayRouteTableId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: ' Information about a customer-owned IP address range. ' },
)

export const CreateCoipCidrResultSchema = t.Object({
  CoipCidr: t.Optional(t.Intersect([CoipCidrSchema, t.Unknown()])),
})

export const LocalGatewayRoutetableIdSchema = t.String()

export const CoipPoolSchema = t.Object(
  {
    PoolId: t.Optional(t.Intersect([Ipv4PoolCoipIdSchema, t.Unknown()])),
    PoolCidrs: t.Optional(t.Intersect([ValueStringListSchema, t.Unknown()])),
    LocalGatewayRouteTableId: t.Optional(
      t.Intersect([LocalGatewayRoutetableIdSchema, t.Unknown()]),
    ),
    Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
    PoolArn: t.Optional(t.Intersect([ResourceArnSchema, t.Unknown()])),
  },
  { description: 'Describes a customer-owned address pool.' },
)

export const CreateCoipPoolResultSchema = t.Object({
  CoipPool: t.Optional(t.Intersect([CoipPoolSchema, t.Unknown()])),
})

export const CustomerGatewaySchema = t.Object(
  {
    BgpAsn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    CustomerGatewayId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    IpAddress: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    CertificateArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    State: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Type: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    DeviceName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
  },
  { description: 'Describes a customer gateway.' },
)

export const CreateCustomerGatewayResultSchema = t.Object(
  { CustomerGateway: t.Optional(t.Intersect([CustomerGatewaySchema, t.Unknown()])) },
  {
    example: {
      CustomerGateway: {
        BgpAsn: '65534',
        CustomerGatewayId: 'cgw-0e11f167',
        IpAddress: '12.1.2.3',
        State: 'available',
        Type: 'ipsec.1',
      },
    },
    description: 'Contains the output of CreateCustomerGateway.',
  },
)

export const CoipPoolIdSchema = t.String()

export const SubnetStateSchema = t.UnionEnum(['pending', 'available'], { default: undefined })

export const SubnetIpv6CidrBlockAssociationSetSchema = t.Array(
  t.Intersect([SubnetIpv6CidrBlockAssociationSchema, t.Unknown()]),
)

export const HostnameTypeSchema = t.UnionEnum(['ip-name', 'resource-name'], { default: undefined })

export const PrivateDnsNameOptionsOnLaunchSchema = t.Object(
  {
    HostnameType: t.Optional(t.Intersect([HostnameTypeSchema, t.Unknown()])),
    EnableResourceNameDnsARecord: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    EnableResourceNameDnsAAAARecord: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  { description: 'Describes the options for instance hostnames.' },
)

export const SubnetSchema = t.Object(
  {
    AvailabilityZone: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    AvailabilityZoneId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    AvailableIpAddressCount: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    CidrBlock: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    DefaultForAz: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    EnableLniAtDeviceIndex: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    MapPublicIpOnLaunch: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    MapCustomerOwnedIpOnLaunch: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    CustomerOwnedIpv4Pool: t.Optional(t.Intersect([CoipPoolIdSchema, t.Unknown()])),
    State: t.Optional(t.Intersect([SubnetStateSchema, t.Unknown()])),
    SubnetId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    VpcId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    OwnerId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    AssignIpv6AddressOnCreation: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    Ipv6CidrBlockAssociationSet: t.Optional(
      t.Intersect([SubnetIpv6CidrBlockAssociationSetSchema, t.Unknown()]),
    ),
    Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
    SubnetArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    OutpostArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    EnableDns64: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    Ipv6Native: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    PrivateDnsNameOptionsOnLaunch: t.Optional(
      t.Intersect([PrivateDnsNameOptionsOnLaunchSchema, t.Unknown()]),
    ),
  },
  { description: 'Describes a subnet.' },
)

export const CreateDefaultSubnetResultSchema = t.Object({
  Subnet: t.Optional(t.Intersect([SubnetSchema, t.Unknown()])),
})

export const VpcStateSchema = t.UnionEnum(['pending', 'available'], { default: undefined })

export const TenancySchema = t.UnionEnum(['default', 'dedicated', 'host'], { default: undefined })

export const VpcIpv6CidrBlockAssociationSetSchema = t.Array(
  t.Intersect([VpcIpv6CidrBlockAssociationSchema, t.Unknown()]),
)

export const VpcCidrBlockAssociationSetSchema = t.Array(
  t.Intersect([VpcCidrBlockAssociationSchema, t.Unknown()]),
)

export const VpcSchema = t.Object(
  {
    CidrBlock: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    DhcpOptionsId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    State: t.Optional(t.Intersect([VpcStateSchema, t.Unknown()])),
    VpcId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    OwnerId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    InstanceTenancy: t.Optional(t.Intersect([TenancySchema, t.Unknown()])),
    Ipv6CidrBlockAssociationSet: t.Optional(
      t.Intersect([VpcIpv6CidrBlockAssociationSetSchema, t.Unknown()]),
    ),
    CidrBlockAssociationSet: t.Optional(
      t.Intersect([VpcCidrBlockAssociationSetSchema, t.Unknown()]),
    ),
    IsDefault: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
  },
  { description: 'Describes a VPC.' },
)

export const CreateDefaultVpcResultSchema = t.Object({
  Vpc: t.Optional(t.Intersect([VpcSchema, t.Unknown()])),
})

export const AttributeValueSchema = t.Object(
  { Value: t.Optional(t.Intersect([StringSchema, t.Unknown()])) },
  { description: 'Describes a value for a resource attribute that is a String.' },
)

export const DhcpConfigurationValueListSchema = t.Array(
  t.Intersect([AttributeValueSchema, t.Unknown()]),
)

export const DhcpConfigurationSchema = t.Object(
  {
    Key: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Values: t.Optional(t.Intersect([DhcpConfigurationValueListSchema, t.Unknown()])),
  },
  { description: 'Describes a DHCP configuration option.' },
)

export const DhcpConfigurationListSchema = t.Array(
  t.Intersect([DhcpConfigurationSchema, t.Unknown()]),
)

export const DhcpOptionsSchema = t.Object(
  {
    DhcpConfigurations: t.Optional(t.Intersect([DhcpConfigurationListSchema, t.Unknown()])),
    DhcpOptionsId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    OwnerId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
  },
  { description: 'Describes a set of DHCP options.' },
)

export const CreateDhcpOptionsResultSchema = t.Object(
  { DhcpOptions: t.Optional(t.Intersect([DhcpOptionsSchema, t.Unknown()])) },
  {
    example: {
      DhcpOptions: {
        DhcpConfigurations: [
          { Key: 'domain-name-servers', Values: [{ Value: '10.2.5.2' }, { Value: '10.2.5.1' }] },
        ],
        DhcpOptionsId: 'dopt-d9070ebb',
      },
    },
  },
)

export const NewDhcpConfigurationSchema = t.Object({
  Key: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  Values: t.Optional(t.Intersect([ValueStringListSchema, t.Unknown()])),
})

export const InternetGatewayAttachmentSchema = t.Object(
  {
    State: t.Optional(t.Intersect([AttachmentStatusSchema, t.Unknown()])),
    VpcId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  {
    description:
      'Describes the attachment of a VPC to an internet gateway or an egress-only internet gateway.',
  },
)

export const InternetGatewayAttachmentListSchema = t.Array(
  t.Intersect([InternetGatewayAttachmentSchema, t.Unknown()]),
)

export const EgressOnlyInternetGatewayIdSchema = t.String()

export const EgressOnlyInternetGatewaySchema = t.Object(
  {
    Attachments: t.Optional(t.Intersect([InternetGatewayAttachmentListSchema, t.Unknown()])),
    EgressOnlyInternetGatewayId: t.Optional(
      t.Intersect([EgressOnlyInternetGatewayIdSchema, t.Unknown()]),
    ),
    Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
  },
  { description: 'Describes an egress-only internet gateway.' },
)

export const CreateEgressOnlyInternetGatewayResultSchema = t.Object({
  ClientToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  EgressOnlyInternetGateway: t.Optional(
    t.Intersect([EgressOnlyInternetGatewaySchema, t.Unknown()]),
  ),
})

export const FleetIdSchema = t.String()

export const LaunchTemplateNameSchema = t.String({
  pattern: '[a-zA-Z0-9\\(\\)\\.\\-/_]+',
  minLength: 3,
  maxLength: 128,
})

export const FleetLaunchTemplateSpecificationSchema = t.Object(
  {
    LaunchTemplateId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    LaunchTemplateName: t.Optional(t.Intersect([LaunchTemplateNameSchema, t.Unknown()])),
    Version: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  {
    description:
      '<p>The Amazon EC2 launch template that can be used by a Spot Fleet to configure Amazon EC2 instances. You must specify either the ID or name of the launch template in the request, but not both.</p> <p>For information about launch templates, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2-launch-templates.html">Launch an instance from a launch template</a> in the <i>Amazon EC2 User Guide</i>.</p>',
  },
)

export const PlacementGroupNameSchema = t.String()

export const PlacementResponseSchema = t.Object(
  { GroupName: t.Optional(t.Intersect([PlacementGroupNameSchema, t.Unknown()])) },
  { description: 'Describes the placement of an instance.' },
)

export const VCpuCountRangeSchema = t.Object(
  {
    Min: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    Max: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
  },
  { description: 'The minimum and maximum number of vCPUs.' },
)

export const MemoryMiBSchema = t.Object(
  {
    Min: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    Max: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
  },
  { description: 'The minimum and maximum amount of memory, in MiB.' },
)

export const CpuManufacturerSchema = t.UnionEnum(['intel', 'amd', 'amazon-web-services'], {
  default: undefined,
})

export const CpuManufacturerSetSchema = t.Array(t.Intersect([CpuManufacturerSchema, t.Unknown()]))

export const MemoryGiBPerVCpuSchema = t.Object(
  {
    Min: t.Optional(t.Intersect([DoubleSchema, t.Unknown()])),
    Max: t.Optional(t.Intersect([DoubleSchema, t.Unknown()])),
  },
  { description: '<p>The minimum and maximum amount of memory per vCPU, in GiB.</p> <p/>' },
)

export const ExcludedInstanceTypeSchema = t.String({
  pattern: '[a-zA-Z0-9\\.\\*]+',
  minLength: 1,
  maxLength: 30,
})

export const ExcludedInstanceTypeSetSchema = t.Array(
  t.Intersect([ExcludedInstanceTypeSchema, t.Unknown()]),
  { minItems: 0, maxItems: 400 },
)

export const InstanceGenerationSchema = t.UnionEnum(['current', 'previous'], { default: undefined })

export const InstanceGenerationSetSchema = t.Array(
  t.Intersect([InstanceGenerationSchema, t.Unknown()]),
)

export const BareMetalSchema = t.UnionEnum(['included', 'required', 'excluded'], {
  default: undefined,
})

export const BurstablePerformanceSchema = t.UnionEnum(['included', 'required', 'excluded'], {
  default: undefined,
})

export const NetworkInterfaceCountSchema = t.Object(
  {
    Min: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    Max: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
  },
  { description: 'The minimum and maximum number of network interfaces.' },
)

export const LocalStorageSchema = t.UnionEnum(['included', 'required', 'excluded'], {
  default: undefined,
})

export const LocalStorageTypeSchema = t.UnionEnum(['hdd', 'ssd'], { default: undefined })

export const LocalStorageTypeSetSchema = t.Array(t.Intersect([LocalStorageTypeSchema, t.Unknown()]))

export const TotalLocalStorageGBSchema = t.Object(
  {
    Min: t.Optional(t.Intersect([DoubleSchema, t.Unknown()])),
    Max: t.Optional(t.Intersect([DoubleSchema, t.Unknown()])),
  },
  { description: 'The minimum and maximum amount of total local storage, in GB.' },
)

export const BaselineEbsBandwidthMbpsSchema = t.Object(
  {
    Min: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    Max: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
  },
  {
    description:
      'The minimum and maximum baseline bandwidth to Amazon EBS, in Mbps. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ebs-optimized.html">Amazon EBS–optimized instances</a> in the <i>Amazon EC2 User Guide</i>.',
  },
)

export const AcceleratorTypeSchema = t.UnionEnum(['gpu', 'fpga', 'inference'], {
  default: undefined,
})

export const AcceleratorTypeSetSchema = t.Array(t.Intersect([AcceleratorTypeSchema, t.Unknown()]))

export const AcceleratorCountSchema = t.Object(
  {
    Min: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    Max: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
  },
  {
    description:
      'The minimum and maximum number of accelerators (GPUs, FPGAs, or Amazon Web Services Inferentia chips) on an instance.',
  },
)

export const AcceleratorManufacturerSchema = t.UnionEnum(
  ['nvidia', 'amd', 'amazon-web-services', 'xilinx'],
  { default: undefined },
)

export const AcceleratorManufacturerSetSchema = t.Array(
  t.Intersect([AcceleratorManufacturerSchema, t.Unknown()]),
)

export const AcceleratorNameSchema = t.UnionEnum(
  ['a100', 'v100', 'k80', 't4', 'm60', 'radeon-pro-v520', 'vu9p', 'inferentia', 'k520'],
  { default: undefined },
)

export const AcceleratorNameSetSchema = t.Array(t.Intersect([AcceleratorNameSchema, t.Unknown()]))

export const AcceleratorTotalMemoryMiBSchema = t.Object(
  {
    Min: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    Max: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
  },
  { description: 'The minimum and maximum amount of total accelerator memory, in MiB.' },
)

export const NetworkBandwidthGbpsSchema = t.Object(
  {
    Min: t.Optional(t.Intersect([DoubleSchema, t.Unknown()])),
    Max: t.Optional(t.Intersect([DoubleSchema, t.Unknown()])),
  },
  {
    description:
      '<p>The minimum and maximum amount of network bandwidth, in gigabits per second (Gbps).</p> <note> <p>Setting the minimum bandwidth does not guarantee that your instance will achieve the minimum bandwidth. Amazon EC2 will identify instance types that support the specified minimum bandwidth, but the actual bandwidth of your instance might go below the specified minimum at times. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2-instance-network-bandwidth.html#available-instance-bandwidth">Available instance bandwidth</a> in the <i>Amazon EC2 User Guide</i>.</p> </note>',
  },
)

export const AllowedInstanceTypeSchema = t.String({
  pattern: '[a-zA-Z0-9\\.\\*]+',
  minLength: 1,
  maxLength: 30,
})

export const AllowedInstanceTypeSetSchema = t.Array(
  t.Intersect([AllowedInstanceTypeSchema, t.Unknown()]),
  { minItems: 0, maxItems: 400 },
)

export const InstanceRequirementsSchema = t.Object(
  {
    VCpuCount: t.Optional(t.Intersect([VCpuCountRangeSchema, t.Unknown()])),
    MemoryMiB: t.Optional(t.Intersect([MemoryMiBSchema, t.Unknown()])),
    CpuManufacturers: t.Optional(t.Intersect([CpuManufacturerSetSchema, t.Unknown()])),
    MemoryGiBPerVCpu: t.Optional(t.Intersect([MemoryGiBPerVCpuSchema, t.Unknown()])),
    ExcludedInstanceTypes: t.Optional(t.Intersect([ExcludedInstanceTypeSetSchema, t.Unknown()])),
    InstanceGenerations: t.Optional(t.Intersect([InstanceGenerationSetSchema, t.Unknown()])),
    SpotMaxPricePercentageOverLowestPrice: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    OnDemandMaxPricePercentageOverLowestPrice: t.Optional(
      t.Intersect([IntegerSchema, t.Unknown()]),
    ),
    BareMetal: t.Optional(t.Intersect([BareMetalSchema, t.Unknown()])),
    BurstablePerformance: t.Optional(t.Intersect([BurstablePerformanceSchema, t.Unknown()])),
    RequireHibernateSupport: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    NetworkInterfaceCount: t.Optional(t.Intersect([NetworkInterfaceCountSchema, t.Unknown()])),
    LocalStorage: t.Optional(t.Intersect([LocalStorageSchema, t.Unknown()])),
    LocalStorageTypes: t.Optional(t.Intersect([LocalStorageTypeSetSchema, t.Unknown()])),
    TotalLocalStorageGB: t.Optional(t.Intersect([TotalLocalStorageGBSchema, t.Unknown()])),
    BaselineEbsBandwidthMbps: t.Optional(
      t.Intersect([BaselineEbsBandwidthMbpsSchema, t.Unknown()]),
    ),
    AcceleratorTypes: t.Optional(t.Intersect([AcceleratorTypeSetSchema, t.Unknown()])),
    AcceleratorCount: t.Optional(t.Intersect([AcceleratorCountSchema, t.Unknown()])),
    AcceleratorManufacturers: t.Optional(
      t.Intersect([AcceleratorManufacturerSetSchema, t.Unknown()]),
    ),
    AcceleratorNames: t.Optional(t.Intersect([AcceleratorNameSetSchema, t.Unknown()])),
    AcceleratorTotalMemoryMiB: t.Optional(
      t.Intersect([AcceleratorTotalMemoryMiBSchema, t.Unknown()]),
    ),
    NetworkBandwidthGbps: t.Optional(t.Intersect([NetworkBandwidthGbpsSchema, t.Unknown()])),
    AllowedInstanceTypes: t.Optional(t.Intersect([AllowedInstanceTypeSetSchema, t.Unknown()])),
  },
  {
    description:
      '<p>The attributes for the instance types. When you specify instance attributes, Amazon EC2 will identify instance types with these attributes.</p> <p>When you specify multiple attributes, you get instance types that satisfy all of the specified attributes. If you specify multiple values for an attribute, you get instance types that satisfy any of the specified values.</p> <p>To limit the list of instance types from which Amazon EC2 can identify matching instance types, you can use one of the following parameters, but not both in the same request:</p> <ul> <li> <p> <code>AllowedInstanceTypes</code> - The instance types to include in the list. All other instance types are ignored, even if they match your specified attributes.</p> </li> <li> <p> <code>ExcludedInstanceTypes</code> - The instance types to exclude from the list, even if they match your specified attributes.</p> </li> </ul> <note> <p>You must specify <code>VCpuCount</code> and <code>MemoryMiB</code>. All other attributes are optional. Any unspecified optional attribute is set to its default.</p> </note> <p>For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2-fleet-attribute-based-instance-type-selection.html">Attribute-based instance type selection for EC2 Fleet</a>, <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/spot-fleet-attribute-based-instance-type-selection.html">Attribute-based instance type selection for Spot Fleet</a>, and <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/spot-placement-score.html">Spot placement score</a> in the <i>Amazon EC2 User Guide</i>.</p>',
  },
)

export const ImageIdSchema = t.String()

export const FleetLaunchTemplateOverridesSchema = t.Object(
  {
    InstanceType: t.Optional(t.Intersect([InstanceTypeSchema, t.Unknown()])),
    MaxPrice: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    SubnetId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    AvailabilityZone: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    WeightedCapacity: t.Optional(t.Intersect([DoubleSchema, t.Unknown()])),
    Priority: t.Optional(t.Intersect([DoubleSchema, t.Unknown()])),
    Placement: t.Optional(t.Intersect([PlacementResponseSchema, t.Unknown()])),
    InstanceRequirements: t.Optional(t.Intersect([InstanceRequirementsSchema, t.Unknown()])),
    ImageId: t.Optional(t.Intersect([ImageIdSchema, t.Unknown()])),
  },
  { description: 'Describes overrides for a launch template.' },
)

export const LaunchTemplateAndOverridesResponseSchema = t.Object(
  {
    LaunchTemplateSpecification: t.Optional(
      t.Intersect([FleetLaunchTemplateSpecificationSchema, t.Unknown()]),
    ),
    Overrides: t.Optional(t.Intersect([FleetLaunchTemplateOverridesSchema, t.Unknown()])),
  },
  { description: 'Describes a launch template and overrides.' },
)

export const InstanceLifecycleSchema = t.UnionEnum(['spot', 'on-demand'], { default: undefined })

export const CreateFleetErrorSchema = t.Object(
  {
    LaunchTemplateAndOverrides: t.Optional(
      t.Intersect([LaunchTemplateAndOverridesResponseSchema, t.Unknown()]),
    ),
    Lifecycle: t.Optional(t.Intersect([InstanceLifecycleSchema, t.Unknown()])),
    ErrorCode: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ErrorMessage: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'Describes the instances that could not be launched by the fleet.' },
)

export const CreateFleetErrorsSetSchema = t.Array(
  t.Intersect([CreateFleetErrorSchema, t.Unknown()]),
)

export const InstanceIdsSetSchema = t.Array(t.Intersect([InstanceIdSchema, t.Unknown()]))

export const PlatformValuesSchema = t.Literal('Windows')

export const CreateFleetInstanceSchema = t.Object(
  {
    LaunchTemplateAndOverrides: t.Optional(
      t.Intersect([LaunchTemplateAndOverridesResponseSchema, t.Unknown()]),
    ),
    Lifecycle: t.Optional(t.Intersect([InstanceLifecycleSchema, t.Unknown()])),
    InstanceIds: t.Optional(t.Intersect([InstanceIdsSetSchema, t.Unknown()])),
    InstanceType: t.Optional(t.Intersect([InstanceTypeSchema, t.Unknown()])),
    Platform: t.Optional(t.Intersect([PlatformValuesSchema, t.Unknown()])),
  },
  { description: 'Describes the instances that were launched by the fleet.' },
)

export const CreateFleetInstancesSetSchema = t.Array(
  t.Intersect([CreateFleetInstanceSchema, t.Unknown()]),
)

export const CreateFleetResultSchema = t.Object({
  FleetId: t.Optional(t.Intersect([FleetIdSchema, t.Unknown()])),
  Errors: t.Optional(t.Intersect([CreateFleetErrorsSetSchema, t.Unknown()])),
  Instances: t.Optional(t.Intersect([CreateFleetInstancesSetSchema, t.Unknown()])),
})

export const SpotAllocationStrategySchema = t.UnionEnum(
  [
    'lowest-price',
    'diversified',
    'capacity-optimized',
    'capacity-optimized-prioritized',
    'price-capacity-optimized',
  ],
  { default: undefined },
)

export const FleetReplacementStrategySchema = t.UnionEnum(['launch', 'launch-before-terminate'], {
  default: undefined,
})

export const FleetSpotCapacityRebalanceRequestSchema = t.Object(
  {
    ReplacementStrategy: t.Optional(t.Intersect([FleetReplacementStrategySchema, t.Unknown()])),
    TerminationDelay: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
  },
  {
    description:
      'The Spot Instance replacement strategy to use when Amazon EC2 emits a rebalance notification signal that your Spot Instance is at an elevated risk of being interrupted. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2-fleet-capacity-rebalance.html">Capacity rebalancing</a> in the <i>Amazon EC2 User Guide</i>.',
  },
)

export const FleetSpotMaintenanceStrategiesRequestSchema = t.Object(
  {
    CapacityRebalance: t.Optional(
      t.Intersect([FleetSpotCapacityRebalanceRequestSchema, t.Unknown()]),
    ),
  },
  {
    description:
      'The strategies for managing your Spot Instances that are at an elevated risk of being interrupted.',
  },
)

export const SpotInstanceInterruptionBehaviorSchema = t.UnionEnum(
  ['hibernate', 'stop', 'terminate'],
  { default: undefined },
)

export const FleetOnDemandAllocationStrategySchema = t.UnionEnum(['lowest-price', 'prioritized'], {
  default: undefined,
})

export const FleetCapacityReservationUsageStrategySchema = t.Literal(
  'use-capacity-reservations-first',
)

export const CapacityReservationOptionsRequestSchema = t.Object(
  {
    UsageStrategy: t.Optional(
      t.Intersect([FleetCapacityReservationUsageStrategySchema, t.Unknown()]),
    ),
  },
  {
    description:
      '<p>Describes the strategy for using unused Capacity Reservations for fulfilling On-Demand capacity.</p> <note> <p>This strategy can only be used if the EC2 Fleet is of type <code>instant</code>.</p> </note> <p>For more information about Capacity Reservations, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2-capacity-reservations.html">On-Demand Capacity Reservations</a> in the <i>Amazon EC2 User Guide</i>. For examples of using Capacity Reservations in an EC2 Fleet, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2-fleet-examples.html">EC2 Fleet example configurations</a> in the <i>Amazon EC2 User Guide</i>.</p>',
  },
)

export const LaunchTemplateIdSchema = t.String()

export const FleetLaunchTemplateSpecificationRequestSchema = t.Object(
  {
    LaunchTemplateId: t.Optional(t.Intersect([LaunchTemplateIdSchema, t.Unknown()])),
    LaunchTemplateName: t.Optional(t.Intersect([LaunchTemplateNameSchema, t.Unknown()])),
    Version: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  {
    description:
      '<p>The Amazon EC2 launch template that can be used by an EC2 Fleet to configure Amazon EC2 instances. You must specify either the ID or name of the launch template in the request, but not both.</p> <p>For information about launch templates, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2-launch-templates.html">Launch an instance from a launch template</a> in the <i>Amazon EC2 User Guide</i>.</p>',
  },
)

export const PlacementGroupIdSchema = t.String()

export const PlacementSchema = t.Object(
  {
    AvailabilityZone: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Affinity: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    GroupName: t.Optional(t.Intersect([PlacementGroupNameSchema, t.Unknown()])),
    PartitionNumber: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    HostId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Tenancy: t.Optional(t.Intersect([TenancySchema, t.Unknown()])),
    SpreadDomain: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    HostResourceGroupArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    GroupId: t.Optional(t.Intersect([PlacementGroupIdSchema, t.Unknown()])),
  },
  { description: 'Describes the placement of an instance.' },
)

export const VCpuCountRangeRequestSchema = t.Object(
  {
    Min: t.Intersect([IntegerSchema, t.Unknown()]),
    Max: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
  },
  { description: 'The minimum and maximum number of vCPUs.' },
)

export const MemoryMiBRequestSchema = t.Object(
  {
    Min: t.Intersect([IntegerSchema, t.Unknown()]),
    Max: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
  },
  { description: 'The minimum and maximum amount of memory, in MiB.' },
)

export const MemoryGiBPerVCpuRequestSchema = t.Object(
  {
    Min: t.Optional(t.Intersect([DoubleSchema, t.Unknown()])),
    Max: t.Optional(t.Intersect([DoubleSchema, t.Unknown()])),
  },
  { description: 'The minimum and maximum amount of memory per vCPU, in GiB.' },
)

export const NetworkInterfaceCountRequestSchema = t.Object(
  {
    Min: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    Max: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
  },
  { description: 'The minimum and maximum number of network interfaces.' },
)

export const TotalLocalStorageGBRequestSchema = t.Object(
  {
    Min: t.Optional(t.Intersect([DoubleSchema, t.Unknown()])),
    Max: t.Optional(t.Intersect([DoubleSchema, t.Unknown()])),
  },
  { description: 'The minimum and maximum amount of total local storage, in GB.' },
)

export const BaselineEbsBandwidthMbpsRequestSchema = t.Object(
  {
    Min: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    Max: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
  },
  {
    description:
      'The minimum and maximum baseline bandwidth to Amazon EBS, in Mbps. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ebs-optimized.html">Amazon EBS–optimized instances</a> in the <i>Amazon EC2 User Guide</i>.',
  },
)

export const AcceleratorCountRequestSchema = t.Object(
  {
    Min: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    Max: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
  },
  {
    description:
      'The minimum and maximum number of accelerators (GPUs, FPGAs, or Amazon Web Services Inferentia chips) on an instance. To exclude accelerator-enabled instance types, set <code>Max</code> to <code>0</code>.',
  },
)

export const AcceleratorTotalMemoryMiBRequestSchema = t.Object(
  {
    Min: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    Max: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
  },
  { description: 'The minimum and maximum amount of total accelerator memory, in MiB.' },
)

export const NetworkBandwidthGbpsRequestSchema = t.Object(
  {
    Min: t.Optional(t.Intersect([DoubleSchema, t.Unknown()])),
    Max: t.Optional(t.Intersect([DoubleSchema, t.Unknown()])),
  },
  {
    description:
      '<p>The minimum and maximum amount of network bandwidth, in gigabits per second (Gbps).</p> <note> <p>Setting the minimum bandwidth does not guarantee that your instance will achieve the minimum bandwidth. Amazon EC2 will identify instance types that support the specified minimum bandwidth, but the actual bandwidth of your instance might go below the specified minimum at times. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2-instance-network-bandwidth.html#available-instance-bandwidth">Available instance bandwidth</a> in the <i>Amazon EC2 User Guide</i>.</p> </note>',
  },
)

export const InstanceRequirementsRequestSchema = t.Object(
  {
    VCpuCount: t.Intersect([VCpuCountRangeRequestSchema, t.Unknown()]),
    MemoryMiB: t.Intersect([MemoryMiBRequestSchema, t.Unknown()]),
    CpuManufacturers: t.Optional(t.Intersect([CpuManufacturerSetSchema, t.Unknown()])),
    MemoryGiBPerVCpu: t.Optional(t.Intersect([MemoryGiBPerVCpuRequestSchema, t.Unknown()])),
    ExcludedInstanceTypes: t.Optional(t.Intersect([ExcludedInstanceTypeSetSchema, t.Unknown()])),
    InstanceGenerations: t.Optional(t.Intersect([InstanceGenerationSetSchema, t.Unknown()])),
    SpotMaxPricePercentageOverLowestPrice: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    OnDemandMaxPricePercentageOverLowestPrice: t.Optional(
      t.Intersect([IntegerSchema, t.Unknown()]),
    ),
    BareMetal: t.Optional(t.Intersect([BareMetalSchema, t.Unknown()])),
    BurstablePerformance: t.Optional(t.Intersect([BurstablePerformanceSchema, t.Unknown()])),
    RequireHibernateSupport: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    NetworkInterfaceCount: t.Optional(
      t.Intersect([NetworkInterfaceCountRequestSchema, t.Unknown()]),
    ),
    LocalStorage: t.Optional(t.Intersect([LocalStorageSchema, t.Unknown()])),
    LocalStorageTypes: t.Optional(t.Intersect([LocalStorageTypeSetSchema, t.Unknown()])),
    TotalLocalStorageGB: t.Optional(t.Intersect([TotalLocalStorageGBRequestSchema, t.Unknown()])),
    BaselineEbsBandwidthMbps: t.Optional(
      t.Intersect([BaselineEbsBandwidthMbpsRequestSchema, t.Unknown()]),
    ),
    AcceleratorTypes: t.Optional(t.Intersect([AcceleratorTypeSetSchema, t.Unknown()])),
    AcceleratorCount: t.Optional(t.Intersect([AcceleratorCountRequestSchema, t.Unknown()])),
    AcceleratorManufacturers: t.Optional(
      t.Intersect([AcceleratorManufacturerSetSchema, t.Unknown()]),
    ),
    AcceleratorNames: t.Optional(t.Intersect([AcceleratorNameSetSchema, t.Unknown()])),
    AcceleratorTotalMemoryMiB: t.Optional(
      t.Intersect([AcceleratorTotalMemoryMiBRequestSchema, t.Unknown()]),
    ),
    NetworkBandwidthGbps: t.Optional(t.Intersect([NetworkBandwidthGbpsRequestSchema, t.Unknown()])),
    AllowedInstanceTypes: t.Optional(t.Intersect([AllowedInstanceTypeSetSchema, t.Unknown()])),
  },
  {
    description:
      '<p>The attributes for the instance types. When you specify instance attributes, Amazon EC2 will identify instance types with these attributes.</p> <p>When you specify multiple attributes, you get instance types that satisfy all of the specified attributes. If you specify multiple values for an attribute, you get instance types that satisfy any of the specified values.</p> <p>To limit the list of instance types from which Amazon EC2 can identify matching instance types, you can use one of the following parameters, but not both in the same request:</p> <ul> <li> <p> <code>AllowedInstanceTypes</code> - The instance types to include in the list. All other instance types are ignored, even if they match your specified attributes.</p> </li> <li> <p> <code>ExcludedInstanceTypes</code> - The instance types to exclude from the list, even if they match your specified attributes.</p> </li> </ul> <note> <p>You must specify <code>VCpuCount</code> and <code>MemoryMiB</code>. All other attributes are optional. Any unspecified optional attribute is set to its default.</p> </note> <p>For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2-fleet-attribute-based-instance-type-selection.html">Attribute-based instance type selection for EC2 Fleet</a>, <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/spot-fleet-attribute-based-instance-type-selection.html">Attribute-based instance type selection for Spot Fleet</a>, and <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/spot-placement-score.html">Spot placement score</a> in the <i>Amazon EC2 User Guide</i>.</p>',
  },
)

export const FleetLaunchTemplateOverridesRequestSchema = t.Object(
  {
    InstanceType: t.Optional(t.Intersect([InstanceTypeSchema, t.Unknown()])),
    MaxPrice: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    SubnetId: t.Optional(t.Intersect([SubnetIdSchema, t.Unknown()])),
    AvailabilityZone: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    WeightedCapacity: t.Optional(t.Intersect([DoubleSchema, t.Unknown()])),
    Priority: t.Optional(t.Intersect([DoubleSchema, t.Unknown()])),
    Placement: t.Optional(t.Intersect([PlacementSchema, t.Unknown()])),
    InstanceRequirements: t.Optional(t.Intersect([InstanceRequirementsRequestSchema, t.Unknown()])),
    ImageId: t.Optional(t.Intersect([ImageIdSchema, t.Unknown()])),
  },
  { description: 'Describes overrides for a launch template.' },
)

export const FleetLaunchTemplateOverridesListRequestSchema = t.Array(
  t.Intersect([FleetLaunchTemplateOverridesRequestSchema, t.Unknown()]),
)

export const FleetLaunchTemplateConfigRequestSchema = t.Object(
  {
    LaunchTemplateSpecification: t.Optional(
      t.Intersect([FleetLaunchTemplateSpecificationRequestSchema, t.Unknown()]),
    ),
    Overrides: t.Optional(
      t.Intersect([FleetLaunchTemplateOverridesListRequestSchema, t.Unknown()]),
    ),
  },
  { description: 'Describes a launch template and overrides.' },
)

export const DefaultTargetCapacityTypeSchema = t.UnionEnum(['spot', 'on-demand'], {
  default: undefined,
})

export const TargetCapacityUnitTypeSchema = t.UnionEnum(['vcpu', 'memory-mib', 'units'], {
  default: undefined,
})

export const CreateFlowLogsResultSchema = t.Object({
  ClientToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  FlowLogIds: t.Optional(t.Intersect([ValueStringListSchema, t.Unknown()])),
  Unsuccessful: t.Optional(t.Intersect([UnsuccessfulItemSetSchema, t.Unknown()])),
})

export const FlowLogResourceIdSchema = t.String()

export const DestinationFileFormatSchema = t.UnionEnum(['plain-text', 'parquet'], {
  default: undefined,
})

export const CreateFpgaImageResultSchema = t.Object({
  FpgaImageId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  FpgaImageGlobalId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const CreateImageResultSchema = t.Object(
  { ImageId: t.Optional(t.Intersect([StringSchema, t.Unknown()])) },
  { example: { ImageId: 'ami-1a2b3c4d' } },
)

export const SnapshotIdSchema = t.String()

export const VolumeTypeSchema = t.UnionEnum(
  ['standard', 'io1', 'io2', 'gp2', 'sc1', 'st1', 'gp3'],
  { default: undefined },
)

export const EbsBlockDeviceSchema = t.Object(
  {
    DeleteOnTermination: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    Iops: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    SnapshotId: t.Optional(t.Intersect([SnapshotIdSchema, t.Unknown()])),
    VolumeSize: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    VolumeType: t.Optional(t.Intersect([VolumeTypeSchema, t.Unknown()])),
    KmsKeyId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Throughput: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    OutpostArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Encrypted: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  { description: 'Describes a block device for an EBS volume.' },
)

export const BlockDeviceMappingSchema = t.Object(
  {
    DeviceName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    VirtualName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Ebs: t.Optional(t.Intersect([EbsBlockDeviceSchema, t.Unknown()])),
    NoDevice: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  {
    description:
      'Describes a block device mapping, which defines the EBS volumes and instance store volumes to attach to an instance at launch.',
  },
)

export const CreateInstanceEventWindowResultSchema = t.Object({
  InstanceEventWindow: t.Optional(t.Intersect([InstanceEventWindowSchema, t.Unknown()])),
})

export const InstanceEventWindowTimeRangeRequestSchema = t.Object(
  {
    StartWeekDay: t.Optional(t.Intersect([WeekDaySchema, t.Unknown()])),
    StartHour: t.Optional(t.Intersect([HourSchema, t.Unknown()])),
    EndWeekDay: t.Optional(t.Intersect([WeekDaySchema, t.Unknown()])),
    EndHour: t.Optional(t.Intersect([HourSchema, t.Unknown()])),
  },
  { description: 'The start day and time and the end day and time of the time range, in UTC.' },
)

export const ContainerFormatSchema = t.Literal('ova')

export const DiskImageFormatSchema = t.UnionEnum(['VMDK', 'RAW', 'VHD'], { default: undefined })

export const ExportToS3TaskSchema = t.Object(
  {
    ContainerFormat: t.Optional(t.Intersect([ContainerFormatSchema, t.Unknown()])),
    DiskImageFormat: t.Optional(t.Intersect([DiskImageFormatSchema, t.Unknown()])),
    S3Bucket: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    S3Key: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'Describes the format and location for the export task.' },
)

export const ExportEnvironmentSchema = t.UnionEnum(['citrix', 'vmware', 'microsoft'], {
  default: undefined,
})

export const InstanceExportDetailsSchema = t.Object(
  {
    InstanceId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    TargetEnvironment: t.Optional(t.Intersect([ExportEnvironmentSchema, t.Unknown()])),
  },
  { description: 'Describes an instance to export.' },
)

export const ExportTaskStateSchema = t.UnionEnum(
  ['active', 'cancelling', 'cancelled', 'completed'],
  { default: undefined },
)

export const ExportTaskSchema = t.Object(
  {
    Description: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ExportTaskId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ExportToS3Task: t.Optional(t.Intersect([ExportToS3TaskSchema, t.Unknown()])),
    InstanceExportDetails: t.Optional(t.Intersect([InstanceExportDetailsSchema, t.Unknown()])),
    State: t.Optional(t.Intersect([ExportTaskStateSchema, t.Unknown()])),
    StatusMessage: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
  },
  { description: 'Describes an export instance task.' },
)

export const CreateInstanceExportTaskResultSchema = t.Object({
  ExportTask: t.Optional(t.Intersect([ExportTaskSchema, t.Unknown()])),
})

export const InternetGatewaySchema = t.Object(
  {
    Attachments: t.Optional(t.Intersect([InternetGatewayAttachmentListSchema, t.Unknown()])),
    InternetGatewayId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    OwnerId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
  },
  { description: 'Describes an internet gateway.' },
)

export const CreateInternetGatewayResultSchema = t.Object(
  { InternetGateway: t.Optional(t.Intersect([InternetGatewaySchema, t.Unknown()])) },
  {
    example: { InternetGateway: { Attachments: [], InternetGatewayId: 'igw-c0a643a9', Tags: [] } },
  },
)

export const IpamScopeIdSchema = t.String()

export const IpamOperatingRegionSchema = t.Object(
  { RegionName: t.Optional(t.Intersect([StringSchema, t.Unknown()])) },
  {
    description:
      '<p>The operating Regions for an IPAM. Operating Regions are Amazon Web Services Regions where the IPAM is allowed to manage IP address CIDRs. IPAM only discovers and monitors resources in the Amazon Web Services Regions you select as operating Regions.</p> <p>For more information about operating Regions, see <a href="https://docs.aws.amazon.com/vpc/latest/ipam/create-ipam.html">Create an IPAM</a> in the <i>Amazon VPC IPAM User Guide</i>.</p>',
  },
)

export const IpamOperatingRegionSetSchema = t.Array(
  t.Intersect([IpamOperatingRegionSchema, t.Unknown()]),
)

export const IpamStateSchema = t.UnionEnum(
  [
    'create-in-progress',
    'create-complete',
    'create-failed',
    'modify-in-progress',
    'modify-complete',
    'modify-failed',
    'delete-in-progress',
    'delete-complete',
    'delete-failed',
    'isolate-in-progress',
    'isolate-complete',
    'restore-in-progress',
  ],
  { default: undefined },
)

export const IpamSchema = t.Object(
  {
    OwnerId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    IpamId: t.Optional(t.Intersect([IpamIdSchema, t.Unknown()])),
    IpamArn: t.Optional(t.Intersect([ResourceArnSchema, t.Unknown()])),
    IpamRegion: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    PublicDefaultScopeId: t.Optional(t.Intersect([IpamScopeIdSchema, t.Unknown()])),
    PrivateDefaultScopeId: t.Optional(t.Intersect([IpamScopeIdSchema, t.Unknown()])),
    ScopeCount: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    Description: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    OperatingRegions: t.Optional(t.Intersect([IpamOperatingRegionSetSchema, t.Unknown()])),
    State: t.Optional(t.Intersect([IpamStateSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
    DefaultResourceDiscoveryId: t.Optional(
      t.Intersect([IpamResourceDiscoveryIdSchema, t.Unknown()]),
    ),
    DefaultResourceDiscoveryAssociationId: t.Optional(
      t.Intersect([IpamResourceDiscoveryAssociationIdSchema, t.Unknown()]),
    ),
    ResourceDiscoveryAssociationCount: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
  },
  {
    description:
      'IPAM is a VPC feature that you can use to automate your IP address management workflows including assigning, tracking, troubleshooting, and auditing IP addresses across Amazon Web Services Regions and accounts throughout your Amazon Web Services Organization. For more information, see <a href="https://docs.aws.amazon.com/vpc/latest/ipam/what-is-it-ipam.html">What is IPAM?</a> in the <i>Amazon VPC IPAM User Guide</i>.',
  },
)

export const CreateIpamResultSchema = t.Object({
  Ipam: t.Optional(t.Intersect([IpamSchema, t.Unknown()])),
})

export const AddIpamOperatingRegionSchema = t.Object(
  { RegionName: t.Optional(t.Intersect([StringSchema, t.Unknown()])) },
  {
    description:
      '<p>Add an operating Region to an IPAM. Operating Regions are Amazon Web Services Regions where the IPAM is allowed to manage IP address CIDRs. IPAM only discovers and monitors resources in the Amazon Web Services Regions you select as operating Regions.</p> <p>For more information about operating Regions, see <a href="https://docs.aws.amazon.com/vpc/latest/ipam/create-ipam.html">Create an IPAM</a> in the <i>Amazon VPC IPAM User Guide</i>. </p>',
  },
)

export const IpamPoolIdSchema = t.String()

export const IpamScopeTypeSchema = t.UnionEnum(['public', 'private'], { default: undefined })

export const IpamPoolStateSchema = t.UnionEnum(
  [
    'create-in-progress',
    'create-complete',
    'create-failed',
    'modify-in-progress',
    'modify-complete',
    'modify-failed',
    'delete-in-progress',
    'delete-complete',
    'delete-failed',
    'isolate-in-progress',
    'isolate-complete',
    'restore-in-progress',
  ],
  { default: undefined },
)

export const AddressFamilySchema = t.UnionEnum(['ipv4', 'ipv6'], { default: undefined })

export const IpamNetmaskLengthSchema = t.Integer({ minimum: 0, maximum: 128 })

export const IpamResourceTagSchema = t.Object(
  {
    Key: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Value: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  {
    description:
      'The key/value combination of a tag assigned to the resource. Use the tag key in the filter name and the tag value as the filter value. For example, to find all resources that have a tag with the key <code>Owner</code> and the value <code>TeamA</code>, specify <code>tag:Owner</code> for the filter name and <code>TeamA</code> for the filter value.',
  },
)

export const IpamResourceTagListSchema = t.Array(t.Intersect([IpamResourceTagSchema, t.Unknown()]))

export const IpamPoolAwsServiceSchema = t.Literal('ec2')

export const IpamPoolPublicIpSourceSchema = t.UnionEnum(['amazon', 'byoip'], { default: undefined })

export const IpamPoolSchema = t.Object(
  {
    OwnerId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    IpamPoolId: t.Optional(t.Intersect([IpamPoolIdSchema, t.Unknown()])),
    SourceIpamPoolId: t.Optional(t.Intersect([IpamPoolIdSchema, t.Unknown()])),
    IpamPoolArn: t.Optional(t.Intersect([ResourceArnSchema, t.Unknown()])),
    IpamScopeArn: t.Optional(t.Intersect([ResourceArnSchema, t.Unknown()])),
    IpamScopeType: t.Optional(t.Intersect([IpamScopeTypeSchema, t.Unknown()])),
    IpamArn: t.Optional(t.Intersect([ResourceArnSchema, t.Unknown()])),
    IpamRegion: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Locale: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    PoolDepth: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    State: t.Optional(t.Intersect([IpamPoolStateSchema, t.Unknown()])),
    StateMessage: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Description: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    AutoImport: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    PubliclyAdvertisable: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    AddressFamily: t.Optional(t.Intersect([AddressFamilySchema, t.Unknown()])),
    AllocationMinNetmaskLength: t.Optional(t.Intersect([IpamNetmaskLengthSchema, t.Unknown()])),
    AllocationMaxNetmaskLength: t.Optional(t.Intersect([IpamNetmaskLengthSchema, t.Unknown()])),
    AllocationDefaultNetmaskLength: t.Optional(t.Intersect([IpamNetmaskLengthSchema, t.Unknown()])),
    AllocationResourceTags: t.Optional(t.Intersect([IpamResourceTagListSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
    AwsService: t.Optional(t.Intersect([IpamPoolAwsServiceSchema, t.Unknown()])),
    PublicIpSource: t.Optional(t.Intersect([IpamPoolPublicIpSourceSchema, t.Unknown()])),
  },
  {
    description:
      'In IPAM, a pool is a collection of contiguous IP addresses CIDRs. Pools enable you to organize your IP addresses according to your routing and security needs. For example, if you have separate routing and security needs for development and production applications, you can create a pool for each.',
  },
)

export const CreateIpamPoolResultSchema = t.Object({
  IpamPool: t.Optional(t.Intersect([IpamPoolSchema, t.Unknown()])),
})

export const RequestIpamResourceTagSchema = t.Object(
  {
    Key: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Value: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'A tag on an IPAM resource.' },
)

export const IpamResourceDiscoveryStateSchema = t.UnionEnum(
  [
    'create-in-progress',
    'create-complete',
    'create-failed',
    'modify-in-progress',
    'modify-complete',
    'modify-failed',
    'delete-in-progress',
    'delete-complete',
    'delete-failed',
    'isolate-in-progress',
    'isolate-complete',
    'restore-in-progress',
  ],
  { default: undefined },
)

export const IpamResourceDiscoverySchema = t.Object(
  {
    OwnerId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    IpamResourceDiscoveryId: t.Optional(t.Intersect([IpamResourceDiscoveryIdSchema, t.Unknown()])),
    IpamResourceDiscoveryArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    IpamResourceDiscoveryRegion: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Description: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    OperatingRegions: t.Optional(t.Intersect([IpamOperatingRegionSetSchema, t.Unknown()])),
    IsDefault: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    State: t.Optional(t.Intersect([IpamResourceDiscoveryStateSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
  },
  {
    description:
      'A resource discovery is an IPAM component that enables IPAM to manage and monitor resources that belong to the owning account.',
  },
)

export const CreateIpamResourceDiscoveryResultSchema = t.Object({
  IpamResourceDiscovery: t.Optional(t.Intersect([IpamResourceDiscoverySchema, t.Unknown()])),
})

export const IpamScopeStateSchema = t.UnionEnum(
  [
    'create-in-progress',
    'create-complete',
    'create-failed',
    'modify-in-progress',
    'modify-complete',
    'modify-failed',
    'delete-in-progress',
    'delete-complete',
    'delete-failed',
    'isolate-in-progress',
    'isolate-complete',
    'restore-in-progress',
  ],
  { default: undefined },
)

export const IpamScopeSchema = t.Object(
  {
    OwnerId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    IpamScopeId: t.Optional(t.Intersect([IpamScopeIdSchema, t.Unknown()])),
    IpamScopeArn: t.Optional(t.Intersect([ResourceArnSchema, t.Unknown()])),
    IpamArn: t.Optional(t.Intersect([ResourceArnSchema, t.Unknown()])),
    IpamRegion: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    IpamScopeType: t.Optional(t.Intersect([IpamScopeTypeSchema, t.Unknown()])),
    IsDefault: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    Description: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    PoolCount: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    State: t.Optional(t.Intersect([IpamScopeStateSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
  },
  {
    description:
      '<p>In IPAM, a scope is the highest-level container within IPAM. An IPAM contains two default scopes. Each scope represents the IP space for a single network. The private scope is intended for all private IP address space. The public scope is intended for all public IP address space. Scopes enable you to reuse IP addresses across multiple unconnected networks without causing IP address overlap or conflict.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/vpc/latest/ipam/how-it-works-ipam.html">How IPAM works</a> in the <i>Amazon VPC IPAM User Guide</i>.</p>',
  },
)

export const CreateIpamScopeResultSchema = t.Object({
  IpamScope: t.Optional(t.Intersect([IpamScopeSchema, t.Unknown()])),
})

export const SensitiveUserDataSchema = t.String()

export const KeyPairSchema = t.Object(
  {
    KeyFingerprint: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    KeyMaterial: t.Optional(t.Intersect([SensitiveUserDataSchema, t.Unknown()])),
    KeyName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    KeyPairId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
  },
  { description: 'Describes a key pair.' },
)

export const LaunchTemplateSchema = t.Object(
  {
    LaunchTemplateId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    LaunchTemplateName: t.Optional(t.Intersect([LaunchTemplateNameSchema, t.Unknown()])),
    CreateTime: t.Optional(t.Intersect([DateTimeSchema, t.Unknown()])),
    CreatedBy: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    DefaultVersionNumber: t.Optional(t.Intersect([LongSchema, t.Unknown()])),
    LatestVersionNumber: t.Optional(t.Intersect([LongSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
  },
  { description: 'Describes a launch template.' },
)

export const ValidationErrorSchema = t.Object(
  {
    Code: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Message: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  {
    description:
      'The error code and error message that is returned for a parameter or parameter combination that is not valid when a new launch template or new version of a launch template is created.',
  },
)

export const ErrorSetSchema = t.Array(t.Intersect([ValidationErrorSchema, t.Unknown()]))

export const ValidationWarningSchema = t.Object(
  { Errors: t.Optional(t.Intersect([ErrorSetSchema, t.Unknown()])) },
  {
    description:
      'The error codes and error messages that are returned for the parameters or parameter combinations that are not valid when a new launch template or new version of a launch template is created.',
  },
)

export const CreateLaunchTemplateResultSchema = t.Object(
  {
    LaunchTemplate: t.Optional(t.Intersect([LaunchTemplateSchema, t.Unknown()])),
    Warning: t.Optional(t.Intersect([ValidationWarningSchema, t.Unknown()])),
  },
  {
    example: {
      LaunchTemplate: {
        CreateTime: '2017-11-27T09:13:24.000Z',
        CreatedBy: 'arn:aws:iam::123456789012:root',
        DefaultVersionNumber: 1,
        LatestVersionNumber: 1,
        LaunchTemplateId: 'lt-01238c059e3466abc',
        LaunchTemplateName: 'my-template',
      },
    },
  },
)

export const KernelIdSchema = t.String()

export const LaunchTemplateIamInstanceProfileSpecificationRequestSchema = t.Object(
  {
    Arn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Name: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'An IAM instance profile.' },
)

export const KmsKeyIdSchema = t.String()

export const LaunchTemplateEbsBlockDeviceRequestSchema = t.Object(
  {
    Encrypted: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    DeleteOnTermination: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    Iops: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    KmsKeyId: t.Optional(t.Intersect([KmsKeyIdSchema, t.Unknown()])),
    SnapshotId: t.Optional(t.Intersect([SnapshotIdSchema, t.Unknown()])),
    VolumeSize: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    VolumeType: t.Optional(t.Intersect([VolumeTypeSchema, t.Unknown()])),
    Throughput: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
  },
  { description: 'The parameters for a block device for an EBS volume.' },
)

export const LaunchTemplateBlockDeviceMappingRequestSchema = t.Object(
  {
    DeviceName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    VirtualName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Ebs: t.Optional(t.Intersect([LaunchTemplateEbsBlockDeviceRequestSchema, t.Unknown()])),
    NoDevice: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'Describes a block device mapping.' },
)

export const LaunchTemplateBlockDeviceMappingRequestListSchema = t.Array(
  t.Intersect([LaunchTemplateBlockDeviceMappingRequestSchema, t.Unknown()]),
)

export const SecurityGroupIdStringListSchema = t.Array(
  t.Intersect([SecurityGroupIdSchema, t.Unknown()]),
)

export const InstanceIpv6AddressRequestSchema = t.Object(
  { Ipv6Address: t.Optional(t.Intersect([StringSchema, t.Unknown()])) },
  { description: 'Describes an IPv6 address.' },
)

export const InstanceIpv6AddressListRequestSchema = t.Array(
  t.Intersect([InstanceIpv6AddressRequestSchema, t.Unknown()]),
)

export const NetworkInterfaceIdSchema = t.String()

export const PrivateIpAddressSpecificationSchema = t.Object(
  {
    Primary: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    PrivateIpAddress: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'Describes a secondary private IPv4 address for a network interface.' },
)

export const PrivateIpAddressSpecificationListSchema = t.Array(
  t.Intersect([PrivateIpAddressSpecificationSchema, t.Unknown()]),
)

export const Ipv4PrefixSpecificationRequestSchema = t.Object(
  { Ipv4Prefix: t.Optional(t.Intersect([StringSchema, t.Unknown()])) },
  { description: 'Describes the IPv4 prefix option for a network interface.' },
)

export const Ipv4PrefixListSchema = t.Array(
  t.Intersect([Ipv4PrefixSpecificationRequestSchema, t.Unknown()]),
)

export const Ipv6PrefixSpecificationRequestSchema = t.Object(
  { Ipv6Prefix: t.Optional(t.Intersect([StringSchema, t.Unknown()])) },
  { description: 'Describes the IPv4 prefix option for a network interface.' },
)

export const Ipv6PrefixListSchema = t.Array(
  t.Intersect([Ipv6PrefixSpecificationRequestSchema, t.Unknown()]),
)

export const LaunchTemplateInstanceNetworkInterfaceSpecificationRequestSchema = t.Object(
  {
    AssociateCarrierIpAddress: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    AssociatePublicIpAddress: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    DeleteOnTermination: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    Description: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    DeviceIndex: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    Groups: t.Optional(t.Intersect([SecurityGroupIdStringListSchema, t.Unknown()])),
    InterfaceType: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Ipv6AddressCount: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    Ipv6Addresses: t.Optional(t.Intersect([InstanceIpv6AddressListRequestSchema, t.Unknown()])),
    NetworkInterfaceId: t.Optional(t.Intersect([NetworkInterfaceIdSchema, t.Unknown()])),
    PrivateIpAddress: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    PrivateIpAddresses: t.Optional(
      t.Intersect([PrivateIpAddressSpecificationListSchema, t.Unknown()]),
    ),
    SecondaryPrivateIpAddressCount: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    SubnetId: t.Optional(t.Intersect([SubnetIdSchema, t.Unknown()])),
    NetworkCardIndex: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    Ipv4Prefixes: t.Optional(t.Intersect([Ipv4PrefixListSchema, t.Unknown()])),
    Ipv4PrefixCount: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    Ipv6Prefixes: t.Optional(t.Intersect([Ipv6PrefixListSchema, t.Unknown()])),
    Ipv6PrefixCount: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
  },
  { description: 'The parameters for a network interface.' },
)

export const LaunchTemplateInstanceNetworkInterfaceSpecificationRequestListSchema = t.Array(
  t.Intersect([LaunchTemplateInstanceNetworkInterfaceSpecificationRequestSchema, t.Unknown()]),
)

export const KeyPairNameSchema = t.String()

export const LaunchTemplatesMonitoringRequestSchema = t.Object(
  { Enabled: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])) },
  { description: 'Describes the monitoring for the instance.' },
)

export const LaunchTemplatePlacementRequestSchema = t.Object(
  {
    AvailabilityZone: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Affinity: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    GroupName: t.Optional(t.Intersect([PlacementGroupNameSchema, t.Unknown()])),
    HostId: t.Optional(t.Intersect([DedicatedHostIdSchema, t.Unknown()])),
    Tenancy: t.Optional(t.Intersect([TenancySchema, t.Unknown()])),
    SpreadDomain: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    HostResourceGroupArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    PartitionNumber: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    GroupId: t.Optional(t.Intersect([PlacementGroupIdSchema, t.Unknown()])),
  },
  { description: 'Describes the placement of an instance.' },
)

export const RamdiskIdSchema = t.String()

export const ShutdownBehaviorSchema = t.UnionEnum(['stop', 'terminate'], { default: undefined })

export const LaunchTemplateTagSpecificationRequestSchema = t.Object(
  {
    ResourceType: t.Optional(t.Intersect([ResourceTypeSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
  },
  {
    description:
      'The tags specification for the resources that are created during instance launch.',
  },
)

export const LaunchTemplateTagSpecificationRequestListSchema = t.Array(
  t.Intersect([LaunchTemplateTagSpecificationRequestSchema, t.Unknown()]),
)

export const ElasticGpuSpecificationSchema = t.Object(
  { Type: t.Intersect([StringSchema, t.Unknown()]) },
  { description: 'A specification for an Elastic Graphics accelerator.' },
)

export const ElasticGpuSpecificationListSchema = t.Array(
  t.Intersect([ElasticGpuSpecificationSchema, t.Unknown()]),
)

export const LaunchTemplateElasticInferenceAcceleratorCountSchema = t.Integer({
  minimum: 1,
  maximum: 9007199254740991,
})

export const LaunchTemplateElasticInferenceAcceleratorSchema = t.Object(
  {
    Type: t.Intersect([StringSchema, t.Unknown()]),
    Count: t.Optional(
      t.Intersect([LaunchTemplateElasticInferenceAcceleratorCountSchema, t.Unknown()]),
    ),
  },
  { description: ' Describes an elastic inference accelerator. ' },
)

export const LaunchTemplateElasticInferenceAcceleratorListSchema = t.Array(
  t.Intersect([LaunchTemplateElasticInferenceAcceleratorSchema, t.Unknown()]),
)

export const SecurityGroupNameSchema = t.String()

export const SecurityGroupStringListSchema = t.Array(
  t.Intersect([SecurityGroupNameSchema, t.Unknown()]),
)

export const MarketTypeSchema = t.Literal('spot')

export const SpotInstanceTypeSchema = t.UnionEnum(['one-time', 'persistent'], {
  default: undefined,
})

export const InstanceInterruptionBehaviorSchema = t.UnionEnum(['hibernate', 'stop', 'terminate'], {
  default: undefined,
})

export const LaunchTemplateSpotMarketOptionsRequestSchema = t.Object(
  {
    MaxPrice: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    SpotInstanceType: t.Optional(t.Intersect([SpotInstanceTypeSchema, t.Unknown()])),
    BlockDurationMinutes: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    ValidUntil: t.Optional(t.Intersect([DateTimeSchema, t.Unknown()])),
    InstanceInterruptionBehavior: t.Optional(
      t.Intersect([InstanceInterruptionBehaviorSchema, t.Unknown()]),
    ),
  },
  { description: 'The options for Spot Instances.' },
)

export const LaunchTemplateInstanceMarketOptionsRequestSchema = t.Object(
  {
    MarketType: t.Optional(t.Intersect([MarketTypeSchema, t.Unknown()])),
    SpotOptions: t.Optional(
      t.Intersect([LaunchTemplateSpotMarketOptionsRequestSchema, t.Unknown()]),
    ),
  },
  { description: 'The market (purchasing) option for the instances.' },
)

export const CreditSpecificationRequestSchema = t.Object(
  { CpuCredits: t.Intersect([StringSchema, t.Unknown()]) },
  { description: 'The credit option for CPU usage of a T instance.' },
)

export const LaunchTemplateCpuOptionsRequestSchema = t.Object(
  {
    CoreCount: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    ThreadsPerCore: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
  },
  {
    description:
      'The CPU options for the instance. Both the core count and threads per core must be specified in the request.',
  },
)

export const CapacityReservationPreferenceSchema = t.UnionEnum(['open', 'none'], {
  default: undefined,
})

export const CapacityReservationTargetSchema = t.Object(
  {
    CapacityReservationId: t.Optional(t.Intersect([CapacityReservationIdSchema, t.Unknown()])),
    CapacityReservationResourceGroupArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'Describes a target Capacity Reservation or Capacity Reservation group.' },
)

export const LaunchTemplateCapacityReservationSpecificationRequestSchema = t.Object(
  {
    CapacityReservationPreference: t.Optional(
      t.Intersect([CapacityReservationPreferenceSchema, t.Unknown()]),
    ),
    CapacityReservationTarget: t.Optional(
      t.Intersect([CapacityReservationTargetSchema, t.Unknown()]),
    ),
  },
  {
    description:
      "Describes an instance's Capacity Reservation targeting option. You can specify only one option at a time. Use the <code>CapacityReservationPreference</code> parameter to configure the instance to run in On-Demand capacity or to run in any <code>open</code> Capacity Reservation that has matching attributes (instance type, platform, Availability Zone). Use the <code>CapacityReservationTarget</code> parameter to explicitly target a specific Capacity Reservation or a Capacity Reservation group.",
  },
)

export const LaunchTemplateLicenseConfigurationRequestSchema = t.Object(
  { LicenseConfigurationArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])) },
  { description: 'Describes a license configuration.' },
)

export const LaunchTemplateLicenseSpecificationListRequestSchema = t.Array(
  t.Intersect([LaunchTemplateLicenseConfigurationRequestSchema, t.Unknown()]),
)

export const LaunchTemplateHibernationOptionsRequestSchema = t.Object(
  { Configured: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])) },
  {
    description:
      'Indicates whether the instance is configured for hibernation. This parameter is valid only if the instance meets the <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/hibernating-prerequisites.html">hibernation prerequisites</a>.',
  },
)

export const LaunchTemplateHttpTokensStateSchema = t.UnionEnum(['optional', 'required'], {
  default: undefined,
})

export const LaunchTemplateInstanceMetadataEndpointStateSchema = t.UnionEnum(
  ['disabled', 'enabled'],
  { default: undefined },
)

export const LaunchTemplateInstanceMetadataProtocolIpv6Schema = t.UnionEnum(
  ['disabled', 'enabled'],
  { default: undefined },
)

export const LaunchTemplateInstanceMetadataTagsStateSchema = t.UnionEnum(['disabled', 'enabled'], {
  default: undefined,
})

export const LaunchTemplateInstanceMetadataOptionsRequestSchema = t.Object(
  {
    HttpTokens: t.Optional(t.Intersect([LaunchTemplateHttpTokensStateSchema, t.Unknown()])),
    HttpPutResponseHopLimit: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    HttpEndpoint: t.Optional(
      t.Intersect([LaunchTemplateInstanceMetadataEndpointStateSchema, t.Unknown()]),
    ),
    HttpProtocolIpv6: t.Optional(
      t.Intersect([LaunchTemplateInstanceMetadataProtocolIpv6Schema, t.Unknown()]),
    ),
    InstanceMetadataTags: t.Optional(
      t.Intersect([LaunchTemplateInstanceMetadataTagsStateSchema, t.Unknown()]),
    ),
  },
  {
    description:
      'The metadata options for the instance. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2-instance-metadata.html">Instance metadata and user data</a> in the <i>Amazon Elastic Compute Cloud User Guide</i>.',
  },
)

export const LaunchTemplateEnclaveOptionsRequestSchema = t.Object(
  { Enabled: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])) },
  {
    description:
      'Indicates whether the instance is enabled for Amazon Web Services Nitro Enclaves. For more information, see <a href="https://docs.aws.amazon.com/enclaves/latest/user/nitro-enclave.html">What is Amazon Web Services Nitro Enclaves?</a> in the <i>Amazon Web Services Nitro Enclaves User Guide</i>.',
  },
)

export const LaunchTemplatePrivateDnsNameOptionsRequestSchema = t.Object(
  {
    HostnameType: t.Optional(t.Intersect([HostnameTypeSchema, t.Unknown()])),
    EnableResourceNameDnsARecord: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    EnableResourceNameDnsAAAARecord: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  { description: 'Describes the options for instance hostnames.' },
)

export const LaunchTemplateAutoRecoveryStateSchema = t.UnionEnum(['default', 'disabled'], {
  default: undefined,
})

export const LaunchTemplateInstanceMaintenanceOptionsRequestSchema = t.Object(
  { AutoRecovery: t.Optional(t.Intersect([LaunchTemplateAutoRecoveryStateSchema, t.Unknown()])) },
  { description: 'The maintenance options of your instance.' },
)

export const VersionDescriptionSchema = t.String({ minLength: 0, maxLength: 255 })

export const LaunchTemplateIamInstanceProfileSpecificationSchema = t.Object(
  {
    Arn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Name: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'Describes an IAM instance profile.' },
)

export const LaunchTemplateEbsBlockDeviceSchema = t.Object(
  {
    Encrypted: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    DeleteOnTermination: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    Iops: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    KmsKeyId: t.Optional(t.Intersect([KmsKeyIdSchema, t.Unknown()])),
    SnapshotId: t.Optional(t.Intersect([SnapshotIdSchema, t.Unknown()])),
    VolumeSize: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    VolumeType: t.Optional(t.Intersect([VolumeTypeSchema, t.Unknown()])),
    Throughput: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
  },
  { description: 'Describes a block device for an EBS volume.' },
)

export const LaunchTemplateBlockDeviceMappingSchema = t.Object(
  {
    DeviceName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    VirtualName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Ebs: t.Optional(t.Intersect([LaunchTemplateEbsBlockDeviceSchema, t.Unknown()])),
    NoDevice: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'Describes a block device mapping.' },
)

export const LaunchTemplateBlockDeviceMappingListSchema = t.Array(
  t.Intersect([LaunchTemplateBlockDeviceMappingSchema, t.Unknown()]),
)

export const GroupIdStringListSchema = t.Array(t.Intersect([SecurityGroupIdSchema, t.Unknown()]))

export const InstanceIpv6AddressSchema = t.Object(
  { Ipv6Address: t.Optional(t.Intersect([StringSchema, t.Unknown()])) },
  { description: 'Describes an IPv6 address.' },
)

export const InstanceIpv6AddressListSchema = t.Array(
  t.Intersect([InstanceIpv6AddressSchema, t.Unknown()]),
)

export const Ipv4PrefixSpecificationResponseSchema = t.Object(
  { Ipv4Prefix: t.Optional(t.Intersect([StringSchema, t.Unknown()])) },
  { description: 'Information about the IPv4 delegated prefixes assigned to a network interface.' },
)

export const Ipv4PrefixListResponseSchema = t.Array(
  t.Intersect([Ipv4PrefixSpecificationResponseSchema, t.Unknown()]),
)

export const Ipv6PrefixSpecificationResponseSchema = t.Object(
  { Ipv6Prefix: t.Optional(t.Intersect([StringSchema, t.Unknown()])) },
  { description: 'Information about the IPv6 delegated prefixes assigned to a network interface.' },
)

export const Ipv6PrefixListResponseSchema = t.Array(
  t.Intersect([Ipv6PrefixSpecificationResponseSchema, t.Unknown()]),
)

export const LaunchTemplateInstanceNetworkInterfaceSpecificationSchema = t.Object(
  {
    AssociateCarrierIpAddress: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    AssociatePublicIpAddress: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    DeleteOnTermination: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    Description: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    DeviceIndex: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    Groups: t.Optional(t.Intersect([GroupIdStringListSchema, t.Unknown()])),
    InterfaceType: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Ipv6AddressCount: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    Ipv6Addresses: t.Optional(t.Intersect([InstanceIpv6AddressListSchema, t.Unknown()])),
    NetworkInterfaceId: t.Optional(t.Intersect([NetworkInterfaceIdSchema, t.Unknown()])),
    PrivateIpAddress: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    PrivateIpAddresses: t.Optional(
      t.Intersect([PrivateIpAddressSpecificationListSchema, t.Unknown()]),
    ),
    SecondaryPrivateIpAddressCount: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    SubnetId: t.Optional(t.Intersect([SubnetIdSchema, t.Unknown()])),
    NetworkCardIndex: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    Ipv4Prefixes: t.Optional(t.Intersect([Ipv4PrefixListResponseSchema, t.Unknown()])),
    Ipv4PrefixCount: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    Ipv6Prefixes: t.Optional(t.Intersect([Ipv6PrefixListResponseSchema, t.Unknown()])),
    Ipv6PrefixCount: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
  },
  { description: 'Describes a network interface.' },
)

export const LaunchTemplateInstanceNetworkInterfaceSpecificationListSchema = t.Array(
  t.Intersect([LaunchTemplateInstanceNetworkInterfaceSpecificationSchema, t.Unknown()]),
)

export const LaunchTemplatesMonitoringSchema = t.Object(
  { Enabled: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])) },
  { description: 'Describes the monitoring for the instance.' },
)

export const LaunchTemplatePlacementSchema = t.Object(
  {
    AvailabilityZone: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Affinity: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    GroupName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    HostId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Tenancy: t.Optional(t.Intersect([TenancySchema, t.Unknown()])),
    SpreadDomain: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    HostResourceGroupArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    PartitionNumber: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    GroupId: t.Optional(t.Intersect([PlacementGroupIdSchema, t.Unknown()])),
  },
  { description: 'Describes the placement of an instance.' },
)

export const LaunchTemplateTagSpecificationSchema = t.Object(
  {
    ResourceType: t.Optional(t.Intersect([ResourceTypeSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
  },
  { description: 'The tags specification for the launch template.' },
)

export const LaunchTemplateTagSpecificationListSchema = t.Array(
  t.Intersect([LaunchTemplateTagSpecificationSchema, t.Unknown()]),
)

export const ElasticGpuSpecificationResponseSchema = t.Object(
  { Type: t.Optional(t.Intersect([StringSchema, t.Unknown()])) },
  { description: 'Describes an elastic GPU.' },
)

export const ElasticGpuSpecificationResponseListSchema = t.Array(
  t.Intersect([ElasticGpuSpecificationResponseSchema, t.Unknown()]),
)

export const LaunchTemplateElasticInferenceAcceleratorResponseSchema = t.Object(
  {
    Type: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Count: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
  },
  { description: ' Describes an elastic inference accelerator. ' },
)

export const LaunchTemplateElasticInferenceAcceleratorResponseListSchema = t.Array(
  t.Intersect([LaunchTemplateElasticInferenceAcceleratorResponseSchema, t.Unknown()]),
)

export const LaunchTemplateSpotMarketOptionsSchema = t.Object(
  {
    MaxPrice: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    SpotInstanceType: t.Optional(t.Intersect([SpotInstanceTypeSchema, t.Unknown()])),
    BlockDurationMinutes: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    ValidUntil: t.Optional(t.Intersect([DateTimeSchema, t.Unknown()])),
    InstanceInterruptionBehavior: t.Optional(
      t.Intersect([InstanceInterruptionBehaviorSchema, t.Unknown()]),
    ),
  },
  { description: 'The options for Spot Instances.' },
)

export const LaunchTemplateInstanceMarketOptionsSchema = t.Object(
  {
    MarketType: t.Optional(t.Intersect([MarketTypeSchema, t.Unknown()])),
    SpotOptions: t.Optional(t.Intersect([LaunchTemplateSpotMarketOptionsSchema, t.Unknown()])),
  },
  { description: 'The market (purchasing) option for the instances.' },
)

export const CreditSpecificationSchema = t.Object(
  { CpuCredits: t.Optional(t.Intersect([StringSchema, t.Unknown()])) },
  { description: 'Describes the credit option for CPU usage of a T instance.' },
)

export const LaunchTemplateCpuOptionsSchema = t.Object(
  {
    CoreCount: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    ThreadsPerCore: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
  },
  { description: 'The CPU options for the instance.' },
)

export const CapacityReservationTargetResponseSchema = t.Object(
  {
    CapacityReservationId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    CapacityReservationResourceGroupArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'Describes a target Capacity Reservation or Capacity Reservation group.' },
)

export const LaunchTemplateCapacityReservationSpecificationResponseSchema = t.Object(
  {
    CapacityReservationPreference: t.Optional(
      t.Intersect([CapacityReservationPreferenceSchema, t.Unknown()]),
    ),
    CapacityReservationTarget: t.Optional(
      t.Intersect([CapacityReservationTargetResponseSchema, t.Unknown()]),
    ),
  },
  { description: 'Information about the Capacity Reservation targeting option.' },
)

export const LaunchTemplateLicenseConfigurationSchema = t.Object(
  { LicenseConfigurationArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])) },
  { description: 'Describes a license configuration.' },
)

export const LaunchTemplateLicenseListSchema = t.Array(
  t.Intersect([LaunchTemplateLicenseConfigurationSchema, t.Unknown()]),
)

export const LaunchTemplateHibernationOptionsSchema = t.Object(
  { Configured: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])) },
  { description: 'Indicates whether an instance is configured for hibernation.' },
)

export const LaunchTemplateInstanceMetadataOptionsStateSchema = t.UnionEnum(
  ['pending', 'applied'],
  { default: undefined },
)

export const LaunchTemplateInstanceMetadataOptionsSchema = t.Object(
  {
    State: t.Optional(t.Intersect([LaunchTemplateInstanceMetadataOptionsStateSchema, t.Unknown()])),
    HttpTokens: t.Optional(t.Intersect([LaunchTemplateHttpTokensStateSchema, t.Unknown()])),
    HttpPutResponseHopLimit: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    HttpEndpoint: t.Optional(
      t.Intersect([LaunchTemplateInstanceMetadataEndpointStateSchema, t.Unknown()]),
    ),
    HttpProtocolIpv6: t.Optional(
      t.Intersect([LaunchTemplateInstanceMetadataProtocolIpv6Schema, t.Unknown()]),
    ),
    InstanceMetadataTags: t.Optional(
      t.Intersect([LaunchTemplateInstanceMetadataTagsStateSchema, t.Unknown()]),
    ),
  },
  {
    description:
      'The metadata options for the instance. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2-instance-metadata.html">Instance metadata and user data</a> in the <i>Amazon Elastic Compute Cloud User Guide</i>.',
  },
)

export const LaunchTemplateEnclaveOptionsSchema = t.Object(
  { Enabled: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])) },
  {
    description:
      'Indicates whether the instance is enabled for Amazon Web Services Nitro Enclaves.',
  },
)

export const LaunchTemplatePrivateDnsNameOptionsSchema = t.Object(
  {
    HostnameType: t.Optional(t.Intersect([HostnameTypeSchema, t.Unknown()])),
    EnableResourceNameDnsARecord: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    EnableResourceNameDnsAAAARecord: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  { description: 'Describes the options for instance hostnames.' },
)

export const LaunchTemplateInstanceMaintenanceOptionsSchema = t.Object(
  { AutoRecovery: t.Optional(t.Intersect([LaunchTemplateAutoRecoveryStateSchema, t.Unknown()])) },
  { description: 'The maintenance options of your instance.' },
)

export const ResponseLaunchTemplateDataSchema = t.Object(
  {
    KernelId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    EbsOptimized: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    IamInstanceProfile: t.Optional(
      t.Intersect([LaunchTemplateIamInstanceProfileSpecificationSchema, t.Unknown()]),
    ),
    BlockDeviceMappings: t.Optional(
      t.Intersect([LaunchTemplateBlockDeviceMappingListSchema, t.Unknown()]),
    ),
    NetworkInterfaces: t.Optional(
      t.Intersect([LaunchTemplateInstanceNetworkInterfaceSpecificationListSchema, t.Unknown()]),
    ),
    ImageId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    InstanceType: t.Optional(t.Intersect([InstanceTypeSchema, t.Unknown()])),
    KeyName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Monitoring: t.Optional(t.Intersect([LaunchTemplatesMonitoringSchema, t.Unknown()])),
    Placement: t.Optional(t.Intersect([LaunchTemplatePlacementSchema, t.Unknown()])),
    RamDiskId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    DisableApiTermination: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    InstanceInitiatedShutdownBehavior: t.Optional(
      t.Intersect([ShutdownBehaviorSchema, t.Unknown()]),
    ),
    UserData: t.Optional(t.Intersect([SensitiveUserDataSchema, t.Unknown()])),
    TagSpecifications: t.Optional(
      t.Intersect([LaunchTemplateTagSpecificationListSchema, t.Unknown()]),
    ),
    ElasticGpuSpecifications: t.Optional(
      t.Intersect([ElasticGpuSpecificationResponseListSchema, t.Unknown()]),
    ),
    ElasticInferenceAccelerators: t.Optional(
      t.Intersect([LaunchTemplateElasticInferenceAcceleratorResponseListSchema, t.Unknown()]),
    ),
    SecurityGroupIds: t.Optional(t.Intersect([ValueStringListSchema, t.Unknown()])),
    SecurityGroups: t.Optional(t.Intersect([ValueStringListSchema, t.Unknown()])),
    InstanceMarketOptions: t.Optional(
      t.Intersect([LaunchTemplateInstanceMarketOptionsSchema, t.Unknown()]),
    ),
    CreditSpecification: t.Optional(t.Intersect([CreditSpecificationSchema, t.Unknown()])),
    CpuOptions: t.Optional(t.Intersect([LaunchTemplateCpuOptionsSchema, t.Unknown()])),
    CapacityReservationSpecification: t.Optional(
      t.Intersect([LaunchTemplateCapacityReservationSpecificationResponseSchema, t.Unknown()]),
    ),
    LicenseSpecifications: t.Optional(t.Intersect([LaunchTemplateLicenseListSchema, t.Unknown()])),
    HibernationOptions: t.Optional(
      t.Intersect([LaunchTemplateHibernationOptionsSchema, t.Unknown()]),
    ),
    MetadataOptions: t.Optional(
      t.Intersect([LaunchTemplateInstanceMetadataOptionsSchema, t.Unknown()]),
    ),
    EnclaveOptions: t.Optional(t.Intersect([LaunchTemplateEnclaveOptionsSchema, t.Unknown()])),
    InstanceRequirements: t.Optional(t.Intersect([InstanceRequirementsSchema, t.Unknown()])),
    PrivateDnsNameOptions: t.Optional(
      t.Intersect([LaunchTemplatePrivateDnsNameOptionsSchema, t.Unknown()]),
    ),
    MaintenanceOptions: t.Optional(
      t.Intersect([LaunchTemplateInstanceMaintenanceOptionsSchema, t.Unknown()]),
    ),
    DisableApiStop: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  { description: 'The information for a launch template. ' },
)

export const LaunchTemplateVersionSchema = t.Object(
  {
    LaunchTemplateId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    LaunchTemplateName: t.Optional(t.Intersect([LaunchTemplateNameSchema, t.Unknown()])),
    VersionNumber: t.Optional(t.Intersect([LongSchema, t.Unknown()])),
    VersionDescription: t.Optional(t.Intersect([VersionDescriptionSchema, t.Unknown()])),
    CreateTime: t.Optional(t.Intersect([DateTimeSchema, t.Unknown()])),
    CreatedBy: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    DefaultVersion: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    LaunchTemplateData: t.Optional(t.Intersect([ResponseLaunchTemplateDataSchema, t.Unknown()])),
  },
  { description: 'Describes a launch template version.' },
)

export const CreateLaunchTemplateVersionResultSchema = t.Object(
  {
    LaunchTemplateVersion: t.Optional(t.Intersect([LaunchTemplateVersionSchema, t.Unknown()])),
    Warning: t.Optional(t.Intersect([ValidationWarningSchema, t.Unknown()])),
  },
  {
    example: {
      LaunchTemplateVersion: {
        CreateTime: '2017-12-01T13:35:46.000Z',
        CreatedBy: 'arn:aws:iam::123456789012:root',
        DefaultVersion: false,
        LaunchTemplateData: {
          ImageId: 'ami-c998b6b2',
          InstanceType: 't2.micro',
          NetworkInterfaces: [
            {
              AssociatePublicIpAddress: true,
              DeviceIndex: 0,
              Ipv6Addresses: [{ Ipv6Address: '2001:db8:1234:1a00::123' }],
              SubnetId: 'subnet-7b16de0c',
            },
          ],
        },
        LaunchTemplateId: 'lt-0abcd290751193123',
        LaunchTemplateName: 'my-template',
        VersionDescription: 'WebVersion2',
        VersionNumber: 2,
      },
    },
  },
)

export const LocalGatewayVirtualInterfaceGroupIdSchema = t.String()

export const LocalGatewayRouteTypeSchema = t.UnionEnum(['static', 'propagated'], {
  default: undefined,
})

export const LocalGatewayRouteStateSchema = t.UnionEnum(
  ['pending', 'active', 'blackhole', 'deleting', 'deleted'],
  { default: undefined },
)

export const LocalGatewayRouteSchema = t.Object(
  {
    DestinationCidrBlock: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    LocalGatewayVirtualInterfaceGroupId: t.Optional(
      t.Intersect([LocalGatewayVirtualInterfaceGroupIdSchema, t.Unknown()]),
    ),
    Type: t.Optional(t.Intersect([LocalGatewayRouteTypeSchema, t.Unknown()])),
    State: t.Optional(t.Intersect([LocalGatewayRouteStateSchema, t.Unknown()])),
    LocalGatewayRouteTableId: t.Optional(
      t.Intersect([LocalGatewayRoutetableIdSchema, t.Unknown()]),
    ),
    LocalGatewayRouteTableArn: t.Optional(t.Intersect([ResourceArnSchema, t.Unknown()])),
    OwnerId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    SubnetId: t.Optional(t.Intersect([SubnetIdSchema, t.Unknown()])),
    CoipPoolId: t.Optional(t.Intersect([CoipPoolIdSchema, t.Unknown()])),
    NetworkInterfaceId: t.Optional(t.Intersect([NetworkInterfaceIdSchema, t.Unknown()])),
    DestinationPrefixListId: t.Optional(t.Intersect([PrefixListResourceIdSchema, t.Unknown()])),
  },
  { description: 'Describes a route for a local gateway route table.' },
)

export const CreateLocalGatewayRouteResultSchema = t.Object({
  Route: t.Optional(t.Intersect([LocalGatewayRouteSchema, t.Unknown()])),
})

export const LocalGatewayIdSchema = t.String()

export const LocalGatewayRouteTableModeSchema = t.UnionEnum(['direct-vpc-routing', 'coip'], {
  default: undefined,
})

export const StateReasonSchema = t.Object(
  {
    Code: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Message: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'Describes a state change.' },
)

export const LocalGatewayRouteTableSchema = t.Object(
  {
    LocalGatewayRouteTableId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    LocalGatewayRouteTableArn: t.Optional(t.Intersect([ResourceArnSchema, t.Unknown()])),
    LocalGatewayId: t.Optional(t.Intersect([LocalGatewayIdSchema, t.Unknown()])),
    OutpostArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    OwnerId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    State: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
    Mode: t.Optional(t.Intersect([LocalGatewayRouteTableModeSchema, t.Unknown()])),
    StateReason: t.Optional(t.Intersect([StateReasonSchema, t.Unknown()])),
  },
  { description: 'Describes a local gateway route table.' },
)

export const CreateLocalGatewayRouteTableResultSchema = t.Object({
  LocalGatewayRouteTable: t.Optional(t.Intersect([LocalGatewayRouteTableSchema, t.Unknown()])),
})

export const LocalGatewayRouteTableVirtualInterfaceGroupAssociationIdSchema = t.String()

export const LocalGatewayRouteTableVirtualInterfaceGroupAssociationSchema = t.Object(
  {
    LocalGatewayRouteTableVirtualInterfaceGroupAssociationId: t.Optional(
      t.Intersect([LocalGatewayRouteTableVirtualInterfaceGroupAssociationIdSchema, t.Unknown()]),
    ),
    LocalGatewayVirtualInterfaceGroupId: t.Optional(
      t.Intersect([LocalGatewayVirtualInterfaceGroupIdSchema, t.Unknown()]),
    ),
    LocalGatewayId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    LocalGatewayRouteTableId: t.Optional(t.Intersect([LocalGatewayIdSchema, t.Unknown()])),
    LocalGatewayRouteTableArn: t.Optional(t.Intersect([ResourceArnSchema, t.Unknown()])),
    OwnerId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    State: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
  },
  {
    description:
      'Describes an association between a local gateway route table and a virtual interface group.',
  },
)

export const CreateLocalGatewayRouteTableVirtualInterfaceGroupAssociationResultSchema = t.Object({
  LocalGatewayRouteTableVirtualInterfaceGroupAssociation: t.Optional(
    t.Intersect([LocalGatewayRouteTableVirtualInterfaceGroupAssociationSchema, t.Unknown()]),
  ),
})

export const LocalGatewayRouteTableVpcAssociationIdSchema = t.String()

export const LocalGatewayRouteTableVpcAssociationSchema = t.Object(
  {
    LocalGatewayRouteTableVpcAssociationId: t.Optional(
      t.Intersect([LocalGatewayRouteTableVpcAssociationIdSchema, t.Unknown()]),
    ),
    LocalGatewayRouteTableId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    LocalGatewayRouteTableArn: t.Optional(t.Intersect([ResourceArnSchema, t.Unknown()])),
    LocalGatewayId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    VpcId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    OwnerId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    State: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
  },
  { description: 'Describes an association between a local gateway route table and a VPC.' },
)

export const CreateLocalGatewayRouteTableVpcAssociationResultSchema = t.Object({
  LocalGatewayRouteTableVpcAssociation: t.Optional(
    t.Intersect([LocalGatewayRouteTableVpcAssociationSchema, t.Unknown()]),
  ),
})

export const PrefixListStateSchema = t.UnionEnum(
  [
    'create-in-progress',
    'create-complete',
    'create-failed',
    'modify-in-progress',
    'modify-complete',
    'modify-failed',
    'restore-in-progress',
    'restore-complete',
    'restore-failed',
    'delete-in-progress',
    'delete-complete',
    'delete-failed',
  ],
  { default: undefined },
)

export const ManagedPrefixListSchema = t.Object(
  {
    PrefixListId: t.Optional(t.Intersect([PrefixListResourceIdSchema, t.Unknown()])),
    AddressFamily: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    State: t.Optional(t.Intersect([PrefixListStateSchema, t.Unknown()])),
    StateMessage: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    PrefixListArn: t.Optional(t.Intersect([ResourceArnSchema, t.Unknown()])),
    PrefixListName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    MaxEntries: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    Version: t.Optional(t.Intersect([LongSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
    OwnerId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'Describes a managed prefix list.' },
)

export const CreateManagedPrefixListResultSchema = t.Object({
  PrefixList: t.Optional(t.Intersect([ManagedPrefixListSchema, t.Unknown()])),
})

export const AddPrefixListEntrySchema = t.Object(
  {
    Cidr: t.Intersect([StringSchema, t.Unknown()]),
    Description: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'An entry for a prefix list.' },
)

export const ProvisionedBandwidthSchema = t.Object(
  {
    ProvisionTime: t.Optional(t.Intersect([DateTimeSchema, t.Unknown()])),
    Provisioned: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    RequestTime: t.Optional(t.Intersect([DateTimeSchema, t.Unknown()])),
    Requested: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Status: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  {
    description:
      'Reserved. If you need to sustain traffic greater than the <a href="https://docs.aws.amazon.com/vpc/latest/userguide/vpc-nat-gateway.html">documented limits</a>, contact us through the <a href="https://console.aws.amazon.com/support/home?">Support Center</a>.',
  },
)

export const NatGatewayStateSchema = t.UnionEnum(
  ['pending', 'failed', 'available', 'deleting', 'deleted'],
  { default: undefined },
)

export const ConnectivityTypeSchema = t.UnionEnum(['private', 'public'], { default: undefined })

export const NatGatewaySchema = t.Object(
  {
    CreateTime: t.Optional(t.Intersect([DateTimeSchema, t.Unknown()])),
    DeleteTime: t.Optional(t.Intersect([DateTimeSchema, t.Unknown()])),
    FailureCode: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    FailureMessage: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    NatGatewayAddresses: t.Optional(t.Intersect([NatGatewayAddressListSchema, t.Unknown()])),
    NatGatewayId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ProvisionedBandwidth: t.Optional(t.Intersect([ProvisionedBandwidthSchema, t.Unknown()])),
    State: t.Optional(t.Intersect([NatGatewayStateSchema, t.Unknown()])),
    SubnetId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    VpcId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
    ConnectivityType: t.Optional(t.Intersect([ConnectivityTypeSchema, t.Unknown()])),
  },
  { description: 'Describes a NAT gateway.' },
)

export const CreateNatGatewayResultSchema = t.Object(
  {
    ClientToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    NatGateway: t.Optional(t.Intersect([NatGatewaySchema, t.Unknown()])),
  },
  {
    example: {
      NatGateway: {
        CreateTime: '2015-12-17T12:45:26.732Z',
        NatGatewayAddresses: [{ AllocationId: 'eipalloc-37fc1a52' }],
        NatGatewayId: 'nat-08d48af2a8e83edfd',
        State: 'pending',
        SubnetId: 'subnet-1a2b3c4d',
        VpcId: 'vpc-1122aabb',
      },
    },
  },
)

export const NetworkAclAssociationSchema = t.Object(
  {
    NetworkAclAssociationId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    NetworkAclId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    SubnetId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'Describes an association between a network ACL and a subnet.' },
)

export const NetworkAclAssociationListSchema = t.Array(
  t.Intersect([NetworkAclAssociationSchema, t.Unknown()]),
)

export const IcmpTypeCodeSchema = t.Object(
  {
    Code: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    Type: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
  },
  { description: 'Describes the ICMP type and code.' },
)

export const PortRangeSchema = t.Object(
  {
    From: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    To: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
  },
  { description: 'Describes a range of ports.' },
)

export const RuleActionSchema = t.UnionEnum(['allow', 'deny'], { default: undefined })

export const NetworkAclEntrySchema = t.Object(
  {
    CidrBlock: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Egress: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    IcmpTypeCode: t.Optional(t.Intersect([IcmpTypeCodeSchema, t.Unknown()])),
    Ipv6CidrBlock: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    PortRange: t.Optional(t.Intersect([PortRangeSchema, t.Unknown()])),
    Protocol: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    RuleAction: t.Optional(t.Intersect([RuleActionSchema, t.Unknown()])),
    RuleNumber: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
  },
  { description: 'Describes an entry in a network ACL.' },
)

export const NetworkAclEntryListSchema = t.Array(t.Intersect([NetworkAclEntrySchema, t.Unknown()]))

export const NetworkAclSchema = t.Object(
  {
    Associations: t.Optional(t.Intersect([NetworkAclAssociationListSchema, t.Unknown()])),
    Entries: t.Optional(t.Intersect([NetworkAclEntryListSchema, t.Unknown()])),
    IsDefault: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    NetworkAclId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
    VpcId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    OwnerId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'Describes a network ACL.' },
)

export const CreateNetworkAclResultSchema = t.Object(
  { NetworkAcl: t.Optional(t.Intersect([NetworkAclSchema, t.Unknown()])) },
  {
    example: {
      NetworkAcl: {
        Associations: [],
        Entries: [
          {
            CidrBlock: '0.0.0.0/0',
            Egress: true,
            Protocol: '-1',
            RuleAction: 'deny',
            RuleNumber: 32767,
          },
          {
            CidrBlock: '0.0.0.0/0',
            Egress: false,
            Protocol: '-1',
            RuleAction: 'deny',
            RuleNumber: 32767,
          },
        ],
        IsDefault: false,
        NetworkAclId: 'acl-5fb85d36',
        Tags: [],
        VpcId: 'vpc-a01106c2',
      },
    },
  },
)

export const NetworkInsightsAccessScopeIdSchema = t.String()

export const NetworkInsightsAccessScopeSchema = t.Object(
  {
    NetworkInsightsAccessScopeId: t.Optional(
      t.Intersect([NetworkInsightsAccessScopeIdSchema, t.Unknown()]),
    ),
    NetworkInsightsAccessScopeArn: t.Optional(t.Intersect([ResourceArnSchema, t.Unknown()])),
    CreatedDate: t.Optional(t.Intersect([MillisecondDateTimeSchema, t.Unknown()])),
    UpdatedDate: t.Optional(t.Intersect([MillisecondDateTimeSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
  },
  { description: 'Describes a Network Access Scope.' },
)

export const ProtocolSchema = t.UnionEnum(['tcp', 'udp'], { default: undefined })

export const ProtocolListSchema = t.Array(t.Intersect([ProtocolSchema, t.Unknown()]))

export const PacketHeaderStatementSchema = t.Object(
  {
    SourceAddresses: t.Optional(t.Intersect([ValueStringListSchema, t.Unknown()])),
    DestinationAddresses: t.Optional(t.Intersect([ValueStringListSchema, t.Unknown()])),
    SourcePorts: t.Optional(t.Intersect([ValueStringListSchema, t.Unknown()])),
    DestinationPorts: t.Optional(t.Intersect([ValueStringListSchema, t.Unknown()])),
    SourcePrefixLists: t.Optional(t.Intersect([ValueStringListSchema, t.Unknown()])),
    DestinationPrefixLists: t.Optional(t.Intersect([ValueStringListSchema, t.Unknown()])),
    Protocols: t.Optional(t.Intersect([ProtocolListSchema, t.Unknown()])),
  },
  { description: 'Describes a packet header statement.' },
)

export const ResourceStatementSchema = t.Object(
  {
    Resources: t.Optional(t.Intersect([ValueStringListSchema, t.Unknown()])),
    ResourceTypes: t.Optional(t.Intersect([ValueStringListSchema, t.Unknown()])),
  },
  { description: 'Describes a resource statement.' },
)

export const PathStatementSchema = t.Object(
  {
    PacketHeaderStatement: t.Optional(t.Intersect([PacketHeaderStatementSchema, t.Unknown()])),
    ResourceStatement: t.Optional(t.Intersect([ResourceStatementSchema, t.Unknown()])),
  },
  { description: 'Describes a path statement.' },
)

export const ThroughResourcesStatementSchema = t.Object(
  { ResourceStatement: t.Optional(t.Intersect([ResourceStatementSchema, t.Unknown()])) },
  { description: 'Describes a through resource statement.' },
)

export const ThroughResourcesStatementListSchema = t.Array(
  t.Intersect([ThroughResourcesStatementSchema, t.Unknown()]),
)

export const AccessScopePathSchema = t.Object(
  {
    Source: t.Optional(t.Intersect([PathStatementSchema, t.Unknown()])),
    Destination: t.Optional(t.Intersect([PathStatementSchema, t.Unknown()])),
    ThroughResources: t.Optional(t.Intersect([ThroughResourcesStatementListSchema, t.Unknown()])),
  },
  { description: 'Describes a path.' },
)

export const AccessScopePathListSchema = t.Array(t.Intersect([AccessScopePathSchema, t.Unknown()]))

export const NetworkInsightsAccessScopeContentSchema = t.Object(
  {
    NetworkInsightsAccessScopeId: t.Optional(
      t.Intersect([NetworkInsightsAccessScopeIdSchema, t.Unknown()]),
    ),
    MatchPaths: t.Optional(t.Intersect([AccessScopePathListSchema, t.Unknown()])),
    ExcludePaths: t.Optional(t.Intersect([AccessScopePathListSchema, t.Unknown()])),
  },
  { description: 'Describes the Network Access Scope content.' },
)

export const CreateNetworkInsightsAccessScopeResultSchema = t.Object({
  NetworkInsightsAccessScope: t.Optional(
    t.Intersect([NetworkInsightsAccessScopeSchema, t.Unknown()]),
  ),
  NetworkInsightsAccessScopeContent: t.Optional(
    t.Intersect([NetworkInsightsAccessScopeContentSchema, t.Unknown()]),
  ),
})

export const PacketHeaderStatementRequestSchema = t.Object(
  {
    SourceAddresses: t.Optional(t.Intersect([ValueStringListSchema, t.Unknown()])),
    DestinationAddresses: t.Optional(t.Intersect([ValueStringListSchema, t.Unknown()])),
    SourcePorts: t.Optional(t.Intersect([ValueStringListSchema, t.Unknown()])),
    DestinationPorts: t.Optional(t.Intersect([ValueStringListSchema, t.Unknown()])),
    SourcePrefixLists: t.Optional(t.Intersect([ValueStringListSchema, t.Unknown()])),
    DestinationPrefixLists: t.Optional(t.Intersect([ValueStringListSchema, t.Unknown()])),
    Protocols: t.Optional(t.Intersect([ProtocolListSchema, t.Unknown()])),
  },
  { description: 'Describes a packet header statement.' },
)

export const ResourceStatementRequestSchema = t.Object(
  {
    Resources: t.Optional(t.Intersect([ValueStringListSchema, t.Unknown()])),
    ResourceTypes: t.Optional(t.Intersect([ValueStringListSchema, t.Unknown()])),
  },
  { description: 'Describes a resource statement.' },
)

export const PathStatementRequestSchema = t.Object(
  {
    PacketHeaderStatement: t.Optional(
      t.Intersect([PacketHeaderStatementRequestSchema, t.Unknown()]),
    ),
    ResourceStatement: t.Optional(t.Intersect([ResourceStatementRequestSchema, t.Unknown()])),
  },
  { description: 'Describes a path statement.' },
)

export const ThroughResourcesStatementRequestSchema = t.Object(
  { ResourceStatement: t.Optional(t.Intersect([ResourceStatementRequestSchema, t.Unknown()])) },
  { description: 'Describes a through resource statement.' },
)

export const ThroughResourcesStatementRequestListSchema = t.Array(
  t.Intersect([ThroughResourcesStatementRequestSchema, t.Unknown()]),
)

export const AccessScopePathRequestSchema = t.Object(
  {
    Source: t.Optional(t.Intersect([PathStatementRequestSchema, t.Unknown()])),
    Destination: t.Optional(t.Intersect([PathStatementRequestSchema, t.Unknown()])),
    ThroughResources: t.Optional(
      t.Intersect([ThroughResourcesStatementRequestListSchema, t.Unknown()]),
    ),
  },
  { description: 'Describes a path.' },
)

export const NetworkInsightsPathIdSchema = t.String()

export const IpAddressSchema = t.String({
  pattern: '^([0-9]{1,3}.){3}[0-9]{1,3}$',
  minLength: 0,
  maxLength: 15,
})

export const PortSchema = t.Integer({ minimum: 0, maximum: 65535 })

export const FilterPortRangeSchema = t.Object(
  {
    FromPort: t.Optional(t.Intersect([PortSchema, t.Unknown()])),
    ToPort: t.Optional(t.Intersect([PortSchema, t.Unknown()])),
  },
  { description: 'Describes a port range.' },
)

export const PathFilterSchema = t.Object(
  {
    SourceAddress: t.Optional(t.Intersect([IpAddressSchema, t.Unknown()])),
    SourcePortRange: t.Optional(t.Intersect([FilterPortRangeSchema, t.Unknown()])),
    DestinationAddress: t.Optional(t.Intersect([IpAddressSchema, t.Unknown()])),
    DestinationPortRange: t.Optional(t.Intersect([FilterPortRangeSchema, t.Unknown()])),
  },
  {
    description:
      'Describes a set of filters for a path analysis. Use path filters to scope the analysis when there can be multiple resulting paths.',
  },
)

export const NetworkInsightsPathSchema = t.Object(
  {
    NetworkInsightsPathId: t.Optional(t.Intersect([NetworkInsightsPathIdSchema, t.Unknown()])),
    NetworkInsightsPathArn: t.Optional(t.Intersect([ResourceArnSchema, t.Unknown()])),
    CreatedDate: t.Optional(t.Intersect([MillisecondDateTimeSchema, t.Unknown()])),
    Source: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Destination: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    SourceArn: t.Optional(t.Intersect([ResourceArnSchema, t.Unknown()])),
    DestinationArn: t.Optional(t.Intersect([ResourceArnSchema, t.Unknown()])),
    SourceIp: t.Optional(t.Intersect([IpAddressSchema, t.Unknown()])),
    DestinationIp: t.Optional(t.Intersect([IpAddressSchema, t.Unknown()])),
    Protocol: t.Optional(t.Intersect([ProtocolSchema, t.Unknown()])),
    DestinationPort: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
    FilterAtSource: t.Optional(t.Intersect([PathFilterSchema, t.Unknown()])),
    FilterAtDestination: t.Optional(t.Intersect([PathFilterSchema, t.Unknown()])),
  },
  { description: 'Describes a path.' },
)

export const CreateNetworkInsightsPathResultSchema = t.Object({
  NetworkInsightsPath: t.Optional(t.Intersect([NetworkInsightsPathSchema, t.Unknown()])),
})

export const RequestFilterPortRangeSchema = t.Object(
  {
    FromPort: t.Optional(t.Intersect([PortSchema, t.Unknown()])),
    ToPort: t.Optional(t.Intersect([PortSchema, t.Unknown()])),
  },
  { description: 'Describes a port range.' },
)

export const NetworkInterfaceAssociationSchema = t.Object(
  {
    AllocationId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    AssociationId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    IpOwnerId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    PublicDnsName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    PublicIp: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    CustomerOwnedIp: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    CarrierIp: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  {
    description:
      'Describes association information for an Elastic IP address (IPv4 only), or a Carrier IP address (for a network interface which resides in a subnet in a Wavelength Zone).',
  },
)

export const AttachmentEnaSrdUdpSpecificationSchema = t.Object(
  { EnaSrdUdpEnabled: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])) },
  {
    description:
      "Describes the ENA Express configuration for UDP traffic on the network interface that's attached to the instance.",
  },
)

export const AttachmentEnaSrdSpecificationSchema = t.Object(
  {
    EnaSrdEnabled: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    EnaSrdUdpSpecification: t.Optional(
      t.Intersect([AttachmentEnaSrdUdpSpecificationSchema, t.Unknown()]),
    ),
  },
  {
    description:
      "Describes the ENA Express configuration for the network interface that's attached to the instance.",
  },
)

export const NetworkInterfaceAttachmentSchema = t.Object(
  {
    AttachTime: t.Optional(t.Intersect([DateTimeSchema, t.Unknown()])),
    AttachmentId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    DeleteOnTermination: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    DeviceIndex: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    NetworkCardIndex: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    InstanceId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    InstanceOwnerId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Status: t.Optional(t.Intersect([AttachmentStatusSchema, t.Unknown()])),
    EnaSrdSpecification: t.Optional(
      t.Intersect([AttachmentEnaSrdSpecificationSchema, t.Unknown()]),
    ),
  },
  { description: 'Describes a network interface attachment.' },
)

export const GroupIdentifierSchema = t.Object(
  {
    GroupName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    GroupId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'Describes a security group.' },
)

export const GroupIdentifierListSchema = t.Array(t.Intersect([GroupIdentifierSchema, t.Unknown()]))

export const NetworkInterfaceTypeSchema = t.UnionEnum(
  [
    'interface',
    'natGateway',
    'efa',
    'trunk',
    'load_balancer',
    'network_load_balancer',
    'vpc_endpoint',
    'branch',
    'transit_gateway',
    'lambda',
    'quicksight',
    'global_accelerator_managed',
    'api_gateway_managed',
    'gateway_load_balancer',
    'gateway_load_balancer_endpoint',
    'iot_rules_managed',
    'aws_codestar_connections_managed',
  ],
  { default: undefined },
)

export const NetworkInterfaceIpv6AddressSchema = t.Object(
  { Ipv6Address: t.Optional(t.Intersect([StringSchema, t.Unknown()])) },
  { description: 'Describes an IPv6 address associated with a network interface.' },
)

export const NetworkInterfaceIpv6AddressesListSchema = t.Array(
  t.Intersect([NetworkInterfaceIpv6AddressSchema, t.Unknown()]),
)

export const NetworkInterfacePrivateIpAddressSchema = t.Object(
  {
    Association: t.Optional(t.Intersect([NetworkInterfaceAssociationSchema, t.Unknown()])),
    Primary: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    PrivateDnsName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    PrivateIpAddress: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'Describes the private IPv4 address of a network interface.' },
)

export const NetworkInterfacePrivateIpAddressListSchema = t.Array(
  t.Intersect([NetworkInterfacePrivateIpAddressSchema, t.Unknown()]),
)

export const Ipv6PrefixSpecificationSchema = t.Object(
  { Ipv6Prefix: t.Optional(t.Intersect([StringSchema, t.Unknown()])) },
  { description: 'Describes the IPv6 prefix.' },
)

export const Ipv6PrefixesListSchema = t.Array(
  t.Intersect([Ipv6PrefixSpecificationSchema, t.Unknown()]),
)

export const NetworkInterfaceStatusSchema = t.UnionEnum(
  ['available', 'associated', 'attaching', 'in-use', 'detaching'],
  { default: undefined },
)

export const NetworkInterfaceSchema = t.Object(
  {
    Association: t.Optional(t.Intersect([NetworkInterfaceAssociationSchema, t.Unknown()])),
    Attachment: t.Optional(t.Intersect([NetworkInterfaceAttachmentSchema, t.Unknown()])),
    AvailabilityZone: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Description: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Groups: t.Optional(t.Intersect([GroupIdentifierListSchema, t.Unknown()])),
    InterfaceType: t.Optional(t.Intersect([NetworkInterfaceTypeSchema, t.Unknown()])),
    Ipv6Addresses: t.Optional(t.Intersect([NetworkInterfaceIpv6AddressesListSchema, t.Unknown()])),
    MacAddress: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    NetworkInterfaceId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    OutpostArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    OwnerId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    PrivateDnsName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    PrivateIpAddress: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    PrivateIpAddresses: t.Optional(
      t.Intersect([NetworkInterfacePrivateIpAddressListSchema, t.Unknown()]),
    ),
    Ipv4Prefixes: t.Optional(t.Intersect([Ipv4PrefixesListSchema, t.Unknown()])),
    Ipv6Prefixes: t.Optional(t.Intersect([Ipv6PrefixesListSchema, t.Unknown()])),
    RequesterId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    RequesterManaged: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    SourceDestCheck: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    Status: t.Optional(t.Intersect([NetworkInterfaceStatusSchema, t.Unknown()])),
    SubnetId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    TagSet: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
    VpcId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    DenyAllIgwTraffic: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    Ipv6Native: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    Ipv6Address: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'Describes a network interface.' },
)

export const CreateNetworkInterfaceResultSchema = t.Object(
  {
    NetworkInterface: t.Optional(t.Intersect([NetworkInterfaceSchema, t.Unknown()])),
    ClientToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  {
    example: {
      NetworkInterface: {
        AvailabilityZone: 'us-east-1d',
        Description: 'my network interface',
        Groups: [{ GroupId: 'sg-903004f8', GroupName: 'default' }],
        MacAddress: '02:1a:80:41:52:9c',
        NetworkInterfaceId: 'eni-e5aa89a3',
        OwnerId: '123456789012',
        PrivateIpAddress: '10.0.2.17',
        PrivateIpAddresses: [{ Primary: true, PrivateIpAddress: '10.0.2.17' }],
        RequesterManaged: false,
        SourceDestCheck: true,
        Status: 'pending',
        SubnetId: 'subnet-9d4a7b6c',
        TagSet: [],
        VpcId: 'vpc-a01106c2',
      },
    },
  },
)

export const InterfacePermissionTypeSchema = t.UnionEnum(['INSTANCE-ATTACH', 'EIP-ASSOCIATE'], {
  default: undefined,
})

export const NetworkInterfacePermissionStateCodeSchema = t.UnionEnum(
  ['pending', 'granted', 'revoking', 'revoked'],
  { default: undefined },
)

export const NetworkInterfacePermissionStateSchema = t.Object(
  {
    State: t.Optional(t.Intersect([NetworkInterfacePermissionStateCodeSchema, t.Unknown()])),
    StatusMessage: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'Describes the state of a network interface permission.' },
)

export const NetworkInterfacePermissionSchema = t.Object(
  {
    NetworkInterfacePermissionId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    NetworkInterfaceId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    AwsAccountId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    AwsService: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Permission: t.Optional(t.Intersect([InterfacePermissionTypeSchema, t.Unknown()])),
    PermissionState: t.Optional(t.Intersect([NetworkInterfacePermissionStateSchema, t.Unknown()])),
  },
  { description: 'Describes a permission for a network interface.' },
)

export const CreateNetworkInterfacePermissionResultSchema = t.Object(
  { InterfacePermission: t.Optional(t.Intersect([NetworkInterfacePermissionSchema, t.Unknown()])) },
  { description: 'Contains the output of CreateNetworkInterfacePermission.' },
)

export const PlacementGroupStateSchema = t.UnionEnum(
  ['pending', 'available', 'deleting', 'deleted'],
  { default: undefined },
)

export const PlacementStrategySchema = t.UnionEnum(['cluster', 'spread', 'partition'], {
  default: undefined,
})

export const SpreadLevelSchema = t.UnionEnum(['host', 'rack'], { default: undefined })

export const PlacementGroupSchema = t.Object(
  {
    GroupName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    State: t.Optional(t.Intersect([PlacementGroupStateSchema, t.Unknown()])),
    Strategy: t.Optional(t.Intersect([PlacementStrategySchema, t.Unknown()])),
    PartitionCount: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    GroupId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
    GroupArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    SpreadLevel: t.Optional(t.Intersect([SpreadLevelSchema, t.Unknown()])),
  },
  { description: 'Describes a placement group.' },
)

export const CreatePlacementGroupResultSchema = t.Object(
  { PlacementGroup: t.Optional(t.Intersect([PlacementGroupSchema, t.Unknown()])) },
  { example: {} },
)

export const Ipv4PoolEc2IdSchema = t.String()

export const CreatePublicIpv4PoolResultSchema = t.Object({
  PoolId: t.Optional(t.Intersect([Ipv4PoolEc2IdSchema, t.Unknown()])),
})

export const ReplaceRootVolumeTaskIdSchema = t.String()

export const ReplaceRootVolumeTaskStateSchema = t.UnionEnum(
  ['pending', 'in-progress', 'failing', 'succeeded', 'failed', 'failed-detached'],
  { default: undefined },
)

export const ReplaceRootVolumeTaskSchema = t.Object(
  {
    ReplaceRootVolumeTaskId: t.Optional(t.Intersect([ReplaceRootVolumeTaskIdSchema, t.Unknown()])),
    InstanceId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    TaskState: t.Optional(t.Intersect([ReplaceRootVolumeTaskStateSchema, t.Unknown()])),
    StartTime: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    CompleteTime: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
    ImageId: t.Optional(t.Intersect([ImageIdSchema, t.Unknown()])),
    SnapshotId: t.Optional(t.Intersect([SnapshotIdSchema, t.Unknown()])),
    DeleteReplacedRootVolume: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  { description: 'Information about a root volume replacement task.' },
)

export const CreateReplaceRootVolumeTaskResultSchema = t.Object({
  ReplaceRootVolumeTask: t.Optional(t.Intersect([ReplaceRootVolumeTaskSchema, t.Unknown()])),
})

export const CreateReservedInstancesListingResultSchema = t.Object(
  {
    ReservedInstancesListings: t.Optional(
      t.Intersect([ReservedInstancesListingListSchema, t.Unknown()]),
    ),
  },
  { description: 'Contains the output of CreateReservedInstancesListing.' },
)

export const PriceScheduleSpecificationSchema = t.Object(
  {
    CurrencyCode: t.Optional(t.Intersect([CurrencyCodeValuesSchema, t.Unknown()])),
    Price: t.Optional(t.Intersect([DoubleSchema, t.Unknown()])),
    Term: t.Optional(t.Intersect([LongSchema, t.Unknown()])),
  },
  { description: 'Describes the price for a Reserved Instance.' },
)

export const CreateRestoreImageTaskResultSchema = t.Object({
  ImageId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const CreateRouteResultSchema = t.Object({
  Return: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
})

export const RouteTableAssociationSchema = t.Object(
  {
    Main: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    RouteTableAssociationId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    RouteTableId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    SubnetId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    GatewayId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    AssociationState: t.Optional(t.Intersect([RouteTableAssociationStateSchema, t.Unknown()])),
  },
  { description: 'Describes an association between a route table and a subnet or gateway.' },
)

export const RouteTableAssociationListSchema = t.Array(
  t.Intersect([RouteTableAssociationSchema, t.Unknown()]),
)

export const PropagatingVgwSchema = t.Object(
  { GatewayId: t.Optional(t.Intersect([StringSchema, t.Unknown()])) },
  { description: 'Describes a virtual private gateway propagating route.' },
)

export const PropagatingVgwListSchema = t.Array(t.Intersect([PropagatingVgwSchema, t.Unknown()]))

export const RouteOriginSchema = t.UnionEnum(
  ['CreateRouteTable', 'CreateRoute', 'EnableVgwRoutePropagation'],
  { default: undefined },
)

export const RouteStateSchema = t.UnionEnum(['active', 'blackhole'], { default: undefined })

export const CoreNetworkArnSchema = t.String()

export const RouteSchema = t.Object(
  {
    DestinationCidrBlock: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    DestinationIpv6CidrBlock: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    DestinationPrefixListId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    EgressOnlyInternetGatewayId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    GatewayId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    InstanceId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    InstanceOwnerId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    NatGatewayId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    TransitGatewayId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    LocalGatewayId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    CarrierGatewayId: t.Optional(t.Intersect([CarrierGatewayIdSchema, t.Unknown()])),
    NetworkInterfaceId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Origin: t.Optional(t.Intersect([RouteOriginSchema, t.Unknown()])),
    State: t.Optional(t.Intersect([RouteStateSchema, t.Unknown()])),
    VpcPeeringConnectionId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    CoreNetworkArn: t.Optional(t.Intersect([CoreNetworkArnSchema, t.Unknown()])),
  },
  { description: 'Describes a route in a route table.' },
)

export const RouteListSchema = t.Array(t.Intersect([RouteSchema, t.Unknown()]))

export const RouteTableSchema = t.Object(
  {
    Associations: t.Optional(t.Intersect([RouteTableAssociationListSchema, t.Unknown()])),
    PropagatingVgws: t.Optional(t.Intersect([PropagatingVgwListSchema, t.Unknown()])),
    RouteTableId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Routes: t.Optional(t.Intersect([RouteListSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
    VpcId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    OwnerId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'Describes a route table.' },
)

export const CreateRouteTableResultSchema = t.Object(
  { RouteTable: t.Optional(t.Intersect([RouteTableSchema, t.Unknown()])) },
  {
    example: {
      RouteTable: {
        Associations: [],
        PropagatingVgws: [],
        RouteTableId: 'rtb-22574640',
        Routes: [{ DestinationCidrBlock: '10.0.0.0/16', GatewayId: 'local', State: 'active' }],
        Tags: [],
        VpcId: 'vpc-a01106c2',
      },
    },
  },
)

export const CreateSecurityGroupResultSchema = t.Object(
  {
    GroupId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
  },
  { example: { GroupId: 'sg-903004f8' } },
)

export const SnapshotStateSchema = t.UnionEnum(
  ['pending', 'completed', 'error', 'recoverable', 'recovering'],
  { default: undefined },
)

export const StorageTierSchema = t.UnionEnum(['archive', 'standard'], { default: undefined })

export const SnapshotSchema = t.Object(
  {
    DataEncryptionKeyId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Description: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Encrypted: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    KmsKeyId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    OwnerId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Progress: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    SnapshotId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    StartTime: t.Optional(t.Intersect([DateTimeSchema, t.Unknown()])),
    State: t.Optional(t.Intersect([SnapshotStateSchema, t.Unknown()])),
    StateMessage: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    VolumeId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    VolumeSize: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    OwnerAlias: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    OutpostArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
    StorageTier: t.Optional(t.Intersect([StorageTierSchema, t.Unknown()])),
    RestoreExpiryTime: t.Optional(t.Intersect([MillisecondDateTimeSchema, t.Unknown()])),
  },
  {
    example: {
      Description: 'This is my root volume snapshot.',
      OwnerId: 12345678910,
      SnapshotId: 'snap-066877671789bd71b',
      StartTime: '2014-02-28T21:06:01.000Z',
      State: 'pending',
      Tags: [],
      VolumeId: 'vol-1234567890abcdef0',
      VolumeSize: 8,
    },
    description: 'Describes a snapshot.',
  },
)

export const SnapshotInfoSchema = t.Object(
  {
    Description: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
    Encrypted: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    VolumeId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    State: t.Optional(t.Intersect([SnapshotStateSchema, t.Unknown()])),
    VolumeSize: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    StartTime: t.Optional(t.Intersect([MillisecondDateTimeSchema, t.Unknown()])),
    Progress: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    OwnerId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    SnapshotId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    OutpostArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'Information about a snapshot.' },
)

export const SnapshotSetSchema = t.Array(t.Intersect([SnapshotInfoSchema, t.Unknown()]))

export const CreateSnapshotsResultSchema = t.Object({
  Snapshots: t.Optional(t.Intersect([SnapshotSetSchema, t.Unknown()])),
})

export const InstanceIdWithVolumeResolverSchema = t.String()

export const VolumeIdSchema = t.String()

export const VolumeIdStringListSchema = t.Array(t.Intersect([VolumeIdSchema, t.Unknown()]))

export const SpotInstanceStateFaultSchema = t.Object(
  {
    Code: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Message: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'Describes a Spot Instance state change.' },
)

export const DatafeedSubscriptionStateSchema = t.UnionEnum(['Active', 'Inactive'], {
  default: undefined,
})

export const SpotDatafeedSubscriptionSchema = t.Object(
  {
    Bucket: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Fault: t.Optional(t.Intersect([SpotInstanceStateFaultSchema, t.Unknown()])),
    OwnerId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Prefix: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    State: t.Optional(t.Intersect([DatafeedSubscriptionStateSchema, t.Unknown()])),
  },
  { description: 'Describes the data feed for a Spot Instance.' },
)

export const CreateSpotDatafeedSubscriptionResultSchema = t.Object(
  {
    SpotDatafeedSubscription: t.Optional(
      t.Intersect([SpotDatafeedSubscriptionSchema, t.Unknown()]),
    ),
  },
  {
    example: {
      SpotDatafeedSubscription: {
        Bucket: 'my-s3-bucket',
        OwnerId: '123456789012',
        Prefix: 'spotdata',
        State: 'Active',
      },
    },
    description: 'Contains the output of CreateSpotDatafeedSubscription.',
  },
)

export const CreateStoreImageTaskResultSchema = t.Object({
  ObjectKey: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const S3ObjectTagSchema = t.Object(
  {
    Key: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Value: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  {
    description:
      'The tags to apply to the AMI object that will be stored in the Amazon S3 bucket. For more information, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/object-tagging.html">Categorizing your storage using tags</a> in the <i>Amazon Simple Storage Service User Guide</i>.',
  },
)

export const CreateSubnetResultSchema = t.Object(
  { Subnet: t.Optional(t.Intersect([SubnetSchema, t.Unknown()])) },
  {
    example: {
      Subnet: {
        AvailabilityZone: 'us-west-2c',
        AvailableIpAddressCount: 251,
        CidrBlock: '10.0.1.0/24',
        State: 'pending',
        SubnetId: 'subnet-9d4a7b6c',
        VpcId: 'vpc-a01106c2',
      },
    },
  },
)

export const SubnetCidrReservationIdSchema = t.String()

export const SubnetCidrReservationTypeSchema = t.UnionEnum(['prefix', 'explicit'], {
  default: undefined,
})

export const SubnetCidrReservationSchema = t.Object(
  {
    SubnetCidrReservationId: t.Optional(t.Intersect([SubnetCidrReservationIdSchema, t.Unknown()])),
    SubnetId: t.Optional(t.Intersect([SubnetIdSchema, t.Unknown()])),
    Cidr: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ReservationType: t.Optional(t.Intersect([SubnetCidrReservationTypeSchema, t.Unknown()])),
    OwnerId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Description: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
  },
  { description: 'Describes a subnet CIDR reservation.' },
)

export const CreateSubnetCidrReservationResultSchema = t.Object({
  SubnetCidrReservation: t.Optional(t.Intersect([SubnetCidrReservationSchema, t.Unknown()])),
})

export const TaggableResourceIdSchema = t.String()

export const TrafficDirectionSchema = t.UnionEnum(['ingress', 'egress'], { default: undefined })

export const TrafficMirrorRuleActionSchema = t.UnionEnum(['accept', 'reject'], {
  default: undefined,
})

export const TrafficMirrorPortRangeSchema = t.Object(
  {
    FromPort: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    ToPort: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
  },
  { description: 'Describes the Traffic Mirror port range.' },
)

export const TrafficMirrorFilterRuleSchema = t.Object(
  {
    TrafficMirrorFilterRuleId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    TrafficMirrorFilterId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    TrafficDirection: t.Optional(t.Intersect([TrafficDirectionSchema, t.Unknown()])),
    RuleNumber: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    RuleAction: t.Optional(t.Intersect([TrafficMirrorRuleActionSchema, t.Unknown()])),
    Protocol: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    DestinationPortRange: t.Optional(t.Intersect([TrafficMirrorPortRangeSchema, t.Unknown()])),
    SourcePortRange: t.Optional(t.Intersect([TrafficMirrorPortRangeSchema, t.Unknown()])),
    DestinationCidrBlock: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    SourceCidrBlock: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Description: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'Describes the Traffic Mirror rule.' },
)

export const TrafficMirrorFilterRuleListSchema = t.Array(
  t.Intersect([TrafficMirrorFilterRuleSchema, t.Unknown()]),
)

export const TrafficMirrorNetworkServiceSchema = t.Literal('amazon-dns')

export const TrafficMirrorNetworkServiceListSchema = t.Array(
  t.Intersect([TrafficMirrorNetworkServiceSchema, t.Unknown()]),
)

export const TrafficMirrorFilterSchema = t.Object(
  {
    TrafficMirrorFilterId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    IngressFilterRules: t.Optional(t.Intersect([TrafficMirrorFilterRuleListSchema, t.Unknown()])),
    EgressFilterRules: t.Optional(t.Intersect([TrafficMirrorFilterRuleListSchema, t.Unknown()])),
    NetworkServices: t.Optional(t.Intersect([TrafficMirrorNetworkServiceListSchema, t.Unknown()])),
    Description: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
  },
  { description: 'Describes the Traffic Mirror filter.' },
)

export const CreateTrafficMirrorFilterResultSchema = t.Object({
  TrafficMirrorFilter: t.Optional(t.Intersect([TrafficMirrorFilterSchema, t.Unknown()])),
  ClientToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const CreateTrafficMirrorFilterRuleResultSchema = t.Object({
  TrafficMirrorFilterRule: t.Optional(t.Intersect([TrafficMirrorFilterRuleSchema, t.Unknown()])),
  ClientToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const TrafficMirrorSessionSchema = t.Object(
  {
    TrafficMirrorSessionId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    TrafficMirrorTargetId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    TrafficMirrorFilterId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    NetworkInterfaceId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    OwnerId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    PacketLength: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    SessionNumber: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    VirtualNetworkId: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    Description: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
  },
  { description: 'Describes a Traffic Mirror session.' },
)

export const CreateTrafficMirrorSessionResultSchema = t.Object({
  TrafficMirrorSession: t.Optional(t.Intersect([TrafficMirrorSessionSchema, t.Unknown()])),
  ClientToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const TrafficMirrorTargetTypeSchema = t.UnionEnum(
  ['network-interface', 'network-load-balancer', 'gateway-load-balancer-endpoint'],
  { default: undefined },
)

export const TrafficMirrorTargetSchema = t.Object(
  {
    TrafficMirrorTargetId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    NetworkInterfaceId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    NetworkLoadBalancerArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Type: t.Optional(t.Intersect([TrafficMirrorTargetTypeSchema, t.Unknown()])),
    Description: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    OwnerId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
    GatewayLoadBalancerEndpointId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'Describes a Traffic Mirror target.' },
)

export const CreateTrafficMirrorTargetResultSchema = t.Object({
  TrafficMirrorTarget: t.Optional(t.Intersect([TrafficMirrorTargetSchema, t.Unknown()])),
  ClientToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const TransitGatewayStateSchema = t.UnionEnum(
  ['pending', 'available', 'modifying', 'deleting', 'deleted'],
  { default: undefined },
)

export const AutoAcceptSharedAttachmentsValueSchema = t.UnionEnum(['enable', 'disable'], {
  default: undefined,
})

export const DefaultRouteTableAssociationValueSchema = t.UnionEnum(['enable', 'disable'], {
  default: undefined,
})

export const DefaultRouteTablePropagationValueSchema = t.UnionEnum(['enable', 'disable'], {
  default: undefined,
})

export const VpnEcmpSupportValueSchema = t.UnionEnum(['enable', 'disable'], { default: undefined })

export const MulticastSupportValueSchema = t.UnionEnum(['enable', 'disable'], {
  default: undefined,
})

export const TransitGatewayOptionsSchema = t.Object(
  {
    AmazonSideAsn: t.Optional(t.Intersect([LongSchema, t.Unknown()])),
    TransitGatewayCidrBlocks: t.Optional(t.Intersect([ValueStringListSchema, t.Unknown()])),
    AutoAcceptSharedAttachments: t.Optional(
      t.Intersect([AutoAcceptSharedAttachmentsValueSchema, t.Unknown()]),
    ),
    DefaultRouteTableAssociation: t.Optional(
      t.Intersect([DefaultRouteTableAssociationValueSchema, t.Unknown()]),
    ),
    AssociationDefaultRouteTableId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    DefaultRouteTablePropagation: t.Optional(
      t.Intersect([DefaultRouteTablePropagationValueSchema, t.Unknown()]),
    ),
    PropagationDefaultRouteTableId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    VpnEcmpSupport: t.Optional(t.Intersect([VpnEcmpSupportValueSchema, t.Unknown()])),
    DnsSupport: t.Optional(t.Intersect([DnsSupportValueSchema, t.Unknown()])),
    MulticastSupport: t.Optional(t.Intersect([MulticastSupportValueSchema, t.Unknown()])),
  },
  { description: 'Describes the options for a transit gateway.' },
)

export const TransitGatewaySchema = t.Object(
  {
    TransitGatewayId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    TransitGatewayArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    State: t.Optional(t.Intersect([TransitGatewayStateSchema, t.Unknown()])),
    OwnerId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Description: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    CreationTime: t.Optional(t.Intersect([DateTimeSchema, t.Unknown()])),
    Options: t.Optional(t.Intersect([TransitGatewayOptionsSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
  },
  { description: 'Describes a transit gateway.' },
)

export const CreateTransitGatewayResultSchema = t.Object({
  TransitGateway: t.Optional(t.Intersect([TransitGatewaySchema, t.Unknown()])),
})

export const TransitGatewayCidrBlockStringListSchema = t.Array(
  t.Intersect([StringSchema, t.Unknown()]),
)

export const TransitGatewayIdSchema = t.String()

export const ProtocolValueSchema = t.Literal('gre')

export const TransitGatewayConnectOptionsSchema = t.Object(
  { Protocol: t.Optional(t.Intersect([ProtocolValueSchema, t.Unknown()])) },
  { description: 'Describes the Connect attachment options.' },
)

export const TransitGatewayConnectSchema = t.Object(
  {
    TransitGatewayAttachmentId: t.Optional(
      t.Intersect([TransitGatewayAttachmentIdSchema, t.Unknown()]),
    ),
    TransportTransitGatewayAttachmentId: t.Optional(
      t.Intersect([TransitGatewayAttachmentIdSchema, t.Unknown()]),
    ),
    TransitGatewayId: t.Optional(t.Intersect([TransitGatewayIdSchema, t.Unknown()])),
    State: t.Optional(t.Intersect([TransitGatewayAttachmentStateSchema, t.Unknown()])),
    CreationTime: t.Optional(t.Intersect([DateTimeSchema, t.Unknown()])),
    Options: t.Optional(t.Intersect([TransitGatewayConnectOptionsSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
  },
  { description: 'Describes a transit gateway Connect attachment.' },
)

export const CreateTransitGatewayConnectResultSchema = t.Object({
  TransitGatewayConnect: t.Optional(t.Intersect([TransitGatewayConnectSchema, t.Unknown()])),
})

export const TransitGatewayConnectPeerIdSchema = t.String()

export const TransitGatewayConnectPeerStateSchema = t.UnionEnum(
  ['pending', 'available', 'deleting', 'deleted'],
  { default: undefined },
)

export const InsideCidrBlocksStringListSchema = t.Array(t.Intersect([StringSchema, t.Unknown()]))

export const BgpStatusSchema = t.UnionEnum(['up', 'down'], { default: undefined })

export const TransitGatewayAttachmentBgpConfigurationSchema = t.Object(
  {
    TransitGatewayAsn: t.Optional(t.Intersect([LongSchema, t.Unknown()])),
    PeerAsn: t.Optional(t.Intersect([LongSchema, t.Unknown()])),
    TransitGatewayAddress: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    PeerAddress: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    BgpStatus: t.Optional(t.Intersect([BgpStatusSchema, t.Unknown()])),
  },
  { description: 'The BGP configuration information.' },
)

export const TransitGatewayAttachmentBgpConfigurationListSchema = t.Array(
  t.Intersect([TransitGatewayAttachmentBgpConfigurationSchema, t.Unknown()]),
)

export const TransitGatewayConnectPeerConfigurationSchema = t.Object(
  {
    TransitGatewayAddress: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    PeerAddress: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    InsideCidrBlocks: t.Optional(t.Intersect([InsideCidrBlocksStringListSchema, t.Unknown()])),
    Protocol: t.Optional(t.Intersect([ProtocolValueSchema, t.Unknown()])),
    BgpConfigurations: t.Optional(
      t.Intersect([TransitGatewayAttachmentBgpConfigurationListSchema, t.Unknown()]),
    ),
  },
  { description: 'Describes the Connect peer details.' },
)

export const TransitGatewayConnectPeerSchema = t.Object(
  {
    TransitGatewayAttachmentId: t.Optional(
      t.Intersect([TransitGatewayAttachmentIdSchema, t.Unknown()]),
    ),
    TransitGatewayConnectPeerId: t.Optional(
      t.Intersect([TransitGatewayConnectPeerIdSchema, t.Unknown()]),
    ),
    State: t.Optional(t.Intersect([TransitGatewayConnectPeerStateSchema, t.Unknown()])),
    CreationTime: t.Optional(t.Intersect([DateTimeSchema, t.Unknown()])),
    ConnectPeerConfiguration: t.Optional(
      t.Intersect([TransitGatewayConnectPeerConfigurationSchema, t.Unknown()]),
    ),
    Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
  },
  { description: 'Describes a transit gateway Connect peer.' },
)

export const CreateTransitGatewayConnectPeerResultSchema = t.Object({
  TransitGatewayConnectPeer: t.Optional(
    t.Intersect([TransitGatewayConnectPeerSchema, t.Unknown()]),
  ),
})

export const Igmpv2SupportValueSchema = t.UnionEnum(['enable', 'disable'], { default: undefined })

export const StaticSourcesSupportValueSchema = t.UnionEnum(['enable', 'disable'], {
  default: undefined,
})

export const AutoAcceptSharedAssociationsValueSchema = t.UnionEnum(['enable', 'disable'], {
  default: undefined,
})

export const TransitGatewayMulticastDomainOptionsSchema = t.Object(
  {
    Igmpv2Support: t.Optional(t.Intersect([Igmpv2SupportValueSchema, t.Unknown()])),
    StaticSourcesSupport: t.Optional(t.Intersect([StaticSourcesSupportValueSchema, t.Unknown()])),
    AutoAcceptSharedAssociations: t.Optional(
      t.Intersect([AutoAcceptSharedAssociationsValueSchema, t.Unknown()]),
    ),
  },
  { description: 'Describes the options for a transit gateway multicast domain.' },
)

export const TransitGatewayMulticastDomainStateSchema = t.UnionEnum(
  ['pending', 'available', 'deleting', 'deleted'],
  { default: undefined },
)

export const TransitGatewayMulticastDomainSchema = t.Object(
  {
    TransitGatewayMulticastDomainId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    TransitGatewayId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    TransitGatewayMulticastDomainArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    OwnerId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Options: t.Optional(t.Intersect([TransitGatewayMulticastDomainOptionsSchema, t.Unknown()])),
    State: t.Optional(t.Intersect([TransitGatewayMulticastDomainStateSchema, t.Unknown()])),
    CreationTime: t.Optional(t.Intersect([DateTimeSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
  },
  { description: 'Describes the transit gateway multicast domain.' },
)

export const CreateTransitGatewayMulticastDomainResultSchema = t.Object({
  TransitGatewayMulticastDomain: t.Optional(
    t.Intersect([TransitGatewayMulticastDomainSchema, t.Unknown()]),
  ),
})

export const CreateTransitGatewayPeeringAttachmentResultSchema = t.Object({
  TransitGatewayPeeringAttachment: t.Optional(
    t.Intersect([TransitGatewayPeeringAttachmentSchema, t.Unknown()]),
  ),
})

export const TransitGatewayPolicyTableStateSchema = t.UnionEnum(
  ['pending', 'available', 'deleting', 'deleted'],
  { default: undefined },
)

export const TransitGatewayPolicyTableSchema = t.Object(
  {
    TransitGatewayPolicyTableId: t.Optional(
      t.Intersect([TransitGatewayPolicyTableIdSchema, t.Unknown()]),
    ),
    TransitGatewayId: t.Optional(t.Intersect([TransitGatewayIdSchema, t.Unknown()])),
    State: t.Optional(t.Intersect([TransitGatewayPolicyTableStateSchema, t.Unknown()])),
    CreationTime: t.Optional(t.Intersect([DateTimeSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
  },
  { description: 'Describes a transit gateway policy table.' },
)

export const CreateTransitGatewayPolicyTableResultSchema = t.Object({
  TransitGatewayPolicyTable: t.Optional(
    t.Intersect([TransitGatewayPolicyTableSchema, t.Unknown()]),
  ),
})

export const TransitGatewayPrefixListReferenceStateSchema = t.UnionEnum(
  ['pending', 'available', 'modifying', 'deleting'],
  { default: undefined },
)

export const TransitGatewayPrefixListAttachmentSchema = t.Object(
  {
    TransitGatewayAttachmentId: t.Optional(
      t.Intersect([TransitGatewayAttachmentIdSchema, t.Unknown()]),
    ),
    ResourceType: t.Optional(
      t.Intersect([TransitGatewayAttachmentResourceTypeSchema, t.Unknown()]),
    ),
    ResourceId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'Describes a transit gateway prefix list attachment.' },
)

export const TransitGatewayPrefixListReferenceSchema = t.Object(
  {
    TransitGatewayRouteTableId: t.Optional(
      t.Intersect([TransitGatewayRouteTableIdSchema, t.Unknown()]),
    ),
    PrefixListId: t.Optional(t.Intersect([PrefixListResourceIdSchema, t.Unknown()])),
    PrefixListOwnerId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    State: t.Optional(t.Intersect([TransitGatewayPrefixListReferenceStateSchema, t.Unknown()])),
    Blackhole: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    TransitGatewayAttachment: t.Optional(
      t.Intersect([TransitGatewayPrefixListAttachmentSchema, t.Unknown()]),
    ),
  },
  { description: 'Describes a prefix list reference.' },
)

export const CreateTransitGatewayPrefixListReferenceResultSchema = t.Object({
  TransitGatewayPrefixListReference: t.Optional(
    t.Intersect([TransitGatewayPrefixListReferenceSchema, t.Unknown()]),
  ),
})

export const TransitGatewayRouteTableAnnouncementIdSchema = t.String()

export const TransitGatewayRouteAttachmentSchema = t.Object(
  {
    ResourceId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    TransitGatewayAttachmentId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ResourceType: t.Optional(
      t.Intersect([TransitGatewayAttachmentResourceTypeSchema, t.Unknown()]),
    ),
  },
  { description: 'Describes a route attachment.' },
)

export const TransitGatewayRouteAttachmentListSchema = t.Array(
  t.Intersect([TransitGatewayRouteAttachmentSchema, t.Unknown()]),
)

export const TransitGatewayRouteTypeSchema = t.UnionEnum(['static', 'propagated'], {
  default: undefined,
})

export const TransitGatewayRouteStateSchema = t.UnionEnum(
  ['pending', 'active', 'blackhole', 'deleting', 'deleted'],
  { default: undefined },
)

export const TransitGatewayRouteSchema = t.Object(
  {
    DestinationCidrBlock: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    PrefixListId: t.Optional(t.Intersect([PrefixListResourceIdSchema, t.Unknown()])),
    TransitGatewayRouteTableAnnouncementId: t.Optional(
      t.Intersect([TransitGatewayRouteTableAnnouncementIdSchema, t.Unknown()]),
    ),
    TransitGatewayAttachments: t.Optional(
      t.Intersect([TransitGatewayRouteAttachmentListSchema, t.Unknown()]),
    ),
    Type: t.Optional(t.Intersect([TransitGatewayRouteTypeSchema, t.Unknown()])),
    State: t.Optional(t.Intersect([TransitGatewayRouteStateSchema, t.Unknown()])),
  },
  { description: 'Describes a route for a transit gateway route table.' },
)

export const CreateTransitGatewayRouteResultSchema = t.Object({
  Route: t.Optional(t.Intersect([TransitGatewayRouteSchema, t.Unknown()])),
})

export const TransitGatewayRouteTableStateSchema = t.UnionEnum(
  ['pending', 'available', 'deleting', 'deleted'],
  { default: undefined },
)

export const TransitGatewayRouteTableSchema = t.Object(
  {
    TransitGatewayRouteTableId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    TransitGatewayId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    State: t.Optional(t.Intersect([TransitGatewayRouteTableStateSchema, t.Unknown()])),
    DefaultAssociationRouteTable: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    DefaultPropagationRouteTable: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    CreationTime: t.Optional(t.Intersect([DateTimeSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
  },
  { description: 'Describes a transit gateway route table.' },
)

export const CreateTransitGatewayRouteTableResultSchema = t.Object({
  TransitGatewayRouteTable: t.Optional(t.Intersect([TransitGatewayRouteTableSchema, t.Unknown()])),
})

export const TransitGatewayRouteTableAnnouncementDirectionSchema = t.UnionEnum(
  ['outgoing', 'incoming'],
  { default: undefined },
)

export const TransitGatewayRouteTableAnnouncementStateSchema = t.UnionEnum(
  ['available', 'pending', 'failing', 'failed', 'deleting', 'deleted'],
  { default: undefined },
)

export const TransitGatewayRouteTableAnnouncementSchema = t.Object(
  {
    TransitGatewayRouteTableAnnouncementId: t.Optional(
      t.Intersect([TransitGatewayRouteTableAnnouncementIdSchema, t.Unknown()]),
    ),
    TransitGatewayId: t.Optional(t.Intersect([TransitGatewayIdSchema, t.Unknown()])),
    CoreNetworkId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    PeerTransitGatewayId: t.Optional(t.Intersect([TransitGatewayIdSchema, t.Unknown()])),
    PeerCoreNetworkId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    PeeringAttachmentId: t.Optional(t.Intersect([TransitGatewayAttachmentIdSchema, t.Unknown()])),
    AnnouncementDirection: t.Optional(
      t.Intersect([TransitGatewayRouteTableAnnouncementDirectionSchema, t.Unknown()]),
    ),
    TransitGatewayRouteTableId: t.Optional(
      t.Intersect([TransitGatewayRouteTableIdSchema, t.Unknown()]),
    ),
    State: t.Optional(t.Intersect([TransitGatewayRouteTableAnnouncementStateSchema, t.Unknown()])),
    CreationTime: t.Optional(t.Intersect([DateTimeSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
  },
  { description: 'Describes a transit gateway route table announcement.' },
)

export const CreateTransitGatewayRouteTableAnnouncementResultSchema = t.Object({
  TransitGatewayRouteTableAnnouncement: t.Optional(
    t.Intersect([TransitGatewayRouteTableAnnouncementSchema, t.Unknown()]),
  ),
})

export const CreateTransitGatewayVpcAttachmentResultSchema = t.Object({
  TransitGatewayVpcAttachment: t.Optional(
    t.Intersect([TransitGatewayVpcAttachmentSchema, t.Unknown()]),
  ),
})

export const VerifiedAccessEndpointTypeSchema = t.UnionEnum(
  ['load-balancer', 'network-interface'],
  { default: undefined },
)

export const VerifiedAccessEndpointAttachmentTypeSchema = t.Literal('vpc')

export const SecurityGroupIdListSchema = t.Array(t.Intersect([SecurityGroupIdSchema, t.Unknown()]))

export const VerifiedAccessEndpointProtocolSchema = t.UnionEnum(['http', 'https'], {
  default: undefined,
})

export const VerifiedAccessEndpointPortNumberSchema = t.Integer({ minimum: 1, maximum: 65535 })

export const VerifiedAccessEndpointSubnetIdListSchema = t.Array(
  t.Intersect([SubnetIdSchema, t.Unknown()]),
)

export const VerifiedAccessEndpointLoadBalancerOptionsSchema = t.Object(
  {
    Protocol: t.Optional(t.Intersect([VerifiedAccessEndpointProtocolSchema, t.Unknown()])),
    Port: t.Optional(t.Intersect([VerifiedAccessEndpointPortNumberSchema, t.Unknown()])),
    LoadBalancerArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    SubnetIds: t.Optional(t.Intersect([VerifiedAccessEndpointSubnetIdListSchema, t.Unknown()])),
  },
  {
    description:
      'Describes a load balancer when creating an Amazon Web Services Verified Access endpoint using the <code>load-balancer</code> type.',
  },
)

export const VerifiedAccessEndpointEniOptionsSchema = t.Object(
  {
    NetworkInterfaceId: t.Optional(t.Intersect([NetworkInterfaceIdSchema, t.Unknown()])),
    Protocol: t.Optional(t.Intersect([VerifiedAccessEndpointProtocolSchema, t.Unknown()])),
    Port: t.Optional(t.Intersect([VerifiedAccessEndpointPortNumberSchema, t.Unknown()])),
  },
  { description: 'Options for a network-interface type endpoint.' },
)

export const VerifiedAccessEndpointStatusCodeSchema = t.UnionEnum(
  ['pending', 'active', 'updating', 'deleting', 'deleted'],
  { default: undefined },
)

export const VerifiedAccessEndpointStatusSchema = t.Object(
  {
    Code: t.Optional(t.Intersect([VerifiedAccessEndpointStatusCodeSchema, t.Unknown()])),
    Message: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'Describes the status of a Verified Access endpoint.' },
)

export const VerifiedAccessEndpointSchema = t.Object(
  {
    VerifiedAccessInstanceId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    VerifiedAccessGroupId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    VerifiedAccessEndpointId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ApplicationDomain: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    EndpointType: t.Optional(t.Intersect([VerifiedAccessEndpointTypeSchema, t.Unknown()])),
    AttachmentType: t.Optional(
      t.Intersect([VerifiedAccessEndpointAttachmentTypeSchema, t.Unknown()]),
    ),
    DomainCertificateArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    EndpointDomain: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    DeviceValidationDomain: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    SecurityGroupIds: t.Optional(t.Intersect([SecurityGroupIdListSchema, t.Unknown()])),
    LoadBalancerOptions: t.Optional(
      t.Intersect([VerifiedAccessEndpointLoadBalancerOptionsSchema, t.Unknown()]),
    ),
    NetworkInterfaceOptions: t.Optional(
      t.Intersect([VerifiedAccessEndpointEniOptionsSchema, t.Unknown()]),
    ),
    Status: t.Optional(t.Intersect([VerifiedAccessEndpointStatusSchema, t.Unknown()])),
    Description: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    CreationTime: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    LastUpdatedTime: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    DeletionTime: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
  },
  {
    description:
      'An Amazon Web Services Verified Access endpoint specifies the application that Amazon Web Services Verified Access provides access to. It must be attached to an Amazon Web Services Verified Access group. An Amazon Web Services Verified Access endpoint must also have an attached access policy before you attached it to a group.',
  },
)

export const CreateVerifiedAccessEndpointResultSchema = t.Object({
  VerifiedAccessEndpoint: t.Optional(t.Intersect([VerifiedAccessEndpointSchema, t.Unknown()])),
})

export const LoadBalancerArnSchema = t.String()

export const CreateVerifiedAccessEndpointSubnetIdListSchema = t.Array(
  t.Intersect([SubnetIdSchema, t.Unknown()]),
)

export const VerifiedAccessGroupSchema = t.Object(
  {
    VerifiedAccessGroupId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    VerifiedAccessInstanceId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Description: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Owner: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    VerifiedAccessGroupArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    CreationTime: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    LastUpdatedTime: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    DeletionTime: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
  },
  { description: 'Describes a Verified Access group.' },
)

export const CreateVerifiedAccessGroupResultSchema = t.Object({
  VerifiedAccessGroup: t.Optional(t.Intersect([VerifiedAccessGroupSchema, t.Unknown()])),
})

export const CreateVerifiedAccessInstanceResultSchema = t.Object({
  VerifiedAccessInstance: t.Optional(t.Intersect([VerifiedAccessInstanceSchema, t.Unknown()])),
})

export const CreateVerifiedAccessTrustProviderResultSchema = t.Object({
  VerifiedAccessTrustProvider: t.Optional(
    t.Intersect([VerifiedAccessTrustProviderSchema, t.Unknown()]),
  ),
})

export const VolumeAttachmentListSchema = t.Array(
  t.Intersect([VolumeAttachmentSchema, t.Unknown()]),
)

export const VolumeStateSchema = t.UnionEnum(
  ['creating', 'available', 'in-use', 'deleting', 'deleted', 'error'],
  { default: undefined },
)

export const VolumeSchema = t.Object(
  {
    Attachments: t.Optional(t.Intersect([VolumeAttachmentListSchema, t.Unknown()])),
    AvailabilityZone: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    CreateTime: t.Optional(t.Intersect([DateTimeSchema, t.Unknown()])),
    Encrypted: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    KmsKeyId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    OutpostArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Size: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    SnapshotId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    State: t.Optional(t.Intersect([VolumeStateSchema, t.Unknown()])),
    VolumeId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Iops: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
    VolumeType: t.Optional(t.Intersect([VolumeTypeSchema, t.Unknown()])),
    FastRestored: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    MultiAttachEnabled: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    Throughput: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
  },
  {
    example: {
      Attachments: [],
      AvailabilityZone: 'us-east-1a',
      CreateTime: '2016-08-29T18:52:32.724Z',
      Iops: 1000,
      Size: 500,
      SnapshotId: 'snap-066877671789bd71b',
      State: 'creating',
      Tags: [],
      VolumeId: 'vol-1234567890abcdef0',
      VolumeType: 'io1',
    },
    description: 'Describes a volume.',
  },
)

export const CreateVpcResultSchema = t.Object(
  { Vpc: t.Optional(t.Intersect([VpcSchema, t.Unknown()])) },
  {
    example: {
      Vpc: {
        CidrBlock: '10.0.0.0/16',
        DhcpOptionsId: 'dopt-7a8b9c2d',
        InstanceTenancy: 'default',
        State: 'pending',
        VpcId: 'vpc-a01106c2',
      },
    },
  },
)

export const VpcEndpointTypeSchema = t.UnionEnum(['Interface', 'Gateway', 'GatewayLoadBalancer'], {
  default: undefined,
})

export const StateSchema = t.UnionEnum(
  [
    'PendingAcceptance',
    'Pending',
    'Available',
    'Deleting',
    'Deleted',
    'Rejected',
    'Failed',
    'Expired',
  ],
  { default: undefined },
)

export const SecurityGroupIdentifierSchema = t.Object(
  {
    GroupId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    GroupName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'Describes a security group.' },
)

export const GroupIdentifierSetSchema = t.Array(
  t.Intersect([SecurityGroupIdentifierSchema, t.Unknown()]),
)

export const IpAddressTypeSchema = t.UnionEnum(['ipv4', 'dualstack', 'ipv6'], {
  default: undefined,
})

export const DnsRecordIpTypeSchema = t.UnionEnum(['ipv4', 'dualstack', 'ipv6', 'service-defined'], {
  default: undefined,
})

export const DnsOptionsSchema = t.Object(
  {
    DnsRecordIpType: t.Optional(t.Intersect([DnsRecordIpTypeSchema, t.Unknown()])),
    PrivateDnsOnlyForInboundResolverEndpoint: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  { description: 'Describes the DNS options for an endpoint.' },
)

export const DnsEntrySchema = t.Object(
  {
    DnsName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    HostedZoneId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'Describes a DNS entry.' },
)

export const DnsEntrySetSchema = t.Array(t.Intersect([DnsEntrySchema, t.Unknown()]))

export const LastErrorSchema = t.Object(
  {
    Message: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Code: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'The last error that occurred for a VPC endpoint.' },
)

export const VpcEndpointSchema = t.Object(
  {
    VpcEndpointId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    VpcEndpointType: t.Optional(t.Intersect([VpcEndpointTypeSchema, t.Unknown()])),
    VpcId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ServiceName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    State: t.Optional(t.Intersect([StateSchema, t.Unknown()])),
    PolicyDocument: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    RouteTableIds: t.Optional(t.Intersect([ValueStringListSchema, t.Unknown()])),
    SubnetIds: t.Optional(t.Intersect([ValueStringListSchema, t.Unknown()])),
    Groups: t.Optional(t.Intersect([GroupIdentifierSetSchema, t.Unknown()])),
    IpAddressType: t.Optional(t.Intersect([IpAddressTypeSchema, t.Unknown()])),
    DnsOptions: t.Optional(t.Intersect([DnsOptionsSchema, t.Unknown()])),
    PrivateDnsEnabled: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    RequesterManaged: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    NetworkInterfaceIds: t.Optional(t.Intersect([ValueStringListSchema, t.Unknown()])),
    DnsEntries: t.Optional(t.Intersect([DnsEntrySetSchema, t.Unknown()])),
    CreationTimestamp: t.Optional(t.Intersect([MillisecondDateTimeSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
    OwnerId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    LastError: t.Optional(t.Intersect([LastErrorSchema, t.Unknown()])),
  },
  { description: 'Describes a VPC endpoint.' },
)

export const CreateVpcEndpointResultSchema = t.Object({
  VpcEndpoint: t.Optional(t.Intersect([VpcEndpointSchema, t.Unknown()])),
  ClientToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const RouteTableIdSchema = t.String()

export const ConnectionNotificationTypeSchema = t.Literal('Topic')

export const ConnectionNotificationStateSchema = t.UnionEnum(['Enabled', 'Disabled'], {
  default: undefined,
})

export const ConnectionNotificationSchema = t.Object(
  {
    ConnectionNotificationId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ServiceId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    VpcEndpointId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ConnectionNotificationType: t.Optional(
      t.Intersect([ConnectionNotificationTypeSchema, t.Unknown()]),
    ),
    ConnectionNotificationArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ConnectionEvents: t.Optional(t.Intersect([ValueStringListSchema, t.Unknown()])),
    ConnectionNotificationState: t.Optional(
      t.Intersect([ConnectionNotificationStateSchema, t.Unknown()]),
    ),
  },
  {
    description: 'Describes a connection notification for a VPC endpoint or VPC endpoint service.',
  },
)

export const CreateVpcEndpointConnectionNotificationResultSchema = t.Object({
  ConnectionNotification: t.Optional(t.Intersect([ConnectionNotificationSchema, t.Unknown()])),
  ClientToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const ServiceTypeSchema = t.UnionEnum(['Interface', 'Gateway', 'GatewayLoadBalancer'], {
  default: undefined,
})

export const ServiceTypeDetailSchema = t.Object(
  { ServiceType: t.Optional(t.Intersect([ServiceTypeSchema, t.Unknown()])) },
  { description: 'Describes the type of service for a VPC endpoint.' },
)

export const ServiceTypeDetailSetSchema = t.Array(
  t.Intersect([ServiceTypeDetailSchema, t.Unknown()]),
)

export const ServiceStateSchema = t.UnionEnum(
  ['Pending', 'Available', 'Deleting', 'Deleted', 'Failed'],
  { default: undefined },
)

export const ServiceConnectivityTypeSchema = t.UnionEnum(['ipv4', 'ipv6'], { default: undefined })

export const SupportedIpAddressTypesSchema = t.Array(
  t.Intersect([ServiceConnectivityTypeSchema, t.Unknown()]),
  { minItems: 0, maxItems: 2 },
)

export const DnsNameStateSchema = t.UnionEnum(['pendingVerification', 'verified', 'failed'], {
  default: undefined,
})

export const PrivateDnsNameConfigurationSchema = t.Object(
  {
    State: t.Optional(t.Intersect([DnsNameStateSchema, t.Unknown()])),
    Type: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Value: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Name: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'Information about the private DNS name for the service endpoint.' },
)

export const PayerResponsibilitySchema = t.Literal('ServiceOwner')

export const ServiceConfigurationSchema = t.Object(
  {
    ServiceType: t.Optional(t.Intersect([ServiceTypeDetailSetSchema, t.Unknown()])),
    ServiceId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ServiceName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ServiceState: t.Optional(t.Intersect([ServiceStateSchema, t.Unknown()])),
    AvailabilityZones: t.Optional(t.Intersect([ValueStringListSchema, t.Unknown()])),
    AcceptanceRequired: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    ManagesVpcEndpoints: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    NetworkLoadBalancerArns: t.Optional(t.Intersect([ValueStringListSchema, t.Unknown()])),
    GatewayLoadBalancerArns: t.Optional(t.Intersect([ValueStringListSchema, t.Unknown()])),
    SupportedIpAddressTypes: t.Optional(t.Intersect([SupportedIpAddressTypesSchema, t.Unknown()])),
    BaseEndpointDnsNames: t.Optional(t.Intersect([ValueStringListSchema, t.Unknown()])),
    PrivateDnsName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    PrivateDnsNameConfiguration: t.Optional(
      t.Intersect([PrivateDnsNameConfigurationSchema, t.Unknown()]),
    ),
    PayerResponsibility: t.Optional(t.Intersect([PayerResponsibilitySchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
  },
  { description: 'Describes a service configuration for a VPC endpoint service.' },
)

export const CreateVpcEndpointServiceConfigurationResultSchema = t.Object({
  ServiceConfiguration: t.Optional(t.Intersect([ServiceConfigurationSchema, t.Unknown()])),
  ClientToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const CreateVpcPeeringConnectionResultSchema = t.Object({
  VpcPeeringConnection: t.Optional(t.Intersect([VpcPeeringConnectionSchema, t.Unknown()])),
})

export const VpnStateSchema = t.UnionEnum(['pending', 'available', 'deleting', 'deleted'], {
  default: undefined,
})

export const GatewayTypeSchema = t.Literal('ipsec.1')

export const GatewayAssociationStateSchema = t.UnionEnum(
  ['associated', 'not-associated', 'associating', 'disassociating'],
  { default: undefined },
)

export const TunnelInsideIpVersionSchema = t.UnionEnum(['ipv4', 'ipv6'], { default: undefined })

export const Phase1EncryptionAlgorithmsListValueSchema = t.Object(
  { Value: t.Optional(t.Intersect([StringSchema, t.Unknown()])) },
  { description: 'The encryption algorithm for phase 1 IKE negotiations.' },
)

export const Phase1EncryptionAlgorithmsListSchema = t.Array(
  t.Intersect([Phase1EncryptionAlgorithmsListValueSchema, t.Unknown()]),
)

export const Phase2EncryptionAlgorithmsListValueSchema = t.Object(
  { Value: t.Optional(t.Intersect([StringSchema, t.Unknown()])) },
  { description: 'The encryption algorithm for phase 2 IKE negotiations.' },
)

export const Phase2EncryptionAlgorithmsListSchema = t.Array(
  t.Intersect([Phase2EncryptionAlgorithmsListValueSchema, t.Unknown()]),
)

export const Phase1IntegrityAlgorithmsListValueSchema = t.Object(
  { Value: t.Optional(t.Intersect([StringSchema, t.Unknown()])) },
  { description: 'The integrity algorithm for phase 1 IKE negotiations.' },
)

export const Phase1IntegrityAlgorithmsListSchema = t.Array(
  t.Intersect([Phase1IntegrityAlgorithmsListValueSchema, t.Unknown()]),
)

export const Phase2IntegrityAlgorithmsListValueSchema = t.Object(
  { Value: t.Optional(t.Intersect([StringSchema, t.Unknown()])) },
  { description: 'The integrity algorithm for phase 2 IKE negotiations.' },
)

export const Phase2IntegrityAlgorithmsListSchema = t.Array(
  t.Intersect([Phase2IntegrityAlgorithmsListValueSchema, t.Unknown()]),
)

export const Phase1DHGroupNumbersListValueSchema = t.Object(
  { Value: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])) },
  { description: 'The Diffie-Hellmann group number for phase 1 IKE negotiations.' },
)

export const Phase1DHGroupNumbersListSchema = t.Array(
  t.Intersect([Phase1DHGroupNumbersListValueSchema, t.Unknown()]),
)

export const Phase2DHGroupNumbersListValueSchema = t.Object(
  { Value: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])) },
  { description: 'The Diffie-Hellmann group number for phase 2 IKE negotiations.' },
)

export const Phase2DHGroupNumbersListSchema = t.Array(
  t.Intersect([Phase2DHGroupNumbersListValueSchema, t.Unknown()]),
)

export const IKEVersionsListValueSchema = t.Object(
  { Value: t.Optional(t.Intersect([StringSchema, t.Unknown()])) },
  { description: 'The internet key exchange (IKE) version permitted for the VPN tunnel.' },
)

export const IKEVersionsListSchema = t.Array(t.Intersect([IKEVersionsListValueSchema, t.Unknown()]))

export const CloudWatchLogOptionsSchema = t.Object(
  {
    LogEnabled: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    LogGroupArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    LogOutputFormat: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'Options for sending VPN tunnel logs to CloudWatch.' },
)

export const VpnTunnelLogOptionsSchema = t.Object(
  { CloudWatchLogOptions: t.Optional(t.Intersect([CloudWatchLogOptionsSchema, t.Unknown()])) },
  { description: 'Options for logging VPN tunnel activity.' },
)

export const TunnelOptionSchema = t.Object(
  {
    OutsideIpAddress: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    TunnelInsideCidr: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    TunnelInsideIpv6Cidr: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    PreSharedKey: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Phase1LifetimeSeconds: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    Phase2LifetimeSeconds: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    RekeyMarginTimeSeconds: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    RekeyFuzzPercentage: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    ReplayWindowSize: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    DpdTimeoutSeconds: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    DpdTimeoutAction: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Phase1EncryptionAlgorithms: t.Optional(
      t.Intersect([Phase1EncryptionAlgorithmsListSchema, t.Unknown()]),
    ),
    Phase2EncryptionAlgorithms: t.Optional(
      t.Intersect([Phase2EncryptionAlgorithmsListSchema, t.Unknown()]),
    ),
    Phase1IntegrityAlgorithms: t.Optional(
      t.Intersect([Phase1IntegrityAlgorithmsListSchema, t.Unknown()]),
    ),
    Phase2IntegrityAlgorithms: t.Optional(
      t.Intersect([Phase2IntegrityAlgorithmsListSchema, t.Unknown()]),
    ),
    Phase1DHGroupNumbers: t.Optional(t.Intersect([Phase1DHGroupNumbersListSchema, t.Unknown()])),
    Phase2DHGroupNumbers: t.Optional(t.Intersect([Phase2DHGroupNumbersListSchema, t.Unknown()])),
    IkeVersions: t.Optional(t.Intersect([IKEVersionsListSchema, t.Unknown()])),
    StartupAction: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    LogOptions: t.Optional(t.Intersect([VpnTunnelLogOptionsSchema, t.Unknown()])),
    EnableTunnelLifecycleControl: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  { description: 'The VPN tunnel options.' },
)

export const TunnelOptionsListSchema = t.Array(t.Intersect([TunnelOptionSchema, t.Unknown()]))

export const VpnConnectionOptionsSchema = t.Object(
  {
    EnableAcceleration: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    StaticRoutesOnly: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    LocalIpv4NetworkCidr: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    RemoteIpv4NetworkCidr: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    LocalIpv6NetworkCidr: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    RemoteIpv6NetworkCidr: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    OutsideIpAddressType: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    TransportTransitGatewayAttachmentId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    TunnelInsideIpVersion: t.Optional(t.Intersect([TunnelInsideIpVersionSchema, t.Unknown()])),
    TunnelOptions: t.Optional(t.Intersect([TunnelOptionsListSchema, t.Unknown()])),
  },
  { description: 'Describes VPN connection options.' },
)

export const VpnStaticRouteSourceSchema = t.Literal('Static')

export const VpnStaticRouteSchema = t.Object(
  {
    DestinationCidrBlock: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Source: t.Optional(t.Intersect([VpnStaticRouteSourceSchema, t.Unknown()])),
    State: t.Optional(t.Intersect([VpnStateSchema, t.Unknown()])),
  },
  { description: 'Describes a static route for a VPN connection.' },
)

export const VpnStaticRouteListSchema = t.Array(t.Intersect([VpnStaticRouteSchema, t.Unknown()]))

export const TelemetryStatusSchema = t.UnionEnum(['UP', 'DOWN'], { default: undefined })

export const VgwTelemetrySchema = t.Object(
  {
    AcceptedRouteCount: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    LastStatusChange: t.Optional(t.Intersect([DateTimeSchema, t.Unknown()])),
    OutsideIpAddress: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Status: t.Optional(t.Intersect([TelemetryStatusSchema, t.Unknown()])),
    StatusMessage: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    CertificateArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'Describes telemetry for a VPN tunnel.' },
)

export const VgwTelemetryListSchema = t.Array(t.Intersect([VgwTelemetrySchema, t.Unknown()]))

export const VpnConnectionSchema = t.Object(
  {
    CustomerGatewayConfiguration: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    CustomerGatewayId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Category: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    State: t.Optional(t.Intersect([VpnStateSchema, t.Unknown()])),
    Type: t.Optional(t.Intersect([GatewayTypeSchema, t.Unknown()])),
    VpnConnectionId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    VpnGatewayId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    TransitGatewayId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    CoreNetworkArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    CoreNetworkAttachmentArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    GatewayAssociationState: t.Optional(t.Intersect([GatewayAssociationStateSchema, t.Unknown()])),
    Options: t.Optional(t.Intersect([VpnConnectionOptionsSchema, t.Unknown()])),
    Routes: t.Optional(t.Intersect([VpnStaticRouteListSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
    VgwTelemetry: t.Optional(t.Intersect([VgwTelemetryListSchema, t.Unknown()])),
  },
  { description: 'Describes a VPN connection.' },
)

export const CreateVpnConnectionResultSchema = t.Object(
  { VpnConnection: t.Optional(t.Intersect([VpnConnectionSchema, t.Unknown()])) },
  { description: 'Contains the output of CreateVpnConnection.' },
)

export const Phase1EncryptionAlgorithmsRequestListValueSchema = t.Object(
  { Value: t.Optional(t.Intersect([StringSchema, t.Unknown()])) },
  {
    description:
      'Specifies the encryption algorithm for the VPN tunnel for phase 1 IKE negotiations.',
  },
)

export const Phase1EncryptionAlgorithmsRequestListSchema = t.Array(
  t.Intersect([Phase1EncryptionAlgorithmsRequestListValueSchema, t.Unknown()]),
)

export const Phase2EncryptionAlgorithmsRequestListValueSchema = t.Object(
  { Value: t.Optional(t.Intersect([StringSchema, t.Unknown()])) },
  {
    description:
      'Specifies the encryption algorithm for the VPN tunnel for phase 2 IKE negotiations.',
  },
)

export const Phase2EncryptionAlgorithmsRequestListSchema = t.Array(
  t.Intersect([Phase2EncryptionAlgorithmsRequestListValueSchema, t.Unknown()]),
)

export const Phase1IntegrityAlgorithmsRequestListValueSchema = t.Object(
  { Value: t.Optional(t.Intersect([StringSchema, t.Unknown()])) },
  {
    description:
      'Specifies the integrity algorithm for the VPN tunnel for phase 1 IKE negotiations.',
  },
)

export const Phase1IntegrityAlgorithmsRequestListSchema = t.Array(
  t.Intersect([Phase1IntegrityAlgorithmsRequestListValueSchema, t.Unknown()]),
)

export const Phase2IntegrityAlgorithmsRequestListValueSchema = t.Object(
  { Value: t.Optional(t.Intersect([StringSchema, t.Unknown()])) },
  {
    description:
      'Specifies the integrity algorithm for the VPN tunnel for phase 2 IKE negotiations.',
  },
)

export const Phase2IntegrityAlgorithmsRequestListSchema = t.Array(
  t.Intersect([Phase2IntegrityAlgorithmsRequestListValueSchema, t.Unknown()]),
)

export const Phase1DHGroupNumbersRequestListValueSchema = t.Object(
  { Value: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])) },
  {
    description:
      'Specifies a Diffie-Hellman group number for the VPN tunnel for phase 1 IKE negotiations.',
  },
)

export const Phase1DHGroupNumbersRequestListSchema = t.Array(
  t.Intersect([Phase1DHGroupNumbersRequestListValueSchema, t.Unknown()]),
)

export const Phase2DHGroupNumbersRequestListValueSchema = t.Object(
  { Value: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])) },
  {
    description:
      'Specifies a Diffie-Hellman group number for the VPN tunnel for phase 2 IKE negotiations.',
  },
)

export const Phase2DHGroupNumbersRequestListSchema = t.Array(
  t.Intersect([Phase2DHGroupNumbersRequestListValueSchema, t.Unknown()]),
)

export const IKEVersionsRequestListValueSchema = t.Object(
  { Value: t.Optional(t.Intersect([StringSchema, t.Unknown()])) },
  { description: 'The IKE version that is permitted for the VPN tunnel.' },
)

export const IKEVersionsRequestListSchema = t.Array(
  t.Intersect([IKEVersionsRequestListValueSchema, t.Unknown()]),
)

export const CloudWatchLogGroupArnSchema = t.String()

export const CloudWatchLogOptionsSpecificationSchema = t.Object(
  {
    LogEnabled: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    LogGroupArn: t.Optional(t.Intersect([CloudWatchLogGroupArnSchema, t.Unknown()])),
    LogOutputFormat: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'Options for sending VPN tunnel logs to CloudWatch.' },
)

export const VpnTunnelLogOptionsSpecificationSchema = t.Object(
  {
    CloudWatchLogOptions: t.Optional(
      t.Intersect([CloudWatchLogOptionsSpecificationSchema, t.Unknown()]),
    ),
  },
  { description: 'Options for logging VPN tunnel activity.' },
)

export const VpnTunnelOptionsSpecificationSchema = t.Object(
  {
    TunnelInsideCidr: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    TunnelInsideIpv6Cidr: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    PreSharedKey: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Phase1LifetimeSeconds: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    Phase2LifetimeSeconds: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    RekeyMarginTimeSeconds: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    RekeyFuzzPercentage: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    ReplayWindowSize: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    DPDTimeoutSeconds: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    DPDTimeoutAction: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Phase1EncryptionAlgorithms: t.Optional(
      t.Intersect([Phase1EncryptionAlgorithmsRequestListSchema, t.Unknown()]),
    ),
    Phase2EncryptionAlgorithms: t.Optional(
      t.Intersect([Phase2EncryptionAlgorithmsRequestListSchema, t.Unknown()]),
    ),
    Phase1IntegrityAlgorithms: t.Optional(
      t.Intersect([Phase1IntegrityAlgorithmsRequestListSchema, t.Unknown()]),
    ),
    Phase2IntegrityAlgorithms: t.Optional(
      t.Intersect([Phase2IntegrityAlgorithmsRequestListSchema, t.Unknown()]),
    ),
    Phase1DHGroupNumbers: t.Optional(
      t.Intersect([Phase1DHGroupNumbersRequestListSchema, t.Unknown()]),
    ),
    Phase2DHGroupNumbers: t.Optional(
      t.Intersect([Phase2DHGroupNumbersRequestListSchema, t.Unknown()]),
    ),
    IKEVersions: t.Optional(t.Intersect([IKEVersionsRequestListSchema, t.Unknown()])),
    StartupAction: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    LogOptions: t.Optional(t.Intersect([VpnTunnelLogOptionsSpecificationSchema, t.Unknown()])),
    EnableTunnelLifecycleControl: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  { description: 'The tunnel options for a single VPN tunnel.' },
)

export const VpnTunnelOptionsSpecificationsListSchema = t.Array(VpnTunnelOptionsSpecificationSchema)

export const VpcAttachmentListSchema = t.Array(t.Intersect([VpcAttachmentSchema, t.Unknown()]))

export const VpnGatewaySchema = t.Object(
  {
    AvailabilityZone: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    State: t.Optional(t.Intersect([VpnStateSchema, t.Unknown()])),
    Type: t.Optional(t.Intersect([GatewayTypeSchema, t.Unknown()])),
    VpcAttachments: t.Optional(t.Intersect([VpcAttachmentListSchema, t.Unknown()])),
    VpnGatewayId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    AmazonSideAsn: t.Optional(t.Intersect([LongSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
  },
  { description: 'Describes a virtual private gateway.' },
)

export const CreateVpnGatewayResultSchema = t.Object(
  { VpnGateway: t.Optional(t.Intersect([VpnGatewaySchema, t.Unknown()])) },
  { description: 'Contains the output of CreateVpnGateway.' },
)

export const DeleteCarrierGatewayResultSchema = t.Object({
  CarrierGateway: t.Optional(t.Intersect([CarrierGatewaySchema, t.Unknown()])),
})

export const DeleteClientVpnEndpointResultSchema = t.Object({
  Status: t.Optional(t.Intersect([ClientVpnEndpointStatusSchema, t.Unknown()])),
})

export const DeleteClientVpnRouteResultSchema = t.Object({
  Status: t.Optional(t.Intersect([ClientVpnRouteStatusSchema, t.Unknown()])),
})

export const DeleteCoipCidrResultSchema = t.Object({
  CoipCidr: t.Optional(t.Intersect([CoipCidrSchema, t.Unknown()])),
})

export const DeleteCoipPoolResultSchema = t.Object({
  CoipPool: t.Optional(t.Intersect([CoipPoolSchema, t.Unknown()])),
})

export const DeleteEgressOnlyInternetGatewayResultSchema = t.Object({
  ReturnCode: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
})

export const FleetStateCodeSchema = t.UnionEnum(
  [
    'submitted',
    'active',
    'deleted',
    'failed',
    'deleted_running',
    'deleted_terminating',
    'modifying',
  ],
  { default: undefined },
)

export const DeleteFleetSuccessItemSchema = t.Object(
  {
    CurrentFleetState: t.Optional(t.Intersect([FleetStateCodeSchema, t.Unknown()])),
    PreviousFleetState: t.Optional(t.Intersect([FleetStateCodeSchema, t.Unknown()])),
    FleetId: t.Optional(t.Intersect([FleetIdSchema, t.Unknown()])),
  },
  { description: 'Describes an EC2 Fleet that was successfully deleted.' },
)

export const DeleteFleetSuccessSetSchema = t.Array(
  t.Intersect([DeleteFleetSuccessItemSchema, t.Unknown()]),
)

export const DeleteFleetErrorCodeSchema = t.UnionEnum(
  ['fleetIdDoesNotExist', 'fleetIdMalformed', 'fleetNotInDeletableState', 'unexpectedError'],
  { default: undefined },
)

export const DeleteFleetErrorSchema = t.Object(
  {
    Code: t.Optional(t.Intersect([DeleteFleetErrorCodeSchema, t.Unknown()])),
    Message: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'Describes an EC2 Fleet error.' },
)

export const DeleteFleetErrorItemSchema = t.Object(
  {
    Error: t.Optional(t.Intersect([DeleteFleetErrorSchema, t.Unknown()])),
    FleetId: t.Optional(t.Intersect([FleetIdSchema, t.Unknown()])),
  },
  { description: 'Describes an EC2 Fleet that was not successfully deleted.' },
)

export const DeleteFleetErrorSetSchema = t.Array(
  t.Intersect([DeleteFleetErrorItemSchema, t.Unknown()]),
)

export const DeleteFleetsResultSchema = t.Object({
  SuccessfulFleetDeletions: t.Optional(t.Intersect([DeleteFleetSuccessSetSchema, t.Unknown()])),
  UnsuccessfulFleetDeletions: t.Optional(t.Intersect([DeleteFleetErrorSetSchema, t.Unknown()])),
})

export const DeleteFlowLogsResultSchema = t.Object({
  Unsuccessful: t.Optional(t.Intersect([UnsuccessfulItemSetSchema, t.Unknown()])),
})

export const VpcFlowLogIdSchema = t.String()

export const DeleteFpgaImageResultSchema = t.Object({
  Return: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
})

export const InstanceEventWindowStateChangeSchema = t.Object(
  {
    InstanceEventWindowId: t.Optional(t.Intersect([InstanceEventWindowIdSchema, t.Unknown()])),
    State: t.Optional(t.Intersect([InstanceEventWindowStateSchema, t.Unknown()])),
  },
  { description: 'The state of the event window.' },
)

export const DeleteInstanceEventWindowResultSchema = t.Object({
  InstanceEventWindowState: t.Optional(
    t.Intersect([InstanceEventWindowStateChangeSchema, t.Unknown()]),
  ),
})

export const DeleteIpamResultSchema = t.Object({
  Ipam: t.Optional(t.Intersect([IpamSchema, t.Unknown()])),
})

export const DeleteIpamPoolResultSchema = t.Object({
  IpamPool: t.Optional(t.Intersect([IpamPoolSchema, t.Unknown()])),
})

export const DeleteIpamResourceDiscoveryResultSchema = t.Object({
  IpamResourceDiscovery: t.Optional(t.Intersect([IpamResourceDiscoverySchema, t.Unknown()])),
})

export const DeleteIpamScopeResultSchema = t.Object({
  IpamScope: t.Optional(t.Intersect([IpamScopeSchema, t.Unknown()])),
})

export const DeleteLaunchTemplateResultSchema = t.Object(
  { LaunchTemplate: t.Optional(t.Intersect([LaunchTemplateSchema, t.Unknown()])) },
  {
    example: {
      LaunchTemplate: {
        CreateTime: '2017-11-23T16:46:25.000Z',
        CreatedBy: 'arn:aws:iam::123456789012:root',
        DefaultVersionNumber: 2,
        LatestVersionNumber: 2,
        LaunchTemplateId: 'lt-0abcd290751193123',
        LaunchTemplateName: 'my-template',
      },
    },
  },
)

export const DeleteLaunchTemplateVersionsResponseSuccessItemSchema = t.Object(
  {
    LaunchTemplateId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    LaunchTemplateName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    VersionNumber: t.Optional(t.Intersect([LongSchema, t.Unknown()])),
  },
  { description: 'Describes a launch template version that was successfully deleted.' },
)

export const DeleteLaunchTemplateVersionsResponseSuccessSetSchema = t.Array(
  t.Intersect([DeleteLaunchTemplateVersionsResponseSuccessItemSchema, t.Unknown()]),
)

export const LaunchTemplateErrorCodeSchema = t.UnionEnum(
  [
    'launchTemplateIdDoesNotExist',
    'launchTemplateIdMalformed',
    'launchTemplateNameDoesNotExist',
    'launchTemplateNameMalformed',
    'launchTemplateVersionDoesNotExist',
    'unexpectedError',
  ],
  { default: undefined },
)

export const ResponseErrorSchema = t.Object(
  {
    Code: t.Optional(t.Intersect([LaunchTemplateErrorCodeSchema, t.Unknown()])),
    Message: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  {
    description:
      "Describes the error that's returned when you cannot delete a launch template version.",
  },
)

export const DeleteLaunchTemplateVersionsResponseErrorItemSchema = t.Object(
  {
    LaunchTemplateId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    LaunchTemplateName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    VersionNumber: t.Optional(t.Intersect([LongSchema, t.Unknown()])),
    ResponseError: t.Optional(t.Intersect([ResponseErrorSchema, t.Unknown()])),
  },
  { description: 'Describes a launch template version that could not be deleted.' },
)

export const DeleteLaunchTemplateVersionsResponseErrorSetSchema = t.Array(
  t.Intersect([DeleteLaunchTemplateVersionsResponseErrorItemSchema, t.Unknown()]),
)

export const DeleteLaunchTemplateVersionsResultSchema = t.Object(
  {
    SuccessfullyDeletedLaunchTemplateVersions: t.Optional(
      t.Intersect([DeleteLaunchTemplateVersionsResponseSuccessSetSchema, t.Unknown()]),
    ),
    UnsuccessfullyDeletedLaunchTemplateVersions: t.Optional(
      t.Intersect([DeleteLaunchTemplateVersionsResponseErrorSetSchema, t.Unknown()]),
    ),
  },
  {
    example: {
      SuccessfullyDeletedLaunchTemplateVersions: [
        {
          LaunchTemplateId: 'lt-0abcd290751193123',
          LaunchTemplateName: 'my-template',
          VersionNumber: 1,
        },
      ],
      UnsuccessfullyDeletedLaunchTemplateVersions: [],
    },
  },
)

export const DeleteLocalGatewayRouteResultSchema = t.Object({
  Route: t.Optional(t.Intersect([LocalGatewayRouteSchema, t.Unknown()])),
})

export const DeleteLocalGatewayRouteTableResultSchema = t.Object({
  LocalGatewayRouteTable: t.Optional(t.Intersect([LocalGatewayRouteTableSchema, t.Unknown()])),
})

export const DeleteLocalGatewayRouteTableVirtualInterfaceGroupAssociationResultSchema = t.Object({
  LocalGatewayRouteTableVirtualInterfaceGroupAssociation: t.Optional(
    t.Intersect([LocalGatewayRouteTableVirtualInterfaceGroupAssociationSchema, t.Unknown()]),
  ),
})

export const DeleteLocalGatewayRouteTableVpcAssociationResultSchema = t.Object({
  LocalGatewayRouteTableVpcAssociation: t.Optional(
    t.Intersect([LocalGatewayRouteTableVpcAssociationSchema, t.Unknown()]),
  ),
})

export const DeleteManagedPrefixListResultSchema = t.Object({
  PrefixList: t.Optional(t.Intersect([ManagedPrefixListSchema, t.Unknown()])),
})

export const DeleteNatGatewayResultSchema = t.Object(
  { NatGatewayId: t.Optional(t.Intersect([StringSchema, t.Unknown()])) },
  { example: { NatGatewayId: 'nat-04ae55e711cec5680' } },
)

export const DeleteNetworkInsightsAccessScopeResultSchema = t.Object({
  NetworkInsightsAccessScopeId: t.Optional(
    t.Intersect([NetworkInsightsAccessScopeIdSchema, t.Unknown()]),
  ),
})

export const NetworkInsightsAccessScopeAnalysisIdSchema = t.String()

export const DeleteNetworkInsightsAccessScopeAnalysisResultSchema = t.Object({
  NetworkInsightsAccessScopeAnalysisId: t.Optional(
    t.Intersect([NetworkInsightsAccessScopeAnalysisIdSchema, t.Unknown()]),
  ),
})

export const NetworkInsightsAnalysisIdSchema = t.String()

export const DeleteNetworkInsightsAnalysisResultSchema = t.Object({
  NetworkInsightsAnalysisId: t.Optional(
    t.Intersect([NetworkInsightsAnalysisIdSchema, t.Unknown()]),
  ),
})

export const DeleteNetworkInsightsPathResultSchema = t.Object({
  NetworkInsightsPathId: t.Optional(t.Intersect([NetworkInsightsPathIdSchema, t.Unknown()])),
})

export const DeleteNetworkInterfacePermissionResultSchema = t.Object(
  { Return: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])) },
  { description: 'Contains the output for DeleteNetworkInterfacePermission.' },
)

export const DeletePublicIpv4PoolResultSchema = t.Object({
  ReturnValue: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
})

export const SuccessfulQueuedPurchaseDeletionSchema = t.Object(
  { ReservedInstancesId: t.Optional(t.Intersect([StringSchema, t.Unknown()])) },
  { description: 'Describes a Reserved Instance whose queued purchase was successfully deleted.' },
)

export const SuccessfulQueuedPurchaseDeletionSetSchema = t.Array(
  t.Intersect([SuccessfulQueuedPurchaseDeletionSchema, t.Unknown()]),
)

export const DeleteQueuedReservedInstancesErrorCodeSchema = t.UnionEnum(
  ['reserved-instances-id-invalid', 'reserved-instances-not-in-queued-state', 'unexpected-error'],
  { default: undefined },
)

export const DeleteQueuedReservedInstancesErrorSchema = t.Object(
  {
    Code: t.Optional(t.Intersect([DeleteQueuedReservedInstancesErrorCodeSchema, t.Unknown()])),
    Message: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  {
    description:
      'Describes the error for a Reserved Instance whose queued purchase could not be deleted.',
  },
)

export const FailedQueuedPurchaseDeletionSchema = t.Object(
  {
    Error: t.Optional(t.Intersect([DeleteQueuedReservedInstancesErrorSchema, t.Unknown()])),
    ReservedInstancesId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'Describes a Reserved Instance whose queued purchase was not deleted.' },
)

export const FailedQueuedPurchaseDeletionSetSchema = t.Array(
  t.Intersect([FailedQueuedPurchaseDeletionSchema, t.Unknown()]),
)

export const DeleteQueuedReservedInstancesResultSchema = t.Object({
  SuccessfulQueuedPurchaseDeletions: t.Optional(
    t.Intersect([SuccessfulQueuedPurchaseDeletionSetSchema, t.Unknown()]),
  ),
  FailedQueuedPurchaseDeletions: t.Optional(
    t.Intersect([FailedQueuedPurchaseDeletionSetSchema, t.Unknown()]),
  ),
})

export const DeleteSubnetCidrReservationResultSchema = t.Object({
  DeletedSubnetCidrReservation: t.Optional(t.Intersect([SubnetCidrReservationSchema, t.Unknown()])),
})

export const DeleteTrafficMirrorFilterResultSchema = t.Object({
  TrafficMirrorFilterId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const DeleteTrafficMirrorFilterRuleResultSchema = t.Object({
  TrafficMirrorFilterRuleId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const DeleteTrafficMirrorSessionResultSchema = t.Object({
  TrafficMirrorSessionId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const DeleteTrafficMirrorTargetResultSchema = t.Object({
  TrafficMirrorTargetId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const DeleteTransitGatewayResultSchema = t.Object({
  TransitGateway: t.Optional(t.Intersect([TransitGatewaySchema, t.Unknown()])),
})

export const DeleteTransitGatewayConnectResultSchema = t.Object({
  TransitGatewayConnect: t.Optional(t.Intersect([TransitGatewayConnectSchema, t.Unknown()])),
})

export const DeleteTransitGatewayConnectPeerResultSchema = t.Object({
  TransitGatewayConnectPeer: t.Optional(
    t.Intersect([TransitGatewayConnectPeerSchema, t.Unknown()]),
  ),
})

export const DeleteTransitGatewayMulticastDomainResultSchema = t.Object({
  TransitGatewayMulticastDomain: t.Optional(
    t.Intersect([TransitGatewayMulticastDomainSchema, t.Unknown()]),
  ),
})

export const DeleteTransitGatewayPeeringAttachmentResultSchema = t.Object({
  TransitGatewayPeeringAttachment: t.Optional(
    t.Intersect([TransitGatewayPeeringAttachmentSchema, t.Unknown()]),
  ),
})

export const DeleteTransitGatewayPolicyTableResultSchema = t.Object({
  TransitGatewayPolicyTable: t.Optional(
    t.Intersect([TransitGatewayPolicyTableSchema, t.Unknown()]),
  ),
})

export const DeleteTransitGatewayPrefixListReferenceResultSchema = t.Object({
  TransitGatewayPrefixListReference: t.Optional(
    t.Intersect([TransitGatewayPrefixListReferenceSchema, t.Unknown()]),
  ),
})

export const DeleteTransitGatewayRouteResultSchema = t.Object({
  Route: t.Optional(t.Intersect([TransitGatewayRouteSchema, t.Unknown()])),
})

export const DeleteTransitGatewayRouteTableResultSchema = t.Object({
  TransitGatewayRouteTable: t.Optional(t.Intersect([TransitGatewayRouteTableSchema, t.Unknown()])),
})

export const DeleteTransitGatewayRouteTableAnnouncementResultSchema = t.Object({
  TransitGatewayRouteTableAnnouncement: t.Optional(
    t.Intersect([TransitGatewayRouteTableAnnouncementSchema, t.Unknown()]),
  ),
})

export const DeleteTransitGatewayVpcAttachmentResultSchema = t.Object({
  TransitGatewayVpcAttachment: t.Optional(
    t.Intersect([TransitGatewayVpcAttachmentSchema, t.Unknown()]),
  ),
})

export const DeleteVerifiedAccessEndpointResultSchema = t.Object({
  VerifiedAccessEndpoint: t.Optional(t.Intersect([VerifiedAccessEndpointSchema, t.Unknown()])),
})

export const DeleteVerifiedAccessGroupResultSchema = t.Object({
  VerifiedAccessGroup: t.Optional(t.Intersect([VerifiedAccessGroupSchema, t.Unknown()])),
})

export const DeleteVerifiedAccessInstanceResultSchema = t.Object({
  VerifiedAccessInstance: t.Optional(t.Intersect([VerifiedAccessInstanceSchema, t.Unknown()])),
})

export const DeleteVerifiedAccessTrustProviderResultSchema = t.Object({
  VerifiedAccessTrustProvider: t.Optional(
    t.Intersect([VerifiedAccessTrustProviderSchema, t.Unknown()]),
  ),
})

export const DeleteVpcEndpointConnectionNotificationsResultSchema = t.Object({
  Unsuccessful: t.Optional(t.Intersect([UnsuccessfulItemSetSchema, t.Unknown()])),
})

export const ConnectionNotificationIdSchema = t.String()

export const DeleteVpcEndpointServiceConfigurationsResultSchema = t.Object({
  Unsuccessful: t.Optional(t.Intersect([UnsuccessfulItemSetSchema, t.Unknown()])),
})

export const VpcEndpointServiceIdSchema = t.String()

export const DeleteVpcEndpointsResultSchema = t.Object({
  Unsuccessful: t.Optional(t.Intersect([UnsuccessfulItemSetSchema, t.Unknown()])),
})

export const DeleteVpcPeeringConnectionResultSchema = t.Object({
  Return: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
})

export const DeprovisionByoipCidrResultSchema = t.Object({
  ByoipCidr: t.Optional(t.Intersect([ByoipCidrSchema, t.Unknown()])),
})

export const IpamPoolCidrStateSchema = t.UnionEnum(
  [
    'pending-provision',
    'provisioned',
    'failed-provision',
    'pending-deprovision',
    'deprovisioned',
    'failed-deprovision',
    'pending-import',
    'failed-import',
  ],
  { default: undefined },
)

export const IpamPoolCidrFailureCodeSchema = t.UnionEnum(['cidr-not-available', 'limit-exceeded'], {
  default: undefined,
})

export const IpamPoolCidrFailureReasonSchema = t.Object(
  {
    Code: t.Optional(t.Intersect([IpamPoolCidrFailureCodeSchema, t.Unknown()])),
    Message: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'Details related to why an IPAM pool CIDR failed to be provisioned.' },
)

export const IpamPoolCidrIdSchema = t.String()

export const IpamPoolCidrSchema = t.Object(
  {
    Cidr: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    State: t.Optional(t.Intersect([IpamPoolCidrStateSchema, t.Unknown()])),
    FailureReason: t.Optional(t.Intersect([IpamPoolCidrFailureReasonSchema, t.Unknown()])),
    IpamPoolCidrId: t.Optional(t.Intersect([IpamPoolCidrIdSchema, t.Unknown()])),
    NetmaskLength: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
  },
  { description: 'A CIDR provisioned to an IPAM pool.' },
)

export const DeprovisionIpamPoolCidrResultSchema = t.Object({
  IpamPoolCidr: t.Optional(t.Intersect([IpamPoolCidrSchema, t.Unknown()])),
})

export const DeprovisionedAddressSetSchema = t.Array(t.Intersect([StringSchema, t.Unknown()]))

export const DeprovisionPublicIpv4PoolCidrResultSchema = t.Object({
  PoolId: t.Optional(t.Intersect([Ipv4PoolEc2IdSchema, t.Unknown()])),
  DeprovisionedAddresses: t.Optional(t.Intersect([DeprovisionedAddressSetSchema, t.Unknown()])),
})

export const InstanceTagKeySetSchema = t.Array(t.Intersect([StringSchema, t.Unknown()]))

export const InstanceTagNotificationAttributeSchema = t.Object(
  {
    InstanceTagKeys: t.Optional(t.Intersect([InstanceTagKeySetSchema, t.Unknown()])),
    IncludeAllTagsOfInstance: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  { description: 'Describes the registered tag keys for the current Region.' },
)

export const DeregisterInstanceEventNotificationAttributesResultSchema = t.Object({
  InstanceTagAttribute: t.Optional(
    t.Intersect([InstanceTagNotificationAttributeSchema, t.Unknown()]),
  ),
})

export const TransitGatewayMulticastDeregisteredGroupMembersSchema = t.Object(
  {
    TransitGatewayMulticastDomainId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    DeregisteredNetworkInterfaceIds: t.Optional(t.Intersect([ValueStringListSchema, t.Unknown()])),
    GroupIpAddress: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'Describes the deregistered transit gateway multicast group members.' },
)

export const DeregisterTransitGatewayMulticastGroupMembersResultSchema = t.Object({
  DeregisteredMulticastGroupMembers: t.Optional(
    t.Intersect([TransitGatewayMulticastDeregisteredGroupMembersSchema, t.Unknown()]),
  ),
})

export const TransitGatewayMulticastDeregisteredGroupSourcesSchema = t.Object(
  {
    TransitGatewayMulticastDomainId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    DeregisteredNetworkInterfaceIds: t.Optional(t.Intersect([ValueStringListSchema, t.Unknown()])),
    GroupIpAddress: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'Describes the deregistered transit gateway multicast group sources.' },
)

export const DeregisterTransitGatewayMulticastGroupSourcesResultSchema = t.Object({
  DeregisteredMulticastGroupSources: t.Optional(
    t.Intersect([TransitGatewayMulticastDeregisteredGroupSourcesSchema, t.Unknown()]),
  ),
})

export const AccountAttributeValueSchema = t.Object(
  { AttributeValue: t.Optional(t.Intersect([StringSchema, t.Unknown()])) },
  { description: 'Describes a value of an account attribute.' },
)

export const AccountAttributeValueListSchema = t.Array(
  t.Intersect([AccountAttributeValueSchema, t.Unknown()]),
)

export const AccountAttributeSchema = t.Object(
  {
    AttributeName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    AttributeValues: t.Optional(t.Intersect([AccountAttributeValueListSchema, t.Unknown()])),
  },
  { description: 'Describes an account attribute.' },
)

export const AccountAttributeListSchema = t.Array(
  t.Intersect([AccountAttributeSchema, t.Unknown()]),
)

export const DescribeAccountAttributesResultSchema = t.Object(
  { AccountAttributes: t.Optional(t.Intersect([AccountAttributeListSchema, t.Unknown()])) },
  {
    example: {
      AccountAttributes: [
        {
          AttributeName: 'supported-platforms',
          AttributeValues: [{ AttributeValue: 'EC2' }, { AttributeValue: 'VPC' }],
        },
        {
          AttributeName: 'vpc-max-security-groups-per-interface',
          AttributeValues: [{ AttributeValue: '5' }],
        },
        { AttributeName: 'max-elastic-ips', AttributeValues: [{ AttributeValue: '5' }] },
        { AttributeName: 'max-instances', AttributeValues: [{ AttributeValue: '20' }] },
        { AttributeName: 'vpc-max-elastic-ips', AttributeValues: [{ AttributeValue: '5' }] },
        { AttributeName: 'default-vpc', AttributeValues: [{ AttributeValue: 'none' }] },
      ],
    },
  },
)

export const AccountAttributeNameSchema = t.UnionEnum(['supported-platforms', 'default-vpc'], {
  default: undefined,
})

export const AddressTransferListSchema = t.Array(t.Intersect([AddressTransferSchema, t.Unknown()]))

export const DescribeAddressTransfersResultSchema = t.Object({
  AddressTransfers: t.Optional(t.Intersect([AddressTransferListSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const AddressSchema = t.Object(
  {
    InstanceId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    PublicIp: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    AllocationId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    AssociationId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Domain: t.Optional(t.Intersect([DomainTypeSchema, t.Unknown()])),
    NetworkInterfaceId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    NetworkInterfaceOwnerId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    PrivateIpAddress: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
    PublicIpv4Pool: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    NetworkBorderGroup: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    CustomerOwnedIp: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    CustomerOwnedIpv4Pool: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    CarrierIp: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'Describes an Elastic IP address, or a carrier IP address.' },
)

export const AddressListSchema = t.Array(t.Intersect([AddressSchema, t.Unknown()]))

export const DescribeAddressesResultSchema = t.Object(
  { Addresses: t.Optional(t.Intersect([AddressListSchema, t.Unknown()])) },
  {
    example: {
      Addresses: [
        { Domain: 'standard', InstanceId: 'i-1234567890abcdef0', PublicIp: '198.51.100.0' },
      ],
    },
  },
)

export const FilterSchema = t.Object(
  {
    Name: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Values: t.Optional(t.Intersect([ValueStringListSchema, t.Unknown()])),
  },
  {
    description:
      '<p>A filter name and value pair that is used to return a more specific list of results from a describe operation. Filters can be used to match a set of resources by specific criteria, such as tags, attributes, or IDs.</p> <p>If you specify multiple filters, the filters are joined with an <code>AND</code>, and the request returns only results that match all of the specified filters.</p>',
  },
)

export const PublicIpAddressSchema = t.String()

export const PtrUpdateStatusSchema = t.Object(
  {
    Value: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Status: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Reason: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'The status of an updated pointer (PTR) record for an Elastic IP address.' },
)

export const AddressAttributeSchema = t.Object(
  {
    PublicIp: t.Optional(t.Intersect([PublicIpAddressSchema, t.Unknown()])),
    AllocationId: t.Optional(t.Intersect([AllocationIdSchema, t.Unknown()])),
    PtrRecord: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    PtrRecordUpdate: t.Optional(t.Intersect([PtrUpdateStatusSchema, t.Unknown()])),
  },
  { description: 'The attributes associated with an Elastic IP address.' },
)

export const AddressSetSchema = t.Array(t.Intersect([AddressAttributeSchema, t.Unknown()]))

export const NextTokenSchema = t.String()

export const DescribeAddressesAttributeResultSchema = t.Object({
  Addresses: t.Optional(t.Intersect([AddressSetSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const IdFormatSchema = t.Object(
  {
    Deadline: t.Optional(t.Intersect([DateTimeSchema, t.Unknown()])),
    Resource: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    UseLongIds: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  { description: 'Describes the ID format for a resource.' },
)

export const IdFormatListSchema = t.Array(t.Intersect([IdFormatSchema, t.Unknown()]))

export const DescribeAggregateIdFormatResultSchema = t.Object({
  UseLongIdsAggregated: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  Statuses: t.Optional(t.Intersect([IdFormatListSchema, t.Unknown()])),
})

export const AvailabilityZoneStateSchema = t.UnionEnum(
  ['available', 'information', 'impaired', 'unavailable'],
  { default: undefined },
)

export const AvailabilityZoneOptInStatusSchema = t.UnionEnum(
  ['opt-in-not-required', 'opted-in', 'not-opted-in'],
  { default: undefined },
)

export const AvailabilityZoneMessageSchema = t.Object(
  { Message: t.Optional(t.Intersect([StringSchema, t.Unknown()])) },
  {
    description: 'Describes a message about an Availability Zone, Local Zone, or Wavelength Zone.',
  },
)

export const AvailabilityZoneMessageListSchema = t.Array(
  t.Intersect([AvailabilityZoneMessageSchema, t.Unknown()]),
)

export const AvailabilityZoneSchema = t.Object(
  {
    State: t.Optional(t.Intersect([AvailabilityZoneStateSchema, t.Unknown()])),
    OptInStatus: t.Optional(t.Intersect([AvailabilityZoneOptInStatusSchema, t.Unknown()])),
    Messages: t.Optional(t.Intersect([AvailabilityZoneMessageListSchema, t.Unknown()])),
    RegionName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ZoneName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ZoneId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    GroupName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    NetworkBorderGroup: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ZoneType: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ParentZoneName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ParentZoneId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'Describes Availability Zones, Local Zones, and Wavelength Zones.' },
)

export const AvailabilityZoneListSchema = t.Array(
  t.Intersect([AvailabilityZoneSchema, t.Unknown()]),
)

export const DescribeAvailabilityZonesResultSchema = t.Object(
  { AvailabilityZones: t.Optional(t.Intersect([AvailabilityZoneListSchema, t.Unknown()])) },
  {
    example: {
      AvailabilityZones: [
        { Messages: [], RegionName: 'us-east-1', State: 'available', ZoneName: 'us-east-1b' },
        { Messages: [], RegionName: 'us-east-1', State: 'available', ZoneName: 'us-east-1c' },
        { Messages: [], RegionName: 'us-east-1', State: 'available', ZoneName: 'us-east-1d' },
        { Messages: [], RegionName: 'us-east-1', State: 'available', ZoneName: 'us-east-1e' },
      ],
    },
  },
)

export const MetricTypeSchema = t.Literal('aggregate-latency')

export const StatisticTypeSchema = t.Literal('p50')

export const PeriodTypeSchema = t.UnionEnum(
  ['five-minutes', 'fifteen-minutes', 'one-hour', 'three-hours', 'one-day', 'one-week'],
  { default: undefined },
)

export const SubscriptionSchema = t.Object(
  {
    Source: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Destination: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Metric: t.Optional(t.Intersect([MetricTypeSchema, t.Unknown()])),
    Statistic: t.Optional(t.Intersect([StatisticTypeSchema, t.Unknown()])),
    Period: t.Optional(t.Intersect([PeriodTypeSchema, t.Unknown()])),
  },
  { description: 'Describes an Infrastructure Performance subscription.' },
)

export const SubscriptionListSchema = t.Array(t.Intersect([SubscriptionSchema, t.Unknown()]))

export const DescribeAwsNetworkPerformanceMetricSubscriptionsResultSchema = t.Object({
  NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  Subscriptions: t.Optional(t.Intersect([SubscriptionListSchema, t.Unknown()])),
})

export const BundleTaskListSchema = t.Array(t.Intersect([BundleTaskSchema, t.Unknown()]))

export const DescribeBundleTasksResultSchema = t.Object({
  BundleTasks: t.Optional(t.Intersect([BundleTaskListSchema, t.Unknown()])),
})

export const BundleIdSchema = t.String()

export const ByoipCidrSetSchema = t.Array(t.Intersect([ByoipCidrSchema, t.Unknown()]))

export const DescribeByoipCidrsResultSchema = t.Object({
  ByoipCidrs: t.Optional(t.Intersect([ByoipCidrSetSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const CapacityReservationFleetSchema = t.Object(
  {
    CapacityReservationFleetId: t.Optional(
      t.Intersect([CapacityReservationFleetIdSchema, t.Unknown()]),
    ),
    CapacityReservationFleetArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    State: t.Optional(t.Intersect([CapacityReservationFleetStateSchema, t.Unknown()])),
    TotalTargetCapacity: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    TotalFulfilledCapacity: t.Optional(t.Intersect([DoubleSchema, t.Unknown()])),
    Tenancy: t.Optional(t.Intersect([FleetCapacityReservationTenancySchema, t.Unknown()])),
    EndDate: t.Optional(t.Intersect([MillisecondDateTimeSchema, t.Unknown()])),
    CreateTime: t.Optional(t.Intersect([MillisecondDateTimeSchema, t.Unknown()])),
    InstanceMatchCriteria: t.Optional(t.Intersect([FleetInstanceMatchCriteriaSchema, t.Unknown()])),
    AllocationStrategy: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    InstanceTypeSpecifications: t.Optional(
      t.Intersect([FleetCapacityReservationSetSchema, t.Unknown()]),
    ),
    Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
  },
  { description: 'Information about a Capacity Reservation Fleet.' },
)

export const CapacityReservationFleetSetSchema = t.Array(
  t.Intersect([CapacityReservationFleetSchema, t.Unknown()]),
)

export const DescribeCapacityReservationFleetsResultSchema = t.Object({
  CapacityReservationFleets: t.Optional(
    t.Intersect([CapacityReservationFleetSetSchema, t.Unknown()]),
  ),
  NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const CapacityReservationSetSchema = t.Array(
  t.Intersect([CapacityReservationSchema, t.Unknown()]),
)

export const DescribeCapacityReservationsResultSchema = t.Object({
  NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  CapacityReservations: t.Optional(t.Intersect([CapacityReservationSetSchema, t.Unknown()])),
})

export const CarrierGatewaySetSchema = t.Array(t.Intersect([CarrierGatewaySchema, t.Unknown()]))

export const DescribeCarrierGatewaysResultSchema = t.Object({
  CarrierGateways: t.Optional(t.Intersect([CarrierGatewaySetSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const ClassicLinkInstanceSchema = t.Object(
  {
    Groups: t.Optional(t.Intersect([GroupIdentifierListSchema, t.Unknown()])),
    InstanceId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
    VpcId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  {
    description:
      '<note> <p>We are retiring EC2-Classic. We recommend that you migrate from EC2-Classic to a VPC. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/vpc-migrate.html">Migrate from EC2-Classic to a VPC</a> in the <i>Amazon Elastic Compute Cloud User Guide</i>.</p> </note> <p>Describes a linked EC2-Classic instance.</p>',
  },
)

export const ClassicLinkInstanceListSchema = t.Array(
  t.Intersect([ClassicLinkInstanceSchema, t.Unknown()]),
)

export const DescribeClassicLinkInstancesResultSchema = t.Object({
  Instances: t.Optional(t.Intersect([ClassicLinkInstanceListSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const AuthorizationRuleSchema = t.Object(
  {
    ClientVpnEndpointId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Description: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    GroupId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    AccessAll: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    DestinationCidr: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Status: t.Optional(t.Intersect([ClientVpnAuthorizationRuleStatusSchema, t.Unknown()])),
  },
  { description: 'Information about an authorization rule.' },
)

export const AuthorizationRuleSetSchema = t.Array(
  t.Intersect([AuthorizationRuleSchema, t.Unknown()]),
)

export const DescribeClientVpnAuthorizationRulesResultSchema = t.Object({
  AuthorizationRules: t.Optional(t.Intersect([AuthorizationRuleSetSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const ClientVpnConnectionStatusCodeSchema = t.UnionEnum(
  ['active', 'failed-to-terminate', 'terminating', 'terminated'],
  { default: undefined },
)

export const ClientVpnConnectionStatusSchema = t.Object(
  {
    Code: t.Optional(t.Intersect([ClientVpnConnectionStatusCodeSchema, t.Unknown()])),
    Message: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'Describes the status of a client connection.' },
)

export const ClientVpnConnectionSchema = t.Object(
  {
    ClientVpnEndpointId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Timestamp: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ConnectionId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Username: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ConnectionEstablishedTime: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    IngressBytes: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    EgressBytes: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    IngressPackets: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    EgressPackets: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ClientIp: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    CommonName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Status: t.Optional(t.Intersect([ClientVpnConnectionStatusSchema, t.Unknown()])),
    ConnectionEndTime: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    PostureComplianceStatuses: t.Optional(t.Intersect([ValueStringListSchema, t.Unknown()])),
  },
  { description: 'Describes a client connection.' },
)

export const ClientVpnConnectionSetSchema = t.Array(
  t.Intersect([ClientVpnConnectionSchema, t.Unknown()]),
)

export const DescribeClientVpnConnectionsResultSchema = t.Object({
  Connections: t.Optional(t.Intersect([ClientVpnConnectionSetSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const VpnProtocolSchema = t.Literal('openvpn')

export const TransportProtocolSchema = t.UnionEnum(['tcp', 'udp'], { default: undefined })

export const AssociatedNetworkTypeSchema = t.Literal('vpc')

export const AssociatedTargetNetworkSchema = t.Object(
  {
    NetworkId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    NetworkType: t.Optional(t.Intersect([AssociatedNetworkTypeSchema, t.Unknown()])),
  },
  {
    description:
      'Describes a target network that is associated with a Client VPN endpoint. A target network is a subnet in a VPC.',
  },
)

export const AssociatedTargetNetworkSetSchema = t.Array(
  t.Intersect([AssociatedTargetNetworkSchema, t.Unknown()]),
)

export const DirectoryServiceAuthenticationSchema = t.Object(
  { DirectoryId: t.Optional(t.Intersect([StringSchema, t.Unknown()])) },
  { description: 'Describes an Active Directory.' },
)

export const CertificateAuthenticationSchema = t.Object(
  { ClientRootCertificateChain: t.Optional(t.Intersect([StringSchema, t.Unknown()])) },
  { description: 'Information about the client certificate used for authentication.' },
)

export const FederatedAuthenticationSchema = t.Object(
  {
    SamlProviderArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    SelfServiceSamlProviderArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'Describes the IAM SAML identity providers used for federated authentication.' },
)

export const ClientVpnAuthenticationSchema = t.Object(
  {
    Type: t.Optional(t.Intersect([ClientVpnAuthenticationTypeSchema, t.Unknown()])),
    ActiveDirectory: t.Optional(t.Intersect([DirectoryServiceAuthenticationSchema, t.Unknown()])),
    MutualAuthentication: t.Optional(t.Intersect([CertificateAuthenticationSchema, t.Unknown()])),
    FederatedAuthentication: t.Optional(t.Intersect([FederatedAuthenticationSchema, t.Unknown()])),
  },
  {
    description:
      'Describes the authentication methods used by a Client VPN endpoint. For more information, see <a href="https://docs.aws.amazon.com/vpn/latest/clientvpn-admin/client-authentication.html">Authentication</a> in the <i>Client VPN Administrator Guide</i>.',
  },
)

export const ClientVpnAuthenticationListSchema = t.Array(
  t.Intersect([ClientVpnAuthenticationSchema, t.Unknown()]),
)

export const ConnectionLogResponseOptionsSchema = t.Object(
  {
    Enabled: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    CloudwatchLogGroup: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    CloudwatchLogStream: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  {
    description:
      'Information about the client connection logging options for a Client VPN endpoint.',
  },
)

export const ClientVpnEndpointAttributeStatusCodeSchema = t.UnionEnum(['applying', 'applied'], {
  default: undefined,
})

export const ClientVpnEndpointAttributeStatusSchema = t.Object(
  {
    Code: t.Optional(t.Intersect([ClientVpnEndpointAttributeStatusCodeSchema, t.Unknown()])),
    Message: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'Describes the status of the Client VPN endpoint attribute.' },
)

export const ClientConnectResponseOptionsSchema = t.Object(
  {
    Enabled: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    LambdaFunctionArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Status: t.Optional(t.Intersect([ClientVpnEndpointAttributeStatusSchema, t.Unknown()])),
  },
  { description: 'The options for managing connection authorization for new client connections.' },
)

export const ClientLoginBannerResponseOptionsSchema = t.Object(
  {
    Enabled: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    BannerText: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  {
    description:
      'Current state of options for customizable text banner that will be displayed on Amazon Web Services provided clients when a VPN session is established.',
  },
)

export const ClientVpnEndpointSchema = t.Object(
  {
    ClientVpnEndpointId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Description: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Status: t.Optional(t.Intersect([ClientVpnEndpointStatusSchema, t.Unknown()])),
    CreationTime: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    DeletionTime: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    DnsName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ClientCidrBlock: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    DnsServers: t.Optional(t.Intersect([ValueStringListSchema, t.Unknown()])),
    SplitTunnel: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    VpnProtocol: t.Optional(t.Intersect([VpnProtocolSchema, t.Unknown()])),
    TransportProtocol: t.Optional(t.Intersect([TransportProtocolSchema, t.Unknown()])),
    VpnPort: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    AssociatedTargetNetworks: t.Optional(
      t.Intersect([AssociatedTargetNetworkSetSchema, t.Unknown()]),
    ),
    ServerCertificateArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    AuthenticationOptions: t.Optional(
      t.Intersect([ClientVpnAuthenticationListSchema, t.Unknown()]),
    ),
    ConnectionLogOptions: t.Optional(
      t.Intersect([ConnectionLogResponseOptionsSchema, t.Unknown()]),
    ),
    Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
    SecurityGroupIds: t.Optional(t.Intersect([ClientVpnSecurityGroupIdSetSchema, t.Unknown()])),
    VpcId: t.Optional(t.Intersect([VpcIdSchema, t.Unknown()])),
    SelfServicePortalUrl: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ClientConnectOptions: t.Optional(
      t.Intersect([ClientConnectResponseOptionsSchema, t.Unknown()]),
    ),
    SessionTimeoutHours: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    ClientLoginBannerOptions: t.Optional(
      t.Intersect([ClientLoginBannerResponseOptionsSchema, t.Unknown()]),
    ),
  },
  { description: 'Describes a Client VPN endpoint.' },
)

export const EndpointSetSchema = t.Array(t.Intersect([ClientVpnEndpointSchema, t.Unknown()]))

export const DescribeClientVpnEndpointsResultSchema = t.Object({
  ClientVpnEndpoints: t.Optional(t.Intersect([EndpointSetSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const ClientVpnEndpointIdSchema = t.String()

export const ClientVpnRouteSchema = t.Object(
  {
    ClientVpnEndpointId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    DestinationCidr: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    TargetSubnet: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Type: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Origin: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Status: t.Optional(t.Intersect([ClientVpnRouteStatusSchema, t.Unknown()])),
    Description: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'Information about a Client VPN endpoint route.' },
)

export const ClientVpnRouteSetSchema = t.Array(t.Intersect([ClientVpnRouteSchema, t.Unknown()]))

export const DescribeClientVpnRoutesResultSchema = t.Object({
  Routes: t.Optional(t.Intersect([ClientVpnRouteSetSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const TargetNetworkSchema = t.Object(
  {
    AssociationId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    VpcId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    TargetNetworkId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ClientVpnEndpointId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Status: t.Optional(t.Intersect([AssociationStatusSchema, t.Unknown()])),
    SecurityGroups: t.Optional(t.Intersect([ValueStringListSchema, t.Unknown()])),
  },
  { description: 'Describes a target network associated with a Client VPN endpoint.' },
)

export const TargetNetworkSetSchema = t.Array(t.Intersect([TargetNetworkSchema, t.Unknown()]))

export const DescribeClientVpnTargetNetworksResultSchema = t.Object({
  ClientVpnTargetNetworks: t.Optional(t.Intersect([TargetNetworkSetSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const CoipPoolSetSchema = t.Array(t.Intersect([CoipPoolSchema, t.Unknown()]))

export const DescribeCoipPoolsResultSchema = t.Object({
  CoipPools: t.Optional(t.Intersect([CoipPoolSetSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const DiskImageDescriptionSchema = t.Object(
  {
    Checksum: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Format: t.Optional(t.Intersect([DiskImageFormatSchema, t.Unknown()])),
    ImportManifestUrl: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Size: t.Optional(t.Intersect([LongSchema, t.Unknown()])),
  },
  { description: 'Describes a disk image.' },
)

export const DiskImageVolumeDescriptionSchema = t.Object(
  {
    Id: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Size: t.Optional(t.Intersect([LongSchema, t.Unknown()])),
  },
  { description: 'Describes a disk image volume.' },
)

export const ImportInstanceVolumeDetailItemSchema = t.Object(
  {
    AvailabilityZone: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    BytesConverted: t.Optional(t.Intersect([LongSchema, t.Unknown()])),
    Description: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Image: t.Optional(t.Intersect([DiskImageDescriptionSchema, t.Unknown()])),
    Status: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    StatusMessage: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Volume: t.Optional(t.Intersect([DiskImageVolumeDescriptionSchema, t.Unknown()])),
  },
  { description: 'Describes an import volume task.' },
)

export const ImportInstanceVolumeDetailSetSchema = t.Array(
  t.Intersect([ImportInstanceVolumeDetailItemSchema, t.Unknown()]),
)

export const ImportInstanceTaskDetailsSchema = t.Object(
  {
    Description: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    InstanceId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Platform: t.Optional(t.Intersect([PlatformValuesSchema, t.Unknown()])),
    Volumes: t.Optional(t.Intersect([ImportInstanceVolumeDetailSetSchema, t.Unknown()])),
  },
  { description: 'Describes an import instance task.' },
)

export const ImportVolumeTaskDetailsSchema = t.Object(
  {
    AvailabilityZone: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    BytesConverted: t.Optional(t.Intersect([LongSchema, t.Unknown()])),
    Description: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Image: t.Optional(t.Intersect([DiskImageDescriptionSchema, t.Unknown()])),
    Volume: t.Optional(t.Intersect([DiskImageVolumeDescriptionSchema, t.Unknown()])),
  },
  { description: 'Describes an import volume task.' },
)

export const ConversionTaskStateSchema = t.UnionEnum(
  ['active', 'cancelling', 'cancelled', 'completed'],
  { default: undefined },
)

export const ConversionTaskSchema = t.Object(
  {
    ConversionTaskId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ExpirationTime: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ImportInstance: t.Optional(t.Intersect([ImportInstanceTaskDetailsSchema, t.Unknown()])),
    ImportVolume: t.Optional(t.Intersect([ImportVolumeTaskDetailsSchema, t.Unknown()])),
    State: t.Optional(t.Intersect([ConversionTaskStateSchema, t.Unknown()])),
    StatusMessage: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
  },
  { description: 'Describes a conversion task.' },
)

export const DescribeConversionTaskListSchema = t.Array(
  t.Intersect([ConversionTaskSchema, t.Unknown()]),
)

export const DescribeConversionTasksResultSchema = t.Object({
  ConversionTasks: t.Optional(t.Intersect([DescribeConversionTaskListSchema, t.Unknown()])),
})

export const ConversionTaskIdSchema = t.String()

export const CustomerGatewayListSchema = t.Array(t.Intersect([CustomerGatewaySchema, t.Unknown()]))

export const DescribeCustomerGatewaysResultSchema = t.Object(
  { CustomerGateways: t.Optional(t.Intersect([CustomerGatewayListSchema, t.Unknown()])) },
  {
    example: {
      CustomerGateways: [
        {
          BgpAsn: '65534',
          CustomerGatewayId: 'cgw-0e11f167',
          IpAddress: '12.1.2.3',
          State: 'available',
          Type: 'ipsec.1',
        },
      ],
    },
    description: 'Contains the output of DescribeCustomerGateways.',
  },
)

export const CustomerGatewayIdSchema = t.String()

export const DhcpOptionsListSchema = t.Array(t.Intersect([DhcpOptionsSchema, t.Unknown()]))

export const DescribeDhcpOptionsResultSchema = t.Object(
  {
    DhcpOptions: t.Optional(t.Intersect([DhcpOptionsListSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  {
    example: {
      DhcpOptions: [
        {
          DhcpConfigurations: [
            { Key: 'domain-name-servers', Values: [{ Value: '10.2.5.2' }, { Value: '10.2.5.1' }] },
          ],
          DhcpOptionsId: 'dopt-d9070ebb',
        },
      ],
    },
  },
)

export const DhcpOptionsIdSchema = t.String()

export const EgressOnlyInternetGatewayListSchema = t.Array(
  t.Intersect([EgressOnlyInternetGatewaySchema, t.Unknown()]),
)

export const DescribeEgressOnlyInternetGatewaysResultSchema = t.Object({
  EgressOnlyInternetGateways: t.Optional(
    t.Intersect([EgressOnlyInternetGatewayListSchema, t.Unknown()]),
  ),
  NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const ElasticGpuStatusSchema = t.UnionEnum(['OK', 'IMPAIRED'], { default: undefined })

export const ElasticGpuHealthSchema = t.Object(
  { Status: t.Optional(t.Intersect([ElasticGpuStatusSchema, t.Unknown()])) },
  { description: 'Describes the status of an Elastic Graphics accelerator.' },
)

export const ElasticGpuStateSchema = t.Literal('ATTACHED')

export const ElasticGpusSchema = t.Object(
  {
    ElasticGpuId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    AvailabilityZone: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ElasticGpuType: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ElasticGpuHealth: t.Optional(t.Intersect([ElasticGpuHealthSchema, t.Unknown()])),
    ElasticGpuState: t.Optional(t.Intersect([ElasticGpuStateSchema, t.Unknown()])),
    InstanceId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
  },
  { description: 'Describes an Elastic Graphics accelerator.' },
)

export const ElasticGpuSetSchema = t.Array(t.Intersect([ElasticGpusSchema, t.Unknown()]))

export const DescribeElasticGpusResultSchema = t.Object({
  ElasticGpuSet: t.Optional(t.Intersect([ElasticGpuSetSchema, t.Unknown()])),
  MaxResults: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const ElasticGpuIdSchema = t.String()

export const ExportTaskS3LocationSchema = t.Object(
  {
    S3Bucket: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    S3Prefix: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'Describes the destination for an export image task.' },
)

export const ExportImageTaskSchema = t.Object(
  {
    Description: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ExportImageTaskId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ImageId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Progress: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    S3ExportLocation: t.Optional(t.Intersect([ExportTaskS3LocationSchema, t.Unknown()])),
    Status: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    StatusMessage: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
  },
  { description: 'Describes an export image task.' },
)

export const ExportImageTaskListSchema = t.Array(t.Intersect([ExportImageTaskSchema, t.Unknown()]))

export const DescribeExportImageTasksResultSchema = t.Object({
  ExportImageTasks: t.Optional(t.Intersect([ExportImageTaskListSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const ExportImageTaskIdSchema = t.String()

export const ExportTaskListSchema = t.Array(t.Intersect([ExportTaskSchema, t.Unknown()]))

export const DescribeExportTasksResultSchema = t.Object({
  ExportTasks: t.Optional(t.Intersect([ExportTaskListSchema, t.Unknown()])),
})

export const ExportTaskIdSchema = t.String()

export const FastLaunchResourceTypeSchema = t.Literal('snapshot')

export const FastLaunchSnapshotConfigurationResponseSchema = t.Object(
  { TargetResourceCount: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])) },
  {
    description:
      'Configuration settings for creating and managing pre-provisioned snapshots for a fast-launch enabled Windows AMI.',
  },
)

export const FastLaunchLaunchTemplateSpecificationResponseSchema = t.Object(
  {
    LaunchTemplateId: t.Optional(t.Intersect([LaunchTemplateIdSchema, t.Unknown()])),
    LaunchTemplateName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Version: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'Identifies the launch template to use for faster launching of the Windows AMI.' },
)

export const FastLaunchStateCodeSchema = t.UnionEnum(
  ['enabling', 'enabling-failed', 'enabled', 'enabled-failed', 'disabling', 'disabling-failed'],
  { default: undefined },
)

export const DescribeFastLaunchImagesSuccessItemSchema = t.Object(
  {
    ImageId: t.Optional(t.Intersect([ImageIdSchema, t.Unknown()])),
    ResourceType: t.Optional(t.Intersect([FastLaunchResourceTypeSchema, t.Unknown()])),
    SnapshotConfiguration: t.Optional(
      t.Intersect([FastLaunchSnapshotConfigurationResponseSchema, t.Unknown()]),
    ),
    LaunchTemplate: t.Optional(
      t.Intersect([FastLaunchLaunchTemplateSpecificationResponseSchema, t.Unknown()]),
    ),
    MaxParallelLaunches: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    OwnerId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    State: t.Optional(t.Intersect([FastLaunchStateCodeSchema, t.Unknown()])),
    StateTransitionReason: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    StateTransitionTime: t.Optional(t.Intersect([MillisecondDateTimeSchema, t.Unknown()])),
  },
  {
    description:
      'Describe details about a fast-launch enabled Windows image that meets the requested criteria. Criteria are defined by the <code>DescribeFastLaunchImages</code> action filters.',
  },
)

export const DescribeFastLaunchImagesSuccessSetSchema = t.Array(
  t.Intersect([DescribeFastLaunchImagesSuccessItemSchema, t.Unknown()]),
)

export const DescribeFastLaunchImagesResultSchema = t.Object({
  FastLaunchImages: t.Optional(
    t.Intersect([DescribeFastLaunchImagesSuccessSetSchema, t.Unknown()]),
  ),
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const FastSnapshotRestoreStateCodeSchema = t.UnionEnum(
  ['enabling', 'optimizing', 'enabled', 'disabling', 'disabled'],
  { default: undefined },
)

export const DescribeFastSnapshotRestoreSuccessItemSchema = t.Object(
  {
    SnapshotId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    AvailabilityZone: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    State: t.Optional(t.Intersect([FastSnapshotRestoreStateCodeSchema, t.Unknown()])),
    StateTransitionReason: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    OwnerId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    OwnerAlias: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    EnablingTime: t.Optional(t.Intersect([MillisecondDateTimeSchema, t.Unknown()])),
    OptimizingTime: t.Optional(t.Intersect([MillisecondDateTimeSchema, t.Unknown()])),
    EnabledTime: t.Optional(t.Intersect([MillisecondDateTimeSchema, t.Unknown()])),
    DisablingTime: t.Optional(t.Intersect([MillisecondDateTimeSchema, t.Unknown()])),
    DisabledTime: t.Optional(t.Intersect([MillisecondDateTimeSchema, t.Unknown()])),
  },
  { description: 'Describes fast snapshot restores for a snapshot.' },
)

export const DescribeFastSnapshotRestoreSuccessSetSchema = t.Array(
  t.Intersect([DescribeFastSnapshotRestoreSuccessItemSchema, t.Unknown()]),
)

export const DescribeFastSnapshotRestoresResultSchema = t.Object({
  FastSnapshotRestores: t.Optional(
    t.Intersect([DescribeFastSnapshotRestoreSuccessSetSchema, t.Unknown()]),
  ),
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const EventInformationSchema = t.Object(
  {
    EventDescription: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    EventSubType: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    InstanceId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'Describes an EC2 Fleet or Spot Fleet event.' },
)

export const FleetEventTypeSchema = t.UnionEnum(
  ['instance-change', 'fleet-change', 'service-error'],
  { default: undefined },
)

export const HistoryRecordEntrySchema = t.Object(
  {
    EventInformation: t.Optional(t.Intersect([EventInformationSchema, t.Unknown()])),
    EventType: t.Optional(t.Intersect([FleetEventTypeSchema, t.Unknown()])),
    Timestamp: t.Optional(t.Intersect([DateTimeSchema, t.Unknown()])),
  },
  { description: 'Describes an event in the history of an EC2 Fleet.' },
)

export const HistoryRecordSetSchema = t.Array(t.Intersect([HistoryRecordEntrySchema, t.Unknown()]))

export const DescribeFleetHistoryResultSchema = t.Object({
  HistoryRecords: t.Optional(t.Intersect([HistoryRecordSetSchema, t.Unknown()])),
  LastEvaluatedTime: t.Optional(t.Intersect([DateTimeSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  FleetId: t.Optional(t.Intersect([FleetIdSchema, t.Unknown()])),
  StartTime: t.Optional(t.Intersect([DateTimeSchema, t.Unknown()])),
})

export const InstanceHealthStatusSchema = t.UnionEnum(['healthy', 'unhealthy'], {
  default: undefined,
})

export const ActiveInstanceSchema = t.Object(
  {
    InstanceId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    InstanceType: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    SpotInstanceRequestId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    InstanceHealth: t.Optional(t.Intersect([InstanceHealthStatusSchema, t.Unknown()])),
  },
  { description: 'Describes a running instance in a Spot Fleet.' },
)

export const ActiveInstanceSetSchema = t.Array(t.Intersect([ActiveInstanceSchema, t.Unknown()]))

export const DescribeFleetInstancesResultSchema = t.Object({
  ActiveInstances: t.Optional(t.Intersect([ActiveInstanceSetSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  FleetId: t.Optional(t.Intersect([FleetIdSchema, t.Unknown()])),
})

export const FleetActivityStatusSchema = t.UnionEnum(
  ['error', 'pending_fulfillment', 'pending_termination', 'fulfilled'],
  { default: undefined },
)

export const FleetExcessCapacityTerminationPolicySchema = t.UnionEnum(
  ['no-termination', 'termination'],
  { default: undefined },
)

export const FleetLaunchTemplateOverridesListSchema = t.Array(
  t.Intersect([FleetLaunchTemplateOverridesSchema, t.Unknown()]),
)

export const FleetLaunchTemplateConfigSchema = t.Object(
  {
    LaunchTemplateSpecification: t.Optional(
      t.Intersect([FleetLaunchTemplateSpecificationSchema, t.Unknown()]),
    ),
    Overrides: t.Optional(t.Intersect([FleetLaunchTemplateOverridesListSchema, t.Unknown()])),
  },
  { description: 'Describes a launch template and overrides.' },
)

export const FleetLaunchTemplateConfigListSchema = t.Array(
  t.Intersect([FleetLaunchTemplateConfigSchema, t.Unknown()]),
)

export const TargetCapacitySpecificationSchema = t.Object(
  {
    TotalTargetCapacity: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    OnDemandTargetCapacity: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    SpotTargetCapacity: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    DefaultTargetCapacityType: t.Optional(
      t.Intersect([DefaultTargetCapacityTypeSchema, t.Unknown()]),
    ),
    TargetCapacityUnitType: t.Optional(t.Intersect([TargetCapacityUnitTypeSchema, t.Unknown()])),
  },
  {
    description:
      '<p>The number of units to request. You can choose to set the target capacity in terms of instances or a performance characteristic that is important to your application workload, such as vCPUs, memory, or I/O. If the request type is <code>maintain</code>, you can specify a target capacity of 0 and add capacity later.</p> <p>You can use the On-Demand Instance <code>MaxTotalPrice</code> parameter, the Spot Instance <code>MaxTotalPrice</code>, or both to ensure that your fleet cost does not exceed your budget. If you set a maximum price per hour for the On-Demand Instances and Spot Instances in your request, EC2 Fleet will launch instances until it reaches the maximum amount that you\'re willing to pay. When the maximum amount you\'re willing to pay is reached, the fleet stops launching instances even if it hasn’t met the target capacity. The <code>MaxTotalPrice</code> parameters are located in <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_OnDemandOptions.html">OnDemandOptions</a> and <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_SpotOptions">SpotOptions</a>.</p>',
  },
)

export const FleetTypeSchema = t.UnionEnum(['request', 'maintain', 'instant'], {
  default: undefined,
})

export const FleetSpotCapacityRebalanceSchema = t.Object(
  {
    ReplacementStrategy: t.Optional(t.Intersect([FleetReplacementStrategySchema, t.Unknown()])),
    TerminationDelay: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
  },
  {
    description:
      'The strategy to use when Amazon EC2 emits a signal that your Spot Instance is at an elevated risk of being interrupted.',
  },
)

export const FleetSpotMaintenanceStrategiesSchema = t.Object(
  { CapacityRebalance: t.Optional(t.Intersect([FleetSpotCapacityRebalanceSchema, t.Unknown()])) },
  {
    description:
      'The strategies for managing your Spot Instances that are at an elevated risk of being interrupted.',
  },
)

export const SpotOptionsSchema = t.Object(
  {
    AllocationStrategy: t.Optional(t.Intersect([SpotAllocationStrategySchema, t.Unknown()])),
    MaintenanceStrategies: t.Optional(
      t.Intersect([FleetSpotMaintenanceStrategiesSchema, t.Unknown()]),
    ),
    InstanceInterruptionBehavior: t.Optional(
      t.Intersect([SpotInstanceInterruptionBehaviorSchema, t.Unknown()]),
    ),
    InstancePoolsToUseCount: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    SingleInstanceType: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    SingleAvailabilityZone: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    MinTargetCapacity: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    MaxTotalPrice: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'Describes the configuration of Spot Instances in an EC2 Fleet.' },
)

export const CapacityReservationOptionsSchema = t.Object(
  {
    UsageStrategy: t.Optional(
      t.Intersect([FleetCapacityReservationUsageStrategySchema, t.Unknown()]),
    ),
  },
  {
    description:
      '<p>Describes the strategy for using unused Capacity Reservations for fulfilling On-Demand capacity.</p> <note> <p>This strategy can only be used if the EC2 Fleet is of type <code>instant</code>.</p> </note> <p>For more information about Capacity Reservations, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2-capacity-reservations.html">On-Demand Capacity Reservations</a> in the <i>Amazon EC2 User Guide</i>. For examples of using Capacity Reservations in an EC2 Fleet, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2-fleet-examples.html">EC2 Fleet example configurations</a> in the <i>Amazon EC2 User Guide</i>.</p>',
  },
)

export const OnDemandOptionsSchema = t.Object(
  {
    AllocationStrategy: t.Optional(
      t.Intersect([FleetOnDemandAllocationStrategySchema, t.Unknown()]),
    ),
    CapacityReservationOptions: t.Optional(
      t.Intersect([CapacityReservationOptionsSchema, t.Unknown()]),
    ),
    SingleInstanceType: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    SingleAvailabilityZone: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    MinTargetCapacity: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    MaxTotalPrice: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'Describes the configuration of On-Demand Instances in an EC2 Fleet.' },
)

export const DescribeFleetErrorSchema = t.Object(
  {
    LaunchTemplateAndOverrides: t.Optional(
      t.Intersect([LaunchTemplateAndOverridesResponseSchema, t.Unknown()]),
    ),
    Lifecycle: t.Optional(t.Intersect([InstanceLifecycleSchema, t.Unknown()])),
    ErrorCode: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ErrorMessage: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'Describes the instances that could not be launched by the fleet.' },
)

export const DescribeFleetsErrorSetSchema = t.Array(
  t.Intersect([DescribeFleetErrorSchema, t.Unknown()]),
)

export const DescribeFleetsInstancesSchema = t.Object(
  {
    LaunchTemplateAndOverrides: t.Optional(
      t.Intersect([LaunchTemplateAndOverridesResponseSchema, t.Unknown()]),
    ),
    Lifecycle: t.Optional(t.Intersect([InstanceLifecycleSchema, t.Unknown()])),
    InstanceIds: t.Optional(t.Intersect([InstanceIdsSetSchema, t.Unknown()])),
    InstanceType: t.Optional(t.Intersect([InstanceTypeSchema, t.Unknown()])),
    Platform: t.Optional(t.Intersect([PlatformValuesSchema, t.Unknown()])),
  },
  { description: 'Describes the instances that were launched by the fleet.' },
)

export const DescribeFleetsInstancesSetSchema = t.Array(
  t.Intersect([DescribeFleetsInstancesSchema, t.Unknown()]),
)

export const FleetDataSchema = t.Object(
  {
    ActivityStatus: t.Optional(t.Intersect([FleetActivityStatusSchema, t.Unknown()])),
    CreateTime: t.Optional(t.Intersect([DateTimeSchema, t.Unknown()])),
    FleetId: t.Optional(t.Intersect([FleetIdSchema, t.Unknown()])),
    FleetState: t.Optional(t.Intersect([FleetStateCodeSchema, t.Unknown()])),
    ClientToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ExcessCapacityTerminationPolicy: t.Optional(
      t.Intersect([FleetExcessCapacityTerminationPolicySchema, t.Unknown()]),
    ),
    FulfilledCapacity: t.Optional(t.Intersect([DoubleSchema, t.Unknown()])),
    FulfilledOnDemandCapacity: t.Optional(t.Intersect([DoubleSchema, t.Unknown()])),
    LaunchTemplateConfigs: t.Optional(
      t.Intersect([FleetLaunchTemplateConfigListSchema, t.Unknown()]),
    ),
    TargetCapacitySpecification: t.Optional(
      t.Intersect([TargetCapacitySpecificationSchema, t.Unknown()]),
    ),
    TerminateInstancesWithExpiration: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    Type: t.Optional(t.Intersect([FleetTypeSchema, t.Unknown()])),
    ValidFrom: t.Optional(t.Intersect([DateTimeSchema, t.Unknown()])),
    ValidUntil: t.Optional(t.Intersect([DateTimeSchema, t.Unknown()])),
    ReplaceUnhealthyInstances: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    SpotOptions: t.Optional(t.Intersect([SpotOptionsSchema, t.Unknown()])),
    OnDemandOptions: t.Optional(t.Intersect([OnDemandOptionsSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
    Errors: t.Optional(t.Intersect([DescribeFleetsErrorSetSchema, t.Unknown()])),
    Instances: t.Optional(t.Intersect([DescribeFleetsInstancesSetSchema, t.Unknown()])),
    Context: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'Describes an EC2 Fleet.' },
)

export const FleetSetSchema = t.Array(t.Intersect([FleetDataSchema, t.Unknown()]))

export const DescribeFleetsResultSchema = t.Object({
  NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  Fleets: t.Optional(t.Intersect([FleetSetSchema, t.Unknown()])),
})

export const TrafficTypeSchema = t.UnionEnum(['ACCEPT', 'REJECT', 'ALL'], { default: undefined })

export const LogDestinationTypeSchema = t.UnionEnum(
  ['cloud-watch-logs', 's3', 'kinesis-data-firehose'],
  { default: undefined },
)

export const DestinationOptionsResponseSchema = t.Object(
  {
    FileFormat: t.Optional(t.Intersect([DestinationFileFormatSchema, t.Unknown()])),
    HiveCompatiblePartitions: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    PerHourPartition: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  { description: 'Describes the destination options for a flow log.' },
)

export const FlowLogSchema = t.Object(
  {
    CreationTime: t.Optional(t.Intersect([MillisecondDateTimeSchema, t.Unknown()])),
    DeliverLogsErrorMessage: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    DeliverLogsPermissionArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    DeliverCrossAccountRole: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    DeliverLogsStatus: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    FlowLogId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    FlowLogStatus: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    LogGroupName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ResourceId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    TrafficType: t.Optional(t.Intersect([TrafficTypeSchema, t.Unknown()])),
    LogDestinationType: t.Optional(t.Intersect([LogDestinationTypeSchema, t.Unknown()])),
    LogDestination: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    LogFormat: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
    MaxAggregationInterval: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    DestinationOptions: t.Optional(t.Intersect([DestinationOptionsResponseSchema, t.Unknown()])),
  },
  { description: 'Describes a flow log.' },
)

export const FlowLogSetSchema = t.Array(t.Intersect([FlowLogSchema, t.Unknown()]))

export const DescribeFlowLogsResultSchema = t.Object({
  FlowLogs: t.Optional(t.Intersect([FlowLogSetSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const PermissionGroupSchema = t.Literal('all')

export const LoadPermissionSchema = t.Object(
  {
    UserId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Group: t.Optional(t.Intersect([PermissionGroupSchema, t.Unknown()])),
  },
  { description: 'Describes a load permission.' },
)

export const LoadPermissionListSchema = t.Array(t.Intersect([LoadPermissionSchema, t.Unknown()]))

export const ProductCodeValuesSchema = t.UnionEnum(['devpay', 'marketplace'], {
  default: undefined,
})

export const ProductCodeSchema = t.Object(
  {
    ProductCodeId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ProductCodeType: t.Optional(t.Intersect([ProductCodeValuesSchema, t.Unknown()])),
  },
  { description: 'Describes a product code.' },
)

export const ProductCodeListSchema = t.Array(t.Intersect([ProductCodeSchema, t.Unknown()]))

export const FpgaImageAttributeSchema = t.Object(
  {
    FpgaImageId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Name: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Description: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    LoadPermissions: t.Optional(t.Intersect([LoadPermissionListSchema, t.Unknown()])),
    ProductCodes: t.Optional(t.Intersect([ProductCodeListSchema, t.Unknown()])),
  },
  { description: 'Describes an Amazon FPGA image (AFI) attribute.' },
)

export const DescribeFpgaImageAttributeResultSchema = t.Object({
  FpgaImageAttribute: t.Optional(t.Intersect([FpgaImageAttributeSchema, t.Unknown()])),
})

export const PciIdSchema = t.Object(
  {
    DeviceId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    VendorId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    SubsystemId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    SubsystemVendorId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'Describes the data that identifies an Amazon FPGA image (AFI) on the PCI bus.' },
)

export const FpgaImageStateCodeSchema = t.UnionEnum(
  ['pending', 'failed', 'available', 'unavailable'],
  { default: undefined },
)

export const FpgaImageStateSchema = t.Object(
  {
    Code: t.Optional(t.Intersect([FpgaImageStateCodeSchema, t.Unknown()])),
    Message: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  {
    description:
      'Describes the state of the bitstream generation process for an Amazon FPGA image (AFI).',
  },
)

export const InstanceTypesListSchema = t.Array(t.Intersect([StringSchema, t.Unknown()]))

export const FpgaImageSchema = t.Object(
  {
    FpgaImageId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    FpgaImageGlobalId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Name: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Description: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ShellVersion: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    PciId: t.Optional(t.Intersect([PciIdSchema, t.Unknown()])),
    State: t.Optional(t.Intersect([FpgaImageStateSchema, t.Unknown()])),
    CreateTime: t.Optional(t.Intersect([DateTimeSchema, t.Unknown()])),
    UpdateTime: t.Optional(t.Intersect([DateTimeSchema, t.Unknown()])),
    OwnerId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    OwnerAlias: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ProductCodes: t.Optional(t.Intersect([ProductCodeListSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
    Public: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    DataRetentionSupport: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    InstanceTypes: t.Optional(t.Intersect([InstanceTypesListSchema, t.Unknown()])),
  },
  { description: 'Describes an Amazon FPGA image (AFI).' },
)

export const FpgaImageListSchema = t.Array(t.Intersect([FpgaImageSchema, t.Unknown()]))

export const DescribeFpgaImagesResultSchema = t.Object({
  FpgaImages: t.Optional(t.Intersect([FpgaImageListSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const FpgaImageIdSchema = t.String()

export const OfferingIdSchema = t.String()

export const PaymentOptionSchema = t.UnionEnum(['AllUpfront', 'PartialUpfront', 'NoUpfront'], {
  default: undefined,
})

export const HostOfferingSchema = t.Object(
  {
    CurrencyCode: t.Optional(t.Intersect([CurrencyCodeValuesSchema, t.Unknown()])),
    Duration: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    HourlyPrice: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    InstanceFamily: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    OfferingId: t.Optional(t.Intersect([OfferingIdSchema, t.Unknown()])),
    PaymentOption: t.Optional(t.Intersect([PaymentOptionSchema, t.Unknown()])),
    UpfrontPrice: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'Details about the Dedicated Host Reservation offering.' },
)

export const HostOfferingSetSchema = t.Array(t.Intersect([HostOfferingSchema, t.Unknown()]))

export const DescribeHostReservationOfferingsResultSchema = t.Object({
  NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  OfferingSet: t.Optional(t.Intersect([HostOfferingSetSchema, t.Unknown()])),
})

export const ResponseHostIdSetSchema = t.Array(t.Intersect([StringSchema, t.Unknown()]))

export const HostReservationIdSchema = t.String()

export const ReservationStateSchema = t.UnionEnum(
  ['payment-pending', 'payment-failed', 'active', 'retired'],
  { default: undefined },
)

export const HostReservationSchema = t.Object(
  {
    Count: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    CurrencyCode: t.Optional(t.Intersect([CurrencyCodeValuesSchema, t.Unknown()])),
    Duration: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    End: t.Optional(t.Intersect([DateTimeSchema, t.Unknown()])),
    HostIdSet: t.Optional(t.Intersect([ResponseHostIdSetSchema, t.Unknown()])),
    HostReservationId: t.Optional(t.Intersect([HostReservationIdSchema, t.Unknown()])),
    HourlyPrice: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    InstanceFamily: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    OfferingId: t.Optional(t.Intersect([OfferingIdSchema, t.Unknown()])),
    PaymentOption: t.Optional(t.Intersect([PaymentOptionSchema, t.Unknown()])),
    Start: t.Optional(t.Intersect([DateTimeSchema, t.Unknown()])),
    State: t.Optional(t.Intersect([ReservationStateSchema, t.Unknown()])),
    UpfrontPrice: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
  },
  { description: 'Details about the Dedicated Host Reservation and associated Dedicated Hosts.' },
)

export const HostReservationSetSchema = t.Array(t.Intersect([HostReservationSchema, t.Unknown()]))

export const DescribeHostReservationsResultSchema = t.Object({
  HostReservationSet: t.Optional(t.Intersect([HostReservationSetSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const AutoPlacementSchema = t.UnionEnum(['on', 'off'], { default: undefined })

export const InstanceCapacitySchema = t.Object(
  {
    AvailableCapacity: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    InstanceType: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    TotalCapacity: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
  },
  {
    description:
      'Information about the number of instances that can be launched onto the Dedicated Host.',
  },
)

export const AvailableInstanceCapacityListSchema = t.Array(
  t.Intersect([InstanceCapacitySchema, t.Unknown()]),
)

export const AvailableCapacitySchema = t.Object(
  {
    AvailableInstanceCapacity: t.Optional(
      t.Intersect([AvailableInstanceCapacityListSchema, t.Unknown()]),
    ),
    AvailableVCpus: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
  },
  {
    description:
      'The capacity information for instances that can be launched onto the Dedicated Host. ',
  },
)

export const HostPropertiesSchema = t.Object(
  {
    Cores: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    InstanceType: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    InstanceFamily: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Sockets: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    TotalVCpus: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
  },
  { description: 'Describes the properties of a Dedicated Host.' },
)

export const HostInstanceSchema = t.Object(
  {
    InstanceId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    InstanceType: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    OwnerId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'Describes an instance running on a Dedicated Host.' },
)

export const HostInstanceListSchema = t.Array(t.Intersect([HostInstanceSchema, t.Unknown()]))

export const AllocationStateSchema = t.UnionEnum(
  [
    'available',
    'under-assessment',
    'permanent-failure',
    'released',
    'released-permanent-failure',
    'pending',
  ],
  { default: undefined },
)

export const HostRecoverySchema = t.UnionEnum(['on', 'off'], { default: undefined })

export const AllowsMultipleInstanceTypesSchema = t.UnionEnum(['on', 'off'], { default: undefined })

export const HostMaintenanceSchema = t.UnionEnum(['on', 'off'], { default: undefined })

export const HostSchema = t.Object(
  {
    AutoPlacement: t.Optional(t.Intersect([AutoPlacementSchema, t.Unknown()])),
    AvailabilityZone: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    AvailableCapacity: t.Optional(t.Intersect([AvailableCapacitySchema, t.Unknown()])),
    ClientToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    HostId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    HostProperties: t.Optional(t.Intersect([HostPropertiesSchema, t.Unknown()])),
    HostReservationId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Instances: t.Optional(t.Intersect([HostInstanceListSchema, t.Unknown()])),
    State: t.Optional(t.Intersect([AllocationStateSchema, t.Unknown()])),
    AllocationTime: t.Optional(t.Intersect([DateTimeSchema, t.Unknown()])),
    ReleaseTime: t.Optional(t.Intersect([DateTimeSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
    HostRecovery: t.Optional(t.Intersect([HostRecoverySchema, t.Unknown()])),
    AllowsMultipleInstanceTypes: t.Optional(
      t.Intersect([AllowsMultipleInstanceTypesSchema, t.Unknown()]),
    ),
    OwnerId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    AvailabilityZoneId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    MemberOfServiceLinkedResourceGroup: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    OutpostArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    HostMaintenance: t.Optional(t.Intersect([HostMaintenanceSchema, t.Unknown()])),
  },
  { description: 'Describes the properties of the Dedicated Host.' },
)

export const HostListSchema = t.Array(t.Intersect([HostSchema, t.Unknown()]))

export const DescribeHostsResultSchema = t.Object({
  Hosts: t.Optional(t.Intersect([HostListSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const IamInstanceProfileAssociationSetSchema = t.Array(
  t.Intersect([IamInstanceProfileAssociationSchema, t.Unknown()]),
)

export const DescribeIamInstanceProfileAssociationsResultSchema = t.Object(
  {
    IamInstanceProfileAssociations: t.Optional(
      t.Intersect([IamInstanceProfileAssociationSetSchema, t.Unknown()]),
    ),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
  },
  {
    example: {
      IamInstanceProfileAssociations: [
        {
          AssociationId: 'iip-assoc-0db249b1f25fa24b8',
          IamInstanceProfile: {
            Arn: 'arn:aws:iam::123456789012:instance-profile/admin-role',
            Id: 'AIPAJVQN4F5WVLGCJDRGM',
          },
          InstanceId: 'i-09eb09efa73ec1dee',
          State: 'associated',
        },
      ],
    },
  },
)

export const IamInstanceProfileAssociationIdSchema = t.String()

export const DescribeIdFormatResultSchema = t.Object({
  Statuses: t.Optional(t.Intersect([IdFormatListSchema, t.Unknown()])),
})

export const DescribeIdentityIdFormatResultSchema = t.Object({
  Statuses: t.Optional(t.Intersect([IdFormatListSchema, t.Unknown()])),
})

export const BlockDeviceMappingListSchema = t.Array(
  t.Intersect([BlockDeviceMappingSchema, t.Unknown()]),
)

export const LaunchPermissionSchema = t.Object(
  {
    Group: t.Optional(t.Intersect([PermissionGroupSchema, t.Unknown()])),
    UserId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    OrganizationArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    OrganizationalUnitArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'Describes a launch permission.' },
)

export const LaunchPermissionListSchema = t.Array(
  t.Intersect([LaunchPermissionSchema, t.Unknown()]),
)

export const ImageAttributeSchema = t.Object(
  {
    BlockDeviceMappings: t.Optional(t.Intersect([BlockDeviceMappingListSchema, t.Unknown()])),
    ImageId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    LaunchPermissions: t.Optional(t.Intersect([LaunchPermissionListSchema, t.Unknown()])),
    ProductCodes: t.Optional(t.Intersect([ProductCodeListSchema, t.Unknown()])),
    Description: t.Optional(t.Intersect([AttributeValueSchema, t.Unknown()])),
    KernelId: t.Optional(t.Intersect([AttributeValueSchema, t.Unknown()])),
    RamdiskId: t.Optional(t.Intersect([AttributeValueSchema, t.Unknown()])),
    SriovNetSupport: t.Optional(t.Intersect([AttributeValueSchema, t.Unknown()])),
    BootMode: t.Optional(t.Intersect([AttributeValueSchema, t.Unknown()])),
    TpmSupport: t.Optional(t.Intersect([AttributeValueSchema, t.Unknown()])),
    UefiData: t.Optional(t.Intersect([AttributeValueSchema, t.Unknown()])),
    LastLaunchedTime: t.Optional(t.Intersect([AttributeValueSchema, t.Unknown()])),
    ImdsSupport: t.Optional(t.Intersect([AttributeValueSchema, t.Unknown()])),
  },
  {
    example: { ImageId: 'ami-5731123e', LaunchPermissions: [{ UserId: '123456789012' }] },
    description: 'Describes an image attribute.',
  },
)

export const ArchitectureValuesSchema = t.UnionEnum(
  ['i386', 'x86_64', 'arm64', 'x86_64_mac', 'arm64_mac'],
  { default: undefined },
)

export const ImageTypeValuesSchema = t.UnionEnum(['machine', 'kernel', 'ramdisk'], {
  default: undefined,
})

export const ImageStateSchema = t.UnionEnum(
  ['pending', 'available', 'invalid', 'deregistered', 'transient', 'failed', 'error'],
  { default: undefined },
)

export const HypervisorTypeSchema = t.UnionEnum(['ovm', 'xen'], { default: undefined })

export const DeviceTypeSchema = t.UnionEnum(['ebs', 'instance-store'], { default: undefined })

export const VirtualizationTypeSchema = t.UnionEnum(['hvm', 'paravirtual'], { default: undefined })

export const BootModeValuesSchema = t.UnionEnum(['legacy-bios', 'uefi', 'uefi-preferred'], {
  default: undefined,
})

export const TpmSupportValuesSchema = t.Literal('v2.0')

export const ImdsSupportValuesSchema = t.Literal('v2.0')

export const ImageSchema = t.Object(
  {
    Architecture: t.Optional(t.Intersect([ArchitectureValuesSchema, t.Unknown()])),
    CreationDate: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ImageId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ImageLocation: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ImageType: t.Optional(t.Intersect([ImageTypeValuesSchema, t.Unknown()])),
    Public: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    KernelId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    OwnerId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Platform: t.Optional(t.Intersect([PlatformValuesSchema, t.Unknown()])),
    PlatformDetails: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    UsageOperation: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ProductCodes: t.Optional(t.Intersect([ProductCodeListSchema, t.Unknown()])),
    RamdiskId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    State: t.Optional(t.Intersect([ImageStateSchema, t.Unknown()])),
    BlockDeviceMappings: t.Optional(t.Intersect([BlockDeviceMappingListSchema, t.Unknown()])),
    Description: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    EnaSupport: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    Hypervisor: t.Optional(t.Intersect([HypervisorTypeSchema, t.Unknown()])),
    ImageOwnerAlias: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Name: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    RootDeviceName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    RootDeviceType: t.Optional(t.Intersect([DeviceTypeSchema, t.Unknown()])),
    SriovNetSupport: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    StateReason: t.Optional(t.Intersect([StateReasonSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
    VirtualizationType: t.Optional(t.Intersect([VirtualizationTypeSchema, t.Unknown()])),
    BootMode: t.Optional(t.Intersect([BootModeValuesSchema, t.Unknown()])),
    TpmSupport: t.Optional(t.Intersect([TpmSupportValuesSchema, t.Unknown()])),
    DeprecationTime: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ImdsSupport: t.Optional(t.Intersect([ImdsSupportValuesSchema, t.Unknown()])),
  },
  { description: 'Describes an image.' },
)

export const ImageListSchema = t.Array(t.Intersect([ImageSchema, t.Unknown()]))

export const DescribeImagesResultSchema = t.Object(
  {
    Images: t.Optional(t.Intersect([ImageListSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  {
    example: {
      Images: [
        {
          Architecture: 'x86_64',
          BlockDeviceMappings: [
            {
              DeviceName: '/dev/sda1',
              Ebs: {
                DeleteOnTermination: true,
                SnapshotId: 'snap-1234567890abcdef0',
                VolumeSize: 8,
                VolumeType: 'standard',
              },
            },
          ],
          Description: 'An AMI for my server',
          Hypervisor: 'xen',
          ImageId: 'ami-5731123e',
          ImageLocation: '123456789012/My server',
          ImageType: 'machine',
          KernelId: 'aki-88aa75e1',
          Name: 'My server',
          OwnerId: '123456789012',
          Public: false,
          RootDeviceName: '/dev/sda1',
          RootDeviceType: 'ebs',
          State: 'available',
          VirtualizationType: 'paravirtual',
        },
      ],
    },
  },
)

export const UserBucketDetailsSchema = t.Object(
  {
    S3Bucket: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    S3Key: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'Describes the Amazon S3 bucket for the disk image.' },
)

export const SnapshotDetailSchema = t.Object(
  {
    Description: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    DeviceName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    DiskImageSize: t.Optional(t.Intersect([DoubleSchema, t.Unknown()])),
    Format: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Progress: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    SnapshotId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Status: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    StatusMessage: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Url: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    UserBucket: t.Optional(t.Intersect([UserBucketDetailsSchema, t.Unknown()])),
  },
  { description: 'Describes the snapshot created from the imported disk.' },
)

export const SnapshotDetailListSchema = t.Array(t.Intersect([SnapshotDetailSchema, t.Unknown()]))

export const ImportImageLicenseConfigurationResponseSchema = t.Object(
  { LicenseConfigurationArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])) },
  { description: ' The response information for license configurations.' },
)

export const ImportImageLicenseSpecificationListResponseSchema = t.Array(
  t.Intersect([ImportImageLicenseConfigurationResponseSchema, t.Unknown()]),
)

export const ImportImageTaskSchema = t.Object(
  {
    Architecture: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Description: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Encrypted: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    Hypervisor: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ImageId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ImportTaskId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    KmsKeyId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    LicenseType: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Platform: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Progress: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    SnapshotDetails: t.Optional(t.Intersect([SnapshotDetailListSchema, t.Unknown()])),
    Status: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    StatusMessage: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
    LicenseSpecifications: t.Optional(
      t.Intersect([ImportImageLicenseSpecificationListResponseSchema, t.Unknown()]),
    ),
    UsageOperation: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    BootMode: t.Optional(t.Intersect([BootModeValuesSchema, t.Unknown()])),
  },
  { description: 'Describes an import image task.' },
)

export const ImportImageTaskListSchema = t.Array(t.Intersect([ImportImageTaskSchema, t.Unknown()]))

export const DescribeImportImageTasksResultSchema = t.Object({
  ImportImageTasks: t.Optional(t.Intersect([ImportImageTaskListSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const ImportImageTaskIdSchema = t.String()

export const SnapshotTaskDetailSchema = t.Object(
  {
    Description: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    DiskImageSize: t.Optional(t.Intersect([DoubleSchema, t.Unknown()])),
    Encrypted: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    Format: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    KmsKeyId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Progress: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    SnapshotId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Status: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    StatusMessage: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Url: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    UserBucket: t.Optional(t.Intersect([UserBucketDetailsSchema, t.Unknown()])),
  },
  { description: 'Details about the import snapshot task.' },
)

export const ImportSnapshotTaskSchema = t.Object(
  {
    Description: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ImportTaskId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    SnapshotTaskDetail: t.Optional(t.Intersect([SnapshotTaskDetailSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
  },
  { description: 'Describes an import snapshot task.' },
)

export const ImportSnapshotTaskListSchema = t.Array(
  t.Intersect([ImportSnapshotTaskSchema, t.Unknown()]),
)

export const DescribeImportSnapshotTasksResultSchema = t.Object({
  ImportSnapshotTasks: t.Optional(t.Intersect([ImportSnapshotTaskListSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const ImportSnapshotTaskIdSchema = t.String()

export const EbsInstanceBlockDeviceSchema = t.Object(
  {
    AttachTime: t.Optional(t.Intersect([DateTimeSchema, t.Unknown()])),
    DeleteOnTermination: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    Status: t.Optional(t.Intersect([AttachmentStatusSchema, t.Unknown()])),
    VolumeId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'Describes a parameter used to set up an EBS volume in a block device mapping.' },
)

export const InstanceBlockDeviceMappingSchema = t.Object(
  {
    DeviceName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Ebs: t.Optional(t.Intersect([EbsInstanceBlockDeviceSchema, t.Unknown()])),
  },
  { description: 'Describes a block device mapping.' },
)

export const InstanceBlockDeviceMappingListSchema = t.Array(
  t.Intersect([InstanceBlockDeviceMappingSchema, t.Unknown()]),
)

export const AttributeBooleanValueSchema = t.Object(
  { Value: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])) },
  { description: 'Describes a value for a resource attribute that is a Boolean value.' },
)

export const EnclaveOptionsSchema = t.Object(
  { Enabled: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])) },
  {
    description:
      'Indicates whether the instance is enabled for Amazon Web Services Nitro Enclaves.',
  },
)

export const InstanceAttributeSchema = t.Object(
  {
    Groups: t.Optional(t.Intersect([GroupIdentifierListSchema, t.Unknown()])),
    BlockDeviceMappings: t.Optional(
      t.Intersect([InstanceBlockDeviceMappingListSchema, t.Unknown()]),
    ),
    DisableApiTermination: t.Optional(t.Intersect([AttributeBooleanValueSchema, t.Unknown()])),
    EnaSupport: t.Optional(t.Intersect([AttributeBooleanValueSchema, t.Unknown()])),
    EnclaveOptions: t.Optional(t.Intersect([EnclaveOptionsSchema, t.Unknown()])),
    EbsOptimized: t.Optional(t.Intersect([AttributeBooleanValueSchema, t.Unknown()])),
    InstanceId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    InstanceInitiatedShutdownBehavior: t.Optional(t.Intersect([AttributeValueSchema, t.Unknown()])),
    InstanceType: t.Optional(t.Intersect([AttributeValueSchema, t.Unknown()])),
    KernelId: t.Optional(t.Intersect([AttributeValueSchema, t.Unknown()])),
    ProductCodes: t.Optional(t.Intersect([ProductCodeListSchema, t.Unknown()])),
    RamdiskId: t.Optional(t.Intersect([AttributeValueSchema, t.Unknown()])),
    RootDeviceName: t.Optional(t.Intersect([AttributeValueSchema, t.Unknown()])),
    SourceDestCheck: t.Optional(t.Intersect([AttributeBooleanValueSchema, t.Unknown()])),
    SriovNetSupport: t.Optional(t.Intersect([AttributeValueSchema, t.Unknown()])),
    UserData: t.Optional(t.Intersect([AttributeValueSchema, t.Unknown()])),
    DisableApiStop: t.Optional(t.Intersect([AttributeBooleanValueSchema, t.Unknown()])),
  },
  {
    example: {
      BlockDeviceMappings: [
        {
          DeviceName: '/dev/sda1',
          Ebs: {
            AttachTime: '2013-05-17T22:42:34.000Z',
            DeleteOnTermination: true,
            Status: 'attached',
            VolumeId: 'vol-049df61146c4d7901',
          },
        },
        {
          DeviceName: '/dev/sdf',
          Ebs: {
            AttachTime: '2013-09-10T23:07:00.000Z',
            DeleteOnTermination: false,
            Status: 'attached',
            VolumeId: 'vol-049df61146c4d7901',
          },
        },
      ],
      InstanceId: 'i-1234567890abcdef0',
    },
    description: 'Describes an instance attribute.',
  },
)

export const InstanceCreditSpecificationSchema = t.Object(
  {
    InstanceId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    CpuCredits: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  {
    description: 'Describes the credit option for CPU usage of a burstable performance instance. ',
  },
)

export const InstanceCreditSpecificationListSchema = t.Array(
  t.Intersect([InstanceCreditSpecificationSchema, t.Unknown()]),
)

export const DescribeInstanceCreditSpecificationsResultSchema = t.Object({
  InstanceCreditSpecifications: t.Optional(
    t.Intersect([InstanceCreditSpecificationListSchema, t.Unknown()]),
  ),
  NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const DescribeInstanceEventNotificationAttributesResultSchema = t.Object({
  InstanceTagAttribute: t.Optional(
    t.Intersect([InstanceTagNotificationAttributeSchema, t.Unknown()]),
  ),
})

export const InstanceEventWindowSetSchema = t.Array(
  t.Intersect([InstanceEventWindowSchema, t.Unknown()]),
)

export const DescribeInstanceEventWindowsResultSchema = t.Object({
  InstanceEventWindows: t.Optional(t.Intersect([InstanceEventWindowSetSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const InstanceEventIdSchema = t.String()

export const EventCodeSchema = t.UnionEnum(
  [
    'instance-reboot',
    'system-reboot',
    'system-maintenance',
    'instance-retirement',
    'instance-stop',
  ],
  { default: undefined },
)

export const InstanceStatusEventSchema = t.Object(
  {
    InstanceEventId: t.Optional(t.Intersect([InstanceEventIdSchema, t.Unknown()])),
    Code: t.Optional(t.Intersect([EventCodeSchema, t.Unknown()])),
    Description: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    NotAfter: t.Optional(t.Intersect([DateTimeSchema, t.Unknown()])),
    NotBefore: t.Optional(t.Intersect([DateTimeSchema, t.Unknown()])),
    NotBeforeDeadline: t.Optional(t.Intersect([DateTimeSchema, t.Unknown()])),
  },
  { description: 'Describes a scheduled event for an instance.' },
)

export const InstanceStatusEventListSchema = t.Array(
  t.Intersect([InstanceStatusEventSchema, t.Unknown()]),
)

export const InstanceStateNameSchema = t.UnionEnum(
  ['pending', 'running', 'shutting-down', 'terminated', 'stopping', 'stopped'],
  { default: undefined },
)

export const InstanceStateSchema = t.Object(
  {
    Code: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    Name: t.Optional(t.Intersect([InstanceStateNameSchema, t.Unknown()])),
  },
  { description: 'Describes the current state of an instance.' },
)

export const StatusNameSchema = t.Literal('reachability')

export const StatusTypeSchema = t.UnionEnum(
  ['passed', 'failed', 'insufficient-data', 'initializing'],
  { default: undefined },
)

export const InstanceStatusDetailsSchema = t.Object(
  {
    ImpairedSince: t.Optional(t.Intersect([DateTimeSchema, t.Unknown()])),
    Name: t.Optional(t.Intersect([StatusNameSchema, t.Unknown()])),
    Status: t.Optional(t.Intersect([StatusTypeSchema, t.Unknown()])),
  },
  { description: 'Describes the instance status.' },
)

export const InstanceStatusDetailsListSchema = t.Array(
  t.Intersect([InstanceStatusDetailsSchema, t.Unknown()]),
)

export const SummaryStatusSchema = t.UnionEnum(
  ['ok', 'impaired', 'insufficient-data', 'not-applicable', 'initializing'],
  { default: undefined },
)

export const InstanceStatusSummarySchema = t.Object(
  {
    Details: t.Optional(t.Intersect([InstanceStatusDetailsListSchema, t.Unknown()])),
    Status: t.Optional(t.Intersect([SummaryStatusSchema, t.Unknown()])),
  },
  { description: 'Describes the status of an instance.' },
)

export const InstanceStatusSchema = t.Object(
  {
    AvailabilityZone: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    OutpostArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Events: t.Optional(t.Intersect([InstanceStatusEventListSchema, t.Unknown()])),
    InstanceId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    InstanceState: t.Optional(t.Intersect([InstanceStateSchema, t.Unknown()])),
    InstanceStatus: t.Optional(t.Intersect([InstanceStatusSummarySchema, t.Unknown()])),
    SystemStatus: t.Optional(t.Intersect([InstanceStatusSummarySchema, t.Unknown()])),
  },
  { description: 'Describes the status of an instance.' },
)

export const InstanceStatusListSchema = t.Array(t.Intersect([InstanceStatusSchema, t.Unknown()]))

export const DescribeInstanceStatusResultSchema = t.Object(
  {
    InstanceStatuses: t.Optional(t.Intersect([InstanceStatusListSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  {
    example: {
      InstanceStatuses: [
        {
          AvailabilityZone: 'us-east-1d',
          InstanceId: 'i-1234567890abcdef0',
          InstanceState: { Code: 16, Name: 'running' },
          InstanceStatus: { Details: [{ Name: 'reachability', Status: 'passed' }], Status: 'ok' },
          SystemStatus: { Details: [{ Name: 'reachability', Status: 'passed' }], Status: 'ok' },
        },
      ],
    },
  },
)

export const LocationTypeSchema = t.UnionEnum(
  ['region', 'availability-zone', 'availability-zone-id'],
  { default: undefined },
)

export const LocationSchema = t.String()

export const InstanceTypeOfferingSchema = t.Object(
  {
    InstanceType: t.Optional(t.Intersect([InstanceTypeSchema, t.Unknown()])),
    LocationType: t.Optional(t.Intersect([LocationTypeSchema, t.Unknown()])),
    Location: t.Optional(t.Intersect([LocationSchema, t.Unknown()])),
  },
  { description: 'The instance types offered.' },
)

export const InstanceTypeOfferingsListSchema = t.Array(
  t.Intersect([InstanceTypeOfferingSchema, t.Unknown()]),
)

export const DescribeInstanceTypeOfferingsResultSchema = t.Object({
  InstanceTypeOfferings: t.Optional(t.Intersect([InstanceTypeOfferingsListSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const CurrentGenerationFlagSchema = t.Boolean()

export const FreeTierEligibleFlagSchema = t.Boolean()

export const UsageClassTypeSchema = t.UnionEnum(['spot', 'on-demand'], { default: undefined })

export const UsageClassTypeListSchema = t.Array(t.Intersect([UsageClassTypeSchema, t.Unknown()]))

export const RootDeviceTypeSchema = t.UnionEnum(['ebs', 'instance-store'], { default: undefined })

export const RootDeviceTypeListSchema = t.Array(t.Intersect([RootDeviceTypeSchema, t.Unknown()]))

export const VirtualizationTypeListSchema = t.Array(
  t.Intersect([VirtualizationTypeSchema, t.Unknown()]),
)

export const BareMetalFlagSchema = t.Boolean()

export const InstanceTypeHypervisorSchema = t.UnionEnum(['nitro', 'xen'], { default: undefined })

export const ArchitectureTypeSchema = t.UnionEnum(
  ['i386', 'x86_64', 'arm64', 'x86_64_mac', 'arm64_mac'],
  { default: undefined },
)

export const ArchitectureTypeListSchema = t.Array(
  t.Intersect([ArchitectureTypeSchema, t.Unknown()]),
)

export const ProcessorSustainedClockSpeedSchema = t.Number({ format: 'double' })

export const ProcessorInfoSchema = t.Object(
  {
    SupportedArchitectures: t.Optional(t.Intersect([ArchitectureTypeListSchema, t.Unknown()])),
    SustainedClockSpeedInGhz: t.Optional(
      t.Intersect([ProcessorSustainedClockSpeedSchema, t.Unknown()]),
    ),
  },
  { description: 'Describes the processor used by the instance type.' },
)

export const VCpuCountSchema = t.Integer({ maximum: 9007199254740991 })

export const CoreCountSchema = t.Integer({ maximum: 9007199254740991 })

export const ThreadsPerCoreSchema = t.Integer({ maximum: 9007199254740991 })

export const CoreCountListSchema = t.Array(t.Intersect([CoreCountSchema, t.Unknown()]))

export const ThreadsPerCoreListSchema = t.Array(t.Intersect([ThreadsPerCoreSchema, t.Unknown()]))

export const VCpuInfoSchema = t.Object(
  {
    DefaultVCpus: t.Optional(t.Intersect([VCpuCountSchema, t.Unknown()])),
    DefaultCores: t.Optional(t.Intersect([CoreCountSchema, t.Unknown()])),
    DefaultThreadsPerCore: t.Optional(t.Intersect([ThreadsPerCoreSchema, t.Unknown()])),
    ValidCores: t.Optional(t.Intersect([CoreCountListSchema, t.Unknown()])),
    ValidThreadsPerCore: t.Optional(t.Intersect([ThreadsPerCoreListSchema, t.Unknown()])),
  },
  { description: 'Describes the vCPU configurations for the instance type.' },
)

export const MemorySizeSchema = t.Integer({ maximum: 9007199254740991 })

export const MemoryInfoSchema = t.Object(
  { SizeInMiB: t.Optional(t.Intersect([MemorySizeSchema, t.Unknown()])) },
  { description: 'Describes the memory for the instance type.' },
)

export const InstanceStorageFlagSchema = t.Boolean()

export const DiskSizeSchema = t.Integer({ maximum: 9007199254740991 })

export const DiskCountSchema = t.Integer({ maximum: 9007199254740991 })

export const DiskTypeSchema = t.UnionEnum(['hdd', 'ssd'], { default: undefined })

export const DiskInfoSchema = t.Object(
  {
    SizeInGB: t.Optional(t.Intersect([DiskSizeSchema, t.Unknown()])),
    Count: t.Optional(t.Intersect([DiskCountSchema, t.Unknown()])),
    Type: t.Optional(t.Intersect([DiskTypeSchema, t.Unknown()])),
  },
  { description: 'Describes a disk.' },
)

export const DiskInfoListSchema = t.Array(t.Intersect([DiskInfoSchema, t.Unknown()]))

export const EphemeralNvmeSupportSchema = t.UnionEnum(['unsupported', 'supported', 'required'], {
  default: undefined,
})

export const InstanceStorageEncryptionSupportSchema = t.UnionEnum(['unsupported', 'required'], {
  default: undefined,
})

export const InstanceStorageInfoSchema = t.Object(
  {
    TotalSizeInGB: t.Optional(t.Intersect([DiskSizeSchema, t.Unknown()])),
    Disks: t.Optional(t.Intersect([DiskInfoListSchema, t.Unknown()])),
    NvmeSupport: t.Optional(t.Intersect([EphemeralNvmeSupportSchema, t.Unknown()])),
    EncryptionSupport: t.Optional(
      t.Intersect([InstanceStorageEncryptionSupportSchema, t.Unknown()]),
    ),
  },
  { description: 'Describes the instance store features that are supported by the instance type.' },
)

export const EbsOptimizedSupportSchema = t.UnionEnum(['unsupported', 'supported', 'default'], {
  default: undefined,
})

export const EbsEncryptionSupportSchema = t.UnionEnum(['unsupported', 'supported'], {
  default: undefined,
})

export const BaselineBandwidthInMbpsSchema = t.Integer({ maximum: 9007199254740991 })

export const BaselineThroughputInMBpsSchema = t.Number({ format: 'double' })

export const BaselineIopsSchema = t.Integer({ maximum: 9007199254740991 })

export const MaximumBandwidthInMbpsSchema = t.Integer({ maximum: 9007199254740991 })

export const MaximumThroughputInMBpsSchema = t.Number({ format: 'double' })

export const MaximumIopsSchema = t.Integer({ maximum: 9007199254740991 })

export const EbsOptimizedInfoSchema = t.Object(
  {
    BaselineBandwidthInMbps: t.Optional(t.Intersect([BaselineBandwidthInMbpsSchema, t.Unknown()])),
    BaselineThroughputInMBps: t.Optional(
      t.Intersect([BaselineThroughputInMBpsSchema, t.Unknown()]),
    ),
    BaselineIops: t.Optional(t.Intersect([BaselineIopsSchema, t.Unknown()])),
    MaximumBandwidthInMbps: t.Optional(t.Intersect([MaximumBandwidthInMbpsSchema, t.Unknown()])),
    MaximumThroughputInMBps: t.Optional(t.Intersect([MaximumThroughputInMBpsSchema, t.Unknown()])),
    MaximumIops: t.Optional(t.Intersect([MaximumIopsSchema, t.Unknown()])),
  },
  { description: 'Describes the optimized EBS performance for supported instance types.' },
)

export const EbsNvmeSupportSchema = t.UnionEnum(['unsupported', 'supported', 'required'], {
  default: undefined,
})

export const EbsInfoSchema = t.Object(
  {
    EbsOptimizedSupport: t.Optional(t.Intersect([EbsOptimizedSupportSchema, t.Unknown()])),
    EncryptionSupport: t.Optional(t.Intersect([EbsEncryptionSupportSchema, t.Unknown()])),
    EbsOptimizedInfo: t.Optional(t.Intersect([EbsOptimizedInfoSchema, t.Unknown()])),
    NvmeSupport: t.Optional(t.Intersect([EbsNvmeSupportSchema, t.Unknown()])),
  },
  { description: 'Describes the Amazon EBS features supported by the instance type.' },
)

export const NetworkPerformanceSchema = t.String()

export const MaxNetworkInterfacesSchema = t.Integer({ maximum: 9007199254740991 })

export const MaximumNetworkCardsSchema = t.Integer({ maximum: 9007199254740991 })

export const DefaultNetworkCardIndexSchema = t.Integer({ maximum: 9007199254740991 })

export const NetworkCardIndexSchema = t.Integer({ maximum: 9007199254740991 })

export const NetworkCardInfoSchema = t.Object(
  {
    NetworkCardIndex: t.Optional(t.Intersect([NetworkCardIndexSchema, t.Unknown()])),
    NetworkPerformance: t.Optional(t.Intersect([NetworkPerformanceSchema, t.Unknown()])),
    MaximumNetworkInterfaces: t.Optional(t.Intersect([MaxNetworkInterfacesSchema, t.Unknown()])),
  },
  { description: 'Describes the network card support of the instance type.' },
)

export const NetworkCardInfoListSchema = t.Array(t.Intersect([NetworkCardInfoSchema, t.Unknown()]))

export const MaxIpv4AddrPerInterfaceSchema = t.Integer({ maximum: 9007199254740991 })

export const MaxIpv6AddrPerInterfaceSchema = t.Integer({ maximum: 9007199254740991 })

export const Ipv6FlagSchema = t.Boolean()

export const EnaSupportSchema = t.UnionEnum(['unsupported', 'supported', 'required'], {
  default: undefined,
})

export const EfaSupportedFlagSchema = t.Boolean()

export const MaximumEfaInterfacesSchema = t.Integer({ maximum: 9007199254740991 })

export const EfaInfoSchema = t.Object(
  { MaximumEfaInterfaces: t.Optional(t.Intersect([MaximumEfaInterfacesSchema, t.Unknown()])) },
  { description: 'Describes the Elastic Fabric Adapters for the instance type.' },
)

export const EncryptionInTransitSupportedSchema = t.Boolean()

export const EnaSrdSupportedSchema = t.Boolean()

export const NetworkInfoSchema = t.Object(
  {
    NetworkPerformance: t.Optional(t.Intersect([NetworkPerformanceSchema, t.Unknown()])),
    MaximumNetworkInterfaces: t.Optional(t.Intersect([MaxNetworkInterfacesSchema, t.Unknown()])),
    MaximumNetworkCards: t.Optional(t.Intersect([MaximumNetworkCardsSchema, t.Unknown()])),
    DefaultNetworkCardIndex: t.Optional(t.Intersect([DefaultNetworkCardIndexSchema, t.Unknown()])),
    NetworkCards: t.Optional(t.Intersect([NetworkCardInfoListSchema, t.Unknown()])),
    Ipv4AddressesPerInterface: t.Optional(
      t.Intersect([MaxIpv4AddrPerInterfaceSchema, t.Unknown()]),
    ),
    Ipv6AddressesPerInterface: t.Optional(
      t.Intersect([MaxIpv6AddrPerInterfaceSchema, t.Unknown()]),
    ),
    Ipv6Supported: t.Optional(t.Intersect([Ipv6FlagSchema, t.Unknown()])),
    EnaSupport: t.Optional(t.Intersect([EnaSupportSchema, t.Unknown()])),
    EfaSupported: t.Optional(t.Intersect([EfaSupportedFlagSchema, t.Unknown()])),
    EfaInfo: t.Optional(t.Intersect([EfaInfoSchema, t.Unknown()])),
    EncryptionInTransitSupported: t.Optional(
      t.Intersect([EncryptionInTransitSupportedSchema, t.Unknown()]),
    ),
    EnaSrdSupported: t.Optional(t.Intersect([EnaSrdSupportedSchema, t.Unknown()])),
  },
  { description: 'Describes the networking features of the instance type.' },
)

export const GpuDeviceNameSchema = t.String()

export const GpuDeviceManufacturerNameSchema = t.String()

export const GpuDeviceCountSchema = t.Integer({ maximum: 9007199254740991 })

export const GpuDeviceMemorySizeSchema = t.Integer({ maximum: 9007199254740991 })

export const GpuDeviceMemoryInfoSchema = t.Object(
  { SizeInMiB: t.Optional(t.Intersect([GpuDeviceMemorySizeSchema, t.Unknown()])) },
  { description: 'Describes the memory available to the GPU accelerator.' },
)

export const GpuDeviceInfoSchema = t.Object(
  {
    Name: t.Optional(t.Intersect([GpuDeviceNameSchema, t.Unknown()])),
    Manufacturer: t.Optional(t.Intersect([GpuDeviceManufacturerNameSchema, t.Unknown()])),
    Count: t.Optional(t.Intersect([GpuDeviceCountSchema, t.Unknown()])),
    MemoryInfo: t.Optional(t.Intersect([GpuDeviceMemoryInfoSchema, t.Unknown()])),
  },
  { description: 'Describes the GPU accelerators for the instance type.' },
)

export const GpuDeviceInfoListSchema = t.Array(t.Intersect([GpuDeviceInfoSchema, t.Unknown()]))

export const TotalGpuMemorySchema = t.Integer({ maximum: 9007199254740991 })

export const GpuInfoSchema = t.Object(
  {
    Gpus: t.Optional(t.Intersect([GpuDeviceInfoListSchema, t.Unknown()])),
    TotalGpuMemoryInMiB: t.Optional(t.Intersect([TotalGpuMemorySchema, t.Unknown()])),
  },
  { description: 'Describes the GPU accelerators for the instance type.' },
)

export const FpgaDeviceNameSchema = t.String()

export const FpgaDeviceManufacturerNameSchema = t.String()

export const FpgaDeviceCountSchema = t.Integer({ maximum: 9007199254740991 })

export const FpgaDeviceMemorySizeSchema = t.Integer({ maximum: 9007199254740991 })

export const FpgaDeviceMemoryInfoSchema = t.Object(
  { SizeInMiB: t.Optional(t.Intersect([FpgaDeviceMemorySizeSchema, t.Unknown()])) },
  { description: 'Describes the memory for the FPGA accelerator for the instance type.' },
)

export const FpgaDeviceInfoSchema = t.Object(
  {
    Name: t.Optional(t.Intersect([FpgaDeviceNameSchema, t.Unknown()])),
    Manufacturer: t.Optional(t.Intersect([FpgaDeviceManufacturerNameSchema, t.Unknown()])),
    Count: t.Optional(t.Intersect([FpgaDeviceCountSchema, t.Unknown()])),
    MemoryInfo: t.Optional(t.Intersect([FpgaDeviceMemoryInfoSchema, t.Unknown()])),
  },
  { description: 'Describes the FPGA accelerator for the instance type.' },
)

export const FpgaDeviceInfoListSchema = t.Array(t.Intersect([FpgaDeviceInfoSchema, t.Unknown()]))

export const TotalFpgaMemorySchema = t.Integer({ maximum: 9007199254740991 })

export const FpgaInfoSchema = t.Object(
  {
    Fpgas: t.Optional(t.Intersect([FpgaDeviceInfoListSchema, t.Unknown()])),
    TotalFpgaMemoryInMiB: t.Optional(t.Intersect([TotalFpgaMemorySchema, t.Unknown()])),
  },
  { description: 'Describes the FPGAs for the instance type.' },
)

export const PlacementGroupStrategySchema = t.UnionEnum(['cluster', 'partition', 'spread'], {
  default: undefined,
})

export const PlacementGroupStrategyListSchema = t.Array(
  t.Intersect([PlacementGroupStrategySchema, t.Unknown()]),
)

export const PlacementGroupInfoSchema = t.Object(
  { SupportedStrategies: t.Optional(t.Intersect([PlacementGroupStrategyListSchema, t.Unknown()])) },
  { description: 'Describes the placement group support of the instance type.' },
)

export const InferenceDeviceCountSchema = t.Integer({ maximum: 9007199254740991 })

export const InferenceDeviceNameSchema = t.String()

export const InferenceDeviceManufacturerNameSchema = t.String()

export const InferenceDeviceInfoSchema = t.Object(
  {
    Count: t.Optional(t.Intersect([InferenceDeviceCountSchema, t.Unknown()])),
    Name: t.Optional(t.Intersect([InferenceDeviceNameSchema, t.Unknown()])),
    Manufacturer: t.Optional(t.Intersect([InferenceDeviceManufacturerNameSchema, t.Unknown()])),
  },
  { description: 'Describes the Inference accelerators for the instance type.' },
)

export const InferenceDeviceInfoListSchema = t.Array(InferenceDeviceInfoSchema)

export const InferenceAcceleratorInfoSchema = t.Object(
  { Accelerators: t.Optional(t.Intersect([InferenceDeviceInfoListSchema, t.Unknown()])) },
  { description: 'Describes the Inference accelerators for the instance type.' },
)

export const HibernationFlagSchema = t.Boolean()

export const BurstablePerformanceFlagSchema = t.Boolean()

export const DedicatedHostFlagSchema = t.Boolean()

export const AutoRecoveryFlagSchema = t.Boolean()

export const BootModeTypeSchema = t.UnionEnum(['legacy-bios', 'uefi'], { default: undefined })

export const BootModeTypeListSchema = t.Array(t.Intersect([BootModeTypeSchema, t.Unknown()]))

export const InstanceTypeInfoSchema = t.Object(
  {
    InstanceType: t.Optional(t.Intersect([InstanceTypeSchema, t.Unknown()])),
    CurrentGeneration: t.Optional(t.Intersect([CurrentGenerationFlagSchema, t.Unknown()])),
    FreeTierEligible: t.Optional(t.Intersect([FreeTierEligibleFlagSchema, t.Unknown()])),
    SupportedUsageClasses: t.Optional(t.Intersect([UsageClassTypeListSchema, t.Unknown()])),
    SupportedRootDeviceTypes: t.Optional(t.Intersect([RootDeviceTypeListSchema, t.Unknown()])),
    SupportedVirtualizationTypes: t.Optional(
      t.Intersect([VirtualizationTypeListSchema, t.Unknown()]),
    ),
    BareMetal: t.Optional(t.Intersect([BareMetalFlagSchema, t.Unknown()])),
    Hypervisor: t.Optional(t.Intersect([InstanceTypeHypervisorSchema, t.Unknown()])),
    ProcessorInfo: t.Optional(t.Intersect([ProcessorInfoSchema, t.Unknown()])),
    VCpuInfo: t.Optional(t.Intersect([VCpuInfoSchema, t.Unknown()])),
    MemoryInfo: t.Optional(t.Intersect([MemoryInfoSchema, t.Unknown()])),
    InstanceStorageSupported: t.Optional(t.Intersect([InstanceStorageFlagSchema, t.Unknown()])),
    InstanceStorageInfo: t.Optional(t.Intersect([InstanceStorageInfoSchema, t.Unknown()])),
    EbsInfo: t.Optional(t.Intersect([EbsInfoSchema, t.Unknown()])),
    NetworkInfo: t.Optional(t.Intersect([NetworkInfoSchema, t.Unknown()])),
    GpuInfo: t.Optional(t.Intersect([GpuInfoSchema, t.Unknown()])),
    FpgaInfo: t.Optional(t.Intersect([FpgaInfoSchema, t.Unknown()])),
    PlacementGroupInfo: t.Optional(t.Intersect([PlacementGroupInfoSchema, t.Unknown()])),
    InferenceAcceleratorInfo: t.Optional(
      t.Intersect([InferenceAcceleratorInfoSchema, t.Unknown()]),
    ),
    HibernationSupported: t.Optional(t.Intersect([HibernationFlagSchema, t.Unknown()])),
    BurstablePerformanceSupported: t.Optional(
      t.Intersect([BurstablePerformanceFlagSchema, t.Unknown()]),
    ),
    DedicatedHostsSupported: t.Optional(t.Intersect([DedicatedHostFlagSchema, t.Unknown()])),
    AutoRecoverySupported: t.Optional(t.Intersect([AutoRecoveryFlagSchema, t.Unknown()])),
    SupportedBootModes: t.Optional(t.Intersect([BootModeTypeListSchema, t.Unknown()])),
  },
  { description: 'Describes the instance type.' },
)

export const InstanceTypeInfoListSchema = t.Array(
  t.Intersect([InstanceTypeInfoSchema, t.Unknown()]),
)

export const DescribeInstanceTypesResultSchema = t.Object({
  InstanceTypes: t.Optional(t.Intersect([InstanceTypeInfoListSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const MonitoringStateSchema = t.UnionEnum(['disabled', 'disabling', 'enabled', 'pending'], {
  default: undefined,
})

export const MonitoringSchema = t.Object(
  { State: t.Optional(t.Intersect([MonitoringStateSchema, t.Unknown()])) },
  { description: 'Describes the monitoring of an instance.' },
)

export const InstanceLifecycleTypeSchema = t.UnionEnum(['spot', 'scheduled'], {
  default: undefined,
})

export const ElasticGpuAssociationSchema = t.Object(
  {
    ElasticGpuId: t.Optional(t.Intersect([ElasticGpuIdSchema, t.Unknown()])),
    ElasticGpuAssociationId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ElasticGpuAssociationState: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ElasticGpuAssociationTime: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  {
    description:
      'Describes the association between an instance and an Elastic Graphics accelerator.',
  },
)

export const ElasticGpuAssociationListSchema = t.Array(
  t.Intersect([ElasticGpuAssociationSchema, t.Unknown()]),
)

export const ElasticInferenceAcceleratorAssociationSchema = t.Object(
  {
    ElasticInferenceAcceleratorArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ElasticInferenceAcceleratorAssociationId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ElasticInferenceAcceleratorAssociationState: t.Optional(
      t.Intersect([StringSchema, t.Unknown()]),
    ),
    ElasticInferenceAcceleratorAssociationTime: t.Optional(
      t.Intersect([DateTimeSchema, t.Unknown()]),
    ),
  },
  {
    description:
      ' Describes the association between an instance and an elastic inference accelerator. ',
  },
)

export const ElasticInferenceAcceleratorAssociationListSchema = t.Array(
  t.Intersect([ElasticInferenceAcceleratorAssociationSchema, t.Unknown()]),
)

export const InstanceNetworkInterfaceAssociationSchema = t.Object(
  {
    CarrierIp: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    CustomerOwnedIp: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    IpOwnerId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    PublicDnsName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    PublicIp: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'Describes association information for an Elastic IP address (IPv4).' },
)

export const InstanceNetworkInterfaceAttachmentSchema = t.Object(
  {
    AttachTime: t.Optional(t.Intersect([DateTimeSchema, t.Unknown()])),
    AttachmentId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    DeleteOnTermination: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    DeviceIndex: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    Status: t.Optional(t.Intersect([AttachmentStatusSchema, t.Unknown()])),
    NetworkCardIndex: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
  },
  { description: 'Describes a network interface attachment.' },
)

export const InstancePrivateIpAddressSchema = t.Object(
  {
    Association: t.Optional(t.Intersect([InstanceNetworkInterfaceAssociationSchema, t.Unknown()])),
    Primary: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    PrivateDnsName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    PrivateIpAddress: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'Describes a private IPv4 address.' },
)

export const InstancePrivateIpAddressListSchema = t.Array(
  t.Intersect([InstancePrivateIpAddressSchema, t.Unknown()]),
)

export const InstanceIpv4PrefixSchema = t.Object(
  { Ipv4Prefix: t.Optional(t.Intersect([StringSchema, t.Unknown()])) },
  { description: 'Information about an IPv4 prefix.' },
)

export const InstanceIpv4PrefixListSchema = t.Array(
  t.Intersect([InstanceIpv4PrefixSchema, t.Unknown()]),
)

export const InstanceIpv6PrefixSchema = t.Object(
  { Ipv6Prefix: t.Optional(t.Intersect([StringSchema, t.Unknown()])) },
  { description: 'Information about an IPv6 prefix.' },
)

export const InstanceIpv6PrefixListSchema = t.Array(
  t.Intersect([InstanceIpv6PrefixSchema, t.Unknown()]),
)

export const InstanceNetworkInterfaceSchema = t.Object(
  {
    Association: t.Optional(t.Intersect([InstanceNetworkInterfaceAssociationSchema, t.Unknown()])),
    Attachment: t.Optional(t.Intersect([InstanceNetworkInterfaceAttachmentSchema, t.Unknown()])),
    Description: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Groups: t.Optional(t.Intersect([GroupIdentifierListSchema, t.Unknown()])),
    Ipv6Addresses: t.Optional(t.Intersect([InstanceIpv6AddressListSchema, t.Unknown()])),
    MacAddress: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    NetworkInterfaceId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    OwnerId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    PrivateDnsName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    PrivateIpAddress: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    PrivateIpAddresses: t.Optional(t.Intersect([InstancePrivateIpAddressListSchema, t.Unknown()])),
    SourceDestCheck: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    Status: t.Optional(t.Intersect([NetworkInterfaceStatusSchema, t.Unknown()])),
    SubnetId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    VpcId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    InterfaceType: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Ipv4Prefixes: t.Optional(t.Intersect([InstanceIpv4PrefixListSchema, t.Unknown()])),
    Ipv6Prefixes: t.Optional(t.Intersect([InstanceIpv6PrefixListSchema, t.Unknown()])),
  },
  { description: 'Describes a network interface.' },
)

export const InstanceNetworkInterfaceListSchema = t.Array(
  t.Intersect([InstanceNetworkInterfaceSchema, t.Unknown()]),
)

export const CpuOptionsSchema = t.Object(
  {
    CoreCount: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    ThreadsPerCore: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
  },
  { description: 'The CPU options for the instance.' },
)

export const CapacityReservationSpecificationResponseSchema = t.Object(
  {
    CapacityReservationPreference: t.Optional(
      t.Intersect([CapacityReservationPreferenceSchema, t.Unknown()]),
    ),
    CapacityReservationTarget: t.Optional(
      t.Intersect([CapacityReservationTargetResponseSchema, t.Unknown()]),
    ),
  },
  {
    description:
      "Describes the instance's Capacity Reservation targeting preferences. The action returns the <code>capacityReservationPreference</code> response element if the instance is configured to run in On-Demand capacity, or if it is configured in run in any <code>open</code> Capacity Reservation that has matching attributes (instance type, platform, Availability Zone). The action returns the <code>capacityReservationTarget</code> response element if the instance explicily targets a specific Capacity Reservation or Capacity Reservation group.",
  },
)

export const HibernationOptionsSchema = t.Object(
  { Configured: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])) },
  {
    description:
      'Indicates whether your instance is configured for hibernation. This parameter is valid only if the instance meets the <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/Hibernate.html#hibernating-prerequisites">hibernation prerequisites</a>. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/Hibernate.html">Hibernate your instance</a> in the <i>Amazon EC2 User Guide</i>.',
  },
)

export const LicenseConfigurationSchema = t.Object(
  { LicenseConfigurationArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])) },
  { description: 'Describes a license configuration.' },
)

export const LicenseListSchema = t.Array(t.Intersect([LicenseConfigurationSchema, t.Unknown()]))

export const InstanceMetadataOptionsStateSchema = t.UnionEnum(['pending', 'applied'], {
  default: undefined,
})

export const HttpTokensStateSchema = t.UnionEnum(['optional', 'required'], { default: undefined })

export const InstanceMetadataEndpointStateSchema = t.UnionEnum(['disabled', 'enabled'], {
  default: undefined,
})

export const InstanceMetadataProtocolStateSchema = t.UnionEnum(['disabled', 'enabled'], {
  default: undefined,
})

export const InstanceMetadataTagsStateSchema = t.UnionEnum(['disabled', 'enabled'], {
  default: undefined,
})

export const InstanceMetadataOptionsResponseSchema = t.Object(
  {
    State: t.Optional(t.Intersect([InstanceMetadataOptionsStateSchema, t.Unknown()])),
    HttpTokens: t.Optional(t.Intersect([HttpTokensStateSchema, t.Unknown()])),
    HttpPutResponseHopLimit: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    HttpEndpoint: t.Optional(t.Intersect([InstanceMetadataEndpointStateSchema, t.Unknown()])),
    HttpProtocolIpv6: t.Optional(t.Intersect([InstanceMetadataProtocolStateSchema, t.Unknown()])),
    InstanceMetadataTags: t.Optional(t.Intersect([InstanceMetadataTagsStateSchema, t.Unknown()])),
  },
  { description: 'The metadata options for the instance.' },
)

export const PrivateDnsNameOptionsResponseSchema = t.Object(
  {
    HostnameType: t.Optional(t.Intersect([HostnameTypeSchema, t.Unknown()])),
    EnableResourceNameDnsARecord: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    EnableResourceNameDnsAAAARecord: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  { description: 'Describes the options for instance hostnames.' },
)

export const InstanceAutoRecoveryStateSchema = t.UnionEnum(['disabled', 'default'], {
  default: undefined,
})

export const InstanceMaintenanceOptionsSchema = t.Object(
  { AutoRecovery: t.Optional(t.Intersect([InstanceAutoRecoveryStateSchema, t.Unknown()])) },
  { description: 'The maintenance options for the instance.' },
)

export const InstanceBootModeValuesSchema = t.UnionEnum(['legacy-bios', 'uefi'], {
  default: undefined,
})

export const InstanceSchema = t.Object(
  {
    AmiLaunchIndex: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    ImageId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    InstanceId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    InstanceType: t.Optional(t.Intersect([InstanceTypeSchema, t.Unknown()])),
    KernelId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    KeyName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    LaunchTime: t.Optional(t.Intersect([DateTimeSchema, t.Unknown()])),
    Monitoring: t.Optional(t.Intersect([MonitoringSchema, t.Unknown()])),
    Placement: t.Optional(t.Intersect([PlacementSchema, t.Unknown()])),
    Platform: t.Optional(t.Intersect([PlatformValuesSchema, t.Unknown()])),
    PrivateDnsName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    PrivateIpAddress: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ProductCodes: t.Optional(t.Intersect([ProductCodeListSchema, t.Unknown()])),
    PublicDnsName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    PublicIpAddress: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    RamdiskId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    State: t.Optional(t.Intersect([InstanceStateSchema, t.Unknown()])),
    StateTransitionReason: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    SubnetId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    VpcId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Architecture: t.Optional(t.Intersect([ArchitectureValuesSchema, t.Unknown()])),
    BlockDeviceMappings: t.Optional(
      t.Intersect([InstanceBlockDeviceMappingListSchema, t.Unknown()]),
    ),
    ClientToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    EbsOptimized: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    EnaSupport: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    Hypervisor: t.Optional(t.Intersect([HypervisorTypeSchema, t.Unknown()])),
    IamInstanceProfile: t.Optional(t.Intersect([IamInstanceProfileSchema, t.Unknown()])),
    InstanceLifecycle: t.Optional(t.Intersect([InstanceLifecycleTypeSchema, t.Unknown()])),
    ElasticGpuAssociations: t.Optional(t.Intersect([ElasticGpuAssociationListSchema, t.Unknown()])),
    ElasticInferenceAcceleratorAssociations: t.Optional(
      t.Intersect([ElasticInferenceAcceleratorAssociationListSchema, t.Unknown()]),
    ),
    NetworkInterfaces: t.Optional(t.Intersect([InstanceNetworkInterfaceListSchema, t.Unknown()])),
    OutpostArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    RootDeviceName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    RootDeviceType: t.Optional(t.Intersect([DeviceTypeSchema, t.Unknown()])),
    SecurityGroups: t.Optional(t.Intersect([GroupIdentifierListSchema, t.Unknown()])),
    SourceDestCheck: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    SpotInstanceRequestId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    SriovNetSupport: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    StateReason: t.Optional(t.Intersect([StateReasonSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
    VirtualizationType: t.Optional(t.Intersect([VirtualizationTypeSchema, t.Unknown()])),
    CpuOptions: t.Optional(t.Intersect([CpuOptionsSchema, t.Unknown()])),
    CapacityReservationId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    CapacityReservationSpecification: t.Optional(
      t.Intersect([CapacityReservationSpecificationResponseSchema, t.Unknown()]),
    ),
    HibernationOptions: t.Optional(t.Intersect([HibernationOptionsSchema, t.Unknown()])),
    Licenses: t.Optional(t.Intersect([LicenseListSchema, t.Unknown()])),
    MetadataOptions: t.Optional(t.Intersect([InstanceMetadataOptionsResponseSchema, t.Unknown()])),
    EnclaveOptions: t.Optional(t.Intersect([EnclaveOptionsSchema, t.Unknown()])),
    BootMode: t.Optional(t.Intersect([BootModeValuesSchema, t.Unknown()])),
    PlatformDetails: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    UsageOperation: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    UsageOperationUpdateTime: t.Optional(t.Intersect([MillisecondDateTimeSchema, t.Unknown()])),
    PrivateDnsNameOptions: t.Optional(
      t.Intersect([PrivateDnsNameOptionsResponseSchema, t.Unknown()]),
    ),
    Ipv6Address: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    TpmSupport: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    MaintenanceOptions: t.Optional(t.Intersect([InstanceMaintenanceOptionsSchema, t.Unknown()])),
    CurrentInstanceBootMode: t.Optional(t.Intersect([InstanceBootModeValuesSchema, t.Unknown()])),
  },
  { description: 'Describes an instance.' },
)

export const InstanceListSchema = t.Array(t.Intersect([InstanceSchema, t.Unknown()]))

export const ReservationSchema = t.Object(
  {
    Groups: t.Optional(t.Intersect([GroupIdentifierListSchema, t.Unknown()])),
    Instances: t.Optional(t.Intersect([InstanceListSchema, t.Unknown()])),
    OwnerId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    RequesterId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ReservationId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  {
    example: {},
    description:
      'Describes a launch request for one or more instances, and includes owner, requester, and security group information that applies to all instances in the launch request.',
  },
)

export const ReservationListSchema = t.Array(t.Intersect([ReservationSchema, t.Unknown()]))

export const DescribeInstancesResultSchema = t.Object(
  {
    Reservations: t.Optional(t.Intersect([ReservationListSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { example: {} },
)

export const InternetGatewayListSchema = t.Array(t.Intersect([InternetGatewaySchema, t.Unknown()]))

export const DescribeInternetGatewaysResultSchema = t.Object(
  {
    InternetGateways: t.Optional(t.Intersect([InternetGatewayListSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  {
    example: {
      InternetGateways: [
        {
          Attachments: [{ State: 'available', VpcId: 'vpc-a01106c2' }],
          InternetGatewayId: 'igw-c0a643a9',
          Tags: [],
        },
      ],
    },
  },
)

export const InternetGatewayIdSchema = t.String()

export const IpamPoolSetSchema = t.Array(t.Intersect([IpamPoolSchema, t.Unknown()]))

export const DescribeIpamPoolsResultSchema = t.Object({
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
  IpamPools: t.Optional(t.Intersect([IpamPoolSetSchema, t.Unknown()])),
})

export const IpamResourceDiscoverySetSchema = t.Array(
  t.Intersect([IpamResourceDiscoverySchema, t.Unknown()]),
)

export const DescribeIpamResourceDiscoveriesResultSchema = t.Object({
  IpamResourceDiscoveries: t.Optional(t.Intersect([IpamResourceDiscoverySetSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const IpamResourceDiscoveryAssociationSetSchema = t.Array(
  t.Intersect([IpamResourceDiscoveryAssociationSchema, t.Unknown()]),
)

export const DescribeIpamResourceDiscoveryAssociationsResultSchema = t.Object({
  IpamResourceDiscoveryAssociations: t.Optional(
    t.Intersect([IpamResourceDiscoveryAssociationSetSchema, t.Unknown()]),
  ),
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const IpamScopeSetSchema = t.Array(t.Intersect([IpamScopeSchema, t.Unknown()]))

export const DescribeIpamScopesResultSchema = t.Object({
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
  IpamScopes: t.Optional(t.Intersect([IpamScopeSetSchema, t.Unknown()])),
})

export const IpamSetSchema = t.Array(t.Intersect([IpamSchema, t.Unknown()]))

export const DescribeIpamsResultSchema = t.Object({
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
  Ipams: t.Optional(t.Intersect([IpamSetSchema, t.Unknown()])),
})

export const PoolCidrBlockSchema = t.Object(
  { Cidr: t.Optional(t.Intersect([StringSchema, t.Unknown()])) },
  { description: 'Describes a CIDR block for an address pool.' },
)

export const PoolCidrBlocksSetSchema = t.Array(t.Intersect([PoolCidrBlockSchema, t.Unknown()]))

export const Ipv6PoolSchema = t.Object(
  {
    PoolId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Description: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    PoolCidrBlocks: t.Optional(t.Intersect([PoolCidrBlocksSetSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
  },
  { description: 'Describes an IPv6 address pool.' },
)

export const Ipv6PoolSetSchema = t.Array(t.Intersect([Ipv6PoolSchema, t.Unknown()]))

export const DescribeIpv6PoolsResultSchema = t.Object({
  Ipv6Pools: t.Optional(t.Intersect([Ipv6PoolSetSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const Ipv6PoolEc2IdSchema = t.String()

export const KeyTypeSchema = t.UnionEnum(['rsa', 'ed25519'], { default: undefined })

export const KeyPairInfoSchema = t.Object(
  {
    KeyPairId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    KeyFingerprint: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    KeyName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    KeyType: t.Optional(t.Intersect([KeyTypeSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
    PublicKey: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    CreateTime: t.Optional(t.Intersect([MillisecondDateTimeSchema, t.Unknown()])),
  },
  { description: 'Describes a key pair.' },
)

export const KeyPairListSchema = t.Array(t.Intersect([KeyPairInfoSchema, t.Unknown()]))

export const DescribeKeyPairsResultSchema = t.Object(
  { KeyPairs: t.Optional(t.Intersect([KeyPairListSchema, t.Unknown()])) },
  {
    example: {
      KeyPairs: [
        {
          KeyFingerprint: '1f:51:ae:28:bf:89:e9:d8:1f:25:5d:37:2d:7d:b8:ca:9f:f5:f1:6f',
          KeyName: 'my-key-pair',
        },
      ],
    },
  },
)

export const KeyPairIdSchema = t.String()

export const LaunchTemplateVersionSetSchema = t.Array(
  t.Intersect([LaunchTemplateVersionSchema, t.Unknown()]),
)

export const DescribeLaunchTemplateVersionsResultSchema = t.Object(
  {
    LaunchTemplateVersions: t.Optional(t.Intersect([LaunchTemplateVersionSetSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  {
    example: {
      LaunchTemplateVersions: [
        {
          CreateTime: '2017-11-20T13:12:32.000Z',
          CreatedBy: 'arn:aws:iam::123456789102:root',
          DefaultVersion: false,
          LaunchTemplateData: {
            ImageId: 'ami-6057e21a',
            InstanceType: 't2.medium',
            KeyName: 'kp-us-east',
            NetworkInterfaces: [
              { DeviceIndex: 0, Groups: ['sg-7c227019'], SubnetId: 'subnet-1a2b3c4d' },
            ],
          },
          LaunchTemplateId: 'lt-068f72b72934aff71',
          LaunchTemplateName: 'Webservers',
          VersionNumber: 2,
        },
        {
          CreateTime: '2017-11-20T12:52:33.000Z',
          CreatedBy: 'arn:aws:iam::123456789102:root',
          DefaultVersion: true,
          LaunchTemplateData: {
            ImageId: 'ami-aabbcc11',
            InstanceType: 't2.medium',
            KeyName: 'kp-us-east',
            NetworkInterfaces: [
              {
                AssociatePublicIpAddress: true,
                DeleteOnTermination: false,
                DeviceIndex: 0,
                Groups: ['sg-7c227019'],
                SubnetId: 'subnet-7b16de0c',
              },
            ],
            UserData: '',
          },
          LaunchTemplateId: 'lt-068f72b72934aff71',
          LaunchTemplateName: 'Webservers',
          VersionNumber: 1,
        },
      ],
    },
  },
)

export const LaunchTemplateSetSchema = t.Array(t.Intersect([LaunchTemplateSchema, t.Unknown()]))

export const DescribeLaunchTemplatesResultSchema = t.Object(
  {
    LaunchTemplates: t.Optional(t.Intersect([LaunchTemplateSetSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  {
    example: {
      LaunchTemplates: [
        {
          CreateTime: '2018-01-16T04:32:57.000Z',
          CreatedBy: 'arn:aws:iam::123456789012:root',
          DefaultVersionNumber: 1,
          LatestVersionNumber: 1,
          LaunchTemplateId: 'lt-01238c059e3466abc',
          LaunchTemplateName: 'my-template',
        },
      ],
    },
  },
)

export const LocalGatewayRouteTableVirtualInterfaceGroupAssociationSetSchema = t.Array(
  t.Intersect([LocalGatewayRouteTableVirtualInterfaceGroupAssociationSchema, t.Unknown()]),
)

export const DescribeLocalGatewayRouteTableVirtualInterfaceGroupAssociationsResultSchema = t.Object(
  {
    LocalGatewayRouteTableVirtualInterfaceGroupAssociations: t.Optional(
      t.Intersect([LocalGatewayRouteTableVirtualInterfaceGroupAssociationSetSchema, t.Unknown()]),
    ),
    NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
)

export const LocalGatewayRouteTableVpcAssociationSetSchema = t.Array(
  t.Intersect([LocalGatewayRouteTableVpcAssociationSchema, t.Unknown()]),
)

export const DescribeLocalGatewayRouteTableVpcAssociationsResultSchema = t.Object({
  LocalGatewayRouteTableVpcAssociations: t.Optional(
    t.Intersect([LocalGatewayRouteTableVpcAssociationSetSchema, t.Unknown()]),
  ),
  NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const LocalGatewayRouteTableSetSchema = t.Array(
  t.Intersect([LocalGatewayRouteTableSchema, t.Unknown()]),
)

export const DescribeLocalGatewayRouteTablesResultSchema = t.Object({
  LocalGatewayRouteTables: t.Optional(t.Intersect([LocalGatewayRouteTableSetSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const LocalGatewayVirtualInterfaceIdSchema = t.String()

export const LocalGatewayVirtualInterfaceIdSetSchema = t.Array(
  t.Intersect([LocalGatewayVirtualInterfaceIdSchema, t.Unknown()]),
)

export const LocalGatewayVirtualInterfaceGroupSchema = t.Object(
  {
    LocalGatewayVirtualInterfaceGroupId: t.Optional(
      t.Intersect([LocalGatewayVirtualInterfaceGroupIdSchema, t.Unknown()]),
    ),
    LocalGatewayVirtualInterfaceIds: t.Optional(
      t.Intersect([LocalGatewayVirtualInterfaceIdSetSchema, t.Unknown()]),
    ),
    LocalGatewayId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    OwnerId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
  },
  { description: 'Describes a local gateway virtual interface group.' },
)

export const LocalGatewayVirtualInterfaceGroupSetSchema = t.Array(
  t.Intersect([LocalGatewayVirtualInterfaceGroupSchema, t.Unknown()]),
)

export const DescribeLocalGatewayVirtualInterfaceGroupsResultSchema = t.Object({
  LocalGatewayVirtualInterfaceGroups: t.Optional(
    t.Intersect([LocalGatewayVirtualInterfaceGroupSetSchema, t.Unknown()]),
  ),
  NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const LocalGatewayVirtualInterfaceSchema = t.Object(
  {
    LocalGatewayVirtualInterfaceId: t.Optional(
      t.Intersect([LocalGatewayVirtualInterfaceIdSchema, t.Unknown()]),
    ),
    LocalGatewayId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Vlan: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    LocalAddress: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    PeerAddress: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    LocalBgpAsn: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    PeerBgpAsn: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    OwnerId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
  },
  { description: 'Describes a local gateway virtual interface.' },
)

export const LocalGatewayVirtualInterfaceSetSchema = t.Array(
  t.Intersect([LocalGatewayVirtualInterfaceSchema, t.Unknown()]),
)

export const DescribeLocalGatewayVirtualInterfacesResultSchema = t.Object({
  LocalGatewayVirtualInterfaces: t.Optional(
    t.Intersect([LocalGatewayVirtualInterfaceSetSchema, t.Unknown()]),
  ),
  NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const LocalGatewaySchema = t.Object(
  {
    LocalGatewayId: t.Optional(t.Intersect([LocalGatewayIdSchema, t.Unknown()])),
    OutpostArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    OwnerId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    State: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
  },
  { description: 'Describes a local gateway.' },
)

export const LocalGatewaySetSchema = t.Array(t.Intersect([LocalGatewaySchema, t.Unknown()]))

export const DescribeLocalGatewaysResultSchema = t.Object({
  LocalGateways: t.Optional(t.Intersect([LocalGatewaySetSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const ManagedPrefixListSetSchema = t.Array(
  t.Intersect([ManagedPrefixListSchema, t.Unknown()]),
)

export const DescribeManagedPrefixListsResultSchema = t.Object({
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
  PrefixLists: t.Optional(t.Intersect([ManagedPrefixListSetSchema, t.Unknown()])),
})

export const MoveStatusSchema = t.UnionEnum(['movingToVpc', 'restoringToClassic'], {
  default: undefined,
})

export const MovingAddressStatusSchema = t.Object(
  {
    MoveStatus: t.Optional(t.Intersect([MoveStatusSchema, t.Unknown()])),
    PublicIp: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  {
    description:
      '<p>Describes the status of a moving Elastic IP address.</p> <note> <p>We are retiring EC2-Classic. We recommend that you migrate from EC2-Classic to a VPC. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/vpc-migrate.html">Migrate from EC2-Classic to a VPC</a> in the <i>Amazon Elastic Compute Cloud User Guide</i>.</p> </note>',
  },
)

export const MovingAddressStatusSetSchema = t.Array(
  t.Intersect([MovingAddressStatusSchema, t.Unknown()]),
)

export const DescribeMovingAddressesResultSchema = t.Object(
  {
    MovingAddressStatuses: t.Optional(t.Intersect([MovingAddressStatusSetSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { example: { MovingAddressStatuses: [{ MoveStatus: 'MovingToVpc', PublicIp: '198.51.100.0' }] } },
)

export const NatGatewayListSchema = t.Array(t.Intersect([NatGatewaySchema, t.Unknown()]))

export const DescribeNatGatewaysResultSchema = t.Object(
  {
    NatGateways: t.Optional(t.Intersect([NatGatewayListSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  {
    example: {
      NatGateways: [
        {
          CreateTime: '2015-12-01T12:26:55.983Z',
          NatGatewayAddresses: [
            {
              AllocationId: 'eipalloc-89c620ec',
              NetworkInterfaceId: 'eni-9dec76cd',
              PrivateIp: '10.0.0.149',
              PublicIp: '198.11.222.333',
            },
          ],
          NatGatewayId: 'nat-05dba92075d71c408',
          State: 'available',
          SubnetId: 'subnet-847e4dc2',
          VpcId: 'vpc-1a2b3c4d',
        },
      ],
    },
  },
)

export const NetworkAclListSchema = t.Array(t.Intersect([NetworkAclSchema, t.Unknown()]))

export const DescribeNetworkAclsResultSchema = t.Object(
  {
    NetworkAcls: t.Optional(t.Intersect([NetworkAclListSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  {
    example: {
      NetworkAcls: [
        {
          Associations: [
            {
              NetworkAclAssociationId: 'aclassoc-66ea5f0b',
              NetworkAclId: 'acl-9aeb5ef7',
              SubnetId: 'subnet-65ea5f08',
            },
          ],
          Entries: [
            {
              CidrBlock: '0.0.0.0/0',
              Egress: true,
              Protocol: '-1',
              RuleAction: 'deny',
              RuleNumber: 32767,
            },
            {
              CidrBlock: '0.0.0.0/0',
              Egress: false,
              Protocol: '-1',
              RuleAction: 'deny',
              RuleNumber: 32767,
            },
          ],
          IsDefault: false,
          NetworkAclId: 'acl-5fb85d36',
          Tags: [],
          VpcId: 'vpc-a01106c2',
        },
      ],
    },
  },
)

export const NetworkAclIdSchema = t.String()

export const AnalysisStatusSchema = t.UnionEnum(['running', 'succeeded', 'failed'], {
  default: undefined,
})

export const FindingsFoundSchema = t.UnionEnum(['true', 'false', 'unknown'], { default: undefined })

export const NetworkInsightsAccessScopeAnalysisSchema = t.Object(
  {
    NetworkInsightsAccessScopeAnalysisId: t.Optional(
      t.Intersect([NetworkInsightsAccessScopeAnalysisIdSchema, t.Unknown()]),
    ),
    NetworkInsightsAccessScopeAnalysisArn: t.Optional(
      t.Intersect([ResourceArnSchema, t.Unknown()]),
    ),
    NetworkInsightsAccessScopeId: t.Optional(
      t.Intersect([NetworkInsightsAccessScopeIdSchema, t.Unknown()]),
    ),
    Status: t.Optional(t.Intersect([AnalysisStatusSchema, t.Unknown()])),
    StatusMessage: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    WarningMessage: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    StartDate: t.Optional(t.Intersect([MillisecondDateTimeSchema, t.Unknown()])),
    EndDate: t.Optional(t.Intersect([MillisecondDateTimeSchema, t.Unknown()])),
    FindingsFound: t.Optional(t.Intersect([FindingsFoundSchema, t.Unknown()])),
    AnalyzedEniCount: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
  },
  { description: 'Describes a Network Access Scope analysis.' },
)

export const NetworkInsightsAccessScopeAnalysisListSchema = t.Array(
  t.Intersect([NetworkInsightsAccessScopeAnalysisSchema, t.Unknown()]),
)

export const DescribeNetworkInsightsAccessScopeAnalysesResultSchema = t.Object({
  NetworkInsightsAccessScopeAnalyses: t.Optional(
    t.Intersect([NetworkInsightsAccessScopeAnalysisListSchema, t.Unknown()]),
  ),
  NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const NetworkInsightsAccessScopeListSchema = t.Array(
  t.Intersect([NetworkInsightsAccessScopeSchema, t.Unknown()]),
)

export const DescribeNetworkInsightsAccessScopesResultSchema = t.Object({
  NetworkInsightsAccessScopes: t.Optional(
    t.Intersect([NetworkInsightsAccessScopeListSchema, t.Unknown()]),
  ),
  NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const ArnListSchema = t.Array(t.Intersect([ResourceArnSchema, t.Unknown()]))

export const AnalysisAclRuleSchema = t.Object(
  {
    Cidr: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Egress: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    PortRange: t.Optional(t.Intersect([PortRangeSchema, t.Unknown()])),
    Protocol: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    RuleAction: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    RuleNumber: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
  },
  { description: 'Describes a network access control (ACL) rule.' },
)

export const AnalysisComponentSchema = t.Object(
  {
    Id: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Arn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Name: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'Describes a path component.' },
)

export const IpAddressListSchema = t.Array(t.Intersect([IpAddressSchema, t.Unknown()]))

export const PortRangeListSchema = t.Array(t.Intersect([PortRangeSchema, t.Unknown()]))

export const AnalysisPacketHeaderSchema = t.Object(
  {
    DestinationAddresses: t.Optional(t.Intersect([IpAddressListSchema, t.Unknown()])),
    DestinationPortRanges: t.Optional(t.Intersect([PortRangeListSchema, t.Unknown()])),
    Protocol: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    SourceAddresses: t.Optional(t.Intersect([IpAddressListSchema, t.Unknown()])),
    SourcePortRanges: t.Optional(t.Intersect([PortRangeListSchema, t.Unknown()])),
  },
  {
    description:
      'Describes a header. Reflects any changes made by a component as traffic passes through. The fields of an inbound header are null except for the first component of a path.',
  },
)

export const AnalysisRouteTableRouteSchema = t.Object(
  {
    DestinationCidr: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    DestinationPrefixListId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    EgressOnlyInternetGatewayId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    GatewayId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    InstanceId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    NatGatewayId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    NetworkInterfaceId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Origin: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    TransitGatewayId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    VpcPeeringConnectionId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    State: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    CarrierGatewayId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    CoreNetworkArn: t.Optional(t.Intersect([ResourceArnSchema, t.Unknown()])),
    LocalGatewayId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'Describes a route table route.' },
)

export const AnalysisSecurityGroupRuleSchema = t.Object(
  {
    Cidr: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Direction: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    SecurityGroupId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    PortRange: t.Optional(t.Intersect([PortRangeSchema, t.Unknown()])),
    PrefixListId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Protocol: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'Describes a security group rule.' },
)

export const StringListSchema = t.Array(t.Intersect([StringSchema, t.Unknown()]))

export const RuleOptionSchema = t.Object(
  {
    Keyword: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Settings: t.Optional(t.Intersect([StringListSchema, t.Unknown()])),
  },
  { description: 'Describes additional settings for a stateful rule.' },
)

export const RuleOptionListSchema = t.Array(t.Intersect([RuleOptionSchema, t.Unknown()]))

export const RuleGroupTypePairSchema = t.Object(
  {
    RuleGroupArn: t.Optional(t.Intersect([ResourceArnSchema, t.Unknown()])),
    RuleGroupType: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'Describes the type of a stateful rule group.' },
)

export const RuleGroupTypePairListSchema = t.Array(
  t.Intersect([RuleGroupTypePairSchema, t.Unknown()]),
)

export const RuleGroupRuleOptionsPairSchema = t.Object(
  {
    RuleGroupArn: t.Optional(t.Intersect([ResourceArnSchema, t.Unknown()])),
    RuleOptions: t.Optional(t.Intersect([RuleOptionListSchema, t.Unknown()])),
  },
  { description: 'Describes the rule options for a stateful rule group.' },
)

export const RuleGroupRuleOptionsPairListSchema = t.Array(
  t.Intersect([RuleGroupRuleOptionsPairSchema, t.Unknown()]),
)

export const AnalysisComponentListSchema = t.Array(
  t.Intersect([AnalysisComponentSchema, t.Unknown()]),
)

export const AdditionalDetailSchema = t.Object(
  {
    AdditionalDetailType: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Component: t.Optional(t.Intersect([AnalysisComponentSchema, t.Unknown()])),
    VpcEndpointService: t.Optional(t.Intersect([AnalysisComponentSchema, t.Unknown()])),
    RuleOptions: t.Optional(t.Intersect([RuleOptionListSchema, t.Unknown()])),
    RuleGroupTypePairs: t.Optional(t.Intersect([RuleGroupTypePairListSchema, t.Unknown()])),
    RuleGroupRuleOptionsPairs: t.Optional(
      t.Intersect([RuleGroupRuleOptionsPairListSchema, t.Unknown()]),
    ),
    ServiceName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    LoadBalancers: t.Optional(t.Intersect([AnalysisComponentListSchema, t.Unknown()])),
  },
  {
    description:
      'Describes an additional detail for a path analysis. For more information, see <a href="https://docs.aws.amazon.com/vpc/latest/reachability/additional-detail-codes.html">Reachability Analyzer additional detail codes</a>.',
  },
)

export const AdditionalDetailListSchema = t.Array(
  t.Intersect([AdditionalDetailSchema, t.Unknown()]),
)

export const TransitGatewayRouteTableRouteSchema = t.Object(
  {
    DestinationCidr: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    State: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    RouteOrigin: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    PrefixListId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    AttachmentId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ResourceId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ResourceType: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'Describes a route in a transit gateway route table.' },
)

export const AnalysisLoadBalancerListenerSchema = t.Object(
  {
    LoadBalancerPort: t.Optional(t.Intersect([PortSchema, t.Unknown()])),
    InstancePort: t.Optional(t.Intersect([PortSchema, t.Unknown()])),
  },
  { description: 'Describes a load balancer listener.' },
)

export const AnalysisLoadBalancerTargetSchema = t.Object(
  {
    Address: t.Optional(t.Intersect([IpAddressSchema, t.Unknown()])),
    AvailabilityZone: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Instance: t.Optional(t.Intersect([AnalysisComponentSchema, t.Unknown()])),
    Port: t.Optional(t.Intersect([PortSchema, t.Unknown()])),
  },
  { description: 'Describes a load balancer target.' },
)

export const ComponentAccountSchema = t.String({ pattern: '\\d{12}' })

export const ComponentRegionSchema = t.String({ pattern: '[a-z]{2}-[a-z]+-[1-9]+' })

export const ProtocolIntSchema = t.Integer({ minimum: 0, maximum: 255 })

export const ProtocolIntListSchema = t.Array(t.Intersect([ProtocolIntSchema, t.Unknown()]))

export const PrioritySchema = t.Integer({ minimum: -1, maximum: 65535 })

export const FirewallStatelessRuleSchema = t.Object(
  {
    RuleGroupArn: t.Optional(t.Intersect([ResourceArnSchema, t.Unknown()])),
    Sources: t.Optional(t.Intersect([ValueStringListSchema, t.Unknown()])),
    Destinations: t.Optional(t.Intersect([ValueStringListSchema, t.Unknown()])),
    SourcePorts: t.Optional(t.Intersect([PortRangeListSchema, t.Unknown()])),
    DestinationPorts: t.Optional(t.Intersect([PortRangeListSchema, t.Unknown()])),
    Protocols: t.Optional(t.Intersect([ProtocolIntListSchema, t.Unknown()])),
    RuleAction: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Priority: t.Optional(t.Intersect([PrioritySchema, t.Unknown()])),
  },
  { description: 'Describes a stateless rule.' },
)

export const FirewallStatefulRuleSchema = t.Object(
  {
    RuleGroupArn: t.Optional(t.Intersect([ResourceArnSchema, t.Unknown()])),
    Sources: t.Optional(t.Intersect([ValueStringListSchema, t.Unknown()])),
    Destinations: t.Optional(t.Intersect([ValueStringListSchema, t.Unknown()])),
    SourcePorts: t.Optional(t.Intersect([PortRangeListSchema, t.Unknown()])),
    DestinationPorts: t.Optional(t.Intersect([PortRangeListSchema, t.Unknown()])),
    Protocol: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    RuleAction: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Direction: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'Describes a stateful rule.' },
)

export const ExplanationSchema = t.Object(
  {
    Acl: t.Optional(t.Intersect([AnalysisComponentSchema, t.Unknown()])),
    AclRule: t.Optional(t.Intersect([AnalysisAclRuleSchema, t.Unknown()])),
    Address: t.Optional(t.Intersect([IpAddressSchema, t.Unknown()])),
    Addresses: t.Optional(t.Intersect([IpAddressListSchema, t.Unknown()])),
    AttachedTo: t.Optional(t.Intersect([AnalysisComponentSchema, t.Unknown()])),
    AvailabilityZones: t.Optional(t.Intersect([ValueStringListSchema, t.Unknown()])),
    Cidrs: t.Optional(t.Intersect([ValueStringListSchema, t.Unknown()])),
    Component: t.Optional(t.Intersect([AnalysisComponentSchema, t.Unknown()])),
    CustomerGateway: t.Optional(t.Intersect([AnalysisComponentSchema, t.Unknown()])),
    Destination: t.Optional(t.Intersect([AnalysisComponentSchema, t.Unknown()])),
    DestinationVpc: t.Optional(t.Intersect([AnalysisComponentSchema, t.Unknown()])),
    Direction: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ExplanationCode: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    IngressRouteTable: t.Optional(t.Intersect([AnalysisComponentSchema, t.Unknown()])),
    InternetGateway: t.Optional(t.Intersect([AnalysisComponentSchema, t.Unknown()])),
    LoadBalancerArn: t.Optional(t.Intersect([ResourceArnSchema, t.Unknown()])),
    ClassicLoadBalancerListener: t.Optional(
      t.Intersect([AnalysisLoadBalancerListenerSchema, t.Unknown()]),
    ),
    LoadBalancerListenerPort: t.Optional(t.Intersect([PortSchema, t.Unknown()])),
    LoadBalancerTarget: t.Optional(t.Intersect([AnalysisLoadBalancerTargetSchema, t.Unknown()])),
    LoadBalancerTargetGroup: t.Optional(t.Intersect([AnalysisComponentSchema, t.Unknown()])),
    LoadBalancerTargetGroups: t.Optional(t.Intersect([AnalysisComponentListSchema, t.Unknown()])),
    LoadBalancerTargetPort: t.Optional(t.Intersect([PortSchema, t.Unknown()])),
    ElasticLoadBalancerListener: t.Optional(t.Intersect([AnalysisComponentSchema, t.Unknown()])),
    MissingComponent: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    NatGateway: t.Optional(t.Intersect([AnalysisComponentSchema, t.Unknown()])),
    NetworkInterface: t.Optional(t.Intersect([AnalysisComponentSchema, t.Unknown()])),
    PacketField: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    VpcPeeringConnection: t.Optional(t.Intersect([AnalysisComponentSchema, t.Unknown()])),
    Port: t.Optional(t.Intersect([PortSchema, t.Unknown()])),
    PortRanges: t.Optional(t.Intersect([PortRangeListSchema, t.Unknown()])),
    PrefixList: t.Optional(t.Intersect([AnalysisComponentSchema, t.Unknown()])),
    Protocols: t.Optional(t.Intersect([StringListSchema, t.Unknown()])),
    RouteTableRoute: t.Optional(t.Intersect([AnalysisRouteTableRouteSchema, t.Unknown()])),
    RouteTable: t.Optional(t.Intersect([AnalysisComponentSchema, t.Unknown()])),
    SecurityGroup: t.Optional(t.Intersect([AnalysisComponentSchema, t.Unknown()])),
    SecurityGroupRule: t.Optional(t.Intersect([AnalysisSecurityGroupRuleSchema, t.Unknown()])),
    SecurityGroups: t.Optional(t.Intersect([AnalysisComponentListSchema, t.Unknown()])),
    SourceVpc: t.Optional(t.Intersect([AnalysisComponentSchema, t.Unknown()])),
    State: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Subnet: t.Optional(t.Intersect([AnalysisComponentSchema, t.Unknown()])),
    SubnetRouteTable: t.Optional(t.Intersect([AnalysisComponentSchema, t.Unknown()])),
    Vpc: t.Optional(t.Intersect([AnalysisComponentSchema, t.Unknown()])),
    VpcEndpoint: t.Optional(t.Intersect([AnalysisComponentSchema, t.Unknown()])),
    VpnConnection: t.Optional(t.Intersect([AnalysisComponentSchema, t.Unknown()])),
    VpnGateway: t.Optional(t.Intersect([AnalysisComponentSchema, t.Unknown()])),
    TransitGateway: t.Optional(t.Intersect([AnalysisComponentSchema, t.Unknown()])),
    TransitGatewayRouteTable: t.Optional(t.Intersect([AnalysisComponentSchema, t.Unknown()])),
    TransitGatewayRouteTableRoute: t.Optional(
      t.Intersect([TransitGatewayRouteTableRouteSchema, t.Unknown()]),
    ),
    TransitGatewayAttachment: t.Optional(t.Intersect([AnalysisComponentSchema, t.Unknown()])),
    ComponentAccount: t.Optional(t.Intersect([ComponentAccountSchema, t.Unknown()])),
    ComponentRegion: t.Optional(t.Intersect([ComponentRegionSchema, t.Unknown()])),
    FirewallStatelessRule: t.Optional(t.Intersect([FirewallStatelessRuleSchema, t.Unknown()])),
    FirewallStatefulRule: t.Optional(t.Intersect([FirewallStatefulRuleSchema, t.Unknown()])),
  },
  {
    description:
      'Describes an explanation code for an unreachable path. For more information, see <a href="https://docs.aws.amazon.com/vpc/latest/reachability/explanation-codes.html">Reachability Analyzer explanation codes</a>.',
  },
)

export const ExplanationListSchema = t.Array(t.Intersect([ExplanationSchema, t.Unknown()]))

export const PathComponentSchema = t.Object(
  {
    SequenceNumber: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    AclRule: t.Optional(t.Intersect([AnalysisAclRuleSchema, t.Unknown()])),
    AttachedTo: t.Optional(t.Intersect([AnalysisComponentSchema, t.Unknown()])),
    Component: t.Optional(t.Intersect([AnalysisComponentSchema, t.Unknown()])),
    DestinationVpc: t.Optional(t.Intersect([AnalysisComponentSchema, t.Unknown()])),
    OutboundHeader: t.Optional(t.Intersect([AnalysisPacketHeaderSchema, t.Unknown()])),
    InboundHeader: t.Optional(t.Intersect([AnalysisPacketHeaderSchema, t.Unknown()])),
    RouteTableRoute: t.Optional(t.Intersect([AnalysisRouteTableRouteSchema, t.Unknown()])),
    SecurityGroupRule: t.Optional(t.Intersect([AnalysisSecurityGroupRuleSchema, t.Unknown()])),
    SourceVpc: t.Optional(t.Intersect([AnalysisComponentSchema, t.Unknown()])),
    Subnet: t.Optional(t.Intersect([AnalysisComponentSchema, t.Unknown()])),
    Vpc: t.Optional(t.Intersect([AnalysisComponentSchema, t.Unknown()])),
    AdditionalDetails: t.Optional(t.Intersect([AdditionalDetailListSchema, t.Unknown()])),
    TransitGateway: t.Optional(t.Intersect([AnalysisComponentSchema, t.Unknown()])),
    TransitGatewayRouteTableRoute: t.Optional(
      t.Intersect([TransitGatewayRouteTableRouteSchema, t.Unknown()]),
    ),
    Explanations: t.Optional(t.Intersect([ExplanationListSchema, t.Unknown()])),
    ElasticLoadBalancerListener: t.Optional(t.Intersect([AnalysisComponentSchema, t.Unknown()])),
    FirewallStatelessRule: t.Optional(t.Intersect([FirewallStatelessRuleSchema, t.Unknown()])),
    FirewallStatefulRule: t.Optional(t.Intersect([FirewallStatefulRuleSchema, t.Unknown()])),
    ServiceName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'Describes a path component.' },
)

export const PathComponentListSchema = t.Array(t.Intersect([PathComponentSchema, t.Unknown()]))

export const AlternatePathHintSchema = t.Object(
  {
    ComponentId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ComponentArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'Describes an potential intermediate component of a feasible path.' },
)

export const AlternatePathHintListSchema = t.Array(
  t.Intersect([AlternatePathHintSchema, t.Unknown()]),
)

export const NetworkInsightsAnalysisSchema = t.Object(
  {
    NetworkInsightsAnalysisId: t.Optional(
      t.Intersect([NetworkInsightsAnalysisIdSchema, t.Unknown()]),
    ),
    NetworkInsightsAnalysisArn: t.Optional(t.Intersect([ResourceArnSchema, t.Unknown()])),
    NetworkInsightsPathId: t.Optional(t.Intersect([NetworkInsightsPathIdSchema, t.Unknown()])),
    AdditionalAccounts: t.Optional(t.Intersect([ValueStringListSchema, t.Unknown()])),
    FilterInArns: t.Optional(t.Intersect([ArnListSchema, t.Unknown()])),
    StartDate: t.Optional(t.Intersect([MillisecondDateTimeSchema, t.Unknown()])),
    Status: t.Optional(t.Intersect([AnalysisStatusSchema, t.Unknown()])),
    StatusMessage: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    WarningMessage: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    NetworkPathFound: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    ForwardPathComponents: t.Optional(t.Intersect([PathComponentListSchema, t.Unknown()])),
    ReturnPathComponents: t.Optional(t.Intersect([PathComponentListSchema, t.Unknown()])),
    Explanations: t.Optional(t.Intersect([ExplanationListSchema, t.Unknown()])),
    AlternatePathHints: t.Optional(t.Intersect([AlternatePathHintListSchema, t.Unknown()])),
    SuggestedAccounts: t.Optional(t.Intersect([ValueStringListSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
  },
  { description: 'Describes a network insights analysis.' },
)

export const NetworkInsightsAnalysisListSchema = t.Array(
  t.Intersect([NetworkInsightsAnalysisSchema, t.Unknown()]),
)

export const DescribeNetworkInsightsAnalysesResultSchema = t.Object({
  NetworkInsightsAnalyses: t.Optional(
    t.Intersect([NetworkInsightsAnalysisListSchema, t.Unknown()]),
  ),
  NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const NetworkInsightsPathListSchema = t.Array(
  t.Intersect([NetworkInsightsPathSchema, t.Unknown()]),
)

export const DescribeNetworkInsightsPathsResultSchema = t.Object({
  NetworkInsightsPaths: t.Optional(t.Intersect([NetworkInsightsPathListSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const DescribeNetworkInterfaceAttributeResultSchema = t.Object(
  {
    Attachment: t.Optional(t.Intersect([NetworkInterfaceAttachmentSchema, t.Unknown()])),
    Description: t.Optional(t.Intersect([AttributeValueSchema, t.Unknown()])),
    Groups: t.Optional(t.Intersect([GroupIdentifierListSchema, t.Unknown()])),
    NetworkInterfaceId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    SourceDestCheck: t.Optional(t.Intersect([AttributeBooleanValueSchema, t.Unknown()])),
  },
  {
    example: { NetworkInterfaceId: 'eni-686ea200', SourceDestCheck: { Value: true } },
    description: 'Contains the output of DescribeNetworkInterfaceAttribute.',
  },
)

export const NetworkInterfacePermissionListSchema = t.Array(
  t.Intersect([NetworkInterfacePermissionSchema, t.Unknown()]),
)

export const DescribeNetworkInterfacePermissionsResultSchema = t.Object(
  {
    NetworkInterfacePermissions: t.Optional(
      t.Intersect([NetworkInterfacePermissionListSchema, t.Unknown()]),
    ),
    NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'Contains the output for DescribeNetworkInterfacePermissions.' },
)

export const NetworkInterfacePermissionIdSchema = t.String()

export const NetworkInterfaceListSchema = t.Array(
  t.Intersect([NetworkInterfaceSchema, t.Unknown()]),
)

export const DescribeNetworkInterfacesResultSchema = t.Object(
  {
    NetworkInterfaces: t.Optional(t.Intersect([NetworkInterfaceListSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  {
    example: {
      NetworkInterfaces: [
        {
          Association: {
            AssociationId: 'eipassoc-0fbb766a',
            IpOwnerId: '123456789012',
            PublicDnsName: 'ec2-203-0-113-12.compute-1.amazonaws.com',
            PublicIp: '203.0.113.12',
          },
          Attachment: {
            AttachTime: '2013-11-30T23:36:42.000Z',
            AttachmentId: 'eni-attach-66c4350a',
            DeleteOnTermination: false,
            DeviceIndex: 1,
            InstanceId: 'i-1234567890abcdef0',
            InstanceOwnerId: '123456789012',
            Status: 'attached',
          },
          AvailabilityZone: 'us-east-1d',
          Description: 'my network interface',
          Groups: [{ GroupId: 'sg-8637d3e3', GroupName: 'default' }],
          MacAddress: '02:2f:8f:b0:cf:75',
          NetworkInterfaceId: 'eni-e5aa89a3',
          OwnerId: '123456789012',
          PrivateDnsName: 'ip-10-0-1-17.ec2.internal',
          PrivateIpAddress: '10.0.1.17',
          PrivateIpAddresses: [
            {
              Association: {
                AssociationId: 'eipassoc-0fbb766a',
                IpOwnerId: '123456789012',
                PublicDnsName: 'ec2-203-0-113-12.compute-1.amazonaws.com',
                PublicIp: '203.0.113.12',
              },
              Primary: true,
              PrivateDnsName: 'ip-10-0-1-17.ec2.internal',
              PrivateIpAddress: '10.0.1.17',
            },
          ],
          RequesterManaged: false,
          SourceDestCheck: true,
          Status: 'in-use',
          SubnetId: 'subnet-b61f49f0',
          TagSet: [],
          VpcId: 'vpc-a01106c2',
        },
      ],
    },
  },
)

export const PlacementGroupListSchema = t.Array(t.Intersect([PlacementGroupSchema, t.Unknown()]))

export const DescribePlacementGroupsResultSchema = t.Object({
  PlacementGroups: t.Optional(t.Intersect([PlacementGroupListSchema, t.Unknown()])),
})

export const PrefixListSchema = t.Object(
  {
    Cidrs: t.Optional(t.Intersect([ValueStringListSchema, t.Unknown()])),
    PrefixListId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    PrefixListName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'Describes prefixes for Amazon Web Services services.' },
)

export const PrefixListSetSchema = t.Array(t.Intersect([PrefixListSchema, t.Unknown()]))

export const DescribePrefixListsResultSchema = t.Object({
  NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  PrefixLists: t.Optional(t.Intersect([PrefixListSetSchema, t.Unknown()])),
})

export const PrincipalIdFormatSchema = t.Object(
  {
    Arn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Statuses: t.Optional(t.Intersect([IdFormatListSchema, t.Unknown()])),
  },
  { description: 'PrincipalIdFormat description' },
)

export const PrincipalIdFormatListSchema = t.Array(
  t.Intersect([PrincipalIdFormatSchema, t.Unknown()]),
)

export const DescribePrincipalIdFormatResultSchema = t.Object({
  Principals: t.Optional(t.Intersect([PrincipalIdFormatListSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const PublicIpv4PoolRangeSchema = t.Object(
  {
    FirstAddress: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    LastAddress: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    AddressCount: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    AvailableAddressCount: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
  },
  { description: 'Describes an address range of an IPv4 address pool.' },
)

export const PublicIpv4PoolRangeSetSchema = t.Array(
  t.Intersect([PublicIpv4PoolRangeSchema, t.Unknown()]),
)

export const PublicIpv4PoolSchema = t.Object(
  {
    PoolId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Description: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    PoolAddressRanges: t.Optional(t.Intersect([PublicIpv4PoolRangeSetSchema, t.Unknown()])),
    TotalAddressCount: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    TotalAvailableAddressCount: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    NetworkBorderGroup: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
  },
  { description: 'Describes an IPv4 address pool.' },
)

export const PublicIpv4PoolSetSchema = t.Array(t.Intersect([PublicIpv4PoolSchema, t.Unknown()]))

export const DescribePublicIpv4PoolsResultSchema = t.Object({
  PublicIpv4Pools: t.Optional(t.Intersect([PublicIpv4PoolSetSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const RegionSchema = t.Object(
  {
    Endpoint: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    RegionName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    OptInStatus: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'Describes a Region.' },
)

export const RegionListSchema = t.Array(t.Intersect([RegionSchema, t.Unknown()]))

export const DescribeRegionsResultSchema = t.Object(
  { Regions: t.Optional(t.Intersect([RegionListSchema, t.Unknown()])) },
  {
    example: {
      Regions: [
        { Endpoint: 'ec2.ap-south-1.amazonaws.com', RegionName: 'ap-south-1' },
        { Endpoint: 'ec2.eu-west-1.amazonaws.com', RegionName: 'eu-west-1' },
        { Endpoint: 'ec2.ap-southeast-1.amazonaws.com', RegionName: 'ap-southeast-1' },
        { Endpoint: 'ec2.ap-southeast-2.amazonaws.com', RegionName: 'ap-southeast-2' },
        { Endpoint: 'ec2.eu-central-1.amazonaws.com', RegionName: 'eu-central-1' },
        { Endpoint: 'ec2.ap-northeast-2.amazonaws.com', RegionName: 'ap-northeast-2' },
        { Endpoint: 'ec2.ap-northeast-1.amazonaws.com', RegionName: 'ap-northeast-1' },
        { Endpoint: 'ec2.us-east-1.amazonaws.com', RegionName: 'us-east-1' },
        { Endpoint: 'ec2.sa-east-1.amazonaws.com', RegionName: 'sa-east-1' },
        { Endpoint: 'ec2.us-west-1.amazonaws.com', RegionName: 'us-west-1' },
        { Endpoint: 'ec2.us-west-2.amazonaws.com', RegionName: 'us-west-2' },
      ],
    },
  },
)

export const ReplaceRootVolumeTasksSchema = t.Array(
  t.Intersect([ReplaceRootVolumeTaskSchema, t.Unknown()]),
)

export const DescribeReplaceRootVolumeTasksResultSchema = t.Object({
  ReplaceRootVolumeTasks: t.Optional(t.Intersect([ReplaceRootVolumeTasksSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const FloatSchema = t.Number({ format: 'float' })

export const RIProductDescriptionSchema = t.UnionEnum(
  ['Linux/UNIX', 'Linux/UNIX (Amazon VPC)', 'Windows', 'Windows (Amazon VPC)'],
  { default: undefined },
)

export const ReservedInstanceStateSchema = t.UnionEnum(
  ['payment-pending', 'active', 'payment-failed', 'retired', 'queued', 'queued-deleted'],
  { default: undefined },
)

export const OfferingClassTypeSchema = t.UnionEnum(['standard', 'convertible'], {
  default: undefined,
})

export const OfferingTypeValuesSchema = t.UnionEnum(
  [
    'Heavy Utilization',
    'Medium Utilization',
    'Light Utilization',
    'No Upfront',
    'Partial Upfront',
    'All Upfront',
  ],
  { default: undefined },
)

export const RecurringChargeFrequencySchema = t.Literal('Hourly')

export const RecurringChargeSchema = t.Object(
  {
    Amount: t.Optional(t.Intersect([DoubleSchema, t.Unknown()])),
    Frequency: t.Optional(t.Intersect([RecurringChargeFrequencySchema, t.Unknown()])),
  },
  { description: 'Describes a recurring charge.' },
)

export const RecurringChargesListSchema = t.Array(t.Intersect([RecurringChargeSchema, t.Unknown()]))

export const ScopeSchema = t.UnionEnum(['Availability Zone', 'Region'], { default: undefined })

export const ReservedInstancesSchema = t.Object(
  {
    AvailabilityZone: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Duration: t.Optional(t.Intersect([LongSchema, t.Unknown()])),
    End: t.Optional(t.Intersect([DateTimeSchema, t.Unknown()])),
    FixedPrice: t.Optional(t.Intersect([FloatSchema, t.Unknown()])),
    InstanceCount: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    InstanceType: t.Optional(t.Intersect([InstanceTypeSchema, t.Unknown()])),
    ProductDescription: t.Optional(t.Intersect([RIProductDescriptionSchema, t.Unknown()])),
    ReservedInstancesId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Start: t.Optional(t.Intersect([DateTimeSchema, t.Unknown()])),
    State: t.Optional(t.Intersect([ReservedInstanceStateSchema, t.Unknown()])),
    UsagePrice: t.Optional(t.Intersect([FloatSchema, t.Unknown()])),
    CurrencyCode: t.Optional(t.Intersect([CurrencyCodeValuesSchema, t.Unknown()])),
    InstanceTenancy: t.Optional(t.Intersect([TenancySchema, t.Unknown()])),
    OfferingClass: t.Optional(t.Intersect([OfferingClassTypeSchema, t.Unknown()])),
    OfferingType: t.Optional(t.Intersect([OfferingTypeValuesSchema, t.Unknown()])),
    RecurringCharges: t.Optional(t.Intersect([RecurringChargesListSchema, t.Unknown()])),
    Scope: t.Optional(t.Intersect([ScopeSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
  },
  { description: 'Describes a Reserved Instance.' },
)

export const ReservedInstancesListSchema = t.Array(
  t.Intersect([ReservedInstancesSchema, t.Unknown()]),
)

export const DescribeReservedInstancesResultSchema = t.Object(
  { ReservedInstances: t.Optional(t.Intersect([ReservedInstancesListSchema, t.Unknown()])) },
  { description: 'Contains the output for DescribeReservedInstances.' },
)

export const DescribeReservedInstancesListingsResultSchema = t.Object(
  {
    ReservedInstancesListings: t.Optional(
      t.Intersect([ReservedInstancesListingListSchema, t.Unknown()]),
    ),
  },
  { description: 'Contains the output of DescribeReservedInstancesListings.' },
)

export const ReservedInstancesConfigurationSchema = t.Object(
  {
    AvailabilityZone: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    InstanceCount: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    InstanceType: t.Optional(t.Intersect([InstanceTypeSchema, t.Unknown()])),
    Platform: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Scope: t.Optional(t.Intersect([ScopeSchema, t.Unknown()])),
  },
  { description: 'Describes the configuration settings for the modified Reserved Instances.' },
)

export const ReservedInstancesModificationResultSchema = t.Object(
  {
    ReservedInstancesId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    TargetConfiguration: t.Optional(
      t.Intersect([ReservedInstancesConfigurationSchema, t.Unknown()]),
    ),
  },
  { description: 'Describes the modification request/s.' },
)

export const ReservedInstancesModificationResultListSchema = t.Array(
  t.Intersect([ReservedInstancesModificationResultSchema, t.Unknown()]),
)

export const ReservedInstancesIdSchema = t.Object(
  { ReservedInstancesId: t.Optional(t.Intersect([StringSchema, t.Unknown()])) },
  { description: 'Describes the ID of a Reserved Instance.' },
)

export const ReservedIntancesIdsSchema = t.Array(
  t.Intersect([ReservedInstancesIdSchema, t.Unknown()]),
)

export const ReservedInstancesModificationSchema = t.Object(
  {
    ClientToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    CreateDate: t.Optional(t.Intersect([DateTimeSchema, t.Unknown()])),
    EffectiveDate: t.Optional(t.Intersect([DateTimeSchema, t.Unknown()])),
    ModificationResults: t.Optional(
      t.Intersect([ReservedInstancesModificationResultListSchema, t.Unknown()]),
    ),
    ReservedInstancesIds: t.Optional(t.Intersect([ReservedIntancesIdsSchema, t.Unknown()])),
    ReservedInstancesModificationId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Status: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    StatusMessage: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    UpdateDate: t.Optional(t.Intersect([DateTimeSchema, t.Unknown()])),
  },
  { description: 'Describes a Reserved Instance modification.' },
)

export const ReservedInstancesModificationListSchema = t.Array(
  t.Intersect([ReservedInstancesModificationSchema, t.Unknown()]),
)

export const DescribeReservedInstancesModificationsResultSchema = t.Object(
  {
    NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ReservedInstancesModifications: t.Optional(
      t.Intersect([ReservedInstancesModificationListSchema, t.Unknown()]),
    ),
  },
  { description: 'Contains the output of DescribeReservedInstancesModifications.' },
)

export const ReservedInstancesModificationIdSchema = t.String()

export const PricingDetailSchema = t.Object(
  {
    Count: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    Price: t.Optional(t.Intersect([DoubleSchema, t.Unknown()])),
  },
  { description: 'Describes a Reserved Instance offering.' },
)

export const PricingDetailsListSchema = t.Array(t.Intersect([PricingDetailSchema, t.Unknown()]))

export const ReservedInstancesOfferingSchema = t.Object(
  {
    AvailabilityZone: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Duration: t.Optional(t.Intersect([LongSchema, t.Unknown()])),
    FixedPrice: t.Optional(t.Intersect([FloatSchema, t.Unknown()])),
    InstanceType: t.Optional(t.Intersect([InstanceTypeSchema, t.Unknown()])),
    ProductDescription: t.Optional(t.Intersect([RIProductDescriptionSchema, t.Unknown()])),
    ReservedInstancesOfferingId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    UsagePrice: t.Optional(t.Intersect([FloatSchema, t.Unknown()])),
    CurrencyCode: t.Optional(t.Intersect([CurrencyCodeValuesSchema, t.Unknown()])),
    InstanceTenancy: t.Optional(t.Intersect([TenancySchema, t.Unknown()])),
    Marketplace: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    OfferingClass: t.Optional(t.Intersect([OfferingClassTypeSchema, t.Unknown()])),
    OfferingType: t.Optional(t.Intersect([OfferingTypeValuesSchema, t.Unknown()])),
    PricingDetails: t.Optional(t.Intersect([PricingDetailsListSchema, t.Unknown()])),
    RecurringCharges: t.Optional(t.Intersect([RecurringChargesListSchema, t.Unknown()])),
    Scope: t.Optional(t.Intersect([ScopeSchema, t.Unknown()])),
  },
  { description: 'Describes a Reserved Instance offering.' },
)

export const ReservedInstancesOfferingListSchema = t.Array(
  t.Intersect([ReservedInstancesOfferingSchema, t.Unknown()]),
)

export const DescribeReservedInstancesOfferingsResultSchema = t.Object(
  {
    ReservedInstancesOfferings: t.Optional(
      t.Intersect([ReservedInstancesOfferingListSchema, t.Unknown()]),
    ),
    NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'Contains the output of DescribeReservedInstancesOfferings.' },
)

export const RouteTableListSchema = t.Array(t.Intersect([RouteTableSchema, t.Unknown()]))

export const DescribeRouteTablesResultSchema = t.Object(
  {
    RouteTables: t.Optional(t.Intersect([RouteTableListSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  {
    example: {
      RouteTables: [
        {
          Associations: [
            {
              Main: true,
              RouteTableAssociationId: 'rtbassoc-d8ccddba',
              RouteTableId: 'rtb-1f382e7d',
            },
          ],
          PropagatingVgws: [],
          RouteTableId: 'rtb-1f382e7d',
          Routes: [{ DestinationCidrBlock: '10.0.0.0/16', GatewayId: 'local', State: 'active' }],
          Tags: [],
          VpcId: 'vpc-a01106c2',
        },
      ],
    },
    description: 'Contains the output of DescribeRouteTables.',
  },
)

export const OccurrenceDaySetSchema = t.Array(t.Intersect([IntegerSchema, t.Unknown()]))

export const ScheduledInstanceRecurrenceSchema = t.Object(
  {
    Frequency: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Interval: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    OccurrenceDaySet: t.Optional(t.Intersect([OccurrenceDaySetSchema, t.Unknown()])),
    OccurrenceRelativeToEnd: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    OccurrenceUnit: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'Describes the recurring schedule for a Scheduled Instance.' },
)

export const ScheduledInstanceAvailabilitySchema = t.Object(
  {
    AvailabilityZone: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    AvailableInstanceCount: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    FirstSlotStartTime: t.Optional(t.Intersect([DateTimeSchema, t.Unknown()])),
    HourlyPrice: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    InstanceType: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    MaxTermDurationInDays: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    MinTermDurationInDays: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    NetworkPlatform: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Platform: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    PurchaseToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Recurrence: t.Optional(t.Intersect([ScheduledInstanceRecurrenceSchema, t.Unknown()])),
    SlotDurationInHours: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    TotalScheduledInstanceHours: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
  },
  { description: 'Describes a schedule that is available for your Scheduled Instances.' },
)

export const ScheduledInstanceAvailabilitySetSchema = t.Array(
  t.Intersect([ScheduledInstanceAvailabilitySchema, t.Unknown()]),
)

export const DescribeScheduledInstanceAvailabilityResultSchema = t.Object(
  {
    NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ScheduledInstanceAvailabilitySet: t.Optional(
      t.Intersect([ScheduledInstanceAvailabilitySetSchema, t.Unknown()]),
    ),
  },
  {
    example: {
      ScheduledInstanceAvailabilitySet: [
        {
          AvailabilityZone: 'us-west-2b',
          AvailableInstanceCount: 20,
          FirstSlotStartTime: '2016-01-31T00:00:00Z',
          HourlyPrice: '0.095',
          InstanceType: 'c4.large',
          MaxTermDurationInDays: 366,
          MinTermDurationInDays: 366,
          NetworkPlatform: 'EC2-VPC',
          Platform: 'Linux/UNIX',
          PurchaseToken: 'eyJ2IjoiMSIsInMiOjEsImMiOi...',
          Recurrence: {
            Frequency: 'Weekly',
            Interval: 1,
            OccurrenceDaySet: [1],
            OccurrenceRelativeToEnd: false,
          },
          SlotDurationInHours: 23,
          TotalScheduledInstanceHours: 1219,
        },
      ],
    },
    description: 'Contains the output of DescribeScheduledInstanceAvailability.',
  },
)

export const OccurrenceDayRequestSetSchema = t.Array(t.Intersect([IntegerSchema, t.Unknown()]))

export const ScheduledInstanceSchema = t.Object(
  {
    AvailabilityZone: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    CreateDate: t.Optional(t.Intersect([DateTimeSchema, t.Unknown()])),
    HourlyPrice: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    InstanceCount: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    InstanceType: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    NetworkPlatform: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    NextSlotStartTime: t.Optional(t.Intersect([DateTimeSchema, t.Unknown()])),
    Platform: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    PreviousSlotEndTime: t.Optional(t.Intersect([DateTimeSchema, t.Unknown()])),
    Recurrence: t.Optional(t.Intersect([ScheduledInstanceRecurrenceSchema, t.Unknown()])),
    ScheduledInstanceId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    SlotDurationInHours: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    TermEndDate: t.Optional(t.Intersect([DateTimeSchema, t.Unknown()])),
    TermStartDate: t.Optional(t.Intersect([DateTimeSchema, t.Unknown()])),
    TotalScheduledInstanceHours: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
  },
  { description: 'Describes a Scheduled Instance.' },
)

export const ScheduledInstanceSetSchema = t.Array(
  t.Intersect([ScheduledInstanceSchema, t.Unknown()]),
)

export const DescribeScheduledInstancesResultSchema = t.Object(
  {
    NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ScheduledInstanceSet: t.Optional(t.Intersect([ScheduledInstanceSetSchema, t.Unknown()])),
  },
  {
    example: {
      ScheduledInstanceSet: [
        {
          AvailabilityZone: 'us-west-2b',
          CreateDate: '2016-01-25T21:43:38.612Z',
          HourlyPrice: '0.095',
          InstanceCount: 1,
          InstanceType: 'c4.large',
          NetworkPlatform: 'EC2-VPC',
          NextSlotStartTime: '2016-01-31T09:00:00Z',
          Platform: 'Linux/UNIX',
          Recurrence: {
            Frequency: 'Weekly',
            Interval: 1,
            OccurrenceDaySet: [1],
            OccurrenceRelativeToEnd: false,
            OccurrenceUnit: '',
          },
          ScheduledInstanceId: 'sci-1234-1234-1234-1234-123456789012',
          SlotDurationInHours: 32,
          TermEndDate: '2017-01-31T09:00:00Z',
          TermStartDate: '2016-01-31T09:00:00Z',
          TotalScheduledInstanceHours: 1696,
        },
      ],
    },
    description: 'Contains the output of DescribeScheduledInstances.',
  },
)

export const ScheduledInstanceIdSchema = t.String()

export const SecurityGroupReferenceSchema = t.Object(
  {
    GroupId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ReferencingVpcId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    VpcPeeringConnectionId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'Describes a VPC with a security group that references your security group.' },
)

export const SecurityGroupReferencesSchema = t.Array(
  t.Intersect([SecurityGroupReferenceSchema, t.Unknown()]),
)

export const DescribeSecurityGroupReferencesResultSchema = t.Object(
  {
    SecurityGroupReferenceSet: t.Optional(
      t.Intersect([SecurityGroupReferencesSchema, t.Unknown()]),
    ),
  },
  {
    example: {
      SecurityGroupReferenceSet: [
        {
          GroupId: 'sg-903004f8',
          ReferencingVpcId: 'vpc-1a2b3c4d',
          VpcPeeringConnectionId: 'pcx-b04deed9',
        },
      ],
    },
  },
)

export const DescribeSecurityGroupRulesResultSchema = t.Object({
  SecurityGroupRules: t.Optional(t.Intersect([SecurityGroupRuleListSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const IpPermissionListSchema = t.Array(t.Intersect([IpPermissionSchema, t.Unknown()]))

export const SecurityGroupSchema = t.Object(
  {
    Description: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    GroupName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    IpPermissions: t.Optional(t.Intersect([IpPermissionListSchema, t.Unknown()])),
    OwnerId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    GroupId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    IpPermissionsEgress: t.Optional(t.Intersect([IpPermissionListSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
    VpcId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'Describes a security group.' },
)

export const SecurityGroupListSchema = t.Array(t.Intersect([SecurityGroupSchema, t.Unknown()]))

export const DescribeSecurityGroupsResultSchema = t.Object(
  {
    SecurityGroups: t.Optional(t.Intersect([SecurityGroupListSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { example: {} },
)

export const CreateVolumePermissionSchema = t.Object(
  {
    Group: t.Optional(t.Intersect([PermissionGroupSchema, t.Unknown()])),
    UserId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  {
    description:
      'Describes the user or group to be added or removed from the list of create volume permissions for a volume.',
  },
)

export const CreateVolumePermissionListSchema = t.Array(
  t.Intersect([CreateVolumePermissionSchema, t.Unknown()]),
)

export const DescribeSnapshotAttributeResultSchema = t.Object(
  {
    CreateVolumePermissions: t.Optional(
      t.Intersect([CreateVolumePermissionListSchema, t.Unknown()]),
    ),
    ProductCodes: t.Optional(t.Intersect([ProductCodeListSchema, t.Unknown()])),
    SnapshotId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { example: { CreateVolumePermissions: [], SnapshotId: 'snap-066877671789bd71b' } },
)

export const TieringOperationStatusSchema = t.UnionEnum(
  [
    'archival-in-progress',
    'archival-completed',
    'archival-failed',
    'temporary-restore-in-progress',
    'temporary-restore-completed',
    'temporary-restore-failed',
    'permanent-restore-in-progress',
    'permanent-restore-completed',
    'permanent-restore-failed',
  ],
  { default: undefined },
)

export const SnapshotTierStatusSchema = t.Object(
  {
    SnapshotId: t.Optional(t.Intersect([SnapshotIdSchema, t.Unknown()])),
    VolumeId: t.Optional(t.Intersect([VolumeIdSchema, t.Unknown()])),
    Status: t.Optional(t.Intersect([SnapshotStateSchema, t.Unknown()])),
    OwnerId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
    StorageTier: t.Optional(t.Intersect([StorageTierSchema, t.Unknown()])),
    LastTieringStartTime: t.Optional(t.Intersect([MillisecondDateTimeSchema, t.Unknown()])),
    LastTieringProgress: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    LastTieringOperationStatus: t.Optional(
      t.Intersect([TieringOperationStatusSchema, t.Unknown()]),
    ),
    LastTieringOperationStatusDetail: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ArchivalCompleteTime: t.Optional(t.Intersect([MillisecondDateTimeSchema, t.Unknown()])),
    RestoreExpiryTime: t.Optional(t.Intersect([MillisecondDateTimeSchema, t.Unknown()])),
  },
  { description: "Provides information about a snapshot's storage tier." },
)

export const SnapshotTierStatusSetSchema = t.Array(
  t.Intersect([SnapshotTierStatusSchema, t.Unknown()]),
)

export const DescribeSnapshotTierStatusResultSchema = t.Object({
  SnapshotTierStatuses: t.Optional(t.Intersect([SnapshotTierStatusSetSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const SnapshotListSchema = t.Array(t.Intersect([SnapshotSchema, t.Unknown()]))

export const DescribeSnapshotsResultSchema = t.Object(
  {
    Snapshots: t.Optional(t.Intersect([SnapshotListSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  {
    example: {
      NextToken: '',
      Snapshots: [
        {
          Description: 'This is my copied snapshot.',
          OwnerId: 12345678910,
          Progress: '87%',
          SnapshotId: 'snap-066877671789bd71b',
          StartTime: '2014-02-28T21:37:27.000Z',
          State: 'pending',
          VolumeId: 'vol-1234567890abcdef0',
          VolumeSize: 8,
        },
      ],
    },
  },
)

export const DescribeSpotDatafeedSubscriptionResultSchema = t.Object(
  {
    SpotDatafeedSubscription: t.Optional(
      t.Intersect([SpotDatafeedSubscriptionSchema, t.Unknown()]),
    ),
  },
  {
    example: {
      SpotDatafeedSubscription: {
        Bucket: 'my-s3-bucket',
        OwnerId: '123456789012',
        Prefix: 'spotdata',
        State: 'Active',
      },
    },
    description: 'Contains the output of DescribeSpotDatafeedSubscription.',
  },
)

export const DescribeSpotFleetInstancesResponseSchema = t.Object(
  {
    ActiveInstances: t.Optional(t.Intersect([ActiveInstanceSetSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    SpotFleetRequestId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  {
    example: {
      ActiveInstances: [
        {
          InstanceId: 'i-1234567890abcdef0',
          InstanceType: 'm3.medium',
          SpotInstanceRequestId: 'sir-08b93456',
        },
      ],
      SpotFleetRequestId: 'sfr-73fbd2ce-aa30-494c-8788-1cee4EXAMPLE',
    },
    description: 'Contains the output of DescribeSpotFleetInstances.',
  },
)

export const EventTypeSchema = t.UnionEnum(
  ['instanceChange', 'fleetRequestChange', 'error', 'information'],
  { default: undefined },
)

export const HistoryRecordSchema = t.Object(
  {
    EventInformation: t.Optional(t.Intersect([EventInformationSchema, t.Unknown()])),
    EventType: t.Optional(t.Intersect([EventTypeSchema, t.Unknown()])),
    Timestamp: t.Optional(t.Intersect([DateTimeSchema, t.Unknown()])),
  },
  { description: 'Describes an event in the history of the Spot Fleet request.' },
)

export const HistoryRecordsSchema = t.Array(t.Intersect([HistoryRecordSchema, t.Unknown()]))

export const DescribeSpotFleetRequestHistoryResponseSchema = t.Object(
  {
    HistoryRecords: t.Optional(t.Intersect([HistoryRecordsSchema, t.Unknown()])),
    LastEvaluatedTime: t.Optional(t.Intersect([DateTimeSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    SpotFleetRequestId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    StartTime: t.Optional(t.Intersect([DateTimeSchema, t.Unknown()])),
  },
  {
    example: {
      HistoryRecords: [
        {
          EventInformation: { EventSubType: 'submitted' },
          EventType: 'fleetRequestChange',
          Timestamp: '2015-05-26T23:17:20.697Z',
        },
        {
          EventInformation: { EventSubType: 'active' },
          EventType: 'fleetRequestChange',
          Timestamp: '2015-05-26T23:17:20.873Z',
        },
        {
          EventInformation: { EventSubType: 'launched', InstanceId: 'i-1234567890abcdef0' },
          EventType: 'instanceChange',
          Timestamp: '2015-05-26T23:21:21.712Z',
        },
        {
          EventInformation: { EventSubType: 'launched', InstanceId: 'i-1234567890abcdef1' },
          EventType: 'instanceChange',
          Timestamp: '2015-05-26T23:21:21.816Z',
        },
      ],
      NextToken:
        'CpHNsscimcV5oH7bSbub03CI2Qms5+ypNpNm+53MNlR0YcXAkp0xFlfKf91yVxSExmbtma3awYxMFzNA663ZskT0AHtJ6TCb2Z8bQC2EnZgyELbymtWPfpZ1ZbauVg+P+TfGlWxWWB/Vr5dk5d4LfdgA/DRAHUrYgxzrEXAMPLE=',
      SpotFleetRequestId: 'sfr-73fbd2ce-aa30-494c-8788-1cee4EXAMPLE',
      StartTime: '2015-05-26T00:00:00Z',
    },
    description: 'Contains the output of DescribeSpotFleetRequestHistory.',
  },
)

export const ActivityStatusSchema = t.UnionEnum(
  ['error', 'pending_fulfillment', 'pending_termination', 'fulfilled'],
  { default: undefined },
)

export const AllocationStrategySchema = t.UnionEnum(
  [
    'lowestPrice',
    'diversified',
    'capacityOptimized',
    'capacityOptimizedPrioritized',
    'priceCapacityOptimized',
  ],
  { default: undefined },
)

export const OnDemandAllocationStrategySchema = t.UnionEnum(['lowestPrice', 'prioritized'], {
  default: undefined,
})

export const ReplacementStrategySchema = t.UnionEnum(['launch', 'launch-before-terminate'], {
  default: undefined,
})

export const SpotCapacityRebalanceSchema = t.Object(
  {
    ReplacementStrategy: t.Optional(t.Intersect([ReplacementStrategySchema, t.Unknown()])),
    TerminationDelay: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
  },
  {
    description:
      'The Spot Instance replacement strategy to use when Amazon EC2 emits a signal that your Spot Instance is at an elevated risk of being interrupted. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/spot-fleet-capacity-rebalance.html">Capacity rebalancing</a> in the <i>Amazon EC2 User Guide for Linux Instances</i>.',
  },
)

export const SpotMaintenanceStrategiesSchema = t.Object(
  { CapacityRebalance: t.Optional(t.Intersect([SpotCapacityRebalanceSchema, t.Unknown()])) },
  {
    description:
      'The strategies for managing your Spot Instances that are at an elevated risk of being interrupted.',
  },
)

export const ExcessCapacityTerminationPolicySchema = t.UnionEnum(['noTermination', 'default'], {
  default: undefined,
})

export const IamInstanceProfileSpecificationSchema = t.Object(
  {
    Arn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Name: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'Describes an IAM instance profile.' },
)

export const SpotFleetMonitoringSchema = t.Object(
  { Enabled: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])) },
  { description: 'Describes whether monitoring is enabled.' },
)

export const InstanceNetworkInterfaceSpecificationSchema = t.Object(
  {
    AssociatePublicIpAddress: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    DeleteOnTermination: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    Description: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    DeviceIndex: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    Groups: t.Optional(t.Intersect([SecurityGroupIdStringListSchema, t.Unknown()])),
    Ipv6AddressCount: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    Ipv6Addresses: t.Optional(t.Intersect([InstanceIpv6AddressListSchema, t.Unknown()])),
    NetworkInterfaceId: t.Optional(t.Intersect([NetworkInterfaceIdSchema, t.Unknown()])),
    PrivateIpAddress: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    PrivateIpAddresses: t.Optional(
      t.Intersect([PrivateIpAddressSpecificationListSchema, t.Unknown()]),
    ),
    SecondaryPrivateIpAddressCount: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    SubnetId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    AssociateCarrierIpAddress: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    InterfaceType: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    NetworkCardIndex: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    Ipv4Prefixes: t.Optional(t.Intersect([Ipv4PrefixListSchema, t.Unknown()])),
    Ipv4PrefixCount: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    Ipv6Prefixes: t.Optional(t.Intersect([Ipv6PrefixListSchema, t.Unknown()])),
    Ipv6PrefixCount: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
  },
  { description: 'Describes a network interface.' },
)

export const InstanceNetworkInterfaceSpecificationListSchema = t.Array(
  t.Intersect([InstanceNetworkInterfaceSpecificationSchema, t.Unknown()]),
)

export const SpotPlacementSchema = t.Object(
  {
    AvailabilityZone: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    GroupName: t.Optional(t.Intersect([PlacementGroupNameSchema, t.Unknown()])),
    Tenancy: t.Optional(t.Intersect([TenancySchema, t.Unknown()])),
  },
  { description: 'Describes Spot Instance placement.' },
)

export const SpotFleetTagSpecificationSchema = t.Object(
  {
    ResourceType: t.Optional(t.Intersect([ResourceTypeSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
  },
  { description: 'The tags for a Spot Fleet resource.' },
)

export const SpotFleetTagSpecificationListSchema = t.Array(
  t.Intersect([SpotFleetTagSpecificationSchema, t.Unknown()]),
)

export const SpotFleetLaunchSpecificationSchema = t.Object(
  {
    SecurityGroups: t.Optional(t.Intersect([GroupIdentifierListSchema, t.Unknown()])),
    AddressingType: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    BlockDeviceMappings: t.Optional(t.Intersect([BlockDeviceMappingListSchema, t.Unknown()])),
    EbsOptimized: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    IamInstanceProfile: t.Optional(
      t.Intersect([IamInstanceProfileSpecificationSchema, t.Unknown()]),
    ),
    ImageId: t.Optional(t.Intersect([ImageIdSchema, t.Unknown()])),
    InstanceType: t.Optional(t.Intersect([InstanceTypeSchema, t.Unknown()])),
    KernelId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    KeyName: t.Optional(t.Intersect([KeyPairNameSchema, t.Unknown()])),
    Monitoring: t.Optional(t.Intersect([SpotFleetMonitoringSchema, t.Unknown()])),
    NetworkInterfaces: t.Optional(
      t.Intersect([InstanceNetworkInterfaceSpecificationListSchema, t.Unknown()]),
    ),
    Placement: t.Optional(t.Intersect([SpotPlacementSchema, t.Unknown()])),
    RamdiskId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    SpotPrice: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    SubnetId: t.Optional(t.Intersect([SubnetIdSchema, t.Unknown()])),
    UserData: t.Optional(t.Intersect([SensitiveUserDataSchema, t.Unknown()])),
    WeightedCapacity: t.Optional(t.Intersect([DoubleSchema, t.Unknown()])),
    TagSpecifications: t.Optional(t.Intersect([SpotFleetTagSpecificationListSchema, t.Unknown()])),
    InstanceRequirements: t.Optional(t.Intersect([InstanceRequirementsSchema, t.Unknown()])),
  },
  {
    description:
      'Describes the launch specification for one or more Spot Instances. If you include On-Demand capacity in your fleet request or want to specify an EFA network device, you can\'t use <code>SpotFleetLaunchSpecification</code>; you must use <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_LaunchTemplateConfig.html">LaunchTemplateConfig</a>.',
  },
)

export const LaunchSpecsListSchema = t.Array(
  t.Intersect([SpotFleetLaunchSpecificationSchema, t.Unknown()]),
)

export const LaunchTemplateOverridesSchema = t.Object(
  {
    InstanceType: t.Optional(t.Intersect([InstanceTypeSchema, t.Unknown()])),
    SpotPrice: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    SubnetId: t.Optional(t.Intersect([SubnetIdSchema, t.Unknown()])),
    AvailabilityZone: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    WeightedCapacity: t.Optional(t.Intersect([DoubleSchema, t.Unknown()])),
    Priority: t.Optional(t.Intersect([DoubleSchema, t.Unknown()])),
    InstanceRequirements: t.Optional(t.Intersect([InstanceRequirementsSchema, t.Unknown()])),
  },
  { description: 'Describes overrides for a launch template.' },
)

export const LaunchTemplateOverridesListSchema = t.Array(
  t.Intersect([LaunchTemplateOverridesSchema, t.Unknown()]),
)

export const LaunchTemplateConfigSchema = t.Object(
  {
    LaunchTemplateSpecification: t.Optional(
      t.Intersect([FleetLaunchTemplateSpecificationSchema, t.Unknown()]),
    ),
    Overrides: t.Optional(t.Intersect([LaunchTemplateOverridesListSchema, t.Unknown()])),
  },
  { description: 'Describes a launch template and overrides.' },
)

export const LaunchTemplateConfigListSchema = t.Array(
  t.Intersect([LaunchTemplateConfigSchema, t.Unknown()]),
)

export const ClassicLoadBalancerSchema = t.Object(
  { Name: t.Optional(t.Intersect([StringSchema, t.Unknown()])) },
  { description: 'Describes a Classic Load Balancer.' },
)

export const ClassicLoadBalancersSchema = t.Array(
  t.Intersect([ClassicLoadBalancerSchema, t.Unknown()]),
  { minItems: 1, maxItems: 5 },
)

export const ClassicLoadBalancersConfigSchema = t.Object(
  { ClassicLoadBalancers: t.Optional(t.Intersect([ClassicLoadBalancersSchema, t.Unknown()])) },
  {
    description:
      'Describes the Classic Load Balancers to attach to a Spot Fleet. Spot Fleet registers the running Spot Instances with these Classic Load Balancers.',
  },
)

export const TargetGroupSchema = t.Object(
  { Arn: t.Optional(t.Intersect([StringSchema, t.Unknown()])) },
  { description: 'Describes a load balancer target group.' },
)

export const TargetGroupsSchema = t.Array(t.Intersect([TargetGroupSchema, t.Unknown()]), {
  minItems: 1,
  maxItems: 5,
})

export const TargetGroupsConfigSchema = t.Object(
  { TargetGroups: t.Optional(t.Intersect([TargetGroupsSchema, t.Unknown()])) },
  {
    description:
      'Describes the target groups to attach to a Spot Fleet. Spot Fleet registers the running Spot Instances with these target groups.',
  },
)

export const LoadBalancersConfigSchema = t.Object(
  {
    ClassicLoadBalancersConfig: t.Optional(
      t.Intersect([ClassicLoadBalancersConfigSchema, t.Unknown()]),
    ),
    TargetGroupsConfig: t.Optional(t.Intersect([TargetGroupsConfigSchema, t.Unknown()])),
  },
  {
    description:
      'Describes the Classic Load Balancers and target groups to attach to a Spot Fleet request.',
  },
)

export const TagSpecificationListSchema = t.Array(
  t.Intersect([TagSpecificationSchema, t.Unknown()]),
)

export const SpotFleetRequestConfigDataSchema = t.Object(
  {
    AllocationStrategy: t.Optional(t.Intersect([AllocationStrategySchema, t.Unknown()])),
    OnDemandAllocationStrategy: t.Optional(
      t.Intersect([OnDemandAllocationStrategySchema, t.Unknown()]),
    ),
    SpotMaintenanceStrategies: t.Optional(
      t.Intersect([SpotMaintenanceStrategiesSchema, t.Unknown()]),
    ),
    ClientToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ExcessCapacityTerminationPolicy: t.Optional(
      t.Intersect([ExcessCapacityTerminationPolicySchema, t.Unknown()]),
    ),
    FulfilledCapacity: t.Optional(t.Intersect([DoubleSchema, t.Unknown()])),
    OnDemandFulfilledCapacity: t.Optional(t.Intersect([DoubleSchema, t.Unknown()])),
    IamFleetRole: t.Intersect([StringSchema, t.Unknown()]),
    LaunchSpecifications: t.Optional(t.Intersect([LaunchSpecsListSchema, t.Unknown()])),
    LaunchTemplateConfigs: t.Optional(t.Intersect([LaunchTemplateConfigListSchema, t.Unknown()])),
    SpotPrice: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    TargetCapacity: t.Intersect([IntegerSchema, t.Unknown()]),
    OnDemandTargetCapacity: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    OnDemandMaxTotalPrice: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    SpotMaxTotalPrice: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    TerminateInstancesWithExpiration: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    Type: t.Optional(t.Intersect([FleetTypeSchema, t.Unknown()])),
    ValidFrom: t.Optional(t.Intersect([DateTimeSchema, t.Unknown()])),
    ValidUntil: t.Optional(t.Intersect([DateTimeSchema, t.Unknown()])),
    ReplaceUnhealthyInstances: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    InstanceInterruptionBehavior: t.Optional(
      t.Intersect([InstanceInterruptionBehaviorSchema, t.Unknown()]),
    ),
    LoadBalancersConfig: t.Optional(t.Intersect([LoadBalancersConfigSchema, t.Unknown()])),
    InstancePoolsToUseCount: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    Context: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    TargetCapacityUnitType: t.Optional(t.Intersect([TargetCapacityUnitTypeSchema, t.Unknown()])),
    TagSpecifications: t.Optional(t.Intersect([TagSpecificationListSchema, t.Unknown()])),
  },
  { description: 'Describes the configuration of a Spot Fleet request.' },
)

export const SpotFleetRequestConfigSchema = t.Object(
  {
    ActivityStatus: t.Optional(t.Intersect([ActivityStatusSchema, t.Unknown()])),
    CreateTime: t.Optional(t.Intersect([MillisecondDateTimeSchema, t.Unknown()])),
    SpotFleetRequestConfig: t.Optional(
      t.Intersect([SpotFleetRequestConfigDataSchema, t.Unknown()]),
    ),
    SpotFleetRequestId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    SpotFleetRequestState: t.Optional(t.Intersect([BatchStateSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
  },
  { description: 'Describes a Spot Fleet request.' },
)

export const SpotFleetRequestConfigSetSchema = t.Array(
  t.Intersect([SpotFleetRequestConfigSchema, t.Unknown()]),
)

export const DescribeSpotFleetRequestsResponseSchema = t.Object(
  {
    NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    SpotFleetRequestConfigs: t.Optional(
      t.Intersect([SpotFleetRequestConfigSetSchema, t.Unknown()]),
    ),
  },
  {
    example: {
      SpotFleetRequestConfigs: [
        {
          SpotFleetRequestConfig: {
            IamFleetRole: 'arn:aws:iam::123456789012:role/my-spot-fleet-role',
            LaunchSpecifications: [
              {
                EbsOptimized: false,
                ImageId: 'ami-1a2b3c4d',
                InstanceType: 'cc2.8xlarge',
                NetworkInterfaces: [
                  {
                    AssociatePublicIpAddress: true,
                    DeleteOnTermination: false,
                    DeviceIndex: 0,
                    SecondaryPrivateIpAddressCount: 0,
                    SubnetId: 'subnet-a61dafcf',
                  },
                ],
              },
              {
                EbsOptimized: false,
                ImageId: 'ami-1a2b3c4d',
                InstanceType: 'r3.8xlarge',
                NetworkInterfaces: [
                  {
                    AssociatePublicIpAddress: true,
                    DeleteOnTermination: false,
                    DeviceIndex: 0,
                    SecondaryPrivateIpAddressCount: 0,
                    SubnetId: 'subnet-a61dafcf',
                  },
                ],
              },
            ],
            SpotPrice: '0.05',
            TargetCapacity: 20,
          },
          SpotFleetRequestId: 'sfr-73fbd2ce-aa30-494c-8788-1cee4EXAMPLE',
          SpotFleetRequestState: 'active',
        },
      ],
    },
    description: 'Contains the output of DescribeSpotFleetRequests.',
  },
)

export const RunInstancesMonitoringEnabledSchema = t.Object(
  { Enabled: t.Intersect([BooleanSchema, t.Unknown()]) },
  { description: 'Describes the monitoring of an instance.' },
)

export const LaunchSpecificationSchema = t.Object(
  {
    UserData: t.Optional(t.Intersect([SensitiveUserDataSchema, t.Unknown()])),
    SecurityGroups: t.Optional(t.Intersect([GroupIdentifierListSchema, t.Unknown()])),
    AddressingType: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    BlockDeviceMappings: t.Optional(t.Intersect([BlockDeviceMappingListSchema, t.Unknown()])),
    EbsOptimized: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    IamInstanceProfile: t.Optional(
      t.Intersect([IamInstanceProfileSpecificationSchema, t.Unknown()]),
    ),
    ImageId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    InstanceType: t.Optional(t.Intersect([InstanceTypeSchema, t.Unknown()])),
    KernelId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    KeyName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    NetworkInterfaces: t.Optional(
      t.Intersect([InstanceNetworkInterfaceSpecificationListSchema, t.Unknown()]),
    ),
    Placement: t.Optional(t.Intersect([SpotPlacementSchema, t.Unknown()])),
    RamdiskId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    SubnetId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Monitoring: t.Optional(t.Intersect([RunInstancesMonitoringEnabledSchema, t.Unknown()])),
  },
  { description: 'Describes the launch specification for an instance.' },
)

export const SpotInstanceStateSchema = t.UnionEnum(
  ['open', 'active', 'closed', 'cancelled', 'failed'],
  { default: undefined },
)

export const SpotInstanceStatusSchema = t.Object(
  {
    Code: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Message: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    UpdateTime: t.Optional(t.Intersect([DateTimeSchema, t.Unknown()])),
  },
  { description: 'Describes the status of a Spot Instance request.' },
)

export const SpotInstanceRequestSchema = t.Object(
  {
    ActualBlockHourlyPrice: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    AvailabilityZoneGroup: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    BlockDurationMinutes: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    CreateTime: t.Optional(t.Intersect([DateTimeSchema, t.Unknown()])),
    Fault: t.Optional(t.Intersect([SpotInstanceStateFaultSchema, t.Unknown()])),
    InstanceId: t.Optional(t.Intersect([InstanceIdSchema, t.Unknown()])),
    LaunchGroup: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    LaunchSpecification: t.Optional(t.Intersect([LaunchSpecificationSchema, t.Unknown()])),
    LaunchedAvailabilityZone: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ProductDescription: t.Optional(t.Intersect([RIProductDescriptionSchema, t.Unknown()])),
    SpotInstanceRequestId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    SpotPrice: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    State: t.Optional(t.Intersect([SpotInstanceStateSchema, t.Unknown()])),
    Status: t.Optional(t.Intersect([SpotInstanceStatusSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
    Type: t.Optional(t.Intersect([SpotInstanceTypeSchema, t.Unknown()])),
    ValidFrom: t.Optional(t.Intersect([DateTimeSchema, t.Unknown()])),
    ValidUntil: t.Optional(t.Intersect([DateTimeSchema, t.Unknown()])),
    InstanceInterruptionBehavior: t.Optional(
      t.Intersect([InstanceInterruptionBehaviorSchema, t.Unknown()]),
    ),
  },
  { description: 'Describes a Spot Instance request.' },
)

export const SpotInstanceRequestListSchema = t.Array(
  t.Intersect([SpotInstanceRequestSchema, t.Unknown()]),
)

export const DescribeSpotInstanceRequestsResultSchema = t.Object(
  {
    SpotInstanceRequests: t.Optional(t.Intersect([SpotInstanceRequestListSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  {
    example: {
      SpotInstanceRequests: [
        {
          CreateTime: '2014-04-30T18:14:55.000Z',
          InstanceId: 'i-1234567890abcdef0',
          LaunchSpecification: {
            BlockDeviceMappings: [
              {
                DeviceName: '/dev/sda1',
                Ebs: { DeleteOnTermination: true, VolumeSize: 8, VolumeType: 'standard' },
              },
            ],
            EbsOptimized: false,
            ImageId: 'ami-7aba833f',
            InstanceType: 'm1.small',
            KeyName: 'my-key-pair',
            SecurityGroups: [{ GroupId: 'sg-e38f24a7', GroupName: 'my-security-group' }],
          },
          LaunchedAvailabilityZone: 'us-west-1b',
          ProductDescription: 'Linux/UNIX',
          SpotInstanceRequestId: 'sir-08b93456',
          SpotPrice: '0.010000',
          State: 'active',
          Status: {
            Code: 'fulfilled',
            Message: 'Your Spot request is fulfilled.',
            UpdateTime: '2014-04-30T18:16:21.000Z',
          },
          Type: 'one-time',
        },
      ],
    },
    description: 'Contains the output of DescribeSpotInstanceRequests.',
  },
)

export const SpotPriceSchema = t.Object(
  {
    AvailabilityZone: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    InstanceType: t.Optional(t.Intersect([InstanceTypeSchema, t.Unknown()])),
    ProductDescription: t.Optional(t.Intersect([RIProductDescriptionSchema, t.Unknown()])),
    SpotPrice: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Timestamp: t.Optional(t.Intersect([DateTimeSchema, t.Unknown()])),
  },
  {
    description:
      '<p>The maximum price per unit hour that you are willing to pay for a Spot Instance. We do not recommend using this parameter because it can lead to increased interruptions. If you do not specify this parameter, you will pay the current Spot price.</p> <important> <p>If you specify a maximum price, your instances will be interrupted more frequently than if you do not specify this parameter.</p> </important>',
  },
)

export const SpotPriceHistoryListSchema = t.Array(t.Intersect([SpotPriceSchema, t.Unknown()]))

export const DescribeSpotPriceHistoryResultSchema = t.Object(
  {
    NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    SpotPriceHistory: t.Optional(t.Intersect([SpotPriceHistoryListSchema, t.Unknown()])),
  },
  {
    example: {
      SpotPriceHistory: [
        {
          AvailabilityZone: 'us-west-1a',
          InstanceType: 'm1.xlarge',
          ProductDescription: 'Linux/UNIX (Amazon VPC)',
          SpotPrice: '0.080000',
          Timestamp: '2014-01-06T04:32:53.000Z',
        },
        {
          AvailabilityZone: 'us-west-1c',
          InstanceType: 'm1.xlarge',
          ProductDescription: 'Linux/UNIX (Amazon VPC)',
          SpotPrice: '0.080000',
          Timestamp: '2014-01-05T11:28:26.000Z',
        },
      ],
    },
    description: 'Contains the output of DescribeSpotPriceHistory.',
  },
)

export const IpRangesSchema = t.Array(t.Intersect([StringSchema, t.Unknown()]))

export const PrefixListIdSetSchema = t.Array(t.Intersect([StringSchema, t.Unknown()]))

export const UserIdGroupPairSetSchema = t.Array(t.Intersect([UserIdGroupPairSchema, t.Unknown()]))

export const StaleIpPermissionSchema = t.Object(
  {
    FromPort: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    IpProtocol: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    IpRanges: t.Optional(t.Intersect([IpRangesSchema, t.Unknown()])),
    PrefixListIds: t.Optional(t.Intersect([PrefixListIdSetSchema, t.Unknown()])),
    ToPort: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    UserIdGroupPairs: t.Optional(t.Intersect([UserIdGroupPairSetSchema, t.Unknown()])),
  },
  { description: 'Describes a stale rule in a security group.' },
)

export const StaleIpPermissionSetSchema = t.Array(
  t.Intersect([StaleIpPermissionSchema, t.Unknown()]),
)

export const StaleSecurityGroupSchema = t.Object(
  {
    Description: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    GroupId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    GroupName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    StaleIpPermissions: t.Optional(t.Intersect([StaleIpPermissionSetSchema, t.Unknown()])),
    StaleIpPermissionsEgress: t.Optional(t.Intersect([StaleIpPermissionSetSchema, t.Unknown()])),
    VpcId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'Describes a stale security group (a security group that contains stale rules).' },
)

export const StaleSecurityGroupSetSchema = t.Array(
  t.Intersect([StaleSecurityGroupSchema, t.Unknown()]),
)

export const DescribeStaleSecurityGroupsResultSchema = t.Object({
  NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  StaleSecurityGroupSet: t.Optional(t.Intersect([StaleSecurityGroupSetSchema, t.Unknown()])),
})

export const StoreImageTaskResultSchema = t.Object(
  {
    AmiId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    TaskStartTime: t.Optional(t.Intersect([MillisecondDateTimeSchema, t.Unknown()])),
    Bucket: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    S3objectKey: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ProgressPercentage: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    StoreTaskState: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    StoreTaskFailureReason: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'The information about the AMI store task, including the progress of the task.' },
)

export const StoreImageTaskResultSetSchema = t.Array(
  t.Intersect([StoreImageTaskResultSchema, t.Unknown()]),
)

export const DescribeStoreImageTasksResultSchema = t.Object({
  StoreImageTaskResults: t.Optional(t.Intersect([StoreImageTaskResultSetSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const SubnetListSchema = t.Array(t.Intersect([SubnetSchema, t.Unknown()]))

export const DescribeSubnetsResultSchema = t.Object(
  {
    Subnets: t.Optional(t.Intersect([SubnetListSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  {
    example: {
      Subnets: [
        {
          AvailabilityZone: 'us-east-1c',
          AvailableIpAddressCount: 251,
          CidrBlock: '10.0.1.0/24',
          DefaultForAz: false,
          MapPublicIpOnLaunch: false,
          State: 'available',
          SubnetId: 'subnet-9d4a7b6c',
          VpcId: 'vpc-a01106c2',
        },
      ],
    },
  },
)

export const TagDescriptionSchema = t.Object(
  {
    Key: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ResourceId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ResourceType: t.Optional(t.Intersect([ResourceTypeSchema, t.Unknown()])),
    Value: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'Describes a tag.' },
)

export const TagDescriptionListSchema = t.Array(t.Intersect([TagDescriptionSchema, t.Unknown()]))

export const DescribeTagsResultSchema = t.Object(
  {
    NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagDescriptionListSchema, t.Unknown()])),
  },
  {
    example: {
      Tags: [
        {
          Key: 'Stack',
          ResourceId: 'i-1234567890abcdef8',
          ResourceType: 'instance',
          Value: 'test',
        },
        {
          Key: 'Name',
          ResourceId: 'i-1234567890abcdef8',
          ResourceType: 'instance',
          Value: 'Beta Server',
        },
      ],
    },
  },
)

export const TrafficMirrorFilterSetSchema = t.Array(
  t.Intersect([TrafficMirrorFilterSchema, t.Unknown()]),
)

export const DescribeTrafficMirrorFiltersResultSchema = t.Object({
  TrafficMirrorFilters: t.Optional(t.Intersect([TrafficMirrorFilterSetSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const TrafficMirrorFilterIdSchema = t.String()

export const TrafficMirrorSessionSetSchema = t.Array(
  t.Intersect([TrafficMirrorSessionSchema, t.Unknown()]),
)

export const DescribeTrafficMirrorSessionsResultSchema = t.Object({
  TrafficMirrorSessions: t.Optional(t.Intersect([TrafficMirrorSessionSetSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const TrafficMirrorSessionIdSchema = t.String()

export const TrafficMirrorTargetSetSchema = t.Array(
  t.Intersect([TrafficMirrorTargetSchema, t.Unknown()]),
)

export const DescribeTrafficMirrorTargetsResultSchema = t.Object({
  TrafficMirrorTargets: t.Optional(t.Intersect([TrafficMirrorTargetSetSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const TrafficMirrorTargetIdSchema = t.String()

export const TransitGatewayAttachmentAssociationSchema = t.Object(
  {
    TransitGatewayRouteTableId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    State: t.Optional(t.Intersect([TransitGatewayAssociationStateSchema, t.Unknown()])),
  },
  { description: 'Describes an association.' },
)

export const TransitGatewayAttachmentSchema = t.Object(
  {
    TransitGatewayAttachmentId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    TransitGatewayId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    TransitGatewayOwnerId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ResourceOwnerId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ResourceType: t.Optional(
      t.Intersect([TransitGatewayAttachmentResourceTypeSchema, t.Unknown()]),
    ),
    ResourceId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    State: t.Optional(t.Intersect([TransitGatewayAttachmentStateSchema, t.Unknown()])),
    Association: t.Optional(t.Intersect([TransitGatewayAttachmentAssociationSchema, t.Unknown()])),
    CreationTime: t.Optional(t.Intersect([DateTimeSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
  },
  { description: 'Describes an attachment between a resource and a transit gateway.' },
)

export const TransitGatewayAttachmentListSchema = t.Array(
  t.Intersect([TransitGatewayAttachmentSchema, t.Unknown()]),
)

export const DescribeTransitGatewayAttachmentsResultSchema = t.Object({
  TransitGatewayAttachments: t.Optional(
    t.Intersect([TransitGatewayAttachmentListSchema, t.Unknown()]),
  ),
  NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const TransitGatewayConnectPeerListSchema = t.Array(
  t.Intersect([TransitGatewayConnectPeerSchema, t.Unknown()]),
)

export const DescribeTransitGatewayConnectPeersResultSchema = t.Object({
  TransitGatewayConnectPeers: t.Optional(
    t.Intersect([TransitGatewayConnectPeerListSchema, t.Unknown()]),
  ),
  NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const TransitGatewayConnectListSchema = t.Array(
  t.Intersect([TransitGatewayConnectSchema, t.Unknown()]),
)

export const DescribeTransitGatewayConnectsResultSchema = t.Object({
  TransitGatewayConnects: t.Optional(t.Intersect([TransitGatewayConnectListSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const TransitGatewayMulticastDomainListSchema = t.Array(
  t.Intersect([TransitGatewayMulticastDomainSchema, t.Unknown()]),
)

export const DescribeTransitGatewayMulticastDomainsResultSchema = t.Object({
  TransitGatewayMulticastDomains: t.Optional(
    t.Intersect([TransitGatewayMulticastDomainListSchema, t.Unknown()]),
  ),
  NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const TransitGatewayMulticastDomainIdSchema = t.String()

export const TransitGatewayPeeringAttachmentListSchema = t.Array(
  t.Intersect([TransitGatewayPeeringAttachmentSchema, t.Unknown()]),
)

export const DescribeTransitGatewayPeeringAttachmentsResultSchema = t.Object({
  TransitGatewayPeeringAttachments: t.Optional(
    t.Intersect([TransitGatewayPeeringAttachmentListSchema, t.Unknown()]),
  ),
  NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const TransitGatewayPolicyTableListSchema = t.Array(
  t.Intersect([TransitGatewayPolicyTableSchema, t.Unknown()]),
)

export const DescribeTransitGatewayPolicyTablesResultSchema = t.Object({
  TransitGatewayPolicyTables: t.Optional(
    t.Intersect([TransitGatewayPolicyTableListSchema, t.Unknown()]),
  ),
  NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const TransitGatewayRouteTableAnnouncementListSchema = t.Array(
  t.Intersect([TransitGatewayRouteTableAnnouncementSchema, t.Unknown()]),
)

export const DescribeTransitGatewayRouteTableAnnouncementsResultSchema = t.Object({
  TransitGatewayRouteTableAnnouncements: t.Optional(
    t.Intersect([TransitGatewayRouteTableAnnouncementListSchema, t.Unknown()]),
  ),
  NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const TransitGatewayRouteTableListSchema = t.Array(
  t.Intersect([TransitGatewayRouteTableSchema, t.Unknown()]),
)

export const DescribeTransitGatewayRouteTablesResultSchema = t.Object({
  TransitGatewayRouteTables: t.Optional(
    t.Intersect([TransitGatewayRouteTableListSchema, t.Unknown()]),
  ),
  NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const TransitGatewayVpcAttachmentListSchema = t.Array(
  t.Intersect([TransitGatewayVpcAttachmentSchema, t.Unknown()]),
)

export const DescribeTransitGatewayVpcAttachmentsResultSchema = t.Object({
  TransitGatewayVpcAttachments: t.Optional(
    t.Intersect([TransitGatewayVpcAttachmentListSchema, t.Unknown()]),
  ),
  NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const TransitGatewayListSchema = t.Array(t.Intersect([TransitGatewaySchema, t.Unknown()]))

export const DescribeTransitGatewaysResultSchema = t.Object({
  TransitGateways: t.Optional(t.Intersect([TransitGatewayListSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const TrunkInterfaceAssociationListSchema = t.Array(
  t.Intersect([TrunkInterfaceAssociationSchema, t.Unknown()]),
)

export const DescribeTrunkInterfaceAssociationsResultSchema = t.Object({
  InterfaceAssociations: t.Optional(
    t.Intersect([TrunkInterfaceAssociationListSchema, t.Unknown()]),
  ),
  NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const VerifiedAccessEndpointListSchema = t.Array(
  t.Intersect([VerifiedAccessEndpointSchema, t.Unknown()]),
)

export const DescribeVerifiedAccessEndpointsResultSchema = t.Object({
  VerifiedAccessEndpoints: t.Optional(t.Intersect([VerifiedAccessEndpointListSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const VerifiedAccessEndpointIdSchema = t.String()

export const VerifiedAccessGroupListSchema = t.Array(
  t.Intersect([VerifiedAccessGroupSchema, t.Unknown()]),
)

export const DescribeVerifiedAccessGroupsResultSchema = t.Object({
  VerifiedAccessGroups: t.Optional(t.Intersect([VerifiedAccessGroupListSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const VerifiedAccessGroupIdSchema = t.String()

export const VerifiedAccessLogDeliveryStatusCodeSchema = t.UnionEnum(['success', 'failed'], {
  default: undefined,
})

export const VerifiedAccessLogDeliveryStatusSchema = t.Object(
  {
    Code: t.Optional(t.Intersect([VerifiedAccessLogDeliveryStatusCodeSchema, t.Unknown()])),
    Message: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'Describes a log delivery status.' },
)

export const VerifiedAccessLogS3DestinationSchema = t.Object(
  {
    Enabled: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    DeliveryStatus: t.Optional(t.Intersect([VerifiedAccessLogDeliveryStatusSchema, t.Unknown()])),
    BucketName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Prefix: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    BucketOwner: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'Options for Amazon S3 as a logging destination.' },
)

export const VerifiedAccessLogCloudWatchLogsDestinationSchema = t.Object(
  {
    Enabled: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    DeliveryStatus: t.Optional(t.Intersect([VerifiedAccessLogDeliveryStatusSchema, t.Unknown()])),
    LogGroup: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'Options for CloudWatch Logs as a logging destination.' },
)

export const VerifiedAccessLogKinesisDataFirehoseDestinationSchema = t.Object(
  {
    Enabled: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    DeliveryStatus: t.Optional(t.Intersect([VerifiedAccessLogDeliveryStatusSchema, t.Unknown()])),
    DeliveryStream: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'Options for Kinesis as a logging destination.' },
)

export const VerifiedAccessLogsSchema = t.Object(
  {
    S3: t.Optional(t.Intersect([VerifiedAccessLogS3DestinationSchema, t.Unknown()])),
    CloudWatchLogs: t.Optional(
      t.Intersect([VerifiedAccessLogCloudWatchLogsDestinationSchema, t.Unknown()]),
    ),
    KinesisDataFirehose: t.Optional(
      t.Intersect([VerifiedAccessLogKinesisDataFirehoseDestinationSchema, t.Unknown()]),
    ),
  },
  { description: 'Describes the destinations for Verified Access logs.' },
)

export const VerifiedAccessInstanceLoggingConfigurationSchema = t.Object(
  {
    VerifiedAccessInstanceId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    AccessLogs: t.Optional(t.Intersect([VerifiedAccessLogsSchema, t.Unknown()])),
  },
  { description: 'Describes logging options for an Amazon Web Services Verified Access instance.' },
)

export const VerifiedAccessInstanceLoggingConfigurationListSchema = t.Array(
  t.Intersect([VerifiedAccessInstanceLoggingConfigurationSchema, t.Unknown()]),
)

export const DescribeVerifiedAccessInstanceLoggingConfigurationsResultSchema = t.Object({
  LoggingConfigurations: t.Optional(
    t.Intersect([VerifiedAccessInstanceLoggingConfigurationListSchema, t.Unknown()]),
  ),
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const VerifiedAccessInstanceIdSchema = t.String()

export const VerifiedAccessInstanceListSchema = t.Array(
  t.Intersect([VerifiedAccessInstanceSchema, t.Unknown()]),
)

export const DescribeVerifiedAccessInstancesResultSchema = t.Object({
  VerifiedAccessInstances: t.Optional(t.Intersect([VerifiedAccessInstanceListSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const VerifiedAccessTrustProviderListSchema = t.Array(
  t.Intersect([VerifiedAccessTrustProviderSchema, t.Unknown()]),
)

export const DescribeVerifiedAccessTrustProvidersResultSchema = t.Object({
  VerifiedAccessTrustProviders: t.Optional(
    t.Intersect([VerifiedAccessTrustProviderListSchema, t.Unknown()]),
  ),
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const VerifiedAccessTrustProviderIdSchema = t.String()

export const DescribeVolumeAttributeResultSchema = t.Object(
  {
    AutoEnableIO: t.Optional(t.Intersect([AttributeBooleanValueSchema, t.Unknown()])),
    ProductCodes: t.Optional(t.Intersect([ProductCodeListSchema, t.Unknown()])),
    VolumeId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { example: { AutoEnableIO: { Value: false }, VolumeId: 'vol-049df61146c4d7901' } },
)

export const VolumeStatusActionSchema = t.Object(
  {
    Code: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Description: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    EventId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    EventType: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'Describes a volume status operation code.' },
)

export const VolumeStatusActionsListSchema = t.Array(
  t.Intersect([VolumeStatusActionSchema, t.Unknown()]),
)

export const VolumeStatusEventSchema = t.Object(
  {
    Description: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    EventId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    EventType: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    NotAfter: t.Optional(t.Intersect([MillisecondDateTimeSchema, t.Unknown()])),
    NotBefore: t.Optional(t.Intersect([MillisecondDateTimeSchema, t.Unknown()])),
    InstanceId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'Describes a volume status event.' },
)

export const VolumeStatusEventsListSchema = t.Array(
  t.Intersect([VolumeStatusEventSchema, t.Unknown()]),
)

export const VolumeStatusNameSchema = t.UnionEnum(['io-enabled', 'io-performance'], {
  default: undefined,
})

export const VolumeStatusDetailsSchema = t.Object(
  {
    Name: t.Optional(t.Intersect([VolumeStatusNameSchema, t.Unknown()])),
    Status: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'Describes a volume status.' },
)

export const VolumeStatusDetailsListSchema = t.Array(
  t.Intersect([VolumeStatusDetailsSchema, t.Unknown()]),
)

export const VolumeStatusInfoStatusSchema = t.UnionEnum(['ok', 'impaired', 'insufficient-data'], {
  default: undefined,
})

export const VolumeStatusInfoSchema = t.Object(
  {
    Details: t.Optional(t.Intersect([VolumeStatusDetailsListSchema, t.Unknown()])),
    Status: t.Optional(t.Intersect([VolumeStatusInfoStatusSchema, t.Unknown()])),
  },
  { description: 'Describes the status of a volume.' },
)

export const VolumeStatusAttachmentStatusSchema = t.Object(
  {
    IoPerformance: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    InstanceId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'Information about the instances to which the volume is attached.' },
)

export const VolumeStatusAttachmentStatusListSchema = t.Array(
  t.Intersect([VolumeStatusAttachmentStatusSchema, t.Unknown()]),
)

export const VolumeStatusItemSchema = t.Object(
  {
    Actions: t.Optional(t.Intersect([VolumeStatusActionsListSchema, t.Unknown()])),
    AvailabilityZone: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    OutpostArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Events: t.Optional(t.Intersect([VolumeStatusEventsListSchema, t.Unknown()])),
    VolumeId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    VolumeStatus: t.Optional(t.Intersect([VolumeStatusInfoSchema, t.Unknown()])),
    AttachmentStatuses: t.Optional(
      t.Intersect([VolumeStatusAttachmentStatusListSchema, t.Unknown()]),
    ),
  },
  { description: 'Describes the volume status.' },
)

export const VolumeStatusListSchema = t.Array(t.Intersect([VolumeStatusItemSchema, t.Unknown()]))

export const DescribeVolumeStatusResultSchema = t.Object(
  {
    NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    VolumeStatuses: t.Optional(t.Intersect([VolumeStatusListSchema, t.Unknown()])),
  },
  { example: { VolumeStatuses: [] } },
)

export const VolumeListSchema = t.Array(t.Intersect([VolumeSchema, t.Unknown()]))

export const DescribeVolumesResultSchema = t.Object(
  {
    Volumes: t.Optional(t.Intersect([VolumeListSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  {
    example: {
      Volumes: [
        {
          Attachments: [
            {
              AttachTime: '2013-12-18T22:35:00.000Z',
              DeleteOnTermination: true,
              Device: '/dev/sda1',
              InstanceId: 'i-1234567890abcdef0',
              State: 'attached',
              VolumeId: 'vol-049df61146c4d7901',
            },
          ],
          AvailabilityZone: 'us-east-1a',
          CreateTime: '2013-12-18T22:35:00.084Z',
          Size: 8,
          SnapshotId: 'snap-1234567890abcdef0',
          State: 'in-use',
          VolumeId: 'vol-049df61146c4d7901',
          VolumeType: 'standard',
        },
      ],
    },
  },
)

export const VolumeModificationStateSchema = t.UnionEnum(
  ['modifying', 'optimizing', 'completed', 'failed'],
  { default: undefined },
)

export const VolumeModificationSchema = t.Object(
  {
    VolumeId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ModificationState: t.Optional(t.Intersect([VolumeModificationStateSchema, t.Unknown()])),
    StatusMessage: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    TargetSize: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    TargetIops: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    TargetVolumeType: t.Optional(t.Intersect([VolumeTypeSchema, t.Unknown()])),
    TargetThroughput: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    TargetMultiAttachEnabled: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    OriginalSize: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    OriginalIops: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    OriginalVolumeType: t.Optional(t.Intersect([VolumeTypeSchema, t.Unknown()])),
    OriginalThroughput: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    OriginalMultiAttachEnabled: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    Progress: t.Optional(t.Intersect([LongSchema, t.Unknown()])),
    StartTime: t.Optional(t.Intersect([DateTimeSchema, t.Unknown()])),
    EndTime: t.Optional(t.Intersect([DateTimeSchema, t.Unknown()])),
  },
  {
    description:
      '<p>Describes the modification status of an EBS volume.</p> <p>If the volume has never been modified, some element values will be null.</p>',
  },
)

export const VolumeModificationListSchema = t.Array(
  t.Intersect([VolumeModificationSchema, t.Unknown()]),
)

export const DescribeVolumesModificationsResultSchema = t.Object({
  VolumesModifications: t.Optional(t.Intersect([VolumeModificationListSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const DescribeVpcAttributeResultSchema = t.Object(
  {
    VpcId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    EnableDnsHostnames: t.Optional(t.Intersect([AttributeBooleanValueSchema, t.Unknown()])),
    EnableDnsSupport: t.Optional(t.Intersect([AttributeBooleanValueSchema, t.Unknown()])),
    EnableNetworkAddressUsageMetrics: t.Optional(
      t.Intersect([AttributeBooleanValueSchema, t.Unknown()]),
    ),
  },
  { example: { EnableDnsHostnames: { Value: true }, VpcId: 'vpc-a01106c2' } },
)

export const VpcClassicLinkSchema = t.Object(
  {
    ClassicLinkEnabled: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
    VpcId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  {
    description:
      '<note> <p>We are retiring EC2-Classic. We recommend that you migrate from EC2-Classic to a VPC. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/vpc-migrate.html">Migrate from EC2-Classic to a VPC</a> in the <i>Amazon Elastic Compute Cloud User Guide</i>.</p> </note> <p>Describes whether a VPC is enabled for ClassicLink.</p>',
  },
)

export const VpcClassicLinkListSchema = t.Array(t.Intersect([VpcClassicLinkSchema, t.Unknown()]))

export const DescribeVpcClassicLinkResultSchema = t.Object({
  Vpcs: t.Optional(t.Intersect([VpcClassicLinkListSchema, t.Unknown()])),
})

export const DescribeVpcClassicLinkDnsSupportNextTokenSchema = t.String({
  minLength: 1,
  maxLength: 1024,
})

export const ClassicLinkDnsSupportSchema = t.Object(
  {
    ClassicLinkDnsSupported: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    VpcId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'Describes the ClassicLink DNS support status of a VPC.' },
)

export const ClassicLinkDnsSupportListSchema = t.Array(
  t.Intersect([ClassicLinkDnsSupportSchema, t.Unknown()]),
)

export const DescribeVpcClassicLinkDnsSupportResultSchema = t.Object({
  NextToken: t.Optional(
    t.Intersect([DescribeVpcClassicLinkDnsSupportNextTokenSchema, t.Unknown()]),
  ),
  Vpcs: t.Optional(t.Intersect([ClassicLinkDnsSupportListSchema, t.Unknown()])),
})

export const ConnectionNotificationSetSchema = t.Array(
  t.Intersect([ConnectionNotificationSchema, t.Unknown()]),
)

export const DescribeVpcEndpointConnectionNotificationsResultSchema = t.Object({
  ConnectionNotificationSet: t.Optional(
    t.Intersect([ConnectionNotificationSetSchema, t.Unknown()]),
  ),
  NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const VpcEndpointConnectionSchema = t.Object(
  {
    ServiceId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    VpcEndpointId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    VpcEndpointOwner: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    VpcEndpointState: t.Optional(t.Intersect([StateSchema, t.Unknown()])),
    CreationTimestamp: t.Optional(t.Intersect([MillisecondDateTimeSchema, t.Unknown()])),
    DnsEntries: t.Optional(t.Intersect([DnsEntrySetSchema, t.Unknown()])),
    NetworkLoadBalancerArns: t.Optional(t.Intersect([ValueStringListSchema, t.Unknown()])),
    GatewayLoadBalancerArns: t.Optional(t.Intersect([ValueStringListSchema, t.Unknown()])),
    IpAddressType: t.Optional(t.Intersect([IpAddressTypeSchema, t.Unknown()])),
    VpcEndpointConnectionId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
  },
  { description: 'Describes a VPC endpoint connection to a service.' },
)

export const VpcEndpointConnectionSetSchema = t.Array(
  t.Intersect([VpcEndpointConnectionSchema, t.Unknown()]),
)

export const DescribeVpcEndpointConnectionsResultSchema = t.Object({
  VpcEndpointConnections: t.Optional(t.Intersect([VpcEndpointConnectionSetSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const ServiceConfigurationSetSchema = t.Array(
  t.Intersect([ServiceConfigurationSchema, t.Unknown()]),
)

export const DescribeVpcEndpointServiceConfigurationsResultSchema = t.Object({
  ServiceConfigurations: t.Optional(t.Intersect([ServiceConfigurationSetSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const PrincipalTypeSchema = t.UnionEnum(
  ['All', 'Service', 'OrganizationUnit', 'Account', 'User', 'Role'],
  { default: undefined },
)

export const AllowedPrincipalSchema = t.Object(
  {
    PrincipalType: t.Optional(t.Intersect([PrincipalTypeSchema, t.Unknown()])),
    Principal: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ServicePermissionId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
    ServiceId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'Describes a principal.' },
)

export const AllowedPrincipalSetSchema = t.Array(t.Intersect([AllowedPrincipalSchema, t.Unknown()]))

export const DescribeVpcEndpointServicePermissionsResultSchema = t.Object({
  AllowedPrincipals: t.Optional(t.Intersect([AllowedPrincipalSetSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const PrivateDnsDetailsSchema = t.Object(
  { PrivateDnsName: t.Optional(t.Intersect([StringSchema, t.Unknown()])) },
  { description: 'Information about the Private DNS name for interface endpoints.' },
)

export const PrivateDnsDetailsSetSchema = t.Array(
  t.Intersect([PrivateDnsDetailsSchema, t.Unknown()]),
)

export const ServiceDetailSchema = t.Object(
  {
    ServiceName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ServiceId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ServiceType: t.Optional(t.Intersect([ServiceTypeDetailSetSchema, t.Unknown()])),
    AvailabilityZones: t.Optional(t.Intersect([ValueStringListSchema, t.Unknown()])),
    Owner: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    BaseEndpointDnsNames: t.Optional(t.Intersect([ValueStringListSchema, t.Unknown()])),
    PrivateDnsName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    PrivateDnsNames: t.Optional(t.Intersect([PrivateDnsDetailsSetSchema, t.Unknown()])),
    VpcEndpointPolicySupported: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    AcceptanceRequired: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    ManagesVpcEndpoints: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    PayerResponsibility: t.Optional(t.Intersect([PayerResponsibilitySchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
    PrivateDnsNameVerificationState: t.Optional(t.Intersect([DnsNameStateSchema, t.Unknown()])),
    SupportedIpAddressTypes: t.Optional(t.Intersect([SupportedIpAddressTypesSchema, t.Unknown()])),
  },
  { description: 'Describes a VPC endpoint service.' },
)

export const ServiceDetailSetSchema = t.Array(t.Intersect([ServiceDetailSchema, t.Unknown()]))

export const DescribeVpcEndpointServicesResultSchema = t.Object({
  ServiceNames: t.Optional(t.Intersect([ValueStringListSchema, t.Unknown()])),
  ServiceDetails: t.Optional(t.Intersect([ServiceDetailSetSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const VpcEndpointSetSchema = t.Array(t.Intersect([VpcEndpointSchema, t.Unknown()]))

export const DescribeVpcEndpointsResultSchema = t.Object({
  VpcEndpoints: t.Optional(t.Intersect([VpcEndpointSetSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const VpcPeeringConnectionListSchema = t.Array(
  t.Intersect([VpcPeeringConnectionSchema, t.Unknown()]),
)

export const DescribeVpcPeeringConnectionsResultSchema = t.Object({
  VpcPeeringConnections: t.Optional(t.Intersect([VpcPeeringConnectionListSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const VpcPeeringConnectionIdSchema = t.String()

export const VpcListSchema = t.Array(t.Intersect([VpcSchema, t.Unknown()]))

export const DescribeVpcsResultSchema = t.Object(
  {
    Vpcs: t.Optional(t.Intersect([VpcListSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  {
    example: {
      Vpcs: [
        {
          CidrBlock: '10.0.0.0/16',
          DhcpOptionsId: 'dopt-7a8b9c2d',
          InstanceTenancy: 'default',
          IsDefault: false,
          State: 'available',
          Tags: [{ Key: 'Name', Value: 'MyVPC' }],
          VpcId: 'vpc-a01106c2',
        },
      ],
    },
  },
)

export const VpnConnectionListSchema = t.Array(t.Intersect([VpnConnectionSchema, t.Unknown()]))

export const DescribeVpnConnectionsResultSchema = t.Object(
  { VpnConnections: t.Optional(t.Intersect([VpnConnectionListSchema, t.Unknown()])) },
  { description: 'Contains the output of DescribeVpnConnections.' },
)

export const VpnConnectionIdSchema = t.String()

export const VpnGatewayListSchema = t.Array(t.Intersect([VpnGatewaySchema, t.Unknown()]))

export const DescribeVpnGatewaysResultSchema = t.Object(
  { VpnGateways: t.Optional(t.Intersect([VpnGatewayListSchema, t.Unknown()])) },
  { description: 'Contains the output of DescribeVpnGateways.' },
)

export const VpnGatewayIdSchema = t.String()

export const DetachClassicLinkVpcResultSchema = t.Object({
  Return: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
})

export const DetachVerifiedAccessTrustProviderResultSchema = t.Object({
  VerifiedAccessTrustProvider: t.Optional(
    t.Intersect([VerifiedAccessTrustProviderSchema, t.Unknown()]),
  ),
  VerifiedAccessInstance: t.Optional(t.Intersect([VerifiedAccessInstanceSchema, t.Unknown()])),
})

export const DisableAddressTransferResultSchema = t.Object({
  AddressTransfer: t.Optional(t.Intersect([AddressTransferSchema, t.Unknown()])),
})

export const DisableAwsNetworkPerformanceMetricSubscriptionResultSchema = t.Object({
  Output: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
})

export const DisableEbsEncryptionByDefaultResultSchema = t.Object({
  EbsEncryptionByDefault: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
})

export const DisableFastLaunchResultSchema = t.Object({
  ImageId: t.Optional(t.Intersect([ImageIdSchema, t.Unknown()])),
  ResourceType: t.Optional(t.Intersect([FastLaunchResourceTypeSchema, t.Unknown()])),
  SnapshotConfiguration: t.Optional(
    t.Intersect([FastLaunchSnapshotConfigurationResponseSchema, t.Unknown()]),
  ),
  LaunchTemplate: t.Optional(
    t.Intersect([FastLaunchLaunchTemplateSpecificationResponseSchema, t.Unknown()]),
  ),
  MaxParallelLaunches: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
  OwnerId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  State: t.Optional(t.Intersect([FastLaunchStateCodeSchema, t.Unknown()])),
  StateTransitionReason: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  StateTransitionTime: t.Optional(t.Intersect([MillisecondDateTimeSchema, t.Unknown()])),
})

export const DisableFastSnapshotRestoreSuccessItemSchema = t.Object(
  {
    SnapshotId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    AvailabilityZone: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    State: t.Optional(t.Intersect([FastSnapshotRestoreStateCodeSchema, t.Unknown()])),
    StateTransitionReason: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    OwnerId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    OwnerAlias: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    EnablingTime: t.Optional(t.Intersect([MillisecondDateTimeSchema, t.Unknown()])),
    OptimizingTime: t.Optional(t.Intersect([MillisecondDateTimeSchema, t.Unknown()])),
    EnabledTime: t.Optional(t.Intersect([MillisecondDateTimeSchema, t.Unknown()])),
    DisablingTime: t.Optional(t.Intersect([MillisecondDateTimeSchema, t.Unknown()])),
    DisabledTime: t.Optional(t.Intersect([MillisecondDateTimeSchema, t.Unknown()])),
  },
  { description: 'Describes fast snapshot restores that were successfully disabled.' },
)

export const DisableFastSnapshotRestoreSuccessSetSchema = t.Array(
  t.Intersect([DisableFastSnapshotRestoreSuccessItemSchema, t.Unknown()]),
)

export const DisableFastSnapshotRestoreStateErrorSchema = t.Object(
  {
    Code: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Message: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'Describes an error that occurred when disabling fast snapshot restores.' },
)

export const DisableFastSnapshotRestoreStateErrorItemSchema = t.Object(
  {
    AvailabilityZone: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Error: t.Optional(t.Intersect([DisableFastSnapshotRestoreStateErrorSchema, t.Unknown()])),
  },
  {
    description:
      'Contains information about an error that occurred when disabling fast snapshot restores.',
  },
)

export const DisableFastSnapshotRestoreStateErrorSetSchema = t.Array(
  t.Intersect([DisableFastSnapshotRestoreStateErrorItemSchema, t.Unknown()]),
)

export const DisableFastSnapshotRestoreErrorItemSchema = t.Object(
  {
    SnapshotId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    FastSnapshotRestoreStateErrors: t.Optional(
      t.Intersect([DisableFastSnapshotRestoreStateErrorSetSchema, t.Unknown()]),
    ),
  },
  {
    description:
      'Contains information about the errors that occurred when disabling fast snapshot restores.',
  },
)

export const DisableFastSnapshotRestoreErrorSetSchema = t.Array(
  t.Intersect([DisableFastSnapshotRestoreErrorItemSchema, t.Unknown()]),
)

export const DisableFastSnapshotRestoresResultSchema = t.Object({
  Successful: t.Optional(t.Intersect([DisableFastSnapshotRestoreSuccessSetSchema, t.Unknown()])),
  Unsuccessful: t.Optional(t.Intersect([DisableFastSnapshotRestoreErrorSetSchema, t.Unknown()])),
})

export const DisableImageDeprecationResultSchema = t.Object({
  Return: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
})

export const DisableIpamOrganizationAdminAccountResultSchema = t.Object({
  Success: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
})

export const DisableSerialConsoleAccessResultSchema = t.Object({
  SerialConsoleAccessEnabled: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
})

export const TransitGatewayPropagationStateSchema = t.UnionEnum(
  ['enabling', 'enabled', 'disabling', 'disabled'],
  { default: undefined },
)

export const TransitGatewayPropagationSchema = t.Object(
  {
    TransitGatewayAttachmentId: t.Optional(
      t.Intersect([TransitGatewayAttachmentIdSchema, t.Unknown()]),
    ),
    ResourceId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ResourceType: t.Optional(
      t.Intersect([TransitGatewayAttachmentResourceTypeSchema, t.Unknown()]),
    ),
    TransitGatewayRouteTableId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    State: t.Optional(t.Intersect([TransitGatewayPropagationStateSchema, t.Unknown()])),
    TransitGatewayRouteTableAnnouncementId: t.Optional(
      t.Intersect([TransitGatewayRouteTableAnnouncementIdSchema, t.Unknown()]),
    ),
  },
  { description: 'Describes route propagation.' },
)

export const DisableTransitGatewayRouteTablePropagationResultSchema = t.Object({
  Propagation: t.Optional(t.Intersect([TransitGatewayPropagationSchema, t.Unknown()])),
})

export const DisableVpcClassicLinkResultSchema = t.Object({
  Return: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
})

export const DisableVpcClassicLinkDnsSupportResultSchema = t.Object({
  Return: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
})

export const DisassociateClientVpnTargetNetworkResultSchema = t.Object({
  AssociationId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  Status: t.Optional(t.Intersect([AssociationStatusSchema, t.Unknown()])),
})

export const DisassociateEnclaveCertificateIamRoleResultSchema = t.Object({
  Return: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
})

export const DisassociateIamInstanceProfileResultSchema = t.Object(
  {
    IamInstanceProfileAssociation: t.Optional(
      t.Intersect([IamInstanceProfileAssociationSchema, t.Unknown()]),
    ),
  },
  {
    example: {
      IamInstanceProfileAssociation: {
        AssociationId: 'iip-assoc-05020b59952902f5f',
        IamInstanceProfile: {
          Arn: 'arn:aws:iam::123456789012:instance-profile/admin-role',
          Id: 'AIPAI5IVIHMFFYY2DKV5Y',
        },
        InstanceId: 'i-123456789abcde123',
        State: 'disassociating',
      },
    },
  },
)

export const DisassociateInstanceEventWindowResultSchema = t.Object({
  InstanceEventWindow: t.Optional(t.Intersect([InstanceEventWindowSchema, t.Unknown()])),
})

export const DisassociateIpamResourceDiscoveryResultSchema = t.Object({
  IpamResourceDiscoveryAssociation: t.Optional(
    t.Intersect([IpamResourceDiscoveryAssociationSchema, t.Unknown()]),
  ),
})

export const DisassociateNatGatewayAddressResultSchema = t.Object({
  NatGatewayId: t.Optional(t.Intersect([NatGatewayIdSchema, t.Unknown()])),
  NatGatewayAddresses: t.Optional(t.Intersect([NatGatewayAddressListSchema, t.Unknown()])),
})

export const ElasticIpAssociationIdSchema = t.String()

export const DisassociateSubnetCidrBlockResultSchema = t.Object({
  Ipv6CidrBlockAssociation: t.Optional(
    t.Intersect([SubnetIpv6CidrBlockAssociationSchema, t.Unknown()]),
  ),
  SubnetId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const DisassociateTransitGatewayMulticastDomainResultSchema = t.Object({
  Associations: t.Optional(
    t.Intersect([TransitGatewayMulticastDomainAssociationsSchema, t.Unknown()]),
  ),
})

export const DisassociateTransitGatewayPolicyTableResultSchema = t.Object({
  Association: t.Optional(t.Intersect([TransitGatewayPolicyTableAssociationSchema, t.Unknown()])),
})

export const DisassociateTransitGatewayRouteTableResultSchema = t.Object({
  Association: t.Optional(t.Intersect([TransitGatewayAssociationSchema, t.Unknown()])),
})

export const DisassociateTrunkInterfaceResultSchema = t.Object({
  Return: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  ClientToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const DisassociateVpcCidrBlockResultSchema = t.Object({
  Ipv6CidrBlockAssociation: t.Optional(
    t.Intersect([VpcIpv6CidrBlockAssociationSchema, t.Unknown()]),
  ),
  CidrBlockAssociation: t.Optional(t.Intersect([VpcCidrBlockAssociationSchema, t.Unknown()])),
  VpcId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const EnableAddressTransferResultSchema = t.Object({
  AddressTransfer: t.Optional(t.Intersect([AddressTransferSchema, t.Unknown()])),
})

export const EnableAwsNetworkPerformanceMetricSubscriptionResultSchema = t.Object({
  Output: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
})

export const EnableEbsEncryptionByDefaultResultSchema = t.Object({
  EbsEncryptionByDefault: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
})

export const EnableFastLaunchResultSchema = t.Object({
  ImageId: t.Optional(t.Intersect([ImageIdSchema, t.Unknown()])),
  ResourceType: t.Optional(t.Intersect([FastLaunchResourceTypeSchema, t.Unknown()])),
  SnapshotConfiguration: t.Optional(
    t.Intersect([FastLaunchSnapshotConfigurationResponseSchema, t.Unknown()]),
  ),
  LaunchTemplate: t.Optional(
    t.Intersect([FastLaunchLaunchTemplateSpecificationResponseSchema, t.Unknown()]),
  ),
  MaxParallelLaunches: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
  OwnerId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  State: t.Optional(t.Intersect([FastLaunchStateCodeSchema, t.Unknown()])),
  StateTransitionReason: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  StateTransitionTime: t.Optional(t.Intersect([MillisecondDateTimeSchema, t.Unknown()])),
})

export const EnableFastSnapshotRestoreSuccessItemSchema = t.Object(
  {
    SnapshotId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    AvailabilityZone: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    State: t.Optional(t.Intersect([FastSnapshotRestoreStateCodeSchema, t.Unknown()])),
    StateTransitionReason: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    OwnerId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    OwnerAlias: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    EnablingTime: t.Optional(t.Intersect([MillisecondDateTimeSchema, t.Unknown()])),
    OptimizingTime: t.Optional(t.Intersect([MillisecondDateTimeSchema, t.Unknown()])),
    EnabledTime: t.Optional(t.Intersect([MillisecondDateTimeSchema, t.Unknown()])),
    DisablingTime: t.Optional(t.Intersect([MillisecondDateTimeSchema, t.Unknown()])),
    DisabledTime: t.Optional(t.Intersect([MillisecondDateTimeSchema, t.Unknown()])),
  },
  { description: 'Describes fast snapshot restores that were successfully enabled.' },
)

export const EnableFastSnapshotRestoreSuccessSetSchema = t.Array(
  t.Intersect([EnableFastSnapshotRestoreSuccessItemSchema, t.Unknown()]),
)

export const EnableFastSnapshotRestoreStateErrorSchema = t.Object(
  {
    Code: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Message: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'Describes an error that occurred when enabling fast snapshot restores.' },
)

export const EnableFastSnapshotRestoreStateErrorItemSchema = t.Object(
  {
    AvailabilityZone: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Error: t.Optional(t.Intersect([EnableFastSnapshotRestoreStateErrorSchema, t.Unknown()])),
  },
  {
    description:
      'Contains information about an error that occurred when enabling fast snapshot restores.',
  },
)

export const EnableFastSnapshotRestoreStateErrorSetSchema = t.Array(
  t.Intersect([EnableFastSnapshotRestoreStateErrorItemSchema, t.Unknown()]),
)

export const EnableFastSnapshotRestoreErrorItemSchema = t.Object(
  {
    SnapshotId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    FastSnapshotRestoreStateErrors: t.Optional(
      t.Intersect([EnableFastSnapshotRestoreStateErrorSetSchema, t.Unknown()]),
    ),
  },
  {
    description:
      'Contains information about the errors that occurred when enabling fast snapshot restores.',
  },
)

export const EnableFastSnapshotRestoreErrorSetSchema = t.Array(
  t.Intersect([EnableFastSnapshotRestoreErrorItemSchema, t.Unknown()]),
)

export const EnableFastSnapshotRestoresResultSchema = t.Object({
  Successful: t.Optional(t.Intersect([EnableFastSnapshotRestoreSuccessSetSchema, t.Unknown()])),
  Unsuccessful: t.Optional(t.Intersect([EnableFastSnapshotRestoreErrorSetSchema, t.Unknown()])),
})

export const EnableImageDeprecationResultSchema = t.Object({
  Return: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
})

export const EnableIpamOrganizationAdminAccountResultSchema = t.Object({
  Success: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
})

export const EnableReachabilityAnalyzerOrganizationSharingResultSchema = t.Object({
  ReturnValue: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
})

export const EnableSerialConsoleAccessResultSchema = t.Object({
  SerialConsoleAccessEnabled: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
})

export const EnableTransitGatewayRouteTablePropagationResultSchema = t.Object({
  Propagation: t.Optional(t.Intersect([TransitGatewayPropagationSchema, t.Unknown()])),
})

export const EnableVpcClassicLinkResultSchema = t.Object({
  Return: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
})

export const EnableVpcClassicLinkDnsSupportResultSchema = t.Object({
  Return: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
})

export const ClientCertificateRevocationListStatusCodeSchema = t.UnionEnum(['pending', 'active'], {
  default: undefined,
})

export const ClientCertificateRevocationListStatusSchema = t.Object(
  {
    Code: t.Optional(t.Intersect([ClientCertificateRevocationListStatusCodeSchema, t.Unknown()])),
    Message: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'Describes the state of a client certificate revocation list.' },
)

export const ExportClientVpnClientCertificateRevocationListResultSchema = t.Object({
  CertificateRevocationList: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  Status: t.Optional(t.Intersect([ClientCertificateRevocationListStatusSchema, t.Unknown()])),
})

export const ExportClientVpnClientConfigurationResultSchema = t.Object({
  ClientConfiguration: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const ExportImageResultSchema = t.Object({
  Description: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  DiskImageFormat: t.Optional(t.Intersect([DiskImageFormatSchema, t.Unknown()])),
  ExportImageTaskId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  ImageId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  RoleName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  Progress: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  S3ExportLocation: t.Optional(t.Intersect([ExportTaskS3LocationSchema, t.Unknown()])),
  Status: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  StatusMessage: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
})

export const ExportTransitGatewayRoutesResultSchema = t.Object({
  S3Location: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const AssociatedRoleSchema = t.Object(
  {
    AssociatedRoleArn: t.Optional(t.Intersect([ResourceArnSchema, t.Unknown()])),
    CertificateS3BucketName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    CertificateS3ObjectKey: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    EncryptionKmsKeyId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'Information about the associated IAM roles.' },
)

export const AssociatedRolesListSchema = t.Array(t.Intersect([AssociatedRoleSchema, t.Unknown()]))

export const GetAssociatedEnclaveCertificateIamRolesResultSchema = t.Object({
  AssociatedRoles: t.Optional(t.Intersect([AssociatedRolesListSchema, t.Unknown()])),
})

export const Ipv6CidrAssociationSchema = t.Object(
  {
    Ipv6Cidr: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    AssociatedResource: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'Describes an IPv6 CIDR block association.' },
)

export const Ipv6CidrAssociationSetSchema = t.Array(
  t.Intersect([Ipv6CidrAssociationSchema, t.Unknown()]),
)

export const GetAssociatedIpv6PoolCidrsResultSchema = t.Object({
  Ipv6CidrAssociations: t.Optional(t.Intersect([Ipv6CidrAssociationSetSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const MetricPointSchema = t.Object(
  {
    StartDate: t.Optional(t.Intersect([MillisecondDateTimeSchema, t.Unknown()])),
    EndDate: t.Optional(t.Intersect([MillisecondDateTimeSchema, t.Unknown()])),
    Value: t.Optional(t.Intersect([FloatSchema, t.Unknown()])),
    Status: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  {
    description:
      'Indicates whether the network was healthy or degraded at a particular point. The value is aggregated from the <code>startDate</code> to the <code>endDate</code>. Currently only <code>five_minutes</code> is supported.',
  },
)

export const MetricPointsSchema = t.Array(t.Intersect([MetricPointSchema, t.Unknown()]))

export const DataResponseSchema = t.Object(
  {
    Id: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Source: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Destination: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Metric: t.Optional(t.Intersect([MetricTypeSchema, t.Unknown()])),
    Statistic: t.Optional(t.Intersect([StatisticTypeSchema, t.Unknown()])),
    Period: t.Optional(t.Intersect([PeriodTypeSchema, t.Unknown()])),
    MetricPoints: t.Optional(t.Intersect([MetricPointsSchema, t.Unknown()])),
  },
  { description: 'The response to a <code>DataQuery</code>.' },
)

export const DataResponsesSchema = t.Array(t.Intersect([DataResponseSchema, t.Unknown()]))

export const GetAwsNetworkPerformanceDataResultSchema = t.Object({
  DataResponses: t.Optional(t.Intersect([DataResponsesSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const DataQuerySchema = t.Object(
  {
    Id: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Source: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Destination: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Metric: t.Optional(t.Intersect([MetricTypeSchema, t.Unknown()])),
    Statistic: t.Optional(t.Intersect([StatisticTypeSchema, t.Unknown()])),
    Period: t.Optional(t.Intersect([PeriodTypeSchema, t.Unknown()])),
  },
  { description: 'A query used for retrieving network health data. ' },
)

export const InstanceUsageSchema = t.Object(
  {
    AccountId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    UsedInstanceCount: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
  },
  { description: 'Information about the Capacity Reservation usage.' },
)

export const InstanceUsageSetSchema = t.Array(t.Intersect([InstanceUsageSchema, t.Unknown()]))

export const GetCapacityReservationUsageResultSchema = t.Object({
  NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  CapacityReservationId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  InstanceType: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  TotalInstanceCount: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
  AvailableInstanceCount: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
  State: t.Optional(t.Intersect([CapacityReservationStateSchema, t.Unknown()])),
  InstanceUsages: t.Optional(t.Intersect([InstanceUsageSetSchema, t.Unknown()])),
})

export const CoipAddressUsageSchema = t.Object(
  {
    AllocationId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    AwsAccountId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    AwsService: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    CoIp: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'Describes address usage for a customer-owned address pool.' },
)

export const CoipAddressUsageSetSchema = t.Array(t.Intersect([CoipAddressUsageSchema, t.Unknown()]))

export const GetCoipPoolUsageResultSchema = t.Object({
  CoipPoolId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  CoipAddressUsages: t.Optional(t.Intersect([CoipAddressUsageSetSchema, t.Unknown()])),
  LocalGatewayRouteTableId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const GetConsoleOutputResultSchema = t.Object(
  {
    InstanceId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Output: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Timestamp: t.Optional(t.Intersect([DateTimeSchema, t.Unknown()])),
  },
  {
    example: {
      InstanceId: 'i-1234567890abcdef0',
      Output: '...',
      Timestamp: '2018-05-25T21:23:53.000Z',
    },
  },
)

export const GetConsoleScreenshotResultSchema = t.Object({
  ImageData: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  InstanceId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const UnlimitedSupportedInstanceFamilySchema = t.UnionEnum(['t2', 't3', 't3a', 't4g'], {
  default: undefined,
})

export const InstanceFamilyCreditSpecificationSchema = t.Object(
  {
    InstanceFamily: t.Optional(t.Intersect([UnlimitedSupportedInstanceFamilySchema, t.Unknown()])),
    CpuCredits: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  {
    description:
      'Describes the default credit option for CPU usage of a burstable performance instance family.',
  },
)

export const GetDefaultCreditSpecificationResultSchema = t.Object({
  InstanceFamilyCreditSpecification: t.Optional(
    t.Intersect([InstanceFamilyCreditSpecificationSchema, t.Unknown()]),
  ),
})

export const GetEbsDefaultKmsKeyIdResultSchema = t.Object({
  KmsKeyId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const GetEbsEncryptionByDefaultResultSchema = t.Object({
  EbsEncryptionByDefault: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
})

export const GetFlowLogsIntegrationTemplateResultSchema = t.Object({
  Result: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const PartitionLoadFrequencySchema = t.UnionEnum(['none', 'daily', 'weekly', 'monthly'], {
  default: undefined,
})

export const AthenaIntegrationSchema = t.Object(
  {
    IntegrationResultS3DestinationArn: t.Intersect([StringSchema, t.Unknown()]),
    PartitionLoadFrequency: t.Intersect([PartitionLoadFrequencySchema, t.Unknown()]),
    PartitionStartDate: t.Optional(t.Intersect([MillisecondDateTimeSchema, t.Unknown()])),
    PartitionEndDate: t.Optional(t.Intersect([MillisecondDateTimeSchema, t.Unknown()])),
  },
  { description: 'Describes integration options for Amazon Athena.' },
)

export const AthenaIntegrationsSetSchema = t.Array(
  t.Intersect([AthenaIntegrationSchema, t.Unknown()]),
  { minItems: 1, maxItems: 10 },
)

export const CapacityReservationGroupSchema = t.Object(
  {
    GroupArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    OwnerId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'Describes a resource group to which a Capacity Reservation has been added.' },
)

export const CapacityReservationGroupSetSchema = t.Array(
  t.Intersect([CapacityReservationGroupSchema, t.Unknown()]),
)

export const GetGroupsForCapacityReservationResultSchema = t.Object({
  NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  CapacityReservationGroups: t.Optional(
    t.Intersect([CapacityReservationGroupSetSchema, t.Unknown()]),
  ),
})

export const PurchaseSchema = t.Object(
  {
    CurrencyCode: t.Optional(t.Intersect([CurrencyCodeValuesSchema, t.Unknown()])),
    Duration: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    HostIdSet: t.Optional(t.Intersect([ResponseHostIdSetSchema, t.Unknown()])),
    HostReservationId: t.Optional(t.Intersect([HostReservationIdSchema, t.Unknown()])),
    HourlyPrice: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    InstanceFamily: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    PaymentOption: t.Optional(t.Intersect([PaymentOptionSchema, t.Unknown()])),
    UpfrontPrice: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'Describes the result of the purchase.' },
)

export const PurchaseSetSchema = t.Array(t.Intersect([PurchaseSchema, t.Unknown()]))

export const GetHostReservationPurchasePreviewResultSchema = t.Object({
  CurrencyCode: t.Optional(t.Intersect([CurrencyCodeValuesSchema, t.Unknown()])),
  Purchase: t.Optional(t.Intersect([PurchaseSetSchema, t.Unknown()])),
  TotalHourlyPrice: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  TotalUpfrontPrice: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const InstanceTypeInfoFromInstanceRequirementsSchema = t.Object(
  { InstanceType: t.Optional(t.Intersect([StringSchema, t.Unknown()])) },
  { description: 'The list of instance types with the specified instance attributes.' },
)

export const InstanceTypeInfoFromInstanceRequirementsSetSchema = t.Array(
  t.Intersect([InstanceTypeInfoFromInstanceRequirementsSchema, t.Unknown()]),
)

export const GetInstanceTypesFromInstanceRequirementsResultSchema = t.Object({
  InstanceTypes: t.Optional(
    t.Intersect([InstanceTypeInfoFromInstanceRequirementsSetSchema, t.Unknown()]),
  ),
  NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const GetInstanceUefiDataResultSchema = t.Object({
  InstanceId: t.Optional(t.Intersect([InstanceIdSchema, t.Unknown()])),
  UefiData: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const IpamAddressHistoryResourceTypeSchema = t.UnionEnum(
  ['eip', 'vpc', 'subnet', 'network-interface', 'instance'],
  { default: undefined },
)

export const IpamComplianceStatusSchema = t.UnionEnum(
  ['compliant', 'noncompliant', 'unmanaged', 'ignored'],
  { default: undefined },
)

export const IpamOverlapStatusSchema = t.UnionEnum(['overlapping', 'nonoverlapping', 'ignored'], {
  default: undefined,
})

export const IpamAddressHistoryRecordSchema = t.Object(
  {
    ResourceOwnerId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ResourceRegion: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ResourceType: t.Optional(t.Intersect([IpamAddressHistoryResourceTypeSchema, t.Unknown()])),
    ResourceId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ResourceCidr: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ResourceName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ResourceComplianceStatus: t.Optional(t.Intersect([IpamComplianceStatusSchema, t.Unknown()])),
    ResourceOverlapStatus: t.Optional(t.Intersect([IpamOverlapStatusSchema, t.Unknown()])),
    VpcId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    SampledStartTime: t.Optional(t.Intersect([MillisecondDateTimeSchema, t.Unknown()])),
    SampledEndTime: t.Optional(t.Intersect([MillisecondDateTimeSchema, t.Unknown()])),
  },
  {
    description:
      'The historical record of a CIDR within an IPAM scope. For more information, see <a href="https://docs.aws.amazon.com/vpc/latest/ipam/view-history-cidr-ipam.html">View the history of IP addresses</a> in the <i>Amazon VPC IPAM User Guide</i>. ',
  },
)

export const IpamAddressHistoryRecordSetSchema = t.Array(
  t.Intersect([IpamAddressHistoryRecordSchema, t.Unknown()]),
)

export const GetIpamAddressHistoryResultSchema = t.Object({
  HistoryRecords: t.Optional(t.Intersect([IpamAddressHistoryRecordSetSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const IpamDiscoveryFailureCodeSchema = t.UnionEnum(
  ['assume-role-failure', 'throttling-failure', 'unauthorized-failure'],
  { default: undefined },
)

export const IpamDiscoveryFailureReasonSchema = t.Object(
  {
    Code: t.Optional(t.Intersect([IpamDiscoveryFailureCodeSchema, t.Unknown()])),
    Message: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'The discovery failure reason.' },
)

export const IpamDiscoveredAccountSchema = t.Object(
  {
    AccountId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    DiscoveryRegion: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    FailureReason: t.Optional(t.Intersect([IpamDiscoveryFailureReasonSchema, t.Unknown()])),
    LastAttemptedDiscoveryTime: t.Optional(t.Intersect([MillisecondDateTimeSchema, t.Unknown()])),
    LastSuccessfulDiscoveryTime: t.Optional(t.Intersect([MillisecondDateTimeSchema, t.Unknown()])),
  },
  {
    description:
      'An IPAM discovered account. A discovered account is an Amazon Web Services account that is monitored under a resource discovery. If you have integrated IPAM with Amazon Web Services Organizations, all accounts in the organization are discovered accounts.',
  },
)

export const IpamDiscoveredAccountSetSchema = t.Array(
  t.Intersect([IpamDiscoveredAccountSchema, t.Unknown()]),
)

export const GetIpamDiscoveredAccountsResultSchema = t.Object({
  IpamDiscoveredAccounts: t.Optional(t.Intersect([IpamDiscoveredAccountSetSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const IpamResourceTypeSchema = t.UnionEnum(
  ['vpc', 'subnet', 'eip', 'public-ipv4-pool', 'ipv6-pool'],
  { default: undefined },
)

export const BoxedDoubleSchema = t.Number({ format: 'double' })

export const IpamDiscoveredResourceCidrSchema = t.Object(
  {
    IpamResourceDiscoveryId: t.Optional(t.Intersect([IpamResourceDiscoveryIdSchema, t.Unknown()])),
    ResourceRegion: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ResourceId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ResourceOwnerId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ResourceCidr: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ResourceType: t.Optional(t.Intersect([IpamResourceTypeSchema, t.Unknown()])),
    ResourceTags: t.Optional(t.Intersect([IpamResourceTagListSchema, t.Unknown()])),
    IpUsage: t.Optional(t.Intersect([BoxedDoubleSchema, t.Unknown()])),
    VpcId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    SampleTime: t.Optional(t.Intersect([MillisecondDateTimeSchema, t.Unknown()])),
  },
  {
    description:
      'An IPAM discovered resource CIDR. A discovered resource is a resource CIDR monitored under a resource discovery. The following resources can be discovered: VPCs, Public IPv4 pools, VPC subnets, and Elastic IP addresses. The discovered resource CIDR is the IP address range in CIDR notation that is associated with the resource.',
  },
)

export const IpamDiscoveredResourceCidrSetSchema = t.Array(
  t.Intersect([IpamDiscoveredResourceCidrSchema, t.Unknown()]),
)

export const GetIpamDiscoveredResourceCidrsResultSchema = t.Object({
  IpamDiscoveredResourceCidrs: t.Optional(
    t.Intersect([IpamDiscoveredResourceCidrSetSchema, t.Unknown()]),
  ),
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const IpamPoolAllocationSetSchema = t.Array(
  t.Intersect([IpamPoolAllocationSchema, t.Unknown()]),
)

export const GetIpamPoolAllocationsResultSchema = t.Object({
  IpamPoolAllocations: t.Optional(t.Intersect([IpamPoolAllocationSetSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const IpamPoolCidrSetSchema = t.Array(t.Intersect([IpamPoolCidrSchema, t.Unknown()]))

export const GetIpamPoolCidrsResultSchema = t.Object({
  IpamPoolCidrs: t.Optional(t.Intersect([IpamPoolCidrSetSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const IpamManagementStateSchema = t.UnionEnum(['managed', 'unmanaged', 'ignored'], {
  default: undefined,
})

export const IpamResourceCidrSchema = t.Object(
  {
    IpamId: t.Optional(t.Intersect([IpamIdSchema, t.Unknown()])),
    IpamScopeId: t.Optional(t.Intersect([IpamScopeIdSchema, t.Unknown()])),
    IpamPoolId: t.Optional(t.Intersect([IpamPoolIdSchema, t.Unknown()])),
    ResourceRegion: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ResourceOwnerId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ResourceId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ResourceName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ResourceCidr: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ResourceType: t.Optional(t.Intersect([IpamResourceTypeSchema, t.Unknown()])),
    ResourceTags: t.Optional(t.Intersect([IpamResourceTagListSchema, t.Unknown()])),
    IpUsage: t.Optional(t.Intersect([BoxedDoubleSchema, t.Unknown()])),
    ComplianceStatus: t.Optional(t.Intersect([IpamComplianceStatusSchema, t.Unknown()])),
    ManagementState: t.Optional(t.Intersect([IpamManagementStateSchema, t.Unknown()])),
    OverlapStatus: t.Optional(t.Intersect([IpamOverlapStatusSchema, t.Unknown()])),
    VpcId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'The CIDR for an IPAM resource.' },
)

export const IpamResourceCidrSetSchema = t.Array(t.Intersect([IpamResourceCidrSchema, t.Unknown()]))

export const GetIpamResourceCidrsResultSchema = t.Object({
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
  IpamResourceCidrs: t.Optional(t.Intersect([IpamResourceCidrSetSchema, t.Unknown()])),
})

export const GetLaunchTemplateDataResultSchema = t.Object(
  { LaunchTemplateData: t.Optional(t.Intersect([ResponseLaunchTemplateDataSchema, t.Unknown()])) },
  {
    example: {
      LaunchTemplateData: {
        BlockDeviceMappings: [
          {
            DeviceName: '/dev/xvda',
            Ebs: {
              DeleteOnTermination: true,
              Encrypted: false,
              Iops: 100,
              SnapshotId: 'snap-02594938353ef77d3',
              VolumeSize: 8,
              VolumeType: 'gp2',
            },
          },
        ],
        EbsOptimized: false,
        ImageId: 'ami-32cf7b4a',
        InstanceType: 't2.medium',
        KeyName: 'my-key-pair',
        Monitoring: { Enabled: false },
        NetworkInterfaces: [
          {
            AssociatePublicIpAddress: false,
            DeleteOnTermination: true,
            Description: '',
            DeviceIndex: 0,
            Groups: ['sg-d14e1bb4'],
            Ipv6Addresses: [],
            NetworkInterfaceId: 'eni-4338b5a9',
            PrivateIpAddress: '10.0.3.233',
            PrivateIpAddresses: [{ Primary: true, PrivateIpAddress: '10.0.3.233' }],
            SubnetId: 'subnet-5264e837',
          },
        ],
        Placement: { AvailabilityZone: 'us-east-2b', GroupName: '', Tenancy: 'default' },
      },
    },
  },
)

export const PrefixListAssociationSchema = t.Object(
  {
    ResourceId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ResourceOwner: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'Describes the resource with which a prefix list is associated.' },
)

export const PrefixListAssociationSetSchema = t.Array(
  t.Intersect([PrefixListAssociationSchema, t.Unknown()]),
)

export const GetManagedPrefixListAssociationsResultSchema = t.Object({
  PrefixListAssociations: t.Optional(t.Intersect([PrefixListAssociationSetSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const PrefixListEntrySchema = t.Object(
  {
    Cidr: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Description: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'Describes a prefix list entry.' },
)

export const PrefixListEntrySetSchema = t.Array(t.Intersect([PrefixListEntrySchema, t.Unknown()]))

export const GetManagedPrefixListEntriesResultSchema = t.Object({
  Entries: t.Optional(t.Intersect([PrefixListEntrySetSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const AccessScopeAnalysisFindingSchema = t.Object(
  {
    NetworkInsightsAccessScopeAnalysisId: t.Optional(
      t.Intersect([NetworkInsightsAccessScopeAnalysisIdSchema, t.Unknown()]),
    ),
    NetworkInsightsAccessScopeId: t.Optional(
      t.Intersect([NetworkInsightsAccessScopeIdSchema, t.Unknown()]),
    ),
    FindingId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    FindingComponents: t.Optional(t.Intersect([PathComponentListSchema, t.Unknown()])),
  },
  { description: 'Describes a finding for a Network Access Scope.' },
)

export const AccessScopeAnalysisFindingListSchema = t.Array(
  t.Intersect([AccessScopeAnalysisFindingSchema, t.Unknown()]),
)

export const GetNetworkInsightsAccessScopeAnalysisFindingsResultSchema = t.Object({
  NetworkInsightsAccessScopeAnalysisId: t.Optional(
    t.Intersect([NetworkInsightsAccessScopeAnalysisIdSchema, t.Unknown()]),
  ),
  AnalysisStatus: t.Optional(t.Intersect([AnalysisStatusSchema, t.Unknown()])),
  AnalysisFindings: t.Optional(t.Intersect([AccessScopeAnalysisFindingListSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const GetNetworkInsightsAccessScopeContentResultSchema = t.Object({
  NetworkInsightsAccessScopeContent: t.Optional(
    t.Intersect([NetworkInsightsAccessScopeContentSchema, t.Unknown()]),
  ),
})

export const GetPasswordDataResultSchema = t.Object({
  InstanceId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  PasswordData: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  Timestamp: t.Optional(t.Intersect([DateTimeSchema, t.Unknown()])),
})

export const ReservationValueSchema = t.Object(
  {
    HourlyPrice: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    RemainingTotalValue: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    RemainingUpfrontValue: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'The cost associated with the Reserved Instance.' },
)

export const ReservedInstanceReservationValueSchema = t.Object(
  {
    ReservationValue: t.Optional(t.Intersect([ReservationValueSchema, t.Unknown()])),
    ReservedInstanceId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'The total value of the Convertible Reserved Instance.' },
)

export const ReservedInstanceReservationValueSetSchema = t.Array(
  t.Intersect([ReservedInstanceReservationValueSchema, t.Unknown()]),
)

export const TargetConfigurationSchema = t.Object(
  {
    InstanceCount: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    OfferingId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'Information about the Convertible Reserved Instance offering.' },
)

export const TargetReservationValueSchema = t.Object(
  {
    ReservationValue: t.Optional(t.Intersect([ReservationValueSchema, t.Unknown()])),
    TargetConfiguration: t.Optional(t.Intersect([TargetConfigurationSchema, t.Unknown()])),
  },
  { description: 'The total value of the new Convertible Reserved Instances.' },
)

export const TargetReservationValueSetSchema = t.Array(
  t.Intersect([TargetReservationValueSchema, t.Unknown()]),
)

export const GetReservedInstancesExchangeQuoteResultSchema = t.Object(
  {
    CurrencyCode: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    IsValidExchange: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    OutputReservedInstancesWillExpireAt: t.Optional(t.Intersect([DateTimeSchema, t.Unknown()])),
    PaymentDue: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ReservedInstanceValueRollup: t.Optional(t.Intersect([ReservationValueSchema, t.Unknown()])),
    ReservedInstanceValueSet: t.Optional(
      t.Intersect([ReservedInstanceReservationValueSetSchema, t.Unknown()]),
    ),
    TargetConfigurationValueRollup: t.Optional(t.Intersect([ReservationValueSchema, t.Unknown()])),
    TargetConfigurationValueSet: t.Optional(
      t.Intersect([TargetReservationValueSetSchema, t.Unknown()]),
    ),
    ValidationFailureReason: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'Contains the output of GetReservedInstancesExchangeQuote.' },
)

export const GetSerialConsoleAccessStatusResultSchema = t.Object({
  SerialConsoleAccessEnabled: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
})

export const SpotPlacementScoreSchema = t.Object(
  {
    Region: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    AvailabilityZoneId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Score: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
  },
  {
    description:
      'The Spot placement score for this Region or Availability Zone. The score is calculated based on the assumption that the <code>capacity-optimized</code> allocation strategy is used and that all of the Availability Zones in the Region can be used.',
  },
)

export const SpotPlacementScoresSchema = t.Array(
  t.Intersect([SpotPlacementScoreSchema, t.Unknown()]),
)

export const GetSpotPlacementScoresResultSchema = t.Object({
  SpotPlacementScores: t.Optional(t.Intersect([SpotPlacementScoresSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const ArchitectureTypeSetSchema = t.Array(
  t.Intersect([ArchitectureTypeSchema, t.Unknown()]),
  { minItems: 0, maxItems: 3 },
)

export const VirtualizationTypeSetSchema = t.Array(
  t.Intersect([VirtualizationTypeSchema, t.Unknown()]),
  { minItems: 0, maxItems: 2 },
)

export const SubnetCidrReservationListSchema = t.Array(
  t.Intersect([SubnetCidrReservationSchema, t.Unknown()]),
)

export const GetSubnetCidrReservationsResultSchema = t.Object({
  SubnetIpv4CidrReservations: t.Optional(
    t.Intersect([SubnetCidrReservationListSchema, t.Unknown()]),
  ),
  SubnetIpv6CidrReservations: t.Optional(
    t.Intersect([SubnetCidrReservationListSchema, t.Unknown()]),
  ),
  NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const TransitGatewayAttachmentPropagationSchema = t.Object(
  {
    TransitGatewayRouteTableId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    State: t.Optional(t.Intersect([TransitGatewayPropagationStateSchema, t.Unknown()])),
  },
  { description: 'Describes a propagation route table.' },
)

export const TransitGatewayAttachmentPropagationListSchema = t.Array(
  t.Intersect([TransitGatewayAttachmentPropagationSchema, t.Unknown()]),
)

export const GetTransitGatewayAttachmentPropagationsResultSchema = t.Object({
  TransitGatewayAttachmentPropagations: t.Optional(
    t.Intersect([TransitGatewayAttachmentPropagationListSchema, t.Unknown()]),
  ),
  NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const TransitGatewayMulticastDomainAssociationSchema = t.Object(
  {
    TransitGatewayAttachmentId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ResourceId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ResourceType: t.Optional(
      t.Intersect([TransitGatewayAttachmentResourceTypeSchema, t.Unknown()]),
    ),
    ResourceOwnerId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Subnet: t.Optional(t.Intersect([SubnetAssociationSchema, t.Unknown()])),
  },
  { description: 'Describes the resources associated with the transit gateway multicast domain.' },
)

export const TransitGatewayMulticastDomainAssociationListSchema = t.Array(
  t.Intersect([TransitGatewayMulticastDomainAssociationSchema, t.Unknown()]),
)

export const GetTransitGatewayMulticastDomainAssociationsResultSchema = t.Object({
  MulticastDomainAssociations: t.Optional(
    t.Intersect([TransitGatewayMulticastDomainAssociationListSchema, t.Unknown()]),
  ),
  NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const TransitGatewayPolicyTableAssociationListSchema = t.Array(
  t.Intersect([TransitGatewayPolicyTableAssociationSchema, t.Unknown()]),
)

export const GetTransitGatewayPolicyTableAssociationsResultSchema = t.Object({
  Associations: t.Optional(
    t.Intersect([TransitGatewayPolicyTableAssociationListSchema, t.Unknown()]),
  ),
  NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const TransitGatewayPolicyRuleMetaDataSchema = t.Object(
  {
    MetaDataKey: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    MetaDataValue: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'Describes the meta data tags associated with a transit gateway policy rule.' },
)

export const TransitGatewayPolicyRuleSchema = t.Object(
  {
    SourceCidrBlock: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    SourcePortRange: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    DestinationCidrBlock: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    DestinationPortRange: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Protocol: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    MetaData: t.Optional(t.Intersect([TransitGatewayPolicyRuleMetaDataSchema, t.Unknown()])),
  },
  { description: 'Describes a rule associated with a transit gateway policy.' },
)

export const TransitGatewayPolicyTableEntrySchema = t.Object(
  {
    PolicyRuleNumber: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    PolicyRule: t.Optional(t.Intersect([TransitGatewayPolicyRuleSchema, t.Unknown()])),
    TargetRouteTableId: t.Optional(t.Intersect([TransitGatewayRouteTableIdSchema, t.Unknown()])),
  },
  { description: 'Describes a transit gateway policy table entry' },
)

export const TransitGatewayPolicyTableEntryListSchema = t.Array(
  t.Intersect([TransitGatewayPolicyTableEntrySchema, t.Unknown()]),
)

export const GetTransitGatewayPolicyTableEntriesResultSchema = t.Object({
  TransitGatewayPolicyTableEntries: t.Optional(
    t.Intersect([TransitGatewayPolicyTableEntryListSchema, t.Unknown()]),
  ),
})

export const TransitGatewayPrefixListReferenceSetSchema = t.Array(
  t.Intersect([TransitGatewayPrefixListReferenceSchema, t.Unknown()]),
)

export const GetTransitGatewayPrefixListReferencesResultSchema = t.Object({
  TransitGatewayPrefixListReferences: t.Optional(
    t.Intersect([TransitGatewayPrefixListReferenceSetSchema, t.Unknown()]),
  ),
  NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const TransitGatewayRouteTableAssociationSchema = t.Object(
  {
    TransitGatewayAttachmentId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ResourceId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ResourceType: t.Optional(
      t.Intersect([TransitGatewayAttachmentResourceTypeSchema, t.Unknown()]),
    ),
    State: t.Optional(t.Intersect([TransitGatewayAssociationStateSchema, t.Unknown()])),
  },
  { description: 'Describes an association between a route table and a resource attachment.' },
)

export const TransitGatewayRouteTableAssociationListSchema = t.Array(
  t.Intersect([TransitGatewayRouteTableAssociationSchema, t.Unknown()]),
)

export const GetTransitGatewayRouteTableAssociationsResultSchema = t.Object({
  Associations: t.Optional(
    t.Intersect([TransitGatewayRouteTableAssociationListSchema, t.Unknown()]),
  ),
  NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const TransitGatewayRouteTablePropagationSchema = t.Object(
  {
    TransitGatewayAttachmentId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ResourceId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ResourceType: t.Optional(
      t.Intersect([TransitGatewayAttachmentResourceTypeSchema, t.Unknown()]),
    ),
    State: t.Optional(t.Intersect([TransitGatewayPropagationStateSchema, t.Unknown()])),
    TransitGatewayRouteTableAnnouncementId: t.Optional(
      t.Intersect([TransitGatewayRouteTableAnnouncementIdSchema, t.Unknown()]),
    ),
  },
  { description: 'Describes a route table propagation.' },
)

export const TransitGatewayRouteTablePropagationListSchema = t.Array(
  t.Intersect([TransitGatewayRouteTablePropagationSchema, t.Unknown()]),
)

export const GetTransitGatewayRouteTablePropagationsResultSchema = t.Object({
  TransitGatewayRouteTablePropagations: t.Optional(
    t.Intersect([TransitGatewayRouteTablePropagationListSchema, t.Unknown()]),
  ),
  NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const GetVerifiedAccessEndpointPolicyResultSchema = t.Object({
  PolicyEnabled: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  PolicyDocument: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const GetVerifiedAccessGroupPolicyResultSchema = t.Object({
  PolicyEnabled: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  PolicyDocument: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const VpnConnectionDeviceSampleConfigurationSchema = t.String()

export const GetVpnConnectionDeviceSampleConfigurationResultSchema = t.Object({
  VpnConnectionDeviceSampleConfiguration: t.Optional(
    t.Intersect([VpnConnectionDeviceSampleConfigurationSchema, t.Unknown()]),
  ),
})

export const VpnConnectionDeviceTypeSchema = t.Object(
  {
    VpnConnectionDeviceTypeId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Vendor: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Platform: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Software: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  {
    description:
      'List of customer gateway devices that have a sample configuration file available for use. You can also see the list of device types with sample configuration files available under <a href="https://docs.aws.amazon.com/vpn/latest/s2svpn/your-cgw.html">Your customer gateway device</a> in the <i>Amazon Web Services Site-to-Site VPN User Guide</i>.',
  },
)

export const VpnConnectionDeviceTypeListSchema = t.Array(
  t.Intersect([VpnConnectionDeviceTypeSchema, t.Unknown()]),
)

export const GetVpnConnectionDeviceTypesResultSchema = t.Object({
  VpnConnectionDeviceTypes: t.Optional(
    t.Intersect([VpnConnectionDeviceTypeListSchema, t.Unknown()]),
  ),
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const MaintenanceDetailsSchema = t.Object(
  {
    PendingMaintenance: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    MaintenanceAutoAppliedAfter: t.Optional(t.Intersect([MillisecondDateTimeSchema, t.Unknown()])),
    LastMaintenanceApplied: t.Optional(t.Intersect([MillisecondDateTimeSchema, t.Unknown()])),
  },
  { description: 'Details for Site-to-Site VPN tunnel endpoint maintenance events.' },
)

export const GetVpnTunnelReplacementStatusResultSchema = t.Object({
  VpnConnectionId: t.Optional(t.Intersect([VpnConnectionIdSchema, t.Unknown()])),
  TransitGatewayId: t.Optional(t.Intersect([TransitGatewayIdSchema, t.Unknown()])),
  CustomerGatewayId: t.Optional(t.Intersect([CustomerGatewayIdSchema, t.Unknown()])),
  VpnGatewayId: t.Optional(t.Intersect([VpnGatewayIdSchema, t.Unknown()])),
  VpnTunnelOutsideIpAddress: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  MaintenanceDetails: t.Optional(t.Intersect([MaintenanceDetailsSchema, t.Unknown()])),
})

export const ImportClientVpnClientCertificateRevocationListResultSchema = t.Object({
  Return: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
})

export const ImportImageResultSchema = t.Object({
  Architecture: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  Description: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  Encrypted: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  Hypervisor: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  ImageId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  ImportTaskId: t.Optional(t.Intersect([ImportImageTaskIdSchema, t.Unknown()])),
  KmsKeyId: t.Optional(t.Intersect([KmsKeyIdSchema, t.Unknown()])),
  LicenseType: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  Platform: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  Progress: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  SnapshotDetails: t.Optional(t.Intersect([SnapshotDetailListSchema, t.Unknown()])),
  Status: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  StatusMessage: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  LicenseSpecifications: t.Optional(
    t.Intersect([ImportImageLicenseSpecificationListResponseSchema, t.Unknown()]),
  ),
  Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
  UsageOperation: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const UserBucketSchema = t.Object(
  {
    S3Bucket: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    S3Key: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'Describes the Amazon S3 bucket for the disk image.' },
)

export const ImageDiskContainerSchema = t.Object(
  {
    Description: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    DeviceName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Format: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    SnapshotId: t.Optional(t.Intersect([SnapshotIdSchema, t.Unknown()])),
    Url: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    UserBucket: t.Optional(t.Intersect([UserBucketSchema, t.Unknown()])),
  },
  { description: 'Describes the disk container object for an import image task.' },
)

export const ImportImageLicenseConfigurationRequestSchema = t.Object(
  { LicenseConfigurationArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])) },
  { description: 'The request information of license configurations.' },
)

export const ImportInstanceResultSchema = t.Object({
  ConversionTask: t.Optional(t.Intersect([ConversionTaskSchema, t.Unknown()])),
})

export const ImportManifestUrlSchema = t.String()

export const DiskImageDetailSchema = t.Object(
  {
    Bytes: t.Intersect([LongSchema, t.Unknown()]),
    Format: t.Intersect([DiskImageFormatSchema, t.Unknown()]),
    ImportManifestUrl: t.Intersect([ImportManifestUrlSchema, t.Unknown()]),
  },
  { description: 'Describes a disk image.' },
)

export const VolumeDetailSchema = t.Object(
  { Size: t.Intersect([LongSchema, t.Unknown()]) },
  { description: 'Describes an EBS volume.' },
)

export const DiskImageSchema = t.Object(
  {
    Description: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Image: t.Optional(t.Intersect([DiskImageDetailSchema, t.Unknown()])),
    Volume: t.Optional(t.Intersect([VolumeDetailSchema, t.Unknown()])),
  },
  { description: 'Describes a disk image.' },
)

export const UserDataSchema = t.Object(
  { Data: t.Optional(t.Intersect([StringSchema, t.Unknown()])) },
  { description: 'Describes the user data for an instance.' },
)

export const ImportKeyPairResultSchema = t.Object({
  KeyFingerprint: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  KeyName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  KeyPairId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
})

export const ImportSnapshotResultSchema = t.Object({
  Description: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  ImportTaskId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  SnapshotTaskDetail: t.Optional(t.Intersect([SnapshotTaskDetailSchema, t.Unknown()])),
  Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
})

export const ImportVolumeResultSchema = t.Object({
  ConversionTask: t.Optional(t.Intersect([ConversionTaskSchema, t.Unknown()])),
})

export const ImageRecycleBinInfoSchema = t.Object(
  {
    ImageId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Name: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Description: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    RecycleBinEnterTime: t.Optional(t.Intersect([MillisecondDateTimeSchema, t.Unknown()])),
    RecycleBinExitTime: t.Optional(t.Intersect([MillisecondDateTimeSchema, t.Unknown()])),
  },
  { description: 'Information about an AMI that is currently in the Recycle Bin.' },
)

export const ImageRecycleBinInfoListSchema = t.Array(
  t.Intersect([ImageRecycleBinInfoSchema, t.Unknown()]),
)

export const ListImagesInRecycleBinResultSchema = t.Object({
  Images: t.Optional(t.Intersect([ImageRecycleBinInfoListSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const SnapshotRecycleBinInfoSchema = t.Object(
  {
    SnapshotId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    RecycleBinEnterTime: t.Optional(t.Intersect([MillisecondDateTimeSchema, t.Unknown()])),
    RecycleBinExitTime: t.Optional(t.Intersect([MillisecondDateTimeSchema, t.Unknown()])),
    Description: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    VolumeId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'Information about a snapshot that is currently in the Recycle Bin.' },
)

export const SnapshotRecycleBinInfoListSchema = t.Array(
  t.Intersect([SnapshotRecycleBinInfoSchema, t.Unknown()]),
)

export const ListSnapshotsInRecycleBinResultSchema = t.Object({
  Snapshots: t.Optional(t.Intersect([SnapshotRecycleBinInfoListSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const ModifyAddressAttributeResultSchema = t.Object({
  Address: t.Optional(t.Intersect([AddressAttributeSchema, t.Unknown()])),
})

export const ModifyAvailabilityZoneGroupResultSchema = t.Object({
  Return: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
})

export const ModifyCapacityReservationResultSchema = t.Object({
  Return: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
})

export const ModifyCapacityReservationFleetResultSchema = t.Object({
  Return: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
})

export const ModifyClientVpnEndpointResultSchema = t.Object({
  Return: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
})

export const ModifyDefaultCreditSpecificationResultSchema = t.Object({
  InstanceFamilyCreditSpecification: t.Optional(
    t.Intersect([InstanceFamilyCreditSpecificationSchema, t.Unknown()]),
  ),
})

export const ModifyEbsDefaultKmsKeyIdResultSchema = t.Object({
  KmsKeyId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const ModifyFleetResultSchema = t.Object({
  Return: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
})

export const ModifyFpgaImageAttributeResultSchema = t.Object({
  FpgaImageAttribute: t.Optional(t.Intersect([FpgaImageAttributeSchema, t.Unknown()])),
})

export const LoadPermissionRequestSchema = t.Object(
  {
    Group: t.Optional(t.Intersect([PermissionGroupSchema, t.Unknown()])),
    UserId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'Describes a load permission.' },
)

export const LoadPermissionListRequestSchema = t.Array(
  t.Intersect([LoadPermissionRequestSchema, t.Unknown()]),
)

export const UnsuccessfulItemListSchema = t.Array(
  t.Intersect([UnsuccessfulItemSchema, t.Unknown()]),
)

export const ModifyHostsResultSchema = t.Object({
  Successful: t.Optional(t.Intersect([ResponseHostIdListSchema, t.Unknown()])),
  Unsuccessful: t.Optional(t.Intersect([UnsuccessfulItemListSchema, t.Unknown()])),
})

export const EbsInstanceBlockDeviceSpecificationSchema = t.Object(
  {
    DeleteOnTermination: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    VolumeId: t.Optional(t.Intersect([VolumeIdSchema, t.Unknown()])),
  },
  {
    description:
      'Describes information used to set up an EBS volume specified in a block device mapping.',
  },
)

export const InstanceBlockDeviceMappingSpecificationSchema = t.Object(
  {
    DeviceName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Ebs: t.Optional(t.Intersect([EbsInstanceBlockDeviceSpecificationSchema, t.Unknown()])),
    NoDevice: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    VirtualName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'Describes a block device mapping entry.' },
)

export const ModifyInstanceCapacityReservationAttributesResultSchema = t.Object({
  Return: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
})

export const SuccessfulInstanceCreditSpecificationItemSchema = t.Object(
  { InstanceId: t.Optional(t.Intersect([StringSchema, t.Unknown()])) },
  {
    description:
      'Describes the burstable performance instance whose credit option for CPU usage was successfully modified.',
  },
)

export const SuccessfulInstanceCreditSpecificationSetSchema = t.Array(
  t.Intersect([SuccessfulInstanceCreditSpecificationItemSchema, t.Unknown()]),
)

export const UnsuccessfulInstanceCreditSpecificationErrorCodeSchema = t.UnionEnum(
  [
    'InvalidInstanceID.Malformed',
    'InvalidInstanceID.NotFound',
    'IncorrectInstanceState',
    'InstanceCreditSpecification.NotSupported',
  ],
  { default: undefined },
)

export const UnsuccessfulInstanceCreditSpecificationItemErrorSchema = t.Object(
  {
    Code: t.Optional(
      t.Intersect([UnsuccessfulInstanceCreditSpecificationErrorCodeSchema, t.Unknown()]),
    ),
    Message: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  {
    description:
      'Information about the error for the burstable performance instance whose credit option for CPU usage was not modified.',
  },
)

export const UnsuccessfulInstanceCreditSpecificationItemSchema = t.Object(
  {
    InstanceId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Error: t.Optional(
      t.Intersect([UnsuccessfulInstanceCreditSpecificationItemErrorSchema, t.Unknown()]),
    ),
  },
  {
    description:
      'Describes the burstable performance instance whose credit option for CPU usage was not modified.',
  },
)

export const UnsuccessfulInstanceCreditSpecificationSetSchema = t.Array(
  t.Intersect([UnsuccessfulInstanceCreditSpecificationItemSchema, t.Unknown()]),
)

export const ModifyInstanceCreditSpecificationResultSchema = t.Object({
  SuccessfulInstanceCreditSpecifications: t.Optional(
    t.Intersect([SuccessfulInstanceCreditSpecificationSetSchema, t.Unknown()]),
  ),
  UnsuccessfulInstanceCreditSpecifications: t.Optional(
    t.Intersect([UnsuccessfulInstanceCreditSpecificationSetSchema, t.Unknown()]),
  ),
})

export const InstanceCreditSpecificationRequestSchema = t.Object(
  {
    InstanceId: t.Intersect([InstanceIdSchema, t.Unknown()]),
    CpuCredits: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'Describes the credit option for CPU usage of a burstable performance instance.' },
)

export const ModifyInstanceEventStartTimeResultSchema = t.Object({
  Event: t.Optional(t.Intersect([InstanceStatusEventSchema, t.Unknown()])),
})

export const ModifyInstanceEventWindowResultSchema = t.Object({
  InstanceEventWindow: t.Optional(t.Intersect([InstanceEventWindowSchema, t.Unknown()])),
})

export const ModifyInstanceMaintenanceOptionsResultSchema = t.Object({
  InstanceId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  AutoRecovery: t.Optional(t.Intersect([InstanceAutoRecoveryStateSchema, t.Unknown()])),
})

export const ModifyInstanceMetadataOptionsResultSchema = t.Object({
  InstanceId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  InstanceMetadataOptions: t.Optional(
    t.Intersect([InstanceMetadataOptionsResponseSchema, t.Unknown()]),
  ),
})

export const ModifyInstancePlacementResultSchema = t.Object({
  Return: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
})

export const ModifyIpamResultSchema = t.Object({
  Ipam: t.Optional(t.Intersect([IpamSchema, t.Unknown()])),
})

export const RemoveIpamOperatingRegionSchema = t.Object(
  { RegionName: t.Optional(t.Intersect([StringSchema, t.Unknown()])) },
  {
    description:
      '<p>Remove an operating Region from an IPAM. Operating Regions are Amazon Web Services Regions where the IPAM is allowed to manage IP address CIDRs. IPAM only discovers and monitors resources in the Amazon Web Services Regions you select as operating Regions.</p> <p>For more information about operating Regions, see <a href="https://docs.aws.amazon.com/vpc/latest/ipam/create-ipam.html">Create an IPAM</a> in the <i>Amazon VPC IPAM User Guide</i> </p>',
  },
)

export const ModifyIpamPoolResultSchema = t.Object({
  IpamPool: t.Optional(t.Intersect([IpamPoolSchema, t.Unknown()])),
})

export const ModifyIpamResourceCidrResultSchema = t.Object({
  IpamResourceCidr: t.Optional(t.Intersect([IpamResourceCidrSchema, t.Unknown()])),
})

export const ModifyIpamResourceDiscoveryResultSchema = t.Object({
  IpamResourceDiscovery: t.Optional(t.Intersect([IpamResourceDiscoverySchema, t.Unknown()])),
})

export const ModifyIpamScopeResultSchema = t.Object({
  IpamScope: t.Optional(t.Intersect([IpamScopeSchema, t.Unknown()])),
})

export const ModifyLaunchTemplateResultSchema = t.Object(
  { LaunchTemplate: t.Optional(t.Intersect([LaunchTemplateSchema, t.Unknown()])) },
  {
    example: {
      LaunchTemplate: {
        CreateTime: '2017-12-01T13:35:46.000Z',
        CreatedBy: 'arn:aws:iam::123456789012:root',
        DefaultVersionNumber: 2,
        LatestVersionNumber: 2,
        LaunchTemplateId: 'lt-0abcd290751193123',
        LaunchTemplateName: 'WebServers',
      },
    },
  },
)

export const ModifyLocalGatewayRouteResultSchema = t.Object({
  Route: t.Optional(t.Intersect([LocalGatewayRouteSchema, t.Unknown()])),
})

export const ModifyManagedPrefixListResultSchema = t.Object({
  PrefixList: t.Optional(t.Intersect([ManagedPrefixListSchema, t.Unknown()])),
})

export const RemovePrefixListEntrySchema = t.Object(
  { Cidr: t.Intersect([StringSchema, t.Unknown()]) },
  { description: 'An entry for a prefix list.' },
)

export const NetworkInterfaceAttachmentIdSchema = t.String()

export const ModifyPrivateDnsNameOptionsResultSchema = t.Object({
  Return: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
})

export const ModifyReservedInstancesResultSchema = t.Object(
  { ReservedInstancesModificationId: t.Optional(t.Intersect([StringSchema, t.Unknown()])) },
  { description: 'Contains the output of ModifyReservedInstances.' },
)

export const ModifySecurityGroupRulesResultSchema = t.Object({
  Return: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
})

export const SecurityGroupRuleRequestSchema = t.Object(
  {
    IpProtocol: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    FromPort: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    ToPort: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    CidrIpv4: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    CidrIpv6: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    PrefixListId: t.Optional(t.Intersect([PrefixListResourceIdSchema, t.Unknown()])),
    ReferencedGroupId: t.Optional(t.Intersect([SecurityGroupIdSchema, t.Unknown()])),
    Description: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  {
    description:
      '<p>Describes a security group rule.</p> <p>You must specify exactly one of the following parameters, based on the rule type:</p> <ul> <li> <p>CidrIpv4</p> </li> <li> <p>CidrIpv6</p> </li> <li> <p>PrefixListId</p> </li> <li> <p>ReferencedGroupId</p> </li> </ul> <p>When you modify a rule, you cannot change the rule type. For example, if the rule uses an IPv4 address range, you must use <code>CidrIpv4</code> to specify a new IPv4 address range.</p>',
  },
)

export const SecurityGroupRuleUpdateSchema = t.Object(
  {
    SecurityGroupRuleId: t.Intersect([SecurityGroupRuleIdSchema, t.Unknown()]),
    SecurityGroupRule: t.Optional(t.Intersect([SecurityGroupRuleRequestSchema, t.Unknown()])),
  },
  { description: 'Describes an update to a security group rule.' },
)

export const ModifySnapshotTierResultSchema = t.Object({
  SnapshotId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  TieringStartTime: t.Optional(t.Intersect([MillisecondDateTimeSchema, t.Unknown()])),
})

export const ModifySpotFleetRequestResponseSchema = t.Object(
  { Return: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])) },
  { example: { Return: true }, description: 'Contains the output of ModifySpotFleetRequest.' },
)

export const ModifyTrafficMirrorFilterNetworkServicesResultSchema = t.Object({
  TrafficMirrorFilter: t.Optional(t.Intersect([TrafficMirrorFilterSchema, t.Unknown()])),
})

export const ModifyTrafficMirrorFilterRuleResultSchema = t.Object({
  TrafficMirrorFilterRule: t.Optional(t.Intersect([TrafficMirrorFilterRuleSchema, t.Unknown()])),
})

export const TrafficMirrorFilterRuleFieldSchema = t.UnionEnum(
  ['destination-port-range', 'source-port-range', 'protocol', 'description'],
  { default: undefined },
)

export const ModifyTrafficMirrorSessionResultSchema = t.Object({
  TrafficMirrorSession: t.Optional(t.Intersect([TrafficMirrorSessionSchema, t.Unknown()])),
})

export const TrafficMirrorSessionFieldSchema = t.UnionEnum(
  ['packet-length', 'description', 'virtual-network-id'],
  { default: undefined },
)

export const ModifyTransitGatewayResultSchema = t.Object({
  TransitGateway: t.Optional(t.Intersect([TransitGatewaySchema, t.Unknown()])),
})

export const ModifyTransitGatewayPrefixListReferenceResultSchema = t.Object({
  TransitGatewayPrefixListReference: t.Optional(
    t.Intersect([TransitGatewayPrefixListReferenceSchema, t.Unknown()]),
  ),
})

export const ModifyTransitGatewayVpcAttachmentResultSchema = t.Object({
  TransitGatewayVpcAttachment: t.Optional(
    t.Intersect([TransitGatewayVpcAttachmentSchema, t.Unknown()]),
  ),
})

export const ModifyVerifiedAccessEndpointResultSchema = t.Object({
  VerifiedAccessEndpoint: t.Optional(t.Intersect([VerifiedAccessEndpointSchema, t.Unknown()])),
})

export const ModifyVerifiedAccessEndpointSubnetIdListSchema = t.Array(
  t.Intersect([SubnetIdSchema, t.Unknown()]),
)

export const ModifyVerifiedAccessEndpointPolicyResultSchema = t.Object({
  PolicyEnabled: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  PolicyDocument: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const ModifyVerifiedAccessGroupResultSchema = t.Object({
  VerifiedAccessGroup: t.Optional(t.Intersect([VerifiedAccessGroupSchema, t.Unknown()])),
})

export const ModifyVerifiedAccessGroupPolicyResultSchema = t.Object({
  PolicyEnabled: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  PolicyDocument: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const ModifyVerifiedAccessInstanceResultSchema = t.Object({
  VerifiedAccessInstance: t.Optional(t.Intersect([VerifiedAccessInstanceSchema, t.Unknown()])),
})

export const ModifyVerifiedAccessInstanceLoggingConfigurationResultSchema = t.Object({
  LoggingConfiguration: t.Optional(
    t.Intersect([VerifiedAccessInstanceLoggingConfigurationSchema, t.Unknown()]),
  ),
})

export const VerifiedAccessLogS3DestinationOptionsSchema = t.Object(
  {
    Enabled: t.Intersect([BooleanSchema, t.Unknown()]),
    BucketName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Prefix: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    BucketOwner: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'Options for Amazon S3 as a logging destination.' },
)

export const VerifiedAccessLogCloudWatchLogsDestinationOptionsSchema = t.Object(
  {
    Enabled: t.Intersect([BooleanSchema, t.Unknown()]),
    LogGroup: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'Options for CloudWatch Logs as a logging destination.' },
)

export const VerifiedAccessLogKinesisDataFirehoseDestinationOptionsSchema = t.Object(
  {
    Enabled: t.Intersect([BooleanSchema, t.Unknown()]),
    DeliveryStream: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'Describes Amazon Kinesis Data Firehose logging options.' },
)

export const ModifyVerifiedAccessTrustProviderResultSchema = t.Object({
  VerifiedAccessTrustProvider: t.Optional(
    t.Intersect([VerifiedAccessTrustProviderSchema, t.Unknown()]),
  ),
})

export const ModifyVolumeResultSchema = t.Object({
  VolumeModification: t.Optional(t.Intersect([VolumeModificationSchema, t.Unknown()])),
})

export const ModifyVpcEndpointResultSchema = t.Object({
  Return: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
})

export const ModifyVpcEndpointConnectionNotificationResultSchema = t.Object({
  ReturnValue: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
})

export const ModifyVpcEndpointServiceConfigurationResultSchema = t.Object({
  Return: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
})

export const ModifyVpcEndpointServicePayerResponsibilityResultSchema = t.Object({
  ReturnValue: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
})

export const AddedPrincipalSchema = t.Object(
  {
    PrincipalType: t.Optional(t.Intersect([PrincipalTypeSchema, t.Unknown()])),
    Principal: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ServicePermissionId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ServiceId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'Describes a principal.' },
)

export const AddedPrincipalSetSchema = t.Array(t.Intersect([AddedPrincipalSchema, t.Unknown()]))

export const ModifyVpcEndpointServicePermissionsResultSchema = t.Object({
  AddedPrincipals: t.Optional(t.Intersect([AddedPrincipalSetSchema, t.Unknown()])),
  ReturnValue: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
})

export const PeeringConnectionOptionsSchema = t.Object(
  {
    AllowDnsResolutionFromRemoteVpc: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    AllowEgressFromLocalClassicLinkToRemoteVpc: t.Optional(
      t.Intersect([BooleanSchema, t.Unknown()]),
    ),
    AllowEgressFromLocalVpcToRemoteClassicLink: t.Optional(
      t.Intersect([BooleanSchema, t.Unknown()]),
    ),
  },
  {
    description:
      '<note> <p>We are retiring EC2-Classic. We recommend that you migrate from EC2-Classic to a VPC. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/vpc-migrate.html">Migrate from EC2-Classic to a VPC</a> in the <i>Amazon Elastic Compute Cloud User Guide</i>.</p> </note> <p>Describes the VPC peering connection options.</p>',
  },
)

export const ModifyVpcPeeringConnectionOptionsResultSchema = t.Object({
  AccepterPeeringConnectionOptions: t.Optional(
    t.Intersect([PeeringConnectionOptionsSchema, t.Unknown()]),
  ),
  RequesterPeeringConnectionOptions: t.Optional(
    t.Intersect([PeeringConnectionOptionsSchema, t.Unknown()]),
  ),
})

export const ModifyVpcTenancyResultSchema = t.Object({
  ReturnValue: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
})

export const ModifyVpnConnectionResultSchema = t.Object({
  VpnConnection: t.Optional(t.Intersect([VpnConnectionSchema, t.Unknown()])),
})

export const ModifyVpnConnectionOptionsResultSchema = t.Object({
  VpnConnection: t.Optional(t.Intersect([VpnConnectionSchema, t.Unknown()])),
})

export const ModifyVpnTunnelCertificateResultSchema = t.Object({
  VpnConnection: t.Optional(t.Intersect([VpnConnectionSchema, t.Unknown()])),
})

export const ModifyVpnTunnelOptionsResultSchema = t.Object({
  VpnConnection: t.Optional(t.Intersect([VpnConnectionSchema, t.Unknown()])),
})

export const InstanceMonitoringSchema = t.Object(
  {
    InstanceId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Monitoring: t.Optional(t.Intersect([MonitoringSchema, t.Unknown()])),
  },
  { description: 'Describes the monitoring of an instance.' },
)

export const InstanceMonitoringListSchema = t.Array(
  t.Intersect([InstanceMonitoringSchema, t.Unknown()]),
)

export const MonitorInstancesResultSchema = t.Object({
  InstanceMonitorings: t.Optional(t.Intersect([InstanceMonitoringListSchema, t.Unknown()])),
})

export const StatusSchema = t.UnionEnum(['MoveInProgress', 'InVpc', 'InClassic'], {
  default: undefined,
})

export const MoveAddressToVpcResultSchema = t.Object(
  {
    AllocationId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Status: t.Optional(t.Intersect([StatusSchema, t.Unknown()])),
  },
  { example: { Status: 'MoveInProgress' } },
)

export const MoveByoipCidrToIpamResultSchema = t.Object({
  ByoipCidr: t.Optional(t.Intersect([ByoipCidrSchema, t.Unknown()])),
})

export const ProvisionByoipCidrResultSchema = t.Object({
  ByoipCidr: t.Optional(t.Intersect([ByoipCidrSchema, t.Unknown()])),
})

export const ProvisionIpamPoolCidrResultSchema = t.Object({
  IpamPoolCidr: t.Optional(t.Intersect([IpamPoolCidrSchema, t.Unknown()])),
})

export const ProvisionPublicIpv4PoolCidrResultSchema = t.Object({
  PoolId: t.Optional(t.Intersect([Ipv4PoolEc2IdSchema, t.Unknown()])),
  PoolAddressRange: t.Optional(t.Intersect([PublicIpv4PoolRangeSchema, t.Unknown()])),
})

export const PurchaseHostReservationResultSchema = t.Object({
  ClientToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  CurrencyCode: t.Optional(t.Intersect([CurrencyCodeValuesSchema, t.Unknown()])),
  Purchase: t.Optional(t.Intersect([PurchaseSetSchema, t.Unknown()])),
  TotalHourlyPrice: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  TotalUpfrontPrice: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const PurchaseReservedInstancesOfferingResultSchema = t.Object(
  { ReservedInstancesId: t.Optional(t.Intersect([StringSchema, t.Unknown()])) },
  { description: 'Contains the output of PurchaseReservedInstancesOffering.' },
)

export const PurchasedScheduledInstanceSetSchema = t.Array(
  t.Intersect([ScheduledInstanceSchema, t.Unknown()]),
)

export const PurchaseScheduledInstancesResultSchema = t.Object(
  {
    ScheduledInstanceSet: t.Optional(
      t.Intersect([PurchasedScheduledInstanceSetSchema, t.Unknown()]),
    ),
  },
  {
    example: {
      ScheduledInstanceSet: [
        {
          AvailabilityZone: 'us-west-2b',
          CreateDate: '2016-01-25T21:43:38.612Z',
          HourlyPrice: '0.095',
          InstanceCount: 1,
          InstanceType: 'c4.large',
          NetworkPlatform: 'EC2-VPC',
          NextSlotStartTime: '2016-01-31T09:00:00Z',
          Platform: 'Linux/UNIX',
          Recurrence: {
            Frequency: 'Weekly',
            Interval: 1,
            OccurrenceDaySet: [1],
            OccurrenceRelativeToEnd: false,
            OccurrenceUnit: '',
          },
          ScheduledInstanceId: 'sci-1234-1234-1234-1234-123456789012',
          SlotDurationInHours: 32,
          TermEndDate: '2017-01-31T09:00:00Z',
          TermStartDate: '2016-01-31T09:00:00Z',
          TotalScheduledInstanceHours: 1696,
        },
      ],
    },
    description: 'Contains the output of PurchaseScheduledInstances.',
  },
)

export const PurchaseRequestSchema = t.Object(
  {
    InstanceCount: t.Intersect([IntegerSchema, t.Unknown()]),
    PurchaseToken: t.Intersect([StringSchema, t.Unknown()]),
  },
  { description: 'Describes a request to purchase Scheduled Instances.' },
)

export const RegisterImageResultSchema = t.Object(
  { ImageId: t.Optional(t.Intersect([StringSchema, t.Unknown()])) },
  { description: 'Contains the output of RegisterImage.' },
)

export const RegisterInstanceEventNotificationAttributesResultSchema = t.Object({
  InstanceTagAttribute: t.Optional(
    t.Intersect([InstanceTagNotificationAttributeSchema, t.Unknown()]),
  ),
})

export const TransitGatewayMulticastRegisteredGroupMembersSchema = t.Object(
  {
    TransitGatewayMulticastDomainId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    RegisteredNetworkInterfaceIds: t.Optional(t.Intersect([ValueStringListSchema, t.Unknown()])),
    GroupIpAddress: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'Describes the registered transit gateway multicast group members.' },
)

export const RegisterTransitGatewayMulticastGroupMembersResultSchema = t.Object({
  RegisteredMulticastGroupMembers: t.Optional(
    t.Intersect([TransitGatewayMulticastRegisteredGroupMembersSchema, t.Unknown()]),
  ),
})

export const TransitGatewayMulticastRegisteredGroupSourcesSchema = t.Object(
  {
    TransitGatewayMulticastDomainId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    RegisteredNetworkInterfaceIds: t.Optional(t.Intersect([ValueStringListSchema, t.Unknown()])),
    GroupIpAddress: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'Describes the members registered with the transit gateway multicast group.' },
)

export const RegisterTransitGatewayMulticastGroupSourcesResultSchema = t.Object({
  RegisteredMulticastGroupSources: t.Optional(
    t.Intersect([TransitGatewayMulticastRegisteredGroupSourcesSchema, t.Unknown()]),
  ),
})

export const RejectTransitGatewayMulticastDomainAssociationsResultSchema = t.Object({
  Associations: t.Optional(
    t.Intersect([TransitGatewayMulticastDomainAssociationsSchema, t.Unknown()]),
  ),
})

export const RejectTransitGatewayPeeringAttachmentResultSchema = t.Object({
  TransitGatewayPeeringAttachment: t.Optional(
    t.Intersect([TransitGatewayPeeringAttachmentSchema, t.Unknown()]),
  ),
})

export const RejectTransitGatewayVpcAttachmentResultSchema = t.Object({
  TransitGatewayVpcAttachment: t.Optional(
    t.Intersect([TransitGatewayVpcAttachmentSchema, t.Unknown()]),
  ),
})

export const RejectVpcEndpointConnectionsResultSchema = t.Object({
  Unsuccessful: t.Optional(t.Intersect([UnsuccessfulItemSetSchema, t.Unknown()])),
})

export const RejectVpcPeeringConnectionResultSchema = t.Object({
  Return: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
})

export const ReleaseHostsResultSchema = t.Object({
  Successful: t.Optional(t.Intersect([ResponseHostIdListSchema, t.Unknown()])),
  Unsuccessful: t.Optional(t.Intersect([UnsuccessfulItemListSchema, t.Unknown()])),
})

export const ReleaseIpamPoolAllocationResultSchema = t.Object({
  Success: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
})

export const ReplaceIamInstanceProfileAssociationResultSchema = t.Object({
  IamInstanceProfileAssociation: t.Optional(
    t.Intersect([IamInstanceProfileAssociationSchema, t.Unknown()]),
  ),
})

export const ReplaceNetworkAclAssociationResultSchema = t.Object(
  { NewAssociationId: t.Optional(t.Intersect([StringSchema, t.Unknown()])) },
  { example: { NewAssociationId: 'aclassoc-3999875b' } },
)

export const ReplaceRouteTableAssociationResultSchema = t.Object(
  {
    NewAssociationId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    AssociationState: t.Optional(t.Intersect([RouteTableAssociationStateSchema, t.Unknown()])),
  },
  { example: { NewAssociationId: 'rtbassoc-3a1f0f58' } },
)

export const ReplaceTransitGatewayRouteResultSchema = t.Object({
  Route: t.Optional(t.Intersect([TransitGatewayRouteSchema, t.Unknown()])),
})

export const ReplaceVpnTunnelResultSchema = t.Object({
  Return: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
})

export const ReportInstanceReasonCodesSchema = t.UnionEnum(
  [
    'instance-stuck-in-state',
    'unresponsive',
    'not-accepting-credentials',
    'password-not-available',
    'performance-network',
    'performance-instance-store',
    'performance-ebs-volume',
    'performance-other',
    'other',
  ],
  { default: undefined },
)

export const RequestSpotFleetResponseSchema = t.Object(
  { SpotFleetRequestId: t.Optional(t.Intersect([StringSchema, t.Unknown()])) },
  {
    example: { SpotFleetRequestId: 'sfr-73fbd2ce-aa30-494c-8788-1cee4EXAMPLE' },
    description: 'Contains the output of RequestSpotFleet.',
  },
)

export const RequestSpotInstancesResultSchema = t.Object(
  { SpotInstanceRequests: t.Optional(t.Intersect([SpotInstanceRequestListSchema, t.Unknown()])) },
  { description: 'Contains the output of RequestSpotInstances.' },
)

export const RequestSpotLaunchSpecificationSecurityGroupIdListSchema = t.Array(
  t.Intersect([SecurityGroupIdSchema, t.Unknown()]),
)

export const RequestSpotLaunchSpecificationSecurityGroupListSchema = t.Array(
  t.Intersect([StringSchema, t.Unknown()]),
)

export const ResetAddressAttributeResultSchema = t.Object({
  Address: t.Optional(t.Intersect([AddressAttributeSchema, t.Unknown()])),
})

export const ResetEbsDefaultKmsKeyIdResultSchema = t.Object({
  KmsKeyId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const ResetFpgaImageAttributeResultSchema = t.Object({
  Return: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
})

export const RestoreAddressToClassicResultSchema = t.Object(
  {
    PublicIp: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Status: t.Optional(t.Intersect([StatusSchema, t.Unknown()])),
  },
  { example: { PublicIp: '198.51.100.0', Status: 'MoveInProgress' } },
)

export const RestoreImageFromRecycleBinResultSchema = t.Object({
  Return: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
})

export const RestoreManagedPrefixListVersionResultSchema = t.Object({
  PrefixList: t.Optional(t.Intersect([ManagedPrefixListSchema, t.Unknown()])),
})

export const RestoreSnapshotFromRecycleBinResultSchema = t.Object({
  SnapshotId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  OutpostArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  Description: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  Encrypted: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  OwnerId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  Progress: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  StartTime: t.Optional(t.Intersect([MillisecondDateTimeSchema, t.Unknown()])),
  State: t.Optional(t.Intersect([SnapshotStateSchema, t.Unknown()])),
  VolumeId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  VolumeSize: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
})

export const RestoreSnapshotTierResultSchema = t.Object({
  SnapshotId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  RestoreStartTime: t.Optional(t.Intersect([MillisecondDateTimeSchema, t.Unknown()])),
  RestoreDuration: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
  IsPermanentRestore: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
})

export const RevokeClientVpnIngressResultSchema = t.Object({
  Status: t.Optional(t.Intersect([ClientVpnAuthorizationRuleStatusSchema, t.Unknown()])),
})

export const RevokeSecurityGroupEgressResultSchema = t.Object({
  Return: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  UnknownIpPermissions: t.Optional(t.Intersect([IpPermissionListSchema, t.Unknown()])),
})

export const RevokeSecurityGroupIngressResultSchema = t.Object({
  Return: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  UnknownIpPermissions: t.Optional(t.Intersect([IpPermissionListSchema, t.Unknown()])),
})

export const ElasticInferenceAcceleratorCountSchema = t.Integer({
  minimum: 1,
  maximum: 9007199254740991,
})

export const ElasticInferenceAcceleratorSchema = t.Object(
  {
    Type: t.Intersect([StringSchema, t.Unknown()]),
    Count: t.Optional(t.Intersect([ElasticInferenceAcceleratorCountSchema, t.Unknown()])),
  },
  { description: ' Describes an elastic inference accelerator. ' },
)

export const SpotMarketOptionsSchema = t.Object(
  {
    MaxPrice: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    SpotInstanceType: t.Optional(t.Intersect([SpotInstanceTypeSchema, t.Unknown()])),
    BlockDurationMinutes: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    ValidUntil: t.Optional(t.Intersect([DateTimeSchema, t.Unknown()])),
    InstanceInterruptionBehavior: t.Optional(
      t.Intersect([InstanceInterruptionBehaviorSchema, t.Unknown()]),
    ),
  },
  { description: 'The options for Spot Instances.' },
)

export const LicenseConfigurationRequestSchema = t.Object(
  { LicenseConfigurationArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])) },
  { description: 'Describes a license configuration.' },
)

export const InstanceIdSetSchema = t.Array(t.Intersect([InstanceIdSchema, t.Unknown()]))

export const RunScheduledInstancesResultSchema = t.Object(
  { InstanceIdSet: t.Optional(t.Intersect([InstanceIdSetSchema, t.Unknown()])) },
  {
    example: { InstanceIdSet: ['i-1234567890abcdef0'] },
    description: 'Contains the output of RunScheduledInstances.',
  },
)

export const ScheduledInstancesEbsSchema = t.Object(
  {
    DeleteOnTermination: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    Encrypted: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    Iops: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    SnapshotId: t.Optional(t.Intersect([SnapshotIdSchema, t.Unknown()])),
    VolumeSize: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    VolumeType: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'Describes an EBS volume for a Scheduled Instance.' },
)

export const ScheduledInstancesBlockDeviceMappingSchema = t.Object(
  {
    DeviceName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Ebs: t.Optional(t.Intersect([ScheduledInstancesEbsSchema, t.Unknown()])),
    NoDevice: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    VirtualName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'Describes a block device mapping for a Scheduled Instance.' },
)

export const ScheduledInstancesBlockDeviceMappingSetSchema = t.Array(
  t.Intersect([ScheduledInstancesBlockDeviceMappingSchema, t.Unknown()]),
)

export const ScheduledInstancesIamInstanceProfileSchema = t.Object(
  {
    Arn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Name: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'Describes an IAM instance profile for a Scheduled Instance.' },
)

export const ScheduledInstancesMonitoringSchema = t.Object(
  { Enabled: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])) },
  { description: 'Describes whether monitoring is enabled for a Scheduled Instance.' },
)

export const ScheduledInstancesSecurityGroupIdSetSchema = t.Array(
  t.Intersect([SecurityGroupIdSchema, t.Unknown()]),
)

export const Ipv6AddressSchema = t.String()

export const ScheduledInstancesIpv6AddressSchema = t.Object(
  { Ipv6Address: t.Optional(t.Intersect([Ipv6AddressSchema, t.Unknown()])) },
  { description: 'Describes an IPv6 address.' },
)

export const ScheduledInstancesIpv6AddressListSchema = t.Array(
  t.Intersect([ScheduledInstancesIpv6AddressSchema, t.Unknown()]),
)

export const ScheduledInstancesPrivateIpAddressConfigSchema = t.Object(
  {
    Primary: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    PrivateIpAddress: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'Describes a private IPv4 address for a Scheduled Instance.' },
)

export const PrivateIpAddressConfigSetSchema = t.Array(
  t.Intersect([ScheduledInstancesPrivateIpAddressConfigSchema, t.Unknown()]),
)

export const ScheduledInstancesNetworkInterfaceSchema = t.Object(
  {
    AssociatePublicIpAddress: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    DeleteOnTermination: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    Description: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    DeviceIndex: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    Groups: t.Optional(t.Intersect([ScheduledInstancesSecurityGroupIdSetSchema, t.Unknown()])),
    Ipv6AddressCount: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    Ipv6Addresses: t.Optional(t.Intersect([ScheduledInstancesIpv6AddressListSchema, t.Unknown()])),
    NetworkInterfaceId: t.Optional(t.Intersect([NetworkInterfaceIdSchema, t.Unknown()])),
    PrivateIpAddress: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    PrivateIpAddressConfigs: t.Optional(
      t.Intersect([PrivateIpAddressConfigSetSchema, t.Unknown()]),
    ),
    SecondaryPrivateIpAddressCount: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    SubnetId: t.Optional(t.Intersect([SubnetIdSchema, t.Unknown()])),
  },
  { description: 'Describes a network interface for a Scheduled Instance.' },
)

export const ScheduledInstancesNetworkInterfaceSetSchema = t.Array(
  t.Intersect([ScheduledInstancesNetworkInterfaceSchema, t.Unknown()]),
)

export const ScheduledInstancesPlacementSchema = t.Object(
  {
    AvailabilityZone: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    GroupName: t.Optional(t.Intersect([PlacementGroupNameSchema, t.Unknown()])),
  },
  { description: 'Describes the placement for a Scheduled Instance.' },
)

export const LocalGatewayRouteListSchema = t.Array(
  t.Intersect([LocalGatewayRouteSchema, t.Unknown()]),
)

export const SearchLocalGatewayRoutesResultSchema = t.Object({
  Routes: t.Optional(t.Intersect([LocalGatewayRouteListSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const MembershipTypeSchema = t.UnionEnum(['static', 'igmp'], { default: undefined })

export const TransitGatewayMulticastGroupSchema = t.Object(
  {
    GroupIpAddress: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    TransitGatewayAttachmentId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    SubnetId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ResourceId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ResourceType: t.Optional(
      t.Intersect([TransitGatewayAttachmentResourceTypeSchema, t.Unknown()]),
    ),
    ResourceOwnerId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    NetworkInterfaceId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    GroupMember: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    GroupSource: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    MemberType: t.Optional(t.Intersect([MembershipTypeSchema, t.Unknown()])),
    SourceType: t.Optional(t.Intersect([MembershipTypeSchema, t.Unknown()])),
  },
  { description: 'Describes the transit gateway multicast group resources.' },
)

export const TransitGatewayMulticastGroupListSchema = t.Array(
  t.Intersect([TransitGatewayMulticastGroupSchema, t.Unknown()]),
)

export const SearchTransitGatewayMulticastGroupsResultSchema = t.Object({
  MulticastGroups: t.Optional(t.Intersect([TransitGatewayMulticastGroupListSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const TransitGatewayRouteListSchema = t.Array(
  t.Intersect([TransitGatewayRouteSchema, t.Unknown()]),
)

export const SearchTransitGatewayRoutesResultSchema = t.Object({
  Routes: t.Optional(t.Intersect([TransitGatewayRouteListSchema, t.Unknown()])),
  AdditionalRoutesAvailable: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
})

export const InstanceStateChangeSchema = t.Object(
  {
    CurrentState: t.Optional(t.Intersect([InstanceStateSchema, t.Unknown()])),
    InstanceId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    PreviousState: t.Optional(t.Intersect([InstanceStateSchema, t.Unknown()])),
  },
  { description: 'Describes an instance state change.' },
)

export const InstanceStateChangeListSchema = t.Array(
  t.Intersect([InstanceStateChangeSchema, t.Unknown()]),
)

export const StartInstancesResultSchema = t.Object(
  { StartingInstances: t.Optional(t.Intersect([InstanceStateChangeListSchema, t.Unknown()])) },
  {
    example: {
      StartingInstances: [
        {
          CurrentState: { Code: 0, Name: 'pending' },
          InstanceId: 'i-1234567890abcdef0',
          PreviousState: { Code: 80, Name: 'stopped' },
        },
      ],
    },
  },
)

export const StartNetworkInsightsAccessScopeAnalysisResultSchema = t.Object({
  NetworkInsightsAccessScopeAnalysis: t.Optional(
    t.Intersect([NetworkInsightsAccessScopeAnalysisSchema, t.Unknown()]),
  ),
})

export const StartNetworkInsightsAnalysisResultSchema = t.Object({
  NetworkInsightsAnalysis: t.Optional(t.Intersect([NetworkInsightsAnalysisSchema, t.Unknown()])),
})

export const StartVpcEndpointServicePrivateDnsVerificationResultSchema = t.Object({
  ReturnValue: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
})

export const StopInstancesResultSchema = t.Object(
  { StoppingInstances: t.Optional(t.Intersect([InstanceStateChangeListSchema, t.Unknown()])) },
  {
    example: {
      StoppingInstances: [
        {
          CurrentState: { Code: 64, Name: 'stopping' },
          InstanceId: 'i-1234567890abcdef0',
          PreviousState: { Code: 16, Name: 'running' },
        },
      ],
    },
  },
)

export const TerminateConnectionStatusSchema = t.Object(
  {
    ConnectionId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    PreviousStatus: t.Optional(t.Intersect([ClientVpnConnectionStatusSchema, t.Unknown()])),
    CurrentStatus: t.Optional(t.Intersect([ClientVpnConnectionStatusSchema, t.Unknown()])),
  },
  { description: 'Information about a terminated Client VPN endpoint client connection.' },
)

export const TerminateConnectionStatusSetSchema = t.Array(
  t.Intersect([TerminateConnectionStatusSchema, t.Unknown()]),
)

export const TerminateClientVpnConnectionsResultSchema = t.Object({
  ClientVpnEndpointId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  Username: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  ConnectionStatuses: t.Optional(t.Intersect([TerminateConnectionStatusSetSchema, t.Unknown()])),
})

export const TerminateInstancesResultSchema = t.Object(
  { TerminatingInstances: t.Optional(t.Intersect([InstanceStateChangeListSchema, t.Unknown()])) },
  {
    example: {
      TerminatingInstances: [
        {
          CurrentState: { Code: 32, Name: 'shutting-down' },
          InstanceId: 'i-1234567890abcdef0',
          PreviousState: { Code: 16, Name: 'running' },
        },
      ],
    },
  },
)

export const UnassignIpv6AddressesResultSchema = t.Object({
  NetworkInterfaceId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  UnassignedIpv6Addresses: t.Optional(t.Intersect([Ipv6AddressListSchema, t.Unknown()])),
  UnassignedIpv6Prefixes: t.Optional(t.Intersect([IpPrefixListSchema, t.Unknown()])),
})

export const UnassignPrivateNatGatewayAddressResultSchema = t.Object({
  NatGatewayId: t.Optional(t.Intersect([NatGatewayIdSchema, t.Unknown()])),
  NatGatewayAddresses: t.Optional(t.Intersect([NatGatewayAddressListSchema, t.Unknown()])),
})

export const UnmonitorInstancesResultSchema = t.Object({
  InstanceMonitorings: t.Optional(t.Intersect([InstanceMonitoringListSchema, t.Unknown()])),
})

export const UpdateSecurityGroupRuleDescriptionsEgressResultSchema = t.Object(
  { Return: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])) },
  { example: {} },
)

export const SecurityGroupRuleDescriptionSchema = t.Object(
  {
    SecurityGroupRuleId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Description: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  {
    description:
      '<p>Describes the description of a security group rule.</p> <p>You can use this when you want to update the security group rule description for either an inbound or outbound rule.</p>',
  },
)

export const UpdateSecurityGroupRuleDescriptionsIngressResultSchema = t.Object(
  { Return: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])) },
  { example: {} },
)

export const WithdrawByoipCidrResultSchema = t.Object({
  ByoipCidr: t.Optional(t.Intersect([ByoipCidrSchema, t.Unknown()])),
})

export const AcceptAddressTransferRequestSchema = t.Object(
  {
    Address: t.Intersect([StringSchema, t.Unknown()]),
    TagSpecifications: t.Optional(t.Intersect([TagSpecificationListSchema, t.Unknown()])),
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  { title: 'AcceptAddressTransferRequest' },
)

export const ReservedInstanceIdSetSchema = t.Array(t.Intersect([ReservationIdSchema, t.Unknown()]))

export const TargetConfigurationRequestSetSchema = t.Array(
  t.Intersect([TargetConfigurationRequestSchema, t.Unknown()]),
)

export const AcceptReservedInstancesExchangeQuoteRequestSchema = t.Object(
  {
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    ReservedInstanceIds: t.Intersect([ReservedInstanceIdSetSchema, t.Unknown()]),
    TargetConfigurations: t.Optional(
      t.Intersect([TargetConfigurationRequestSetSchema, t.Unknown()]),
    ),
  },
  {
    title: 'AcceptReservedInstancesExchangeQuoteRequest',
    description: 'Contains the parameters for accepting the quote.',
  },
)

export const AcceptTransitGatewayMulticastDomainAssociationsRequestSchema = t.Object(
  {
    TransitGatewayMulticastDomainId: t.Optional(
      t.Intersect([TransitGatewayMulticastDomainIdSchema, t.Unknown()]),
    ),
    TransitGatewayAttachmentId: t.Optional(
      t.Intersect([TransitGatewayAttachmentIdSchema, t.Unknown()]),
    ),
    SubnetIds: t.Optional(t.Intersect([ValueStringListSchema, t.Unknown()])),
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  { title: 'AcceptTransitGatewayMulticastDomainAssociationsRequest' },
)

export const AcceptTransitGatewayPeeringAttachmentRequestSchema = t.Object(
  {
    TransitGatewayAttachmentId: t.Intersect([TransitGatewayAttachmentIdSchema, t.Unknown()]),
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  { title: 'AcceptTransitGatewayPeeringAttachmentRequest' },
)

export const AcceptTransitGatewayVpcAttachmentRequestSchema = t.Object(
  {
    TransitGatewayAttachmentId: t.Intersect([TransitGatewayAttachmentIdSchema, t.Unknown()]),
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  { title: 'AcceptTransitGatewayVpcAttachmentRequest' },
)

export const VpcEndpointIdListSchema = t.Array(t.Intersect([VpcEndpointIdSchema, t.Unknown()]))

export const AcceptVpcEndpointConnectionsRequestSchema = t.Object(
  {
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    ServiceId: t.Intersect([VpcEndpointServiceIdSchema, t.Unknown()]),
    VpcEndpointIds: t.Intersect([VpcEndpointIdListSchema, t.Unknown()]),
  },
  { title: 'AcceptVpcEndpointConnectionsRequest' },
)

export const VpcPeeringConnectionIdWithResolverSchema = t.String()

export const AcceptVpcPeeringConnectionRequestSchema = t.Object(
  {
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    VpcPeeringConnectionId: t.Intersect([VpcPeeringConnectionIdWithResolverSchema, t.Unknown()]),
  },
  { title: 'AcceptVpcPeeringConnectionRequest' },
)

export const AccessScopePathListRequestSchema = t.Array(
  t.Intersect([AccessScopePathRequestSchema, t.Unknown()]),
)

export const AccountAttributeNameStringListSchema = t.Array(
  t.Intersect([AccountAttributeNameSchema, t.Unknown()]),
)

export const AddIpamOperatingRegionSetSchema = t.Array(AddIpamOperatingRegionSchema, {
  minItems: 0,
  maxItems: 50,
})

export const AddPrefixListEntriesSchema = t.Array(AddPrefixListEntrySchema, {
  minItems: 0,
  maxItems: 100,
})

export const AddressAttributeNameSchema = t.Literal('domain-name')

export const AddressMaxResultsSchema = t.Integer({ minimum: 1, maximum: 1000 })

export const AdvertiseByoipCidrRequestSchema = t.Object(
  {
    Cidr: t.Intersect([StringSchema, t.Unknown()]),
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  { title: 'AdvertiseByoipCidrRequest' },
)

export const AffinitySchema = t.UnionEnum(['default', 'host'], { default: undefined })

export const AllocateAddressRequestSchema = t.Object(
  {
    Domain: t.Optional(t.Intersect([DomainTypeSchema, t.Unknown()])),
    Address: t.Optional(t.Intersect([PublicIpAddressSchema, t.Unknown()])),
    PublicIpv4Pool: t.Optional(t.Intersect([Ipv4PoolEc2IdSchema, t.Unknown()])),
    NetworkBorderGroup: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    CustomerOwnedIpv4Pool: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    TagSpecifications: t.Optional(t.Intersect([TagSpecificationListSchema, t.Unknown()])),
  },
  { title: 'AllocateAddressRequest' },
)

export const AllocateHostsRequestSchema = t.Object(
  {
    AutoPlacement: t.Optional(t.Intersect([AutoPlacementSchema, t.Unknown()])),
    AvailabilityZone: t.Intersect([StringSchema, t.Unknown()]),
    ClientToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    InstanceType: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    InstanceFamily: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Quantity: t.Intersect([IntegerSchema, t.Unknown()]),
    TagSpecifications: t.Optional(t.Intersect([TagSpecificationListSchema, t.Unknown()])),
    HostRecovery: t.Optional(t.Intersect([HostRecoverySchema, t.Unknown()])),
    OutpostArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    HostMaintenance: t.Optional(t.Intersect([HostMaintenanceSchema, t.Unknown()])),
  },
  { title: 'AllocateHostsRequest' },
)

export const IpamPoolAllocationDisallowedCidrsSchema = t.Array(
  t.Intersect([StringSchema, t.Unknown()]),
)

export const AllocateIpamPoolCidrRequestSchema = t.Object(
  {
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    IpamPoolId: t.Intersect([IpamPoolIdSchema, t.Unknown()]),
    Cidr: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    NetmaskLength: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    ClientToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Description: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    PreviewNextCidr: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    DisallowedCidrs: t.Optional(
      t.Intersect([IpamPoolAllocationDisallowedCidrsSchema, t.Unknown()]),
    ),
  },
  { title: 'AllocateIpamPoolCidrRequest' },
)

export const AllocationIdListSchema = t.Array(t.Intersect([AllocationIdSchema, t.Unknown()]))

export const AllocationIdsSchema = t.Array(t.Intersect([AllocationIdSchema, t.Unknown()]))

export const ApplySecurityGroupsToClientVpnTargetNetworkRequestSchema = t.Object(
  {
    ClientVpnEndpointId: t.Intersect([ClientVpnEndpointIdSchema, t.Unknown()]),
    VpcId: t.Intersect([VpcIdSchema, t.Unknown()]),
    SecurityGroupIds: t.Intersect([ClientVpnSecurityGroupIdSetSchema, t.Unknown()]),
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  { title: 'ApplySecurityGroupsToClientVpnTargetNetworkRequest' },
)

export const AssignIpv6AddressesRequestSchema = t.Object(
  {
    Ipv6AddressCount: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    Ipv6Addresses: t.Optional(t.Intersect([Ipv6AddressListSchema, t.Unknown()])),
    Ipv6PrefixCount: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    Ipv6Prefixes: t.Optional(t.Intersect([IpPrefixListSchema, t.Unknown()])),
    NetworkInterfaceId: t.Intersect([NetworkInterfaceIdSchema, t.Unknown()]),
  },
  { title: 'AssignIpv6AddressesRequest' },
)

export const PrivateIpAddressStringListSchema = t.Array(t.Intersect([StringSchema, t.Unknown()]))

export const AssignPrivateIpAddressesRequestSchema = t.Object(
  {
    AllowReassignment: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    NetworkInterfaceId: t.Intersect([NetworkInterfaceIdSchema, t.Unknown()]),
    PrivateIpAddresses: t.Optional(t.Intersect([PrivateIpAddressStringListSchema, t.Unknown()])),
    SecondaryPrivateIpAddressCount: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    Ipv4Prefixes: t.Optional(t.Intersect([IpPrefixListSchema, t.Unknown()])),
    Ipv4PrefixCount: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
  },
  {
    title: 'AssignPrivateIpAddressesRequest',
    description: 'Contains the parameters for AssignPrivateIpAddresses.',
  },
)

export const IpListSchema = t.Array(t.Intersect([StringSchema, t.Unknown()]))

export const PrivateIpAddressCountSchema = t.Integer({ minimum: 1, maximum: 7 })

export const AssignPrivateNatGatewayAddressRequestSchema = t.Object(
  {
    NatGatewayId: t.Intersect([NatGatewayIdSchema, t.Unknown()]),
    PrivateIpAddresses: t.Optional(t.Intersect([IpListSchema, t.Unknown()])),
    PrivateIpAddressCount: t.Optional(t.Intersect([PrivateIpAddressCountSchema, t.Unknown()])),
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  { title: 'AssignPrivateNatGatewayAddressRequest' },
)

export const EipAllocationPublicIpSchema = t.String()

export const AssociateAddressRequestSchema = t.Object(
  {
    AllocationId: t.Optional(t.Intersect([AllocationIdSchema, t.Unknown()])),
    InstanceId: t.Optional(t.Intersect([InstanceIdSchema, t.Unknown()])),
    PublicIp: t.Optional(t.Intersect([EipAllocationPublicIpSchema, t.Unknown()])),
    AllowReassociation: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    NetworkInterfaceId: t.Optional(t.Intersect([NetworkInterfaceIdSchema, t.Unknown()])),
    PrivateIpAddress: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { title: 'AssociateAddressRequest' },
)

export const AssociateClientVpnTargetNetworkRequestSchema = t.Object(
  {
    ClientVpnEndpointId: t.Intersect([ClientVpnEndpointIdSchema, t.Unknown()]),
    SubnetId: t.Intersect([SubnetIdSchema, t.Unknown()]),
    ClientToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  { title: 'AssociateClientVpnTargetNetworkRequest' },
)

export const DefaultingDhcpOptionsIdSchema = t.String()

export const AssociateDhcpOptionsRequestSchema = t.Object(
  {
    DhcpOptionsId: t.Intersect([DefaultingDhcpOptionsIdSchema, t.Unknown()]),
    VpcId: t.Intersect([VpcIdSchema, t.Unknown()]),
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  { title: 'AssociateDhcpOptionsRequest' },
)

export const CertificateIdSchema = t.String()

export const RoleIdSchema = t.String()

export const AssociateEnclaveCertificateIamRoleRequestSchema = t.Object(
  {
    CertificateArn: t.Intersect([CertificateIdSchema, t.Unknown()]),
    RoleArn: t.Intersect([RoleIdSchema, t.Unknown()]),
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  { title: 'AssociateEnclaveCertificateIamRoleRequest' },
)

export const AssociateIamInstanceProfileRequestSchema = t.Object(
  {
    IamInstanceProfile: t.Intersect([IamInstanceProfileSpecificationSchema, t.Unknown()]),
    InstanceId: t.Intersect([InstanceIdSchema, t.Unknown()]),
  },
  { title: 'AssociateIamInstanceProfileRequest' },
)

export const InstanceEventWindowAssociationRequestSchema = t.Object(
  {
    InstanceIds: t.Optional(t.Intersect([InstanceIdListSchema, t.Unknown()])),
    InstanceTags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
    DedicatedHostIds: t.Optional(t.Intersect([DedicatedHostIdListSchema, t.Unknown()])),
  },
  {
    description:
      'One or more targets associated with the specified event window. Only one <i>type</i> of target (instance ID, instance tag, or Dedicated Host ID) can be associated with an event window.',
  },
)

export const AssociateInstanceEventWindowRequestSchema = t.Object(
  {
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    InstanceEventWindowId: t.Intersect([InstanceEventWindowIdSchema, t.Unknown()]),
    AssociationTarget: t.Intersect([InstanceEventWindowAssociationRequestSchema, t.Unknown()]),
  },
  { title: 'AssociateInstanceEventWindowRequest' },
)

export const AssociateIpamResourceDiscoveryRequestSchema = t.Object(
  {
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    IpamId: t.Intersect([IpamIdSchema, t.Unknown()]),
    IpamResourceDiscoveryId: t.Intersect([IpamResourceDiscoveryIdSchema, t.Unknown()]),
    TagSpecifications: t.Optional(t.Intersect([TagSpecificationListSchema, t.Unknown()])),
    ClientToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { title: 'AssociateIpamResourceDiscoveryRequest' },
)

export const AssociateNatGatewayAddressRequestSchema = t.Object(
  {
    NatGatewayId: t.Intersect([NatGatewayIdSchema, t.Unknown()]),
    AllocationIds: t.Intersect([AllocationIdListSchema, t.Unknown()]),
    PrivateIpAddresses: t.Optional(t.Intersect([IpListSchema, t.Unknown()])),
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  { title: 'AssociateNatGatewayAddressRequest' },
)

export const RouteGatewayIdSchema = t.String()

export const AssociateRouteTableRequestSchema = t.Object(
  {
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    RouteTableId: t.Intersect([RouteTableIdSchema, t.Unknown()]),
    SubnetId: t.Optional(t.Intersect([SubnetIdSchema, t.Unknown()])),
    GatewayId: t.Optional(t.Intersect([RouteGatewayIdSchema, t.Unknown()])),
  },
  { title: 'AssociateRouteTableRequest' },
)

export const AssociateSubnetCidrBlockRequestSchema = t.Object(
  {
    Ipv6CidrBlock: t.Intersect([StringSchema, t.Unknown()]),
    SubnetId: t.Intersect([SubnetIdSchema, t.Unknown()]),
  },
  { title: 'AssociateSubnetCidrBlockRequest' },
)

export const TransitGatewaySubnetIdListSchema = t.Array(t.Intersect([SubnetIdSchema, t.Unknown()]))

export const AssociateTransitGatewayMulticastDomainRequestSchema = t.Object(
  {
    TransitGatewayMulticastDomainId: t.Intersect([
      TransitGatewayMulticastDomainIdSchema,
      t.Unknown(),
    ]),
    TransitGatewayAttachmentId: t.Intersect([TransitGatewayAttachmentIdSchema, t.Unknown()]),
    SubnetIds: t.Intersect([TransitGatewaySubnetIdListSchema, t.Unknown()]),
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  { title: 'AssociateTransitGatewayMulticastDomainRequest' },
)

export const AssociateTransitGatewayPolicyTableRequestSchema = t.Object(
  {
    TransitGatewayPolicyTableId: t.Intersect([TransitGatewayPolicyTableIdSchema, t.Unknown()]),
    TransitGatewayAttachmentId: t.Intersect([TransitGatewayAttachmentIdSchema, t.Unknown()]),
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  { title: 'AssociateTransitGatewayPolicyTableRequest' },
)

export const AssociateTransitGatewayRouteTableRequestSchema = t.Object(
  {
    TransitGatewayRouteTableId: t.Intersect([TransitGatewayRouteTableIdSchema, t.Unknown()]),
    TransitGatewayAttachmentId: t.Intersect([TransitGatewayAttachmentIdSchema, t.Unknown()]),
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  { title: 'AssociateTransitGatewayRouteTableRequest' },
)

export const AssociateTrunkInterfaceRequestSchema = t.Object(
  {
    BranchInterfaceId: t.Intersect([NetworkInterfaceIdSchema, t.Unknown()]),
    TrunkInterfaceId: t.Intersect([NetworkInterfaceIdSchema, t.Unknown()]),
    VlanId: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    GreKey: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    ClientToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  { title: 'AssociateTrunkInterfaceRequest' },
)

export const NetmaskLengthSchema = t.Integer({ maximum: 9007199254740991 })

export const AssociateVpcCidrBlockRequestSchema = t.Object(
  {
    AmazonProvidedIpv6CidrBlock: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    CidrBlock: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    VpcId: t.Intersect([VpcIdSchema, t.Unknown()]),
    Ipv6CidrBlockNetworkBorderGroup: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Ipv6Pool: t.Optional(t.Intersect([Ipv6PoolEc2IdSchema, t.Unknown()])),
    Ipv6CidrBlock: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Ipv4IpamPoolId: t.Optional(t.Intersect([IpamPoolIdSchema, t.Unknown()])),
    Ipv4NetmaskLength: t.Optional(t.Intersect([NetmaskLengthSchema, t.Unknown()])),
    Ipv6IpamPoolId: t.Optional(t.Intersect([IpamPoolIdSchema, t.Unknown()])),
    Ipv6NetmaskLength: t.Optional(t.Intersect([NetmaskLengthSchema, t.Unknown()])),
  },
  { title: 'AssociateVpcCidrBlockRequest' },
)

export const AssociationIdListSchema = t.Array(
  t.Intersect([IamInstanceProfileAssociationIdSchema, t.Unknown()]),
)

export const AttachClassicLinkVpcRequestSchema = t.Object(
  {
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    Groups: t.Intersect([GroupIdStringListSchema, t.Unknown()]),
    InstanceId: t.Intersect([InstanceIdSchema, t.Unknown()]),
    VpcId: t.Intersect([VpcIdSchema, t.Unknown()]),
  },
  { title: 'AttachClassicLinkVpcRequest' },
)

export const AttachInternetGatewayRequestSchema = t.Object(
  {
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    InternetGatewayId: t.Intersect([InternetGatewayIdSchema, t.Unknown()]),
    VpcId: t.Intersect([VpcIdSchema, t.Unknown()]),
  },
  { title: 'AttachInternetGatewayRequest' },
)

export const EnaSrdSpecificationSchema = t.Object(
  {
    EnaSrdEnabled: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    EnaSrdUdpSpecification: t.Optional(t.Intersect([EnaSrdUdpSpecificationSchema, t.Unknown()])),
  },
  {
    description:
      '<p>ENA Express uses Amazon Web Services Scalable Reliable Datagram (SRD) technology to increase the maximum bandwidth used per stream and minimize tail latency of network traffic between EC2 instances. With ENA Express, you can communicate between two EC2 instances in the same subnet within the same account, or in different accounts. Both sending and receiving instances must have ENA Express enabled.</p> <p>To improve the reliability of network packet delivery, ENA Express reorders network packets on the receiving end by default. However, some UDP-based applications are designed to handle network packets that are out of order to reduce the overhead for packet delivery at the network layer. When ENA Express is enabled, you can specify whether UDP network traffic uses it.</p>',
  },
)

export const AttachNetworkInterfaceRequestSchema = t.Object(
  {
    DeviceIndex: t.Intersect([IntegerSchema, t.Unknown()]),
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    InstanceId: t.Intersect([InstanceIdSchema, t.Unknown()]),
    NetworkInterfaceId: t.Intersect([NetworkInterfaceIdSchema, t.Unknown()]),
    NetworkCardIndex: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    EnaSrdSpecification: t.Optional(t.Intersect([EnaSrdSpecificationSchema, t.Unknown()])),
  },
  {
    title: 'AttachNetworkInterfaceRequest',
    description: 'Contains the parameters for AttachNetworkInterface.',
  },
)

export const AttachVerifiedAccessTrustProviderRequestSchema = t.Object(
  {
    VerifiedAccessInstanceId: t.Intersect([VerifiedAccessInstanceIdSchema, t.Unknown()]),
    VerifiedAccessTrustProviderId: t.Intersect([VerifiedAccessTrustProviderIdSchema, t.Unknown()]),
    ClientToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  { title: 'AttachVerifiedAccessTrustProviderRequest' },
)

export const AttachVolumeRequestSchema = t.Object(
  {
    Device: t.Intersect([StringSchema, t.Unknown()]),
    InstanceId: t.Intersect([InstanceIdSchema, t.Unknown()]),
    VolumeId: t.Intersect([VolumeIdSchema, t.Unknown()]),
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  { title: 'AttachVolumeRequest' },
)

export const AttachVpnGatewayRequestSchema = t.Object(
  {
    VpcId: t.Intersect([VpcIdSchema, t.Unknown()]),
    VpnGatewayId: t.Intersect([VpnGatewayIdSchema, t.Unknown()]),
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  {
    title: 'AttachVpnGatewayRequest',
    description: 'Contains the parameters for AttachVpnGateway.',
  },
)

export const AuthorizeClientVpnIngressRequestSchema = t.Object(
  {
    ClientVpnEndpointId: t.Intersect([ClientVpnEndpointIdSchema, t.Unknown()]),
    TargetNetworkCidr: t.Intersect([StringSchema, t.Unknown()]),
    AccessGroupId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    AuthorizeAllGroups: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    Description: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ClientToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  { title: 'AuthorizeClientVpnIngressRequest' },
)

export const AuthorizeSecurityGroupEgressRequestSchema = t.Object(
  {
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    GroupId: t.Intersect([SecurityGroupIdSchema, t.Unknown()]),
    IpPermissions: t.Optional(t.Intersect([IpPermissionListSchema, t.Unknown()])),
    TagSpecifications: t.Optional(t.Intersect([TagSpecificationListSchema, t.Unknown()])),
    CidrIp: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    FromPort: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    IpProtocol: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ToPort: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    SourceSecurityGroupName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    SourceSecurityGroupOwnerId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { title: 'AuthorizeSecurityGroupEgressRequest' },
)

export const AuthorizeSecurityGroupIngressRequestSchema = t.Object(
  {
    CidrIp: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    FromPort: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    GroupId: t.Optional(t.Intersect([SecurityGroupIdSchema, t.Unknown()])),
    GroupName: t.Optional(t.Intersect([SecurityGroupNameSchema, t.Unknown()])),
    IpPermissions: t.Optional(t.Intersect([IpPermissionListSchema, t.Unknown()])),
    IpProtocol: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    SourceSecurityGroupName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    SourceSecurityGroupOwnerId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ToPort: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    TagSpecifications: t.Optional(t.Intersect([TagSpecificationListSchema, t.Unknown()])),
  },
  { title: 'AuthorizeSecurityGroupIngressRequest' },
)

export const AvailabilityZoneNameSchema = t.String()

export const AvailabilityZoneStringListSchema = t.Array(t.Intersect([StringSchema, t.Unknown()]))

export const BillingProductListSchema = t.Array(t.Intersect([StringSchema, t.Unknown()]))

export const BlobAttributeValueSchema = t.Object({
  Value: t.Optional(t.Intersect([BlobSchema, t.Unknown()])),
})

export const BlockDeviceMappingRequestListSchema = t.Array(
  t.Intersect([BlockDeviceMappingSchema, t.Unknown()]),
)

export const BundleIdStringListSchema = t.Array(t.Intersect([BundleIdSchema, t.Unknown()]))

export const BundleInstanceRequestSchema = t.Object(
  {
    InstanceId: t.Intersect([InstanceIdSchema, t.Unknown()]),
    Storage: t.Intersect([StorageSchema, t.Unknown()]),
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  { title: 'BundleInstanceRequest', description: 'Contains the parameters for BundleInstance.' },
)

export const CancelBundleTaskRequestSchema = t.Object(
  {
    BundleId: t.Intersect([BundleIdSchema, t.Unknown()]),
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  {
    title: 'CancelBundleTaskRequest',
    description: 'Contains the parameters for CancelBundleTask.',
  },
)

export const CapacityReservationFleetIdSetSchema = t.Array(
  t.Intersect([CapacityReservationFleetIdSchema, t.Unknown()]),
)

export const CancelCapacityReservationFleetsRequestSchema = t.Object(
  {
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    CapacityReservationFleetIds: t.Intersect([CapacityReservationFleetIdSetSchema, t.Unknown()]),
  },
  { title: 'CancelCapacityReservationFleetsRequest' },
)

export const CancelCapacityReservationRequestSchema = t.Object(
  {
    CapacityReservationId: t.Intersect([CapacityReservationIdSchema, t.Unknown()]),
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  { title: 'CancelCapacityReservationRequest' },
)

export const CancelConversionRequestSchema = t.Object(
  {
    ConversionTaskId: t.Intersect([ConversionTaskIdSchema, t.Unknown()]),
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    ReasonMessage: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { title: 'CancelConversionRequest' },
)

export const ExportVmTaskIdSchema = t.String()

export const CancelExportTaskRequestSchema = t.Object(
  { ExportTaskId: t.Intersect([ExportVmTaskIdSchema, t.Unknown()]) },
  { title: 'CancelExportTaskRequest' },
)

export const CancelImageLaunchPermissionRequestSchema = t.Object(
  {
    ImageId: t.Intersect([ImageIdSchema, t.Unknown()]),
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  { title: 'CancelImageLaunchPermissionRequest' },
)

export const ImportTaskIdSchema = t.String()

export const CancelImportTaskRequestSchema = t.Object(
  {
    CancelReason: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    ImportTaskId: t.Optional(t.Intersect([ImportTaskIdSchema, t.Unknown()])),
  },
  { title: 'CancelImportTaskRequest' },
)

export const ReservedInstancesListingIdSchema = t.String()

export const CancelReservedInstancesListingRequestSchema = t.Object(
  { ReservedInstancesListingId: t.Intersect([ReservedInstancesListingIdSchema, t.Unknown()]) },
  {
    title: 'CancelReservedInstancesListingRequest',
    description: 'Contains the parameters for CancelReservedInstancesListing.',
  },
)

export const SpotFleetRequestIdListSchema = t.Array(
  t.Intersect([SpotFleetRequestIdSchema, t.Unknown()]),
)

export const CancelSpotFleetRequestsRequestSchema = t.Object(
  {
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    SpotFleetRequestIds: t.Intersect([SpotFleetRequestIdListSchema, t.Unknown()]),
    TerminateInstances: t.Intersect([BooleanSchema, t.Unknown()]),
  },
  {
    title: 'CancelSpotFleetRequestsRequest',
    description: 'Contains the parameters for CancelSpotFleetRequests.',
  },
)

export const SpotInstanceRequestIdListSchema = t.Array(
  t.Intersect([SpotInstanceRequestIdSchema, t.Unknown()]),
)

export const CancelSpotInstanceRequestsRequestSchema = t.Object(
  {
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    SpotInstanceRequestIds: t.Intersect([SpotInstanceRequestIdListSchema, t.Unknown()]),
  },
  {
    title: 'CancelSpotInstanceRequestsRequest',
    description: 'Contains the parameters for CancelSpotInstanceRequests.',
  },
)

export const CapacityReservationIdSetSchema = t.Array(
  t.Intersect([CapacityReservationIdSchema, t.Unknown()]),
)

export const CapacityReservationSpecificationSchema = t.Object(
  {
    CapacityReservationPreference: t.Optional(
      t.Intersect([CapacityReservationPreferenceSchema, t.Unknown()]),
    ),
    CapacityReservationTarget: t.Optional(
      t.Intersect([CapacityReservationTargetSchema, t.Unknown()]),
    ),
  },
  {
    description:
      "<p>Describes an instance's Capacity Reservation targeting option. You can specify only one parameter at a time. If you specify <code>CapacityReservationPreference</code> and <code>CapacityReservationTarget</code>, the request fails.</p> <p>Use the <code>CapacityReservationPreference</code> parameter to configure the instance to run as an On-Demand Instance or to run in any <code>open</code> Capacity Reservation that has matching attributes (instance type, platform, Availability Zone). Use the <code>CapacityReservationTarget</code> parameter to explicitly target a specific Capacity Reservation or a Capacity Reservation group.</p>",
  },
)

export const CarrierGatewayIdSetSchema = t.Array(CarrierGatewayIdSchema)

export const CarrierGatewayMaxResultsSchema = t.Integer({ minimum: 5, maximum: 1000 })

export const CertificateArnSchema = t.String()

export const CidrAuthorizationContextSchema = t.Object(
  {
    Message: t.Intersect([StringSchema, t.Unknown()]),
    Signature: t.Intersect([StringSchema, t.Unknown()]),
  },
  {
    description:
      'Provides authorization for Amazon to bring a specific IP address range to a specific Amazon Web Services account using bring your own IP addresses (BYOIP). For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2-byoip.html#prepare-for-byoip">Configuring your BYOIP address range</a> in the <i>Amazon Elastic Compute Cloud User Guide</i>.',
  },
)

export const ClientConnectOptionsSchema = t.Object(
  {
    Enabled: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    LambdaFunctionArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'The options for managing connection authorization for new client connections.' },
)

export const ClientDataSchema = t.Object(
  {
    Comment: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    UploadEnd: t.Optional(t.Intersect([DateTimeSchema, t.Unknown()])),
    UploadSize: t.Optional(t.Intersect([DoubleSchema, t.Unknown()])),
    UploadStart: t.Optional(t.Intersect([DateTimeSchema, t.Unknown()])),
  },
  { description: 'Describes the client-specific data.' },
)

export const ClientLoginBannerOptionsSchema = t.Object(
  {
    Enabled: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    BannerText: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  {
    description:
      'Options for enabling a customizable text banner that will be displayed on Amazon Web Services provided clients when a VPN session is established.',
  },
)

export const ClientVpnAssociationIdSchema = t.String()

export const ClientVpnAuthenticationRequestListSchema = t.Array(
  ClientVpnAuthenticationRequestSchema,
)

export const ClientVpnEndpointIdListSchema = t.Array(
  t.Intersect([ClientVpnEndpointIdSchema, t.Unknown()]),
)

export const CoipPoolIdSetSchema = t.Array(t.Intersect([Ipv4PoolCoipIdSchema, t.Unknown()]))

export const CoipPoolMaxResultsSchema = t.Integer({ minimum: 5, maximum: 1000 })

export const ConfirmProductInstanceRequestSchema = t.Object(
  {
    InstanceId: t.Intersect([InstanceIdSchema, t.Unknown()]),
    ProductCode: t.Intersect([StringSchema, t.Unknown()]),
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  { title: 'ConfirmProductInstanceRequest' },
)

export const ConnectionLogOptionsSchema = t.Object(
  {
    Enabled: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    CloudwatchLogGroup: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    CloudwatchLogStream: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'Describes the client connection logging options for the Client VPN endpoint.' },
)

export const ConnectionNotificationIdsListSchema = t.Array(
  t.Intersect([ConnectionNotificationIdSchema, t.Unknown()]),
)

export const ConversionIdStringListSchema = t.Array(
  t.Intersect([ConversionTaskIdSchema, t.Unknown()]),
)

export const CopyFpgaImageRequestSchema = t.Object(
  {
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    SourceFpgaImageId: t.Intersect([StringSchema, t.Unknown()]),
    Description: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Name: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    SourceRegion: t.Intersect([StringSchema, t.Unknown()]),
    ClientToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { title: 'CopyFpgaImageRequest' },
)

export const CopyImageRequestSchema = t.Object(
  {
    ClientToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Description: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Encrypted: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    KmsKeyId: t.Optional(t.Intersect([KmsKeyIdSchema, t.Unknown()])),
    Name: t.Intersect([StringSchema, t.Unknown()]),
    SourceImageId: t.Intersect([StringSchema, t.Unknown()]),
    SourceRegion: t.Intersect([StringSchema, t.Unknown()]),
    DestinationOutpostArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    CopyImageTags: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  { title: 'CopyImageRequest', description: 'Contains the parameters for CopyImage.' },
)

export const CopySnapshotRequestPSUSchema = t.String()

export const CopySnapshotRequestSchema = t.Object(
  {
    Description: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    DestinationOutpostArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    DestinationRegion: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Encrypted: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    KmsKeyId: t.Optional(t.Intersect([KmsKeyIdSchema, t.Unknown()])),
    PresignedUrl: t.Optional(t.Intersect([CopySnapshotRequestPSUSchema, t.Unknown()])),
    SourceRegion: t.Intersect([StringSchema, t.Unknown()]),
    SourceSnapshotId: t.Intersect([StringSchema, t.Unknown()]),
    TagSpecifications: t.Optional(t.Intersect([TagSpecificationListSchema, t.Unknown()])),
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  { title: 'CopySnapshotRequest' },
)

export const CopyTagsFromSourceSchema = t.Literal('volume')

export const CpuOptionsRequestSchema = t.Object(
  {
    CoreCount: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    ThreadsPerCore: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
  },
  {
    description:
      'The CPU options for the instance. Both the core count and threads per core must be specified in the request.',
  },
)

export const ReservationFleetInstanceSpecificationListSchema = t.Array(
  ReservationFleetInstanceSpecificationSchema,
)

export const CreateCapacityReservationFleetRequestSchema = t.Object(
  {
    AllocationStrategy: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ClientToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    InstanceTypeSpecifications: t.Intersect([
      ReservationFleetInstanceSpecificationListSchema,
      t.Unknown(),
    ]),
    Tenancy: t.Optional(t.Intersect([FleetCapacityReservationTenancySchema, t.Unknown()])),
    TotalTargetCapacity: t.Intersect([IntegerSchema, t.Unknown()]),
    EndDate: t.Optional(t.Intersect([MillisecondDateTimeSchema, t.Unknown()])),
    InstanceMatchCriteria: t.Optional(t.Intersect([FleetInstanceMatchCriteriaSchema, t.Unknown()])),
    TagSpecifications: t.Optional(t.Intersect([TagSpecificationListSchema, t.Unknown()])),
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  { title: 'CreateCapacityReservationFleetRequest' },
)

export const CreateCapacityReservationRequestSchema = t.Object(
  {
    ClientToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    InstanceType: t.Intersect([StringSchema, t.Unknown()]),
    InstancePlatform: t.Intersect([CapacityReservationInstancePlatformSchema, t.Unknown()]),
    AvailabilityZone: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    AvailabilityZoneId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Tenancy: t.Optional(t.Intersect([CapacityReservationTenancySchema, t.Unknown()])),
    InstanceCount: t.Intersect([IntegerSchema, t.Unknown()]),
    EbsOptimized: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    EphemeralStorage: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    EndDate: t.Optional(t.Intersect([DateTimeSchema, t.Unknown()])),
    EndDateType: t.Optional(t.Intersect([EndDateTypeSchema, t.Unknown()])),
    InstanceMatchCriteria: t.Optional(t.Intersect([InstanceMatchCriteriaSchema, t.Unknown()])),
    TagSpecifications: t.Optional(t.Intersect([TagSpecificationListSchema, t.Unknown()])),
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    OutpostArn: t.Optional(t.Intersect([OutpostArnSchema, t.Unknown()])),
    PlacementGroupArn: t.Optional(t.Intersect([PlacementGroupArnSchema, t.Unknown()])),
  },
  { title: 'CreateCapacityReservationRequest' },
)

export const CreateCarrierGatewayRequestSchema = t.Object(
  {
    VpcId: t.Intersect([VpcIdSchema, t.Unknown()]),
    TagSpecifications: t.Optional(t.Intersect([TagSpecificationListSchema, t.Unknown()])),
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    ClientToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { title: 'CreateCarrierGatewayRequest' },
)

export const SelfServicePortalSchema = t.UnionEnum(['enabled', 'disabled'], { default: undefined })

export const CreateClientVpnEndpointRequestSchema = t.Object(
  {
    ClientCidrBlock: t.Intersect([StringSchema, t.Unknown()]),
    ServerCertificateArn: t.Intersect([StringSchema, t.Unknown()]),
    AuthenticationOptions: t.Intersect([ClientVpnAuthenticationRequestListSchema, t.Unknown()]),
    ConnectionLogOptions: t.Intersect([ConnectionLogOptionsSchema, t.Unknown()]),
    DnsServers: t.Optional(t.Intersect([ValueStringListSchema, t.Unknown()])),
    TransportProtocol: t.Optional(t.Intersect([TransportProtocolSchema, t.Unknown()])),
    VpnPort: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    Description: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    SplitTunnel: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    ClientToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    TagSpecifications: t.Optional(t.Intersect([TagSpecificationListSchema, t.Unknown()])),
    SecurityGroupIds: t.Optional(t.Intersect([ClientVpnSecurityGroupIdSetSchema, t.Unknown()])),
    VpcId: t.Optional(t.Intersect([VpcIdSchema, t.Unknown()])),
    SelfServicePortal: t.Optional(t.Intersect([SelfServicePortalSchema, t.Unknown()])),
    ClientConnectOptions: t.Optional(t.Intersect([ClientConnectOptionsSchema, t.Unknown()])),
    SessionTimeoutHours: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    ClientLoginBannerOptions: t.Optional(
      t.Intersect([ClientLoginBannerOptionsSchema, t.Unknown()]),
    ),
  },
  { title: 'CreateClientVpnEndpointRequest' },
)

export const CreateClientVpnRouteRequestSchema = t.Object(
  {
    ClientVpnEndpointId: t.Intersect([ClientVpnEndpointIdSchema, t.Unknown()]),
    DestinationCidrBlock: t.Intersect([StringSchema, t.Unknown()]),
    TargetVpcSubnetId: t.Intersect([SubnetIdSchema, t.Unknown()]),
    Description: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ClientToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  { title: 'CreateClientVpnRouteRequest' },
)

export const CreateCoipCidrRequestSchema = t.Object(
  {
    Cidr: t.Intersect([StringSchema, t.Unknown()]),
    CoipPoolId: t.Intersect([Ipv4PoolCoipIdSchema, t.Unknown()]),
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  { title: 'CreateCoipCidrRequest' },
)

export const CreateCoipPoolRequestSchema = t.Object(
  {
    LocalGatewayRouteTableId: t.Intersect([LocalGatewayRoutetableIdSchema, t.Unknown()]),
    TagSpecifications: t.Optional(t.Intersect([TagSpecificationListSchema, t.Unknown()])),
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  { title: 'CreateCoipPoolRequest' },
)

export const CreateCustomerGatewayRequestSchema = t.Object(
  {
    BgpAsn: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    PublicIp: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    CertificateArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Type: t.Intersect([GatewayTypeSchema, t.Unknown()]),
    TagSpecifications: t.Optional(t.Intersect([TagSpecificationListSchema, t.Unknown()])),
    DeviceName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    IpAddress: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  {
    title: 'CreateCustomerGatewayRequest',
    description: 'Contains the parameters for CreateCustomerGateway.',
  },
)

export const CreateDefaultSubnetRequestSchema = t.Object(
  {
    AvailabilityZone: t.Intersect([StringSchema, t.Unknown()]),
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    Ipv6Native: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  { title: 'CreateDefaultSubnetRequest' },
)

export const CreateDefaultVpcRequestSchema = t.Object(
  { DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])) },
  { title: 'CreateDefaultVpcRequest' },
)

export const NewDhcpConfigurationListSchema = t.Array(
  t.Intersect([NewDhcpConfigurationSchema, t.Unknown()]),
)

export const CreateDhcpOptionsRequestSchema = t.Object(
  {
    DhcpConfigurations: t.Intersect([NewDhcpConfigurationListSchema, t.Unknown()]),
    TagSpecifications: t.Optional(t.Intersect([TagSpecificationListSchema, t.Unknown()])),
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  { title: 'CreateDhcpOptionsRequest' },
)

export const CreateEgressOnlyInternetGatewayRequestSchema = t.Object(
  {
    ClientToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    VpcId: t.Intersect([VpcIdSchema, t.Unknown()]),
    TagSpecifications: t.Optional(t.Intersect([TagSpecificationListSchema, t.Unknown()])),
  },
  { title: 'CreateEgressOnlyInternetGatewayRequest' },
)

export const SpotOptionsRequestSchema = t.Object(
  {
    AllocationStrategy: t.Optional(t.Intersect([SpotAllocationStrategySchema, t.Unknown()])),
    MaintenanceStrategies: t.Optional(
      t.Intersect([FleetSpotMaintenanceStrategiesRequestSchema, t.Unknown()]),
    ),
    InstanceInterruptionBehavior: t.Optional(
      t.Intersect([SpotInstanceInterruptionBehaviorSchema, t.Unknown()]),
    ),
    InstancePoolsToUseCount: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    SingleInstanceType: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    SingleAvailabilityZone: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    MinTargetCapacity: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    MaxTotalPrice: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'Describes the configuration of Spot Instances in an EC2 Fleet request.' },
)

export const OnDemandOptionsRequestSchema = t.Object(
  {
    AllocationStrategy: t.Optional(
      t.Intersect([FleetOnDemandAllocationStrategySchema, t.Unknown()]),
    ),
    CapacityReservationOptions: t.Optional(
      t.Intersect([CapacityReservationOptionsRequestSchema, t.Unknown()]),
    ),
    SingleInstanceType: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    SingleAvailabilityZone: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    MinTargetCapacity: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    MaxTotalPrice: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'Describes the configuration of On-Demand Instances in an EC2 Fleet.' },
)

export const FleetLaunchTemplateConfigListRequestSchema = t.Array(
  t.Intersect([FleetLaunchTemplateConfigRequestSchema, t.Unknown()]),
  { minItems: 0, maxItems: 50 },
)

export const TargetCapacitySpecificationRequestSchema = t.Object(
  {
    TotalTargetCapacity: t.Intersect([IntegerSchema, t.Unknown()]),
    OnDemandTargetCapacity: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    SpotTargetCapacity: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    DefaultTargetCapacityType: t.Optional(
      t.Intersect([DefaultTargetCapacityTypeSchema, t.Unknown()]),
    ),
    TargetCapacityUnitType: t.Optional(t.Intersect([TargetCapacityUnitTypeSchema, t.Unknown()])),
  },
  {
    description:
      '<p>The number of units to request. You can choose to set the target capacity as the number of instances. Or you can set the target capacity to a performance characteristic that is important to your application workload, such as vCPUs, memory, or I/O. If the request type is <code>maintain</code>, you can specify a target capacity of 0 and add capacity later.</p> <p>You can use the On-Demand Instance <code>MaxTotalPrice</code> parameter, the Spot Instance <code>MaxTotalPrice</code> parameter, or both parameters to ensure that your fleet cost does not exceed your budget. If you set a maximum price per hour for the On-Demand Instances and Spot Instances in your request, EC2 Fleet will launch instances until it reaches the maximum amount that you\'re willing to pay. When the maximum amount you\'re willing to pay is reached, the fleet stops launching instances even if it hasn’t met the target capacity. The <code>MaxTotalPrice</code> parameters are located in <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_OnDemandOptionsRequest">OnDemandOptionsRequest</a> and <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_SpotOptionsRequest">SpotOptionsRequest</a>.</p>',
  },
)

export const CreateFleetRequestSchema = t.Object(
  {
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    ClientToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    SpotOptions: t.Optional(t.Intersect([SpotOptionsRequestSchema, t.Unknown()])),
    OnDemandOptions: t.Optional(t.Intersect([OnDemandOptionsRequestSchema, t.Unknown()])),
    ExcessCapacityTerminationPolicy: t.Optional(
      t.Intersect([FleetExcessCapacityTerminationPolicySchema, t.Unknown()]),
    ),
    LaunchTemplateConfigs: t.Intersect([FleetLaunchTemplateConfigListRequestSchema, t.Unknown()]),
    TargetCapacitySpecification: t.Intersect([
      TargetCapacitySpecificationRequestSchema,
      t.Unknown(),
    ]),
    TerminateInstancesWithExpiration: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    Type: t.Optional(t.Intersect([FleetTypeSchema, t.Unknown()])),
    ValidFrom: t.Optional(t.Intersect([DateTimeSchema, t.Unknown()])),
    ValidUntil: t.Optional(t.Intersect([DateTimeSchema, t.Unknown()])),
    ReplaceUnhealthyInstances: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    TagSpecifications: t.Optional(t.Intersect([TagSpecificationListSchema, t.Unknown()])),
    Context: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { title: 'CreateFleetRequest' },
)

export const FlowLogResourceIdsSchema = t.Array(t.Intersect([FlowLogResourceIdSchema, t.Unknown()]))

export const FlowLogsResourceTypeSchema = t.UnionEnum(
  ['VPC', 'Subnet', 'NetworkInterface', 'TransitGateway', 'TransitGatewayAttachment'],
  { default: undefined },
)

export const DestinationOptionsRequestSchema = t.Object(
  {
    FileFormat: t.Optional(t.Intersect([DestinationFileFormatSchema, t.Unknown()])),
    HiveCompatiblePartitions: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    PerHourPartition: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  { description: 'Describes the destination options for a flow log.' },
)

export const CreateFlowLogsRequestSchema = t.Object(
  {
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    ClientToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    DeliverLogsPermissionArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    DeliverCrossAccountRole: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    LogGroupName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ResourceIds: t.Intersect([FlowLogResourceIdsSchema, t.Unknown()]),
    ResourceType: t.Intersect([FlowLogsResourceTypeSchema, t.Unknown()]),
    TrafficType: t.Optional(t.Intersect([TrafficTypeSchema, t.Unknown()])),
    LogDestinationType: t.Optional(t.Intersect([LogDestinationTypeSchema, t.Unknown()])),
    LogDestination: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    LogFormat: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    TagSpecifications: t.Optional(t.Intersect([TagSpecificationListSchema, t.Unknown()])),
    MaxAggregationInterval: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    DestinationOptions: t.Optional(t.Intersect([DestinationOptionsRequestSchema, t.Unknown()])),
  },
  { title: 'CreateFlowLogsRequest' },
)

export const StorageLocationSchema = t.Object(
  {
    Bucket: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Key: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'Describes a storage location in Amazon S3.' },
)

export const CreateFpgaImageRequestSchema = t.Object(
  {
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    InputStorageLocation: t.Intersect([StorageLocationSchema, t.Unknown()]),
    LogsStorageLocation: t.Optional(t.Intersect([StorageLocationSchema, t.Unknown()])),
    Description: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Name: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ClientToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    TagSpecifications: t.Optional(t.Intersect([TagSpecificationListSchema, t.Unknown()])),
  },
  { title: 'CreateFpgaImageRequest' },
)

export const CreateImageRequestSchema = t.Object(
  {
    BlockDeviceMappings: t.Optional(
      t.Intersect([BlockDeviceMappingRequestListSchema, t.Unknown()]),
    ),
    Description: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    InstanceId: t.Intersect([InstanceIdSchema, t.Unknown()]),
    Name: t.Intersect([StringSchema, t.Unknown()]),
    NoReboot: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    TagSpecifications: t.Optional(t.Intersect([TagSpecificationListSchema, t.Unknown()])),
  },
  { title: 'CreateImageRequest' },
)

export const InstanceEventWindowTimeRangeRequestSetSchema = t.Array(
  InstanceEventWindowTimeRangeRequestSchema,
)

export const CreateInstanceEventWindowRequestSchema = t.Object(
  {
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    Name: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    TimeRanges: t.Optional(
      t.Intersect([InstanceEventWindowTimeRangeRequestSetSchema, t.Unknown()]),
    ),
    CronExpression: t.Optional(t.Intersect([InstanceEventWindowCronExpressionSchema, t.Unknown()])),
    TagSpecifications: t.Optional(t.Intersect([TagSpecificationListSchema, t.Unknown()])),
  },
  { title: 'CreateInstanceEventWindowRequest' },
)

export const ExportToS3TaskSpecificationSchema = t.Object(
  {
    ContainerFormat: t.Optional(t.Intersect([ContainerFormatSchema, t.Unknown()])),
    DiskImageFormat: t.Optional(t.Intersect([DiskImageFormatSchema, t.Unknown()])),
    S3Bucket: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    S3Prefix: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'Describes an export instance task.' },
)

export const CreateInstanceExportTaskRequestSchema = t.Object(
  {
    Description: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ExportToS3Task: t.Intersect([ExportToS3TaskSpecificationSchema, t.Unknown()]),
    InstanceId: t.Intersect([InstanceIdSchema, t.Unknown()]),
    TargetEnvironment: t.Intersect([ExportEnvironmentSchema, t.Unknown()]),
    TagSpecifications: t.Optional(t.Intersect([TagSpecificationListSchema, t.Unknown()])),
  },
  { title: 'CreateInstanceExportTaskRequest' },
)

export const CreateInternetGatewayRequestSchema = t.Object(
  {
    TagSpecifications: t.Optional(t.Intersect([TagSpecificationListSchema, t.Unknown()])),
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  { title: 'CreateInternetGatewayRequest' },
)

export const RequestIpamResourceTagListSchema = t.Array(
  t.Intersect([RequestIpamResourceTagSchema, t.Unknown()]),
)

export const CreateIpamPoolRequestSchema = t.Object(
  {
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    IpamScopeId: t.Intersect([IpamScopeIdSchema, t.Unknown()]),
    Locale: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    SourceIpamPoolId: t.Optional(t.Intersect([IpamPoolIdSchema, t.Unknown()])),
    Description: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    AddressFamily: t.Intersect([AddressFamilySchema, t.Unknown()]),
    AutoImport: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    PubliclyAdvertisable: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    AllocationMinNetmaskLength: t.Optional(t.Intersect([IpamNetmaskLengthSchema, t.Unknown()])),
    AllocationMaxNetmaskLength: t.Optional(t.Intersect([IpamNetmaskLengthSchema, t.Unknown()])),
    AllocationDefaultNetmaskLength: t.Optional(t.Intersect([IpamNetmaskLengthSchema, t.Unknown()])),
    AllocationResourceTags: t.Optional(
      t.Intersect([RequestIpamResourceTagListSchema, t.Unknown()]),
    ),
    TagSpecifications: t.Optional(t.Intersect([TagSpecificationListSchema, t.Unknown()])),
    ClientToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    AwsService: t.Optional(t.Intersect([IpamPoolAwsServiceSchema, t.Unknown()])),
    PublicIpSource: t.Optional(t.Intersect([IpamPoolPublicIpSourceSchema, t.Unknown()])),
  },
  { title: 'CreateIpamPoolRequest' },
)

export const CreateIpamRequestSchema = t.Object(
  {
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    Description: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    OperatingRegions: t.Optional(t.Intersect([AddIpamOperatingRegionSetSchema, t.Unknown()])),
    TagSpecifications: t.Optional(t.Intersect([TagSpecificationListSchema, t.Unknown()])),
    ClientToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { title: 'CreateIpamRequest' },
)

export const CreateIpamResourceDiscoveryRequestSchema = t.Object(
  {
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    Description: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    OperatingRegions: t.Optional(t.Intersect([AddIpamOperatingRegionSetSchema, t.Unknown()])),
    TagSpecifications: t.Optional(t.Intersect([TagSpecificationListSchema, t.Unknown()])),
    ClientToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { title: 'CreateIpamResourceDiscoveryRequest' },
)

export const CreateIpamScopeRequestSchema = t.Object(
  {
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    IpamId: t.Intersect([IpamIdSchema, t.Unknown()]),
    Description: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    TagSpecifications: t.Optional(t.Intersect([TagSpecificationListSchema, t.Unknown()])),
    ClientToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { title: 'CreateIpamScopeRequest' },
)

export const KeyFormatSchema = t.UnionEnum(['pem', 'ppk'], { default: undefined })

export const CreateKeyPairRequestSchema = t.Object(
  {
    KeyName: t.Intersect([StringSchema, t.Unknown()]),
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    KeyType: t.Optional(t.Intersect([KeyTypeSchema, t.Unknown()])),
    TagSpecifications: t.Optional(t.Intersect([TagSpecificationListSchema, t.Unknown()])),
    KeyFormat: t.Optional(t.Intersect([KeyFormatSchema, t.Unknown()])),
  },
  { title: 'CreateKeyPairRequest' },
)

export const RequestLaunchTemplateDataSchema = t.Object(
  {
    KernelId: t.Optional(t.Intersect([KernelIdSchema, t.Unknown()])),
    EbsOptimized: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    IamInstanceProfile: t.Optional(
      t.Intersect([LaunchTemplateIamInstanceProfileSpecificationRequestSchema, t.Unknown()]),
    ),
    BlockDeviceMappings: t.Optional(
      t.Intersect([LaunchTemplateBlockDeviceMappingRequestListSchema, t.Unknown()]),
    ),
    NetworkInterfaces: t.Optional(
      t.Intersect([
        LaunchTemplateInstanceNetworkInterfaceSpecificationRequestListSchema,
        t.Unknown(),
      ]),
    ),
    ImageId: t.Optional(t.Intersect([ImageIdSchema, t.Unknown()])),
    InstanceType: t.Optional(t.Intersect([InstanceTypeSchema, t.Unknown()])),
    KeyName: t.Optional(t.Intersect([KeyPairNameSchema, t.Unknown()])),
    Monitoring: t.Optional(t.Intersect([LaunchTemplatesMonitoringRequestSchema, t.Unknown()])),
    Placement: t.Optional(t.Intersect([LaunchTemplatePlacementRequestSchema, t.Unknown()])),
    RamDiskId: t.Optional(t.Intersect([RamdiskIdSchema, t.Unknown()])),
    DisableApiTermination: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    InstanceInitiatedShutdownBehavior: t.Optional(
      t.Intersect([ShutdownBehaviorSchema, t.Unknown()]),
    ),
    UserData: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    TagSpecifications: t.Optional(
      t.Intersect([LaunchTemplateTagSpecificationRequestListSchema, t.Unknown()]),
    ),
    ElasticGpuSpecifications: t.Optional(
      t.Intersect([ElasticGpuSpecificationListSchema, t.Unknown()]),
    ),
    ElasticInferenceAccelerators: t.Optional(
      t.Intersect([LaunchTemplateElasticInferenceAcceleratorListSchema, t.Unknown()]),
    ),
    SecurityGroupIds: t.Optional(t.Intersect([SecurityGroupIdStringListSchema, t.Unknown()])),
    SecurityGroups: t.Optional(t.Intersect([SecurityGroupStringListSchema, t.Unknown()])),
    InstanceMarketOptions: t.Optional(
      t.Intersect([LaunchTemplateInstanceMarketOptionsRequestSchema, t.Unknown()]),
    ),
    CreditSpecification: t.Optional(t.Intersect([CreditSpecificationRequestSchema, t.Unknown()])),
    CpuOptions: t.Optional(t.Intersect([LaunchTemplateCpuOptionsRequestSchema, t.Unknown()])),
    CapacityReservationSpecification: t.Optional(
      t.Intersect([LaunchTemplateCapacityReservationSpecificationRequestSchema, t.Unknown()]),
    ),
    LicenseSpecifications: t.Optional(
      t.Intersect([LaunchTemplateLicenseSpecificationListRequestSchema, t.Unknown()]),
    ),
    HibernationOptions: t.Optional(
      t.Intersect([LaunchTemplateHibernationOptionsRequestSchema, t.Unknown()]),
    ),
    MetadataOptions: t.Optional(
      t.Intersect([LaunchTemplateInstanceMetadataOptionsRequestSchema, t.Unknown()]),
    ),
    EnclaveOptions: t.Optional(
      t.Intersect([LaunchTemplateEnclaveOptionsRequestSchema, t.Unknown()]),
    ),
    InstanceRequirements: t.Optional(t.Intersect([InstanceRequirementsRequestSchema, t.Unknown()])),
    PrivateDnsNameOptions: t.Optional(
      t.Intersect([LaunchTemplatePrivateDnsNameOptionsRequestSchema, t.Unknown()]),
    ),
    MaintenanceOptions: t.Optional(
      t.Intersect([LaunchTemplateInstanceMaintenanceOptionsRequestSchema, t.Unknown()]),
    ),
    DisableApiStop: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  {
    description:
      '<p>The information to include in the launch template.</p> <note> <p>You must specify at least one parameter for the launch template data.</p> </note>',
  },
)

export const CreateLaunchTemplateRequestSchema = t.Object(
  {
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    ClientToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    LaunchTemplateName: t.Intersect([LaunchTemplateNameSchema, t.Unknown()]),
    VersionDescription: t.Optional(t.Intersect([VersionDescriptionSchema, t.Unknown()])),
    LaunchTemplateData: t.Intersect([RequestLaunchTemplateDataSchema, t.Unknown()]),
    TagSpecifications: t.Optional(t.Intersect([TagSpecificationListSchema, t.Unknown()])),
  },
  { title: 'CreateLaunchTemplateRequest' },
)

export const CreateLaunchTemplateVersionRequestSchema = t.Object(
  {
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    ClientToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    LaunchTemplateId: t.Optional(t.Intersect([LaunchTemplateIdSchema, t.Unknown()])),
    LaunchTemplateName: t.Optional(t.Intersect([LaunchTemplateNameSchema, t.Unknown()])),
    SourceVersion: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    VersionDescription: t.Optional(t.Intersect([VersionDescriptionSchema, t.Unknown()])),
    LaunchTemplateData: t.Intersect([RequestLaunchTemplateDataSchema, t.Unknown()]),
    ResolveAlias: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  { title: 'CreateLaunchTemplateVersionRequest' },
)

export const CreateLocalGatewayRouteRequestSchema = t.Object(
  {
    DestinationCidrBlock: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    LocalGatewayRouteTableId: t.Intersect([LocalGatewayRoutetableIdSchema, t.Unknown()]),
    LocalGatewayVirtualInterfaceGroupId: t.Optional(
      t.Intersect([LocalGatewayVirtualInterfaceGroupIdSchema, t.Unknown()]),
    ),
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    NetworkInterfaceId: t.Optional(t.Intersect([NetworkInterfaceIdSchema, t.Unknown()])),
    DestinationPrefixListId: t.Optional(t.Intersect([PrefixListResourceIdSchema, t.Unknown()])),
  },
  { title: 'CreateLocalGatewayRouteRequest' },
)

export const CreateLocalGatewayRouteTableRequestSchema = t.Object(
  {
    LocalGatewayId: t.Intersect([LocalGatewayIdSchema, t.Unknown()]),
    Mode: t.Optional(t.Intersect([LocalGatewayRouteTableModeSchema, t.Unknown()])),
    TagSpecifications: t.Optional(t.Intersect([TagSpecificationListSchema, t.Unknown()])),
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  { title: 'CreateLocalGatewayRouteTableRequest' },
)

export const CreateLocalGatewayRouteTableVirtualInterfaceGroupAssociationRequestSchema = t.Object(
  {
    LocalGatewayRouteTableId: t.Intersect([LocalGatewayRoutetableIdSchema, t.Unknown()]),
    LocalGatewayVirtualInterfaceGroupId: t.Intersect([
      LocalGatewayVirtualInterfaceGroupIdSchema,
      t.Unknown(),
    ]),
    TagSpecifications: t.Optional(t.Intersect([TagSpecificationListSchema, t.Unknown()])),
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  { title: 'CreateLocalGatewayRouteTableVirtualInterfaceGroupAssociationRequest' },
)

export const CreateLocalGatewayRouteTableVpcAssociationRequestSchema = t.Object(
  {
    LocalGatewayRouteTableId: t.Intersect([LocalGatewayRoutetableIdSchema, t.Unknown()]),
    VpcId: t.Intersect([VpcIdSchema, t.Unknown()]),
    TagSpecifications: t.Optional(t.Intersect([TagSpecificationListSchema, t.Unknown()])),
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  { title: 'CreateLocalGatewayRouteTableVpcAssociationRequest' },
)

export const CreateManagedPrefixListRequestSchema = t.Object(
  {
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    PrefixListName: t.Intersect([StringSchema, t.Unknown()]),
    Entries: t.Optional(t.Intersect([AddPrefixListEntriesSchema, t.Unknown()])),
    MaxEntries: t.Intersect([IntegerSchema, t.Unknown()]),
    TagSpecifications: t.Optional(t.Intersect([TagSpecificationListSchema, t.Unknown()])),
    AddressFamily: t.Intersect([StringSchema, t.Unknown()]),
    ClientToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { title: 'CreateManagedPrefixListRequest' },
)

export const CreateNatGatewayRequestSchema = t.Object(
  {
    AllocationId: t.Optional(t.Intersect([AllocationIdSchema, t.Unknown()])),
    ClientToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    SubnetId: t.Intersect([SubnetIdSchema, t.Unknown()]),
    TagSpecifications: t.Optional(t.Intersect([TagSpecificationListSchema, t.Unknown()])),
    ConnectivityType: t.Optional(t.Intersect([ConnectivityTypeSchema, t.Unknown()])),
    PrivateIpAddress: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    SecondaryAllocationIds: t.Optional(t.Intersect([AllocationIdListSchema, t.Unknown()])),
    SecondaryPrivateIpAddresses: t.Optional(t.Intersect([IpListSchema, t.Unknown()])),
    SecondaryPrivateIpAddressCount: t.Optional(
      t.Intersect([PrivateIpAddressCountSchema, t.Unknown()]),
    ),
  },
  { title: 'CreateNatGatewayRequest' },
)

export const CreateNetworkAclEntryRequestSchema = t.Object(
  {
    CidrBlock: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    Egress: t.Intersect([BooleanSchema, t.Unknown()]),
    IcmpTypeCode: t.Optional(t.Intersect([IcmpTypeCodeSchema, t.Unknown()])),
    Ipv6CidrBlock: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    NetworkAclId: t.Intersect([NetworkAclIdSchema, t.Unknown()]),
    PortRange: t.Optional(t.Intersect([PortRangeSchema, t.Unknown()])),
    Protocol: t.Intersect([StringSchema, t.Unknown()]),
    RuleAction: t.Intersect([RuleActionSchema, t.Unknown()]),
    RuleNumber: t.Intersect([IntegerSchema, t.Unknown()]),
  },
  { title: 'CreateNetworkAclEntryRequest' },
)

export const CreateNetworkAclRequestSchema = t.Object(
  {
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    VpcId: t.Intersect([VpcIdSchema, t.Unknown()]),
    TagSpecifications: t.Optional(t.Intersect([TagSpecificationListSchema, t.Unknown()])),
  },
  { title: 'CreateNetworkAclRequest' },
)

export const CreateNetworkInsightsAccessScopeRequestSchema = t.Object(
  {
    MatchPaths: t.Optional(t.Intersect([AccessScopePathListRequestSchema, t.Unknown()])),
    ExcludePaths: t.Optional(t.Intersect([AccessScopePathListRequestSchema, t.Unknown()])),
    ClientToken: t.Intersect([StringSchema, t.Unknown()]),
    TagSpecifications: t.Optional(t.Intersect([TagSpecificationListSchema, t.Unknown()])),
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  { title: 'CreateNetworkInsightsAccessScopeRequest' },
)

export const NetworkInsightsResourceIdSchema = t.String()

export const PathRequestFilterSchema = t.Object(
  {
    SourceAddress: t.Optional(t.Intersect([IpAddressSchema, t.Unknown()])),
    SourcePortRange: t.Optional(t.Intersect([RequestFilterPortRangeSchema, t.Unknown()])),
    DestinationAddress: t.Optional(t.Intersect([IpAddressSchema, t.Unknown()])),
    DestinationPortRange: t.Optional(t.Intersect([RequestFilterPortRangeSchema, t.Unknown()])),
  },
  {
    description:
      'Describes a set of filters for a path analysis. Use path filters to scope the analysis when there can be multiple resulting paths.',
  },
)

export const CreateNetworkInsightsPathRequestSchema = t.Object(
  {
    SourceIp: t.Optional(t.Intersect([IpAddressSchema, t.Unknown()])),
    DestinationIp: t.Optional(t.Intersect([IpAddressSchema, t.Unknown()])),
    Source: t.Intersect([NetworkInsightsResourceIdSchema, t.Unknown()]),
    Destination: t.Optional(t.Intersect([NetworkInsightsResourceIdSchema, t.Unknown()])),
    Protocol: t.Intersect([ProtocolSchema, t.Unknown()]),
    DestinationPort: t.Optional(t.Intersect([PortSchema, t.Unknown()])),
    TagSpecifications: t.Optional(t.Intersect([TagSpecificationListSchema, t.Unknown()])),
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    ClientToken: t.Intersect([StringSchema, t.Unknown()]),
    FilterAtSource: t.Optional(t.Intersect([PathRequestFilterSchema, t.Unknown()])),
    FilterAtDestination: t.Optional(t.Intersect([PathRequestFilterSchema, t.Unknown()])),
  },
  { title: 'CreateNetworkInsightsPathRequest' },
)

export const CreateNetworkInterfacePermissionRequestSchema = t.Object(
  {
    NetworkInterfaceId: t.Intersect([NetworkInterfaceIdSchema, t.Unknown()]),
    AwsAccountId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    AwsService: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Permission: t.Intersect([InterfacePermissionTypeSchema, t.Unknown()]),
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  {
    title: 'CreateNetworkInterfacePermissionRequest',
    description: 'Contains the parameters for CreateNetworkInterfacePermission.',
  },
)

export const NetworkInterfaceCreationTypeSchema = t.UnionEnum(['efa', 'branch', 'trunk'], {
  default: undefined,
})

export const CreateNetworkInterfaceRequestSchema = t.Object(
  {
    Description: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    Groups: t.Optional(t.Intersect([SecurityGroupIdStringListSchema, t.Unknown()])),
    Ipv6AddressCount: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    Ipv6Addresses: t.Optional(t.Intersect([InstanceIpv6AddressListSchema, t.Unknown()])),
    PrivateIpAddress: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    PrivateIpAddresses: t.Optional(
      t.Intersect([PrivateIpAddressSpecificationListSchema, t.Unknown()]),
    ),
    SecondaryPrivateIpAddressCount: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    Ipv4Prefixes: t.Optional(t.Intersect([Ipv4PrefixListSchema, t.Unknown()])),
    Ipv4PrefixCount: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    Ipv6Prefixes: t.Optional(t.Intersect([Ipv6PrefixListSchema, t.Unknown()])),
    Ipv6PrefixCount: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    InterfaceType: t.Optional(t.Intersect([NetworkInterfaceCreationTypeSchema, t.Unknown()])),
    SubnetId: t.Intersect([SubnetIdSchema, t.Unknown()]),
    TagSpecifications: t.Optional(t.Intersect([TagSpecificationListSchema, t.Unknown()])),
    ClientToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { title: 'CreateNetworkInterfaceRequest' },
)

export const CreatePlacementGroupRequestSchema = t.Object(
  {
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    GroupName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Strategy: t.Optional(t.Intersect([PlacementStrategySchema, t.Unknown()])),
    PartitionCount: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    TagSpecifications: t.Optional(t.Intersect([TagSpecificationListSchema, t.Unknown()])),
    SpreadLevel: t.Optional(t.Intersect([SpreadLevelSchema, t.Unknown()])),
  },
  { title: 'CreatePlacementGroupRequest' },
)

export const CreatePublicIpv4PoolRequestSchema = t.Object(
  {
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    TagSpecifications: t.Optional(t.Intersect([TagSpecificationListSchema, t.Unknown()])),
  },
  { title: 'CreatePublicIpv4PoolRequest' },
)

export const CreateReplaceRootVolumeTaskRequestSchema = t.Object(
  {
    InstanceId: t.Intersect([InstanceIdSchema, t.Unknown()]),
    SnapshotId: t.Optional(t.Intersect([SnapshotIdSchema, t.Unknown()])),
    ClientToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    TagSpecifications: t.Optional(t.Intersect([TagSpecificationListSchema, t.Unknown()])),
    ImageId: t.Optional(t.Intersect([ImageIdSchema, t.Unknown()])),
    DeleteReplacedRootVolume: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  { title: 'CreateReplaceRootVolumeTaskRequest' },
)

export const PriceScheduleSpecificationListSchema = t.Array(
  t.Intersect([PriceScheduleSpecificationSchema, t.Unknown()]),
)

export const CreateReservedInstancesListingRequestSchema = t.Object(
  {
    ClientToken: t.Intersect([StringSchema, t.Unknown()]),
    InstanceCount: t.Intersect([IntegerSchema, t.Unknown()]),
    PriceSchedules: t.Intersect([PriceScheduleSpecificationListSchema, t.Unknown()]),
    ReservedInstancesId: t.Intersect([ReservationIdSchema, t.Unknown()]),
  },
  {
    title: 'CreateReservedInstancesListingRequest',
    description: 'Contains the parameters for CreateReservedInstancesListing.',
  },
)

export const CreateRestoreImageTaskRequestSchema = t.Object(
  {
    Bucket: t.Intersect([StringSchema, t.Unknown()]),
    ObjectKey: t.Intersect([StringSchema, t.Unknown()]),
    Name: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    TagSpecifications: t.Optional(t.Intersect([TagSpecificationListSchema, t.Unknown()])),
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  { title: 'CreateRestoreImageTaskRequest' },
)

export const CreateRouteRequestSchema = t.Object(
  {
    DestinationCidrBlock: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    DestinationIpv6CidrBlock: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    DestinationPrefixListId: t.Optional(t.Intersect([PrefixListResourceIdSchema, t.Unknown()])),
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    VpcEndpointId: t.Optional(t.Intersect([VpcEndpointIdSchema, t.Unknown()])),
    EgressOnlyInternetGatewayId: t.Optional(
      t.Intersect([EgressOnlyInternetGatewayIdSchema, t.Unknown()]),
    ),
    GatewayId: t.Optional(t.Intersect([RouteGatewayIdSchema, t.Unknown()])),
    InstanceId: t.Optional(t.Intersect([InstanceIdSchema, t.Unknown()])),
    NatGatewayId: t.Optional(t.Intersect([NatGatewayIdSchema, t.Unknown()])),
    TransitGatewayId: t.Optional(t.Intersect([TransitGatewayIdSchema, t.Unknown()])),
    LocalGatewayId: t.Optional(t.Intersect([LocalGatewayIdSchema, t.Unknown()])),
    CarrierGatewayId: t.Optional(t.Intersect([CarrierGatewayIdSchema, t.Unknown()])),
    NetworkInterfaceId: t.Optional(t.Intersect([NetworkInterfaceIdSchema, t.Unknown()])),
    RouteTableId: t.Intersect([RouteTableIdSchema, t.Unknown()]),
    VpcPeeringConnectionId: t.Optional(t.Intersect([VpcPeeringConnectionIdSchema, t.Unknown()])),
    CoreNetworkArn: t.Optional(t.Intersect([CoreNetworkArnSchema, t.Unknown()])),
  },
  { title: 'CreateRouteRequest' },
)

export const CreateRouteTableRequestSchema = t.Object(
  {
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    VpcId: t.Intersect([VpcIdSchema, t.Unknown()]),
    TagSpecifications: t.Optional(t.Intersect([TagSpecificationListSchema, t.Unknown()])),
  },
  { title: 'CreateRouteTableRequest' },
)

export const CreateSecurityGroupRequestSchema = t.Object(
  {
    Description: t.Intersect([StringSchema, t.Unknown()]),
    GroupName: t.Intersect([StringSchema, t.Unknown()]),
    VpcId: t.Optional(t.Intersect([VpcIdSchema, t.Unknown()])),
    TagSpecifications: t.Optional(t.Intersect([TagSpecificationListSchema, t.Unknown()])),
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  { title: 'CreateSecurityGroupRequest' },
)

export const CreateSnapshotRequestSchema = t.Object(
  {
    Description: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    OutpostArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    VolumeId: t.Intersect([VolumeIdSchema, t.Unknown()]),
    TagSpecifications: t.Optional(t.Intersect([TagSpecificationListSchema, t.Unknown()])),
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  { title: 'CreateSnapshotRequest' },
)

export const InstanceSpecificationSchema = t.Object(
  {
    InstanceId: t.Intersect([InstanceIdWithVolumeResolverSchema, t.Unknown()]),
    ExcludeBootVolume: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    ExcludeDataVolumeIds: t.Optional(t.Intersect([VolumeIdStringListSchema, t.Unknown()])),
  },
  { description: 'The instance details to specify which volumes should be snapshotted.' },
)

export const CreateSnapshotsRequestSchema = t.Object(
  {
    Description: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    InstanceSpecification: t.Intersect([InstanceSpecificationSchema, t.Unknown()]),
    OutpostArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    TagSpecifications: t.Optional(t.Intersect([TagSpecificationListSchema, t.Unknown()])),
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    CopyTagsFromSource: t.Optional(t.Intersect([CopyTagsFromSourceSchema, t.Unknown()])),
  },
  { title: 'CreateSnapshotsRequest' },
)

export const CreateSpotDatafeedSubscriptionRequestSchema = t.Object(
  {
    Bucket: t.Intersect([StringSchema, t.Unknown()]),
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    Prefix: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  {
    title: 'CreateSpotDatafeedSubscriptionRequest',
    description: 'Contains the parameters for CreateSpotDatafeedSubscription.',
  },
)

export const S3ObjectTagListSchema = t.Array(t.Intersect([S3ObjectTagSchema, t.Unknown()]))

export const CreateStoreImageTaskRequestSchema = t.Object(
  {
    ImageId: t.Intersect([ImageIdSchema, t.Unknown()]),
    Bucket: t.Intersect([StringSchema, t.Unknown()]),
    S3ObjectTags: t.Optional(t.Intersect([S3ObjectTagListSchema, t.Unknown()])),
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  { title: 'CreateStoreImageTaskRequest' },
)

export const CreateSubnetCidrReservationRequestSchema = t.Object(
  {
    SubnetId: t.Intersect([SubnetIdSchema, t.Unknown()]),
    Cidr: t.Intersect([StringSchema, t.Unknown()]),
    ReservationType: t.Intersect([SubnetCidrReservationTypeSchema, t.Unknown()]),
    Description: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    TagSpecifications: t.Optional(t.Intersect([TagSpecificationListSchema, t.Unknown()])),
  },
  { title: 'CreateSubnetCidrReservationRequest' },
)

export const CreateSubnetRequestSchema = t.Object(
  {
    TagSpecifications: t.Optional(t.Intersect([TagSpecificationListSchema, t.Unknown()])),
    AvailabilityZone: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    AvailabilityZoneId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    CidrBlock: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Ipv6CidrBlock: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    OutpostArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    VpcId: t.Intersect([VpcIdSchema, t.Unknown()]),
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    Ipv6Native: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  { title: 'CreateSubnetRequest' },
)

export const ResourceIdListSchema = t.Array(TaggableResourceIdSchema)

export const CreateTagsRequestSchema = t.Object(
  {
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    Resources: t.Intersect([ResourceIdListSchema, t.Unknown()]),
    Tags: t.Intersect([TagListSchema, t.Unknown()]),
  },
  { title: 'CreateTagsRequest' },
)

export const CreateTrafficMirrorFilterRequestSchema = t.Object(
  {
    Description: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    TagSpecifications: t.Optional(t.Intersect([TagSpecificationListSchema, t.Unknown()])),
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    ClientToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { title: 'CreateTrafficMirrorFilterRequest' },
)

export const TrafficMirrorPortRangeRequestSchema = t.Object(
  {
    FromPort: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    ToPort: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
  },
  { description: 'Information about the Traffic Mirror filter rule port range.' },
)

export const CreateTrafficMirrorFilterRuleRequestSchema = t.Object(
  {
    TrafficMirrorFilterId: t.Intersect([TrafficMirrorFilterIdSchema, t.Unknown()]),
    TrafficDirection: t.Intersect([TrafficDirectionSchema, t.Unknown()]),
    RuleNumber: t.Intersect([IntegerSchema, t.Unknown()]),
    RuleAction: t.Intersect([TrafficMirrorRuleActionSchema, t.Unknown()]),
    DestinationPortRange: t.Optional(
      t.Intersect([TrafficMirrorPortRangeRequestSchema, t.Unknown()]),
    ),
    SourcePortRange: t.Optional(t.Intersect([TrafficMirrorPortRangeRequestSchema, t.Unknown()])),
    Protocol: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    DestinationCidrBlock: t.Intersect([StringSchema, t.Unknown()]),
    SourceCidrBlock: t.Intersect([StringSchema, t.Unknown()]),
    Description: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    ClientToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { title: 'CreateTrafficMirrorFilterRuleRequest' },
)

export const CreateTrafficMirrorSessionRequestSchema = t.Object(
  {
    NetworkInterfaceId: t.Intersect([NetworkInterfaceIdSchema, t.Unknown()]),
    TrafficMirrorTargetId: t.Intersect([TrafficMirrorTargetIdSchema, t.Unknown()]),
    TrafficMirrorFilterId: t.Intersect([TrafficMirrorFilterIdSchema, t.Unknown()]),
    PacketLength: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    SessionNumber: t.Intersect([IntegerSchema, t.Unknown()]),
    VirtualNetworkId: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    Description: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    TagSpecifications: t.Optional(t.Intersect([TagSpecificationListSchema, t.Unknown()])),
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    ClientToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { title: 'CreateTrafficMirrorSessionRequest' },
)

export const CreateTrafficMirrorTargetRequestSchema = t.Object(
  {
    NetworkInterfaceId: t.Optional(t.Intersect([NetworkInterfaceIdSchema, t.Unknown()])),
    NetworkLoadBalancerArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Description: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    TagSpecifications: t.Optional(t.Intersect([TagSpecificationListSchema, t.Unknown()])),
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    ClientToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    GatewayLoadBalancerEndpointId: t.Optional(t.Intersect([VpcEndpointIdSchema, t.Unknown()])),
  },
  { title: 'CreateTrafficMirrorTargetRequest' },
)

export const TransitGatewayConnectRequestBgpOptionsSchema = t.Object(
  { PeerAsn: t.Optional(t.Intersect([LongSchema, t.Unknown()])) },
  { description: 'The BGP options for the Connect attachment.' },
)

export const CreateTransitGatewayConnectPeerRequestSchema = t.Object(
  {
    TransitGatewayAttachmentId: t.Intersect([TransitGatewayAttachmentIdSchema, t.Unknown()]),
    TransitGatewayAddress: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    PeerAddress: t.Intersect([StringSchema, t.Unknown()]),
    BgpOptions: t.Optional(
      t.Intersect([TransitGatewayConnectRequestBgpOptionsSchema, t.Unknown()]),
    ),
    InsideCidrBlocks: t.Intersect([InsideCidrBlocksStringListSchema, t.Unknown()]),
    TagSpecifications: t.Optional(t.Intersect([TagSpecificationListSchema, t.Unknown()])),
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  { title: 'CreateTransitGatewayConnectPeerRequest' },
)

export const CreateTransitGatewayConnectRequestOptionsSchema = t.Object(
  { Protocol: t.Intersect([ProtocolValueSchema, t.Unknown()]) },
  { description: 'The options for a Connect attachment.' },
)

export const CreateTransitGatewayConnectRequestSchema = t.Object(
  {
    TransportTransitGatewayAttachmentId: t.Intersect([
      TransitGatewayAttachmentIdSchema,
      t.Unknown(),
    ]),
    Options: t.Intersect([CreateTransitGatewayConnectRequestOptionsSchema, t.Unknown()]),
    TagSpecifications: t.Optional(t.Intersect([TagSpecificationListSchema, t.Unknown()])),
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  { title: 'CreateTransitGatewayConnectRequest' },
)

export const CreateTransitGatewayMulticastDomainRequestOptionsSchema = t.Object(
  {
    Igmpv2Support: t.Optional(t.Intersect([Igmpv2SupportValueSchema, t.Unknown()])),
    StaticSourcesSupport: t.Optional(t.Intersect([StaticSourcesSupportValueSchema, t.Unknown()])),
    AutoAcceptSharedAssociations: t.Optional(
      t.Intersect([AutoAcceptSharedAssociationsValueSchema, t.Unknown()]),
    ),
  },
  { description: 'The options for the transit gateway multicast domain.' },
)

export const CreateTransitGatewayMulticastDomainRequestSchema = t.Object(
  {
    TransitGatewayId: t.Intersect([TransitGatewayIdSchema, t.Unknown()]),
    Options: t.Optional(
      t.Intersect([CreateTransitGatewayMulticastDomainRequestOptionsSchema, t.Unknown()]),
    ),
    TagSpecifications: t.Optional(t.Intersect([TagSpecificationListSchema, t.Unknown()])),
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  { title: 'CreateTransitGatewayMulticastDomainRequest' },
)

export const TransitAssociationGatewayIdSchema = t.String()

export const CreateTransitGatewayPeeringAttachmentRequestOptionsSchema = t.Object(
  { DynamicRouting: t.Optional(t.Intersect([DynamicRoutingValueSchema, t.Unknown()])) },
  {
    description:
      'Describes whether dynamic routing is enabled or disabled for the transit gateway peering request.',
  },
)

export const CreateTransitGatewayPeeringAttachmentRequestSchema = t.Object(
  {
    TransitGatewayId: t.Intersect([TransitGatewayIdSchema, t.Unknown()]),
    PeerTransitGatewayId: t.Intersect([TransitAssociationGatewayIdSchema, t.Unknown()]),
    PeerAccountId: t.Intersect([StringSchema, t.Unknown()]),
    PeerRegion: t.Intersect([StringSchema, t.Unknown()]),
    Options: t.Optional(
      t.Intersect([CreateTransitGatewayPeeringAttachmentRequestOptionsSchema, t.Unknown()]),
    ),
    TagSpecifications: t.Optional(t.Intersect([TagSpecificationListSchema, t.Unknown()])),
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  { title: 'CreateTransitGatewayPeeringAttachmentRequest' },
)

export const CreateTransitGatewayPolicyTableRequestSchema = t.Object(
  {
    TransitGatewayId: t.Intersect([TransitGatewayIdSchema, t.Unknown()]),
    TagSpecifications: t.Optional(t.Intersect([TagSpecificationListSchema, t.Unknown()])),
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  { title: 'CreateTransitGatewayPolicyTableRequest' },
)

export const CreateTransitGatewayPrefixListReferenceRequestSchema = t.Object(
  {
    TransitGatewayRouteTableId: t.Intersect([TransitGatewayRouteTableIdSchema, t.Unknown()]),
    PrefixListId: t.Intersect([PrefixListResourceIdSchema, t.Unknown()]),
    TransitGatewayAttachmentId: t.Optional(
      t.Intersect([TransitGatewayAttachmentIdSchema, t.Unknown()]),
    ),
    Blackhole: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  { title: 'CreateTransitGatewayPrefixListReferenceRequest' },
)

export const TransitGatewayRequestOptionsSchema = t.Object(
  {
    AmazonSideAsn: t.Optional(t.Intersect([LongSchema, t.Unknown()])),
    AutoAcceptSharedAttachments: t.Optional(
      t.Intersect([AutoAcceptSharedAttachmentsValueSchema, t.Unknown()]),
    ),
    DefaultRouteTableAssociation: t.Optional(
      t.Intersect([DefaultRouteTableAssociationValueSchema, t.Unknown()]),
    ),
    DefaultRouteTablePropagation: t.Optional(
      t.Intersect([DefaultRouteTablePropagationValueSchema, t.Unknown()]),
    ),
    VpnEcmpSupport: t.Optional(t.Intersect([VpnEcmpSupportValueSchema, t.Unknown()])),
    DnsSupport: t.Optional(t.Intersect([DnsSupportValueSchema, t.Unknown()])),
    MulticastSupport: t.Optional(t.Intersect([MulticastSupportValueSchema, t.Unknown()])),
    TransitGatewayCidrBlocks: t.Optional(
      t.Intersect([TransitGatewayCidrBlockStringListSchema, t.Unknown()]),
    ),
  },
  { description: 'Describes the options for a transit gateway.' },
)

export const CreateTransitGatewayRequestSchema = t.Object(
  {
    Description: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Options: t.Optional(t.Intersect([TransitGatewayRequestOptionsSchema, t.Unknown()])),
    TagSpecifications: t.Optional(t.Intersect([TagSpecificationListSchema, t.Unknown()])),
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  { title: 'CreateTransitGatewayRequest' },
)

export const CreateTransitGatewayRouteRequestSchema = t.Object(
  {
    DestinationCidrBlock: t.Intersect([StringSchema, t.Unknown()]),
    TransitGatewayRouteTableId: t.Intersect([TransitGatewayRouteTableIdSchema, t.Unknown()]),
    TransitGatewayAttachmentId: t.Optional(
      t.Intersect([TransitGatewayAttachmentIdSchema, t.Unknown()]),
    ),
    Blackhole: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  { title: 'CreateTransitGatewayRouteRequest' },
)

export const CreateTransitGatewayRouteTableAnnouncementRequestSchema = t.Object(
  {
    TransitGatewayRouteTableId: t.Intersect([TransitGatewayRouteTableIdSchema, t.Unknown()]),
    PeeringAttachmentId: t.Intersect([TransitGatewayAttachmentIdSchema, t.Unknown()]),
    TagSpecifications: t.Optional(t.Intersect([TagSpecificationListSchema, t.Unknown()])),
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  { title: 'CreateTransitGatewayRouteTableAnnouncementRequest' },
)

export const CreateTransitGatewayRouteTableRequestSchema = t.Object(
  {
    TransitGatewayId: t.Intersect([TransitGatewayIdSchema, t.Unknown()]),
    TagSpecifications: t.Optional(t.Intersect([TagSpecificationListSchema, t.Unknown()])),
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  { title: 'CreateTransitGatewayRouteTableRequest' },
)

export const CreateTransitGatewayVpcAttachmentRequestOptionsSchema = t.Object(
  {
    DnsSupport: t.Optional(t.Intersect([DnsSupportValueSchema, t.Unknown()])),
    Ipv6Support: t.Optional(t.Intersect([Ipv6SupportValueSchema, t.Unknown()])),
    ApplianceModeSupport: t.Optional(t.Intersect([ApplianceModeSupportValueSchema, t.Unknown()])),
  },
  { description: 'Describes the options for a VPC attachment.' },
)

export const CreateTransitGatewayVpcAttachmentRequestSchema = t.Object(
  {
    TransitGatewayId: t.Intersect([TransitGatewayIdSchema, t.Unknown()]),
    VpcId: t.Intersect([VpcIdSchema, t.Unknown()]),
    SubnetIds: t.Intersect([TransitGatewaySubnetIdListSchema, t.Unknown()]),
    Options: t.Optional(
      t.Intersect([CreateTransitGatewayVpcAttachmentRequestOptionsSchema, t.Unknown()]),
    ),
    TagSpecifications: t.Optional(t.Intersect([TagSpecificationListSchema, t.Unknown()])),
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  { title: 'CreateTransitGatewayVpcAttachmentRequest' },
)

export const CreateVerifiedAccessEndpointEniOptionsSchema = t.Object(
  {
    NetworkInterfaceId: t.Optional(t.Intersect([NetworkInterfaceIdSchema, t.Unknown()])),
    Protocol: t.Optional(t.Intersect([VerifiedAccessEndpointProtocolSchema, t.Unknown()])),
    Port: t.Optional(t.Intersect([VerifiedAccessEndpointPortNumberSchema, t.Unknown()])),
  },
  { description: 'Options for a network interface-type endpoint.' },
)

export const CreateVerifiedAccessEndpointLoadBalancerOptionsSchema = t.Object(
  {
    Protocol: t.Optional(t.Intersect([VerifiedAccessEndpointProtocolSchema, t.Unknown()])),
    Port: t.Optional(t.Intersect([VerifiedAccessEndpointPortNumberSchema, t.Unknown()])),
    LoadBalancerArn: t.Optional(t.Intersect([LoadBalancerArnSchema, t.Unknown()])),
    SubnetIds: t.Optional(
      t.Intersect([CreateVerifiedAccessEndpointSubnetIdListSchema, t.Unknown()]),
    ),
  },
  {
    description:
      'Describes a load balancer when creating an Amazon Web Services Verified Access endpoint using the <code>load-balancer</code> type.',
  },
)

export const CreateVerifiedAccessEndpointRequestSchema = t.Object(
  {
    VerifiedAccessGroupId: t.Intersect([VerifiedAccessGroupIdSchema, t.Unknown()]),
    EndpointType: t.Intersect([VerifiedAccessEndpointTypeSchema, t.Unknown()]),
    AttachmentType: t.Intersect([VerifiedAccessEndpointAttachmentTypeSchema, t.Unknown()]),
    DomainCertificateArn: t.Intersect([CertificateArnSchema, t.Unknown()]),
    ApplicationDomain: t.Intersect([StringSchema, t.Unknown()]),
    EndpointDomainPrefix: t.Intersect([StringSchema, t.Unknown()]),
    SecurityGroupIds: t.Optional(t.Intersect([SecurityGroupIdListSchema, t.Unknown()])),
    LoadBalancerOptions: t.Optional(
      t.Intersect([CreateVerifiedAccessEndpointLoadBalancerOptionsSchema, t.Unknown()]),
    ),
    NetworkInterfaceOptions: t.Optional(
      t.Intersect([CreateVerifiedAccessEndpointEniOptionsSchema, t.Unknown()]),
    ),
    Description: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    PolicyDocument: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    TagSpecifications: t.Optional(t.Intersect([TagSpecificationListSchema, t.Unknown()])),
    ClientToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  { title: 'CreateVerifiedAccessEndpointRequest' },
)

export const CreateVerifiedAccessGroupRequestSchema = t.Object(
  {
    VerifiedAccessInstanceId: t.Intersect([VerifiedAccessInstanceIdSchema, t.Unknown()]),
    Description: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    PolicyDocument: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    TagSpecifications: t.Optional(t.Intersect([TagSpecificationListSchema, t.Unknown()])),
    ClientToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  { title: 'CreateVerifiedAccessGroupRequest' },
)

export const CreateVerifiedAccessInstanceRequestSchema = t.Object(
  {
    Description: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    TagSpecifications: t.Optional(t.Intersect([TagSpecificationListSchema, t.Unknown()])),
    ClientToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  { title: 'CreateVerifiedAccessInstanceRequest' },
)

export const CreateVerifiedAccessTrustProviderDeviceOptionsSchema = t.Object(
  { TenantId: t.Optional(t.Intersect([StringSchema, t.Unknown()])) },
  { description: 'Options for a device-identity type trust provider.' },
)

export const CreateVerifiedAccessTrustProviderOidcOptionsSchema = t.Object(
  {
    Issuer: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    AuthorizationEndpoint: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    TokenEndpoint: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    UserInfoEndpoint: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ClientId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ClientSecret: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Scope: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'Options for an OIDC-based, user-identity type trust provider.' },
)

export const CreateVerifiedAccessTrustProviderRequestSchema = t.Object(
  {
    TrustProviderType: t.Intersect([TrustProviderTypeSchema, t.Unknown()]),
    UserTrustProviderType: t.Optional(t.Intersect([UserTrustProviderTypeSchema, t.Unknown()])),
    DeviceTrustProviderType: t.Optional(t.Intersect([DeviceTrustProviderTypeSchema, t.Unknown()])),
    OidcOptions: t.Optional(
      t.Intersect([CreateVerifiedAccessTrustProviderOidcOptionsSchema, t.Unknown()]),
    ),
    DeviceOptions: t.Optional(
      t.Intersect([CreateVerifiedAccessTrustProviderDeviceOptionsSchema, t.Unknown()]),
    ),
    PolicyReferenceName: t.Intersect([StringSchema, t.Unknown()]),
    Description: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    TagSpecifications: t.Optional(t.Intersect([TagSpecificationListSchema, t.Unknown()])),
    ClientToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  { title: 'CreateVerifiedAccessTrustProviderRequest' },
)

export const CreateVolumePermissionModificationsSchema = t.Object(
  {
    Add: t.Optional(t.Intersect([CreateVolumePermissionListSchema, t.Unknown()])),
    Remove: t.Optional(t.Intersect([CreateVolumePermissionListSchema, t.Unknown()])),
  },
  { description: 'Describes modifications to the list of create volume permissions for a volume.' },
)

export const CreateVolumeRequestSchema = t.Object(
  {
    AvailabilityZone: t.Intersect([AvailabilityZoneNameSchema, t.Unknown()]),
    Encrypted: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    Iops: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    KmsKeyId: t.Optional(t.Intersect([KmsKeyIdSchema, t.Unknown()])),
    OutpostArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Size: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    SnapshotId: t.Optional(t.Intersect([SnapshotIdSchema, t.Unknown()])),
    VolumeType: t.Optional(t.Intersect([VolumeTypeSchema, t.Unknown()])),
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    TagSpecifications: t.Optional(t.Intersect([TagSpecificationListSchema, t.Unknown()])),
    MultiAttachEnabled: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    Throughput: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    ClientToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { title: 'CreateVolumeRequest' },
)

export const CreateVpcEndpointConnectionNotificationRequestSchema = t.Object(
  {
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    ServiceId: t.Optional(t.Intersect([VpcEndpointServiceIdSchema, t.Unknown()])),
    VpcEndpointId: t.Optional(t.Intersect([VpcEndpointIdSchema, t.Unknown()])),
    ConnectionNotificationArn: t.Intersect([StringSchema, t.Unknown()]),
    ConnectionEvents: t.Intersect([ValueStringListSchema, t.Unknown()]),
    ClientToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { title: 'CreateVpcEndpointConnectionNotificationRequest' },
)

export const VpcEndpointRouteTableIdListSchema = t.Array(
  t.Intersect([RouteTableIdSchema, t.Unknown()]),
)

export const VpcEndpointSubnetIdListSchema = t.Array(t.Intersect([SubnetIdSchema, t.Unknown()]))

export const VpcEndpointSecurityGroupIdListSchema = t.Array(
  t.Intersect([SecurityGroupIdSchema, t.Unknown()]),
)

export const DnsOptionsSpecificationSchema = t.Object(
  {
    DnsRecordIpType: t.Optional(t.Intersect([DnsRecordIpTypeSchema, t.Unknown()])),
    PrivateDnsOnlyForInboundResolverEndpoint: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  { description: 'Describes the DNS options for an endpoint.' },
)

export const CreateVpcEndpointRequestSchema = t.Object(
  {
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    VpcEndpointType: t.Optional(t.Intersect([VpcEndpointTypeSchema, t.Unknown()])),
    VpcId: t.Intersect([VpcIdSchema, t.Unknown()]),
    ServiceName: t.Intersect([StringSchema, t.Unknown()]),
    PolicyDocument: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    RouteTableIds: t.Optional(t.Intersect([VpcEndpointRouteTableIdListSchema, t.Unknown()])),
    SubnetIds: t.Optional(t.Intersect([VpcEndpointSubnetIdListSchema, t.Unknown()])),
    SecurityGroupIds: t.Optional(t.Intersect([VpcEndpointSecurityGroupIdListSchema, t.Unknown()])),
    IpAddressType: t.Optional(t.Intersect([IpAddressTypeSchema, t.Unknown()])),
    DnsOptions: t.Optional(t.Intersect([DnsOptionsSpecificationSchema, t.Unknown()])),
    ClientToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    PrivateDnsEnabled: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    TagSpecifications: t.Optional(t.Intersect([TagSpecificationListSchema, t.Unknown()])),
  },
  { title: 'CreateVpcEndpointRequest' },
)

export const CreateVpcEndpointServiceConfigurationRequestSchema = t.Object(
  {
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    AcceptanceRequired: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    PrivateDnsName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    NetworkLoadBalancerArns: t.Optional(t.Intersect([ValueStringListSchema, t.Unknown()])),
    GatewayLoadBalancerArns: t.Optional(t.Intersect([ValueStringListSchema, t.Unknown()])),
    SupportedIpAddressTypes: t.Optional(t.Intersect([ValueStringListSchema, t.Unknown()])),
    ClientToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    TagSpecifications: t.Optional(t.Intersect([TagSpecificationListSchema, t.Unknown()])),
  },
  { title: 'CreateVpcEndpointServiceConfigurationRequest' },
)

export const CreateVpcPeeringConnectionRequestSchema = t.Object(
  {
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    PeerOwnerId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    PeerVpcId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    VpcId: t.Intersect([VpcIdSchema, t.Unknown()]),
    PeerRegion: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    TagSpecifications: t.Optional(t.Intersect([TagSpecificationListSchema, t.Unknown()])),
  },
  { title: 'CreateVpcPeeringConnectionRequest' },
)

export const CreateVpcRequestSchema = t.Object(
  {
    CidrBlock: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    AmazonProvidedIpv6CidrBlock: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    Ipv6Pool: t.Optional(t.Intersect([Ipv6PoolEc2IdSchema, t.Unknown()])),
    Ipv6CidrBlock: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Ipv4IpamPoolId: t.Optional(t.Intersect([IpamPoolIdSchema, t.Unknown()])),
    Ipv4NetmaskLength: t.Optional(t.Intersect([NetmaskLengthSchema, t.Unknown()])),
    Ipv6IpamPoolId: t.Optional(t.Intersect([IpamPoolIdSchema, t.Unknown()])),
    Ipv6NetmaskLength: t.Optional(t.Intersect([NetmaskLengthSchema, t.Unknown()])),
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    InstanceTenancy: t.Optional(t.Intersect([TenancySchema, t.Unknown()])),
    Ipv6CidrBlockNetworkBorderGroup: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    TagSpecifications: t.Optional(t.Intersect([TagSpecificationListSchema, t.Unknown()])),
  },
  { title: 'CreateVpcRequest' },
)

export const VpnConnectionOptionsSpecificationSchema = t.Object(
  {
    EnableAcceleration: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    StaticRoutesOnly: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    TunnelInsideIpVersion: t.Optional(t.Intersect([TunnelInsideIpVersionSchema, t.Unknown()])),
    TunnelOptions: t.Optional(t.Intersect([VpnTunnelOptionsSpecificationsListSchema, t.Unknown()])),
    LocalIpv4NetworkCidr: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    RemoteIpv4NetworkCidr: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    LocalIpv6NetworkCidr: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    RemoteIpv6NetworkCidr: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    OutsideIpAddressType: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    TransportTransitGatewayAttachmentId: t.Optional(
      t.Intersect([TransitGatewayAttachmentIdSchema, t.Unknown()]),
    ),
  },
  { description: 'Describes VPN connection options.' },
)

export const CreateVpnConnectionRequestSchema = t.Object(
  {
    CustomerGatewayId: t.Intersect([CustomerGatewayIdSchema, t.Unknown()]),
    Type: t.Intersect([StringSchema, t.Unknown()]),
    VpnGatewayId: t.Optional(t.Intersect([VpnGatewayIdSchema, t.Unknown()])),
    TransitGatewayId: t.Optional(t.Intersect([TransitGatewayIdSchema, t.Unknown()])),
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    Options: t.Optional(t.Intersect([VpnConnectionOptionsSpecificationSchema, t.Unknown()])),
    TagSpecifications: t.Optional(t.Intersect([TagSpecificationListSchema, t.Unknown()])),
  },
  {
    title: 'CreateVpnConnectionRequest',
    description: 'Contains the parameters for CreateVpnConnection.',
  },
)

export const CreateVpnConnectionRouteRequestSchema = t.Object(
  {
    DestinationCidrBlock: t.Intersect([StringSchema, t.Unknown()]),
    VpnConnectionId: t.Intersect([VpnConnectionIdSchema, t.Unknown()]),
  },
  {
    title: 'CreateVpnConnectionRouteRequest',
    description: 'Contains the parameters for CreateVpnConnectionRoute.',
  },
)

export const CreateVpnGatewayRequestSchema = t.Object(
  {
    AvailabilityZone: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Type: t.Intersect([GatewayTypeSchema, t.Unknown()]),
    TagSpecifications: t.Optional(t.Intersect([TagSpecificationListSchema, t.Unknown()])),
    AmazonSideAsn: t.Optional(t.Intersect([LongSchema, t.Unknown()])),
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  {
    title: 'CreateVpnGatewayRequest',
    description: 'Contains the parameters for CreateVpnGateway.',
  },
)

export const CustomerGatewayIdStringListSchema = t.Array(
  t.Intersect([CustomerGatewayIdSchema, t.Unknown()]),
)

export const DITMaxResultsSchema = t.Integer({ minimum: 5, maximum: 100 })

export const DITOMaxResultsSchema = t.Integer({ minimum: 5, maximum: 1000 })

export const DataQueriesSchema = t.Array(DataQuerySchema)

export const DeleteCarrierGatewayRequestSchema = t.Object(
  {
    CarrierGatewayId: t.Intersect([CarrierGatewayIdSchema, t.Unknown()]),
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  { title: 'DeleteCarrierGatewayRequest' },
)

export const DeleteClientVpnEndpointRequestSchema = t.Object(
  {
    ClientVpnEndpointId: t.Intersect([ClientVpnEndpointIdSchema, t.Unknown()]),
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  { title: 'DeleteClientVpnEndpointRequest' },
)

export const DeleteClientVpnRouteRequestSchema = t.Object(
  {
    ClientVpnEndpointId: t.Intersect([ClientVpnEndpointIdSchema, t.Unknown()]),
    TargetVpcSubnetId: t.Optional(t.Intersect([SubnetIdSchema, t.Unknown()])),
    DestinationCidrBlock: t.Intersect([StringSchema, t.Unknown()]),
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  { title: 'DeleteClientVpnRouteRequest' },
)

export const DeleteCoipCidrRequestSchema = t.Object(
  {
    Cidr: t.Intersect([StringSchema, t.Unknown()]),
    CoipPoolId: t.Intersect([Ipv4PoolCoipIdSchema, t.Unknown()]),
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  { title: 'DeleteCoipCidrRequest' },
)

export const DeleteCoipPoolRequestSchema = t.Object(
  {
    CoipPoolId: t.Intersect([Ipv4PoolCoipIdSchema, t.Unknown()]),
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  { title: 'DeleteCoipPoolRequest' },
)

export const DeleteCustomerGatewayRequestSchema = t.Object(
  {
    CustomerGatewayId: t.Intersect([CustomerGatewayIdSchema, t.Unknown()]),
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  {
    title: 'DeleteCustomerGatewayRequest',
    description: 'Contains the parameters for DeleteCustomerGateway.',
  },
)

export const DeleteDhcpOptionsRequestSchema = t.Object(
  {
    DhcpOptionsId: t.Intersect([DhcpOptionsIdSchema, t.Unknown()]),
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  { title: 'DeleteDhcpOptionsRequest' },
)

export const DeleteEgressOnlyInternetGatewayRequestSchema = t.Object(
  {
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    EgressOnlyInternetGatewayId: t.Intersect([EgressOnlyInternetGatewayIdSchema, t.Unknown()]),
  },
  { title: 'DeleteEgressOnlyInternetGatewayRequest' },
)

export const FleetIdSetSchema = t.Array(FleetIdSchema)

export const DeleteFleetsRequestSchema = t.Object(
  {
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    FleetIds: t.Intersect([FleetIdSetSchema, t.Unknown()]),
    TerminateInstances: t.Intersect([BooleanSchema, t.Unknown()]),
  },
  { title: 'DeleteFleetsRequest' },
)

export const FlowLogIdListSchema = t.Array(t.Intersect([VpcFlowLogIdSchema, t.Unknown()]))

export const DeleteFlowLogsRequestSchema = t.Object(
  {
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    FlowLogIds: t.Intersect([FlowLogIdListSchema, t.Unknown()]),
  },
  { title: 'DeleteFlowLogsRequest' },
)

export const DeleteFpgaImageRequestSchema = t.Object(
  {
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    FpgaImageId: t.Intersect([FpgaImageIdSchema, t.Unknown()]),
  },
  { title: 'DeleteFpgaImageRequest' },
)

export const DeleteInstanceEventWindowRequestSchema = t.Object(
  {
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    ForceDelete: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    InstanceEventWindowId: t.Intersect([InstanceEventWindowIdSchema, t.Unknown()]),
  },
  { title: 'DeleteInstanceEventWindowRequest' },
)

export const DeleteInternetGatewayRequestSchema = t.Object(
  {
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    InternetGatewayId: t.Intersect([InternetGatewayIdSchema, t.Unknown()]),
  },
  { title: 'DeleteInternetGatewayRequest' },
)

export const DeleteIpamPoolRequestSchema = t.Object(
  {
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    IpamPoolId: t.Intersect([IpamPoolIdSchema, t.Unknown()]),
  },
  { title: 'DeleteIpamPoolRequest' },
)

export const DeleteIpamRequestSchema = t.Object(
  {
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    IpamId: t.Intersect([IpamIdSchema, t.Unknown()]),
    Cascade: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  { title: 'DeleteIpamRequest' },
)

export const DeleteIpamResourceDiscoveryRequestSchema = t.Object(
  {
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    IpamResourceDiscoveryId: t.Intersect([IpamResourceDiscoveryIdSchema, t.Unknown()]),
  },
  { title: 'DeleteIpamResourceDiscoveryRequest' },
)

export const DeleteIpamScopeRequestSchema = t.Object(
  {
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    IpamScopeId: t.Intersect([IpamScopeIdSchema, t.Unknown()]),
  },
  { title: 'DeleteIpamScopeRequest' },
)

export const DeleteKeyPairRequestSchema = t.Object(
  {
    KeyName: t.Optional(t.Intersect([KeyPairNameSchema, t.Unknown()])),
    KeyPairId: t.Optional(t.Intersect([KeyPairIdSchema, t.Unknown()])),
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  { title: 'DeleteKeyPairRequest' },
)

export const DeleteLaunchTemplateRequestSchema = t.Object(
  {
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    LaunchTemplateId: t.Optional(t.Intersect([LaunchTemplateIdSchema, t.Unknown()])),
    LaunchTemplateName: t.Optional(t.Intersect([LaunchTemplateNameSchema, t.Unknown()])),
  },
  { title: 'DeleteLaunchTemplateRequest' },
)

export const VersionStringListSchema = t.Array(t.Intersect([StringSchema, t.Unknown()]))

export const DeleteLaunchTemplateVersionsRequestSchema = t.Object(
  {
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    LaunchTemplateId: t.Optional(t.Intersect([LaunchTemplateIdSchema, t.Unknown()])),
    LaunchTemplateName: t.Optional(t.Intersect([LaunchTemplateNameSchema, t.Unknown()])),
    Versions: t.Intersect([VersionStringListSchema, t.Unknown()]),
  },
  { title: 'DeleteLaunchTemplateVersionsRequest' },
)

export const DeleteLocalGatewayRouteRequestSchema = t.Object(
  {
    DestinationCidrBlock: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    LocalGatewayRouteTableId: t.Intersect([LocalGatewayRoutetableIdSchema, t.Unknown()]),
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    DestinationPrefixListId: t.Optional(t.Intersect([PrefixListResourceIdSchema, t.Unknown()])),
  },
  { title: 'DeleteLocalGatewayRouteRequest' },
)

export const DeleteLocalGatewayRouteTableRequestSchema = t.Object(
  {
    LocalGatewayRouteTableId: t.Intersect([LocalGatewayRoutetableIdSchema, t.Unknown()]),
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  { title: 'DeleteLocalGatewayRouteTableRequest' },
)

export const DeleteLocalGatewayRouteTableVirtualInterfaceGroupAssociationRequestSchema = t.Object(
  {
    LocalGatewayRouteTableVirtualInterfaceGroupAssociationId: t.Intersect([
      LocalGatewayRouteTableVirtualInterfaceGroupAssociationIdSchema,
      t.Unknown(),
    ]),
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  { title: 'DeleteLocalGatewayRouteTableVirtualInterfaceGroupAssociationRequest' },
)

export const DeleteLocalGatewayRouteTableVpcAssociationRequestSchema = t.Object(
  {
    LocalGatewayRouteTableVpcAssociationId: t.Intersect([
      LocalGatewayRouteTableVpcAssociationIdSchema,
      t.Unknown(),
    ]),
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  { title: 'DeleteLocalGatewayRouteTableVpcAssociationRequest' },
)

export const DeleteManagedPrefixListRequestSchema = t.Object(
  {
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    PrefixListId: t.Intersect([PrefixListResourceIdSchema, t.Unknown()]),
  },
  { title: 'DeleteManagedPrefixListRequest' },
)

export const DeleteNatGatewayRequestSchema = t.Object(
  {
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    NatGatewayId: t.Intersect([NatGatewayIdSchema, t.Unknown()]),
  },
  { title: 'DeleteNatGatewayRequest' },
)

export const DeleteNetworkAclEntryRequestSchema = t.Object(
  {
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    Egress: t.Intersect([BooleanSchema, t.Unknown()]),
    NetworkAclId: t.Intersect([NetworkAclIdSchema, t.Unknown()]),
    RuleNumber: t.Intersect([IntegerSchema, t.Unknown()]),
  },
  { title: 'DeleteNetworkAclEntryRequest' },
)

export const DeleteNetworkAclRequestSchema = t.Object(
  {
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    NetworkAclId: t.Intersect([NetworkAclIdSchema, t.Unknown()]),
  },
  { title: 'DeleteNetworkAclRequest' },
)

export const DeleteNetworkInsightsAccessScopeAnalysisRequestSchema = t.Object(
  {
    NetworkInsightsAccessScopeAnalysisId: t.Intersect([
      NetworkInsightsAccessScopeAnalysisIdSchema,
      t.Unknown(),
    ]),
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  { title: 'DeleteNetworkInsightsAccessScopeAnalysisRequest' },
)

export const DeleteNetworkInsightsAccessScopeRequestSchema = t.Object(
  {
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    NetworkInsightsAccessScopeId: t.Intersect([NetworkInsightsAccessScopeIdSchema, t.Unknown()]),
  },
  { title: 'DeleteNetworkInsightsAccessScopeRequest' },
)

export const DeleteNetworkInsightsAnalysisRequestSchema = t.Object(
  {
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    NetworkInsightsAnalysisId: t.Intersect([NetworkInsightsAnalysisIdSchema, t.Unknown()]),
  },
  { title: 'DeleteNetworkInsightsAnalysisRequest' },
)

export const DeleteNetworkInsightsPathRequestSchema = t.Object(
  {
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    NetworkInsightsPathId: t.Intersect([NetworkInsightsPathIdSchema, t.Unknown()]),
  },
  { title: 'DeleteNetworkInsightsPathRequest' },
)

export const DeleteNetworkInterfacePermissionRequestSchema = t.Object(
  {
    NetworkInterfacePermissionId: t.Intersect([NetworkInterfacePermissionIdSchema, t.Unknown()]),
    Force: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  {
    title: 'DeleteNetworkInterfacePermissionRequest',
    description: 'Contains the parameters for DeleteNetworkInterfacePermission.',
  },
)

export const DeleteNetworkInterfaceRequestSchema = t.Object(
  {
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    NetworkInterfaceId: t.Intersect([NetworkInterfaceIdSchema, t.Unknown()]),
  },
  {
    title: 'DeleteNetworkInterfaceRequest',
    description: 'Contains the parameters for DeleteNetworkInterface.',
  },
)

export const DeletePlacementGroupRequestSchema = t.Object(
  {
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    GroupName: t.Intersect([PlacementGroupNameSchema, t.Unknown()]),
  },
  { title: 'DeletePlacementGroupRequest' },
)

export const DeletePublicIpv4PoolRequestSchema = t.Object(
  {
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    PoolId: t.Intersect([Ipv4PoolEc2IdSchema, t.Unknown()]),
  },
  { title: 'DeletePublicIpv4PoolRequest' },
)

export const DeleteQueuedReservedInstancesIdListSchema = t.Array(
  t.Intersect([ReservationIdSchema, t.Unknown()]),
  { minItems: 1, maxItems: 100 },
)

export const DeleteQueuedReservedInstancesRequestSchema = t.Object(
  {
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    ReservedInstancesIds: t.Intersect([DeleteQueuedReservedInstancesIdListSchema, t.Unknown()]),
  },
  { title: 'DeleteQueuedReservedInstancesRequest' },
)

export const DeleteRouteRequestSchema = t.Object(
  {
    DestinationCidrBlock: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    DestinationIpv6CidrBlock: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    DestinationPrefixListId: t.Optional(t.Intersect([PrefixListResourceIdSchema, t.Unknown()])),
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    RouteTableId: t.Intersect([RouteTableIdSchema, t.Unknown()]),
  },
  { title: 'DeleteRouteRequest' },
)

export const DeleteRouteTableRequestSchema = t.Object(
  {
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    RouteTableId: t.Intersect([RouteTableIdSchema, t.Unknown()]),
  },
  { title: 'DeleteRouteTableRequest' },
)

export const DeleteSecurityGroupRequestSchema = t.Object(
  {
    GroupId: t.Optional(t.Intersect([SecurityGroupIdSchema, t.Unknown()])),
    GroupName: t.Optional(t.Intersect([SecurityGroupNameSchema, t.Unknown()])),
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  { title: 'DeleteSecurityGroupRequest' },
)

export const DeleteSnapshotRequestSchema = t.Object(
  {
    SnapshotId: t.Intersect([SnapshotIdSchema, t.Unknown()]),
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  { title: 'DeleteSnapshotRequest' },
)

export const DeleteSpotDatafeedSubscriptionRequestSchema = t.Object(
  { DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])) },
  {
    title: 'DeleteSpotDatafeedSubscriptionRequest',
    description: 'Contains the parameters for DeleteSpotDatafeedSubscription.',
  },
)

export const DeleteSubnetCidrReservationRequestSchema = t.Object(
  {
    SubnetCidrReservationId: t.Intersect([SubnetCidrReservationIdSchema, t.Unknown()]),
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  { title: 'DeleteSubnetCidrReservationRequest' },
)

export const DeleteSubnetRequestSchema = t.Object(
  {
    SubnetId: t.Intersect([SubnetIdSchema, t.Unknown()]),
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  { title: 'DeleteSubnetRequest' },
)

export const DeleteTagsRequestSchema = t.Object(
  {
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    Resources: t.Intersect([ResourceIdListSchema, t.Unknown()]),
    Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
  },
  { title: 'DeleteTagsRequest' },
)

export const DeleteTrafficMirrorFilterRequestSchema = t.Object(
  {
    TrafficMirrorFilterId: t.Intersect([TrafficMirrorFilterIdSchema, t.Unknown()]),
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  { title: 'DeleteTrafficMirrorFilterRequest' },
)

export const TrafficMirrorFilterRuleIdWithResolverSchema = t.String()

export const DeleteTrafficMirrorFilterRuleRequestSchema = t.Object(
  {
    TrafficMirrorFilterRuleId: t.Intersect([
      TrafficMirrorFilterRuleIdWithResolverSchema,
      t.Unknown(),
    ]),
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  { title: 'DeleteTrafficMirrorFilterRuleRequest' },
)

export const DeleteTrafficMirrorSessionRequestSchema = t.Object(
  {
    TrafficMirrorSessionId: t.Intersect([TrafficMirrorSessionIdSchema, t.Unknown()]),
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  { title: 'DeleteTrafficMirrorSessionRequest' },
)

export const DeleteTrafficMirrorTargetRequestSchema = t.Object(
  {
    TrafficMirrorTargetId: t.Intersect([TrafficMirrorTargetIdSchema, t.Unknown()]),
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  { title: 'DeleteTrafficMirrorTargetRequest' },
)

export const DeleteTransitGatewayConnectPeerRequestSchema = t.Object(
  {
    TransitGatewayConnectPeerId: t.Intersect([TransitGatewayConnectPeerIdSchema, t.Unknown()]),
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  { title: 'DeleteTransitGatewayConnectPeerRequest' },
)

export const DeleteTransitGatewayConnectRequestSchema = t.Object(
  {
    TransitGatewayAttachmentId: t.Intersect([TransitGatewayAttachmentIdSchema, t.Unknown()]),
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  { title: 'DeleteTransitGatewayConnectRequest' },
)

export const DeleteTransitGatewayMulticastDomainRequestSchema = t.Object(
  {
    TransitGatewayMulticastDomainId: t.Intersect([
      TransitGatewayMulticastDomainIdSchema,
      t.Unknown(),
    ]),
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  { title: 'DeleteTransitGatewayMulticastDomainRequest' },
)

export const DeleteTransitGatewayPeeringAttachmentRequestSchema = t.Object(
  {
    TransitGatewayAttachmentId: t.Intersect([TransitGatewayAttachmentIdSchema, t.Unknown()]),
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  { title: 'DeleteTransitGatewayPeeringAttachmentRequest' },
)

export const DeleteTransitGatewayPolicyTableRequestSchema = t.Object(
  {
    TransitGatewayPolicyTableId: t.Intersect([TransitGatewayPolicyTableIdSchema, t.Unknown()]),
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  { title: 'DeleteTransitGatewayPolicyTableRequest' },
)

export const DeleteTransitGatewayPrefixListReferenceRequestSchema = t.Object(
  {
    TransitGatewayRouteTableId: t.Intersect([TransitGatewayRouteTableIdSchema, t.Unknown()]),
    PrefixListId: t.Intersect([PrefixListResourceIdSchema, t.Unknown()]),
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  { title: 'DeleteTransitGatewayPrefixListReferenceRequest' },
)

export const DeleteTransitGatewayRequestSchema = t.Object(
  {
    TransitGatewayId: t.Intersect([TransitGatewayIdSchema, t.Unknown()]),
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  { title: 'DeleteTransitGatewayRequest' },
)

export const DeleteTransitGatewayRouteRequestSchema = t.Object(
  {
    TransitGatewayRouteTableId: t.Intersect([TransitGatewayRouteTableIdSchema, t.Unknown()]),
    DestinationCidrBlock: t.Intersect([StringSchema, t.Unknown()]),
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  { title: 'DeleteTransitGatewayRouteRequest' },
)

export const DeleteTransitGatewayRouteTableAnnouncementRequestSchema = t.Object(
  {
    TransitGatewayRouteTableAnnouncementId: t.Intersect([
      TransitGatewayRouteTableAnnouncementIdSchema,
      t.Unknown(),
    ]),
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  { title: 'DeleteTransitGatewayRouteTableAnnouncementRequest' },
)

export const DeleteTransitGatewayRouteTableRequestSchema = t.Object(
  {
    TransitGatewayRouteTableId: t.Intersect([TransitGatewayRouteTableIdSchema, t.Unknown()]),
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  { title: 'DeleteTransitGatewayRouteTableRequest' },
)

export const DeleteTransitGatewayVpcAttachmentRequestSchema = t.Object(
  {
    TransitGatewayAttachmentId: t.Intersect([TransitGatewayAttachmentIdSchema, t.Unknown()]),
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  { title: 'DeleteTransitGatewayVpcAttachmentRequest' },
)

export const DeleteVerifiedAccessEndpointRequestSchema = t.Object(
  {
    VerifiedAccessEndpointId: t.Intersect([VerifiedAccessEndpointIdSchema, t.Unknown()]),
    ClientToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  { title: 'DeleteVerifiedAccessEndpointRequest' },
)

export const DeleteVerifiedAccessGroupRequestSchema = t.Object(
  {
    VerifiedAccessGroupId: t.Intersect([VerifiedAccessGroupIdSchema, t.Unknown()]),
    ClientToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  { title: 'DeleteVerifiedAccessGroupRequest' },
)

export const DeleteVerifiedAccessInstanceRequestSchema = t.Object(
  {
    VerifiedAccessInstanceId: t.Intersect([VerifiedAccessInstanceIdSchema, t.Unknown()]),
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    ClientToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { title: 'DeleteVerifiedAccessInstanceRequest' },
)

export const DeleteVerifiedAccessTrustProviderRequestSchema = t.Object(
  {
    VerifiedAccessTrustProviderId: t.Intersect([VerifiedAccessTrustProviderIdSchema, t.Unknown()]),
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    ClientToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { title: 'DeleteVerifiedAccessTrustProviderRequest' },
)

export const DeleteVolumeRequestSchema = t.Object(
  {
    VolumeId: t.Intersect([VolumeIdSchema, t.Unknown()]),
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  { title: 'DeleteVolumeRequest' },
)

export const DeleteVpcEndpointConnectionNotificationsRequestSchema = t.Object(
  {
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    ConnectionNotificationIds: t.Intersect([ConnectionNotificationIdsListSchema, t.Unknown()]),
  },
  { title: 'DeleteVpcEndpointConnectionNotificationsRequest' },
)

export const VpcEndpointServiceIdListSchema = t.Array(
  t.Intersect([VpcEndpointServiceIdSchema, t.Unknown()]),
)

export const DeleteVpcEndpointServiceConfigurationsRequestSchema = t.Object(
  {
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    ServiceIds: t.Intersect([VpcEndpointServiceIdListSchema, t.Unknown()]),
  },
  { title: 'DeleteVpcEndpointServiceConfigurationsRequest' },
)

export const DeleteVpcEndpointsRequestSchema = t.Object(
  {
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    VpcEndpointIds: t.Intersect([VpcEndpointIdListSchema, t.Unknown()]),
  },
  { title: 'DeleteVpcEndpointsRequest' },
)

export const DeleteVpcPeeringConnectionRequestSchema = t.Object(
  {
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    VpcPeeringConnectionId: t.Intersect([VpcPeeringConnectionIdSchema, t.Unknown()]),
  },
  { title: 'DeleteVpcPeeringConnectionRequest' },
)

export const DeleteVpcRequestSchema = t.Object(
  {
    VpcId: t.Intersect([VpcIdSchema, t.Unknown()]),
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  { title: 'DeleteVpcRequest' },
)

export const DeleteVpnConnectionRequestSchema = t.Object(
  {
    VpnConnectionId: t.Intersect([VpnConnectionIdSchema, t.Unknown()]),
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  {
    title: 'DeleteVpnConnectionRequest',
    description: 'Contains the parameters for DeleteVpnConnection.',
  },
)

export const DeleteVpnConnectionRouteRequestSchema = t.Object(
  {
    DestinationCidrBlock: t.Intersect([StringSchema, t.Unknown()]),
    VpnConnectionId: t.Intersect([VpnConnectionIdSchema, t.Unknown()]),
  },
  {
    title: 'DeleteVpnConnectionRouteRequest',
    description: 'Contains the parameters for DeleteVpnConnectionRoute.',
  },
)

export const DeleteVpnGatewayRequestSchema = t.Object(
  {
    VpnGatewayId: t.Intersect([VpnGatewayIdSchema, t.Unknown()]),
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  {
    title: 'DeleteVpnGatewayRequest',
    description: 'Contains the parameters for DeleteVpnGateway.',
  },
)

export const DeprovisionByoipCidrRequestSchema = t.Object(
  {
    Cidr: t.Intersect([StringSchema, t.Unknown()]),
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  { title: 'DeprovisionByoipCidrRequest' },
)

export const DeprovisionIpamPoolCidrRequestSchema = t.Object(
  {
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    IpamPoolId: t.Intersect([IpamPoolIdSchema, t.Unknown()]),
    Cidr: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { title: 'DeprovisionIpamPoolCidrRequest' },
)

export const DeprovisionPublicIpv4PoolCidrRequestSchema = t.Object(
  {
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    PoolId: t.Intersect([Ipv4PoolEc2IdSchema, t.Unknown()]),
    Cidr: t.Intersect([StringSchema, t.Unknown()]),
  },
  { title: 'DeprovisionPublicIpv4PoolCidrRequest' },
)

export const DeregisterImageRequestSchema = t.Object(
  {
    ImageId: t.Intersect([ImageIdSchema, t.Unknown()]),
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  { title: 'DeregisterImageRequest', description: 'Contains the parameters for DeregisterImage.' },
)

export const DeregisterInstanceTagAttributeRequestSchema = t.Object(
  {
    IncludeAllTagsOfInstance: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    InstanceTagKeys: t.Optional(t.Intersect([InstanceTagKeySetSchema, t.Unknown()])),
  },
  {
    description:
      'Information about the tag keys to deregister for the current Region. You can either specify individual tag keys or deregister all tag keys in the current Region. You must specify either <code>IncludeAllTagsOfInstance</code> or <code>InstanceTagKeys</code> in the request',
  },
)

export const DeregisterInstanceEventNotificationAttributesRequestSchema = t.Object(
  {
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    InstanceTagAttribute: t.Optional(
      t.Intersect([DeregisterInstanceTagAttributeRequestSchema, t.Unknown()]),
    ),
  },
  { title: 'DeregisterInstanceEventNotificationAttributesRequest' },
)

export const TransitGatewayNetworkInterfaceIdListSchema = t.Array(
  t.Intersect([NetworkInterfaceIdSchema, t.Unknown()]),
)

export const DeregisterTransitGatewayMulticastGroupMembersRequestSchema = t.Object(
  {
    TransitGatewayMulticastDomainId: t.Optional(
      t.Intersect([TransitGatewayMulticastDomainIdSchema, t.Unknown()]),
    ),
    GroupIpAddress: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    NetworkInterfaceIds: t.Optional(
      t.Intersect([TransitGatewayNetworkInterfaceIdListSchema, t.Unknown()]),
    ),
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  { title: 'DeregisterTransitGatewayMulticastGroupMembersRequest' },
)

export const DeregisterTransitGatewayMulticastGroupSourcesRequestSchema = t.Object(
  {
    TransitGatewayMulticastDomainId: t.Optional(
      t.Intersect([TransitGatewayMulticastDomainIdSchema, t.Unknown()]),
    ),
    GroupIpAddress: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    NetworkInterfaceIds: t.Optional(
      t.Intersect([TransitGatewayNetworkInterfaceIdListSchema, t.Unknown()]),
    ),
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  { title: 'DeregisterTransitGatewayMulticastGroupSourcesRequest' },
)

export const DescribeAccountAttributesRequestSchema = t.Object(
  {
    AttributeNames: t.Optional(t.Intersect([AccountAttributeNameStringListSchema, t.Unknown()])),
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  { title: 'DescribeAccountAttributesRequest' },
)

export const DescribeAddressTransfersMaxResultsSchema = t.Integer({ minimum: 5, maximum: 1000 })

export const DescribeAddressTransfersRequestSchema = t.Object(
  {
    AllocationIds: t.Optional(t.Intersect([AllocationIdListSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([DescribeAddressTransfersMaxResultsSchema, t.Unknown()])),
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  { title: 'DescribeAddressTransfersRequest' },
)

export const DescribeAddressesAttributeRequestSchema = t.Object(
  {
    AllocationIds: t.Optional(t.Intersect([AllocationIdsSchema, t.Unknown()])),
    Attribute: t.Optional(t.Intersect([AddressAttributeNameSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([AddressMaxResultsSchema, t.Unknown()])),
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  { title: 'DescribeAddressesAttributeRequest' },
)

export const FilterListSchema = t.Array(t.Intersect([FilterSchema, t.Unknown()]))

export const PublicIpStringListSchema = t.Array(t.Intersect([StringSchema, t.Unknown()]))

export const DescribeAddressesRequestSchema = t.Object(
  {
    Filters: t.Optional(t.Intersect([FilterListSchema, t.Unknown()])),
    PublicIps: t.Optional(t.Intersect([PublicIpStringListSchema, t.Unknown()])),
    AllocationIds: t.Optional(t.Intersect([AllocationIdListSchema, t.Unknown()])),
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  { title: 'DescribeAddressesRequest' },
)

export const DescribeAggregateIdFormatRequestSchema = t.Object(
  { DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])) },
  { title: 'DescribeAggregateIdFormatRequest' },
)

export const ZoneNameStringListSchema = t.Array(t.Intersect([StringSchema, t.Unknown()]))

export const ZoneIdStringListSchema = t.Array(t.Intersect([StringSchema, t.Unknown()]))

export const DescribeAvailabilityZonesRequestSchema = t.Object(
  {
    Filters: t.Optional(t.Intersect([FilterListSchema, t.Unknown()])),
    ZoneNames: t.Optional(t.Intersect([ZoneNameStringListSchema, t.Unknown()])),
    ZoneIds: t.Optional(t.Intersect([ZoneIdStringListSchema, t.Unknown()])),
    AllAvailabilityZones: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  { title: 'DescribeAvailabilityZonesRequest' },
)

export const MaxResultsParamSchema = t.Integer({ minimum: 0, maximum: 100 })

export const DescribeAwsNetworkPerformanceMetricSubscriptionsRequestSchema = t.Object(
  {
    MaxResults: t.Optional(t.Intersect([MaxResultsParamSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Filters: t.Optional(t.Intersect([FilterListSchema, t.Unknown()])),
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  { title: 'DescribeAwsNetworkPerformanceMetricSubscriptionsRequest' },
)

export const DescribeBundleTasksRequestSchema = t.Object(
  {
    BundleIds: t.Optional(t.Intersect([BundleIdStringListSchema, t.Unknown()])),
    Filters: t.Optional(t.Intersect([FilterListSchema, t.Unknown()])),
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  { title: 'DescribeBundleTasksRequest' },
)

export const DescribeByoipCidrsMaxResultsSchema = t.Integer({ minimum: 1, maximum: 100 })

export const DescribeByoipCidrsRequestSchema = t.Object(
  {
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    MaxResults: t.Intersect([DescribeByoipCidrsMaxResultsSchema, t.Unknown()]),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
  },
  { title: 'DescribeByoipCidrsRequest' },
)

export const DescribeCapacityReservationFleetsMaxResultsSchema = t.Integer({
  minimum: 1,
  maximum: 100,
})

export const DescribeCapacityReservationFleetsRequestSchema = t.Object(
  {
    CapacityReservationFleetIds: t.Optional(
      t.Intersect([CapacityReservationFleetIdSetSchema, t.Unknown()]),
    ),
    NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    MaxResults: t.Optional(
      t.Intersect([DescribeCapacityReservationFleetsMaxResultsSchema, t.Unknown()]),
    ),
    Filters: t.Optional(t.Intersect([FilterListSchema, t.Unknown()])),
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  { title: 'DescribeCapacityReservationFleetsRequest' },
)

export const DescribeCapacityReservationsMaxResultsSchema = t.Integer({ minimum: 1, maximum: 1000 })

export const DescribeCapacityReservationsRequestSchema = t.Object(
  {
    CapacityReservationIds: t.Optional(t.Intersect([CapacityReservationIdSetSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    MaxResults: t.Optional(
      t.Intersect([DescribeCapacityReservationsMaxResultsSchema, t.Unknown()]),
    ),
    Filters: t.Optional(t.Intersect([FilterListSchema, t.Unknown()])),
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  { title: 'DescribeCapacityReservationsRequest' },
)

export const DescribeCarrierGatewaysRequestSchema = t.Object(
  {
    CarrierGatewayIds: t.Optional(t.Intersect([CarrierGatewayIdSetSchema, t.Unknown()])),
    Filters: t.Optional(t.Intersect([FilterListSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([CarrierGatewayMaxResultsSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  { title: 'DescribeCarrierGatewaysRequest' },
)

export const DescribeClassicLinkInstancesMaxResultsSchema = t.Integer({ minimum: 5, maximum: 1000 })

export const InstanceIdStringListSchema = t.Array(t.Intersect([InstanceIdSchema, t.Unknown()]))

export const DescribeClassicLinkInstancesRequestSchema = t.Object(
  {
    Filters: t.Optional(t.Intersect([FilterListSchema, t.Unknown()])),
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    InstanceIds: t.Optional(t.Intersect([InstanceIdStringListSchema, t.Unknown()])),
    MaxResults: t.Optional(
      t.Intersect([DescribeClassicLinkInstancesMaxResultsSchema, t.Unknown()]),
    ),
    NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { title: 'DescribeClassicLinkInstancesRequest' },
)

export const DescribeClientVpnAuthorizationRulesMaxResultsSchema = t.Integer({
  minimum: 5,
  maximum: 1000,
})

export const DescribeClientVpnAuthorizationRulesRequestSchema = t.Object(
  {
    ClientVpnEndpointId: t.Intersect([ClientVpnEndpointIdSchema, t.Unknown()]),
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
    Filters: t.Optional(t.Intersect([FilterListSchema, t.Unknown()])),
    MaxResults: t.Optional(
      t.Intersect([DescribeClientVpnAuthorizationRulesMaxResultsSchema, t.Unknown()]),
    ),
  },
  { title: 'DescribeClientVpnAuthorizationRulesRequest' },
)

export const DescribeClientVpnConnectionsMaxResultsSchema = t.Integer({ minimum: 5, maximum: 1000 })

export const DescribeClientVpnConnectionsRequestSchema = t.Object(
  {
    ClientVpnEndpointId: t.Intersect([ClientVpnEndpointIdSchema, t.Unknown()]),
    Filters: t.Optional(t.Intersect([FilterListSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
    MaxResults: t.Optional(
      t.Intersect([DescribeClientVpnConnectionsMaxResultsSchema, t.Unknown()]),
    ),
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  { title: 'DescribeClientVpnConnectionsRequest' },
)

export const DescribeClientVpnEndpointMaxResultsSchema = t.Integer({ minimum: 5, maximum: 1000 })

export const DescribeClientVpnEndpointsRequestSchema = t.Object(
  {
    ClientVpnEndpointIds: t.Optional(t.Intersect([ClientVpnEndpointIdListSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([DescribeClientVpnEndpointMaxResultsSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
    Filters: t.Optional(t.Intersect([FilterListSchema, t.Unknown()])),
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  { title: 'DescribeClientVpnEndpointsRequest' },
)

export const DescribeClientVpnRoutesMaxResultsSchema = t.Integer({ minimum: 5, maximum: 1000 })

export const DescribeClientVpnRoutesRequestSchema = t.Object(
  {
    ClientVpnEndpointId: t.Intersect([ClientVpnEndpointIdSchema, t.Unknown()]),
    Filters: t.Optional(t.Intersect([FilterListSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([DescribeClientVpnRoutesMaxResultsSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  { title: 'DescribeClientVpnRoutesRequest' },
)

export const DescribeClientVpnTargetNetworksMaxResultsSchema = t.Integer({
  minimum: 5,
  maximum: 1000,
})

export const DescribeClientVpnTargetNetworksRequestSchema = t.Object(
  {
    ClientVpnEndpointId: t.Intersect([ClientVpnEndpointIdSchema, t.Unknown()]),
    AssociationIds: t.Optional(t.Intersect([ValueStringListSchema, t.Unknown()])),
    MaxResults: t.Optional(
      t.Intersect([DescribeClientVpnTargetNetworksMaxResultsSchema, t.Unknown()]),
    ),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
    Filters: t.Optional(t.Intersect([FilterListSchema, t.Unknown()])),
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  { title: 'DescribeClientVpnTargetNetworksRequest' },
)

export const DescribeCoipPoolsRequestSchema = t.Object(
  {
    PoolIds: t.Optional(t.Intersect([CoipPoolIdSetSchema, t.Unknown()])),
    Filters: t.Optional(t.Intersect([FilterListSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([CoipPoolMaxResultsSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  { title: 'DescribeCoipPoolsRequest' },
)

export const DescribeConversionTasksRequestSchema = t.Object(
  {
    ConversionTaskIds: t.Optional(t.Intersect([ConversionIdStringListSchema, t.Unknown()])),
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  { title: 'DescribeConversionTasksRequest' },
)

export const DescribeCustomerGatewaysRequestSchema = t.Object(
  {
    CustomerGatewayIds: t.Optional(t.Intersect([CustomerGatewayIdStringListSchema, t.Unknown()])),
    Filters: t.Optional(t.Intersect([FilterListSchema, t.Unknown()])),
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  {
    title: 'DescribeCustomerGatewaysRequest',
    description: 'Contains the parameters for DescribeCustomerGateways.',
  },
)

export const DescribeDhcpOptionsMaxResultsSchema = t.Integer({ minimum: 5, maximum: 1000 })

export const DhcpOptionsIdStringListSchema = t.Array(
  t.Intersect([DhcpOptionsIdSchema, t.Unknown()]),
)

export const DescribeDhcpOptionsRequestSchema = t.Object(
  {
    DhcpOptionsIds: t.Optional(t.Intersect([DhcpOptionsIdStringListSchema, t.Unknown()])),
    Filters: t.Optional(t.Intersect([FilterListSchema, t.Unknown()])),
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([DescribeDhcpOptionsMaxResultsSchema, t.Unknown()])),
  },
  { title: 'DescribeDhcpOptionsRequest' },
)

export const DescribeEgressOnlyInternetGatewaysMaxResultsSchema = t.Integer({
  minimum: 5,
  maximum: 255,
})

export const EgressOnlyInternetGatewayIdListSchema = t.Array(
  t.Intersect([EgressOnlyInternetGatewayIdSchema, t.Unknown()]),
)

export const DescribeEgressOnlyInternetGatewaysRequestSchema = t.Object(
  {
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    EgressOnlyInternetGatewayIds: t.Optional(
      t.Intersect([EgressOnlyInternetGatewayIdListSchema, t.Unknown()]),
    ),
    MaxResults: t.Optional(
      t.Intersect([DescribeEgressOnlyInternetGatewaysMaxResultsSchema, t.Unknown()]),
    ),
    NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Filters: t.Optional(t.Intersect([FilterListSchema, t.Unknown()])),
  },
  { title: 'DescribeEgressOnlyInternetGatewaysRequest' },
)

export const DescribeElasticGpusMaxResultsSchema = t.Integer({ minimum: 10, maximum: 1000 })

export const ElasticGpuIdSetSchema = t.Array(t.Intersect([ElasticGpuIdSchema, t.Unknown()]))

export const DescribeElasticGpusRequestSchema = t.Object(
  {
    ElasticGpuIds: t.Optional(t.Intersect([ElasticGpuIdSetSchema, t.Unknown()])),
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    Filters: t.Optional(t.Intersect([FilterListSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([DescribeElasticGpusMaxResultsSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { title: 'DescribeElasticGpusRequest' },
)

export const DescribeExportImageTasksMaxResultsSchema = t.Integer({ minimum: 1, maximum: 500 })

export const ExportImageTaskIdListSchema = t.Array(
  t.Intersect([ExportImageTaskIdSchema, t.Unknown()]),
)

export const DescribeExportImageTasksRequestSchema = t.Object(
  {
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    Filters: t.Optional(t.Intersect([FilterListSchema, t.Unknown()])),
    ExportImageTaskIds: t.Optional(t.Intersect([ExportImageTaskIdListSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([DescribeExportImageTasksMaxResultsSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
  },
  { title: 'DescribeExportImageTasksRequest' },
)

export const ExportTaskIdStringListSchema = t.Array(t.Intersect([ExportTaskIdSchema, t.Unknown()]))

export const DescribeExportTasksRequestSchema = t.Object(
  {
    ExportTaskIds: t.Optional(t.Intersect([ExportTaskIdStringListSchema, t.Unknown()])),
    Filters: t.Optional(t.Intersect([FilterListSchema, t.Unknown()])),
  },
  { title: 'DescribeExportTasksRequest' },
)

export const FastLaunchImageIdListSchema = t.Array(t.Intersect([ImageIdSchema, t.Unknown()]))

export const DescribeFastLaunchImagesRequestMaxResultsSchema = t.Integer({
  minimum: 0,
  maximum: 200,
})

export const DescribeFastLaunchImagesRequestSchema = t.Object(
  {
    ImageIds: t.Optional(t.Intersect([FastLaunchImageIdListSchema, t.Unknown()])),
    Filters: t.Optional(t.Intersect([FilterListSchema, t.Unknown()])),
    MaxResults: t.Optional(
      t.Intersect([DescribeFastLaunchImagesRequestMaxResultsSchema, t.Unknown()]),
    ),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  { title: 'DescribeFastLaunchImagesRequest' },
)

export const DescribeFastSnapshotRestoresMaxResultsSchema = t.Integer({ minimum: 0, maximum: 200 })

export const DescribeFastSnapshotRestoresRequestSchema = t.Object(
  {
    Filters: t.Optional(t.Intersect([FilterListSchema, t.Unknown()])),
    MaxResults: t.Optional(
      t.Intersect([DescribeFastSnapshotRestoresMaxResultsSchema, t.Unknown()]),
    ),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  { title: 'DescribeFastSnapshotRestoresRequest' },
)

export const DescribeFleetHistoryRequestSchema = t.Object(
  {
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    EventType: t.Optional(t.Intersect([FleetEventTypeSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    FleetId: t.Intersect([FleetIdSchema, t.Unknown()]),
    StartTime: t.Intersect([DateTimeSchema, t.Unknown()]),
  },
  { title: 'DescribeFleetHistoryRequest' },
)

export const DescribeFleetInstancesRequestSchema = t.Object(
  {
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    FleetId: t.Intersect([FleetIdSchema, t.Unknown()]),
    Filters: t.Optional(t.Intersect([FilterListSchema, t.Unknown()])),
  },
  { title: 'DescribeFleetInstancesRequest' },
)

export const DescribeFleetsRequestSchema = t.Object(
  {
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    FleetIds: t.Optional(t.Intersect([FleetIdSetSchema, t.Unknown()])),
    Filters: t.Optional(t.Intersect([FilterListSchema, t.Unknown()])),
  },
  { title: 'DescribeFleetsRequest' },
)

export const DescribeFlowLogsRequestSchema = t.Object(
  {
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    Filter: t.Optional(t.Intersect([FilterListSchema, t.Unknown()])),
    FlowLogIds: t.Optional(t.Intersect([FlowLogIdListSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { title: 'DescribeFlowLogsRequest' },
)

export const FpgaImageAttributeNameSchema = t.UnionEnum(
  ['description', 'name', 'loadPermission', 'productCodes'],
  { default: undefined },
)

export const DescribeFpgaImageAttributeRequestSchema = t.Object(
  {
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    FpgaImageId: t.Intersect([FpgaImageIdSchema, t.Unknown()]),
    Attribute: t.Intersect([FpgaImageAttributeNameSchema, t.Unknown()]),
  },
  { title: 'DescribeFpgaImageAttributeRequest' },
)

export const DescribeFpgaImagesMaxResultsSchema = t.Integer({ minimum: 5, maximum: 1000 })

export const FpgaImageIdListSchema = t.Array(t.Intersect([FpgaImageIdSchema, t.Unknown()]))

export const OwnerStringListSchema = t.Array(t.Intersect([StringSchema, t.Unknown()]))

export const DescribeFpgaImagesRequestSchema = t.Object(
  {
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    FpgaImageIds: t.Optional(t.Intersect([FpgaImageIdListSchema, t.Unknown()])),
    Owners: t.Optional(t.Intersect([OwnerStringListSchema, t.Unknown()])),
    Filters: t.Optional(t.Intersect([FilterListSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([DescribeFpgaImagesMaxResultsSchema, t.Unknown()])),
  },
  { title: 'DescribeFpgaImagesRequest' },
)

export const DescribeHostReservationsMaxResultsSchema = t.Integer({ minimum: 5, maximum: 500 })

export const DescribeHostReservationOfferingsRequestSchema = t.Object(
  {
    Filter: t.Optional(t.Intersect([FilterListSchema, t.Unknown()])),
    MaxDuration: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([DescribeHostReservationsMaxResultsSchema, t.Unknown()])),
    MinDuration: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    OfferingId: t.Optional(t.Intersect([OfferingIdSchema, t.Unknown()])),
  },
  { title: 'DescribeHostReservationOfferingsRequest' },
)

export const HostReservationIdSetSchema = t.Array(
  t.Intersect([HostReservationIdSchema, t.Unknown()]),
)

export const DescribeHostReservationsRequestSchema = t.Object(
  {
    Filter: t.Optional(t.Intersect([FilterListSchema, t.Unknown()])),
    HostReservationIdSet: t.Optional(t.Intersect([HostReservationIdSetSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { title: 'DescribeHostReservationsRequest' },
)

export const RequestHostIdListSchema = t.Array(t.Intersect([DedicatedHostIdSchema, t.Unknown()]))

export const DescribeHostsRequestSchema = t.Object(
  {
    Filter: t.Optional(t.Intersect([FilterListSchema, t.Unknown()])),
    HostIds: t.Optional(t.Intersect([RequestHostIdListSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { title: 'DescribeHostsRequest' },
)

export const DescribeIamInstanceProfileAssociationsMaxResultsSchema = t.Integer({
  minimum: 5,
  maximum: 1000,
})

export const DescribeIamInstanceProfileAssociationsRequestSchema = t.Object(
  {
    AssociationIds: t.Optional(t.Intersect([AssociationIdListSchema, t.Unknown()])),
    Filters: t.Optional(t.Intersect([FilterListSchema, t.Unknown()])),
    MaxResults: t.Optional(
      t.Intersect([DescribeIamInstanceProfileAssociationsMaxResultsSchema, t.Unknown()]),
    ),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
  },
  { title: 'DescribeIamInstanceProfileAssociationsRequest' },
)

export const DescribeIdFormatRequestSchema = t.Object(
  { Resource: t.Optional(t.Intersect([StringSchema, t.Unknown()])) },
  { title: 'DescribeIdFormatRequest' },
)

export const DescribeIdentityIdFormatRequestSchema = t.Object(
  {
    PrincipalArn: t.Intersect([StringSchema, t.Unknown()]),
    Resource: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { title: 'DescribeIdentityIdFormatRequest' },
)

export const ImageAttributeNameSchema = t.UnionEnum(
  [
    'description',
    'kernel',
    'ramdisk',
    'launchPermission',
    'productCodes',
    'blockDeviceMapping',
    'sriovNetSupport',
    'bootMode',
    'tpmSupport',
    'uefiData',
    'lastLaunchedTime',
    'imdsSupport',
  ],
  { default: undefined },
)

export const DescribeImageAttributeRequestSchema = t.Object(
  {
    Attribute: t.Intersect([ImageAttributeNameSchema, t.Unknown()]),
    ImageId: t.Intersect([ImageIdSchema, t.Unknown()]),
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  {
    title: 'DescribeImageAttributeRequest',
    description: 'Contains the parameters for DescribeImageAttribute.',
  },
)

export const ExecutableByStringListSchema = t.Array(t.Intersect([StringSchema, t.Unknown()]))

export const ImageIdStringListSchema = t.Array(t.Intersect([ImageIdSchema, t.Unknown()]))

export const DescribeImagesRequestSchema = t.Object(
  {
    ExecutableUsers: t.Optional(t.Intersect([ExecutableByStringListSchema, t.Unknown()])),
    Filters: t.Optional(t.Intersect([FilterListSchema, t.Unknown()])),
    ImageIds: t.Optional(t.Intersect([ImageIdStringListSchema, t.Unknown()])),
    Owners: t.Optional(t.Intersect([OwnerStringListSchema, t.Unknown()])),
    IncludeDeprecated: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { title: 'DescribeImagesRequest' },
)

export const ImportTaskIdListSchema = t.Array(t.Intersect([ImportImageTaskIdSchema, t.Unknown()]))

export const DescribeImportImageTasksRequestSchema = t.Object(
  {
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    Filters: t.Optional(t.Intersect([FilterListSchema, t.Unknown()])),
    ImportTaskIds: t.Optional(t.Intersect([ImportTaskIdListSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { title: 'DescribeImportImageTasksRequest' },
)

export const ImportSnapshotTaskIdListSchema = t.Array(
  t.Intersect([ImportSnapshotTaskIdSchema, t.Unknown()]),
)

export const DescribeImportSnapshotTasksRequestSchema = t.Object(
  {
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    Filters: t.Optional(t.Intersect([FilterListSchema, t.Unknown()])),
    ImportTaskIds: t.Optional(t.Intersect([ImportSnapshotTaskIdListSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { title: 'DescribeImportSnapshotTasksRequest' },
)

export const InstanceAttributeNameSchema = t.UnionEnum(
  [
    'instanceType',
    'kernel',
    'ramdisk',
    'userData',
    'disableApiTermination',
    'instanceInitiatedShutdownBehavior',
    'rootDeviceName',
    'blockDeviceMapping',
    'productCodes',
    'sourceDestCheck',
    'groupSet',
    'ebsOptimized',
    'sriovNetSupport',
    'enaSupport',
    'enclaveOptions',
    'disableApiStop',
  ],
  { default: undefined },
)

export const DescribeInstanceAttributeRequestSchema = t.Object(
  {
    Attribute: t.Intersect([InstanceAttributeNameSchema, t.Unknown()]),
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    InstanceId: t.Intersect([InstanceIdSchema, t.Unknown()]),
  },
  { title: 'DescribeInstanceAttributeRequest' },
)

export const DescribeInstanceCreditSpecificationsMaxResultsSchema = t.Integer({
  minimum: 5,
  maximum: 1000,
})

export const DescribeInstanceCreditSpecificationsRequestSchema = t.Object(
  {
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    Filters: t.Optional(t.Intersect([FilterListSchema, t.Unknown()])),
    InstanceIds: t.Optional(t.Intersect([InstanceIdStringListSchema, t.Unknown()])),
    MaxResults: t.Optional(
      t.Intersect([DescribeInstanceCreditSpecificationsMaxResultsSchema, t.Unknown()]),
    ),
    NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { title: 'DescribeInstanceCreditSpecificationsRequest' },
)

export const DescribeInstanceEventNotificationAttributesRequestSchema = t.Object(
  { DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])) },
  { title: 'DescribeInstanceEventNotificationAttributesRequest' },
)

export const InstanceEventWindowIdSetSchema = t.Array(
  t.Intersect([InstanceEventWindowIdSchema, t.Unknown()]),
)

export const ResultRangeSchema = t.Integer({ minimum: 20, maximum: 500 })

export const DescribeInstanceEventWindowsRequestSchema = t.Object(
  {
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    InstanceEventWindowIds: t.Optional(t.Intersect([InstanceEventWindowIdSetSchema, t.Unknown()])),
    Filters: t.Optional(t.Intersect([FilterListSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([ResultRangeSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  {
    title: 'DescribeInstanceEventWindowsRequest',
    description: '<para>Describe instance event windows by InstanceEventWindow.</para>',
  },
)

export const DescribeInstanceStatusRequestSchema = t.Object(
  {
    Filters: t.Optional(t.Intersect([FilterListSchema, t.Unknown()])),
    InstanceIds: t.Optional(t.Intersect([InstanceIdStringListSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    IncludeAllInstances: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  { title: 'DescribeInstanceStatusRequest' },
)

export const DescribeInstanceTypeOfferingsRequestSchema = t.Object(
  {
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    LocationType: t.Optional(t.Intersect([LocationTypeSchema, t.Unknown()])),
    Filters: t.Optional(t.Intersect([FilterListSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([DITOMaxResultsSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
  },
  { title: 'DescribeInstanceTypeOfferingsRequest' },
)

export const RequestInstanceTypeListSchema = t.Array(InstanceTypeSchema, {
  minItems: 0,
  maxItems: 100,
})

export const DescribeInstanceTypesRequestSchema = t.Object(
  {
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    InstanceTypes: t.Optional(t.Intersect([RequestInstanceTypeListSchema, t.Unknown()])),
    Filters: t.Optional(t.Intersect([FilterListSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([DITMaxResultsSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
  },
  { title: 'DescribeInstanceTypesRequest' },
)

export const DescribeInstancesRequestSchema = t.Object(
  {
    Filters: t.Optional(t.Intersect([FilterListSchema, t.Unknown()])),
    InstanceIds: t.Optional(t.Intersect([InstanceIdStringListSchema, t.Unknown()])),
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { title: 'DescribeInstancesRequest' },
)

export const DescribeInternetGatewaysMaxResultsSchema = t.Integer({ minimum: 5, maximum: 1000 })

export const InternetGatewayIdListSchema = t.Array(
  t.Intersect([InternetGatewayIdSchema, t.Unknown()]),
)

export const DescribeInternetGatewaysRequestSchema = t.Object(
  {
    Filters: t.Optional(t.Intersect([FilterListSchema, t.Unknown()])),
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    InternetGatewayIds: t.Optional(t.Intersect([InternetGatewayIdListSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([DescribeInternetGatewaysMaxResultsSchema, t.Unknown()])),
  },
  { title: 'DescribeInternetGatewaysRequest' },
)

export const IpamMaxResultsSchema = t.Integer({ minimum: 5, maximum: 1000 })

export const DescribeIpamPoolsRequestSchema = t.Object(
  {
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    Filters: t.Optional(t.Intersect([FilterListSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([IpamMaxResultsSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
    IpamPoolIds: t.Optional(t.Intersect([ValueStringListSchema, t.Unknown()])),
  },
  { title: 'DescribeIpamPoolsRequest' },
)

export const DescribeIpamResourceDiscoveriesRequestSchema = t.Object(
  {
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    IpamResourceDiscoveryIds: t.Optional(t.Intersect([ValueStringListSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([IpamMaxResultsSchema, t.Unknown()])),
    Filters: t.Optional(t.Intersect([FilterListSchema, t.Unknown()])),
  },
  { title: 'DescribeIpamResourceDiscoveriesRequest' },
)

export const DescribeIpamResourceDiscoveryAssociationsRequestSchema = t.Object(
  {
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    IpamResourceDiscoveryAssociationIds: t.Optional(
      t.Intersect([ValueStringListSchema, t.Unknown()]),
    ),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([IpamMaxResultsSchema, t.Unknown()])),
    Filters: t.Optional(t.Intersect([FilterListSchema, t.Unknown()])),
  },
  { title: 'DescribeIpamResourceDiscoveryAssociationsRequest' },
)

export const DescribeIpamScopesRequestSchema = t.Object(
  {
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    Filters: t.Optional(t.Intersect([FilterListSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([IpamMaxResultsSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
    IpamScopeIds: t.Optional(t.Intersect([ValueStringListSchema, t.Unknown()])),
  },
  { title: 'DescribeIpamScopesRequest' },
)

export const DescribeIpamsRequestSchema = t.Object(
  {
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    Filters: t.Optional(t.Intersect([FilterListSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([IpamMaxResultsSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
    IpamIds: t.Optional(t.Intersect([ValueStringListSchema, t.Unknown()])),
  },
  { title: 'DescribeIpamsRequest' },
)

export const Ipv6PoolIdListSchema = t.Array(t.Intersect([Ipv6PoolEc2IdSchema, t.Unknown()]))

export const Ipv6PoolMaxResultsSchema = t.Integer({ minimum: 1, maximum: 1000 })

export const DescribeIpv6PoolsRequestSchema = t.Object(
  {
    PoolIds: t.Optional(t.Intersect([Ipv6PoolIdListSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([Ipv6PoolMaxResultsSchema, t.Unknown()])),
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    Filters: t.Optional(t.Intersect([FilterListSchema, t.Unknown()])),
  },
  { title: 'DescribeIpv6PoolsRequest' },
)

export const KeyNameStringListSchema = t.Array(t.Intersect([KeyPairNameSchema, t.Unknown()]))

export const KeyPairIdStringListSchema = t.Array(t.Intersect([KeyPairIdSchema, t.Unknown()]))

export const DescribeKeyPairsRequestSchema = t.Object(
  {
    Filters: t.Optional(t.Intersect([FilterListSchema, t.Unknown()])),
    KeyNames: t.Optional(t.Intersect([KeyNameStringListSchema, t.Unknown()])),
    KeyPairIds: t.Optional(t.Intersect([KeyPairIdStringListSchema, t.Unknown()])),
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    IncludePublicKey: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  { title: 'DescribeKeyPairsRequest' },
)

export const DescribeLaunchTemplateVersionsRequestSchema = t.Object(
  {
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    LaunchTemplateId: t.Optional(t.Intersect([LaunchTemplateIdSchema, t.Unknown()])),
    LaunchTemplateName: t.Optional(t.Intersect([LaunchTemplateNameSchema, t.Unknown()])),
    Versions: t.Optional(t.Intersect([VersionStringListSchema, t.Unknown()])),
    MinVersion: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    MaxVersion: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    Filters: t.Optional(t.Intersect([FilterListSchema, t.Unknown()])),
    ResolveAlias: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  { title: 'DescribeLaunchTemplateVersionsRequest' },
)

export const DescribeLaunchTemplatesMaxResultsSchema = t.Integer({ minimum: 1, maximum: 200 })

export const LaunchTemplateIdStringListSchema = t.Array(
  t.Intersect([LaunchTemplateIdSchema, t.Unknown()]),
)

export const LaunchTemplateNameStringListSchema = t.Array(
  t.Intersect([LaunchTemplateNameSchema, t.Unknown()]),
)

export const DescribeLaunchTemplatesRequestSchema = t.Object(
  {
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    LaunchTemplateIds: t.Optional(t.Intersect([LaunchTemplateIdStringListSchema, t.Unknown()])),
    LaunchTemplateNames: t.Optional(t.Intersect([LaunchTemplateNameStringListSchema, t.Unknown()])),
    Filters: t.Optional(t.Intersect([FilterListSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([DescribeLaunchTemplatesMaxResultsSchema, t.Unknown()])),
  },
  { title: 'DescribeLaunchTemplatesRequest' },
)

export const LocalGatewayRouteTableVirtualInterfaceGroupAssociationIdSetSchema = t.Array(
  t.Intersect([LocalGatewayRouteTableVirtualInterfaceGroupAssociationIdSchema, t.Unknown()]),
)

export const LocalGatewayMaxResultsSchema = t.Integer({ minimum: 5, maximum: 1000 })

export const DescribeLocalGatewayRouteTableVirtualInterfaceGroupAssociationsRequestSchema =
  t.Object(
    {
      LocalGatewayRouteTableVirtualInterfaceGroupAssociationIds: t.Optional(
        t.Intersect([
          LocalGatewayRouteTableVirtualInterfaceGroupAssociationIdSetSchema,
          t.Unknown(),
        ]),
      ),
      Filters: t.Optional(t.Intersect([FilterListSchema, t.Unknown()])),
      MaxResults: t.Optional(t.Intersect([LocalGatewayMaxResultsSchema, t.Unknown()])),
      NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
      DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    },
    { title: 'DescribeLocalGatewayRouteTableVirtualInterfaceGroupAssociationsRequest' },
  )

export const LocalGatewayRouteTableVpcAssociationIdSetSchema = t.Array(
  t.Intersect([LocalGatewayRouteTableVpcAssociationIdSchema, t.Unknown()]),
)

export const DescribeLocalGatewayRouteTableVpcAssociationsRequestSchema = t.Object(
  {
    LocalGatewayRouteTableVpcAssociationIds: t.Optional(
      t.Intersect([LocalGatewayRouteTableVpcAssociationIdSetSchema, t.Unknown()]),
    ),
    Filters: t.Optional(t.Intersect([FilterListSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([LocalGatewayMaxResultsSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  { title: 'DescribeLocalGatewayRouteTableVpcAssociationsRequest' },
)

export const LocalGatewayRouteTableIdSetSchema = t.Array(
  t.Intersect([LocalGatewayRoutetableIdSchema, t.Unknown()]),
)

export const DescribeLocalGatewayRouteTablesRequestSchema = t.Object(
  {
    LocalGatewayRouteTableIds: t.Optional(
      t.Intersect([LocalGatewayRouteTableIdSetSchema, t.Unknown()]),
    ),
    Filters: t.Optional(t.Intersect([FilterListSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([LocalGatewayMaxResultsSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  { title: 'DescribeLocalGatewayRouteTablesRequest' },
)

export const LocalGatewayVirtualInterfaceGroupIdSetSchema = t.Array(
  t.Intersect([LocalGatewayVirtualInterfaceGroupIdSchema, t.Unknown()]),
)

export const DescribeLocalGatewayVirtualInterfaceGroupsRequestSchema = t.Object(
  {
    LocalGatewayVirtualInterfaceGroupIds: t.Optional(
      t.Intersect([LocalGatewayVirtualInterfaceGroupIdSetSchema, t.Unknown()]),
    ),
    Filters: t.Optional(t.Intersect([FilterListSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([LocalGatewayMaxResultsSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  { title: 'DescribeLocalGatewayVirtualInterfaceGroupsRequest' },
)

export const DescribeLocalGatewayVirtualInterfacesRequestSchema = t.Object(
  {
    LocalGatewayVirtualInterfaceIds: t.Optional(
      t.Intersect([LocalGatewayVirtualInterfaceIdSetSchema, t.Unknown()]),
    ),
    Filters: t.Optional(t.Intersect([FilterListSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([LocalGatewayMaxResultsSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  { title: 'DescribeLocalGatewayVirtualInterfacesRequest' },
)

export const LocalGatewayIdSetSchema = t.Array(t.Intersect([LocalGatewayIdSchema, t.Unknown()]))

export const DescribeLocalGatewaysRequestSchema = t.Object(
  {
    LocalGatewayIds: t.Optional(t.Intersect([LocalGatewayIdSetSchema, t.Unknown()])),
    Filters: t.Optional(t.Intersect([FilterListSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([LocalGatewayMaxResultsSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  { title: 'DescribeLocalGatewaysRequest' },
)

export const PrefixListMaxResultsSchema = t.Integer({ minimum: 1, maximum: 100 })

export const DescribeManagedPrefixListsRequestSchema = t.Object(
  {
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    Filters: t.Optional(t.Intersect([FilterListSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([PrefixListMaxResultsSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
    PrefixListIds: t.Optional(t.Intersect([ValueStringListSchema, t.Unknown()])),
  },
  { title: 'DescribeManagedPrefixListsRequest' },
)

export const DescribeMovingAddressesMaxResultsSchema = t.Integer({ minimum: 5, maximum: 1000 })

export const DescribeMovingAddressesRequestSchema = t.Object(
  {
    Filters: t.Optional(t.Intersect([FilterListSchema, t.Unknown()])),
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([DescribeMovingAddressesMaxResultsSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    PublicIps: t.Optional(t.Intersect([ValueStringListSchema, t.Unknown()])),
  },
  { title: 'DescribeMovingAddressesRequest' },
)

export const DescribeNatGatewaysMaxResultsSchema = t.Integer({ minimum: 5, maximum: 1000 })

export const NatGatewayIdStringListSchema = t.Array(t.Intersect([NatGatewayIdSchema, t.Unknown()]))

export const DescribeNatGatewaysRequestSchema = t.Object(
  {
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    Filter: t.Optional(t.Intersect([FilterListSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([DescribeNatGatewaysMaxResultsSchema, t.Unknown()])),
    NatGatewayIds: t.Optional(t.Intersect([NatGatewayIdStringListSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { title: 'DescribeNatGatewaysRequest' },
)

export const DescribeNetworkAclsMaxResultsSchema = t.Integer({ minimum: 5, maximum: 1000 })

export const NetworkAclIdStringListSchema = t.Array(t.Intersect([NetworkAclIdSchema, t.Unknown()]))

export const DescribeNetworkAclsRequestSchema = t.Object(
  {
    Filters: t.Optional(t.Intersect([FilterListSchema, t.Unknown()])),
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    NetworkAclIds: t.Optional(t.Intersect([NetworkAclIdStringListSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([DescribeNetworkAclsMaxResultsSchema, t.Unknown()])),
  },
  { title: 'DescribeNetworkAclsRequest' },
)

export const NetworkInsightsAccessScopeAnalysisIdListSchema = t.Array(
  t.Intersect([NetworkInsightsAccessScopeAnalysisIdSchema, t.Unknown()]),
)

export const NetworkInsightsMaxResultsSchema = t.Integer({ minimum: 1, maximum: 100 })

export const DescribeNetworkInsightsAccessScopeAnalysesRequestSchema = t.Object(
  {
    NetworkInsightsAccessScopeAnalysisIds: t.Optional(
      t.Intersect([NetworkInsightsAccessScopeAnalysisIdListSchema, t.Unknown()]),
    ),
    NetworkInsightsAccessScopeId: t.Optional(
      t.Intersect([NetworkInsightsAccessScopeIdSchema, t.Unknown()]),
    ),
    AnalysisStartTimeBegin: t.Optional(t.Intersect([MillisecondDateTimeSchema, t.Unknown()])),
    AnalysisStartTimeEnd: t.Optional(t.Intersect([MillisecondDateTimeSchema, t.Unknown()])),
    Filters: t.Optional(t.Intersect([FilterListSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([NetworkInsightsMaxResultsSchema, t.Unknown()])),
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
  },
  { title: 'DescribeNetworkInsightsAccessScopeAnalysesRequest' },
)

export const NetworkInsightsAccessScopeIdListSchema = t.Array(
  t.Intersect([NetworkInsightsAccessScopeIdSchema, t.Unknown()]),
)

export const DescribeNetworkInsightsAccessScopesRequestSchema = t.Object(
  {
    NetworkInsightsAccessScopeIds: t.Optional(
      t.Intersect([NetworkInsightsAccessScopeIdListSchema, t.Unknown()]),
    ),
    Filters: t.Optional(t.Intersect([FilterListSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([NetworkInsightsMaxResultsSchema, t.Unknown()])),
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
  },
  { title: 'DescribeNetworkInsightsAccessScopesRequest' },
)

export const NetworkInsightsAnalysisIdListSchema = t.Array(
  t.Intersect([NetworkInsightsAnalysisIdSchema, t.Unknown()]),
)

export const DescribeNetworkInsightsAnalysesRequestSchema = t.Object(
  {
    NetworkInsightsAnalysisIds: t.Optional(
      t.Intersect([NetworkInsightsAnalysisIdListSchema, t.Unknown()]),
    ),
    NetworkInsightsPathId: t.Optional(t.Intersect([NetworkInsightsPathIdSchema, t.Unknown()])),
    AnalysisStartTime: t.Optional(t.Intersect([MillisecondDateTimeSchema, t.Unknown()])),
    AnalysisEndTime: t.Optional(t.Intersect([MillisecondDateTimeSchema, t.Unknown()])),
    Filters: t.Optional(t.Intersect([FilterListSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([NetworkInsightsMaxResultsSchema, t.Unknown()])),
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
  },
  { title: 'DescribeNetworkInsightsAnalysesRequest' },
)

export const NetworkInsightsPathIdListSchema = t.Array(
  t.Intersect([NetworkInsightsPathIdSchema, t.Unknown()]),
)

export const DescribeNetworkInsightsPathsRequestSchema = t.Object(
  {
    NetworkInsightsPathIds: t.Optional(t.Intersect([NetworkInsightsPathIdListSchema, t.Unknown()])),
    Filters: t.Optional(t.Intersect([FilterListSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([NetworkInsightsMaxResultsSchema, t.Unknown()])),
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
  },
  { title: 'DescribeNetworkInsightsPathsRequest' },
)

export const NetworkInterfaceAttributeSchema = t.UnionEnum(
  ['description', 'groupSet', 'sourceDestCheck', 'attachment'],
  { default: undefined },
)

export const DescribeNetworkInterfaceAttributeRequestSchema = t.Object(
  {
    Attribute: t.Optional(t.Intersect([NetworkInterfaceAttributeSchema, t.Unknown()])),
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    NetworkInterfaceId: t.Intersect([NetworkInterfaceIdSchema, t.Unknown()]),
  },
  {
    title: 'DescribeNetworkInterfaceAttributeRequest',
    description: 'Contains the parameters for DescribeNetworkInterfaceAttribute.',
  },
)

export const DescribeNetworkInterfacePermissionsMaxResultsSchema = t.Integer({
  minimum: 5,
  maximum: 255,
})

export const NetworkInterfacePermissionIdListSchema = t.Array(NetworkInterfacePermissionIdSchema)

export const DescribeNetworkInterfacePermissionsRequestSchema = t.Object(
  {
    NetworkInterfacePermissionIds: t.Optional(
      t.Intersect([NetworkInterfacePermissionIdListSchema, t.Unknown()]),
    ),
    Filters: t.Optional(t.Intersect([FilterListSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    MaxResults: t.Optional(
      t.Intersect([DescribeNetworkInterfacePermissionsMaxResultsSchema, t.Unknown()]),
    ),
  },
  {
    title: 'DescribeNetworkInterfacePermissionsRequest',
    description: 'Contains the parameters for DescribeNetworkInterfacePermissions.',
  },
)

export const DescribeNetworkInterfacesMaxResultsSchema = t.Integer({ minimum: 5, maximum: 1000 })

export const NetworkInterfaceIdListSchema = t.Array(
  t.Intersect([NetworkInterfaceIdSchema, t.Unknown()]),
)

export const DescribeNetworkInterfacesRequestSchema = t.Object(
  {
    Filters: t.Optional(t.Intersect([FilterListSchema, t.Unknown()])),
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    NetworkInterfaceIds: t.Optional(t.Intersect([NetworkInterfaceIdListSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([DescribeNetworkInterfacesMaxResultsSchema, t.Unknown()])),
  },
  {
    title: 'DescribeNetworkInterfacesRequest',
    description: 'Contains the parameters for DescribeNetworkInterfaces.',
  },
)

export const PlacementGroupStringListSchema = t.Array(PlacementGroupNameSchema)

export const PlacementGroupIdStringListSchema = t.Array(
  t.Intersect([PlacementGroupIdSchema, t.Unknown()]),
)

export const DescribePlacementGroupsRequestSchema = t.Object(
  {
    Filters: t.Optional(t.Intersect([FilterListSchema, t.Unknown()])),
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    GroupNames: t.Optional(t.Intersect([PlacementGroupStringListSchema, t.Unknown()])),
    GroupIds: t.Optional(t.Intersect([PlacementGroupIdStringListSchema, t.Unknown()])),
  },
  { title: 'DescribePlacementGroupsRequest' },
)

export const PrefixListResourceIdStringListSchema = t.Array(
  t.Intersect([PrefixListResourceIdSchema, t.Unknown()]),
)

export const DescribePrefixListsRequestSchema = t.Object(
  {
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    Filters: t.Optional(t.Intersect([FilterListSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    PrefixListIds: t.Optional(t.Intersect([PrefixListResourceIdStringListSchema, t.Unknown()])),
  },
  { title: 'DescribePrefixListsRequest' },
)

export const DescribePrincipalIdFormatMaxResultsSchema = t.Integer({ minimum: 1, maximum: 1000 })

export const ResourceListSchema = t.Array(t.Intersect([StringSchema, t.Unknown()]))

export const DescribePrincipalIdFormatRequestSchema = t.Object(
  {
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    Resources: t.Optional(t.Intersect([ResourceListSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([DescribePrincipalIdFormatMaxResultsSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { title: 'DescribePrincipalIdFormatRequest' },
)

export const PublicIpv4PoolIdStringListSchema = t.Array(
  t.Intersect([Ipv4PoolEc2IdSchema, t.Unknown()]),
)

export const PoolMaxResultsSchema = t.Integer({ minimum: 1, maximum: 10 })

export const DescribePublicIpv4PoolsRequestSchema = t.Object(
  {
    PoolIds: t.Optional(t.Intersect([PublicIpv4PoolIdStringListSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([PoolMaxResultsSchema, t.Unknown()])),
    Filters: t.Optional(t.Intersect([FilterListSchema, t.Unknown()])),
  },
  { title: 'DescribePublicIpv4PoolsRequest' },
)

export const RegionNameStringListSchema = t.Array(t.Intersect([StringSchema, t.Unknown()]))

export const DescribeRegionsRequestSchema = t.Object(
  {
    Filters: t.Optional(t.Intersect([FilterListSchema, t.Unknown()])),
    RegionNames: t.Optional(t.Intersect([RegionNameStringListSchema, t.Unknown()])),
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    AllRegions: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  { title: 'DescribeRegionsRequest' },
)

export const DescribeReplaceRootVolumeTasksMaxResultsSchema = t.Integer({ minimum: 1, maximum: 50 })

export const ReplaceRootVolumeTaskIdsSchema = t.Array(
  t.Intersect([ReplaceRootVolumeTaskIdSchema, t.Unknown()]),
)

export const DescribeReplaceRootVolumeTasksRequestSchema = t.Object(
  {
    ReplaceRootVolumeTaskIds: t.Optional(
      t.Intersect([ReplaceRootVolumeTaskIdsSchema, t.Unknown()]),
    ),
    Filters: t.Optional(t.Intersect([FilterListSchema, t.Unknown()])),
    MaxResults: t.Optional(
      t.Intersect([DescribeReplaceRootVolumeTasksMaxResultsSchema, t.Unknown()]),
    ),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  { title: 'DescribeReplaceRootVolumeTasksRequest' },
)

export const DescribeReservedInstancesListingsRequestSchema = t.Object(
  {
    Filters: t.Optional(t.Intersect([FilterListSchema, t.Unknown()])),
    ReservedInstancesId: t.Optional(t.Intersect([ReservationIdSchema, t.Unknown()])),
    ReservedInstancesListingId: t.Optional(
      t.Intersect([ReservedInstancesListingIdSchema, t.Unknown()]),
    ),
  },
  {
    title: 'DescribeReservedInstancesListingsRequest',
    description: 'Contains the parameters for DescribeReservedInstancesListings.',
  },
)

export const ReservedInstancesModificationIdStringListSchema = t.Array(
  t.Intersect([ReservedInstancesModificationIdSchema, t.Unknown()]),
)

export const DescribeReservedInstancesModificationsRequestSchema = t.Object(
  {
    Filters: t.Optional(t.Intersect([FilterListSchema, t.Unknown()])),
    ReservedInstancesModificationIds: t.Optional(
      t.Intersect([ReservedInstancesModificationIdStringListSchema, t.Unknown()]),
    ),
    NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  {
    title: 'DescribeReservedInstancesModificationsRequest',
    description: 'Contains the parameters for DescribeReservedInstancesModifications.',
  },
)

export const ReservedInstancesOfferingIdStringListSchema = t.Array(
  ReservedInstancesOfferingIdSchema,
)

export const DescribeReservedInstancesOfferingsRequestSchema = t.Object(
  {
    AvailabilityZone: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Filters: t.Optional(t.Intersect([FilterListSchema, t.Unknown()])),
    IncludeMarketplace: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    InstanceType: t.Optional(t.Intersect([InstanceTypeSchema, t.Unknown()])),
    MaxDuration: t.Optional(t.Intersect([LongSchema, t.Unknown()])),
    MaxInstanceCount: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    MinDuration: t.Optional(t.Intersect([LongSchema, t.Unknown()])),
    OfferingClass: t.Optional(t.Intersect([OfferingClassTypeSchema, t.Unknown()])),
    ProductDescription: t.Optional(t.Intersect([RIProductDescriptionSchema, t.Unknown()])),
    ReservedInstancesOfferingIds: t.Optional(
      t.Intersect([ReservedInstancesOfferingIdStringListSchema, t.Unknown()]),
    ),
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    InstanceTenancy: t.Optional(t.Intersect([TenancySchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    OfferingType: t.Optional(t.Intersect([OfferingTypeValuesSchema, t.Unknown()])),
  },
  {
    title: 'DescribeReservedInstancesOfferingsRequest',
    description: 'Contains the parameters for DescribeReservedInstancesOfferings.',
  },
)

export const ReservedInstancesIdStringListSchema = t.Array(
  t.Intersect([ReservationIdSchema, t.Unknown()]),
)

export const DescribeReservedInstancesRequestSchema = t.Object(
  {
    Filters: t.Optional(t.Intersect([FilterListSchema, t.Unknown()])),
    OfferingClass: t.Optional(t.Intersect([OfferingClassTypeSchema, t.Unknown()])),
    ReservedInstancesIds: t.Optional(
      t.Intersect([ReservedInstancesIdStringListSchema, t.Unknown()]),
    ),
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    OfferingType: t.Optional(t.Intersect([OfferingTypeValuesSchema, t.Unknown()])),
  },
  {
    title: 'DescribeReservedInstancesRequest',
    description: 'Contains the parameters for DescribeReservedInstances.',
  },
)

export const DescribeRouteTablesMaxResultsSchema = t.Integer({ minimum: 5, maximum: 100 })

export const RouteTableIdStringListSchema = t.Array(t.Intersect([RouteTableIdSchema, t.Unknown()]))

export const DescribeRouteTablesRequestSchema = t.Object(
  {
    Filters: t.Optional(t.Intersect([FilterListSchema, t.Unknown()])),
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    RouteTableIds: t.Optional(t.Intersect([RouteTableIdStringListSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([DescribeRouteTablesMaxResultsSchema, t.Unknown()])),
  },
  { title: 'DescribeRouteTablesRequest' },
)

export const DescribeScheduledInstanceAvailabilityMaxResultsSchema = t.Integer({
  minimum: 5,
  maximum: 300,
})

export const SlotDateTimeRangeRequestSchema = t.Object(
  {
    EarliestTime: t.Intersect([DateTimeSchema, t.Unknown()]),
    LatestTime: t.Intersect([DateTimeSchema, t.Unknown()]),
  },
  {
    description:
      'Describes the time period for a Scheduled Instance to start its first schedule. The time period must span less than one day.',
  },
)

export const ScheduledInstanceRecurrenceRequestSchema = t.Object(
  {
    Frequency: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Interval: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    OccurrenceDays: t.Optional(t.Intersect([OccurrenceDayRequestSetSchema, t.Unknown()])),
    OccurrenceRelativeToEnd: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    OccurrenceUnit: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'Describes the recurring schedule for a Scheduled Instance.' },
)

export const DescribeScheduledInstanceAvailabilityRequestSchema = t.Object(
  {
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    Filters: t.Optional(t.Intersect([FilterListSchema, t.Unknown()])),
    FirstSlotStartTimeRange: t.Intersect([SlotDateTimeRangeRequestSchema, t.Unknown()]),
    MaxResults: t.Optional(
      t.Intersect([DescribeScheduledInstanceAvailabilityMaxResultsSchema, t.Unknown()]),
    ),
    MaxSlotDurationInHours: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    MinSlotDurationInHours: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Recurrence: t.Intersect([ScheduledInstanceRecurrenceRequestSchema, t.Unknown()]),
  },
  {
    title: 'DescribeScheduledInstanceAvailabilityRequest',
    description: 'Contains the parameters for DescribeScheduledInstanceAvailability.',
  },
)

export const ScheduledInstanceIdRequestSetSchema = t.Array(
  t.Intersect([ScheduledInstanceIdSchema, t.Unknown()]),
)

export const SlotStartTimeRangeRequestSchema = t.Object(
  {
    EarliestTime: t.Optional(t.Intersect([DateTimeSchema, t.Unknown()])),
    LatestTime: t.Optional(t.Intersect([DateTimeSchema, t.Unknown()])),
  },
  {
    description: 'Describes the time period for a Scheduled Instance to start its first schedule.',
  },
)

export const DescribeScheduledInstancesRequestSchema = t.Object(
  {
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    Filters: t.Optional(t.Intersect([FilterListSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ScheduledInstanceIds: t.Optional(
      t.Intersect([ScheduledInstanceIdRequestSetSchema, t.Unknown()]),
    ),
    SlotStartTimeRange: t.Optional(t.Intersect([SlotStartTimeRangeRequestSchema, t.Unknown()])),
  },
  {
    title: 'DescribeScheduledInstancesRequest',
    description: 'Contains the parameters for DescribeScheduledInstances.',
  },
)

export const GroupIdsSchema = t.Array(t.Intersect([SecurityGroupIdSchema, t.Unknown()]))

export const DescribeSecurityGroupReferencesRequestSchema = t.Object(
  {
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    GroupId: t.Intersect([GroupIdsSchema, t.Unknown()]),
  },
  { title: 'DescribeSecurityGroupReferencesRequest' },
)

export const DescribeSecurityGroupRulesMaxResultsSchema = t.Integer({ minimum: 5, maximum: 1000 })

export const SecurityGroupRuleIdListSchema = t.Array(t.Intersect([StringSchema, t.Unknown()]))

export const DescribeSecurityGroupRulesRequestSchema = t.Object(
  {
    Filters: t.Optional(t.Intersect([FilterListSchema, t.Unknown()])),
    SecurityGroupRuleIds: t.Optional(t.Intersect([SecurityGroupRuleIdListSchema, t.Unknown()])),
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([DescribeSecurityGroupRulesMaxResultsSchema, t.Unknown()])),
  },
  { title: 'DescribeSecurityGroupRulesRequest' },
)

export const DescribeSecurityGroupsMaxResultsSchema = t.Integer({ minimum: 5, maximum: 1000 })

export const GroupNameStringListSchema = t.Array(
  t.Intersect([SecurityGroupNameSchema, t.Unknown()]),
)

export const DescribeSecurityGroupsRequestSchema = t.Object(
  {
    Filters: t.Optional(t.Intersect([FilterListSchema, t.Unknown()])),
    GroupIds: t.Optional(t.Intersect([GroupIdStringListSchema, t.Unknown()])),
    GroupNames: t.Optional(t.Intersect([GroupNameStringListSchema, t.Unknown()])),
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([DescribeSecurityGroupsMaxResultsSchema, t.Unknown()])),
  },
  { title: 'DescribeSecurityGroupsRequest' },
)

export const SnapshotAttributeNameSchema = t.UnionEnum(['productCodes', 'createVolumePermission'], {
  default: undefined,
})

export const DescribeSnapshotAttributeRequestSchema = t.Object(
  {
    Attribute: t.Intersect([SnapshotAttributeNameSchema, t.Unknown()]),
    SnapshotId: t.Intersect([SnapshotIdSchema, t.Unknown()]),
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  { title: 'DescribeSnapshotAttributeRequest' },
)

export const DescribeSnapshotTierStatusMaxResultsSchema = t.Integer({ maximum: 9007199254740991 })

export const DescribeSnapshotTierStatusRequestSchema = t.Object(
  {
    Filters: t.Optional(t.Intersect([FilterListSchema, t.Unknown()])),
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([DescribeSnapshotTierStatusMaxResultsSchema, t.Unknown()])),
  },
  { title: 'DescribeSnapshotTierStatusRequest' },
)

export const RestorableByStringListSchema = t.Array(StringSchema)

export const SnapshotIdStringListSchema = t.Array(t.Intersect([SnapshotIdSchema, t.Unknown()]))

export const DescribeSnapshotsRequestSchema = t.Object(
  {
    Filters: t.Optional(t.Intersect([FilterListSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    OwnerIds: t.Optional(t.Intersect([OwnerStringListSchema, t.Unknown()])),
    RestorableByUserIds: t.Optional(t.Intersect([RestorableByStringListSchema, t.Unknown()])),
    SnapshotIds: t.Optional(t.Intersect([SnapshotIdStringListSchema, t.Unknown()])),
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  { title: 'DescribeSnapshotsRequest' },
)

export const DescribeSpotDatafeedSubscriptionRequestSchema = t.Object(
  { DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])) },
  {
    title: 'DescribeSpotDatafeedSubscriptionRequest',
    description: 'Contains the parameters for DescribeSpotDatafeedSubscription.',
  },
)

export const DescribeSpotFleetInstancesMaxResultsSchema = t.Integer({ minimum: 1, maximum: 1000 })

export const DescribeSpotFleetInstancesRequestSchema = t.Object(
  {
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([DescribeSpotFleetInstancesMaxResultsSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    SpotFleetRequestId: t.Intersect([SpotFleetRequestIdSchema, t.Unknown()]),
  },
  {
    title: 'DescribeSpotFleetInstancesRequest',
    description: 'Contains the parameters for DescribeSpotFleetInstances.',
  },
)

export const DescribeSpotFleetRequestHistoryMaxResultsSchema = t.Integer({
  minimum: 1,
  maximum: 1000,
})

export const DescribeSpotFleetRequestHistoryRequestSchema = t.Object(
  {
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    EventType: t.Optional(t.Intersect([EventTypeSchema, t.Unknown()])),
    MaxResults: t.Optional(
      t.Intersect([DescribeSpotFleetRequestHistoryMaxResultsSchema, t.Unknown()]),
    ),
    NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    SpotFleetRequestId: t.Intersect([SpotFleetRequestIdSchema, t.Unknown()]),
    StartTime: t.Intersect([DateTimeSchema, t.Unknown()]),
  },
  {
    title: 'DescribeSpotFleetRequestHistoryRequest',
    description: 'Contains the parameters for DescribeSpotFleetRequestHistory.',
  },
)

export const DescribeSpotFleetRequestsRequestSchema = t.Object(
  {
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    SpotFleetRequestIds: t.Optional(t.Intersect([SpotFleetRequestIdListSchema, t.Unknown()])),
  },
  {
    title: 'DescribeSpotFleetRequestsRequest',
    description: 'Contains the parameters for DescribeSpotFleetRequests.',
  },
)

export const DescribeSpotInstanceRequestsRequestSchema = t.Object(
  {
    Filters: t.Optional(t.Intersect([FilterListSchema, t.Unknown()])),
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    SpotInstanceRequestIds: t.Optional(t.Intersect([SpotInstanceRequestIdListSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
  },
  {
    title: 'DescribeSpotInstanceRequestsRequest',
    description: 'Contains the parameters for DescribeSpotInstanceRequests.',
  },
)

export const InstanceTypeListSchema = t.Array(InstanceTypeSchema)

export const ProductDescriptionListSchema = t.Array(StringSchema)

export const DescribeSpotPriceHistoryRequestSchema = t.Object(
  {
    Filters: t.Optional(t.Intersect([FilterListSchema, t.Unknown()])),
    AvailabilityZone: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    EndTime: t.Optional(t.Intersect([DateTimeSchema, t.Unknown()])),
    InstanceTypes: t.Optional(t.Intersect([InstanceTypeListSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ProductDescriptions: t.Optional(t.Intersect([ProductDescriptionListSchema, t.Unknown()])),
    StartTime: t.Optional(t.Intersect([DateTimeSchema, t.Unknown()])),
  },
  {
    title: 'DescribeSpotPriceHistoryRequest',
    description: 'Contains the parameters for DescribeSpotPriceHistory.',
  },
)

export const DescribeStaleSecurityGroupsMaxResultsSchema = t.Integer({ minimum: 5, maximum: 255 })

export const DescribeStaleSecurityGroupsNextTokenSchema = t.String({
  minLength: 1,
  maxLength: 1024,
})

export const DescribeStaleSecurityGroupsRequestSchema = t.Object(
  {
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([DescribeStaleSecurityGroupsMaxResultsSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([DescribeStaleSecurityGroupsNextTokenSchema, t.Unknown()])),
    VpcId: t.Intersect([VpcIdSchema, t.Unknown()]),
  },
  { title: 'DescribeStaleSecurityGroupsRequest' },
)

export const ImageIdListSchema = t.Array(t.Intersect([ImageIdSchema, t.Unknown()]))

export const DescribeStoreImageTasksRequestMaxResultsSchema = t.Integer({
  minimum: 1,
  maximum: 200,
})

export const DescribeStoreImageTasksRequestSchema = t.Object(
  {
    ImageIds: t.Optional(t.Intersect([ImageIdListSchema, t.Unknown()])),
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    Filters: t.Optional(t.Intersect([FilterListSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    MaxResults: t.Optional(
      t.Intersect([DescribeStoreImageTasksRequestMaxResultsSchema, t.Unknown()]),
    ),
  },
  { title: 'DescribeStoreImageTasksRequest' },
)

export const DescribeSubnetsMaxResultsSchema = t.Integer({ minimum: 5, maximum: 1000 })

export const SubnetIdStringListSchema = t.Array(t.Intersect([SubnetIdSchema, t.Unknown()]))

export const DescribeSubnetsRequestSchema = t.Object(
  {
    Filters: t.Optional(t.Intersect([FilterListSchema, t.Unknown()])),
    SubnetIds: t.Optional(t.Intersect([SubnetIdStringListSchema, t.Unknown()])),
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([DescribeSubnetsMaxResultsSchema, t.Unknown()])),
  },
  { title: 'DescribeSubnetsRequest' },
)

export const DescribeTagsRequestSchema = t.Object(
  {
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    Filters: t.Optional(t.Intersect([FilterListSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { title: 'DescribeTagsRequest' },
)

export const TrafficMirrorFilterIdListSchema = t.Array(
  t.Intersect([TrafficMirrorFilterIdSchema, t.Unknown()]),
)

export const TrafficMirroringMaxResultsSchema = t.Integer({ minimum: 5, maximum: 1000 })

export const DescribeTrafficMirrorFiltersRequestSchema = t.Object(
  {
    TrafficMirrorFilterIds: t.Optional(t.Intersect([TrafficMirrorFilterIdListSchema, t.Unknown()])),
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    Filters: t.Optional(t.Intersect([FilterListSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([TrafficMirroringMaxResultsSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
  },
  { title: 'DescribeTrafficMirrorFiltersRequest' },
)

export const TrafficMirrorSessionIdListSchema = t.Array(
  t.Intersect([TrafficMirrorSessionIdSchema, t.Unknown()]),
)

export const DescribeTrafficMirrorSessionsRequestSchema = t.Object(
  {
    TrafficMirrorSessionIds: t.Optional(
      t.Intersect([TrafficMirrorSessionIdListSchema, t.Unknown()]),
    ),
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    Filters: t.Optional(t.Intersect([FilterListSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([TrafficMirroringMaxResultsSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
  },
  { title: 'DescribeTrafficMirrorSessionsRequest' },
)

export const TrafficMirrorTargetIdListSchema = t.Array(
  t.Intersect([TrafficMirrorTargetIdSchema, t.Unknown()]),
)

export const DescribeTrafficMirrorTargetsRequestSchema = t.Object(
  {
    TrafficMirrorTargetIds: t.Optional(t.Intersect([TrafficMirrorTargetIdListSchema, t.Unknown()])),
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    Filters: t.Optional(t.Intersect([FilterListSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([TrafficMirroringMaxResultsSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
  },
  { title: 'DescribeTrafficMirrorTargetsRequest' },
)

export const TransitGatewayAttachmentIdStringListSchema = t.Array(TransitGatewayAttachmentIdSchema)

export const TransitGatewayMaxResultsSchema = t.Integer({ minimum: 5, maximum: 1000 })

export const DescribeTransitGatewayAttachmentsRequestSchema = t.Object(
  {
    TransitGatewayAttachmentIds: t.Optional(
      t.Intersect([TransitGatewayAttachmentIdStringListSchema, t.Unknown()]),
    ),
    Filters: t.Optional(t.Intersect([FilterListSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([TransitGatewayMaxResultsSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  { title: 'DescribeTransitGatewayAttachmentsRequest' },
)

export const TransitGatewayConnectPeerIdStringListSchema = t.Array(
  t.Intersect([TransitGatewayConnectPeerIdSchema, t.Unknown()]),
)

export const DescribeTransitGatewayConnectPeersRequestSchema = t.Object(
  {
    TransitGatewayConnectPeerIds: t.Optional(
      t.Intersect([TransitGatewayConnectPeerIdStringListSchema, t.Unknown()]),
    ),
    Filters: t.Optional(t.Intersect([FilterListSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([TransitGatewayMaxResultsSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  { title: 'DescribeTransitGatewayConnectPeersRequest' },
)

export const DescribeTransitGatewayConnectsRequestSchema = t.Object(
  {
    TransitGatewayAttachmentIds: t.Optional(
      t.Intersect([TransitGatewayAttachmentIdStringListSchema, t.Unknown()]),
    ),
    Filters: t.Optional(t.Intersect([FilterListSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([TransitGatewayMaxResultsSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  { title: 'DescribeTransitGatewayConnectsRequest' },
)

export const TransitGatewayMulticastDomainIdStringListSchema = t.Array(
  t.Intersect([TransitGatewayMulticastDomainIdSchema, t.Unknown()]),
)

export const DescribeTransitGatewayMulticastDomainsRequestSchema = t.Object(
  {
    TransitGatewayMulticastDomainIds: t.Optional(
      t.Intersect([TransitGatewayMulticastDomainIdStringListSchema, t.Unknown()]),
    ),
    Filters: t.Optional(t.Intersect([FilterListSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([TransitGatewayMaxResultsSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  { title: 'DescribeTransitGatewayMulticastDomainsRequest' },
)

export const DescribeTransitGatewayPeeringAttachmentsRequestSchema = t.Object(
  {
    TransitGatewayAttachmentIds: t.Optional(
      t.Intersect([TransitGatewayAttachmentIdStringListSchema, t.Unknown()]),
    ),
    Filters: t.Optional(t.Intersect([FilterListSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([TransitGatewayMaxResultsSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  { title: 'DescribeTransitGatewayPeeringAttachmentsRequest' },
)

export const TransitGatewayPolicyTableIdStringListSchema = t.Array(
  t.Intersect([TransitGatewayPolicyTableIdSchema, t.Unknown()]),
)

export const DescribeTransitGatewayPolicyTablesRequestSchema = t.Object(
  {
    TransitGatewayPolicyTableIds: t.Optional(
      t.Intersect([TransitGatewayPolicyTableIdStringListSchema, t.Unknown()]),
    ),
    Filters: t.Optional(t.Intersect([FilterListSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([TransitGatewayMaxResultsSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  { title: 'DescribeTransitGatewayPolicyTablesRequest' },
)

export const TransitGatewayRouteTableAnnouncementIdStringListSchema = t.Array(
  t.Intersect([TransitGatewayRouteTableAnnouncementIdSchema, t.Unknown()]),
)

export const DescribeTransitGatewayRouteTableAnnouncementsRequestSchema = t.Object(
  {
    TransitGatewayRouteTableAnnouncementIds: t.Optional(
      t.Intersect([TransitGatewayRouteTableAnnouncementIdStringListSchema, t.Unknown()]),
    ),
    Filters: t.Optional(t.Intersect([FilterListSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([TransitGatewayMaxResultsSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  { title: 'DescribeTransitGatewayRouteTableAnnouncementsRequest' },
)

export const TransitGatewayRouteTableIdStringListSchema = t.Array(
  t.Intersect([TransitGatewayRouteTableIdSchema, t.Unknown()]),
)

export const DescribeTransitGatewayRouteTablesRequestSchema = t.Object(
  {
    TransitGatewayRouteTableIds: t.Optional(
      t.Intersect([TransitGatewayRouteTableIdStringListSchema, t.Unknown()]),
    ),
    Filters: t.Optional(t.Intersect([FilterListSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([TransitGatewayMaxResultsSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  { title: 'DescribeTransitGatewayRouteTablesRequest' },
)

export const DescribeTransitGatewayVpcAttachmentsRequestSchema = t.Object(
  {
    TransitGatewayAttachmentIds: t.Optional(
      t.Intersect([TransitGatewayAttachmentIdStringListSchema, t.Unknown()]),
    ),
    Filters: t.Optional(t.Intersect([FilterListSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([TransitGatewayMaxResultsSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  { title: 'DescribeTransitGatewayVpcAttachmentsRequest' },
)

export const TransitGatewayIdStringListSchema = t.Array(
  t.Intersect([TransitGatewayIdSchema, t.Unknown()]),
)

export const DescribeTransitGatewaysRequestSchema = t.Object(
  {
    TransitGatewayIds: t.Optional(t.Intersect([TransitGatewayIdStringListSchema, t.Unknown()])),
    Filters: t.Optional(t.Intersect([FilterListSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([TransitGatewayMaxResultsSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  { title: 'DescribeTransitGatewaysRequest' },
)

export const DescribeTrunkInterfaceAssociationsMaxResultsSchema = t.Integer({
  minimum: 5,
  maximum: 255,
})

export const TrunkInterfaceAssociationIdListSchema = t.Array(
  t.Intersect([TrunkInterfaceAssociationIdSchema, t.Unknown()]),
)

export const DescribeTrunkInterfaceAssociationsRequestSchema = t.Object(
  {
    AssociationIds: t.Optional(t.Intersect([TrunkInterfaceAssociationIdListSchema, t.Unknown()])),
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    Filters: t.Optional(t.Intersect([FilterListSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    MaxResults: t.Optional(
      t.Intersect([DescribeTrunkInterfaceAssociationsMaxResultsSchema, t.Unknown()]),
    ),
  },
  { title: 'DescribeTrunkInterfaceAssociationsRequest' },
)

export const DescribeVerifiedAccessEndpointsMaxResultsSchema = t.Integer({
  minimum: 5,
  maximum: 1000,
})

export const VerifiedAccessEndpointIdListSchema = t.Array(
  t.Intersect([VerifiedAccessEndpointIdSchema, t.Unknown()]),
)

export const DescribeVerifiedAccessEndpointsRequestSchema = t.Object(
  {
    VerifiedAccessEndpointIds: t.Optional(
      t.Intersect([VerifiedAccessEndpointIdListSchema, t.Unknown()]),
    ),
    VerifiedAccessInstanceId: t.Optional(
      t.Intersect([VerifiedAccessInstanceIdSchema, t.Unknown()]),
    ),
    VerifiedAccessGroupId: t.Optional(t.Intersect([VerifiedAccessGroupIdSchema, t.Unknown()])),
    MaxResults: t.Optional(
      t.Intersect([DescribeVerifiedAccessEndpointsMaxResultsSchema, t.Unknown()]),
    ),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
    Filters: t.Optional(t.Intersect([FilterListSchema, t.Unknown()])),
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  { title: 'DescribeVerifiedAccessEndpointsRequest' },
)

export const DescribeVerifiedAccessGroupMaxResultsSchema = t.Integer({ minimum: 5, maximum: 1000 })

export const VerifiedAccessGroupIdListSchema = t.Array(
  t.Intersect([VerifiedAccessGroupIdSchema, t.Unknown()]),
)

export const DescribeVerifiedAccessGroupsRequestSchema = t.Object(
  {
    VerifiedAccessGroupIds: t.Optional(t.Intersect([VerifiedAccessGroupIdListSchema, t.Unknown()])),
    VerifiedAccessInstanceId: t.Optional(
      t.Intersect([VerifiedAccessInstanceIdSchema, t.Unknown()]),
    ),
    MaxResults: t.Optional(t.Intersect([DescribeVerifiedAccessGroupMaxResultsSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
    Filters: t.Optional(t.Intersect([FilterListSchema, t.Unknown()])),
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  { title: 'DescribeVerifiedAccessGroupsRequest' },
)

export const DescribeVerifiedAccessInstanceLoggingConfigurationsMaxResultsSchema = t.Integer({
  minimum: 1,
  maximum: 10,
})

export const VerifiedAccessInstanceIdListSchema = t.Array(
  t.Intersect([VerifiedAccessInstanceIdSchema, t.Unknown()]),
)

export const DescribeVerifiedAccessInstanceLoggingConfigurationsRequestSchema = t.Object(
  {
    VerifiedAccessInstanceIds: t.Optional(
      t.Intersect([VerifiedAccessInstanceIdListSchema, t.Unknown()]),
    ),
    MaxResults: t.Optional(
      t.Intersect([
        DescribeVerifiedAccessInstanceLoggingConfigurationsMaxResultsSchema,
        t.Unknown(),
      ]),
    ),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
    Filters: t.Optional(t.Intersect([FilterListSchema, t.Unknown()])),
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  { title: 'DescribeVerifiedAccessInstanceLoggingConfigurationsRequest' },
)

export const DescribeVerifiedAccessInstancesMaxResultsSchema = t.Integer({
  minimum: 5,
  maximum: 200,
})

export const DescribeVerifiedAccessInstancesRequestSchema = t.Object(
  {
    VerifiedAccessInstanceIds: t.Optional(
      t.Intersect([VerifiedAccessInstanceIdListSchema, t.Unknown()]),
    ),
    MaxResults: t.Optional(
      t.Intersect([DescribeVerifiedAccessInstancesMaxResultsSchema, t.Unknown()]),
    ),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
    Filters: t.Optional(t.Intersect([FilterListSchema, t.Unknown()])),
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  { title: 'DescribeVerifiedAccessInstancesRequest' },
)

export const DescribeVerifiedAccessTrustProvidersMaxResultsSchema = t.Integer({
  minimum: 5,
  maximum: 200,
})

export const VerifiedAccessTrustProviderIdListSchema = t.Array(
  t.Intersect([VerifiedAccessTrustProviderIdSchema, t.Unknown()]),
)

export const DescribeVerifiedAccessTrustProvidersRequestSchema = t.Object(
  {
    VerifiedAccessTrustProviderIds: t.Optional(
      t.Intersect([VerifiedAccessTrustProviderIdListSchema, t.Unknown()]),
    ),
    MaxResults: t.Optional(
      t.Intersect([DescribeVerifiedAccessTrustProvidersMaxResultsSchema, t.Unknown()]),
    ),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
    Filters: t.Optional(t.Intersect([FilterListSchema, t.Unknown()])),
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  { title: 'DescribeVerifiedAccessTrustProvidersRequest' },
)

export const VolumeAttributeNameSchema = t.UnionEnum(['autoEnableIO', 'productCodes'], {
  default: undefined,
})

export const DescribeVolumeAttributeRequestSchema = t.Object(
  {
    Attribute: t.Intersect([VolumeAttributeNameSchema, t.Unknown()]),
    VolumeId: t.Intersect([VolumeIdSchema, t.Unknown()]),
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  { title: 'DescribeVolumeAttributeRequest' },
)

export const DescribeVolumeStatusRequestSchema = t.Object(
  {
    Filters: t.Optional(t.Intersect([FilterListSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    VolumeIds: t.Optional(t.Intersect([VolumeIdStringListSchema, t.Unknown()])),
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  { title: 'DescribeVolumeStatusRequest' },
)

export const DescribeVolumesModificationsRequestSchema = t.Object(
  {
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    VolumeIds: t.Optional(t.Intersect([VolumeIdStringListSchema, t.Unknown()])),
    Filters: t.Optional(t.Intersect([FilterListSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
  },
  { title: 'DescribeVolumesModificationsRequest' },
)

export const DescribeVolumesRequestSchema = t.Object(
  {
    Filters: t.Optional(t.Intersect([FilterListSchema, t.Unknown()])),
    VolumeIds: t.Optional(t.Intersect([VolumeIdStringListSchema, t.Unknown()])),
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { title: 'DescribeVolumesRequest' },
)

export const VpcAttributeNameSchema = t.UnionEnum(
  ['enableDnsSupport', 'enableDnsHostnames', 'enableNetworkAddressUsageMetrics'],
  { default: undefined },
)

export const DescribeVpcAttributeRequestSchema = t.Object(
  {
    Attribute: t.Intersect([VpcAttributeNameSchema, t.Unknown()]),
    VpcId: t.Intersect([VpcIdSchema, t.Unknown()]),
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  { title: 'DescribeVpcAttributeRequest' },
)

export const DescribeVpcClassicLinkDnsSupportMaxResultsSchema = t.Integer({
  minimum: 5,
  maximum: 255,
})

export const VpcClassicLinkIdListSchema = t.Array(t.Intersect([VpcIdSchema, t.Unknown()]))

export const DescribeVpcClassicLinkDnsSupportRequestSchema = t.Object(
  {
    MaxResults: t.Optional(
      t.Intersect([DescribeVpcClassicLinkDnsSupportMaxResultsSchema, t.Unknown()]),
    ),
    NextToken: t.Optional(
      t.Intersect([DescribeVpcClassicLinkDnsSupportNextTokenSchema, t.Unknown()]),
    ),
    VpcIds: t.Optional(t.Intersect([VpcClassicLinkIdListSchema, t.Unknown()])),
  },
  { title: 'DescribeVpcClassicLinkDnsSupportRequest' },
)

export const DescribeVpcClassicLinkRequestSchema = t.Object(
  {
    Filters: t.Optional(t.Intersect([FilterListSchema, t.Unknown()])),
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    VpcIds: t.Optional(t.Intersect([VpcClassicLinkIdListSchema, t.Unknown()])),
  },
  { title: 'DescribeVpcClassicLinkRequest' },
)

export const DescribeVpcEndpointConnectionNotificationsRequestSchema = t.Object(
  {
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    ConnectionNotificationId: t.Optional(
      t.Intersect([ConnectionNotificationIdSchema, t.Unknown()]),
    ),
    Filters: t.Optional(t.Intersect([FilterListSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { title: 'DescribeVpcEndpointConnectionNotificationsRequest' },
)

export const DescribeVpcEndpointConnectionsRequestSchema = t.Object(
  {
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    Filters: t.Optional(t.Intersect([FilterListSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { title: 'DescribeVpcEndpointConnectionsRequest' },
)

export const DescribeVpcEndpointServiceConfigurationsRequestSchema = t.Object(
  {
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    ServiceIds: t.Optional(t.Intersect([VpcEndpointServiceIdListSchema, t.Unknown()])),
    Filters: t.Optional(t.Intersect([FilterListSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { title: 'DescribeVpcEndpointServiceConfigurationsRequest' },
)

export const DescribeVpcEndpointServicePermissionsRequestSchema = t.Object(
  {
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    ServiceId: t.Intersect([VpcEndpointServiceIdSchema, t.Unknown()]),
    Filters: t.Optional(t.Intersect([FilterListSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { title: 'DescribeVpcEndpointServicePermissionsRequest' },
)

export const DescribeVpcEndpointServicesRequestSchema = t.Object(
  {
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    ServiceNames: t.Optional(t.Intersect([ValueStringListSchema, t.Unknown()])),
    Filters: t.Optional(t.Intersect([FilterListSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { title: 'DescribeVpcEndpointServicesRequest' },
)

export const DescribeVpcEndpointsRequestSchema = t.Object(
  {
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    VpcEndpointIds: t.Optional(t.Intersect([VpcEndpointIdListSchema, t.Unknown()])),
    Filters: t.Optional(t.Intersect([FilterListSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { title: 'DescribeVpcEndpointsRequest' },
)

export const DescribeVpcPeeringConnectionsMaxResultsSchema = t.Integer({
  minimum: 5,
  maximum: 1000,
})

export const VpcPeeringConnectionIdListSchema = t.Array(
  t.Intersect([VpcPeeringConnectionIdSchema, t.Unknown()]),
)

export const DescribeVpcPeeringConnectionsRequestSchema = t.Object(
  {
    Filters: t.Optional(t.Intersect([FilterListSchema, t.Unknown()])),
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    VpcPeeringConnectionIds: t.Optional(
      t.Intersect([VpcPeeringConnectionIdListSchema, t.Unknown()]),
    ),
    NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    MaxResults: t.Optional(
      t.Intersect([DescribeVpcPeeringConnectionsMaxResultsSchema, t.Unknown()]),
    ),
  },
  { title: 'DescribeVpcPeeringConnectionsRequest' },
)

export const DescribeVpcsMaxResultsSchema = t.Integer({ minimum: 5, maximum: 1000 })

export const VpcIdStringListSchema = t.Array(t.Intersect([VpcIdSchema, t.Unknown()]))

export const DescribeVpcsRequestSchema = t.Object(
  {
    Filters: t.Optional(t.Intersect([FilterListSchema, t.Unknown()])),
    VpcIds: t.Optional(t.Intersect([VpcIdStringListSchema, t.Unknown()])),
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([DescribeVpcsMaxResultsSchema, t.Unknown()])),
  },
  { title: 'DescribeVpcsRequest' },
)

export const VpnConnectionIdStringListSchema = t.Array(
  t.Intersect([VpnConnectionIdSchema, t.Unknown()]),
)

export const DescribeVpnConnectionsRequestSchema = t.Object(
  {
    Filters: t.Optional(t.Intersect([FilterListSchema, t.Unknown()])),
    VpnConnectionIds: t.Optional(t.Intersect([VpnConnectionIdStringListSchema, t.Unknown()])),
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  {
    title: 'DescribeVpnConnectionsRequest',
    description: 'Contains the parameters for DescribeVpnConnections.',
  },
)

export const VpnGatewayIdStringListSchema = t.Array(t.Intersect([VpnGatewayIdSchema, t.Unknown()]))

export const DescribeVpnGatewaysRequestSchema = t.Object(
  {
    Filters: t.Optional(t.Intersect([FilterListSchema, t.Unknown()])),
    VpnGatewayIds: t.Optional(t.Intersect([VpnGatewayIdStringListSchema, t.Unknown()])),
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  {
    title: 'DescribeVpnGatewaysRequest',
    description: 'Contains the parameters for DescribeVpnGateways.',
  },
)

export const DetachClassicLinkVpcRequestSchema = t.Object(
  {
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    InstanceId: t.Intersect([InstanceIdSchema, t.Unknown()]),
    VpcId: t.Intersect([VpcIdSchema, t.Unknown()]),
  },
  { title: 'DetachClassicLinkVpcRequest' },
)

export const DetachInternetGatewayRequestSchema = t.Object(
  {
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    InternetGatewayId: t.Intersect([InternetGatewayIdSchema, t.Unknown()]),
    VpcId: t.Intersect([VpcIdSchema, t.Unknown()]),
  },
  { title: 'DetachInternetGatewayRequest' },
)

export const DetachNetworkInterfaceRequestSchema = t.Object(
  {
    AttachmentId: t.Intersect([NetworkInterfaceAttachmentIdSchema, t.Unknown()]),
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    Force: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  {
    title: 'DetachNetworkInterfaceRequest',
    description: 'Contains the parameters for DetachNetworkInterface.',
  },
)

export const DetachVerifiedAccessTrustProviderRequestSchema = t.Object(
  {
    VerifiedAccessInstanceId: t.Intersect([VerifiedAccessInstanceIdSchema, t.Unknown()]),
    VerifiedAccessTrustProviderId: t.Intersect([VerifiedAccessTrustProviderIdSchema, t.Unknown()]),
    ClientToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  { title: 'DetachVerifiedAccessTrustProviderRequest' },
)

export const InstanceIdForResolverSchema = t.String()

export const VolumeIdWithResolverSchema = t.String()

export const DetachVolumeRequestSchema = t.Object(
  {
    Device: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Force: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    InstanceId: t.Optional(t.Intersect([InstanceIdForResolverSchema, t.Unknown()])),
    VolumeId: t.Intersect([VolumeIdWithResolverSchema, t.Unknown()]),
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  { title: 'DetachVolumeRequest' },
)

export const DetachVpnGatewayRequestSchema = t.Object(
  {
    VpcId: t.Intersect([VpcIdSchema, t.Unknown()]),
    VpnGatewayId: t.Intersect([VpnGatewayIdSchema, t.Unknown()]),
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  {
    title: 'DetachVpnGatewayRequest',
    description: 'Contains the parameters for DetachVpnGateway.',
  },
)

export const DisableAddressTransferRequestSchema = t.Object(
  {
    AllocationId: t.Intersect([AllocationIdSchema, t.Unknown()]),
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  { title: 'DisableAddressTransferRequest' },
)

export const DisableAwsNetworkPerformanceMetricSubscriptionRequestSchema = t.Object(
  {
    Source: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Destination: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Metric: t.Optional(t.Intersect([MetricTypeSchema, t.Unknown()])),
    Statistic: t.Optional(t.Intersect([StatisticTypeSchema, t.Unknown()])),
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  { title: 'DisableAwsNetworkPerformanceMetricSubscriptionRequest' },
)

export const DisableEbsEncryptionByDefaultRequestSchema = t.Object(
  { DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])) },
  { title: 'DisableEbsEncryptionByDefaultRequest' },
)

export const DisableFastLaunchRequestSchema = t.Object(
  {
    ImageId: t.Intersect([ImageIdSchema, t.Unknown()]),
    Force: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  { title: 'DisableFastLaunchRequest' },
)

export const DisableFastSnapshotRestoresRequestSchema = t.Object(
  {
    AvailabilityZones: t.Intersect([AvailabilityZoneStringListSchema, t.Unknown()]),
    SourceSnapshotIds: t.Intersect([SnapshotIdStringListSchema, t.Unknown()]),
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  { title: 'DisableFastSnapshotRestoresRequest' },
)

export const DisableImageDeprecationRequestSchema = t.Object(
  {
    ImageId: t.Intersect([ImageIdSchema, t.Unknown()]),
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  { title: 'DisableImageDeprecationRequest' },
)

export const DisableIpamOrganizationAdminAccountRequestSchema = t.Object(
  {
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    DelegatedAdminAccountId: t.Intersect([StringSchema, t.Unknown()]),
  },
  { title: 'DisableIpamOrganizationAdminAccountRequest' },
)

export const DisableSerialConsoleAccessRequestSchema = t.Object(
  { DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])) },
  { title: 'DisableSerialConsoleAccessRequest' },
)

export const DisableTransitGatewayRouteTablePropagationRequestSchema = t.Object(
  {
    TransitGatewayRouteTableId: t.Intersect([TransitGatewayRouteTableIdSchema, t.Unknown()]),
    TransitGatewayAttachmentId: t.Optional(
      t.Intersect([TransitGatewayAttachmentIdSchema, t.Unknown()]),
    ),
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    TransitGatewayRouteTableAnnouncementId: t.Optional(
      t.Intersect([TransitGatewayRouteTableAnnouncementIdSchema, t.Unknown()]),
    ),
  },
  { title: 'DisableTransitGatewayRouteTablePropagationRequest' },
)

export const DisableVgwRoutePropagationRequestSchema = t.Object(
  {
    GatewayId: t.Intersect([VpnGatewayIdSchema, t.Unknown()]),
    RouteTableId: t.Intersect([RouteTableIdSchema, t.Unknown()]),
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  {
    title: 'DisableVgwRoutePropagationRequest',
    description: 'Contains the parameters for DisableVgwRoutePropagation.',
  },
)

export const DisableVpcClassicLinkDnsSupportRequestSchema = t.Object(
  { VpcId: t.Optional(t.Intersect([VpcIdSchema, t.Unknown()])) },
  { title: 'DisableVpcClassicLinkDnsSupportRequest' },
)

export const DisableVpcClassicLinkRequestSchema = t.Object(
  {
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    VpcId: t.Intersect([VpcIdSchema, t.Unknown()]),
  },
  { title: 'DisableVpcClassicLinkRequest' },
)

export const DisassociateAddressRequestSchema = t.Object(
  {
    AssociationId: t.Optional(t.Intersect([ElasticIpAssociationIdSchema, t.Unknown()])),
    PublicIp: t.Optional(t.Intersect([EipAllocationPublicIpSchema, t.Unknown()])),
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  { title: 'DisassociateAddressRequest' },
)

export const DisassociateClientVpnTargetNetworkRequestSchema = t.Object(
  {
    ClientVpnEndpointId: t.Intersect([ClientVpnEndpointIdSchema, t.Unknown()]),
    AssociationId: t.Intersect([ClientVpnAssociationIdSchema, t.Unknown()]),
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  { title: 'DisassociateClientVpnTargetNetworkRequest' },
)

export const DisassociateEnclaveCertificateIamRoleRequestSchema = t.Object(
  {
    CertificateArn: t.Intersect([CertificateIdSchema, t.Unknown()]),
    RoleArn: t.Intersect([RoleIdSchema, t.Unknown()]),
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  { title: 'DisassociateEnclaveCertificateIamRoleRequest' },
)

export const DisassociateIamInstanceProfileRequestSchema = t.Object(
  { AssociationId: t.Intersect([IamInstanceProfileAssociationIdSchema, t.Unknown()]) },
  { title: 'DisassociateIamInstanceProfileRequest' },
)

export const InstanceEventWindowDisassociationRequestSchema = t.Object(
  {
    InstanceIds: t.Optional(t.Intersect([InstanceIdListSchema, t.Unknown()])),
    InstanceTags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
    DedicatedHostIds: t.Optional(t.Intersect([DedicatedHostIdListSchema, t.Unknown()])),
  },
  { description: 'The targets to disassociate from the specified event window.' },
)

export const DisassociateInstanceEventWindowRequestSchema = t.Object(
  {
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    InstanceEventWindowId: t.Intersect([InstanceEventWindowIdSchema, t.Unknown()]),
    AssociationTarget: t.Intersect([InstanceEventWindowDisassociationRequestSchema, t.Unknown()]),
  },
  { title: 'DisassociateInstanceEventWindowRequest' },
)

export const DisassociateIpamResourceDiscoveryRequestSchema = t.Object(
  {
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    IpamResourceDiscoveryAssociationId: t.Intersect([
      IpamResourceDiscoveryAssociationIdSchema,
      t.Unknown(),
    ]),
  },
  { title: 'DisassociateIpamResourceDiscoveryRequest' },
)

export const EipAssociationIdListSchema = t.Array(
  t.Intersect([ElasticIpAssociationIdSchema, t.Unknown()]),
)

export const DrainSecondsSchema = t.Integer({ minimum: 1, maximum: 4000 })

export const DisassociateNatGatewayAddressRequestSchema = t.Object(
  {
    NatGatewayId: t.Intersect([NatGatewayIdSchema, t.Unknown()]),
    AssociationIds: t.Intersect([EipAssociationIdListSchema, t.Unknown()]),
    MaxDrainDurationSeconds: t.Optional(t.Intersect([DrainSecondsSchema, t.Unknown()])),
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  { title: 'DisassociateNatGatewayAddressRequest' },
)

export const RouteTableAssociationIdSchema = t.String()

export const DisassociateRouteTableRequestSchema = t.Object(
  {
    AssociationId: t.Intersect([RouteTableAssociationIdSchema, t.Unknown()]),
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  { title: 'DisassociateRouteTableRequest' },
)

export const DisassociateSubnetCidrBlockRequestSchema = t.Object(
  { AssociationId: t.Intersect([SubnetCidrAssociationIdSchema, t.Unknown()]) },
  { title: 'DisassociateSubnetCidrBlockRequest' },
)

export const DisassociateTransitGatewayMulticastDomainRequestSchema = t.Object(
  {
    TransitGatewayMulticastDomainId: t.Intersect([
      TransitGatewayMulticastDomainIdSchema,
      t.Unknown(),
    ]),
    TransitGatewayAttachmentId: t.Intersect([TransitGatewayAttachmentIdSchema, t.Unknown()]),
    SubnetIds: t.Intersect([TransitGatewaySubnetIdListSchema, t.Unknown()]),
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  { title: 'DisassociateTransitGatewayMulticastDomainRequest' },
)

export const DisassociateTransitGatewayPolicyTableRequestSchema = t.Object(
  {
    TransitGatewayPolicyTableId: t.Intersect([TransitGatewayPolicyTableIdSchema, t.Unknown()]),
    TransitGatewayAttachmentId: t.Intersect([TransitGatewayAttachmentIdSchema, t.Unknown()]),
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  { title: 'DisassociateTransitGatewayPolicyTableRequest' },
)

export const DisassociateTransitGatewayRouteTableRequestSchema = t.Object(
  {
    TransitGatewayRouteTableId: t.Intersect([TransitGatewayRouteTableIdSchema, t.Unknown()]),
    TransitGatewayAttachmentId: t.Intersect([TransitGatewayAttachmentIdSchema, t.Unknown()]),
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  { title: 'DisassociateTransitGatewayRouteTableRequest' },
)

export const DisassociateTrunkInterfaceRequestSchema = t.Object(
  {
    AssociationId: t.Intersect([TrunkInterfaceAssociationIdSchema, t.Unknown()]),
    ClientToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  { title: 'DisassociateTrunkInterfaceRequest' },
)

export const VpcCidrAssociationIdSchema = t.String()

export const DisassociateVpcCidrBlockRequestSchema = t.Object(
  { AssociationId: t.Intersect([VpcCidrAssociationIdSchema, t.Unknown()]) },
  { title: 'DisassociateVpcCidrBlockRequest' },
)

export const DiskImageListSchema = t.Array(DiskImageSchema)

export const DnsServersOptionsModifyStructureSchema = t.Object(
  {
    CustomDnsServers: t.Optional(t.Intersect([ValueStringListSchema, t.Unknown()])),
    Enabled: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  { description: 'Information about the DNS server to be used.' },
)

export const ElasticGpuSpecificationsSchema = t.Array(
  t.Intersect([ElasticGpuSpecificationSchema, t.Unknown()]),
)

export const ElasticInferenceAcceleratorsSchema = t.Array(
  t.Intersect([ElasticInferenceAcceleratorSchema, t.Unknown()]),
)

export const EnableAddressTransferRequestSchema = t.Object(
  {
    AllocationId: t.Intersect([AllocationIdSchema, t.Unknown()]),
    TransferAccountId: t.Intersect([StringSchema, t.Unknown()]),
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  { title: 'EnableAddressTransferRequest' },
)

export const EnableAwsNetworkPerformanceMetricSubscriptionRequestSchema = t.Object(
  {
    Source: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Destination: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Metric: t.Optional(t.Intersect([MetricTypeSchema, t.Unknown()])),
    Statistic: t.Optional(t.Intersect([StatisticTypeSchema, t.Unknown()])),
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  { title: 'EnableAwsNetworkPerformanceMetricSubscriptionRequest' },
)

export const EnableEbsEncryptionByDefaultRequestSchema = t.Object(
  { DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])) },
  { title: 'EnableEbsEncryptionByDefaultRequest' },
)

export const FastLaunchSnapshotConfigurationRequestSchema = t.Object(
  { TargetResourceCount: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])) },
  {
    description:
      'Configuration settings for creating and managing pre-provisioned snapshots for a fast-launch enabled Windows AMI.',
  },
)

export const FastLaunchLaunchTemplateSpecificationRequestSchema = t.Object(
  {
    LaunchTemplateId: t.Optional(t.Intersect([LaunchTemplateIdSchema, t.Unknown()])),
    LaunchTemplateName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Version: t.Intersect([StringSchema, t.Unknown()]),
  },
  {
    description:
      '<p>Request to create a launch template for a fast-launch enabled Windows AMI.</p> <note> <p>Note - You can specify either the <code>LaunchTemplateName</code> or the <code>LaunchTemplateId</code>, but not both.</p> </note>',
  },
)

export const EnableFastLaunchRequestSchema = t.Object(
  {
    ImageId: t.Intersect([ImageIdSchema, t.Unknown()]),
    ResourceType: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    SnapshotConfiguration: t.Optional(
      t.Intersect([FastLaunchSnapshotConfigurationRequestSchema, t.Unknown()]),
    ),
    LaunchTemplate: t.Optional(
      t.Intersect([FastLaunchLaunchTemplateSpecificationRequestSchema, t.Unknown()]),
    ),
    MaxParallelLaunches: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  { title: 'EnableFastLaunchRequest' },
)

export const EnableFastSnapshotRestoresRequestSchema = t.Object(
  {
    AvailabilityZones: t.Intersect([AvailabilityZoneStringListSchema, t.Unknown()]),
    SourceSnapshotIds: t.Intersect([SnapshotIdStringListSchema, t.Unknown()]),
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  { title: 'EnableFastSnapshotRestoresRequest' },
)

export const EnableImageDeprecationRequestSchema = t.Object(
  {
    ImageId: t.Intersect([ImageIdSchema, t.Unknown()]),
    DeprecateAt: t.Intersect([MillisecondDateTimeSchema, t.Unknown()]),
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  { title: 'EnableImageDeprecationRequest' },
)

export const EnableIpamOrganizationAdminAccountRequestSchema = t.Object(
  {
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    DelegatedAdminAccountId: t.Intersect([StringSchema, t.Unknown()]),
  },
  { title: 'EnableIpamOrganizationAdminAccountRequest' },
)

export const EnableReachabilityAnalyzerOrganizationSharingRequestSchema = t.Object(
  { DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])) },
  { title: 'EnableReachabilityAnalyzerOrganizationSharingRequest' },
)

export const EnableSerialConsoleAccessRequestSchema = t.Object(
  { DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])) },
  { title: 'EnableSerialConsoleAccessRequest' },
)

export const EnableTransitGatewayRouteTablePropagationRequestSchema = t.Object(
  {
    TransitGatewayRouteTableId: t.Intersect([TransitGatewayRouteTableIdSchema, t.Unknown()]),
    TransitGatewayAttachmentId: t.Optional(
      t.Intersect([TransitGatewayAttachmentIdSchema, t.Unknown()]),
    ),
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    TransitGatewayRouteTableAnnouncementId: t.Optional(
      t.Intersect([TransitGatewayRouteTableAnnouncementIdSchema, t.Unknown()]),
    ),
  },
  { title: 'EnableTransitGatewayRouteTablePropagationRequest' },
)

export const EnableVgwRoutePropagationRequestSchema = t.Object(
  {
    GatewayId: t.Intersect([VpnGatewayIdSchema, t.Unknown()]),
    RouteTableId: t.Intersect([RouteTableIdSchema, t.Unknown()]),
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  {
    title: 'EnableVgwRoutePropagationRequest',
    description: 'Contains the parameters for EnableVgwRoutePropagation.',
  },
)

export const EnableVolumeIORequestSchema = t.Object(
  {
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    VolumeId: t.Intersect([VolumeIdSchema, t.Unknown()]),
  },
  { title: 'EnableVolumeIORequest' },
)

export const EnableVpcClassicLinkDnsSupportRequestSchema = t.Object(
  { VpcId: t.Optional(t.Intersect([VpcIdSchema, t.Unknown()])) },
  { title: 'EnableVpcClassicLinkDnsSupportRequest' },
)

export const EnableVpcClassicLinkRequestSchema = t.Object(
  {
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    VpcId: t.Intersect([VpcIdSchema, t.Unknown()]),
  },
  { title: 'EnableVpcClassicLinkRequest' },
)

export const EnclaveOptionsRequestSchema = t.Object(
  { Enabled: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])) },
  {
    description:
      'Indicates whether the instance is enabled for Amazon Web Services Nitro Enclaves. For more information, see <a href="https://docs.aws.amazon.com/enclaves/latest/user/nitro-enclave.html"> What is Amazon Web Services Nitro Enclaves?</a> in the <i>Amazon Web Services Nitro Enclaves User Guide</i>.',
  },
)

export const ExportClientVpnClientCertificateRevocationListRequestSchema = t.Object(
  {
    ClientVpnEndpointId: t.Intersect([ClientVpnEndpointIdSchema, t.Unknown()]),
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  { title: 'ExportClientVpnClientCertificateRevocationListRequest' },
)

export const ExportClientVpnClientConfigurationRequestSchema = t.Object(
  {
    ClientVpnEndpointId: t.Intersect([ClientVpnEndpointIdSchema, t.Unknown()]),
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  { title: 'ExportClientVpnClientConfigurationRequest' },
)

export const ExportTaskS3LocationRequestSchema = t.Object(
  {
    S3Bucket: t.Intersect([StringSchema, t.Unknown()]),
    S3Prefix: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'Describes the destination for an export image task.' },
)

export const ExportImageRequestSchema = t.Object(
  {
    ClientToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Description: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    DiskImageFormat: t.Intersect([DiskImageFormatSchema, t.Unknown()]),
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    ImageId: t.Intersect([ImageIdSchema, t.Unknown()]),
    S3ExportLocation: t.Intersect([ExportTaskS3LocationRequestSchema, t.Unknown()]),
    RoleName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    TagSpecifications: t.Optional(t.Intersect([TagSpecificationListSchema, t.Unknown()])),
  },
  { title: 'ExportImageRequest' },
)

export const ExportTransitGatewayRoutesRequestSchema = t.Object(
  {
    TransitGatewayRouteTableId: t.Intersect([TransitGatewayRouteTableIdSchema, t.Unknown()]),
    Filters: t.Optional(t.Intersect([FilterListSchema, t.Unknown()])),
    S3Bucket: t.Intersect([StringSchema, t.Unknown()]),
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  { title: 'ExportTransitGatewayRoutesRequest' },
)

export const GVCDMaxResultsSchema = t.Integer({ minimum: 200, maximum: 1000 })

export const GetAssociatedEnclaveCertificateIamRolesRequestSchema = t.Object(
  {
    CertificateArn: t.Intersect([CertificateIdSchema, t.Unknown()]),
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  { title: 'GetAssociatedEnclaveCertificateIamRolesRequest' },
)

export const GetAssociatedIpv6PoolCidrsRequestSchema = t.Object(
  {
    PoolId: t.Intersect([Ipv6PoolEc2IdSchema, t.Unknown()]),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([Ipv6PoolMaxResultsSchema, t.Unknown()])),
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  { title: 'GetAssociatedIpv6PoolCidrsRequest' },
)

export const GetAwsNetworkPerformanceDataRequestSchema = t.Object(
  {
    DataQueries: t.Optional(t.Intersect([DataQueriesSchema, t.Unknown()])),
    StartTime: t.Optional(t.Intersect([MillisecondDateTimeSchema, t.Unknown()])),
    EndTime: t.Optional(t.Intersect([MillisecondDateTimeSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  { title: 'GetAwsNetworkPerformanceDataRequest' },
)

export const GetCapacityReservationUsageRequestMaxResultsSchema = t.Integer({
  minimum: 1,
  maximum: 1000,
})

export const GetCapacityReservationUsageRequestSchema = t.Object(
  {
    CapacityReservationId: t.Intersect([CapacityReservationIdSchema, t.Unknown()]),
    NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    MaxResults: t.Optional(
      t.Intersect([GetCapacityReservationUsageRequestMaxResultsSchema, t.Unknown()]),
    ),
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  { title: 'GetCapacityReservationUsageRequest' },
)

export const GetCoipPoolUsageRequestSchema = t.Object(
  {
    PoolId: t.Intersect([Ipv4PoolCoipIdSchema, t.Unknown()]),
    Filters: t.Optional(t.Intersect([FilterListSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([CoipPoolMaxResultsSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  { title: 'GetCoipPoolUsageRequest' },
)

export const GetConsoleOutputRequestSchema = t.Object(
  {
    InstanceId: t.Intersect([InstanceIdSchema, t.Unknown()]),
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    Latest: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  { title: 'GetConsoleOutputRequest' },
)

export const GetConsoleScreenshotRequestSchema = t.Object(
  {
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    InstanceId: t.Intersect([InstanceIdSchema, t.Unknown()]),
    WakeUp: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  { title: 'GetConsoleScreenshotRequest' },
)

export const GetDefaultCreditSpecificationRequestSchema = t.Object(
  {
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    InstanceFamily: t.Intersect([UnlimitedSupportedInstanceFamilySchema, t.Unknown()]),
  },
  { title: 'GetDefaultCreditSpecificationRequest' },
)

export const GetEbsDefaultKmsKeyIdRequestSchema = t.Object(
  { DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])) },
  { title: 'GetEbsDefaultKmsKeyIdRequest' },
)

export const GetEbsEncryptionByDefaultRequestSchema = t.Object(
  { DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])) },
  { title: 'GetEbsEncryptionByDefaultRequest' },
)

export const IntegrateServicesSchema = t.Object(
  { AthenaIntegrations: t.Optional(t.Intersect([AthenaIntegrationsSetSchema, t.Unknown()])) },
  { description: 'Describes service integrations with VPC Flow logs.' },
)

export const GetFlowLogsIntegrationTemplateRequestSchema = t.Object(
  {
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    FlowLogId: t.Intersect([VpcFlowLogIdSchema, t.Unknown()]),
    ConfigDeliveryS3DestinationArn: t.Intersect([StringSchema, t.Unknown()]),
    IntegrateServices: t.Intersect([IntegrateServicesSchema, t.Unknown()]),
  },
  { title: 'GetFlowLogsIntegrationTemplateRequest' },
)

export const GetGroupsForCapacityReservationRequestMaxResultsSchema = t.Integer({
  minimum: 1,
  maximum: 1000,
})

export const GetGroupsForCapacityReservationRequestSchema = t.Object(
  {
    CapacityReservationId: t.Intersect([CapacityReservationIdSchema, t.Unknown()]),
    NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    MaxResults: t.Optional(
      t.Intersect([GetGroupsForCapacityReservationRequestMaxResultsSchema, t.Unknown()]),
    ),
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  { title: 'GetGroupsForCapacityReservationRequest' },
)

export const RequestHostIdSetSchema = t.Array(t.Intersect([DedicatedHostIdSchema, t.Unknown()]))

export const GetHostReservationPurchasePreviewRequestSchema = t.Object(
  {
    HostIdSet: t.Intersect([RequestHostIdSetSchema, t.Unknown()]),
    OfferingId: t.Intersect([OfferingIdSchema, t.Unknown()]),
  },
  { title: 'GetHostReservationPurchasePreviewRequest' },
)

export const GetInstanceTypesFromInstanceRequirementsRequestSchema = t.Object(
  {
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    ArchitectureTypes: t.Intersect([ArchitectureTypeSetSchema, t.Unknown()]),
    VirtualizationTypes: t.Intersect([VirtualizationTypeSetSchema, t.Unknown()]),
    InstanceRequirements: t.Intersect([InstanceRequirementsRequestSchema, t.Unknown()]),
    MaxResults: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { title: 'GetInstanceTypesFromInstanceRequirementsRequest' },
)

export const GetInstanceUefiDataRequestSchema = t.Object(
  {
    InstanceId: t.Intersect([InstanceIdSchema, t.Unknown()]),
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  { title: 'GetInstanceUefiDataRequest' },
)

export const IpamAddressHistoryMaxResultsSchema = t.Integer({ minimum: 1, maximum: 1000 })

export const GetIpamAddressHistoryRequestSchema = t.Object(
  {
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    Cidr: t.Intersect([StringSchema, t.Unknown()]),
    IpamScopeId: t.Intersect([IpamScopeIdSchema, t.Unknown()]),
    VpcId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    StartTime: t.Optional(t.Intersect([MillisecondDateTimeSchema, t.Unknown()])),
    EndTime: t.Optional(t.Intersect([MillisecondDateTimeSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([IpamAddressHistoryMaxResultsSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
  },
  { title: 'GetIpamAddressHistoryRequest' },
)

export const GetIpamDiscoveredAccountsRequestSchema = t.Object(
  {
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    IpamResourceDiscoveryId: t.Intersect([IpamResourceDiscoveryIdSchema, t.Unknown()]),
    DiscoveryRegion: t.Intersect([StringSchema, t.Unknown()]),
    Filters: t.Optional(t.Intersect([FilterListSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([IpamMaxResultsSchema, t.Unknown()])),
  },
  { title: 'GetIpamDiscoveredAccountsRequest' },
)

export const GetIpamDiscoveredResourceCidrsRequestSchema = t.Object(
  {
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    IpamResourceDiscoveryId: t.Intersect([IpamResourceDiscoveryIdSchema, t.Unknown()]),
    ResourceRegion: t.Intersect([StringSchema, t.Unknown()]),
    Filters: t.Optional(t.Intersect([FilterListSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([IpamMaxResultsSchema, t.Unknown()])),
  },
  { title: 'GetIpamDiscoveredResourceCidrsRequest' },
)

export const GetIpamPoolAllocationsMaxResultsSchema = t.Integer({ minimum: 1000, maximum: 100000 })

export const GetIpamPoolAllocationsRequestSchema = t.Object(
  {
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    IpamPoolId: t.Intersect([IpamPoolIdSchema, t.Unknown()]),
    IpamPoolAllocationId: t.Optional(t.Intersect([IpamPoolAllocationIdSchema, t.Unknown()])),
    Filters: t.Optional(t.Intersect([FilterListSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([GetIpamPoolAllocationsMaxResultsSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
  },
  { title: 'GetIpamPoolAllocationsRequest' },
)

export const GetIpamPoolCidrsRequestSchema = t.Object(
  {
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    IpamPoolId: t.Intersect([IpamPoolIdSchema, t.Unknown()]),
    Filters: t.Optional(t.Intersect([FilterListSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([IpamMaxResultsSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
  },
  { title: 'GetIpamPoolCidrsRequest' },
)

export const GetIpamResourceCidrsRequestSchema = t.Object(
  {
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    Filters: t.Optional(t.Intersect([FilterListSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([IpamMaxResultsSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
    IpamScopeId: t.Intersect([IpamScopeIdSchema, t.Unknown()]),
    IpamPoolId: t.Optional(t.Intersect([IpamPoolIdSchema, t.Unknown()])),
    ResourceId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ResourceType: t.Optional(t.Intersect([IpamResourceTypeSchema, t.Unknown()])),
    ResourceTag: t.Optional(t.Intersect([RequestIpamResourceTagSchema, t.Unknown()])),
    ResourceOwner: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { title: 'GetIpamResourceCidrsRequest' },
)

export const GetLaunchTemplateDataRequestSchema = t.Object(
  {
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    InstanceId: t.Intersect([InstanceIdSchema, t.Unknown()]),
  },
  { title: 'GetLaunchTemplateDataRequest' },
)

export const GetManagedPrefixListAssociationsMaxResultsSchema = t.Integer({
  minimum: 5,
  maximum: 255,
})

export const GetManagedPrefixListAssociationsRequestSchema = t.Object(
  {
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    PrefixListId: t.Intersect([PrefixListResourceIdSchema, t.Unknown()]),
    MaxResults: t.Optional(
      t.Intersect([GetManagedPrefixListAssociationsMaxResultsSchema, t.Unknown()]),
    ),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
  },
  { title: 'GetManagedPrefixListAssociationsRequest' },
)

export const GetManagedPrefixListEntriesRequestSchema = t.Object(
  {
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    PrefixListId: t.Intersect([PrefixListResourceIdSchema, t.Unknown()]),
    TargetVersion: t.Optional(t.Intersect([LongSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([PrefixListMaxResultsSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
  },
  { title: 'GetManagedPrefixListEntriesRequest' },
)

export const GetNetworkInsightsAccessScopeAnalysisFindingsRequestSchema = t.Object(
  {
    NetworkInsightsAccessScopeAnalysisId: t.Intersect([
      NetworkInsightsAccessScopeAnalysisIdSchema,
      t.Unknown(),
    ]),
    MaxResults: t.Optional(t.Intersect([NetworkInsightsMaxResultsSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  { title: 'GetNetworkInsightsAccessScopeAnalysisFindingsRequest' },
)

export const GetNetworkInsightsAccessScopeContentRequestSchema = t.Object(
  {
    NetworkInsightsAccessScopeId: t.Intersect([NetworkInsightsAccessScopeIdSchema, t.Unknown()]),
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  { title: 'GetNetworkInsightsAccessScopeContentRequest' },
)

export const GetPasswordDataRequestSchema = t.Object(
  {
    InstanceId: t.Intersect([InstanceIdSchema, t.Unknown()]),
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  { title: 'GetPasswordDataRequest' },
)

export const GetReservedInstancesExchangeQuoteRequestSchema = t.Object(
  {
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    ReservedInstanceIds: t.Intersect([ReservedInstanceIdSetSchema, t.Unknown()]),
    TargetConfigurations: t.Optional(
      t.Intersect([TargetConfigurationRequestSetSchema, t.Unknown()]),
    ),
  },
  {
    title: 'GetReservedInstancesExchangeQuoteRequest',
    description: 'Contains the parameters for GetReservedInstanceExchangeQuote.',
  },
)

export const GetSerialConsoleAccessStatusRequestSchema = t.Object(
  { DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])) },
  { title: 'GetSerialConsoleAccessStatusRequest' },
)

export const InstanceTypesSchema = t.Array(StringSchema, { minItems: 0, maxItems: 1000 })

export const SpotPlacementScoresTargetCapacitySchema = t.Integer({
  minimum: 1,
  maximum: 2000000000,
})

export const RegionNamesSchema = t.Array(StringSchema, { minItems: 0, maxItems: 10 })

export const InstanceRequirementsWithMetadataRequestSchema = t.Object(
  {
    ArchitectureTypes: t.Optional(t.Intersect([ArchitectureTypeSetSchema, t.Unknown()])),
    VirtualizationTypes: t.Optional(t.Intersect([VirtualizationTypeSetSchema, t.Unknown()])),
    InstanceRequirements: t.Optional(t.Intersect([InstanceRequirementsRequestSchema, t.Unknown()])),
  },
  {
    description:
      "<p>The architecture type, virtualization type, and other attributes for the instance types. When you specify instance attributes, Amazon EC2 will identify instance types with those attributes.</p> <p>If you specify <code>InstanceRequirementsWithMetadataRequest</code>, you can't specify <code>InstanceTypes</code>.</p>",
  },
)

export const SpotPlacementScoresMaxResultsSchema = t.Integer({ minimum: 10, maximum: 1000 })

export const GetSpotPlacementScoresRequestSchema = t.Object(
  {
    InstanceTypes: t.Optional(t.Intersect([InstanceTypesSchema, t.Unknown()])),
    TargetCapacity: t.Intersect([SpotPlacementScoresTargetCapacitySchema, t.Unknown()]),
    TargetCapacityUnitType: t.Optional(t.Intersect([TargetCapacityUnitTypeSchema, t.Unknown()])),
    SingleAvailabilityZone: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    RegionNames: t.Optional(t.Intersect([RegionNamesSchema, t.Unknown()])),
    InstanceRequirementsWithMetadata: t.Optional(
      t.Intersect([InstanceRequirementsWithMetadataRequestSchema, t.Unknown()]),
    ),
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([SpotPlacementScoresMaxResultsSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { title: 'GetSpotPlacementScoresRequest' },
)

export const GetSubnetCidrReservationsMaxResultsSchema = t.Integer({ minimum: 5, maximum: 1000 })

export const GetSubnetCidrReservationsRequestSchema = t.Object(
  {
    Filters: t.Optional(t.Intersect([FilterListSchema, t.Unknown()])),
    SubnetId: t.Intersect([SubnetIdSchema, t.Unknown()]),
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([GetSubnetCidrReservationsMaxResultsSchema, t.Unknown()])),
  },
  { title: 'GetSubnetCidrReservationsRequest' },
)

export const GetTransitGatewayAttachmentPropagationsRequestSchema = t.Object(
  {
    TransitGatewayAttachmentId: t.Intersect([TransitGatewayAttachmentIdSchema, t.Unknown()]),
    Filters: t.Optional(t.Intersect([FilterListSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([TransitGatewayMaxResultsSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  { title: 'GetTransitGatewayAttachmentPropagationsRequest' },
)

export const GetTransitGatewayMulticastDomainAssociationsRequestSchema = t.Object(
  {
    TransitGatewayMulticastDomainId: t.Intersect([
      TransitGatewayMulticastDomainIdSchema,
      t.Unknown(),
    ]),
    Filters: t.Optional(t.Intersect([FilterListSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([TransitGatewayMaxResultsSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  { title: 'GetTransitGatewayMulticastDomainAssociationsRequest' },
)

export const GetTransitGatewayPolicyTableAssociationsRequestSchema = t.Object(
  {
    TransitGatewayPolicyTableId: t.Intersect([TransitGatewayPolicyTableIdSchema, t.Unknown()]),
    Filters: t.Optional(t.Intersect([FilterListSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([TransitGatewayMaxResultsSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  { title: 'GetTransitGatewayPolicyTableAssociationsRequest' },
)

export const GetTransitGatewayPolicyTableEntriesRequestSchema = t.Object(
  {
    TransitGatewayPolicyTableId: t.Intersect([TransitGatewayPolicyTableIdSchema, t.Unknown()]),
    Filters: t.Optional(t.Intersect([FilterListSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([TransitGatewayMaxResultsSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  { title: 'GetTransitGatewayPolicyTableEntriesRequest' },
)

export const GetTransitGatewayPrefixListReferencesRequestSchema = t.Object(
  {
    TransitGatewayRouteTableId: t.Intersect([TransitGatewayRouteTableIdSchema, t.Unknown()]),
    Filters: t.Optional(t.Intersect([FilterListSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([TransitGatewayMaxResultsSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  { title: 'GetTransitGatewayPrefixListReferencesRequest' },
)

export const GetTransitGatewayRouteTableAssociationsRequestSchema = t.Object(
  {
    TransitGatewayRouteTableId: t.Intersect([TransitGatewayRouteTableIdSchema, t.Unknown()]),
    Filters: t.Optional(t.Intersect([FilterListSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([TransitGatewayMaxResultsSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  { title: 'GetTransitGatewayRouteTableAssociationsRequest' },
)

export const GetTransitGatewayRouteTablePropagationsRequestSchema = t.Object(
  {
    TransitGatewayRouteTableId: t.Intersect([TransitGatewayRouteTableIdSchema, t.Unknown()]),
    Filters: t.Optional(t.Intersect([FilterListSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([TransitGatewayMaxResultsSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  { title: 'GetTransitGatewayRouteTablePropagationsRequest' },
)

export const GetVerifiedAccessEndpointPolicyRequestSchema = t.Object(
  {
    VerifiedAccessEndpointId: t.Intersect([VerifiedAccessEndpointIdSchema, t.Unknown()]),
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  { title: 'GetVerifiedAccessEndpointPolicyRequest' },
)

export const GetVerifiedAccessGroupPolicyRequestSchema = t.Object(
  {
    VerifiedAccessGroupId: t.Intersect([VerifiedAccessGroupIdSchema, t.Unknown()]),
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  { title: 'GetVerifiedAccessGroupPolicyRequest' },
)

export const VpnConnectionDeviceTypeIdSchema = t.String()

export const GetVpnConnectionDeviceSampleConfigurationRequestSchema = t.Object(
  {
    VpnConnectionId: t.Intersect([VpnConnectionIdSchema, t.Unknown()]),
    VpnConnectionDeviceTypeId: t.Intersect([VpnConnectionDeviceTypeIdSchema, t.Unknown()]),
    InternetKeyExchangeVersion: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  { title: 'GetVpnConnectionDeviceSampleConfigurationRequest' },
)

export const GetVpnConnectionDeviceTypesRequestSchema = t.Object(
  {
    MaxResults: t.Optional(t.Intersect([GVCDMaxResultsSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  { title: 'GetVpnConnectionDeviceTypesRequest' },
)

export const GetVpnTunnelReplacementStatusRequestSchema = t.Object(
  {
    VpnConnectionId: t.Intersect([VpnConnectionIdSchema, t.Unknown()]),
    VpnTunnelOutsideIpAddress: t.Intersect([StringSchema, t.Unknown()]),
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  { title: 'GetVpnTunnelReplacementStatusRequest' },
)

export const HibernationOptionsRequestSchema = t.Object(
  { Configured: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])) },
  {
    description:
      'Indicates whether your instance is configured for hibernation. This parameter is valid only if the instance meets the <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/Hibernate.html#hibernating-prerequisites">hibernation prerequisites</a>. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/Hibernate.html">Hibernate your instance</a> in the <i>Amazon EC2 User Guide</i>.',
  },
)

export const HostTenancySchema = t.UnionEnum(['dedicated', 'host'], { default: undefined })

export const ImageDiskContainerListSchema = t.Array(
  t.Intersect([ImageDiskContainerSchema, t.Unknown()]),
)

export const ImportClientVpnClientCertificateRevocationListRequestSchema = t.Object(
  {
    ClientVpnEndpointId: t.Intersect([ClientVpnEndpointIdSchema, t.Unknown()]),
    CertificateRevocationList: t.Intersect([StringSchema, t.Unknown()]),
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  { title: 'ImportClientVpnClientCertificateRevocationListRequest' },
)

export const ImportImageLicenseSpecificationListRequestSchema = t.Array(
  t.Intersect([ImportImageLicenseConfigurationRequestSchema, t.Unknown()]),
)

export const ImportImageRequestSchema = t.Object(
  {
    Architecture: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ClientData: t.Optional(t.Intersect([ClientDataSchema, t.Unknown()])),
    ClientToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Description: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    DiskContainers: t.Optional(t.Intersect([ImageDiskContainerListSchema, t.Unknown()])),
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    Encrypted: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    Hypervisor: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    KmsKeyId: t.Optional(t.Intersect([KmsKeyIdSchema, t.Unknown()])),
    LicenseType: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Platform: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    RoleName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    LicenseSpecifications: t.Optional(
      t.Intersect([ImportImageLicenseSpecificationListRequestSchema, t.Unknown()]),
    ),
    TagSpecifications: t.Optional(t.Intersect([TagSpecificationListSchema, t.Unknown()])),
    UsageOperation: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    BootMode: t.Optional(t.Intersect([BootModeValuesSchema, t.Unknown()])),
  },
  { title: 'ImportImageRequest' },
)

export const ImportInstanceLaunchSpecificationSchema = t.Object(
  {
    AdditionalInfo: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Architecture: t.Optional(t.Intersect([ArchitectureValuesSchema, t.Unknown()])),
    GroupIds: t.Optional(t.Intersect([SecurityGroupIdStringListSchema, t.Unknown()])),
    GroupNames: t.Optional(t.Intersect([SecurityGroupStringListSchema, t.Unknown()])),
    InstanceInitiatedShutdownBehavior: t.Optional(
      t.Intersect([ShutdownBehaviorSchema, t.Unknown()]),
    ),
    InstanceType: t.Optional(t.Intersect([InstanceTypeSchema, t.Unknown()])),
    Monitoring: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    Placement: t.Optional(t.Intersect([PlacementSchema, t.Unknown()])),
    PrivateIpAddress: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    SubnetId: t.Optional(t.Intersect([SubnetIdSchema, t.Unknown()])),
    UserData: t.Optional(t.Intersect([UserDataSchema, t.Unknown()])),
  },
  { description: 'Describes the launch specification for VM import.' },
)

export const ImportInstanceRequestSchema = t.Object(
  {
    Description: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    DiskImages: t.Optional(t.Intersect([DiskImageListSchema, t.Unknown()])),
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    LaunchSpecification: t.Optional(
      t.Intersect([ImportInstanceLaunchSpecificationSchema, t.Unknown()]),
    ),
    Platform: t.Intersect([PlatformValuesSchema, t.Unknown()]),
  },
  { title: 'ImportInstanceRequest' },
)

export const ImportKeyPairRequestSchema = t.Object(
  {
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    KeyName: t.Intersect([StringSchema, t.Unknown()]),
    PublicKeyMaterial: t.Intersect([BlobSchema, t.Unknown()]),
    TagSpecifications: t.Optional(t.Intersect([TagSpecificationListSchema, t.Unknown()])),
  },
  { title: 'ImportKeyPairRequest' },
)

export const SnapshotDiskContainerSchema = t.Object(
  {
    Description: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Format: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Url: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    UserBucket: t.Optional(t.Intersect([UserBucketSchema, t.Unknown()])),
  },
  { description: 'The disk container object for the import snapshot request.' },
)

export const ImportSnapshotRequestSchema = t.Object(
  {
    ClientData: t.Optional(t.Intersect([ClientDataSchema, t.Unknown()])),
    ClientToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Description: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    DiskContainer: t.Optional(t.Intersect([SnapshotDiskContainerSchema, t.Unknown()])),
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    Encrypted: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    KmsKeyId: t.Optional(t.Intersect([KmsKeyIdSchema, t.Unknown()])),
    RoleName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    TagSpecifications: t.Optional(t.Intersect([TagSpecificationListSchema, t.Unknown()])),
  },
  { title: 'ImportSnapshotRequest' },
)

export const ImportVolumeRequestSchema = t.Object(
  {
    AvailabilityZone: t.Intersect([StringSchema, t.Unknown()]),
    Description: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    Image: t.Intersect([DiskImageDetailSchema, t.Unknown()]),
    Volume: t.Intersect([VolumeDetailSchema, t.Unknown()]),
  },
  { title: 'ImportVolumeRequest' },
)

export const InstanceBlockDeviceMappingSpecificationListSchema = t.Array(
  t.Intersect([InstanceBlockDeviceMappingSpecificationSchema, t.Unknown()]),
)

export const InstanceCreditSpecificationListRequestSchema = t.Array(
  t.Intersect([InstanceCreditSpecificationRequestSchema, t.Unknown()]),
)

export const InstanceMaintenanceOptionsRequestSchema = t.Object(
  { AutoRecovery: t.Optional(t.Intersect([InstanceAutoRecoveryStateSchema, t.Unknown()])) },
  { description: 'The maintenance options for the instance.' },
)

export const InstanceMarketOptionsRequestSchema = t.Object(
  {
    MarketType: t.Optional(t.Intersect([MarketTypeSchema, t.Unknown()])),
    SpotOptions: t.Optional(t.Intersect([SpotMarketOptionsSchema, t.Unknown()])),
  },
  { description: 'Describes the market (purchasing) option for the instances.' },
)

export const InstanceMetadataOptionsRequestSchema = t.Object(
  {
    HttpTokens: t.Optional(t.Intersect([HttpTokensStateSchema, t.Unknown()])),
    HttpPutResponseHopLimit: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    HttpEndpoint: t.Optional(t.Intersect([InstanceMetadataEndpointStateSchema, t.Unknown()])),
    HttpProtocolIpv6: t.Optional(t.Intersect([InstanceMetadataProtocolStateSchema, t.Unknown()])),
    InstanceMetadataTags: t.Optional(t.Intersect([InstanceMetadataTagsStateSchema, t.Unknown()])),
  },
  { description: 'The metadata options for the instance.' },
)

export const IpamCidrAuthorizationContextSchema = t.Object(
  {
    Message: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Signature: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  {
    description:
      'A signed document that proves that you are authorized to bring the specified IP address range to Amazon using BYOIP.',
  },
)

export const LaunchPermissionModificationsSchema = t.Object(
  {
    Add: t.Optional(t.Intersect([LaunchPermissionListSchema, t.Unknown()])),
    Remove: t.Optional(t.Intersect([LaunchPermissionListSchema, t.Unknown()])),
  },
  { description: 'Describes a launch permission modification.' },
)

export const LaunchTemplateSpecificationSchema = t.Object(
  {
    LaunchTemplateId: t.Optional(t.Intersect([LaunchTemplateIdSchema, t.Unknown()])),
    LaunchTemplateName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Version: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  {
    description:
      'The launch template to use. You must specify either the launch template ID or launch template name in the request, but not both.',
  },
)

export const LicenseSpecificationListRequestSchema = t.Array(
  t.Intersect([LicenseConfigurationRequestSchema, t.Unknown()]),
)

export const ListImagesInRecycleBinMaxResultsSchema = t.Integer({ minimum: 1, maximum: 1000 })

export const ListImagesInRecycleBinRequestSchema = t.Object(
  {
    ImageIds: t.Optional(t.Intersect([ImageIdStringListSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([ListImagesInRecycleBinMaxResultsSchema, t.Unknown()])),
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  { title: 'ListImagesInRecycleBinRequest' },
)

export const ListSnapshotsInRecycleBinMaxResultsSchema = t.Integer({ minimum: 5, maximum: 1000 })

export const ListSnapshotsInRecycleBinRequestSchema = t.Object(
  {
    MaxResults: t.Optional(t.Intersect([ListSnapshotsInRecycleBinMaxResultsSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    SnapshotIds: t.Optional(t.Intersect([SnapshotIdStringListSchema, t.Unknown()])),
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  { title: 'ListSnapshotsInRecycleBinRequest' },
)

export const LoadPermissionModificationsSchema = t.Object(
  {
    Add: t.Optional(t.Intersect([LoadPermissionListRequestSchema, t.Unknown()])),
    Remove: t.Optional(t.Intersect([LoadPermissionListRequestSchema, t.Unknown()])),
  },
  { description: 'Describes modifications to the load permissions of an Amazon FPGA image (AFI).' },
)

export const MaxResultsSchema = t.Integer({ maximum: 9007199254740991 })

export const ModifyAddressAttributeRequestSchema = t.Object(
  {
    AllocationId: t.Intersect([AllocationIdSchema, t.Unknown()]),
    DomainName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  { title: 'ModifyAddressAttributeRequest' },
)

export const ModifyAvailabilityZoneOptInStatusSchema = t.UnionEnum(['opted-in', 'not-opted-in'], {
  default: undefined,
})

export const ModifyAvailabilityZoneGroupRequestSchema = t.Object(
  {
    GroupName: t.Intersect([StringSchema, t.Unknown()]),
    OptInStatus: t.Intersect([ModifyAvailabilityZoneOptInStatusSchema, t.Unknown()]),
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  { title: 'ModifyAvailabilityZoneGroupRequest' },
)

export const ModifyCapacityReservationFleetRequestSchema = t.Object(
  {
    CapacityReservationFleetId: t.Intersect([CapacityReservationFleetIdSchema, t.Unknown()]),
    TotalTargetCapacity: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    EndDate: t.Optional(t.Intersect([MillisecondDateTimeSchema, t.Unknown()])),
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    RemoveEndDate: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  { title: 'ModifyCapacityReservationFleetRequest' },
)

export const ModifyCapacityReservationRequestSchema = t.Object(
  {
    CapacityReservationId: t.Intersect([CapacityReservationIdSchema, t.Unknown()]),
    InstanceCount: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    EndDate: t.Optional(t.Intersect([DateTimeSchema, t.Unknown()])),
    EndDateType: t.Optional(t.Intersect([EndDateTypeSchema, t.Unknown()])),
    Accept: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    AdditionalInfo: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { title: 'ModifyCapacityReservationRequest' },
)

export const ModifyClientVpnEndpointRequestSchema = t.Object(
  {
    ClientVpnEndpointId: t.Intersect([ClientVpnEndpointIdSchema, t.Unknown()]),
    ServerCertificateArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ConnectionLogOptions: t.Optional(t.Intersect([ConnectionLogOptionsSchema, t.Unknown()])),
    DnsServers: t.Optional(t.Intersect([DnsServersOptionsModifyStructureSchema, t.Unknown()])),
    VpnPort: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    Description: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    SplitTunnel: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    SecurityGroupIds: t.Optional(t.Intersect([ClientVpnSecurityGroupIdSetSchema, t.Unknown()])),
    VpcId: t.Optional(t.Intersect([VpcIdSchema, t.Unknown()])),
    SelfServicePortal: t.Optional(t.Intersect([SelfServicePortalSchema, t.Unknown()])),
    ClientConnectOptions: t.Optional(t.Intersect([ClientConnectOptionsSchema, t.Unknown()])),
    SessionTimeoutHours: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    ClientLoginBannerOptions: t.Optional(
      t.Intersect([ClientLoginBannerOptionsSchema, t.Unknown()]),
    ),
  },
  { title: 'ModifyClientVpnEndpointRequest' },
)

export const ModifyDefaultCreditSpecificationRequestSchema = t.Object(
  {
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    InstanceFamily: t.Intersect([UnlimitedSupportedInstanceFamilySchema, t.Unknown()]),
    CpuCredits: t.Intersect([StringSchema, t.Unknown()]),
  },
  { title: 'ModifyDefaultCreditSpecificationRequest' },
)

export const ModifyEbsDefaultKmsKeyIdRequestSchema = t.Object(
  {
    KmsKeyId: t.Intersect([KmsKeyIdSchema, t.Unknown()]),
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  { title: 'ModifyEbsDefaultKmsKeyIdRequest' },
)

export const ModifyFleetRequestSchema = t.Object(
  {
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    ExcessCapacityTerminationPolicy: t.Optional(
      t.Intersect([FleetExcessCapacityTerminationPolicySchema, t.Unknown()]),
    ),
    LaunchTemplateConfigs: t.Optional(
      t.Intersect([FleetLaunchTemplateConfigListRequestSchema, t.Unknown()]),
    ),
    FleetId: t.Intersect([FleetIdSchema, t.Unknown()]),
    TargetCapacitySpecification: t.Optional(
      t.Intersect([TargetCapacitySpecificationRequestSchema, t.Unknown()]),
    ),
    Context: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { title: 'ModifyFleetRequest' },
)

export const OperationTypeSchema = t.UnionEnum(['add', 'remove'], { default: undefined })

export const UserIdStringListSchema = t.Array(t.Intersect([StringSchema, t.Unknown()]))

export const UserGroupStringListSchema = t.Array(t.Intersect([StringSchema, t.Unknown()]))

export const ProductCodeStringListSchema = t.Array(t.Intersect([StringSchema, t.Unknown()]))

export const ModifyFpgaImageAttributeRequestSchema = t.Object(
  {
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    FpgaImageId: t.Intersect([FpgaImageIdSchema, t.Unknown()]),
    Attribute: t.Optional(t.Intersect([FpgaImageAttributeNameSchema, t.Unknown()])),
    OperationType: t.Optional(t.Intersect([OperationTypeSchema, t.Unknown()])),
    UserIds: t.Optional(t.Intersect([UserIdStringListSchema, t.Unknown()])),
    UserGroups: t.Optional(t.Intersect([UserGroupStringListSchema, t.Unknown()])),
    ProductCodes: t.Optional(t.Intersect([ProductCodeStringListSchema, t.Unknown()])),
    LoadPermission: t.Optional(t.Intersect([LoadPermissionModificationsSchema, t.Unknown()])),
    Description: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Name: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { title: 'ModifyFpgaImageAttributeRequest' },
)

export const ModifyHostsRequestSchema = t.Object(
  {
    AutoPlacement: t.Optional(t.Intersect([AutoPlacementSchema, t.Unknown()])),
    HostIds: t.Intersect([RequestHostIdListSchema, t.Unknown()]),
    HostRecovery: t.Optional(t.Intersect([HostRecoverySchema, t.Unknown()])),
    InstanceType: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    InstanceFamily: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    HostMaintenance: t.Optional(t.Intersect([HostMaintenanceSchema, t.Unknown()])),
  },
  { title: 'ModifyHostsRequest' },
)

export const ModifyIdFormatRequestSchema = t.Object(
  {
    Resource: t.Intersect([StringSchema, t.Unknown()]),
    UseLongIds: t.Intersect([BooleanSchema, t.Unknown()]),
  },
  { title: 'ModifyIdFormatRequest' },
)

export const ModifyIdentityIdFormatRequestSchema = t.Object(
  {
    PrincipalArn: t.Intersect([StringSchema, t.Unknown()]),
    Resource: t.Intersect([StringSchema, t.Unknown()]),
    UseLongIds: t.Intersect([BooleanSchema, t.Unknown()]),
  },
  { title: 'ModifyIdentityIdFormatRequest' },
)

export const OrganizationArnStringListSchema = t.Array(t.Intersect([StringSchema, t.Unknown()]))

export const OrganizationalUnitArnStringListSchema = t.Array(
  t.Intersect([StringSchema, t.Unknown()]),
)

export const ModifyImageAttributeRequestSchema = t.Object(
  {
    Attribute: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Description: t.Optional(t.Intersect([AttributeValueSchema, t.Unknown()])),
    ImageId: t.Intersect([ImageIdSchema, t.Unknown()]),
    LaunchPermission: t.Optional(t.Intersect([LaunchPermissionModificationsSchema, t.Unknown()])),
    OperationType: t.Optional(t.Intersect([OperationTypeSchema, t.Unknown()])),
    ProductCodes: t.Optional(t.Intersect([ProductCodeStringListSchema, t.Unknown()])),
    UserGroups: t.Optional(t.Intersect([UserGroupStringListSchema, t.Unknown()])),
    UserIds: t.Optional(t.Intersect([UserIdStringListSchema, t.Unknown()])),
    Value: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    OrganizationArns: t.Optional(t.Intersect([OrganizationArnStringListSchema, t.Unknown()])),
    OrganizationalUnitArns: t.Optional(
      t.Intersect([OrganizationalUnitArnStringListSchema, t.Unknown()]),
    ),
    ImdsSupport: t.Optional(t.Intersect([AttributeValueSchema, t.Unknown()])),
  },
  {
    title: 'ModifyImageAttributeRequest',
    description: 'Contains the parameters for ModifyImageAttribute.',
  },
)

export const ModifyInstanceAttributeRequestSchema = t.Object(
  {
    SourceDestCheck: t.Optional(t.Intersect([AttributeBooleanValueSchema, t.Unknown()])),
    Attribute: t.Optional(t.Intersect([InstanceAttributeNameSchema, t.Unknown()])),
    BlockDeviceMappings: t.Optional(
      t.Intersect([InstanceBlockDeviceMappingSpecificationListSchema, t.Unknown()]),
    ),
    DisableApiTermination: t.Optional(t.Intersect([AttributeBooleanValueSchema, t.Unknown()])),
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    EbsOptimized: t.Optional(t.Intersect([AttributeBooleanValueSchema, t.Unknown()])),
    EnaSupport: t.Optional(t.Intersect([AttributeBooleanValueSchema, t.Unknown()])),
    Groups: t.Optional(t.Intersect([GroupIdStringListSchema, t.Unknown()])),
    InstanceId: t.Intersect([InstanceIdSchema, t.Unknown()]),
    InstanceInitiatedShutdownBehavior: t.Optional(t.Intersect([AttributeValueSchema, t.Unknown()])),
    InstanceType: t.Optional(t.Intersect([AttributeValueSchema, t.Unknown()])),
    Kernel: t.Optional(t.Intersect([AttributeValueSchema, t.Unknown()])),
    Ramdisk: t.Optional(t.Intersect([AttributeValueSchema, t.Unknown()])),
    SriovNetSupport: t.Optional(t.Intersect([AttributeValueSchema, t.Unknown()])),
    UserData: t.Optional(t.Intersect([BlobAttributeValueSchema, t.Unknown()])),
    Value: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    DisableApiStop: t.Optional(t.Intersect([AttributeBooleanValueSchema, t.Unknown()])),
  },
  { title: 'ModifyInstanceAttributeRequest' },
)

export const ModifyInstanceCapacityReservationAttributesRequestSchema = t.Object(
  {
    InstanceId: t.Intersect([InstanceIdSchema, t.Unknown()]),
    CapacityReservationSpecification: t.Intersect([
      CapacityReservationSpecificationSchema,
      t.Unknown(),
    ]),
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  { title: 'ModifyInstanceCapacityReservationAttributesRequest' },
)

export const ModifyInstanceCreditSpecificationRequestSchema = t.Object(
  {
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    ClientToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    InstanceCreditSpecifications: t.Intersect([
      InstanceCreditSpecificationListRequestSchema,
      t.Unknown(),
    ]),
  },
  { title: 'ModifyInstanceCreditSpecificationRequest' },
)

export const ModifyInstanceEventStartTimeRequestSchema = t.Object(
  {
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    InstanceId: t.Intersect([InstanceIdSchema, t.Unknown()]),
    InstanceEventId: t.Intersect([StringSchema, t.Unknown()]),
    NotBefore: t.Intersect([DateTimeSchema, t.Unknown()]),
  },
  { title: 'ModifyInstanceEventStartTimeRequest' },
)

export const ModifyInstanceEventWindowRequestSchema = t.Object(
  {
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    Name: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    InstanceEventWindowId: t.Intersect([InstanceEventWindowIdSchema, t.Unknown()]),
    TimeRanges: t.Optional(
      t.Intersect([InstanceEventWindowTimeRangeRequestSetSchema, t.Unknown()]),
    ),
    CronExpression: t.Optional(t.Intersect([InstanceEventWindowCronExpressionSchema, t.Unknown()])),
  },
  { title: 'ModifyInstanceEventWindowRequest' },
)

export const ModifyInstanceMaintenanceOptionsRequestSchema = t.Object(
  {
    InstanceId: t.Intersect([InstanceIdSchema, t.Unknown()]),
    AutoRecovery: t.Optional(t.Intersect([InstanceAutoRecoveryStateSchema, t.Unknown()])),
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  { title: 'ModifyInstanceMaintenanceOptionsRequest' },
)

export const ModifyInstanceMetadataOptionsRequestSchema = t.Object(
  {
    InstanceId: t.Intersect([InstanceIdSchema, t.Unknown()]),
    HttpTokens: t.Optional(t.Intersect([HttpTokensStateSchema, t.Unknown()])),
    HttpPutResponseHopLimit: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    HttpEndpoint: t.Optional(t.Intersect([InstanceMetadataEndpointStateSchema, t.Unknown()])),
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    HttpProtocolIpv6: t.Optional(t.Intersect([InstanceMetadataProtocolStateSchema, t.Unknown()])),
    InstanceMetadataTags: t.Optional(t.Intersect([InstanceMetadataTagsStateSchema, t.Unknown()])),
  },
  { title: 'ModifyInstanceMetadataOptionsRequest' },
)

export const ModifyInstancePlacementRequestSchema = t.Object(
  {
    Affinity: t.Optional(t.Intersect([AffinitySchema, t.Unknown()])),
    GroupName: t.Optional(t.Intersect([PlacementGroupNameSchema, t.Unknown()])),
    HostId: t.Optional(t.Intersect([DedicatedHostIdSchema, t.Unknown()])),
    InstanceId: t.Intersect([InstanceIdSchema, t.Unknown()]),
    Tenancy: t.Optional(t.Intersect([HostTenancySchema, t.Unknown()])),
    PartitionNumber: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    HostResourceGroupArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    GroupId: t.Optional(t.Intersect([PlacementGroupIdSchema, t.Unknown()])),
  },
  { title: 'ModifyInstancePlacementRequest' },
)

export const ModifyIpamPoolRequestSchema = t.Object(
  {
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    IpamPoolId: t.Intersect([IpamPoolIdSchema, t.Unknown()]),
    Description: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    AutoImport: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    AllocationMinNetmaskLength: t.Optional(t.Intersect([IpamNetmaskLengthSchema, t.Unknown()])),
    AllocationMaxNetmaskLength: t.Optional(t.Intersect([IpamNetmaskLengthSchema, t.Unknown()])),
    AllocationDefaultNetmaskLength: t.Optional(t.Intersect([IpamNetmaskLengthSchema, t.Unknown()])),
    ClearAllocationDefaultNetmaskLength: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    AddAllocationResourceTags: t.Optional(
      t.Intersect([RequestIpamResourceTagListSchema, t.Unknown()]),
    ),
    RemoveAllocationResourceTags: t.Optional(
      t.Intersect([RequestIpamResourceTagListSchema, t.Unknown()]),
    ),
  },
  { title: 'ModifyIpamPoolRequest' },
)

export const RemoveIpamOperatingRegionSetSchema = t.Array(RemoveIpamOperatingRegionSchema, {
  minItems: 0,
  maxItems: 50,
})

export const ModifyIpamRequestSchema = t.Object(
  {
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    IpamId: t.Intersect([IpamIdSchema, t.Unknown()]),
    Description: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    AddOperatingRegions: t.Optional(t.Intersect([AddIpamOperatingRegionSetSchema, t.Unknown()])),
    RemoveOperatingRegions: t.Optional(
      t.Intersect([RemoveIpamOperatingRegionSetSchema, t.Unknown()]),
    ),
  },
  { title: 'ModifyIpamRequest' },
)

export const ModifyIpamResourceCidrRequestSchema = t.Object(
  {
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    ResourceId: t.Intersect([StringSchema, t.Unknown()]),
    ResourceCidr: t.Intersect([StringSchema, t.Unknown()]),
    ResourceRegion: t.Intersect([StringSchema, t.Unknown()]),
    CurrentIpamScopeId: t.Intersect([IpamScopeIdSchema, t.Unknown()]),
    DestinationIpamScopeId: t.Optional(t.Intersect([IpamScopeIdSchema, t.Unknown()])),
    Monitored: t.Intersect([BooleanSchema, t.Unknown()]),
  },
  { title: 'ModifyIpamResourceCidrRequest' },
)

export const ModifyIpamResourceDiscoveryRequestSchema = t.Object(
  {
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    IpamResourceDiscoveryId: t.Intersect([IpamResourceDiscoveryIdSchema, t.Unknown()]),
    Description: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    AddOperatingRegions: t.Optional(t.Intersect([AddIpamOperatingRegionSetSchema, t.Unknown()])),
    RemoveOperatingRegions: t.Optional(
      t.Intersect([RemoveIpamOperatingRegionSetSchema, t.Unknown()]),
    ),
  },
  { title: 'ModifyIpamResourceDiscoveryRequest' },
)

export const ModifyIpamScopeRequestSchema = t.Object(
  {
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    IpamScopeId: t.Intersect([IpamScopeIdSchema, t.Unknown()]),
    Description: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { title: 'ModifyIpamScopeRequest' },
)

export const ModifyLaunchTemplateRequestSchema = t.Object(
  {
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    ClientToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    LaunchTemplateId: t.Optional(t.Intersect([LaunchTemplateIdSchema, t.Unknown()])),
    LaunchTemplateName: t.Optional(t.Intersect([LaunchTemplateNameSchema, t.Unknown()])),
    DefaultVersion: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { title: 'ModifyLaunchTemplateRequest' },
)

export const ModifyLocalGatewayRouteRequestSchema = t.Object(
  {
    DestinationCidrBlock: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    LocalGatewayRouteTableId: t.Intersect([LocalGatewayRoutetableIdSchema, t.Unknown()]),
    LocalGatewayVirtualInterfaceGroupId: t.Optional(
      t.Intersect([LocalGatewayVirtualInterfaceGroupIdSchema, t.Unknown()]),
    ),
    NetworkInterfaceId: t.Optional(t.Intersect([NetworkInterfaceIdSchema, t.Unknown()])),
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    DestinationPrefixListId: t.Optional(t.Intersect([PrefixListResourceIdSchema, t.Unknown()])),
  },
  { title: 'ModifyLocalGatewayRouteRequest' },
)

export const RemovePrefixListEntriesSchema = t.Array(RemovePrefixListEntrySchema, {
  minItems: 0,
  maxItems: 100,
})

export const ModifyManagedPrefixListRequestSchema = t.Object(
  {
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    PrefixListId: t.Intersect([PrefixListResourceIdSchema, t.Unknown()]),
    CurrentVersion: t.Optional(t.Intersect([LongSchema, t.Unknown()])),
    PrefixListName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    AddEntries: t.Optional(t.Intersect([AddPrefixListEntriesSchema, t.Unknown()])),
    RemoveEntries: t.Optional(t.Intersect([RemovePrefixListEntriesSchema, t.Unknown()])),
    MaxEntries: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
  },
  { title: 'ModifyManagedPrefixListRequest' },
)

export const NetworkInterfaceAttachmentChangesSchema = t.Object(
  {
    AttachmentId: t.Optional(t.Intersect([NetworkInterfaceAttachmentIdSchema, t.Unknown()])),
    DeleteOnTermination: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  { description: 'Describes an attachment change.' },
)

export const ModifyNetworkInterfaceAttributeRequestSchema = t.Object(
  {
    Attachment: t.Optional(t.Intersect([NetworkInterfaceAttachmentChangesSchema, t.Unknown()])),
    Description: t.Optional(t.Intersect([AttributeValueSchema, t.Unknown()])),
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    Groups: t.Optional(t.Intersect([SecurityGroupIdStringListSchema, t.Unknown()])),
    NetworkInterfaceId: t.Intersect([NetworkInterfaceIdSchema, t.Unknown()]),
    SourceDestCheck: t.Optional(t.Intersect([AttributeBooleanValueSchema, t.Unknown()])),
    EnaSrdSpecification: t.Optional(t.Intersect([EnaSrdSpecificationSchema, t.Unknown()])),
  },
  {
    title: 'ModifyNetworkInterfaceAttributeRequest',
    description: 'Contains the parameters for ModifyNetworkInterfaceAttribute.',
  },
)

export const ModifyPrivateDnsNameOptionsRequestSchema = t.Object(
  {
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    InstanceId: t.Intersect([InstanceIdSchema, t.Unknown()]),
    PrivateDnsHostnameType: t.Optional(t.Intersect([HostnameTypeSchema, t.Unknown()])),
    EnableResourceNameDnsARecord: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    EnableResourceNameDnsAAAARecord: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  { title: 'ModifyPrivateDnsNameOptionsRequest' },
)

export const ReservedInstancesConfigurationListSchema = t.Array(
  t.Intersect([ReservedInstancesConfigurationSchema, t.Unknown()]),
)

export const ModifyReservedInstancesRequestSchema = t.Object(
  {
    ReservedInstancesIds: t.Intersect([ReservedInstancesIdStringListSchema, t.Unknown()]),
    ClientToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    TargetConfigurations: t.Intersect([ReservedInstancesConfigurationListSchema, t.Unknown()]),
  },
  {
    title: 'ModifyReservedInstancesRequest',
    description: 'Contains the parameters for ModifyReservedInstances.',
  },
)

export const SecurityGroupRuleUpdateListSchema = t.Array(
  t.Intersect([SecurityGroupRuleUpdateSchema, t.Unknown()]),
)

export const ModifySecurityGroupRulesRequestSchema = t.Object(
  {
    GroupId: t.Intersect([SecurityGroupIdSchema, t.Unknown()]),
    SecurityGroupRules: t.Intersect([SecurityGroupRuleUpdateListSchema, t.Unknown()]),
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  { title: 'ModifySecurityGroupRulesRequest' },
)

export const ModifySnapshotAttributeRequestSchema = t.Object(
  {
    Attribute: t.Optional(t.Intersect([SnapshotAttributeNameSchema, t.Unknown()])),
    CreateVolumePermission: t.Optional(
      t.Intersect([CreateVolumePermissionModificationsSchema, t.Unknown()]),
    ),
    GroupNames: t.Optional(t.Intersect([GroupNameStringListSchema, t.Unknown()])),
    OperationType: t.Optional(t.Intersect([OperationTypeSchema, t.Unknown()])),
    SnapshotId: t.Intersect([SnapshotIdSchema, t.Unknown()]),
    UserIds: t.Optional(t.Intersect([UserIdStringListSchema, t.Unknown()])),
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  { title: 'ModifySnapshotAttributeRequest' },
)

export const TargetStorageTierSchema = t.Literal('archive')

export const ModifySnapshotTierRequestSchema = t.Object(
  {
    SnapshotId: t.Intersect([SnapshotIdSchema, t.Unknown()]),
    StorageTier: t.Optional(t.Intersect([TargetStorageTierSchema, t.Unknown()])),
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  { title: 'ModifySnapshotTierRequest' },
)

export const ModifySpotFleetRequestRequestSchema = t.Object(
  {
    ExcessCapacityTerminationPolicy: t.Optional(
      t.Intersect([ExcessCapacityTerminationPolicySchema, t.Unknown()]),
    ),
    LaunchTemplateConfigs: t.Optional(t.Intersect([LaunchTemplateConfigListSchema, t.Unknown()])),
    SpotFleetRequestId: t.Intersect([SpotFleetRequestIdSchema, t.Unknown()]),
    TargetCapacity: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    OnDemandTargetCapacity: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    Context: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  {
    title: 'ModifySpotFleetRequestRequest',
    description: 'Contains the parameters for ModifySpotFleetRequest.',
  },
)

export const ModifySubnetAttributeRequestSchema = t.Object(
  {
    AssignIpv6AddressOnCreation: t.Optional(
      t.Intersect([AttributeBooleanValueSchema, t.Unknown()]),
    ),
    MapPublicIpOnLaunch: t.Optional(t.Intersect([AttributeBooleanValueSchema, t.Unknown()])),
    SubnetId: t.Intersect([SubnetIdSchema, t.Unknown()]),
    MapCustomerOwnedIpOnLaunch: t.Optional(t.Intersect([AttributeBooleanValueSchema, t.Unknown()])),
    CustomerOwnedIpv4Pool: t.Optional(t.Intersect([CoipPoolIdSchema, t.Unknown()])),
    EnableDns64: t.Optional(t.Intersect([AttributeBooleanValueSchema, t.Unknown()])),
    PrivateDnsHostnameTypeOnLaunch: t.Optional(t.Intersect([HostnameTypeSchema, t.Unknown()])),
    EnableResourceNameDnsARecordOnLaunch: t.Optional(
      t.Intersect([AttributeBooleanValueSchema, t.Unknown()]),
    ),
    EnableResourceNameDnsAAAARecordOnLaunch: t.Optional(
      t.Intersect([AttributeBooleanValueSchema, t.Unknown()]),
    ),
    EnableLniAtDeviceIndex: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    DisableLniAtDeviceIndex: t.Optional(t.Intersect([AttributeBooleanValueSchema, t.Unknown()])),
  },
  { title: 'ModifySubnetAttributeRequest' },
)

export const ModifyTrafficMirrorFilterNetworkServicesRequestSchema = t.Object(
  {
    TrafficMirrorFilterId: t.Intersect([TrafficMirrorFilterIdSchema, t.Unknown()]),
    AddNetworkServices: t.Optional(
      t.Intersect([TrafficMirrorNetworkServiceListSchema, t.Unknown()]),
    ),
    RemoveNetworkServices: t.Optional(
      t.Intersect([TrafficMirrorNetworkServiceListSchema, t.Unknown()]),
    ),
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  { title: 'ModifyTrafficMirrorFilterNetworkServicesRequest' },
)

export const TrafficMirrorFilterRuleFieldListSchema = t.Array(TrafficMirrorFilterRuleFieldSchema)

export const ModifyTrafficMirrorFilterRuleRequestSchema = t.Object(
  {
    TrafficMirrorFilterRuleId: t.Intersect([
      TrafficMirrorFilterRuleIdWithResolverSchema,
      t.Unknown(),
    ]),
    TrafficDirection: t.Optional(t.Intersect([TrafficDirectionSchema, t.Unknown()])),
    RuleNumber: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    RuleAction: t.Optional(t.Intersect([TrafficMirrorRuleActionSchema, t.Unknown()])),
    DestinationPortRange: t.Optional(
      t.Intersect([TrafficMirrorPortRangeRequestSchema, t.Unknown()]),
    ),
    SourcePortRange: t.Optional(t.Intersect([TrafficMirrorPortRangeRequestSchema, t.Unknown()])),
    Protocol: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    DestinationCidrBlock: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    SourceCidrBlock: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Description: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    RemoveFields: t.Optional(t.Intersect([TrafficMirrorFilterRuleFieldListSchema, t.Unknown()])),
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  { title: 'ModifyTrafficMirrorFilterRuleRequest' },
)

export const TrafficMirrorSessionFieldListSchema = t.Array(TrafficMirrorSessionFieldSchema)

export const ModifyTrafficMirrorSessionRequestSchema = t.Object(
  {
    TrafficMirrorSessionId: t.Intersect([TrafficMirrorSessionIdSchema, t.Unknown()]),
    TrafficMirrorTargetId: t.Optional(t.Intersect([TrafficMirrorTargetIdSchema, t.Unknown()])),
    TrafficMirrorFilterId: t.Optional(t.Intersect([TrafficMirrorFilterIdSchema, t.Unknown()])),
    PacketLength: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    SessionNumber: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    VirtualNetworkId: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    Description: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    RemoveFields: t.Optional(t.Intersect([TrafficMirrorSessionFieldListSchema, t.Unknown()])),
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  { title: 'ModifyTrafficMirrorSessionRequest' },
)

export const ModifyTransitGatewayOptionsSchema = t.Object(
  {
    AddTransitGatewayCidrBlocks: t.Optional(
      t.Intersect([TransitGatewayCidrBlockStringListSchema, t.Unknown()]),
    ),
    RemoveTransitGatewayCidrBlocks: t.Optional(
      t.Intersect([TransitGatewayCidrBlockStringListSchema, t.Unknown()]),
    ),
    VpnEcmpSupport: t.Optional(t.Intersect([VpnEcmpSupportValueSchema, t.Unknown()])),
    DnsSupport: t.Optional(t.Intersect([DnsSupportValueSchema, t.Unknown()])),
    AutoAcceptSharedAttachments: t.Optional(
      t.Intersect([AutoAcceptSharedAttachmentsValueSchema, t.Unknown()]),
    ),
    DefaultRouteTableAssociation: t.Optional(
      t.Intersect([DefaultRouteTableAssociationValueSchema, t.Unknown()]),
    ),
    AssociationDefaultRouteTableId: t.Optional(
      t.Intersect([TransitGatewayRouteTableIdSchema, t.Unknown()]),
    ),
    DefaultRouteTablePropagation: t.Optional(
      t.Intersect([DefaultRouteTablePropagationValueSchema, t.Unknown()]),
    ),
    PropagationDefaultRouteTableId: t.Optional(
      t.Intersect([TransitGatewayRouteTableIdSchema, t.Unknown()]),
    ),
    AmazonSideAsn: t.Optional(t.Intersect([LongSchema, t.Unknown()])),
  },
  { description: 'The transit gateway options.' },
)

export const ModifyTransitGatewayPrefixListReferenceRequestSchema = t.Object(
  {
    TransitGatewayRouteTableId: t.Intersect([TransitGatewayRouteTableIdSchema, t.Unknown()]),
    PrefixListId: t.Intersect([PrefixListResourceIdSchema, t.Unknown()]),
    TransitGatewayAttachmentId: t.Optional(
      t.Intersect([TransitGatewayAttachmentIdSchema, t.Unknown()]),
    ),
    Blackhole: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  { title: 'ModifyTransitGatewayPrefixListReferenceRequest' },
)

export const ModifyTransitGatewayRequestSchema = t.Object(
  {
    TransitGatewayId: t.Intersect([TransitGatewayIdSchema, t.Unknown()]),
    Description: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Options: t.Optional(t.Intersect([ModifyTransitGatewayOptionsSchema, t.Unknown()])),
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  { title: 'ModifyTransitGatewayRequest' },
)

export const ModifyTransitGatewayVpcAttachmentRequestOptionsSchema = t.Object(
  {
    DnsSupport: t.Optional(t.Intersect([DnsSupportValueSchema, t.Unknown()])),
    Ipv6Support: t.Optional(t.Intersect([Ipv6SupportValueSchema, t.Unknown()])),
    ApplianceModeSupport: t.Optional(t.Intersect([ApplianceModeSupportValueSchema, t.Unknown()])),
  },
  { description: 'Describes the options for a VPC attachment.' },
)

export const ModifyTransitGatewayVpcAttachmentRequestSchema = t.Object(
  {
    TransitGatewayAttachmentId: t.Intersect([TransitGatewayAttachmentIdSchema, t.Unknown()]),
    AddSubnetIds: t.Optional(t.Intersect([TransitGatewaySubnetIdListSchema, t.Unknown()])),
    RemoveSubnetIds: t.Optional(t.Intersect([TransitGatewaySubnetIdListSchema, t.Unknown()])),
    Options: t.Optional(
      t.Intersect([ModifyTransitGatewayVpcAttachmentRequestOptionsSchema, t.Unknown()]),
    ),
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  { title: 'ModifyTransitGatewayVpcAttachmentRequest' },
)

export const ModifyVerifiedAccessEndpointEniOptionsSchema = t.Object(
  {
    Protocol: t.Optional(t.Intersect([VerifiedAccessEndpointProtocolSchema, t.Unknown()])),
    Port: t.Optional(t.Intersect([VerifiedAccessEndpointPortNumberSchema, t.Unknown()])),
  },
  { description: 'Options for a network-interface type Verified Access endpoint.' },
)

export const ModifyVerifiedAccessEndpointLoadBalancerOptionsSchema = t.Object(
  {
    SubnetIds: t.Optional(
      t.Intersect([ModifyVerifiedAccessEndpointSubnetIdListSchema, t.Unknown()]),
    ),
    Protocol: t.Optional(t.Intersect([VerifiedAccessEndpointProtocolSchema, t.Unknown()])),
    Port: t.Optional(t.Intersect([VerifiedAccessEndpointPortNumberSchema, t.Unknown()])),
  },
  {
    description:
      'Describes a load balancer when creating an Amazon Web Services Verified Access endpoint using the <code>load-balancer</code> type.',
  },
)

export const ModifyVerifiedAccessEndpointPolicyRequestSchema = t.Object(
  {
    VerifiedAccessEndpointId: t.Intersect([VerifiedAccessEndpointIdSchema, t.Unknown()]),
    PolicyEnabled: t.Intersect([BooleanSchema, t.Unknown()]),
    PolicyDocument: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ClientToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  { title: 'ModifyVerifiedAccessEndpointPolicyRequest' },
)

export const ModifyVerifiedAccessEndpointRequestSchema = t.Object(
  {
    VerifiedAccessEndpointId: t.Intersect([VerifiedAccessEndpointIdSchema, t.Unknown()]),
    VerifiedAccessGroupId: t.Optional(t.Intersect([VerifiedAccessGroupIdSchema, t.Unknown()])),
    LoadBalancerOptions: t.Optional(
      t.Intersect([ModifyVerifiedAccessEndpointLoadBalancerOptionsSchema, t.Unknown()]),
    ),
    NetworkInterfaceOptions: t.Optional(
      t.Intersect([ModifyVerifiedAccessEndpointEniOptionsSchema, t.Unknown()]),
    ),
    Description: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ClientToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  { title: 'ModifyVerifiedAccessEndpointRequest' },
)

export const ModifyVerifiedAccessGroupPolicyRequestSchema = t.Object(
  {
    VerifiedAccessGroupId: t.Intersect([VerifiedAccessGroupIdSchema, t.Unknown()]),
    PolicyEnabled: t.Intersect([BooleanSchema, t.Unknown()]),
    PolicyDocument: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ClientToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  { title: 'ModifyVerifiedAccessGroupPolicyRequest' },
)

export const ModifyVerifiedAccessGroupRequestSchema = t.Object(
  {
    VerifiedAccessGroupId: t.Intersect([VerifiedAccessGroupIdSchema, t.Unknown()]),
    VerifiedAccessInstanceId: t.Optional(
      t.Intersect([VerifiedAccessInstanceIdSchema, t.Unknown()]),
    ),
    Description: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ClientToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  { title: 'ModifyVerifiedAccessGroupRequest' },
)

export const VerifiedAccessLogOptionsSchema = t.Object(
  {
    S3: t.Optional(t.Intersect([VerifiedAccessLogS3DestinationOptionsSchema, t.Unknown()])),
    CloudWatchLogs: t.Optional(
      t.Intersect([VerifiedAccessLogCloudWatchLogsDestinationOptionsSchema, t.Unknown()]),
    ),
    KinesisDataFirehose: t.Optional(
      t.Intersect([VerifiedAccessLogKinesisDataFirehoseDestinationOptionsSchema, t.Unknown()]),
    ),
  },
  { description: 'Describes the destinations for Verified Access logs.' },
)

export const ModifyVerifiedAccessInstanceLoggingConfigurationRequestSchema = t.Object(
  {
    VerifiedAccessInstanceId: t.Intersect([VerifiedAccessInstanceIdSchema, t.Unknown()]),
    AccessLogs: t.Intersect([VerifiedAccessLogOptionsSchema, t.Unknown()]),
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    ClientToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { title: 'ModifyVerifiedAccessInstanceLoggingConfigurationRequest' },
)

export const ModifyVerifiedAccessInstanceRequestSchema = t.Object(
  {
    VerifiedAccessInstanceId: t.Intersect([VerifiedAccessInstanceIdSchema, t.Unknown()]),
    Description: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    ClientToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { title: 'ModifyVerifiedAccessInstanceRequest' },
)

export const ModifyVerifiedAccessTrustProviderOidcOptionsSchema = t.Object(
  { Scope: t.Optional(t.Intersect([StringSchema, t.Unknown()])) },
  {
    description:
      'OpenID Connect options for an <code>oidc</code>-type, user-identity based trust provider.',
  },
)

export const ModifyVerifiedAccessTrustProviderRequestSchema = t.Object(
  {
    VerifiedAccessTrustProviderId: t.Intersect([VerifiedAccessTrustProviderIdSchema, t.Unknown()]),
    OidcOptions: t.Optional(
      t.Intersect([ModifyVerifiedAccessTrustProviderOidcOptionsSchema, t.Unknown()]),
    ),
    Description: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    ClientToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { title: 'ModifyVerifiedAccessTrustProviderRequest' },
)

export const ModifyVolumeAttributeRequestSchema = t.Object(
  {
    AutoEnableIO: t.Optional(t.Intersect([AttributeBooleanValueSchema, t.Unknown()])),
    VolumeId: t.Intersect([VolumeIdSchema, t.Unknown()]),
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  { title: 'ModifyVolumeAttributeRequest' },
)

export const ModifyVolumeRequestSchema = t.Object(
  {
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    VolumeId: t.Intersect([VolumeIdSchema, t.Unknown()]),
    Size: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    VolumeType: t.Optional(t.Intersect([VolumeTypeSchema, t.Unknown()])),
    Iops: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    Throughput: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    MultiAttachEnabled: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  { title: 'ModifyVolumeRequest' },
)

export const ModifyVpcAttributeRequestSchema = t.Object(
  {
    EnableDnsHostnames: t.Optional(t.Intersect([AttributeBooleanValueSchema, t.Unknown()])),
    EnableDnsSupport: t.Optional(t.Intersect([AttributeBooleanValueSchema, t.Unknown()])),
    VpcId: t.Intersect([VpcIdSchema, t.Unknown()]),
    EnableNetworkAddressUsageMetrics: t.Optional(
      t.Intersect([AttributeBooleanValueSchema, t.Unknown()]),
    ),
  },
  { title: 'ModifyVpcAttributeRequest' },
)

export const ModifyVpcEndpointConnectionNotificationRequestSchema = t.Object(
  {
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    ConnectionNotificationId: t.Intersect([ConnectionNotificationIdSchema, t.Unknown()]),
    ConnectionNotificationArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ConnectionEvents: t.Optional(t.Intersect([ValueStringListSchema, t.Unknown()])),
  },
  { title: 'ModifyVpcEndpointConnectionNotificationRequest' },
)

export const ModifyVpcEndpointRequestSchema = t.Object(
  {
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    VpcEndpointId: t.Intersect([VpcEndpointIdSchema, t.Unknown()]),
    ResetPolicy: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    PolicyDocument: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    AddRouteTableIds: t.Optional(t.Intersect([VpcEndpointRouteTableIdListSchema, t.Unknown()])),
    RemoveRouteTableIds: t.Optional(t.Intersect([VpcEndpointRouteTableIdListSchema, t.Unknown()])),
    AddSubnetIds: t.Optional(t.Intersect([VpcEndpointSubnetIdListSchema, t.Unknown()])),
    RemoveSubnetIds: t.Optional(t.Intersect([VpcEndpointSubnetIdListSchema, t.Unknown()])),
    AddSecurityGroupIds: t.Optional(
      t.Intersect([VpcEndpointSecurityGroupIdListSchema, t.Unknown()]),
    ),
    RemoveSecurityGroupIds: t.Optional(
      t.Intersect([VpcEndpointSecurityGroupIdListSchema, t.Unknown()]),
    ),
    IpAddressType: t.Optional(t.Intersect([IpAddressTypeSchema, t.Unknown()])),
    DnsOptions: t.Optional(t.Intersect([DnsOptionsSpecificationSchema, t.Unknown()])),
    PrivateDnsEnabled: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  { title: 'ModifyVpcEndpointRequest' },
)

export const ModifyVpcEndpointServiceConfigurationRequestSchema = t.Object(
  {
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    ServiceId: t.Intersect([VpcEndpointServiceIdSchema, t.Unknown()]),
    PrivateDnsName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    RemovePrivateDnsName: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    AcceptanceRequired: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    AddNetworkLoadBalancerArns: t.Optional(t.Intersect([ValueStringListSchema, t.Unknown()])),
    RemoveNetworkLoadBalancerArns: t.Optional(t.Intersect([ValueStringListSchema, t.Unknown()])),
    AddGatewayLoadBalancerArns: t.Optional(t.Intersect([ValueStringListSchema, t.Unknown()])),
    RemoveGatewayLoadBalancerArns: t.Optional(t.Intersect([ValueStringListSchema, t.Unknown()])),
    AddSupportedIpAddressTypes: t.Optional(t.Intersect([ValueStringListSchema, t.Unknown()])),
    RemoveSupportedIpAddressTypes: t.Optional(t.Intersect([ValueStringListSchema, t.Unknown()])),
  },
  { title: 'ModifyVpcEndpointServiceConfigurationRequest' },
)

export const ModifyVpcEndpointServicePayerResponsibilityRequestSchema = t.Object(
  {
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    ServiceId: t.Intersect([VpcEndpointServiceIdSchema, t.Unknown()]),
    PayerResponsibility: t.Intersect([PayerResponsibilitySchema, t.Unknown()]),
  },
  { title: 'ModifyVpcEndpointServicePayerResponsibilityRequest' },
)

export const ModifyVpcEndpointServicePermissionsRequestSchema = t.Object(
  {
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    ServiceId: t.Intersect([VpcEndpointServiceIdSchema, t.Unknown()]),
    AddAllowedPrincipals: t.Optional(t.Intersect([ValueStringListSchema, t.Unknown()])),
    RemoveAllowedPrincipals: t.Optional(t.Intersect([ValueStringListSchema, t.Unknown()])),
  },
  { title: 'ModifyVpcEndpointServicePermissionsRequest' },
)

export const PeeringConnectionOptionsRequestSchema = t.Object(
  {
    AllowDnsResolutionFromRemoteVpc: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    AllowEgressFromLocalClassicLinkToRemoteVpc: t.Optional(
      t.Intersect([BooleanSchema, t.Unknown()]),
    ),
    AllowEgressFromLocalVpcToRemoteClassicLink: t.Optional(
      t.Intersect([BooleanSchema, t.Unknown()]),
    ),
  },
  {
    description:
      '<note> <p>We are retiring EC2-Classic. We recommend that you migrate from EC2-Classic to a VPC. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/vpc-migrate.html">Migrate from EC2-Classic to a VPC</a> in the <i>Amazon Elastic Compute Cloud User Guide</i>.</p> </note> <p>The VPC peering connection options.</p>',
  },
)

export const ModifyVpcPeeringConnectionOptionsRequestSchema = t.Object(
  {
    AccepterPeeringConnectionOptions: t.Optional(
      t.Intersect([PeeringConnectionOptionsRequestSchema, t.Unknown()]),
    ),
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    RequesterPeeringConnectionOptions: t.Optional(
      t.Intersect([PeeringConnectionOptionsRequestSchema, t.Unknown()]),
    ),
    VpcPeeringConnectionId: t.Intersect([VpcPeeringConnectionIdSchema, t.Unknown()]),
  },
  { title: 'ModifyVpcPeeringConnectionOptionsRequest' },
)

export const VpcTenancySchema = t.Literal('default')

export const ModifyVpcTenancyRequestSchema = t.Object(
  {
    VpcId: t.Intersect([VpcIdSchema, t.Unknown()]),
    InstanceTenancy: t.Intersect([VpcTenancySchema, t.Unknown()]),
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  { title: 'ModifyVpcTenancyRequest' },
)

export const ModifyVpnConnectionOptionsRequestSchema = t.Object(
  {
    VpnConnectionId: t.Intersect([VpnConnectionIdSchema, t.Unknown()]),
    LocalIpv4NetworkCidr: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    RemoteIpv4NetworkCidr: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    LocalIpv6NetworkCidr: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    RemoteIpv6NetworkCidr: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  { title: 'ModifyVpnConnectionOptionsRequest' },
)

export const ModifyVpnConnectionRequestSchema = t.Object(
  {
    VpnConnectionId: t.Intersect([VpnConnectionIdSchema, t.Unknown()]),
    TransitGatewayId: t.Optional(t.Intersect([TransitGatewayIdSchema, t.Unknown()])),
    CustomerGatewayId: t.Optional(t.Intersect([CustomerGatewayIdSchema, t.Unknown()])),
    VpnGatewayId: t.Optional(t.Intersect([VpnGatewayIdSchema, t.Unknown()])),
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  { title: 'ModifyVpnConnectionRequest' },
)

export const ModifyVpnTunnelCertificateRequestSchema = t.Object(
  {
    VpnConnectionId: t.Intersect([VpnConnectionIdSchema, t.Unknown()]),
    VpnTunnelOutsideIpAddress: t.Intersect([StringSchema, t.Unknown()]),
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  { title: 'ModifyVpnTunnelCertificateRequest' },
)

export const ModifyVpnTunnelOptionsSpecificationSchema = t.Object(
  {
    TunnelInsideCidr: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    TunnelInsideIpv6Cidr: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    PreSharedKey: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Phase1LifetimeSeconds: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    Phase2LifetimeSeconds: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    RekeyMarginTimeSeconds: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    RekeyFuzzPercentage: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    ReplayWindowSize: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    DPDTimeoutSeconds: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    DPDTimeoutAction: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Phase1EncryptionAlgorithms: t.Optional(
      t.Intersect([Phase1EncryptionAlgorithmsRequestListSchema, t.Unknown()]),
    ),
    Phase2EncryptionAlgorithms: t.Optional(
      t.Intersect([Phase2EncryptionAlgorithmsRequestListSchema, t.Unknown()]),
    ),
    Phase1IntegrityAlgorithms: t.Optional(
      t.Intersect([Phase1IntegrityAlgorithmsRequestListSchema, t.Unknown()]),
    ),
    Phase2IntegrityAlgorithms: t.Optional(
      t.Intersect([Phase2IntegrityAlgorithmsRequestListSchema, t.Unknown()]),
    ),
    Phase1DHGroupNumbers: t.Optional(
      t.Intersect([Phase1DHGroupNumbersRequestListSchema, t.Unknown()]),
    ),
    Phase2DHGroupNumbers: t.Optional(
      t.Intersect([Phase2DHGroupNumbersRequestListSchema, t.Unknown()]),
    ),
    IKEVersions: t.Optional(t.Intersect([IKEVersionsRequestListSchema, t.Unknown()])),
    StartupAction: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    LogOptions: t.Optional(t.Intersect([VpnTunnelLogOptionsSpecificationSchema, t.Unknown()])),
    EnableTunnelLifecycleControl: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  { description: 'The Amazon Web Services Site-to-Site VPN tunnel options to modify.' },
)

export const ModifyVpnTunnelOptionsRequestSchema = t.Object(
  {
    VpnConnectionId: t.Intersect([VpnConnectionIdSchema, t.Unknown()]),
    VpnTunnelOutsideIpAddress: t.Intersect([StringSchema, t.Unknown()]),
    TunnelOptions: t.Intersect([ModifyVpnTunnelOptionsSpecificationSchema, t.Unknown()]),
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    SkipTunnelReplacement: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  { title: 'ModifyVpnTunnelOptionsRequest' },
)

export const MonitorInstancesRequestSchema = t.Object(
  {
    InstanceIds: t.Intersect([InstanceIdStringListSchema, t.Unknown()]),
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  { title: 'MonitorInstancesRequest' },
)

export const MoveAddressToVpcRequestSchema = t.Object(
  {
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    PublicIp: t.Intersect([StringSchema, t.Unknown()]),
  },
  { title: 'MoveAddressToVpcRequest' },
)

export const MoveByoipCidrToIpamRequestSchema = t.Object(
  {
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    Cidr: t.Intersect([StringSchema, t.Unknown()]),
    IpamPoolId: t.Intersect([IpamPoolIdSchema, t.Unknown()]),
    IpamPoolOwner: t.Intersect([StringSchema, t.Unknown()]),
  },
  { title: 'MoveByoipCidrToIpamRequest' },
)

export const NetworkAclAssociationIdSchema = t.String()

export const PrivateDnsNameOptionsRequestSchema = t.Object(
  {
    HostnameType: t.Optional(t.Intersect([HostnameTypeSchema, t.Unknown()])),
    EnableResourceNameDnsARecord: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    EnableResourceNameDnsAAAARecord: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  { description: 'Describes the options for instance hostnames.' },
)

export const ProvisionByoipCidrRequestSchema = t.Object(
  {
    Cidr: t.Intersect([StringSchema, t.Unknown()]),
    CidrAuthorizationContext: t.Optional(
      t.Intersect([CidrAuthorizationContextSchema, t.Unknown()]),
    ),
    PubliclyAdvertisable: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    Description: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    PoolTagSpecifications: t.Optional(t.Intersect([TagSpecificationListSchema, t.Unknown()])),
    MultiRegion: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  { title: 'ProvisionByoipCidrRequest' },
)

export const ProvisionIpamPoolCidrRequestSchema = t.Object(
  {
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    IpamPoolId: t.Intersect([IpamPoolIdSchema, t.Unknown()]),
    Cidr: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    CidrAuthorizationContext: t.Optional(
      t.Intersect([IpamCidrAuthorizationContextSchema, t.Unknown()]),
    ),
    NetmaskLength: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    ClientToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { title: 'ProvisionIpamPoolCidrRequest' },
)

export const ProvisionPublicIpv4PoolCidrRequestSchema = t.Object(
  {
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    IpamPoolId: t.Intersect([IpamPoolIdSchema, t.Unknown()]),
    PoolId: t.Intersect([Ipv4PoolEc2IdSchema, t.Unknown()]),
    NetmaskLength: t.Intersect([IntegerSchema, t.Unknown()]),
  },
  { title: 'ProvisionPublicIpv4PoolCidrRequest' },
)

export const PurchaseHostReservationRequestSchema = t.Object(
  {
    ClientToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    CurrencyCode: t.Optional(t.Intersect([CurrencyCodeValuesSchema, t.Unknown()])),
    HostIdSet: t.Intersect([RequestHostIdSetSchema, t.Unknown()]),
    LimitPrice: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    OfferingId: t.Intersect([OfferingIdSchema, t.Unknown()]),
    TagSpecifications: t.Optional(t.Intersect([TagSpecificationListSchema, t.Unknown()])),
  },
  { title: 'PurchaseHostReservationRequest' },
)

export const PurchaseRequestSetSchema = t.Array(t.Intersect([PurchaseRequestSchema, t.Unknown()]), {
  minItems: 1,
})

export const ReservedInstanceLimitPriceSchema = t.Object(
  {
    Amount: t.Optional(t.Intersect([DoubleSchema, t.Unknown()])),
    CurrencyCode: t.Optional(t.Intersect([CurrencyCodeValuesSchema, t.Unknown()])),
  },
  { description: 'Describes the limit price of a Reserved Instance offering.' },
)

export const PurchaseReservedInstancesOfferingRequestSchema = t.Object(
  {
    InstanceCount: t.Intersect([IntegerSchema, t.Unknown()]),
    ReservedInstancesOfferingId: t.Intersect([ReservedInstancesOfferingIdSchema, t.Unknown()]),
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    LimitPrice: t.Optional(t.Intersect([ReservedInstanceLimitPriceSchema, t.Unknown()])),
    PurchaseTime: t.Optional(t.Intersect([DateTimeSchema, t.Unknown()])),
  },
  {
    title: 'PurchaseReservedInstancesOfferingRequest',
    description: 'Contains the parameters for PurchaseReservedInstancesOffering.',
  },
)

export const PurchaseScheduledInstancesRequestSchema = t.Object(
  {
    ClientToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    PurchaseRequests: t.Intersect([PurchaseRequestSetSchema, t.Unknown()]),
  },
  {
    title: 'PurchaseScheduledInstancesRequest',
    description: 'Contains the parameters for PurchaseScheduledInstances.',
  },
)

export const ReasonCodesListSchema = t.Array(
  t.Intersect([ReportInstanceReasonCodesSchema, t.Unknown()]),
)

export const RebootInstancesRequestSchema = t.Object(
  {
    InstanceIds: t.Intersect([InstanceIdStringListSchema, t.Unknown()]),
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  { title: 'RebootInstancesRequest' },
)

export const StringTypeSchema = t.String({ minLength: 0, maxLength: 64000 })

export const RegisterImageRequestSchema = t.Object(
  {
    ImageLocation: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Architecture: t.Optional(t.Intersect([ArchitectureValuesSchema, t.Unknown()])),
    BlockDeviceMappings: t.Optional(
      t.Intersect([BlockDeviceMappingRequestListSchema, t.Unknown()]),
    ),
    Description: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    EnaSupport: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    KernelId: t.Optional(t.Intersect([KernelIdSchema, t.Unknown()])),
    Name: t.Intersect([StringSchema, t.Unknown()]),
    BillingProducts: t.Optional(t.Intersect([BillingProductListSchema, t.Unknown()])),
    RamdiskId: t.Optional(t.Intersect([RamdiskIdSchema, t.Unknown()])),
    RootDeviceName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    SriovNetSupport: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    VirtualizationType: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    BootMode: t.Optional(t.Intersect([BootModeValuesSchema, t.Unknown()])),
    TpmSupport: t.Optional(t.Intersect([TpmSupportValuesSchema, t.Unknown()])),
    UefiData: t.Optional(t.Intersect([StringTypeSchema, t.Unknown()])),
    ImdsSupport: t.Optional(t.Intersect([ImdsSupportValuesSchema, t.Unknown()])),
  },
  { title: 'RegisterImageRequest', description: 'Contains the parameters for RegisterImage.' },
)

export const RegisterInstanceTagAttributeRequestSchema = t.Object(
  {
    IncludeAllTagsOfInstance: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    InstanceTagKeys: t.Optional(t.Intersect([InstanceTagKeySetSchema, t.Unknown()])),
  },
  {
    description:
      'Information about the tag keys to register for the current Region. You can either specify individual tag keys or register all tag keys in the current Region. You must specify either <code>IncludeAllTagsOfInstance</code> or <code>InstanceTagKeys</code> in the request',
  },
)

export const RegisterInstanceEventNotificationAttributesRequestSchema = t.Object(
  {
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    InstanceTagAttribute: t.Optional(
      t.Intersect([RegisterInstanceTagAttributeRequestSchema, t.Unknown()]),
    ),
  },
  { title: 'RegisterInstanceEventNotificationAttributesRequest' },
)

export const RegisterTransitGatewayMulticastGroupMembersRequestSchema = t.Object(
  {
    TransitGatewayMulticastDomainId: t.Intersect([
      TransitGatewayMulticastDomainIdSchema,
      t.Unknown(),
    ]),
    GroupIpAddress: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    NetworkInterfaceIds: t.Intersect([TransitGatewayNetworkInterfaceIdListSchema, t.Unknown()]),
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  { title: 'RegisterTransitGatewayMulticastGroupMembersRequest' },
)

export const RegisterTransitGatewayMulticastGroupSourcesRequestSchema = t.Object(
  {
    TransitGatewayMulticastDomainId: t.Intersect([
      TransitGatewayMulticastDomainIdSchema,
      t.Unknown(),
    ]),
    GroupIpAddress: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    NetworkInterfaceIds: t.Intersect([TransitGatewayNetworkInterfaceIdListSchema, t.Unknown()]),
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  { title: 'RegisterTransitGatewayMulticastGroupSourcesRequest' },
)

export const RejectTransitGatewayMulticastDomainAssociationsRequestSchema = t.Object(
  {
    TransitGatewayMulticastDomainId: t.Optional(
      t.Intersect([TransitGatewayMulticastDomainIdSchema, t.Unknown()]),
    ),
    TransitGatewayAttachmentId: t.Optional(
      t.Intersect([TransitGatewayAttachmentIdSchema, t.Unknown()]),
    ),
    SubnetIds: t.Optional(t.Intersect([ValueStringListSchema, t.Unknown()])),
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  { title: 'RejectTransitGatewayMulticastDomainAssociationsRequest' },
)

export const RejectTransitGatewayPeeringAttachmentRequestSchema = t.Object(
  {
    TransitGatewayAttachmentId: t.Intersect([TransitGatewayAttachmentIdSchema, t.Unknown()]),
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  { title: 'RejectTransitGatewayPeeringAttachmentRequest' },
)

export const RejectTransitGatewayVpcAttachmentRequestSchema = t.Object(
  {
    TransitGatewayAttachmentId: t.Intersect([TransitGatewayAttachmentIdSchema, t.Unknown()]),
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  { title: 'RejectTransitGatewayVpcAttachmentRequest' },
)

export const RejectVpcEndpointConnectionsRequestSchema = t.Object(
  {
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    ServiceId: t.Intersect([VpcEndpointServiceIdSchema, t.Unknown()]),
    VpcEndpointIds: t.Intersect([VpcEndpointIdListSchema, t.Unknown()]),
  },
  { title: 'RejectVpcEndpointConnectionsRequest' },
)

export const RejectVpcPeeringConnectionRequestSchema = t.Object(
  {
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    VpcPeeringConnectionId: t.Intersect([VpcPeeringConnectionIdSchema, t.Unknown()]),
  },
  { title: 'RejectVpcPeeringConnectionRequest' },
)

export const ReleaseAddressRequestSchema = t.Object(
  {
    AllocationId: t.Optional(t.Intersect([AllocationIdSchema, t.Unknown()])),
    PublicIp: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    NetworkBorderGroup: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  { title: 'ReleaseAddressRequest' },
)

export const ReleaseHostsRequestSchema = t.Object(
  { HostIds: t.Intersect([RequestHostIdListSchema, t.Unknown()]) },
  { title: 'ReleaseHostsRequest' },
)

export const ReleaseIpamPoolAllocationRequestSchema = t.Object(
  {
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    IpamPoolId: t.Intersect([IpamPoolIdSchema, t.Unknown()]),
    Cidr: t.Intersect([StringSchema, t.Unknown()]),
    IpamPoolAllocationId: t.Intersect([IpamPoolAllocationIdSchema, t.Unknown()]),
  },
  { title: 'ReleaseIpamPoolAllocationRequest' },
)

export const ReplaceIamInstanceProfileAssociationRequestSchema = t.Object(
  {
    IamInstanceProfile: t.Intersect([IamInstanceProfileSpecificationSchema, t.Unknown()]),
    AssociationId: t.Intersect([IamInstanceProfileAssociationIdSchema, t.Unknown()]),
  },
  { title: 'ReplaceIamInstanceProfileAssociationRequest' },
)

export const ReplaceNetworkAclAssociationRequestSchema = t.Object(
  {
    AssociationId: t.Intersect([NetworkAclAssociationIdSchema, t.Unknown()]),
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    NetworkAclId: t.Intersect([NetworkAclIdSchema, t.Unknown()]),
  },
  { title: 'ReplaceNetworkAclAssociationRequest' },
)

export const ReplaceNetworkAclEntryRequestSchema = t.Object(
  {
    CidrBlock: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    Egress: t.Intersect([BooleanSchema, t.Unknown()]),
    IcmpTypeCode: t.Optional(t.Intersect([IcmpTypeCodeSchema, t.Unknown()])),
    Ipv6CidrBlock: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    NetworkAclId: t.Intersect([NetworkAclIdSchema, t.Unknown()]),
    PortRange: t.Optional(t.Intersect([PortRangeSchema, t.Unknown()])),
    Protocol: t.Intersect([StringSchema, t.Unknown()]),
    RuleAction: t.Intersect([RuleActionSchema, t.Unknown()]),
    RuleNumber: t.Intersect([IntegerSchema, t.Unknown()]),
  },
  { title: 'ReplaceNetworkAclEntryRequest' },
)

export const ReplaceRouteRequestSchema = t.Object(
  {
    DestinationCidrBlock: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    DestinationIpv6CidrBlock: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    DestinationPrefixListId: t.Optional(t.Intersect([PrefixListResourceIdSchema, t.Unknown()])),
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    VpcEndpointId: t.Optional(t.Intersect([VpcEndpointIdSchema, t.Unknown()])),
    EgressOnlyInternetGatewayId: t.Optional(
      t.Intersect([EgressOnlyInternetGatewayIdSchema, t.Unknown()]),
    ),
    GatewayId: t.Optional(t.Intersect([RouteGatewayIdSchema, t.Unknown()])),
    InstanceId: t.Optional(t.Intersect([InstanceIdSchema, t.Unknown()])),
    LocalTarget: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    NatGatewayId: t.Optional(t.Intersect([NatGatewayIdSchema, t.Unknown()])),
    TransitGatewayId: t.Optional(t.Intersect([TransitGatewayIdSchema, t.Unknown()])),
    LocalGatewayId: t.Optional(t.Intersect([LocalGatewayIdSchema, t.Unknown()])),
    CarrierGatewayId: t.Optional(t.Intersect([CarrierGatewayIdSchema, t.Unknown()])),
    NetworkInterfaceId: t.Optional(t.Intersect([NetworkInterfaceIdSchema, t.Unknown()])),
    RouteTableId: t.Intersect([RouteTableIdSchema, t.Unknown()]),
    VpcPeeringConnectionId: t.Optional(t.Intersect([VpcPeeringConnectionIdSchema, t.Unknown()])),
    CoreNetworkArn: t.Optional(t.Intersect([CoreNetworkArnSchema, t.Unknown()])),
  },
  { title: 'ReplaceRouteRequest' },
)

export const ReplaceRouteTableAssociationRequestSchema = t.Object(
  {
    AssociationId: t.Intersect([RouteTableAssociationIdSchema, t.Unknown()]),
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    RouteTableId: t.Intersect([RouteTableIdSchema, t.Unknown()]),
  },
  { title: 'ReplaceRouteTableAssociationRequest' },
)

export const ReplaceTransitGatewayRouteRequestSchema = t.Object(
  {
    DestinationCidrBlock: t.Intersect([StringSchema, t.Unknown()]),
    TransitGatewayRouteTableId: t.Intersect([TransitGatewayRouteTableIdSchema, t.Unknown()]),
    TransitGatewayAttachmentId: t.Optional(
      t.Intersect([TransitGatewayAttachmentIdSchema, t.Unknown()]),
    ),
    Blackhole: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  { title: 'ReplaceTransitGatewayRouteRequest' },
)

export const ReplaceVpnTunnelRequestSchema = t.Object(
  {
    VpnConnectionId: t.Intersect([VpnConnectionIdSchema, t.Unknown()]),
    VpnTunnelOutsideIpAddress: t.Intersect([StringSchema, t.Unknown()]),
    ApplyPendingMaintenance: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  { title: 'ReplaceVpnTunnelRequest' },
)

export const ReportStatusTypeSchema = t.UnionEnum(['ok', 'impaired'], { default: undefined })

export const ReportInstanceStatusRequestSchema = t.Object(
  {
    Description: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    EndTime: t.Optional(t.Intersect([DateTimeSchema, t.Unknown()])),
    Instances: t.Intersect([InstanceIdStringListSchema, t.Unknown()]),
    ReasonCodes: t.Intersect([ReasonCodesListSchema, t.Unknown()]),
    StartTime: t.Optional(t.Intersect([DateTimeSchema, t.Unknown()])),
    Status: t.Intersect([ReportStatusTypeSchema, t.Unknown()]),
  },
  { title: 'ReportInstanceStatusRequest' },
)

export const RequestSpotFleetRequestSchema = t.Object(
  {
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    SpotFleetRequestConfig: t.Intersect([SpotFleetRequestConfigDataSchema, t.Unknown()]),
  },
  {
    title: 'RequestSpotFleetRequest',
    description: 'Contains the parameters for RequestSpotFleet.',
  },
)

export const RequestSpotLaunchSpecificationSchema = t.Object(
  {
    SecurityGroupIds: t.Optional(
      t.Intersect([RequestSpotLaunchSpecificationSecurityGroupIdListSchema, t.Unknown()]),
    ),
    SecurityGroups: t.Optional(
      t.Intersect([RequestSpotLaunchSpecificationSecurityGroupListSchema, t.Unknown()]),
    ),
    AddressingType: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    BlockDeviceMappings: t.Optional(t.Intersect([BlockDeviceMappingListSchema, t.Unknown()])),
    EbsOptimized: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    IamInstanceProfile: t.Optional(
      t.Intersect([IamInstanceProfileSpecificationSchema, t.Unknown()]),
    ),
    ImageId: t.Optional(t.Intersect([ImageIdSchema, t.Unknown()])),
    InstanceType: t.Optional(t.Intersect([InstanceTypeSchema, t.Unknown()])),
    KernelId: t.Optional(t.Intersect([KernelIdSchema, t.Unknown()])),
    KeyName: t.Optional(t.Intersect([KeyPairNameSchema, t.Unknown()])),
    Monitoring: t.Optional(t.Intersect([RunInstancesMonitoringEnabledSchema, t.Unknown()])),
    NetworkInterfaces: t.Optional(
      t.Intersect([InstanceNetworkInterfaceSpecificationListSchema, t.Unknown()]),
    ),
    Placement: t.Optional(t.Intersect([SpotPlacementSchema, t.Unknown()])),
    RamdiskId: t.Optional(t.Intersect([RamdiskIdSchema, t.Unknown()])),
    SubnetId: t.Optional(t.Intersect([SubnetIdSchema, t.Unknown()])),
    UserData: t.Optional(t.Intersect([SensitiveUserDataSchema, t.Unknown()])),
  },
  { description: 'Describes the launch specification for an instance.' },
)

export const RequestSpotInstancesRequestSchema = t.Object(
  {
    AvailabilityZoneGroup: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    BlockDurationMinutes: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    ClientToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    InstanceCount: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    LaunchGroup: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    LaunchSpecification: t.Optional(
      t.Intersect([RequestSpotLaunchSpecificationSchema, t.Unknown()]),
    ),
    SpotPrice: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Type: t.Optional(t.Intersect([SpotInstanceTypeSchema, t.Unknown()])),
    ValidFrom: t.Optional(t.Intersect([DateTimeSchema, t.Unknown()])),
    ValidUntil: t.Optional(t.Intersect([DateTimeSchema, t.Unknown()])),
    TagSpecifications: t.Optional(t.Intersect([TagSpecificationListSchema, t.Unknown()])),
    InstanceInterruptionBehavior: t.Optional(
      t.Intersect([InstanceInterruptionBehaviorSchema, t.Unknown()]),
    ),
  },
  {
    title: 'RequestSpotInstancesRequest',
    description: 'Contains the parameters for RequestSpotInstances.',
  },
)

export const ResetAddressAttributeRequestSchema = t.Object(
  {
    AllocationId: t.Intersect([AllocationIdSchema, t.Unknown()]),
    Attribute: t.Intersect([AddressAttributeNameSchema, t.Unknown()]),
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  { title: 'ResetAddressAttributeRequest' },
)

export const ResetEbsDefaultKmsKeyIdRequestSchema = t.Object(
  { DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])) },
  { title: 'ResetEbsDefaultKmsKeyIdRequest' },
)

export const ResetFpgaImageAttributeNameSchema = t.Literal('loadPermission')

export const ResetFpgaImageAttributeRequestSchema = t.Object(
  {
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    FpgaImageId: t.Intersect([FpgaImageIdSchema, t.Unknown()]),
    Attribute: t.Optional(t.Intersect([ResetFpgaImageAttributeNameSchema, t.Unknown()])),
  },
  { title: 'ResetFpgaImageAttributeRequest' },
)

export const ResetImageAttributeNameSchema = t.Literal('launchPermission')

export const ResetImageAttributeRequestSchema = t.Object(
  {
    Attribute: t.Intersect([ResetImageAttributeNameSchema, t.Unknown()]),
    ImageId: t.Intersect([ImageIdSchema, t.Unknown()]),
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  {
    title: 'ResetImageAttributeRequest',
    description: 'Contains the parameters for ResetImageAttribute.',
  },
)

export const ResetInstanceAttributeRequestSchema = t.Object(
  {
    Attribute: t.Intersect([InstanceAttributeNameSchema, t.Unknown()]),
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    InstanceId: t.Intersect([InstanceIdSchema, t.Unknown()]),
  },
  { title: 'ResetInstanceAttributeRequest' },
)

export const ResetNetworkInterfaceAttributeRequestSchema = t.Object(
  {
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    NetworkInterfaceId: t.Intersect([NetworkInterfaceIdSchema, t.Unknown()]),
    SourceDestCheck: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  {
    title: 'ResetNetworkInterfaceAttributeRequest',
    description: 'Contains the parameters for ResetNetworkInterfaceAttribute.',
  },
)

export const ResetSnapshotAttributeRequestSchema = t.Object(
  {
    Attribute: t.Intersect([SnapshotAttributeNameSchema, t.Unknown()]),
    SnapshotId: t.Intersect([SnapshotIdSchema, t.Unknown()]),
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  { title: 'ResetSnapshotAttributeRequest' },
)

export const RestoreAddressToClassicRequestSchema = t.Object(
  {
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    PublicIp: t.Intersect([StringSchema, t.Unknown()]),
  },
  { title: 'RestoreAddressToClassicRequest' },
)

export const RestoreImageFromRecycleBinRequestSchema = t.Object(
  {
    ImageId: t.Intersect([ImageIdSchema, t.Unknown()]),
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  { title: 'RestoreImageFromRecycleBinRequest' },
)

export const RestoreManagedPrefixListVersionRequestSchema = t.Object(
  {
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    PrefixListId: t.Intersect([PrefixListResourceIdSchema, t.Unknown()]),
    PreviousVersion: t.Intersect([LongSchema, t.Unknown()]),
    CurrentVersion: t.Intersect([LongSchema, t.Unknown()]),
  },
  { title: 'RestoreManagedPrefixListVersionRequest' },
)

export const RestoreSnapshotFromRecycleBinRequestSchema = t.Object(
  {
    SnapshotId: t.Intersect([SnapshotIdSchema, t.Unknown()]),
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  { title: 'RestoreSnapshotFromRecycleBinRequest' },
)

export const RestoreSnapshotTierRequestTemporaryRestoreDaysSchema = t.Integer({
  maximum: 9007199254740991,
})

export const RestoreSnapshotTierRequestSchema = t.Object(
  {
    SnapshotId: t.Intersect([SnapshotIdSchema, t.Unknown()]),
    TemporaryRestoreDays: t.Optional(
      t.Intersect([RestoreSnapshotTierRequestTemporaryRestoreDaysSchema, t.Unknown()]),
    ),
    PermanentRestore: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  { title: 'RestoreSnapshotTierRequest' },
)

export const RevokeClientVpnIngressRequestSchema = t.Object(
  {
    ClientVpnEndpointId: t.Intersect([ClientVpnEndpointIdSchema, t.Unknown()]),
    TargetNetworkCidr: t.Intersect([StringSchema, t.Unknown()]),
    AccessGroupId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    RevokeAllGroups: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  { title: 'RevokeClientVpnIngressRequest' },
)

export const RevokeSecurityGroupEgressRequestSchema = t.Object(
  {
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    GroupId: t.Intersect([SecurityGroupIdSchema, t.Unknown()]),
    IpPermissions: t.Optional(t.Intersect([IpPermissionListSchema, t.Unknown()])),
    SecurityGroupRuleIds: t.Optional(t.Intersect([SecurityGroupRuleIdListSchema, t.Unknown()])),
    CidrIp: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    FromPort: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    IpProtocol: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ToPort: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    SourceSecurityGroupName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    SourceSecurityGroupOwnerId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { title: 'RevokeSecurityGroupEgressRequest' },
)

export const RevokeSecurityGroupIngressRequestSchema = t.Object(
  {
    CidrIp: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    FromPort: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    GroupId: t.Optional(t.Intersect([SecurityGroupIdSchema, t.Unknown()])),
    GroupName: t.Optional(t.Intersect([SecurityGroupNameSchema, t.Unknown()])),
    IpPermissions: t.Optional(t.Intersect([IpPermissionListSchema, t.Unknown()])),
    IpProtocol: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    SourceSecurityGroupName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    SourceSecurityGroupOwnerId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ToPort: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    SecurityGroupRuleIds: t.Optional(t.Intersect([SecurityGroupRuleIdListSchema, t.Unknown()])),
  },
  { title: 'RevokeSecurityGroupIngressRequest' },
)

export const RunInstancesUserDataSchema = t.String()

export const RunInstancesRequestSchema = t.Object(
  {
    BlockDeviceMappings: t.Optional(
      t.Intersect([BlockDeviceMappingRequestListSchema, t.Unknown()]),
    ),
    ImageId: t.Optional(t.Intersect([ImageIdSchema, t.Unknown()])),
    InstanceType: t.Optional(t.Intersect([InstanceTypeSchema, t.Unknown()])),
    Ipv6AddressCount: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    Ipv6Addresses: t.Optional(t.Intersect([InstanceIpv6AddressListSchema, t.Unknown()])),
    KernelId: t.Optional(t.Intersect([KernelIdSchema, t.Unknown()])),
    KeyName: t.Optional(t.Intersect([KeyPairNameSchema, t.Unknown()])),
    MaxCount: t.Intersect([IntegerSchema, t.Unknown()]),
    MinCount: t.Intersect([IntegerSchema, t.Unknown()]),
    Monitoring: t.Optional(t.Intersect([RunInstancesMonitoringEnabledSchema, t.Unknown()])),
    Placement: t.Optional(t.Intersect([PlacementSchema, t.Unknown()])),
    RamdiskId: t.Optional(t.Intersect([RamdiskIdSchema, t.Unknown()])),
    SecurityGroupIds: t.Optional(t.Intersect([SecurityGroupIdStringListSchema, t.Unknown()])),
    SecurityGroups: t.Optional(t.Intersect([SecurityGroupStringListSchema, t.Unknown()])),
    SubnetId: t.Optional(t.Intersect([SubnetIdSchema, t.Unknown()])),
    UserData: t.Optional(t.Intersect([RunInstancesUserDataSchema, t.Unknown()])),
    AdditionalInfo: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ClientToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    DisableApiTermination: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    EbsOptimized: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    IamInstanceProfile: t.Optional(
      t.Intersect([IamInstanceProfileSpecificationSchema, t.Unknown()]),
    ),
    InstanceInitiatedShutdownBehavior: t.Optional(
      t.Intersect([ShutdownBehaviorSchema, t.Unknown()]),
    ),
    NetworkInterfaces: t.Optional(
      t.Intersect([InstanceNetworkInterfaceSpecificationListSchema, t.Unknown()]),
    ),
    PrivateIpAddress: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ElasticGpuSpecification: t.Optional(t.Intersect([ElasticGpuSpecificationsSchema, t.Unknown()])),
    ElasticInferenceAccelerators: t.Optional(
      t.Intersect([ElasticInferenceAcceleratorsSchema, t.Unknown()]),
    ),
    TagSpecifications: t.Optional(t.Intersect([TagSpecificationListSchema, t.Unknown()])),
    LaunchTemplate: t.Optional(t.Intersect([LaunchTemplateSpecificationSchema, t.Unknown()])),
    InstanceMarketOptions: t.Optional(
      t.Intersect([InstanceMarketOptionsRequestSchema, t.Unknown()]),
    ),
    CreditSpecification: t.Optional(t.Intersect([CreditSpecificationRequestSchema, t.Unknown()])),
    CpuOptions: t.Optional(t.Intersect([CpuOptionsRequestSchema, t.Unknown()])),
    CapacityReservationSpecification: t.Optional(
      t.Intersect([CapacityReservationSpecificationSchema, t.Unknown()]),
    ),
    HibernationOptions: t.Optional(t.Intersect([HibernationOptionsRequestSchema, t.Unknown()])),
    LicenseSpecifications: t.Optional(
      t.Intersect([LicenseSpecificationListRequestSchema, t.Unknown()]),
    ),
    MetadataOptions: t.Optional(t.Intersect([InstanceMetadataOptionsRequestSchema, t.Unknown()])),
    EnclaveOptions: t.Optional(t.Intersect([EnclaveOptionsRequestSchema, t.Unknown()])),
    PrivateDnsNameOptions: t.Optional(
      t.Intersect([PrivateDnsNameOptionsRequestSchema, t.Unknown()]),
    ),
    MaintenanceOptions: t.Optional(
      t.Intersect([InstanceMaintenanceOptionsRequestSchema, t.Unknown()]),
    ),
    DisableApiStop: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  { title: 'RunInstancesRequest' },
)

export const ScheduledInstancesLaunchSpecificationSchema = t.Object(
  {
    BlockDeviceMappings: t.Optional(
      t.Intersect([ScheduledInstancesBlockDeviceMappingSetSchema, t.Unknown()]),
    ),
    EbsOptimized: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    IamInstanceProfile: t.Optional(
      t.Intersect([ScheduledInstancesIamInstanceProfileSchema, t.Unknown()]),
    ),
    ImageId: t.Intersect([ImageIdSchema, t.Unknown()]),
    InstanceType: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    KernelId: t.Optional(t.Intersect([KernelIdSchema, t.Unknown()])),
    KeyName: t.Optional(t.Intersect([KeyPairNameSchema, t.Unknown()])),
    Monitoring: t.Optional(t.Intersect([ScheduledInstancesMonitoringSchema, t.Unknown()])),
    NetworkInterfaces: t.Optional(
      t.Intersect([ScheduledInstancesNetworkInterfaceSetSchema, t.Unknown()]),
    ),
    Placement: t.Optional(t.Intersect([ScheduledInstancesPlacementSchema, t.Unknown()])),
    RamdiskId: t.Optional(t.Intersect([RamdiskIdSchema, t.Unknown()])),
    SecurityGroupIds: t.Optional(
      t.Intersect([ScheduledInstancesSecurityGroupIdSetSchema, t.Unknown()]),
    ),
    SubnetId: t.Optional(t.Intersect([SubnetIdSchema, t.Unknown()])),
    UserData: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  {
    description:
      '<p>Describes the launch specification for a Scheduled Instance.</p> <p>If you are launching the Scheduled Instance in EC2-VPC, you must specify the ID of the subnet. You can specify the subnet using either <code>SubnetId</code> or <code>NetworkInterface</code>.</p>',
  },
)

export const RunScheduledInstancesRequestSchema = t.Object(
  {
    ClientToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    InstanceCount: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    LaunchSpecification: t.Intersect([ScheduledInstancesLaunchSpecificationSchema, t.Unknown()]),
    ScheduledInstanceId: t.Intersect([ScheduledInstanceIdSchema, t.Unknown()]),
  },
  {
    title: 'RunScheduledInstancesRequest',
    description: 'Contains the parameters for RunScheduledInstances.',
  },
)

export const SearchLocalGatewayRoutesRequestSchema = t.Object(
  {
    LocalGatewayRouteTableId: t.Intersect([LocalGatewayRoutetableIdSchema, t.Unknown()]),
    Filters: t.Optional(t.Intersect([FilterListSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([MaxResultsSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  { title: 'SearchLocalGatewayRoutesRequest' },
)

export const SearchTransitGatewayMulticastGroupsRequestSchema = t.Object(
  {
    TransitGatewayMulticastDomainId: t.Intersect([
      TransitGatewayMulticastDomainIdSchema,
      t.Unknown(),
    ]),
    Filters: t.Optional(t.Intersect([FilterListSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([TransitGatewayMaxResultsSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  { title: 'SearchTransitGatewayMulticastGroupsRequest' },
)

export const SearchTransitGatewayRoutesRequestSchema = t.Object(
  {
    TransitGatewayRouteTableId: t.Intersect([TransitGatewayRouteTableIdSchema, t.Unknown()]),
    Filters: t.Intersect([FilterListSchema, t.Unknown()]),
    MaxResults: t.Optional(t.Intersect([TransitGatewayMaxResultsSchema, t.Unknown()])),
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  { title: 'SearchTransitGatewayRoutesRequest' },
)

export const SecurityGroupRuleDescriptionListSchema = t.Array(
  t.Intersect([SecurityGroupRuleDescriptionSchema, t.Unknown()]),
)

export const SendDiagnosticInterruptRequestSchema = t.Object(
  {
    InstanceId: t.Intersect([InstanceIdSchema, t.Unknown()]),
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  { title: 'SendDiagnosticInterruptRequest' },
)

export const StartInstancesRequestSchema = t.Object(
  {
    InstanceIds: t.Intersect([InstanceIdStringListSchema, t.Unknown()]),
    AdditionalInfo: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  { title: 'StartInstancesRequest' },
)

export const StartNetworkInsightsAccessScopeAnalysisRequestSchema = t.Object(
  {
    NetworkInsightsAccessScopeId: t.Intersect([NetworkInsightsAccessScopeIdSchema, t.Unknown()]),
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    TagSpecifications: t.Optional(t.Intersect([TagSpecificationListSchema, t.Unknown()])),
    ClientToken: t.Intersect([StringSchema, t.Unknown()]),
  },
  { title: 'StartNetworkInsightsAccessScopeAnalysisRequest' },
)

export const StartNetworkInsightsAnalysisRequestSchema = t.Object(
  {
    NetworkInsightsPathId: t.Intersect([NetworkInsightsPathIdSchema, t.Unknown()]),
    AdditionalAccounts: t.Optional(t.Intersect([ValueStringListSchema, t.Unknown()])),
    FilterInArns: t.Optional(t.Intersect([ArnListSchema, t.Unknown()])),
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    TagSpecifications: t.Optional(t.Intersect([TagSpecificationListSchema, t.Unknown()])),
    ClientToken: t.Intersect([StringSchema, t.Unknown()]),
  },
  { title: 'StartNetworkInsightsAnalysisRequest' },
)

export const StartVpcEndpointServicePrivateDnsVerificationRequestSchema = t.Object(
  {
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    ServiceId: t.Intersect([VpcEndpointServiceIdSchema, t.Unknown()]),
  },
  { title: 'StartVpcEndpointServicePrivateDnsVerificationRequest' },
)

export const StopInstancesRequestSchema = t.Object(
  {
    InstanceIds: t.Intersect([InstanceIdStringListSchema, t.Unknown()]),
    Hibernate: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    Force: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  { title: 'StopInstancesRequest' },
)

export const TerminateClientVpnConnectionsRequestSchema = t.Object(
  {
    ClientVpnEndpointId: t.Intersect([ClientVpnEndpointIdSchema, t.Unknown()]),
    ConnectionId: t.Optional(t.Intersect([VpnConnectionIdSchema, t.Unknown()])),
    Username: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  { title: 'TerminateClientVpnConnectionsRequest' },
)

export const TerminateInstancesRequestSchema = t.Object(
  {
    InstanceIds: t.Intersect([InstanceIdStringListSchema, t.Unknown()]),
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  { title: 'TerminateInstancesRequest' },
)

export const UnassignIpv6AddressesRequestSchema = t.Object(
  {
    Ipv6Addresses: t.Optional(t.Intersect([Ipv6AddressListSchema, t.Unknown()])),
    Ipv6Prefixes: t.Optional(t.Intersect([IpPrefixListSchema, t.Unknown()])),
    NetworkInterfaceId: t.Intersect([NetworkInterfaceIdSchema, t.Unknown()]),
  },
  { title: 'UnassignIpv6AddressesRequest' },
)

export const UnassignPrivateIpAddressesRequestSchema = t.Object(
  {
    NetworkInterfaceId: t.Intersect([NetworkInterfaceIdSchema, t.Unknown()]),
    PrivateIpAddresses: t.Optional(t.Intersect([PrivateIpAddressStringListSchema, t.Unknown()])),
    Ipv4Prefixes: t.Optional(t.Intersect([IpPrefixListSchema, t.Unknown()])),
  },
  {
    title: 'UnassignPrivateIpAddressesRequest',
    description: 'Contains the parameters for UnassignPrivateIpAddresses.',
  },
)

export const UnassignPrivateNatGatewayAddressRequestSchema = t.Object(
  {
    NatGatewayId: t.Intersect([NatGatewayIdSchema, t.Unknown()]),
    PrivateIpAddresses: t.Intersect([IpListSchema, t.Unknown()]),
    MaxDrainDurationSeconds: t.Optional(t.Intersect([DrainSecondsSchema, t.Unknown()])),
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  { title: 'UnassignPrivateNatGatewayAddressRequest' },
)

export const UnmonitorInstancesRequestSchema = t.Object(
  {
    InstanceIds: t.Intersect([InstanceIdStringListSchema, t.Unknown()]),
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  { title: 'UnmonitorInstancesRequest' },
)

export const UpdateSecurityGroupRuleDescriptionsEgressRequestSchema = t.Object(
  {
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    GroupId: t.Optional(t.Intersect([SecurityGroupIdSchema, t.Unknown()])),
    GroupName: t.Optional(t.Intersect([SecurityGroupNameSchema, t.Unknown()])),
    IpPermissions: t.Optional(t.Intersect([IpPermissionListSchema, t.Unknown()])),
    SecurityGroupRuleDescriptions: t.Optional(
      t.Intersect([SecurityGroupRuleDescriptionListSchema, t.Unknown()]),
    ),
  },
  { title: 'UpdateSecurityGroupRuleDescriptionsEgressRequest' },
)

export const UpdateSecurityGroupRuleDescriptionsIngressRequestSchema = t.Object(
  {
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    GroupId: t.Optional(t.Intersect([SecurityGroupIdSchema, t.Unknown()])),
    GroupName: t.Optional(t.Intersect([SecurityGroupNameSchema, t.Unknown()])),
    IpPermissions: t.Optional(t.Intersect([IpPermissionListSchema, t.Unknown()])),
    SecurityGroupRuleDescriptions: t.Optional(
      t.Intersect([SecurityGroupRuleDescriptionListSchema, t.Unknown()]),
    ),
  },
  { title: 'UpdateSecurityGroupRuleDescriptionsIngressRequest' },
)

export const WithdrawByoipCidrRequestSchema = t.Object(
  {
    Cidr: t.Intersect([StringSchema, t.Unknown()]),
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  { title: 'WithdrawByoipCidrRequest' },
)
