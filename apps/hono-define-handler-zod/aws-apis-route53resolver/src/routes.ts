import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const ResourceIdSchema = z.string().min(1).max(64)

export type ResourceId = z.infer<typeof ResourceIdSchema>

export const ArnSchema = z.string().min(1).max(255)

export type Arn = z.infer<typeof ArnSchema>

export const NameSchema = z
  .string()
  .regex(/(?!^[0-9]+$)([a-zA-Z0-9\-_' ']+)/)
  .max(64)

export type Name = z.infer<typeof NameSchema>

export const PrioritySchema = z.int()

export type Priority = z.infer<typeof PrioritySchema>

export const MutationProtectionStatusSchema = z.enum(['ENABLED', 'DISABLED'])

export type MutationProtectionStatus = z.infer<typeof MutationProtectionStatusSchema>

export const ServicePrincipleSchema = z.string().min(1).max(512)

export type ServicePrinciple = z.infer<typeof ServicePrincipleSchema>

export const FirewallRuleGroupAssociationStatusSchema = z.enum(['COMPLETE', 'DELETING', 'UPDATING'])

export type FirewallRuleGroupAssociationStatus = z.infer<
  typeof FirewallRuleGroupAssociationStatusSchema
>

export const StatusMessageSchema = z.string().max(255)

export type StatusMessage = z.infer<typeof StatusMessageSchema>

export const CreatorRequestIdSchema = z.string().min(1).max(255)

export type CreatorRequestId = z.infer<typeof CreatorRequestIdSchema>

export const Rfc3339TimeStringSchema = z.string().min(20).max(40)

export type Rfc3339TimeString = z.infer<typeof Rfc3339TimeStringSchema>

