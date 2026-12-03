import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const ResourceIdSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))

export type ResourceId = typeof ResourceIdSchema.infer

export const ArnSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))

export type Arn = typeof ArnSchema.infer

export const NameSchema = type('string')
  .and(/(?!^[0-9]+$)([a-zA-Z0-9\-_' ']+)/)
  .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))

export type Name = typeof NameSchema.infer

export const PrioritySchema = type('number.integer')

export type Priority = typeof PrioritySchema.infer

export const MutationProtectionStatusSchema = type("'ENABLED' | 'DISABLED'")

export type MutationProtectionStatus = typeof MutationProtectionStatusSchema.infer

export const ServicePrincipleSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 512 || ctx.mustBe('at most 512 characters'))

export type ServicePrinciple = typeof ServicePrincipleSchema.infer

export const FirewallRuleGroupAssociationStatusSchema = type("'COMPLETE' | 'DELETING' | 'UPDATING'")

export type FirewallRuleGroupAssociationStatus =
  typeof FirewallRuleGroupAssociationStatusSchema.infer

export const StatusMessageSchema = type('string').narrow(
  (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
)

export type StatusMessage = typeof StatusMessageSchema.infer

export const CreatorRequestIdSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))

export type CreatorRequestId = typeof CreatorRequestIdSchema.infer

export const Rfc3339TimeStringSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 20 || ctx.mustBe('at least 20 characters'))
  .narrow((data, ctx) => [...data].length <= 40 || ctx.mustBe('at most 40 characters'))

export type Rfc3339TimeString = typeof Rfc3339TimeStringSchema.infer

export const FirewallRuleGroupAssociationSchema = type({
  'Id?': type(ResourceIdSchema).and(
    type('unknown').describe('The identifier for the association.'),
  ),
  'Arn?': type(ArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the firewall rule group association.',
    ),
  ),
  'FirewallRuleGroupId?': type(ResourceIdSchema).and(
    type('unknown').describe('The unique identifier of the firewall rule group. '),
  ),
  'VpcId?': type(ResourceIdSchema).and(
    type('unknown').describe(
      'The unique identifier of the VPC that is associated with the rule group. ',
    ),
  ),
  'Name?': type(NameSchema).and(type('unknown').describe('The name of the association.')),
  'Priority?': type(PrioritySchema).and(
    type('unknown').describe(
      'The setting that determines the processing order of the rule group among the rule groups that are associated with a single VPC. DNS Firewall filters VPC traffic starting from rule group with the lowest numeric priority setting. ',
    ),
  ),
  'MutationProtection?': type(MutationProtectionStatusSchema).and(
    type('unknown').describe(
      'If enabled, this setting disallows modification or removal of the association, to help prevent against accidentally altering DNS firewall protections. ',
    ),
  ),
  'ManagedOwnerName?': type(ServicePrincipleSchema).and(
    type('unknown').describe(
      'The owner of the association, used only for associations that are not managed by you. If you use Firewall Manager to manage your DNS Firewalls, then this reports Firewall Manager as the managed owner.',
    ),
  ),
  'Status?': type(FirewallRuleGroupAssociationStatusSchema).and(
    type('unknown').describe('The current status of the association.'),
  ),
  'StatusMessage?': type(StatusMessageSchema).and(
    type('unknown').describe(
      'Additional information about the status of the response, if available.',
    ),
  ),
  'CreatorRequestId?': type(CreatorRequestIdSchema).and(
    type('unknown').describe(
      'A unique string defined by you to identify the request. This allows you to retry failed requests without the risk of running the operation twice. This can be any unique string, for example, a timestamp. ',
    ),
  ),
  'CreationTime?': type(Rfc3339TimeStringSchema).and(
    type('unknown').describe(
      'The date and time that the association was created, in Unix time format and Coordinated Universal Time (UTC). ',
    ),
  ),
  'ModificationTime?': type(Rfc3339TimeStringSchema).and(
    type('unknown').describe(
      'The date and time that the association was last modified, in Unix time format and Coordinated Universal Time (UTC).',
    ),
  ),
}).describe(
  'An association between a firewall rule group and a VPC, which enables DNS filtering for the VPC. ',
)

export type FirewallRuleGroupAssociation = typeof FirewallRuleGroupAssociationSchema.infer

export const AssociateFirewallRuleGroupResponseSchema = type({
  'FirewallRuleGroupAssociation?': type(FirewallRuleGroupAssociationSchema).and(
    type('unknown').describe(
      'The association that you just created. The association has an ID that you can use to identify it in other requests, like update and delete.',
    ),
  ),
})

export type AssociateFirewallRuleGroupResponse =
  typeof AssociateFirewallRuleGroupResponseSchema.infer

export const TagKeySchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))

export type TagKey = typeof TagKeySchema.infer

export const TagValueSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type TagValue = typeof TagValueSchema.infer

export const TagSchema = type({
  Key: type(TagKeySchema).and(
    type('unknown').describe(
      'The name for the tag. For example, if you want to associate Resolver resources with the account IDs of your customers for billing purposes, the value of <code>Key</code> might be <code>account-id</code>.',
    ),
  ),
  Value: type(TagValueSchema).and(
    type('unknown').describe(
      "The value for the tag. For example, if <code>Key</code> is <code>account-id</code>, then <code>Value</code> might be the ID of the customer account that you're creating the resource for.",
    ),
  ),
}).describe(
  'One tag that you want to add to the specified resource. A tag consists of a <code>Key</code> (a name for the tag) and a <code>Value</code>.',
)

export type Tag = typeof TagSchema.infer

export const TagListSchema = type(type(TagSchema).array()).and(type('unknown[] <= 200'))

export type TagList = typeof TagListSchema.infer

export const AssociateFirewallRuleGroupRequestSchema = type({
  CreatorRequestId: type(CreatorRequestIdSchema).and(
    type('unknown').describe(
      'A unique string that identifies the request and that allows failed requests to be retried without the risk of running the operation twice. <code>CreatorRequestId</code> can be any unique string, for example, a date/time stamp. ',
    ),
  ),
  FirewallRuleGroupId: type(ResourceIdSchema).and(
    type('unknown').describe('The unique identifier of the firewall rule group. '),
  ),
  VpcId: type(ResourceIdSchema).and(
    type('unknown').describe(
      'The unique identifier of the VPC that you want to associate with the rule group. ',
    ),
  ),
  Priority: type(PrioritySchema).and(
    type('unknown').describe(
      '<p>The setting that determines the processing order of the rule group among the rule groups that you associate with the specified VPC. DNS Firewall filters VPC traffic starting from the rule group with the lowest numeric priority setting. </p> <p>You must specify a unique priority for each rule group that you associate with a single VPC. To make it easier to insert rule groups later, leave space between the numbers, for example, use 101, 200, and so on. You can change the priority setting for a rule group association after you create it.</p> <p>The allowed values for <code>Priority</code> are between 100 and 9900.</p>',
    ),
  ),
  Name: type(NameSchema).and(
    type('unknown').describe(
      'A name that lets you identify the association, to manage and use it.',
    ),
  ),
  'MutationProtection?': type(MutationProtectionStatusSchema).and(
    type('unknown').describe(
      'If enabled, this setting disallows modification or removal of the association, to help prevent against accidentally altering DNS firewall protections. When you create the association, the default setting is <code>DISABLED</code>. ',
    ),
  ),
  'Tags?': type(TagListSchema).and(
    type('unknown').describe(
      'A list of the tag keys and values that you want to associate with the rule group association. ',
    ),
  ),
})

export type AssociateFirewallRuleGroupRequest = typeof AssociateFirewallRuleGroupRequestSchema.infer

export const ResourceNotFoundExceptionSchema = type('unknown')

export type ResourceNotFoundException = typeof ResourceNotFoundExceptionSchema.infer

export const ValidationExceptionSchema = type('unknown')

export type ValidationException = typeof ValidationExceptionSchema.infer

export const LimitExceededExceptionSchema = type('unknown')

export type LimitExceededException = typeof LimitExceededExceptionSchema.infer

export const ConflictExceptionSchema = type('unknown')

export type ConflictException = typeof ConflictExceptionSchema.infer

export const AccessDeniedExceptionSchema = type('unknown')

export type AccessDeniedException = typeof AccessDeniedExceptionSchema.infer

export const InternalServiceErrorExceptionSchema = type('unknown')

export type InternalServiceErrorException = typeof InternalServiceErrorExceptionSchema.infer

export const ThrottlingExceptionSchema = type('unknown')

export type ThrottlingException = typeof ThrottlingExceptionSchema.infer

export const SecurityGroupIdsSchema = type(ResourceIdSchema).array()

export type SecurityGroupIds = typeof SecurityGroupIdsSchema.infer

export const ResolverEndpointDirectionSchema = type("'INBOUND' | 'OUTBOUND'")

export type ResolverEndpointDirection = typeof ResolverEndpointDirectionSchema.infer

export const IpAddressCountSchema = type('number.integer')

export type IpAddressCount = typeof IpAddressCountSchema.infer

export const ResolverEndpointStatusSchema = type(
  "'CREATING' | 'OPERATIONAL' | 'UPDATING' | 'AUTO_RECOVERING' | 'ACTION_NEEDED' | 'DELETING'",
)

export type ResolverEndpointStatus = typeof ResolverEndpointStatusSchema.infer

export const ResolverEndpointTypeSchema = type("'IPV6' | 'IPV4' | 'DUALSTACK'")

export type ResolverEndpointType = typeof ResolverEndpointTypeSchema.infer

export const ResolverEndpointSchema = type({
  'Id?': type(ResourceIdSchema).and(type('unknown').describe('The ID of the Resolver endpoint.')),
  'CreatorRequestId?': type(CreatorRequestIdSchema).and(
    type('unknown').describe(
      'A unique string that identifies the request that created the Resolver endpoint. The <code>CreatorRequestId</code> allows failed requests to be retried without the risk of running the operation twice.',
    ),
  ),
  'Arn?': type(ArnSchema).and(
    type('unknown').describe('The ARN (Amazon Resource Name) for the Resolver endpoint.'),
  ),
  'Name?': type(NameSchema).and(
    type('unknown').describe(
      'The name that you assigned to the Resolver endpoint when you submitted a <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_route53resolver_CreateResolverEndpoint.html">CreateResolverEndpoint</a> request.',
    ),
  ),
  'SecurityGroupIds?': type(SecurityGroupIdsSchema).and(
    type('unknown').describe(
      "The ID of one or more security groups that control access to this VPC. The security group must include one or more inbound rules (for inbound endpoints) or outbound rules (for outbound endpoints). Inbound and outbound rules must allow TCP and UDP access. For inbound access, open port 53. For outbound access, open the port that you're using for DNS queries on your network.",
    ),
  ),
  'Direction?': type(ResolverEndpointDirectionSchema).and(
    type('unknown').describe(
      '<p>Indicates whether the Resolver endpoint allows inbound or outbound DNS queries:</p> <ul> <li> <p> <code>INBOUND</code>: allows DNS queries to your VPC from your network</p> </li> <li> <p> <code>OUTBOUND</code>: allows DNS queries from your VPC to your network</p> </li> </ul>',
    ),
  ),
  'IpAddressCount?': type(IpAddressCountSchema).and(
    type('unknown').describe(
      'The number of IP addresses that the Resolver endpoint can use for DNS queries.',
    ),
  ),
  'HostVPCId?': type(ResourceIdSchema).and(
    type('unknown').describe('The ID of the VPC that you want to create the Resolver endpoint in.'),
  ),
  'Status?': type(ResolverEndpointStatusSchema).and(
    type('unknown').describe(
      "<p>A code that specifies the current status of the Resolver endpoint. Valid values include the following:</p> <ul> <li> <p> <code>CREATING</code>: Resolver is creating and configuring one or more Amazon VPC network interfaces for this endpoint.</p> </li> <li> <p> <code>OPERATIONAL</code>: The Amazon VPC network interfaces for this endpoint are correctly configured and able to pass inbound or outbound DNS queries between your network and Resolver.</p> </li> <li> <p> <code>UPDATING</code>: Resolver is associating or disassociating one or more network interfaces with this endpoint.</p> </li> <li> <p> <code>AUTO_RECOVERING</code>: Resolver is trying to recover one or more of the network interfaces that are associated with this endpoint. During the recovery process, the endpoint functions with limited capacity because of the limit on the number of DNS queries per IP address (per network interface). For the current limit, see <a href=\"https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/DNSLimitations.html#limits-api-entities-resolver\">Limits on Route 53 Resolver</a>.</p> </li> <li> <p> <code>ACTION_NEEDED</code>: This endpoint is unhealthy, and Resolver can't automatically recover it. To resolve the problem, we recommend that you check each IP address that you associated with the endpoint. For each IP address that isn't available, add another IP address and then delete the IP address that isn't available. (An endpoint must always include at least two IP addresses.) A status of <code>ACTION_NEEDED</code> can have a variety of causes. Here are two common causes:</p> <ul> <li> <p>One or more of the network interfaces that are associated with the endpoint were deleted using Amazon VPC.</p> </li> <li> <p>The network interface couldn't be created for some reason that's outside the control of Resolver.</p> </li> </ul> </li> <li> <p> <code>DELETING</code>: Resolver is deleting this endpoint and the associated network interfaces.</p> </li> </ul>",
    ),
  ),
  'StatusMessage?': type(StatusMessageSchema).and(
    type('unknown').describe('A detailed description of the status of the Resolver endpoint.'),
  ),
  'CreationTime?': type(Rfc3339TimeStringSchema).and(
    type('unknown').describe(
      'The date and time that the endpoint was created, in Unix time format and Coordinated Universal Time (UTC).',
    ),
  ),
  'ModificationTime?': type(Rfc3339TimeStringSchema).and(
    type('unknown').describe(
      'The date and time that the endpoint was last modified, in Unix time format and Coordinated Universal Time (UTC).',
    ),
  ),
  'ResolverEndpointType?': type(ResolverEndpointTypeSchema).and(
    type('unknown').describe(' The Resolver endpoint IP address type. '),
  ),
}).describe(
  'In the response to a <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_route53resolver_CreateResolverEndpoint.html">CreateResolverEndpoint</a>, <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_route53resolver_DeleteResolverEndpoint.html">DeleteResolverEndpoint</a>, <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_route53resolver_GetResolverEndpoint.html">GetResolverEndpoint</a>, Updates the name, or ResolverEndpointType for an endpoint, or <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_route53resolver_UpdateResolverEndpoint.html">UpdateResolverEndpoint</a> request, a complex type that contains settings for an existing inbound or outbound Resolver endpoint.',
)

export type ResolverEndpoint = typeof ResolverEndpointSchema.infer

export const AssociateResolverEndpointIpAddressResponseSchema = type({
  'ResolverEndpoint?': type(ResolverEndpointSchema).and(
    type('unknown').describe(
      'The response to an <code>AssociateResolverEndpointIpAddress</code> request.',
    ),
  ),
})

export type AssociateResolverEndpointIpAddressResponse =
  typeof AssociateResolverEndpointIpAddressResponseSchema.infer

export const SubnetIdSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters'))

export type SubnetId = typeof SubnetIdSchema.infer

export const IpSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 7 || ctx.mustBe('at least 7 characters'))
  .narrow((data, ctx) => [...data].length <= 36 || ctx.mustBe('at most 36 characters'))

export type Ip = typeof IpSchema.infer

export const Ipv6Schema = type('string')
  .narrow((data, ctx) => [...data].length >= 7 || ctx.mustBe('at least 7 characters'))
  .narrow((data, ctx) => [...data].length <= 39 || ctx.mustBe('at most 39 characters'))

export type Ipv6 = typeof Ipv6Schema.infer

export const IpAddressUpdateSchema = type({
  'IpId?': type(ResourceIdSchema).and(
    type('unknown').describe(
      ' <i>Only when removing an IP address from a Resolver endpoint</i>: The ID of the IP address that you want to remove. To get this ID, use <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_route53resolver_GetResolverEndpoint.html">GetResolverEndpoint</a>.',
    ),
  ),
  'SubnetId?': type(SubnetIdSchema).and(
    type('unknown').describe(
      'The ID of the subnet that includes the IP address that you want to update. To get this ID, use <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_route53resolver_GetResolverEndpoint.html">GetResolverEndpoint</a>.',
    ),
  ),
  'Ip?': type(IpSchema).and(type('unknown').describe('The new IPv4 address.')),
  'Ipv6?': type(Ipv6Schema).and(type('unknown').describe(' The new IPv6 address. ')),
}).describe(
  'In an <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_route53resolver_UpdateResolverEndpoint.html">UpdateResolverEndpoint</a> request, information about an IP address to update.',
)

export type IpAddressUpdate = typeof IpAddressUpdateSchema.infer

export const AssociateResolverEndpointIpAddressRequestSchema = type({
  ResolverEndpointId: type(ResourceIdSchema).and(
    type('unknown').describe(
      'The ID of the Resolver endpoint that you want to associate IP addresses with.',
    ),
  ),
  IpAddress: type(IpAddressUpdateSchema).and(
    type('unknown').describe(
      'Either the IPv4 address that you want to add to a Resolver endpoint or a subnet ID. If you specify a subnet ID, Resolver chooses an IP address for you from the available IPs in the specified subnet.',
    ),
  ),
})

export type AssociateResolverEndpointIpAddressRequest =
  typeof AssociateResolverEndpointIpAddressRequestSchema.infer

export const InvalidParameterExceptionSchema = type('unknown')

export type InvalidParameterException = typeof InvalidParameterExceptionSchema.infer

export const InvalidRequestExceptionSchema = type('unknown')

export type InvalidRequestException = typeof InvalidRequestExceptionSchema.infer

export const ResourceExistsExceptionSchema = type('unknown')

export type ResourceExistsException = typeof ResourceExistsExceptionSchema.infer

export const ResolverQueryLogConfigAssociationStatusSchema = type(
  "'CREATING' | 'ACTIVE' | 'ACTION_NEEDED' | 'DELETING' | 'FAILED'",
)

export type ResolverQueryLogConfigAssociationStatus =
  typeof ResolverQueryLogConfigAssociationStatusSchema.infer

export const ResolverQueryLogConfigAssociationErrorSchema = type(
  "'NONE' | 'DESTINATION_NOT_FOUND' | 'ACCESS_DENIED' | 'INTERNAL_SERVICE_ERROR'",
)

export type ResolverQueryLogConfigAssociationError =
  typeof ResolverQueryLogConfigAssociationErrorSchema.infer

export const ResolverQueryLogConfigAssociationErrorMessageSchema = type('string')

export type ResolverQueryLogConfigAssociationErrorMessage =
  typeof ResolverQueryLogConfigAssociationErrorMessageSchema.infer

export const ResolverQueryLogConfigAssociationSchema = type({
  'Id?': type(ResourceIdSchema).and(
    type('unknown').describe('The ID of the query logging association.'),
  ),
  'ResolverQueryLogConfigId?': type(ResourceIdSchema).and(
    type('unknown').describe(
      'The ID of the query logging configuration that a VPC is associated with.',
    ),
  ),
  'ResourceId?': type(ResourceIdSchema).and(
    type('unknown').describe(
      'The ID of the Amazon VPC that is associated with the query logging configuration.',
    ),
  ),
  'Status?': type(ResolverQueryLogConfigAssociationStatusSchema).and(
    type('unknown').describe(
      "<p>The status of the specified query logging association. Valid values include the following:</p> <ul> <li> <p> <code>CREATING</code>: Resolver is creating an association between an Amazon VPC and a query logging configuration.</p> </li> <li> <p> <code>CREATED</code>: The association between an Amazon VPC and a query logging configuration was successfully created. Resolver is logging queries that originate in the specified VPC.</p> </li> <li> <p> <code>DELETING</code>: Resolver is deleting this query logging association.</p> </li> <li> <p> <code>FAILED</code>: Resolver either couldn't create or couldn't delete the query logging association.</p> </li> </ul>",
    ),
  ),
  'Error?': type(ResolverQueryLogConfigAssociationErrorSchema).and(
    type('unknown').describe(
      "<p>If the value of <code>Status</code> is <code>FAILED</code>, the value of <code>Error</code> indicates the cause:</p> <ul> <li> <p> <code>DESTINATION_NOT_FOUND</code>: The specified destination (for example, an Amazon S3 bucket) was deleted.</p> </li> <li> <p> <code>ACCESS_DENIED</code>: Permissions don't allow sending logs to the destination.</p> </li> </ul> <p>If the value of <code>Status</code> is a value other than <code>FAILED</code>, <code>Error</code> is null. </p>",
    ),
  ),
  'ErrorMessage?': type(ResolverQueryLogConfigAssociationErrorMessageSchema).and(
    type('unknown').describe(
      'Contains additional information about the error. If the value or <code>Error</code> is null, the value of <code>ErrorMessage</code> also is null.',
    ),
  ),
  'CreationTime?': type(Rfc3339TimeStringSchema).and(
    type('unknown').describe(
      'The date and time that the VPC was associated with the query logging configuration, in Unix time format and Coordinated Universal Time (UTC).',
    ),
  ),
}).describe(
  'In the response to an <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_route53resolver_AssociateResolverQueryLogConfig.html">AssociateResolverQueryLogConfig</a>, <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_route53resolver_DisassociateResolverQueryLogConfig.html">DisassociateResolverQueryLogConfig</a>, <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_route53resolver_GetResolverQueryLogConfigAssociation.html">GetResolverQueryLogConfigAssociation</a>, or <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_route53resolver_ListResolverQueryLogConfigAssociations.html">ListResolverQueryLogConfigAssociations</a>, request, a complex type that contains settings for a specified association between an Amazon VPC and a query logging configuration.',
)

export type ResolverQueryLogConfigAssociation = typeof ResolverQueryLogConfigAssociationSchema.infer

export const AssociateResolverQueryLogConfigResponseSchema = type({
  'ResolverQueryLogConfigAssociation?': type(ResolverQueryLogConfigAssociationSchema).and(
    type('unknown').describe(
      'A complex type that contains settings for a specified association between an Amazon VPC and a query logging configuration.',
    ),
  ),
})

export type AssociateResolverQueryLogConfigResponse =
  typeof AssociateResolverQueryLogConfigResponseSchema.infer

export const AssociateResolverQueryLogConfigRequestSchema = type({
  ResolverQueryLogConfigId: type(ResourceIdSchema).and(
    type('unknown').describe(
      'The ID of the query logging configuration that you want to associate a VPC with.',
    ),
  ),
  ResourceId: type(ResourceIdSchema).and(
    type('unknown').describe(
      '<p>The ID of an Amazon VPC that you want this query logging configuration to log queries for.</p> <note> <p>The VPCs and the query logging configuration must be in the same Region.</p> </note>',
    ),
  ),
})

export type AssociateResolverQueryLogConfigRequest =
  typeof AssociateResolverQueryLogConfigRequestSchema.infer

export const ResolverRuleAssociationStatusSchema = type(
  "'CREATING' | 'COMPLETE' | 'DELETING' | 'FAILED' | 'OVERRIDDEN'",
)

export type ResolverRuleAssociationStatus = typeof ResolverRuleAssociationStatusSchema.infer

