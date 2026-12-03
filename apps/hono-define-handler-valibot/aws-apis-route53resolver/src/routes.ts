import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const ResourceIdSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64))

export type ResourceId = v.InferOutput<typeof ResourceIdSchema>

export const ArnSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255))

export type Arn = v.InferOutput<typeof ArnSchema>

export const NameSchema = v.pipe(
  v.string(),
  v.regex(/(?!^[0-9]+$)([a-zA-Z0-9\-_' ']+)/),
  v.maxCodePoints(64),
)

export type Name = v.InferOutput<typeof NameSchema>

export const PrioritySchema = v.pipe(v.number(), v.integer())

export type Priority = v.InferOutput<typeof PrioritySchema>

export const MutationProtectionStatusSchema = v.picklist(['ENABLED', 'DISABLED'])

export type MutationProtectionStatus = v.InferOutput<typeof MutationProtectionStatusSchema>

export const ServicePrincipleSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(512))

export type ServicePrinciple = v.InferOutput<typeof ServicePrincipleSchema>

export const FirewallRuleGroupAssociationStatusSchema = v.picklist([
  'COMPLETE',
  'DELETING',
  'UPDATING',
])

export type FirewallRuleGroupAssociationStatus = v.InferOutput<
  typeof FirewallRuleGroupAssociationStatusSchema
>

export const StatusMessageSchema = v.pipe(v.string(), v.maxCodePoints(255))

export type StatusMessage = v.InferOutput<typeof StatusMessageSchema>

export const CreatorRequestIdSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255))

export type CreatorRequestId = v.InferOutput<typeof CreatorRequestIdSchema>

export const Rfc3339TimeStringSchema = v.pipe(v.string(), v.minCodePoints(20), v.maxCodePoints(40))

export type Rfc3339TimeString = v.InferOutput<typeof Rfc3339TimeStringSchema>

export const FirewallRuleGroupAssociationSchema = v.pipe(
  v.partial(
    v.object({
      Id: v.intersect([
        ResourceIdSchema,
        v.pipe(v.any(), v.description('The identifier for the association.')),
      ]),
      Arn: v.intersect([
        ArnSchema,
        v.pipe(
          v.any(),
          v.description('The Amazon Resource Name (ARN) of the firewall rule group association.'),
        ),
      ]),
      FirewallRuleGroupId: v.intersect([
        ResourceIdSchema,
        v.pipe(v.any(), v.description('The unique identifier of the firewall rule group. ')),
      ]),
      VpcId: v.intersect([
        ResourceIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'The unique identifier of the VPC that is associated with the rule group. ',
          ),
        ),
      ]),
      Name: v.intersect([
        NameSchema,
        v.pipe(v.any(), v.description('The name of the association.')),
      ]),
      Priority: v.intersect([
        PrioritySchema,
        v.pipe(
          v.any(),
          v.description(
            'The setting that determines the processing order of the rule group among the rule groups that are associated with a single VPC. DNS Firewall filters VPC traffic starting from rule group with the lowest numeric priority setting. ',
          ),
        ),
      ]),
      MutationProtection: v.intersect([
        MutationProtectionStatusSchema,
        v.pipe(
          v.any(),
          v.description(
            'If enabled, this setting disallows modification or removal of the association, to help prevent against accidentally altering DNS firewall protections. ',
          ),
        ),
      ]),
      ManagedOwnerName: v.intersect([
        ServicePrincipleSchema,
        v.pipe(
          v.any(),
          v.description(
            'The owner of the association, used only for associations that are not managed by you. If you use Firewall Manager to manage your DNS Firewalls, then this reports Firewall Manager as the managed owner.',
          ),
        ),
      ]),
      Status: v.intersect([
        FirewallRuleGroupAssociationStatusSchema,
        v.pipe(v.any(), v.description('The current status of the association.')),
      ]),
      StatusMessage: v.intersect([
        StatusMessageSchema,
        v.pipe(
          v.any(),
          v.description('Additional information about the status of the response, if available.'),
        ),
      ]),
      CreatorRequestId: v.intersect([
        CreatorRequestIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'A unique string defined by you to identify the request. This allows you to retry failed requests without the risk of running the operation twice. This can be any unique string, for example, a timestamp. ',
          ),
        ),
      ]),
      CreationTime: v.intersect([
        Rfc3339TimeStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The date and time that the association was created, in Unix time format and Coordinated Universal Time (UTC). ',
          ),
        ),
      ]),
      ModificationTime: v.intersect([
        Rfc3339TimeStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The date and time that the association was last modified, in Unix time format and Coordinated Universal Time (UTC).',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'An association between a firewall rule group and a VPC, which enables DNS filtering for the VPC. ',
  ),
)

export type FirewallRuleGroupAssociation = v.InferOutput<typeof FirewallRuleGroupAssociationSchema>

export const AssociateFirewallRuleGroupResponseSchema = v.partial(
  v.object({
    FirewallRuleGroupAssociation: v.intersect([
      FirewallRuleGroupAssociationSchema,
      v.pipe(
        v.any(),
        v.description(
          'The association that you just created. The association has an ID that you can use to identify it in other requests, like update and delete.',
        ),
      ),
    ]),
  }),
)

export type AssociateFirewallRuleGroupResponse = v.InferOutput<
  typeof AssociateFirewallRuleGroupResponseSchema
>

export const TagKeySchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128))

export type TagKey = v.InferOutput<typeof TagKeySchema>

export const TagValueSchema = v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(256))

export type TagValue = v.InferOutput<typeof TagValueSchema>

export const TagSchema = v.pipe(
  v.object({
    Key: v.intersect([
      TagKeySchema,
      v.pipe(
        v.any(),
        v.description(
          'The name for the tag. For example, if you want to associate Resolver resources with the account IDs of your customers for billing purposes, the value of <code>Key</code> might be <code>account-id</code>.',
        ),
      ),
    ]),
    Value: v.intersect([
      TagValueSchema,
      v.pipe(
        v.any(),
        v.description(
          "The value for the tag. For example, if <code>Key</code> is <code>account-id</code>, then <code>Value</code> might be the ID of the customer account that you're creating the resource for.",
        ),
      ),
    ]),
  }),
  v.description(
    'One tag that you want to add to the specified resource. A tag consists of a <code>Key</code> (a name for the tag) and a <code>Value</code>.',
  ),
)

export type Tag = v.InferOutput<typeof TagSchema>

export const TagListSchema = v.pipe(v.array(TagSchema), v.maxLength(200))

export type TagList = v.InferOutput<typeof TagListSchema>

export const AssociateFirewallRuleGroupRequestSchema = v.object({
  CreatorRequestId: v.intersect([
    CreatorRequestIdSchema,
    v.pipe(
      v.any(),
      v.description(
        'A unique string that identifies the request and that allows failed requests to be retried without the risk of running the operation twice. <code>CreatorRequestId</code> can be any unique string, for example, a date/time stamp. ',
      ),
    ),
  ]),
  FirewallRuleGroupId: v.intersect([
    ResourceIdSchema,
    v.pipe(v.any(), v.description('The unique identifier of the firewall rule group. ')),
  ]),
  VpcId: v.intersect([
    ResourceIdSchema,
    v.pipe(
      v.any(),
      v.description(
        'The unique identifier of the VPC that you want to associate with the rule group. ',
      ),
    ),
  ]),
  Priority: v.intersect([
    PrioritySchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The setting that determines the processing order of the rule group among the rule groups that you associate with the specified VPC. DNS Firewall filters VPC traffic starting from the rule group with the lowest numeric priority setting. </p> <p>You must specify a unique priority for each rule group that you associate with a single VPC. To make it easier to insert rule groups later, leave space between the numbers, for example, use 101, 200, and so on. You can change the priority setting for a rule group association after you create it.</p> <p>The allowed values for <code>Priority</code> are between 100 and 9900.</p>',
      ),
    ),
  ]),
  Name: v.intersect([
    NameSchema,
    v.pipe(
      v.any(),
      v.description('A name that lets you identify the association, to manage and use it.'),
    ),
  ]),
  MutationProtection: v.optional(
    v.intersect([
      MutationProtectionStatusSchema,
      v.pipe(
        v.any(),
        v.description(
          'If enabled, this setting disallows modification or removal of the association, to help prevent against accidentally altering DNS firewall protections. When you create the association, the default setting is <code>DISABLED</code>. ',
        ),
      ),
    ]),
  ),
  Tags: v.optional(
    v.intersect([
      TagListSchema,
      v.pipe(
        v.any(),
        v.description(
          'A list of the tag keys and values that you want to associate with the rule group association. ',
        ),
      ),
    ]),
  ),
})

export type AssociateFirewallRuleGroupRequest = v.InferOutput<
  typeof AssociateFirewallRuleGroupRequestSchema
>

export const ResourceNotFoundExceptionSchema = v.any()

export type ResourceNotFoundException = v.InferOutput<typeof ResourceNotFoundExceptionSchema>

export const ValidationExceptionSchema = v.any()

export type ValidationException = v.InferOutput<typeof ValidationExceptionSchema>

export const LimitExceededExceptionSchema = v.any()

export type LimitExceededException = v.InferOutput<typeof LimitExceededExceptionSchema>

export const ConflictExceptionSchema = v.any()

export type ConflictException = v.InferOutput<typeof ConflictExceptionSchema>

export const AccessDeniedExceptionSchema = v.any()

export type AccessDeniedException = v.InferOutput<typeof AccessDeniedExceptionSchema>

export const InternalServiceErrorExceptionSchema = v.any()

export type InternalServiceErrorException = v.InferOutput<
  typeof InternalServiceErrorExceptionSchema
>

export const ThrottlingExceptionSchema = v.any()

export type ThrottlingException = v.InferOutput<typeof ThrottlingExceptionSchema>

export const SecurityGroupIdsSchema = v.array(ResourceIdSchema)

export type SecurityGroupIds = v.InferOutput<typeof SecurityGroupIdsSchema>

export const ResolverEndpointDirectionSchema = v.picklist(['INBOUND', 'OUTBOUND'])

export type ResolverEndpointDirection = v.InferOutput<typeof ResolverEndpointDirectionSchema>

export const IpAddressCountSchema = v.pipe(v.number(), v.integer())

export type IpAddressCount = v.InferOutput<typeof IpAddressCountSchema>

export const ResolverEndpointStatusSchema = v.picklist([
  'CREATING',
  'OPERATIONAL',
  'UPDATING',
  'AUTO_RECOVERING',
  'ACTION_NEEDED',
  'DELETING',
])

export type ResolverEndpointStatus = v.InferOutput<typeof ResolverEndpointStatusSchema>

export const ResolverEndpointTypeSchema = v.picklist(['IPV6', 'IPV4', 'DUALSTACK'])

export type ResolverEndpointType = v.InferOutput<typeof ResolverEndpointTypeSchema>

export const ResolverEndpointSchema = v.pipe(
  v.partial(
    v.object({
      Id: v.intersect([
        ResourceIdSchema,
        v.pipe(v.any(), v.description('The ID of the Resolver endpoint.')),
      ]),
      CreatorRequestId: v.intersect([
        CreatorRequestIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'A unique string that identifies the request that created the Resolver endpoint. The <code>CreatorRequestId</code> allows failed requests to be retried without the risk of running the operation twice.',
          ),
        ),
      ]),
      Arn: v.intersect([
        ArnSchema,
        v.pipe(v.any(), v.description('The ARN (Amazon Resource Name) for the Resolver endpoint.')),
      ]),
      Name: v.intersect([
        NameSchema,
        v.pipe(
          v.any(),
          v.description(
            'The name that you assigned to the Resolver endpoint when you submitted a <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_route53resolver_CreateResolverEndpoint.html">CreateResolverEndpoint</a> request.',
          ),
        ),
      ]),
      SecurityGroupIds: v.intersect([
        SecurityGroupIdsSchema,
        v.pipe(
          v.any(),
          v.description(
            "The ID of one or more security groups that control access to this VPC. The security group must include one or more inbound rules (for inbound endpoints) or outbound rules (for outbound endpoints). Inbound and outbound rules must allow TCP and UDP access. For inbound access, open port 53. For outbound access, open the port that you're using for DNS queries on your network.",
          ),
        ),
      ]),
      Direction: v.intersect([
        ResolverEndpointDirectionSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Indicates whether the Resolver endpoint allows inbound or outbound DNS queries:</p> <ul> <li> <p> <code>INBOUND</code>: allows DNS queries to your VPC from your network</p> </li> <li> <p> <code>OUTBOUND</code>: allows DNS queries from your VPC to your network</p> </li> </ul>',
          ),
        ),
      ]),
      IpAddressCount: v.intersect([
        IpAddressCountSchema,
        v.pipe(
          v.any(),
          v.description(
            'The number of IP addresses that the Resolver endpoint can use for DNS queries.',
          ),
        ),
      ]),
      HostVPCId: v.intersect([
        ResourceIdSchema,
        v.pipe(
          v.any(),
          v.description('The ID of the VPC that you want to create the Resolver endpoint in.'),
        ),
      ]),
      Status: v.intersect([
        ResolverEndpointStatusSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>A code that specifies the current status of the Resolver endpoint. Valid values include the following:</p> <ul> <li> <p> <code>CREATING</code>: Resolver is creating and configuring one or more Amazon VPC network interfaces for this endpoint.</p> </li> <li> <p> <code>OPERATIONAL</code>: The Amazon VPC network interfaces for this endpoint are correctly configured and able to pass inbound or outbound DNS queries between your network and Resolver.</p> </li> <li> <p> <code>UPDATING</code>: Resolver is associating or disassociating one or more network interfaces with this endpoint.</p> </li> <li> <p> <code>AUTO_RECOVERING</code>: Resolver is trying to recover one or more of the network interfaces that are associated with this endpoint. During the recovery process, the endpoint functions with limited capacity because of the limit on the number of DNS queries per IP address (per network interface). For the current limit, see <a href=\"https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/DNSLimitations.html#limits-api-entities-resolver\">Limits on Route 53 Resolver</a>.</p> </li> <li> <p> <code>ACTION_NEEDED</code>: This endpoint is unhealthy, and Resolver can't automatically recover it. To resolve the problem, we recommend that you check each IP address that you associated with the endpoint. For each IP address that isn't available, add another IP address and then delete the IP address that isn't available. (An endpoint must always include at least two IP addresses.) A status of <code>ACTION_NEEDED</code> can have a variety of causes. Here are two common causes:</p> <ul> <li> <p>One or more of the network interfaces that are associated with the endpoint were deleted using Amazon VPC.</p> </li> <li> <p>The network interface couldn't be created for some reason that's outside the control of Resolver.</p> </li> </ul> </li> <li> <p> <code>DELETING</code>: Resolver is deleting this endpoint and the associated network interfaces.</p> </li> </ul>",
          ),
        ),
      ]),
      StatusMessage: v.intersect([
        StatusMessageSchema,
        v.pipe(
          v.any(),
          v.description('A detailed description of the status of the Resolver endpoint.'),
        ),
      ]),
      CreationTime: v.intersect([
        Rfc3339TimeStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The date and time that the endpoint was created, in Unix time format and Coordinated Universal Time (UTC).',
          ),
        ),
      ]),
      ModificationTime: v.intersect([
        Rfc3339TimeStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The date and time that the endpoint was last modified, in Unix time format and Coordinated Universal Time (UTC).',
          ),
        ),
      ]),
      ResolverEndpointType: v.intersect([
        ResolverEndpointTypeSchema,
        v.pipe(v.any(), v.description(' The Resolver endpoint IP address type. ')),
      ]),
    }),
  ),
  v.description(
    'In the response to a <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_route53resolver_CreateResolverEndpoint.html">CreateResolverEndpoint</a>, <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_route53resolver_DeleteResolverEndpoint.html">DeleteResolverEndpoint</a>, <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_route53resolver_GetResolverEndpoint.html">GetResolverEndpoint</a>, Updates the name, or ResolverEndpointType for an endpoint, or <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_route53resolver_UpdateResolverEndpoint.html">UpdateResolverEndpoint</a> request, a complex type that contains settings for an existing inbound or outbound Resolver endpoint.',
  ),
)

export type ResolverEndpoint = v.InferOutput<typeof ResolverEndpointSchema>

export const AssociateResolverEndpointIpAddressResponseSchema = v.partial(
  v.object({
    ResolverEndpoint: v.intersect([
      ResolverEndpointSchema,
      v.pipe(
        v.any(),
        v.description(
          'The response to an <code>AssociateResolverEndpointIpAddress</code> request.',
        ),
      ),
    ]),
  }),
)

export type AssociateResolverEndpointIpAddressResponse = v.InferOutput<
  typeof AssociateResolverEndpointIpAddressResponseSchema
>

export const SubnetIdSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(32))

export type SubnetId = v.InferOutput<typeof SubnetIdSchema>

export const IpSchema = v.pipe(v.string(), v.minCodePoints(7), v.maxCodePoints(36))

export type Ip = v.InferOutput<typeof IpSchema>

export const Ipv6Schema = v.pipe(v.string(), v.minCodePoints(7), v.maxCodePoints(39))

export type Ipv6 = v.InferOutput<typeof Ipv6Schema>

export const IpAddressUpdateSchema = v.pipe(
  v.partial(
    v.object({
      IpId: v.intersect([
        ResourceIdSchema,
        v.pipe(
          v.any(),
          v.description(
            ' <i>Only when removing an IP address from a Resolver endpoint</i>: The ID of the IP address that you want to remove. To get this ID, use <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_route53resolver_GetResolverEndpoint.html">GetResolverEndpoint</a>.',
          ),
        ),
      ]),
      SubnetId: v.intersect([
        SubnetIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'The ID of the subnet that includes the IP address that you want to update. To get this ID, use <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_route53resolver_GetResolverEndpoint.html">GetResolverEndpoint</a>.',
          ),
        ),
      ]),
      Ip: v.intersect([IpSchema, v.pipe(v.any(), v.description('The new IPv4 address.'))]),
      Ipv6: v.intersect([Ipv6Schema, v.pipe(v.any(), v.description(' The new IPv6 address. '))]),
    }),
  ),
  v.description(
    'In an <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_route53resolver_UpdateResolverEndpoint.html">UpdateResolverEndpoint</a> request, information about an IP address to update.',
  ),
)

export type IpAddressUpdate = v.InferOutput<typeof IpAddressUpdateSchema>

export const AssociateResolverEndpointIpAddressRequestSchema = v.object({
  ResolverEndpointId: v.intersect([
    ResourceIdSchema,
    v.pipe(
      v.any(),
      v.description(
        'The ID of the Resolver endpoint that you want to associate IP addresses with.',
      ),
    ),
  ]),
  IpAddress: v.intersect([
    IpAddressUpdateSchema,
    v.pipe(
      v.any(),
      v.description(
        'Either the IPv4 address that you want to add to a Resolver endpoint or a subnet ID. If you specify a subnet ID, Resolver chooses an IP address for you from the available IPs in the specified subnet.',
      ),
    ),
  ]),
})

export type AssociateResolverEndpointIpAddressRequest = v.InferOutput<
  typeof AssociateResolverEndpointIpAddressRequestSchema
>

export const InvalidParameterExceptionSchema = v.any()

export type InvalidParameterException = v.InferOutput<typeof InvalidParameterExceptionSchema>

export const InvalidRequestExceptionSchema = v.any()

export type InvalidRequestException = v.InferOutput<typeof InvalidRequestExceptionSchema>

export const ResourceExistsExceptionSchema = v.any()

export type ResourceExistsException = v.InferOutput<typeof ResourceExistsExceptionSchema>

export const ResolverQueryLogConfigAssociationStatusSchema = v.picklist([
  'CREATING',
  'ACTIVE',
  'ACTION_NEEDED',
  'DELETING',
  'FAILED',
])

export type ResolverQueryLogConfigAssociationStatus = v.InferOutput<
  typeof ResolverQueryLogConfigAssociationStatusSchema
>

export const ResolverQueryLogConfigAssociationErrorSchema = v.picklist([
  'NONE',
  'DESTINATION_NOT_FOUND',
  'ACCESS_DENIED',
  'INTERNAL_SERVICE_ERROR',
])

export type ResolverQueryLogConfigAssociationError = v.InferOutput<
  typeof ResolverQueryLogConfigAssociationErrorSchema
>

export const ResolverQueryLogConfigAssociationErrorMessageSchema = v.string()

export type ResolverQueryLogConfigAssociationErrorMessage = v.InferOutput<
  typeof ResolverQueryLogConfigAssociationErrorMessageSchema
>

export const ResolverQueryLogConfigAssociationSchema = v.pipe(
  v.partial(
    v.object({
      Id: v.intersect([
        ResourceIdSchema,
        v.pipe(v.any(), v.description('The ID of the query logging association.')),
      ]),
      ResolverQueryLogConfigId: v.intersect([
        ResourceIdSchema,
        v.pipe(
          v.any(),
          v.description('The ID of the query logging configuration that a VPC is associated with.'),
        ),
      ]),
      ResourceId: v.intersect([
        ResourceIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'The ID of the Amazon VPC that is associated with the query logging configuration.',
          ),
        ),
      ]),
      Status: v.intersect([
        ResolverQueryLogConfigAssociationStatusSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The status of the specified query logging association. Valid values include the following:</p> <ul> <li> <p> <code>CREATING</code>: Resolver is creating an association between an Amazon VPC and a query logging configuration.</p> </li> <li> <p> <code>CREATED</code>: The association between an Amazon VPC and a query logging configuration was successfully created. Resolver is logging queries that originate in the specified VPC.</p> </li> <li> <p> <code>DELETING</code>: Resolver is deleting this query logging association.</p> </li> <li> <p> <code>FAILED</code>: Resolver either couldn't create or couldn't delete the query logging association.</p> </li> </ul>",
          ),
        ),
      ]),
      Error: v.intersect([
        ResolverQueryLogConfigAssociationErrorSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>If the value of <code>Status</code> is <code>FAILED</code>, the value of <code>Error</code> indicates the cause:</p> <ul> <li> <p> <code>DESTINATION_NOT_FOUND</code>: The specified destination (for example, an Amazon S3 bucket) was deleted.</p> </li> <li> <p> <code>ACCESS_DENIED</code>: Permissions don't allow sending logs to the destination.</p> </li> </ul> <p>If the value of <code>Status</code> is a value other than <code>FAILED</code>, <code>Error</code> is null. </p>",
          ),
        ),
      ]),
      ErrorMessage: v.intersect([
        ResolverQueryLogConfigAssociationErrorMessageSchema,
        v.pipe(
          v.any(),
          v.description(
            'Contains additional information about the error. If the value or <code>Error</code> is null, the value of <code>ErrorMessage</code> also is null.',
          ),
        ),
      ]),
      CreationTime: v.intersect([
        Rfc3339TimeStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The date and time that the VPC was associated with the query logging configuration, in Unix time format and Coordinated Universal Time (UTC).',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'In the response to an <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_route53resolver_AssociateResolverQueryLogConfig.html">AssociateResolverQueryLogConfig</a>, <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_route53resolver_DisassociateResolverQueryLogConfig.html">DisassociateResolverQueryLogConfig</a>, <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_route53resolver_GetResolverQueryLogConfigAssociation.html">GetResolverQueryLogConfigAssociation</a>, or <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_route53resolver_ListResolverQueryLogConfigAssociations.html">ListResolverQueryLogConfigAssociations</a>, request, a complex type that contains settings for a specified association between an Amazon VPC and a query logging configuration.',
  ),
)

export type ResolverQueryLogConfigAssociation = v.InferOutput<
  typeof ResolverQueryLogConfigAssociationSchema
>

export const AssociateResolverQueryLogConfigResponseSchema = v.partial(
  v.object({
    ResolverQueryLogConfigAssociation: v.intersect([
      ResolverQueryLogConfigAssociationSchema,
      v.pipe(
        v.any(),
        v.description(
          'A complex type that contains settings for a specified association between an Amazon VPC and a query logging configuration.',
        ),
      ),
    ]),
  }),
)

export type AssociateResolverQueryLogConfigResponse = v.InferOutput<
  typeof AssociateResolverQueryLogConfigResponseSchema
>

export const AssociateResolverQueryLogConfigRequestSchema = v.object({
  ResolverQueryLogConfigId: v.intersect([
    ResourceIdSchema,
    v.pipe(
      v.any(),
      v.description(
        'The ID of the query logging configuration that you want to associate a VPC with.',
      ),
    ),
  ]),
  ResourceId: v.intersect([
    ResourceIdSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The ID of an Amazon VPC that you want this query logging configuration to log queries for.</p> <note> <p>The VPCs and the query logging configuration must be in the same Region.</p> </note>',
      ),
    ),
  ]),
})

export type AssociateResolverQueryLogConfigRequest = v.InferOutput<
  typeof AssociateResolverQueryLogConfigRequestSchema