export const FirewallRuleGroupAssociationSchema = z
  .object({
    Id: z
      .intersection(
        ResourceIdSchema,
        z.any().meta({ description: 'The identifier for the association.' }),
      )
      .exactOptional(),
    Arn: z
      .intersection(
        ArnSchema,
        z
          .any()
          .meta({
            description: 'The Amazon Resource Name (ARN) of the firewall rule group association.',
          }),
      )
      .exactOptional(),
    FirewallRuleGroupId: z
      .intersection(
        ResourceIdSchema,
        z.any().meta({ description: 'The unique identifier of the firewall rule group. ' }),
      )
      .exactOptional(),
    VpcId: z
      .intersection(
        ResourceIdSchema,
        z
          .any()
          .meta({
            description:
              'The unique identifier of the VPC that is associated with the rule group. ',
          }),
      )
      .exactOptional(),
    Name: z
      .intersection(NameSchema, z.any().meta({ description: 'The name of the association.' }))
      .exactOptional(),
    Priority: z
      .intersection(
        PrioritySchema,
        z
          .any()
          .meta({
            description:
              'The setting that determines the processing order of the rule group among the rule groups that are associated with a single VPC. DNS Firewall filters VPC traffic starting from rule group with the lowest numeric priority setting. ',
          }),
      )
      .exactOptional(),
    MutationProtection: z
      .intersection(
        MutationProtectionStatusSchema,
        z
          .any()
          .meta({
            description:
              'If enabled, this setting disallows modification or removal of the association, to help prevent against accidentally altering DNS firewall protections. ',
          }),
      )
      .exactOptional(),
    ManagedOwnerName: z
      .intersection(
        ServicePrincipleSchema,
        z
          .any()
          .meta({
            description:
              'The owner of the association, used only for associations that are not managed by you. If you use Firewall Manager to manage your DNS Firewalls, then this reports Firewall Manager as the managed owner.',
          }),
      )
      .exactOptional(),
    Status: z
      .intersection(
        FirewallRuleGroupAssociationStatusSchema,
        z.any().meta({ description: 'The current status of the association.' }),
      )
      .exactOptional(),
    StatusMessage: z
      .intersection(
        StatusMessageSchema,
        z
          .any()
          .meta({
            description: 'Additional information about the status of the response, if available.',
          }),
      )
      .exactOptional(),
    CreatorRequestId: z
      .intersection(
        CreatorRequestIdSchema,
        z
          .any()
          .meta({
            description:
              'A unique string defined by you to identify the request. This allows you to retry failed requests without the risk of running the operation twice. This can be any unique string, for example, a timestamp. ',
          }),
      )
      .exactOptional(),
    CreationTime: z
      .intersection(
        Rfc3339TimeStringSchema,
        z
          .any()
          .meta({
            description:
              'The date and time that the association was created, in Unix time format and Coordinated Universal Time (UTC). ',
          }),
      )
      .exactOptional(),
    ModificationTime: z
      .intersection(
        Rfc3339TimeStringSchema,
        z
          .any()
          .meta({
            description:
              'The date and time that the association was last modified, in Unix time format and Coordinated Universal Time (UTC).',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'An association between a firewall rule group and a VPC, which enables DNS filtering for the VPC. ',
  })

export type FirewallRuleGroupAssociation = z.infer<typeof FirewallRuleGroupAssociationSchema>

export const AssociateFirewallRuleGroupResponseSchema = z.object({
  FirewallRuleGroupAssociation: z
    .intersection(
      FirewallRuleGroupAssociationSchema,
      z
        .any()
        .meta({
          description:
            'The association that you just created. The association has an ID that you can use to identify it in other requests, like update and delete.',
        }),
    )
    .exactOptional(),
})

export type AssociateFirewallRuleGroupResponse = z.infer<
  typeof AssociateFirewallRuleGroupResponseSchema
>

export const TagKeySchema = z.string().min(1).max(128)

export type TagKey = z.infer<typeof TagKeySchema>

export const TagValueSchema = z.string().min(0).max(256)

export type TagValue = z.infer<typeof TagValueSchema>

export const TagSchema = z
  .object({
    Key: z.intersection(
      TagKeySchema,
      z
        .any()
        .meta({
          description:
            'The name for the tag. For example, if you want to associate Resolver resources with the account IDs of your customers for billing purposes, the value of <code>Key</code> might be <code>account-id</code>.',
        }),
    ),
    Value: z.intersection(
      TagValueSchema,
      z
        .any()
        .meta({
          description:
            "The value for the tag. For example, if <code>Key</code> is <code>account-id</code>, then <code>Value</code> might be the ID of the customer account that you're creating the resource for.",
        }),
    ),
  })
  .meta({
    description:
      'One tag that you want to add to the specified resource. A tag consists of a <code>Key</code> (a name for the tag) and a <code>Value</code>.',
  })

export type Tag = z.infer<typeof TagSchema>

export const TagListSchema = z.array(TagSchema).max(200)

export type TagList = z.infer<typeof TagListSchema>

export const AssociateFirewallRuleGroupRequestSchema = z.object({
  CreatorRequestId: z.intersection(
    CreatorRequestIdSchema,
    z
      .any()
      .meta({
        description:
          'A unique string that identifies the request and that allows failed requests to be retried without the risk of running the operation twice. <code>CreatorRequestId</code> can be any unique string, for example, a date/time stamp. ',
      }),
  ),
  FirewallRuleGroupId: z.intersection(
    ResourceIdSchema,
    z.any().meta({ description: 'The unique identifier of the firewall rule group. ' }),
  ),
  VpcId: z.intersection(
    ResourceIdSchema,
    z
      .any()
      .meta({
        description:
          'The unique identifier of the VPC that you want to associate with the rule group. ',
      }),
  ),
  Priority: z.intersection(
    PrioritySchema,
    z
      .any()
      .meta({
        description:
          '<p>The setting that determines the processing order of the rule group among the rule groups that you associate with the specified VPC. DNS Firewall filters VPC traffic starting from the rule group with the lowest numeric priority setting. </p> <p>You must specify a unique priority for each rule group that you associate with a single VPC. To make it easier to insert rule groups later, leave space between the numbers, for example, use 101, 200, and so on. You can change the priority setting for a rule group association after you create it.</p> <p>The allowed values for <code>Priority</code> are between 100 and 9900.</p>',
      }),
  ),
  Name: z.intersection(
    NameSchema,
    z
      .any()
      .meta({
        description: 'A name that lets you identify the association, to manage and use it.',
      }),
  ),
  MutationProtection: z
    .intersection(
      MutationProtectionStatusSchema,
      z
        .any()
        .meta({
          description:
            'If enabled, this setting disallows modification or removal of the association, to help prevent against accidentally altering DNS firewall protections. When you create the association, the default setting is <code>DISABLED</code>. ',
        }),
    )
    .exactOptional(),
  Tags: z
    .intersection(
      TagListSchema,
      z
        .any()
        .meta({
          description:
            'A list of the tag keys and values that you want to associate with the rule group association. ',
        }),
    )
    .exactOptional(),
})

export type AssociateFirewallRuleGroupRequest = z.infer<
  typeof AssociateFirewallRuleGroupRequestSchema
>

export const ResourceNotFoundExceptionSchema = z.any()

export type ResourceNotFoundException = z.infer<typeof ResourceNotFoundExceptionSchema>

export const ValidationExceptionSchema = z.any()

export type ValidationException = z.infer<typeof ValidationExceptionSchema>

export const LimitExceededExceptionSchema = z.any()

export type LimitExceededException = z.infer<typeof LimitExceededExceptionSchema>

export const ConflictExceptionSchema = z.any()

export type ConflictException = z.infer<typeof ConflictExceptionSchema>

export const AccessDeniedExceptionSchema = z.any()

export type AccessDeniedException = z.infer<typeof AccessDeniedExceptionSchema>

export const InternalServiceErrorExceptionSchema = z.any()

export type InternalServiceErrorException = z.infer<typeof InternalServiceErrorExceptionSchema>

export const ThrottlingExceptionSchema = z.any()

export type ThrottlingException = z.infer<typeof ThrottlingExceptionSchema>

export const SecurityGroupIdsSchema = z.array(ResourceIdSchema)

export type SecurityGroupIds = z.infer<typeof SecurityGroupIdsSchema>

export const ResolverEndpointDirectionSchema = z.enum(['INBOUND', 'OUTBOUND'])

export type ResolverEndpointDirection = z.infer<typeof ResolverEndpointDirectionSchema>

export const IpAddressCountSchema = z.int()

export type IpAddressCount = z.infer<typeof IpAddressCountSchema>

export const ResolverEndpointStatusSchema = z.enum([
  'CREATING',
  'OPERATIONAL',
  'UPDATING',
  'AUTO_RECOVERING',
  'ACTION_NEEDED',
  'DELETING',
])

export type ResolverEndpointStatus = z.infer<typeof ResolverEndpointStatusSchema>

export const ResolverEndpointTypeSchema = z.enum(['IPV6', 'IPV4', 'DUALSTACK'])

export type ResolverEndpointType = z.infer<typeof ResolverEndpointTypeSchema>

export const ResolverEndpointSchema = z
  .object({
    Id: z
      .intersection(
        ResourceIdSchema,
        z.any().meta({ description: 'The ID of the Resolver endpoint.' }),
      )
      .exactOptional(),
    CreatorRequestId: z
      .intersection(
        CreatorRequestIdSchema,
        z
          .any()
          .meta({
            description:
              'A unique string that identifies the request that created the Resolver endpoint. The <code>CreatorRequestId</code> allows failed requests to be retried without the risk of running the operation twice.',
          }),
      )
      .exactOptional(),
    Arn: z
      .intersection(
        ArnSchema,
        z.any().meta({ description: 'The ARN (Amazon Resource Name) for the Resolver endpoint.' }),
      )
      .exactOptional(),
    Name: z
      .intersection(
        NameSchema,
        z
          .any()
          .meta({
            description:
              'The name that you assigned to the Resolver endpoint when you submitted a <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_route53resolver_CreateResolverEndpoint.html">CreateResolverEndpoint</a> request.',
          }),
      )
      .exactOptional(),
    SecurityGroupIds: z
      .intersection(
        SecurityGroupIdsSchema,
        z
          .any()
          .meta({
            description:
              "The ID of one or more security groups that control access to this VPC. The security group must include one or more inbound rules (for inbound endpoints) or outbound rules (for outbound endpoints). Inbound and outbound rules must allow TCP and UDP access. For inbound access, open port 53. For outbound access, open the port that you're using for DNS queries on your network.",
          }),
      )
      .exactOptional(),
    Direction: z
      .intersection(
        ResolverEndpointDirectionSchema,
        z
          .any()
          .meta({
            description:
              '<p>Indicates whether the Resolver endpoint allows inbound or outbound DNS queries:</p> <ul> <li> <p> <code>INBOUND</code>: allows DNS queries to your VPC from your network</p> </li> <li> <p> <code>OUTBOUND</code>: allows DNS queries from your VPC to your network</p> </li> </ul>',
          }),
      )
      .exactOptional(),
    IpAddressCount: z
      .intersection(
        IpAddressCountSchema,
        z
          .any()
          .meta({
            description:
              'The number of IP addresses that the Resolver endpoint can use for DNS queries.',
          }),
      )
      .exactOptional(),
    HostVPCId: z
      .intersection(
        ResourceIdSchema,
        z
          .any()
          .meta({
            description: 'The ID of the VPC that you want to create the Resolver endpoint in.',
          }),
      )
      .exactOptional(),
    Status: z
      .intersection(
        ResolverEndpointStatusSchema,
        z
          .any()
          .meta({
            description:
              "<p>A code that specifies the current status of the Resolver endpoint. Valid values include the following:</p> <ul> <li> <p> <code>CREATING</code>: Resolver is creating and configuring one or more Amazon VPC network interfaces for this endpoint.</p> </li> <li> <p> <code>OPERATIONAL</code>: The Amazon VPC network interfaces for this endpoint are correctly configured and able to pass inbound or outbound DNS queries between your network and Resolver.</p> </li> <li> <p> <code>UPDATING</code>: Resolver is associating or disassociating one or more network interfaces with this endpoint.</p> </li> <li> <p> <code>AUTO_RECOVERING</code>: Resolver is trying to recover one or more of the network interfaces that are associated with this endpoint. During the recovery process, the endpoint functions with limited capacity because of the limit on the number of DNS queries per IP address (per network interface). For the current limit, see <a href=\"https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/DNSLimitations.html#limits-api-entities-resolver\">Limits on Route 53 Resolver</a>.</p> </li> <li> <p> <code>ACTION_NEEDED</code>: This endpoint is unhealthy, and Resolver can't automatically recover it. To resolve the problem, we recommend that you check each IP address that you associated with the endpoint. For each IP address that isn't available, add another IP address and then delete the IP address that isn't available. (An endpoint must always include at least two IP addresses.) A status of <code>ACTION_NEEDED</code> can have a variety of causes. Here are two common causes:</p> <ul> <li> <p>One or more of the network interfaces that are associated with the endpoint were deleted using Amazon VPC.</p> </li> <li> <p>The network interface couldn't be created for some reason that's outside the control of Resolver.</p> </li> </ul> </li> <li> <p> <code>DELETING</code>: Resolver is deleting this endpoint and the associated network interfaces.</p> </li> </ul>",
          }),
      )
      .exactOptional(),
    StatusMessage: z
      .intersection(
        StatusMessageSchema,
        z
          .any()
          .meta({ description: 'A detailed description of the status of the Resolver endpoint.' }),
      )
      .exactOptional(),
    CreationTime: z
      .intersection(
        Rfc3339TimeStringSchema,
        z
          .any()
          .meta({
            description:
              'The date and time that the endpoint was created, in Unix time format and Coordinated Universal Time (UTC).',
          }),
      )
      .exactOptional(),
    ModificationTime: z
      .intersection(
        Rfc3339TimeStringSchema,
        z
          .any()
          .meta({
            description:
              'The date and time that the endpoint was last modified, in Unix time format and Coordinated Universal Time (UTC).',
          }),
      )
      .exactOptional(),
    ResolverEndpointType: z
      .intersection(
        ResolverEndpointTypeSchema,
        z.any().meta({ description: ' The Resolver endpoint IP address type. ' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'In the response to a <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_route53resolver_CreateResolverEndpoint.html">CreateResolverEndpoint</a>, <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_route53resolver_DeleteResolverEndpoint.html">DeleteResolverEndpoint</a>, <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_route53resolver_GetResolverEndpoint.html">GetResolverEndpoint</a>, Updates the name, or ResolverEndpointType for an endpoint, or <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_route53resolver_UpdateResolverEndpoint.html">UpdateResolverEndpoint</a> request, a complex type that contains settings for an existing inbound or outbound Resolver endpoint.',
  })

export type ResolverEndpoint = z.infer<typeof ResolverEndpointSchema>

export const AssociateResolverEndpointIpAddressResponseSchema = z.object({
  ResolverEndpoint: z
    .intersection(
      ResolverEndpointSchema,
      z
        .any()
        .meta({
          description:
            'The response to an <code>AssociateResolverEndpointIpAddress</code> request.',
        }),
    )
    .exactOptional(),
})

export type AssociateResolverEndpointIpAddressResponse = z.infer<
  typeof AssociateResolverEndpointIpAddressResponseSchema
>

export const SubnetIdSchema = z.string().min(1).max(32)

export type SubnetId = z.infer<typeof SubnetIdSchema>

export const IpSchema = z.string().min(7).max(36)

export type Ip = z.infer<typeof IpSchema>

export const Ipv6Schema = z.string().min(7).max(39)

export type Ipv6 = z.infer<typeof Ipv6Schema>

export const IpAddressUpdateSchema = z
  .object({
    IpId: z
      .intersection(
        ResourceIdSchema,
        z
          .any()
          .meta({
            description:
              ' <i>Only when removing an IP address from a Resolver endpoint</i>: The ID of the IP address that you want to remove. To get this ID, use <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_route53resolver_GetResolverEndpoint.html">GetResolverEndpoint</a>.',
          }),
      )
      .exactOptional(),
    SubnetId: z
      .intersection(
        SubnetIdSchema,
        z
          .any()
          .meta({
            description:
              'The ID of the subnet that includes the IP address that you want to update. To get this ID, use <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_route53resolver_GetResolverEndpoint.html">GetResolverEndpoint</a>.',
          }),
      )
      .exactOptional(),
    Ip: z
      .intersection(IpSchema, z.any().meta({ description: 'The new IPv4 address.' }))
      .exactOptional(),
    Ipv6: z
      .intersection(Ipv6Schema, z.any().meta({ description: ' The new IPv6 address. ' }))
      .exactOptional(),
  })
  .meta({
    description:
      'In an <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_route53resolver_UpdateResolverEndpoint.html">UpdateResolverEndpoint</a> request, information about an IP address to update.',
  })

export type IpAddressUpdate = z.infer<typeof IpAddressUpdateSchema>

export const AssociateResolverEndpointIpAddressRequestSchema = z.object({
  ResolverEndpointId: z.intersection(
    ResourceIdSchema,
    z
      .any()
      .meta({
        description:
          'The ID of the Resolver endpoint that you want to associate IP addresses with.',
      }),
  ),
  IpAddress: z.intersection(
    IpAddressUpdateSchema,
    z
      .any()
      .meta({
        description:
          'Either the IPv4 address that you want to add to a Resolver endpoint or a subnet ID. If you specify a subnet ID, Resolver chooses an IP address for you from the available IPs in the specified subnet.',
      }),
  ),
})

export type AssociateResolverEndpointIpAddressRequest = z.infer<
  typeof AssociateResolverEndpointIpAddressRequestSchema
>

export const InvalidParameterExceptionSchema = z.any()

export type InvalidParameterException = z.infer<typeof InvalidParameterExceptionSchema>

export const InvalidRequestExceptionSchema = z.any()

export type InvalidRequestException = z.infer<typeof InvalidRequestExceptionSchema>

export const ResourceExistsExceptionSchema = z.any()

export type ResourceExistsException = z.infer<typeof ResourceExistsExceptionSchema>

export const ResolverQueryLogConfigAssociationStatusSchema = z.enum([
  'CREATING',
  'ACTIVE',
  'ACTION_NEEDED',
  'DELETING',
  'FAILED',
])

export type ResolverQueryLogConfigAssociationStatus = z.infer<
  typeof ResolverQueryLogConfigAssociationStatusSchema
>

export const ResolverQueryLogConfigAssociationErrorSchema = z.enum([
  'NONE',
  'DESTINATION_NOT_FOUND',
  'ACCESS_DENIED',
  'INTERNAL_SERVICE_ERROR',
])

export type ResolverQueryLogConfigAssociationError = z.infer<
  typeof ResolverQueryLogConfigAssociationErrorSchema
>

export const ResolverQueryLogConfigAssociationErrorMessageSchema = z.string()

export type ResolverQueryLogConfigAssociationErrorMessage = z.infer<
  typeof ResolverQueryLogConfigAssociationErrorMessageSchema
>

export const ResolverQueryLogConfigAssociationSchema = z
  .object({
    Id: z
      .intersection(
        ResourceIdSchema,
        z.any().meta({ description: 'The ID of the query logging association.' }),
      )
      .exactOptional(),
    ResolverQueryLogConfigId: z
      .intersection(
        ResourceIdSchema,
        z
          .any()
          .meta({
            description: 'The ID of the query logging configuration that a VPC is associated with.',
          }),
      )
      .exactOptional(),
    ResourceId: z
      .intersection(
        ResourceIdSchema,
        z
          .any()
          .meta({
            description:
              'The ID of the Amazon VPC that is associated with the query logging configuration.',
          }),
      )
      .exactOptional(),
    Status: z
      .intersection(
        ResolverQueryLogConfigAssociationStatusSchema,
        z
          .any()
          .meta({
            description:
              "<p>The status of the specified query logging association. Valid values include the following:</p> <ul> <li> <p> <code>CREATING</code>: Resolver is creating an association between an Amazon VPC and a query logging configuration.</p> </li> <li> <p> <code>CREATED</code>: The association between an Amazon VPC and a query logging configuration was successfully created. Resolver is logging queries that originate in the specified VPC.</p> </li> <li> <p> <code>DELETING</code>: Resolver is deleting this query logging association.</p> </li> <li> <p> <code>FAILED</code>: Resolver either couldn't create or couldn't delete the query logging association.</p> </li> </ul>",
          }),
      )
      .exactOptional(),
    Error: z
      .intersection(
        ResolverQueryLogConfigAssociationErrorSchema,
        z
          .any()
          .meta({
            description:
              "<p>If the value of <code>Status</code> is <code>FAILED</code>, the value of <code>Error</code> indicates the cause:</p> <ul> <li> <p> <code>DESTINATION_NOT_FOUND</code>: The specified destination (for example, an Amazon S3 bucket) was deleted.</p> </li> <li> <p> <code>ACCESS_DENIED</code>: Permissions don't allow sending logs to the destination.</p> </li> </ul> <p>If the value of <code>Status</code> is a value other than <code>FAILED</code>, <code>Error</code> is null. </p>",
          }),
      )
      .exactOptional(),
    ErrorMessage: z
      .intersection(
        ResolverQueryLogConfigAssociationErrorMessageSchema,
        z
          .any()
          .meta({
            description:
              'Contains additional information about the error. If the value or <code>Error</code> is null, the value of <code>ErrorMessage</code> also is null.',
          }),
      )
      .exactOptional(),
    CreationTime: z
      .intersection(
        Rfc3339TimeStringSchema,
        z
          .any()
          .meta({
            description:
              'The date and time that the VPC was associated with the query logging configuration, in Unix time format and Coordinated Universal Time (UTC).',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'In the response to an <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_route53resolver_AssociateResolverQueryLogConfig.html">AssociateResolverQueryLogConfig</a>, <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_route53resolver_DisassociateResolverQueryLogConfig.html">DisassociateResolverQueryLogConfig</a>, <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_route53resolver_GetResolverQueryLogConfigAssociation.html">GetResolverQueryLogConfigAssociation</a>, or <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_route53resolver_ListResolverQueryLogConfigAssociations.html">ListResolverQueryLogConfigAssociations</a>, request, a complex type that contains settings for a specified association between an Amazon VPC and a query logging configuration.',
  })

export type ResolverQueryLogConfigAssociation = z.infer<
  typeof ResolverQueryLogConfigAssociationSchema
>

export const AssociateResolverQueryLogConfigResponseSchema = z.object({
  ResolverQueryLogConfigAssociation: z
    .intersection(
      ResolverQueryLogConfigAssociationSchema,
      z
        .any()
        .meta({
          description:
            'A complex type that contains settings for a specified association between an Amazon VPC and a query logging configuration.',
        }),
    )
    .exactOptional(),
})

export type AssociateResolverQueryLogConfigResponse = z.infer<
  typeof AssociateResolverQueryLogConfigResponseSchema
>

export const AssociateResolverQueryLogConfigRequestSchema = z.object({
  ResolverQueryLogConfigId: z.intersection(
    ResourceIdSchema,
    z
      .any()
      .meta({
        description:
          'The ID of the query logging configuration that you want to associate a VPC with.',
      }),
  ),
  ResourceId: z.intersection(
    ResourceIdSchema,
    z
      .any()
      .meta({
        description:
          '<p>The ID of an Amazon VPC that you want this query logging configuration to log queries for.</p> <note> <p>The VPCs and the query logging configuration must be in the same Region.</p> </note>',
      }),
  ),
})

export type AssociateResolverQueryLogConfigRequest = z.infer<
  typeof AssociateResolverQueryLogConfigRequestSchema
>

export const ResolverRuleAssociationStatusSchema = z.enum([
  'CREATING',
  'COMPLETE',
  'DELETING',
  'FAILED',
  'OVERRIDDEN',
])

export type ResolverRuleAssociationStatus = z.infer<typeof ResolverRuleAssociationStatusSchema>

export const ResolverRuleAssociationSchema = z
  .object({
    Id: z
      .intersection(
        ResourceIdSchema,
        z
          .any()
          .meta({
            description:
              'The ID of the association between a Resolver rule and a VPC. Resolver assigns this value when you submit an <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_route53resolver_AssociateResolverRule.html">AssociateResolverRule</a> request.',
          }),
      )
      .exactOptional(),
    ResolverRuleId: z
      .intersection(
        ResourceIdSchema,
        z
          .any()
          .meta({
            description:
              'The ID of the Resolver rule that you associated with the VPC that is specified by <code>VPCId</code>.',
          }),
      )
      .exactOptional(),
    Name: z
      .intersection(
        NameSchema,
        z
          .any()
          .meta({ description: 'The name of an association between a Resolver rule and a VPC.' }),
      )
      .exactOptional(),
    VPCId: z
      .intersection(
        ResourceIdSchema,
        z
          .any()
          .meta({ description: 'The ID of the VPC that you associated the Resolver rule with.' }),
      )
      .exactOptional(),
    Status: z
      .intersection(
        ResolverRuleAssociationStatusSchema,
        z
          .any()
          .meta({
            description:
              'A code that specifies the current status of the association between a Resolver rule and a VPC.',
          }),
      )
      .exactOptional(),
    StatusMessage: z
      .intersection(
        StatusMessageSchema,
        z
          .any()
          .meta({
            description:
              'A detailed description of the status of the association between a Resolver rule and a VPC.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'In the response to an <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_route53resolver_AssociateResolverRule.html">AssociateResolverRule</a>, <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_route53resolver_DisassociateResolverRule.html">DisassociateResolverRule</a>, or <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_route53resolver_ListResolverRuleAssociations.html">ListResolverRuleAssociations</a> request, provides information about an association between a Resolver rule and a VPC. The association determines which DNS queries that originate in the VPC are forwarded to your network. ',
  })

export type ResolverRuleAssociation = z.infer<typeof ResolverRuleAssociationSchema>

export const AssociateResolverRuleResponseSchema = z.object({
  ResolverRuleAssociation: z
    .intersection(
      ResolverRuleAssociationSchema,
      z
        .any()
        .meta({
          description:
            'Information about the <code>AssociateResolverRule</code> request, including the status of the request.',
        }),
    )
    .exactOptional(),
})

export type AssociateResolverRuleResponse = z.infer<typeof AssociateResolverRuleResponseSchema>

export const AssociateResolverRuleRequestSchema = z.object({
  ResolverRuleId: z.intersection(
    ResourceIdSchema,
    z
      .any()
      .meta({
        description:
          'The ID of the Resolver rule that you want to associate with the VPC. To list the existing Resolver rules, use <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_route53resolver_ListResolverRules.html">ListResolverRules</a>.',
      }),
  ),
  Name: z
    .intersection(
      NameSchema,
      z
        .any()
        .meta({
          description:
            "A name for the association that you're creating between a Resolver rule and a VPC.",
        }),
    )
    .exactOptional(),
  VPCId: z.intersection(
    ResourceIdSchema,
    z
      .any()
      .meta({
        description: 'The ID of the VPC that you want to associate the Resolver rule with.',
      }),
  ),
})

export type AssociateResolverRuleRequest = z.infer<typeof AssociateResolverRuleRequestSchema>

export const ResourceUnavailableExceptionSchema = z.any()

export type ResourceUnavailableException = z.infer<typeof ResourceUnavailableExceptionSchema>

export const UnsignedSchema = z.int()

export type Unsigned = z.infer<typeof UnsignedSchema>

export const FirewallDomainListStatusSchema = z.enum([
  'COMPLETE',
  'COMPLETE_IMPORT_FAILED',
  'IMPORTING',
  'DELETING',
  'UPDATING',
])

export type FirewallDomainListStatus = z.infer<typeof FirewallDomainListStatusSchema>

export const FirewallDomainListSchema = z
  .object({
    Id: z
      .intersection(ResourceIdSchema, z.any().meta({ description: 'The ID of the domain list. ' }))
      .exactOptional(),
    Arn: z
      .intersection(
        ArnSchema,
        z
          .any()
          .meta({ description: 'The Amazon Resource Name (ARN) of the firewall domain list.' }),
      )
      .exactOptional(),
    Name: z
      .intersection(NameSchema, z.any().meta({ description: 'The name of the domain list. ' }))
      .exactOptional(),
    DomainCount: z
      .intersection(
        UnsignedSchema,
        z
          .any()
          .meta({
            description: 'The number of domain names that are specified in the domain list.',
          }),
      )
      .exactOptional(),
    Status: z
      .intersection(
        FirewallDomainListStatusSchema,
        z.any().meta({ description: 'The status of the domain list. ' }),
      )
      .exactOptional(),
    StatusMessage: z
      .intersection(
        StatusMessageSchema,
        z
          .any()
          .meta({
            description: 'Additional information about the status of the list, if available.',
          }),
      )
      .exactOptional(),
    ManagedOwnerName: z
      .intersection(
        ServicePrincipleSchema,
        z
          .any()
          .meta({
            description:
              'The owner of the list, used only for lists that are not managed by you. For example, the managed domain list <code>AWSManagedDomainsMalwareDomainList</code> has the managed owner name <code>Route 53 Resolver DNS Firewall</code>.',
          }),
      )
      .exactOptional(),
    CreatorRequestId: z
      .intersection(
        CreatorRequestIdSchema,
        z
          .any()
          .meta({
            description:
              'A unique string defined by you to identify the request. This allows you to retry failed requests without the risk of running the operation twice. This can be any unique string, for example, a timestamp. ',
          }),
      )
      .exactOptional(),
    CreationTime: z
      .intersection(
        Rfc3339TimeStringSchema,
        z
          .any()
          .meta({
            description:
              'The date and time that the domain list was created, in Unix time format and Coordinated Universal Time (UTC). ',
          }),
      )
      .exactOptional(),
    ModificationTime: z
      .intersection(
        Rfc3339TimeStringSchema,
        z
          .any()
          .meta({
            description:
              'The date and time that the domain list was last modified, in Unix time format and Coordinated Universal Time (UTC). ',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>High-level information about a list of firewall domains for use in a <a>FirewallRule</a>. This is returned by <a>GetFirewallDomainList</a>.</p> <p>To retrieve the domains that are defined for this domain list, call <a>ListFirewallDomains</a>.</p>',
  })

export type FirewallDomainList = z.infer<typeof FirewallDomainListSchema>

export const CreateFirewallDomainListResponseSchema = z.object({
  FirewallDomainList: z
    .intersection(
      FirewallDomainListSchema,
      z.any().meta({ description: 'The domain list that you just created.' }),
    )
    .exactOptional(),
})

export type CreateFirewallDomainListResponse = z.infer<
  typeof CreateFirewallDomainListResponseSchema
>

export const CreateFirewallDomainListRequestSchema = z.object({
  CreatorRequestId: z.intersection(
    CreatorRequestIdSchema,
    z
      .any()
      .meta({
        description:
          'A unique string that identifies the request and that allows you to retry failed requests without the risk of running the operation twice. <code>CreatorRequestId</code> can be any unique string, for example, a date/time stamp. ',
      }),
  ),
  Name: z.intersection(
    NameSchema,
    z
      .any()
      .meta({ description: 'A name that lets you identify the domain list to manage and use it.' }),
  ),
  Tags: z
    .intersection(
      TagListSchema,
      z
        .any()
        .meta({
          description:
            'A list of the tag keys and values that you want to associate with the domain list. ',
        }),
    )
    .exactOptional(),
})

export type CreateFirewallDomainListRequest = z.infer<typeof CreateFirewallDomainListRequestSchema>

export const ActionSchema = z.enum(['ALLOW', 'BLOCK', 'ALERT'])

export type Action = z.infer<typeof ActionSchema>

export const BlockResponseSchema = z.enum(['NODATA', 'NXDOMAIN', 'OVERRIDE'])

export type BlockResponse = z.infer<typeof BlockResponseSchema>

export const BlockOverrideDomainSchema = z.string().min(1).max(255)

export type BlockOverrideDomain = z.infer<typeof BlockOverrideDomainSchema>

export const BlockOverrideDnsTypeSchema = z.literal('CNAME')

export type BlockOverrideDnsType = z.infer<typeof BlockOverrideDnsTypeSchema>

export const FirewallRuleSchema = z
  .object({
    FirewallRuleGroupId: z
      .intersection(
        ResourceIdSchema,
        z
          .any()
          .meta({ description: 'The unique identifier of the firewall rule group of the rule. ' }),
      )
      .exactOptional(),
    FirewallDomainListId: z
      .intersection(
        ResourceIdSchema,
        z.any().meta({ description: "The ID of the domain list that's used in the rule. " }),
      )
      .exactOptional(),
    Name: z
      .intersection(NameSchema, z.any().meta({ description: 'The name of the rule. ' }))
      .exactOptional(),
    Priority: z
      .intersection(
        PrioritySchema,
        z
          .any()
          .meta({
            description:
              'The priority of the rule in the rule group. This value must be unique within the rule group. DNS Firewall processes the rules in a rule group by order of priority, starting from the lowest setting.',
          }),
      )
      .exactOptional(),
    Action: z
      .intersection(
        ActionSchema,
        z
          .any()
          .meta({
            description:
              "<p>The action that DNS Firewall should take on a DNS query when it matches one of the domains in the rule's domain list:</p> <ul> <li> <p> <code>ALLOW</code> - Permit the request to go through.</p> </li> <li> <p> <code>ALERT</code> - Permit the request to go through but send an alert to the logs.</p> </li> <li> <p> <code>BLOCK</code> - Disallow the request. If this is specified, additional handling details are provided in the rule's <code>BlockResponse</code> setting. </p> </li> </ul>",
          }),
      )
      .exactOptional(),
    BlockResponse: z
      .intersection(
        BlockResponseSchema,
        z
          .any()
          .meta({
            description:
              "<p>The way that you want DNS Firewall to block the request. Used for the rule action setting <code>BLOCK</code>.</p> <ul> <li> <p> <code>NODATA</code> - Respond indicating that the query was successful, but no response is available for it.</p> </li> <li> <p> <code>NXDOMAIN</code> - Respond indicating that the domain name that's in the query doesn't exist.</p> </li> <li> <p> <code>OVERRIDE</code> - Provide a custom override in the response. This option requires custom handling details in the rule's <code>BlockOverride*</code> settings. </p> </li> </ul>",
          }),
      )
      .exactOptional(),
    BlockOverrideDomain: z
      .intersection(
        BlockOverrideDomainSchema,
        z
          .any()
          .meta({
            description:
              'The custom DNS record to send back in response to the query. Used for the rule action <code>BLOCK</code> with a <code>BlockResponse</code> setting of <code>OVERRIDE</code>.',
          }),
      )
      .exactOptional(),
    BlockOverrideDnsType: z
      .intersection(
        BlockOverrideDnsTypeSchema,
        z
          .any()
          .meta({
            description:
              "The DNS record's type. This determines the format of the record value that you provided in <code>BlockOverrideDomain</code>. Used for the rule action <code>BLOCK</code> with a <code>BlockResponse</code> setting of <code>OVERRIDE</code>.",
          }),
      )
      .exactOptional(),
    BlockOverrideTtl: z
      .intersection(
        UnsignedSchema,
        z
          .any()
          .meta({
            description:
              'The recommended amount of time, in seconds, for the DNS resolver or web browser to cache the provided override record. Used for the rule action <code>BLOCK</code> with a <code>BlockResponse</code> setting of <code>OVERRIDE</code>.',
          }),
      )
      .exactOptional(),
    CreatorRequestId: z
      .intersection(
        CreatorRequestIdSchema,
        z
          .any()
          .meta({
            description:
              'A unique string defined by you to identify the request. This allows you to retry failed requests without the risk of executing the operation twice. This can be any unique string, for example, a timestamp. ',
          }),
      )
      .exactOptional(),
    CreationTime: z
      .intersection(
        Rfc3339TimeStringSchema,
        z
          .any()
          .meta({
            description:
              'The date and time that the rule was created, in Unix time format and Coordinated Universal Time (UTC). ',
          }),
      )
      .exactOptional(),
    ModificationTime: z
      .intersection(
        Rfc3339TimeStringSchema,
        z
          .any()
          .meta({
            description:
              'The date and time that the rule was last modified, in Unix time format and Coordinated Universal Time (UTC).',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'A single firewall rule in a rule group.' })

export type FirewallRule = z.infer<typeof FirewallRuleSchema>

export const CreateFirewallRuleResponseSchema = z.object({
  FirewallRule: z
    .intersection(
      FirewallRuleSchema,
      z.any().meta({ description: 'The firewall rule that you just created. ' }),
    )
    .exactOptional(),
})

export type CreateFirewallRuleResponse = z.infer<typeof CreateFirewallRuleResponseSchema>

export const BlockOverrideTtlSchema = z.int().min(0).max(604800)

export type BlockOverrideTtl = z.infer<typeof BlockOverrideTtlSchema>

export const CreateFirewallRuleRequestSchema = z.object({
  CreatorRequestId: z.intersection(
    CreatorRequestIdSchema,
    z
      .any()
      .meta({
        description:
          'A unique string that identifies the request and that allows you to retry failed requests without the risk of running the operation twice. <code>CreatorRequestId</code> can be any unique string, for example, a date/time stamp. ',
      }),
  ),
  FirewallRuleGroupId: z.intersection(
    ResourceIdSchema,
    z
      .any()
      .meta({
        description:
          'The unique identifier of the firewall rule group where you want to create the rule. ',
      }),
  ),
  FirewallDomainListId: z.intersection(
    ResourceIdSchema,
    z.any().meta({ description: 'The ID of the domain list that you want to use in the rule. ' }),
  ),
  Priority: z.intersection(
    PrioritySchema,
    z
      .any()
      .meta({
        description:
          '<p>The setting that determines the processing order of the rule in the rule group. DNS Firewall processes the rules in a rule group by order of priority, starting from the lowest setting.</p> <p>You must specify a unique priority for each rule in a rule group. To make it easier to insert rules later, leave space between the numbers, for example, use 100, 200, and so on. You can change the priority setting for the rules in a rule group at any time.</p>',
      }),
  ),
  Action: z.intersection(
    ActionSchema,
    z
      .any()
      .meta({
        description:
          "<p>The action that DNS Firewall should take on a DNS query when it matches one of the domains in the rule's domain list:</p> <ul> <li> <p> <code>ALLOW</code> - Permit the request to go through.</p> </li> <li> <p> <code>ALERT</code> - Permit the request and send metrics and logs to Cloud Watch.</p> </li> <li> <p> <code>BLOCK</code> - Disallow the request. This option requires additional details in the rule's <code>BlockResponse</code>. </p> </li> </ul>",
      }),
  ),
  BlockResponse: z
    .intersection(
      BlockResponseSchema,
      z
        .any()
        .meta({
          description:
            "<p>The way that you want DNS Firewall to block the request, used with the rule action setting <code>BLOCK</code>. </p> <ul> <li> <p> <code>NODATA</code> - Respond indicating that the query was successful, but no response is available for it.</p> </li> <li> <p> <code>NXDOMAIN</code> - Respond indicating that the domain name that's in the query doesn't exist.</p> </li> <li> <p> <code>OVERRIDE</code> - Provide a custom override in the response. This option requires custom handling details in the rule's <code>BlockOverride*</code> settings. </p> </li> </ul> <p>This setting is required if the rule action setting is <code>BLOCK</code>.</p>",
        }),
    )
    .exactOptional(),
  BlockOverrideDomain: z
    .intersection(
      BlockOverrideDomainSchema,
      z
        .any()
        .meta({
          description:
            '<p>The custom DNS record to send back in response to the query. Used for the rule action <code>BLOCK</code> with a <code>BlockResponse</code> setting of <code>OVERRIDE</code>.</p> <p>This setting is required if the <code>BlockResponse</code> setting is <code>OVERRIDE</code>.</p>',
        }),
    )
    .exactOptional(),
  BlockOverrideDnsType: z
    .intersection(
      BlockOverrideDnsTypeSchema,
      z
        .any()
        .meta({
          description:
            "<p>The DNS record's type. This determines the format of the record value that you provided in <code>BlockOverrideDomain</code>. Used for the rule action <code>BLOCK</code> with a <code>BlockResponse</code> setting of <code>OVERRIDE</code>.</p> <p>This setting is required if the <code>BlockResponse</code> setting is <code>OVERRIDE</code>.</p>",
        }),
    )
    .exactOptional(),
  BlockOverrideTtl: z
    .intersection(
      BlockOverrideTtlSchema,
      z
        .any()
        .meta({
          description:
            '<p>The recommended amount of time, in seconds, for the DNS resolver or web browser to cache the provided override record. Used for the rule action <code>BLOCK</code> with a <code>BlockResponse</code> setting of <code>OVERRIDE</code>.</p> <p>This setting is required if the <code>BlockResponse</code> setting is <code>OVERRIDE</code>.</p>',
        }),
    )
    .exactOptional(),
  Name: z.intersection(
    NameSchema,
    z.any().meta({ description: 'A name that lets you identify the rule in the rule group.' }),
  ),
})

export type CreateFirewallRuleRequest = z.infer<typeof CreateFirewallRuleRequestSchema>

export const FirewallRuleGroupStatusSchema = z.enum(['COMPLETE', 'DELETING', 'UPDATING'])

export type FirewallRuleGroupStatus = z.infer<typeof FirewallRuleGroupStatusSchema>

export const AccountIdSchema = z.string().min(12).max(32)

export type AccountId = z.infer<typeof AccountIdSchema>

export const ShareStatusSchema = z.enum(['NOT_SHARED', 'SHARED_WITH_ME', 'SHARED_BY_ME'])

export type ShareStatus = z.infer<typeof ShareStatusSchema>

export const FirewallRuleGroupSchema = z
  .object({
    Id: z
      .intersection(ResourceIdSchema, z.any().meta({ description: 'The ID of the rule group. ' }))
      .exactOptional(),
    Arn: z
      .intersection(
        ArnSchema,
        z.any().meta({ description: 'The ARN (Amazon Resource Name) of the rule group.' }),
      )
      .exactOptional(),
    Name: z
      .intersection(NameSchema, z.any().meta({ description: 'The name of the rule group.' }))
      .exactOptional(),
    RuleCount: z
      .intersection(
        UnsignedSchema,
        z.any().meta({ description: 'The number of rules in the rule group.' }),
      )
      .exactOptional(),
    Status: z
      .intersection(
        FirewallRuleGroupStatusSchema,
        z.any().meta({ description: 'The status of the domain list. ' }),
      )
      .exactOptional(),
    StatusMessage: z
      .intersection(
        StatusMessageSchema,
        z
          .any()
          .meta({
            description: 'Additional information about the status of the rule group, if available.',
          }),
      )
      .exactOptional(),
    OwnerId: z
      .intersection(
        AccountIdSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Web Services account ID for the account that created the rule group. When a rule group is shared with your account, this is the account that has shared the rule group with you. ',
          }),
      )
      .exactOptional(),
    CreatorRequestId: z
      .intersection(
        CreatorRequestIdSchema,
        z
          .any()
          .meta({
            description:
              'A unique string defined by you to identify the request. This allows you to retry failed requests without the risk of running the operation twice. This can be any unique string, for example, a timestamp. ',
          }),
      )
      .exactOptional(),
    ShareStatus: z
      .intersection(
        ShareStatusSchema,
        z
          .any()
          .meta({
            description:
              'Whether the rule group is shared with other Amazon Web Services accounts, or was shared with the current account by another Amazon Web Services account. Sharing is configured through Resource Access Manager (RAM).',
          }),
      )
      .exactOptional(),
    CreationTime: z
      .intersection(
        Rfc3339TimeStringSchema,
        z
          .any()
          .meta({
            description:
              'The date and time that the rule group was created, in Unix time format and Coordinated Universal Time (UTC). ',
          }),
      )
      .exactOptional(),
    ModificationTime: z
      .intersection(
        Rfc3339TimeStringSchema,
        z
          .any()
          .meta({
            description:
              'The date and time that the rule group was last modified, in Unix time format and Coordinated Universal Time (UTC).',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'High-level information for a firewall rule group. A firewall rule group is a collection of rules that DNS Firewall uses to filter DNS network traffic for a VPC. To retrieve the rules for the rule group, call <a>ListFirewallRules</a>.',
  })

export type FirewallRuleGroup = z.infer<typeof FirewallRuleGroupSchema>

export const CreateFirewallRuleGroupResponseSchema = z.object({
  FirewallRuleGroup: z
    .intersection(
      FirewallRuleGroupSchema,
      z.any().meta({ description: 'A collection of rules used to filter DNS network traffic. ' }),
    )
    .exactOptional(),
})

export type CreateFirewallRuleGroupResponse = z.infer<typeof CreateFirewallRuleGroupResponseSchema>

export const CreateFirewallRuleGroupRequestSchema = z.object({
  CreatorRequestId: z.intersection(
    CreatorRequestIdSchema,
    z
      .any()
      .meta({
        description:
          'A unique string defined by you to identify the request. This allows you to retry failed requests without the risk of running the operation twice. This can be any unique string, for example, a timestamp. ',
      }),
  ),
  Name: z.intersection(
    NameSchema,
    z
      .any()
      .meta({ description: 'A name that lets you identify the rule group, to manage and use it.' }),
  ),
  Tags: z
    .intersection(
      TagListSchema,
      z
        .any()
        .meta({
          description:
            'A list of the tag keys and values that you want to associate with the rule group. ',
        }),
    )
    .exactOptional(),
})

export type CreateFirewallRuleGroupRequest = z.infer<typeof CreateFirewallRuleGroupRequestSchema>

export const CreateResolverEndpointResponseSchema = z.object({
  ResolverEndpoint: z
    .intersection(
      ResolverEndpointSchema,
      z
        .any()
        .meta({
          description:
            'Information about the <code>CreateResolverEndpoint</code> request, including the status of the request.',
        }),
    )
    .exactOptional(),
})

export type CreateResolverEndpointResponse = z.infer<typeof CreateResolverEndpointResponseSchema>

export const IpAddressRequestSchema = z
  .object({
    SubnetId: z.intersection(
      SubnetIdSchema,
      z.any().meta({ description: 'The ID of the subnet that contains the IP address. ' }),
    ),
    Ip: z
      .intersection(
        IpSchema,
        z.any().meta({ description: 'The IPv4 address that you want to use for DNS queries.' }),
      )
      .exactOptional(),
    Ipv6: z
      .intersection(
        Ipv6Schema,
        z.any().meta({ description: ' The IPv6 address that you want to use for DNS queries. ' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'In a <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_route53resolver_CreateResolverEndpoint.html">CreateResolverEndpoint</a> request, the IP address that DNS queries originate from (for outbound endpoints) or that you forward DNS queries to (for inbound endpoints). <code>IpAddressRequest</code> also includes the ID of the subnet that contains the IP address.',
  })

export type IpAddressRequest = z.infer<typeof IpAddressRequestSchema>

export const IpAddressesRequestSchema = z.array(IpAddressRequestSchema).min(1).max(20)

export type IpAddressesRequest = z.infer<typeof IpAddressesRequestSchema>

export const CreateResolverEndpointRequestSchema = z.object({
  CreatorRequestId: z.intersection(
    CreatorRequestIdSchema,
    z
      .any()
      .meta({
        description:
          'A unique string that identifies the request and that allows failed requests to be retried without the risk of running the operation twice. <code>CreatorRequestId</code> can be any unique string, for example, a date/time stamp. ',
      }),
  ),
  Name: z
    .intersection(
      NameSchema,
      z
        .any()
        .meta({
          description:
            'A friendly name that lets you easily find a configuration in the Resolver dashboard in the Route 53 console.',
        }),
    )
    .exactOptional(),
  SecurityGroupIds: z.intersection(
    SecurityGroupIdsSchema,
    z
      .any()
      .meta({
        description:
          "The ID of one or more security groups that you want to use to control access to this VPC. The security group that you specify must include one or more inbound rules (for inbound Resolver endpoints) or outbound rules (for outbound Resolver endpoints). Inbound and outbound rules must allow TCP and UDP access. For inbound access, open port 53. For outbound access, open the port that you're using for DNS queries on your network.",
      }),
  ),
  Direction: z.intersection(
    ResolverEndpointDirectionSchema,
    z
      .any()
      .meta({
        description:
          '<p>Specify the applicable value:</p> <ul> <li> <p> <code>INBOUND</code>: Resolver forwards DNS queries to the DNS service for a VPC from your network</p> </li> <li> <p> <code>OUTBOUND</code>: Resolver forwards DNS queries from the DNS service for a VPC to your network</p> </li> </ul>',
      }),
  ),
  IpAddresses: z.intersection(
    IpAddressesRequestSchema,
    z
      .any()
      .meta({
        description:
          'The subnets and IP addresses in your VPC that DNS queries originate from (for outbound endpoints) or that you forward DNS queries to (for inbound endpoints). The subnet ID uniquely identifies a VPC. ',
      }),
  ),
  Tags: z
    .intersection(
      TagListSchema,
      z
        .any()
        .meta({
          description:
            'A list of the tag keys and values that you want to associate with the endpoint.',
        }),
    )
    .exactOptional(),
  ResolverEndpointType: z
    .intersection(
      ResolverEndpointTypeSchema,
      z
        .any()
        .meta({
          description:
            ' For the endpoint type you can choose either IPv4, IPv6. or dual-stack. A dual-stack endpoint means that it will resolve via both IPv4 and IPv6. This endpoint type is applied to all IP addresses. ',
        }),
    )
    .exactOptional(),
})

export type CreateResolverEndpointRequest = z.infer<typeof CreateResolverEndpointRequestSchema>

export const ResolverQueryLogConfigStatusSchema = z.enum([
  'CREATING',
  'CREATED',
  'DELETING',
  'FAILED',
])

export type ResolverQueryLogConfigStatus = z.infer<typeof ResolverQueryLogConfigStatusSchema>

export const CountSchema = z.int()

export type Count = z.infer<typeof CountSchema>

export const ResolverQueryLogConfigNameSchema = z
  .string()
  .regex(/(?!^[0-9]+$)([a-zA-Z0-9\-_' ']+)/)
  .min(1)
  .max(64)

export type ResolverQueryLogConfigName = z.infer<typeof ResolverQueryLogConfigNameSchema>

export const DestinationArnSchema = z.string().min(1).max(600)

export type DestinationArn = z.infer<typeof DestinationArnSchema>

export const ResolverQueryLogConfigSchema = z
  .object({
    Id: z
      .intersection(
        ResourceIdSchema,
        z.any().meta({ description: 'The ID for the query logging configuration.' }),
      )
      .exactOptional(),
    OwnerId: z
      .intersection(
        AccountIdSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Web Services account ID for the account that created the query logging configuration. ',
          }),
      )
      .exactOptional(),
    Status: z
      .intersection(
        ResolverQueryLogConfigStatusSchema,
        z
          .any()
          .meta({
            description:
              "<p>The status of the specified query logging configuration. Valid values include the following:</p> <ul> <li> <p> <code>CREATING</code>: Resolver is creating the query logging configuration.</p> </li> <li> <p> <code>CREATED</code>: The query logging configuration was successfully created. Resolver is logging queries that originate in the specified VPC.</p> </li> <li> <p> <code>DELETING</code>: Resolver is deleting this query logging configuration.</p> </li> <li> <p> <code>FAILED</code>: Resolver can't deliver logs to the location that is specified in the query logging configuration. Here are two common causes:</p> <ul> <li> <p>The specified destination (for example, an Amazon S3 bucket) was deleted.</p> </li> <li> <p>Permissions don't allow sending logs to the destination.</p> </li> </ul> </li> </ul>",
          }),
      )
      .exactOptional(),
    ShareStatus: z
      .intersection(
        ShareStatusSchema,
        z
          .any()
          .meta({
            description:
              'An indication of whether the query logging configuration is shared with other Amazon Web Services accounts, or was shared with the current account by another Amazon Web Services account. Sharing is configured through Resource Access Manager (RAM).',
          }),
      )
      .exactOptional(),
    AssociationCount: z
      .intersection(
        CountSchema,
        z
          .any()
          .meta({
            description:
              'The number of VPCs that are associated with the query logging configuration.',
          }),
      )
      .exactOptional(),
    Arn: z
      .intersection(
        ArnSchema,
        z.any().meta({ description: 'The ARN for the query logging configuration.' }),
      )
      .exactOptional(),
    Name: z
      .intersection(
        ResolverQueryLogConfigNameSchema,
        z.any().meta({ description: 'The name of the query logging configuration. ' }),
      )
      .exactOptional(),
    DestinationArn: z
      .intersection(
        DestinationArnSchema,
        z
          .any()
          .meta({
            description:
              'The ARN of the resource that you want Resolver to send query logs: an Amazon S3 bucket, a CloudWatch Logs log group, or a Kinesis Data Firehose delivery stream.',
          }),
      )
      .exactOptional(),
    CreatorRequestId: z
      .intersection(
        CreatorRequestIdSchema,
        z
          .any()
          .meta({
            description:
              'A unique string that identifies the request that created the query logging configuration. The <code>CreatorRequestId</code> allows failed requests to be retried without the risk of running the operation twice.',
          }),
      )
      .exactOptional(),
    CreationTime: z
      .intersection(
        Rfc3339TimeStringSchema,
        z
          .any()
          .meta({
            description:
              'The date and time that the query logging configuration was created, in Unix time format and Coordinated Universal Time (UTC).',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'In the response to a <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_route53resolver_CreateResolverQueryLogConfig.html">CreateResolverQueryLogConfig</a>, <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_route53resolver_DeleteResolverQueryLogConfig.html">DeleteResolverQueryLogConfig</a>, <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_route53resolver_GetResolverQueryLogConfig.html">GetResolverQueryLogConfig</a>, or <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_route53resolver_ListResolverQueryLogConfigs.html">ListResolverQueryLogConfigs</a> request, a complex type that contains settings for one query logging configuration.',
  })

export type ResolverQueryLogConfig = z.infer<typeof ResolverQueryLogConfigSchema>

export const CreateResolverQueryLogConfigResponseSchema = z.object({
  ResolverQueryLogConfig: z
    .intersection(
      ResolverQueryLogConfigSchema,
      z
        .any()
        .meta({
          description:
            'Information about the <code>CreateResolverQueryLogConfig</code> request, including the status of the request.',
        }),
    )
    .exactOptional(),
})

export type CreateResolverQueryLogConfigResponse = z.infer<
  typeof CreateResolverQueryLogConfigResponseSchema
>

export const CreateResolverQueryLogConfigRequestSchema = z.object({
  Name: z.intersection(
    ResolverQueryLogConfigNameSchema,
    z
      .any()
      .meta({ description: 'The name that you want to give the query logging configuration.' }),
  ),
  DestinationArn: z.intersection(
    DestinationArnSchema,
    z
      .any()
      .meta({
        description:
          '<p>The ARN of the resource that you want Resolver to send query logs. You can send query logs to an S3 bucket, a CloudWatch Logs log group, or a Kinesis Data Firehose delivery stream. Examples of valid values include the following:</p> <ul> <li> <p> <b>S3 bucket</b>: </p> <p> <code>arn:aws:s3:::examplebucket</code> </p> <p>You can optionally append a file prefix to the end of the ARN.</p> <p> <code>arn:aws:s3:::examplebucket/development/</code> </p> </li> <li> <p> <b>CloudWatch Logs log group</b>: </p> <p> <code>arn:aws:logs:us-west-1:123456789012:log-group:/mystack-testgroup-12ABC1AB12A1:*</code> </p> </li> <li> <p> <b>Kinesis Data Firehose delivery stream</b>:</p> <p> <code>arn:aws:kinesis:us-east-2:0123456789:stream/my_stream_name</code> </p> </li> </ul>',
      }),
  ),
  CreatorRequestId: z.intersection(
    CreatorRequestIdSchema,
    z
      .any()
      .meta({
        description:
          'A unique string that identifies the request and that allows failed requests to be retried without the risk of running the operation twice. <code>CreatorRequestId</code> can be any unique string, for example, a date/time stamp. ',
      }),
  ),
  Tags: z
    .intersection(
      TagListSchema,
      z
        .any()
        .meta({
          description:
            'A list of the tag keys and values that you want to associate with the query logging configuration.',
        }),
    )
    .exactOptional(),
})

export type CreateResolverQueryLogConfigRequest = z.infer<
  typeof CreateResolverQueryLogConfigRequestSchema
>

export const DomainNameSchema = z.string().min(1).max(256)

export type DomainName = z.infer<typeof DomainNameSchema>

export const ResolverRuleStatusSchema = z.enum(['COMPLETE', 'DELETING', 'UPDATING', 'FAILED'])

export type ResolverRuleStatus = z.infer<typeof ResolverRuleStatusSchema>

export const RuleTypeOptionSchema = z.enum(['FORWARD', 'SYSTEM', 'RECURSIVE'])

export type RuleTypeOption = z.infer<typeof RuleTypeOptionSchema>

export const PortSchema = z.int().min(0).max(65535)

export type Port = z.infer<typeof PortSchema>

export const TargetAddressSchema = z
  .object({
    Ip: z
      .intersection(
        IpSchema,
        z.any().meta({ description: 'One IPv4 address that you want to forward DNS queries to.' }),
      )
      .exactOptional(),
    Port: z
      .intersection(
        PortSchema,
        z
          .any()
          .meta({
            description: 'The port at <code>Ip</code> that you want to forward DNS queries to.',
          }),
      )
      .exactOptional(),
    Ipv6: z
      .intersection(
        Ipv6Schema,
        z
          .any()
          .meta({ description: ' One IPv6 address that you want to forward DNS queries to. ' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'In a <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_route53resolver_CreateResolverRule.html">CreateResolverRule</a> request, an array of the IPs that you want to forward DNS queries to.',
  })

export type TargetAddress = z.infer<typeof TargetAddressSchema>

export const TargetListSchema = z.array(TargetAddressSchema).min(1)

export type TargetList = z.infer<typeof TargetListSchema>

export const ResolverRuleSchema = z
  .object({
    Id: z
      .intersection(
        ResourceIdSchema,
        z
          .any()
          .meta({
            description: 'The ID that Resolver assigned to the Resolver rule when you created it.',
          }),
      )
      .exactOptional(),
    CreatorRequestId: z
      .intersection(
        CreatorRequestIdSchema,
        z
          .any()
          .meta({
            description:
              'A unique string that you specified when you created the Resolver rule. <code>CreatorRequestId</code> identifies the request and allows failed requests to be retried without the risk of running the operation twice. ',
          }),
      )
      .exactOptional(),
    Arn: z
      .intersection(
        ArnSchema,
        z
          .any()
          .meta({
            description:
              'The ARN (Amazon Resource Name) for the Resolver rule specified by <code>Id</code>.',
          }),
      )
      .exactOptional(),
    DomainName: z
      .intersection(
        DomainNameSchema,
        z
          .any()
          .meta({
            description:
              'DNS queries for this domain name are forwarded to the IP addresses that are specified in <code>TargetIps</code>. If a query matches multiple Resolver rules (example.com and www.example.com), the query is routed using the Resolver rule that contains the most specific domain name (www.example.com).',
          }),
      )
      .exactOptional(),
    Status: z
      .intersection(
        ResolverRuleStatusSchema,
        z
          .any()
          .meta({ description: 'A code that specifies the current status of the Resolver rule.' }),
      )
      .exactOptional(),
    StatusMessage: z
      .intersection(
        StatusMessageSchema,
        z.any().meta({ description: 'A detailed description of the status of a Resolver rule.' }),
      )
      .exactOptional(),
    RuleType: z
      .intersection(
        RuleTypeOptionSchema,
        z
          .any()
          .meta({
            description:
              '<p>When you want to forward DNS queries for specified domain name to resolvers on your network, specify <code>FORWARD</code>.</p> <p>When you have a forwarding rule to forward DNS queries for a domain to your network and you want Resolver to process queries for a subdomain of that domain, specify <code>SYSTEM</code>.</p> <p>For example, to forward DNS queries for example.com to resolvers on your network, you create a rule and specify <code>FORWARD</code> for <code>RuleType</code>. To then have Resolver process queries for apex.example.com, you create a rule and specify <code>SYSTEM</code> for <code>RuleType</code>.</p> <p>Currently, only Resolver can create rules that have a value of <code>RECURSIVE</code> for <code>RuleType</code>.</p>',
          }),
      )
      .exactOptional(),
    Name: z
      .intersection(
        NameSchema,
        z
          .any()
          .meta({
            description:
              'The name for the Resolver rule, which you specified when you created the Resolver rule.',
          }),
      )
      .exactOptional(),
    TargetIps: z
      .intersection(
        TargetListSchema,
        z
          .any()
          .meta({
            description:
              'An array that contains the IP addresses and ports that an outbound endpoint forwards DNS queries to. Typically, these are the IP addresses of DNS resolvers on your network. Specify IPv4 addresses. IPv6 is not supported.',
          }),
      )
      .exactOptional(),
    ResolverEndpointId: z
      .intersection(
        ResourceIdSchema,
        z.any().meta({ description: 'The ID of the endpoint that the rule is associated with.' }),
      )
      .exactOptional(),
    OwnerId: z
      .intersection(
        AccountIdSchema,
        z
          .any()
          .meta({
            description:
              'When a rule is shared with another Amazon Web Services account, the account ID of the account that the rule is shared with.',
          }),
      )
      .exactOptional(),
    ShareStatus: z
      .intersection(
        ShareStatusSchema,
        z
          .any()
          .meta({
            description:
              'Whether the rule is shared and, if so, whether the current account is sharing the rule with another account, or another account is sharing the rule with the current account.',
          }),
      )
      .exactOptional(),
    CreationTime: z
      .intersection(
        Rfc3339TimeStringSchema,
        z
          .any()
          .meta({
            description:
              'The date and time that the Resolver rule was created, in Unix time format and Coordinated Universal Time (UTC).',
          }),
      )
      .exactOptional(),
    ModificationTime: z
      .intersection(
        Rfc3339TimeStringSchema,
        z
          .any()
          .meta({
            description:
              'The date and time that the Resolver rule was last updated, in Unix time format and Coordinated Universal Time (UTC).',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'For queries that originate in your VPC, detailed information about a Resolver rule, which specifies how to route DNS queries out of the VPC. The <code>ResolverRule</code> parameter appears in the response to a <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_route53resolver_CreateResolverRule.html">CreateResolverRule</a>, <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_route53resolver_DeleteResolverRule.html">DeleteResolverRule</a>, <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_route53resolver_GetResolverRule.html">GetResolverRule</a>, <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_route53resolver_ListResolverRules.html">ListResolverRules</a>, or <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_route53resolver_UpdateResolverRule.html">UpdateResolverRule</a> request.',
  })

export type ResolverRule = z.infer<typeof ResolverRuleSchema>

export const CreateResolverRuleResponseSchema = z.object({
  ResolverRule: z
    .intersection(
      ResolverRuleSchema,
      z
        .any()
        .meta({
          description:
            'Information about the <code>CreateResolverRule</code> request, including the status of the request.',
        }),
    )
    .exactOptional(),
})

export type CreateResolverRuleResponse = z.infer<typeof CreateResolverRuleResponseSchema>

export const CreateResolverRuleRequestSchema = z.object({
  CreatorRequestId: z.intersection(
    CreatorRequestIdSchema,
    z
      .any()
      .meta({
        description:
          'A unique string that identifies the request and that allows failed requests to be retried without the risk of running the operation twice. <code>CreatorRequestId</code> can be any unique string, for example, a date/time stamp. ',
      }),
  ),
  Name: z
    .intersection(
      NameSchema,
      z
        .any()
        .meta({
          description:
            'A friendly name that lets you easily find a rule in the Resolver dashboard in the Route 53 console.',
        }),
    )
    .exactOptional(),
  RuleType: z.intersection(
    RuleTypeOptionSchema,
    z
      .any()
      .meta({
        description:
          '<p>When you want to forward DNS queries for specified domain name to resolvers on your network, specify <code>FORWARD</code>.</p> <p>When you have a forwarding rule to forward DNS queries for a domain to your network and you want Resolver to process queries for a subdomain of that domain, specify <code>SYSTEM</code>.</p> <p>For example, to forward DNS queries for example.com to resolvers on your network, you create a rule and specify <code>FORWARD</code> for <code>RuleType</code>. To then have Resolver process queries for apex.example.com, you create a rule and specify <code>SYSTEM</code> for <code>RuleType</code>.</p> <p>Currently, only Resolver can create rules that have a value of <code>RECURSIVE</code> for <code>RuleType</code>.</p>',
      }),
  ),
  DomainName: z.intersection(
    DomainNameSchema,
    z
      .any()
      .meta({
        description:
          'DNS queries for this domain name are forwarded to the IP addresses that you specify in <code>TargetIps</code>. If a query matches multiple Resolver rules (example.com and www.example.com), outbound DNS queries are routed using the Resolver rule that contains the most specific domain name (www.example.com).',
      }),
  ),
  TargetIps: z
    .intersection(
      TargetListSchema,
      z
        .any()
        .meta({
          description:
            '<p>The IPs that you want Resolver to forward DNS queries to. You can specify only IPv4 addresses. Separate IP addresses with a space.</p> <p> <code>TargetIps</code> is available only when the value of <code>Rule type</code> is <code>FORWARD</code>.</p>',
        }),
    )
    .exactOptional(),
  ResolverEndpointId: z
    .intersection(
      ResourceIdSchema,
      z
        .any()
        .meta({
          description:
            'The ID of the outbound Resolver endpoint that you want to use to route DNS queries to the IP addresses that you specify in <code>TargetIps</code>.',
        }),
    )
    .exactOptional(),
  Tags: z
    .intersection(
      TagListSchema,
      z
        .any()
        .meta({
          description:
            'A list of the tag keys and values that you want to associate with the endpoint.',
        }),
    )
    .exactOptional(),
})

export type CreateResolverRuleRequest = z.infer<typeof CreateResolverRuleRequestSchema>

export const DeleteFirewallDomainListResponseSchema = z.object({
  FirewallDomainList: z
    .intersection(
      FirewallDomainListSchema,
      z.any().meta({ description: 'The domain list that you just deleted. ' }),
    )
    .exactOptional(),
})

export type DeleteFirewallDomainListResponse = z.infer<
  typeof DeleteFirewallDomainListResponseSchema
>

export const DeleteFirewallDomainListRequestSchema = z.object({
  FirewallDomainListId: z.intersection(
    ResourceIdSchema,
    z.any().meta({ description: 'The ID of the domain list that you want to delete. ' }),
  ),
})

export type DeleteFirewallDomainListRequest = z.infer<typeof DeleteFirewallDomainListRequestSchema>

export const DeleteFirewallRuleResponseSchema = z.object({
  FirewallRule: z
    .intersection(
      FirewallRuleSchema,
      z
        .any()
        .meta({ description: 'The specification for the firewall rule that you just deleted.' }),
    )
    .exactOptional(),
})

export type DeleteFirewallRuleResponse = z.infer<typeof DeleteFirewallRuleResponseSchema>

export const DeleteFirewallRuleRequestSchema = z.object({
  FirewallRuleGroupId: z.intersection(
    ResourceIdSchema,
    z
      .any()
      .meta({
        description:
          'The unique identifier of the firewall rule group that you want to delete the rule from. ',
      }),
  ),
  FirewallDomainListId: z.intersection(
    ResourceIdSchema,
    z.any().meta({ description: "The ID of the domain list that's used in the rule. " }),
  ),
})

export type DeleteFirewallRuleRequest = z.infer<typeof DeleteFirewallRuleRequestSchema>

export const DeleteFirewallRuleGroupResponseSchema = z.object({
  FirewallRuleGroup: z
    .intersection(
      FirewallRuleGroupSchema,
      z.any().meta({ description: 'A collection of rules used to filter DNS network traffic. ' }),
    )
    .exactOptional(),
})

export type DeleteFirewallRuleGroupResponse = z.infer<typeof DeleteFirewallRuleGroupResponseSchema>

export const DeleteFirewallRuleGroupRequestSchema = z.object({
  FirewallRuleGroupId: z.intersection(
    ResourceIdSchema,
    z
      .any()
      .meta({
        description: 'The unique identifier of the firewall rule group that you want to delete. ',
      }),
  ),
})

export type DeleteFirewallRuleGroupRequest = z.infer<typeof DeleteFirewallRuleGroupRequestSchema>

export const DeleteResolverEndpointResponseSchema = z.object({
  ResolverEndpoint: z
    .intersection(
      ResolverEndpointSchema,
      z
        .any()
        .meta({
          description:
            'Information about the <code>DeleteResolverEndpoint</code> request, including the status of the request.',
        }),
    )
    .exactOptional(),
})

export type DeleteResolverEndpointResponse = z.infer<typeof DeleteResolverEndpointResponseSchema>

export const DeleteResolverEndpointRequestSchema = z.object({
  ResolverEndpointId: z.intersection(
    ResourceIdSchema,
    z.any().meta({ description: 'The ID of the Resolver endpoint that you want to delete.' }),
  ),
})

export type DeleteResolverEndpointRequest = z.infer<typeof DeleteResolverEndpointRequestSchema>

export const DeleteResolverQueryLogConfigResponseSchema = z.object({
  ResolverQueryLogConfig: z
    .intersection(
      ResolverQueryLogConfigSchema,
      z
        .any()
        .meta({
          description:
            'Information about the query logging configuration that you deleted, including the status of the request.',
        }),
    )
    .exactOptional(),
})

export type DeleteResolverQueryLogConfigResponse = z.infer<
  typeof DeleteResolverQueryLogConfigResponseSchema
>

export const DeleteResolverQueryLogConfigRequestSchema = z.object({
  ResolverQueryLogConfigId: z.intersection(
    ResourceIdSchema,
    z
      .any()
      .meta({ description: 'The ID of the query logging configuration that you want to delete.' }),
  ),
})

export type DeleteResolverQueryLogConfigRequest = z.infer<
  typeof DeleteResolverQueryLogConfigRequestSchema
>

export const DeleteResolverRuleResponseSchema = z.object({
  ResolverRule: z
    .intersection(
      ResolverRuleSchema,
      z
        .any()
        .meta({
          description:
            'Information about the <code>DeleteResolverRule</code> request, including the status of the request.',
        }),
    )
    .exactOptional(),
})

export type DeleteResolverRuleResponse = z.infer<typeof DeleteResolverRuleResponseSchema>

export const DeleteResolverRuleRequestSchema = z.object({
  ResolverRuleId: z.intersection(
    ResourceIdSchema,
    z.any().meta({ description: 'The ID of the Resolver rule that you want to delete.' }),
  ),
})

export type DeleteResolverRuleRequest = z.infer<typeof DeleteResolverRuleRequestSchema>

export const ResourceInUseExceptionSchema = z.any()

export type ResourceInUseException = z.infer<typeof ResourceInUseExceptionSchema>

export const DisassociateFirewallRuleGroupResponseSchema = z.object({
  FirewallRuleGroupAssociation: z
    .intersection(
      FirewallRuleGroupAssociationSchema,
      z.any().meta({ description: 'The firewall rule group association that you just removed. ' }),
    )
    .exactOptional(),
})

export type DisassociateFirewallRuleGroupResponse = z.infer<
  typeof DisassociateFirewallRuleGroupResponseSchema
>

export const DisassociateFirewallRuleGroupRequestSchema = z.object({
  FirewallRuleGroupAssociationId: z.intersection(
    ResourceIdSchema,
    z.any().meta({ description: 'The identifier of the <a>FirewallRuleGroupAssociation</a>. ' }),
  ),
})

export type DisassociateFirewallRuleGroupRequest = z.infer<
  typeof DisassociateFirewallRuleGroupRequestSchema
>

export const DisassociateResolverEndpointIpAddressResponseSchema = z.object({
  ResolverEndpoint: z
    .intersection(
      ResolverEndpointSchema,
      z
        .any()
        .meta({
          description:
            'The response to an <code>DisassociateResolverEndpointIpAddress</code> request.',
        }),
    )
    .exactOptional(),
})

export type DisassociateResolverEndpointIpAddressResponse = z.infer<
  typeof DisassociateResolverEndpointIpAddressResponseSchema
>

export const DisassociateResolverEndpointIpAddressRequestSchema = z.object({
  ResolverEndpointId: z.intersection(
    ResourceIdSchema,
    z
      .any()
      .meta({
        description:
          'The ID of the Resolver endpoint that you want to disassociate an IP address from.',
      }),
  ),
  IpAddress: z.intersection(
    IpAddressUpdateSchema,
    z
      .any()
      .meta({ description: 'The IPv4 address that you want to remove from a Resolver endpoint.' }),
  ),
})

export type DisassociateResolverEndpointIpAddressRequest = z.infer<
  typeof DisassociateResolverEndpointIpAddressRequestSchema
>

export const DisassociateResolverQueryLogConfigResponseSchema = z.object({
  ResolverQueryLogConfigAssociation: z
    .intersection(
      ResolverQueryLogConfigAssociationSchema,
      z
        .any()
        .meta({
          description:
            'A complex type that contains settings for the association that you deleted between an Amazon VPC and a query logging configuration.',
        }),
    )
    .exactOptional(),
})

export type DisassociateResolverQueryLogConfigResponse = z.infer<
  typeof DisassociateResolverQueryLogConfigResponseSchema
>

export const DisassociateResolverQueryLogConfigRequestSchema = z.object({
  ResolverQueryLogConfigId: z.intersection(
    ResourceIdSchema,
    z
      .any()
      .meta({
        description:
          'The ID of the query logging configuration that you want to disassociate a specified VPC from.',
      }),
  ),
  ResourceId: z.intersection(
    ResourceIdSchema,
    z
      .any()
      .meta({
        description:
          'The ID of the Amazon VPC that you want to disassociate from a specified query logging configuration.',
      }),
  ),
})

export type DisassociateResolverQueryLogConfigRequest = z.infer<
  typeof DisassociateResolverQueryLogConfigRequestSchema
>

export const DisassociateResolverRuleResponseSchema = z.object({
  ResolverRuleAssociation: z
    .intersection(
      ResolverRuleAssociationSchema,
      z
        .any()
        .meta({
          description:
            'Information about the <code>DisassociateResolverRule</code> request, including the status of the request.',
        }),
    )
    .exactOptional(),
})

export type DisassociateResolverRuleResponse = z.infer<
  typeof DisassociateResolverRuleResponseSchema
>

export const DisassociateResolverRuleRequestSchema = z.object({
  VPCId: z.intersection(
    ResourceIdSchema,
    z
      .any()
      .meta({
        description: 'The ID of the VPC that you want to disassociate the Resolver rule from.',
      }),
  ),
  ResolverRuleId: z.intersection(
    ResourceIdSchema,
    z
      .any()
      .meta({
        description:
          'The ID of the Resolver rule that you want to disassociate from the specified VPC.',
      }),
  ),
})

export type DisassociateResolverRuleRequest = z.infer<typeof DisassociateResolverRuleRequestSchema>

export const FirewallFailOpenStatusSchema = z.enum([
  'ENABLED',
  'DISABLED',
  'USE_LOCAL_RESOURCE_SETTING',
])

export type FirewallFailOpenStatus = z.infer<typeof FirewallFailOpenStatusSchema>

export const FirewallConfigSchema = z
  .object({
    Id: z
      .intersection(
        ResourceIdSchema,
        z.any().meta({ description: 'The ID of the firewall configuration.' }),
      )
      .exactOptional(),
    ResourceId: z
      .intersection(
        ResourceIdSchema,
        z
          .any()
          .meta({ description: 'The ID of the VPC that this firewall configuration applies to.' }),
      )
      .exactOptional(),
    OwnerId: z
      .intersection(
        AccountIdSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Web Services account ID of the owner of the VPC that this firewall configuration applies to.',
          }),
      )
      .exactOptional(),
    FirewallFailOpen: z
      .intersection(
        FirewallFailOpenStatusSchema,
        z
          .any()
          .meta({
            description:
              '<p>Determines how DNS Firewall operates during failures, for example when all traffic that is sent to DNS Firewall fails to receive a reply. </p> <ul> <li> <p>By default, fail open is disabled, which means the failure mode is closed. This approach favors security over availability. DNS Firewall returns a failure error when it is unable to properly evaluate a query. </p> </li> <li> <p>If you enable this option, the failure mode is open. This approach favors availability over security. DNS Firewall allows queries to proceed if it is unable to properly evaluate them. </p> </li> </ul> <p>This behavior is only enforced for VPCs that have at least one DNS Firewall rule group association. </p>',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Configuration of the firewall behavior provided by DNS Firewall for a single VPC from Amazon Virtual Private Cloud (Amazon VPC). ',
  })

export type FirewallConfig = z.infer<typeof FirewallConfigSchema>

export const GetFirewallConfigResponseSchema = z.object({
  FirewallConfig: z
    .intersection(
      FirewallConfigSchema,
      z
        .any()
        .meta({
          description:
            'Configuration of the firewall behavior provided by DNS Firewall for a single VPC from AmazonVPC. ',
        }),
    )
    .exactOptional(),
})

export type GetFirewallConfigResponse = z.infer<typeof GetFirewallConfigResponseSchema>

export const GetFirewallConfigRequestSchema = z.object({
  ResourceId: z.intersection(
    ResourceIdSchema,
    z
      .any()
      .meta({ description: 'The ID of the VPC from Amazon VPC that the configuration is for.' }),
  ),
})

export type GetFirewallConfigRequest = z.infer<typeof GetFirewallConfigRequestSchema>

export const GetFirewallDomainListResponseSchema = z.object({
  FirewallDomainList: z
    .intersection(
      FirewallDomainListSchema,
      z.any().meta({ description: 'The domain list that you requested. ' }),
    )
    .exactOptional(),
})

export type GetFirewallDomainListResponse = z.infer<typeof GetFirewallDomainListResponseSchema>

export const GetFirewallDomainListRequestSchema = z.object({
  FirewallDomainListId: z.intersection(
    ResourceIdSchema,
    z.any().meta({ description: 'The ID of the domain list. ' }),
  ),
})

export type GetFirewallDomainListRequest = z.infer<typeof GetFirewallDomainListRequestSchema>

export const GetFirewallRuleGroupResponseSchema = z.object({
  FirewallRuleGroup: z
    .intersection(
      FirewallRuleGroupSchema,
      z.any().meta({ description: 'A collection of rules used to filter DNS network traffic. ' }),
    )
    .exactOptional(),
})

export type GetFirewallRuleGroupResponse = z.infer<typeof GetFirewallRuleGroupResponseSchema>

export const GetFirewallRuleGroupRequestSchema = z.object({
  FirewallRuleGroupId: z.intersection(
    ResourceIdSchema,
    z.any().meta({ description: 'The unique identifier of the firewall rule group. ' }),
  ),
})

export type GetFirewallRuleGroupRequest = z.infer<typeof GetFirewallRuleGroupRequestSchema>

export const GetFirewallRuleGroupAssociationResponseSchema = z.object({
  FirewallRuleGroupAssociation: z
    .intersection(
      FirewallRuleGroupAssociationSchema,
      z.any().meta({ description: 'The association that you requested. ' }),
    )
    .exactOptional(),
})

export type GetFirewallRuleGroupAssociationResponse = z.infer<
  typeof GetFirewallRuleGroupAssociationResponseSchema
>

export const GetFirewallRuleGroupAssociationRequestSchema = z.object({
  FirewallRuleGroupAssociationId: z.intersection(
    ResourceIdSchema,
    z.any().meta({ description: 'The identifier of the <a>FirewallRuleGroupAssociation</a>. ' }),
  ),
})

export type GetFirewallRuleGroupAssociationRequest = z.infer<
  typeof GetFirewallRuleGroupAssociationRequestSchema
>

export const FirewallRuleGroupPolicySchema = z.string().max(30000)

export type FirewallRuleGroupPolicy = z.infer<typeof FirewallRuleGroupPolicySchema>

export const GetFirewallRuleGroupPolicyResponseSchema = z.object({
  FirewallRuleGroupPolicy: z
    .intersection(
      FirewallRuleGroupPolicySchema,
      z
        .any()
        .meta({
          description:
            'The Identity and Access Management (Amazon Web Services IAM) policy for sharing the specified rule group. You can use the policy to share the rule group using Resource Access Manager (RAM). ',
        }),
    )
    .exactOptional(),
})

export type GetFirewallRuleGroupPolicyResponse = z.infer<
  typeof GetFirewallRuleGroupPolicyResponseSchema
>

export const GetFirewallRuleGroupPolicyRequestSchema = z.object({
  Arn: z.intersection(
    ArnSchema,
    z.any().meta({ description: 'The ARN (Amazon Resource Name) for the rule group.' }),
  ),
})

export type GetFirewallRuleGroupPolicyRequest = z.infer<
  typeof GetFirewallRuleGroupPolicyRequestSchema
>

export const ResolverAutodefinedReverseStatusSchema = z.enum([
  'ENABLING',
  'ENABLED',
  'DISABLING',
  'DISABLED',
  'UPDATING_TO_USE_LOCAL_RESOURCE_SETTING',
  'USE_LOCAL_RESOURCE_SETTING',
])

export type ResolverAutodefinedReverseStatus = z.infer<
  typeof ResolverAutodefinedReverseStatusSchema
>

export const ResolverConfigSchema = z
  .object({
    Id: z
      .intersection(
        ResourceIdSchema,
        z.any().meta({ description: 'ID for the Resolver configuration.' }),
      )
      .exactOptional(),
    ResourceId: z
      .intersection(
        ResourceIdSchema,
        z
          .any()
          .meta({
            description:
              "The ID of the Amazon Virtual Private Cloud VPC that you're configuring Resolver for.",
          }),
      )
      .exactOptional(),
    OwnerId: z
      .intersection(
        AccountIdSchema,
        z
          .any()
          .meta({ description: 'The owner account ID of the Amazon Virtual Private Cloud VPC.' }),
      )
      .exactOptional(),
    AutodefinedReverse: z
      .intersection(
        ResolverAutodefinedReverseStatusSchema,
        z
          .any()
          .meta({
            description:
              '<p> The status of whether or not the Resolver will create autodefined rules for reverse DNS lookups. This is enabled by default. The status can be one of following:</p> <ul> <li> <p> <b>ENABLING:</b> Autodefined rules for reverse DNS lookups are being enabled but are not complete.</p> </li> <li> <p> <b>ENABLED:</b> Autodefined rules for reverse DNS lookups are enabled.</p> </li> <li> <p> <b>DISABLING:</b> Autodefined rules for reverse DNS lookups are being disabled but are not complete.</p> </li> <li> <p> <b>DISABLED:</b> Autodefined rules for reverse DNS lookups are disabled.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'A complex type that contains information about a Resolver configuration for a VPC.',
  })

export type ResolverConfig = z.infer<typeof ResolverConfigSchema>

export const GetResolverConfigResponseSchema = z.object({
  ResolverConfig: z
    .intersection(
      ResolverConfigSchema,
      z
        .any()
        .meta({
          description:
            'Information about the behavior configuration of Route 53 Resolver behavior for the VPC you specified in the <code>GetResolverConfig</code> request.',
        }),
    )
    .exactOptional(),
})

export type GetResolverConfigResponse = z.infer<typeof GetResolverConfigResponseSchema>

export const GetResolverConfigRequestSchema = z.object({
  ResourceId: z.intersection(
    ResourceIdSchema,
    z
      .any()
      .meta({
        description: 'Resource ID of the Amazon VPC that you want to get information about.',
      }),
  ),
})

export type GetResolverConfigRequest = z.infer<typeof GetResolverConfigRequestSchema>

export const ResolverDNSSECValidationStatusSchema = z.enum([
  'ENABLING',
  'ENABLED',
  'DISABLING',
  'DISABLED',
  'UPDATING_TO_USE_LOCAL_RESOURCE_SETTING',
  'USE_LOCAL_RESOURCE_SETTING',
])

export type ResolverDNSSECValidationStatus = z.infer<typeof ResolverDNSSECValidationStatusSchema>

export const ResolverDnssecConfigSchema = z
  .object({
    Id: z
      .intersection(
        ResourceIdSchema,
        z.any().meta({ description: 'The ID for a configuration for DNSSEC validation.' }),
      )
      .exactOptional(),
    OwnerId: z
      .intersection(
        AccountIdSchema,
        z
          .any()
          .meta({
            description:
              'The owner account ID of the virtual private cloud (VPC) for a configuration for DNSSEC validation.',
          }),
      )
      .exactOptional(),
    ResourceId: z
      .intersection(
        ResourceIdSchema,
        z
          .any()
          .meta({
            description:
              "The ID of the virtual private cloud (VPC) that you're configuring the DNSSEC validation status for.",
          }),
      )
      .exactOptional(),
    ValidationStatus: z
      .intersection(
        ResolverDNSSECValidationStatusSchema,
        z
          .any()
          .meta({
            description:
              '<p>The validation status for a DNSSEC configuration. The status can be one of the following:</p> <ul> <li> <p> <b>ENABLING:</b> DNSSEC validation is being enabled but is not complete.</p> </li> <li> <p> <b>ENABLED:</b> DNSSEC validation is enabled.</p> </li> <li> <p> <b>DISABLING:</b> DNSSEC validation is being disabled but is not complete.</p> </li> <li> <p> <b>DISABLED</b> DNSSEC validation is disabled.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'A complex type that contains information about a configuration for DNSSEC validation.',
  })

export type ResolverDnssecConfig = z.infer<typeof ResolverDnssecConfigSchema>

export const GetResolverDnssecConfigResponseSchema = z.object({
  ResolverDNSSECConfig: z
    .intersection(
      ResolverDnssecConfigSchema,
      z.any().meta({ description: 'The information about a configuration for DNSSEC validation.' }),
    )
    .exactOptional(),
})

export type GetResolverDnssecConfigResponse = z.infer<typeof GetResolverDnssecConfigResponseSchema>

export const GetResolverDnssecConfigRequestSchema = z.object({
  ResourceId: z.intersection(
    ResourceIdSchema,
    z
      .any()
      .meta({
        description: 'The ID of the virtual private cloud (VPC) for the DNSSEC validation status.',
      }),
  ),
})

export type GetResolverDnssecConfigRequest = z.infer<typeof GetResolverDnssecConfigRequestSchema>

export const GetResolverEndpointResponseSchema = z.object({
  ResolverEndpoint: z
    .intersection(
      ResolverEndpointSchema,
      z
        .any()
        .meta({
          description:
            'Information about the Resolver endpoint that you specified in a <code>GetResolverEndpoint</code> request.',
        }),
    )
    .exactOptional(),
})

export type GetResolverEndpointResponse = z.infer<typeof GetResolverEndpointResponseSchema>

export const GetResolverEndpointRequestSchema = z.object({
  ResolverEndpointId: z.intersection(
    ResourceIdSchema,
    z
      .any()
      .meta({
        description: 'The ID of the Resolver endpoint that you want to get information about.',
      }),
  ),
})

export type GetResolverEndpointRequest = z.infer<typeof GetResolverEndpointRequestSchema>

export const GetResolverQueryLogConfigResponseSchema = z.object({
  ResolverQueryLogConfig: z
    .intersection(
      ResolverQueryLogConfigSchema,
      z
        .any()
        .meta({
          description:
            'Information about the Resolver query logging configuration that you specified in a <code>GetQueryLogConfig</code> request.',
        }),
    )
    .exactOptional(),
})

export type GetResolverQueryLogConfigResponse = z.infer<
  typeof GetResolverQueryLogConfigResponseSchema
>

export const GetResolverQueryLogConfigRequestSchema = z.object({
  ResolverQueryLogConfigId: z.intersection(
    ResourceIdSchema,
    z
      .any()
      .meta({
        description:
          'The ID of the Resolver query logging configuration that you want to get information about.',
      }),
  ),
})

export type GetResolverQueryLogConfigRequest = z.infer<
  typeof GetResolverQueryLogConfigRequestSchema
>

export const GetResolverQueryLogConfigAssociationResponseSchema = z.object({
  ResolverQueryLogConfigAssociation: z
    .intersection(
      ResolverQueryLogConfigAssociationSchema,
      z
        .any()
        .meta({
          description:
            'Information about the Resolver query logging configuration association that you specified in a <code>GetQueryLogConfigAssociation</code> request.',
        }),
    )
    .exactOptional(),
})

export type GetResolverQueryLogConfigAssociationResponse = z.infer<
  typeof GetResolverQueryLogConfigAssociationResponseSchema
>

export const GetResolverQueryLogConfigAssociationRequestSchema = z.object({
  ResolverQueryLogConfigAssociationId: z.intersection(
    ResourceIdSchema,
    z
      .any()
      .meta({
        description:
          'The ID of the Resolver query logging configuration association that you want to get information about.',
      }),
  ),
})

export type GetResolverQueryLogConfigAssociationRequest = z.infer<
  typeof GetResolverQueryLogConfigAssociationRequestSchema
>

export const ResolverQueryLogConfigPolicySchema = z.string().max(30000)

export type ResolverQueryLogConfigPolicy = z.infer<typeof ResolverQueryLogConfigPolicySchema>

export const GetResolverQueryLogConfigPolicyResponseSchema = z.object({
  ResolverQueryLogConfigPolicy: z
    .intersection(
      ResolverQueryLogConfigPolicySchema,
      z
        .any()
        .meta({
          description:
            'Information about the query logging policy for the query logging configuration that you specified in a <code>GetResolverQueryLogConfigPolicy</code> request.',
        }),
    )
    .exactOptional(),
})

export type GetResolverQueryLogConfigPolicyResponse = z.infer<
  typeof GetResolverQueryLogConfigPolicyResponseSchema
>

export const GetResolverQueryLogConfigPolicyRequestSchema = z.object({
  Arn: z.intersection(
    ArnSchema,
    z
      .any()
      .meta({
        description:
          'The ARN of the query logging configuration that you want to get the query logging policy for.',
      }),
  ),
})

export type GetResolverQueryLogConfigPolicyRequest = z.infer<
  typeof GetResolverQueryLogConfigPolicyRequestSchema
>

export const UnknownResourceExceptionSchema = z.any()

export type UnknownResourceException = z.infer<typeof UnknownResourceExceptionSchema>

export const GetResolverRuleResponseSchema = z.object({
  ResolverRule: z
    .intersection(
      ResolverRuleSchema,
      z
        .any()
        .meta({
          description:
            'Information about the Resolver rule that you specified in a <code>GetResolverRule</code> request.',
        }),
    )
    .exactOptional(),
})

export type GetResolverRuleResponse = z.infer<typeof GetResolverRuleResponseSchema>

export const GetResolverRuleRequestSchema = z.object({
  ResolverRuleId: z.intersection(
    ResourceIdSchema,
    z
      .any()
      .meta({ description: 'The ID of the Resolver rule that you want to get information about.' }),
  ),
})

export type GetResolverRuleRequest = z.infer<typeof GetResolverRuleRequestSchema>

export const GetResolverRuleAssociationResponseSchema = z.object({
  ResolverRuleAssociation: z
    .intersection(
      ResolverRuleAssociationSchema,
      z
        .any()
        .meta({
          description:
            'Information about the Resolver rule association that you specified in a <code>GetResolverRuleAssociation</code> request.',
        }),
    )
    .exactOptional(),
})

export type GetResolverRuleAssociationResponse = z.infer<
  typeof GetResolverRuleAssociationResponseSchema
>

export const GetResolverRuleAssociationRequestSchema = z.object({
  ResolverRuleAssociationId: z.intersection(
    ResourceIdSchema,
    z
      .any()
      .meta({
        description:
          'The ID of the Resolver rule association that you want to get information about.',
      }),
  ),
})

export type GetResolverRuleAssociationRequest = z.infer<
  typeof GetResolverRuleAssociationRequestSchema
>

export const ResolverRulePolicySchema = z.string().max(30000)

export type ResolverRulePolicy = z.infer<typeof ResolverRulePolicySchema>

export const GetResolverRulePolicyResponseSchema = z.object({
  ResolverRulePolicy: z
    .intersection(
      ResolverRulePolicySchema,
      z
        .any()
        .meta({
          description:
            'The Resolver rule policy for the rule that you specified in a <code>GetResolverRulePolicy</code> request.',
        }),
    )
    .exactOptional(),
})

export type GetResolverRulePolicyResponse = z.infer<typeof GetResolverRulePolicyResponseSchema>

export const GetResolverRulePolicyRequestSchema = z.object({
  Arn: z.intersection(
    ArnSchema,
    z
      .any()
      .meta({
        description:
          'The ID of the Resolver rule that you want to get the Resolver rule policy for.',
      }),
  ),
})

export type GetResolverRulePolicyRequest = z.infer<typeof GetResolverRulePolicyRequestSchema>

export const ImportFirewallDomainsResponseSchema = z.object({
  Id: z
    .intersection(
      ResourceIdSchema,
      z
        .any()
        .meta({
          description: 'The Id of the firewall domain list that DNS Firewall just updated.',
        }),
    )
    .exactOptional(),
  Name: z
    .intersection(NameSchema, z.any().meta({ description: 'The name of the domain list. ' }))
    .exactOptional(),
  Status: z
    .intersection(
      FirewallDomainListStatusSchema,
      z.any().meta({ description: 'Status of the import request.' }),
    )
    .exactOptional(),
  StatusMessage: z
    .intersection(
      StatusMessageSchema,
      z
        .any()
        .meta({
          description: 'Additional information about the status of the list, if available.',
        }),
    )
    .exactOptional(),
})

export type ImportFirewallDomainsResponse = z.infer<typeof ImportFirewallDomainsResponseSchema>

export const FirewallDomainImportOperationSchema = z.literal('REPLACE')

export type FirewallDomainImportOperation = z.infer<typeof FirewallDomainImportOperationSchema>

export const DomainListFileUrlSchema = z.string().min(1).max(1024)

export type DomainListFileUrl = z.infer<typeof DomainListFileUrlSchema>

export const ImportFirewallDomainsRequestSchema = z.object({
  FirewallDomainListId: z.intersection(
    ResourceIdSchema,
    z
      .any()
      .meta({
        description: 'The ID of the domain list that you want to modify with the import operation.',
      }),
  ),
  Operation: z.intersection(
    FirewallDomainImportOperationSchema,
    z
      .any()
      .meta({
        description:
          'What you want DNS Firewall to do with the domains that are listed in the file. This must be set to <code>REPLACE</code>, which updates the domain list to exactly match the list in the file. ',
      }),
  ),
  DomainFileUrl: z.intersection(
    DomainListFileUrlSchema,
    z
      .any()
      .meta({
        description:
          "<p>The fully qualified URL or URI of the file stored in Amazon Simple Storage Service (Amazon S3) that contains the list of domains to import.</p> <p>The file must be in an S3 bucket that's in the same Region as your DNS Firewall. The file must be a text file and must contain a single domain per line.</p>",
      }),
  ),
})

export type ImportFirewallDomainsRequest = z.infer<typeof ImportFirewallDomainsRequestSchema>

export const NextTokenSchema = z.string()

export type NextToken = z.infer<typeof NextTokenSchema>

export const FirewallConfigListSchema = z.array(FirewallConfigSchema)

export type FirewallConfigList = z.infer<typeof FirewallConfigListSchema>

export const ListFirewallConfigsResponseSchema = z.object({
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'If objects are still available for retrieval, Resolver returns this token in the response. To retrieve the next batch of objects, provide this token in your next request.',
        }),
    )
    .exactOptional(),
  FirewallConfigs: z
    .intersection(
      FirewallConfigListSchema,
      z
        .any()
        .meta({
          description:
            'The configurations for the firewall behavior provided by DNS Firewall for VPCs from Amazon Virtual Private Cloud (Amazon VPC). ',
        }),
    )
    .exactOptional(),
})

export type ListFirewallConfigsResponse = z.infer<typeof ListFirewallConfigsResponseSchema>

export const ListFirewallConfigsMaxResultSchema = z.int().min(5).max(10)

export type ListFirewallConfigsMaxResult = z.infer<typeof ListFirewallConfigsMaxResultSchema>

export const ListFirewallConfigsRequestSchema = z.object({
  MaxResults: z
    .intersection(
      ListFirewallConfigsMaxResultSchema,
      z
        .any()
        .meta({
          description:
            "<p>The maximum number of objects that you want Resolver to return for this request. If more objects are available, in the response, Resolver provides a <code>NextToken</code> value that you can use in a subsequent call to get the next batch of objects.</p> <p>If you don't specify a value for <code>MaxResults</code>, Resolver returns up to 100 objects. </p>",
        }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            '<p>For the first call to this list request, omit this value.</p> <p>When you request a list of objects, Resolver returns at most the number of objects specified in <code>MaxResults</code>. If more objects are available for retrieval, Resolver returns a <code>NextToken</code> value in the response. To retrieve the next batch of objects, use the token that was returned for the prior request in your next request.</p>',
        }),
    )
    .exactOptional(),
})

export type ListFirewallConfigsRequest = z.infer<typeof ListFirewallConfigsRequestSchema>

export const FirewallDomainListMetadataSchema = z
  .object({
    Id: z
      .intersection(ResourceIdSchema, z.any().meta({ description: 'The ID of the domain list. ' }))
      .exactOptional(),
    Arn: z
      .intersection(
        ArnSchema,
        z
          .any()
          .meta({
            description: 'The Amazon Resource Name (ARN) of the firewall domain list metadata.',
          }),
      )
      .exactOptional(),
    Name: z
      .intersection(NameSchema, z.any().meta({ description: 'The name of the domain list. ' }))
      .exactOptional(),
    CreatorRequestId: z
      .intersection(
        CreatorRequestIdSchema,
        z
          .any()
          .meta({
            description:
              'A unique string defined by you to identify the request. This allows you to retry failed requests without the risk of running the operation twice. This can be any unique string, for example, a timestamp. ',
          }),
      )
      .exactOptional(),
    ManagedOwnerName: z
      .intersection(
        ServicePrincipleSchema,
        z
          .any()
          .meta({
            description:
              'The owner of the list, used only for lists that are not managed by you. For example, the managed domain list <code>AWSManagedDomainsMalwareDomainList</code> has the managed owner name <code>Route 53 Resolver DNS Firewall</code>.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>Minimal high-level information for a firewall domain list. The action <a>ListFirewallDomainLists</a> returns an array of these objects. </p> <p>To retrieve full information for a firewall domain list, call <a>GetFirewallDomainList</a> and <a>ListFirewallDomains</a>.</p>',
  })

export type FirewallDomainListMetadata = z.infer<typeof FirewallDomainListMetadataSchema>

export const FirewallDomainListMetadataListSchema = z.array(FirewallDomainListMetadataSchema)

export type FirewallDomainListMetadataList = z.infer<typeof FirewallDomainListMetadataListSchema>

export const ListFirewallDomainListsResponseSchema = z.object({
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'If objects are still available for retrieval, Resolver returns this token in the response. To retrieve the next batch of objects, provide this token in your next request.',
        }),
    )
    .exactOptional(),
  FirewallDomainLists: z
    .intersection(
      FirewallDomainListMetadataListSchema,
      z
        .any()
        .meta({
          description:
            "<p>A list of the domain lists that you have defined. </p> <p>This might be a partial list of the domain lists that you've defined. For information, see <code>MaxResults</code>. </p>",
        }),
    )
    .exactOptional(),
})

export type ListFirewallDomainListsResponse = z.infer<typeof ListFirewallDomainListsResponseSchema>

export const MaxResultsSchema = z.int().min(1).max(100)

export type MaxResults = z.infer<typeof MaxResultsSchema>

export const ListFirewallDomainListsRequestSchema = z.object({
  MaxResults: z
    .intersection(
      MaxResultsSchema,
      z
        .any()
        .meta({
          description:
            "<p>The maximum number of objects that you want Resolver to return for this request. If more objects are available, in the response, Resolver provides a <code>NextToken</code> value that you can use in a subsequent call to get the next batch of objects.</p> <p>If you don't specify a value for <code>MaxResults</code>, Resolver returns up to 100 objects. </p>",
        }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            '<p>For the first call to this list request, omit this value.</p> <p>When you request a list of objects, Resolver returns at most the number of objects specified in <code>MaxResults</code>. If more objects are available for retrieval, Resolver returns a <code>NextToken</code> value in the response. To retrieve the next batch of objects, use the token that was returned for the prior request in your next request.</p>',
        }),
    )
    .exactOptional(),
})

export type ListFirewallDomainListsRequest = z.infer<typeof ListFirewallDomainListsRequestSchema>

export const FirewallDomainNameSchema = z.string().min(1).max(255)

export type FirewallDomainName = z.infer<typeof FirewallDomainNameSchema>

export const FirewallDomainsSchema = z.array(FirewallDomainNameSchema)

export type FirewallDomains = z.infer<typeof FirewallDomainsSchema>

export const ListFirewallDomainsResponseSchema = z.object({
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'If objects are still available for retrieval, Resolver returns this token in the response. To retrieve the next batch of objects, provide this token in your next request.',
        }),
    )
    .exactOptional(),
  Domains: z
    .intersection(
      FirewallDomainsSchema,
      z
        .any()
        .meta({
          description:
            "<p>A list of the domains in the firewall domain list. </p> <p>This might be a partial list of the domains that you've defined in the domain list. For information, see <code>MaxResults</code>. </p>",
        }),
    )
    .exactOptional(),
})

export type ListFirewallDomainsResponse = z.infer<typeof ListFirewallDomainsResponseSchema>

export const ListDomainMaxResultsSchema = z.int().min(1).max(5000)

export type ListDomainMaxResults = z.infer<typeof ListDomainMaxResultsSchema>

export const ListFirewallDomainsRequestSchema = z.object({
  FirewallDomainListId: z.intersection(
    ResourceIdSchema,
    z.any().meta({ description: 'The ID of the domain list whose domains you want to retrieve. ' }),
  ),
  MaxResults: z
    .intersection(
      ListDomainMaxResultsSchema,
      z
        .any()
        .meta({
          description:
            "<p>The maximum number of objects that you want Resolver to return for this request. If more objects are available, in the response, Resolver provides a <code>NextToken</code> value that you can use in a subsequent call to get the next batch of objects.</p> <p>If you don't specify a value for <code>MaxResults</code>, Resolver returns up to 100 objects. </p>",
        }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            '<p>For the first call to this list request, omit this value.</p> <p>When you request a list of objects, Resolver returns at most the number of objects specified in <code>MaxResults</code>. If more objects are available for retrieval, Resolver returns a <code>NextToken</code> value in the response. To retrieve the next batch of objects, use the token that was returned for the prior request in your next request.</p>',
        }),
    )
    .exactOptional(),
})

export type ListFirewallDomainsRequest = z.infer<typeof ListFirewallDomainsRequestSchema>

export const FirewallRuleGroupAssociationsSchema = z.array(FirewallRuleGroupAssociationSchema)

export type FirewallRuleGroupAssociations = z.infer<typeof FirewallRuleGroupAssociationsSchema>

export const ListFirewallRuleGroupAssociationsResponseSchema = z.object({
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'If objects are still available for retrieval, Resolver returns this token in the response. To retrieve the next batch of objects, provide this token in your next request.',
        }),
    )
    .exactOptional(),
  FirewallRuleGroupAssociations: z
    .intersection(
      FirewallRuleGroupAssociationsSchema,
      z
        .any()
        .meta({
          description:
            '<p>A list of your firewall rule group associations.</p> <p>This might be a partial list of the associations that you have defined. For information, see <code>MaxResults</code>. </p>',
        }),
    )
    .exactOptional(),
})

export type ListFirewallRuleGroupAssociationsResponse = z.infer<
  typeof ListFirewallRuleGroupAssociationsResponseSchema
>

export const ListFirewallRuleGroupAssociationsRequestSchema = z.object({
  FirewallRuleGroupId: z
    .intersection(
      ResourceIdSchema,
      z
        .any()
        .meta({
          description:
            'The unique identifier of the firewall rule group that you want to retrieve the associations for. Leave this blank to retrieve associations for any rule group. ',
        }),
    )
    .exactOptional(),
  VpcId: z
    .intersection(
      ResourceIdSchema,
      z
        .any()
        .meta({
          description:
            'The unique identifier of the VPC that you want to retrieve the associations for. Leave this blank to retrieve associations for any VPC. ',
        }),
    )
    .exactOptional(),
  Priority: z
    .intersection(
      PrioritySchema,
      z
        .any()
        .meta({
          description:
            'The setting that determines the processing order of the rule group among the rule groups that are associated with a single VPC. DNS Firewall filters VPC traffic starting from the rule group with the lowest numeric priority setting. ',
        }),
    )
    .exactOptional(),
  Status: z
    .intersection(
      FirewallRuleGroupAssociationStatusSchema,
      z
        .any()
        .meta({
          description:
            "The association <code>Status</code> setting that you want DNS Firewall to filter on for the list. If you don't specify this, then DNS Firewall returns all associations, regardless of status.",
        }),
    )
    .exactOptional(),
  MaxResults: z
    .intersection(
      MaxResultsSchema,
      z
        .any()
        .meta({
          description:
            "<p>The maximum number of objects that you want Resolver to return for this request. If more objects are available, in the response, Resolver provides a <code>NextToken</code> value that you can use in a subsequent call to get the next batch of objects.</p> <p>If you don't specify a value for <code>MaxResults</code>, Resolver returns up to 100 objects. </p>",
        }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            '<p>For the first call to this list request, omit this value.</p> <p>When you request a list of objects, Resolver returns at most the number of objects specified in <code>MaxResults</code>. If more objects are available for retrieval, Resolver returns a <code>NextToken</code> value in the response. To retrieve the next batch of objects, use the token that was returned for the prior request in your next request.</p>',
        }),
    )
    .exactOptional(),
})

export type ListFirewallRuleGroupAssociationsRequest = z.infer<
  typeof ListFirewallRuleGroupAssociationsRequestSchema
>

export const FirewallRuleGroupMetadataSchema = z
  .object({
    Id: z
      .intersection(ResourceIdSchema, z.any().meta({ description: 'The ID of the rule group. ' }))
      .exactOptional(),
    Arn: z
      .intersection(
        ArnSchema,
        z.any().meta({ description: 'The ARN (Amazon Resource Name) of the rule group.' }),
      )
      .exactOptional(),
    Name: z
      .intersection(NameSchema, z.any().meta({ description: 'The name of the rule group.' }))
      .exactOptional(),
    OwnerId: z
      .intersection(
        AccountIdSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Web Services account ID for the account that created the rule group. When a rule group is shared with your account, this is the account that has shared the rule group with you. ',
          }),
      )
      .exactOptional(),
    CreatorRequestId: z
      .intersection(
        CreatorRequestIdSchema,
        z
          .any()
          .meta({
            description:
              'A unique string defined by you to identify the request. This allows you to retry failed requests without the risk of running the operation twice. This can be any unique string, for example, a timestamp. ',
          }),
      )
      .exactOptional(),
    ShareStatus: z
      .intersection(
        ShareStatusSchema,
        z
          .any()
          .meta({
            description:
              'Whether the rule group is shared with other Amazon Web Services accounts, or was shared with the current account by another Amazon Web Services account. Sharing is configured through Resource Access Manager (RAM).',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>Minimal high-level information for a firewall rule group. The action <a>ListFirewallRuleGroups</a> returns an array of these objects. </p> <p>To retrieve full information for a firewall rule group, call <a>GetFirewallRuleGroup</a> and <a>ListFirewallRules</a>.</p>',
  })

export type FirewallRuleGroupMetadata = z.infer<typeof FirewallRuleGroupMetadataSchema>

export const FirewallRuleGroupMetadataListSchema = z.array(FirewallRuleGroupMetadataSchema)

export type FirewallRuleGroupMetadataList = z.infer<typeof FirewallRuleGroupMetadataListSchema>

export const ListFirewallRuleGroupsResponseSchema = z.object({
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'If objects are still available for retrieval, Resolver returns this token in the response. To retrieve the next batch of objects, provide this token in your next request.',
        }),
    )
    .exactOptional(),
  FirewallRuleGroups: z
    .intersection(
      FirewallRuleGroupMetadataListSchema,
      z
        .any()
        .meta({
          description:
            '<p>A list of your firewall rule groups.</p> <p>This might be a partial list of the rule groups that you have defined. For information, see <code>MaxResults</code>. </p>',
        }),
    )
    .exactOptional(),
})

export type ListFirewallRuleGroupsResponse = z.infer<typeof ListFirewallRuleGroupsResponseSchema>

export const ListFirewallRuleGroupsRequestSchema = z.object({
  MaxResults: z
    .intersection(
      MaxResultsSchema,
      z
        .any()
        .meta({
          description:
            "<p>The maximum number of objects that you want Resolver to return for this request. If more objects are available, in the response, Resolver provides a <code>NextToken</code> value that you can use in a subsequent call to get the next batch of objects.</p> <p>If you don't specify a value for <code>MaxResults</code>, Resolver returns up to 100 objects. </p>",
        }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            '<p>For the first call to this list request, omit this value.</p> <p>When you request a list of objects, Resolver returns at most the number of objects specified in <code>MaxResults</code>. If more objects are available for retrieval, Resolver returns a <code>NextToken</code> value in the response. To retrieve the next batch of objects, use the token that was returned for the prior request in your next request.</p>',
        }),
    )
    .exactOptional(),
})

export type ListFirewallRuleGroupsRequest = z.infer<typeof ListFirewallRuleGroupsRequestSchema>

export const FirewallRulesSchema = z.array(FirewallRuleSchema)

export type FirewallRules = z.infer<typeof FirewallRulesSchema>

export const ListFirewallRulesResponseSchema = z.object({
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'If objects are still available for retrieval, Resolver returns this token in the response. To retrieve the next batch of objects, provide this token in your next request.',
        }),
    )
    .exactOptional(),
  FirewallRules: z
    .intersection(
      FirewallRulesSchema,
      z
        .any()
        .meta({
          description:
            "<p>A list of the rules that you have defined. </p> <p>This might be a partial list of the firewall rules that you've defined. For information, see <code>MaxResults</code>. </p>",
        }),
    )
    .exactOptional(),
})

export type ListFirewallRulesResponse = z.infer<typeof ListFirewallRulesResponseSchema>

export const ListFirewallRulesRequestSchema = z.object({
  FirewallRuleGroupId: z.intersection(
    ResourceIdSchema,
    z
      .any()
      .meta({
        description:
          'The unique identifier of the firewall rule group that you want to retrieve the rules for. ',
      }),
  ),
  Priority: z
    .intersection(
      PrioritySchema,
      z
        .any()
        .meta({
          description:
            '<p>Optional additional filter for the rules to retrieve.</p> <p>The setting that determines the processing order of the rules in a rule group. DNS Firewall processes the rules in a rule group by order of priority, starting from the lowest setting.</p>',
        }),
    )
    .exactOptional(),
  Action: z
    .intersection(
      ActionSchema,
      z
        .any()
        .meta({
          description:
            "<p>Optional additional filter for the rules to retrieve.</p> <p>The action that DNS Firewall should take on a DNS query when it matches one of the domains in the rule's domain list:</p> <ul> <li> <p> <code>ALLOW</code> - Permit the request to go through.</p> </li> <li> <p> <code>ALERT</code> - Permit the request to go through but send an alert to the logs.</p> </li> <li> <p> <code>BLOCK</code> - Disallow the request. If this is specified, additional handling details are provided in the rule's <code>BlockResponse</code> setting. </p> </li> </ul>",
        }),
    )
    .exactOptional(),
  MaxResults: z
    .intersection(
      MaxResultsSchema,
      z
        .any()
        .meta({
          description:
            "<p>The maximum number of objects that you want Resolver to return for this request. If more objects are available, in the response, Resolver provides a <code>NextToken</code> value that you can use in a subsequent call to get the next batch of objects.</p> <p>If you don't specify a value for <code>MaxResults</code>, Resolver returns up to 100 objects. </p>",
        }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            '<p>For the first call to this list request, omit this value.</p> <p>When you request a list of objects, Resolver returns at most the number of objects specified in <code>MaxResults</code>. If more objects are available for retrieval, Resolver returns a <code>NextToken</code> value in the response. To retrieve the next batch of objects, use the token that was returned for the prior request in your next request.</p>',
        }),
    )
    .exactOptional(),
})

export type ListFirewallRulesRequest = z.infer<typeof ListFirewallRulesRequestSchema>

export const ResolverConfigListSchema = z.array(ResolverConfigSchema)

export type ResolverConfigList = z.infer<typeof ResolverConfigListSchema>

export const ListResolverConfigsResponseSchema = z.object({
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            "<p>If a response includes the last of the Resolver configurations that are associated with the current Amazon Web Services account, <code>NextToken</code> doesn't appear in the response.</p> <p>If a response doesn't include the last of the configurations, you can get more configurations by submitting another <code>ListResolverConfigs</code> request. Get the value of <code>NextToken</code> that Amazon Route 53 returned in the previous response and include it in <code>NextToken</code> in the next request.</p>",
        }),
    )
    .exactOptional(),
  ResolverConfigs: z
    .intersection(
      ResolverConfigListSchema,
      z
        .any()
        .meta({
          description:
            'An array that contains one <code>ResolverConfigs</code> element for each Resolver configuration that is associated with the current Amazon Web Services account.',
        }),
    )
    .exactOptional(),
})

export type ListResolverConfigsResponse = z.infer<typeof ListResolverConfigsResponseSchema>

export const ListResolverConfigsMaxResultSchema = z.int().min(5).max(100)

export type ListResolverConfigsMaxResult = z.infer<typeof ListResolverConfigsMaxResultSchema>

export const ListResolverConfigsRequestSchema = z.object({
  MaxResults: z
    .intersection(
      ListResolverConfigsMaxResultSchema,
      z
        .any()
        .meta({
          description:
            "The maximum number of Resolver configurations that you want to return in the response to a <code>ListResolverConfigs</code> request. If you don't specify a value for <code>MaxResults</code>, up to 100 Resolver configurations are returned.",
        }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            '<p>(Optional) If the current Amazon Web Services account has more than <code>MaxResults</code> Resolver configurations, use <code>NextToken</code> to get the second and subsequent pages of results.</p> <p>For the first <code>ListResolverConfigs</code> request, omit this value.</p> <p>For the second and subsequent requests, get the value of <code>NextToken</code> from the previous response and specify that value for <code>NextToken</code> in the request.</p>',
        }),
    )
    .exactOptional(),
})

export type ListResolverConfigsRequest = z.infer<typeof ListResolverConfigsRequestSchema>

export const InvalidNextTokenExceptionSchema = z.any()

export type InvalidNextTokenException = z.infer<typeof InvalidNextTokenExceptionSchema>

export const ResolverDnssecConfigListSchema = z.array(ResolverDnssecConfigSchema)

export type ResolverDnssecConfigList = z.infer<typeof ResolverDnssecConfigListSchema>

export const ListResolverDnssecConfigsResponseSchema = z.object({
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            '<p>If a response includes the last of the DNSSEC configurations that are associated with the current Amazon Web Services account, <code>NextToken</code> doesn\'t appear in the response.</p> <p>If a response doesn\'t include the last of the configurations, you can get more configurations by submitting another <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_ListResolverDnssecConfigs.html">ListResolverDnssecConfigs</a> request. Get the value of <code>NextToken</code> that Amazon Route 53 returned in the previous response and include it in <code>NextToken</code> in the next request.</p>',
        }),
    )
    .exactOptional(),
  ResolverDnssecConfigs: z
    .intersection(
      ResolverDnssecConfigListSchema,
      z
        .any()
        .meta({
          description:
            'An array that contains one <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_ResolverDnssecConfig.html">ResolverDnssecConfig</a> element for each configuration for DNSSEC validation that is associated with the current Amazon Web Services account.',
        }),
    )
    .exactOptional(),
})

export type ListResolverDnssecConfigsResponse = z.infer<
  typeof ListResolverDnssecConfigsResponseSchema
>

export const FilterNameSchema = z.string().min(1).max(64)

export type FilterName = z.infer<typeof FilterNameSchema>

export const FilterValueSchema = z.string().min(1).max(600)

export type FilterValue = z.infer<typeof FilterValueSchema>

export const FilterValuesSchema = z.array(FilterValueSchema)

export type FilterValues = z.infer<typeof FilterValuesSchema>

export const FilterSchema = z
  .object({
    Name: z
      .intersection(
        FilterNameSchema,
        z
          .any()
          .meta({
            description:
              '<p>The name of the parameter that you want to use to filter objects.</p> <p>The valid values for <code>Name</code> depend on the action that you\'re including the filter in, <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_route53resolver_ListResolverEndpoints.html">ListResolverEndpoints</a>, <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_route53resolver_ListResolverRules.html">ListResolverRules</a>, <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_route53resolver_ListResolverRuleAssociations.html">ListResolverRuleAssociations</a>, <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_route53resolver_ListResolverQueryLogConfigs.html">ListResolverQueryLogConfigs</a>, or <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_route53resolver_ListResolverQueryLogConfigAssociations.html">ListResolverQueryLogConfigAssociations</a>.</p> <note> <p>In early versions of Resolver, values for <code>Name</code> were listed as uppercase, with underscore (_) delimiters. For example, <code>CreatorRequestId</code> was originally listed as <code>CREATOR_REQUEST_ID</code>. Uppercase values for <code>Name</code> are still supported.</p> </note> <p> <b>ListResolverEndpoints</b> </p> <p>Valid values for <code>Name</code> include the following:</p> <ul> <li> <p> <code>CreatorRequestId</code>: The value that you specified when you created the Resolver endpoint.</p> </li> <li> <p> <code>Direction</code>: Whether you want to return inbound or outbound Resolver endpoints. If you specify <code>DIRECTION</code> for <code>Name</code>, specify <code>INBOUND</code> or <code>OUTBOUND</code> for <code>Values</code>.</p> </li> <li> <p> <code>HostVPCId</code>: The ID of the VPC that inbound DNS queries pass through on the way from your network to your VPCs in a region, or the VPC that outbound queries pass through on the way from your VPCs to your network. In a <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_route53resolver_CreateResolverEndpoint.html">CreateResolverEndpoint</a> request, <code>SubnetId</code> indirectly identifies the VPC. In a <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_route53resolver_GetResolverEndpoint.html">GetResolverEndpoint</a> request, the VPC ID for a Resolver endpoint is returned in the <code>HostVPCId</code> element. </p> </li> <li> <p> <code>IpAddressCount</code>: The number of IP addresses that you have associated with the Resolver endpoint.</p> </li> <li> <p> <code>Name</code>: The name of the Resolver endpoint.</p> </li> <li> <p> <code>SecurityGroupIds</code>: The IDs of the VPC security groups that you specified when you created the Resolver endpoint.</p> </li> <li> <p> <code>Status</code>: The status of the Resolver endpoint. If you specify <code>Status</code> for <code>Name</code>, specify one of the following status codes for <code>Values</code>: <code>CREATING</code>, <code>OPERATIONAL</code>, <code>UPDATING</code>, <code>AUTO_RECOVERING</code>, <code>ACTION_NEEDED</code>, or <code>DELETING</code>. For more information, see <code>Status</code> in <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_route53resolver_ResolverEndpoint.html">ResolverEndpoint</a>.</p> </li> </ul> <p> <b>ListResolverRules</b> </p> <p>Valid values for <code>Name</code> include the following:</p> <ul> <li> <p> <code>CreatorRequestId</code>: The value that you specified when you created the Resolver rule.</p> </li> <li> <p> <code>DomainName</code>: The domain name for which Resolver is forwarding DNS queries to your network. In the value that you specify for <code>Values</code>, include a trailing dot (.) after the domain name. For example, if the domain name is example.com, specify the following value. Note the "." after <code>com</code>:</p> <p> <code>example.com.</code> </p> </li> <li> <p> <code>Name</code>: The name of the Resolver rule.</p> </li> <li> <p> <code>ResolverEndpointId</code>: The ID of the Resolver endpoint that the Resolver rule is associated with.</p> <note> <p>You can filter on the Resolver endpoint only for rules that have a value of <code>FORWARD</code> for <code>RuleType</code>.</p> </note> </li> <li> <p> <code>Status</code>: The status of the Resolver rule. If you specify <code>Status</code> for <code>Name</code>, specify one of the following status codes for <code>Values</code>: <code>COMPLETE</code>, <code>DELETING</code>, <code>UPDATING</code>, or <code>FAILED</code>.</p> </li> <li> <p> <code>Type</code>: The type of the Resolver rule. If you specify <code>TYPE</code> for <code>Name</code>, specify <code>FORWARD</code> or <code>SYSTEM</code> for <code>Values</code>.</p> </li> </ul> <p> <b>ListResolverRuleAssociations</b> </p> <p>Valid values for <code>Name</code> include the following:</p> <ul> <li> <p> <code>Name</code>: The name of the Resolver rule association.</p> </li> <li> <p> <code>ResolverRuleId</code>: The ID of the Resolver rule that is associated with one or more VPCs.</p> </li> <li> <p> <code>Status</code>: The status of the Resolver rule association. If you specify <code>Status</code> for <code>Name</code>, specify one of the following status codes for <code>Values</code>: <code>CREATING</code>, <code>COMPLETE</code>, <code>DELETING</code>, or <code>FAILED</code>.</p> </li> <li> <p> <code>VPCId</code>: The ID of the VPC that the Resolver rule is associated with.</p> </li> </ul> <p> <b>ListResolverQueryLogConfigs</b> </p> <p>Valid values for <code>Name</code> include the following:</p> <ul> <li> <p> <code>Arn</code>: The ARN for the query logging configuration.</p> </li> <li> <p> <code>AssociationCount</code>: The number of VPCs that are associated with the query logging configuration.</p> </li> <li> <p> <code>CreationTime</code>: The date and time that the query logging configuration was created, in Unix time format and Coordinated Universal Time (UTC). </p> </li> <li> <p> <code>CreatorRequestId</code>: A unique string that identifies the request that created the query logging configuration.</p> </li> <li> <p> <code>Destination</code>: The Amazon Web Services service that you want to forward query logs to. Valid values include the following:</p> <ul> <li> <p> <code>S3</code> </p> </li> <li> <p> <code>CloudWatchLogs</code> </p> </li> <li> <p> <code>KinesisFirehose</code> </p> </li> </ul> </li> <li> <p> <code>DestinationArn</code>: The ARN of the location that Resolver is sending query logs to. This value can be the ARN for an S3 bucket, a CloudWatch Logs log group, or a Kinesis Data Firehose delivery stream.</p> </li> <li> <p> <code>Id</code>: The ID of the query logging configuration</p> </li> <li> <p> <code>Name</code>: The name of the query logging configuration</p> </li> <li> <p> <code>OwnerId</code>: The Amazon Web Services account ID for the account that created the query logging configuration.</p> </li> <li> <p> <code>ShareStatus</code>: An indication of whether the query logging configuration is shared with other Amazon Web Services accounts, or was shared with the current account by another Amazon Web Services account. Valid values include: <code>NOT_SHARED</code>, <code>SHARED_WITH_ME</code>, or <code>SHARED_BY_ME</code>.</p> </li> <li> <p> <code>Status</code>: The status of the query logging configuration. If you specify <code>Status</code> for <code>Name</code>, specify the applicable status code for <code>Values</code>: <code>CREATING</code>, <code>CREATED</code>, <code>DELETING</code>, or <code>FAILED</code>. For more information, see <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_route53resolver_ResolverQueryLogConfig.html#Route53Resolver-Type-route53resolver_ResolverQueryLogConfig-Status">Status</a>. </p> </li> </ul> <p> <b>ListResolverQueryLogConfigAssociations</b> </p> <p>Valid values for <code>Name</code> include the following:</p> <ul> <li> <p> <code>CreationTime</code>: The date and time that the VPC was associated with the query logging configuration, in Unix time format and Coordinated Universal Time (UTC).</p> </li> <li> <p> <code>Error</code>: If the value of <code>Status</code> is <code>FAILED</code>, specify the cause: <code>DESTINATION_NOT_FOUND</code> or <code>ACCESS_DENIED</code>.</p> </li> <li> <p> <code>Id</code>: The ID of the query logging association.</p> </li> <li> <p> <code>ResolverQueryLogConfigId</code>: The ID of the query logging configuration that a VPC is associated with.</p> </li> <li> <p> <code>ResourceId</code>: The ID of the Amazon VPC that is associated with the query logging configuration.</p> </li> <li> <p> <code>Status</code>: The status of the query logging association. If you specify <code>Status</code> for <code>Name</code>, specify the applicable status code for <code>Values</code>: <code>CREATING</code>, <code>CREATED</code>, <code>DELETING</code>, or <code>FAILED</code>. For more information, see <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_route53resolver_ResolverQueryLogConfigAssociation.html#Route53Resolver-Type-route53resolver_ResolverQueryLogConfigAssociation-Status">Status</a>. </p> </li> </ul>',
          }),
      )
      .exactOptional(),
    Values: z
      .intersection(
        FilterValuesSchema,
        z
          .any()
          .meta({
            description:
              "When you're using a <code>List</code> operation and you want the operation to return a subset of objects, such as Resolver endpoints or Resolver rules, the value of the parameter that you want to use to filter objects. For example, to list only inbound Resolver endpoints, specify <code>Direction</code> for <code>Name</code> and specify <code>INBOUND</code> for <code>Values</code>.",
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>For Resolver list operations (<a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_route53resolver_ListResolverEndpoints.html">ListResolverEndpoints</a>, <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_route53resolver_ListResolverRules.html">ListResolverRules</a>, <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_route53resolver_ListResolverRuleAssociations.html">ListResolverRuleAssociations</a>, <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_route53resolver_ListResolverQueryLogConfigs.html">ListResolverQueryLogConfigs</a>, <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_route53resolver_ListResolverQueryLogConfigAssociations.html">ListResolverQueryLogConfigAssociations</a>), and <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_route53resolver_ListResolverDnssecConfigs.html">ListResolverDnssecConfigs</a>), an optional specification to return a subset of objects.</p> <p>To filter objects, such as Resolver endpoints or Resolver rules, you specify <code>Name</code> and <code>Values</code>. For example, to list only inbound Resolver endpoints, specify <code>Direction</code> for <code>Name</code> and specify <code>INBOUND</code> for <code>Values</code>. </p>',
  })

export type Filter = z.infer<typeof FilterSchema>

export const FiltersSchema = z.array(FilterSchema)

export type Filters = z.infer<typeof FiltersSchema>

export const ListResolverDnssecConfigsRequestSchema = z.object({
  MaxResults: z
    .intersection(
      MaxResultsSchema,
      z
        .any()
        .meta({
          description:
            " <i>Optional</i>: An integer that specifies the maximum number of DNSSEC configuration results that you want Amazon Route 53 to return. If you don't specify a value for <code>MaxResults</code>, Route 53 returns up to 100 configuration per page.",
        }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            '<p>(Optional) If the current Amazon Web Services account has more than <code>MaxResults</code> DNSSEC configurations, use <code>NextToken</code> to get the second and subsequent pages of results.</p> <p>For the first <code>ListResolverDnssecConfigs</code> request, omit this value.</p> <p>For the second and subsequent requests, get the value of <code>NextToken</code> from the previous response and specify that value for <code>NextToken</code> in the request.</p>',
        }),
    )
    .exactOptional(),
  Filters: z
    .intersection(
      FiltersSchema,
      z.any().meta({ description: 'An optional specification to return a subset of objects.' }),
    )
    .exactOptional(),
})

export type ListResolverDnssecConfigsRequest = z.infer<
  typeof ListResolverDnssecConfigsRequestSchema
>

export const IpAddressStatusSchema = z.enum([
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

export type IpAddressStatus = z.infer<typeof IpAddressStatusSchema>

export const IpAddressResponseSchema = z
  .object({
    IpId: z
      .intersection(ResourceIdSchema, z.any().meta({ description: 'The ID of one IP address.' }))
      .exactOptional(),
    SubnetId: z
      .intersection(SubnetIdSchema, z.any().meta({ description: 'The ID of one subnet.' }))
      .exactOptional(),
    Ip: z
      .intersection(
        IpSchema,
        z
          .any()
          .meta({
            description: 'One IPv4 address that the Resolver endpoint uses for DNS queries.',
          }),
      )
      .exactOptional(),
    Ipv6: z
      .intersection(
        Ipv6Schema,
        z
          .any()
          .meta({
            description: ' One IPv6 address that the Resolver endpoint uses for DNS queries. ',
          }),
      )
      .exactOptional(),
    Status: z
      .intersection(
        IpAddressStatusSchema,
        z
          .any()
          .meta({ description: 'A status code that gives the current status of the request.' }),
      )
      .exactOptional(),
    StatusMessage: z
      .intersection(
        StatusMessageSchema,
        z
          .any()
          .meta({
            description:
              'A message that provides additional information about the status of the request.',
          }),
      )
      .exactOptional(),
    CreationTime: z
      .intersection(
        Rfc3339TimeStringSchema,
        z
          .any()
          .meta({
            description:
              'The date and time that the IP address was created, in Unix time format and Coordinated Universal Time (UTC).',
          }),
      )
      .exactOptional(),
    ModificationTime: z
      .intersection(
        Rfc3339TimeStringSchema,
        z
          .any()
          .meta({
            description:
              'The date and time that the IP address was last modified, in Unix time format and Coordinated Universal Time (UTC).',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'In the response to a <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_route53resolver_GetResolverEndpoint.html">GetResolverEndpoint</a> request, information about the IP addresses that the Resolver endpoint uses for DNS queries.',
  })

export type IpAddressResponse = z.infer<typeof IpAddressResponseSchema>

export const IpAddressesResponseSchema = z.array(IpAddressResponseSchema)

export type IpAddressesResponse = z.infer<typeof IpAddressesResponseSchema>

export const ListResolverEndpointIpAddressesResponseSchema = z.object({
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'If the specified endpoint has more than <code>MaxResults</code> IP addresses, you can submit another <code>ListResolverEndpointIpAddresses</code> request to get the next group of IP addresses. In the next request, specify the value of <code>NextToken</code> from the previous response. ',
        }),
    )
    .exactOptional(),
  MaxResults: z
    .intersection(
      MaxResultsSchema,
      z
        .any()
        .meta({
          description: 'The value that you specified for <code>MaxResults</code> in the request.',
        }),
    )
    .exactOptional(),
  IpAddresses: z
    .intersection(
      IpAddressesResponseSchema,
      z
        .any()
        .meta({
          description:
            'Information about the IP addresses in your VPC that DNS queries originate from (for outbound endpoints) or that you forward DNS queries to (for inbound endpoints).',
        }),
    )
    .exactOptional(),
})

export type ListResolverEndpointIpAddressesResponse = z.infer<
  typeof ListResolverEndpointIpAddressesResponseSchema
>

export const ListResolverEndpointIpAddressesRequestSchema = z.object({
  ResolverEndpointId: z.intersection(
    ResourceIdSchema,
    z
      .any()
      .meta({
        description: 'The ID of the Resolver endpoint that you want to get IP addresses for.',
      }),
  ),
  MaxResults: z
    .intersection(
      MaxResultsSchema,
      z
        .any()
        .meta({
          description:
            "The maximum number of IP addresses that you want to return in the response to a <code>ListResolverEndpointIpAddresses</code> request. If you don't specify a value for <code>MaxResults</code>, Resolver returns up to 100 IP addresses. ",
        }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            '<p>For the first <code>ListResolverEndpointIpAddresses</code> request, omit this value.</p> <p>If the specified Resolver endpoint has more than <code>MaxResults</code> IP addresses, you can submit another <code>ListResolverEndpointIpAddresses</code> request to get the next group of IP addresses. In the next request, specify the value of <code>NextToken</code> from the previous response. </p>',
        }),
    )
    .exactOptional(),
})

export type ListResolverEndpointIpAddressesRequest = z.infer<
  typeof ListResolverEndpointIpAddressesRequestSchema
>

export const ResolverEndpointsSchema = z.array(ResolverEndpointSchema)

export type ResolverEndpoints = z.infer<typeof ResolverEndpointsSchema>

export const ListResolverEndpointsResponseSchema = z.object({
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'If more than <code>MaxResults</code> IP addresses match the specified criteria, you can submit another <code>ListResolverEndpoint</code> request to get the next group of results. In the next request, specify the value of <code>NextToken</code> from the previous response. ',
        }),
    )
    .exactOptional(),
  MaxResults: z
    .intersection(
      MaxResultsSchema,
      z
        .any()
        .meta({
          description: 'The value that you specified for <code>MaxResults</code> in the request.',
        }),
    )
    .exactOptional(),
  ResolverEndpoints: z
    .intersection(
      ResolverEndpointsSchema,
      z
        .any()
        .meta({
          description:
            'The Resolver endpoints that were created by using the current Amazon Web Services account, and that match the specified filters, if any.',
        }),
    )
    .exactOptional(),
})

export type ListResolverEndpointsResponse = z.infer<typeof ListResolverEndpointsResponseSchema>

export const ListResolverEndpointsRequestSchema = z.object({
  MaxResults: z
    .intersection(
      MaxResultsSchema,
      z
        .any()
        .meta({
          description:
            "The maximum number of Resolver endpoints that you want to return in the response to a <code>ListResolverEndpoints</code> request. If you don't specify a value for <code>MaxResults</code>, Resolver returns up to 100 Resolver endpoints. ",
        }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            '<p>For the first <code>ListResolverEndpoints</code> request, omit this value.</p> <p>If you have more than <code>MaxResults</code> Resolver endpoints, you can submit another <code>ListResolverEndpoints</code> request to get the next group of Resolver endpoints. In the next request, specify the value of <code>NextToken</code> from the previous response. </p>',
        }),
    )
    .exactOptional(),
  Filters: z
    .intersection(
      FiltersSchema,
      z
        .any()
        .meta({
          description:
            '<p>An optional specification to return a subset of Resolver endpoints, such as all inbound Resolver endpoints.</p> <note> <p>If you submit a second or subsequent <code>ListResolverEndpoints</code> request and specify the <code>NextToken</code> parameter, you must use the same values for <code>Filters</code>, if any, as in the previous request.</p> </note>',
        }),
    )
    .exactOptional(),
})

export type ListResolverEndpointsRequest = z.infer<typeof ListResolverEndpointsRequestSchema>

export const ResolverQueryLogConfigAssociationListSchema = z.array(
  ResolverQueryLogConfigAssociationSchema,
)

export type ResolverQueryLogConfigAssociationList = z.infer<
  typeof ResolverQueryLogConfigAssociationListSchema
>

export const ListResolverQueryLogConfigAssociationsResponseSchema = z.object({
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'If there are more than <code>MaxResults</code> query logging associations, you can submit another <code>ListResolverQueryLogConfigAssociations</code> request to get the next group of associations. In the next request, specify the value of <code>NextToken</code> from the previous response. ',
        }),
    )
    .exactOptional(),
  TotalCount: z
    .intersection(
      CountSchema,
      z
        .any()
        .meta({
          description:
            'The total number of query logging associations that were created by the current account in the specified Region. This count can differ from the number of associations that are returned in a <code>ListResolverQueryLogConfigAssociations</code> response, depending on the values that you specify in the request.',
        }),
    )
    .exactOptional(),
  TotalFilteredCount: z
    .intersection(
      CountSchema,
      z
        .any()
        .meta({
          description:
            'The total number of query logging associations that were created by the current account in the specified Region and that match the filters that were specified in the <code>ListResolverQueryLogConfigAssociations</code> request. For the total number of associations that were created by the current account in the specified Region, see <code>TotalCount</code>.',
        }),
    )
    .exactOptional(),
  ResolverQueryLogConfigAssociations: z
    .intersection(
      ResolverQueryLogConfigAssociationListSchema,
      z
        .any()
        .meta({
          description:
            'A list that contains one <code>ResolverQueryLogConfigAssociations</code> element for each query logging association that matches the values that you specified for <code>Filter</code>.',
        }),
    )
    .exactOptional(),
})

export type ListResolverQueryLogConfigAssociationsResponse = z.infer<
  typeof ListResolverQueryLogConfigAssociationsResponseSchema
>

export const SortByKeySchema = z.string().min(1).max(64)

export type SortByKey = z.infer<typeof SortByKeySchema>

export const SortOrderSchema = z.enum(['ASCENDING', 'DESCENDING'])

export type SortOrder = z.infer<typeof SortOrderSchema>

export const ListResolverQueryLogConfigAssociationsRequestSchema = z.object({
  MaxResults: z
    .intersection(
      MaxResultsSchema,
      z
        .any()
        .meta({
          description:
            "The maximum number of query logging associations that you want to return in the response to a <code>ListResolverQueryLogConfigAssociations</code> request. If you don't specify a value for <code>MaxResults</code>, Resolver returns up to 100 query logging associations. ",
        }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            '<p>For the first <code>ListResolverQueryLogConfigAssociations</code> request, omit this value.</p> <p>If there are more than <code>MaxResults</code> query logging associations that match the values that you specify for <code>Filters</code>, you can submit another <code>ListResolverQueryLogConfigAssociations</code> request to get the next group of associations. In the next request, specify the value of <code>NextToken</code> from the previous response. </p>',
        }),
    )
    .exactOptional(),
  Filters: z
    .intersection(
      FiltersSchema,
      z
        .any()
        .meta({
          description:
            '<p>An optional specification to return a subset of query logging associations.</p> <note> <p>If you submit a second or subsequent <code>ListResolverQueryLogConfigAssociations</code> request and specify the <code>NextToken</code> parameter, you must use the same values for <code>Filters</code>, if any, as in the previous request.</p> </note>',
        }),
    )
    .exactOptional(),
  SortBy: z
    .intersection(
      SortByKeySchema,
      z
        .any()
        .meta({
          description:
            "<p>The element that you want Resolver to sort query logging associations by. </p> <note> <p>If you submit a second or subsequent <code>ListResolverQueryLogConfigAssociations</code> request and specify the <code>NextToken</code> parameter, you must use the same value for <code>SortBy</code>, if any, as in the previous request.</p> </note> <p>Valid values include the following elements:</p> <ul> <li> <p> <code>CreationTime</code>: The ID of the query logging association.</p> </li> <li> <p> <code>Error</code>: If the value of <code>Status</code> is <code>FAILED</code>, the value of <code>Error</code> indicates the cause: </p> <ul> <li> <p> <code>DESTINATION_NOT_FOUND</code>: The specified destination (for example, an Amazon S3 bucket) was deleted.</p> </li> <li> <p> <code>ACCESS_DENIED</code>: Permissions don't allow sending logs to the destination.</p> </li> </ul> <p>If <code>Status</code> is a value other than <code>FAILED</code>, <code>ERROR</code> is null.</p> </li> <li> <p> <code>Id</code>: The ID of the query logging association</p> </li> <li> <p> <code>ResolverQueryLogConfigId</code>: The ID of the query logging configuration</p> </li> <li> <p> <code>ResourceId</code>: The ID of the VPC that is associated with the query logging configuration</p> </li> <li> <p> <code>Status</code>: The current status of the configuration. Valid values include the following:</p> <ul> <li> <p> <code>CREATING</code>: Resolver is creating an association between an Amazon VPC and a query logging configuration.</p> </li> <li> <p> <code>CREATED</code>: The association between an Amazon VPC and a query logging configuration was successfully created. Resolver is logging queries that originate in the specified VPC.</p> </li> <li> <p> <code>DELETING</code>: Resolver is deleting this query logging association.</p> </li> <li> <p> <code>FAILED</code>: Resolver either couldn't create or couldn't delete the query logging association. Here are two common causes:</p> <ul> <li> <p>The specified destination (for example, an Amazon S3 bucket) was deleted.</p> </li> <li> <p>Permissions don't allow sending logs to the destination.</p> </li> </ul> </li> </ul> </li> </ul>",
        }),
    )
    .exactOptional(),
  SortOrder: z
    .intersection(
      SortOrderSchema,
      z
        .any()
        .meta({
          description:
            '<p>If you specified a value for <code>SortBy</code>, the order that you want query logging associations to be listed in, <code>ASCENDING</code> or <code>DESCENDING</code>.</p> <note> <p>If you submit a second or subsequent <code>ListResolverQueryLogConfigAssociations</code> request and specify the <code>NextToken</code> parameter, you must use the same value for <code>SortOrder</code>, if any, as in the previous request.</p> </note>',
        }),
    )
    .exactOptional(),
})

export type ListResolverQueryLogConfigAssociationsRequest = z.infer<
  typeof ListResolverQueryLogConfigAssociationsRequestSchema
>

export const ResolverQueryLogConfigListSchema = z.array(ResolverQueryLogConfigSchema)

export type ResolverQueryLogConfigList = z.infer<typeof ResolverQueryLogConfigListSchema>

export const ListResolverQueryLogConfigsResponseSchema = z.object({
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'If there are more than <code>MaxResults</code> query logging configurations, you can submit another <code>ListResolverQueryLogConfigs</code> request to get the next group of configurations. In the next request, specify the value of <code>NextToken</code> from the previous response. ',
        }),
    )
    .exactOptional(),
  TotalCount: z
    .intersection(
      CountSchema,
      z
        .any()
        .meta({
          description:
            'The total number of query logging configurations that were created by the current account in the specified Region. This count can differ from the number of query logging configurations that are returned in a <code>ListResolverQueryLogConfigs</code> response, depending on the values that you specify in the request.',
        }),
    )
    .exactOptional(),
  TotalFilteredCount: z
    .intersection(
      CountSchema,
      z
        .any()
        .meta({
          description:
            'The total number of query logging configurations that were created by the current account in the specified Region and that match the filters that were specified in the <code>ListResolverQueryLogConfigs</code> request. For the total number of query logging configurations that were created by the current account in the specified Region, see <code>TotalCount</code>.',
        }),
    )
    .exactOptional(),
  ResolverQueryLogConfigs: z
    .intersection(
      ResolverQueryLogConfigListSchema,
      z
        .any()
        .meta({
          description:
            'A list that contains one <code>ResolverQueryLogConfig</code> element for each query logging configuration that matches the values that you specified for <code>Filter</code>.',
        }),
    )
    .exactOptional(),
})

export type ListResolverQueryLogConfigsResponse = z.infer<
  typeof ListResolverQueryLogConfigsResponseSchema
>

export const ListResolverQueryLogConfigsRequestSchema = z.object({
  MaxResults: z
    .intersection(
      MaxResultsSchema,
      z
        .any()
        .meta({
          description:
            "The maximum number of query logging configurations that you want to return in the response to a <code>ListResolverQueryLogConfigs</code> request. If you don't specify a value for <code>MaxResults</code>, Resolver returns up to 100 query logging configurations. ",
        }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            '<p>For the first <code>ListResolverQueryLogConfigs</code> request, omit this value.</p> <p>If there are more than <code>MaxResults</code> query logging configurations that match the values that you specify for <code>Filters</code>, you can submit another <code>ListResolverQueryLogConfigs</code> request to get the next group of configurations. In the next request, specify the value of <code>NextToken</code> from the previous response. </p>',
        }),
    )
    .exactOptional(),
  Filters: z
    .intersection(
      FiltersSchema,
      z
        .any()
        .meta({
          description:
            '<p>An optional specification to return a subset of query logging configurations.</p> <note> <p>If you submit a second or subsequent <code>ListResolverQueryLogConfigs</code> request and specify the <code>NextToken</code> parameter, you must use the same values for <code>Filters</code>, if any, as in the previous request.</p> </note>',
        }),
    )
    .exactOptional(),
  SortBy: z
    .intersection(
      SortByKeySchema,
      z
        .any()
        .meta({
          description:
            "<p>The element that you want Resolver to sort query logging configurations by. </p> <note> <p>If you submit a second or subsequent <code>ListResolverQueryLogConfigs</code> request and specify the <code>NextToken</code> parameter, you must use the same value for <code>SortBy</code>, if any, as in the previous request.</p> </note> <p>Valid values include the following elements:</p> <ul> <li> <p> <code>Arn</code>: The ARN of the query logging configuration</p> </li> <li> <p> <code>AssociationCount</code>: The number of VPCs that are associated with the specified configuration </p> </li> <li> <p> <code>CreationTime</code>: The date and time that Resolver returned when the configuration was created</p> </li> <li> <p> <code>CreatorRequestId</code>: The value that was specified for <code>CreatorRequestId</code> when the configuration was created</p> </li> <li> <p> <code>DestinationArn</code>: The location that logs are sent to</p> </li> <li> <p> <code>Id</code>: The ID of the configuration</p> </li> <li> <p> <code>Name</code>: The name of the configuration</p> </li> <li> <p> <code>OwnerId</code>: The Amazon Web Services account number of the account that created the configuration</p> </li> <li> <p> <code>ShareStatus</code>: Whether the configuration is shared with other Amazon Web Services accounts or shared with the current account by another Amazon Web Services account. Sharing is configured through Resource Access Manager (RAM).</p> </li> <li> <p> <code>Status</code>: The current status of the configuration. Valid values include the following:</p> <ul> <li> <p> <code>CREATING</code>: Resolver is creating the query logging configuration.</p> </li> <li> <p> <code>CREATED</code>: The query logging configuration was successfully created. Resolver is logging queries that originate in the specified VPC.</p> </li> <li> <p> <code>DELETING</code>: Resolver is deleting this query logging configuration.</p> </li> <li> <p> <code>FAILED</code>: Resolver either couldn't create or couldn't delete the query logging configuration. Here are two common causes:</p> <ul> <li> <p>The specified destination (for example, an Amazon S3 bucket) was deleted.</p> </li> <li> <p>Permissions don't allow sending logs to the destination.</p> </li> </ul> </li> </ul> </li> </ul>",
        }),
    )
    .exactOptional(),
  SortOrder: z
    .intersection(
      SortOrderSchema,
      z
        .any()
        .meta({
          description:
            '<p>If you specified a value for <code>SortBy</code>, the order that you want query logging configurations to be listed in, <code>ASCENDING</code> or <code>DESCENDING</code>.</p> <note> <p>If you submit a second or subsequent <code>ListResolverQueryLogConfigs</code> request and specify the <code>NextToken</code> parameter, you must use the same value for <code>SortOrder</code>, if any, as in the previous request.</p> </note>',
        }),
    )
    .exactOptional(),
})