export const ResolverRuleAssociationSchema = type({
  'Id?': type(ResourceIdSchema).and(
    type('unknown').describe(
      'The ID of the association between a Resolver rule and a VPC. Resolver assigns this value when you submit an <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_route53resolver_AssociateResolverRule.html">AssociateResolverRule</a> request.',
    ),
  ),
  'ResolverRuleId?': type(ResourceIdSchema).and(
    type('unknown').describe(
      'The ID of the Resolver rule that you associated with the VPC that is specified by <code>VPCId</code>.',
    ),
  ),
  'Name?': type(NameSchema).and(
    type('unknown').describe('The name of an association between a Resolver rule and a VPC.'),
  ),
  'VPCId?': type(ResourceIdSchema).and(
    type('unknown').describe('The ID of the VPC that you associated the Resolver rule with.'),
  ),
  'Status?': type(ResolverRuleAssociationStatusSchema).and(
    type('unknown').describe(
      'A code that specifies the current status of the association between a Resolver rule and a VPC.',
    ),
  ),
  'StatusMessage?': type(StatusMessageSchema).and(
    type('unknown').describe(
      'A detailed description of the status of the association between a Resolver rule and a VPC.',
    ),
  ),
}).describe(
  'In the response to an <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_route53resolver_AssociateResolverRule.html">AssociateResolverRule</a>, <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_route53resolver_DisassociateResolverRule.html">DisassociateResolverRule</a>, or <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_route53resolver_ListResolverRuleAssociations.html">ListResolverRuleAssociations</a> request, provides information about an association between a Resolver rule and a VPC. The association determines which DNS queries that originate in the VPC are forwarded to your network. ',
)

export type ResolverRuleAssociation = typeof ResolverRuleAssociationSchema.infer

export const AssociateResolverRuleResponseSchema = type({
  'ResolverRuleAssociation?': type(ResolverRuleAssociationSchema).and(
    type('unknown').describe(
      'Information about the <code>AssociateResolverRule</code> request, including the status of the request.',
    ),
  ),
})

export type AssociateResolverRuleResponse = typeof AssociateResolverRuleResponseSchema.infer

export const AssociateResolverRuleRequestSchema = type({
  ResolverRuleId: type(ResourceIdSchema).and(
    type('unknown').describe(
      'The ID of the Resolver rule that you want to associate with the VPC. To list the existing Resolver rules, use <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_route53resolver_ListResolverRules.html">ListResolverRules</a>.',
    ),
  ),
  'Name?': type(NameSchema).and(
    type('unknown').describe(
      "A name for the association that you're creating between a Resolver rule and a VPC.",
    ),
  ),
  VPCId: type(ResourceIdSchema).and(
    type('unknown').describe(
      'The ID of the VPC that you want to associate the Resolver rule with.',
    ),
  ),
})

export type AssociateResolverRuleRequest = typeof AssociateResolverRuleRequestSchema.infer

export const ResourceUnavailableExceptionSchema = type('unknown')

export type ResourceUnavailableException = typeof ResourceUnavailableExceptionSchema.infer

export const UnsignedSchema = type('number.integer')

export type Unsigned = typeof UnsignedSchema.infer

export const FirewallDomainListStatusSchema = type(
  "'COMPLETE' | 'COMPLETE_IMPORT_FAILED' | 'IMPORTING' | 'DELETING' | 'UPDATING'",
)

export type FirewallDomainListStatus = typeof FirewallDomainListStatusSchema.infer

export const FirewallDomainListSchema = type({
  'Id?': type(ResourceIdSchema).and(type('unknown').describe('The ID of the domain list. ')),
  'Arn?': type(ArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the firewall domain list.'),
  ),
  'Name?': type(NameSchema).and(type('unknown').describe('The name of the domain list. ')),
  'DomainCount?': type(UnsignedSchema).and(
    type('unknown').describe('The number of domain names that are specified in the domain list.'),
  ),
  'Status?': type(FirewallDomainListStatusSchema).and(
    type('unknown').describe('The status of the domain list. '),
  ),
  'StatusMessage?': type(StatusMessageSchema).and(
    type('unknown').describe('Additional information about the status of the list, if available.'),
  ),
  'ManagedOwnerName?': type(ServicePrincipleSchema).and(
    type('unknown').describe(
      'The owner of the list, used only for lists that are not managed by you. For example, the managed domain list <code>AWSManagedDomainsMalwareDomainList</code> has the managed owner name <code>Route 53 Resolver DNS Firewall</code>.',
    ),
  ),
  'CreatorRequestId?': type(CreatorRequestIdSchema).and(
    type('unknown').describe(
      'A unique string defined by you to identify the request. This allows you to retry failed requests without the risk of running the operation twice. This can be any unique string, for example, a timestamp. ',
    ),
  ),
  'CreationTime?': type(Rfc3339TimeStringSchema).and(
    type('unknown').describe(
      'The date and time that the domain list was created, in Unix time format and Coordinated Universal Time (UTC). ',
    ),
  ),
  'ModificationTime?': type(Rfc3339TimeStringSchema).and(
    type('unknown').describe(
      'The date and time that the domain list was last modified, in Unix time format and Coordinated Universal Time (UTC). ',
    ),
  ),
}).describe(
  '<p>High-level information about a list of firewall domains for use in a <a>FirewallRule</a>. This is returned by <a>GetFirewallDomainList</a>.</p> <p>To retrieve the domains that are defined for this domain list, call <a>ListFirewallDomains</a>.</p>',
)

export type FirewallDomainList = typeof FirewallDomainListSchema.infer

export const CreateFirewallDomainListResponseSchema = type({
  'FirewallDomainList?': type(FirewallDomainListSchema).and(
    type('unknown').describe('The domain list that you just created.'),
  ),
})

export type CreateFirewallDomainListResponse = typeof CreateFirewallDomainListResponseSchema.infer

export const CreateFirewallDomainListRequestSchema = type({
  CreatorRequestId: type(CreatorRequestIdSchema).and(
    type('unknown').describe(
      'A unique string that identifies the request and that allows you to retry failed requests without the risk of running the operation twice. <code>CreatorRequestId</code> can be any unique string, for example, a date/time stamp. ',
    ),
  ),
  Name: type(NameSchema).and(
    type('unknown').describe('A name that lets you identify the domain list to manage and use it.'),
  ),
  'Tags?': type(TagListSchema).and(
    type('unknown').describe(
      'A list of the tag keys and values that you want to associate with the domain list. ',
    ),
  ),
})

export type CreateFirewallDomainListRequest = typeof CreateFirewallDomainListRequestSchema.infer

export const ActionSchema = type("'ALLOW' | 'BLOCK' | 'ALERT'")

export type Action = typeof ActionSchema.infer

export const BlockResponseSchema = type("'NODATA' | 'NXDOMAIN' | 'OVERRIDE'")

export type BlockResponse = typeof BlockResponseSchema.infer

export const BlockOverrideDomainSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))

export type BlockOverrideDomain = typeof BlockOverrideDomainSchema.infer

export const BlockOverrideDnsTypeSchema = type("'CNAME'")

export type BlockOverrideDnsType = typeof BlockOverrideDnsTypeSchema.infer

export const FirewallRuleSchema = type({
  'FirewallRuleGroupId?': type(ResourceIdSchema).and(
    type('unknown').describe('The unique identifier of the firewall rule group of the rule. '),
  ),
  'FirewallDomainListId?': type(ResourceIdSchema).and(
    type('unknown').describe("The ID of the domain list that's used in the rule. "),
  ),
  'Name?': type(NameSchema).and(type('unknown').describe('The name of the rule. ')),
  'Priority?': type(PrioritySchema).and(
    type('unknown').describe(
      'The priority of the rule in the rule group. This value must be unique within the rule group. DNS Firewall processes the rules in a rule group by order of priority, starting from the lowest setting.',
    ),
  ),
  'Action?': type(ActionSchema).and(
    type('unknown').describe(
      "<p>The action that DNS Firewall should take on a DNS query when it matches one of the domains in the rule's domain list:</p> <ul> <li> <p> <code>ALLOW</code> - Permit the request to go through.</p> </li> <li> <p> <code>ALERT</code> - Permit the request to go through but send an alert to the logs.</p> </li> <li> <p> <code>BLOCK</code> - Disallow the request. If this is specified, additional handling details are provided in the rule's <code>BlockResponse</code> setting. </p> </li> </ul>",
    ),
  ),
  'BlockResponse?': type(BlockResponseSchema).and(
    type('unknown').describe(
      "<p>The way that you want DNS Firewall to block the request. Used for the rule action setting <code>BLOCK</code>.</p> <ul> <li> <p> <code>NODATA</code> - Respond indicating that the query was successful, but no response is available for it.</p> </li> <li> <p> <code>NXDOMAIN</code> - Respond indicating that the domain name that's in the query doesn't exist.</p> </li> <li> <p> <code>OVERRIDE</code> - Provide a custom override in the response. This option requires custom handling details in the rule's <code>BlockOverride*</code> settings. </p> </li> </ul>",
    ),
  ),
  'BlockOverrideDomain?': type(BlockOverrideDomainSchema).and(
    type('unknown').describe(
      'The custom DNS record to send back in response to the query. Used for the rule action <code>BLOCK</code> with a <code>BlockResponse</code> setting of <code>OVERRIDE</code>.',
    ),
  ),
  'BlockOverrideDnsType?': type(BlockOverrideDnsTypeSchema).and(
    type('unknown').describe(
      "The DNS record's type. This determines the format of the record value that you provided in <code>BlockOverrideDomain</code>. Used for the rule action <code>BLOCK</code> with a <code>BlockResponse</code> setting of <code>OVERRIDE</code>.",
    ),
  ),
  'BlockOverrideTtl?': type(UnsignedSchema).and(
    type('unknown').describe(
      'The recommended amount of time, in seconds, for the DNS resolver or web browser to cache the provided override record. Used for the rule action <code>BLOCK</code> with a <code>BlockResponse</code> setting of <code>OVERRIDE</code>.',
    ),
  ),
  'CreatorRequestId?': type(CreatorRequestIdSchema).and(
    type('unknown').describe(
      'A unique string defined by you to identify the request. This allows you to retry failed requests without the risk of executing the operation twice. This can be any unique string, for example, a timestamp. ',
    ),
  ),
  'CreationTime?': type(Rfc3339TimeStringSchema).and(
    type('unknown').describe(
      'The date and time that the rule was created, in Unix time format and Coordinated Universal Time (UTC). ',
    ),
  ),
  'ModificationTime?': type(Rfc3339TimeStringSchema).and(
    type('unknown').describe(
      'The date and time that the rule was last modified, in Unix time format and Coordinated Universal Time (UTC).',
    ),
  ),
}).describe('A single firewall rule in a rule group.')

export type FirewallRule = typeof FirewallRuleSchema.infer

export const CreateFirewallRuleResponseSchema = type({
  'FirewallRule?': type(FirewallRuleSchema).and(
    type('unknown').describe('The firewall rule that you just created. '),
  ),
})

export type CreateFirewallRuleResponse = typeof CreateFirewallRuleResponseSchema.infer

export const BlockOverrideTtlSchema = type('number.integer >= 0 & number.integer <= 604800')

export type BlockOverrideTtl = typeof BlockOverrideTtlSchema.infer

export const CreateFirewallRuleRequestSchema = type({
  CreatorRequestId: type(CreatorRequestIdSchema).and(
    type('unknown').describe(
      'A unique string that identifies the request and that allows you to retry failed requests without the risk of running the operation twice. <code>CreatorRequestId</code> can be any unique string, for example, a date/time stamp. ',
    ),
  ),
  FirewallRuleGroupId: type(ResourceIdSchema).and(
    type('unknown').describe(
      'The unique identifier of the firewall rule group where you want to create the rule. ',
    ),
  ),
  FirewallDomainListId: type(ResourceIdSchema).and(
    type('unknown').describe('The ID of the domain list that you want to use in the rule. '),
  ),
  Priority: type(PrioritySchema).and(
    type('unknown').describe(
      '<p>The setting that determines the processing order of the rule in the rule group. DNS Firewall processes the rules in a rule group by order of priority, starting from the lowest setting.</p> <p>You must specify a unique priority for each rule in a rule group. To make it easier to insert rules later, leave space between the numbers, for example, use 100, 200, and so on. You can change the priority setting for the rules in a rule group at any time.</p>',
    ),
  ),
  Action: type(ActionSchema).and(
    type('unknown').describe(
      "<p>The action that DNS Firewall should take on a DNS query when it matches one of the domains in the rule's domain list:</p> <ul> <li> <p> <code>ALLOW</code> - Permit the request to go through.</p> </li> <li> <p> <code>ALERT</code> - Permit the request and send metrics and logs to Cloud Watch.</p> </li> <li> <p> <code>BLOCK</code> - Disallow the request. This option requires additional details in the rule's <code>BlockResponse</code>. </p> </li> </ul>",
    ),
  ),
  'BlockResponse?': type(BlockResponseSchema).and(
    type('unknown').describe(
      "<p>The way that you want DNS Firewall to block the request, used with the rule action setting <code>BLOCK</code>. </p> <ul> <li> <p> <code>NODATA</code> - Respond indicating that the query was successful, but no response is available for it.</p> </li> <li> <p> <code>NXDOMAIN</code> - Respond indicating that the domain name that's in the query doesn't exist.</p> </li> <li> <p> <code>OVERRIDE</code> - Provide a custom override in the response. This option requires custom handling details in the rule's <code>BlockOverride*</code> settings. </p> </li> </ul> <p>This setting is required if the rule action setting is <code>BLOCK</code>.</p>",
    ),
  ),
  'BlockOverrideDomain?': type(BlockOverrideDomainSchema).and(
    type('unknown').describe(
      '<p>The custom DNS record to send back in response to the query. Used for the rule action <code>BLOCK</code> with a <code>BlockResponse</code> setting of <code>OVERRIDE</code>.</p> <p>This setting is required if the <code>BlockResponse</code> setting is <code>OVERRIDE</code>.</p>',
    ),
  ),
  'BlockOverrideDnsType?': type(BlockOverrideDnsTypeSchema).and(
    type('unknown').describe(
      "<p>The DNS record's type. This determines the format of the record value that you provided in <code>BlockOverrideDomain</code>. Used for the rule action <code>BLOCK</code> with a <code>BlockResponse</code> setting of <code>OVERRIDE</code>.</p> <p>This setting is required if the <code>BlockResponse</code> setting is <code>OVERRIDE</code>.</p>",
    ),
  ),
  'BlockOverrideTtl?': type(BlockOverrideTtlSchema).and(
    type('unknown').describe(
      '<p>The recommended amount of time, in seconds, for the DNS resolver or web browser to cache the provided override record. Used for the rule action <code>BLOCK</code> with a <code>BlockResponse</code> setting of <code>OVERRIDE</code>.</p> <p>This setting is required if the <code>BlockResponse</code> setting is <code>OVERRIDE</code>.</p>',
    ),
  ),
  Name: type(NameSchema).and(
    type('unknown').describe('A name that lets you identify the rule in the rule group.'),
  ),
})

export type CreateFirewallRuleRequest = typeof CreateFirewallRuleRequestSchema.infer

export const FirewallRuleGroupStatusSchema = type("'COMPLETE' | 'DELETING' | 'UPDATING'")

export type FirewallRuleGroupStatus = typeof FirewallRuleGroupStatusSchema.infer

export const AccountIdSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 12 || ctx.mustBe('at least 12 characters'))
  .narrow((data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters'))

export type AccountId = typeof AccountIdSchema.infer

export const ShareStatusSchema = type("'NOT_SHARED' | 'SHARED_WITH_ME' | 'SHARED_BY_ME'")

export type ShareStatus = typeof ShareStatusSchema.infer

export const FirewallRuleGroupSchema = type({
  'Id?': type(ResourceIdSchema).and(type('unknown').describe('The ID of the rule group. ')),
  'Arn?': type(ArnSchema).and(
    type('unknown').describe('The ARN (Amazon Resource Name) of the rule group.'),
  ),
  'Name?': type(NameSchema).and(type('unknown').describe('The name of the rule group.')),
  'RuleCount?': type(UnsignedSchema).and(
    type('unknown').describe('The number of rules in the rule group.'),
  ),
  'Status?': type(FirewallRuleGroupStatusSchema).and(
    type('unknown').describe('The status of the domain list. '),
  ),
  'StatusMessage?': type(StatusMessageSchema).and(
    type('unknown').describe(
      'Additional information about the status of the rule group, if available.',
    ),
  ),
  'OwnerId?': type(AccountIdSchema).and(
    type('unknown').describe(
      'The Amazon Web Services account ID for the account that created the rule group. When a rule group is shared with your account, this is the account that has shared the rule group with you. ',
    ),
  ),
  'CreatorRequestId?': type(CreatorRequestIdSchema).and(
    type('unknown').describe(
      'A unique string defined by you to identify the request. This allows you to retry failed requests without the risk of running the operation twice. This can be any unique string, for example, a timestamp. ',
    ),
  ),
  'ShareStatus?': type(ShareStatusSchema).and(
    type('unknown').describe(
      'Whether the rule group is shared with other Amazon Web Services accounts, or was shared with the current account by another Amazon Web Services account. Sharing is configured through Resource Access Manager (RAM).',
    ),
  ),
  'CreationTime?': type(Rfc3339TimeStringSchema).and(
    type('unknown').describe(
      'The date and time that the rule group was created, in Unix time format and Coordinated Universal Time (UTC). ',
    ),
  ),
  'ModificationTime?': type(Rfc3339TimeStringSchema).and(
    type('unknown').describe(
      'The date and time that the rule group was last modified, in Unix time format and Coordinated Universal Time (UTC).',
    ),
  ),
}).describe(
  'High-level information for a firewall rule group. A firewall rule group is a collection of rules that DNS Firewall uses to filter DNS network traffic for a VPC. To retrieve the rules for the rule group, call <a>ListFirewallRules</a>.',
)

export type FirewallRuleGroup = typeof FirewallRuleGroupSchema.infer

export const CreateFirewallRuleGroupResponseSchema = type({
  'FirewallRuleGroup?': type(FirewallRuleGroupSchema).and(
    type('unknown').describe('A collection of rules used to filter DNS network traffic. '),
  ),
})

export type CreateFirewallRuleGroupResponse = typeof CreateFirewallRuleGroupResponseSchema.infer

export const CreateFirewallRuleGroupRequestSchema = type({
  CreatorRequestId: type(CreatorRequestIdSchema).and(
    type('unknown').describe(
      'A unique string defined by you to identify the request. This allows you to retry failed requests without the risk of running the operation twice. This can be any unique string, for example, a timestamp. ',
    ),
  ),
  Name: type(NameSchema).and(
    type('unknown').describe('A name that lets you identify the rule group, to manage and use it.'),
  ),
  'Tags?': type(TagListSchema).and(
    type('unknown').describe(
      'A list of the tag keys and values that you want to associate with the rule group. ',
    ),
  ),
})

export type CreateFirewallRuleGroupRequest = typeof CreateFirewallRuleGroupRequestSchema.infer

export const CreateResolverEndpointResponseSchema = type({
  'ResolverEndpoint?': type(ResolverEndpointSchema).and(
    type('unknown').describe(
      'Information about the <code>CreateResolverEndpoint</code> request, including the status of the request.',
    ),
  ),
})

export type CreateResolverEndpointResponse = typeof CreateResolverEndpointResponseSchema.infer

export const IpAddressRequestSchema = type({
  SubnetId: type(SubnetIdSchema).and(
    type('unknown').describe('The ID of the subnet that contains the IP address. '),
  ),
  'Ip?': type(IpSchema).and(
    type('unknown').describe('The IPv4 address that you want to use for DNS queries.'),
  ),
  'Ipv6?': type(Ipv6Schema).and(
    type('unknown').describe(' The IPv6 address that you want to use for DNS queries. '),
  ),
}).describe(
  'In a <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_route53resolver_CreateResolverEndpoint.html">CreateResolverEndpoint</a> request, the IP address that DNS queries originate from (for outbound endpoints) or that you forward DNS queries to (for inbound endpoints). <code>IpAddressRequest</code> also includes the ID of the subnet that contains the IP address.',
)

export type IpAddressRequest = typeof IpAddressRequestSchema.infer

export const IpAddressesRequestSchema = type(type(IpAddressRequestSchema).array()).and(
  type('1 <= unknown[] <= 20'),
)

export type IpAddressesRequest = typeof IpAddressesRequestSchema.infer

export const CreateResolverEndpointRequestSchema = type({
  CreatorRequestId: type(CreatorRequestIdSchema).and(
    type('unknown').describe(
      'A unique string that identifies the request and that allows failed requests to be retried without the risk of running the operation twice. <code>CreatorRequestId</code> can be any unique string, for example, a date/time stamp. ',
    ),
  ),
  'Name?': type(NameSchema).and(
    type('unknown').describe(
      'A friendly name that lets you easily find a configuration in the Resolver dashboard in the Route 53 console.',
    ),
  ),
  SecurityGroupIds: type(SecurityGroupIdsSchema).and(
    type('unknown').describe(
      "The ID of one or more security groups that you want to use to control access to this VPC. The security group that you specify must include one or more inbound rules (for inbound Resolver endpoints) or outbound rules (for outbound Resolver endpoints). Inbound and outbound rules must allow TCP and UDP access. For inbound access, open port 53. For outbound access, open the port that you're using for DNS queries on your network.",
    ),
  ),
  Direction: type(ResolverEndpointDirectionSchema).and(
    type('unknown').describe(
      '<p>Specify the applicable value:</p> <ul> <li> <p> <code>INBOUND</code>: Resolver forwards DNS queries to the DNS service for a VPC from your network</p> </li> <li> <p> <code>OUTBOUND</code>: Resolver forwards DNS queries from the DNS service for a VPC to your network</p> </li> </ul>',
    ),
  ),
  IpAddresses: type(IpAddressesRequestSchema).and(
    type('unknown').describe(
      'The subnets and IP addresses in your VPC that DNS queries originate from (for outbound endpoints) or that you forward DNS queries to (for inbound endpoints). The subnet ID uniquely identifies a VPC. ',
    ),
  ),
  'Tags?': type(TagListSchema).and(
    type('unknown').describe(
      'A list of the tag keys and values that you want to associate with the endpoint.',
    ),
  ),
  'ResolverEndpointType?': type(ResolverEndpointTypeSchema).and(
    type('unknown').describe(
      ' For the endpoint type you can choose either IPv4, IPv6. or dual-stack. A dual-stack endpoint means that it will resolve via both IPv4 and IPv6. This endpoint type is applied to all IP addresses. ',
    ),
  ),
})

export type CreateResolverEndpointRequest = typeof CreateResolverEndpointRequestSchema.infer

export const ResolverQueryLogConfigStatusSchema = type(
  "'CREATING' | 'CREATED' | 'DELETING' | 'FAILED'",
)

export type ResolverQueryLogConfigStatus = typeof ResolverQueryLogConfigStatusSchema.infer

export const CountSchema = type('number.integer')

export type Count = typeof CountSchema.infer

export const ResolverQueryLogConfigNameSchema = type('string')
  .and(/(?!^[0-9]+$)([a-zA-Z0-9\-_' ']+)/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))

export type ResolverQueryLogConfigName = typeof ResolverQueryLogConfigNameSchema.infer

export const DestinationArnSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 600 || ctx.mustBe('at most 600 characters'))

export type DestinationArn = typeof DestinationArnSchema.infer