>

export const ResolverRuleAssociationStatusSchema = v.picklist([
  'CREATING',
  'COMPLETE',
  'DELETING',
  'FAILED',
  'OVERRIDDEN',
])

export type ResolverRuleAssociationStatus = v.InferOutput<
  typeof ResolverRuleAssociationStatusSchema
>

export const ResolverRuleAssociationSchema = v.pipe(
  v.partial(
    v.object({
      Id: v.intersect([
        ResourceIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'The ID of the association between a Resolver rule and a VPC. Resolver assigns this value when you submit an <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_route53resolver_AssociateResolverRule.html">AssociateResolverRule</a> request.',
          ),
        ),
      ]),
      ResolverRuleId: v.intersect([
        ResourceIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'The ID of the Resolver rule that you associated with the VPC that is specified by <code>VPCId</code>.',
          ),
        ),
      ]),
      Name: v.intersect([
        NameSchema,
        v.pipe(
          v.any(),
          v.description('The name of an association between a Resolver rule and a VPC.'),
        ),
      ]),
      VPCId: v.intersect([
        ResourceIdSchema,
        v.pipe(
          v.any(),
          v.description('The ID of the VPC that you associated the Resolver rule with.'),
        ),
      ]),
      Status: v.intersect([
        ResolverRuleAssociationStatusSchema,
        v.pipe(
          v.any(),
          v.description(
            'A code that specifies the current status of the association between a Resolver rule and a VPC.',
          ),
        ),
      ]),
      StatusMessage: v.intersect([
        StatusMessageSchema,
        v.pipe(
          v.any(),
          v.description(
            'A detailed description of the status of the association between a Resolver rule and a VPC.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'In the response to an <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_route53resolver_AssociateResolverRule.html">AssociateResolverRule</a>, <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_route53resolver_DisassociateResolverRule.html">DisassociateResolverRule</a>, or <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_route53resolver_ListResolverRuleAssociations.html">ListResolverRuleAssociations</a> request, provides information about an association between a Resolver rule and a VPC. The association determines which DNS queries that originate in the VPC are forwarded to your network. ',
  ),
)

export type ResolverRuleAssociation = v.InferOutput<typeof ResolverRuleAssociationSchema>

export const AssociateResolverRuleResponseSchema = v.partial(
  v.object({
    ResolverRuleAssociation: v.intersect([
      ResolverRuleAssociationSchema,
      v.pipe(
        v.any(),
        v.description(
          'Information about the <code>AssociateResolverRule</code> request, including the status of the request.',
        ),
      ),
    ]),
  }),
)

export type AssociateResolverRuleResponse = v.InferOutput<
  typeof AssociateResolverRuleResponseSchema
>

export const AssociateResolverRuleRequestSchema = v.object({
  ResolverRuleId: v.intersect([
    ResourceIdSchema,
    v.pipe(
      v.any(),
      v.description(
        'The ID of the Resolver rule that you want to associate with the VPC. To list the existing Resolver rules, use <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_route53resolver_ListResolverRules.html">ListResolverRules</a>.',
      ),
    ),
  ]),
  Name: v.optional(
    v.intersect([
      NameSchema,
      v.pipe(
        v.any(),
        v.description(
          "A name for the association that you're creating between a Resolver rule and a VPC.",
        ),
      ),
    ]),
  ),
  VPCId: v.intersect([
    ResourceIdSchema,
    v.pipe(
      v.any(),
      v.description('The ID of the VPC that you want to associate the Resolver rule with.'),
    ),
  ]),
})

export type AssociateResolverRuleRequest = v.InferOutput<typeof AssociateResolverRuleRequestSchema>

export const ResourceUnavailableExceptionSchema = v.any()

export type ResourceUnavailableException = v.InferOutput<typeof ResourceUnavailableExceptionSchema>

export const UnsignedSchema = v.pipe(v.number(), v.integer())

export type Unsigned = v.InferOutput<typeof UnsignedSchema>

export const FirewallDomainListStatusSchema = v.picklist([
  'COMPLETE',
  'COMPLETE_IMPORT_FAILED',
  'IMPORTING',
  'DELETING',
  'UPDATING',
])

export type FirewallDomainListStatus = v.InferOutput<typeof FirewallDomainListStatusSchema>

export const FirewallDomainListSchema = v.pipe(
  v.partial(
    v.object({
      Id: v.intersect([
        ResourceIdSchema,
        v.pipe(v.any(), v.description('The ID of the domain list. ')),
      ]),
      Arn: v.intersect([
        ArnSchema,
        v.pipe(
          v.any(),
          v.description('The Amazon Resource Name (ARN) of the firewall domain list.'),
        ),
      ]),
      Name: v.intersect([
        NameSchema,
        v.pipe(v.any(), v.description('The name of the domain list. ')),
      ]),
      DomainCount: v.intersect([
        UnsignedSchema,
        v.pipe(
          v.any(),
          v.description('The number of domain names that are specified in the domain list.'),
        ),
      ]),
      Status: v.intersect([
        FirewallDomainListStatusSchema,
        v.pipe(v.any(), v.description('The status of the domain list. ')),
      ]),
      StatusMessage: v.intersect([
        StatusMessageSchema,
        v.pipe(
          v.any(),
          v.description('Additional information about the status of the list, if available.'),
        ),
      ]),
      ManagedOwnerName: v.intersect([
        ServicePrincipleSchema,
        v.pipe(
          v.any(),
          v.description(
            'The owner of the list, used only for lists that are not managed by you. For example, the managed domain list <code>AWSManagedDomainsMalwareDomainList</code> has the managed owner name <code>Route 53 Resolver DNS Firewall</code>.',
          ),
        ),
      ]),
      CreatorRequestId: v.intersect([
        CreatorRequestIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'A unique string defined by you to identify the request. This allows you to retry failed requests without the risk of running the operation twice. This can be any unique string, for example, a timestamp. ',
          ),
        ),
      ]),
      CreationTime: v.intersect([
        Rfc3339TimeStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The date and time that the domain list was created, in Unix time format and Coordinated Universal Time (UTC). ',
          ),
        ),
      ]),
      ModificationTime: v.intersect([
        Rfc3339TimeStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The date and time that the domain list was last modified, in Unix time format and Coordinated Universal Time (UTC). ',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    '<p>High-level information about a list of firewall domains for use in a <a>FirewallRule</a>. This is returned by <a>GetFirewallDomainList</a>.</p> <p>To retrieve the domains that are defined for this domain list, call <a>ListFirewallDomains</a>.</p>',
  ),
)

export type FirewallDomainList = v.InferOutput<typeof FirewallDomainListSchema>

export const CreateFirewallDomainListResponseSchema = v.partial(
  v.object({
    FirewallDomainList: v.intersect([
      FirewallDomainListSchema,
      v.pipe(v.any(), v.description('The domain list that you just created.')),
    ]),
  }),
)

export type CreateFirewallDomainListResponse = v.InferOutput<
  typeof CreateFirewallDomainListResponseSchema
>

export const CreateFirewallDomainListRequestSchema = v.object({
  CreatorRequestId: v.intersect([
    CreatorRequestIdSchema,
    v.pipe(
      v.any(),
      v.description(
        'A unique string that identifies the request and that allows you to retry failed requests without the risk of running the operation twice. <code>CreatorRequestId</code> can be any unique string, for example, a date/time stamp. ',
      ),
    ),
  ]),
  Name: v.intersect([
    NameSchema,
    v.pipe(
      v.any(),
      v.description('A name that lets you identify the domain list to manage and use it.'),
    ),
  ]),
  Tags: v.optional(
    v.intersect([
      TagListSchema,
      v.pipe(
        v.any(),
        v.description(
          'A list of the tag keys and values that you want to associate with the domain list. ',
        ),
      ),
    ]),
  ),
})

export type CreateFirewallDomainListRequest = v.InferOutput<
  typeof CreateFirewallDomainListRequestSchema
>

export const ActionSchema = v.picklist(['ALLOW', 'BLOCK', 'ALERT'])

export type Action = v.InferOutput<typeof ActionSchema>

export const BlockResponseSchema = v.picklist(['NODATA', 'NXDOMAIN', 'OVERRIDE'])

export type BlockResponse = v.InferOutput<typeof BlockResponseSchema>

export const BlockOverrideDomainSchema = v.pipe(
  v.string(),
  v.minCodePoints(1),
  v.maxCodePoints(255),
)

export type BlockOverrideDomain = v.InferOutput<typeof BlockOverrideDomainSchema>

export const BlockOverrideDnsTypeSchema = v.literal('CNAME')

export type BlockOverrideDnsType = v.InferOutput<typeof BlockOverrideDnsTypeSchema>

export const FirewallRuleSchema = v.pipe(
  v.partial(
    v.object({
      FirewallRuleGroupId: v.intersect([
        ResourceIdSchema,
        v.pipe(
          v.any(),
          v.description('The unique identifier of the firewall rule group of the rule. '),
        ),
      ]),
      FirewallDomainListId: v.intersect([
        ResourceIdSchema,
        v.pipe(v.any(), v.description("The ID of the domain list that's used in the rule. ")),
      ]),
      Name: v.intersect([NameSchema, v.pipe(v.any(), v.description('The name of the rule. '))]),
      Priority: v.intersect([
        PrioritySchema,
        v.pipe(
          v.any(),
          v.description(
            'The priority of the rule in the rule group. This value must be unique within the rule group. DNS Firewall processes the rules in a rule group by order of priority, starting from the lowest setting.',
          ),
        ),
      ]),
      Action: v.intersect([
        ActionSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The action that DNS Firewall should take on a DNS query when it matches one of the domains in the rule's domain list:</p> <ul> <li> <p> <code>ALLOW</code> - Permit the request to go through.</p> </li> <li> <p> <code>ALERT</code> - Permit the request to go through but send an alert to the logs.</p> </li> <li> <p> <code>BLOCK</code> - Disallow the request. If this is specified, additional handling details are provided in the rule's <code>BlockResponse</code> setting. </p> </li> </ul>",
          ),
        ),
      ]),
      BlockResponse: v.intersect([
        BlockResponseSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The way that you want DNS Firewall to block the request. Used for the rule action setting <code>BLOCK</code>.</p> <ul> <li> <p> <code>NODATA</code> - Respond indicating that the query was successful, but no response is available for it.</p> </li> <li> <p> <code>NXDOMAIN</code> - Respond indicating that the domain name that's in the query doesn't exist.</p> </li> <li> <p> <code>OVERRIDE</code> - Provide a custom override in the response. This option requires custom handling details in the rule's <code>BlockOverride*</code> settings. </p> </li> </ul>",
          ),
        ),
      ]),
      BlockOverrideDomain: v.intersect([
        BlockOverrideDomainSchema,
        v.pipe(
          v.any(),
          v.description(
            'The custom DNS record to send back in response to the query. Used for the rule action <code>BLOCK</code> with a <code>BlockResponse</code> setting of <code>OVERRIDE</code>.',
          ),
        ),
      ]),
      BlockOverrideDnsType: v.intersect([
        BlockOverrideDnsTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            "The DNS record's type. This determines the format of the record value that you provided in <code>BlockOverrideDomain</code>. Used for the rule action <code>BLOCK</code> with a <code>BlockResponse</code> setting of <code>OVERRIDE</code>.",
          ),
        ),
      ]),
      BlockOverrideTtl: v.intersect([
        UnsignedSchema,
        v.pipe(
          v.any(),
          v.description(
            'The recommended amount of time, in seconds, for the DNS resolver or web browser to cache the provided override record. Used for the rule action <code>BLOCK</code> with a <code>BlockResponse</code> setting of <code>OVERRIDE</code>.',
          ),
        ),
      ]),
      CreatorRequestId: v.intersect([
        CreatorRequestIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'A unique string defined by you to identify the request. This allows you to retry failed requests without the risk of executing the operation twice. This can be any unique string, for example, a timestamp. ',
          ),
        ),
      ]),
      CreationTime: v.intersect([
        Rfc3339TimeStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The date and time that the rule was created, in Unix time format and Coordinated Universal Time (UTC). ',
          ),
        ),
      ]),
      ModificationTime: v.intersect([
        Rfc3339TimeStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The date and time that the rule was last modified, in Unix time format and Coordinated Universal Time (UTC).',
          ),
        ),
      ]),
    }),
  ),
  v.description('A single firewall rule in a rule group.'),
)

export type FirewallRule = v.InferOutput<typeof FirewallRuleSchema>

export const CreateFirewallRuleResponseSchema = v.partial(
  v.object({
    FirewallRule: v.intersect([
      FirewallRuleSchema,
      v.pipe(v.any(), v.description('The firewall rule that you just created. ')),
    ]),
  }),
)

export type CreateFirewallRuleResponse = v.InferOutput<typeof CreateFirewallRuleResponseSchema>

export const BlockOverrideTtlSchema = v.pipe(
  v.number(),
  v.integer(),
  v.minValue(0),
  v.maxValue(604800),
)

export type BlockOverrideTtl = v.InferOutput<typeof BlockOverrideTtlSchema>

export const CreateFirewallRuleRequestSchema = v.object({
  CreatorRequestId: v.intersect([
    CreatorRequestIdSchema,
    v.pipe(
      v.any(),
      v.description(
        'A unique string that identifies the request and that allows you to retry failed requests without the risk of running the operation twice. <code>CreatorRequestId</code> can be any unique string, for example, a date/time stamp. ',
      ),
    ),
  ]),
  FirewallRuleGroupId: v.intersect([
    ResourceIdSchema,
    v.pipe(
      v.any(),
      v.description(
        'The unique identifier of the firewall rule group where you want to create the rule. ',
      ),
    ),
  ]),
  FirewallDomainListId: v.intersect([
    ResourceIdSchema,
    v.pipe(v.any(), v.description('The ID of the domain list that you want to use in the rule. ')),
  ]),
  Priority: v.intersect([
    PrioritySchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The setting that determines the processing order of the rule in the rule group. DNS Firewall processes the rules in a rule group by order of priority, starting from the lowest setting.</p> <p>You must specify a unique priority for each rule in a rule group. To make it easier to insert rules later, leave space between the numbers, for example, use 100, 200, and so on. You can change the priority setting for the rules in a rule group at any time.</p>',
      ),
    ),
  ]),
  Action: v.intersect([
    ActionSchema,
    v.pipe(
      v.any(),
      v.description(
        "<p>The action that DNS Firewall should take on a DNS query when it matches one of the domains in the rule's domain list:</p> <ul> <li> <p> <code>ALLOW</code> - Permit the request to go through.</p> </li> <li> <p> <code>ALERT</code> - Permit the request and send metrics and logs to Cloud Watch.</p> </li> <li> <p> <code>BLOCK</code> - Disallow the request. This option requires additional details in the rule's <code>BlockResponse</code>. </p> </li> </ul>",
      ),
    ),
  ]),
  BlockResponse: v.optional(
    v.intersect([
      BlockResponseSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>The way that you want DNS Firewall to block the request, used with the rule action setting <code>BLOCK</code>. </p> <ul> <li> <p> <code>NODATA</code> - Respond indicating that the query was successful, but no response is available for it.</p> </li> <li> <p> <code>NXDOMAIN</code> - Respond indicating that the domain name that's in the query doesn't exist.</p> </li> <li> <p> <code>OVERRIDE</code> - Provide a custom override in the response. This option requires custom handling details in the rule's <code>BlockOverride*</code> settings. </p> </li> </ul> <p>This setting is required if the rule action setting is <code>BLOCK</code>.</p>",
        ),
      ),
    ]),
  ),
  BlockOverrideDomain: v.optional(
    v.intersect([
      BlockOverrideDomainSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The custom DNS record to send back in response to the query. Used for the rule action <code>BLOCK</code> with a <code>BlockResponse</code> setting of <code>OVERRIDE</code>.</p> <p>This setting is required if the <code>BlockResponse</code> setting is <code>OVERRIDE</code>.</p>',
        ),
      ),
    ]),
  ),
  BlockOverrideDnsType: v.optional(
    v.intersect([
      BlockOverrideDnsTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>The DNS record's type. This determines the format of the record value that you provided in <code>BlockOverrideDomain</code>. Used for the rule action <code>BLOCK</code> with a <code>BlockResponse</code> setting of <code>OVERRIDE</code>.</p> <p>This setting is required if the <code>BlockResponse</code> setting is <code>OVERRIDE</code>.</p>",
        ),
      ),
    ]),
  ),
  BlockOverrideTtl: v.optional(
    v.intersect([
      BlockOverrideTtlSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The recommended amount of time, in seconds, for the DNS resolver or web browser to cache the provided override record. Used for the rule action <code>BLOCK</code> with a <code>BlockResponse</code> setting of <code>OVERRIDE</code>.</p> <p>This setting is required if the <code>BlockResponse</code> setting is <code>OVERRIDE</code>.</p>',
        ),
      ),
    ]),
  ),
  Name: v.intersect([
    NameSchema,
    v.pipe(v.any(), v.description('A name that lets you identify the rule in the rule group.')),
  ]),
})

export type CreateFirewallRuleRequest = v.InferOutput<typeof CreateFirewallRuleRequestSchema>

export const FirewallRuleGroupStatusSchema = v.picklist(['COMPLETE', 'DELETING', 'UPDATING'])

export type FirewallRuleGroupStatus = v.InferOutput<typeof FirewallRuleGroupStatusSchema>

export const AccountIdSchema = v.pipe(v.string(), v.minCodePoints(12), v.maxCodePoints(32))

export type AccountId = v.InferOutput<typeof AccountIdSchema>

export const ShareStatusSchema = v.picklist(['NOT_SHARED', 'SHARED_WITH_ME', 'SHARED_BY_ME'])

export type ShareStatus = v.InferOutput<typeof ShareStatusSchema>

export const FirewallRuleGroupSchema = v.pipe(
  v.partial(
    v.object({
      Id: v.intersect([
        ResourceIdSchema,
        v.pipe(v.any(), v.description('The ID of the rule group. ')),
      ]),
      Arn: v.intersect([
        ArnSchema,
        v.pipe(v.any(), v.description('The ARN (Amazon Resource Name) of the rule group.')),
      ]),
      Name: v.intersect([
        NameSchema,
        v.pipe(v.any(), v.description('The name of the rule group.')),
      ]),
      RuleCount: v.intersect([
        UnsignedSchema,
        v.pipe(v.any(), v.description('The number of rules in the rule group.')),
      ]),
      Status: v.intersect([
        FirewallRuleGroupStatusSchema,
        v.pipe(v.any(), v.description('The status of the domain list. ')),
      ]),
      StatusMessage: v.intersect([
        StatusMessageSchema,
        v.pipe(
          v.any(),
          v.description('Additional information about the status of the rule group, if available.'),
        ),
      ]),
      OwnerId: v.intersect([
        AccountIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Web Services account ID for the account that created the rule group. When a rule group is shared with your account, this is the account that has shared the rule group with you. ',
          ),
        ),
      ]),
      CreatorRequestId: v.intersect([
        CreatorRequestIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'A unique string defined by you to identify the request. This allows you to retry failed requests without the risk of running the operation twice. This can be any unique string, for example, a timestamp. ',
          ),
        ),
      ]),
      ShareStatus: v.intersect([
        ShareStatusSchema,
        v.pipe(
          v.any(),
          v.description(
            'Whether the rule group is shared with other Amazon Web Services accounts, or was shared with the current account by another Amazon Web Services account. Sharing is configured through Resource Access Manager (RAM).',
          ),
        ),
      ]),
      CreationTime: v.intersect([
        Rfc3339TimeStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The date and time that the rule group was created, in Unix time format and Coordinated Universal Time (UTC). ',
          ),
        ),
      ]),
      ModificationTime: v.intersect([
        Rfc3339TimeStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The date and time that the rule group was last modified, in Unix time format and Coordinated Universal Time (UTC).',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'High-level information for a firewall rule group. A firewall rule group is a collection of rules that DNS Firewall uses to filter DNS network traffic for a VPC. To retrieve the rules for the rule group, call <a>ListFirewallRules</a>.',
  ),
)

export type FirewallRuleGroup = v.InferOutput<typeof FirewallRuleGroupSchema>

export const CreateFirewallRuleGroupResponseSchema = v.partial(
  v.object({
    FirewallRuleGroup: v.intersect([
      FirewallRuleGroupSchema,
      v.pipe(v.any(), v.description('A collection of rules used to filter DNS network traffic. ')),
    ]),
  }),
)

export type CreateFirewallRuleGroupResponse = v.InferOutput<
  typeof CreateFirewallRuleGroupResponseSchema
>

export const CreateFirewallRuleGroupRequestSchema = v.object({
  CreatorRequestId: v.intersect([
    CreatorRequestIdSchema,
    v.pipe(
      v.any(),
      v.description(
        'A unique string defined by you to identify the request. This allows you to retry failed requests without the risk of running the operation twice. This can be any unique string, for example, a timestamp. ',
      ),
    ),
  ]),
  Name: v.intersect([
    NameSchema,
    v.pipe(
      v.any(),
      v.description('A name that lets you identify the rule group, to manage and use it.'),
    ),
  ]),
  Tags: v.optional(
    v.intersect([
      TagListSchema,
      v.pipe(
        v.any(),
        v.description(
          'A list of the tag keys and values that you want to associate with the rule group. ',
        ),
      ),
    ]),
  ),
})

export type CreateFirewallRuleGroupRequest = v.InferOutput<
  typeof CreateFirewallRuleGroupRequestSchema
>

export const CreateResolverEndpointResponseSchema = v.partial(
  v.object({
    ResolverEndpoint: v.intersect([
      ResolverEndpointSchema,
      v.pipe(
        v.any(),
        v.description(
          'Information about the <code>CreateResolverEndpoint</code> request, including the status of the request.',
        ),
      ),
    ]),
  }),
)

export type CreateResolverEndpointResponse = v.InferOutput<
  typeof CreateResolverEndpointResponseSchema
>

export const IpAddressRequestSchema = v.pipe(
  v.object({
    SubnetId: v.intersect([
      SubnetIdSchema,
      v.pipe(v.any(), v.description('The ID of the subnet that contains the IP address. ')),
    ]),
    Ip: v.optional(
      v.intersect([
        IpSchema,
        v.pipe(v.any(), v.description('The IPv4 address that you want to use for DNS queries.')),
      ]),
    ),
    Ipv6: v.optional(
      v.intersect([
        Ipv6Schema,
        v.pipe(v.any(), v.description(' The IPv6 address that you want to use for DNS queries. ')),
      ]),
    ),
  }),
  v.description(
    'In a <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_route53resolver_CreateResolverEndpoint.html">CreateResolverEndpoint</a> request, the IP address that DNS queries originate from (for outbound endpoints) or that you forward DNS queries to (for inbound endpoints). <code>IpAddressRequest</code> also includes the ID of the subnet that contains the IP address.',
  ),
)

export type IpAddressRequest = v.InferOutput<typeof IpAddressRequestSchema>

export const IpAddressesRequestSchema = v.pipe(
  v.array(IpAddressRequestSchema),
  v.minLength(1),
  v.maxLength(20),
)

export type IpAddressesRequest = v.InferOutput<typeof IpAddressesRequestSchema>

export const CreateResolverEndpointRequestSchema = v.object({
  CreatorRequestId: v.intersect([
    CreatorRequestIdSchema,
    v.pipe(
      v.any(),
      v.description(
        'A unique string that identifies the request and that allows failed requests to be retried without the risk of running the operation twice. <code>CreatorRequestId</code> can be any unique string, for example, a date/time stamp. ',
      ),
    ),
  ]),
  Name: v.optional(
    v.intersect([
      NameSchema,
      v.pipe(
        v.any(),
        v.description(
          'A friendly name that lets you easily find a configuration in the Resolver dashboard in the Route 53 console.',
        ),
      ),
    ]),
  ),
  SecurityGroupIds: v.intersect([
    SecurityGroupIdsSchema,
    v.pipe(
      v.any(),
      v.description(
        "The ID of one or more security groups that you want to use to control access to this VPC. The security group that you specify must include one or more inbound rules (for inbound Resolver endpoints) or outbound rules (for outbound Resolver endpoints). Inbound and outbound rules must allow TCP and UDP access. For inbound access, open port 53. For outbound access, open the port that you're using for DNS queries on your network.",
      ),
    ),
  ]),
  Direction: v.intersect([
    ResolverEndpointDirectionSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>Specify the applicable value:</p> <ul> <li> <p> <code>INBOUND</code>: Resolver forwards DNS queries to the DNS service for a VPC from your network</p> </li> <li> <p> <code>OUTBOUND</code>: Resolver forwards DNS queries from the DNS service for a VPC to your network</p> </li> </ul>',
      ),
    ),
  ]),
  IpAddresses: v.intersect([
    IpAddressesRequestSchema,
    v.pipe(
      v.any(),
      v.description(
        'The subnets and IP addresses in your VPC that DNS queries originate from (for outbound endpoints) or that you forward DNS queries to (for inbound endpoints). The subnet ID uniquely identifies a VPC. ',
      ),
    ),
  ]),
  Tags: v.optional(
    v.intersect([
      TagListSchema,
      v.pipe(
        v.any(),
        v.description(
          'A list of the tag keys and values that you want to associate with the endpoint.',
        ),
      ),
    ]),
  ),
  ResolverEndpointType: v.optional(
    v.intersect([
      ResolverEndpointTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          ' For the endpoint type you can choose either IPv4, IPv6. or dual-stack. A dual-stack endpoint means that it will resolve via both IPv4 and IPv6. This endpoint type is applied to all IP addresses. ',
        ),
      ),
    ]),
  ),
})