export type ListResolverQueryLogConfigsRequest = z.infer<
  typeof ListResolverQueryLogConfigsRequestSchema
>

export const ResolverRuleAssociationsSchema = z.array(ResolverRuleAssociationSchema)

export type ResolverRuleAssociations = z.infer<typeof ResolverRuleAssociationsSchema>

export const ListResolverRuleAssociationsResponseSchema = z.object({
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'If more than <code>MaxResults</code> rule associations match the specified criteria, you can submit another <code>ListResolverRuleAssociation</code> request to get the next group of results. In the next request, specify the value of <code>NextToken</code> from the previous response. ',
        }),
    )
    .exactOptional(),
  MaxResults: z
    .intersection(
      MaxResultsSchema,
      z
        .any()
        .meta({
          description: 'The value that you specified for <code>MaxResults</code> in the request.',
        }),
    )
    .exactOptional(),
  ResolverRuleAssociations: z
    .intersection(
      ResolverRuleAssociationsSchema,
      z
        .any()
        .meta({
          description:
            'The associations that were created between Resolver rules and VPCs using the current Amazon Web Services account, and that match the specified filters, if any.',
        }),
    )
    .exactOptional(),
})

export type ListResolverRuleAssociationsResponse = z.infer<
  typeof ListResolverRuleAssociationsResponseSchema