export const ResolverQueryLogConfigSchema = type({
  'Id?': type(ResourceIdSchema).and(
    type('unknown').describe('The ID for the query logging configuration.'),
  ),
  'OwnerId?': type(AccountIdSchema).and(
    type('unknown').describe(
      'The Amazon Web Services account ID for the account that created the query logging configuration. ',
    ),
  ),
  'Status?': type(ResolverQueryLogConfigStatusSchema).and(
    type('unknown').describe(
      "<p>The status of the specified query logging configuration. Valid values include the following:</p> <ul> <li> <p> <code>CREATING</code>: Resolver is creating the query logging configuration.</p> </li> <li> <p> <code>CREATED</code>: The query logging configuration was successfully created. Resolver is logging queries that originate in the specified VPC.</p> </li> <li> <p> <code>DELETING</code>: Resolver is deleting this query logging configuration.</p> </li> <li> <p> <code>FAILED</code>: Resolver can't deliver logs to the location that is specified in the query logging configuration. Here are two common causes:</p> <ul> <li> <p>The specified destination (for example, an Amazon S3 bucket) was deleted.</p> </li> <li> <p>Permissions don't allow sending logs to the destination.</p> </li> </ul> </li> </ul>",
    ),
  ),
  'ShareStatus?': type(ShareStatusSchema).and(
    type('unknown').describe(
      'An indication of whether the query logging configuration is shared with other Amazon Web Services accounts, or was shared with the current account by another Amazon Web Services account. Sharing is configured through Resource Access Manager (RAM).',
    ),
  ),
  'AssociationCount?': type(CountSchema).and(
    type('unknown').describe(
      'The number of VPCs that are associated with the query logging configuration.',
    ),
  ),
  'Arn?': type(ArnSchema).and(
    type('unknown').describe('The ARN for the query logging configuration.'),
  ),
  'Name?': type(ResolverQueryLogConfigNameSchema).and(
    type('unknown').describe('The name of the query logging configuration. '),
  ),
  'DestinationArn?': type(DestinationArnSchema).and(
    type('unknown').describe(
      'The ARN of the resource that you want Resolver to send query logs: an Amazon S3 bucket, a CloudWatch Logs log group, or a Kinesis Data Firehose delivery stream.',
    ),
  ),
  'CreatorRequestId?': type(CreatorRequestIdSchema).and(
    type('unknown').describe(
      'A unique string that identifies the request that created the query logging configuration. The <code>CreatorRequestId</code> allows failed requests to be retried without the risk of running the operation twice.',
    ),
  ),
  'CreationTime?': type(Rfc3339TimeStringSchema).and(
    type('unknown').describe(
      'The date and time that the query logging configuration was created, in Unix time format and Coordinated Universal Time (UTC).',
    ),
  ),
}).describe(
  'In the response to a <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_route53resolver_CreateResolverQueryLogConfig.html">CreateResolverQueryLogConfig</a>, <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_route53resolver_DeleteResolverQueryLogConfig.html">DeleteResolverQueryLogConfig</a>, <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_route53resolver_GetResolverQueryLogConfig.html">GetResolverQueryLogConfig</a>, or <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_route53resolver_ListResolverQueryLogConfigs.html">ListResolverQueryLogConfigs</a> request, a complex type that contains settings for one query logging configuration.',
)

export type ResolverQueryLogConfig = typeof ResolverQueryLogConfigSchema.infer

export const CreateResolverQueryLogConfigResponseSchema = type({
  'ResolverQueryLogConfig?': type(ResolverQueryLogConfigSchema).and(
    type('unknown').describe(
      'Information about the <code>CreateResolverQueryLogConfig</code> request, including the status of the request.',
    ),
  ),
})

export type CreateResolverQueryLogConfigResponse =
  typeof CreateResolverQueryLogConfigResponseSchema.infer

export const CreateResolverQueryLogConfigRequestSchema = type({
  Name: type(ResolverQueryLogConfigNameSchema).and(
    type('unknown').describe('The name that you want to give the query logging configuration.'),
  ),
  DestinationArn: type(DestinationArnSchema).and(
    type('unknown').describe(
      '<p>The ARN of the resource that you want Resolver to send query logs. You can send query logs to an S3 bucket, a CloudWatch Logs log group, or a Kinesis Data Firehose delivery stream. Examples of valid values include the following:</p> <ul> <li> <p> <b>S3 bucket</b>: </p> <p> <code>arn:aws:s3:::examplebucket</code> </p> <p>You can optionally append a file prefix to the end of the ARN.</p> <p> <code>arn:aws:s3:::examplebucket/development/</code> </p> </li> <li> <p> <b>CloudWatch Logs log group</b>: </p> <p> <code>arn:aws:logs:us-west-1:123456789012:log-group:/mystack-testgroup-12ABC1AB12A1:*</code> </p> </li> <li> <p> <b>Kinesis Data Firehose delivery stream</b>:</p> <p> <code>arn:aws:kinesis:us-east-2:0123456789:stream/my_stream_name</code> </p> </li> </ul>',
    ),
  ),
  CreatorRequestId: type(CreatorRequestIdSchema).and(
    type('unknown').describe(
      'A unique string that identifies the request and that allows failed requests to be retried without the risk of running the operation twice. <code>CreatorRequestId</code> can be any unique string, for example, a date/time stamp. ',
    ),
  ),
  'Tags?': type(TagListSchema).and(
    type('unknown').describe(
      'A list of the tag keys and values that you want to associate with the query logging configuration.',
    ),
  ),
})

export type CreateResolverQueryLogConfigRequest =
  typeof CreateResolverQueryLogConfigRequestSchema.infer

export const DomainNameSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type DomainName = typeof DomainNameSchema.infer

export const ResolverRuleStatusSchema = type("'COMPLETE' | 'DELETING' | 'UPDATING' | 'FAILED'")

export type ResolverRuleStatus = typeof ResolverRuleStatusSchema.infer

export const RuleTypeOptionSchema = type("'FORWARD' | 'SYSTEM' | 'RECURSIVE'")

export type RuleTypeOption = typeof RuleTypeOptionSchema.infer

export const PortSchema = type('number.integer >= 0 & number.integer <= 65535')

export type Port = typeof PortSchema.infer

export const TargetAddressSchema = type({
  'Ip?': type(IpSchema).and(
    type('unknown').describe('One IPv4 address that you want to forward DNS queries to.'),
  ),
  'Port?': type(PortSchema).and(
    type('unknown').describe(
      'The port at <code>Ip</code> that you want to forward DNS queries to.',
    ),
  ),
  'Ipv6?': type(Ipv6Schema).and(
    type('unknown').describe(' One IPv6 address that you want to forward DNS queries to. '),
  ),
}).describe(
  'In a <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_route53resolver_CreateResolverRule.html">CreateResolverRule</a> request, an array of the IPs that you want to forward DNS queries to.',
)

export type TargetAddress = typeof TargetAddressSchema.infer

export const TargetListSchema = type(type(TargetAddressSchema).array()).and(type('unknown[] >= 1'))

export type TargetList = typeof TargetListSchema.infer

export const ResolverRuleSchema = type({
  'Id?': type(ResourceIdSchema).and(
    type('unknown').describe(
      'The ID that Resolver assigned to the Resolver rule when you created it.',
    ),
  ),
  'CreatorRequestId?': type(CreatorRequestIdSchema).and(
    type('unknown').describe(
      'A unique string that you specified when you created the Resolver rule. <code>CreatorRequestId</code> identifies the request and allows failed requests to be retried without the risk of running the operation twice. ',
    ),
  ),
  'Arn?': type(ArnSchema).and(
    type('unknown').describe(
      'The ARN (Amazon Resource Name) for the Resolver rule specified by <code>Id</code>.',
    ),
  ),
  'DomainName?': type(DomainNameSchema).and(
    type('unknown').describe(
      'DNS queries for this domain name are forwarded to the IP addresses that are specified in <code>TargetIps</code>. If a query matches multiple Resolver rules (example.com and www.example.com), the query is routed using the Resolver rule that contains the most specific domain name (www.example.com).',
    ),
  ),
  'Status?': type(ResolverRuleStatusSchema).and(
    type('unknown').describe('A code that specifies the current status of the Resolver rule.'),
  ),
  'StatusMessage?': type(StatusMessageSchema).and(
    type('unknown').describe('A detailed description of the status of a Resolver rule.'),
  ),
  'RuleType?': type(RuleTypeOptionSchema).and(
    type('unknown').describe(
      '<p>When you want to forward DNS queries for specified domain name to resolvers on your network, specify <code>FORWARD</code>.</p> <p>When you have a forwarding rule to forward DNS queries for a domain to your network and you want Resolver to process queries for a subdomain of that domain, specify <code>SYSTEM</code>.</p> <p>For example, to forward DNS queries for example.com to resolvers on your network, you create a rule and specify <code>FORWARD</code> for <code>RuleType</code>. To then have Resolver process queries for apex.example.com, you create a rule and specify <code>SYSTEM</code> for <code>RuleType</code>.</p> <p>Currently, only Resolver can create rules that have a value of <code>RECURSIVE</code> for <code>RuleType</code>.</p>',
    ),
  ),
  'Name?': type(NameSchema).and(
    type('unknown').describe(
      'The name for the Resolver rule, which you specified when you created the Resolver rule.',
    ),
  ),
  'TargetIps?': type(TargetListSchema).and(
    type('unknown').describe(
      'An array that contains the IP addresses and ports that an outbound endpoint forwards DNS queries to. Typically, these are the IP addresses of DNS resolvers on your network. Specify IPv4 addresses. IPv6 is not supported.',
    ),
  ),
  'ResolverEndpointId?': type(ResourceIdSchema).and(
    type('unknown').describe('The ID of the endpoint that the rule is associated with.'),
  ),
  'OwnerId?': type(AccountIdSchema).and(
    type('unknown').describe(
      'When a rule is shared with another Amazon Web Services account, the account ID of the account that the rule is shared with.',
    ),
  ),
  'ShareStatus?': type(ShareStatusSchema).and(
    type('unknown').describe(
      'Whether the rule is shared and, if so, whether the current account is sharing the rule with another account, or another account is sharing the rule with the current account.',
    ),
  ),
  'CreationTime?': type(Rfc3339TimeStringSchema).and(
    type('unknown').describe(
      'The date and time that the Resolver rule was created, in Unix time format and Coordinated Universal Time (UTC).',
    ),
  ),
  'ModificationTime?': type(Rfc3339TimeStringSchema).and(
    type('unknown').describe(
      'The date and time that the Resolver rule was last updated, in Unix time format and Coordinated Universal Time (UTC).',
    ),
  ),
}).describe(
  'For queries that originate in your VPC, detailed information about a Resolver rule, which specifies how to route DNS queries out of the VPC. The <code>ResolverRule</code> parameter appears in the response to a <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_route53resolver_CreateResolverRule.html">CreateResolverRule</a>, <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_route53resolver_DeleteResolverRule.html">DeleteResolverRule</a>, <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_route53resolver_GetResolverRule.html">GetResolverRule</a>, <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_route53resolver_ListResolverRules.html">ListResolverRules</a>, or <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_route53resolver_UpdateResolverRule.html">UpdateResolverRule</a> request.',
)

export type ResolverRule = typeof ResolverRuleSchema.infer

export const CreateResolverRuleResponseSchema = type({
  'ResolverRule?': type(ResolverRuleSchema).and(
    type('unknown').describe(
      'Information about the <code>CreateResolverRule</code> request, including the status of the request.',
    ),
  ),
})

export type CreateResolverRuleResponse = typeof CreateResolverRuleResponseSchema.infer

export const CreateResolverRuleRequestSchema = type({
  CreatorRequestId: type(CreatorRequestIdSchema).and(
    type('unknown').describe(
      'A unique string that identifies the request and that allows failed requests to be retried without the risk of running the operation twice. <code>CreatorRequestId</code> can be any unique string, for example, a date/time stamp. ',
    ),
  ),
  'Name?': type(NameSchema).and(
    type('unknown').describe(
      'A friendly name that lets you easily find a rule in the Resolver dashboard in the Route 53 console.',
    ),
  ),
  RuleType: type(RuleTypeOptionSchema).and(
    type('unknown').describe(
      '<p>When you want to forward DNS queries for specified domain name to resolvers on your network, specify <code>FORWARD</code>.</p> <p>When you have a forwarding rule to forward DNS queries for a domain to your network and you want Resolver to process queries for a subdomain of that domain, specify <code>SYSTEM</code>.</p> <p>For example, to forward DNS queries for example.com to resolvers on your network, you create a rule and specify <code>FORWARD</code> for <code>RuleType</code>. To then have Resolver process queries for apex.example.com, you create a rule and specify <code>SYSTEM</code> for <code>RuleType</code>.</p> <p>Currently, only Resolver can create rules that have a value of <code>RECURSIVE</code> for <code>RuleType</code>.</p>',
    ),
  ),
  DomainName: type(DomainNameSchema).and(
    type('unknown').describe(
      'DNS queries for this domain name are forwarded to the IP addresses that you specify in <code>TargetIps</code>. If a query matches multiple Resolver rules (example.com and www.example.com), outbound DNS queries are routed using the Resolver rule that contains the most specific domain name (www.example.com).',
    ),
  ),
  'TargetIps?': type(TargetListSchema).and(
    type('unknown').describe(
      '<p>The IPs that you want Resolver to forward DNS queries to. You can specify only IPv4 addresses. Separate IP addresses with a space.</p> <p> <code>TargetIps</code> is available only when the value of <code>Rule type</code> is <code>FORWARD</code>.</p>',
    ),
  ),
  'ResolverEndpointId?': type(ResourceIdSchema).and(
    type('unknown').describe(
      'The ID of the outbound Resolver endpoint that you want to use to route DNS queries to the IP addresses that you specify in <code>TargetIps</code>.',
    ),
  ),
  'Tags?': type(TagListSchema).and(
    type('unknown').describe(
      'A list of the tag keys and values that you want to associate with the endpoint.',
    ),
  ),
})

export type CreateResolverRuleRequest = typeof CreateResolverRuleRequestSchema.infer

export const DeleteFirewallDomainListResponseSchema = type({
  'FirewallDomainList?': type(FirewallDomainListSchema).and(
    type('unknown').describe('The domain list that you just deleted. '),
  ),
})

export type DeleteFirewallDomainListResponse = typeof DeleteFirewallDomainListResponseSchema.infer

export const DeleteFirewallDomainListRequestSchema = type({
  FirewallDomainListId: type(ResourceIdSchema).and(
    type('unknown').describe('The ID of the domain list that you want to delete. '),
  ),
})

export type DeleteFirewallDomainListRequest = typeof DeleteFirewallDomainListRequestSchema.infer

export const DeleteFirewallRuleResponseSchema = type({
  'FirewallRule?': type(FirewallRuleSchema).and(
    type('unknown').describe('The specification for the firewall rule that you just deleted.'),
  ),
})

export type DeleteFirewallRuleResponse = typeof DeleteFirewallRuleResponseSchema.infer

export const DeleteFirewallRuleRequestSchema = type({
  FirewallRuleGroupId: type(ResourceIdSchema).and(
    type('unknown').describe(
      'The unique identifier of the firewall rule group that you want to delete the rule from. ',
    ),
  ),
  FirewallDomainListId: type(ResourceIdSchema).and(
    type('unknown').describe("The ID of the domain list that's used in the rule. "),
  ),
})

export type DeleteFirewallRuleRequest = typeof DeleteFirewallRuleRequestSchema.infer

export const DeleteFirewallRuleGroupResponseSchema = type({
  'FirewallRuleGroup?': type(FirewallRuleGroupSchema).and(
    type('unknown').describe('A collection of rules used to filter DNS network traffic. '),
  ),
})

export type DeleteFirewallRuleGroupResponse = typeof DeleteFirewallRuleGroupResponseSchema.infer

export const DeleteFirewallRuleGroupRequestSchema = type({
  FirewallRuleGroupId: type(ResourceIdSchema).and(
    type('unknown').describe(
      'The unique identifier of the firewall rule group that you want to delete. ',
    ),
  ),
})

export type DeleteFirewallRuleGroupRequest = typeof DeleteFirewallRuleGroupRequestSchema.infer

export const DeleteResolverEndpointResponseSchema = type({
  'ResolverEndpoint?': type(ResolverEndpointSchema).and(
    type('unknown').describe(
      'Information about the <code>DeleteResolverEndpoint</code> request, including the status of the request.',
    ),
  ),
})

export type DeleteResolverEndpointResponse = typeof DeleteResolverEndpointResponseSchema.infer

export const DeleteResolverEndpointRequestSchema = type({
  ResolverEndpointId: type(ResourceIdSchema).and(
    type('unknown').describe('The ID of the Resolver endpoint that you want to delete.'),
  ),
})

export type DeleteResolverEndpointRequest = typeof DeleteResolverEndpointRequestSchema.infer

export const DeleteResolverQueryLogConfigResponseSchema = type({
  'ResolverQueryLogConfig?': type(ResolverQueryLogConfigSchema).and(
    type('unknown').describe(
      'Information about the query logging configuration that you deleted, including the status of the request.',
    ),
  ),
})

export type DeleteResolverQueryLogConfigResponse =
  typeof DeleteResolverQueryLogConfigResponseSchema.infer

export const DeleteResolverQueryLogConfigRequestSchema = type({
  ResolverQueryLogConfigId: type(ResourceIdSchema).and(
    type('unknown').describe('The ID of the query logging configuration that you want to delete.'),
  ),
})

export type DeleteResolverQueryLogConfigRequest =
  typeof DeleteResolverQueryLogConfigRequestSchema.infer

export const DeleteResolverRuleResponseSchema = type({
  'ResolverRule?': type(ResolverRuleSchema).and(
    type('unknown').describe(
      'Information about the <code>DeleteResolverRule</code> request, including the status of the request.',
    ),
  ),
})

export type DeleteResolverRuleResponse = typeof DeleteResolverRuleResponseSchema.infer

export const DeleteResolverRuleRequestSchema = type({
  ResolverRuleId: type(ResourceIdSchema).and(
    type('unknown').describe('The ID of the Resolver rule that you want to delete.'),
  ),
})

export type DeleteResolverRuleRequest = typeof DeleteResolverRuleRequestSchema.infer

export const ResourceInUseExceptionSchema = type('unknown')

export type ResourceInUseException = typeof ResourceInUseExceptionSchema.infer

export const DisassociateFirewallRuleGroupResponseSchema = type({
  'FirewallRuleGroupAssociation?': type(FirewallRuleGroupAssociationSchema).and(
    type('unknown').describe('The firewall rule group association that you just removed. '),
  ),
})

export type DisassociateFirewallRuleGroupResponse =
  typeof DisassociateFirewallRuleGroupResponseSchema.infer

export const DisassociateFirewallRuleGroupRequestSchema = type({
  FirewallRuleGroupAssociationId: type(ResourceIdSchema).and(
    type('unknown').describe('The identifier of the <a>FirewallRuleGroupAssociation</a>. '),
  ),
})

export type DisassociateFirewallRuleGroupRequest =
  typeof DisassociateFirewallRuleGroupRequestSchema.infer

export const DisassociateResolverEndpointIpAddressResponseSchema = type({
  'ResolverEndpoint?': type(ResolverEndpointSchema).and(
    type('unknown').describe(
      'The response to an <code>DisassociateResolverEndpointIpAddress</code> request.',
    ),
  ),
})

export type DisassociateResolverEndpointIpAddressResponse =
  typeof DisassociateResolverEndpointIpAddressResponseSchema.infer

export const DisassociateResolverEndpointIpAddressRequestSchema = type({
  ResolverEndpointId: type(ResourceIdSchema).and(
    type('unknown').describe(
      'The ID of the Resolver endpoint that you want to disassociate an IP address from.',
    ),
  ),
  IpAddress: type(IpAddressUpdateSchema).and(
    type('unknown').describe('The IPv4 address that you want to remove from a Resolver endpoint.'),
  ),
})

export type DisassociateResolverEndpointIpAddressRequest =
  typeof DisassociateResolverEndpointIpAddressRequestSchema.infer

export const DisassociateResolverQueryLogConfigResponseSchema = type({
  'ResolverQueryLogConfigAssociation?': type(ResolverQueryLogConfigAssociationSchema).and(
    type('unknown').describe(
      'A complex type that contains settings for the association that you deleted between an Amazon VPC and a query logging configuration.',
    ),
  ),
})

export type DisassociateResolverQueryLogConfigResponse =
  typeof DisassociateResolverQueryLogConfigResponseSchema.infer

export const DisassociateResolverQueryLogConfigRequestSchema = type({
  ResolverQueryLogConfigId: type(ResourceIdSchema).and(
    type('unknown').describe(
      'The ID of the query logging configuration that you want to disassociate a specified VPC from.',
    ),
  ),
  ResourceId: type(ResourceIdSchema).and(
    type('unknown').describe(
      'The ID of the Amazon VPC that you want to disassociate from a specified query logging configuration.',
    ),
  ),
})

export type DisassociateResolverQueryLogConfigRequest =
  typeof DisassociateResolverQueryLogConfigRequestSchema.infer

export const DisassociateResolverRuleResponseSchema = type({
  'ResolverRuleAssociation?': type(ResolverRuleAssociationSchema).and(
    type('unknown').describe(
      'Information about the <code>DisassociateResolverRule</code> request, including the status of the request.',
    ),
  ),
})

export type DisassociateResolverRuleResponse = typeof DisassociateResolverRuleResponseSchema.infer

export const DisassociateResolverRuleRequestSchema = type({
  VPCId: type(ResourceIdSchema).and(
    type('unknown').describe(
      'The ID of the VPC that you want to disassociate the Resolver rule from.',
    ),
  ),
  ResolverRuleId: type(ResourceIdSchema).and(
    type('unknown').describe(
      'The ID of the Resolver rule that you want to disassociate from the specified VPC.',
    ),
  ),
})

export type DisassociateResolverRuleRequest = typeof DisassociateResolverRuleRequestSchema.infer

export const FirewallFailOpenStatusSchema = type(
  "'ENABLED' | 'DISABLED' | 'USE_LOCAL_RESOURCE_SETTING'",
)

export type FirewallFailOpenStatus = typeof FirewallFailOpenStatusSchema.infer

export const FirewallConfigSchema = type({
  'Id?': type(ResourceIdSchema).and(
    type('unknown').describe('The ID of the firewall configuration.'),
  ),
  'ResourceId?': type(ResourceIdSchema).and(
    type('unknown').describe('The ID of the VPC that this firewall configuration applies to.'),
  ),
  'OwnerId?': type(AccountIdSchema).and(
    type('unknown').describe(
      'The Amazon Web Services account ID of the owner of the VPC that this firewall configuration applies to.',
    ),
  ),
  'FirewallFailOpen?': type(FirewallFailOpenStatusSchema).and(
    type('unknown').describe(
      '<p>Determines how DNS Firewall operates during failures, for example when all traffic that is sent to DNS Firewall fails to receive a reply. </p> <ul> <li> <p>By default, fail open is disabled, which means the failure mode is closed. This approach favors security over availability. DNS Firewall returns a failure error when it is unable to properly evaluate a query. </p> </li> <li> <p>If you enable this option, the failure mode is open. This approach favors availability over security. DNS Firewall allows queries to proceed if it is unable to properly evaluate them. </p> </li> </ul> <p>This behavior is only enforced for VPCs that have at least one DNS Firewall rule group association. </p>',
    ),
  ),
}).describe(
  'Configuration of the firewall behavior provided by DNS Firewall for a single VPC from Amazon Virtual Private Cloud (Amazon VPC). ',
)