export type CreateResolverEndpointRequest = v.InferOutput<
  typeof CreateResolverEndpointRequestSchema
>

export const ResolverQueryLogConfigStatusSchema = v.picklist([
  'CREATING',
  'CREATED',
  'DELETING',
  'FAILED',
])

export type ResolverQueryLogConfigStatus = v.InferOutput<typeof ResolverQueryLogConfigStatusSchema>

export const CountSchema = v.pipe(v.number(), v.integer())

export type Count = v.InferOutput<typeof CountSchema>

export const ResolverQueryLogConfigNameSchema = v.pipe(
  v.string(),
  v.regex(/(?!^[0-9]+$)([a-zA-Z0-9\-_' ']+)/),
  v.minCodePoints(1),
  v.maxCodePoints(64),
)

export type ResolverQueryLogConfigName = v.InferOutput<typeof ResolverQueryLogConfigNameSchema>

export const DestinationArnSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(600))

export type DestinationArn = v.InferOutput<typeof DestinationArnSchema>

export const ResolverQueryLogConfigSchema = v.pipe(
  v.partial(
    v.object({
      Id: v.intersect([
        ResourceIdSchema,
        v.pipe(v.any(), v.description('The ID for the query logging configuration.')),
      ]),
      OwnerId: v.intersect([
        AccountIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Web Services account ID for the account that created the query logging configuration. ',
          ),
        ),
      ]),
      Status: v.intersect([
        ResolverQueryLogConfigStatusSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The status of the specified query logging configuration. Valid values include the following:</p> <ul> <li> <p> <code>CREATING</code>: Resolver is creating the query logging configuration.</p> </li> <li> <p> <code>CREATED</code>: The query logging configuration was successfully created. Resolver is logging queries that originate in the specified VPC.</p> </li> <li> <p> <code>DELETING</code>: Resolver is deleting this query logging configuration.</p> </li> <li> <p> <code>FAILED</code>: Resolver can't deliver logs to the location that is specified in the query logging configuration. Here are two common causes:</p> <ul> <li> <p>The specified destination (for example, an Amazon S3 bucket) was deleted.</p> </li> <li> <p>Permissions don't allow sending logs to the destination.</p> </li> </ul> </li> </ul>",
          ),
        ),
      ]),
      ShareStatus: v.intersect([
        ShareStatusSchema,
        v.pipe(
          v.any(),
          v.description(
            'An indication of whether the query logging configuration is shared with other Amazon Web Services accounts, or was shared with the current account by another Amazon Web Services account. Sharing is configured through Resource Access Manager (RAM).',
          ),
        ),
      ]),
      AssociationCount: v.intersect([
        CountSchema,
        v.pipe(
          v.any(),
          v.description(
            'The number of VPCs that are associated with the query logging configuration.',
          ),
        ),
      ]),
      Arn: v.intersect([
        ArnSchema,
        v.pipe(v.any(), v.description('The ARN for the query logging configuration.')),
      ]),
      Name: v.intersect([
        ResolverQueryLogConfigNameSchema,
        v.pipe(v.any(), v.description('The name of the query logging configuration. ')),
      ]),
      DestinationArn: v.intersect([
        DestinationArnSchema,
        v.pipe(
          v.any(),
          v.description(
            'The ARN of the resource that you want Resolver to send query logs: an Amazon S3 bucket, a CloudWatch Logs log group, or a Kinesis Data Firehose delivery stream.',
          ),
        ),
      ]),
      CreatorRequestId: v.intersect([
        CreatorRequestIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'A unique string that identifies the request that created the query logging configuration. The <code>CreatorRequestId</code> allows failed requests to be retried without the risk of running the operation twice.',
          ),
        ),
      ]),
      CreationTime: v.intersect([
        Rfc3339TimeStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The date and time that the query logging configuration was created, in Unix time format and Coordinated Universal Time (UTC).',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'In the response to a <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_route53resolver_CreateResolverQueryLogConfig.html">CreateResolverQueryLogConfig</a>, <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_route53resolver_DeleteResolverQueryLogConfig.html">DeleteResolverQueryLogConfig</a>, <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_route53resolver_GetResolverQueryLogConfig.html">GetResolverQueryLogConfig</a>, or <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_route53resolver_ListResolverQueryLogConfigs.html">ListResolverQueryLogConfigs</a> request, a complex type that contains settings for one query logging configuration.',
  ),
)

export type ResolverQueryLogConfig = v.InferOutput<typeof ResolverQueryLogConfigSchema>

export const CreateResolverQueryLogConfigResponseSchema = v.partial(
  v.object({
    ResolverQueryLogConfig: v.intersect([
      ResolverQueryLogConfigSchema,
      v.pipe(
        v.any(),
        v.description(
          'Information about the <code>CreateResolverQueryLogConfig</code> request, including the status of the request.',
        ),
      ),
    ]),
  }),
)

export type CreateResolverQueryLogConfigResponse = v.InferOutput<
  typeof CreateResolverQueryLogConfigResponseSchema
>

export const CreateResolverQueryLogConfigRequestSchema = v.object({
  Name: v.intersect([
    ResolverQueryLogConfigNameSchema,
    v.pipe(
      v.any(),
      v.description('The name that you want to give the query logging configuration.'),
    ),
  ]),
  DestinationArn: v.intersect([
    DestinationArnSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The ARN of the resource that you want Resolver to send query logs. You can send query logs to an S3 bucket, a CloudWatch Logs log group, or a Kinesis Data Firehose delivery stream. Examples of valid values include the following:</p> <ul> <li> <p> <b>S3 bucket</b>: </p> <p> <code>arn:aws:s3:::examplebucket</code> </p> <p>You can optionally append a file prefix to the end of the ARN.</p> <p> <code>arn:aws:s3:::examplebucket/development/</code> </p> </li> <li> <p> <b>CloudWatch Logs log group</b>: </p> <p> <code>arn:aws:logs:us-west-1:123456789012:log-group:/mystack-testgroup-12ABC1AB12A1:*</code> </p> </li> <li> <p> <b>Kinesis Data Firehose delivery stream</b>:</p> <p> <code>arn:aws:kinesis:us-east-2:0123456789:stream/my_stream_name</code> </p> </li> </ul>',
      ),
    ),
  ]),
  CreatorRequestId: v.intersect([
    CreatorRequestIdSchema,
    v.pipe(
      v.any(),
      v.description(
        'A unique string that identifies the request and that allows failed requests to be retried without the risk of running the operation twice. <code>CreatorRequestId</code> can be any unique string, for example, a date/time stamp. ',
      ),
    ),
  ]),
  Tags: v.optional(
    v.intersect([
      TagListSchema,
      v.pipe(
        v.any(),
        v.description(
          'A list of the tag keys and values that you want to associate with the query logging configuration.',
        ),
      ),
    ]),
  ),
})

export type CreateResolverQueryLogConfigRequest = v.InferOutput<
  typeof CreateResolverQueryLogConfigRequestSchema
>

export const DomainNameSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(256))

export type DomainName = v.InferOutput<typeof DomainNameSchema>

export const ResolverRuleStatusSchema = v.picklist(['COMPLETE', 'DELETING', 'UPDATING', 'FAILED'])

export type ResolverRuleStatus = v.InferOutput<typeof ResolverRuleStatusSchema>

export const RuleTypeOptionSchema = v.picklist(['FORWARD', 'SYSTEM', 'RECURSIVE'])

export type RuleTypeOption = v.InferOutput<typeof RuleTypeOptionSchema>

export const PortSchema = v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(65535))

export type Port = v.InferOutput<typeof PortSchema>

export const TargetAddressSchema = v.pipe(
  v.partial(
    v.object({
      Ip: v.intersect([
        IpSchema,
        v.pipe(v.any(), v.description('One IPv4 address that you want to forward DNS queries to.')),
      ]),
      Port: v.intersect([
        PortSchema,
        v.pipe(
          v.any(),
          v.description('The port at <code>Ip</code> that you want to forward DNS queries to.'),
        ),
      ]),
      Ipv6: v.intersect([
        Ipv6Schema,
        v.pipe(
          v.any(),
          v.description(' One IPv6 address that you want to forward DNS queries to. '),
        ),
      ]),
    }),
  ),
  v.description(
    'In a <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_route53resolver_CreateResolverRule.html">CreateResolverRule</a> request, an array of the IPs that you want to forward DNS queries to.',
  ),
)

export type TargetAddress = v.InferOutput<typeof TargetAddressSchema>

export const TargetListSchema = v.pipe(v.array(TargetAddressSchema), v.minLength(1))

export type TargetList = v.InferOutput<typeof TargetListSchema>

export const ResolverRuleSchema = v.pipe(
  v.partial(
    v.object({
      Id: v.intersect([
        ResourceIdSchema,
        v.pipe(
          v.any(),
          v.description('The ID that Resolver assigned to the Resolver rule when you created it.'),
        ),
      ]),
      CreatorRequestId: v.intersect([
        CreatorRequestIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'A unique string that you specified when you created the Resolver rule. <code>CreatorRequestId</code> identifies the request and allows failed requests to be retried without the risk of running the operation twice. ',
          ),
        ),
      ]),
      Arn: v.intersect([
        ArnSchema,
        v.pipe(
          v.any(),
          v.description(
            'The ARN (Amazon Resource Name) for the Resolver rule specified by <code>Id</code>.',
          ),
        ),
      ]),
      DomainName: v.intersect([
        DomainNameSchema,
        v.pipe(
          v.any(),
          v.description(
            'DNS queries for this domain name are forwarded to the IP addresses that are specified in <code>TargetIps</code>. If a query matches multiple Resolver rules (example.com and www.example.com), the query is routed using the Resolver rule that contains the most specific domain name (www.example.com).',
          ),
        ),
      ]),
      Status: v.intersect([
        ResolverRuleStatusSchema,
        v.pipe(
          v.any(),
          v.description('A code that specifies the current status of the Resolver rule.'),
        ),
      ]),
      StatusMessage: v.intersect([
        StatusMessageSchema,
        v.pipe(v.any(), v.description('A detailed description of the status of a Resolver rule.')),
      ]),
      RuleType: v.intersect([
        RuleTypeOptionSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>When you want to forward DNS queries for specified domain name to resolvers on your network, specify <code>FORWARD</code>.</p> <p>When you have a forwarding rule to forward DNS queries for a domain to your network and you want Resolver to process queries for a subdomain of that domain, specify <code>SYSTEM</code>.</p> <p>For example, to forward DNS queries for example.com to resolvers on your network, you create a rule and specify <code>FORWARD</code> for <code>RuleType</code>. To then have Resolver process queries for apex.example.com, you create a rule and specify <code>SYSTEM</code> for <code>RuleType</code>.</p> <p>Currently, only Resolver can create rules that have a value of <code>RECURSIVE</code> for <code>RuleType</code>.</p>',
          ),
        ),
      ]),
      Name: v.intersect([
        NameSchema,
        v.pipe(
          v.any(),
          v.description(
            'The name for the Resolver rule, which you specified when you created the Resolver rule.',
          ),
        ),
      ]),
      TargetIps: v.intersect([
        TargetListSchema,
        v.pipe(
          v.any(),
          v.description(
            'An array that contains the IP addresses and ports that an outbound endpoint forwards DNS queries to. Typically, these are the IP addresses of DNS resolvers on your network. Specify IPv4 addresses. IPv6 is not supported.',
          ),
        ),
      ]),
      ResolverEndpointId: v.intersect([
        ResourceIdSchema,
        v.pipe(v.any(), v.description('The ID of the endpoint that the rule is associated with.')),
      ]),
      OwnerId: v.intersect([
        AccountIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'When a rule is shared with another Amazon Web Services account, the account ID of the account that the rule is shared with.',
          ),
        ),
      ]),
      ShareStatus: v.intersect([
        ShareStatusSchema,
        v.pipe(
          v.any(),
          v.description(
            'Whether the rule is shared and, if so, whether the current account is sharing the rule with another account, or another account is sharing the rule with the current account.',
          ),
        ),
      ]),
      CreationTime: v.intersect([
        Rfc3339TimeStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The date and time that the Resolver rule was created, in Unix time format and Coordinated Universal Time (UTC).',
          ),
        ),
      ]),
      ModificationTime: v.intersect([
        Rfc3339TimeStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The date and time that the Resolver rule was last updated, in Unix time format and Coordinated Universal Time (UTC).',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'For queries that originate in your VPC, detailed information about a Resolver rule, which specifies how to route DNS queries out of the VPC. The <code>ResolverRule</code> parameter appears in the response to a <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_route53resolver_CreateResolverRule.html">CreateResolverRule</a>, <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_route53resolver_DeleteResolverRule.html">DeleteResolverRule</a>, <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_route53resolver_GetResolverRule.html">GetResolverRule</a>, <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_route53resolver_ListResolverRules.html">ListResolverRules</a>, or <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_route53resolver_UpdateResolverRule.html">UpdateResolverRule</a> request.',
  ),
)

export type ResolverRule = v.InferOutput<typeof ResolverRuleSchema>

export const CreateResolverRuleResponseSchema = v.partial(
  v.object({
    ResolverRule: v.intersect([
      ResolverRuleSchema,
      v.pipe(
        v.any(),
        v.description(
          'Information about the <code>CreateResolverRule</code> request, including the status of the request.',
        ),
      ),
    ]),
  }),
)

export type CreateResolverRuleResponse = v.InferOutput<typeof CreateResolverRuleResponseSchema>

export const CreateResolverRuleRequestSchema = v.object({
  CreatorRequestId: v.intersect([
    CreatorRequestIdSchema,
    v.pipe(
      v.any(),
      v.description(
        'A unique string that identifies the request and that allows failed requests to be retried without the risk of running the operation twice. <code>CreatorRequestId</code> can be any unique string, for example, a date/time stamp. ',
      ),
    ),
  ]),
  Name: v.optional(
    v.intersect([
      NameSchema,
      v.pipe(
        v.any(),
        v.description(
          'A friendly name that lets you easily find a rule in the Resolver dashboard in the Route 53 console.',
        ),
      ),
    ]),
  ),
  RuleType: v.intersect([
    RuleTypeOptionSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>When you want to forward DNS queries for specified domain name to resolvers on your network, specify <code>FORWARD</code>.</p> <p>When you have a forwarding rule to forward DNS queries for a domain to your network and you want Resolver to process queries for a subdomain of that domain, specify <code>SYSTEM</code>.</p> <p>For example, to forward DNS queries for example.com to resolvers on your network, you create a rule and specify <code>FORWARD</code> for <code>RuleType</code>. To then have Resolver process queries for apex.example.com, you create a rule and specify <code>SYSTEM</code> for <code>RuleType</code>.</p> <p>Currently, only Resolver can create rules that have a value of <code>RECURSIVE</code> for <code>RuleType</code>.</p>',
      ),
    ),
  ]),
  DomainName: v.intersect([
    DomainNameSchema,
    v.pipe(
      v.any(),
      v.description(
        'DNS queries for this domain name are forwarded to the IP addresses that you specify in <code>TargetIps</code>. If a query matches multiple Resolver rules (example.com and www.example.com), outbound DNS queries are routed using the Resolver rule that contains the most specific domain name (www.example.com).',
      ),
    ),
  ]),
  TargetIps: v.optional(
    v.intersect([
      TargetListSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The IPs that you want Resolver to forward DNS queries to. You can specify only IPv4 addresses. Separate IP addresses with a space.</p> <p> <code>TargetIps</code> is available only when the value of <code>Rule type</code> is <code>FORWARD</code>.</p>',
        ),
      ),
    ]),
  ),
  ResolverEndpointId: v.optional(
    v.intersect([
      ResourceIdSchema,
      v.pipe(
        v.any(),
        v.description(
          'The ID of the outbound Resolver endpoint that you want to use to route DNS queries to the IP addresses that you specify in <code>TargetIps</code>.',
        ),
      ),
    ]),
  ),
  Tags: v.optional(
    v.intersect([
      TagListSchema,
      v.pipe(
        v.any(),
        v.description(
          'A list of the tag keys and values that you want to associate with the endpoint.',
        ),
      ),
    ]),
  ),
})

export type CreateResolverRuleRequest = v.InferOutput<typeof CreateResolverRuleRequestSchema>

export const DeleteFirewallDomainListResponseSchema = v.partial(
  v.object({
    FirewallDomainList: v.intersect([
      FirewallDomainListSchema,
      v.pipe(v.any(), v.description('The domain list that you just deleted. ')),
    ]),
  }),
)

export type DeleteFirewallDomainListResponse = v.InferOutput<
  typeof DeleteFirewallDomainListResponseSchema
>

export const DeleteFirewallDomainListRequestSchema = v.object({
  FirewallDomainListId: v.intersect([
    ResourceIdSchema,
    v.pipe(v.any(), v.description('The ID of the domain list that you want to delete. ')),
  ]),
})

export type DeleteFirewallDomainListRequest = v.InferOutput<
  typeof DeleteFirewallDomainListRequestSchema
>

export const DeleteFirewallRuleResponseSchema = v.partial(
  v.object({
    FirewallRule: v.intersect([
      FirewallRuleSchema,
      v.pipe(
        v.any(),
        v.description('The specification for the firewall rule that you just deleted.'),
      ),
    ]),
  }),
)

export type DeleteFirewallRuleResponse = v.InferOutput<typeof DeleteFirewallRuleResponseSchema>

export const DeleteFirewallRuleRequestSchema = v.object({
  FirewallRuleGroupId: v.intersect([
    ResourceIdSchema,
    v.pipe(
      v.any(),
      v.description(
        'The unique identifier of the firewall rule group that you want to delete the rule from. ',
      ),
    ),
  ]),
  FirewallDomainListId: v.intersect([
    ResourceIdSchema,
    v.pipe(v.any(), v.description("The ID of the domain list that's used in the rule. ")),
  ]),
})

export type DeleteFirewallRuleRequest = v.InferOutput<typeof DeleteFirewallRuleRequestSchema>

export const DeleteFirewallRuleGroupResponseSchema = v.partial(
  v.object({
    FirewallRuleGroup: v.intersect([
      FirewallRuleGroupSchema,
      v.pipe(v.any(), v.description('A collection of rules used to filter DNS network traffic. ')),
    ]),
  }),
)

export type DeleteFirewallRuleGroupResponse = v.InferOutput<
  typeof DeleteFirewallRuleGroupResponseSchema
>

export const DeleteFirewallRuleGroupRequestSchema = v.object({
  FirewallRuleGroupId: v.intersect([
    ResourceIdSchema,
    v.pipe(
      v.any(),
      v.description('The unique identifier of the firewall rule group that you want to delete. '),
    ),
  ]),
})

export type DeleteFirewallRuleGroupRequest = v.InferOutput<
  typeof DeleteFirewallRuleGroupRequestSchema
>

export const DeleteResolverEndpointResponseSchema = v.partial(
  v.object({
    ResolverEndpoint: v.intersect([
      ResolverEndpointSchema,
      v.pipe(
        v.any(),
        v.description(
          'Information about the <code>DeleteResolverEndpoint</code> request, including the status of the request.',
        ),
      ),
    ]),
  }),
)

export type DeleteResolverEndpointResponse = v.InferOutput<
  typeof DeleteResolverEndpointResponseSchema
>

export const DeleteResolverEndpointRequestSchema = v.object({
  ResolverEndpointId: v.intersect([
    ResourceIdSchema,
    v.pipe(v.any(), v.description('The ID of the Resolver endpoint that you want to delete.')),
  ]),
})

export type DeleteResolverEndpointRequest = v.InferOutput<
  typeof DeleteResolverEndpointRequestSchema
>

export const DeleteResolverQueryLogConfigResponseSchema = v.partial(
  v.object({
    ResolverQueryLogConfig: v.intersect([
      ResolverQueryLogConfigSchema,
      v.pipe(
        v.any(),
        v.description(
          'Information about the query logging configuration that you deleted, including the status of the request.',
        ),
      ),
    ]),
  }),
)

export type DeleteResolverQueryLogConfigResponse = v.InferOutput<
  typeof DeleteResolverQueryLogConfigResponseSchema
>

export const DeleteResolverQueryLogConfigRequestSchema = v.object({
  ResolverQueryLogConfigId: v.intersect([
    ResourceIdSchema,
    v.pipe(
      v.any(),
      v.description('The ID of the query logging configuration that you want to delete.'),
    ),
  ]),
})

export type DeleteResolverQueryLogConfigRequest = v.InferOutput<
  typeof DeleteResolverQueryLogConfigRequestSchema
>

export const DeleteResolverRuleResponseSchema = v.partial(
  v.object({
    ResolverRule: v.intersect([
      ResolverRuleSchema,
      v.pipe(
        v.any(),
        v.description(
          'Information about the <code>DeleteResolverRule</code> request, including the status of the request.',
        ),
      ),
    ]),
  }),
)

export type DeleteResolverRuleResponse = v.InferOutput<typeof DeleteResolverRuleResponseSchema>

export const DeleteResolverRuleRequestSchema = v.object({
  ResolverRuleId: v.intersect([
    ResourceIdSchema,
    v.pipe(v.any(), v.description('The ID of the Resolver rule that you want to delete.')),
  ]),
})

export type DeleteResolverRuleRequest = v.InferOutput<typeof DeleteResolverRuleRequestSchema>

export const ResourceInUseExceptionSchema = v.any()

export type ResourceInUseException = v.InferOutput<typeof ResourceInUseExceptionSchema>

export const DisassociateFirewallRuleGroupResponseSchema = v.partial(
  v.object({
    FirewallRuleGroupAssociation: v.intersect([
      FirewallRuleGroupAssociationSchema,
      v.pipe(v.any(), v.description('The firewall rule group association that you just removed. ')),
    ]),
  }),
)

export type DisassociateFirewallRuleGroupResponse = v.InferOutput<
  typeof DisassociateFirewallRuleGroupResponseSchema
>

export const DisassociateFirewallRuleGroupRequestSchema = v.object({
  FirewallRuleGroupAssociationId: v.intersect([
    ResourceIdSchema,
    v.pipe(v.any(), v.description('The identifier of the <a>FirewallRuleGroupAssociation</a>. ')),
  ]),
})

export type DisassociateFirewallRuleGroupRequest = v.InferOutput<
  typeof DisassociateFirewallRuleGroupRequestSchema
>

export const DisassociateResolverEndpointIpAddressResponseSchema = v.partial(
  v.object({
    ResolverEndpoint: v.intersect([
      ResolverEndpointSchema,
      v.pipe(
        v.any(),
        v.description(
          'The response to an <code>DisassociateResolverEndpointIpAddress</code> request.',
        ),
      ),
    ]),
  }),
)

export type DisassociateResolverEndpointIpAddressResponse = v.InferOutput<
  typeof DisassociateResolverEndpointIpAddressResponseSchema
>

export const DisassociateResolverEndpointIpAddressRequestSchema = v.object({
  ResolverEndpointId: v.intersect([
    ResourceIdSchema,
    v.pipe(
      v.any(),
      v.description(
        'The ID of the Resolver endpoint that you want to disassociate an IP address from.',
      ),
    ),
  ]),
  IpAddress: v.intersect([
    IpAddressUpdateSchema,
    v.pipe(
      v.any(),
      v.description('The IPv4 address that you want to remove from a Resolver endpoint.'),
    ),
  ]),
})

export type DisassociateResolverEndpointIpAddressRequest = v.InferOutput<
  typeof DisassociateResolverEndpointIpAddressRequestSchema
>

export const DisassociateResolverQueryLogConfigResponseSchema = v.partial(
  v.object({
    ResolverQueryLogConfigAssociation: v.intersect([
      ResolverQueryLogConfigAssociationSchema,
      v.pipe(
        v.any(),
        v.description(
          'A complex type that contains settings for the association that you deleted between an Amazon VPC and a query logging configuration.',
        ),
      ),
    ]),
  }),
)

export type DisassociateResolverQueryLogConfigResponse = v.InferOutput<
  typeof DisassociateResolverQueryLogConfigResponseSchema