>

export const ListResolverRuleAssociationsRequestSchema = z.object({
  MaxResults: z
    .intersection(
      MaxResultsSchema,
      z
        .any()
        .meta({
          description:
            "The maximum number of rule associations that you want to return in the response to a <code>ListResolverRuleAssociations</code> request. If you don't specify a value for <code>MaxResults</code>, Resolver returns up to 100 rule associations. ",
        }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            '<p>For the first <code>ListResolverRuleAssociation</code> request, omit this value.</p> <p>If you have more than <code>MaxResults</code> rule associations, you can submit another <code>ListResolverRuleAssociation</code> request to get the next group of rule associations. In the next request, specify the value of <code>NextToken</code> from the previous response. </p>',
        }),
    )
    .exactOptional(),
  Filters: z
    .intersection(
      FiltersSchema,
      z
        .any()
        .meta({
          description:
            '<p>An optional specification to return a subset of Resolver rules, such as Resolver rules that are associated with the same VPC ID.</p> <note> <p>If you submit a second or subsequent <code>ListResolverRuleAssociations</code> request and specify the <code>NextToken</code> parameter, you must use the same values for <code>Filters</code>, if any, as in the previous request.</p> </note>',
        }),
    )
    .exactOptional(),
})

export type ListResolverRuleAssociationsRequest = z.infer<
  typeof ListResolverRuleAssociationsRequestSchema