export type FirewallConfig = typeof FirewallConfigSchema.infer

export const GetFirewallConfigResponseSchema = type({
  'FirewallConfig?': type(FirewallConfigSchema).and(
    type('unknown').describe(
      'Configuration of the firewall behavior provided by DNS Firewall for a single VPC from AmazonVPC. ',
    ),
  ),
})

export type GetFirewallConfigResponse = typeof GetFirewallConfigResponseSchema.infer

export const GetFirewallConfigRequestSchema = type({
  ResourceId: type(ResourceIdSchema).and(
    type('unknown').describe('The ID of the VPC from Amazon VPC that the configuration is for.'),
  ),
})

export type GetFirewallConfigRequest = typeof GetFirewallConfigRequestSchema.infer

export const GetFirewallDomainListResponseSchema = type({
  'FirewallDomainList?': type(FirewallDomainListSchema).and(
    type('unknown').describe('The domain list that you requested. '),
  ),
})

export type GetFirewallDomainListResponse = typeof GetFirewallDomainListResponseSchema.infer

export const GetFirewallDomainListRequestSchema = type({
  FirewallDomainListId: type(ResourceIdSchema).and(
    type('unknown').describe('The ID of the domain list. '),
  ),
})

export type GetFirewallDomainListRequest = typeof GetFirewallDomainListRequestSchema.infer

export const GetFirewallRuleGroupResponseSchema = type({
  'FirewallRuleGroup?': type(FirewallRuleGroupSchema).and(
    type('unknown').describe('A collection of rules used to filter DNS network traffic. '),
  ),
})

export type GetFirewallRuleGroupResponse = typeof GetFirewallRuleGroupResponseSchema.infer

export const GetFirewallRuleGroupRequestSchema = type({
  FirewallRuleGroupId: type(ResourceIdSchema).and(
    type('unknown').describe('The unique identifier of the firewall rule group. '),
  ),
})

export type GetFirewallRuleGroupRequest = typeof GetFirewallRuleGroupRequestSchema.infer

export const GetFirewallRuleGroupAssociationResponseSchema = type({
  'FirewallRuleGroupAssociation?': type(FirewallRuleGroupAssociationSchema).and(
    type('unknown').describe('The association that you requested. '),
  ),
})

export type GetFirewallRuleGroupAssociationResponse =
  typeof GetFirewallRuleGroupAssociationResponseSchema.infer

export const GetFirewallRuleGroupAssociationRequestSchema = type({
  FirewallRuleGroupAssociationId: type(ResourceIdSchema).and(
    type('unknown').describe('The identifier of the <a>FirewallRuleGroupAssociation</a>. '),
  ),
})

export type GetFirewallRuleGroupAssociationRequest =
  typeof GetFirewallRuleGroupAssociationRequestSchema.infer

export const FirewallRuleGroupPolicySchema = type('string').narrow(
  (data, ctx) => [...data].length <= 30000 || ctx.mustBe('at most 30000 characters'),
)

export type FirewallRuleGroupPolicy = typeof FirewallRuleGroupPolicySchema.infer

export const GetFirewallRuleGroupPolicyResponseSchema = type({
  'FirewallRuleGroupPolicy?': type(FirewallRuleGroupPolicySchema).and(
    type('unknown').describe(
      'The Identity and Access Management (Amazon Web Services IAM) policy for sharing the specified rule group. You can use the policy to share the rule group using Resource Access Manager (RAM). ',
    ),
  ),
})

export type GetFirewallRuleGroupPolicyResponse =
  typeof GetFirewallRuleGroupPolicyResponseSchema.infer

export const GetFirewallRuleGroupPolicyRequestSchema = type({
  Arn: type(ArnSchema).and(
    type('unknown').describe('The ARN (Amazon Resource Name) for the rule group.'),
  ),
})

export type GetFirewallRuleGroupPolicyRequest = typeof GetFirewallRuleGroupPolicyRequestSchema.infer

export const ResolverAutodefinedReverseStatusSchema = type(
  "'ENABLING' | 'ENABLED' | 'DISABLING' | 'DISABLED' | 'UPDATING_TO_USE_LOCAL_RESOURCE_SETTING' | 'USE_LOCAL_RESOURCE_SETTING'",
)

export type ResolverAutodefinedReverseStatus = typeof ResolverAutodefinedReverseStatusSchema.infer

export const ResolverConfigSchema = type({
  'Id?': type(ResourceIdSchema).and(type('unknown').describe('ID for the Resolver configuration.')),
  'ResourceId?': type(ResourceIdSchema).and(
    type('unknown').describe(
      "The ID of the Amazon Virtual Private Cloud VPC that you're configuring Resolver for.",
    ),
  ),
  'OwnerId?': type(AccountIdSchema).and(
    type('unknown').describe('The owner account ID of the Amazon Virtual Private Cloud VPC.'),
  ),
  'AutodefinedReverse?': type(ResolverAutodefinedReverseStatusSchema).and(
    type('unknown').describe(
      '<p> The status of whether or not the Resolver will create autodefined rules for reverse DNS lookups. This is enabled by default. The status can be one of following:</p> <ul> <li> <p> <b>ENABLING:</b> Autodefined rules for reverse DNS lookups are being enabled but are not complete.</p> </li> <li> <p> <b>ENABLED:</b> Autodefined rules for reverse DNS lookups are enabled.</p> </li> <li> <p> <b>DISABLING:</b> Autodefined rules for reverse DNS lookups are being disabled but are not complete.</p> </li> <li> <p> <b>DISABLED:</b> Autodefined rules for reverse DNS lookups are disabled.</p> </li> </ul>',
    ),
  ),
}).describe('A complex type that contains information about a Resolver configuration for a VPC.')

export type ResolverConfig = typeof ResolverConfigSchema.infer

export const GetResolverConfigResponseSchema = type({
  'ResolverConfig?': type(ResolverConfigSchema).and(
    type('unknown').describe(
      'Information about the behavior configuration of Route 53 Resolver behavior for the VPC you specified in the <code>GetResolverConfig</code> request.',
    ),
  ),
})

export type GetResolverConfigResponse = typeof GetResolverConfigResponseSchema.infer

export const GetResolverConfigRequestSchema = type({
  ResourceId: type(ResourceIdSchema).and(
    type('unknown').describe(
      'Resource ID of the Amazon VPC that you want to get information about.',
    ),
  ),
})

export type GetResolverConfigRequest = typeof GetResolverConfigRequestSchema.infer

export const ResolverDNSSECValidationStatusSchema = type(
  "'ENABLING' | 'ENABLED' | 'DISABLING' | 'DISABLED' | 'UPDATING_TO_USE_LOCAL_RESOURCE_SETTING' | 'USE_LOCAL_RESOURCE_SETTING'",
)

export type ResolverDNSSECValidationStatus = typeof ResolverDNSSECValidationStatusSchema.infer

export const ResolverDnssecConfigSchema = type({
  'Id?': type(ResourceIdSchema).and(
    type('unknown').describe('The ID for a configuration for DNSSEC validation.'),
  ),
  'OwnerId?': type(AccountIdSchema).and(
    type('unknown').describe(
      'The owner account ID of the virtual private cloud (VPC) for a configuration for DNSSEC validation.',
    ),
  ),
  'ResourceId?': type(ResourceIdSchema).and(
    type('unknown').describe(
      "The ID of the virtual private cloud (VPC) that you're configuring the DNSSEC validation status for.",
    ),
  ),
  'ValidationStatus?': type(ResolverDNSSECValidationStatusSchema).and(
    type('unknown').describe(
      '<p>The validation status for a DNSSEC configuration. The status can be one of the following:</p> <ul> <li> <p> <b>ENABLING:</b> DNSSEC validation is being enabled but is not complete.</p> </li> <li> <p> <b>ENABLED:</b> DNSSEC validation is enabled.</p> </li> <li> <p> <b>DISABLING:</b> DNSSEC validation is being disabled but is not complete.</p> </li> <li> <p> <b>DISABLED</b> DNSSEC validation is disabled.</p> </li> </ul>',
    ),
  ),
}).describe('A complex type that contains information about a configuration for DNSSEC validation.')

export type ResolverDnssecConfig = typeof ResolverDnssecConfigSchema.infer

export const GetResolverDnssecConfigResponseSchema = type({
  'ResolverDNSSECConfig?': type(ResolverDnssecConfigSchema).and(
    type('unknown').describe('The information about a configuration for DNSSEC validation.'),
  ),
})

export type GetResolverDnssecConfigResponse = typeof GetResolverDnssecConfigResponseSchema.infer

export const GetResolverDnssecConfigRequestSchema = type({
  ResourceId: type(ResourceIdSchema).and(
    type('unknown').describe(
      'The ID of the virtual private cloud (VPC) for the DNSSEC validation status.',
    ),
  ),
})

export type GetResolverDnssecConfigRequest = typeof GetResolverDnssecConfigRequestSchema.infer

export const GetResolverEndpointResponseSchema = type({
  'ResolverEndpoint?': type(ResolverEndpointSchema).and(
    type('unknown').describe(
      'Information about the Resolver endpoint that you specified in a <code>GetResolverEndpoint</code> request.',
    ),
  ),
})

export type GetResolverEndpointResponse = typeof GetResolverEndpointResponseSchema.infer

export const GetResolverEndpointRequestSchema = type({
  ResolverEndpointId: type(ResourceIdSchema).and(
    type('unknown').describe(
      'The ID of the Resolver endpoint that you want to get information about.',
    ),
  ),
})

export type GetResolverEndpointRequest = typeof GetResolverEndpointRequestSchema.infer

export const GetResolverQueryLogConfigResponseSchema = type({
  'ResolverQueryLogConfig?': type(ResolverQueryLogConfigSchema).and(
    type('unknown').describe(
      'Information about the Resolver query logging configuration that you specified in a <code>GetQueryLogConfig</code> request.',
    ),
  ),
})

export type GetResolverQueryLogConfigResponse = typeof GetResolverQueryLogConfigResponseSchema.infer

export const GetResolverQueryLogConfigRequestSchema = type({
  ResolverQueryLogConfigId: type(ResourceIdSchema).and(
    type('unknown').describe(
      'The ID of the Resolver query logging configuration that you want to get information about.',
    ),
  ),
})

export type GetResolverQueryLogConfigRequest = typeof GetResolverQueryLogConfigRequestSchema.infer

export const GetResolverQueryLogConfigAssociationResponseSchema = type({
  'ResolverQueryLogConfigAssociation?': type(ResolverQueryLogConfigAssociationSchema).and(
    type('unknown').describe(
      'Information about the Resolver query logging configuration association that you specified in a <code>GetQueryLogConfigAssociation</code> request.',
    ),
  ),
})

export type GetResolverQueryLogConfigAssociationResponse =
  typeof GetResolverQueryLogConfigAssociationResponseSchema.infer

export const GetResolverQueryLogConfigAssociationRequestSchema = type({
  ResolverQueryLogConfigAssociationId: type(ResourceIdSchema).and(
    type('unknown').describe(
      'The ID of the Resolver query logging configuration association that you want to get information about.',
    ),
  ),
})

export type GetResolverQueryLogConfigAssociationRequest =
  typeof GetResolverQueryLogConfigAssociationRequestSchema.infer

export const ResolverQueryLogConfigPolicySchema = type('string').narrow(
  (data, ctx) => [...data].length <= 30000 || ctx.mustBe('at most 30000 characters'),
)

export type ResolverQueryLogConfigPolicy = typeof ResolverQueryLogConfigPolicySchema.infer

export const GetResolverQueryLogConfigPolicyResponseSchema = type({
  'ResolverQueryLogConfigPolicy?': type(ResolverQueryLogConfigPolicySchema).and(
    type('unknown').describe(
      'Information about the query logging policy for the query logging configuration that you specified in a <code>GetResolverQueryLogConfigPolicy</code> request.',
    ),
  ),
})

export type GetResolverQueryLogConfigPolicyResponse =
  typeof GetResolverQueryLogConfigPolicyResponseSchema.infer

export const GetResolverQueryLogConfigPolicyRequestSchema = type({
  Arn: type(ArnSchema).and(
    type('unknown').describe(
      'The ARN of the query logging configuration that you want to get the query logging policy for.',
    ),
  ),
})

export type GetResolverQueryLogConfigPolicyRequest =
  typeof GetResolverQueryLogConfigPolicyRequestSchema.infer

export const UnknownResourceExceptionSchema = type('unknown')

export type UnknownResourceException = typeof UnknownResourceExceptionSchema.infer

export const GetResolverRuleResponseSchema = type({
  'ResolverRule?': type(ResolverRuleSchema).and(
    type('unknown').describe(
      'Information about the Resolver rule that you specified in a <code>GetResolverRule</code> request.',
    ),
  ),
})

export type GetResolverRuleResponse = typeof GetResolverRuleResponseSchema.infer

export const GetResolverRuleRequestSchema = type({
  ResolverRuleId: type(ResourceIdSchema).and(
    type('unknown').describe('The ID of the Resolver rule that you want to get information about.'),
  ),
})

export type GetResolverRuleRequest = typeof GetResolverRuleRequestSchema.infer

export const GetResolverRuleAssociationResponseSchema = type({
  'ResolverRuleAssociation?': type(ResolverRuleAssociationSchema).and(
    type('unknown').describe(
      'Information about the Resolver rule association that you specified in a <code>GetResolverRuleAssociation</code> request.',
    ),
  ),
})

export type GetResolverRuleAssociationResponse =
  typeof GetResolverRuleAssociationResponseSchema.infer

export const GetResolverRuleAssociationRequestSchema = type({
  ResolverRuleAssociationId: type(ResourceIdSchema).and(
    type('unknown').describe(
      'The ID of the Resolver rule association that you want to get information about.',
    ),
  ),
})

export type GetResolverRuleAssociationRequest = typeof GetResolverRuleAssociationRequestSchema.infer

export const ResolverRulePolicySchema = type('string').narrow(
  (data, ctx) => [...data].length <= 30000 || ctx.mustBe('at most 30000 characters'),
)

export type ResolverRulePolicy = typeof ResolverRulePolicySchema.infer

export const GetResolverRulePolicyResponseSchema = type({
  'ResolverRulePolicy?': type(ResolverRulePolicySchema).and(
    type('unknown').describe(
      'The Resolver rule policy for the rule that you specified in a <code>GetResolverRulePolicy</code> request.',
    ),
  ),
})

export type GetResolverRulePolicyResponse = typeof GetResolverRulePolicyResponseSchema.infer

export const GetResolverRulePolicyRequestSchema = type({
  Arn: type(ArnSchema).and(
    type('unknown').describe(
      'The ID of the Resolver rule that you want to get the Resolver rule policy for.',
    ),
  ),
})

export type GetResolverRulePolicyRequest = typeof GetResolverRulePolicyRequestSchema.infer

export const ImportFirewallDomainsResponseSchema = type({
  'Id?': type(ResourceIdSchema).and(
    type('unknown').describe('The Id of the firewall domain list that DNS Firewall just updated.'),
  ),
  'Name?': type(NameSchema).and(type('unknown').describe('The name of the domain list. ')),
  'Status?': type(FirewallDomainListStatusSchema).and(
    type('unknown').describe('Status of the import request.'),
  ),
  'StatusMessage?': type(StatusMessageSchema).and(
    type('unknown').describe('Additional information about the status of the list, if available.'),
  ),
})

export type ImportFirewallDomainsResponse = typeof ImportFirewallDomainsResponseSchema.infer

export const FirewallDomainImportOperationSchema = type("'REPLACE'")

export type FirewallDomainImportOperation = typeof FirewallDomainImportOperationSchema.infer

export const DomainListFileUrlSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))

export type DomainListFileUrl = typeof DomainListFileUrlSchema.infer

export const ImportFirewallDomainsRequestSchema = type({
  FirewallDomainListId: type(ResourceIdSchema).and(
    type('unknown').describe(
      'The ID of the domain list that you want to modify with the import operation.',
    ),
  ),
  Operation: type(FirewallDomainImportOperationSchema).and(
    type('unknown').describe(
      'What you want DNS Firewall to do with the domains that are listed in the file. This must be set to <code>REPLACE</code>, which updates the domain list to exactly match the list in the file. ',
    ),
  ),
  DomainFileUrl: type(DomainListFileUrlSchema).and(
    type('unknown').describe(
      "<p>The fully qualified URL or URI of the file stored in Amazon Simple Storage Service (Amazon S3) that contains the list of domains to import.</p> <p>The file must be in an S3 bucket that's in the same Region as your DNS Firewall. The file must be a text file and must contain a single domain per line.</p>",
    ),
  ),
})

export type ImportFirewallDomainsRequest = typeof ImportFirewallDomainsRequestSchema.infer

export const NextTokenSchema = type('string')

export type NextToken = typeof NextTokenSchema.infer

export const FirewallConfigListSchema = type(FirewallConfigSchema).array()

export type FirewallConfigList = typeof FirewallConfigListSchema.infer

export const ListFirewallConfigsResponseSchema = type({
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'If objects are still available for retrieval, Resolver returns this token in the response. To retrieve the next batch of objects, provide this token in your next request.',
    ),
  ),
  'FirewallConfigs?': type(FirewallConfigListSchema).and(
    type('unknown').describe(
      'The configurations for the firewall behavior provided by DNS Firewall for VPCs from Amazon Virtual Private Cloud (Amazon VPC). ',
    ),
  ),
})

export type ListFirewallConfigsResponse = typeof ListFirewallConfigsResponseSchema.infer

export const ListFirewallConfigsMaxResultSchema = type('number.integer >= 5 & number.integer <= 10')

export type ListFirewallConfigsMaxResult = typeof ListFirewallConfigsMaxResultSchema.infer

export const ListFirewallConfigsRequestSchema = type({
  'MaxResults?': type(ListFirewallConfigsMaxResultSchema).and(
    type('unknown').describe(
      "<p>The maximum number of objects that you want Resolver to return for this request. If more objects are available, in the response, Resolver provides a <code>NextToken</code> value that you can use in a subsequent call to get the next batch of objects.</p> <p>If you don't specify a value for <code>MaxResults</code>, Resolver returns up to 100 objects. </p>",
    ),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      '<p>For the first call to this list request, omit this value.</p> <p>When you request a list of objects, Resolver returns at most the number of objects specified in <code>MaxResults</code>. If more objects are available for retrieval, Resolver returns a <code>NextToken</code> value in the response. To retrieve the next batch of objects, use the token that was returned for the prior request in your next request.</p>',
    ),
  ),
})

export type ListFirewallConfigsRequest = typeof ListFirewallConfigsRequestSchema.infer

export const FirewallDomainListMetadataSchema = type({
  'Id?': type(ResourceIdSchema).and(type('unknown').describe('The ID of the domain list. ')),
  'Arn?': type(ArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the firewall domain list metadata.',
    ),
  ),
  'Name?': type(NameSchema).and(type('unknown').describe('The name of the domain list. ')),
  'CreatorRequestId?': type(CreatorRequestIdSchema).and(
    type('unknown').describe(
      'A unique string defined by you to identify the request. This allows you to retry failed requests without the risk of running the operation twice. This can be any unique string, for example, a timestamp. ',
    ),
  ),
  'ManagedOwnerName?': type(ServicePrincipleSchema).and(
    type('unknown').describe(
      'The owner of the list, used only for lists that are not managed by you. For example, the managed domain list <code>AWSManagedDomainsMalwareDomainList</code> has the managed owner name <code>Route 53 Resolver DNS Firewall</code>.',
    ),
  ),
}).describe(
  '<p>Minimal high-level information for a firewall domain list. The action <a>ListFirewallDomainLists</a> returns an array of these objects. </p> <p>To retrieve full information for a firewall domain list, call <a>GetFirewallDomainList</a> and <a>ListFirewallDomains</a>.</p>',
)

export type FirewallDomainListMetadata = typeof FirewallDomainListMetadataSchema.infer

export const FirewallDomainListMetadataListSchema = type(FirewallDomainListMetadataSchema).array()

export type FirewallDomainListMetadataList = typeof FirewallDomainListMetadataListSchema.infer

export const ListFirewallDomainListsResponseSchema = type({
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'If objects are still available for retrieval, Resolver returns this token in the response. To retrieve the next batch of objects, provide this token in your next request.',
    ),
  ),
  'FirewallDomainLists?': type(FirewallDomainListMetadataListSchema).and(
    type('unknown').describe(
      "<p>A list of the domain lists that you have defined. </p> <p>This might be a partial list of the domain lists that you've defined. For information, see <code>MaxResults</code>. </p>",
    ),
  ),
})

export type ListFirewallDomainListsResponse = typeof ListFirewallDomainListsResponseSchema.infer

export const MaxResultsSchema = type('number.integer >= 1 & number.integer <= 100')

export type MaxResults = typeof MaxResultsSchema.infer

export const ListFirewallDomainListsRequestSchema = type({
  'MaxResults?': type(MaxResultsSchema).and(
    type('unknown').describe(
      "<p>The maximum number of objects that you want Resolver to return for this request. If more objects are available, in the response, Resolver provides a <code>NextToken</code> value that you can use in a subsequent call to get the next batch of objects.</p> <p>If you don't specify a value for <code>MaxResults</code>, Resolver returns up to 100 objects. </p>",
    ),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      '<p>For the first call to this list request, omit this value.</p> <p>When you request a list of objects, Resolver returns at most the number of objects specified in <code>MaxResults</code>. If more objects are available for retrieval, Resolver returns a <code>NextToken</code> value in the response. To retrieve the next batch of objects, use the token that was returned for the prior request in your next request.</p>',
    ),
  ),
})

export type ListFirewallDomainListsRequest = typeof ListFirewallDomainListsRequestSchema.infer

export const FirewallDomainNameSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))

export type FirewallDomainName = typeof FirewallDomainNameSchema.infer

export const FirewallDomainsSchema = type(FirewallDomainNameSchema).array()

export type FirewallDomains = typeof FirewallDomainsSchema.infer

export const ListFirewallDomainsResponseSchema = type({
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'If objects are still available for retrieval, Resolver returns this token in the response. To retrieve the next batch of objects, provide this token in your next request.',
    ),
  ),
  'Domains?': type(FirewallDomainsSchema).and(
    type('unknown').describe(
      "<p>A list of the domains in the firewall domain list. </p> <p>This might be a partial list of the domains that you've defined in the domain list. For information, see <code>MaxResults</code>. </p>",
    ),
  ),
})

export type ListFirewallDomainsResponse = typeof ListFirewallDomainsResponseSchema.infer

export const ListDomainMaxResultsSchema = type('number.integer >= 1 & number.integer <= 5000')

export type ListDomainMaxResults = typeof ListDomainMaxResultsSchema.infer

export const ListFirewallDomainsRequestSchema = type({
  FirewallDomainListId: type(ResourceIdSchema).and(
    type('unknown').describe('The ID of the domain list whose domains you want to retrieve. '),
  ),
  'MaxResults?': type(ListDomainMaxResultsSchema).and(
    type('unknown').describe(
      "<p>The maximum number of objects that you want Resolver to return for this request. If more objects are available, in the response, Resolver provides a <code>NextToken</code> value that you can use in a subsequent call to get the next batch of objects.</p> <p>If you don't specify a value for <code>MaxResults</code>, Resolver returns up to 100 objects. </p>",
    ),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      '<p>For the first call to this list request, omit this value.</p> <p>When you request a list of objects, Resolver returns at most the number of objects specified in <code>MaxResults</code>. If more objects are available for retrieval, Resolver returns a <code>NextToken</code> value in the response. To retrieve the next batch of objects, use the token that was returned for the prior request in your next request.</p>',
    ),
  ),
})

