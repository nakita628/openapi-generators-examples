import { t } from 'elysia'

export const ResourceIdSchema = t.String({ minLength: 1, maxLength: 64 })

export const ArnSchema = t.String({ minLength: 1, maxLength: 255 })

export const NameSchema = t.String({ pattern: "(?!^[0-9]+$)([a-zA-Z0-9\\-_' ']+)", maxLength: 64 })

export const PrioritySchema = t.Integer({ maximum: 9007199254740991 })

export const MutationProtectionStatusSchema = t.UnionEnum(['ENABLED', 'DISABLED'], {
  default: undefined,
})

export const ServicePrincipleSchema = t.String({ minLength: 1, maxLength: 512 })

export const FirewallRuleGroupAssociationStatusSchema = t.UnionEnum(
  ['COMPLETE', 'DELETING', 'UPDATING'],
  { default: undefined },
)

export const StatusMessageSchema = t.String({ maxLength: 255 })

export const CreatorRequestIdSchema = t.String({ minLength: 1, maxLength: 255 })

export const Rfc3339TimeStringSchema = t.String({ minLength: 20, maxLength: 40 })

export const FirewallRuleGroupAssociationSchema = t.Object(
  {
    Id: t.Optional(t.Intersect([ResourceIdSchema, t.Unknown()])),
    Arn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
    FirewallRuleGroupId: t.Optional(t.Intersect([ResourceIdSchema, t.Unknown()])),
    VpcId: t.Optional(t.Intersect([ResourceIdSchema, t.Unknown()])),
    Name: t.Optional(t.Intersect([NameSchema, t.Unknown()])),
    Priority: t.Optional(t.Intersect([PrioritySchema, t.Unknown()])),
    MutationProtection: t.Optional(t.Intersect([MutationProtectionStatusSchema, t.Unknown()])),
    ManagedOwnerName: t.Optional(t.Intersect([ServicePrincipleSchema, t.Unknown()])),
    Status: t.Optional(t.Intersect([FirewallRuleGroupAssociationStatusSchema, t.Unknown()])),
    StatusMessage: t.Optional(t.Intersect([StatusMessageSchema, t.Unknown()])),
    CreatorRequestId: t.Optional(t.Intersect([CreatorRequestIdSchema, t.Unknown()])),
    CreationTime: t.Optional(t.Intersect([Rfc3339TimeStringSchema, t.Unknown()])),
    ModificationTime: t.Optional(t.Intersect([Rfc3339TimeStringSchema, t.Unknown()])),
  },
  {
    description:
      'An association between a firewall rule group and a VPC, which enables DNS filtering for the VPC. ',
  },
)

export const AssociateFirewallRuleGroupResponseSchema = t.Object({
  FirewallRuleGroupAssociation: t.Optional(
    t.Intersect([FirewallRuleGroupAssociationSchema, t.Unknown()]),
  ),
})

export const TagKeySchema = t.String({ minLength: 1, maxLength: 128 })

export const TagValueSchema = t.String({ minLength: 0, maxLength: 256 })

export const TagSchema = t.Object(
  {
    Key: t.Intersect([TagKeySchema, t.Unknown()]),
    Value: t.Intersect([TagValueSchema, t.Unknown()]),
  },
  {
    description:
      'One tag that you want to add to the specified resource. A tag consists of a <code>Key</code> (a name for the tag) and a <code>Value</code>.',
  },
)

export const TagListSchema = t.Array(TagSchema, { maxItems: 200 })