>

export const ResolverRulesSchema = z.array(ResolverRuleSchema)

export type ResolverRules = z.infer<typeof ResolverRulesSchema>

export const ListResolverRulesResponseSchema = z.object({
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'If more than <code>MaxResults</code> Resolver rules match the specified criteria, you can submit another <code>ListResolverRules</code> request to get the next group of results. In the next request, specify the value of <code>NextToken</code> from the previous response. ',
        }),
    )
    .exactOptional(),
  MaxResults: z
    .intersection(
      MaxResultsSchema,
      z
        .any()
        .meta({
          description: 'The value that you specified for <code>MaxResults</code> in the request.',
        }),
    )
    .exactOptional(),
  ResolverRules: z
    .intersection(
      ResolverRulesSchema,
      z
        .any()
        .meta({
          description:
            'The Resolver rules that were created using the current Amazon Web Services account and that match the specified filters, if any.',
        }),
    )
    .exactOptional(),
})

export type ListResolverRulesResponse = z.infer<typeof ListResolverRulesResponseSchema>

export const ListResolverRulesRequestSchema = z.object({
  MaxResults: z
    .intersection(
      MaxResultsSchema,
      z
        .any()
        .meta({
          description:
            "The maximum number of Resolver rules that you want to return in the response to a <code>ListResolverRules</code> request. If you don't specify a value for <code>MaxResults</code>, Resolver returns up to 100 Resolver rules.",
        }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            '<p>For the first <code>ListResolverRules</code> request, omit this value.</p> <p>If you have more than <code>MaxResults</code> Resolver rules, you can submit another <code>ListResolverRules</code> request to get the next group of Resolver rules. In the next request, specify the value of <code>NextToken</code> from the previous response. </p>',
        }),
    )
    .exactOptional(),
  Filters: z
    .intersection(
      FiltersSchema,
      z
        .any()
        .meta({
          description:
            '<p>An optional specification to return a subset of Resolver rules, such as all Resolver rules that are associated with the same Resolver endpoint.</p> <note> <p>If you submit a second or subsequent <code>ListResolverRules</code> request and specify the <code>NextToken</code> parameter, you must use the same values for <code>Filters</code>, if any, as in the previous request.</p> </note>',
        }),
    )
    .exactOptional(),
})