export type ListFirewallDomainsRequest = typeof ListFirewallDomainsRequestSchema.infer

export const FirewallRuleGroupAssociationsSchema = type(FirewallRuleGroupAssociationSchema).array()

export type FirewallRuleGroupAssociations = typeof FirewallRuleGroupAssociationsSchema.infer

export const ListFirewallRuleGroupAssociationsResponseSchema = type({
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'If objects are still available for retrieval, Resolver returns this token in the response. To retrieve the next batch of objects, provide this token in your next request.',
    ),
  ),
  'FirewallRuleGroupAssociations?': type(FirewallRuleGroupAssociationsSchema).and(
    type('unknown').describe(
      '<p>A list of your firewall rule group associations.</p> <p>This might be a partial list of the associations that you have defined. For information, see <code>MaxResults</code>. </p>',
    ),
  ),
})

export type ListFirewallRuleGroupAssociationsResponse =
  typeof ListFirewallRuleGroupAssociationsResponseSchema.infer

export const ListFirewallRuleGroupAssociationsRequestSchema = type({
  'FirewallRuleGroupId?': type(ResourceIdSchema).and(
    type('unknown').describe(
      'The unique identifier of the firewall rule group that you want to retrieve the associations for. Leave this blank to retrieve associations for any rule group. ',
    ),
  ),
  'VpcId?': type(ResourceIdSchema).and(
    type('unknown').describe(
      'The unique identifier of the VPC that you want to retrieve the associations for. Leave this blank to retrieve associations for any VPC. ',
    ),
  ),
  'Priority?': type(PrioritySchema).and(
    type('unknown').describe(
      'The setting that determines the processing order of the rule group among the rule groups that are associated with a single VPC. DNS Firewall filters VPC traffic starting from the rule group with the lowest numeric priority setting. ',
    ),
  ),
  'Status?': type(FirewallRuleGroupAssociationStatusSchema).and(
    type('unknown').describe(
      "The association <code>Status</code> setting that you want DNS Firewall to filter on for the list. If you don't specify this, then DNS Firewall returns all associations, regardless of status.",
    ),
  ),
  'MaxResults?': type(MaxResultsSchema).and(
    type('unknown').describe(
      "<p>The maximum number of objects that you want Resolver to return for this request. If more objects are available, in the response, Resolver provides a <code>NextToken</code> value that you can use in a subsequent call to get the next batch of objects.</p> <p>If you don't specify a value for <code>MaxResults</code>, Resolver returns up to 100 objects. </p>",
    ),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      '<p>For the first call to this list request, omit this value.</p> <p>When you request a list of objects, Resolver returns at most the number of objects specified in <code>MaxResults</code>. If more objects are available for retrieval, Resolver returns a <code>NextToken</code> value in the response. To retrieve the next batch of objects, use the token that was returned for the prior request in your next request.</p>',
    ),
  ),
})

export type ListFirewallRuleGroupAssociationsRequest =
  typeof ListFirewallRuleGroupAssociationsRequestSchema.infer

export const FirewallRuleGroupMetadataSchema = type({
  'Id?': type(ResourceIdSchema).and(type('unknown').describe('The ID of the rule group. ')),
  'Arn?': type(ArnSchema).and(
    type('unknown').describe('The ARN (Amazon Resource Name) of the rule group.'),
  ),
  'Name?': type(NameSchema).and(type('unknown').describe('The name of the rule group.')),
  'OwnerId?': type(AccountIdSchema).and(
    type('unknown').describe(
      'The Amazon Web Services account ID for the account that created the rule group. When a rule group is shared with your account, this is the account that has shared the rule group with you. ',
    ),
  ),
  'CreatorRequestId?': type(CreatorRequestIdSchema).and(
    type('unknown').describe(
      'A unique string defined by you to identify the request. This allows you to retry failed requests without the risk of running the operation twice. This can be any unique string, for example, a timestamp. ',
    ),
  ),
  'ShareStatus?': type(ShareStatusSchema).and(
    type('unknown').describe(
      'Whether the rule group is shared with other Amazon Web Services accounts, or was shared with the current account by another Amazon Web Services account. Sharing is configured through Resource Access Manager (RAM).',
    ),
  ),
}).describe(
  '<p>Minimal high-level information for a firewall rule group. The action <a>ListFirewallRuleGroups</a> returns an array of these objects. </p> <p>To retrieve full information for a firewall rule group, call <a>GetFirewallRuleGroup</a> and <a>ListFirewallRules</a>.</p>',
)

export type FirewallRuleGroupMetadata = typeof FirewallRuleGroupMetadataSchema.infer

export const FirewallRuleGroupMetadataListSchema = type(FirewallRuleGroupMetadataSchema).array()

export type FirewallRuleGroupMetadataList = typeof FirewallRuleGroupMetadataListSchema.infer

export const ListFirewallRuleGroupsResponseSchema = type({
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'If objects are still available for retrieval, Resolver returns this token in the response. To retrieve the next batch of objects, provide this token in your next request.',
    ),
  ),
  'FirewallRuleGroups?': type(FirewallRuleGroupMetadataListSchema).and(
    type('unknown').describe(
      '<p>A list of your firewall rule groups.</p> <p>This might be a partial list of the rule groups that you have defined. For information, see <code>MaxResults</code>. </p>',
    ),
  ),
})

export type ListFirewallRuleGroupsResponse = typeof ListFirewallRuleGroupsResponseSchema.infer

export const ListFirewallRuleGroupsRequestSchema = type({
  'MaxResults?': type(MaxResultsSchema).and(
    type('unknown').describe(
      "<p>The maximum number of objects that you want Resolver to return for this request. If more objects are available, in the response, Resolver provides a <code>NextToken</code> value that you can use in a subsequent call to get the next batch of objects.</p> <p>If you don't specify a value for <code>MaxResults</code>, Resolver returns up to 100 objects. </p>",
    ),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      '<p>For the first call to this list request, omit this value.</p> <p>When you request a list of objects, Resolver returns at most the number of objects specified in <code>MaxResults</code>. If more objects are available for retrieval, Resolver returns a <code>NextToken</code> value in the response. To retrieve the next batch of objects, use the token that was returned for the prior request in your next request.</p>',
    ),
  ),
})

export type ListFirewallRuleGroupsRequest = typeof ListFirewallRuleGroupsRequestSchema.infer

export const FirewallRulesSchema = type(FirewallRuleSchema).array()

export type FirewallRules = typeof FirewallRulesSchema.infer

export const ListFirewallRulesResponseSchema = type({
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'If objects are still available for retrieval, Resolver returns this token in the response. To retrieve the next batch of objects, provide this token in your next request.',
    ),
  ),
  'FirewallRules?': type(FirewallRulesSchema).and(
    type('unknown').describe(
      "<p>A list of the rules that you have defined. </p> <p>This might be a partial list of the firewall rules that you've defined. For information, see <code>MaxResults</code>. </p>",
    ),
  ),
})

export type ListFirewallRulesResponse = typeof ListFirewallRulesResponseSchema.infer

export const ListFirewallRulesRequestSchema = type({
  FirewallRuleGroupId: type(ResourceIdSchema).and(
    type('unknown').describe(
      'The unique identifier of the firewall rule group that you want to retrieve the rules for. ',
    ),
  ),
  'Priority?': type(PrioritySchema).and(
    type('unknown').describe(
      '<p>Optional additional filter for the rules to retrieve.</p> <p>The setting that determines the processing order of the rules in a rule group. DNS Firewall processes the rules in a rule group by order of priority, starting from the lowest setting.</p>',
    ),
  ),
  'Action?': type(ActionSchema).and(
    type('unknown').describe(
      "<p>Optional additional filter for the rules to retrieve.</p> <p>The action that DNS Firewall should take on a DNS query when it matches one of the domains in the rule's domain list:</p> <ul> <li> <p> <code>ALLOW</code> - Permit the request to go through.</p> </li> <li> <p> <code>ALERT</code> - Permit the request to go through but send an alert to the logs.</p> </li> <li> <p> <code>BLOCK</code> - Disallow the request. If this is specified, additional handling details are provided in the rule's <code>BlockResponse</code> setting. </p> </li> </ul>",
    ),
  ),
  'MaxResults?': type(MaxResultsSchema).and(
    type('unknown').describe(
      "<p>The maximum number of objects that you want Resolver to return for this request. If more objects are available, in the response, Resolver provides a <code>NextToken</code> value that you can use in a subsequent call to get the next batch of objects.</p> <p>If you don't specify a value for <code>MaxResults</code>, Resolver returns up to 100 objects. </p>",
    ),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      '<p>For the first call to this list request, omit this value.</p> <p>When you request a list of objects, Resolver returns at most the number of objects specified in <code>MaxResults</code>. If more objects are available for retrieval, Resolver returns a <code>NextToken</code> value in the response. To retrieve the next batch of objects, use the token that was returned for the prior request in your next request.</p>',
    ),
  ),
})

export type ListFirewallRulesRequest = typeof ListFirewallRulesRequestSchema.infer

export const ResolverConfigListSchema = type(ResolverConfigSchema).array()

export type ResolverConfigList = typeof ResolverConfigListSchema.infer

export const ListResolverConfigsResponseSchema = type({
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      "<p>If a response includes the last of the Resolver configurations that are associated with the current Amazon Web Services account, <code>NextToken</code> doesn't appear in the response.</p> <p>If a response doesn't include the last of the configurations, you can get more configurations by submitting another <code>ListResolverConfigs</code> request. Get the value of <code>NextToken</code> that Amazon Route 53 returned in the previous response and include it in <code>NextToken</code> in the next request.</p>",
    ),
  ),
  'ResolverConfigs?': type(ResolverConfigListSchema).and(
    type('unknown').describe(
      'An array that contains one <code>ResolverConfigs</code> element for each Resolver configuration that is associated with the current Amazon Web Services account.',
    ),
  ),
})

export type ListResolverConfigsResponse = typeof ListResolverConfigsResponseSchema.infer

export const ListResolverConfigsMaxResultSchema = type(
  'number.integer >= 5 & number.integer <= 100',
)

export type ListResolverConfigsMaxResult = typeof ListResolverConfigsMaxResultSchema.infer

export const ListResolverConfigsRequestSchema = type({
  'MaxResults?': type(ListResolverConfigsMaxResultSchema).and(
    type('unknown').describe(
      "The maximum number of Resolver configurations that you want to return in the response to a <code>ListResolverConfigs</code> request. If you don't specify a value for <code>MaxResults</code>, up to 100 Resolver configurations are returned.",
    ),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      '<p>(Optional) If the current Amazon Web Services account has more than <code>MaxResults</code> Resolver configurations, use <code>NextToken</code> to get the second and subsequent pages of results.</p> <p>For the first <code>ListResolverConfigs</code> request, omit this value.</p> <p>For the second and subsequent requests, get the value of <code>NextToken</code> from the previous response and specify that value for <code>NextToken</code> in the request.</p>',
    ),
  ),
})

export type ListResolverConfigsRequest = typeof ListResolverConfigsRequestSchema.infer

export const InvalidNextTokenExceptionSchema = type('unknown')

export type InvalidNextTokenException = typeof InvalidNextTokenExceptionSchema.infer

export const ResolverDnssecConfigListSchema = type(ResolverDnssecConfigSchema).array()

export type ResolverDnssecConfigList = typeof ResolverDnssecConfigListSchema.infer

export const ListResolverDnssecConfigsResponseSchema = type({
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      '<p>If a response includes the last of the DNSSEC configurations that are associated with the current Amazon Web Services account, <code>NextToken</code> doesn\'t appear in the response.</p> <p>If a response doesn\'t include the last of the configurations, you can get more configurations by submitting another <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_ListResolverDnssecConfigs.html">ListResolverDnssecConfigs</a> request. Get the value of <code>NextToken</code> that Amazon Route 53 returned in the previous response and include it in <code>NextToken</code> in the next request.</p>',
    ),
  ),
  'ResolverDnssecConfigs?': type(ResolverDnssecConfigListSchema).and(
    type('unknown').describe(
      'An array that contains one <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_ResolverDnssecConfig.html">ResolverDnssecConfig</a> element for each configuration for DNSSEC validation that is associated with the current Amazon Web Services account.',
    ),
  ),
})

export type ListResolverDnssecConfigsResponse = typeof ListResolverDnssecConfigsResponseSchema.infer

export const FilterNameSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))

export type FilterName = typeof FilterNameSchema.infer

export const FilterValueSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 600 || ctx.mustBe('at most 600 characters'))

export type FilterValue = typeof FilterValueSchema.infer

export const FilterValuesSchema = type(FilterValueSchema).array()

export type FilterValues = typeof FilterValuesSchema.infer

export const FilterSchema = type({
  'Name?': type(FilterNameSchema).and(
    type('unknown').describe(
      '<p>The name of the parameter that you want to use to filter objects.</p> <p>The valid values for <code>Name</code> depend on the action that you\'re including the filter in, <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_route53resolver_ListResolverEndpoints.html">ListResolverEndpoints</a>, <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_route53resolver_ListResolverRules.html">ListResolverRules</a>, <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_route53resolver_ListResolverRuleAssociations.html">ListResolverRuleAssociations</a>, <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_route53resolver_ListResolverQueryLogConfigs.html">ListResolverQueryLogConfigs</a>, or <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_route53resolver_ListResolverQueryLogConfigAssociations.html">ListResolverQueryLogConfigAssociations</a>.</p> <note> <p>In early versions of Resolver, values for <code>Name</code> were listed as uppercase, with underscore (_) delimiters. For example, <code>CreatorRequestId</code> was originally listed as <code>CREATOR_REQUEST_ID</code>. Uppercase values for <code>Name</code> are still supported.</p> </note> <p> <b>ListResolverEndpoints</b> </p> <p>Valid values for <code>Name</code> include the following:</p> <ul> <li> <p> <code>CreatorRequestId</code>: The value that you specified when you created the Resolver endpoint.</p> </li> <li> <p> <code>Direction</code>: Whether you want to return inbound or outbound Resolver endpoints. If you specify <code>DIRECTION</code> for <code>Name</code>, specify <code>INBOUND</code> or <code>OUTBOUND</code> for <code>Values</code>.</p> </li> <li> <p> <code>HostVPCId</code>: The ID of the VPC that inbound DNS queries pass through on the way from your network to your VPCs in a region, or the VPC that outbound queries pass through on the way from your VPCs to your network. In a <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_route53resolver_CreateResolverEndpoint.html">CreateResolverEndpoint</a> request, <code>SubnetId</code> indirectly identifies the VPC. In a <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_route53resolver_GetResolverEndpoint.html">GetResolverEndpoint</a> request, the VPC ID for a Resolver endpoint is returned in the <code>HostVPCId</code> element. </p> </li> <li> <p> <code>IpAddressCount</code>: The number of IP addresses that you have associated with the Resolver endpoint.</p> </li> <li> <p> <code>Name</code>: The name of the Resolver endpoint.</p> </li> <li> <p> <code>SecurityGroupIds</code>: The IDs of the VPC security groups that you specified when you created the Resolver endpoint.</p> </li> <li> <p> <code>Status</code>: The status of the Resolver endpoint. If you specify <code>Status</code> for <code>Name</code>, specify one of the following status codes for <code>Values</code>: <code>CREATING</code>, <code>OPERATIONAL</code>, <code>UPDATING</code>, <code>AUTO_RECOVERING</code>, <code>ACTION_NEEDED</code>, or <code>DELETING</code>. For more information, see <code>Status</code> in <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_route53resolver_ResolverEndpoint.html">ResolverEndpoint</a>.</p> </li> </ul> <p> <b>ListResolverRules</b> </p> <p>Valid values for <code>Name</code> include the following:</p> <ul> <li> <p> <code>CreatorRequestId</code>: The value that you specified when you created the Resolver rule.</p> </li> <li> <p> <code>DomainName</code>: The domain name for which Resolver is forwarding DNS queries to your network. In the value that you specify for <code>Values</code>, include a trailing dot (.) after the domain name. For example, if the domain name is example.com, specify the following value. Note the "." after <code>com</code>:</p> <p> <code>example.com.</code> </p> </li> <li> <p> <code>Name</code>: The name of the Resolver rule.</p> </li> <li> <p> <code>ResolverEndpointId</code>: The ID of the Resolver endpoint that the Resolver rule is associated with.</p> <note> <p>You can filter on the Resolver endpoint only for rules that have a value of <code>FORWARD</code> for <code>RuleType</code>.</p> </note> </li> <li> <p> <code>Status</code>: The status of the Resolver rule. If you specify <code>Status</code> for <code>Name</code>, specify one of the following status codes for <code>Values</code>: <code>COMPLETE</code>, <code>DELETING</code>, <code>UPDATING</code>, or <code>FAILED</code>.</p> </li> <li> <p> <code>Type</code>: The type of the Resolver rule. If you specify <code>TYPE</code> for <code>Name</code>, specify <code>FORWARD</code> or <code>SYSTEM</code> for <code>Values</code>.</p> </li> </ul> <p> <b>ListResolverRuleAssociations</b> </p> <p>Valid values for <code>Name</code> include the following:</p> <ul> <li> <p> <code>Name</code>: The name of the Resolver rule association.</p> </li> <li> <p> <code>ResolverRuleId</code>: The ID of the Resolver rule that is associated with one or more VPCs.</p> </li> <li> <p> <code>Status</code>: The status of the Resolver rule association. If you specify <code>Status</code> for <code>Name</code>, specify one of the following status codes for <code>Values</code>: <code>CREATING</code>, <code>COMPLETE</code>, <code>DELETING</code>, or <code>FAILED</code>.</p> </li> <li> <p> <code>VPCId</code>: The ID of the VPC that the Resolver rule is associated with.</p> </li> </ul> <p> <b>ListResolverQueryLogConfigs</b> </p> <p>Valid values for <code>Name</code> include the following:</p> <ul> <li> <p> <code>Arn</code>: The ARN for the query logging configuration.</p> </li> <li> <p> <code>AssociationCount</code>: The number of VPCs that are associated with the query logging configuration.</p> </li> <li> <p> <code>CreationTime</code>: The date and time that the query logging configuration was created, in Unix time format and Coordinated Universal Time (UTC). </p> </li> <li> <p> <code>CreatorRequestId</code>: A unique string that identifies the request that created the query logging configuration.</p> </li> <li> <p> <code>Destination</code>: The Amazon Web Services service that you want to forward query logs to. Valid values include the following:</p> <ul> <li> <p> <code>S3</code> </p> </li> <li> <p> <code>CloudWatchLogs</code> </p> </li> <li> <p> <code>KinesisFirehose</code> </p> </li> </ul> </li> <li> <p> <code>DestinationArn</code>: The ARN of the location that Resolver is sending query logs to. This value can be the ARN for an S3 bucket, a CloudWatch Logs log group, or a Kinesis Data Firehose delivery stream.</p> </li> <li> <p> <code>Id</code>: The ID of the query logging configuration</p> </li> <li> <p> <code>Name</code>: The name of the query logging configuration</p> </li> <li> <p> <code>OwnerId</code>: The Amazon Web Services account ID for the account that created the query logging configuration.</p> </li> <li> <p> <code>ShareStatus</code>: An indication of whether the query logging configuration is shared with other Amazon Web Services accounts, or was shared with the current account by another Amazon Web Services account. Valid values include: <code>NOT_SHARED</code>, <code>SHARED_WITH_ME</code>, or <code>SHARED_BY_ME</code>.</p> </li> <li> <p> <code>Status</code>: The status of the query logging configuration. If you specify <code>Status</code> for <code>Name</code>, specify the applicable status code for <code>Values</code>: <code>CREATING</code>, <code>CREATED</code>, <code>DELETING</code>, or <code>FAILED</code>. For more information, see <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_route53resolver_ResolverQueryLogConfig.html#Route53Resolver-Type-route53resolver_ResolverQueryLogConfig-Status">Status</a>. </p> </li> </ul> <p> <b>ListResolverQueryLogConfigAssociations</b> </p> <p>Valid values for <code>Name</code> include the following:</p> <ul> <li> <p> <code>CreationTime</code>: The date and time that the VPC was associated with the query logging configuration, in Unix time format and Coordinated Universal Time (UTC).</p> </li> <li> <p> <code>Error</code>: If the value of <code>Status</code> is <code>FAILED</code>, specify the cause: <code>DESTINATION_NOT_FOUND</code> or <code>ACCESS_DENIED</code>.</p> </li> <li> <p> <code>Id</code>: The ID of the query logging association.</p> </li> <li> <p> <code>ResolverQueryLogConfigId</code>: The ID of the query logging configuration that a VPC is associated with.</p> </li> <li> <p> <code>ResourceId</code>: The ID of the Amazon VPC that is associated with the query logging configuration.</p> </li> <li> <p> <code>Status</code>: The status of the query logging association. If you specify <code>Status</code> for <code>Name</code>, specify the applicable status code for <code>Values</code>: <code>CREATING</code>, <code>CREATED</code>, <code>DELETING</code>, or <code>FAILED</code>. For more information, see <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_route53resolver_ResolverQueryLogConfigAssociation.html#Route53Resolver-Type-route53resolver_ResolverQueryLogConfigAssociation-Status">Status</a>. </p> </li> </ul>',
    ),
  ),
  'Values?': type(FilterValuesSchema).and(
    type('unknown').describe(
      "When you're using a <code>List</code> operation and you want the operation to return a subset of objects, such as Resolver endpoints or Resolver rules, the value of the parameter that you want to use to filter objects. For example, to list only inbound Resolver endpoints, specify <code>Direction</code> for <code>Name</code> and specify <code>INBOUND</code> for <code>Values</code>.",
    ),
  ),
}).describe(
  '<p>For Resolver list operations (<a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_route53resolver_ListResolverEndpoints.html">ListResolverEndpoints</a>, <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_route53resolver_ListResolverRules.html">ListResolverRules</a>, <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_route53resolver_ListResolverRuleAssociations.html">ListResolverRuleAssociations</a>, <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_route53resolver_ListResolverQueryLogConfigs.html">ListResolverQueryLogConfigs</a>, <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_route53resolver_ListResolverQueryLogConfigAssociations.html">ListResolverQueryLogConfigAssociations</a>), and <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_route53resolver_ListResolverDnssecConfigs.html">ListResolverDnssecConfigs</a>), an optional specification to return a subset of objects.</p> <p>To filter objects, such as Resolver endpoints or Resolver rules, you specify <code>Name</code> and <code>Values</code>. For example, to list only inbound Resolver endpoints, specify <code>Direction</code> for <code>Name</code> and specify <code>INBOUND</code> for <code>Values</code>. </p>',
)

export type Filter = typeof FilterSchema.infer

export const FiltersSchema = type(FilterSchema).array()

export type Filters = typeof FiltersSchema.infer