>

export const DisassociateResolverQueryLogConfigRequestSchema = v.object({
  ResolverQueryLogConfigId: v.intersect([
    ResourceIdSchema,
    v.pipe(
      v.any(),
      v.description(
        'The ID of the query logging configuration that you want to disassociate a specified VPC from.',
      ),
    ),
  ]),
  ResourceId: v.intersect([
    ResourceIdSchema,
    v.pipe(
      v.any(),
      v.description(
        'The ID of the Amazon VPC that you want to disassociate from a specified query logging configuration.',
      ),
    ),
  ]),
})

export type DisassociateResolverQueryLogConfigRequest = v.InferOutput<
  typeof DisassociateResolverQueryLogConfigRequestSchema
>

export const DisassociateResolverRuleResponseSchema = v.partial(
  v.object({
    ResolverRuleAssociation: v.intersect([
      ResolverRuleAssociationSchema,
      v.pipe(
        v.any(),
        v.description(
          'Information about the <code>DisassociateResolverRule</code> request, including the status of the request.',
        ),
      ),
    ]),
  }),
)

export type DisassociateResolverRuleResponse = v.InferOutput<
  typeof DisassociateResolverRuleResponseSchema
>

export const DisassociateResolverRuleRequestSchema = v.object({
  VPCId: v.intersect([
    ResourceIdSchema,
    v.pipe(
      v.any(),
      v.description('The ID of the VPC that you want to disassociate the Resolver rule from.'),
    ),
  ]),
  ResolverRuleId: v.intersect([
    ResourceIdSchema,
    v.pipe(
      v.any(),
      v.description(
        'The ID of the Resolver rule that you want to disassociate from the specified VPC.',
      ),
    ),
  ]),
})

export type DisassociateResolverRuleRequest = v.InferOutput<
  typeof DisassociateResolverRuleRequestSchema
>

export const FirewallFailOpenStatusSchema = v.picklist([
  'ENABLED',
  'DISABLED',
  'USE_LOCAL_RESOURCE_SETTING',
])

export type FirewallFailOpenStatus = v.InferOutput<typeof FirewallFailOpenStatusSchema>

export const FirewallConfigSchema = v.pipe(
  v.partial(
    v.object({
      Id: v.intersect([
        ResourceIdSchema,
        v.pipe(v.any(), v.description('The ID of the firewall configuration.')),
      ]),
      ResourceId: v.intersect([
        ResourceIdSchema,
        v.pipe(
          v.any(),
          v.description('The ID of the VPC that this firewall configuration applies to.'),
        ),
      ]),
      OwnerId: v.intersect([
        AccountIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Web Services account ID of the owner of the VPC that this firewall configuration applies to.',
          ),
        ),
      ]),
      FirewallFailOpen: v.intersect([
        FirewallFailOpenStatusSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Determines how DNS Firewall operates during failures, for example when all traffic that is sent to DNS Firewall fails to receive a reply. </p> <ul> <li> <p>By default, fail open is disabled, which means the failure mode is closed. This approach favors security over availability. DNS Firewall returns a failure error when it is unable to properly evaluate a query. </p> </li> <li> <p>If you enable this option, the failure mode is open. This approach favors availability over security. DNS Firewall allows queries to proceed if it is unable to properly evaluate them. </p> </li> </ul> <p>This behavior is only enforced for VPCs that have at least one DNS Firewall rule group association. </p>',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'Configuration of the firewall behavior provided by DNS Firewall for a single VPC from Amazon Virtual Private Cloud (Amazon VPC). ',
  ),
)

export type FirewallConfig = v.InferOutput<typeof FirewallConfigSchema>

export const GetFirewallConfigResponseSchema = v.partial(
  v.object({
    FirewallConfig: v.intersect([
      FirewallConfigSchema,
      v.pipe(
        v.any(),
        v.description(
          'Configuration of the firewall behavior provided by DNS Firewall for a single VPC from AmazonVPC. ',
        ),
      ),
    ]),
  }),
)

export type GetFirewallConfigResponse = v.InferOutput<typeof GetFirewallConfigResponseSchema>

export const GetFirewallConfigRequestSchema = v.object({
  ResourceId: v.intersect([
    ResourceIdSchema,
    v.pipe(
      v.any(),
      v.description('The ID of the VPC from Amazon VPC that the configuration is for.'),
    ),
  ]),
})

export type GetFirewallConfigRequest = v.InferOutput<typeof GetFirewallConfigRequestSchema>

export const GetFirewallDomainListResponseSchema = v.partial(
  v.object({
    FirewallDomainList: v.intersect([
      FirewallDomainListSchema,
      v.pipe(v.any(), v.description('The domain list that you requested. ')),
    ]),
  }),
)

export type GetFirewallDomainListResponse = v.InferOutput<
  typeof GetFirewallDomainListResponseSchema
>

export const GetFirewallDomainListRequestSchema = v.object({
  FirewallDomainListId: v.intersect([
    ResourceIdSchema,
    v.pipe(v.any(), v.description('The ID of the domain list. ')),
  ]),
})

export type GetFirewallDomainListRequest = v.InferOutput<typeof GetFirewallDomainListRequestSchema>

export const GetFirewallRuleGroupResponseSchema = v.partial(
  v.object({
    FirewallRuleGroup: v.intersect([
      FirewallRuleGroupSchema,
      v.pipe(v.any(), v.description('A collection of rules used to filter DNS network traffic. ')),
    ]),
  }),
)

export type GetFirewallRuleGroupResponse = v.InferOutput<typeof GetFirewallRuleGroupResponseSchema>

export const GetFirewallRuleGroupRequestSchema = v.object({
  FirewallRuleGroupId: v.intersect([
    ResourceIdSchema,
    v.pipe(v.any(), v.description('The unique identifier of the firewall rule group. ')),
  ]),
})

export type GetFirewallRuleGroupRequest = v.InferOutput<typeof GetFirewallRuleGroupRequestSchema>

export const GetFirewallRuleGroupAssociationResponseSchema = v.partial(
  v.object({
    FirewallRuleGroupAssociation: v.intersect([
      FirewallRuleGroupAssociationSchema,
      v.pipe(v.any(), v.description('The association that you requested. ')),
    ]),
  }),
)

export type GetFirewallRuleGroupAssociationResponse = v.InferOutput<
  typeof GetFirewallRuleGroupAssociationResponseSchema
>

export const GetFirewallRuleGroupAssociationRequestSchema = v.object({
  FirewallRuleGroupAssociationId: v.intersect([
    ResourceIdSchema,
    v.pipe(v.any(), v.description('The identifier of the <a>FirewallRuleGroupAssociation</a>. ')),
  ]),
})

export type GetFirewallRuleGroupAssociationRequest = v.InferOutput<
  typeof GetFirewallRuleGroupAssociationRequestSchema
>

export const FirewallRuleGroupPolicySchema = v.pipe(v.string(), v.maxCodePoints(30000))

export type FirewallRuleGroupPolicy = v.InferOutput<typeof FirewallRuleGroupPolicySchema>

export const GetFirewallRuleGroupPolicyResponseSchema = v.partial(
  v.object({
    FirewallRuleGroupPolicy: v.intersect([
      FirewallRuleGroupPolicySchema,
      v.pipe(
        v.any(),
        v.description(
          'The Identity and Access Management (Amazon Web Services IAM) policy for sharing the specified rule group. You can use the policy to share the rule group using Resource Access Manager (RAM). ',
        ),
      ),
    ]),
  }),
)

export type GetFirewallRuleGroupPolicyResponse = v.InferOutput<
  typeof GetFirewallRuleGroupPolicyResponseSchema
>

export const GetFirewallRuleGroupPolicyRequestSchema = v.object({
  Arn: v.intersect([
    ArnSchema,
    v.pipe(v.any(), v.description('The ARN (Amazon Resource Name) for the rule group.')),
  ]),
})

export type GetFirewallRuleGroupPolicyRequest = v.InferOutput<
  typeof GetFirewallRuleGroupPolicyRequestSchema
>

export const ResolverAutodefinedReverseStatusSchema = v.picklist([
  'ENABLING',
  'ENABLED',
  'DISABLING',
  'DISABLED',
  'UPDATING_TO_USE_LOCAL_RESOURCE_SETTING',
  'USE_LOCAL_RESOURCE_SETTING',
])

export type ResolverAutodefinedReverseStatus = v.InferOutput<
  typeof ResolverAutodefinedReverseStatusSchema
>

export const ResolverConfigSchema = v.pipe(
  v.partial(
    v.object({
      Id: v.intersect([
        ResourceIdSchema,
        v.pipe(v.any(), v.description('ID for the Resolver configuration.')),
      ]),
      ResourceId: v.intersect([
        ResourceIdSchema,
        v.pipe(
          v.any(),
          v.description(
            "The ID of the Amazon Virtual Private Cloud VPC that you're configuring Resolver for.",
          ),
        ),
      ]),
      OwnerId: v.intersect([
        AccountIdSchema,
        v.pipe(
          v.any(),
          v.description('The owner account ID of the Amazon Virtual Private Cloud VPC.'),
        ),
      ]),
      AutodefinedReverse: v.intersect([
        ResolverAutodefinedReverseStatusSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p> The status of whether or not the Resolver will create autodefined rules for reverse DNS lookups. This is enabled by default. The status can be one of following:</p> <ul> <li> <p> <b>ENABLING:</b> Autodefined rules for reverse DNS lookups are being enabled but are not complete.</p> </li> <li> <p> <b>ENABLED:</b> Autodefined rules for reverse DNS lookups are enabled.</p> </li> <li> <p> <b>DISABLING:</b> Autodefined rules for reverse DNS lookups are being disabled but are not complete.</p> </li> <li> <p> <b>DISABLED:</b> Autodefined rules for reverse DNS lookups are disabled.</p> </li> </ul>',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'A complex type that contains information about a Resolver configuration for a VPC.',
  ),
)

export type ResolverConfig = v.InferOutput<typeof ResolverConfigSchema>

export const GetResolverConfigResponseSchema = v.partial(
  v.object({
    ResolverConfig: v.intersect([
      ResolverConfigSchema,
      v.pipe(
        v.any(),
        v.description(
          'Information about the behavior configuration of Route 53 Resolver behavior for the VPC you specified in the <code>GetResolverConfig</code> request.',
        ),
      ),
    ]),
  }),
)

export type GetResolverConfigResponse = v.InferOutput<typeof GetResolverConfigResponseSchema>

export const GetResolverConfigRequestSchema = v.object({
  ResourceId: v.intersect([
    ResourceIdSchema,
    v.pipe(
      v.any(),
      v.description('Resource ID of the Amazon VPC that you want to get information about.'),
    ),
  ]),
})

export type GetResolverConfigRequest = v.InferOutput<typeof GetResolverConfigRequestSchema>

export const ResolverDNSSECValidationStatusSchema = v.picklist([
  'ENABLING',
  'ENABLED',
  'DISABLING',
  'DISABLED',
  'UPDATING_TO_USE_LOCAL_RESOURCE_SETTING',
  'USE_LOCAL_RESOURCE_SETTING',
])

export type ResolverDNSSECValidationStatus = v.InferOutput<
  typeof ResolverDNSSECValidationStatusSchema
>

export const ResolverDnssecConfigSchema = v.pipe(
  v.partial(
    v.object({
      Id: v.intersect([
        ResourceIdSchema,
        v.pipe(v.any(), v.description('The ID for a configuration for DNSSEC validation.')),
      ]),
      OwnerId: v.intersect([
        AccountIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'The owner account ID of the virtual private cloud (VPC) for a configuration for DNSSEC validation.',
          ),
        ),
      ]),
      ResourceId: v.intersect([
        ResourceIdSchema,
        v.pipe(
          v.any(),
          v.description(
            "The ID of the virtual private cloud (VPC) that you're configuring the DNSSEC validation status for.",
          ),
        ),
      ]),
      ValidationStatus: v.intersect([
        ResolverDNSSECValidationStatusSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The validation status for a DNSSEC configuration. The status can be one of the following:</p> <ul> <li> <p> <b>ENABLING:</b> DNSSEC validation is being enabled but is not complete.</p> </li> <li> <p> <b>ENABLED:</b> DNSSEC validation is enabled.</p> </li> <li> <p> <b>DISABLING:</b> DNSSEC validation is being disabled but is not complete.</p> </li> <li> <p> <b>DISABLED</b> DNSSEC validation is disabled.</p> </li> </ul>',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'A complex type that contains information about a configuration for DNSSEC validation.',
  ),
)

export type ResolverDnssecConfig = v.InferOutput<typeof ResolverDnssecConfigSchema>

export const GetResolverDnssecConfigResponseSchema = v.partial(
  v.object({
    ResolverDNSSECConfig: v.intersect([
      ResolverDnssecConfigSchema,
      v.pipe(
        v.any(),
        v.description('The information about a configuration for DNSSEC validation.'),
      ),
    ]),
  }),
)

export type GetResolverDnssecConfigResponse = v.InferOutput<
  typeof GetResolverDnssecConfigResponseSchema
>

export const GetResolverDnssecConfigRequestSchema = v.object({
  ResourceId: v.intersect([
    ResourceIdSchema,
    v.pipe(
      v.any(),
      v.description('The ID of the virtual private cloud (VPC) for the DNSSEC validation status.'),
    ),
  ]),
})

export type GetResolverDnssecConfigRequest = v.InferOutput<
  typeof GetResolverDnssecConfigRequestSchema
>

export const GetResolverEndpointResponseSchema = v.partial(
  v.object({
    ResolverEndpoint: v.intersect([
      ResolverEndpointSchema,
      v.pipe(
        v.any(),
        v.description(
          'Information about the Resolver endpoint that you specified in a <code>GetResolverEndpoint</code> request.',
        ),
      ),
    ]),
  }),
)

export type GetResolverEndpointResponse = v.InferOutput<typeof GetResolverEndpointResponseSchema>

export const GetResolverEndpointRequestSchema = v.object({
  ResolverEndpointId: v.intersect([
    ResourceIdSchema,
    v.pipe(
      v.any(),
      v.description('The ID of the Resolver endpoint that you want to get information about.'),
    ),
  ]),
})

export type GetResolverEndpointRequest = v.InferOutput<typeof GetResolverEndpointRequestSchema>

export const GetResolverQueryLogConfigResponseSchema = v.partial(
  v.object({
    ResolverQueryLogConfig: v.intersect([
      ResolverQueryLogConfigSchema,
      v.pipe(
        v.any(),
        v.description(
          'Information about the Resolver query logging configuration that you specified in a <code>GetQueryLogConfig</code> request.',
        ),
      ),
    ]),
  }),
)

export type GetResolverQueryLogConfigResponse = v.InferOutput<
  typeof GetResolverQueryLogConfigResponseSchema
>

export const GetResolverQueryLogConfigRequestSchema = v.object({
  ResolverQueryLogConfigId: v.intersect([
    ResourceIdSchema,
    v.pipe(
      v.any(),
      v.description(
        'The ID of the Resolver query logging configuration that you want to get information about.',
      ),
    ),
  ]),
})

export type GetResolverQueryLogConfigRequest = v.InferOutput<
  typeof GetResolverQueryLogConfigRequestSchema
>

export const GetResolverQueryLogConfigAssociationResponseSchema = v.partial(
  v.object({
    ResolverQueryLogConfigAssociation: v.intersect([
      ResolverQueryLogConfigAssociationSchema,
      v.pipe(
        v.any(),
        v.description(
          'Information about the Resolver query logging configuration association that you specified in a <code>GetQueryLogConfigAssociation</code> request.',
        ),
      ),
    ]),
  }),
)

export type GetResolverQueryLogConfigAssociationResponse = v.InferOutput<
  typeof GetResolverQueryLogConfigAssociationResponseSchema
>

export const GetResolverQueryLogConfigAssociationRequestSchema = v.object({
  ResolverQueryLogConfigAssociationId: v.intersect([
    ResourceIdSchema,
    v.pipe(
      v.any(),
      v.description(
        'The ID of the Resolver query logging configuration association that you want to get information about.',
      ),
    ),
  ]),
})

export type GetResolverQueryLogConfigAssociationRequest = v.InferOutput<
  typeof GetResolverQueryLogConfigAssociationRequestSchema
>

export const ResolverQueryLogConfigPolicySchema = v.pipe(v.string(), v.maxCodePoints(30000))

export type ResolverQueryLogConfigPolicy = v.InferOutput<typeof ResolverQueryLogConfigPolicySchema>

export const GetResolverQueryLogConfigPolicyResponseSchema = v.partial(
  v.object({
    ResolverQueryLogConfigPolicy: v.intersect([
      ResolverQueryLogConfigPolicySchema,
      v.pipe(
        v.any(),
        v.description(
          'Information about the query logging policy for the query logging configuration that you specified in a <code>GetResolverQueryLogConfigPolicy</code> request.',
        ),
      ),
    ]),
  }),
)

export type GetResolverQueryLogConfigPolicyResponse = v.InferOutput<
  typeof GetResolverQueryLogConfigPolicyResponseSchema
>

export const GetResolverQueryLogConfigPolicyRequestSchema = v.object({
  Arn: v.intersect([
    ArnSchema,
    v.pipe(
      v.any(),
      v.description(
        'The ARN of the query logging configuration that you want to get the query logging policy for.',
      ),
    ),
  ]),
})

export type GetResolverQueryLogConfigPolicyRequest = v.InferOutput<
  typeof GetResolverQueryLogConfigPolicyRequestSchema
>

export const UnknownResourceExceptionSchema = v.any()

export type UnknownResourceException = v.InferOutput<typeof UnknownResourceExceptionSchema>

export const GetResolverRuleResponseSchema = v.partial(
  v.object({
    ResolverRule: v.intersect([
      ResolverRuleSchema,
      v.pipe(
        v.any(),
        v.description(
          'Information about the Resolver rule that you specified in a <code>GetResolverRule</code> request.',
        ),
      ),
    ]),
  }),
)

export type GetResolverRuleResponse = v.InferOutput<typeof GetResolverRuleResponseSchema>

export const GetResolverRuleRequestSchema = v.object({
  ResolverRuleId: v.intersect([
    ResourceIdSchema,
    v.pipe(
      v.any(),
      v.description('The ID of the Resolver rule that you want to get information about.'),
    ),
  ]),
})

export type GetResolverRuleRequest = v.InferOutput<typeof GetResolverRuleRequestSchema>

export const GetResolverRuleAssociationResponseSchema = v.partial(
  v.object({
    ResolverRuleAssociation: v.intersect([
      ResolverRuleAssociationSchema,
      v.pipe(
        v.any(),
        v.description(
          'Information about the Resolver rule association that you specified in a <code>GetResolverRuleAssociation</code> request.',
        ),
      ),
    ]),
  }),
)

export type GetResolverRuleAssociationResponse = v.InferOutput<
  typeof GetResolverRuleAssociationResponseSchema
>

export const GetResolverRuleAssociationRequestSchema = v.object({
  ResolverRuleAssociationId: v.intersect([
    ResourceIdSchema,
    v.pipe(
      v.any(),
      v.description(
        'The ID of the Resolver rule association that you want to get information about.',
      ),
    ),
  ]),
})

export type GetResolverRuleAssociationRequest = v.InferOutput<
  typeof GetResolverRuleAssociationRequestSchema
>

export const ResolverRulePolicySchema = v.pipe(v.string(), v.maxCodePoints(30000))

export type ResolverRulePolicy = v.InferOutput<typeof ResolverRulePolicySchema>

export const GetResolverRulePolicyResponseSchema = v.partial(
  v.object({
    ResolverRulePolicy: v.intersect([
      ResolverRulePolicySchema,
      v.pipe(
        v.any(),
        v.description(
          'The Resolver rule policy for the rule that you specified in a <code>GetResolverRulePolicy</code> request.',
        ),
      ),
    ]),
  }),
)

export type GetResolverRulePolicyResponse = v.InferOutput<
  typeof GetResolverRulePolicyResponseSchema
>

export const GetResolverRulePolicyRequestSchema = v.object({
  Arn: v.intersect([
    ArnSchema,
    v.pipe(
      v.any(),
      v.description(
        'The ID of the Resolver rule that you want to get the Resolver rule policy for.',
      ),
    ),
  ]),
})

export type GetResolverRulePolicyRequest = v.InferOutput<typeof GetResolverRulePolicyRequestSchema>

export const ImportFirewallDomainsResponseSchema = v.partial(
  v.object({
    Id: v.intersect([
      ResourceIdSchema,
      v.pipe(
        v.any(),
        v.description('The Id of the firewall domain list that DNS Firewall just updated.'),
      ),
    ]),
    Name: v.intersect([
      NameSchema,
      v.pipe(v.any(), v.description('The name of the domain list. ')),
    ]),
    Status: v.intersect([
      FirewallDomainListStatusSchema,
      v.pipe(v.any(), v.description('Status of the import request.')),
    ]),
    StatusMessage: v.intersect([
      StatusMessageSchema,
      v.pipe(
        v.any(),
        v.description('Additional information about the status of the list, if available.'),
      ),
    ]),
  }),
)

export type ImportFirewallDomainsResponse = v.InferOutput<
  typeof ImportFirewallDomainsResponseSchema
>

export const FirewallDomainImportOperationSchema = v.literal('REPLACE')

export type FirewallDomainImportOperation = v.InferOutput<
  typeof FirewallDomainImportOperationSchema
>

export const DomainListFileUrlSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1024))

export type DomainListFileUrl = v.InferOutput<typeof DomainListFileUrlSchema>

export const ImportFirewallDomainsRequestSchema = v.object({
  FirewallDomainListId: v.intersect([
    ResourceIdSchema,
    v.pipe(
      v.any(),
      v.description('The ID of the domain list that you want to modify with the import operation.'),
    ),
  ]),
  Operation: v.intersect([
    FirewallDomainImportOperationSchema,
    v.pipe(
      v.any(),
      v.description(
        'What you want DNS Firewall to do with the domains that are listed in the file. This must be set to <code>REPLACE</code>, which updates the domain list to exactly match the list in the file. ',
      ),
    ),
  ]),
  DomainFileUrl: v.intersect([
    DomainListFileUrlSchema,
    v.pipe(
      v.any(),
      v.description(
        "<p>The fully qualified URL or URI of the file stored in Amazon Simple Storage Service (Amazon S3) that contains the list of domains to import.</p> <p>The file must be in an S3 bucket that's in the same Region as your DNS Firewall. The file must be a text file and must contain a single domain per line.</p>",
      ),
    ),
  ]),
})

export type ImportFirewallDomainsRequest = v.InferOutput<typeof ImportFirewallDomainsRequestSchema>

export const NextTokenSchema = v.string()

export type NextToken = v.InferOutput<typeof NextTokenSchema>

export const FirewallConfigListSchema = v.array(FirewallConfigSchema)

export type FirewallConfigList = v.InferOutput<typeof FirewallConfigListSchema>

export const ListFirewallConfigsResponseSchema = v.partial(
  v.object({
    NextToken: v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'If objects are still available for retrieval, Resolver returns this token in the response. To retrieve the next batch of objects, provide this token in your next request.',
        ),
      ),
    ]),
    FirewallConfigs: v.intersect([
      FirewallConfigListSchema,
      v.pipe(
        v.any(),
        v.description(
          'The configurations for the firewall behavior provided by DNS Firewall for VPCs from Amazon Virtual Private Cloud (Amazon VPC). ',
        ),
      ),
    ]),
  }),
)

export type ListFirewallConfigsResponse = v.InferOutput<typeof ListFirewallConfigsResponseSchema>

export const ListFirewallConfigsMaxResultSchema = v.pipe(
  v.number(),
  v.integer(),
  v.minValue(5),
  v.maxValue(10),
)

export type ListFirewallConfigsMaxResult = v.InferOutput<typeof ListFirewallConfigsMaxResultSchema>

export const ListFirewallConfigsRequestSchema = v.partial(
  v.object({
    MaxResults: v.intersect([
      ListFirewallConfigsMaxResultSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>The maximum number of objects that you want Resolver to return for this request. If more objects are available, in the response, Resolver provides a <code>NextToken</code> value that you can use in a subsequent call to get the next batch of objects.</p> <p>If you don't specify a value for <code>MaxResults</code>, Resolver returns up to 100 objects. </p>",
        ),
      ),
    ]),
    NextToken: v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>For the first call to this list request, omit this value.</p> <p>When you request a list of objects, Resolver returns at most the number of objects specified in <code>MaxResults</code>. If more objects are available for retrieval, Resolver returns a <code>NextToken</code> value in the response. To retrieve the next batch of objects, use the token that was returned for the prior request in your next request.</p>',
        ),
      ),
    ]),
  }),
)

export type ListFirewallConfigsRequest = v.InferOutput<typeof ListFirewallConfigsRequestSchema>