export type ListResolverRulesRequest = z.infer<typeof ListResolverRulesRequestSchema>

export const ListTagsForResourceResponseSchema = z.object({
  Tags: z
    .intersection(
      TagListSchema,
      z
        .any()
        .meta({
          description:
            'The tags that are associated with the resource that you specified in the <code>ListTagsForResource</code> request.',
        }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'If more than <code>MaxResults</code> tags match the specified criteria, you can submit another <code>ListTagsForResource</code> request to get the next group of results. In the next request, specify the value of <code>NextToken</code> from the previous response. ',
        }),
    )
    .exactOptional(),
})

export type ListTagsForResourceResponse = z.infer<typeof ListTagsForResourceResponseSchema>

export const ListTagsForResourceRequestSchema = z.object({
  ResourceArn: z.intersection(
    ArnSchema,
    z
      .any()
      .meta({
        description:
          'The Amazon Resource Name (ARN) for the resource that you want to list tags for.',
      }),
  ),
  MaxResults: z
    .intersection(
      MaxResultsSchema,
      z
        .any()
        .meta({
          description:
            "The maximum number of tags that you want to return in the response to a <code>ListTagsForResource</code> request. If you don't specify a value for <code>MaxResults</code>, Resolver returns up to 100 tags.",
        }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            '<p>For the first <code>ListTagsForResource</code> request, omit this value.</p> <p>If you have more than <code>MaxResults</code> tags, you can submit another <code>ListTagsForResource</code> request to get the next group of tags for the resource. In the next request, specify the value of <code>NextToken</code> from the previous response. </p>',
        }),
    )
    .exactOptional(),
})