export const ListResolverDnssecConfigsRequestSchema = type({
  'MaxResults?': type(MaxResultsSchema).and(
    type('unknown').describe(
      " <i>Optional</i>: An integer that specifies the maximum number of DNSSEC configuration results that you want Amazon Route 53 to return. If you don't specify a value for <code>MaxResults</code>, Route 53 returns up to 100 configuration per page.",
    ),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      '<p>(Optional) If the current Amazon Web Services account has more than <code>MaxResults</code> DNSSEC configurations, use <code>NextToken</code> to get the second and subsequent pages of results.</p> <p>For the first <code>ListResolverDnssecConfigs</code> request, omit this value.</p> <p>For the second and subsequent requests, get the value of <code>NextToken</code> from the previous response and specify that value for <code>NextToken</code> in the request.</p>',
    ),
  ),
  'Filters?': type(FiltersSchema).and(
    type('unknown').describe('An optional specification to return a subset of objects.'),
  ),
})

export type ListResolverDnssecConfigsRequest = typeof ListResolverDnssecConfigsRequestSchema.infer

export const IpAddressStatusSchema = type(
  "'CREATING' | 'FAILED_CREATION' | 'ATTACHING' | 'ATTACHED' | 'REMAP_DETACHING' | 'REMAP_ATTACHING' | 'DETACHING' | 'FAILED_RESOURCE_GONE' | 'DELETING' | 'DELETE_FAILED_FAS_EXPIRED' | 'UPDATING'",
)

export type IpAddressStatus = typeof IpAddressStatusSchema.infer

export const IpAddressResponseSchema = type({
  'IpId?': type(ResourceIdSchema).and(type('unknown').describe('The ID of one IP address.')),
  'SubnetId?': type(SubnetIdSchema).and(type('unknown').describe('The ID of one subnet.')),
  'Ip?': type(IpSchema).and(
    type('unknown').describe('One IPv4 address that the Resolver endpoint uses for DNS queries.'),
  ),
  'Ipv6?': type(Ipv6Schema).and(
    type('unknown').describe(' One IPv6 address that the Resolver endpoint uses for DNS queries. '),
  ),
  'Status?': type(IpAddressStatusSchema).and(
    type('unknown').describe('A status code that gives the current status of the request.'),
  ),
  'StatusMessage?': type(StatusMessageSchema).and(
    type('unknown').describe(
      'A message that provides additional information about the status of the request.',
    ),
  ),
  'CreationTime?': type(Rfc3339TimeStringSchema).and(
    type('unknown').describe(
      'The date and time that the IP address was created, in Unix time format and Coordinated Universal Time (UTC).',
    ),
  ),
  'ModificationTime?': type(Rfc3339TimeStringSchema).and(
    type('unknown').describe(
      'The date and time that the IP address was last modified, in Unix time format and Coordinated Universal Time (UTC).',
    ),
  ),
}).describe(
  'In the response to a <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_route53resolver_GetResolverEndpoint.html">GetResolverEndpoint</a> request, information about the IP addresses that the Resolver endpoint uses for DNS queries.',
)

export type IpAddressResponse = typeof IpAddressResponseSchema.infer

export const IpAddressesResponseSchema = type(IpAddressResponseSchema).array()

export type IpAddressesResponse = typeof IpAddressesResponseSchema.infer

export const ListResolverEndpointIpAddressesResponseSchema = type({
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'If the specified endpoint has more than <code>MaxResults</code> IP addresses, you can submit another <code>ListResolverEndpointIpAddresses</code> request to get the next group of IP addresses. In the next request, specify the value of <code>NextToken</code> from the previous response. ',
    ),
  ),
  'MaxResults?': type(MaxResultsSchema).and(
    type('unknown').describe(
      'The value that you specified for <code>MaxResults</code> in the request.',
    ),
  ),
  'IpAddresses?': type(IpAddressesResponseSchema).and(
    type('unknown').describe(
      'Information about the IP addresses in your VPC that DNS queries originate from (for outbound endpoints) or that you forward DNS queries to (for inbound endpoints).',
    ),
  ),
})

export type ListResolverEndpointIpAddressesResponse =
  typeof ListResolverEndpointIpAddressesResponseSchema.infer

export const ListResolverEndpointIpAddressesRequestSchema = type({
  ResolverEndpointId: type(ResourceIdSchema).and(
    type('unknown').describe(
      'The ID of the Resolver endpoint that you want to get IP addresses for.',
    ),
  ),
  'MaxResults?': type(MaxResultsSchema).and(
    type('unknown').describe(
      "The maximum number of IP addresses that you want to return in the response to a <code>ListResolverEndpointIpAddresses</code> request. If you don't specify a value for <code>MaxResults</code>, Resolver returns up to 100 IP addresses. ",
    ),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      '<p>For the first <code>ListResolverEndpointIpAddresses</code> request, omit this value.</p> <p>If the specified Resolver endpoint has more than <code>MaxResults</code> IP addresses, you can submit another <code>ListResolverEndpointIpAddresses</code> request to get the next group of IP addresses. In the next request, specify the value of <code>NextToken</code> from the previous response. </p>',
    ),
  ),
})

export type ListResolverEndpointIpAddressesRequest =
  typeof ListResolverEndpointIpAddressesRequestSchema.infer

export const ResolverEndpointsSchema = type(ResolverEndpointSchema).array()

export type ResolverEndpoints = typeof ResolverEndpointsSchema.infer

export const ListResolverEndpointsResponseSchema = type({
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'If more than <code>MaxResults</code> IP addresses match the specified criteria, you can submit another <code>ListResolverEndpoint</code> request to get the next group of results. In the next request, specify the value of <code>NextToken</code> from the previous response. ',
    ),
  ),
  'MaxResults?': type(MaxResultsSchema).and(
    type('unknown').describe(
      'The value that you specified for <code>MaxResults</code> in the request.',
    ),
  ),
  'ResolverEndpoints?': type(ResolverEndpointsSchema).and(
    type('unknown').describe(
      'The Resolver endpoints that were created by using the current Amazon Web Services account, and that match the specified filters, if any.',
    ),
  ),
})

export type ListResolverEndpointsResponse = typeof ListResolverEndpointsResponseSchema.infer

export const ListResolverEndpointsRequestSchema = type({
  'MaxResults?': type(MaxResultsSchema).and(
    type('unknown').describe(
      "The maximum number of Resolver endpoints that you want to return in the response to a <code>ListResolverEndpoints</code> request. If you don't specify a value for <code>MaxResults</code>, Resolver returns up to 100 Resolver endpoints. ",
    ),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      '<p>For the first <code>ListResolverEndpoints</code> request, omit this value.</p> <p>If you have more than <code>MaxResults</code> Resolver endpoints, you can submit another <code>ListResolverEndpoints</code> request to get the next group of Resolver endpoints. In the next request, specify the value of <code>NextToken</code> from the previous response. </p>',
    ),
  ),
  'Filters?': type(FiltersSchema).and(
    type('unknown').describe(
      '<p>An optional specification to return a subset of Resolver endpoints, such as all inbound Resolver endpoints.</p> <note> <p>If you submit a second or subsequent <code>ListResolverEndpoints</code> request and specify the <code>NextToken</code> parameter, you must use the same values for <code>Filters</code>, if any, as in the previous request.</p> </note>',
    ),
  ),
})

export type ListResolverEndpointsRequest = typeof ListResolverEndpointsRequestSchema.infer

export const ResolverQueryLogConfigAssociationListSchema = type(
  ResolverQueryLogConfigAssociationSchema,
).array()

export type ResolverQueryLogConfigAssociationList =
  typeof ResolverQueryLogConfigAssociationListSchema.infer

export const ListResolverQueryLogConfigAssociationsResponseSchema = type({
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'If there are more than <code>MaxResults</code> query logging associations, you can submit another <code>ListResolverQueryLogConfigAssociations</code> request to get the next group of associations. In the next request, specify the value of <code>NextToken</code> from the previous response. ',
    ),
  ),
  'TotalCount?': type(CountSchema).and(
    type('unknown').describe(
      'The total number of query logging associations that were created by the current account in the specified Region. This count can differ from the number of associations that are returned in a <code>ListResolverQueryLogConfigAssociations</code> response, depending on the values that you specify in the request.',
    ),
  ),
  'TotalFilteredCount?': type(CountSchema).and(
    type('unknown').describe(
      'The total number of query logging associations that were created by the current account in the specified Region and that match the filters that were specified in the <code>ListResolverQueryLogConfigAssociations</code> request. For the total number of associations that were created by the current account in the specified Region, see <code>TotalCount</code>.',
    ),
  ),
  'ResolverQueryLogConfigAssociations?': type(ResolverQueryLogConfigAssociationListSchema).and(
    type('unknown').describe(
      'A list that contains one <code>ResolverQueryLogConfigAssociations</code> element for each query logging association that matches the values that you specified for <code>Filter</code>.',
    ),
  ),
})

export type ListResolverQueryLogConfigAssociationsResponse =
  typeof ListResolverQueryLogConfigAssociationsResponseSchema.infer

export const SortByKeySchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))

export type SortByKey = typeof SortByKeySchema.infer

export const SortOrderSchema = type("'ASCENDING' | 'DESCENDING'")

export type SortOrder = typeof SortOrderSchema.infer

export const ListResolverQueryLogConfigAssociationsRequestSchema = type({
  'MaxResults?': type(MaxResultsSchema).and(
    type('unknown').describe(
      "The maximum number of query logging associations that you want to return in the response to a <code>ListResolverQueryLogConfigAssociations</code> request. If you don't specify a value for <code>MaxResults</code>, Resolver returns up to 100 query logging associations. ",
    ),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      '<p>For the first <code>ListResolverQueryLogConfigAssociations</code> request, omit this value.</p> <p>If there are more than <code>MaxResults</code> query logging associations that match the values that you specify for <code>Filters</code>, you can submit another <code>ListResolverQueryLogConfigAssociations</code> request to get the next group of associations. In the next request, specify the value of <code>NextToken</code> from the previous response. </p>',
    ),
  ),
  'Filters?': type(FiltersSchema).and(
    type('unknown').describe(
      '<p>An optional specification to return a subset of query logging associations.</p> <note> <p>If you submit a second or subsequent <code>ListResolverQueryLogConfigAssociations</code> request and specify the <code>NextToken</code> parameter, you must use the same values for <code>Filters</code>, if any, as in the previous request.</p> </note>',
    ),
  ),
  'SortBy?': type(SortByKeySchema).and(
    type('unknown').describe(
      "<p>The element that you want Resolver to sort query logging associations by. </p> <note> <p>If you submit a second or subsequent <code>ListResolverQueryLogConfigAssociations</code> request and specify the <code>NextToken</code> parameter, you must use the same value for <code>SortBy</code>, if any, as in the previous request.</p> </note> <p>Valid values include the following elements:</p> <ul> <li> <p> <code>CreationTime</code>: The ID of the query logging association.</p> </li> <li> <p> <code>Error</code>: If the value of <code>Status</code> is <code>FAILED</code>, the value of <code>Error</code> indicates the cause: </p> <ul> <li> <p> <code>DESTINATION_NOT_FOUND</code>: The specified destination (for example, an Amazon S3 bucket) was deleted.</p> </li> <li> <p> <code>ACCESS_DENIED</code>: Permissions don't allow sending logs to the destination.</p> </li> </ul> <p>If <code>Status</code> is a value other than <code>FAILED</code>, <code>ERROR</code> is null.</p> </li> <li> <p> <code>Id</code>: The ID of the query logging association</p> </li> <li> <p> <code>ResolverQueryLogConfigId</code>: The ID of the query logging configuration</p> </li> <li> <p> <code>ResourceId</code>: The ID of the VPC that is associated with the query logging configuration</p> </li> <li> <p> <code>Status</code>: The current status of the configuration. Valid values include the following:</p> <ul> <li> <p> <code>CREATING</code>: Resolver is creating an association between an Amazon VPC and a query logging configuration.</p> </li> <li> <p> <code>CREATED</code>: The association between an Amazon VPC and a query logging configuration was successfully created. Resolver is logging queries that originate in the specified VPC.</p> </li> <li> <p> <code>DELETING</code>: Resolver is deleting this query logging association.</p> </li> <li> <p> <code>FAILED</code>: Resolver either couldn't create or couldn't delete the query logging association. Here are two common causes:</p> <ul> <li> <p>The specified destination (for example, an Amazon S3 bucket) was deleted.</p> </li> <li> <p>Permissions don't allow sending logs to the destination.</p> </li> </ul> </li> </ul> </li> </ul>",
    ),
  ),
  'SortOrder?': type(SortOrderSchema).and(
    type('unknown').describe(
      '<p>If you specified a value for <code>SortBy</code>, the order that you want query logging associations to be listed in, <code>ASCENDING</code> or <code>DESCENDING</code>.</p> <note> <p>If you submit a second or subsequent <code>ListResolverQueryLogConfigAssociations</code> request and specify the <code>NextToken</code> parameter, you must use the same value for <code>SortOrder</code>, if any, as in the previous request.</p> </note>',
    ),
  ),
})

export type ListResolverQueryLogConfigAssociationsRequest =
  typeof ListResolverQueryLogConfigAssociationsRequestSchema.infer

export const ResolverQueryLogConfigListSchema = type(ResolverQueryLogConfigSchema).array()

export type ResolverQueryLogConfigList = typeof ResolverQueryLogConfigListSchema.infer

export const ListResolverQueryLogConfigsResponseSchema = type({
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'If there are more than <code>MaxResults</code> query logging configurations, you can submit another <code>ListResolverQueryLogConfigs</code> request to get the next group of configurations. In the next request, specify the value of <code>NextToken</code> from the previous response. ',
    ),
  ),
  'TotalCount?': type(CountSchema).and(
    type('unknown').describe(
      'The total number of query logging configurations that were created by the current account in the specified Region. This count can differ from the number of query logging configurations that are returned in a <code>ListResolverQueryLogConfigs</code> response, depending on the values that you specify in the request.',
    ),
  ),
  'TotalFilteredCount?': type(CountSchema).and(
    type('unknown').describe(
      'The total number of query logging configurations that were created by the current account in the specified Region and that match the filters that were specified in the <code>ListResolverQueryLogConfigs</code> request. For the total number of query logging configurations that were created by the current account in the specified Region, see <code>TotalCount</code>.',
    ),
  ),
  'ResolverQueryLogConfigs?': type(ResolverQueryLogConfigListSchema).and(
    type('unknown').describe(
      'A list that contains one <code>ResolverQueryLogConfig</code> element for each query logging configuration that matches the values that you specified for <code>Filter</code>.',
    ),
  ),
})

export type ListResolverQueryLogConfigsResponse =
  typeof ListResolverQueryLogConfigsResponseSchema.infer

export const ListResolverQueryLogConfigsRequestSchema = type({
  'MaxResults?': type(MaxResultsSchema).and(
    type('unknown').describe(
      "The maximum number of query logging configurations that you want to return in the response to a <code>ListResolverQueryLogConfigs</code> request. If you don't specify a value for <code>MaxResults</code>, Resolver returns up to 100 query logging configurations. ",
    ),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      '<p>For the first <code>ListResolverQueryLogConfigs</code> request, omit this value.</p> <p>If there are more than <code>MaxResults</code> query logging configurations that match the values that you specify for <code>Filters</code>, you can submit another <code>ListResolverQueryLogConfigs</code> request to get the next group of configurations. In the next request, specify the value of <code>NextToken</code> from the previous response. </p>',
    ),
  ),
  'Filters?': type(FiltersSchema).and(
    type('unknown').describe(
      '<p>An optional specification to return a subset of query logging configurations.</p> <note> <p>If you submit a second or subsequent <code>ListResolverQueryLogConfigs</code> request and specify the <code>NextToken</code> parameter, you must use the same values for <code>Filters</code>, if any, as in the previous request.</p> </note>',
    ),
  ),
  'SortBy?': type(SortByKeySchema).and(
    type('unknown').describe(
      "<p>The element that you want Resolver to sort query logging configurations by. </p> <note> <p>If you submit a second or subsequent <code>ListResolverQueryLogConfigs</code> request and specify the <code>NextToken</code> parameter, you must use the same value for <code>SortBy</code>, if any, as in the previous request.</p> </note> <p>Valid values include the following elements:</p> <ul> <li> <p> <code>Arn</code>: The ARN of the query logging configuration</p> </li> <li> <p> <code>AssociationCount</code>: The number of VPCs that are associated with the specified configuration </p> </li> <li> <p> <code>CreationTime</code>: The date and time that Resolver returned when the configuration was created</p> </li> <li> <p> <code>CreatorRequestId</code>: The value that was specified for <code>CreatorRequestId</code> when the configuration was created</p> </li> <li> <p> <code>DestinationArn</code>: The location that logs are sent to</p> </li> <li> <p> <code>Id</code>: The ID of the configuration</p> </li> <li> <p> <code>Name</code>: The name of the configuration</p> </li> <li> <p> <code>OwnerId</code>: The Amazon Web Services account number of the account that created the configuration</p> </li> <li> <p> <code>ShareStatus</code>: Whether the configuration is shared with other Amazon Web Services accounts or shared with the current account by another Amazon Web Services account. Sharing is configured through Resource Access Manager (RAM).</p> </li> <li> <p> <code>Status</code>: The current status of the configuration. Valid values include the following:</p> <ul> <li> <p> <code>CREATING</code>: Resolver is creating the query logging configuration.</p> </li> <li> <p> <code>CREATED</code>: The query logging configuration was successfully created. Resolver is logging queries that originate in the specified VPC.</p> </li> <li> <p> <code>DELETING</code>: Resolver is deleting this query logging configuration.</p> </li> <li> <p> <code>FAILED</code>: Resolver either couldn't create or couldn't delete the query logging configuration. Here are two common causes:</p> <ul> <li> <p>The specified destination (for example, an Amazon S3 bucket) was deleted.</p> </li> <li> <p>Permissions don't allow sending logs to the destination.</p> </li> </ul> </li> </ul> </li> </ul>",
    ),
  ),
  'SortOrder?': type(SortOrderSchema).and(
    type('unknown').describe(
      '<p>If you specified a value for <code>SortBy</code>, the order that you want query logging configurations to be listed in, <code>ASCENDING</code> or <code>DESCENDING</code>.</p> <note> <p>If you submit a second or subsequent <code>ListResolverQueryLogConfigs</code> request and specify the <code>NextToken</code> parameter, you must use the same value for <code>SortOrder</code>, if any, as in the previous request.</p> </note>',
    ),
  ),
})

export type ListResolverQueryLogConfigsRequest =
  typeof ListResolverQueryLogConfigsRequestSchema.infer

export const ResolverRuleAssociationsSchema = type(ResolverRuleAssociationSchema).array()

export type ResolverRuleAssociations = typeof ResolverRuleAssociationsSchema.infer

export const ListResolverRuleAssociationsResponseSchema = type({
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'If more than <code>MaxResults</code> rule associations match the specified criteria, you can submit another <code>ListResolverRuleAssociation</code> request to get the next group of results. In the next request, specify the value of <code>NextToken</code> from the previous response. ',
    ),
  ),
  'MaxResults?': type(MaxResultsSchema).and(
    type('unknown').describe(
      'The value that you specified for <code>MaxResults</code> in the request.',
    ),
  ),
  'ResolverRuleAssociations?': type(ResolverRuleAssociationsSchema).and(
    type('unknown').describe(
      'The associations that were created between Resolver rules and VPCs using the current Amazon Web Services account, and that match the specified filters, if any.',
    ),
  ),
})

export type ListResolverRuleAssociationsResponse =
  typeof ListResolverRuleAssociationsResponseSchema.infer

export const ListResolverRuleAssociationsRequestSchema = type({
  'MaxResults?': type(MaxResultsSchema).and(
    type('unknown').describe(
      "The maximum number of rule associations that you want to return in the response to a <code>ListResolverRuleAssociations</code> request. If you don't specify a value for <code>MaxResults</code>, Resolver returns up to 100 rule associations. ",
    ),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      '<p>For the first <code>ListResolverRuleAssociation</code> request, omit this value.</p> <p>If you have more than <code>MaxResults</code> rule associations, you can submit another <code>ListResolverRuleAssociation</code> request to get the next group of rule associations. In the next request, specify the value of <code>NextToken</code> from the previous response. </p>',
    ),
  ),
  'Filters?': type(FiltersSchema).and(
    type('unknown').describe(
      '<p>An optional specification to return a subset of Resolver rules, such as Resolver rules that are associated with the same VPC ID.</p> <note> <p>If you submit a second or subsequent <code>ListResolverRuleAssociations</code> request and specify the <code>NextToken</code> parameter, you must use the same values for <code>Filters</code>, if any, as in the previous request.</p> </note>',
    ),
  ),
})

export type ListResolverRuleAssociationsRequest =
  typeof ListResolverRuleAssociationsRequestSchema.infer

export const ResolverRulesSchema = type(ResolverRuleSchema).array()

export type ResolverRules = typeof ResolverRulesSchema.infer

export const ListResolverRulesResponseSchema = type({
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'If more than <code>MaxResults</code> Resolver rules match the specified criteria, you can submit another <code>ListResolverRules</code> request to get the next group of results. In the next request, specify the value of <code>NextToken</code> from the previous response. ',
    ),
  ),
  'MaxResults?': type(MaxResultsSchema).and(
    type('unknown').describe(
      'The value that you specified for <code>MaxResults</code> in the request.',
    ),
  ),
  'ResolverRules?': type(ResolverRulesSchema).and(
    type('unknown').describe(
      'The Resolver rules that were created using the current Amazon Web Services account and that match the specified filters, if any.',
    ),
  ),
})

export type ListResolverRulesResponse = typeof ListResolverRulesResponseSchema.infer

export const ListResolverRulesRequestSchema = type({
  'MaxResults?': type(MaxResultsSchema).and(
    type('unknown').describe(
      "The maximum number of Resolver rules that you want to return in the response to a <code>ListResolverRules</code> request. If you don't specify a value for <code>MaxResults</code>, Resolver returns up to 100 Resolver rules.",
    ),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      '<p>For the first <code>ListResolverRules</code> request, omit this value.</p> <p>If you have more than <code>MaxResults</code> Resolver rules, you can submit another <code>ListResolverRules</code> request to get the next group of Resolver rules. In the next request, specify the value of <code>NextToken</code> from the previous response. </p>',
    ),
  ),
  'Filters?': type(FiltersSchema).and(
    type('unknown').describe(
      '<p>An optional specification to return a subset of Resolver rules, such as all Resolver rules that are associated with the same Resolver endpoint.</p> <note> <p>If you submit a second or subsequent <code>ListResolverRules</code> request and specify the <code>NextToken</code> parameter, you must use the same values for <code>Filters</code>, if any, as in the previous request.</p> </note>',
    ),
  ),
})

export type ListResolverRulesRequest = typeof ListResolverRulesRequestSchema.infer

export const ListTagsForResourceResponseSchema = type({
  'Tags?': type(TagListSchema).and(
    type('unknown').describe(
      'The tags that are associated with the resource that you specified in the <code>ListTagsForResource</code> request.',
    ),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'If more than <code>MaxResults</code> tags match the specified criteria, you can submit another <code>ListTagsForResource</code> request to get the next group of results. In the next request, specify the value of <code>NextToken</code> from the previous response. ',
    ),
  ),
})

export type ListTagsForResourceResponse = typeof ListTagsForResourceResponseSchema.infer