export const FirewallDomainListMetadataSchema = v.pipe(
  v.partial(
    v.object({
      Id: v.intersect([
        ResourceIdSchema,
        v.pipe(v.any(), v.description('The ID of the domain list. ')),
      ]),
      Arn: v.intersect([
        ArnSchema,
        v.pipe(
          v.any(),
          v.description('The Amazon Resource Name (ARN) of the firewall domain list metadata.'),
        ),
      ]),
      Name: v.intersect([
        NameSchema,
        v.pipe(v.any(), v.description('The name of the domain list. ')),
      ]),
      CreatorRequestId: v.intersect([
        CreatorRequestIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'A unique string defined by you to identify the request. This allows you to retry failed requests without the risk of running the operation twice. This can be any unique string, for example, a timestamp. ',
          ),
        ),
      ]),
      ManagedOwnerName: v.intersect([
        ServicePrincipleSchema,
        v.pipe(
          v.any(),
          v.description(
            'The owner of the list, used only for lists that are not managed by you. For example, the managed domain list <code>AWSManagedDomainsMalwareDomainList</code> has the managed owner name <code>Route 53 Resolver DNS Firewall</code>.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    '<p>Minimal high-level information for a firewall domain list. The action <a>ListFirewallDomainLists</a> returns an array of these objects. </p> <p>To retrieve full information for a firewall domain list, call <a>GetFirewallDomainList</a> and <a>ListFirewallDomains</a>.</p>',
  ),
)

export type FirewallDomainListMetadata = v.InferOutput<typeof FirewallDomainListMetadataSchema>

export const FirewallDomainListMetadataListSchema = v.array(FirewallDomainListMetadataSchema)

export type FirewallDomainListMetadataList = v.InferOutput<
  typeof FirewallDomainListMetadataListSchema
>

export const ListFirewallDomainListsResponseSchema = v.partial(
  v.object({
    NextToken: v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'If objects are still available for retrieval, Resolver returns this token in the response. To retrieve the next batch of objects, provide this token in your next request.',
        ),
      ),
    ]),
    FirewallDomainLists: v.intersect([
      FirewallDomainListMetadataListSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>A list of the domain lists that you have defined. </p> <p>This might be a partial list of the domain lists that you've defined. For information, see <code>MaxResults</code>. </p>",
        ),
      ),
    ]),
  }),
)

export type ListFirewallDomainListsResponse = v.InferOutput<
  typeof ListFirewallDomainListsResponseSchema
>

export const MaxResultsSchema = v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100))

export type MaxResults = v.InferOutput<typeof MaxResultsSchema>

export const ListFirewallDomainListsRequestSchema = v.partial(
  v.object({
    MaxResults: v.intersect([
      MaxResultsSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>The maximum number of objects that you want Resolver to return for this request. If more objects are available, in the response, Resolver provides a <code>NextToken</code> value that you can use in a subsequent call to get the next batch of objects.</p> <p>If you don't specify a value for <code>MaxResults</code>, Resolver returns up to 100 objects. </p>",
        ),
      ),
    ]),
    NextToken: v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>For the first call to this list request, omit this value.</p> <p>When you request a list of objects, Resolver returns at most the number of objects specified in <code>MaxResults</code>. If more objects are available for retrieval, Resolver returns a <code>NextToken</code> value in the response. To retrieve the next batch of objects, use the token that was returned for the prior request in your next request.</p>',
        ),
      ),
    ]),
  }),
)

export type ListFirewallDomainListsRequest = v.InferOutput<
  typeof ListFirewallDomainListsRequestSchema
>

export const FirewallDomainNameSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255))

export type FirewallDomainName = v.InferOutput<typeof FirewallDomainNameSchema>

export const FirewallDomainsSchema = v.array(FirewallDomainNameSchema)

export type FirewallDomains = v.InferOutput<typeof FirewallDomainsSchema>

export const ListFirewallDomainsResponseSchema = v.partial(
  v.object({
    NextToken: v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'If objects are still available for retrieval, Resolver returns this token in the response. To retrieve the next batch of objects, provide this token in your next request.',
        ),
      ),
    ]),
    Domains: v.intersect([
      FirewallDomainsSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>A list of the domains in the firewall domain list. </p> <p>This might be a partial list of the domains that you've defined in the domain list. For information, see <code>MaxResults</code>. </p>",
        ),
      ),
    ]),
  }),
)

export type ListFirewallDomainsResponse = v.InferOutput<typeof ListFirewallDomainsResponseSchema>

export const ListDomainMaxResultsSchema = v.pipe(
  v.number(),
  v.integer(),
  v.minValue(1),
  v.maxValue(5000),
)

export type ListDomainMaxResults = v.InferOutput<typeof ListDomainMaxResultsSchema>

export const ListFirewallDomainsRequestSchema = v.object({
  FirewallDomainListId: v.intersect([
    ResourceIdSchema,
    v.pipe(
      v.any(),
      v.description('The ID of the domain list whose domains you want to retrieve. '),
    ),
  ]),
  MaxResults: v.optional(
    v.intersect([
      ListDomainMaxResultsSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>The maximum number of objects that you want Resolver to return for this request. If more objects are available, in the response, Resolver provides a <code>NextToken</code> value that you can use in a subsequent call to get the next batch of objects.</p> <p>If you don't specify a value for <code>MaxResults</code>, Resolver returns up to 100 objects. </p>",
        ),
      ),
    ]),
  ),
  NextToken: v.optional(
    v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>For the first call to this list request, omit this value.</p> <p>When you request a list of objects, Resolver returns at most the number of objects specified in <code>MaxResults</code>. If more objects are available for retrieval, Resolver returns a <code>NextToken</code> value in the response. To retrieve the next batch of objects, use the token that was returned for the prior request in your next request.</p>',
        ),
      ),
    ]),
  ),
})

export type ListFirewallDomainsRequest = v.InferOutput<typeof ListFirewallDomainsRequestSchema>

export const FirewallRuleGroupAssociationsSchema = v.array(FirewallRuleGroupAssociationSchema)

export type FirewallRuleGroupAssociations = v.InferOutput<
  typeof FirewallRuleGroupAssociationsSchema
>

export const ListFirewallRuleGroupAssociationsResponseSchema = v.partial(
  v.object({
    NextToken: v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'If objects are still available for retrieval, Resolver returns this token in the response. To retrieve the next batch of objects, provide this token in your next request.',
        ),
      ),
    ]),
    FirewallRuleGroupAssociations: v.intersect([
      FirewallRuleGroupAssociationsSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>A list of your firewall rule group associations.</p> <p>This might be a partial list of the associations that you have defined. For information, see <code>MaxResults</code>. </p>',
        ),
      ),
    ]),
  }),
)

export type ListFirewallRuleGroupAssociationsResponse = v.InferOutput<
  typeof ListFirewallRuleGroupAssociationsResponseSchema
>

export const ListFirewallRuleGroupAssociationsRequestSchema = v.partial(
  v.object({
    FirewallRuleGroupId: v.intersect([
      ResourceIdSchema,
      v.pipe(
        v.any(),
        v.description(
          'The unique identifier of the firewall rule group that you want to retrieve the associations for. Leave this blank to retrieve associations for any rule group. ',
        ),
      ),
    ]),
    VpcId: v.intersect([
      ResourceIdSchema,
      v.pipe(
        v.any(),
        v.description(
          'The unique identifier of the VPC that you want to retrieve the associations for. Leave this blank to retrieve associations for any VPC. ',
        ),
      ),
    ]),
    Priority: v.intersect([
      PrioritySchema,
      v.pipe(
        v.any(),
        v.description(
          'The setting that determines the processing order of the rule group among the rule groups that are associated with a single VPC. DNS Firewall filters VPC traffic starting from the rule group with the lowest numeric priority setting. ',
        ),
      ),
    ]),
    Status: v.intersect([
      FirewallRuleGroupAssociationStatusSchema,
      v.pipe(
        v.any(),
        v.description(
          "The association <code>Status</code> setting that you want DNS Firewall to filter on for the list. If you don't specify this, then DNS Firewall returns all associations, regardless of status.",
        ),
      ),
    ]),
    MaxResults: v.intersect([
      MaxResultsSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>The maximum number of objects that you want Resolver to return for this request. If more objects are available, in the response, Resolver provides a <code>NextToken</code> value that you can use in a subsequent call to get the next batch of objects.</p> <p>If you don't specify a value for <code>MaxResults</code>, Resolver returns up to 100 objects. </p>",
        ),
      ),
    ]),
    NextToken: v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>For the first call to this list request, omit this value.</p> <p>When you request a list of objects, Resolver returns at most the number of objects specified in <code>MaxResults</code>. If more objects are available for retrieval, Resolver returns a <code>NextToken</code> value in the response. To retrieve the next batch of objects, use the token that was returned for the prior request in your next request.</p>',
        ),
      ),
    ]),
  }),
)

export type ListFirewallRuleGroupAssociationsRequest = v.InferOutput<
  typeof ListFirewallRuleGroupAssociationsRequestSchema
>

export const FirewallRuleGroupMetadataSchema = v.pipe(
  v.partial(
    v.object({
      Id: v.intersect([
        ResourceIdSchema,
        v.pipe(v.any(), v.description('The ID of the rule group. ')),
      ]),
      Arn: v.intersect([
        ArnSchema,
        v.pipe(v.any(), v.description('The ARN (Amazon Resource Name) of the rule group.')),
      ]),
      Name: v.intersect([
        NameSchema,
        v.pipe(v.any(), v.description('The name of the rule group.')),
      ]),
      OwnerId: v.intersect([
        AccountIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Web Services account ID for the account that created the rule group. When a rule group is shared with your account, this is the account that has shared the rule group with you. ',
          ),
        ),
      ]),
      CreatorRequestId: v.intersect([
        CreatorRequestIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'A unique string defined by you to identify the request. This allows you to retry failed requests without the risk of running the operation twice. This can be any unique string, for example, a timestamp. ',
          ),
        ),
      ]),
      ShareStatus: v.intersect([
        ShareStatusSchema,
        v.pipe(
          v.any(),
          v.description(
            'Whether the rule group is shared with other Amazon Web Services accounts, or was shared with the current account by another Amazon Web Services account. Sharing is configured through Resource Access Manager (RAM).',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    '<p>Minimal high-level information for a firewall rule group. The action <a>ListFirewallRuleGroups</a> returns an array of these objects. </p> <p>To retrieve full information for a firewall rule group, call <a>GetFirewallRuleGroup</a> and <a>ListFirewallRules</a>.</p>',
  ),
)

export type FirewallRuleGroupMetadata = v.InferOutput<typeof FirewallRuleGroupMetadataSchema>

export const FirewallRuleGroupMetadataListSchema = v.array(FirewallRuleGroupMetadataSchema)

export type FirewallRuleGroupMetadataList = v.InferOutput<
  typeof FirewallRuleGroupMetadataListSchema
>

export const ListFirewallRuleGroupsResponseSchema = v.partial(
  v.object({
    NextToken: v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'If objects are still available for retrieval, Resolver returns this token in the response. To retrieve the next batch of objects, provide this token in your next request.',
        ),
      ),
    ]),
    FirewallRuleGroups: v.intersect([
      FirewallRuleGroupMetadataListSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>A list of your firewall rule groups.</p> <p>This might be a partial list of the rule groups that you have defined. For information, see <code>MaxResults</code>. </p>',
        ),
      ),
    ]),
  }),
)

export type ListFirewallRuleGroupsResponse = v.InferOutput<
  typeof ListFirewallRuleGroupsResponseSchema
>

export const ListFirewallRuleGroupsRequestSchema = v.partial(
  v.object({
    MaxResults: v.intersect([
      MaxResultsSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>The maximum number of objects that you want Resolver to return for this request. If more objects are available, in the response, Resolver provides a <code>NextToken</code> value that you can use in a subsequent call to get the next batch of objects.</p> <p>If you don't specify a value for <code>MaxResults</code>, Resolver returns up to 100 objects. </p>",
        ),
      ),
    ]),
    NextToken: v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>For the first call to this list request, omit this value.</p> <p>When you request a list of objects, Resolver returns at most the number of objects specified in <code>MaxResults</code>. If more objects are available for retrieval, Resolver returns a <code>NextToken</code> value in the response. To retrieve the next batch of objects, use the token that was returned for the prior request in your next request.</p>',
        ),
      ),
    ]),
  }),
)

export type ListFirewallRuleGroupsRequest = v.InferOutput<
  typeof ListFirewallRuleGroupsRequestSchema
>

export const FirewallRulesSchema = v.array(FirewallRuleSchema)

export type FirewallRules = v.InferOutput<typeof FirewallRulesSchema>

export const ListFirewallRulesResponseSchema = v.partial(
  v.object({
    NextToken: v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'If objects are still available for retrieval, Resolver returns this token in the response. To retrieve the next batch of objects, provide this token in your next request.',
        ),
      ),
    ]),
    FirewallRules: v.intersect([
      FirewallRulesSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>A list of the rules that you have defined. </p> <p>This might be a partial list of the firewall rules that you've defined. For information, see <code>MaxResults</code>. </p>",
        ),
      ),
    ]),
  }),
)

export type ListFirewallRulesResponse = v.InferOutput<typeof ListFirewallRulesResponseSchema>

export const ListFirewallRulesRequestSchema = v.object({
  FirewallRuleGroupId: v.intersect([
    ResourceIdSchema,
    v.pipe(
      v.any(),
      v.description(
        'The unique identifier of the firewall rule group that you want to retrieve the rules for. ',
      ),
    ),
  ]),
  Priority: v.optional(
    v.intersect([
      PrioritySchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>Optional additional filter for the rules to retrieve.</p> <p>The setting that determines the processing order of the rules in a rule group. DNS Firewall processes the rules in a rule group by order of priority, starting from the lowest setting.</p>',
        ),
      ),
    ]),
  ),
  Action: v.optional(
    v.intersect([
      ActionSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>Optional additional filter for the rules to retrieve.</p> <p>The action that DNS Firewall should take on a DNS query when it matches one of the domains in the rule's domain list:</p> <ul> <li> <p> <code>ALLOW</code> - Permit the request to go through.</p> </li> <li> <p> <code>ALERT</code> - Permit the request to go through but send an alert to the logs.</p> </li> <li> <p> <code>BLOCK</code> - Disallow the request. If this is specified, additional handling details are provided in the rule's <code>BlockResponse</code> setting. </p> </li> </ul>",
        ),
      ),
    ]),
  ),
  MaxResults: v.optional(
    v.intersect([
      MaxResultsSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>The maximum number of objects that you want Resolver to return for this request. If more objects are available, in the response, Resolver provides a <code>NextToken</code> value that you can use in a subsequent call to get the next batch of objects.</p> <p>If you don't specify a value for <code>MaxResults</code>, Resolver returns up to 100 objects. </p>",
        ),
      ),
    ]),
  ),
  NextToken: v.optional(
    v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>For the first call to this list request, omit this value.</p> <p>When you request a list of objects, Resolver returns at most the number of objects specified in <code>MaxResults</code>. If more objects are available for retrieval, Resolver returns a <code>NextToken</code> value in the response. To retrieve the next batch of objects, use the token that was returned for the prior request in your next request.</p>',
        ),
      ),
    ]),
  ),
})

export type ListFirewallRulesRequest = v.InferOutput<typeof ListFirewallRulesRequestSchema>

export const ResolverConfigListSchema = v.array(ResolverConfigSchema)

export type ResolverConfigList = v.InferOutput<typeof ResolverConfigListSchema>

export const ListResolverConfigsResponseSchema = v.partial(
  v.object({
    NextToken: v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>If a response includes the last of the Resolver configurations that are associated with the current Amazon Web Services account, <code>NextToken</code> doesn't appear in the response.</p> <p>If a response doesn't include the last of the configurations, you can get more configurations by submitting another <code>ListResolverConfigs</code> request. Get the value of <code>NextToken</code> that Amazon Route 53 returned in the previous response and include it in <code>NextToken</code> in the next request.</p>",
        ),
      ),
    ]),
    ResolverConfigs: v.intersect([
      ResolverConfigListSchema,
      v.pipe(
        v.any(),
        v.description(
          'An array that contains one <code>ResolverConfigs</code> element for each Resolver configuration that is associated with the current Amazon Web Services account.',
        ),
      ),
    ]),
  }),
)

export type ListResolverConfigsResponse = v.InferOutput<typeof ListResolverConfigsResponseSchema>

export const ListResolverConfigsMaxResultSchema = v.pipe(
  v.number(),
  v.integer(),
  v.minValue(5),
  v.maxValue(100),
)

export type ListResolverConfigsMaxResult = v.InferOutput<typeof ListResolverConfigsMaxResultSchema>

export const ListResolverConfigsRequestSchema = v.partial(
  v.object({
    MaxResults: v.intersect([
      ListResolverConfigsMaxResultSchema,
      v.pipe(
        v.any(),
        v.description(
          "The maximum number of Resolver configurations that you want to return in the response to a <code>ListResolverConfigs</code> request. If you don't specify a value for <code>MaxResults</code>, up to 100 Resolver configurations are returned.",
        ),
      ),
    ]),
    NextToken: v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>(Optional) If the current Amazon Web Services account has more than <code>MaxResults</code> Resolver configurations, use <code>NextToken</code> to get the second and subsequent pages of results.</p> <p>For the first <code>ListResolverConfigs</code> request, omit this value.</p> <p>For the second and subsequent requests, get the value of <code>NextToken</code> from the previous response and specify that value for <code>NextToken</code> in the request.</p>',
        ),
      ),
    ]),
  }),
)

export type ListResolverConfigsRequest = v.InferOutput<typeof ListResolverConfigsRequestSchema>

export const InvalidNextTokenExceptionSchema = v.any()

export type InvalidNextTokenException = v.InferOutput<typeof InvalidNextTokenExceptionSchema>

export const ResolverDnssecConfigListSchema = v.array(ResolverDnssecConfigSchema)

export type ResolverDnssecConfigList = v.InferOutput<typeof ResolverDnssecConfigListSchema>

export const ListResolverDnssecConfigsResponseSchema = v.partial(
  v.object({
    NextToken: v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>If a response includes the last of the DNSSEC configurations that are associated with the current Amazon Web Services account, <code>NextToken</code> doesn\'t appear in the response.</p> <p>If a response doesn\'t include the last of the configurations, you can get more configurations by submitting another <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_ListResolverDnssecConfigs.html">ListResolverDnssecConfigs</a> request. Get the value of <code>NextToken</code> that Amazon Route 53 returned in the previous response and include it in <code>NextToken</code> in the next request.</p>',
        ),
      ),
    ]),
    ResolverDnssecConfigs: v.intersect([
      ResolverDnssecConfigListSchema,
      v.pipe(
        v.any(),
        v.description(
          'An array that contains one <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_ResolverDnssecConfig.html">ResolverDnssecConfig</a> element for each configuration for DNSSEC validation that is associated with the current Amazon Web Services account.',
        ),
      ),
    ]),
  }),
)

export type ListResolverDnssecConfigsResponse = v.InferOutput<
  typeof ListResolverDnssecConfigsResponseSchema
>

export const FilterNameSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64))

export type FilterName = v.InferOutput<typeof FilterNameSchema>

export const FilterValueSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(600))

export type FilterValue = v.InferOutput<typeof FilterValueSchema>

export const FilterValuesSchema = v.array(FilterValueSchema)

export type FilterValues = v.InferOutput<typeof FilterValuesSchema>

export const FilterSchema = v.pipe(
  v.partial(
    v.object({
      Name: v.intersect([
        FilterNameSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The name of the parameter that you want to use to filter objects.</p> <p>The valid values for <code>Name</code> depend on the action that you\'re including the filter in, <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_route53resolver_ListResolverEndpoints.html">ListResolverEndpoints</a>, <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_route53resolver_ListResolverRules.html">ListResolverRules</a>, <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_route53resolver_ListResolverRuleAssociations.html">ListResolverRuleAssociations</a>, <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_route53resolver_ListResolverQueryLogConfigs.html">ListResolverQueryLogConfigs</a>, or <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_route53resolver_ListResolverQueryLogConfigAssociations.html">ListResolverQueryLogConfigAssociations</a>.</p> <note> <p>In early versions of Resolver, values for <code>Name</code> were listed as uppercase, with underscore (_) delimiters. For example, <code>CreatorRequestId</code> was originally listed as <code>CREATOR_REQUEST_ID</code>. Uppercase values for <code>Name</code> are still supported.</p> </note> <p> <b>ListResolverEndpoints</b> </p> <p>Valid values for <code>Name</code> include the following:</p> <ul> <li> <p> <code>CreatorRequestId</code>: The value that you specified when you created the Resolver endpoint.</p> </li> <li> <p> <code>Direction</code>: Whether you want to return inbound or outbound Resolver endpoints. If you specify <code>DIRECTION</code> for <code>Name</code>, specify <code>INBOUND</code> or <code>OUTBOUND</code> for <code>Values</code>.</p> </li> <li> <p> <code>HostVPCId</code>: The ID of the VPC that inbound DNS queries pass through on the way from your network to your VPCs in a region, or the VPC that outbound queries pass through on the way from your VPCs to your network. In a <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_route53resolver_CreateResolverEndpoint.html">CreateResolverEndpoint</a> request, <code>SubnetId</code> indirectly identifies the VPC. In a <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_route53resolver_GetResolverEndpoint.html">GetResolverEndpoint</a> request, the VPC ID for a Resolver endpoint is returned in the <code>HostVPCId</code> element. </p> </li> <li> <p> <code>IpAddressCount</code>: The number of IP addresses that you have associated with the Resolver endpoint.</p> </li> <li> <p> <code>Name</code>: The name of the Resolver endpoint.</p> </li> <li> <p> <code>SecurityGroupIds</code>: The IDs of the VPC security groups that you specified when you created the Resolver endpoint.</p> </li> <li> <p> <code>Status</code>: The status of the Resolver endpoint. If you specify <code>Status</code> for <code>Name</code>, specify one of the following status codes for <code>Values</code>: <code>CREATING</code>, <code>OPERATIONAL</code>, <code>UPDATING</code>, <code>AUTO_RECOVERING</code>, <code>ACTION_NEEDED</code>, or <code>DELETING</code>. For more information, see <code>Status</code> in <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_route53resolver_ResolverEndpoint.html">ResolverEndpoint</a>.</p> </li> </ul> <p> <b>ListResolverRules</b> </p> <p>Valid values for <code>Name</code> include the following:</p> <ul> <li> <p> <code>CreatorRequestId</code>: The value that you specified when you created the Resolver rule.</p> </li> <li> <p> <code>DomainName</code>: The domain name for which Resolver is forwarding DNS queries to your network. In the value that you specify for <code>Values</code>, include a trailing dot (.) after the domain name. For example, if the domain name is example.com, specify the following value. Note the "." after <code>com</code>:</p> <p> <code>example.com.</code> </p> </li> <li> <p> <code>Name</code>: The name of the Resolver rule.</p> </li> <li> <p> <code>ResolverEndpointId</code>: The ID of the Resolver endpoint that the Resolver rule is associated with.</p> <note> <p>You can filter on the Resolver endpoint only for rules that have a value of <code>FORWARD</code> for <code>RuleType</code>.</p> </note> </li> <li> <p> <code>Status</code>: The status of the Resolver rule. If you specify <code>Status</code> for <code>Name</code>, specify one of the following status codes for <code>Values</code>: <code>COMPLETE</code>, <code>DELETING</code>, <code>UPDATING</code>, or <code>FAILED</code>.</p> </li> <li> <p> <code>Type</code>: The type of the Resolver rule. If you specify <code>TYPE</code> for <code>Name</code>, specify <code>FORWARD</code> or <code>SYSTEM</code> for <code>Values</code>.</p> </li> </ul> <p> <b>ListResolverRuleAssociations</b> </p> <p>Valid values for <code>Name</code> include the following:</p> <ul> <li> <p> <code>Name</code>: The name of the Resolver rule association.</p> </li> <li> <p> <code>ResolverRuleId</code>: The ID of the Resolver rule that is associated with one or more VPCs.</p> </li> <li> <p> <code>Status</code>: The status of the Resolver rule association. If you specify <code>Status</code> for <code>Name</code>, specify one of the following status codes for <code>Values</code>: <code>CREATING</code>, <code>COMPLETE</code>, <code>DELETING</code>, or <code>FAILED</code>.</p> </li> <li> <p> <code>VPCId</code>: The ID of the VPC that the Resolver rule is associated with.</p> </li> </ul> <p> <b>ListResolverQueryLogConfigs</b> </p> <p>Valid values for <code>Name</code> include the following:</p> <ul> <li> <p> <code>Arn</code>: The ARN for the query logging configuration.</p> </li> <li> <p> <code>AssociationCount</code>: The number of VPCs that are associated with the query logging configuration.</p> </li> <li> <p> <code>CreationTime</code>: The date and time that the query logging configuration was created, in Unix time format and Coordinated Universal Time (UTC). </p> </li> <li> <p> <code>CreatorRequestId</code>: A unique string that identifies the request that created the query logging configuration.</p> </li> <li> <p> <code>Destination</code>: The Amazon Web Services service that you want to forward query logs to. Valid values include the following:</p> <ul> <li> <p> <code>S3</code> </p> </li> <li> <p> <code>CloudWatchLogs</code> </p> </li> <li> <p> <code>KinesisFirehose</code> </p> </li> </ul> </li> <li> <p> <code>DestinationArn</code>: The ARN of the location that Resolver is sending query logs to. This value can be the ARN for an S3 bucket, a CloudWatch Logs log group, or a Kinesis Data Firehose delivery stream.</p> </li> <li> <p> <code>Id</code>: The ID of the query logging configuration</p> </li> <li> <p> <code>Name</code>: The name of the query logging configuration</p> </li> <li> <p> <code>OwnerId</code>: The Amazon Web Services account ID for the account that created the query logging configuration.</p> </li> <li> <p> <code>ShareStatus</code>: An indication of whether the query logging configuration is shared with other Amazon Web Services accounts, or was shared with the current account by another Amazon Web Services account. Valid values include: <code>NOT_SHARED</code>, <code>SHARED_WITH_ME</code>, or <code>SHARED_BY_ME</code>.</p> </li> <li> <p> <code>Status</code>: The status of the query logging configuration. If you specify <code>Status</code> for <code>Name</code>, specify the applicable status code for <code>Values</code>: <code>CREATING</code>, <code>CREATED</code>, <code>DELETING</code>, or <code>FAILED</code>. For more information, see <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_route53resolver_ResolverQueryLogConfig.html#Route53Resolver-Type-route53resolver_ResolverQueryLogConfig-Status">Status</a>. </p> </li> </ul> <p> <b>ListResolverQueryLogConfigAssociations</b> </p> <p>Valid values for <code>Name</code> include the following:</p> <ul> <li> <p> <code>CreationTime</code>: The date and time that the VPC was associated with the query logging configuration, in Unix time format and Coordinated Universal Time (UTC).</p> </li> <li> <p> <code>Error</code>: If the value of <code>Status</code> is <code>FAILED</code>, specify the cause: <code>DESTINATION_NOT_FOUND</code> or <code>ACCESS_DENIED</code>.</p> </li> <li> <p> <code>Id</code>: The ID of the query logging association.</p> </li> <li> <p> <code>ResolverQueryLogConfigId</code>: The ID of the query logging configuration that a VPC is associated with.</p> </li> <li> <p> <code>ResourceId</code>: The ID of the Amazon VPC that is associated with the query logging configuration.</p> </li> <li> <p> <code>Status</code>: The status of the query logging association. If you specify <code>Status</code> for <code>Name</code>, specify the applicable status code for <code>Values</code>: <code>CREATING</code>, <code>CREATED</code>, <code>DELETING</code>, or <code>FAILED</code>. For more information, see <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_route53resolver_ResolverQueryLogConfigAssociation.html#Route53Resolver-Type-route53resolver_ResolverQueryLogConfigAssociation-Status">Status</a>. </p> </li> </ul>',
          ),
        ),
      ]),
      Values: v.intersect([
        FilterValuesSchema,
        v.pipe(
          v.any(),
          v.description(
            "When you're using a <code>List</code> operation and you want the operation to return a subset of objects, such as Resolver endpoints or Resolver rules, the value of the parameter that you want to use to filter objects. For example, to list only inbound Resolver endpoints, specify <code>Direction</code> for <code>Name</code> and specify <code>INBOUND</code> for <code>Values</code>.",
          ),
        ),
      ]),
    }),
  ),
  v.description(
    '<p>For Resolver list operations (<a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_route53resolver_ListResolverEndpoints.html">ListResolverEndpoints</a>, <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_route53resolver_ListResolverRules.html">ListResolverRules</a>, <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_route53resolver_ListResolverRuleAssociations.html">ListResolverRuleAssociations</a>, <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_route53resolver_ListResolverQueryLogConfigs.html">ListResolverQueryLogConfigs</a>, <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_route53resolver_ListResolverQueryLogConfigAssociations.html">ListResolverQueryLogConfigAssociations</a>), and <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_route53resolver_ListResolverDnssecConfigs.html">ListResolverDnssecConfigs</a>), an optional specification to return a subset of objects.</p> <p>To filter objects, such as Resolver endpoints or Resolver rules, you specify <code>Name</code> and <code>Values</code>. For example, to list only inbound Resolver endpoints, specify <code>Direction</code> for <code>Name</code> and specify <code>INBOUND</code> for <code>Values</code>. </p>',
  ),
)