export type ListTagsForResourceRequest = z.infer<typeof ListTagsForResourceRequestSchema>

export const BooleanSchema = z.boolean()

export type Boolean = z.infer<typeof BooleanSchema>

export const PutFirewallRuleGroupPolicyResponseSchema = z.object({
  ReturnValue: z.intersection(BooleanSchema, z.any().meta({ description: '<p/>' })).exactOptional(),
})

export type PutFirewallRuleGroupPolicyResponse = z.infer<
  typeof PutFirewallRuleGroupPolicyResponseSchema
>

export const PutFirewallRuleGroupPolicyRequestSchema = z.object({
  Arn: z.intersection(
    ArnSchema,
    z
      .any()
      .meta({
        description: 'The ARN (Amazon Resource Name) for the rule group that you want to share.',
      }),
  ),
  FirewallRuleGroupPolicy: z.intersection(
    FirewallRuleGroupPolicySchema,
    z
      .any()
      .meta({
        description:
          'The Identity and Access Management (Amazon Web Services IAM) policy to attach to the rule group.',
      }),
  ),
})

export type PutFirewallRuleGroupPolicyRequest = z.infer<
  typeof PutFirewallRuleGroupPolicyRequestSchema
>

export const PutResolverQueryLogConfigPolicyResponseSchema = z
  .object({
    ReturnValue: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              'Whether the <code>PutResolverQueryLogConfigPolicy</code> request was successful.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The response to a <code>PutResolverQueryLogConfigPolicy</code> request.' })

export type PutResolverQueryLogConfigPolicyResponse = z.infer<
  typeof PutResolverQueryLogConfigPolicyResponseSchema
>

export const PutResolverQueryLogConfigPolicyRequestSchema = z.object({
  Arn: z.intersection(
    ArnSchema,
    z
      .any()
      .meta({
        description:
          'The Amazon Resource Name (ARN) of the account that you want to share rules with.',
      }),
  ),
  ResolverQueryLogConfigPolicy: z.intersection(
    ResolverQueryLogConfigPolicySchema,
    z
      .any()
      .meta({
        description:
          '<p>An Identity and Access Management policy statement that lists the query logging configurations that you want to share with another Amazon Web Services account and the operations that you want the account to be able to perform. You can specify the following operations in the <code>Actions</code> section of the statement:</p> <ul> <li> <p> <code>route53resolver:AssociateResolverQueryLogConfig</code> </p> </li> <li> <p> <code>route53resolver:DisassociateResolverQueryLogConfig</code> </p> </li> <li> <p> <code>route53resolver:ListResolverQueryLogConfigAssociations</code> </p> </li> <li> <p> <code>route53resolver:ListResolverQueryLogConfigs</code> </p> </li> </ul> <p>In the <code>Resource</code> section of the statement, you specify the ARNs for the query logging configurations that you want to share with the account that you specified in <code>Arn</code>. </p>',
      }),
  ),
})

export type PutResolverQueryLogConfigPolicyRequest = z.infer<
  typeof PutResolverQueryLogConfigPolicyRequestSchema
>

export const InvalidPolicyDocumentSchema = z.any()

export type InvalidPolicyDocument = z.infer<typeof InvalidPolicyDocumentSchema>

export const PutResolverRulePolicyResponseSchema = z
  .object({
    ReturnValue: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description: 'Whether the <code>PutResolverRulePolicy</code> request was successful.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The response to a <code>PutResolverRulePolicy</code> request.' })

export type PutResolverRulePolicyResponse = z.infer<typeof PutResolverRulePolicyResponseSchema>

export const PutResolverRulePolicyRequestSchema = z.object({
  Arn: z.intersection(
    ArnSchema,
    z
      .any()
      .meta({
        description:
          'The Amazon Resource Name (ARN) of the rule that you want to share with another account.',
      }),
  ),
  ResolverRulePolicy: z.intersection(
    ResolverRulePolicySchema,
    z
      .any()
      .meta({
        description:
          '<p>An Identity and Access Management policy statement that lists the rules that you want to share with another Amazon Web Services account and the operations that you want the account to be able to perform. You can specify the following operations in the <code>Action</code> section of the statement:</p> <ul> <li> <p> <code>route53resolver:GetResolverRule</code> </p> </li> <li> <p> <code>route53resolver:AssociateResolverRule</code> </p> </li> <li> <p> <code>route53resolver:DisassociateResolverRule</code> </p> </li> <li> <p> <code>route53resolver:ListResolverRules</code> </p> </li> <li> <p> <code>route53resolver:ListResolverRuleAssociations</code> </p> </li> </ul> <p>In the <code>Resource</code> section of the statement, specify the ARN for the rule that you want to share with another account. Specify the same ARN that you specified in <code>Arn</code>.</p>',
      }),
  ),
})

export type PutResolverRulePolicyRequest = z.infer<typeof PutResolverRulePolicyRequestSchema>

export const TagResourceResponseSchema = z.object({})

export type TagResourceResponse = z.infer<typeof TagResourceResponseSchema>

export const TagResourceRequestSchema = z.object({
  ResourceArn: z.intersection(
    ArnSchema,
    z
      .any()
      .meta({
        description:
          '<p>The Amazon Resource Name (ARN) for the resource that you want to add tags to. To get the ARN for a resource, use the applicable <code>Get</code> or <code>List</code> command: </p> <ul> <li> <p> <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_route53resolver_GetResolverEndpoint.html">GetResolverEndpoint</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_route53resolver_GetResolverRule.html">GetResolverRule</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_route53resolver_GetResolverRuleAssociation.html">GetResolverRuleAssociation</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_route53resolver_ListResolverEndpoints.html">ListResolverEndpoints</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_route53resolver_ListResolverRuleAssociations.html">ListResolverRuleAssociations</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_route53resolver_ListResolverRules.html">ListResolverRules</a> </p> </li> </ul>',
      }),
  ),
  Tags: z.intersection(
    TagListSchema,
    z.any().meta({ description: 'The tags that you want to add to the specified resource.' }),
  ),
})

export type TagResourceRequest = z.infer<typeof TagResourceRequestSchema>

export const InvalidTagExceptionSchema = z.any()

export type InvalidTagException = z.infer<typeof InvalidTagExceptionSchema>

export const UntagResourceResponseSchema = z.object({})

export type UntagResourceResponse = z.infer<typeof UntagResourceResponseSchema>

export const TagKeyListSchema = z.array(TagKeySchema).max(200)

export type TagKeyList = z.infer<typeof TagKeyListSchema>

export const UntagResourceRequestSchema = z.object({
  ResourceArn: z.intersection(
    ArnSchema,
    z
      .any()
      .meta({
        description:
          '<p>The Amazon Resource Name (ARN) for the resource that you want to remove tags from. To get the ARN for a resource, use the applicable <code>Get</code> or <code>List</code> command: </p> <ul> <li> <p> <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_route53resolver_GetResolverEndpoint.html">GetResolverEndpoint</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_route53resolver_GetResolverRule.html">GetResolverRule</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_route53resolver_GetResolverRuleAssociation.html">GetResolverRuleAssociation</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_route53resolver_ListResolverEndpoints.html">ListResolverEndpoints</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_route53resolver_ListResolverRuleAssociations.html">ListResolverRuleAssociations</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_route53resolver_ListResolverRules.html">ListResolverRules</a> </p> </li> </ul>',
      }),
  ),
  TagKeys: z.intersection(
    TagKeyListSchema,
    z.any().meta({ description: 'The tags that you want to remove to the specified resource.' }),
  ),
})

export type UntagResourceRequest = z.infer<typeof UntagResourceRequestSchema>

export const UpdateFirewallConfigResponseSchema = z.object({
  FirewallConfig: z
    .intersection(
      FirewallConfigSchema,
      z
        .any()
        .meta({
          description:
            'Configuration of the firewall behavior provided by DNS Firewall for a single VPC. ',
        }),
    )
    .exactOptional(),
})

export type UpdateFirewallConfigResponse = z.infer<typeof UpdateFirewallConfigResponseSchema>

export const UpdateFirewallConfigRequestSchema = z.object({
  ResourceId: z.intersection(
    ResourceIdSchema,
    z.any().meta({ description: 'The ID of the VPC that the configuration is for.' }),
  ),
  FirewallFailOpen: z.intersection(
    FirewallFailOpenStatusSchema,
    z
      .any()
      .meta({
        description:
          '<p>Determines how Route 53 Resolver handles queries during failures, for example when all traffic that is sent to DNS Firewall fails to receive a reply. </p> <ul> <li> <p>By default, fail open is disabled, which means the failure mode is closed. This approach favors security over availability. DNS Firewall blocks queries that it is unable to evaluate properly. </p> </li> <li> <p>If you enable this option, the failure mode is open. This approach favors availability over security. DNS Firewall allows queries to proceed if it is unable to properly evaluate them. </p> </li> </ul> <p>This behavior is only enforced for VPCs that have at least one DNS Firewall rule group association. </p>',
      }),
  ),
})

export type UpdateFirewallConfigRequest = z.infer<typeof UpdateFirewallConfigRequestSchema>

export const UpdateFirewallDomainsResponseSchema = z.object({
  Id: z
    .intersection(
      ResourceIdSchema,
      z
        .any()
        .meta({
          description: 'The ID of the firewall domain list that DNS Firewall just updated.',
        }),
    )
    .exactOptional(),
  Name: z
    .intersection(NameSchema, z.any().meta({ description: 'The name of the domain list. ' }))
    .exactOptional(),
  Status: z
    .intersection(
      FirewallDomainListStatusSchema,
      z.any().meta({ description: 'Status of the <code>UpdateFirewallDomains</code> request.' }),
    )
    .exactOptional(),
  StatusMessage: z
    .intersection(
      StatusMessageSchema,
      z
        .any()
        .meta({
          description: 'Additional information about the status of the list, if available.',
        }),
    )
    .exactOptional(),
})

export type UpdateFirewallDomainsResponse = z.infer<typeof UpdateFirewallDomainsResponseSchema>

export const FirewallDomainUpdateOperationSchema = z.enum(['ADD', 'REMOVE', 'REPLACE'])

export type FirewallDomainUpdateOperation = z.infer<typeof FirewallDomainUpdateOperationSchema>

export const UpdateFirewallDomainsRequestSchema = z.object({
  FirewallDomainListId: z.intersection(
    ResourceIdSchema,
    z.any().meta({ description: 'The ID of the domain list whose domains you want to update. ' }),
  ),
  Operation: z.intersection(
    FirewallDomainUpdateOperationSchema,
    z
      .any()
      .meta({
        description:
          '<p>What you want DNS Firewall to do with the domains that you are providing: </p> <ul> <li> <p> <code>ADD</code> - Add the domains to the ones that are already in the domain list. </p> </li> <li> <p> <code>REMOVE</code> - Search the domain list for the domains and remove them from the list.</p> </li> <li> <p> <code>REPLACE</code> - Update the domain list to exactly match the list that you are providing. </p> </li> </ul>',
      }),
  ),
  Domains: z.intersection(
    FirewallDomainsSchema,
    z
      .any()
      .meta({
        description:
          '<p>A list of domains to use in the update operation.</p> <important> <p>There is a limit of 1000 domains per request.</p> </important> <p>Each domain specification in your domain list must satisfy the following requirements: </p> <ul> <li> <p>It can optionally start with <code>*</code> (asterisk).</p> </li> <li> <p>With the exception of the optional starting asterisk, it must only contain the following characters: <code>A-Z</code>, <code>a-z</code>, <code>0-9</code>, <code>-</code> (hyphen).</p> </li> <li> <p>It must be from 1-255 characters in length. </p> </li> </ul>',
      }),
  ),
})

export type UpdateFirewallDomainsRequest = z.infer<typeof UpdateFirewallDomainsRequestSchema>

export const UpdateFirewallRuleResponseSchema = z.object({
  FirewallRule: z
    .intersection(
      FirewallRuleSchema,
      z.any().meta({ description: 'The firewall rule that you just updated. ' }),
    )
    .exactOptional(),
})

export type UpdateFirewallRuleResponse = z.infer<typeof UpdateFirewallRuleResponseSchema>

export const UpdateFirewallRuleRequestSchema = z.object({
  FirewallRuleGroupId: z.intersection(
    ResourceIdSchema,
    z
      .any()
      .meta({ description: 'The unique identifier of the firewall rule group for the rule. ' }),
  ),
  FirewallDomainListId: z.intersection(
    ResourceIdSchema,
    z.any().meta({ description: 'The ID of the domain list to use in the rule. ' }),
  ),
  Priority: z
    .intersection(
      PrioritySchema,
      z
        .any()
        .meta({
          description:
            '<p>The setting that determines the processing order of the rule in the rule group. DNS Firewall processes the rules in a rule group by order of priority, starting from the lowest setting.</p> <p>You must specify a unique priority for each rule in a rule group. To make it easier to insert rules later, leave space between the numbers, for example, use 100, 200, and so on. You can change the priority setting for the rules in a rule group at any time.</p>',
        }),
    )
    .exactOptional(),
  Action: z
    .intersection(
      ActionSchema,
      z
        .any()
        .meta({
          description:
            "<p>The action that DNS Firewall should take on a DNS query when it matches one of the domains in the rule's domain list:</p> <ul> <li> <p> <code>ALLOW</code> - Permit the request to go through.</p> </li> <li> <p> <code>ALERT</code> - Permit the request to go through but send an alert to the logs.</p> </li> <li> <p> <code>BLOCK</code> - Disallow the request. This option requires additional details in the rule's <code>BlockResponse</code>. </p> </li> </ul>",
        }),
    )
    .exactOptional(),
  BlockResponse: z
    .intersection(
      BlockResponseSchema,
      z
        .any()
        .meta({
          description:
            "<p>The way that you want DNS Firewall to block the request. Used for the rule action setting <code>BLOCK</code>.</p> <ul> <li> <p> <code>NODATA</code> - Respond indicating that the query was successful, but no response is available for it.</p> </li> <li> <p> <code>NXDOMAIN</code> - Respond indicating that the domain name that's in the query doesn't exist.</p> </li> <li> <p> <code>OVERRIDE</code> - Provide a custom override in the response. This option requires custom handling details in the rule's <code>BlockOverride*</code> settings. </p> </li> </ul>",
        }),
    )
    .exactOptional(),
  BlockOverrideDomain: z
    .intersection(
      BlockOverrideDomainSchema,
      z
        .any()
        .meta({
          description:
            'The custom DNS record to send back in response to the query. Used for the rule action <code>BLOCK</code> with a <code>BlockResponse</code> setting of <code>OVERRIDE</code>.',
        }),
    )
    .exactOptional(),
  BlockOverrideDnsType: z
    .intersection(
      BlockOverrideDnsTypeSchema,
      z
        .any()
        .meta({
          description:
            "The DNS record's type. This determines the format of the record value that you provided in <code>BlockOverrideDomain</code>. Used for the rule action <code>BLOCK</code> with a <code>BlockResponse</code> setting of <code>OVERRIDE</code>.",
        }),
    )
    .exactOptional(),
  BlockOverrideTtl: z
    .intersection(
      BlockOverrideTtlSchema,
      z
        .any()
        .meta({
          description:
            'The recommended amount of time, in seconds, for the DNS resolver or web browser to cache the provided override record. Used for the rule action <code>BLOCK</code> with a <code>BlockResponse</code> setting of <code>OVERRIDE</code>.',
        }),
    )
    .exactOptional(),
  Name: z
    .intersection(NameSchema, z.any().meta({ description: 'The name of the rule.' }))
    .exactOptional(),
})

export type UpdateFirewallRuleRequest = z.infer<typeof UpdateFirewallRuleRequestSchema>

export const UpdateFirewallRuleGroupAssociationResponseSchema = z.object({
  FirewallRuleGroupAssociation: z
    .intersection(
      FirewallRuleGroupAssociationSchema,
      z.any().meta({ description: 'The association that you just updated. ' }),
    )
    .exactOptional(),
})

export type UpdateFirewallRuleGroupAssociationResponse = z.infer<
  typeof UpdateFirewallRuleGroupAssociationResponseSchema
>

export const UpdateFirewallRuleGroupAssociationRequestSchema = z.object({
  FirewallRuleGroupAssociationId: z.intersection(
    ResourceIdSchema,
    z.any().meta({ description: 'The identifier of the <a>FirewallRuleGroupAssociation</a>. ' }),
  ),
  Priority: z
    .intersection(
      PrioritySchema,
      z
        .any()
        .meta({
          description:
            '<p>The setting that determines the processing order of the rule group among the rule groups that you associate with the specified VPC. DNS Firewall filters VPC traffic starting from the rule group with the lowest numeric priority setting. </p> <p>You must specify a unique priority for each rule group that you associate with a single VPC. To make it easier to insert rule groups later, leave space between the numbers, for example, use 100, 200, and so on. You can change the priority setting for a rule group association after you create it.</p>',
        }),
    )
    .exactOptional(),
  MutationProtection: z
    .intersection(
      MutationProtectionStatusSchema,
      z
        .any()
        .meta({
          description:
            'If enabled, this setting disallows modification or removal of the association, to help prevent against accidentally altering DNS firewall protections. ',
        }),
    )
    .exactOptional(),
  Name: z
    .intersection(
      NameSchema,
      z.any().meta({ description: 'The name of the rule group association.' }),
    )
    .exactOptional(),
})

export type UpdateFirewallRuleGroupAssociationRequest = z.infer<
  typeof UpdateFirewallRuleGroupAssociationRequestSchema
>

export const UpdateResolverConfigResponseSchema = z.object({
  ResolverConfig: z
    .intersection(
      ResolverConfigSchema,
      z
        .any()
        .meta({
          description: 'An array that contains settings for the specified Resolver configuration.',
        }),
    )
    .exactOptional(),
})

export type UpdateResolverConfigResponse = z.infer<typeof UpdateResolverConfigResponseSchema>

export const AutodefinedReverseFlagSchema = z.enum([
  'ENABLE',
  'DISABLE',
  'USE_LOCAL_RESOURCE_SETTING',
])

export type AutodefinedReverseFlag = z.infer<typeof AutodefinedReverseFlagSchema>