export const ListTagsForResourceRequestSchema = type({
  ResourceArn: type(ArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) for the resource that you want to list tags for.',
    ),
  ),
  'MaxResults?': type(MaxResultsSchema).and(
    type('unknown').describe(
      "The maximum number of tags that you want to return in the response to a <code>ListTagsForResource</code> request. If you don't specify a value for <code>MaxResults</code>, Resolver returns up to 100 tags.",
    ),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      '<p>For the first <code>ListTagsForResource</code> request, omit this value.</p> <p>If you have more than <code>MaxResults</code> tags, you can submit another <code>ListTagsForResource</code> request to get the next group of tags for the resource. In the next request, specify the value of <code>NextToken</code> from the previous response. </p>',
    ),
  ),
})

export type ListTagsForResourceRequest = typeof ListTagsForResourceRequestSchema.infer

export const BooleanSchema = type('boolean')

export type Boolean = typeof BooleanSchema.infer

export const PutFirewallRuleGroupPolicyResponseSchema = type({
  'ReturnValue?': type(BooleanSchema).and(type('unknown').describe('<p/>')),
})

export type PutFirewallRuleGroupPolicyResponse =
  typeof PutFirewallRuleGroupPolicyResponseSchema.infer

export const PutFirewallRuleGroupPolicyRequestSchema = type({
  Arn: type(ArnSchema).and(
    type('unknown').describe(
      'The ARN (Amazon Resource Name) for the rule group that you want to share.',
    ),
  ),
  FirewallRuleGroupPolicy: type(FirewallRuleGroupPolicySchema).and(
    type('unknown').describe(
      'The Identity and Access Management (Amazon Web Services IAM) policy to attach to the rule group.',
    ),
  ),
})

export type PutFirewallRuleGroupPolicyRequest = typeof PutFirewallRuleGroupPolicyRequestSchema.infer

export const PutResolverQueryLogConfigPolicyResponseSchema = type({
  'ReturnValue?': type(BooleanSchema).and(
    type('unknown').describe(
      'Whether the <code>PutResolverQueryLogConfigPolicy</code> request was successful.',
    ),
  ),
}).describe('The response to a <code>PutResolverQueryLogConfigPolicy</code> request.')

export type PutResolverQueryLogConfigPolicyResponse =
  typeof PutResolverQueryLogConfigPolicyResponseSchema.infer

export const PutResolverQueryLogConfigPolicyRequestSchema = type({
  Arn: type(ArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the account that you want to share rules with.',
    ),
  ),
  ResolverQueryLogConfigPolicy: type(ResolverQueryLogConfigPolicySchema).and(
    type('unknown').describe(
      '<p>An Identity and Access Management policy statement that lists the query logging configurations that you want to share with another Amazon Web Services account and the operations that you want the account to be able to perform. You can specify the following operations in the <code>Actions</code> section of the statement:</p> <ul> <li> <p> <code>route53resolver:AssociateResolverQueryLogConfig</code> </p> </li> <li> <p> <code>route53resolver:DisassociateResolverQueryLogConfig</code> </p> </li> <li> <p> <code>route53resolver:ListResolverQueryLogConfigAssociations</code> </p> </li> <li> <p> <code>route53resolver:ListResolverQueryLogConfigs</code> </p> </li> </ul> <p>In the <code>Resource</code> section of the statement, you specify the ARNs for the query logging configurations that you want to share with the account that you specified in <code>Arn</code>. </p>',
    ),
  ),
})

export type PutResolverQueryLogConfigPolicyRequest =
  typeof PutResolverQueryLogConfigPolicyRequestSchema.infer

export const InvalidPolicyDocumentSchema = type('unknown')

export type InvalidPolicyDocument = typeof InvalidPolicyDocumentSchema.infer

export const PutResolverRulePolicyResponseSchema = type({
  'ReturnValue?': type(BooleanSchema).and(
    type('unknown').describe(
      'Whether the <code>PutResolverRulePolicy</code> request was successful.',
    ),
  ),
}).describe('The response to a <code>PutResolverRulePolicy</code> request.')

export type PutResolverRulePolicyResponse = typeof PutResolverRulePolicyResponseSchema.infer

export const PutResolverRulePolicyRequestSchema = type({
  Arn: type(ArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the rule that you want to share with another account.',
    ),
  ),
  ResolverRulePolicy: type(ResolverRulePolicySchema).and(
    type('unknown').describe(
      '<p>An Identity and Access Management policy statement that lists the rules that you want to share with another Amazon Web Services account and the operations that you want the account to be able to perform. You can specify the following operations in the <code>Action</code> section of the statement:</p> <ul> <li> <p> <code>route53resolver:GetResolverRule</code> </p> </li> <li> <p> <code>route53resolver:AssociateResolverRule</code> </p> </li> <li> <p> <code>route53resolver:DisassociateResolverRule</code> </p> </li> <li> <p> <code>route53resolver:ListResolverRules</code> </p> </li> <li> <p> <code>route53resolver:ListResolverRuleAssociations</code> </p> </li> </ul> <p>In the <code>Resource</code> section of the statement, specify the ARN for the rule that you want to share with another account. Specify the same ARN that you specified in <code>Arn</code>.</p>',
    ),
  ),
})

export type PutResolverRulePolicyRequest = typeof PutResolverRulePolicyRequestSchema.infer

export const TagResourceResponseSchema = type({})

export type TagResourceResponse = typeof TagResourceResponseSchema.infer

export const TagResourceRequestSchema = type({
  ResourceArn: type(ArnSchema).and(
    type('unknown').describe(
      '<p>The Amazon Resource Name (ARN) for the resource that you want to add tags to. To get the ARN for a resource, use the applicable <code>Get</code> or <code>List</code> command: </p> <ul> <li> <p> <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_route53resolver_GetResolverEndpoint.html">GetResolverEndpoint</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_route53resolver_GetResolverRule.html">GetResolverRule</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_route53resolver_GetResolverRuleAssociation.html">GetResolverRuleAssociation</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_route53resolver_ListResolverEndpoints.html">ListResolverEndpoints</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_route53resolver_ListResolverRuleAssociations.html">ListResolverRuleAssociations</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_route53resolver_ListResolverRules.html">ListResolverRules</a> </p> </li> </ul>',
    ),
  ),
  Tags: type(TagListSchema).and(
    type('unknown').describe('The tags that you want to add to the specified resource.'),
  ),
})

export type TagResourceRequest = typeof TagResourceRequestSchema.infer

export const InvalidTagExceptionSchema = type('unknown')

export type InvalidTagException = typeof InvalidTagExceptionSchema.infer

export const UntagResourceResponseSchema = type({})

export type UntagResourceResponse = typeof UntagResourceResponseSchema.infer

export const TagKeyListSchema = type(type(TagKeySchema).array()).and(type('unknown[] <= 200'))

export type TagKeyList = typeof TagKeyListSchema.infer

export const UntagResourceRequestSchema = type({
  ResourceArn: type(ArnSchema).and(
    type('unknown').describe(
      '<p>The Amazon Resource Name (ARN) for the resource that you want to remove tags from. To get the ARN for a resource, use the applicable <code>Get</code> or <code>List</code> command: </p> <ul> <li> <p> <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_route53resolver_GetResolverEndpoint.html">GetResolverEndpoint</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_route53resolver_GetResolverRule.html">GetResolverRule</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_route53resolver_GetResolverRuleAssociation.html">GetResolverRuleAssociation</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_route53resolver_ListResolverEndpoints.html">ListResolverEndpoints</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_route53resolver_ListResolverRuleAssociations.html">ListResolverRuleAssociations</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_route53resolver_ListResolverRules.html">ListResolverRules</a> </p> </li> </ul>',
    ),
  ),
  TagKeys: type(TagKeyListSchema).and(
    type('unknown').describe('The tags that you want to remove to the specified resource.'),
  ),
})

export type UntagResourceRequest = typeof UntagResourceRequestSchema.infer

export const UpdateFirewallConfigResponseSchema = type({
  'FirewallConfig?': type(FirewallConfigSchema).and(
    type('unknown').describe(
      'Configuration of the firewall behavior provided by DNS Firewall for a single VPC. ',
    ),
  ),
})

export type UpdateFirewallConfigResponse = typeof UpdateFirewallConfigResponseSchema.infer

export const UpdateFirewallConfigRequestSchema = type({
  ResourceId: type(ResourceIdSchema).and(
    type('unknown').describe('The ID of the VPC that the configuration is for.'),
  ),
  FirewallFailOpen: type(FirewallFailOpenStatusSchema).and(
    type('unknown').describe(
      '<p>Determines how Route 53 Resolver handles queries during failures, for example when all traffic that is sent to DNS Firewall fails to receive a reply. </p> <ul> <li> <p>By default, fail open is disabled, which means the failure mode is closed. This approach favors security over availability. DNS Firewall blocks queries that it is unable to evaluate properly. </p> </li> <li> <p>If you enable this option, the failure mode is open. This approach favors availability over security. DNS Firewall allows queries to proceed if it is unable to properly evaluate them. </p> </li> </ul> <p>This behavior is only enforced for VPCs that have at least one DNS Firewall rule group association. </p>',
    ),
  ),
})

export type UpdateFirewallConfigRequest = typeof UpdateFirewallConfigRequestSchema.infer

export const UpdateFirewallDomainsResponseSchema = type({
  'Id?': type(ResourceIdSchema).and(
    type('unknown').describe('The ID of the firewall domain list that DNS Firewall just updated.'),
  ),
  'Name?': type(NameSchema).and(type('unknown').describe('The name of the domain list. ')),
  'Status?': type(FirewallDomainListStatusSchema).and(
    type('unknown').describe('Status of the <code>UpdateFirewallDomains</code> request.'),
  ),
  'StatusMessage?': type(StatusMessageSchema).and(
    type('unknown').describe('Additional information about the status of the list, if available.'),
  ),
})

export type UpdateFirewallDomainsResponse = typeof UpdateFirewallDomainsResponseSchema.infer

export const FirewallDomainUpdateOperationSchema = type("'ADD' | 'REMOVE' | 'REPLACE'")

export type FirewallDomainUpdateOperation = typeof FirewallDomainUpdateOperationSchema.infer

export const UpdateFirewallDomainsRequestSchema = type({
  FirewallDomainListId: type(ResourceIdSchema).and(
    type('unknown').describe('The ID of the domain list whose domains you want to update. '),
  ),
  Operation: type(FirewallDomainUpdateOperationSchema).and(
    type('unknown').describe(
      '<p>What you want DNS Firewall to do with the domains that you are providing: </p> <ul> <li> <p> <code>ADD</code> - Add the domains to the ones that are already in the domain list. </p> </li> <li> <p> <code>REMOVE</code> - Search the domain list for the domains and remove them from the list.</p> </li> <li> <p> <code>REPLACE</code> - Update the domain list to exactly match the list that you are providing. </p> </li> </ul>',
    ),
  ),
  Domains: type(FirewallDomainsSchema).and(
    type('unknown').describe(
      '<p>A list of domains to use in the update operation.</p> <important> <p>There is a limit of 1000 domains per request.</p> </important> <p>Each domain specification in your domain list must satisfy the following requirements: </p> <ul> <li> <p>It can optionally start with <code>*</code> (asterisk).</p> </li> <li> <p>With the exception of the optional starting asterisk, it must only contain the following characters: <code>A-Z</code>, <code>a-z</code>, <code>0-9</code>, <code>-</code> (hyphen).</p> </li> <li> <p>It must be from 1-255 characters in length. </p> </li> </ul>',
    ),
  ),
})

export type UpdateFirewallDomainsRequest = typeof UpdateFirewallDomainsRequestSchema.infer

export const UpdateFirewallRuleResponseSchema = type({
  'FirewallRule?': type(FirewallRuleSchema).and(
    type('unknown').describe('The firewall rule that you just updated. '),
  ),
})

export type UpdateFirewallRuleResponse = typeof UpdateFirewallRuleResponseSchema.infer

export const UpdateFirewallRuleRequestSchema = type({
  FirewallRuleGroupId: type(ResourceIdSchema).and(
    type('unknown').describe('The unique identifier of the firewall rule group for the rule. '),
  ),
  FirewallDomainListId: type(ResourceIdSchema).and(
    type('unknown').describe('The ID of the domain list to use in the rule. '),
  ),
  'Priority?': type(PrioritySchema).and(
    type('unknown').describe(
      '<p>The setting that determines the processing order of the rule in the rule group. DNS Firewall processes the rules in a rule group by order of priority, starting from the lowest setting.</p> <p>You must specify a unique priority for each rule in a rule group. To make it easier to insert rules later, leave space between the numbers, for example, use 100, 200, and so on. You can change the priority setting for the rules in a rule group at any time.</p>',
    ),
  ),
  'Action?': type(ActionSchema).and(
    type('unknown').describe(
      "<p>The action that DNS Firewall should take on a DNS query when it matches one of the domains in the rule's domain list:</p> <ul> <li> <p> <code>ALLOW</code> - Permit the request to go through.</p> </li> <li> <p> <code>ALERT</code> - Permit the request to go through but send an alert to the logs.</p> </li> <li> <p> <code>BLOCK</code> - Disallow the request. This option requires additional details in the rule's <code>BlockResponse</code>. </p> </li> </ul>",
    ),
  ),
  'BlockResponse?': type(BlockResponseSchema).and(
    type('unknown').describe(
      "<p>The way that you want DNS Firewall to block the request. Used for the rule action setting <code>BLOCK</code>.</p> <ul> <li> <p> <code>NODATA</code> - Respond indicating that the query was successful, but no response is available for it.</p> </li> <li> <p> <code>NXDOMAIN</code> - Respond indicating that the domain name that's in the query doesn't exist.</p> </li> <li> <p> <code>OVERRIDE</code> - Provide a custom override in the response. This option requires custom handling details in the rule's <code>BlockOverride*</code> settings. </p> </li> </ul>",
    ),
  ),
  'BlockOverrideDomain?': type(BlockOverrideDomainSchema).and(
    type('unknown').describe(
      'The custom DNS record to send back in response to the query. Used for the rule action <code>BLOCK</code> with a <code>BlockResponse</code> setting of <code>OVERRIDE</code>.',
    ),
  ),
  'BlockOverrideDnsType?': type(BlockOverrideDnsTypeSchema).and(
    type('unknown').describe(
      "The DNS record's type. This determines the format of the record value that you provided in <code>BlockOverrideDomain</code>. Used for the rule action <code>BLOCK</code> with a <code>BlockResponse</code> setting of <code>OVERRIDE</code>.",
    ),
  ),
  'BlockOverrideTtl?': type(BlockOverrideTtlSchema).and(
    type('unknown').describe(
      'The recommended amount of time, in seconds, for the DNS resolver or web browser to cache the provided override record. Used for the rule action <code>BLOCK</code> with a <code>BlockResponse</code> setting of <code>OVERRIDE</code>.',
    ),
  ),
  'Name?': type(NameSchema).and(type('unknown').describe('The name of the rule.')),
})

export type UpdateFirewallRuleRequest = typeof UpdateFirewallRuleRequestSchema.infer

export const UpdateFirewallRuleGroupAssociationResponseSchema = type({
  'FirewallRuleGroupAssociation?': type(FirewallRuleGroupAssociationSchema).and(
    type('unknown').describe('The association that you just updated. '),
  ),
})

export type UpdateFirewallRuleGroupAssociationResponse =
  typeof UpdateFirewallRuleGroupAssociationResponseSchema.infer

export const UpdateFirewallRuleGroupAssociationRequestSchema = type({
  FirewallRuleGroupAssociationId: type(ResourceIdSchema).and(
    type('unknown').describe('The identifier of the <a>FirewallRuleGroupAssociation</a>. '),
  ),
  'Priority?': type(PrioritySchema).and(
    type('unknown').describe(
      '<p>The setting that determines the processing order of the rule group among the rule groups that you associate with the specified VPC. DNS Firewall filters VPC traffic starting from the rule group with the lowest numeric priority setting. </p> <p>You must specify a unique priority for each rule group that you associate with a single VPC. To make it easier to insert rule groups later, leave space between the numbers, for example, use 100, 200, and so on. You can change the priority setting for a rule group association after you create it.</p>',
    ),
  ),
  'MutationProtection?': type(MutationProtectionStatusSchema).and(
    type('unknown').describe(
      'If enabled, this setting disallows modification or removal of the association, to help prevent against accidentally altering DNS firewall protections. ',
    ),
  ),
  'Name?': type(NameSchema).and(
    type('unknown').describe('The name of the rule group association.'),
  ),
})

export type UpdateFirewallRuleGroupAssociationRequest =
  typeof UpdateFirewallRuleGroupAssociationRequestSchema.infer

export const UpdateResolverConfigResponseSchema = type({
  'ResolverConfig?': type(ResolverConfigSchema).and(
    type('unknown').describe(
      'An array that contains settings for the specified Resolver configuration.',
    ),
  ),
})

export type UpdateResolverConfigResponse = typeof UpdateResolverConfigResponseSchema.infer

export const AutodefinedReverseFlagSchema = type(
  "'ENABLE' | 'DISABLE' | 'USE_LOCAL_RESOURCE_SETTING'",
)

export type AutodefinedReverseFlag = typeof AutodefinedReverseFlagSchema.infer

export const UpdateResolverConfigRequestSchema = type({
  ResourceId: type(ResourceIdSchema).and(
    type('unknown').describe(
      'Resource ID of the Amazon VPC that you want to update the Resolver configuration for.',
    ),
  ),
  AutodefinedReverseFlag: type(AutodefinedReverseFlagSchema).and(
    type('unknown').describe(
      '<p>Indicates whether or not the Resolver will create autodefined rules for reverse DNS lookups. This is enabled by default. Disabling this option will also affect EC2-Classic instances using ClassicLink. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/vpc-classiclink.html">ClassicLink</a> in the <i>Amazon EC2 guide</i>.</p> <important> <p>We are retiring EC2-Classic on August 15, 2022. We recommend that you migrate from EC2-Classic to a VPC. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/vpc-migrate.html">Migrate from EC2-Classic to a VPC</a> in the <i>Amazon EC2 guide</i> and the blog <a href="http://aws.amazon.com/blogs/aws/ec2-classic-is-retiring-heres-how-to-prepare/">EC2-Classic Networking is Retiring – Here’s How to Prepare</a>.</p> </important> <note> <p>It can take some time for the status change to be completed.</p> </note> <p/>',
    ),
  ),
})

export type UpdateResolverConfigRequest = typeof UpdateResolverConfigRequestSchema.infer

export const UpdateResolverDnssecConfigResponseSchema = type({
  'ResolverDNSSECConfig?': type(ResolverDnssecConfigSchema).and(
    type('unknown').describe(
      'A complex type that contains settings for the specified DNSSEC configuration.',
    ),
  ),
})

export type UpdateResolverDnssecConfigResponse =
  typeof UpdateResolverDnssecConfigResponseSchema.infer

export const ValidationSchema = type("'ENABLE' | 'DISABLE' | 'USE_LOCAL_RESOURCE_SETTING'")

export type Validation = typeof ValidationSchema.infer

export const UpdateResolverDnssecConfigRequestSchema = type({
  ResourceId: type(ResourceIdSchema).and(
    type('unknown').describe(
      "The ID of the virtual private cloud (VPC) that you're updating the DNSSEC validation status for.",
    ),
  ),
  Validation: type(ValidationSchema).and(
    type('unknown').describe(
      'The new value that you are specifying for DNSSEC validation for the VPC. The value can be <code>ENABLE</code> or <code>DISABLE</code>. Be aware that it can take time for a validation status change to be completed.',
    ),
  ),
})

export type UpdateResolverDnssecConfigRequest = typeof UpdateResolverDnssecConfigRequestSchema.infer

export const UpdateResolverEndpointResponseSchema = type({
  'ResolverEndpoint?': type(ResolverEndpointSchema).and(
    type('unknown').describe('The response to an <code>UpdateResolverEndpoint</code> request.'),
  ),
})

export type UpdateResolverEndpointResponse = typeof UpdateResolverEndpointResponseSchema.infer

export const UpdateIpAddressSchema = type({
  IpId: type(ResourceIdSchema).and(
    type('unknown').describe(
      ' The ID of the IP address, specified by the <code>ResolverEndpointId</code>. ',
    ),
  ),
  Ipv6: type(Ipv6Schema).and(
    type('unknown').describe(' The IPv6 address that you want to use for DNS queries. '),
  ),
}).describe(
  ' Provides information about the IP address type in response to <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_route53resolver_UpdateResolverEndpoint.html">UpdateResolverEndpoint</a>. ',
)

export type UpdateIpAddress = typeof UpdateIpAddressSchema.infer

export const UpdateIpAddressesSchema = type(type(UpdateIpAddressSchema).array()).and(
  type('0 <= unknown[] <= 50'),
)

export type UpdateIpAddresses = typeof UpdateIpAddressesSchema.infer

export const UpdateResolverEndpointRequestSchema = type({
  ResolverEndpointId: type(ResourceIdSchema).and(
    type('unknown').describe('The ID of the Resolver endpoint that you want to update.'),
  ),
  'Name?': type(NameSchema).and(
    type('unknown').describe('The name of the Resolver endpoint that you want to update.'),
  ),
  'ResolverEndpointType?': type(ResolverEndpointTypeSchema).and(
    type('unknown').describe(
      ' Specifies the endpoint type for what type of IP address the endpoint uses to forward DNS queries. ',
    ),
  ),
  'UpdateIpAddresses?': type(UpdateIpAddressesSchema).and(
    type('unknown').describe(' Updates the Resolver endpoint type to IpV4, Ipv6, or dual-stack. '),
  ),
})

export type UpdateResolverEndpointRequest = typeof UpdateResolverEndpointRequestSchema.infer

export const UpdateResolverRuleResponseSchema = type({
  'ResolverRule?': type(ResolverRuleSchema).and(
    type('unknown').describe('The response to an <code>UpdateResolverRule</code> request.'),
  ),
})

export type UpdateResolverRuleResponse = typeof UpdateResolverRuleResponseSchema.infer

export const ResolverRuleConfigSchema = type({
  'Name?': type(NameSchema).and(
    type('unknown').describe(
      'The new name for the Resolver rule. The name that you specify appears in the Resolver dashboard in the Route 53 console. ',
    ),
  ),
  'TargetIps?': type(TargetListSchema).and(
    type('unknown').describe(
      'For DNS queries that originate in your VPC, the new IP addresses that you want to route outbound DNS queries to.',
    ),
  ),
  'ResolverEndpointId?': type(ResourceIdSchema).and(
    type('unknown').describe(
      'The ID of the new outbound Resolver endpoint that you want to use to route DNS queries to the IP addresses that you specify in <code>TargetIps</code>.',
    ),
  ),
}).describe(
  'In an <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_route53resolver_UpdateResolverRule.html">UpdateResolverRule</a> request, information about the changes that you want to make.',
)

export type ResolverRuleConfig = typeof ResolverRuleConfigSchema.infer

export const UpdateResolverRuleRequestSchema = type({
  ResolverRuleId: type(ResourceIdSchema).and(
    type('unknown').describe('The ID of the Resolver rule that you want to update.'),
  ),
  Config: type(ResolverRuleConfigSchema).and(
    type('unknown').describe('The new settings for the Resolver rule.'),
  ),
})

export type UpdateResolverRuleRequest = typeof UpdateResolverRuleRequestSchema.infer

export const XAmzContentSha256ParamsSchema = type('string')
export const XAmzDateParamsSchema = type('string')
export const XAmzAlgorithmParamsSchema = type('string')
export const XAmzCredentialParamsSchema = type('string')
export const XAmzSecurityTokenParamsSchema = type('string')
export const XAmzSignatureParamsSchema = type('string')
export const XAmzSignedHeadersParamsSchema = type('string')

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}