export const AssociateFirewallRuleGroupRequestSchema = t.Object(
  {
    CreatorRequestId: t.Intersect([CreatorRequestIdSchema, t.Unknown()]),
    FirewallRuleGroupId: t.Intersect([ResourceIdSchema, t.Unknown()]),
    VpcId: t.Intersect([ResourceIdSchema, t.Unknown()]),
    Priority: t.Intersect([PrioritySchema, t.Unknown()]),
    Name: t.Intersect([NameSchema, t.Unknown()]),
    MutationProtection: t.Optional(t.Intersect([MutationProtectionStatusSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
  },
  { title: 'AssociateFirewallRuleGroupRequest' },
)

export const ResourceNotFoundExceptionSchema = t.Unknown()

export const ValidationExceptionSchema = t.Unknown()

export const LimitExceededExceptionSchema = t.Unknown()

export const ConflictExceptionSchema = t.Unknown()

export const AccessDeniedExceptionSchema = t.Unknown()

export const InternalServiceErrorExceptionSchema = t.Unknown()

export const ThrottlingExceptionSchema = t.Unknown()

export const SecurityGroupIdsSchema = t.Array(ResourceIdSchema)

export const ResolverEndpointDirectionSchema = t.UnionEnum(['INBOUND', 'OUTBOUND'], {
  default: undefined,
})

export const IpAddressCountSchema = t.Integer({ maximum: 9007199254740991 })

export const ResolverEndpointStatusSchema = t.UnionEnum(
  ['CREATING', 'OPERATIONAL', 'UPDATING', 'AUTO_RECOVERING', 'ACTION_NEEDED', 'DELETING'],
  { default: undefined },
)

export const ResolverEndpointTypeSchema = t.UnionEnum(['IPV6', 'IPV4', 'DUALSTACK'], {
  default: undefined,
})

export const ResolverEndpointSchema = t.Object(
  {
    Id: t.Optional(t.Intersect([ResourceIdSchema, t.Unknown()])),
    CreatorRequestId: t.Optional(t.Intersect([CreatorRequestIdSchema, t.Unknown()])),
    Arn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
    Name: t.Optional(t.Intersect([NameSchema, t.Unknown()])),
    SecurityGroupIds: t.Optional(t.Intersect([SecurityGroupIdsSchema, t.Unknown()])),
    Direction: t.Optional(t.Intersect([ResolverEndpointDirectionSchema, t.Unknown()])),
    IpAddressCount: t.Optional(t.Intersect([IpAddressCountSchema, t.Unknown()])),
    HostVPCId: t.Optional(t.Intersect([ResourceIdSchema, t.Unknown()])),
    Status: t.Optional(t.Intersect([ResolverEndpointStatusSchema, t.Unknown()])),
    StatusMessage: t.Optional(t.Intersect([StatusMessageSchema, t.Unknown()])),
    CreationTime: t.Optional(t.Intersect([Rfc3339TimeStringSchema, t.Unknown()])),
    ModificationTime: t.Optional(t.Intersect([Rfc3339TimeStringSchema, t.Unknown()])),
    ResolverEndpointType: t.Optional(t.Intersect([ResolverEndpointTypeSchema, t.Unknown()])),
  },
  {
    description:
      'In the response to a <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_route53resolver_CreateResolverEndpoint.html">CreateResolverEndpoint</a>, <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_route53resolver_DeleteResolverEndpoint.html">DeleteResolverEndpoint</a>, <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_route53resolver_GetResolverEndpoint.html">GetResolverEndpoint</a>, Updates the name, or ResolverEndpointType for an endpoint, or <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_route53resolver_UpdateResolverEndpoint.html">UpdateResolverEndpoint</a> request, a complex type that contains settings for an existing inbound or outbound Resolver endpoint.',
  },
)

export const AssociateResolverEndpointIpAddressResponseSchema = t.Object({
  ResolverEndpoint: t.Optional(t.Intersect([ResolverEndpointSchema, t.Unknown()])),
})

export const SubnetIdSchema = t.String({ minLength: 1, maxLength: 32 })

export const IpSchema = t.String({ minLength: 7, maxLength: 36 })

export const Ipv6Schema = t.String({ minLength: 7, maxLength: 39 })

export const IpAddressUpdateSchema = t.Object(
  {
    IpId: t.Optional(t.Intersect([ResourceIdSchema, t.Unknown()])),
    SubnetId: t.Optional(t.Intersect([SubnetIdSchema, t.Unknown()])),
    Ip: t.Optional(t.Intersect([IpSchema, t.Unknown()])),
    Ipv6: t.Optional(t.Intersect([Ipv6Schema, t.Unknown()])),
  },
  {
    description:
      'In an <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_route53resolver_UpdateResolverEndpoint.html">UpdateResolverEndpoint</a> request, information about an IP address to update.',
  },
)

export const AssociateResolverEndpointIpAddressRequestSchema = t.Object(
  {
    ResolverEndpointId: t.Intersect([ResourceIdSchema, t.Unknown()]),
    IpAddress: t.Intersect([IpAddressUpdateSchema, t.Unknown()]),
  },
  { title: 'AssociateResolverEndpointIpAddressRequest' },
)

export const InvalidParameterExceptionSchema = t.Unknown()

export const InvalidRequestExceptionSchema = t.Unknown()

export const ResourceExistsExceptionSchema = t.Unknown()

export const ResolverQueryLogConfigAssociationStatusSchema = t.UnionEnum(
  ['CREATING', 'ACTIVE', 'ACTION_NEEDED', 'DELETING', 'FAILED'],
  { default: undefined },
)

export const ResolverQueryLogConfigAssociationErrorSchema = t.UnionEnum(
  ['NONE', 'DESTINATION_NOT_FOUND', 'ACCESS_DENIED', 'INTERNAL_SERVICE_ERROR'],
  { default: undefined },
)

export const ResolverQueryLogConfigAssociationErrorMessageSchema = t.String()

export const ResolverQueryLogConfigAssociationSchema = t.Object(
  {
    Id: t.Optional(t.Intersect([ResourceIdSchema, t.Unknown()])),
    ResolverQueryLogConfigId: t.Optional(t.Intersect([ResourceIdSchema, t.Unknown()])),
    ResourceId: t.Optional(t.Intersect([ResourceIdSchema, t.Unknown()])),
    Status: t.Optional(t.Intersect([ResolverQueryLogConfigAssociationStatusSchema, t.Unknown()])),
    Error: t.Optional(t.Intersect([ResolverQueryLogConfigAssociationErrorSchema, t.Unknown()])),
    ErrorMessage: t.Optional(
      t.Intersect([ResolverQueryLogConfigAssociationErrorMessageSchema, t.Unknown()]),
    ),
    CreationTime: t.Optional(t.Intersect([Rfc3339TimeStringSchema, t.Unknown()])),
  },
  {
    description:
      'In the response to an <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_route53resolver_AssociateResolverQueryLogConfig.html">AssociateResolverQueryLogConfig</a>, <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_route53resolver_DisassociateResolverQueryLogConfig.html">DisassociateResolverQueryLogConfig</a>, <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_route53resolver_GetResolverQueryLogConfigAssociation.html">GetResolverQueryLogConfigAssociation</a>, or <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_route53resolver_ListResolverQueryLogConfigAssociations.html">ListResolverQueryLogConfigAssociations</a>, request, a complex type that contains settings for a specified association between an Amazon VPC and a query logging configuration.',
  },
)

export const AssociateResolverQueryLogConfigResponseSchema = t.Object({
  ResolverQueryLogConfigAssociation: t.Optional(
    t.Intersect([ResolverQueryLogConfigAssociationSchema, t.Unknown()]),
  ),
})

export const AssociateResolverQueryLogConfigRequestSchema = t.Object(
  {
    ResolverQueryLogConfigId: t.Intersect([ResourceIdSchema, t.Unknown()]),
    ResourceId: t.Intersect([ResourceIdSchema, t.Unknown()]),
  },
  { title: 'AssociateResolverQueryLogConfigRequest' },
)

export const ResolverRuleAssociationStatusSchema = t.UnionEnum(
  ['CREATING', 'COMPLETE', 'DELETING', 'FAILED', 'OVERRIDDEN'],
  { default: undefined },
)

export const ResolverRuleAssociationSchema = t.Object(
  {
    Id: t.Optional(t.Intersect([ResourceIdSchema, t.Unknown()])),
    ResolverRuleId: t.Optional(t.Intersect([ResourceIdSchema, t.Unknown()])),
    Name: t.Optional(t.Intersect([NameSchema, t.Unknown()])),
    VPCId: t.Optional(t.Intersect([ResourceIdSchema, t.Unknown()])),
    Status: t.Optional(t.Intersect([ResolverRuleAssociationStatusSchema, t.Unknown()])),
    StatusMessage: t.Optional(t.Intersect([StatusMessageSchema, t.Unknown()])),
  },
  {
    description:
      'In the response to an <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_route53resolver_AssociateResolverRule.html">AssociateResolverRule</a>, <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_route53resolver_DisassociateResolverRule.html">DisassociateResolverRule</a>, or <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_route53resolver_ListResolverRuleAssociations.html">ListResolverRuleAssociations</a> request, provides information about an association between a Resolver rule and a VPC. The association determines which DNS queries that originate in the VPC are forwarded to your network. ',
  },
)

export const AssociateResolverRuleResponseSchema = t.Object({
  ResolverRuleAssociation: t.Optional(t.Intersect([ResolverRuleAssociationSchema, t.Unknown()])),
})

export const AssociateResolverRuleRequestSchema = t.Object(
  {
    ResolverRuleId: t.Intersect([ResourceIdSchema, t.Unknown()]),
    Name: t.Optional(t.Intersect([NameSchema, t.Unknown()])),
    VPCId: t.Intersect([ResourceIdSchema, t.Unknown()]),
  },
  { title: 'AssociateResolverRuleRequest' },
)

export const ResourceUnavailableExceptionSchema = t.Unknown()

export const UnsignedSchema = t.Integer({ maximum: 9007199254740991 })

export const FirewallDomainListStatusSchema = t.UnionEnum(
  ['COMPLETE', 'COMPLETE_IMPORT_FAILED', 'IMPORTING', 'DELETING', 'UPDATING'],
  { default: undefined },
)

export const FirewallDomainListSchema = t.Object(
  {
    Id: t.Optional(t.Intersect([ResourceIdSchema, t.Unknown()])),
    Arn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
    Name: t.Optional(t.Intersect([NameSchema, t.Unknown()])),
    DomainCount: t.Optional(t.Intersect([UnsignedSchema, t.Unknown()])),
    Status: t.Optional(t.Intersect([FirewallDomainListStatusSchema, t.Unknown()])),
    StatusMessage: t.Optional(t.Intersect([StatusMessageSchema, t.Unknown()])),
    ManagedOwnerName: t.Optional(t.Intersect([ServicePrincipleSchema, t.Unknown()])),
    CreatorRequestId: t.Optional(t.Intersect([CreatorRequestIdSchema, t.Unknown()])),
    CreationTime: t.Optional(t.Intersect([Rfc3339TimeStringSchema, t.Unknown()])),
    ModificationTime: t.Optional(t.Intersect([Rfc3339TimeStringSchema, t.Unknown()])),
  },
  {
    description:
      '<p>High-level information about a list of firewall domains for use in a <a>FirewallRule</a>. This is returned by <a>GetFirewallDomainList</a>.</p> <p>To retrieve the domains that are defined for this domain list, call <a>ListFirewallDomains</a>.</p>',
  },
)

export const CreateFirewallDomainListResponseSchema = t.Object({
  FirewallDomainList: t.Optional(t.Intersect([FirewallDomainListSchema, t.Unknown()])),
})

export const CreateFirewallDomainListRequestSchema = t.Object(
  {
    CreatorRequestId: t.Intersect([CreatorRequestIdSchema, t.Unknown()]),
    Name: t.Intersect([NameSchema, t.Unknown()]),
    Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
  },
  { title: 'CreateFirewallDomainListRequest' },
)

export const ActionSchema = t.UnionEnum(['ALLOW', 'BLOCK', 'ALERT'], { default: undefined })

export const BlockResponseSchema = t.UnionEnum(['NODATA', 'NXDOMAIN', 'OVERRIDE'], {
  default: undefined,
})

export const BlockOverrideDomainSchema = t.String({ minLength: 1, maxLength: 255 })

export const BlockOverrideDnsTypeSchema = t.Literal('CNAME')

export const FirewallRuleSchema = t.Object(
  {
    FirewallRuleGroupId: t.Optional(t.Intersect([ResourceIdSchema, t.Unknown()])),
    FirewallDomainListId: t.Optional(t.Intersect([ResourceIdSchema, t.Unknown()])),
    Name: t.Optional(t.Intersect([NameSchema, t.Unknown()])),
    Priority: t.Optional(t.Intersect([PrioritySchema, t.Unknown()])),
    Action: t.Optional(t.Intersect([ActionSchema, t.Unknown()])),
    BlockResponse: t.Optional(t.Intersect([BlockResponseSchema, t.Unknown()])),
    BlockOverrideDomain: t.Optional(t.Intersect([BlockOverrideDomainSchema, t.Unknown()])),
    BlockOverrideDnsType: t.Optional(t.Intersect([BlockOverrideDnsTypeSchema, t.Unknown()])),
    BlockOverrideTtl: t.Optional(t.Intersect([UnsignedSchema, t.Unknown()])),
    CreatorRequestId: t.Optional(t.Intersect([CreatorRequestIdSchema, t.Unknown()])),
    CreationTime: t.Optional(t.Intersect([Rfc3339TimeStringSchema, t.Unknown()])),
    ModificationTime: t.Optional(t.Intersect([Rfc3339TimeStringSchema, t.Unknown()])),
  },
  { description: 'A single firewall rule in a rule group.' },
)

export const CreateFirewallRuleResponseSchema = t.Object({
  FirewallRule: t.Optional(t.Intersect([FirewallRuleSchema, t.Unknown()])),
})

export const BlockOverrideTtlSchema = t.Integer({ minimum: 0, maximum: 604800 })

export const CreateFirewallRuleRequestSchema = t.Object(
  {
    CreatorRequestId: t.Intersect([CreatorRequestIdSchema, t.Unknown()]),
    FirewallRuleGroupId: t.Intersect([ResourceIdSchema, t.Unknown()]),
    FirewallDomainListId: t.Intersect([ResourceIdSchema, t.Unknown()]),
    Priority: t.Intersect([PrioritySchema, t.Unknown()]),
    Action: t.Intersect([ActionSchema, t.Unknown()]),
    BlockResponse: t.Optional(t.Intersect([BlockResponseSchema, t.Unknown()])),
    BlockOverrideDomain: t.Optional(t.Intersect([BlockOverrideDomainSchema, t.Unknown()])),
    BlockOverrideDnsType: t.Optional(t.Intersect([BlockOverrideDnsTypeSchema, t.Unknown()])),
    BlockOverrideTtl: t.Optional(t.Intersect([BlockOverrideTtlSchema, t.Unknown()])),
    Name: t.Intersect([NameSchema, t.Unknown()]),
  },
  { title: 'CreateFirewallRuleRequest' },
)

export const FirewallRuleGroupStatusSchema = t.UnionEnum(['COMPLETE', 'DELETING', 'UPDATING'], {
  default: undefined,
})

export const AccountIdSchema = t.String({ minLength: 12, maxLength: 32 })

export const ShareStatusSchema = t.UnionEnum(['NOT_SHARED', 'SHARED_WITH_ME', 'SHARED_BY_ME'], {
  default: undefined,
})

export const FirewallRuleGroupSchema = t.Object(
  {
    Id: t.Optional(t.Intersect([ResourceIdSchema, t.Unknown()])),
    Arn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
    Name: t.Optional(t.Intersect([NameSchema, t.Unknown()])),
    RuleCount: t.Optional(t.Intersect([UnsignedSchema, t.Unknown()])),
    Status: t.Optional(t.Intersect([FirewallRuleGroupStatusSchema, t.Unknown()])),
    StatusMessage: t.Optional(t.Intersect([StatusMessageSchema, t.Unknown()])),
    OwnerId: t.Optional(t.Intersect([AccountIdSchema, t.Unknown()])),
    CreatorRequestId: t.Optional(t.Intersect([CreatorRequestIdSchema, t.Unknown()])),
    ShareStatus: t.Optional(t.Intersect([ShareStatusSchema, t.Unknown()])),
    CreationTime: t.Optional(t.Intersect([Rfc3339TimeStringSchema, t.Unknown()])),
    ModificationTime: t.Optional(t.Intersect([Rfc3339TimeStringSchema, t.Unknown()])),
  },
  {
    description:
      'High-level information for a firewall rule group. A firewall rule group is a collection of rules that DNS Firewall uses to filter DNS network traffic for a VPC. To retrieve the rules for the rule group, call <a>ListFirewallRules</a>.',
  },
)

export const CreateFirewallRuleGroupResponseSchema = t.Object({
  FirewallRuleGroup: t.Optional(t.Intersect([FirewallRuleGroupSchema, t.Unknown()])),
})

export const CreateFirewallRuleGroupRequestSchema = t.Object(
  {
    CreatorRequestId: t.Intersect([CreatorRequestIdSchema, t.Unknown()]),
    Name: t.Intersect([NameSchema, t.Unknown()]),
    Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
  },
  { title: 'CreateFirewallRuleGroupRequest' },
)

export const CreateResolverEndpointResponseSchema = t.Object({
  ResolverEndpoint: t.Optional(t.Intersect([ResolverEndpointSchema, t.Unknown()])),
})

export const IpAddressRequestSchema = t.Object(
  {
    SubnetId: t.Intersect([SubnetIdSchema, t.Unknown()]),
    Ip: t.Optional(t.Intersect([IpSchema, t.Unknown()])),
    Ipv6: t.Optional(t.Intersect([Ipv6Schema, t.Unknown()])),
  },
  {
    description:
      'In a <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_route53resolver_CreateResolverEndpoint.html">CreateResolverEndpoint</a> request, the IP address that DNS queries originate from (for outbound endpoints) or that you forward DNS queries to (for inbound endpoints). <code>IpAddressRequest</code> also includes the ID of the subnet that contains the IP address.',
  },
)

export const IpAddressesRequestSchema = t.Array(IpAddressRequestSchema, {
  minItems: 1,
  maxItems: 20,
})

export const CreateResolverEndpointRequestSchema = t.Object(
  {
    CreatorRequestId: t.Intersect([CreatorRequestIdSchema, t.Unknown()]),
    Name: t.Optional(t.Intersect([NameSchema, t.Unknown()])),
    SecurityGroupIds: t.Intersect([SecurityGroupIdsSchema, t.Unknown()]),
    Direction: t.Intersect([ResolverEndpointDirectionSchema, t.Unknown()]),
    IpAddresses: t.Intersect([IpAddressesRequestSchema, t.Unknown()]),
    Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
    ResolverEndpointType: t.Optional(t.Intersect([ResolverEndpointTypeSchema, t.Unknown()])),
  },
  { title: 'CreateResolverEndpointRequest' },
)

export const ResolverQueryLogConfigStatusSchema = t.UnionEnum(
  ['CREATING', 'CREATED', 'DELETING', 'FAILED'],
  { default: undefined },
)

export const CountSchema = t.Integer({ maximum: 9007199254740991 })

export const ResolverQueryLogConfigNameSchema = t.String({
  pattern: "(?!^[0-9]+$)([a-zA-Z0-9\\-_' ']+)",
  minLength: 1,
  maxLength: 64,
})

export const DestinationArnSchema = t.String({ minLength: 1, maxLength: 600 })

export const ResolverQueryLogConfigSchema = t.Object(
  {
    Id: t.Optional(t.Intersect([ResourceIdSchema, t.Unknown()])),
    OwnerId: t.Optional(t.Intersect([AccountIdSchema, t.Unknown()])),
    Status: t.Optional(t.Intersect([ResolverQueryLogConfigStatusSchema, t.Unknown()])),
    ShareStatus: t.Optional(t.Intersect([ShareStatusSchema, t.Unknown()])),
    AssociationCount: t.Optional(t.Intersect([CountSchema, t.Unknown()])),
    Arn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
    Name: t.Optional(t.Intersect([ResolverQueryLogConfigNameSchema, t.Unknown()])),
    DestinationArn: t.Optional(t.Intersect([DestinationArnSchema, t.Unknown()])),
    CreatorRequestId: t.Optional(t.Intersect([CreatorRequestIdSchema, t.Unknown()])),
    CreationTime: t.Optional(t.Intersect([Rfc3339TimeStringSchema, t.Unknown()])),
  },
  {
    description:
      'In the response to a <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_route53resolver_CreateResolverQueryLogConfig.html">CreateResolverQueryLogConfig</a>, <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_route53resolver_DeleteResolverQueryLogConfig.html">DeleteResolverQueryLogConfig</a>, <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_route53resolver_GetResolverQueryLogConfig.html">GetResolverQueryLogConfig</a>, or <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_route53resolver_ListResolverQueryLogConfigs.html">ListResolverQueryLogConfigs</a> request, a complex type that contains settings for one query logging configuration.',
  },
)

export const CreateResolverQueryLogConfigResponseSchema = t.Object({
  ResolverQueryLogConfig: t.Optional(t.Intersect([ResolverQueryLogConfigSchema, t.Unknown()])),
})

export const CreateResolverQueryLogConfigRequestSchema = t.Object(
  {
    Name: t.Intersect([ResolverQueryLogConfigNameSchema, t.Unknown()]),
    DestinationArn: t.Intersect([DestinationArnSchema, t.Unknown()]),
    CreatorRequestId: t.Intersect([CreatorRequestIdSchema, t.Unknown()]),
    Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
  },
  { title: 'CreateResolverQueryLogConfigRequest' },
)

export const DomainNameSchema = t.String({ minLength: 1, maxLength: 256 })

export const ResolverRuleStatusSchema = t.UnionEnum(
  ['COMPLETE', 'DELETING', 'UPDATING', 'FAILED'],
  { default: undefined },
)

export const RuleTypeOptionSchema = t.UnionEnum(['FORWARD', 'SYSTEM', 'RECURSIVE'], {
  default: undefined,
})

export const PortSchema = t.Integer({ minimum: 0, maximum: 65535 })

export const TargetAddressSchema = t.Object(
  {
    Ip: t.Optional(t.Intersect([IpSchema, t.Unknown()])),
    Port: t.Optional(t.Intersect([PortSchema, t.Unknown()])),
    Ipv6: t.Optional(t.Intersect([Ipv6Schema, t.Unknown()])),
  },
  {
    description:
      'In a <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_route53resolver_CreateResolverRule.html">CreateResolverRule</a> request, an array of the IPs that you want to forward DNS queries to.',
  },
)

export const TargetListSchema = t.Array(TargetAddressSchema, { minItems: 1 })

export const ResolverRuleSchema = t.Object(
  {
    Id: t.Optional(t.Intersect([ResourceIdSchema, t.Unknown()])),
    CreatorRequestId: t.Optional(t.Intersect([CreatorRequestIdSchema, t.Unknown()])),
    Arn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
    DomainName: t.Optional(t.Intersect([DomainNameSchema, t.Unknown()])),
    Status: t.Optional(t.Intersect([ResolverRuleStatusSchema, t.Unknown()])),
    StatusMessage: t.Optional(t.Intersect([StatusMessageSchema, t.Unknown()])),
    RuleType: t.Optional(t.Intersect([RuleTypeOptionSchema, t.Unknown()])),
    Name: t.Optional(t.Intersect([NameSchema, t.Unknown()])),
    TargetIps: t.Optional(t.Intersect([TargetListSchema, t.Unknown()])),
    ResolverEndpointId: t.Optional(t.Intersect([ResourceIdSchema, t.Unknown()])),
    OwnerId: t.Optional(t.Intersect([AccountIdSchema, t.Unknown()])),
    ShareStatus: t.Optional(t.Intersect([ShareStatusSchema, t.Unknown()])),
    CreationTime: t.Optional(t.Intersect([Rfc3339TimeStringSchema, t.Unknown()])),
    ModificationTime: t.Optional(t.Intersect([Rfc3339TimeStringSchema, t.Unknown()])),
  },
  {
    description:
      'For queries that originate in your VPC, detailed information about a Resolver rule, which specifies how to route DNS queries out of the VPC. The <code>ResolverRule</code> parameter appears in the response to a <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_route53resolver_CreateResolverRule.html">CreateResolverRule</a>, <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_route53resolver_DeleteResolverRule.html">DeleteResolverRule</a>, <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_route53resolver_GetResolverRule.html">GetResolverRule</a>, <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_route53resolver_ListResolverRules.html">ListResolverRules</a>, or <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_route53resolver_UpdateResolverRule.html">UpdateResolverRule</a> request.',
  },
)

export const CreateResolverRuleResponseSchema = t.Object({
  ResolverRule: t.Optional(t.Intersect([ResolverRuleSchema, t.Unknown()])),
})

export const CreateResolverRuleRequestSchema = t.Object(
  {
    CreatorRequestId: t.Intersect([CreatorRequestIdSchema, t.Unknown()]),
    Name: t.Optional(t.Intersect([NameSchema, t.Unknown()])),
    RuleType: t.Intersect([RuleTypeOptionSchema, t.Unknown()]),
    DomainName: t.Intersect([DomainNameSchema, t.Unknown()]),
    TargetIps: t.Optional(t.Intersect([TargetListSchema, t.Unknown()])),
    ResolverEndpointId: t.Optional(t.Intersect([ResourceIdSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
  },
  { title: 'CreateResolverRuleRequest' },
)

export const DeleteFirewallDomainListResponseSchema = t.Object({
  FirewallDomainList: t.Optional(t.Intersect([FirewallDomainListSchema, t.Unknown()])),
})

export const DeleteFirewallDomainListRequestSchema = t.Object(
  { FirewallDomainListId: t.Intersect([ResourceIdSchema, t.Unknown()]) },
  { title: 'DeleteFirewallDomainListRequest' },
)

export const DeleteFirewallRuleResponseSchema = t.Object({
  FirewallRule: t.Optional(t.Intersect([FirewallRuleSchema, t.Unknown()])),
})

export const DeleteFirewallRuleRequestSchema = t.Object(
  {
    FirewallRuleGroupId: t.Intersect([ResourceIdSchema, t.Unknown()]),
    FirewallDomainListId: t.Intersect([ResourceIdSchema, t.Unknown()]),
  },
  { title: 'DeleteFirewallRuleRequest' },
)

export const DeleteFirewallRuleGroupResponseSchema = t.Object({
  FirewallRuleGroup: t.Optional(t.Intersect([FirewallRuleGroupSchema, t.Unknown()])),
})

export const DeleteFirewallRuleGroupRequestSchema = t.Object(
  { FirewallRuleGroupId: t.Intersect([ResourceIdSchema, t.Unknown()]) },
  { title: 'DeleteFirewallRuleGroupRequest' },
)

export const DeleteResolverEndpointResponseSchema = t.Object({
  ResolverEndpoint: t.Optional(t.Intersect([ResolverEndpointSchema, t.Unknown()])),
})

export const DeleteResolverEndpointRequestSchema = t.Object(
  { ResolverEndpointId: t.Intersect([ResourceIdSchema, t.Unknown()]) },
  { title: 'DeleteResolverEndpointRequest' },
)

export const DeleteResolverQueryLogConfigResponseSchema = t.Object({
  ResolverQueryLogConfig: t.Optional(t.Intersect([ResolverQueryLogConfigSchema, t.Unknown()])),
})

export const DeleteResolverQueryLogConfigRequestSchema = t.Object(
  { ResolverQueryLogConfigId: t.Intersect([ResourceIdSchema, t.Unknown()]) },
  { title: 'DeleteResolverQueryLogConfigRequest' },
)

export const DeleteResolverRuleResponseSchema = t.Object({
  ResolverRule: t.Optional(t.Intersect([ResolverRuleSchema, t.Unknown()])),
})

export const DeleteResolverRuleRequestSchema = t.Object(
  { ResolverRuleId: t.Intersect([ResourceIdSchema, t.Unknown()]) },
  { title: 'DeleteResolverRuleRequest' },
)

export const ResourceInUseExceptionSchema = t.Unknown()

export const DisassociateFirewallRuleGroupResponseSchema = t.Object({
  FirewallRuleGroupAssociation: t.Optional(
    t.Intersect([FirewallRuleGroupAssociationSchema, t.Unknown()]),
  ),
})

export const DisassociateFirewallRuleGroupRequestSchema = t.Object(
  { FirewallRuleGroupAssociationId: t.Intersect([ResourceIdSchema, t.Unknown()]) },
  { title: 'DisassociateFirewallRuleGroupRequest' },
)

export const DisassociateResolverEndpointIpAddressResponseSchema = t.Object({
  ResolverEndpoint: t.Optional(t.Intersect([ResolverEndpointSchema, t.Unknown()])),
})

export const DisassociateResolverEndpointIpAddressRequestSchema = t.Object(
  {
    ResolverEndpointId: t.Intersect([ResourceIdSchema, t.Unknown()]),
    IpAddress: t.Intersect([IpAddressUpdateSchema, t.Unknown()]),
  },
  { title: 'DisassociateResolverEndpointIpAddressRequest' },
)

export const DisassociateResolverQueryLogConfigResponseSchema = t.Object({
  ResolverQueryLogConfigAssociation: t.Optional(
    t.Intersect([ResolverQueryLogConfigAssociationSchema, t.Unknown()]),
  ),
})

export const DisassociateResolverQueryLogConfigRequestSchema = t.Object(
  {
    ResolverQueryLogConfigId: t.Intersect([ResourceIdSchema, t.Unknown()]),
    ResourceId: t.Intersect([ResourceIdSchema, t.Unknown()]),
  },
  { title: 'DisassociateResolverQueryLogConfigRequest' },
)

export const DisassociateResolverRuleResponseSchema = t.Object({
  ResolverRuleAssociation: t.Optional(t.Intersect([ResolverRuleAssociationSchema, t.Unknown()])),
})

export const DisassociateResolverRuleRequestSchema = t.Object(
  {
    VPCId: t.Intersect([ResourceIdSchema, t.Unknown()]),
    ResolverRuleId: t.Intersect([ResourceIdSchema, t.Unknown()]),
  },
  { title: 'DisassociateResolverRuleRequest' },
)

export const FirewallFailOpenStatusSchema = t.UnionEnum(
  ['ENABLED', 'DISABLED', 'USE_LOCAL_RESOURCE_SETTING'],
  { default: undefined },
)

export const FirewallConfigSchema = t.Object(
  {
    Id: t.Optional(t.Intersect([ResourceIdSchema, t.Unknown()])),
    ResourceId: t.Optional(t.Intersect([ResourceIdSchema, t.Unknown()])),
    OwnerId: t.Optional(t.Intersect([AccountIdSchema, t.Unknown()])),
    FirewallFailOpen: t.Optional(t.Intersect([FirewallFailOpenStatusSchema, t.Unknown()])),
  },
  {
    description:
      'Configuration of the firewall behavior provided by DNS Firewall for a single VPC from Amazon Virtual Private Cloud (Amazon VPC). ',
  },
)

export const GetFirewallConfigResponseSchema = t.Object({
  FirewallConfig: t.Optional(t.Intersect([FirewallConfigSchema, t.Unknown()])),
})

export const GetFirewallConfigRequestSchema = t.Object(
  { ResourceId: t.Intersect([ResourceIdSchema, t.Unknown()]) },
  { title: 'GetFirewallConfigRequest' },
)

export const GetFirewallDomainListResponseSchema = t.Object({
  FirewallDomainList: t.Optional(t.Intersect([FirewallDomainListSchema, t.Unknown()])),
})

export const GetFirewallDomainListRequestSchema = t.Object(
  { FirewallDomainListId: t.Intersect([ResourceIdSchema, t.Unknown()]) },
  { title: 'GetFirewallDomainListRequest' },
)

export const GetFirewallRuleGroupResponseSchema = t.Object({
  FirewallRuleGroup: t.Optional(t.Intersect([FirewallRuleGroupSchema, t.Unknown()])),
})

export const GetFirewallRuleGroupRequestSchema = t.Object(
  { FirewallRuleGroupId: t.Intersect([ResourceIdSchema, t.Unknown()]) },
  { title: 'GetFirewallRuleGroupRequest' },
)

export const GetFirewallRuleGroupAssociationResponseSchema = t.Object({
  FirewallRuleGroupAssociation: t.Optional(
    t.Intersect([FirewallRuleGroupAssociationSchema, t.Unknown()]),
  ),
})

export const GetFirewallRuleGroupAssociationRequestSchema = t.Object(
  { FirewallRuleGroupAssociationId: t.Intersect([ResourceIdSchema, t.Unknown()]) },
  { title: 'GetFirewallRuleGroupAssociationRequest' },
)

export const FirewallRuleGroupPolicySchema = t.String({ maxLength: 30000 })

export const GetFirewallRuleGroupPolicyResponseSchema = t.Object({
  FirewallRuleGroupPolicy: t.Optional(t.Intersect([FirewallRuleGroupPolicySchema, t.Unknown()])),
})

export const GetFirewallRuleGroupPolicyRequestSchema = t.Object(
  { Arn: t.Intersect([ArnSchema, t.Unknown()]) },
  { title: 'GetFirewallRuleGroupPolicyRequest' },
)

export const ResolverAutodefinedReverseStatusSchema = t.UnionEnum(
  [
    'ENABLING',
    'ENABLED',
    'DISABLING',
    'DISABLED',
    'UPDATING_TO_USE_LOCAL_RESOURCE_SETTING',
    'USE_LOCAL_RESOURCE_SETTING',
  ],
  { default: undefined },
)

export const ResolverConfigSchema = t.Object(
  {
    Id: t.Optional(t.Intersect([ResourceIdSchema, t.Unknown()])),
    ResourceId: t.Optional(t.Intersect([ResourceIdSchema, t.Unknown()])),
    OwnerId: t.Optional(t.Intersect([AccountIdSchema, t.Unknown()])),
    AutodefinedReverse: t.Optional(
      t.Intersect([ResolverAutodefinedReverseStatusSchema, t.Unknown()]),
    ),
  },
  {
    description:
      'A complex type that contains information about a Resolver configuration for a VPC.',
  },
)

export const GetResolverConfigResponseSchema = t.Object({
  ResolverConfig: t.Optional(t.Intersect([ResolverConfigSchema, t.Unknown()])),
})

export const GetResolverConfigRequestSchema = t.Object(
  { ResourceId: t.Intersect([ResourceIdSchema, t.Unknown()]) },
  { title: 'GetResolverConfigRequest' },
)

export const ResolverDNSSECValidationStatusSchema = t.UnionEnum(
  [
    'ENABLING',
    'ENABLED',
    'DISABLING',
    'DISABLED',
    'UPDATING_TO_USE_LOCAL_RESOURCE_SETTING',
    'USE_LOCAL_RESOURCE_SETTING',
  ],
  { default: undefined },
)

export const ResolverDnssecConfigSchema = t.Object(
  {
    Id: t.Optional(t.Intersect([ResourceIdSchema, t.Unknown()])),
    OwnerId: t.Optional(t.Intersect([AccountIdSchema, t.Unknown()])),
    ResourceId: t.Optional(t.Intersect([ResourceIdSchema, t.Unknown()])),
    ValidationStatus: t.Optional(t.Intersect([ResolverDNSSECValidationStatusSchema, t.Unknown()])),
  },
  {
    description:
      'A complex type that contains information about a configuration for DNSSEC validation.',
  },
)

export const GetResolverDnssecConfigResponseSchema = t.Object({
  ResolverDNSSECConfig: t.Optional(t.Intersect([ResolverDnssecConfigSchema, t.Unknown()])),
})

export const GetResolverDnssecConfigRequestSchema = t.Object(
  { ResourceId: t.Intersect([ResourceIdSchema, t.Unknown()]) },
  { title: 'GetResolverDnssecConfigRequest' },
)

export const GetResolverEndpointResponseSchema = t.Object({
  ResolverEndpoint: t.Optional(t.Intersect([ResolverEndpointSchema, t.Unknown()])),
})

export const GetResolverEndpointRequestSchema = t.Object(
  { ResolverEndpointId: t.Intersect([ResourceIdSchema, t.Unknown()]) },
  { title: 'GetResolverEndpointRequest' },
)

export const GetResolverQueryLogConfigResponseSchema = t.Object({
  ResolverQueryLogConfig: t.Optional(t.Intersect([ResolverQueryLogConfigSchema, t.Unknown()])),
})

export const GetResolverQueryLogConfigRequestSchema = t.Object(
  { ResolverQueryLogConfigId: t.Intersect([ResourceIdSchema, t.Unknown()]) },
  { title: 'GetResolverQueryLogConfigRequest' },
)

export const GetResolverQueryLogConfigAssociationResponseSchema = t.Object({
  ResolverQueryLogConfigAssociation: t.Optional(
    t.Intersect([ResolverQueryLogConfigAssociationSchema, t.Unknown()]),
  ),
})

export const GetResolverQueryLogConfigAssociationRequestSchema = t.Object(
  { ResolverQueryLogConfigAssociationId: t.Intersect([ResourceIdSchema, t.Unknown()]) },
  { title: 'GetResolverQueryLogConfigAssociationRequest' },
)

export const ResolverQueryLogConfigPolicySchema = t.String({ maxLength: 30000 })

export const GetResolverQueryLogConfigPolicyResponseSchema = t.Object({
  ResolverQueryLogConfigPolicy: t.Optional(
    t.Intersect([ResolverQueryLogConfigPolicySchema, t.Unknown()]),
  ),
})

export const GetResolverQueryLogConfigPolicyRequestSchema = t.Object(
  { Arn: t.Intersect([ArnSchema, t.Unknown()]) },
  { title: 'GetResolverQueryLogConfigPolicyRequest' },
)

export const UnknownResourceExceptionSchema = t.Unknown()

export const GetResolverRuleResponseSchema = t.Object({
  ResolverRule: t.Optional(t.Intersect([ResolverRuleSchema, t.Unknown()])),
})

export const GetResolverRuleRequestSchema = t.Object(
  { ResolverRuleId: t.Intersect([ResourceIdSchema, t.Unknown()]) },
  { title: 'GetResolverRuleRequest' },
)

export const GetResolverRuleAssociationResponseSchema = t.Object({
  ResolverRuleAssociation: t.Optional(t.Intersect([ResolverRuleAssociationSchema, t.Unknown()])),
})

export const GetResolverRuleAssociationRequestSchema = t.Object(
  { ResolverRuleAssociationId: t.Intersect([ResourceIdSchema, t.Unknown()]) },
  { title: 'GetResolverRuleAssociationRequest' },
)

export const ResolverRulePolicySchema = t.String({ maxLength: 30000 })

export const GetResolverRulePolicyResponseSchema = t.Object({
  ResolverRulePolicy: t.Optional(t.Intersect([ResolverRulePolicySchema, t.Unknown()])),
})

export const GetResolverRulePolicyRequestSchema = t.Object(
  { Arn: t.Intersect([ArnSchema, t.Unknown()]) },
  { title: 'GetResolverRulePolicyRequest' },
)

export const ImportFirewallDomainsResponseSchema = t.Object({
  Id: t.Optional(t.Intersect([ResourceIdSchema, t.Unknown()])),
  Name: t.Optional(t.Intersect([NameSchema, t.Unknown()])),
  Status: t.Optional(t.Intersect([FirewallDomainListStatusSchema, t.Unknown()])),
  StatusMessage: t.Optional(t.Intersect([StatusMessageSchema, t.Unknown()])),
})

export const FirewallDomainImportOperationSchema = t.Literal('REPLACE')

export const DomainListFileUrlSchema = t.String({ minLength: 1, maxLength: 1024 })

export const ImportFirewallDomainsRequestSchema = t.Object(
  {
    FirewallDomainListId: t.Intersect([ResourceIdSchema, t.Unknown()]),
    Operation: t.Intersect([FirewallDomainImportOperationSchema, t.Unknown()]),
    DomainFileUrl: t.Intersect([DomainListFileUrlSchema, t.Unknown()]),
  },
  { title: 'ImportFirewallDomainsRequest' },
)

export const NextTokenSchema = t.String()

export const FirewallConfigListSchema = t.Array(FirewallConfigSchema)

export const ListFirewallConfigsResponseSchema = t.Object({
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
  FirewallConfigs: t.Optional(t.Intersect([FirewallConfigListSchema, t.Unknown()])),
})

export const ListFirewallConfigsMaxResultSchema = t.Integer({ minimum: 5, maximum: 10 })

export const ListFirewallConfigsRequestSchema = t.Object(
  {
    MaxResults: t.Optional(t.Intersect([ListFirewallConfigsMaxResultSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
  },
  { title: 'ListFirewallConfigsRequest' },
)

export const FirewallDomainListMetadataSchema = t.Object(
  {
    Id: t.Optional(t.Intersect([ResourceIdSchema, t.Unknown()])),
    Arn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
    Name: t.Optional(t.Intersect([NameSchema, t.Unknown()])),
    CreatorRequestId: t.Optional(t.Intersect([CreatorRequestIdSchema, t.Unknown()])),
    ManagedOwnerName: t.Optional(t.Intersect([ServicePrincipleSchema, t.Unknown()])),
  },
  {
    description:
      '<p>Minimal high-level information for a firewall domain list. The action <a>ListFirewallDomainLists</a> returns an array of these objects. </p> <p>To retrieve full information for a firewall domain list, call <a>GetFirewallDomainList</a> and <a>ListFirewallDomains</a>.</p>',
  },
)

export const FirewallDomainListMetadataListSchema = t.Array(FirewallDomainListMetadataSchema)

export const ListFirewallDomainListsResponseSchema = t.Object({
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
  FirewallDomainLists: t.Optional(t.Intersect([FirewallDomainListMetadataListSchema, t.Unknown()])),
})

export const MaxResultsSchema = t.Integer({ minimum: 1, maximum: 100 })

export const ListFirewallDomainListsRequestSchema = t.Object(
  {
    MaxResults: t.Optional(t.Intersect([MaxResultsSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
  },
  { title: 'ListFirewallDomainListsRequest' },
)

export const FirewallDomainNameSchema = t.String({ minLength: 1, maxLength: 255 })

export const FirewallDomainsSchema = t.Array(FirewallDomainNameSchema)

export const ListFirewallDomainsResponseSchema = t.Object({
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
  Domains: t.Optional(t.Intersect([FirewallDomainsSchema, t.Unknown()])),
})

export const ListDomainMaxResultsSchema = t.Integer({ minimum: 1, maximum: 5000 })

export const ListFirewallDomainsRequestSchema = t.Object(
  {
    FirewallDomainListId: t.Intersect([ResourceIdSchema, t.Unknown()]),
    MaxResults: t.Optional(t.Intersect([ListDomainMaxResultsSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
  },
  { title: 'ListFirewallDomainsRequest' },
)

export const FirewallRuleGroupAssociationsSchema = t.Array(FirewallRuleGroupAssociationSchema)

export const ListFirewallRuleGroupAssociationsResponseSchema = t.Object({
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
  FirewallRuleGroupAssociations: t.Optional(
    t.Intersect([FirewallRuleGroupAssociationsSchema, t.Unknown()]),
  ),
})

export const ListFirewallRuleGroupAssociationsRequestSchema = t.Object(
  {
    FirewallRuleGroupId: t.Optional(t.Intersect([ResourceIdSchema, t.Unknown()])),
    VpcId: t.Optional(t.Intersect([ResourceIdSchema, t.Unknown()])),
    Priority: t.Optional(t.Intersect([PrioritySchema, t.Unknown()])),
    Status: t.Optional(t.Intersect([FirewallRuleGroupAssociationStatusSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([MaxResultsSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
  },
  { title: 'ListFirewallRuleGroupAssociationsRequest' },
)

export const FirewallRuleGroupMetadataSchema = t.Object(
  {
    Id: t.Optional(t.Intersect([ResourceIdSchema, t.Unknown()])),
    Arn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
    Name: t.Optional(t.Intersect([NameSchema, t.Unknown()])),
    OwnerId: t.Optional(t.Intersect([AccountIdSchema, t.Unknown()])),
    CreatorRequestId: t.Optional(t.Intersect([CreatorRequestIdSchema, t.Unknown()])),
    ShareStatus: t.Optional(t.Intersect([ShareStatusSchema, t.Unknown()])),
  },
  {
    description:
      '<p>Minimal high-level information for a firewall rule group. The action <a>ListFirewallRuleGroups</a> returns an array of these objects. </p> <p>To retrieve full information for a firewall rule group, call <a>GetFirewallRuleGroup</a> and <a>ListFirewallRules</a>.</p>',
  },
)

export const FirewallRuleGroupMetadataListSchema = t.Array(FirewallRuleGroupMetadataSchema)

export const ListFirewallRuleGroupsResponseSchema = t.Object({
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
  FirewallRuleGroups: t.Optional(t.Intersect([FirewallRuleGroupMetadataListSchema, t.Unknown()])),
})

export const ListFirewallRuleGroupsRequestSchema = t.Object(
  {
    MaxResults: t.Optional(t.Intersect([MaxResultsSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
  },
  { title: 'ListFirewallRuleGroupsRequest' },
)

export const FirewallRulesSchema = t.Array(FirewallRuleSchema)

export const ListFirewallRulesResponseSchema = t.Object({
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
  FirewallRules: t.Optional(t.Intersect([FirewallRulesSchema, t.Unknown()])),
})

export const ListFirewallRulesRequestSchema = t.Object(
  {
    FirewallRuleGroupId: t.Intersect([ResourceIdSchema, t.Unknown()]),
    Priority: t.Optional(t.Intersect([PrioritySchema, t.Unknown()])),
    Action: t.Optional(t.Intersect([ActionSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([MaxResultsSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
  },
  { title: 'ListFirewallRulesRequest' },
)

export const ResolverConfigListSchema = t.Array(ResolverConfigSchema)

export const ListResolverConfigsResponseSchema = t.Object({
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
  ResolverConfigs: t.Optional(t.Intersect([ResolverConfigListSchema, t.Unknown()])),
})

export const ListResolverConfigsMaxResultSchema = t.Integer({ minimum: 5, maximum: 100 })

export const ListResolverConfigsRequestSchema = t.Object(
  {
    MaxResults: t.Optional(t.Intersect([ListResolverConfigsMaxResultSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
  },
  { title: 'ListResolverConfigsRequest' },
)

export const InvalidNextTokenExceptionSchema = t.Unknown()

export const ResolverDnssecConfigListSchema = t.Array(ResolverDnssecConfigSchema)

export const ListResolverDnssecConfigsResponseSchema = t.Object({
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
  ResolverDnssecConfigs: t.Optional(t.Intersect([ResolverDnssecConfigListSchema, t.Unknown()])),
})

export const FilterNameSchema = t.String({ minLength: 1, maxLength: 64 })

export const FilterValueSchema = t.String({ minLength: 1, maxLength: 600 })

export const FilterValuesSchema = t.Array(FilterValueSchema)

export const FilterSchema = t.Object(
  {
    Name: t.Optional(t.Intersect([FilterNameSchema, t.Unknown()])),
    Values: t.Optional(t.Intersect([FilterValuesSchema, t.Unknown()])),
  },
  {
    description:
      '<p>For Resolver list operations (<a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_route53resolver_ListResolverEndpoints.html">ListResolverEndpoints</a>, <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_route53resolver_ListResolverRules.html">ListResolverRules</a>, <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_route53resolver_ListResolverRuleAssociations.html">ListResolverRuleAssociations</a>, <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_route53resolver_ListResolverQueryLogConfigs.html">ListResolverQueryLogConfigs</a>, <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_route53resolver_ListResolverQueryLogConfigAssociations.html">ListResolverQueryLogConfigAssociations</a>), and <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_route53resolver_ListResolverDnssecConfigs.html">ListResolverDnssecConfigs</a>), an optional specification to return a subset of objects.</p> <p>To filter objects, such as Resolver endpoints or Resolver rules, you specify <code>Name</code> and <code>Values</code>. For example, to list only inbound Resolver endpoints, specify <code>Direction</code> for <code>Name</code> and specify <code>INBOUND</code> for <code>Values</code>. </p>',
  },
)

export const FiltersSchema = t.Array(FilterSchema)

export const ListResolverDnssecConfigsRequestSchema = t.Object(
  {
    MaxResults: t.Optional(t.Intersect([MaxResultsSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
    Filters: t.Optional(t.Intersect([FiltersSchema, t.Unknown()])),
  },
  { title: 'ListResolverDnssecConfigsRequest' },
)

export const IpAddressStatusSchema = t.UnionEnum(
  [
    'CREATING',
    'FAILED_CREATION',
    'ATTACHING',
    'ATTACHED',
    'REMAP_DETACHING',
    'REMAP_ATTACHING',
    'DETACHING',
    'FAILED_RESOURCE_GONE',
    'DELETING',
    'DELETE_FAILED_FAS_EXPIRED',
    'UPDATING',
  ],
  { default: undefined },
)

export const IpAddressResponseSchema = t.Object(
  {
    IpId: t.Optional(t.Intersect([ResourceIdSchema, t.Unknown()])),
    SubnetId: t.Optional(t.Intersect([SubnetIdSchema, t.Unknown()])),
    Ip: t.Optional(t.Intersect([IpSchema, t.Unknown()])),
    Ipv6: t.Optional(t.Intersect([Ipv6Schema, t.Unknown()])),
    Status: t.Optional(t.Intersect([IpAddressStatusSchema, t.Unknown()])),
    StatusMessage: t.Optional(t.Intersect([StatusMessageSchema, t.Unknown()])),
    CreationTime: t.Optional(t.Intersect([Rfc3339TimeStringSchema, t.Unknown()])),
    ModificationTime: t.Optional(t.Intersect([Rfc3339TimeStringSchema, t.Unknown()])),
  },
  {
    description:
      'In the response to a <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_route53resolver_GetResolverEndpoint.html">GetResolverEndpoint</a> request, information about the IP addresses that the Resolver endpoint uses for DNS queries.',
  },
)

export const IpAddressesResponseSchema = t.Array(IpAddressResponseSchema)

export const ListResolverEndpointIpAddressesResponseSchema = t.Object({
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
  MaxResults: t.Optional(t.Intersect([MaxResultsSchema, t.Unknown()])),
  IpAddresses: t.Optional(t.Intersect([IpAddressesResponseSchema, t.Unknown()])),
})

export const ListResolverEndpointIpAddressesRequestSchema = t.Object(
  {
    ResolverEndpointId: t.Intersect([ResourceIdSchema, t.Unknown()]),
    MaxResults: t.Optional(t.Intersect([MaxResultsSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
  },
  { title: 'ListResolverEndpointIpAddressesRequest' },
)

export const ResolverEndpointsSchema = t.Array(ResolverEndpointSchema)

export const ListResolverEndpointsResponseSchema = t.Object({
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
  MaxResults: t.Optional(t.Intersect([MaxResultsSchema, t.Unknown()])),
  ResolverEndpoints: t.Optional(t.Intersect([ResolverEndpointsSchema, t.Unknown()])),
})

export const ListResolverEndpointsRequestSchema = t.Object(
  {
    MaxResults: t.Optional(t.Intersect([MaxResultsSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
    Filters: t.Optional(t.Intersect([FiltersSchema, t.Unknown()])),
  },
  { title: 'ListResolverEndpointsRequest' },
)

export const ResolverQueryLogConfigAssociationListSchema = t.Array(
  ResolverQueryLogConfigAssociationSchema,
)

export const ListResolverQueryLogConfigAssociationsResponseSchema = t.Object({
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
  TotalCount: t.Optional(t.Intersect([CountSchema, t.Unknown()])),
  TotalFilteredCount: t.Optional(t.Intersect([CountSchema, t.Unknown()])),
  ResolverQueryLogConfigAssociations: t.Optional(
    t.Intersect([ResolverQueryLogConfigAssociationListSchema, t.Unknown()]),
  ),
})

export const SortByKeySchema = t.String({ minLength: 1, maxLength: 64 })

export const SortOrderSchema = t.UnionEnum(['ASCENDING', 'DESCENDING'], { default: undefined })

export const ListResolverQueryLogConfigAssociationsRequestSchema = t.Object(
  {
    MaxResults: t.Optional(t.Intersect([MaxResultsSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
    Filters: t.Optional(t.Intersect([FiltersSchema, t.Unknown()])),
    SortBy: t.Optional(t.Intersect([SortByKeySchema, t.Unknown()])),
    SortOrder: t.Optional(t.Intersect([SortOrderSchema, t.Unknown()])),
  },
  { title: 'ListResolverQueryLogConfigAssociationsRequest' },
)

export const ResolverQueryLogConfigListSchema = t.Array(ResolverQueryLogConfigSchema)

export const ListResolverQueryLogConfigsResponseSchema = t.Object({
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
  TotalCount: t.Optional(t.Intersect([CountSchema, t.Unknown()])),
  TotalFilteredCount: t.Optional(t.Intersect([CountSchema, t.Unknown()])),
  ResolverQueryLogConfigs: t.Optional(t.Intersect([ResolverQueryLogConfigListSchema, t.Unknown()])),
})

export const ListResolverQueryLogConfigsRequestSchema = t.Object(
  {
    MaxResults: t.Optional(t.Intersect([MaxResultsSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
    Filters: t.Optional(t.Intersect([FiltersSchema, t.Unknown()])),
    SortBy: t.Optional(t.Intersect([SortByKeySchema, t.Unknown()])),
    SortOrder: t.Optional(t.Intersect([SortOrderSchema, t.Unknown()])),
  },
  { title: 'ListResolverQueryLogConfigsRequest' },
)

export const ResolverRuleAssociationsSchema = t.Array(ResolverRuleAssociationSchema)

export const ListResolverRuleAssociationsResponseSchema = t.Object({
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
  MaxResults: t.Optional(t.Intersect([MaxResultsSchema, t.Unknown()])),
  ResolverRuleAssociations: t.Optional(t.Intersect([ResolverRuleAssociationsSchema, t.Unknown()])),
})

export const ListResolverRuleAssociationsRequestSchema = t.Object(
  {
    MaxResults: t.Optional(t.Intersect([MaxResultsSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
    Filters: t.Optional(t.Intersect([FiltersSchema, t.Unknown()])),
  },
  { title: 'ListResolverRuleAssociationsRequest' },
)

export const ResolverRulesSchema = t.Array(ResolverRuleSchema)

export const ListResolverRulesResponseSchema = t.Object({
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
  MaxResults: t.Optional(t.Intersect([MaxResultsSchema, t.Unknown()])),
  ResolverRules: t.Optional(t.Intersect([ResolverRulesSchema, t.Unknown()])),
})

export const ListResolverRulesRequestSchema = t.Object(
  {
    MaxResults: t.Optional(t.Intersect([MaxResultsSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
    Filters: t.Optional(t.Intersect([FiltersSchema, t.Unknown()])),
  },
  { title: 'ListResolverRulesRequest' },
)

export const ListTagsForResourceResponseSchema = t.Object({
  Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const ListTagsForResourceRequestSchema = t.Object(
  {
    ResourceArn: t.Intersect([ArnSchema, t.Unknown()]),
    MaxResults: t.Optional(t.Intersect([MaxResultsSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
  },
  { title: 'ListTagsForResourceRequest' },
)

export const BooleanSchema = t.Boolean()

export const PutFirewallRuleGroupPolicyResponseSchema = t.Object({
  ReturnValue: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
})

export const PutFirewallRuleGroupPolicyRequestSchema = t.Object(
  {
    Arn: t.Intersect([ArnSchema, t.Unknown()]),
    FirewallRuleGroupPolicy: t.Intersect([FirewallRuleGroupPolicySchema, t.Unknown()]),
  },
  { title: 'PutFirewallRuleGroupPolicyRequest' },
)

export const PutResolverQueryLogConfigPolicyResponseSchema = t.Object(
  { ReturnValue: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])) },
  { description: 'The response to a <code>PutResolverQueryLogConfigPolicy</code> request.' },
)

export const PutResolverQueryLogConfigPolicyRequestSchema = t.Object(
  {
    Arn: t.Intersect([ArnSchema, t.Unknown()]),
    ResolverQueryLogConfigPolicy: t.Intersect([ResolverQueryLogConfigPolicySchema, t.Unknown()]),
  },
  { title: 'PutResolverQueryLogConfigPolicyRequest' },
)

export const InvalidPolicyDocumentSchema = t.Unknown()

export const PutResolverRulePolicyResponseSchema = t.Object(
  { ReturnValue: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])) },
  { description: 'The response to a <code>PutResolverRulePolicy</code> request.' },
)

export const PutResolverRulePolicyRequestSchema = t.Object(
  {
    Arn: t.Intersect([ArnSchema, t.Unknown()]),
    ResolverRulePolicy: t.Intersect([ResolverRulePolicySchema, t.Unknown()]),
  },
  { title: 'PutResolverRulePolicyRequest' },
)

export const TagResourceResponseSchema = t.Object({})

export const TagResourceRequestSchema = t.Object(
  {
    ResourceArn: t.Intersect([ArnSchema, t.Unknown()]),
    Tags: t.Intersect([TagListSchema, t.Unknown()]),
  },
  { title: 'TagResourceRequest' },
)

export const InvalidTagExceptionSchema = t.Unknown()

export const UntagResourceResponseSchema = t.Object({})

export const TagKeyListSchema = t.Array(TagKeySchema, { maxItems: 200 })

export const UntagResourceRequestSchema = t.Object(
  {
    ResourceArn: t.Intersect([ArnSchema, t.Unknown()]),
    TagKeys: t.Intersect([TagKeyListSchema, t.Unknown()]),
  },
  { title: 'UntagResourceRequest' },
)

export const UpdateFirewallConfigResponseSchema = t.Object({
  FirewallConfig: t.Optional(t.Intersect([FirewallConfigSchema, t.Unknown()])),
})

export const UpdateFirewallConfigRequestSchema = t.Object(
  {
    ResourceId: t.Intersect([ResourceIdSchema, t.Unknown()]),
    FirewallFailOpen: t.Intersect([FirewallFailOpenStatusSchema, t.Unknown()]),
  },
  { title: 'UpdateFirewallConfigRequest' },
)

export const UpdateFirewallDomainsResponseSchema = t.Object({
  Id: t.Optional(t.Intersect([ResourceIdSchema, t.Unknown()])),
  Name: t.Optional(t.Intersect([NameSchema, t.Unknown()])),
  Status: t.Optional(t.Intersect([FirewallDomainListStatusSchema, t.Unknown()])),
  StatusMessage: t.Optional(t.Intersect([StatusMessageSchema, t.Unknown()])),
})

export const FirewallDomainUpdateOperationSchema = t.UnionEnum(['ADD', 'REMOVE', 'REPLACE'], {
  default: undefined,
})

export const UpdateFirewallDomainsRequestSchema = t.Object(
  {
    FirewallDomainListId: t.Intersect([ResourceIdSchema, t.Unknown()]),
    Operation: t.Intersect([FirewallDomainUpdateOperationSchema, t.Unknown()]),
    Domains: t.Intersect([FirewallDomainsSchema, t.Unknown()]),
  },
  { title: 'UpdateFirewallDomainsRequest' },
)

export const UpdateFirewallRuleResponseSchema = t.Object({
  FirewallRule: t.Optional(t.Intersect([FirewallRuleSchema, t.Unknown()])),
})

export const UpdateFirewallRuleRequestSchema = t.Object(
  {
    FirewallRuleGroupId: t.Intersect([ResourceIdSchema, t.Unknown()]),
    FirewallDomainListId: t.Intersect([ResourceIdSchema, t.Unknown()]),
    Priority: t.Optional(t.Intersect([PrioritySchema, t.Unknown()])),
    Action: t.Optional(t.Intersect([ActionSchema, t.Unknown()])),
    BlockResponse: t.Optional(t.Intersect([BlockResponseSchema, t.Unknown()])),
    BlockOverrideDomain: t.Optional(t.Intersect([BlockOverrideDomainSchema, t.Unknown()])),
    BlockOverrideDnsType: t.Optional(t.Intersect([BlockOverrideDnsTypeSchema, t.Unknown()])),
    BlockOverrideTtl: t.Optional(t.Intersect([BlockOverrideTtlSchema, t.Unknown()])),
    Name: t.Optional(t.Intersect([NameSchema, t.Unknown()])),
  },
  { title: 'UpdateFirewallRuleRequest' },
)

export const UpdateFirewallRuleGroupAssociationResponseSchema = t.Object({
  FirewallRuleGroupAssociation: t.Optional(
    t.Intersect([FirewallRuleGroupAssociationSchema, t.Unknown()]),
  ),
})

export const UpdateFirewallRuleGroupAssociationRequestSchema = t.Object(
  {
    FirewallRuleGroupAssociationId: t.Intersect([ResourceIdSchema, t.Unknown()]),
    Priority: t.Optional(t.Intersect([PrioritySchema, t.Unknown()])),
    MutationProtection: t.Optional(t.Intersect([MutationProtectionStatusSchema, t.Unknown()])),
    Name: t.Optional(t.Intersect([NameSchema, t.Unknown()])),
  },
  { title: 'UpdateFirewallRuleGroupAssociationRequest' },
)

export const UpdateResolverConfigResponseSchema = t.Object({
  ResolverConfig: t.Optional(t.Intersect([ResolverConfigSchema, t.Unknown()])),
})

export const AutodefinedReverseFlagSchema = t.UnionEnum(
  ['ENABLE', 'DISABLE', 'USE_LOCAL_RESOURCE_SETTING'],
  { default: undefined },
)

export const UpdateResolverConfigRequestSchema = t.Object(
  {
    ResourceId: t.Intersect([ResourceIdSchema, t.Unknown()]),
    AutodefinedReverseFlag: t.Intersect([AutodefinedReverseFlagSchema, t.Unknown()]),
  },
  { title: 'UpdateResolverConfigRequest' },
)

export const UpdateResolverDnssecConfigResponseSchema = t.Object({
  ResolverDNSSECConfig: t.Optional(t.Intersect([ResolverDnssecConfigSchema, t.Unknown()])),
})

export const ValidationSchema = t.UnionEnum(['ENABLE', 'DISABLE', 'USE_LOCAL_RESOURCE_SETTING'], {
  default: undefined,
})

export const UpdateResolverDnssecConfigRequestSchema = t.Object(
  {
    ResourceId: t.Intersect([ResourceIdSchema, t.Unknown()]),
    Validation: t.Intersect([ValidationSchema, t.Unknown()]),
  },
  { title: 'UpdateResolverDnssecConfigRequest' },
)

export const UpdateResolverEndpointResponseSchema = t.Object({
  ResolverEndpoint: t.Optional(t.Intersect([ResolverEndpointSchema, t.Unknown()])),
})

export const UpdateIpAddressSchema = t.Object(
  {
    IpId: t.Intersect([ResourceIdSchema, t.Unknown()]),
    Ipv6: t.Intersect([Ipv6Schema, t.Unknown()]),
  },
  {
    description:
      ' Provides information about the IP address type in response to <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_route53resolver_UpdateResolverEndpoint.html">UpdateResolverEndpoint</a>. ',
  },
)

export const UpdateIpAddressesSchema = t.Array(UpdateIpAddressSchema, { minItems: 0, maxItems: 50 })

export const UpdateResolverEndpointRequestSchema = t.Object(
  {
    ResolverEndpointId: t.Intersect([ResourceIdSchema, t.Unknown()]),
    Name: t.Optional(t.Intersect([NameSchema, t.Unknown()])),
    ResolverEndpointType: t.Optional(t.Intersect([ResolverEndpointTypeSchema, t.Unknown()])),
    UpdateIpAddresses: t.Optional(t.Intersect([UpdateIpAddressesSchema, t.Unknown()])),
  },
  { title: 'UpdateResolverEndpointRequest' },
)

export const UpdateResolverRuleResponseSchema = t.Object({
  ResolverRule: t.Optional(t.Intersect([ResolverRuleSchema, t.Unknown()])),
})

export const ResolverRuleConfigSchema = t.Object(
  {
    Name: t.Optional(t.Intersect([NameSchema, t.Unknown()])),
    TargetIps: t.Optional(t.Intersect([TargetListSchema, t.Unknown()])),
    ResolverEndpointId: t.Optional(t.Intersect([ResourceIdSchema, t.Unknown()])),
  },
  {
    description:
      'In an <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_route53resolver_UpdateResolverRule.html">UpdateResolverRule</a> request, information about the changes that you want to make.',
  },
)

export const UpdateResolverRuleRequestSchema = t.Object(
  {
    ResolverRuleId: t.Intersect([ResourceIdSchema, t.Unknown()]),
    Config: t.Intersect([ResolverRuleConfigSchema, t.Unknown()]),
  },
  { title: 'UpdateResolverRuleRequest' },
)