export type Filter = v.InferOutput<typeof FilterSchema>

export const FiltersSchema = v.array(FilterSchema)

export type Filters = v.InferOutput<typeof FiltersSchema>

export const ListResolverDnssecConfigsRequestSchema = v.partial(
  v.object({
    MaxResults: v.intersect([
      MaxResultsSchema,
      v.pipe(
        v.any(),
        v.description(
          " <i>Optional</i>: An integer that specifies the maximum number of DNSSEC configuration results that you want Amazon Route 53 to return. If you don't specify a value for <code>MaxResults</code>, Route 53 returns up to 100 configuration per page.",
        ),
      ),
    ]),
    NextToken: v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>(Optional) If the current Amazon Web Services account has more than <code>MaxResults</code> DNSSEC configurations, use <code>NextToken</code> to get the second and subsequent pages of results.</p> <p>For the first <code>ListResolverDnssecConfigs</code> request, omit this value.</p> <p>For the second and subsequent requests, get the value of <code>NextToken</code> from the previous response and specify that value for <code>NextToken</code> in the request.</p>',
        ),
      ),
    ]),
    Filters: v.intersect([
      FiltersSchema,
      v.pipe(v.any(), v.description('An optional specification to return a subset of objects.')),
    ]),
  }),
)

export type ListResolverDnssecConfigsRequest = v.InferOutput<
  typeof ListResolverDnssecConfigsRequestSchema
>

export const IpAddressStatusSchema = v.picklist([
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
])

export type IpAddressStatus = v.InferOutput<typeof IpAddressStatusSchema>

export const IpAddressResponseSchema = v.pipe(
  v.partial(
    v.object({
      IpId: v.intersect([
        ResourceIdSchema,
        v.pipe(v.any(), v.description('The ID of one IP address.')),
      ]),
      SubnetId: v.intersect([
        SubnetIdSchema,
        v.pipe(v.any(), v.description('The ID of one subnet.')),
      ]),
      Ip: v.intersect([
        IpSchema,
        v.pipe(
          v.any(),
          v.description('One IPv4 address that the Resolver endpoint uses for DNS queries.'),
        ),
      ]),
      Ipv6: v.intersect([
        Ipv6Schema,
        v.pipe(
          v.any(),
          v.description(' One IPv6 address that the Resolver endpoint uses for DNS queries. '),
        ),
      ]),
      Status: v.intersect([
        IpAddressStatusSchema,
        v.pipe(
          v.any(),
          v.description('A status code that gives the current status of the request.'),
        ),
      ]),
      StatusMessage: v.intersect([
        StatusMessageSchema,
        v.pipe(
          v.any(),
          v.description(
            'A message that provides additional information about the status of the request.',
          ),
        ),
      ]),
      CreationTime: v.intersect([
        Rfc3339TimeStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The date and time that the IP address was created, in Unix time format and Coordinated Universal Time (UTC).',
          ),
        ),
      ]),
      ModificationTime: v.intersect([
        Rfc3339TimeStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The date and time that the IP address was last modified, in Unix time format and Coordinated Universal Time (UTC).',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'In the response to a <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_route53resolver_GetResolverEndpoint.html">GetResolverEndpoint</a> request, information about the IP addresses that the Resolver endpoint uses for DNS queries.',
  ),
)

export type IpAddressResponse = v.InferOutput<typeof IpAddressResponseSchema>

export const IpAddressesResponseSchema = v.array(IpAddressResponseSchema)

export type IpAddressesResponse = v.InferOutput<typeof IpAddressesResponseSchema>

export const ListResolverEndpointIpAddressesResponseSchema = v.partial(
  v.object({
    NextToken: v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'If the specified endpoint has more than <code>MaxResults</code> IP addresses, you can submit another <code>ListResolverEndpointIpAddresses</code> request to get the next group of IP addresses. In the next request, specify the value of <code>NextToken</code> from the previous response. ',
        ),
      ),
    ]),
    MaxResults: v.intersect([
      MaxResultsSchema,
      v.pipe(
        v.any(),
        v.description('The value that you specified for <code>MaxResults</code> in the request.'),
      ),
    ]),
    IpAddresses: v.intersect([
      IpAddressesResponseSchema,
      v.pipe(
        v.any(),
        v.description(
          'Information about the IP addresses in your VPC that DNS queries originate from (for outbound endpoints) or that you forward DNS queries to (for inbound endpoints).',
        ),
      ),
    ]),
  }),
)

export type ListResolverEndpointIpAddressesResponse = v.InferOutput<
  typeof ListResolverEndpointIpAddressesResponseSchema
>

export const ListResolverEndpointIpAddressesRequestSchema = v.object({
  ResolverEndpointId: v.intersect([
    ResourceIdSchema,
    v.pipe(
      v.any(),
      v.description('The ID of the Resolver endpoint that you want to get IP addresses for.'),
    ),
  ]),
  MaxResults: v.optional(
    v.intersect([
      MaxResultsSchema,
      v.pipe(
        v.any(),
        v.description(
          "The maximum number of IP addresses that you want to return in the response to a <code>ListResolverEndpointIpAddresses</code> request. If you don't specify a value for <code>MaxResults</code>, Resolver returns up to 100 IP addresses. ",
        ),
      ),
    ]),
  ),
  NextToken: v.optional(
    v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>For the first <code>ListResolverEndpointIpAddresses</code> request, omit this value.</p> <p>If the specified Resolver endpoint has more than <code>MaxResults</code> IP addresses, you can submit another <code>ListResolverEndpointIpAddresses</code> request to get the next group of IP addresses. In the next request, specify the value of <code>NextToken</code> from the previous response. </p>',
        ),
      ),
    ]),
  ),
})

export type ListResolverEndpointIpAddressesRequest = v.InferOutput<
  typeof ListResolverEndpointIpAddressesRequestSchema
>

export const ResolverEndpointsSchema = v.array(ResolverEndpointSchema)

export type ResolverEndpoints = v.InferOutput<typeof ResolverEndpointsSchema>

export const ListResolverEndpointsResponseSchema = v.partial(
  v.object({
    NextToken: v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'If more than <code>MaxResults</code> IP addresses match the specified criteria, you can submit another <code>ListResolverEndpoint</code> request to get the next group of results. In the next request, specify the value of <code>NextToken</code> from the previous response. ',
        ),
      ),
    ]),
    MaxResults: v.intersect([
      MaxResultsSchema,
      v.pipe(
        v.any(),
        v.description('The value that you specified for <code>MaxResults</code> in the request.'),
      ),
    ]),
    ResolverEndpoints: v.intersect([
      ResolverEndpointsSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Resolver endpoints that were created by using the current Amazon Web Services account, and that match the specified filters, if any.',
        ),
      ),
    ]),
  }),
)

export type ListResolverEndpointsResponse = v.InferOutput<
  typeof ListResolverEndpointsResponseSchema
>

export const ListResolverEndpointsRequestSchema = v.partial(
  v.object({
    MaxResults: v.intersect([
      MaxResultsSchema,
      v.pipe(
        v.any(),
        v.description(
          "The maximum number of Resolver endpoints that you want to return in the response to a <code>ListResolverEndpoints</code> request. If you don't specify a value for <code>MaxResults</code>, Resolver returns up to 100 Resolver endpoints. ",
        ),
      ),
    ]),
    NextToken: v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>For the first <code>ListResolverEndpoints</code> request, omit this value.</p> <p>If you have more than <code>MaxResults</code> Resolver endpoints, you can submit another <code>ListResolverEndpoints</code> request to get the next group of Resolver endpoints. In the next request, specify the value of <code>NextToken</code> from the previous response. </p>',
        ),
      ),
    ]),
    Filters: v.intersect([
      FiltersSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>An optional specification to return a subset of Resolver endpoints, such as all inbound Resolver endpoints.</p> <note> <p>If you submit a second or subsequent <code>ListResolverEndpoints</code> request and specify the <code>NextToken</code> parameter, you must use the same values for <code>Filters</code>, if any, as in the previous request.</p> </note>',
        ),
      ),
    ]),
  }),
)

export type ListResolverEndpointsRequest = v.InferOutput<typeof ListResolverEndpointsRequestSchema>

export const ResolverQueryLogConfigAssociationListSchema = v.array(
  ResolverQueryLogConfigAssociationSchema,
)

export type ResolverQueryLogConfigAssociationList = v.InferOutput<
  typeof ResolverQueryLogConfigAssociationListSchema
>

export const ListResolverQueryLogConfigAssociationsResponseSchema = v.partial(
  v.object({
    NextToken: v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'If there are more than <code>MaxResults</code> query logging associations, you can submit another <code>ListResolverQueryLogConfigAssociations</code> request to get the next group of associations. In the next request, specify the value of <code>NextToken</code> from the previous response. ',
        ),
      ),
    ]),
    TotalCount: v.intersect([
      CountSchema,
      v.pipe(
        v.any(),
        v.description(
          'The total number of query logging associations that were created by the current account in the specified Region. This count can differ from the number of associations that are returned in a <code>ListResolverQueryLogConfigAssociations</code> response, depending on the values that you specify in the request.',
        ),
      ),
    ]),
    TotalFilteredCount: v.intersect([
      CountSchema,
      v.pipe(
        v.any(),
        v.description(
          'The total number of query logging associations that were created by the current account in the specified Region and that match the filters that were specified in the <code>ListResolverQueryLogConfigAssociations</code> request. For the total number of associations that were created by the current account in the specified Region, see <code>TotalCount</code>.',
        ),
      ),
    ]),
    ResolverQueryLogConfigAssociations: v.intersect([
      ResolverQueryLogConfigAssociationListSchema,
      v.pipe(
        v.any(),
        v.description(
          'A list that contains one <code>ResolverQueryLogConfigAssociations</code> element for each query logging association that matches the values that you specified for <code>Filter</code>.',
        ),
      ),
    ]),
  }),
)

export type ListResolverQueryLogConfigAssociationsResponse = v.InferOutput<
  typeof ListResolverQueryLogConfigAssociationsResponseSchema
>

export const SortByKeySchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64))

export type SortByKey = v.InferOutput<typeof SortByKeySchema>

export const SortOrderSchema = v.picklist(['ASCENDING', 'DESCENDING'])

export type SortOrder = v.InferOutput<typeof SortOrderSchema>

export const ListResolverQueryLogConfigAssociationsRequestSchema = v.partial(
  v.object({
    MaxResults: v.intersect([
      MaxResultsSchema,
      v.pipe(
        v.any(),
        v.description(
          "The maximum number of query logging associations that you want to return in the response to a <code>ListResolverQueryLogConfigAssociations</code> request. If you don't specify a value for <code>MaxResults</code>, Resolver returns up to 100 query logging associations. ",
        ),
      ),
    ]),
    NextToken: v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>For the first <code>ListResolverQueryLogConfigAssociations</code> request, omit this value.</p> <p>If there are more than <code>MaxResults</code> query logging associations that match the values that you specify for <code>Filters</code>, you can submit another <code>ListResolverQueryLogConfigAssociations</code> request to get the next group of associations. In the next request, specify the value of <code>NextToken</code> from the previous response. </p>',
        ),
      ),
    ]),
    Filters: v.intersect([
      FiltersSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>An optional specification to return a subset of query logging associations.</p> <note> <p>If you submit a second or subsequent <code>ListResolverQueryLogConfigAssociations</code> request and specify the <code>NextToken</code> parameter, you must use the same values for <code>Filters</code>, if any, as in the previous request.</p> </note>',
        ),
      ),
    ]),
    SortBy: v.intersect([
      SortByKeySchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>The element that you want Resolver to sort query logging associations by. </p> <note> <p>If you submit a second or subsequent <code>ListResolverQueryLogConfigAssociations</code> request and specify the <code>NextToken</code> parameter, you must use the same value for <code>SortBy</code>, if any, as in the previous request.</p> </note> <p>Valid values include the following elements:</p> <ul> <li> <p> <code>CreationTime</code>: The ID of the query logging association.</p> </li> <li> <p> <code>Error</code>: If the value of <code>Status</code> is <code>FAILED</code>, the value of <code>Error</code> indicates the cause: </p> <ul> <li> <p> <code>DESTINATION_NOT_FOUND</code>: The specified destination (for example, an Amazon S3 bucket) was deleted.</p> </li> <li> <p> <code>ACCESS_DENIED</code>: Permissions don't allow sending logs to the destination.</p> </li> </ul> <p>If <code>Status</code> is a value other than <code>FAILED</code>, <code>ERROR</code> is null.</p> </li> <li> <p> <code>Id</code>: The ID of the query logging association</p> </li> <li> <p> <code>ResolverQueryLogConfigId</code>: The ID of the query logging configuration</p> </li> <li> <p> <code>ResourceId</code>: The ID of the VPC that is associated with the query logging configuration</p> </li> <li> <p> <code>Status</code>: The current status of the configuration. Valid values include the following:</p> <ul> <li> <p> <code>CREATING</code>: Resolver is creating an association between an Amazon VPC and a query logging configuration.</p> </li> <li> <p> <code>CREATED</code>: The association between an Amazon VPC and a query logging configuration was successfully created. Resolver is logging queries that originate in the specified VPC.</p> </li> <li> <p> <code>DELETING</code>: Resolver is deleting this query logging association.</p> </li> <li> <p> <code>FAILED</code>: Resolver either couldn't create or couldn't delete the query logging association. Here are two common causes:</p> <ul> <li> <p>The specified destination (for example, an Amazon S3 bucket) was deleted.</p> </li> <li> <p>Permissions don't allow sending logs to the destination.</p> </li> </ul> </li> </ul> </li> </ul>",
        ),
      ),
    ]),
    SortOrder: v.intersect([
      SortOrderSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>If you specified a value for <code>SortBy</code>, the order that you want query logging associations to be listed in, <code>ASCENDING</code> or <code>DESCENDING</code>.</p> <note> <p>If you submit a second or subsequent <code>ListResolverQueryLogConfigAssociations</code> request and specify the <code>NextToken</code> parameter, you must use the same value for <code>SortOrder</code>, if any, as in the previous request.</p> </note>',
        ),
      ),
    ]),
  }),
)

export type ListResolverQueryLogConfigAssociationsRequest = v.InferOutput<
  typeof ListResolverQueryLogConfigAssociationsRequestSchema
>

export const ResolverQueryLogConfigListSchema = v.array(ResolverQueryLogConfigSchema)

export type ResolverQueryLogConfigList = v.InferOutput<typeof ResolverQueryLogConfigListSchema>

export const ListResolverQueryLogConfigsResponseSchema = v.partial(
  v.object({
    NextToken: v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'If there are more than <code>MaxResults</code> query logging configurations, you can submit another <code>ListResolverQueryLogConfigs</code> request to get the next group of configurations. In the next request, specify the value of <code>NextToken</code> from the previous response. ',
        ),
      ),
    ]),
    TotalCount: v.intersect([
      CountSchema,
      v.pipe(
        v.any(),
        v.description(
          'The total number of query logging configurations that were created by the current account in the specified Region. This count can differ from the number of query logging configurations that are returned in a <code>ListResolverQueryLogConfigs</code> response, depending on the values that you specify in the request.',
        ),
      ),
    ]),
    TotalFilteredCount: v.intersect([
      CountSchema,
      v.pipe(
        v.any(),
        v.description(
          'The total number of query logging configurations that were created by the current account in the specified Region and that match the filters that were specified in the <code>ListResolverQueryLogConfigs</code> request. For the total number of query logging configurations that were created by the current account in the specified Region, see <code>TotalCount</code>.',
        ),
      ),
    ]),
    ResolverQueryLogConfigs: v.intersect([
      ResolverQueryLogConfigListSchema,
      v.pipe(
        v.any(),
        v.description(
          'A list that contains one <code>ResolverQueryLogConfig</code> element for each query logging configuration that matches the values that you specified for <code>Filter</code>.',
        ),
      ),
    ]),
  }),
)

export type ListResolverQueryLogConfigsResponse = v.InferOutput<
  typeof ListResolverQueryLogConfigsResponseSchema
>

export const ListResolverQueryLogConfigsRequestSchema = v.partial(
  v.object({
    MaxResults: v.intersect([
      MaxResultsSchema,
      v.pipe(
        v.any(),
        v.description(
          "The maximum number of query logging configurations that you want to return in the response to a <code>ListResolverQueryLogConfigs</code> request. If you don't specify a value for <code>MaxResults</code>, Resolver returns up to 100 query logging configurations. ",
        ),
      ),
    ]),
    NextToken: v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>For the first <code>ListResolverQueryLogConfigs</code> request, omit this value.</p> <p>If there are more than <code>MaxResults</code> query logging configurations that match the values that you specify for <code>Filters</code>, you can submit another <code>ListResolverQueryLogConfigs</code> request to get the next group of configurations. In the next request, specify the value of <code>NextToken</code> from the previous response. </p>',
        ),
      ),
    ]),
    Filters: v.intersect([
      FiltersSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>An optional specification to return a subset of query logging configurations.</p> <note> <p>If you submit a second or subsequent <code>ListResolverQueryLogConfigs</code> request and specify the <code>NextToken</code> parameter, you must use the same values for <code>Filters</code>, if any, as in the previous request.</p> </note>',
        ),
      ),
    ]),
    SortBy: v.intersect([
      SortByKeySchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>The element that you want Resolver to sort query logging configurations by. </p> <note> <p>If you submit a second or subsequent <code>ListResolverQueryLogConfigs</code> request and specify the <code>NextToken</code> parameter, you must use the same value for <code>SortBy</code>, if any, as in the previous request.</p> </note> <p>Valid values include the following elements:</p> <ul> <li> <p> <code>Arn</code>: The ARN of the query logging configuration</p> </li> <li> <p> <code>AssociationCount</code>: The number of VPCs that are associated with the specified configuration </p> </li> <li> <p> <code>CreationTime</code>: The date and time that Resolver returned when the configuration was created</p> </li> <li> <p> <code>CreatorRequestId</code>: The value that was specified for <code>CreatorRequestId</code> when the configuration was created</p> </li> <li> <p> <code>DestinationArn</code>: The location that logs are sent to</p> </li> <li> <p> <code>Id</code>: The ID of the configuration</p> </li> <li> <p> <code>Name</code>: The name of the configuration</p> </li> <li> <p> <code>OwnerId</code>: The Amazon Web Services account number of the account that created the configuration</p> </li> <li> <p> <code>ShareStatus</code>: Whether the configuration is shared with other Amazon Web Services accounts or shared with the current account by another Amazon Web Services account. Sharing is configured through Resource Access Manager (RAM).</p> </li> <li> <p> <code>Status</code>: The current status of the configuration. Valid values include the following:</p> <ul> <li> <p> <code>CREATING</code>: Resolver is creating the query logging configuration.</p> </li> <li> <p> <code>CREATED</code>: The query logging configuration was successfully created. Resolver is logging queries that originate in the specified VPC.</p> </li> <li> <p> <code>DELETING</code>: Resolver is deleting this query logging configuration.</p> </li> <li> <p> <code>FAILED</code>: Resolver either couldn't create or couldn't delete the query logging configuration. Here are two common causes:</p> <ul> <li> <p>The specified destination (for example, an Amazon S3 bucket) was deleted.</p> </li> <li> <p>Permissions don't allow sending logs to the destination.</p> </li> </ul> </li> </ul> </li> </ul>",
        ),
      ),
    ]),
    SortOrder: v.intersect([
      SortOrderSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>If you specified a value for <code>SortBy</code>, the order that you want query logging configurations to be listed in, <code>ASCENDING</code> or <code>DESCENDING</code>.</p> <note> <p>If you submit a second or subsequent <code>ListResolverQueryLogConfigs</code> request and specify the <code>NextToken</code> parameter, you must use the same value for <code>SortOrder</code>, if any, as in the previous request.</p> </note>',
        ),
      ),
    ]),
  }),
)

export type ListResolverQueryLogConfigsRequest = v.InferOutput<
  typeof ListResolverQueryLogConfigsRequestSchema
>

export const ResolverRuleAssociationsSchema = v.array(ResolverRuleAssociationSchema)