export const postXAmzTargetRoute53ResolverAssociateFirewallRuleGroupHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'Route53Resolver.AssociateFirewallRuleGroup'",
    })['~standard'],
  },
  json: { '~standard': AssociateFirewallRuleGroupRequestSchema['~standard'] },
  response: { '~standard': AssociateFirewallRuleGroupResponseSchema['~standard'] },
})

export const postXAmzTargetRoute53ResolverAssociateResolverEndpointIpAddressHandler = defineHandler(
  {
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'Route53Resolver.AssociateResolverEndpointIpAddress'",
      })['~standard'],
    },
    json: { '~standard': AssociateResolverEndpointIpAddressRequestSchema['~standard'] },
    response: { '~standard': AssociateResolverEndpointIpAddressResponseSchema['~standard'] },
  },
)

export const postXAmzTargetRoute53ResolverAssociateResolverQueryLogConfigHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'Route53Resolver.AssociateResolverQueryLogConfig'",
    })['~standard'],
  },
  json: { '~standard': AssociateResolverQueryLogConfigRequestSchema['~standard'] },
  response: { '~standard': AssociateResolverQueryLogConfigResponseSchema['~standard'] },
})

export const postXAmzTargetRoute53ResolverAssociateResolverRuleHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'Route53Resolver.AssociateResolverRule'",
    })['~standard'],
  },
  json: { '~standard': AssociateResolverRuleRequestSchema['~standard'] },
  response: { '~standard': AssociateResolverRuleResponseSchema['~standard'] },
})

export const postXAmzTargetRoute53ResolverCreateFirewallDomainListHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'Route53Resolver.CreateFirewallDomainList'",
    })['~standard'],
  },
  json: { '~standard': CreateFirewallDomainListRequestSchema['~standard'] },
  response: { '~standard': CreateFirewallDomainListResponseSchema['~standard'] },
})

export const postXAmzTargetRoute53ResolverCreateFirewallRuleHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'Route53Resolver.CreateFirewallRule'",
    })['~standard'],
  },
  json: { '~standard': CreateFirewallRuleRequestSchema['~standard'] },
  response: { '~standard': CreateFirewallRuleResponseSchema['~standard'] },
})

export const postXAmzTargetRoute53ResolverCreateFirewallRuleGroupHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'Route53Resolver.CreateFirewallRuleGroup'",
    })['~standard'],
  },
  json: { '~standard': CreateFirewallRuleGroupRequestSchema['~standard'] },
  response: { '~standard': CreateFirewallRuleGroupResponseSchema['~standard'] },
})

export const postXAmzTargetRoute53ResolverCreateResolverEndpointHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'Route53Resolver.CreateResolverEndpoint'",
    })['~standard'],
  },
  json: { '~standard': CreateResolverEndpointRequestSchema['~standard'] },
  response: { '~standard': CreateResolverEndpointResponseSchema['~standard'] },
})

export const postXAmzTargetRoute53ResolverCreateResolverQueryLogConfigHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'Route53Resolver.CreateResolverQueryLogConfig'",
    })['~standard'],
  },
  json: { '~standard': CreateResolverQueryLogConfigRequestSchema['~standard'] },
  response: { '~standard': CreateResolverQueryLogConfigResponseSchema['~standard'] },
})

export const postXAmzTargetRoute53ResolverCreateResolverRuleHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'Route53Resolver.CreateResolverRule'",
    })['~standard'],
  },
  json: { '~standard': CreateResolverRuleRequestSchema['~standard'] },
  response: { '~standard': CreateResolverRuleResponseSchema['~standard'] },
})

export const postXAmzTargetRoute53ResolverDeleteFirewallDomainListHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'Route53Resolver.DeleteFirewallDomainList'",
    })['~standard'],
  },
  json: { '~standard': DeleteFirewallDomainListRequestSchema['~standard'] },
  response: { '~standard': DeleteFirewallDomainListResponseSchema['~standard'] },
})

export const postXAmzTargetRoute53ResolverDeleteFirewallRuleHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'Route53Resolver.DeleteFirewallRule'",
    })['~standard'],
  },
  json: { '~standard': DeleteFirewallRuleRequestSchema['~standard'] },
  response: { '~standard': DeleteFirewallRuleResponseSchema['~standard'] },
})

export const postXAmzTargetRoute53ResolverDeleteFirewallRuleGroupHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'Route53Resolver.DeleteFirewallRuleGroup'",
    })['~standard'],
  },
  json: { '~standard': DeleteFirewallRuleGroupRequestSchema['~standard'] },
  response: { '~standard': DeleteFirewallRuleGroupResponseSchema['~standard'] },
})

export const postXAmzTargetRoute53ResolverDeleteResolverEndpointHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'Route53Resolver.DeleteResolverEndpoint'",
    })['~standard'],
  },
  json: { '~standard': DeleteResolverEndpointRequestSchema['~standard'] },
  response: { '~standard': DeleteResolverEndpointResponseSchema['~standard'] },
})

export const postXAmzTargetRoute53ResolverDeleteResolverQueryLogConfigHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'Route53Resolver.DeleteResolverQueryLogConfig'",
    })['~standard'],
  },
  json: { '~standard': DeleteResolverQueryLogConfigRequestSchema['~standard'] },
  response: { '~standard': DeleteResolverQueryLogConfigResponseSchema['~standard'] },
})

export const postXAmzTargetRoute53ResolverDeleteResolverRuleHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'Route53Resolver.DeleteResolverRule'",
    })['~standard'],
  },
  json: { '~standard': DeleteResolverRuleRequestSchema['~standard'] },
  response: { '~standard': DeleteResolverRuleResponseSchema['~standard'] },
})

export const postXAmzTargetRoute53ResolverDisassociateFirewallRuleGroupHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'Route53Resolver.DisassociateFirewallRuleGroup'",
    })['~standard'],
  },
  json: { '~standard': DisassociateFirewallRuleGroupRequestSchema['~standard'] },
  response: { '~standard': DisassociateFirewallRuleGroupResponseSchema['~standard'] },
})

export const postXAmzTargetRoute53ResolverDisassociateResolverEndpointIpAddressHandler =
  defineHandler({
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'Route53Resolver.DisassociateResolverEndpointIpAddress'",
      })['~standard'],
    },
    json: { '~standard': DisassociateResolverEndpointIpAddressRequestSchema['~standard'] },
    response: { '~standard': DisassociateResolverEndpointIpAddressResponseSchema['~standard'] },
  })

export const postXAmzTargetRoute53ResolverDisassociateResolverQueryLogConfigHandler = defineHandler(
  {
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'Route53Resolver.DisassociateResolverQueryLogConfig'",
      })['~standard'],
    },
    json: { '~standard': DisassociateResolverQueryLogConfigRequestSchema['~standard'] },
    response: { '~standard': DisassociateResolverQueryLogConfigResponseSchema['~standard'] },
  },
)

export const postXAmzTargetRoute53ResolverDisassociateResolverRuleHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'Route53Resolver.DisassociateResolverRule'",
    })['~standard'],
  },
  json: { '~standard': DisassociateResolverRuleRequestSchema['~standard'] },
  response: { '~standard': DisassociateResolverRuleResponseSchema['~standard'] },
})

export const postXAmzTargetRoute53ResolverGetFirewallConfigHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'Route53Resolver.GetFirewallConfig'",
    })['~standard'],
  },
  json: { '~standard': GetFirewallConfigRequestSchema['~standard'] },
  response: { '~standard': GetFirewallConfigResponseSchema['~standard'] },
})

export const postXAmzTargetRoute53ResolverGetFirewallDomainListHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'Route53Resolver.GetFirewallDomainList'",
    })['~standard'],
  },
  json: { '~standard': GetFirewallDomainListRequestSchema['~standard'] },
  response: { '~standard': GetFirewallDomainListResponseSchema['~standard'] },
})

export const postXAmzTargetRoute53ResolverGetFirewallRuleGroupHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'Route53Resolver.GetFirewallRuleGroup'",
    })['~standard'],
  },
  json: { '~standard': GetFirewallRuleGroupRequestSchema['~standard'] },
  response: { '~standard': GetFirewallRuleGroupResponseSchema['~standard'] },
})

export const postXAmzTargetRoute53ResolverGetFirewallRuleGroupAssociationHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'Route53Resolver.GetFirewallRuleGroupAssociation'",
    })['~standard'],
  },
  json: { '~standard': GetFirewallRuleGroupAssociationRequestSchema['~standard'] },
  response: { '~standard': GetFirewallRuleGroupAssociationResponseSchema['~standard'] },
})

export const postXAmzTargetRoute53ResolverGetFirewallRuleGroupPolicyHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'Route53Resolver.GetFirewallRuleGroupPolicy'",
    })['~standard'],
  },
  json: { '~standard': GetFirewallRuleGroupPolicyRequestSchema['~standard'] },
  response: { '~standard': GetFirewallRuleGroupPolicyResponseSchema['~standard'] },
})

export const postXAmzTargetRoute53ResolverGetResolverConfigHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'Route53Resolver.GetResolverConfig'",
    })['~standard'],
  },
  json: { '~standard': GetResolverConfigRequestSchema['~standard'] },
  response: { '~standard': GetResolverConfigResponseSchema['~standard'] },
})

export const postXAmzTargetRoute53ResolverGetResolverDnssecConfigHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'Route53Resolver.GetResolverDnssecConfig'",
    })['~standard'],
  },
  json: { '~standard': GetResolverDnssecConfigRequestSchema['~standard'] },
  response: { '~standard': GetResolverDnssecConfigResponseSchema['~standard'] },
})

export const postXAmzTargetRoute53ResolverGetResolverEndpointHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'Route53Resolver.GetResolverEndpoint'",
    })['~standard'],
  },
  json: { '~standard': GetResolverEndpointRequestSchema['~standard'] },
  response: { '~standard': GetResolverEndpointResponseSchema['~standard'] },
})

export const postXAmzTargetRoute53ResolverGetResolverQueryLogConfigHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'Route53Resolver.GetResolverQueryLogConfig'",
    })['~standard'],
  },
  json: { '~standard': GetResolverQueryLogConfigRequestSchema['~standard'] },
  response: { '~standard': GetResolverQueryLogConfigResponseSchema['~standard'] },
})

export const postXAmzTargetRoute53ResolverGetResolverQueryLogConfigAssociationHandler =
  defineHandler({
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'Route53Resolver.GetResolverQueryLogConfigAssociation'",
      })['~standard'],
    },
    json: { '~standard': GetResolverQueryLogConfigAssociationRequestSchema['~standard'] },
    response: { '~standard': GetResolverQueryLogConfigAssociationResponseSchema['~standard'] },
  })

export const postXAmzTargetRoute53ResolverGetResolverQueryLogConfigPolicyHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'Route53Resolver.GetResolverQueryLogConfigPolicy'",
    })['~standard'],
  },
  json: { '~standard': GetResolverQueryLogConfigPolicyRequestSchema['~standard'] },
  response: { '~standard': GetResolverQueryLogConfigPolicyResponseSchema['~standard'] },
})

export const postXAmzTargetRoute53ResolverGetResolverRuleHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'Route53Resolver.GetResolverRule'",
    })['~standard'],
  },
  json: { '~standard': GetResolverRuleRequestSchema['~standard'] },
  response: { '~standard': GetResolverRuleResponseSchema['~standard'] },
})

export const postXAmzTargetRoute53ResolverGetResolverRuleAssociationHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'Route53Resolver.GetResolverRuleAssociation'",
    })['~standard'],
  },
  json: { '~standard': GetResolverRuleAssociationRequestSchema['~standard'] },
  response: { '~standard': GetResolverRuleAssociationResponseSchema['~standard'] },
})

export const postXAmzTargetRoute53ResolverGetResolverRulePolicyHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'Route53Resolver.GetResolverRulePolicy'",
    })['~standard'],
  },
  json: { '~standard': GetResolverRulePolicyRequestSchema['~standard'] },
  response: { '~standard': GetResolverRulePolicyResponseSchema['~standard'] },
})

export const postXAmzTargetRoute53ResolverImportFirewallDomainsHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'Route53Resolver.ImportFirewallDomains'",
    })['~standard'],
  },
  json: { '~standard': ImportFirewallDomainsRequestSchema['~standard'] },
  response: { '~standard': ImportFirewallDomainsResponseSchema['~standard'] },
})

export const postXAmzTargetRoute53ResolverListFirewallConfigsHandler = defineHandler({
  query: { '~standard': type({ 'MaxResults?': 'string', 'NextToken?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'Route53Resolver.ListFirewallConfigs'",
    })['~standard'],
  },
  json: { '~standard': ListFirewallConfigsRequestSchema['~standard'] },
  response: { '~standard': ListFirewallConfigsResponseSchema['~standard'] },
})

export const postXAmzTargetRoute53ResolverListFirewallDomainListsHandler = defineHandler({
  query: { '~standard': type({ 'MaxResults?': 'string', 'NextToken?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'Route53Resolver.ListFirewallDomainLists'",
    })['~standard'],
  },
  json: { '~standard': ListFirewallDomainListsRequestSchema['~standard'] },
  response: { '~standard': ListFirewallDomainListsResponseSchema['~standard'] },
})

export const postXAmzTargetRoute53ResolverListFirewallDomainsHandler = defineHandler({
  query: { '~standard': type({ 'MaxResults?': 'string', 'NextToken?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'Route53Resolver.ListFirewallDomains'",
    })['~standard'],
  },
  json: { '~standard': ListFirewallDomainsRequestSchema['~standard'] },
  response: { '~standard': ListFirewallDomainsResponseSchema['~standard'] },
})

export const postXAmzTargetRoute53ResolverListFirewallRuleGroupAssociationsHandler = defineHandler({
  query: { '~standard': type({ 'MaxResults?': 'string', 'NextToken?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'Route53Resolver.ListFirewallRuleGroupAssociations'",
    })['~standard'],
  },
  json: { '~standard': ListFirewallRuleGroupAssociationsRequestSchema['~standard'] },
  response: { '~standard': ListFirewallRuleGroupAssociationsResponseSchema['~standard'] },
})

export const postXAmzTargetRoute53ResolverListFirewallRuleGroupsHandler = defineHandler({
  query: { '~standard': type({ 'MaxResults?': 'string', 'NextToken?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'Route53Resolver.ListFirewallRuleGroups'",
    })['~standard'],
  },
  json: { '~standard': ListFirewallRuleGroupsRequestSchema['~standard'] },
  response: { '~standard': ListFirewallRuleGroupsResponseSchema['~standard'] },
})

export const postXAmzTargetRoute53ResolverListFirewallRulesHandler = defineHandler({
  query: { '~standard': type({ 'MaxResults?': 'string', 'NextToken?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'Route53Resolver.ListFirewallRules'",
    })['~standard'],
  },
  json: { '~standard': ListFirewallRulesRequestSchema['~standard'] },
  response: { '~standard': ListFirewallRulesResponseSchema['~standard'] },
})

export const postXAmzTargetRoute53ResolverListResolverConfigsHandler = defineHandler({
  query: { '~standard': type({ 'MaxResults?': 'string', 'NextToken?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'Route53Resolver.ListResolverConfigs'",
    })['~standard'],
  },
  json: { '~standard': ListResolverConfigsRequestSchema['~standard'] },
  response: { '~standard': ListResolverConfigsResponseSchema['~standard'] },
})

export const postXAmzTargetRoute53ResolverListResolverDnssecConfigsHandler = defineHandler({
  query: { '~standard': type({ 'MaxResults?': 'string', 'NextToken?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'Route53Resolver.ListResolverDnssecConfigs'",
    })['~standard'],
  },
  json: { '~standard': ListResolverDnssecConfigsRequestSchema['~standard'] },
  response: { '~standard': ListResolverDnssecConfigsResponseSchema['~standard'] },
})

export const postXAmzTargetRoute53ResolverListResolverEndpointIpAddressesHandler = defineHandler({
  query: { '~standard': type({ 'MaxResults?': 'string', 'NextToken?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'Route53Resolver.ListResolverEndpointIpAddresses'",
    })['~standard'],
  },
  json: { '~standard': ListResolverEndpointIpAddressesRequestSchema['~standard'] },
  response: { '~standard': ListResolverEndpointIpAddressesResponseSchema['~standard'] },
})

export const postXAmzTargetRoute53ResolverListResolverEndpointsHandler = defineHandler({
  query: { '~standard': type({ 'MaxResults?': 'string', 'NextToken?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'Route53Resolver.ListResolverEndpoints'",
    })['~standard'],
  },
  json: { '~standard': ListResolverEndpointsRequestSchema['~standard'] },
  response: { '~standard': ListResolverEndpointsResponseSchema['~standard'] },
})

export const postXAmzTargetRoute53ResolverListResolverQueryLogConfigAssociationsHandler =
  defineHandler({
    query: { '~standard': type({ 'MaxResults?': 'string', 'NextToken?': 'string' })['~standard'] },
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'Route53Resolver.ListResolverQueryLogConfigAssociations'",
      })['~standard'],
    },
    json: { '~standard': ListResolverQueryLogConfigAssociationsRequestSchema['~standard'] },
    response: { '~standard': ListResolverQueryLogConfigAssociationsResponseSchema['~standard'] },
  })

export const postXAmzTargetRoute53ResolverListResolverQueryLogConfigsHandler = defineHandler({
  query: { '~standard': type({ 'MaxResults?': 'string', 'NextToken?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'Route53Resolver.ListResolverQueryLogConfigs'",
    })['~standard'],
  },
  json: { '~standard': ListResolverQueryLogConfigsRequestSchema['~standard'] },
  response: { '~standard': ListResolverQueryLogConfigsResponseSchema['~standard'] },
})

export const postXAmzTargetRoute53ResolverListResolverRuleAssociationsHandler = defineHandler({
  query: { '~standard': type({ 'MaxResults?': 'string', 'NextToken?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'Route53Resolver.ListResolverRuleAssociations'",
    })['~standard'],
  },
  json: { '~standard': ListResolverRuleAssociationsRequestSchema['~standard'] },
  response: { '~standard': ListResolverRuleAssociationsResponseSchema['~standard'] },
})

export const postXAmzTargetRoute53ResolverListResolverRulesHandler = defineHandler({
  query: { '~standard': type({ 'MaxResults?': 'string', 'NextToken?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'Route53Resolver.ListResolverRules'",
    })['~standard'],
  },
  json: { '~standard': ListResolverRulesRequestSchema['~standard'] },
  response: { '~standard': ListResolverRulesResponseSchema['~standard'] },
})

export const postXAmzTargetRoute53ResolverListTagsForResourceHandler = defineHandler({
  query: { '~standard': type({ 'MaxResults?': 'string', 'NextToken?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'Route53Resolver.ListTagsForResource'",
    })['~standard'],
  },
  json: { '~standard': ListTagsForResourceRequestSchema['~standard'] },
  response: { '~standard': ListTagsForResourceResponseSchema['~standard'] },
})

export const postXAmzTargetRoute53ResolverPutFirewallRuleGroupPolicyHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'Route53Resolver.PutFirewallRuleGroupPolicy'",
    })['~standard'],
  },
  json: { '~standard': PutFirewallRuleGroupPolicyRequestSchema['~standard'] },
  response: { '~standard': PutFirewallRuleGroupPolicyResponseSchema['~standard'] },
})

export const postXAmzTargetRoute53ResolverPutResolverQueryLogConfigPolicyHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'Route53Resolver.PutResolverQueryLogConfigPolicy'",
    })['~standard'],
  },
  json: { '~standard': PutResolverQueryLogConfigPolicyRequestSchema['~standard'] },
  response: { '~standard': PutResolverQueryLogConfigPolicyResponseSchema['~standard'] },
})

export const postXAmzTargetRoute53ResolverPutResolverRulePolicyHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'Route53Resolver.PutResolverRulePolicy'",
    })['~standard'],
  },
  json: { '~standard': PutResolverRulePolicyRequestSchema['~standard'] },
  response: { '~standard': PutResolverRulePolicyResponseSchema['~standard'] },
})

export const postXAmzTargetRoute53ResolverTagResourceHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'Route53Resolver.TagResource'",
    })['~standard'],
  },
  json: { '~standard': TagResourceRequestSchema['~standard'] },
  response: { '~standard': TagResourceResponseSchema['~standard'] },
})

export const postXAmzTargetRoute53ResolverUntagResourceHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'Route53Resolver.UntagResource'",
    })['~standard'],
  },
  json: { '~standard': UntagResourceRequestSchema['~standard'] },
  response: { '~standard': UntagResourceResponseSchema['~standard'] },
})

export const postXAmzTargetRoute53ResolverUpdateFirewallConfigHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'Route53Resolver.UpdateFirewallConfig'",
    })['~standard'],
  },
  json: { '~standard': UpdateFirewallConfigRequestSchema['~standard'] },
  response: { '~standard': UpdateFirewallConfigResponseSchema['~standard'] },
})

export const postXAmzTargetRoute53ResolverUpdateFirewallDomainsHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'Route53Resolver.UpdateFirewallDomains'",
    })['~standard'],
  },
  json: { '~standard': UpdateFirewallDomainsRequestSchema['~standard'] },
  response: { '~standard': UpdateFirewallDomainsResponseSchema['~standard'] },
})

export const postXAmzTargetRoute53ResolverUpdateFirewallRuleHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'Route53Resolver.UpdateFirewallRule'",
    })['~standard'],
  },
  json: { '~standard': UpdateFirewallRuleRequestSchema['~standard'] },
  response: { '~standard': UpdateFirewallRuleResponseSchema['~standard'] },
})

export const postXAmzTargetRoute53ResolverUpdateFirewallRuleGroupAssociationHandler = defineHandler(
  {
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'Route53Resolver.UpdateFirewallRuleGroupAssociation'",
      })['~standard'],
    },
    json: { '~standard': UpdateFirewallRuleGroupAssociationRequestSchema['~standard'] },
    response: { '~standard': UpdateFirewallRuleGroupAssociationResponseSchema['~standard'] },
  },
)

export const postXAmzTargetRoute53ResolverUpdateResolverConfigHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'Route53Resolver.UpdateResolverConfig'",
    })['~standard'],
  },
  json: { '~standard': UpdateResolverConfigRequestSchema['~standard'] },
  response: { '~standard': UpdateResolverConfigResponseSchema['~standard'] },
})

export const postXAmzTargetRoute53ResolverUpdateResolverDnssecConfigHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'Route53Resolver.UpdateResolverDnssecConfig'",
    })['~standard'],
  },
  json: { '~standard': UpdateResolverDnssecConfigRequestSchema['~standard'] },
  response: { '~standard': UpdateResolverDnssecConfigResponseSchema['~standard'] },
})

export const postXAmzTargetRoute53ResolverUpdateResolverEndpointHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'Route53Resolver.UpdateResolverEndpoint'",
    })['~standard'],
  },
  json: { '~standard': UpdateResolverEndpointRequestSchema['~standard'] },
  response: { '~standard': UpdateResolverEndpointResponseSchema['~standard'] },
})

export const postXAmzTargetRoute53ResolverUpdateResolverRuleHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'Route53Resolver.UpdateResolverRule'",
    })['~standard'],
  },
  json: { '~standard': UpdateResolverRuleRequestSchema['~standard'] },
  response: { '~standard': UpdateResolverRuleResponseSchema['~standard'] },
})