export const UpdateResolverConfigRequestSchema = z.object({
  ResourceId: z.intersection(
    ResourceIdSchema,
    z
      .any()
      .meta({
        description:
          'Resource ID of the Amazon VPC that you want to update the Resolver configuration for.',
      }),
  ),
  AutodefinedReverseFlag: z.intersection(
    AutodefinedReverseFlagSchema,
    z
      .any()
      .meta({
        description:
          '<p>Indicates whether or not the Resolver will create autodefined rules for reverse DNS lookups. This is enabled by default. Disabling this option will also affect EC2-Classic instances using ClassicLink. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/vpc-classiclink.html">ClassicLink</a> in the <i>Amazon EC2 guide</i>.</p> <important> <p>We are retiring EC2-Classic on August 15, 2022. We recommend that you migrate from EC2-Classic to a VPC. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/vpc-migrate.html">Migrate from EC2-Classic to a VPC</a> in the <i>Amazon EC2 guide</i> and the blog <a href="http://aws.amazon.com/blogs/aws/ec2-classic-is-retiring-heres-how-to-prepare/">EC2-Classic Networking is Retiring – Here’s How to Prepare</a>.</p> </important> <note> <p>It can take some time for the status change to be completed.</p> </note> <p/>',
      }),
  ),
})

export type UpdateResolverConfigRequest = z.infer<typeof UpdateResolverConfigRequestSchema>

export const UpdateResolverDnssecConfigResponseSchema = z.object({
  ResolverDNSSECConfig: z
    .intersection(
      ResolverDnssecConfigSchema,
      z
        .any()
        .meta({
          description:
            'A complex type that contains settings for the specified DNSSEC configuration.',
        }),
    )
    .exactOptional(),
})

export type UpdateResolverDnssecConfigResponse = z.infer<
  typeof UpdateResolverDnssecConfigResponseSchema
>

export const ValidationSchema = z.enum(['ENABLE', 'DISABLE', 'USE_LOCAL_RESOURCE_SETTING'])

export type Validation = z.infer<typeof ValidationSchema>

export const UpdateResolverDnssecConfigRequestSchema = z.object({
  ResourceId: z.intersection(
    ResourceIdSchema,
    z
      .any()
      .meta({
        description:
          "The ID of the virtual private cloud (VPC) that you're updating the DNSSEC validation status for.",
      }),
  ),
  Validation: z.intersection(
    ValidationSchema,
    z
      .any()
      .meta({
        description:
          'The new value that you are specifying for DNSSEC validation for the VPC. The value can be <code>ENABLE</code> or <code>DISABLE</code>. Be aware that it can take time for a validation status change to be completed.',
      }),
  ),
})

export type UpdateResolverDnssecConfigRequest = z.infer<
  typeof UpdateResolverDnssecConfigRequestSchema
>

export const UpdateResolverEndpointResponseSchema = z.object({
  ResolverEndpoint: z
    .intersection(
      ResolverEndpointSchema,
      z
        .any()
        .meta({ description: 'The response to an <code>UpdateResolverEndpoint</code> request.' }),
    )
    .exactOptional(),
})

export type UpdateResolverEndpointResponse = z.infer<typeof UpdateResolverEndpointResponseSchema>

export const UpdateIpAddressSchema = z
  .object({
    IpId: z.intersection(
      ResourceIdSchema,
      z
        .any()
        .meta({
          description:
            ' The ID of the IP address, specified by the <code>ResolverEndpointId</code>. ',
        }),
    ),
    Ipv6: z.intersection(
      Ipv6Schema,
      z.any().meta({ description: ' The IPv6 address that you want to use for DNS queries. ' }),
    ),
  })
  .meta({
    description:
      ' Provides information about the IP address type in response to <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_route53resolver_UpdateResolverEndpoint.html">UpdateResolverEndpoint</a>. ',
  })

export type UpdateIpAddress = z.infer<typeof UpdateIpAddressSchema>

export const UpdateIpAddressesSchema = z.array(UpdateIpAddressSchema).min(0).max(50)

export type UpdateIpAddresses = z.infer<typeof UpdateIpAddressesSchema>

export const UpdateResolverEndpointRequestSchema = z.object({
  ResolverEndpointId: z.intersection(
    ResourceIdSchema,
    z.any().meta({ description: 'The ID of the Resolver endpoint that you want to update.' }),
  ),
  Name: z
    .intersection(
      NameSchema,
      z.any().meta({ description: 'The name of the Resolver endpoint that you want to update.' }),
    )
    .exactOptional(),
  ResolverEndpointType: z
    .intersection(
      ResolverEndpointTypeSchema,
      z
        .any()
        .meta({
          description:
            ' Specifies the endpoint type for what type of IP address the endpoint uses to forward DNS queries. ',
        }),
    )
    .exactOptional(),
  UpdateIpAddresses: z
    .intersection(
      UpdateIpAddressesSchema,
      z
        .any()
        .meta({
          description: ' Updates the Resolver endpoint type to IpV4, Ipv6, or dual-stack. ',
        }),
    )
    .exactOptional(),
})

export type UpdateResolverEndpointRequest = z.infer<typeof UpdateResolverEndpointRequestSchema>

export const UpdateResolverRuleResponseSchema = z.object({
  ResolverRule: z
    .intersection(
      ResolverRuleSchema,
      z.any().meta({ description: 'The response to an <code>UpdateResolverRule</code> request.' }),
    )
    .exactOptional(),
})

export type UpdateResolverRuleResponse = z.infer<typeof UpdateResolverRuleResponseSchema>

export const ResolverRuleConfigSchema = z
  .object({
    Name: z
      .intersection(
        NameSchema,
        z
          .any()
          .meta({
            description:
              'The new name for the Resolver rule. The name that you specify appears in the Resolver dashboard in the Route 53 console. ',
          }),
      )
      .exactOptional(),
    TargetIps: z
      .intersection(
        TargetListSchema,
        z
          .any()
          .meta({
            description:
              'For DNS queries that originate in your VPC, the new IP addresses that you want to route outbound DNS queries to.',
          }),
      )
      .exactOptional(),
    ResolverEndpointId: z
      .intersection(
        ResourceIdSchema,
        z
          .any()
          .meta({
            description:
              'The ID of the new outbound Resolver endpoint that you want to use to route DNS queries to the IP addresses that you specify in <code>TargetIps</code>.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'In an <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_route53resolver_UpdateResolverRule.html">UpdateResolverRule</a> request, information about the changes that you want to make.',
  })

export type ResolverRuleConfig = z.infer<typeof ResolverRuleConfigSchema>

export const UpdateResolverRuleRequestSchema = z.object({
  ResolverRuleId: z.intersection(
    ResourceIdSchema,
    z.any().meta({ description: 'The ID of the Resolver rule that you want to update.' }),
  ),
  Config: z.intersection(
    ResolverRuleConfigSchema,
    z.any().meta({ description: 'The new settings for the Resolver rule.' }),
  ),
})

export type UpdateResolverRuleRequest = z.infer<typeof UpdateResolverRuleRequestSchema>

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

export const postXAmzTargetRoute53ResolverAssociateFirewallRuleGroupHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('Route53Resolver.AssociateFirewallRuleGroup'),
  }),
  json: AssociateFirewallRuleGroupRequestSchema,
  response: AssociateFirewallRuleGroupResponseSchema,
})

export const postXAmzTargetRoute53ResolverAssociateResolverEndpointIpAddressHandler = defineHandler(
  {
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('Route53Resolver.AssociateResolverEndpointIpAddress'),
    }),
    json: AssociateResolverEndpointIpAddressRequestSchema,
    response: AssociateResolverEndpointIpAddressResponseSchema,
  },
)

export const postXAmzTargetRoute53ResolverAssociateResolverQueryLogConfigHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('Route53Resolver.AssociateResolverQueryLogConfig'),
  }),
  json: AssociateResolverQueryLogConfigRequestSchema,
  response: AssociateResolverQueryLogConfigResponseSchema,
})

export const postXAmzTargetRoute53ResolverAssociateResolverRuleHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('Route53Resolver.AssociateResolverRule'),
  }),
  json: AssociateResolverRuleRequestSchema,
  response: AssociateResolverRuleResponseSchema,
})

export const postXAmzTargetRoute53ResolverCreateFirewallDomainListHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('Route53Resolver.CreateFirewallDomainList'),
  }),
  json: CreateFirewallDomainListRequestSchema,
  response: CreateFirewallDomainListResponseSchema,
})

export const postXAmzTargetRoute53ResolverCreateFirewallRuleHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('Route53Resolver.CreateFirewallRule'),
  }),
  json: CreateFirewallRuleRequestSchema,
  response: CreateFirewallRuleResponseSchema,
})

export const postXAmzTargetRoute53ResolverCreateFirewallRuleGroupHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('Route53Resolver.CreateFirewallRuleGroup'),
  }),
  json: CreateFirewallRuleGroupRequestSchema,
  response: CreateFirewallRuleGroupResponseSchema,
})

export const postXAmzTargetRoute53ResolverCreateResolverEndpointHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('Route53Resolver.CreateResolverEndpoint'),
  }),
  json: CreateResolverEndpointRequestSchema,
  response: CreateResolverEndpointResponseSchema,
})

export const postXAmzTargetRoute53ResolverCreateResolverQueryLogConfigHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('Route53Resolver.CreateResolverQueryLogConfig'),
  }),
  json: CreateResolverQueryLogConfigRequestSchema,
  response: CreateResolverQueryLogConfigResponseSchema,
})

export const postXAmzTargetRoute53ResolverCreateResolverRuleHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('Route53Resolver.CreateResolverRule'),
  }),
  json: CreateResolverRuleRequestSchema,
  response: CreateResolverRuleResponseSchema,
})

export const postXAmzTargetRoute53ResolverDeleteFirewallDomainListHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('Route53Resolver.DeleteFirewallDomainList'),
  }),
  json: DeleteFirewallDomainListRequestSchema,
  response: DeleteFirewallDomainListResponseSchema,
})

export const postXAmzTargetRoute53ResolverDeleteFirewallRuleHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('Route53Resolver.DeleteFirewallRule'),
  }),
  json: DeleteFirewallRuleRequestSchema,
  response: DeleteFirewallRuleResponseSchema,
})

export const postXAmzTargetRoute53ResolverDeleteFirewallRuleGroupHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('Route53Resolver.DeleteFirewallRuleGroup'),
  }),
  json: DeleteFirewallRuleGroupRequestSchema,
  response: DeleteFirewallRuleGroupResponseSchema,
})

export const postXAmzTargetRoute53ResolverDeleteResolverEndpointHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('Route53Resolver.DeleteResolverEndpoint'),
  }),
  json: DeleteResolverEndpointRequestSchema,
  response: DeleteResolverEndpointResponseSchema,
})

export const postXAmzTargetRoute53ResolverDeleteResolverQueryLogConfigHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('Route53Resolver.DeleteResolverQueryLogConfig'),
  }),
  json: DeleteResolverQueryLogConfigRequestSchema,
  response: DeleteResolverQueryLogConfigResponseSchema,
})

export const postXAmzTargetRoute53ResolverDeleteResolverRuleHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('Route53Resolver.DeleteResolverRule'),
  }),
  json: DeleteResolverRuleRequestSchema,
  response: DeleteResolverRuleResponseSchema,
})

export const postXAmzTargetRoute53ResolverDisassociateFirewallRuleGroupHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('Route53Resolver.DisassociateFirewallRuleGroup'),
  }),
  json: DisassociateFirewallRuleGroupRequestSchema,
  response: DisassociateFirewallRuleGroupResponseSchema,
})

export const postXAmzTargetRoute53ResolverDisassociateResolverEndpointIpAddressHandler =
  defineHandler({
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('Route53Resolver.DisassociateResolverEndpointIpAddress'),
    }),
    json: DisassociateResolverEndpointIpAddressRequestSchema,
    response: DisassociateResolverEndpointIpAddressResponseSchema,
  })

export const postXAmzTargetRoute53ResolverDisassociateResolverQueryLogConfigHandler = defineHandler(
  {
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('Route53Resolver.DisassociateResolverQueryLogConfig'),
    }),
    json: DisassociateResolverQueryLogConfigRequestSchema,
    response: DisassociateResolverQueryLogConfigResponseSchema,
  },
)

export const postXAmzTargetRoute53ResolverDisassociateResolverRuleHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('Route53Resolver.DisassociateResolverRule'),
  }),
  json: DisassociateResolverRuleRequestSchema,
  response: DisassociateResolverRuleResponseSchema,
})

export const postXAmzTargetRoute53ResolverGetFirewallConfigHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('Route53Resolver.GetFirewallConfig'),
  }),
  json: GetFirewallConfigRequestSchema,
  response: GetFirewallConfigResponseSchema,
})

export const postXAmzTargetRoute53ResolverGetFirewallDomainListHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('Route53Resolver.GetFirewallDomainList'),
  }),
  json: GetFirewallDomainListRequestSchema,
  response: GetFirewallDomainListResponseSchema,
})

export const postXAmzTargetRoute53ResolverGetFirewallRuleGroupHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('Route53Resolver.GetFirewallRuleGroup'),
  }),
  json: GetFirewallRuleGroupRequestSchema,
  response: GetFirewallRuleGroupResponseSchema,
})

export const postXAmzTargetRoute53ResolverGetFirewallRuleGroupAssociationHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('Route53Resolver.GetFirewallRuleGroupAssociation'),
  }),
  json: GetFirewallRuleGroupAssociationRequestSchema,
  response: GetFirewallRuleGroupAssociationResponseSchema,
})

export const postXAmzTargetRoute53ResolverGetFirewallRuleGroupPolicyHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('Route53Resolver.GetFirewallRuleGroupPolicy'),
  }),
  json: GetFirewallRuleGroupPolicyRequestSchema,
  response: GetFirewallRuleGroupPolicyResponseSchema,
})

export const postXAmzTargetRoute53ResolverGetResolverConfigHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('Route53Resolver.GetResolverConfig'),
  }),
  json: GetResolverConfigRequestSchema,
  response: GetResolverConfigResponseSchema,
})

export const postXAmzTargetRoute53ResolverGetResolverDnssecConfigHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('Route53Resolver.GetResolverDnssecConfig'),
  }),
  json: GetResolverDnssecConfigRequestSchema,
  response: GetResolverDnssecConfigResponseSchema,
})

export const postXAmzTargetRoute53ResolverGetResolverEndpointHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('Route53Resolver.GetResolverEndpoint'),
  }),
  json: GetResolverEndpointRequestSchema,
  response: GetResolverEndpointResponseSchema,
})

export const postXAmzTargetRoute53ResolverGetResolverQueryLogConfigHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('Route53Resolver.GetResolverQueryLogConfig'),
  }),
  json: GetResolverQueryLogConfigRequestSchema,
  response: GetResolverQueryLogConfigResponseSchema,
})

export const postXAmzTargetRoute53ResolverGetResolverQueryLogConfigAssociationHandler =
  defineHandler({
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('Route53Resolver.GetResolverQueryLogConfigAssociation'),
    }),
    json: GetResolverQueryLogConfigAssociationRequestSchema,
    response: GetResolverQueryLogConfigAssociationResponseSchema,
  })

export const postXAmzTargetRoute53ResolverGetResolverQueryLogConfigPolicyHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('Route53Resolver.GetResolverQueryLogConfigPolicy'),
  }),
  json: GetResolverQueryLogConfigPolicyRequestSchema,
  response: GetResolverQueryLogConfigPolicyResponseSchema,
})

export const postXAmzTargetRoute53ResolverGetResolverRuleHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('Route53Resolver.GetResolverRule'),
  }),
  json: GetResolverRuleRequestSchema,
  response: GetResolverRuleResponseSchema,
})

export const postXAmzTargetRoute53ResolverGetResolverRuleAssociationHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('Route53Resolver.GetResolverRuleAssociation'),
  }),
  json: GetResolverRuleAssociationRequestSchema,
  response: GetResolverRuleAssociationResponseSchema,
})

export const postXAmzTargetRoute53ResolverGetResolverRulePolicyHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('Route53Resolver.GetResolverRulePolicy'),
  }),
  json: GetResolverRulePolicyRequestSchema,
  response: GetResolverRulePolicyResponseSchema,
})

export const postXAmzTargetRoute53ResolverImportFirewallDomainsHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('Route53Resolver.ImportFirewallDomains'),
  }),
  json: ImportFirewallDomainsRequestSchema,
  response: ImportFirewallDomainsResponseSchema,
})

export const postXAmzTargetRoute53ResolverListFirewallConfigsHandler = defineHandler({
  query: z.object({
    MaxResults: z.string().exactOptional(),
    NextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('Route53Resolver.ListFirewallConfigs'),
  }),
  json: ListFirewallConfigsRequestSchema,
  response: ListFirewallConfigsResponseSchema,
})

export const postXAmzTargetRoute53ResolverListFirewallDomainListsHandler = defineHandler({
  query: z.object({
    MaxResults: z.string().exactOptional(),
    NextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('Route53Resolver.ListFirewallDomainLists'),
  }),
  json: ListFirewallDomainListsRequestSchema,
  response: ListFirewallDomainListsResponseSchema,
})

export const postXAmzTargetRoute53ResolverListFirewallDomainsHandler = defineHandler({
  query: z.object({
    MaxResults: z.string().exactOptional(),
    NextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('Route53Resolver.ListFirewallDomains'),
  }),
  json: ListFirewallDomainsRequestSchema,
  response: ListFirewallDomainsResponseSchema,
})

export const postXAmzTargetRoute53ResolverListFirewallRuleGroupAssociationsHandler = defineHandler({
  query: z.object({
    MaxResults: z.string().exactOptional(),
    NextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('Route53Resolver.ListFirewallRuleGroupAssociations'),
  }),
  json: ListFirewallRuleGroupAssociationsRequestSchema,
  response: ListFirewallRuleGroupAssociationsResponseSchema,
})

export const postXAmzTargetRoute53ResolverListFirewallRuleGroupsHandler = defineHandler({
  query: z.object({
    MaxResults: z.string().exactOptional(),
    NextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('Route53Resolver.ListFirewallRuleGroups'),
  }),
  json: ListFirewallRuleGroupsRequestSchema,
  response: ListFirewallRuleGroupsResponseSchema,
})

export const postXAmzTargetRoute53ResolverListFirewallRulesHandler = defineHandler({
  query: z.object({
    MaxResults: z.string().exactOptional(),
    NextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('Route53Resolver.ListFirewallRules'),
  }),
  json: ListFirewallRulesRequestSchema,
  response: ListFirewallRulesResponseSchema,
})

export const postXAmzTargetRoute53ResolverListResolverConfigsHandler = defineHandler({
  query: z.object({
    MaxResults: z.string().exactOptional(),
    NextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('Route53Resolver.ListResolverConfigs'),
  }),
  json: ListResolverConfigsRequestSchema,
  response: ListResolverConfigsResponseSchema,
})

export const postXAmzTargetRoute53ResolverListResolverDnssecConfigsHandler = defineHandler({
  query: z.object({
    MaxResults: z.string().exactOptional(),
    NextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('Route53Resolver.ListResolverDnssecConfigs'),
  }),
  json: ListResolverDnssecConfigsRequestSchema,
  response: ListResolverDnssecConfigsResponseSchema,
})

export const postXAmzTargetRoute53ResolverListResolverEndpointIpAddressesHandler = defineHandler({
  query: z.object({
    MaxResults: z.string().exactOptional(),
    NextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('Route53Resolver.ListResolverEndpointIpAddresses'),
  }),
  json: ListResolverEndpointIpAddressesRequestSchema,
  response: ListResolverEndpointIpAddressesResponseSchema,
})

export const postXAmzTargetRoute53ResolverListResolverEndpointsHandler = defineHandler({
  query: z.object({
    MaxResults: z.string().exactOptional(),
    NextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('Route53Resolver.ListResolverEndpoints'),
  }),
  json: ListResolverEndpointsRequestSchema,
  response: ListResolverEndpointsResponseSchema,
})

export const postXAmzTargetRoute53ResolverListResolverQueryLogConfigAssociationsHandler =
  defineHandler({
    query: z.object({
      MaxResults: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
    }),
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('Route53Resolver.ListResolverQueryLogConfigAssociations'),
    }),
    json: ListResolverQueryLogConfigAssociationsRequestSchema,
    response: ListResolverQueryLogConfigAssociationsResponseSchema,
  })

export const postXAmzTargetRoute53ResolverListResolverQueryLogConfigsHandler = defineHandler({
  query: z.object({
    MaxResults: z.string().exactOptional(),
    NextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('Route53Resolver.ListResolverQueryLogConfigs'),
  }),
  json: ListResolverQueryLogConfigsRequestSchema,
  response: ListResolverQueryLogConfigsResponseSchema,
})

export const postXAmzTargetRoute53ResolverListResolverRuleAssociationsHandler = defineHandler({
  query: z.object({
    MaxResults: z.string().exactOptional(),
    NextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('Route53Resolver.ListResolverRuleAssociations'),
  }),
  json: ListResolverRuleAssociationsRequestSchema,
  response: ListResolverRuleAssociationsResponseSchema,
})

export const postXAmzTargetRoute53ResolverListResolverRulesHandler = defineHandler({
  query: z.object({
    MaxResults: z.string().exactOptional(),
    NextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('Route53Resolver.ListResolverRules'),
  }),
  json: ListResolverRulesRequestSchema,
  response: ListResolverRulesResponseSchema,
})

export const postXAmzTargetRoute53ResolverListTagsForResourceHandler = defineHandler({
  query: z.object({
    MaxResults: z.string().exactOptional(),
    NextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('Route53Resolver.ListTagsForResource'),
  }),
  json: ListTagsForResourceRequestSchema,
  response: ListTagsForResourceResponseSchema,
})

export const postXAmzTargetRoute53ResolverPutFirewallRuleGroupPolicyHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('Route53Resolver.PutFirewallRuleGroupPolicy'),
  }),
  json: PutFirewallRuleGroupPolicyRequestSchema,
  response: PutFirewallRuleGroupPolicyResponseSchema,
})

export const postXAmzTargetRoute53ResolverPutResolverQueryLogConfigPolicyHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('Route53Resolver.PutResolverQueryLogConfigPolicy'),
  }),
  json: PutResolverQueryLogConfigPolicyRequestSchema,
  response: PutResolverQueryLogConfigPolicyResponseSchema,
})

export const postXAmzTargetRoute53ResolverPutResolverRulePolicyHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('Route53Resolver.PutResolverRulePolicy'),
  }),
  json: PutResolverRulePolicyRequestSchema,
  response: PutResolverRulePolicyResponseSchema,
})

export const postXAmzTargetRoute53ResolverTagResourceHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('Route53Resolver.TagResource'),
  }),
  json: TagResourceRequestSchema,
  response: TagResourceResponseSchema,
})

export const postXAmzTargetRoute53ResolverUntagResourceHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('Route53Resolver.UntagResource'),
  }),
  json: UntagResourceRequestSchema,
  response: UntagResourceResponseSchema,
})

export const postXAmzTargetRoute53ResolverUpdateFirewallConfigHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('Route53Resolver.UpdateFirewallConfig'),
  }),
  json: UpdateFirewallConfigRequestSchema,
  response: UpdateFirewallConfigResponseSchema,
})

export const postXAmzTargetRoute53ResolverUpdateFirewallDomainsHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('Route53Resolver.UpdateFirewallDomains'),
  }),
  json: UpdateFirewallDomainsRequestSchema,
  response: UpdateFirewallDomainsResponseSchema,
})

export const postXAmzTargetRoute53ResolverUpdateFirewallRuleHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('Route53Resolver.UpdateFirewallRule'),
  }),
  json: UpdateFirewallRuleRequestSchema,
  response: UpdateFirewallRuleResponseSchema,
})

export const postXAmzTargetRoute53ResolverUpdateFirewallRuleGroupAssociationHandler = defineHandler(
  {
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('Route53Resolver.UpdateFirewallRuleGroupAssociation'),
    }),
    json: UpdateFirewallRuleGroupAssociationRequestSchema,
    response: UpdateFirewallRuleGroupAssociationResponseSchema,
  },
)

export const postXAmzTargetRoute53ResolverUpdateResolverConfigHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('Route53Resolver.UpdateResolverConfig'),
  }),
  json: UpdateResolverConfigRequestSchema,
  response: UpdateResolverConfigResponseSchema,
})

export const postXAmzTargetRoute53ResolverUpdateResolverDnssecConfigHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('Route53Resolver.UpdateResolverDnssecConfig'),
  }),
  json: UpdateResolverDnssecConfigRequestSchema,
  response: UpdateResolverDnssecConfigResponseSchema,
})

export const postXAmzTargetRoute53ResolverUpdateResolverEndpointHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('Route53Resolver.UpdateResolverEndpoint'),
  }),
  json: UpdateResolverEndpointRequestSchema,
  response: UpdateResolverEndpointResponseSchema,
})

export const postXAmzTargetRoute53ResolverUpdateResolverRuleHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('Route53Resolver.UpdateResolverRule'),
  }),
  json: UpdateResolverRuleRequestSchema,
  response: UpdateResolverRuleResponseSchema,
})