export type ResolverRuleAssociations = v.InferOutput<typeof ResolverRuleAssociationsSchema>

export const ListResolverRuleAssociationsResponseSchema = v.partial(
  v.object({
    NextToken: v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'If more than <code>MaxResults</code> rule associations match the specified criteria, you can submit another <code>ListResolverRuleAssociation</code> request to get the next group of results. In the next request, specify the value of <code>NextToken</code> from the previous response. ',
        ),
      ),
    ]),
    MaxResults: v.intersect([
      MaxResultsSchema,
      v.pipe(
        v.any(),
        v.description('The value that you specified for <code>MaxResults</code> in the request.'),
      ),
    ]),
    ResolverRuleAssociations: v.intersect([
      ResolverRuleAssociationsSchema,
      v.pipe(
        v.any(),
        v.description(
          'The associations that were created between Resolver rules and VPCs using the current Amazon Web Services account, and that match the specified filters, if any.',
        ),
      ),
    ]),
  }),
)

export type ListResolverRuleAssociationsResponse = v.InferOutput<
  typeof ListResolverRuleAssociationsResponseSchema
>

export const ListResolverRuleAssociationsRequestSchema = v.partial(
  v.object({
    MaxResults: v.intersect([
      MaxResultsSchema,
      v.pipe(
        v.any(),
        v.description(
          "The maximum number of rule associations that you want to return in the response to a <code>ListResolverRuleAssociations</code> request. If you don't specify a value for <code>MaxResults</code>, Resolver returns up to 100 rule associations. ",
        ),
      ),
    ]),
    NextToken: v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>For the first <code>ListResolverRuleAssociation</code> request, omit this value.</p> <p>If you have more than <code>MaxResults</code> rule associations, you can submit another <code>ListResolverRuleAssociation</code> request to get the next group of rule associations. In the next request, specify the value of <code>NextToken</code> from the previous response. </p>',
        ),
      ),
    ]),
    Filters: v.intersect([
      FiltersSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>An optional specification to return a subset of Resolver rules, such as Resolver rules that are associated with the same VPC ID.</p> <note> <p>If you submit a second or subsequent <code>ListResolverRuleAssociations</code> request and specify the <code>NextToken</code> parameter, you must use the same values for <code>Filters</code>, if any, as in the previous request.</p> </note>',
        ),
      ),
    ]),
  }),
)

export type ListResolverRuleAssociationsRequest = v.InferOutput<
  typeof ListResolverRuleAssociationsRequestSchema
>

export const ResolverRulesSchema = v.array(ResolverRuleSchema)

export type ResolverRules = v.InferOutput<typeof ResolverRulesSchema>

export const ListResolverRulesResponseSchema = v.partial(
  v.object({
    NextToken: v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'If more than <code>MaxResults</code> Resolver rules match the specified criteria, you can submit another <code>ListResolverRules</code> request to get the next group of results. In the next request, specify the value of <code>NextToken</code> from the previous response. ',
        ),
      ),
    ]),
    MaxResults: v.intersect([
      MaxResultsSchema,
      v.pipe(
        v.any(),
        v.description('The value that you specified for <code>MaxResults</code> in the request.'),
      ),
    ]),
    ResolverRules: v.intersect([
      ResolverRulesSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Resolver rules that were created using the current Amazon Web Services account and that match the specified filters, if any.',
        ),
      ),
    ]),
  }),
)

export type ListResolverRulesResponse = v.InferOutput<typeof ListResolverRulesResponseSchema>

export const ListResolverRulesRequestSchema = v.partial(
  v.object({
    MaxResults: v.intersect([
      MaxResultsSchema,
      v.pipe(
        v.any(),
        v.description(
          "The maximum number of Resolver rules that you want to return in the response to a <code>ListResolverRules</code> request. If you don't specify a value for <code>MaxResults</code>, Resolver returns up to 100 Resolver rules.",
        ),
      ),
    ]),
    NextToken: v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>For the first <code>ListResolverRules</code> request, omit this value.</p> <p>If you have more than <code>MaxResults</code> Resolver rules, you can submit another <code>ListResolverRules</code> request to get the next group of Resolver rules. In the next request, specify the value of <code>NextToken</code> from the previous response. </p>',
        ),
      ),
    ]),
    Filters: v.intersect([
      FiltersSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>An optional specification to return a subset of Resolver rules, such as all Resolver rules that are associated with the same Resolver endpoint.</p> <note> <p>If you submit a second or subsequent <code>ListResolverRules</code> request and specify the <code>NextToken</code> parameter, you must use the same values for <code>Filters</code>, if any, as in the previous request.</p> </note>',
        ),
      ),
    ]),
  }),
)

export type ListResolverRulesRequest = v.InferOutput<typeof ListResolverRulesRequestSchema>

export const ListTagsForResourceResponseSchema = v.partial(
  v.object({
    Tags: v.intersect([
      TagListSchema,
      v.pipe(
        v.any(),
        v.description(
          'The tags that are associated with the resource that you specified in the <code>ListTagsForResource</code> request.',
        ),
      ),
    ]),
    NextToken: v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'If more than <code>MaxResults</code> tags match the specified criteria, you can submit another <code>ListTagsForResource</code> request to get the next group of results. In the next request, specify the value of <code>NextToken</code> from the previous response. ',
        ),
      ),
    ]),
  }),
)

export type ListTagsForResourceResponse = v.InferOutput<typeof ListTagsForResourceResponseSchema>

export const ListTagsForResourceRequestSchema = v.object({
  ResourceArn: v.intersect([
    ArnSchema,
    v.pipe(
      v.any(),
      v.description(
        'The Amazon Resource Name (ARN) for the resource that you want to list tags for.',
      ),
    ),
  ]),
  MaxResults: v.optional(
    v.intersect([
      MaxResultsSchema,
      v.pipe(
        v.any(),
        v.description(
          "The maximum number of tags that you want to return in the response to a <code>ListTagsForResource</code> request. If you don't specify a value for <code>MaxResults</code>, Resolver returns up to 100 tags.",
        ),
      ),
    ]),
  ),
  NextToken: v.optional(
    v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>For the first <code>ListTagsForResource</code> request, omit this value.</p> <p>If you have more than <code>MaxResults</code> tags, you can submit another <code>ListTagsForResource</code> request to get the next group of tags for the resource. In the next request, specify the value of <code>NextToken</code> from the previous response. </p>',
        ),
      ),
    ]),
  ),
})

export type ListTagsForResourceRequest = v.InferOutput<typeof ListTagsForResourceRequestSchema>

export const BooleanSchema = v.boolean()

export type Boolean = v.InferOutput<typeof BooleanSchema>

export const PutFirewallRuleGroupPolicyResponseSchema = v.partial(
  v.object({ ReturnValue: v.intersect([BooleanSchema, v.pipe(v.any(), v.description('<p/>'))]) }),
)

export type PutFirewallRuleGroupPolicyResponse = v.InferOutput<
  typeof PutFirewallRuleGroupPolicyResponseSchema
>

export const PutFirewallRuleGroupPolicyRequestSchema = v.object({
  Arn: v.intersect([
    ArnSchema,
    v.pipe(
      v.any(),
      v.description('The ARN (Amazon Resource Name) for the rule group that you want to share.'),
    ),
  ]),
  FirewallRuleGroupPolicy: v.intersect([
    FirewallRuleGroupPolicySchema,
    v.pipe(
      v.any(),
      v.description(
        'The Identity and Access Management (Amazon Web Services IAM) policy to attach to the rule group.',
      ),
    ),
  ]),
})

export type PutFirewallRuleGroupPolicyRequest = v.InferOutput<
  typeof PutFirewallRuleGroupPolicyRequestSchema
>

export const PutResolverQueryLogConfigPolicyResponseSchema = v.pipe(
  v.partial(
    v.object({
      ReturnValue: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            'Whether the <code>PutResolverQueryLogConfigPolicy</code> request was successful.',
          ),
        ),
      ]),
    }),
  ),
  v.description('The response to a <code>PutResolverQueryLogConfigPolicy</code> request.'),
)

export type PutResolverQueryLogConfigPolicyResponse = v.InferOutput<
  typeof PutResolverQueryLogConfigPolicyResponseSchema
>

export const PutResolverQueryLogConfigPolicyRequestSchema = v.object({
  Arn: v.intersect([
    ArnSchema,
    v.pipe(
      v.any(),
      v.description(
        'The Amazon Resource Name (ARN) of the account that you want to share rules with.',
      ),
    ),
  ]),
  ResolverQueryLogConfigPolicy: v.intersect([
    ResolverQueryLogConfigPolicySchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>An Identity and Access Management policy statement that lists the query logging configurations that you want to share with another Amazon Web Services account and the operations that you want the account to be able to perform. You can specify the following operations in the <code>Actions</code> section of the statement:</p> <ul> <li> <p> <code>route53resolver:AssociateResolverQueryLogConfig</code> </p> </li> <li> <p> <code>route53resolver:DisassociateResolverQueryLogConfig</code> </p> </li> <li> <p> <code>route53resolver:ListResolverQueryLogConfigAssociations</code> </p> </li> <li> <p> <code>route53resolver:ListResolverQueryLogConfigs</code> </p> </li> </ul> <p>In the <code>Resource</code> section of the statement, you specify the ARNs for the query logging configurations that you want to share with the account that you specified in <code>Arn</code>. </p>',
      ),
    ),
  ]),
})

export type PutResolverQueryLogConfigPolicyRequest = v.InferOutput<
  typeof PutResolverQueryLogConfigPolicyRequestSchema
>

export const InvalidPolicyDocumentSchema = v.any()

export type InvalidPolicyDocument = v.InferOutput<typeof InvalidPolicyDocumentSchema>

export const PutResolverRulePolicyResponseSchema = v.pipe(
  v.partial(
    v.object({
      ReturnValue: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description('Whether the <code>PutResolverRulePolicy</code> request was successful.'),
        ),
      ]),
    }),
  ),
  v.description('The response to a <code>PutResolverRulePolicy</code> request.'),
)

export type PutResolverRulePolicyResponse = v.InferOutput<
  typeof PutResolverRulePolicyResponseSchema
>

export const PutResolverRulePolicyRequestSchema = v.object({
  Arn: v.intersect([
    ArnSchema,
    v.pipe(
      v.any(),
      v.description(
        'The Amazon Resource Name (ARN) of the rule that you want to share with another account.',
      ),
    ),
  ]),
  ResolverRulePolicy: v.intersect([
    ResolverRulePolicySchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>An Identity and Access Management policy statement that lists the rules that you want to share with another Amazon Web Services account and the operations that you want the account to be able to perform. You can specify the following operations in the <code>Action</code> section of the statement:</p> <ul> <li> <p> <code>route53resolver:GetResolverRule</code> </p> </li> <li> <p> <code>route53resolver:AssociateResolverRule</code> </p> </li> <li> <p> <code>route53resolver:DisassociateResolverRule</code> </p> </li> <li> <p> <code>route53resolver:ListResolverRules</code> </p> </li> <li> <p> <code>route53resolver:ListResolverRuleAssociations</code> </p> </li> </ul> <p>In the <code>Resource</code> section of the statement, specify the ARN for the rule that you want to share with another account. Specify the same ARN that you specified in <code>Arn</code>.</p>',
      ),
    ),
  ]),
})

export type PutResolverRulePolicyRequest = v.InferOutput<typeof PutResolverRulePolicyRequestSchema>

export const TagResourceResponseSchema = v.partial(v.object({}))

export type TagResourceResponse = v.InferOutput<typeof TagResourceResponseSchema>

export const TagResourceRequestSchema = v.object({
  ResourceArn: v.intersect([
    ArnSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The Amazon Resource Name (ARN) for the resource that you want to add tags to. To get the ARN for a resource, use the applicable <code>Get</code> or <code>List</code> command: </p> <ul> <li> <p> <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_route53resolver_GetResolverEndpoint.html">GetResolverEndpoint</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_route53resolver_GetResolverRule.html">GetResolverRule</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_route53resolver_GetResolverRuleAssociation.html">GetResolverRuleAssociation</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_route53resolver_ListResolverEndpoints.html">ListResolverEndpoints</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_route53resolver_ListResolverRuleAssociations.html">ListResolverRuleAssociations</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_route53resolver_ListResolverRules.html">ListResolverRules</a> </p> </li> </ul>',
      ),
    ),
  ]),
  Tags: v.intersect([
    TagListSchema,
    v.pipe(v.any(), v.description('The tags that you want to add to the specified resource.')),
  ]),
})

export type TagResourceRequest = v.InferOutput<typeof TagResourceRequestSchema>

export const InvalidTagExceptionSchema = v.any()

export type InvalidTagException = v.InferOutput<typeof InvalidTagExceptionSchema>

export const UntagResourceResponseSchema = v.partial(v.object({}))

export type UntagResourceResponse = v.InferOutput<typeof UntagResourceResponseSchema>

export const TagKeyListSchema = v.pipe(v.array(TagKeySchema), v.maxLength(200))

export type TagKeyList = v.InferOutput<typeof TagKeyListSchema>

export const UntagResourceRequestSchema = v.object({
  ResourceArn: v.intersect([
    ArnSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The Amazon Resource Name (ARN) for the resource that you want to remove tags from. To get the ARN for a resource, use the applicable <code>Get</code> or <code>List</code> command: </p> <ul> <li> <p> <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_route53resolver_GetResolverEndpoint.html">GetResolverEndpoint</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_route53resolver_GetResolverRule.html">GetResolverRule</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_route53resolver_GetResolverRuleAssociation.html">GetResolverRuleAssociation</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_route53resolver_ListResolverEndpoints.html">ListResolverEndpoints</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_route53resolver_ListResolverRuleAssociations.html">ListResolverRuleAssociations</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_route53resolver_ListResolverRules.html">ListResolverRules</a> </p> </li> </ul>',
      ),
    ),
  ]),
  TagKeys: v.intersect([
    TagKeyListSchema,
    v.pipe(v.any(), v.description('The tags that you want to remove to the specified resource.')),
  ]),
})

export type UntagResourceRequest = v.InferOutput<typeof UntagResourceRequestSchema>

export const UpdateFirewallConfigResponseSchema = v.partial(
  v.object({
    FirewallConfig: v.intersect([
      FirewallConfigSchema,
      v.pipe(
        v.any(),
        v.description(
          'Configuration of the firewall behavior provided by DNS Firewall for a single VPC. ',
        ),
      ),
    ]),
  }),
)

export type UpdateFirewallConfigResponse = v.InferOutput<typeof UpdateFirewallConfigResponseSchema>

export const UpdateFirewallConfigRequestSchema = v.object({
  ResourceId: v.intersect([
    ResourceIdSchema,
    v.pipe(v.any(), v.description('The ID of the VPC that the configuration is for.')),
  ]),
  FirewallFailOpen: v.intersect([
    FirewallFailOpenStatusSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>Determines how Route 53 Resolver handles queries during failures, for example when all traffic that is sent to DNS Firewall fails to receive a reply. </p> <ul> <li> <p>By default, fail open is disabled, which means the failure mode is closed. This approach favors security over availability. DNS Firewall blocks queries that it is unable to evaluate properly. </p> </li> <li> <p>If you enable this option, the failure mode is open. This approach favors availability over security. DNS Firewall allows queries to proceed if it is unable to properly evaluate them. </p> </li> </ul> <p>This behavior is only enforced for VPCs that have at least one DNS Firewall rule group association. </p>',
      ),
    ),
  ]),
})

export type UpdateFirewallConfigRequest = v.InferOutput<typeof UpdateFirewallConfigRequestSchema>

export const UpdateFirewallDomainsResponseSchema = v.partial(
  v.object({
    Id: v.intersect([
      ResourceIdSchema,
      v.pipe(
        v.any(),
        v.description('The ID of the firewall domain list that DNS Firewall just updated.'),
      ),
    ]),
    Name: v.intersect([
      NameSchema,
      v.pipe(v.any(), v.description('The name of the domain list. ')),
    ]),
    Status: v.intersect([
      FirewallDomainListStatusSchema,
      v.pipe(v.any(), v.description('Status of the <code>UpdateFirewallDomains</code> request.')),
    ]),
    StatusMessage: v.intersect([
      StatusMessageSchema,
      v.pipe(
        v.any(),
        v.description('Additional information about the status of the list, if available.'),
      ),
    ]),
  }),
)

export type UpdateFirewallDomainsResponse = v.InferOutput<
  typeof UpdateFirewallDomainsResponseSchema
>

export const FirewallDomainUpdateOperationSchema = v.picklist(['ADD', 'REMOVE', 'REPLACE'])

export type FirewallDomainUpdateOperation = v.InferOutput<
  typeof FirewallDomainUpdateOperationSchema
>

export const UpdateFirewallDomainsRequestSchema = v.object({
  FirewallDomainListId: v.intersect([
    ResourceIdSchema,
    v.pipe(v.any(), v.description('The ID of the domain list whose domains you want to update. ')),
  ]),
  Operation: v.intersect([
    FirewallDomainUpdateOperationSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>What you want DNS Firewall to do with the domains that you are providing: </p> <ul> <li> <p> <code>ADD</code> - Add the domains to the ones that are already in the domain list. </p> </li> <li> <p> <code>REMOVE</code> - Search the domain list for the domains and remove them from the list.</p> </li> <li> <p> <code>REPLACE</code> - Update the domain list to exactly match the list that you are providing. </p> </li> </ul>',
      ),
    ),
  ]),
  Domains: v.intersect([
    FirewallDomainsSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>A list of domains to use in the update operation.</p> <important> <p>There is a limit of 1000 domains per request.</p> </important> <p>Each domain specification in your domain list must satisfy the following requirements: </p> <ul> <li> <p>It can optionally start with <code>*</code> (asterisk).</p> </li> <li> <p>With the exception of the optional starting asterisk, it must only contain the following characters: <code>A-Z</code>, <code>a-z</code>, <code>0-9</code>, <code>-</code> (hyphen).</p> </li> <li> <p>It must be from 1-255 characters in length. </p> </li> </ul>',
      ),
    ),
  ]),
})

export type UpdateFirewallDomainsRequest = v.InferOutput<typeof UpdateFirewallDomainsRequestSchema>

export const UpdateFirewallRuleResponseSchema = v.partial(
  v.object({
    FirewallRule: v.intersect([
      FirewallRuleSchema,
      v.pipe(v.any(), v.description('The firewall rule that you just updated. ')),
    ]),
  }),
)

export type UpdateFirewallRuleResponse = v.InferOutput<typeof UpdateFirewallRuleResponseSchema>

export const UpdateFirewallRuleRequestSchema = v.object({
  FirewallRuleGroupId: v.intersect([
    ResourceIdSchema,
    v.pipe(
      v.any(),
      v.description('The unique identifier of the firewall rule group for the rule. '),
    ),
  ]),
  FirewallDomainListId: v.intersect([
    ResourceIdSchema,
    v.pipe(v.any(), v.description('The ID of the domain list to use in the rule. ')),
  ]),
  Priority: v.optional(
    v.intersect([
      PrioritySchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The setting that determines the processing order of the rule in the rule group. DNS Firewall processes the rules in a rule group by order of priority, starting from the lowest setting.</p> <p>You must specify a unique priority for each rule in a rule group. To make it easier to insert rules later, leave space between the numbers, for example, use 100, 200, and so on. You can change the priority setting for the rules in a rule group at any time.</p>',
        ),
      ),
    ]),
  ),
  Action: v.optional(
    v.intersect([
      ActionSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>The action that DNS Firewall should take on a DNS query when it matches one of the domains in the rule's domain list:</p> <ul> <li> <p> <code>ALLOW</code> - Permit the request to go through.</p> </li> <li> <p> <code>ALERT</code> - Permit the request to go through but send an alert to the logs.</p> </li> <li> <p> <code>BLOCK</code> - Disallow the request. This option requires additional details in the rule's <code>BlockResponse</code>. </p> </li> </ul>",
        ),
      ),
    ]),
  ),
  BlockResponse: v.optional(
    v.intersect([
      BlockResponseSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>The way that you want DNS Firewall to block the request. Used for the rule action setting <code>BLOCK</code>.</p> <ul> <li> <p> <code>NODATA</code> - Respond indicating that the query was successful, but no response is available for it.</p> </li> <li> <p> <code>NXDOMAIN</code> - Respond indicating that the domain name that's in the query doesn't exist.</p> </li> <li> <p> <code>OVERRIDE</code> - Provide a custom override in the response. This option requires custom handling details in the rule's <code>BlockOverride*</code> settings. </p> </li> </ul>",
        ),
      ),
    ]),
  ),
  BlockOverrideDomain: v.optional(
    v.intersect([
      BlockOverrideDomainSchema,
      v.pipe(
        v.any(),
        v.description(
          'The custom DNS record to send back in response to the query. Used for the rule action <code>BLOCK</code> with a <code>BlockResponse</code> setting of <code>OVERRIDE</code>.',
        ),
      ),
    ]),
  ),
  BlockOverrideDnsType: v.optional(
    v.intersect([
      BlockOverrideDnsTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          "The DNS record's type. This determines the format of the record value that you provided in <code>BlockOverrideDomain</code>. Used for the rule action <code>BLOCK</code> with a <code>BlockResponse</code> setting of <code>OVERRIDE</code>.",
        ),
      ),
    ]),
  ),
  BlockOverrideTtl: v.optional(
    v.intersect([
      BlockOverrideTtlSchema,
      v.pipe(
        v.any(),
        v.description(
          'The recommended amount of time, in seconds, for the DNS resolver or web browser to cache the provided override record. Used for the rule action <code>BLOCK</code> with a <code>BlockResponse</code> setting of <code>OVERRIDE</code>.',
        ),
      ),
    ]),
  ),
  Name: v.optional(
    v.intersect([NameSchema, v.pipe(v.any(), v.description('The name of the rule.'))]),
  ),
})

export type UpdateFirewallRuleRequest = v.InferOutput<typeof UpdateFirewallRuleRequestSchema>

export const UpdateFirewallRuleGroupAssociationResponseSchema = v.partial(
  v.object({
    FirewallRuleGroupAssociation: v.intersect([
      FirewallRuleGroupAssociationSchema,
      v.pipe(v.any(), v.description('The association that you just updated. ')),
    ]),
  }),
)

export type UpdateFirewallRuleGroupAssociationResponse = v.InferOutput<
  typeof UpdateFirewallRuleGroupAssociationResponseSchema
>

export const UpdateFirewallRuleGroupAssociationRequestSchema = v.object({
  FirewallRuleGroupAssociationId: v.intersect([
    ResourceIdSchema,
    v.pipe(v.any(), v.description('The identifier of the <a>FirewallRuleGroupAssociation</a>. ')),
  ]),
  Priority: v.optional(
    v.intersect([
      PrioritySchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The setting that determines the processing order of the rule group among the rule groups that you associate with the specified VPC. DNS Firewall filters VPC traffic starting from the rule group with the lowest numeric priority setting. </p> <p>You must specify a unique priority for each rule group that you associate with a single VPC. To make it easier to insert rule groups later, leave space between the numbers, for example, use 100, 200, and so on. You can change the priority setting for a rule group association after you create it.</p>',
        ),
      ),
    ]),
  ),
  MutationProtection: v.optional(
    v.intersect([
      MutationProtectionStatusSchema,
      v.pipe(
        v.any(),
        v.description(
          'If enabled, this setting disallows modification or removal of the association, to help prevent against accidentally altering DNS firewall protections. ',
        ),
      ),
    ]),
  ),
  Name: v.optional(
    v.intersect([
      NameSchema,
      v.pipe(v.any(), v.description('The name of the rule group association.')),
    ]),
  ),
})

export type UpdateFirewallRuleGroupAssociationRequest = v.InferOutput<
  typeof UpdateFirewallRuleGroupAssociationRequestSchema
>

export const UpdateResolverConfigResponseSchema = v.partial(
  v.object({
    ResolverConfig: v.intersect([
      ResolverConfigSchema,
      v.pipe(
        v.any(),
        v.description('An array that contains settings for the specified Resolver configuration.'),
      ),
    ]),
  }),
)

export type UpdateResolverConfigResponse = v.InferOutput<typeof UpdateResolverConfigResponseSchema>

export const AutodefinedReverseFlagSchema = v.picklist([
  'ENABLE',
  'DISABLE',
  'USE_LOCAL_RESOURCE_SETTING',
])

export type AutodefinedReverseFlag = v.InferOutput<typeof AutodefinedReverseFlagSchema>

export const UpdateResolverConfigRequestSchema = v.object({
  ResourceId: v.intersect([
    ResourceIdSchema,
    v.pipe(
      v.any(),
      v.description(
        'Resource ID of the Amazon VPC that you want to update the Resolver configuration for.',
      ),
    ),
  ]),
  AutodefinedReverseFlag: v.intersect([
    AutodefinedReverseFlagSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>Indicates whether or not the Resolver will create autodefined rules for reverse DNS lookups. This is enabled by default. Disabling this option will also affect EC2-Classic instances using ClassicLink. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/vpc-classiclink.html">ClassicLink</a> in the <i>Amazon EC2 guide</i>.</p> <important> <p>We are retiring EC2-Classic on August 15, 2022. We recommend that you migrate from EC2-Classic to a VPC. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/vpc-migrate.html">Migrate from EC2-Classic to a VPC</a> in the <i>Amazon EC2 guide</i> and the blog <a href="http://aws.amazon.com/blogs/aws/ec2-classic-is-retiring-heres-how-to-prepare/">EC2-Classic Networking is Retiring – Here’s How to Prepare</a>.</p> </important> <note> <p>It can take some time for the status change to be completed.</p> </note> <p/>',
      ),
    ),
  ]),
})

export type UpdateResolverConfigRequest = v.InferOutput<typeof UpdateResolverConfigRequestSchema>

export const UpdateResolverDnssecConfigResponseSchema = v.partial(
  v.object({
    ResolverDNSSECConfig: v.intersect([
      ResolverDnssecConfigSchema,
      v.pipe(
        v.any(),
        v.description(
          'A complex type that contains settings for the specified DNSSEC configuration.',
        ),
      ),
    ]),
  }),
)

export type UpdateResolverDnssecConfigResponse = v.InferOutput<
  typeof UpdateResolverDnssecConfigResponseSchema
>

export const ValidationSchema = v.picklist(['ENABLE', 'DISABLE', 'USE_LOCAL_RESOURCE_SETTING'])

export type Validation = v.InferOutput<typeof ValidationSchema>

export const UpdateResolverDnssecConfigRequestSchema = v.object({
  ResourceId: v.intersect([
    ResourceIdSchema,
    v.pipe(
      v.any(),
      v.description(
        "The ID of the virtual private cloud (VPC) that you're updating the DNSSEC validation status for.",
      ),
    ),
  ]),
  Validation: v.intersect([
    ValidationSchema,
    v.pipe(
      v.any(),
      v.description(
        'The new value that you are specifying for DNSSEC validation for the VPC. The value can be <code>ENABLE</code> or <code>DISABLE</code>. Be aware that it can take time for a validation status change to be completed.',
      ),
    ),
  ]),
})

export type UpdateResolverDnssecConfigRequest = v.InferOutput<
  typeof UpdateResolverDnssecConfigRequestSchema
>

export const UpdateResolverEndpointResponseSchema = v.partial(
  v.object({
    ResolverEndpoint: v.intersect([
      ResolverEndpointSchema,
      v.pipe(
        v.any(),
        v.description('The response to an <code>UpdateResolverEndpoint</code> request.'),
      ),
    ]),
  }),
)

export type UpdateResolverEndpointResponse = v.InferOutput<
  typeof UpdateResolverEndpointResponseSchema
>

export const UpdateIpAddressSchema = v.pipe(
  v.object({
    IpId: v.intersect([
      ResourceIdSchema,
      v.pipe(
        v.any(),
        v.description(
          ' The ID of the IP address, specified by the <code>ResolverEndpointId</code>. ',
        ),
      ),
    ]),
    Ipv6: v.intersect([
      Ipv6Schema,
      v.pipe(v.any(), v.description(' The IPv6 address that you want to use for DNS queries. ')),
    ]),
  }),
  v.description(
    ' Provides information about the IP address type in response to <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_route53resolver_UpdateResolverEndpoint.html">UpdateResolverEndpoint</a>. ',
  ),
)

export type UpdateIpAddress = v.InferOutput<typeof UpdateIpAddressSchema>

export const UpdateIpAddressesSchema = v.pipe(
  v.array(UpdateIpAddressSchema),
  v.minLength(0),
  v.maxLength(50),
)

export type UpdateIpAddresses = v.InferOutput<typeof UpdateIpAddressesSchema>

export const UpdateResolverEndpointRequestSchema = v.object({
  ResolverEndpointId: v.intersect([
    ResourceIdSchema,
    v.pipe(v.any(), v.description('The ID of the Resolver endpoint that you want to update.')),
  ]),
  Name: v.optional(
    v.intersect([
      NameSchema,
      v.pipe(v.any(), v.description('The name of the Resolver endpoint that you want to update.')),
    ]),
  ),
  ResolverEndpointType: v.optional(
    v.intersect([
      ResolverEndpointTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          ' Specifies the endpoint type for what type of IP address the endpoint uses to forward DNS queries. ',
        ),
      ),
    ]),
  ),
  UpdateIpAddresses: v.optional(
    v.intersect([
      UpdateIpAddressesSchema,
      v.pipe(
        v.any(),
        v.description(' Updates the Resolver endpoint type to IpV4, Ipv6, or dual-stack. '),
      ),
    ]),
  ),
})

export type UpdateResolverEndpointRequest = v.InferOutput<
  typeof UpdateResolverEndpointRequestSchema
>

export const UpdateResolverRuleResponseSchema = v.partial(
  v.object({
    ResolverRule: v.intersect([
      ResolverRuleSchema,
      v.pipe(v.any(), v.description('The response to an <code>UpdateResolverRule</code> request.')),
    ]),
  }),
)

export type UpdateResolverRuleResponse = v.InferOutput<typeof UpdateResolverRuleResponseSchema>

export const ResolverRuleConfigSchema = v.pipe(
  v.partial(
    v.object({
      Name: v.intersect([
        NameSchema,
        v.pipe(
          v.any(),
          v.description(
            'The new name for the Resolver rule. The name that you specify appears in the Resolver dashboard in the Route 53 console. ',
          ),
        ),
      ]),
      TargetIps: v.intersect([
        TargetListSchema,
        v.pipe(
          v.any(),
          v.description(
            'For DNS queries that originate in your VPC, the new IP addresses that you want to route outbound DNS queries to.',
          ),
        ),
      ]),
      ResolverEndpointId: v.intersect([
        ResourceIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'The ID of the new outbound Resolver endpoint that you want to use to route DNS queries to the IP addresses that you specify in <code>TargetIps</code>.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'In an <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_route53resolver_UpdateResolverRule.html">UpdateResolverRule</a> request, information about the changes that you want to make.',
  ),
)

export type ResolverRuleConfig = v.InferOutput<typeof ResolverRuleConfigSchema>

export const UpdateResolverRuleRequestSchema = v.object({
  ResolverRuleId: v.intersect([
    ResourceIdSchema,
    v.pipe(v.any(), v.description('The ID of the Resolver rule that you want to update.')),
  ]),
  Config: v.intersect([
    ResolverRuleConfigSchema,
    v.pipe(v.any(), v.description('The new settings for the Resolver rule.')),
  ]),
})

export type UpdateResolverRuleRequest = v.InferOutput<typeof UpdateResolverRuleRequestSchema>

export const XAmzContentSha256ParamsSchema = v.string()
export const XAmzDateParamsSchema = v.string()
export const XAmzAlgorithmParamsSchema = v.string()
export const XAmzCredentialParamsSchema = v.string()
export const XAmzSecurityTokenParamsSchema = v.string()
export const XAmzSignatureParamsSchema = v.string()
export const XAmzSignedHeadersParamsSchema = v.string()

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}

export const postXAmzTargetRoute53ResolverAssociateFirewallRuleGroupHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('Route53Resolver.AssociateFirewallRuleGroup'),
  }),
  json: AssociateFirewallRuleGroupRequestSchema,
  response: AssociateFirewallRuleGroupResponseSchema,
})

export const postXAmzTargetRoute53ResolverAssociateResolverEndpointIpAddressHandler = defineHandler(
  {
    header: v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('Route53Resolver.AssociateResolverEndpointIpAddress'),
    }),
    json: AssociateResolverEndpointIpAddressRequestSchema,
    response: AssociateResolverEndpointIpAddressResponseSchema,
  },
)

export const postXAmzTargetRoute53ResolverAssociateResolverQueryLogConfigHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('Route53Resolver.AssociateResolverQueryLogConfig'),
  }),
  json: AssociateResolverQueryLogConfigRequestSchema,
  response: AssociateResolverQueryLogConfigResponseSchema,
})

export const postXAmzTargetRoute53ResolverAssociateResolverRuleHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('Route53Resolver.AssociateResolverRule'),
  }),
  json: AssociateResolverRuleRequestSchema,
  response: AssociateResolverRuleResponseSchema,
})

export const postXAmzTargetRoute53ResolverCreateFirewallDomainListHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('Route53Resolver.CreateFirewallDomainList'),
  }),
  json: CreateFirewallDomainListRequestSchema,
  response: CreateFirewallDomainListResponseSchema,
})

export const postXAmzTargetRoute53ResolverCreateFirewallRuleHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('Route53Resolver.CreateFirewallRule'),
  }),
  json: CreateFirewallRuleRequestSchema,
  response: CreateFirewallRuleResponseSchema,
})

export const postXAmzTargetRoute53ResolverCreateFirewallRuleGroupHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('Route53Resolver.CreateFirewallRuleGroup'),
  }),
  json: CreateFirewallRuleGroupRequestSchema,
  response: CreateFirewallRuleGroupResponseSchema,
})

export const postXAmzTargetRoute53ResolverCreateResolverEndpointHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('Route53Resolver.CreateResolverEndpoint'),
  }),
  json: CreateResolverEndpointRequestSchema,
  response: CreateResolverEndpointResponseSchema,
})

export const postXAmzTargetRoute53ResolverCreateResolverQueryLogConfigHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('Route53Resolver.CreateResolverQueryLogConfig'),
  }),
  json: CreateResolverQueryLogConfigRequestSchema,
  response: CreateResolverQueryLogConfigResponseSchema,
})

export const postXAmzTargetRoute53ResolverCreateResolverRuleHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('Route53Resolver.CreateResolverRule'),
  }),
  json: CreateResolverRuleRequestSchema,
  response: CreateResolverRuleResponseSchema,
})

export const postXAmzTargetRoute53ResolverDeleteFirewallDomainListHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('Route53Resolver.DeleteFirewallDomainList'),
  }),
  json: DeleteFirewallDomainListRequestSchema,
  response: DeleteFirewallDomainListResponseSchema,
})

export const postXAmzTargetRoute53ResolverDeleteFirewallRuleHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('Route53Resolver.DeleteFirewallRule'),
  }),
  json: DeleteFirewallRuleRequestSchema,
  response: DeleteFirewallRuleResponseSchema,
})

export const postXAmzTargetRoute53ResolverDeleteFirewallRuleGroupHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('Route53Resolver.DeleteFirewallRuleGroup'),
  }),
  json: DeleteFirewallRuleGroupRequestSchema,
  response: DeleteFirewallRuleGroupResponseSchema,
})

export const postXAmzTargetRoute53ResolverDeleteResolverEndpointHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('Route53Resolver.DeleteResolverEndpoint'),
  }),
  json: DeleteResolverEndpointRequestSchema,
  response: DeleteResolverEndpointResponseSchema,
})

export const postXAmzTargetRoute53ResolverDeleteResolverQueryLogConfigHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('Route53Resolver.DeleteResolverQueryLogConfig'),
  }),
  json: DeleteResolverQueryLogConfigRequestSchema,
  response: DeleteResolverQueryLogConfigResponseSchema,
})

export const postXAmzTargetRoute53ResolverDeleteResolverRuleHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('Route53Resolver.DeleteResolverRule'),
  }),
  json: DeleteResolverRuleRequestSchema,
  response: DeleteResolverRuleResponseSchema,
})

export const postXAmzTargetRoute53ResolverDisassociateFirewallRuleGroupHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('Route53Resolver.DisassociateFirewallRuleGroup'),
  }),
  json: DisassociateFirewallRuleGroupRequestSchema,
  response: DisassociateFirewallRuleGroupResponseSchema,
})

export const postXAmzTargetRoute53ResolverDisassociateResolverEndpointIpAddressHandler =
  defineHandler({
    header: v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('Route53Resolver.DisassociateResolverEndpointIpAddress'),
    }),
    json: DisassociateResolverEndpointIpAddressRequestSchema,
    response: DisassociateResolverEndpointIpAddressResponseSchema,
  })

export const postXAmzTargetRoute53ResolverDisassociateResolverQueryLogConfigHandler = defineHandler(
  {
    header: v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('Route53Resolver.DisassociateResolverQueryLogConfig'),
    }),
    json: DisassociateResolverQueryLogConfigRequestSchema,
    response: DisassociateResolverQueryLogConfigResponseSchema,
  },
)

export const postXAmzTargetRoute53ResolverDisassociateResolverRuleHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('Route53Resolver.DisassociateResolverRule'),
  }),
  json: DisassociateResolverRuleRequestSchema,
  response: DisassociateResolverRuleResponseSchema,
})

export const postXAmzTargetRoute53ResolverGetFirewallConfigHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('Route53Resolver.GetFirewallConfig'),
  }),
  json: GetFirewallConfigRequestSchema,
  response: GetFirewallConfigResponseSchema,
})

export const postXAmzTargetRoute53ResolverGetFirewallDomainListHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('Route53Resolver.GetFirewallDomainList'),
  }),
  json: GetFirewallDomainListRequestSchema,
  response: GetFirewallDomainListResponseSchema,
})

export const postXAmzTargetRoute53ResolverGetFirewallRuleGroupHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('Route53Resolver.GetFirewallRuleGroup'),
  }),
  json: GetFirewallRuleGroupRequestSchema,
  response: GetFirewallRuleGroupResponseSchema,
})

export const postXAmzTargetRoute53ResolverGetFirewallRuleGroupAssociationHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('Route53Resolver.GetFirewallRuleGroupAssociation'),
  }),
  json: GetFirewallRuleGroupAssociationRequestSchema,
  response: GetFirewallRuleGroupAssociationResponseSchema,
})

export const postXAmzTargetRoute53ResolverGetFirewallRuleGroupPolicyHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('Route53Resolver.GetFirewallRuleGroupPolicy'),
  }),
  json: GetFirewallRuleGroupPolicyRequestSchema,
  response: GetFirewallRuleGroupPolicyResponseSchema,
})

export const postXAmzTargetRoute53ResolverGetResolverConfigHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('Route53Resolver.GetResolverConfig'),
  }),
  json: GetResolverConfigRequestSchema,
  response: GetResolverConfigResponseSchema,
})

export const postXAmzTargetRoute53ResolverGetResolverDnssecConfigHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('Route53Resolver.GetResolverDnssecConfig'),
  }),
  json: GetResolverDnssecConfigRequestSchema,
  response: GetResolverDnssecConfigResponseSchema,
})

export const postXAmzTargetRoute53ResolverGetResolverEndpointHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('Route53Resolver.GetResolverEndpoint'),
  }),
  json: GetResolverEndpointRequestSchema,
  response: GetResolverEndpointResponseSchema,
})

export const postXAmzTargetRoute53ResolverGetResolverQueryLogConfigHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('Route53Resolver.GetResolverQueryLogConfig'),
  }),
  json: GetResolverQueryLogConfigRequestSchema,
  response: GetResolverQueryLogConfigResponseSchema,
})

export const postXAmzTargetRoute53ResolverGetResolverQueryLogConfigAssociationHandler =
  defineHandler({
    header: v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('Route53Resolver.GetResolverQueryLogConfigAssociation'),
    }),
    json: GetResolverQueryLogConfigAssociationRequestSchema,
    response: GetResolverQueryLogConfigAssociationResponseSchema,
  })

export const postXAmzTargetRoute53ResolverGetResolverQueryLogConfigPolicyHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('Route53Resolver.GetResolverQueryLogConfigPolicy'),
  }),
  json: GetResolverQueryLogConfigPolicyRequestSchema,
  response: GetResolverQueryLogConfigPolicyResponseSchema,
})

export const postXAmzTargetRoute53ResolverGetResolverRuleHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('Route53Resolver.GetResolverRule'),
  }),
  json: GetResolverRuleRequestSchema,
  response: GetResolverRuleResponseSchema,
})

export const postXAmzTargetRoute53ResolverGetResolverRuleAssociationHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('Route53Resolver.GetResolverRuleAssociation'),
  }),
  json: GetResolverRuleAssociationRequestSchema,
  response: GetResolverRuleAssociationResponseSchema,
})

export const postXAmzTargetRoute53ResolverGetResolverRulePolicyHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('Route53Resolver.GetResolverRulePolicy'),
  }),
  json: GetResolverRulePolicyRequestSchema,
  response: GetResolverRulePolicyResponseSchema,
})

export const postXAmzTargetRoute53ResolverImportFirewallDomainsHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('Route53Resolver.ImportFirewallDomains'),
  }),
  json: ImportFirewallDomainsRequestSchema,
  response: ImportFirewallDomainsResponseSchema,
})

export const postXAmzTargetRoute53ResolverListFirewallConfigsHandler = defineHandler({
  query: v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() })),
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('Route53Resolver.ListFirewallConfigs'),
  }),
  json: ListFirewallConfigsRequestSchema,
  response: ListFirewallConfigsResponseSchema,
})

export const postXAmzTargetRoute53ResolverListFirewallDomainListsHandler = defineHandler({
  query: v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() })),
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('Route53Resolver.ListFirewallDomainLists'),
  }),
  json: ListFirewallDomainListsRequestSchema,
  response: ListFirewallDomainListsResponseSchema,
})

export const postXAmzTargetRoute53ResolverListFirewallDomainsHandler = defineHandler({
  query: v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() })),
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('Route53Resolver.ListFirewallDomains'),
  }),
  json: ListFirewallDomainsRequestSchema,
  response: ListFirewallDomainsResponseSchema,
})

export const postXAmzTargetRoute53ResolverListFirewallRuleGroupAssociationsHandler = defineHandler({
  query: v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() })),
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('Route53Resolver.ListFirewallRuleGroupAssociations'),
  }),
  json: ListFirewallRuleGroupAssociationsRequestSchema,
  response: ListFirewallRuleGroupAssociationsResponseSchema,
})

export const postXAmzTargetRoute53ResolverListFirewallRuleGroupsHandler = defineHandler({
  query: v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() })),
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('Route53Resolver.ListFirewallRuleGroups'),
  }),
  json: ListFirewallRuleGroupsRequestSchema,
  response: ListFirewallRuleGroupsResponseSchema,
})

export const postXAmzTargetRoute53ResolverListFirewallRulesHandler = defineHandler({
  query: v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() })),
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('Route53Resolver.ListFirewallRules'),
  }),
  json: ListFirewallRulesRequestSchema,
  response: ListFirewallRulesResponseSchema,
})

export const postXAmzTargetRoute53ResolverListResolverConfigsHandler = defineHandler({
  query: v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() })),
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('Route53Resolver.ListResolverConfigs'),
  }),
  json: ListResolverConfigsRequestSchema,
  response: ListResolverConfigsResponseSchema,
})

export const postXAmzTargetRoute53ResolverListResolverDnssecConfigsHandler = defineHandler({
  query: v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() })),
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('Route53Resolver.ListResolverDnssecConfigs'),
  }),
  json: ListResolverDnssecConfigsRequestSchema,
  response: ListResolverDnssecConfigsResponseSchema,
})

export const postXAmzTargetRoute53ResolverListResolverEndpointIpAddressesHandler = defineHandler({
  query: v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() })),
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('Route53Resolver.ListResolverEndpointIpAddresses'),
  }),
  json: ListResolverEndpointIpAddressesRequestSchema,
  response: ListResolverEndpointIpAddressesResponseSchema,
})

export const postXAmzTargetRoute53ResolverListResolverEndpointsHandler = defineHandler({
  query: v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() })),
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('Route53Resolver.ListResolverEndpoints'),
  }),
  json: ListResolverEndpointsRequestSchema,
  response: ListResolverEndpointsResponseSchema,
})

export const postXAmzTargetRoute53ResolverListResolverQueryLogConfigAssociationsHandler =
  defineHandler({
    query: v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() })),
    header: v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('Route53Resolver.ListResolverQueryLogConfigAssociations'),
    }),
    json: ListResolverQueryLogConfigAssociationsRequestSchema,
    response: ListResolverQueryLogConfigAssociationsResponseSchema,
  })

export const postXAmzTargetRoute53ResolverListResolverQueryLogConfigsHandler = defineHandler({
  query: v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() })),
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('Route53Resolver.ListResolverQueryLogConfigs'),
  }),
  json: ListResolverQueryLogConfigsRequestSchema,
  response: ListResolverQueryLogConfigsResponseSchema,
})

export const postXAmzTargetRoute53ResolverListResolverRuleAssociationsHandler = defineHandler({
  query: v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() })),
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('Route53Resolver.ListResolverRuleAssociations'),
  }),
  json: ListResolverRuleAssociationsRequestSchema,
  response: ListResolverRuleAssociationsResponseSchema,
})

export const postXAmzTargetRoute53ResolverListResolverRulesHandler = defineHandler({
  query: v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() })),
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('Route53Resolver.ListResolverRules'),
  }),
  json: ListResolverRulesRequestSchema,
  response: ListResolverRulesResponseSchema,
})

export const postXAmzTargetRoute53ResolverListTagsForResourceHandler = defineHandler({
  query: v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() })),
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('Route53Resolver.ListTagsForResource'),
  }),
  json: ListTagsForResourceRequestSchema,
  response: ListTagsForResourceResponseSchema,
})

export const postXAmzTargetRoute53ResolverPutFirewallRuleGroupPolicyHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('Route53Resolver.PutFirewallRuleGroupPolicy'),
  }),
  json: PutFirewallRuleGroupPolicyRequestSchema,
  response: PutFirewallRuleGroupPolicyResponseSchema,
})

export const postXAmzTargetRoute53ResolverPutResolverQueryLogConfigPolicyHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('Route53Resolver.PutResolverQueryLogConfigPolicy'),
  }),
  json: PutResolverQueryLogConfigPolicyRequestSchema,
  response: PutResolverQueryLogConfigPolicyResponseSchema,
})

export const postXAmzTargetRoute53ResolverPutResolverRulePolicyHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('Route53Resolver.PutResolverRulePolicy'),
  }),
  json: PutResolverRulePolicyRequestSchema,
  response: PutResolverRulePolicyResponseSchema,
})

export const postXAmzTargetRoute53ResolverTagResourceHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('Route53Resolver.TagResource'),
  }),
  json: TagResourceRequestSchema,
  response: TagResourceResponseSchema,
})

export const postXAmzTargetRoute53ResolverUntagResourceHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('Route53Resolver.UntagResource'),
  }),
  json: UntagResourceRequestSchema,
  response: UntagResourceResponseSchema,
})

export const postXAmzTargetRoute53ResolverUpdateFirewallConfigHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('Route53Resolver.UpdateFirewallConfig'),
  }),
  json: UpdateFirewallConfigRequestSchema,
  response: UpdateFirewallConfigResponseSchema,
})

export const postXAmzTargetRoute53ResolverUpdateFirewallDomainsHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('Route53Resolver.UpdateFirewallDomains'),
  }),
  json: UpdateFirewallDomainsRequestSchema,
  response: UpdateFirewallDomainsResponseSchema,
})

export const postXAmzTargetRoute53ResolverUpdateFirewallRuleHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('Route53Resolver.UpdateFirewallRule'),
  }),
  json: UpdateFirewallRuleRequestSchema,
  response: UpdateFirewallRuleResponseSchema,
})

export const postXAmzTargetRoute53ResolverUpdateFirewallRuleGroupAssociationHandler = defineHandler(
  {
    header: v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('Route53Resolver.UpdateFirewallRuleGroupAssociation'),
    }),
    json: UpdateFirewallRuleGroupAssociationRequestSchema,
    response: UpdateFirewallRuleGroupAssociationResponseSchema,
  },
)

export const postXAmzTargetRoute53ResolverUpdateResolverConfigHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('Route53Resolver.UpdateResolverConfig'),
  }),
  json: UpdateResolverConfigRequestSchema,
  response: UpdateResolverConfigResponseSchema,
})

export const postXAmzTargetRoute53ResolverUpdateResolverDnssecConfigHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('Route53Resolver.UpdateResolverDnssecConfig'),
  }),
  json: UpdateResolverDnssecConfigRequestSchema,
  response: UpdateResolverDnssecConfigResponseSchema,
})

export const postXAmzTargetRoute53ResolverUpdateResolverEndpointHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('Route53Resolver.UpdateResolverEndpoint'),
  }),
  json: UpdateResolverEndpointRequestSchema,
  response: UpdateResolverEndpointResponseSchema,
})

export const postXAmzTargetRoute53ResolverUpdateResolverRuleHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('Route53Resolver.UpdateResolverRule'),
  }),
  json: UpdateResolverRuleRequestSchema,
  response: UpdateResolverRuleResponseSchema,
})
