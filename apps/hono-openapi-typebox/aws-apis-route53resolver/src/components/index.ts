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

export const ResourceIdSchema = Type.String({ ref: 'ResourceId', minLength: 1, maxLength: 64 })

export type ResourceId = Static<typeof ResourceIdSchema>

export const ArnSchema = Type.String({ ref: 'Arn', minLength: 1, maxLength: 255 })

export type Arn = Static<typeof ArnSchema>

export const NameSchema = Type.String({
  ref: 'Name',
  pattern: "(?!^[0-9]+$)([a-zA-Z0-9\\-_' ']+)",
  maxLength: 64,
})

export type Name = Static<typeof NameSchema>

export const PrioritySchema = Type.Integer({ ref: 'Priority' })

export type Priority = Static<typeof PrioritySchema>

export const MutationProtectionStatusSchema = Type.Union(
  [Type.Literal('ENABLED'), Type.Literal('DISABLED')],
  { ref: 'MutationProtectionStatus' },
)

export type MutationProtectionStatus = Static<typeof MutationProtectionStatusSchema>

export const ServicePrincipleSchema = Type.String({
  ref: 'ServicePrinciple',
  minLength: 1,
  maxLength: 512,
})

export type ServicePrinciple = Static<typeof ServicePrincipleSchema>

export const FirewallRuleGroupAssociationStatusSchema = Type.Union(
  [Type.Literal('COMPLETE'), Type.Literal('DELETING'), Type.Literal('UPDATING')],
  { ref: 'FirewallRuleGroupAssociationStatus' },
)

export type FirewallRuleGroupAssociationStatus = Static<
  typeof FirewallRuleGroupAssociationStatusSchema
>

export const StatusMessageSchema = Type.String({ ref: 'StatusMessage', maxLength: 255 })

export type StatusMessage = Static<typeof StatusMessageSchema>

export const CreatorRequestIdSchema = Type.String({
  ref: 'CreatorRequestId',
  minLength: 1,
  maxLength: 255,
})

export type CreatorRequestId = Static<typeof CreatorRequestIdSchema>

export const Rfc3339TimeStringSchema = Type.String({
  ref: 'Rfc3339TimeString',
  minLength: 20,
  maxLength: 40,
})

export type Rfc3339TimeString = Static<typeof Rfc3339TimeStringSchema>

export const FirewallRuleGroupAssociationSchema = Type.Object(
  {
    Id: Type.Optional(
      Type.Intersect([
        ResourceIdSchema,
        Type.Any({ description: 'The identifier for the association.' }),
      ]),
    ),
    Arn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({
          description: 'The Amazon Resource Name (ARN) of the firewall rule group association.',
        }),
      ]),
    ),
    FirewallRuleGroupId: Type.Optional(
      Type.Intersect([
        ResourceIdSchema,
        Type.Any({ description: 'The unique identifier of the firewall rule group. ' }),
      ]),
    ),
    VpcId: Type.Optional(
      Type.Intersect([
        ResourceIdSchema,
        Type.Any({
          description: 'The unique identifier of the VPC that is associated with the rule group. ',
        }),
      ]),
    ),
    Name: Type.Optional(
      Type.Intersect([NameSchema, Type.Any({ description: 'The name of the association.' })]),
    ),
    Priority: Type.Optional(
      Type.Intersect([
        PrioritySchema,
        Type.Any({
          description:
            'The setting that determines the processing order of the rule group among the rule groups that are associated with a single VPC. DNS Firewall filters VPC traffic starting from rule group with the lowest numeric priority setting. ',
        }),
      ]),
    ),
    MutationProtection: Type.Optional(
      Type.Intersect([
        MutationProtectionStatusSchema,
        Type.Any({
          description:
            'If enabled, this setting disallows modification or removal of the association, to help prevent against accidentally altering DNS firewall protections. ',
        }),
      ]),
    ),
    ManagedOwnerName: Type.Optional(
      Type.Intersect([
        ServicePrincipleSchema,
        Type.Any({
          description:
            'The owner of the association, used only for associations that are not managed by you. If you use Firewall Manager to manage your DNS Firewalls, then this reports Firewall Manager as the managed owner.',
        }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        FirewallRuleGroupAssociationStatusSchema,
        Type.Any({ description: 'The current status of the association.' }),
      ]),
    ),
    StatusMessage: Type.Optional(
      Type.Intersect([
        StatusMessageSchema,
        Type.Any({
          description: 'Additional information about the status of the response, if available.',
        }),
      ]),
    ),
    CreatorRequestId: Type.Optional(
      Type.Intersect([
        CreatorRequestIdSchema,
        Type.Any({
          description:
            'A unique string defined by you to identify the request. This allows you to retry failed requests without the risk of running the operation twice. This can be any unique string, for example, a timestamp. ',
        }),
      ]),
    ),
    CreationTime: Type.Optional(
      Type.Intersect([
        Rfc3339TimeStringSchema,
        Type.Any({
          description:
            'The date and time that the association was created, in Unix time format and Coordinated Universal Time (UTC). ',
        }),
      ]),
    ),
    ModificationTime: Type.Optional(
      Type.Intersect([
        Rfc3339TimeStringSchema,
        Type.Any({
          description:
            'The date and time that the association was last modified, in Unix time format and Coordinated Universal Time (UTC).',
        }),
      ]),
    ),
  },
  {
    ref: 'FirewallRuleGroupAssociation',
    description:
      'An association between a firewall rule group and a VPC, which enables DNS filtering for the VPC. ',
  },
)

export type FirewallRuleGroupAssociation = Static<typeof FirewallRuleGroupAssociationSchema>

export const AssociateFirewallRuleGroupResponseSchema = Type.Object(
  {
    FirewallRuleGroupAssociation: Type.Optional(
      Type.Intersect([
        FirewallRuleGroupAssociationSchema,
        Type.Any({
          description:
            'The association that you just created. The association has an ID that you can use to identify it in other requests, like update and delete.',
        }),
      ]),
    ),
  },
  { ref: 'AssociateFirewallRuleGroupResponse' },
)

export type AssociateFirewallRuleGroupResponse = Static<
  typeof AssociateFirewallRuleGroupResponseSchema
>

export const TagKeySchema = Type.String({ ref: 'TagKey', minLength: 1, maxLength: 128 })

export type TagKey = Static<typeof TagKeySchema>

export const TagValueSchema = Type.String({ ref: 'TagValue', minLength: 0, maxLength: 256 })

export type TagValue = Static<typeof TagValueSchema>

export const TagSchema = Type.Object(
  {
    Key: Type.Intersect([
      TagKeySchema,
      Type.Any({
        description:
          'The name for the tag. For example, if you want to associate Resolver resources with the account IDs of your customers for billing purposes, the value of <code>Key</code> might be <code>account-id</code>.',
      }),
    ]),
    Value: Type.Intersect([
      TagValueSchema,
      Type.Any({
        description:
          "The value for the tag. For example, if <code>Key</code> is <code>account-id</code>, then <code>Value</code> might be the ID of the customer account that you're creating the resource for.",
      }),
    ]),
  },
  {
    ref: 'Tag',
    description:
      'One tag that you want to add to the specified resource. A tag consists of a <code>Key</code> (a name for the tag) and a <code>Value</code>.',
  },
)

export type Tag = Static<typeof TagSchema>

export const TagListSchema = Type.Array(TagSchema, { ref: 'TagList', maxItems: 200 })

export type TagList = Static<typeof TagListSchema>

export const AssociateFirewallRuleGroupRequestSchema = Type.Object(
  {
    CreatorRequestId: Type.Intersect([
      CreatorRequestIdSchema,
      Type.Any({
        description:
          'A unique string that identifies the request and that allows failed requests to be retried without the risk of running the operation twice. <code>CreatorRequestId</code> can be any unique string, for example, a date/time stamp. ',
      }),
    ]),
    FirewallRuleGroupId: Type.Intersect([
      ResourceIdSchema,
      Type.Any({ description: 'The unique identifier of the firewall rule group. ' }),
    ]),
    VpcId: Type.Intersect([
      ResourceIdSchema,
      Type.Any({
        description:
          'The unique identifier of the VPC that you want to associate with the rule group. ',
      }),
    ]),
    Priority: Type.Intersect([
      PrioritySchema,
      Type.Any({
        description:
          '<p>The setting that determines the processing order of the rule group among the rule groups that you associate with the specified VPC. DNS Firewall filters VPC traffic starting from the rule group with the lowest numeric priority setting. </p> <p>You must specify a unique priority for each rule group that you associate with a single VPC. To make it easier to insert rule groups later, leave space between the numbers, for example, use 101, 200, and so on. You can change the priority setting for a rule group association after you create it.</p> <p>The allowed values for <code>Priority</code> are between 100 and 9900.</p>',
      }),
    ]),
    Name: Type.Intersect([
      NameSchema,
      Type.Any({
        description: 'A name that lets you identify the association, to manage and use it.',
      }),
    ]),
    MutationProtection: Type.Optional(
      Type.Intersect([
        MutationProtectionStatusSchema,
        Type.Any({
          description:
            'If enabled, this setting disallows modification or removal of the association, to help prevent against accidentally altering DNS firewall protections. When you create the association, the default setting is <code>DISABLED</code>. ',
        }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([
        TagListSchema,
        Type.Any({
          description:
            'A list of the tag keys and values that you want to associate with the rule group association. ',
        }),
      ]),
    ),
  },
  { ref: 'AssociateFirewallRuleGroupRequest' },
)

export type AssociateFirewallRuleGroupRequest = Static<
  typeof AssociateFirewallRuleGroupRequestSchema
>

export const ResourceNotFoundExceptionSchema = Type.Any({ ref: 'ResourceNotFoundException' })

export type ResourceNotFoundException = Static<typeof ResourceNotFoundExceptionSchema>

export const ValidationExceptionSchema = Type.Any({ ref: 'ValidationException' })

export type ValidationException = Static<typeof ValidationExceptionSchema>

export const LimitExceededExceptionSchema = Type.Any({ ref: 'LimitExceededException' })

export type LimitExceededException = Static<typeof LimitExceededExceptionSchema>

export const ConflictExceptionSchema = Type.Any({ ref: 'ConflictException' })

export type ConflictException = Static<typeof ConflictExceptionSchema>

export const AccessDeniedExceptionSchema = Type.Any({ ref: 'AccessDeniedException' })

export type AccessDeniedException = Static<typeof AccessDeniedExceptionSchema>

export const InternalServiceErrorExceptionSchema = Type.Any({
  ref: 'InternalServiceErrorException',
})

export type InternalServiceErrorException = Static<typeof InternalServiceErrorExceptionSchema>

export const ThrottlingExceptionSchema = Type.Any({ ref: 'ThrottlingException' })

export type ThrottlingException = Static<typeof ThrottlingExceptionSchema>

export const SecurityGroupIdsSchema = Type.Array(ResourceIdSchema, { ref: 'SecurityGroupIds' })

export type SecurityGroupIds = Static<typeof SecurityGroupIdsSchema>

export const ResolverEndpointDirectionSchema = Type.Union(
  [Type.Literal('INBOUND'), Type.Literal('OUTBOUND')],
  { ref: 'ResolverEndpointDirection' },
)

export type ResolverEndpointDirection = Static<typeof ResolverEndpointDirectionSchema>

export const IpAddressCountSchema = Type.Integer({ ref: 'IpAddressCount' })

export type IpAddressCount = Static<typeof IpAddressCountSchema>

export const ResolverEndpointStatusSchema = Type.Union(
  [
    Type.Literal('CREATING'),
    Type.Literal('OPERATIONAL'),
    Type.Literal('UPDATING'),
    Type.Literal('AUTO_RECOVERING'),
    Type.Literal('ACTION_NEEDED'),
    Type.Literal('DELETING'),
  ],
  { ref: 'ResolverEndpointStatus' },
)

export type ResolverEndpointStatus = Static<typeof ResolverEndpointStatusSchema>

export const ResolverEndpointTypeSchema = Type.Union(
  [Type.Literal('IPV6'), Type.Literal('IPV4'), Type.Literal('DUALSTACK')],
  { ref: 'ResolverEndpointType' },
)

export type ResolverEndpointType = Static<typeof ResolverEndpointTypeSchema>

export const ResolverEndpointSchema = Type.Object(
  {
    Id: Type.Optional(
      Type.Intersect([
        ResourceIdSchema,
        Type.Any({ description: 'The ID of the Resolver endpoint.' }),
      ]),
    ),
    CreatorRequestId: Type.Optional(
      Type.Intersect([
        CreatorRequestIdSchema,
        Type.Any({
          description:
            'A unique string that identifies the request that created the Resolver endpoint. The <code>CreatorRequestId</code> allows failed requests to be retried without the risk of running the operation twice.',
        }),
      ]),
    ),
    Arn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({ description: 'The ARN (Amazon Resource Name) for the Resolver endpoint.' }),
      ]),
    ),
    Name: Type.Optional(
      Type.Intersect([
        NameSchema,
        Type.Any({
          description:
            'The name that you assigned to the Resolver endpoint when you submitted a <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_route53resolver_CreateResolverEndpoint.html">CreateResolverEndpoint</a> request.',
        }),
      ]),
    ),
    SecurityGroupIds: Type.Optional(
      Type.Intersect([
        SecurityGroupIdsSchema,
        Type.Any({
          description:
            "The ID of one or more security groups that control access to this VPC. The security group must include one or more inbound rules (for inbound endpoints) or outbound rules (for outbound endpoints). Inbound and outbound rules must allow TCP and UDP access. For inbound access, open port 53. For outbound access, open the port that you're using for DNS queries on your network.",
        }),
      ]),
    ),
    Direction: Type.Optional(
      Type.Intersect([
        ResolverEndpointDirectionSchema,
        Type.Any({
          description:
            '<p>Indicates whether the Resolver endpoint allows inbound or outbound DNS queries:</p> <ul> <li> <p> <code>INBOUND</code>: allows DNS queries to your VPC from your network</p> </li> <li> <p> <code>OUTBOUND</code>: allows DNS queries from your VPC to your network</p> </li> </ul>',
        }),
      ]),
    ),
    IpAddressCount: Type.Optional(
      Type.Intersect([
        IpAddressCountSchema,
        Type.Any({
          description:
            'The number of IP addresses that the Resolver endpoint can use for DNS queries.',
        }),
      ]),
    ),
    HostVPCId: Type.Optional(
      Type.Intersect([
        ResourceIdSchema,
        Type.Any({
          description: 'The ID of the VPC that you want to create the Resolver endpoint in.',
        }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        ResolverEndpointStatusSchema,
        Type.Any({
          description:
            "<p>A code that specifies the current status of the Resolver endpoint. Valid values include the following:</p> <ul> <li> <p> <code>CREATING</code>: Resolver is creating and configuring one or more Amazon VPC network interfaces for this endpoint.</p> </li> <li> <p> <code>OPERATIONAL</code>: The Amazon VPC network interfaces for this endpoint are correctly configured and able to pass inbound or outbound DNS queries between your network and Resolver.</p> </li> <li> <p> <code>UPDATING</code>: Resolver is associating or disassociating one or more network interfaces with this endpoint.</p> </li> <li> <p> <code>AUTO_RECOVERING</code>: Resolver is trying to recover one or more of the network interfaces that are associated with this endpoint. During the recovery process, the endpoint functions with limited capacity because of the limit on the number of DNS queries per IP address (per network interface). For the current limit, see <a href=\"https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/DNSLimitations.html#limits-api-entities-resolver\">Limits on Route 53 Resolver</a>.</p> </li> <li> <p> <code>ACTION_NEEDED</code>: This endpoint is unhealthy, and Resolver can't automatically recover it. To resolve the problem, we recommend that you check each IP address that you associated with the endpoint. For each IP address that isn't available, add another IP address and then delete the IP address that isn't available. (An endpoint must always include at least two IP addresses.) A status of <code>ACTION_NEEDED</code> can have a variety of causes. Here are two common causes:</p> <ul> <li> <p>One or more of the network interfaces that are associated with the endpoint were deleted using Amazon VPC.</p> </li> <li> <p>The network interface couldn't be created for some reason that's outside the control of Resolver.</p> </li> </ul> </li> <li> <p> <code>DELETING</code>: Resolver is deleting this endpoint and the associated network interfaces.</p> </li> </ul>",
        }),
      ]),
    ),
    StatusMessage: Type.Optional(
      Type.Intersect([
        StatusMessageSchema,
        Type.Any({ description: 'A detailed description of the status of the Resolver endpoint.' }),
      ]),
    ),
    CreationTime: Type.Optional(
      Type.Intersect([
        Rfc3339TimeStringSchema,
        Type.Any({
          description:
            'The date and time that the endpoint was created, in Unix time format and Coordinated Universal Time (UTC).',
        }),
      ]),
    ),
    ModificationTime: Type.Optional(
      Type.Intersect([
        Rfc3339TimeStringSchema,
        Type.Any({
          description:
            'The date and time that the endpoint was last modified, in Unix time format and Coordinated Universal Time (UTC).',
        }),
      ]),
    ),
    ResolverEndpointType: Type.Optional(
      Type.Intersect([
        ResolverEndpointTypeSchema,
        Type.Any({ description: ' The Resolver endpoint IP address type. ' }),
      ]),
    ),
  },
  {
    ref: 'ResolverEndpoint',
    description:
      'In the response to a <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_route53resolver_CreateResolverEndpoint.html">CreateResolverEndpoint</a>, <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_route53resolver_DeleteResolverEndpoint.html">DeleteResolverEndpoint</a>, <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_route53resolver_GetResolverEndpoint.html">GetResolverEndpoint</a>, Updates the name, or ResolverEndpointType for an endpoint, or <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_route53resolver_UpdateResolverEndpoint.html">UpdateResolverEndpoint</a> request, a complex type that contains settings for an existing inbound or outbound Resolver endpoint.',
  },
)

export type ResolverEndpoint = Static<typeof ResolverEndpointSchema>

export const AssociateResolverEndpointIpAddressResponseSchema = Type.Object(
  {
    ResolverEndpoint: Type.Optional(
      Type.Intersect([
        ResolverEndpointSchema,
        Type.Any({
          description:
            'The response to an <code>AssociateResolverEndpointIpAddress</code> request.',
        }),
      ]),
    ),
  },
  { ref: 'AssociateResolverEndpointIpAddressResponse' },
)

export type AssociateResolverEndpointIpAddressResponse = Static<
  typeof AssociateResolverEndpointIpAddressResponseSchema
>

export const SubnetIdSchema = Type.String({ ref: 'SubnetId', minLength: 1, maxLength: 32 })

export type SubnetId = Static<typeof SubnetIdSchema>

export const IpSchema = Type.String({ ref: 'Ip', minLength: 7, maxLength: 36 })

export type Ip = Static<typeof IpSchema>

export const Ipv6Schema = Type.String({ ref: 'Ipv6', minLength: 7, maxLength: 39 })

export type Ipv6 = Static<typeof Ipv6Schema>

export const IpAddressUpdateSchema = Type.Object(
  {
    IpId: Type.Optional(
      Type.Intersect([
        ResourceIdSchema,
        Type.Any({
          description:
            ' <i>Only when removing an IP address from a Resolver endpoint</i>: The ID of the IP address that you want to remove. To get this ID, use <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_route53resolver_GetResolverEndpoint.html">GetResolverEndpoint</a>.',
        }),
      ]),
    ),
    SubnetId: Type.Optional(
      Type.Intersect([
        SubnetIdSchema,
        Type.Any({
          description:
            'The ID of the subnet that includes the IP address that you want to update. To get this ID, use <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_route53resolver_GetResolverEndpoint.html">GetResolverEndpoint</a>.',
        }),
      ]),
    ),
    Ip: Type.Optional(
      Type.Intersect([IpSchema, Type.Any({ description: 'The new IPv4 address.' })]),
    ),
    Ipv6: Type.Optional(
      Type.Intersect([Ipv6Schema, Type.Any({ description: ' The new IPv6 address. ' })]),
    ),
  },
  {
    ref: 'IpAddressUpdate',
    description:
      'In an <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_route53resolver_UpdateResolverEndpoint.html">UpdateResolverEndpoint</a> request, information about an IP address to update.',
  },
)

export type IpAddressUpdate = Static<typeof IpAddressUpdateSchema>

export const AssociateResolverEndpointIpAddressRequestSchema = Type.Object(
  {
    ResolverEndpointId: Type.Intersect([
      ResourceIdSchema,
      Type.Any({
        description:
          'The ID of the Resolver endpoint that you want to associate IP addresses with.',
      }),
    ]),
    IpAddress: Type.Intersect([
      IpAddressUpdateSchema,
      Type.Any({
        description:
          'Either the IPv4 address that you want to add to a Resolver endpoint or a subnet ID. If you specify a subnet ID, Resolver chooses an IP address for you from the available IPs in the specified subnet.',
      }),
    ]),
  },
  { ref: 'AssociateResolverEndpointIpAddressRequest' },
)

export type AssociateResolverEndpointIpAddressRequest = Static<
  typeof AssociateResolverEndpointIpAddressRequestSchema
>

export const InvalidParameterExceptionSchema = Type.Any({ ref: 'InvalidParameterException' })

export type InvalidParameterException = Static<typeof InvalidParameterExceptionSchema>

export const InvalidRequestExceptionSchema = Type.Any({ ref: 'InvalidRequestException' })

export type InvalidRequestException = Static<typeof InvalidRequestExceptionSchema>

export const ResourceExistsExceptionSchema = Type.Any({ ref: 'ResourceExistsException' })

export type ResourceExistsException = Static<typeof ResourceExistsExceptionSchema>

export const ResolverQueryLogConfigAssociationStatusSchema = Type.Union(
  [
    Type.Literal('CREATING'),
    Type.Literal('ACTIVE'),
    Type.Literal('ACTION_NEEDED'),
    Type.Literal('DELETING'),
    Type.Literal('FAILED'),
  ],
  { ref: 'ResolverQueryLogConfigAssociationStatus' },
)

export type ResolverQueryLogConfigAssociationStatus = Static<
  typeof ResolverQueryLogConfigAssociationStatusSchema
>

export const ResolverQueryLogConfigAssociationErrorSchema = Type.Union(
  [
    Type.Literal('NONE'),
    Type.Literal('DESTINATION_NOT_FOUND'),
    Type.Literal('ACCESS_DENIED'),
    Type.Literal('INTERNAL_SERVICE_ERROR'),
  ],
  { ref: 'ResolverQueryLogConfigAssociationError' },
)

export type ResolverQueryLogConfigAssociationError = Static<
  typeof ResolverQueryLogConfigAssociationErrorSchema
>

export const ResolverQueryLogConfigAssociationErrorMessageSchema = Type.String({
  ref: 'ResolverQueryLogConfigAssociationErrorMessage',
})

export type ResolverQueryLogConfigAssociationErrorMessage = Static<
  typeof ResolverQueryLogConfigAssociationErrorMessageSchema
>

export const ResolverQueryLogConfigAssociationSchema = Type.Object(
  {
    Id: Type.Optional(
      Type.Intersect([
        ResourceIdSchema,
        Type.Any({ description: 'The ID of the query logging association.' }),
      ]),
    ),
    ResolverQueryLogConfigId: Type.Optional(
      Type.Intersect([
        ResourceIdSchema,
        Type.Any({
          description: 'The ID of the query logging configuration that a VPC is associated with.',
        }),
      ]),
    ),
    ResourceId: Type.Optional(
      Type.Intersect([
        ResourceIdSchema,
        Type.Any({
          description:
            'The ID of the Amazon VPC that is associated with the query logging configuration.',
        }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        ResolverQueryLogConfigAssociationStatusSchema,
        Type.Any({
          description:
            "<p>The status of the specified query logging association. Valid values include the following:</p> <ul> <li> <p> <code>CREATING</code>: Resolver is creating an association between an Amazon VPC and a query logging configuration.</p> </li> <li> <p> <code>CREATED</code>: The association between an Amazon VPC and a query logging configuration was successfully created. Resolver is logging queries that originate in the specified VPC.</p> </li> <li> <p> <code>DELETING</code>: Resolver is deleting this query logging association.</p> </li> <li> <p> <code>FAILED</code>: Resolver either couldn't create or couldn't delete the query logging association.</p> </li> </ul>",
        }),
      ]),
    ),
    Error: Type.Optional(
      Type.Intersect([
        ResolverQueryLogConfigAssociationErrorSchema,
        Type.Any({
          description:
            "<p>If the value of <code>Status</code> is <code>FAILED</code>, the value of <code>Error</code> indicates the cause:</p> <ul> <li> <p> <code>DESTINATION_NOT_FOUND</code>: The specified destination (for example, an Amazon S3 bucket) was deleted.</p> </li> <li> <p> <code>ACCESS_DENIED</code>: Permissions don't allow sending logs to the destination.</p> </li> </ul> <p>If the value of <code>Status</code> is a value other than <code>FAILED</code>, <code>Error</code> is null. </p>",
        }),
      ]),
    ),
    ErrorMessage: Type.Optional(
      Type.Intersect([
        ResolverQueryLogConfigAssociationErrorMessageSchema,
        Type.Any({
          description:
            'Contains additional information about the error. If the value or <code>Error</code> is null, the value of <code>ErrorMessage</code> also is null.',
        }),
      ]),
    ),
    CreationTime: Type.Optional(
      Type.Intersect([
        Rfc3339TimeStringSchema,
        Type.Any({
          description:
            'The date and time that the VPC was associated with the query logging configuration, in Unix time format and Coordinated Universal Time (UTC).',
        }),
      ]),
    ),
  },
  {
    ref: 'ResolverQueryLogConfigAssociation',
    description:
      'In the response to an <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_route53resolver_AssociateResolverQueryLogConfig.html">AssociateResolverQueryLogConfig</a>, <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_route53resolver_DisassociateResolverQueryLogConfig.html">DisassociateResolverQueryLogConfig</a>, <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_route53resolver_GetResolverQueryLogConfigAssociation.html">GetResolverQueryLogConfigAssociation</a>, or <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_route53resolver_ListResolverQueryLogConfigAssociations.html">ListResolverQueryLogConfigAssociations</a>, request, a complex type that contains settings for a specified association between an Amazon VPC and a query logging configuration.',
  },
)

export type ResolverQueryLogConfigAssociation = Static<
  typeof ResolverQueryLogConfigAssociationSchema
>

export const AssociateResolverQueryLogConfigResponseSchema = Type.Object(
  {
    ResolverQueryLogConfigAssociation: Type.Optional(
      Type.Intersect([
        ResolverQueryLogConfigAssociationSchema,
        Type.Any({
          description:
            'A complex type that contains settings for a specified association between an Amazon VPC and a query logging configuration.',
        }),
      ]),
    ),
  },
  { ref: 'AssociateResolverQueryLogConfigResponse' },
)

export type AssociateResolverQueryLogConfigResponse = Static<
  typeof AssociateResolverQueryLogConfigResponseSchema
>

export const AssociateResolverQueryLogConfigRequestSchema = Type.Object(
  {
    ResolverQueryLogConfigId: Type.Intersect([
      ResourceIdSchema,
      Type.Any({
        description:
          'The ID of the query logging configuration that you want to associate a VPC with.',
      }),
    ]),
    ResourceId: Type.Intersect([
      ResourceIdSchema,
      Type.Any({
        description:
          '<p>The ID of an Amazon VPC that you want this query logging configuration to log queries for.</p> <note> <p>The VPCs and the query logging configuration must be in the same Region.</p> </note>',
      }),
    ]),
  },
  { ref: 'AssociateResolverQueryLogConfigRequest' },
)

export type AssociateResolverQueryLogConfigRequest = Static<
  typeof AssociateResolverQueryLogConfigRequestSchema
>

export const ResolverRuleAssociationStatusSchema = Type.Union(
  [
    Type.Literal('CREATING'),
    Type.Literal('COMPLETE'),
    Type.Literal('DELETING'),
    Type.Literal('FAILED'),
    Type.Literal('OVERRIDDEN'),
  ],
  { ref: 'ResolverRuleAssociationStatus' },
)

export type ResolverRuleAssociationStatus = Static<typeof ResolverRuleAssociationStatusSchema>

export const ResolverRuleAssociationSchema = Type.Object(
  {
    Id: Type.Optional(
      Type.Intersect([
        ResourceIdSchema,
        Type.Any({
          description:
            'The ID of the association between a Resolver rule and a VPC. Resolver assigns this value when you submit an <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_route53resolver_AssociateResolverRule.html">AssociateResolverRule</a> request.',
        }),
      ]),
    ),
    ResolverRuleId: Type.Optional(
      Type.Intersect([
        ResourceIdSchema,
        Type.Any({
          description:
            'The ID of the Resolver rule that you associated with the VPC that is specified by <code>VPCId</code>.',
        }),
      ]),
    ),
    Name: Type.Optional(
      Type.Intersect([
        NameSchema,
        Type.Any({ description: 'The name of an association between a Resolver rule and a VPC.' }),
      ]),
    ),
    VPCId: Type.Optional(
      Type.Intersect([
        ResourceIdSchema,
        Type.Any({ description: 'The ID of the VPC that you associated the Resolver rule with.' }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        ResolverRuleAssociationStatusSchema,
        Type.Any({
          description:
            'A code that specifies the current status of the association between a Resolver rule and a VPC.',
        }),
      ]),
    ),
    StatusMessage: Type.Optional(
      Type.Intersect([
        StatusMessageSchema,
        Type.Any({
          description:
            'A detailed description of the status of the association between a Resolver rule and a VPC.',
        }),
      ]),
    ),
  },
  {
    ref: 'ResolverRuleAssociation',
    description:
      'In the response to an <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_route53resolver_AssociateResolverRule.html">AssociateResolverRule</a>, <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_route53resolver_DisassociateResolverRule.html">DisassociateResolverRule</a>, or <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_route53resolver_ListResolverRuleAssociations.html">ListResolverRuleAssociations</a> request, provides information about an association between a Resolver rule and a VPC. The association determines which DNS queries that originate in the VPC are forwarded to your network. ',
  },
)

export type ResolverRuleAssociation = Static<typeof ResolverRuleAssociationSchema>

export const AssociateResolverRuleResponseSchema = Type.Object(
  {
    ResolverRuleAssociation: Type.Optional(
      Type.Intersect([
        ResolverRuleAssociationSchema,
        Type.Any({
          description:
            'Information about the <code>AssociateResolverRule</code> request, including the status of the request.',
        }),
      ]),
    ),
  },
  { ref: 'AssociateResolverRuleResponse' },
)

export type AssociateResolverRuleResponse = Static<typeof AssociateResolverRuleResponseSchema>

export const AssociateResolverRuleRequestSchema = Type.Object(
  {
    ResolverRuleId: Type.Intersect([
      ResourceIdSchema,
      Type.Any({
        description:
          'The ID of the Resolver rule that you want to associate with the VPC. To list the existing Resolver rules, use <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_route53resolver_ListResolverRules.html">ListResolverRules</a>.',
      }),
    ]),
    Name: Type.Optional(
      Type.Intersect([
        NameSchema,
        Type.Any({
          description:
            "A name for the association that you're creating between a Resolver rule and a VPC.",
        }),
      ]),
    ),
    VPCId: Type.Intersect([
      ResourceIdSchema,
      Type.Any({
        description: 'The ID of the VPC that you want to associate the Resolver rule with.',
      }),
    ]),
  },
  { ref: 'AssociateResolverRuleRequest' },
)

export type AssociateResolverRuleRequest = Static<typeof AssociateResolverRuleRequestSchema>

export const ResourceUnavailableExceptionSchema = Type.Any({ ref: 'ResourceUnavailableException' })

export type ResourceUnavailableException = Static<typeof ResourceUnavailableExceptionSchema>

export const UnsignedSchema = Type.Integer({ ref: 'Unsigned' })

export type Unsigned = Static<typeof UnsignedSchema>

export const FirewallDomainListStatusSchema = Type.Union(
  [
    Type.Literal('COMPLETE'),
    Type.Literal('COMPLETE_IMPORT_FAILED'),
    Type.Literal('IMPORTING'),
    Type.Literal('DELETING'),
    Type.Literal('UPDATING'),
  ],
  { ref: 'FirewallDomainListStatus' },
)

export type FirewallDomainListStatus = Static<typeof FirewallDomainListStatusSchema>

export const FirewallDomainListSchema = Type.Object(
  {
    Id: Type.Optional(
      Type.Intersect([ResourceIdSchema, Type.Any({ description: 'The ID of the domain list. ' })]),
    ),
    Arn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the firewall domain list.' }),
      ]),
    ),
    Name: Type.Optional(
      Type.Intersect([NameSchema, Type.Any({ description: 'The name of the domain list. ' })]),
    ),
    DomainCount: Type.Optional(
      Type.Intersect([
        UnsignedSchema,
        Type.Any({
          description: 'The number of domain names that are specified in the domain list.',
        }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        FirewallDomainListStatusSchema,
        Type.Any({ description: 'The status of the domain list. ' }),
      ]),
    ),
    StatusMessage: Type.Optional(
      Type.Intersect([
        StatusMessageSchema,
        Type.Any({
          description: 'Additional information about the status of the list, if available.',
        }),
      ]),
    ),
    ManagedOwnerName: Type.Optional(
      Type.Intersect([
        ServicePrincipleSchema,
        Type.Any({
          description:
            'The owner of the list, used only for lists that are not managed by you. For example, the managed domain list <code>AWSManagedDomainsMalwareDomainList</code> has the managed owner name <code>Route 53 Resolver DNS Firewall</code>.',
        }),
      ]),
    ),
    CreatorRequestId: Type.Optional(
      Type.Intersect([
        CreatorRequestIdSchema,
        Type.Any({
          description:
            'A unique string defined by you to identify the request. This allows you to retry failed requests without the risk of running the operation twice. This can be any unique string, for example, a timestamp. ',
        }),
      ]),
    ),
    CreationTime: Type.Optional(
      Type.Intersect([
        Rfc3339TimeStringSchema,
        Type.Any({
          description:
            'The date and time that the domain list was created, in Unix time format and Coordinated Universal Time (UTC). ',
        }),
      ]),
    ),
    ModificationTime: Type.Optional(
      Type.Intersect([
        Rfc3339TimeStringSchema,
        Type.Any({
          description:
            'The date and time that the domain list was last modified, in Unix time format and Coordinated Universal Time (UTC). ',
        }),
      ]),
    ),
  },
  {
    ref: 'FirewallDomainList',
    description:
      '<p>High-level information about a list of firewall domains for use in a <a>FirewallRule</a>. This is returned by <a>GetFirewallDomainList</a>.</p> <p>To retrieve the domains that are defined for this domain list, call <a>ListFirewallDomains</a>.</p>',
  },
)

export type FirewallDomainList = Static<typeof FirewallDomainListSchema>

export const CreateFirewallDomainListResponseSchema = Type.Object(
  {
    FirewallDomainList: Type.Optional(
      Type.Intersect([
        FirewallDomainListSchema,
        Type.Any({ description: 'The domain list that you just created.' }),
      ]),
    ),
  },
  { ref: 'CreateFirewallDomainListResponse' },
)

export type CreateFirewallDomainListResponse = Static<typeof CreateFirewallDomainListResponseSchema>

export const CreateFirewallDomainListRequestSchema = Type.Object(
  {
    CreatorRequestId: Type.Intersect([
      CreatorRequestIdSchema,
      Type.Any({
        description:
          'A unique string that identifies the request and that allows you to retry failed requests without the risk of running the operation twice. <code>CreatorRequestId</code> can be any unique string, for example, a date/time stamp. ',
      }),
    ]),
    Name: Type.Intersect([
      NameSchema,
      Type.Any({
        description: 'A name that lets you identify the domain list to manage and use it.',
      }),
    ]),
    Tags: Type.Optional(
      Type.Intersect([
        TagListSchema,
        Type.Any({
          description:
            'A list of the tag keys and values that you want to associate with the domain list. ',
        }),
      ]),
    ),
  },
  { ref: 'CreateFirewallDomainListRequest' },
)

export type CreateFirewallDomainListRequest = Static<typeof CreateFirewallDomainListRequestSchema>

export const ActionSchema = Type.Union(
  [Type.Literal('ALLOW'), Type.Literal('BLOCK'), Type.Literal('ALERT')],
  { ref: 'Action' },
)

export type Action = Static<typeof ActionSchema>

export const BlockResponseSchema = Type.Union(
  [Type.Literal('NODATA'), Type.Literal('NXDOMAIN'), Type.Literal('OVERRIDE')],
  { ref: 'BlockResponse' },
)

export type BlockResponse = Static<typeof BlockResponseSchema>

export const BlockOverrideDomainSchema = Type.String({
  ref: 'BlockOverrideDomain',
  minLength: 1,
  maxLength: 255,
})

export type BlockOverrideDomain = Static<typeof BlockOverrideDomainSchema>

export const BlockOverrideDnsTypeSchema = Type.Literal('CNAME', { ref: 'BlockOverrideDnsType' })

export type BlockOverrideDnsType = Static<typeof BlockOverrideDnsTypeSchema>

export const FirewallRuleSchema = Type.Object(
  {
    FirewallRuleGroupId: Type.Optional(
      Type.Intersect([
        ResourceIdSchema,
        Type.Any({ description: 'The unique identifier of the firewall rule group of the rule. ' }),
      ]),
    ),
    FirewallDomainListId: Type.Optional(
      Type.Intersect([
        ResourceIdSchema,
        Type.Any({ description: "The ID of the domain list that's used in the rule. " }),
      ]),
    ),
    Name: Type.Optional(
      Type.Intersect([NameSchema, Type.Any({ description: 'The name of the rule. ' })]),
    ),
    Priority: Type.Optional(
      Type.Intersect([
        PrioritySchema,
        Type.Any({
          description:
            'The priority of the rule in the rule group. This value must be unique within the rule group. DNS Firewall processes the rules in a rule group by order of priority, starting from the lowest setting.',
        }),
      ]),
    ),
    Action: Type.Optional(
      Type.Intersect([
        ActionSchema,
        Type.Any({
          description:
            "<p>The action that DNS Firewall should take on a DNS query when it matches one of the domains in the rule's domain list:</p> <ul> <li> <p> <code>ALLOW</code> - Permit the request to go through.</p> </li> <li> <p> <code>ALERT</code> - Permit the request to go through but send an alert to the logs.</p> </li> <li> <p> <code>BLOCK</code> - Disallow the request. If this is specified, additional handling details are provided in the rule's <code>BlockResponse</code> setting. </p> </li> </ul>",
        }),
      ]),
    ),
    BlockResponse: Type.Optional(
      Type.Intersect([
        BlockResponseSchema,
        Type.Any({
          description:
            "<p>The way that you want DNS Firewall to block the request. Used for the rule action setting <code>BLOCK</code>.</p> <ul> <li> <p> <code>NODATA</code> - Respond indicating that the query was successful, but no response is available for it.</p> </li> <li> <p> <code>NXDOMAIN</code> - Respond indicating that the domain name that's in the query doesn't exist.</p> </li> <li> <p> <code>OVERRIDE</code> - Provide a custom override in the response. This option requires custom handling details in the rule's <code>BlockOverride*</code> settings. </p> </li> </ul>",
        }),
      ]),
    ),
    BlockOverrideDomain: Type.Optional(
      Type.Intersect([
        BlockOverrideDomainSchema,
        Type.Any({
          description:
            'The custom DNS record to send back in response to the query. Used for the rule action <code>BLOCK</code> with a <code>BlockResponse</code> setting of <code>OVERRIDE</code>.',
        }),
      ]),
    ),
    BlockOverrideDnsType: Type.Optional(
      Type.Intersect([
        BlockOverrideDnsTypeSchema,
        Type.Any({
          description:
            "The DNS record's type. This determines the format of the record value that you provided in <code>BlockOverrideDomain</code>. Used for the rule action <code>BLOCK</code> with a <code>BlockResponse</code> setting of <code>OVERRIDE</code>.",
        }),
      ]),
    ),
    BlockOverrideTtl: Type.Optional(
      Type.Intersect([
        UnsignedSchema,
        Type.Any({
          description:
            'The recommended amount of time, in seconds, for the DNS resolver or web browser to cache the provided override record. Used for the rule action <code>BLOCK</code> with a <code>BlockResponse</code> setting of <code>OVERRIDE</code>.',
        }),
      ]),
    ),
    CreatorRequestId: Type.Optional(
      Type.Intersect([
        CreatorRequestIdSchema,
        Type.Any({
          description:
            'A unique string defined by you to identify the request. This allows you to retry failed requests without the risk of executing the operation twice. This can be any unique string, for example, a timestamp. ',
        }),
      ]),
    ),
    CreationTime: Type.Optional(
      Type.Intersect([
        Rfc3339TimeStringSchema,
        Type.Any({
          description:
            'The date and time that the rule was created, in Unix time format and Coordinated Universal Time (UTC). ',
        }),
      ]),
    ),
    ModificationTime: Type.Optional(
      Type.Intersect([
        Rfc3339TimeStringSchema,
        Type.Any({
          description:
            'The date and time that the rule was last modified, in Unix time format and Coordinated Universal Time (UTC).',
        }),
      ]),
    ),
  },
  { ref: 'FirewallRule', description: 'A single firewall rule in a rule group.' },
)

export type FirewallRule = Static<typeof FirewallRuleSchema>

export const CreateFirewallRuleResponseSchema = Type.Object(
  {
    FirewallRule: Type.Optional(
      Type.Intersect([
        FirewallRuleSchema,
        Type.Any({ description: 'The firewall rule that you just created. ' }),
      ]),
    ),
  },
  { ref: 'CreateFirewallRuleResponse' },
)

export type CreateFirewallRuleResponse = Static<typeof CreateFirewallRuleResponseSchema>

export const BlockOverrideTtlSchema = Type.Integer({
  ref: 'BlockOverrideTtl',
  minimum: 0,
  maximum: 604800,
})

export type BlockOverrideTtl = Static<typeof BlockOverrideTtlSchema>

export const CreateFirewallRuleRequestSchema = Type.Object(
  {
    CreatorRequestId: Type.Intersect([
      CreatorRequestIdSchema,
      Type.Any({
        description:
          'A unique string that identifies the request and that allows you to retry failed requests without the risk of running the operation twice. <code>CreatorRequestId</code> can be any unique string, for example, a date/time stamp. ',
      }),
    ]),
    FirewallRuleGroupId: Type.Intersect([
      ResourceIdSchema,
      Type.Any({
        description:
          'The unique identifier of the firewall rule group where you want to create the rule. ',
      }),
    ]),
    FirewallDomainListId: Type.Intersect([
      ResourceIdSchema,
      Type.Any({ description: 'The ID of the domain list that you want to use in the rule. ' }),
    ]),
    Priority: Type.Intersect([
      PrioritySchema,
      Type.Any({
        description:
          '<p>The setting that determines the processing order of the rule in the rule group. DNS Firewall processes the rules in a rule group by order of priority, starting from the lowest setting.</p> <p>You must specify a unique priority for each rule in a rule group. To make it easier to insert rules later, leave space between the numbers, for example, use 100, 200, and so on. You can change the priority setting for the rules in a rule group at any time.</p>',
      }),
    ]),
    Action: Type.Intersect([
      ActionSchema,
      Type.Any({
        description:
          "<p>The action that DNS Firewall should take on a DNS query when it matches one of the domains in the rule's domain list:</p> <ul> <li> <p> <code>ALLOW</code> - Permit the request to go through.</p> </li> <li> <p> <code>ALERT</code> - Permit the request and send metrics and logs to Cloud Watch.</p> </li> <li> <p> <code>BLOCK</code> - Disallow the request. This option requires additional details in the rule's <code>BlockResponse</code>. </p> </li> </ul>",
      }),
    ]),
    BlockResponse: Type.Optional(
      Type.Intersect([
        BlockResponseSchema,
        Type.Any({
          description:
            "<p>The way that you want DNS Firewall to block the request, used with the rule action setting <code>BLOCK</code>. </p> <ul> <li> <p> <code>NODATA</code> - Respond indicating that the query was successful, but no response is available for it.</p> </li> <li> <p> <code>NXDOMAIN</code> - Respond indicating that the domain name that's in the query doesn't exist.</p> </li> <li> <p> <code>OVERRIDE</code> - Provide a custom override in the response. This option requires custom handling details in the rule's <code>BlockOverride*</code> settings. </p> </li> </ul> <p>This setting is required if the rule action setting is <code>BLOCK</code>.</p>",
        }),
      ]),
    ),
    BlockOverrideDomain: Type.Optional(
      Type.Intersect([
        BlockOverrideDomainSchema,
        Type.Any({
          description:
            '<p>The custom DNS record to send back in response to the query. Used for the rule action <code>BLOCK</code> with a <code>BlockResponse</code> setting of <code>OVERRIDE</code>.</p> <p>This setting is required if the <code>BlockResponse</code> setting is <code>OVERRIDE</code>.</p>',
        }),
      ]),
    ),
    BlockOverrideDnsType: Type.Optional(
      Type.Intersect([
        BlockOverrideDnsTypeSchema,
        Type.Any({
          description:
            "<p>The DNS record's type. This determines the format of the record value that you provided in <code>BlockOverrideDomain</code>. Used for the rule action <code>BLOCK</code> with a <code>BlockResponse</code> setting of <code>OVERRIDE</code>.</p> <p>This setting is required if the <code>BlockResponse</code> setting is <code>OVERRIDE</code>.</p>",
        }),
      ]),
    ),
    BlockOverrideTtl: Type.Optional(
      Type.Intersect([
        BlockOverrideTtlSchema,
        Type.Any({
          description:
            '<p>The recommended amount of time, in seconds, for the DNS resolver or web browser to cache the provided override record. Used for the rule action <code>BLOCK</code> with a <code>BlockResponse</code> setting of <code>OVERRIDE</code>.</p> <p>This setting is required if the <code>BlockResponse</code> setting is <code>OVERRIDE</code>.</p>',
        }),
      ]),
    ),
    Name: Type.Intersect([
      NameSchema,
      Type.Any({ description: 'A name that lets you identify the rule in the rule group.' }),
    ]),
  },
  { ref: 'CreateFirewallRuleRequest' },
)

export type CreateFirewallRuleRequest = Static<typeof CreateFirewallRuleRequestSchema>

export const FirewallRuleGroupStatusSchema = Type.Union(
  [Type.Literal('COMPLETE'), Type.Literal('DELETING'), Type.Literal('UPDATING')],
  { ref: 'FirewallRuleGroupStatus' },
)

export type FirewallRuleGroupStatus = Static<typeof FirewallRuleGroupStatusSchema>

export const AccountIdSchema = Type.String({ ref: 'AccountId', minLength: 12, maxLength: 32 })

export type AccountId = Static<typeof AccountIdSchema>

export const ShareStatusSchema = Type.Union(
  [Type.Literal('NOT_SHARED'), Type.Literal('SHARED_WITH_ME'), Type.Literal('SHARED_BY_ME')],
  { ref: 'ShareStatus' },
)

export type ShareStatus = Static<typeof ShareStatusSchema>

export const FirewallRuleGroupSchema = Type.Object(
  {
    Id: Type.Optional(
      Type.Intersect([ResourceIdSchema, Type.Any({ description: 'The ID of the rule group. ' })]),
    ),
    Arn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({ description: 'The ARN (Amazon Resource Name) of the rule group.' }),
      ]),
    ),
    Name: Type.Optional(
      Type.Intersect([NameSchema, Type.Any({ description: 'The name of the rule group.' })]),
    ),
    RuleCount: Type.Optional(
      Type.Intersect([
        UnsignedSchema,
        Type.Any({ description: 'The number of rules in the rule group.' }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        FirewallRuleGroupStatusSchema,
        Type.Any({ description: 'The status of the domain list. ' }),
      ]),
    ),
    StatusMessage: Type.Optional(
      Type.Intersect([
        StatusMessageSchema,
        Type.Any({
          description: 'Additional information about the status of the rule group, if available.',
        }),
      ]),
    ),
    OwnerId: Type.Optional(
      Type.Intersect([
        AccountIdSchema,
        Type.Any({
          description:
            'The Amazon Web Services account ID for the account that created the rule group. When a rule group is shared with your account, this is the account that has shared the rule group with you. ',
        }),
      ]),
    ),
    CreatorRequestId: Type.Optional(
      Type.Intersect([
        CreatorRequestIdSchema,
        Type.Any({
          description:
            'A unique string defined by you to identify the request. This allows you to retry failed requests without the risk of running the operation twice. This can be any unique string, for example, a timestamp. ',
        }),
      ]),
    ),
    ShareStatus: Type.Optional(
      Type.Intersect([
        ShareStatusSchema,
        Type.Any({
          description:
            'Whether the rule group is shared with other Amazon Web Services accounts, or was shared with the current account by another Amazon Web Services account. Sharing is configured through Resource Access Manager (RAM).',
        }),
      ]),
    ),
    CreationTime: Type.Optional(
      Type.Intersect([
        Rfc3339TimeStringSchema,
        Type.Any({
          description:
            'The date and time that the rule group was created, in Unix time format and Coordinated Universal Time (UTC). ',
        }),
      ]),
    ),
    ModificationTime: Type.Optional(
      Type.Intersect([
        Rfc3339TimeStringSchema,
        Type.Any({
          description:
            'The date and time that the rule group was last modified, in Unix time format and Coordinated Universal Time (UTC).',
        }),
      ]),
    ),
  },
  {
    ref: 'FirewallRuleGroup',
    description:
      'High-level information for a firewall rule group. A firewall rule group is a collection of rules that DNS Firewall uses to filter DNS network traffic for a VPC. To retrieve the rules for the rule group, call <a>ListFirewallRules</a>.',
  },
)

export type FirewallRuleGroup = Static<typeof FirewallRuleGroupSchema>

export const CreateFirewallRuleGroupResponseSchema = Type.Object(
  {
    FirewallRuleGroup: Type.Optional(
      Type.Intersect([
        FirewallRuleGroupSchema,
        Type.Any({ description: 'A collection of rules used to filter DNS network traffic. ' }),
      ]),
    ),
  },
  { ref: 'CreateFirewallRuleGroupResponse' },
)

export type CreateFirewallRuleGroupResponse = Static<typeof CreateFirewallRuleGroupResponseSchema>

export const CreateFirewallRuleGroupRequestSchema = Type.Object(
  {
    CreatorRequestId: Type.Intersect([
      CreatorRequestIdSchema,
      Type.Any({
        description:
          'A unique string defined by you to identify the request. This allows you to retry failed requests without the risk of running the operation twice. This can be any unique string, for example, a timestamp. ',
      }),
    ]),
    Name: Type.Intersect([
      NameSchema,
      Type.Any({
        description: 'A name that lets you identify the rule group, to manage and use it.',
      }),
    ]),
    Tags: Type.Optional(
      Type.Intersect([
        TagListSchema,
        Type.Any({
          description:
            'A list of the tag keys and values that you want to associate with the rule group. ',
        }),
      ]),
    ),
  },
  { ref: 'CreateFirewallRuleGroupRequest' },
)

export type CreateFirewallRuleGroupRequest = Static<typeof CreateFirewallRuleGroupRequestSchema>

export const CreateResolverEndpointResponseSchema = Type.Object(
  {
    ResolverEndpoint: Type.Optional(
      Type.Intersect([
        ResolverEndpointSchema,
        Type.Any({
          description:
            'Information about the <code>CreateResolverEndpoint</code> request, including the status of the request.',
        }),
      ]),
    ),
  },
  { ref: 'CreateResolverEndpointResponse' },
)

export type CreateResolverEndpointResponse = Static<typeof CreateResolverEndpointResponseSchema>

export const IpAddressRequestSchema = Type.Object(
  {
    SubnetId: Type.Intersect([
      SubnetIdSchema,
      Type.Any({ description: 'The ID of the subnet that contains the IP address. ' }),
    ]),
    Ip: Type.Optional(
      Type.Intersect([
        IpSchema,
        Type.Any({ description: 'The IPv4 address that you want to use for DNS queries.' }),
      ]),
    ),
    Ipv6: Type.Optional(
      Type.Intersect([
        Ipv6Schema,
        Type.Any({ description: ' The IPv6 address that you want to use for DNS queries. ' }),
      ]),
    ),
  },
  {
    ref: 'IpAddressRequest',
    description:
      'In a <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_route53resolver_CreateResolverEndpoint.html">CreateResolverEndpoint</a> request, the IP address that DNS queries originate from (for outbound endpoints) or that you forward DNS queries to (for inbound endpoints). <code>IpAddressRequest</code> also includes the ID of the subnet that contains the IP address.',
  },
)

export type IpAddressRequest = Static<typeof IpAddressRequestSchema>

export const IpAddressesRequestSchema = Type.Array(IpAddressRequestSchema, {
  ref: 'IpAddressesRequest',
  minItems: 1,
  maxItems: 20,
})

export type IpAddressesRequest = Static<typeof IpAddressesRequestSchema>

export const CreateResolverEndpointRequestSchema = Type.Object(
  {
    CreatorRequestId: Type.Intersect([
      CreatorRequestIdSchema,
      Type.Any({
        description:
          'A unique string that identifies the request and that allows failed requests to be retried without the risk of running the operation twice. <code>CreatorRequestId</code> can be any unique string, for example, a date/time stamp. ',
      }),
    ]),
    Name: Type.Optional(
      Type.Intersect([
        NameSchema,
        Type.Any({
          description:
            'A friendly name that lets you easily find a configuration in the Resolver dashboard in the Route 53 console.',
        }),
      ]),
    ),
    SecurityGroupIds: Type.Intersect([
      SecurityGroupIdsSchema,
      Type.Any({
        description:
          "The ID of one or more security groups that you want to use to control access to this VPC. The security group that you specify must include one or more inbound rules (for inbound Resolver endpoints) or outbound rules (for outbound Resolver endpoints). Inbound and outbound rules must allow TCP and UDP access. For inbound access, open port 53. For outbound access, open the port that you're using for DNS queries on your network.",
      }),
    ]),
    Direction: Type.Intersect([
      ResolverEndpointDirectionSchema,
      Type.Any({
        description:
          '<p>Specify the applicable value:</p> <ul> <li> <p> <code>INBOUND</code>: Resolver forwards DNS queries to the DNS service for a VPC from your network</p> </li> <li> <p> <code>OUTBOUND</code>: Resolver forwards DNS queries from the DNS service for a VPC to your network</p> </li> </ul>',
      }),
    ]),
    IpAddresses: Type.Intersect([
      IpAddressesRequestSchema,
      Type.Any({
        description:
          'The subnets and IP addresses in your VPC that DNS queries originate from (for outbound endpoints) or that you forward DNS queries to (for inbound endpoints). The subnet ID uniquely identifies a VPC. ',
      }),
    ]),
    Tags: Type.Optional(
      Type.Intersect([
        TagListSchema,
        Type.Any({
          description:
            'A list of the tag keys and values that you want to associate with the endpoint.',
        }),
      ]),
    ),
    ResolverEndpointType: Type.Optional(
      Type.Intersect([
        ResolverEndpointTypeSchema,
        Type.Any({
          description:
            ' For the endpoint type you can choose either IPv4, IPv6. or dual-stack. A dual-stack endpoint means that it will resolve via both IPv4 and IPv6. This endpoint type is applied to all IP addresses. ',
        }),
      ]),
    ),
  },
  { ref: 'CreateResolverEndpointRequest' },
)

export type CreateResolverEndpointRequest = Static<typeof CreateResolverEndpointRequestSchema>

export const ResolverQueryLogConfigStatusSchema = Type.Union(
  [
    Type.Literal('CREATING'),
    Type.Literal('CREATED'),
    Type.Literal('DELETING'),
    Type.Literal('FAILED'),
  ],
  { ref: 'ResolverQueryLogConfigStatus' },
)

export type ResolverQueryLogConfigStatus = Static<typeof ResolverQueryLogConfigStatusSchema>

export const CountSchema = Type.Integer({ ref: 'Count' })

export type Count = Static<typeof CountSchema>

export const ResolverQueryLogConfigNameSchema = Type.String({
  ref: 'ResolverQueryLogConfigName',
  pattern: "(?!^[0-9]+$)([a-zA-Z0-9\\-_' ']+)",
  minLength: 1,
  maxLength: 64,
})

export type ResolverQueryLogConfigName = Static<typeof ResolverQueryLogConfigNameSchema>

export const DestinationArnSchema = Type.String({
  ref: 'DestinationArn',
  minLength: 1,
  maxLength: 600,
})

export type DestinationArn = Static<typeof DestinationArnSchema>

export const ResolverQueryLogConfigSchema = Type.Object(
  {
    Id: Type.Optional(
      Type.Intersect([
        ResourceIdSchema,
        Type.Any({ description: 'The ID for the query logging configuration.' }),
      ]),
    ),
    OwnerId: Type.Optional(
      Type.Intersect([
        AccountIdSchema,
        Type.Any({
          description:
            'The Amazon Web Services account ID for the account that created the query logging configuration. ',
        }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        ResolverQueryLogConfigStatusSchema,
        Type.Any({
          description:
            "<p>The status of the specified query logging configuration. Valid values include the following:</p> <ul> <li> <p> <code>CREATING</code>: Resolver is creating the query logging configuration.</p> </li> <li> <p> <code>CREATED</code>: The query logging configuration was successfully created. Resolver is logging queries that originate in the specified VPC.</p> </li> <li> <p> <code>DELETING</code>: Resolver is deleting this query logging configuration.</p> </li> <li> <p> <code>FAILED</code>: Resolver can't deliver logs to the location that is specified in the query logging configuration. Here are two common causes:</p> <ul> <li> <p>The specified destination (for example, an Amazon S3 bucket) was deleted.</p> </li> <li> <p>Permissions don't allow sending logs to the destination.</p> </li> </ul> </li> </ul>",
        }),
      ]),
    ),
    ShareStatus: Type.Optional(
      Type.Intersect([
        ShareStatusSchema,
        Type.Any({
          description:
            'An indication of whether the query logging configuration is shared with other Amazon Web Services accounts, or was shared with the current account by another Amazon Web Services account. Sharing is configured through Resource Access Manager (RAM).',
        }),
      ]),
    ),
    AssociationCount: Type.Optional(
      Type.Intersect([
        CountSchema,
        Type.Any({
          description:
            'The number of VPCs that are associated with the query logging configuration.',
        }),
      ]),
    ),
    Arn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({ description: 'The ARN for the query logging configuration.' }),
      ]),
    ),
    Name: Type.Optional(
      Type.Intersect([
        ResolverQueryLogConfigNameSchema,
        Type.Any({ description: 'The name of the query logging configuration. ' }),
      ]),
    ),
    DestinationArn: Type.Optional(
      Type.Intersect([
        DestinationArnSchema,
        Type.Any({
          description:
            'The ARN of the resource that you want Resolver to send query logs: an Amazon S3 bucket, a CloudWatch Logs log group, or a Kinesis Data Firehose delivery stream.',
        }),
      ]),
    ),
    CreatorRequestId: Type.Optional(
      Type.Intersect([
        CreatorRequestIdSchema,
        Type.Any({
          description:
            'A unique string that identifies the request that created the query logging configuration. The <code>CreatorRequestId</code> allows failed requests to be retried without the risk of running the operation twice.',
        }),
      ]),
    ),
    CreationTime: Type.Optional(
      Type.Intersect([
        Rfc3339TimeStringSchema,
        Type.Any({
          description:
            'The date and time that the query logging configuration was created, in Unix time format and Coordinated Universal Time (UTC).',
        }),
      ]),
    ),
  },
  {
    ref: 'ResolverQueryLogConfig',
    description:
      'In the response to a <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_route53resolver_CreateResolverQueryLogConfig.html">CreateResolverQueryLogConfig</a>, <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_route53resolver_DeleteResolverQueryLogConfig.html">DeleteResolverQueryLogConfig</a>, <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_route53resolver_GetResolverQueryLogConfig.html">GetResolverQueryLogConfig</a>, or <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_route53resolver_ListResolverQueryLogConfigs.html">ListResolverQueryLogConfigs</a> request, a complex type that contains settings for one query logging configuration.',
  },
)

export type ResolverQueryLogConfig = Static<typeof ResolverQueryLogConfigSchema>

export const CreateResolverQueryLogConfigResponseSchema = Type.Object(
  {
    ResolverQueryLogConfig: Type.Optional(
      Type.Intersect([
        ResolverQueryLogConfigSchema,
        Type.Any({
          description:
            'Information about the <code>CreateResolverQueryLogConfig</code> request, including the status of the request.',
        }),
      ]),
    ),
  },
  { ref: 'CreateResolverQueryLogConfigResponse' },
)

export type CreateResolverQueryLogConfigResponse = Static<
  typeof CreateResolverQueryLogConfigResponseSchema
>

export const CreateResolverQueryLogConfigRequestSchema = Type.Object(
  {
    Name: Type.Intersect([
      ResolverQueryLogConfigNameSchema,
      Type.Any({ description: 'The name that you want to give the query logging configuration.' }),
    ]),
    DestinationArn: Type.Intersect([
      DestinationArnSchema,
      Type.Any({
        description:
          '<p>The ARN of the resource that you want Resolver to send query logs. You can send query logs to an S3 bucket, a CloudWatch Logs log group, or a Kinesis Data Firehose delivery stream. Examples of valid values include the following:</p> <ul> <li> <p> <b>S3 bucket</b>: </p> <p> <code>arn:aws:s3:::examplebucket</code> </p> <p>You can optionally append a file prefix to the end of the ARN.</p> <p> <code>arn:aws:s3:::examplebucket/development/</code> </p> </li> <li> <p> <b>CloudWatch Logs log group</b>: </p> <p> <code>arn:aws:logs:us-west-1:123456789012:log-group:/mystack-testgroup-12ABC1AB12A1:*</code> </p> </li> <li> <p> <b>Kinesis Data Firehose delivery stream</b>:</p> <p> <code>arn:aws:kinesis:us-east-2:0123456789:stream/my_stream_name</code> </p> </li> </ul>',
      }),
    ]),
    CreatorRequestId: Type.Intersect([
      CreatorRequestIdSchema,
      Type.Any({
        description:
          'A unique string that identifies the request and that allows failed requests to be retried without the risk of running the operation twice. <code>CreatorRequestId</code> can be any unique string, for example, a date/time stamp. ',
      }),
    ]),
    Tags: Type.Optional(
      Type.Intersect([
        TagListSchema,
        Type.Any({
          description:
            'A list of the tag keys and values that you want to associate with the query logging configuration.',
        }),
      ]),
    ),
  },
  { ref: 'CreateResolverQueryLogConfigRequest' },
)

export type CreateResolverQueryLogConfigRequest = Static<
  typeof CreateResolverQueryLogConfigRequestSchema
>

export const DomainNameSchema = Type.String({ ref: 'DomainName', minLength: 1, maxLength: 256 })

export type DomainName = Static<typeof DomainNameSchema>

export const ResolverRuleStatusSchema = Type.Union(
  [
    Type.Literal('COMPLETE'),
    Type.Literal('DELETING'),
    Type.Literal('UPDATING'),
    Type.Literal('FAILED'),
  ],
  { ref: 'ResolverRuleStatus' },
)

export type ResolverRuleStatus = Static<typeof ResolverRuleStatusSchema>

export const RuleTypeOptionSchema = Type.Union(
  [Type.Literal('FORWARD'), Type.Literal('SYSTEM'), Type.Literal('RECURSIVE')],
  { ref: 'RuleTypeOption' },
)

export type RuleTypeOption = Static<typeof RuleTypeOptionSchema>

export const PortSchema = Type.Integer({ ref: 'Port', minimum: 0, maximum: 65535 })

export type Port = Static<typeof PortSchema>

export const TargetAddressSchema = Type.Object(
  {
    Ip: Type.Optional(
      Type.Intersect([
        IpSchema,
        Type.Any({ description: 'One IPv4 address that you want to forward DNS queries to.' }),
      ]),
    ),
    Port: Type.Optional(
      Type.Intersect([
        PortSchema,
        Type.Any({
          description: 'The port at <code>Ip</code> that you want to forward DNS queries to.',
        }),
      ]),
    ),
    Ipv6: Type.Optional(
      Type.Intersect([
        Ipv6Schema,
        Type.Any({ description: ' One IPv6 address that you want to forward DNS queries to. ' }),
      ]),
    ),
  },
  {
    ref: 'TargetAddress',
    description:
      'In a <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_route53resolver_CreateResolverRule.html">CreateResolverRule</a> request, an array of the IPs that you want to forward DNS queries to.',
  },
)

export type TargetAddress = Static<typeof TargetAddressSchema>

export const TargetListSchema = Type.Array(TargetAddressSchema, { ref: 'TargetList', minItems: 1 })

export type TargetList = Static<typeof TargetListSchema>

export const ResolverRuleSchema = Type.Object(
  {
    Id: Type.Optional(
      Type.Intersect([
        ResourceIdSchema,
        Type.Any({
          description: 'The ID that Resolver assigned to the Resolver rule when you created it.',
        }),
      ]),
    ),
    CreatorRequestId: Type.Optional(
      Type.Intersect([
        CreatorRequestIdSchema,
        Type.Any({
          description:
            'A unique string that you specified when you created the Resolver rule. <code>CreatorRequestId</code> identifies the request and allows failed requests to be retried without the risk of running the operation twice. ',
        }),
      ]),
    ),
    Arn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({
          description:
            'The ARN (Amazon Resource Name) for the Resolver rule specified by <code>Id</code>.',
        }),
      ]),
    ),
    DomainName: Type.Optional(
      Type.Intersect([
        DomainNameSchema,
        Type.Any({
          description:
            'DNS queries for this domain name are forwarded to the IP addresses that are specified in <code>TargetIps</code>. If a query matches multiple Resolver rules (example.com and www.example.com), the query is routed using the Resolver rule that contains the most specific domain name (www.example.com).',
        }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        ResolverRuleStatusSchema,
        Type.Any({ description: 'A code that specifies the current status of the Resolver rule.' }),
      ]),
    ),
    StatusMessage: Type.Optional(
      Type.Intersect([
        StatusMessageSchema,
        Type.Any({ description: 'A detailed description of the status of a Resolver rule.' }),
      ]),
    ),
    RuleType: Type.Optional(
      Type.Intersect([
        RuleTypeOptionSchema,
        Type.Any({
          description:
            '<p>When you want to forward DNS queries for specified domain name to resolvers on your network, specify <code>FORWARD</code>.</p> <p>When you have a forwarding rule to forward DNS queries for a domain to your network and you want Resolver to process queries for a subdomain of that domain, specify <code>SYSTEM</code>.</p> <p>For example, to forward DNS queries for example.com to resolvers on your network, you create a rule and specify <code>FORWARD</code> for <code>RuleType</code>. To then have Resolver process queries for apex.example.com, you create a rule and specify <code>SYSTEM</code> for <code>RuleType</code>.</p> <p>Currently, only Resolver can create rules that have a value of <code>RECURSIVE</code> for <code>RuleType</code>.</p>',
        }),
      ]),
    ),
    Name: Type.Optional(
      Type.Intersect([
        NameSchema,
        Type.Any({
          description:
            'The name for the Resolver rule, which you specified when you created the Resolver rule.',
        }),
      ]),
    ),
    TargetIps: Type.Optional(
      Type.Intersect([
        TargetListSchema,
        Type.Any({
          description:
            'An array that contains the IP addresses and ports that an outbound endpoint forwards DNS queries to. Typically, these are the IP addresses of DNS resolvers on your network. Specify IPv4 addresses. IPv6 is not supported.',
        }),
      ]),
    ),
    ResolverEndpointId: Type.Optional(
      Type.Intersect([
        ResourceIdSchema,
        Type.Any({ description: 'The ID of the endpoint that the rule is associated with.' }),
      ]),
    ),
    OwnerId: Type.Optional(
      Type.Intersect([
        AccountIdSchema,
        Type.Any({
          description:
            'When a rule is shared with another Amazon Web Services account, the account ID of the account that the rule is shared with.',
        }),
      ]),
    ),
    ShareStatus: Type.Optional(
      Type.Intersect([
        ShareStatusSchema,
        Type.Any({
          description:
            'Whether the rule is shared and, if so, whether the current account is sharing the rule with another account, or another account is sharing the rule with the current account.',
        }),
      ]),
    ),
    CreationTime: Type.Optional(
      Type.Intersect([
        Rfc3339TimeStringSchema,
        Type.Any({
          description:
            'The date and time that the Resolver rule was created, in Unix time format and Coordinated Universal Time (UTC).',
        }),
      ]),
    ),
    ModificationTime: Type.Optional(
      Type.Intersect([
        Rfc3339TimeStringSchema,
        Type.Any({
          description:
            'The date and time that the Resolver rule was last updated, in Unix time format and Coordinated Universal Time (UTC).',
        }),
      ]),
    ),
  },
  {
    ref: 'ResolverRule',
    description:
      'For queries that originate in your VPC, detailed information about a Resolver rule, which specifies how to route DNS queries out of the VPC. The <code>ResolverRule</code> parameter appears in the response to a <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_route53resolver_CreateResolverRule.html">CreateResolverRule</a>, <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_route53resolver_DeleteResolverRule.html">DeleteResolverRule</a>, <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_route53resolver_GetResolverRule.html">GetResolverRule</a>, <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_route53resolver_ListResolverRules.html">ListResolverRules</a>, or <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_route53resolver_UpdateResolverRule.html">UpdateResolverRule</a> request.',
  },
)

export type ResolverRule = Static<typeof ResolverRuleSchema>

export const CreateResolverRuleResponseSchema = Type.Object(
  {
    ResolverRule: Type.Optional(
      Type.Intersect([
        ResolverRuleSchema,
        Type.Any({
          description:
            'Information about the <code>CreateResolverRule</code> request, including the status of the request.',
        }),
      ]),
    ),
  },
  { ref: 'CreateResolverRuleResponse' },
)

export type CreateResolverRuleResponse = Static<typeof CreateResolverRuleResponseSchema>

export const CreateResolverRuleRequestSchema = Type.Object(
  {
    CreatorRequestId: Type.Intersect([
      CreatorRequestIdSchema,
      Type.Any({
        description:
          'A unique string that identifies the request and that allows failed requests to be retried without the risk of running the operation twice. <code>CreatorRequestId</code> can be any unique string, for example, a date/time stamp. ',
      }),
    ]),
    Name: Type.Optional(
      Type.Intersect([
        NameSchema,
        Type.Any({
          description:
            'A friendly name that lets you easily find a rule in the Resolver dashboard in the Route 53 console.',
        }),
      ]),
    ),
    RuleType: Type.Intersect([
      RuleTypeOptionSchema,
      Type.Any({
        description:
          '<p>When you want to forward DNS queries for specified domain name to resolvers on your network, specify <code>FORWARD</code>.</p> <p>When you have a forwarding rule to forward DNS queries for a domain to your network and you want Resolver to process queries for a subdomain of that domain, specify <code>SYSTEM</code>.</p> <p>For example, to forward DNS queries for example.com to resolvers on your network, you create a rule and specify <code>FORWARD</code> for <code>RuleType</code>. To then have Resolver process queries for apex.example.com, you create a rule and specify <code>SYSTEM</code> for <code>RuleType</code>.</p> <p>Currently, only Resolver can create rules that have a value of <code>RECURSIVE</code> for <code>RuleType</code>.</p>',
      }),
    ]),
    DomainName: Type.Intersect([
      DomainNameSchema,
      Type.Any({
        description:
          'DNS queries for this domain name are forwarded to the IP addresses that you specify in <code>TargetIps</code>. If a query matches multiple Resolver rules (example.com and www.example.com), outbound DNS queries are routed using the Resolver rule that contains the most specific domain name (www.example.com).',
      }),
    ]),
    TargetIps: Type.Optional(
      Type.Intersect([
        TargetListSchema,
        Type.Any({
          description:
            '<p>The IPs that you want Resolver to forward DNS queries to. You can specify only IPv4 addresses. Separate IP addresses with a space.</p> <p> <code>TargetIps</code> is available only when the value of <code>Rule type</code> is <code>FORWARD</code>.</p>',
        }),
      ]),
    ),
    ResolverEndpointId: Type.Optional(
      Type.Intersect([
        ResourceIdSchema,
        Type.Any({
          description:
            'The ID of the outbound Resolver endpoint that you want to use to route DNS queries to the IP addresses that you specify in <code>TargetIps</code>.',
        }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([
        TagListSchema,
        Type.Any({
          description:
            'A list of the tag keys and values that you want to associate with the endpoint.',
        }),
      ]),
    ),
  },
  { ref: 'CreateResolverRuleRequest' },
)

export type CreateResolverRuleRequest = Static<typeof CreateResolverRuleRequestSchema>

export const DeleteFirewallDomainListResponseSchema = Type.Object(
  {
    FirewallDomainList: Type.Optional(
      Type.Intersect([
        FirewallDomainListSchema,
        Type.Any({ description: 'The domain list that you just deleted. ' }),
      ]),
    ),
  },
  { ref: 'DeleteFirewallDomainListResponse' },
)

export type DeleteFirewallDomainListResponse = Static<typeof DeleteFirewallDomainListResponseSchema>

export const DeleteFirewallDomainListRequestSchema = Type.Object(
  {
    FirewallDomainListId: Type.Intersect([
      ResourceIdSchema,
      Type.Any({ description: 'The ID of the domain list that you want to delete. ' }),
    ]),
  },
  { ref: 'DeleteFirewallDomainListRequest' },
)

export type DeleteFirewallDomainListRequest = Static<typeof DeleteFirewallDomainListRequestSchema>

export const DeleteFirewallRuleResponseSchema = Type.Object(
  {
    FirewallRule: Type.Optional(
      Type.Intersect([
        FirewallRuleSchema,
        Type.Any({ description: 'The specification for the firewall rule that you just deleted.' }),
      ]),
    ),
  },
  { ref: 'DeleteFirewallRuleResponse' },
)

export type DeleteFirewallRuleResponse = Static<typeof DeleteFirewallRuleResponseSchema>

export const DeleteFirewallRuleRequestSchema = Type.Object(
  {
    FirewallRuleGroupId: Type.Intersect([
      ResourceIdSchema,
      Type.Any({
        description:
          'The unique identifier of the firewall rule group that you want to delete the rule from. ',
      }),
    ]),
    FirewallDomainListId: Type.Intersect([
      ResourceIdSchema,
      Type.Any({ description: "The ID of the domain list that's used in the rule. " }),
    ]),
  },
  { ref: 'DeleteFirewallRuleRequest' },
)

export type DeleteFirewallRuleRequest = Static<typeof DeleteFirewallRuleRequestSchema>

export const DeleteFirewallRuleGroupResponseSchema = Type.Object(
  {
    FirewallRuleGroup: Type.Optional(
      Type.Intersect([
        FirewallRuleGroupSchema,
        Type.Any({ description: 'A collection of rules used to filter DNS network traffic. ' }),
      ]),
    ),
  },
  { ref: 'DeleteFirewallRuleGroupResponse' },
)

export type DeleteFirewallRuleGroupResponse = Static<typeof DeleteFirewallRuleGroupResponseSchema>

export const DeleteFirewallRuleGroupRequestSchema = Type.Object(
  {
    FirewallRuleGroupId: Type.Intersect([
      ResourceIdSchema,
      Type.Any({
        description: 'The unique identifier of the firewall rule group that you want to delete. ',
      }),
    ]),
  },
  { ref: 'DeleteFirewallRuleGroupRequest' },
)

export type DeleteFirewallRuleGroupRequest = Static<typeof DeleteFirewallRuleGroupRequestSchema>

export const DeleteResolverEndpointResponseSchema = Type.Object(
  {
    ResolverEndpoint: Type.Optional(
      Type.Intersect([
        ResolverEndpointSchema,
        Type.Any({
          description:
            'Information about the <code>DeleteResolverEndpoint</code> request, including the status of the request.',
        }),
      ]),
    ),
  },
  { ref: 'DeleteResolverEndpointResponse' },
)

export type DeleteResolverEndpointResponse = Static<typeof DeleteResolverEndpointResponseSchema>

export const DeleteResolverEndpointRequestSchema = Type.Object(
  {
    ResolverEndpointId: Type.Intersect([
      ResourceIdSchema,
      Type.Any({ description: 'The ID of the Resolver endpoint that you want to delete.' }),
    ]),
  },
  { ref: 'DeleteResolverEndpointRequest' },
)

export type DeleteResolverEndpointRequest = Static<typeof DeleteResolverEndpointRequestSchema>

export const DeleteResolverQueryLogConfigResponseSchema = Type.Object(
  {
    ResolverQueryLogConfig: Type.Optional(
      Type.Intersect([
        ResolverQueryLogConfigSchema,
        Type.Any({
          description:
            'Information about the query logging configuration that you deleted, including the status of the request.',
        }),
      ]),
    ),
  },
  { ref: 'DeleteResolverQueryLogConfigResponse' },
)

export type DeleteResolverQueryLogConfigResponse = Static<
  typeof DeleteResolverQueryLogConfigResponseSchema
>

export const DeleteResolverQueryLogConfigRequestSchema = Type.Object(
  {
    ResolverQueryLogConfigId: Type.Intersect([
      ResourceIdSchema,
      Type.Any({
        description: 'The ID of the query logging configuration that you want to delete.',
      }),
    ]),
  },
  { ref: 'DeleteResolverQueryLogConfigRequest' },
)

export type DeleteResolverQueryLogConfigRequest = Static<
  typeof DeleteResolverQueryLogConfigRequestSchema
>

export const DeleteResolverRuleResponseSchema = Type.Object(
  {
    ResolverRule: Type.Optional(
      Type.Intersect([
        ResolverRuleSchema,
        Type.Any({
          description:
            'Information about the <code>DeleteResolverRule</code> request, including the status of the request.',
        }),
      ]),
    ),
  },
  { ref: 'DeleteResolverRuleResponse' },
)

export type DeleteResolverRuleResponse = Static<typeof DeleteResolverRuleResponseSchema>

export const DeleteResolverRuleRequestSchema = Type.Object(
  {
    ResolverRuleId: Type.Intersect([
      ResourceIdSchema,
      Type.Any({ description: 'The ID of the Resolver rule that you want to delete.' }),
    ]),
  },
  { ref: 'DeleteResolverRuleRequest' },
)

export type DeleteResolverRuleRequest = Static<typeof DeleteResolverRuleRequestSchema>

export const ResourceInUseExceptionSchema = Type.Any({ ref: 'ResourceInUseException' })

export type ResourceInUseException = Static<typeof ResourceInUseExceptionSchema>

export const DisassociateFirewallRuleGroupResponseSchema = Type.Object(
  {
    FirewallRuleGroupAssociation: Type.Optional(
      Type.Intersect([
        FirewallRuleGroupAssociationSchema,
        Type.Any({ description: 'The firewall rule group association that you just removed. ' }),
      ]),
    ),
  },
  { ref: 'DisassociateFirewallRuleGroupResponse' },
)

export type DisassociateFirewallRuleGroupResponse = Static<
  typeof DisassociateFirewallRuleGroupResponseSchema
>

export const DisassociateFirewallRuleGroupRequestSchema = Type.Object(
  {
    FirewallRuleGroupAssociationId: Type.Intersect([
      ResourceIdSchema,
      Type.Any({ description: 'The identifier of the <a>FirewallRuleGroupAssociation</a>. ' }),
    ]),
  },
  { ref: 'DisassociateFirewallRuleGroupRequest' },
)

export type DisassociateFirewallRuleGroupRequest = Static<
  typeof DisassociateFirewallRuleGroupRequestSchema
>

export const DisassociateResolverEndpointIpAddressResponseSchema = Type.Object(
  {
    ResolverEndpoint: Type.Optional(
      Type.Intersect([
        ResolverEndpointSchema,
        Type.Any({
          description:
            'The response to an <code>DisassociateResolverEndpointIpAddress</code> request.',
        }),
      ]),
    ),
  },
  { ref: 'DisassociateResolverEndpointIpAddressResponse' },
)

export type DisassociateResolverEndpointIpAddressResponse = Static<
  typeof DisassociateResolverEndpointIpAddressResponseSchema
>

export const DisassociateResolverEndpointIpAddressRequestSchema = Type.Object(
  {
    ResolverEndpointId: Type.Intersect([
      ResourceIdSchema,
      Type.Any({
        description:
          'The ID of the Resolver endpoint that you want to disassociate an IP address from.',
      }),
    ]),
    IpAddress: Type.Intersect([
      IpAddressUpdateSchema,
      Type.Any({
        description: 'The IPv4 address that you want to remove from a Resolver endpoint.',
      }),
    ]),
  },
  { ref: 'DisassociateResolverEndpointIpAddressRequest' },
)

export type DisassociateResolverEndpointIpAddressRequest = Static<
  typeof DisassociateResolverEndpointIpAddressRequestSchema
>

export const DisassociateResolverQueryLogConfigResponseSchema = Type.Object(
  {
    ResolverQueryLogConfigAssociation: Type.Optional(
      Type.Intersect([
        ResolverQueryLogConfigAssociationSchema,
        Type.Any({
          description:
            'A complex type that contains settings for the association that you deleted between an Amazon VPC and a query logging configuration.',
        }),
      ]),
    ),
  },
  { ref: 'DisassociateResolverQueryLogConfigResponse' },
)

export type DisassociateResolverQueryLogConfigResponse = Static<
  typeof DisassociateResolverQueryLogConfigResponseSchema
>

export const DisassociateResolverQueryLogConfigRequestSchema = Type.Object(
  {
    ResolverQueryLogConfigId: Type.Intersect([
      ResourceIdSchema,
      Type.Any({
        description:
          'The ID of the query logging configuration that you want to disassociate a specified VPC from.',
      }),
    ]),
    ResourceId: Type.Intersect([
      ResourceIdSchema,
      Type.Any({
        description:
          'The ID of the Amazon VPC that you want to disassociate from a specified query logging configuration.',
      }),
    ]),
  },
  { ref: 'DisassociateResolverQueryLogConfigRequest' },
)

export type DisassociateResolverQueryLogConfigRequest = Static<
  typeof DisassociateResolverQueryLogConfigRequestSchema
>

export const DisassociateResolverRuleResponseSchema = Type.Object(
  {
    ResolverRuleAssociation: Type.Optional(
      Type.Intersect([
        ResolverRuleAssociationSchema,
        Type.Any({
          description:
            'Information about the <code>DisassociateResolverRule</code> request, including the status of the request.',
        }),
      ]),
    ),
  },
  { ref: 'DisassociateResolverRuleResponse' },
)

export type DisassociateResolverRuleResponse = Static<typeof DisassociateResolverRuleResponseSchema>

export const DisassociateResolverRuleRequestSchema = Type.Object(
  {
    VPCId: Type.Intersect([
      ResourceIdSchema,
      Type.Any({
        description: 'The ID of the VPC that you want to disassociate the Resolver rule from.',
      }),
    ]),
    ResolverRuleId: Type.Intersect([
      ResourceIdSchema,
      Type.Any({
        description:
          'The ID of the Resolver rule that you want to disassociate from the specified VPC.',
      }),
    ]),
  },
  { ref: 'DisassociateResolverRuleRequest' },
)

export type DisassociateResolverRuleRequest = Static<typeof DisassociateResolverRuleRequestSchema>

export const FirewallFailOpenStatusSchema = Type.Union(
  [Type.Literal('ENABLED'), Type.Literal('DISABLED'), Type.Literal('USE_LOCAL_RESOURCE_SETTING')],
  { ref: 'FirewallFailOpenStatus' },
)

export type FirewallFailOpenStatus = Static<typeof FirewallFailOpenStatusSchema>

export const FirewallConfigSchema = Type.Object(
  {
    Id: Type.Optional(
      Type.Intersect([
        ResourceIdSchema,
        Type.Any({ description: 'The ID of the firewall configuration.' }),
      ]),
    ),
    ResourceId: Type.Optional(
      Type.Intersect([
        ResourceIdSchema,
        Type.Any({ description: 'The ID of the VPC that this firewall configuration applies to.' }),
      ]),
    ),
    OwnerId: Type.Optional(
      Type.Intersect([
        AccountIdSchema,
        Type.Any({
          description:
            'The Amazon Web Services account ID of the owner of the VPC that this firewall configuration applies to.',
        }),
      ]),
    ),
    FirewallFailOpen: Type.Optional(
      Type.Intersect([
        FirewallFailOpenStatusSchema,
        Type.Any({
          description:
            '<p>Determines how DNS Firewall operates during failures, for example when all traffic that is sent to DNS Firewall fails to receive a reply. </p> <ul> <li> <p>By default, fail open is disabled, which means the failure mode is closed. This approach favors security over availability. DNS Firewall returns a failure error when it is unable to properly evaluate a query. </p> </li> <li> <p>If you enable this option, the failure mode is open. This approach favors availability over security. DNS Firewall allows queries to proceed if it is unable to properly evaluate them. </p> </li> </ul> <p>This behavior is only enforced for VPCs that have at least one DNS Firewall rule group association. </p>',
        }),
      ]),
    ),
  },
  {
    ref: 'FirewallConfig',
    description:
      'Configuration of the firewall behavior provided by DNS Firewall for a single VPC from Amazon Virtual Private Cloud (Amazon VPC). ',
  },
)

export type FirewallConfig = Static<typeof FirewallConfigSchema>

export const GetFirewallConfigResponseSchema = Type.Object(
  {
    FirewallConfig: Type.Optional(
      Type.Intersect([
        FirewallConfigSchema,
        Type.Any({
          description:
            'Configuration of the firewall behavior provided by DNS Firewall for a single VPC from AmazonVPC. ',
        }),
      ]),
    ),
  },
  { ref: 'GetFirewallConfigResponse' },
)

export type GetFirewallConfigResponse = Static<typeof GetFirewallConfigResponseSchema>

export const GetFirewallConfigRequestSchema = Type.Object(
  {
    ResourceId: Type.Intersect([
      ResourceIdSchema,
      Type.Any({ description: 'The ID of the VPC from Amazon VPC that the configuration is for.' }),
    ]),
  },
  { ref: 'GetFirewallConfigRequest' },
)

export type GetFirewallConfigRequest = Static<typeof GetFirewallConfigRequestSchema>

export const GetFirewallDomainListResponseSchema = Type.Object(
  {
    FirewallDomainList: Type.Optional(
      Type.Intersect([
        FirewallDomainListSchema,
        Type.Any({ description: 'The domain list that you requested. ' }),
      ]),
    ),
  },
  { ref: 'GetFirewallDomainListResponse' },
)

export type GetFirewallDomainListResponse = Static<typeof GetFirewallDomainListResponseSchema>

export const GetFirewallDomainListRequestSchema = Type.Object(
  {
    FirewallDomainListId: Type.Intersect([
      ResourceIdSchema,
      Type.Any({ description: 'The ID of the domain list. ' }),
    ]),
  },
  { ref: 'GetFirewallDomainListRequest' },
)

export type GetFirewallDomainListRequest = Static<typeof GetFirewallDomainListRequestSchema>

export const GetFirewallRuleGroupResponseSchema = Type.Object(
  {
    FirewallRuleGroup: Type.Optional(
      Type.Intersect([
        FirewallRuleGroupSchema,
        Type.Any({ description: 'A collection of rules used to filter DNS network traffic. ' }),
      ]),
    ),
  },
  { ref: 'GetFirewallRuleGroupResponse' },
)

export type GetFirewallRuleGroupResponse = Static<typeof GetFirewallRuleGroupResponseSchema>

export const GetFirewallRuleGroupRequestSchema = Type.Object(
  {
    FirewallRuleGroupId: Type.Intersect([
      ResourceIdSchema,
      Type.Any({ description: 'The unique identifier of the firewall rule group. ' }),
    ]),
  },
  { ref: 'GetFirewallRuleGroupRequest' },
)

export type GetFirewallRuleGroupRequest = Static<typeof GetFirewallRuleGroupRequestSchema>

export const GetFirewallRuleGroupAssociationResponseSchema = Type.Object(
  {
    FirewallRuleGroupAssociation: Type.Optional(
      Type.Intersect([
        FirewallRuleGroupAssociationSchema,
        Type.Any({ description: 'The association that you requested. ' }),
      ]),
    ),
  },
  { ref: 'GetFirewallRuleGroupAssociationResponse' },
)

export type GetFirewallRuleGroupAssociationResponse = Static<
  typeof GetFirewallRuleGroupAssociationResponseSchema
>

export const GetFirewallRuleGroupAssociationRequestSchema = Type.Object(
  {
    FirewallRuleGroupAssociationId: Type.Intersect([
      ResourceIdSchema,
      Type.Any({ description: 'The identifier of the <a>FirewallRuleGroupAssociation</a>. ' }),
    ]),
  },
  { ref: 'GetFirewallRuleGroupAssociationRequest' },
)

export type GetFirewallRuleGroupAssociationRequest = Static<
  typeof GetFirewallRuleGroupAssociationRequestSchema
>

export const FirewallRuleGroupPolicySchema = Type.String({
  ref: 'FirewallRuleGroupPolicy',
  maxLength: 30000,
})

export type FirewallRuleGroupPolicy = Static<typeof FirewallRuleGroupPolicySchema>

export const GetFirewallRuleGroupPolicyResponseSchema = Type.Object(
  {
    FirewallRuleGroupPolicy: Type.Optional(
      Type.Intersect([
        FirewallRuleGroupPolicySchema,
        Type.Any({
          description:
            'The Identity and Access Management (Amazon Web Services IAM) policy for sharing the specified rule group. You can use the policy to share the rule group using Resource Access Manager (RAM). ',
        }),
      ]),
    ),
  },
  { ref: 'GetFirewallRuleGroupPolicyResponse' },
)

export type GetFirewallRuleGroupPolicyResponse = Static<
  typeof GetFirewallRuleGroupPolicyResponseSchema
>

export const GetFirewallRuleGroupPolicyRequestSchema = Type.Object(
  {
    Arn: Type.Intersect([
      ArnSchema,
      Type.Any({ description: 'The ARN (Amazon Resource Name) for the rule group.' }),
    ]),
  },
  { ref: 'GetFirewallRuleGroupPolicyRequest' },
)

export type GetFirewallRuleGroupPolicyRequest = Static<
  typeof GetFirewallRuleGroupPolicyRequestSchema
>

export const ResolverAutodefinedReverseStatusSchema = Type.Union(
  [
    Type.Literal('ENABLING'),
    Type.Literal('ENABLED'),
    Type.Literal('DISABLING'),
    Type.Literal('DISABLED'),
    Type.Literal('UPDATING_TO_USE_LOCAL_RESOURCE_SETTING'),
    Type.Literal('USE_LOCAL_RESOURCE_SETTING'),
  ],
  { ref: 'ResolverAutodefinedReverseStatus' },
)

export type ResolverAutodefinedReverseStatus = Static<typeof ResolverAutodefinedReverseStatusSchema>

export const ResolverConfigSchema = Type.Object(
  {
    Id: Type.Optional(
      Type.Intersect([
        ResourceIdSchema,
        Type.Any({ description: 'ID for the Resolver configuration.' }),
      ]),
    ),
    ResourceId: Type.Optional(
      Type.Intersect([
        ResourceIdSchema,
        Type.Any({
          description:
            "The ID of the Amazon Virtual Private Cloud VPC that you're configuring Resolver for.",
        }),
      ]),
    ),
    OwnerId: Type.Optional(
      Type.Intersect([
        AccountIdSchema,
        Type.Any({ description: 'The owner account ID of the Amazon Virtual Private Cloud VPC.' }),
      ]),
    ),
    AutodefinedReverse: Type.Optional(
      Type.Intersect([
        ResolverAutodefinedReverseStatusSchema,
        Type.Any({
          description:
            '<p> The status of whether or not the Resolver will create autodefined rules for reverse DNS lookups. This is enabled by default. The status can be one of following:</p> <ul> <li> <p> <b>ENABLING:</b> Autodefined rules for reverse DNS lookups are being enabled but are not complete.</p> </li> <li> <p> <b>ENABLED:</b> Autodefined rules for reverse DNS lookups are enabled.</p> </li> <li> <p> <b>DISABLING:</b> Autodefined rules for reverse DNS lookups are being disabled but are not complete.</p> </li> <li> <p> <b>DISABLED:</b> Autodefined rules for reverse DNS lookups are disabled.</p> </li> </ul>',
        }),
      ]),
    ),
  },
  {
    ref: 'ResolverConfig',
    description:
      'A complex type that contains information about a Resolver configuration for a VPC.',
  },
)

export type ResolverConfig = Static<typeof ResolverConfigSchema>

export const GetResolverConfigResponseSchema = Type.Object(
  {
    ResolverConfig: Type.Optional(
      Type.Intersect([
        ResolverConfigSchema,
        Type.Any({
          description:
            'Information about the behavior configuration of Route 53 Resolver behavior for the VPC you specified in the <code>GetResolverConfig</code> request.',
        }),
      ]),
    ),
  },
  { ref: 'GetResolverConfigResponse' },
)

export type GetResolverConfigResponse = Static<typeof GetResolverConfigResponseSchema>

export const GetResolverConfigRequestSchema = Type.Object(
  {
    ResourceId: Type.Intersect([
      ResourceIdSchema,
      Type.Any({
        description: 'Resource ID of the Amazon VPC that you want to get information about.',
      }),
    ]),
  },
  { ref: 'GetResolverConfigRequest' },
)

export type GetResolverConfigRequest = Static<typeof GetResolverConfigRequestSchema>

export const ResolverDNSSECValidationStatusSchema = Type.Union(
  [
    Type.Literal('ENABLING'),
    Type.Literal('ENABLED'),
    Type.Literal('DISABLING'),
    Type.Literal('DISABLED'),
    Type.Literal('UPDATING_TO_USE_LOCAL_RESOURCE_SETTING'),
    Type.Literal('USE_LOCAL_RESOURCE_SETTING'),
  ],
  { ref: 'ResolverDNSSECValidationStatus' },
)

export type ResolverDNSSECValidationStatus = Static<typeof ResolverDNSSECValidationStatusSchema>

export const ResolverDnssecConfigSchema = Type.Object(
  {
    Id: Type.Optional(
      Type.Intersect([
        ResourceIdSchema,
        Type.Any({ description: 'The ID for a configuration for DNSSEC validation.' }),
      ]),
    ),
    OwnerId: Type.Optional(
      Type.Intersect([
        AccountIdSchema,
        Type.Any({
          description:
            'The owner account ID of the virtual private cloud (VPC) for a configuration for DNSSEC validation.',
        }),
      ]),
    ),
    ResourceId: Type.Optional(
      Type.Intersect([
        ResourceIdSchema,
        Type.Any({
          description:
            "The ID of the virtual private cloud (VPC) that you're configuring the DNSSEC validation status for.",
        }),
      ]),
    ),
    ValidationStatus: Type.Optional(
      Type.Intersect([
        ResolverDNSSECValidationStatusSchema,
        Type.Any({
          description:
            '<p>The validation status for a DNSSEC configuration. The status can be one of the following:</p> <ul> <li> <p> <b>ENABLING:</b> DNSSEC validation is being enabled but is not complete.</p> </li> <li> <p> <b>ENABLED:</b> DNSSEC validation is enabled.</p> </li> <li> <p> <b>DISABLING:</b> DNSSEC validation is being disabled but is not complete.</p> </li> <li> <p> <b>DISABLED</b> DNSSEC validation is disabled.</p> </li> </ul>',
        }),
      ]),
    ),
  },
  {
    ref: 'ResolverDnssecConfig',
    description:
      'A complex type that contains information about a configuration for DNSSEC validation.',
  },
)

export type ResolverDnssecConfig = Static<typeof ResolverDnssecConfigSchema>

export const GetResolverDnssecConfigResponseSchema = Type.Object(
  {
    ResolverDNSSECConfig: Type.Optional(
      Type.Intersect([
        ResolverDnssecConfigSchema,
        Type.Any({ description: 'The information about a configuration for DNSSEC validation.' }),
      ]),
    ),
  },
  { ref: 'GetResolverDnssecConfigResponse' },
)

export type GetResolverDnssecConfigResponse = Static<typeof GetResolverDnssecConfigResponseSchema>

export const GetResolverDnssecConfigRequestSchema = Type.Object(
  {
    ResourceId: Type.Intersect([
      ResourceIdSchema,
      Type.Any({
        description: 'The ID of the virtual private cloud (VPC) for the DNSSEC validation status.',
      }),
    ]),
  },
  { ref: 'GetResolverDnssecConfigRequest' },
)

export type GetResolverDnssecConfigRequest = Static<typeof GetResolverDnssecConfigRequestSchema>

export const GetResolverEndpointResponseSchema = Type.Object(
  {
    ResolverEndpoint: Type.Optional(
      Type.Intersect([
        ResolverEndpointSchema,
        Type.Any({
          description:
            'Information about the Resolver endpoint that you specified in a <code>GetResolverEndpoint</code> request.',
        }),
      ]),
    ),
  },
  { ref: 'GetResolverEndpointResponse' },
)

export type GetResolverEndpointResponse = Static<typeof GetResolverEndpointResponseSchema>

export const GetResolverEndpointRequestSchema = Type.Object(
  {
    ResolverEndpointId: Type.Intersect([
      ResourceIdSchema,
      Type.Any({
        description: 'The ID of the Resolver endpoint that you want to get information about.',
      }),
    ]),
  },
  { ref: 'GetResolverEndpointRequest' },
)

export type GetResolverEndpointRequest = Static<typeof GetResolverEndpointRequestSchema>

export const GetResolverQueryLogConfigResponseSchema = Type.Object(
  {
    ResolverQueryLogConfig: Type.Optional(
      Type.Intersect([
        ResolverQueryLogConfigSchema,
        Type.Any({
          description:
            'Information about the Resolver query logging configuration that you specified in a <code>GetQueryLogConfig</code> request.',
        }),
      ]),
    ),
  },
  { ref: 'GetResolverQueryLogConfigResponse' },
)

export type GetResolverQueryLogConfigResponse = Static<
  typeof GetResolverQueryLogConfigResponseSchema
>

export const GetResolverQueryLogConfigRequestSchema = Type.Object(
  {
    ResolverQueryLogConfigId: Type.Intersect([
      ResourceIdSchema,
      Type.Any({
        description:
          'The ID of the Resolver query logging configuration that you want to get information about.',
      }),
    ]),
  },
  { ref: 'GetResolverQueryLogConfigRequest' },
)

export type GetResolverQueryLogConfigRequest = Static<typeof GetResolverQueryLogConfigRequestSchema>

export const GetResolverQueryLogConfigAssociationResponseSchema = Type.Object(
  {
    ResolverQueryLogConfigAssociation: Type.Optional(
      Type.Intersect([
        ResolverQueryLogConfigAssociationSchema,
        Type.Any({
          description:
            'Information about the Resolver query logging configuration association that you specified in a <code>GetQueryLogConfigAssociation</code> request.',
        }),
      ]),
    ),
  },
  { ref: 'GetResolverQueryLogConfigAssociationResponse' },
)

export type GetResolverQueryLogConfigAssociationResponse = Static<
  typeof GetResolverQueryLogConfigAssociationResponseSchema
>

export const GetResolverQueryLogConfigAssociationRequestSchema = Type.Object(
  {
    ResolverQueryLogConfigAssociationId: Type.Intersect([
      ResourceIdSchema,
      Type.Any({
        description:
          'The ID of the Resolver query logging configuration association that you want to get information about.',
      }),
    ]),
  },
  { ref: 'GetResolverQueryLogConfigAssociationRequest' },
)

export type GetResolverQueryLogConfigAssociationRequest = Static<
  typeof GetResolverQueryLogConfigAssociationRequestSchema
>

export const ResolverQueryLogConfigPolicySchema = Type.String({
  ref: 'ResolverQueryLogConfigPolicy',
  maxLength: 30000,
})

export type ResolverQueryLogConfigPolicy = Static<typeof ResolverQueryLogConfigPolicySchema>

export const GetResolverQueryLogConfigPolicyResponseSchema = Type.Object(
  {
    ResolverQueryLogConfigPolicy: Type.Optional(
      Type.Intersect([
        ResolverQueryLogConfigPolicySchema,
        Type.Any({
          description:
            'Information about the query logging policy for the query logging configuration that you specified in a <code>GetResolverQueryLogConfigPolicy</code> request.',
        }),
      ]),
    ),
  },
  { ref: 'GetResolverQueryLogConfigPolicyResponse' },
)

export type GetResolverQueryLogConfigPolicyResponse = Static<
  typeof GetResolverQueryLogConfigPolicyResponseSchema
>

export const GetResolverQueryLogConfigPolicyRequestSchema = Type.Object(
  {
    Arn: Type.Intersect([
      ArnSchema,
      Type.Any({
        description:
          'The ARN of the query logging configuration that you want to get the query logging policy for.',
      }),
    ]),
  },
  { ref: 'GetResolverQueryLogConfigPolicyRequest' },
)

export type GetResolverQueryLogConfigPolicyRequest = Static<
  typeof GetResolverQueryLogConfigPolicyRequestSchema
>

export const UnknownResourceExceptionSchema = Type.Any({ ref: 'UnknownResourceException' })

export type UnknownResourceException = Static<typeof UnknownResourceExceptionSchema>

export const GetResolverRuleResponseSchema = Type.Object(
  {
    ResolverRule: Type.Optional(
      Type.Intersect([
        ResolverRuleSchema,
        Type.Any({
          description:
            'Information about the Resolver rule that you specified in a <code>GetResolverRule</code> request.',
        }),
      ]),
    ),
  },
  { ref: 'GetResolverRuleResponse' },
)

export type GetResolverRuleResponse = Static<typeof GetResolverRuleResponseSchema>

export const GetResolverRuleRequestSchema = Type.Object(
  {
    ResolverRuleId: Type.Intersect([
      ResourceIdSchema,
      Type.Any({
        description: 'The ID of the Resolver rule that you want to get information about.',
      }),
    ]),
  },
  { ref: 'GetResolverRuleRequest' },
)

export type GetResolverRuleRequest = Static<typeof GetResolverRuleRequestSchema>

export const GetResolverRuleAssociationResponseSchema = Type.Object(
  {
    ResolverRuleAssociation: Type.Optional(
      Type.Intersect([
        ResolverRuleAssociationSchema,
        Type.Any({
          description:
            'Information about the Resolver rule association that you specified in a <code>GetResolverRuleAssociation</code> request.',
        }),
      ]),
    ),
  },
  { ref: 'GetResolverRuleAssociationResponse' },
)

export type GetResolverRuleAssociationResponse = Static<
  typeof GetResolverRuleAssociationResponseSchema
>

export const GetResolverRuleAssociationRequestSchema = Type.Object(
  {
    ResolverRuleAssociationId: Type.Intersect([
      ResourceIdSchema,
      Type.Any({
        description:
          'The ID of the Resolver rule association that you want to get information about.',
      }),
    ]),
  },
  { ref: 'GetResolverRuleAssociationRequest' },
)

export type GetResolverRuleAssociationRequest = Static<
  typeof GetResolverRuleAssociationRequestSchema
>

export const ResolverRulePolicySchema = Type.String({ ref: 'ResolverRulePolicy', maxLength: 30000 })

export type ResolverRulePolicy = Static<typeof ResolverRulePolicySchema>

export const GetResolverRulePolicyResponseSchema = Type.Object(
  {
    ResolverRulePolicy: Type.Optional(
      Type.Intersect([
        ResolverRulePolicySchema,
        Type.Any({
          description:
            'The Resolver rule policy for the rule that you specified in a <code>GetResolverRulePolicy</code> request.',
        }),
      ]),
    ),
  },
  { ref: 'GetResolverRulePolicyResponse' },
)

export type GetResolverRulePolicyResponse = Static<typeof GetResolverRulePolicyResponseSchema>

export const GetResolverRulePolicyRequestSchema = Type.Object(
  {
    Arn: Type.Intersect([
      ArnSchema,
      Type.Any({
        description:
          'The ID of the Resolver rule that you want to get the Resolver rule policy for.',
      }),
    ]),
  },
  { ref: 'GetResolverRulePolicyRequest' },
)

export type GetResolverRulePolicyRequest = Static<typeof GetResolverRulePolicyRequestSchema>

export const ImportFirewallDomainsResponseSchema = Type.Object(
  {
    Id: Type.Optional(
      Type.Intersect([
        ResourceIdSchema,
        Type.Any({
          description: 'The Id of the firewall domain list that DNS Firewall just updated.',
        }),
      ]),
    ),
    Name: Type.Optional(
      Type.Intersect([NameSchema, Type.Any({ description: 'The name of the domain list. ' })]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        FirewallDomainListStatusSchema,
        Type.Any({ description: 'Status of the import request.' }),
      ]),
    ),
    StatusMessage: Type.Optional(
      Type.Intersect([
        StatusMessageSchema,
        Type.Any({
          description: 'Additional information about the status of the list, if available.',
        }),
      ]),
    ),
  },
  { ref: 'ImportFirewallDomainsResponse' },
)

export type ImportFirewallDomainsResponse = Static<typeof ImportFirewallDomainsResponseSchema>

export const FirewallDomainImportOperationSchema = Type.Literal('REPLACE', {
  ref: 'FirewallDomainImportOperation',
})

export type FirewallDomainImportOperation = Static<typeof FirewallDomainImportOperationSchema>

export const DomainListFileUrlSchema = Type.String({
  ref: 'DomainListFileUrl',
  minLength: 1,
  maxLength: 1024,
})

export type DomainListFileUrl = Static<typeof DomainListFileUrlSchema>

export const ImportFirewallDomainsRequestSchema = Type.Object(
  {
    FirewallDomainListId: Type.Intersect([
      ResourceIdSchema,
      Type.Any({
        description: 'The ID of the domain list that you want to modify with the import operation.',
      }),
    ]),
    Operation: Type.Intersect([
      FirewallDomainImportOperationSchema,
      Type.Any({
        description:
          'What you want DNS Firewall to do with the domains that are listed in the file. This must be set to <code>REPLACE</code>, which updates the domain list to exactly match the list in the file. ',
      }),
    ]),
    DomainFileUrl: Type.Intersect([
      DomainListFileUrlSchema,
      Type.Any({
        description:
          "<p>The fully qualified URL or URI of the file stored in Amazon Simple Storage Service (Amazon S3) that contains the list of domains to import.</p> <p>The file must be in an S3 bucket that's in the same Region as your DNS Firewall. The file must be a text file and must contain a single domain per line.</p>",
      }),
    ]),
  },
  { ref: 'ImportFirewallDomainsRequest' },
)

export type ImportFirewallDomainsRequest = Static<typeof ImportFirewallDomainsRequestSchema>

export const NextTokenSchema = Type.String({ ref: 'NextToken' })

export type NextToken = Static<typeof NextTokenSchema>

export const FirewallConfigListSchema = Type.Array(FirewallConfigSchema, {
  ref: 'FirewallConfigList',
})

export type FirewallConfigList = Static<typeof FirewallConfigListSchema>

export const ListFirewallConfigsResponseSchema = Type.Object(
  {
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'If objects are still available for retrieval, Resolver returns this token in the response. To retrieve the next batch of objects, provide this token in your next request.',
        }),
      ]),
    ),
    FirewallConfigs: Type.Optional(
      Type.Intersect([
        FirewallConfigListSchema,
        Type.Any({
          description:
            'The configurations for the firewall behavior provided by DNS Firewall for VPCs from Amazon Virtual Private Cloud (Amazon VPC). ',
        }),
      ]),
    ),
  },
  { ref: 'ListFirewallConfigsResponse' },
)

export type ListFirewallConfigsResponse = Static<typeof ListFirewallConfigsResponseSchema>

export const ListFirewallConfigsMaxResultSchema = Type.Integer({
  ref: 'ListFirewallConfigsMaxResult',
  minimum: 5,
  maximum: 10,
})

export type ListFirewallConfigsMaxResult = Static<typeof ListFirewallConfigsMaxResultSchema>

export const ListFirewallConfigsRequestSchema = Type.Object(
  {
    MaxResults: Type.Optional(
      Type.Intersect([
        ListFirewallConfigsMaxResultSchema,
        Type.Any({
          description:
            "<p>The maximum number of objects that you want Resolver to return for this request. If more objects are available, in the response, Resolver provides a <code>NextToken</code> value that you can use in a subsequent call to get the next batch of objects.</p> <p>If you don't specify a value for <code>MaxResults</code>, Resolver returns up to 100 objects. </p>",
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            '<p>For the first call to this list request, omit this value.</p> <p>When you request a list of objects, Resolver returns at most the number of objects specified in <code>MaxResults</code>. If more objects are available for retrieval, Resolver returns a <code>NextToken</code> value in the response. To retrieve the next batch of objects, use the token that was returned for the prior request in your next request.</p>',
        }),
      ]),
    ),
  },
  { ref: 'ListFirewallConfigsRequest' },
)

export type ListFirewallConfigsRequest = Static<typeof ListFirewallConfigsRequestSchema>

export const FirewallDomainListMetadataSchema = Type.Object(
  {
    Id: Type.Optional(
      Type.Intersect([ResourceIdSchema, Type.Any({ description: 'The ID of the domain list. ' })]),
    ),
    Arn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({
          description: 'The Amazon Resource Name (ARN) of the firewall domain list metadata.',
        }),
      ]),
    ),
    Name: Type.Optional(
      Type.Intersect([NameSchema, Type.Any({ description: 'The name of the domain list. ' })]),
    ),
    CreatorRequestId: Type.Optional(
      Type.Intersect([
        CreatorRequestIdSchema,
        Type.Any({
          description:
            'A unique string defined by you to identify the request. This allows you to retry failed requests without the risk of running the operation twice. This can be any unique string, for example, a timestamp. ',
        }),
      ]),
    ),
    ManagedOwnerName: Type.Optional(
      Type.Intersect([
        ServicePrincipleSchema,
        Type.Any({
          description:
            'The owner of the list, used only for lists that are not managed by you. For example, the managed domain list <code>AWSManagedDomainsMalwareDomainList</code> has the managed owner name <code>Route 53 Resolver DNS Firewall</code>.',
        }),
      ]),
    ),
  },
  {
    ref: 'FirewallDomainListMetadata',
    description:
      '<p>Minimal high-level information for a firewall domain list. The action <a>ListFirewallDomainLists</a> returns an array of these objects. </p> <p>To retrieve full information for a firewall domain list, call <a>GetFirewallDomainList</a> and <a>ListFirewallDomains</a>.</p>',
  },
)

export type FirewallDomainListMetadata = Static<typeof FirewallDomainListMetadataSchema>

export const FirewallDomainListMetadataListSchema = Type.Array(FirewallDomainListMetadataSchema, {
  ref: 'FirewallDomainListMetadataList',
})

export type FirewallDomainListMetadataList = Static<typeof FirewallDomainListMetadataListSchema>

export const ListFirewallDomainListsResponseSchema = Type.Object(
  {
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'If objects are still available for retrieval, Resolver returns this token in the response. To retrieve the next batch of objects, provide this token in your next request.',
        }),
      ]),
    ),
    FirewallDomainLists: Type.Optional(
      Type.Intersect([
        FirewallDomainListMetadataListSchema,
        Type.Any({
          description:
            "<p>A list of the domain lists that you have defined. </p> <p>This might be a partial list of the domain lists that you've defined. For information, see <code>MaxResults</code>. </p>",
        }),
      ]),
    ),
  },
  { ref: 'ListFirewallDomainListsResponse' },
)

export type ListFirewallDomainListsResponse = Static<typeof ListFirewallDomainListsResponseSchema>

export const MaxResultsSchema = Type.Integer({ ref: 'MaxResults', minimum: 1, maximum: 100 })

export type MaxResults = Static<typeof MaxResultsSchema>

export const ListFirewallDomainListsRequestSchema = Type.Object(
  {
    MaxResults: Type.Optional(
      Type.Intersect([
        MaxResultsSchema,
        Type.Any({
          description:
            "<p>The maximum number of objects that you want Resolver to return for this request. If more objects are available, in the response, Resolver provides a <code>NextToken</code> value that you can use in a subsequent call to get the next batch of objects.</p> <p>If you don't specify a value for <code>MaxResults</code>, Resolver returns up to 100 objects. </p>",
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            '<p>For the first call to this list request, omit this value.</p> <p>When you request a list of objects, Resolver returns at most the number of objects specified in <code>MaxResults</code>. If more objects are available for retrieval, Resolver returns a <code>NextToken</code> value in the response. To retrieve the next batch of objects, use the token that was returned for the prior request in your next request.</p>',
        }),
      ]),
    ),
  },
  { ref: 'ListFirewallDomainListsRequest' },
)

export type ListFirewallDomainListsRequest = Static<typeof ListFirewallDomainListsRequestSchema>

export const FirewallDomainNameSchema = Type.String({
  ref: 'FirewallDomainName',
  minLength: 1,
  maxLength: 255,
})

export type FirewallDomainName = Static<typeof FirewallDomainNameSchema>

export const FirewallDomainsSchema = Type.Array(FirewallDomainNameSchema, {
  ref: 'FirewallDomains',
})

export type FirewallDomains = Static<typeof FirewallDomainsSchema>

export const ListFirewallDomainsResponseSchema = Type.Object(
  {
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'If objects are still available for retrieval, Resolver returns this token in the response. To retrieve the next batch of objects, provide this token in your next request.',
        }),
      ]),
    ),
    Domains: Type.Optional(
      Type.Intersect([
        FirewallDomainsSchema,
        Type.Any({
          description:
            "<p>A list of the domains in the firewall domain list. </p> <p>This might be a partial list of the domains that you've defined in the domain list. For information, see <code>MaxResults</code>. </p>",
        }),
      ]),
    ),
  },
  { ref: 'ListFirewallDomainsResponse' },
)

export type ListFirewallDomainsResponse = Static<typeof ListFirewallDomainsResponseSchema>

export const ListDomainMaxResultsSchema = Type.Integer({
  ref: 'ListDomainMaxResults',
  minimum: 1,
  maximum: 5000,
})

export type ListDomainMaxResults = Static<typeof ListDomainMaxResultsSchema>

export const ListFirewallDomainsRequestSchema = Type.Object(
  {
    FirewallDomainListId: Type.Intersect([
      ResourceIdSchema,
      Type.Any({ description: 'The ID of the domain list whose domains you want to retrieve. ' }),
    ]),
    MaxResults: Type.Optional(
      Type.Intersect([
        ListDomainMaxResultsSchema,
        Type.Any({
          description:
            "<p>The maximum number of objects that you want Resolver to return for this request. If more objects are available, in the response, Resolver provides a <code>NextToken</code> value that you can use in a subsequent call to get the next batch of objects.</p> <p>If you don't specify a value for <code>MaxResults</code>, Resolver returns up to 100 objects. </p>",
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            '<p>For the first call to this list request, omit this value.</p> <p>When you request a list of objects, Resolver returns at most the number of objects specified in <code>MaxResults</code>. If more objects are available for retrieval, Resolver returns a <code>NextToken</code> value in the response. To retrieve the next batch of objects, use the token that was returned for the prior request in your next request.</p>',
        }),
      ]),
    ),
  },
  { ref: 'ListFirewallDomainsRequest' },
)

export type ListFirewallDomainsRequest = Static<typeof ListFirewallDomainsRequestSchema>

export const FirewallRuleGroupAssociationsSchema = Type.Array(FirewallRuleGroupAssociationSchema, {
  ref: 'FirewallRuleGroupAssociations',
})

export type FirewallRuleGroupAssociations = Static<typeof FirewallRuleGroupAssociationsSchema>

export const ListFirewallRuleGroupAssociationsResponseSchema = Type.Object(
  {
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'If objects are still available for retrieval, Resolver returns this token in the response. To retrieve the next batch of objects, provide this token in your next request.',
        }),
      ]),
    ),
    FirewallRuleGroupAssociations: Type.Optional(
      Type.Intersect([
        FirewallRuleGroupAssociationsSchema,
        Type.Any({
          description:
            '<p>A list of your firewall rule group associations.</p> <p>This might be a partial list of the associations that you have defined. For information, see <code>MaxResults</code>. </p>',
        }),
      ]),
    ),
  },
  { ref: 'ListFirewallRuleGroupAssociationsResponse' },
)

export type ListFirewallRuleGroupAssociationsResponse = Static<
  typeof ListFirewallRuleGroupAssociationsResponseSchema
>

export const ListFirewallRuleGroupAssociationsRequestSchema = Type.Object(
  {
    FirewallRuleGroupId: Type.Optional(
      Type.Intersect([
        ResourceIdSchema,
        Type.Any({
          description:
            'The unique identifier of the firewall rule group that you want to retrieve the associations for. Leave this blank to retrieve associations for any rule group. ',
        }),
      ]),
    ),
    VpcId: Type.Optional(
      Type.Intersect([
        ResourceIdSchema,
        Type.Any({
          description:
            'The unique identifier of the VPC that you want to retrieve the associations for. Leave this blank to retrieve associations for any VPC. ',
        }),
      ]),
    ),
    Priority: Type.Optional(
      Type.Intersect([
        PrioritySchema,
        Type.Any({
          description:
            'The setting that determines the processing order of the rule group among the rule groups that are associated with a single VPC. DNS Firewall filters VPC traffic starting from the rule group with the lowest numeric priority setting. ',
        }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        FirewallRuleGroupAssociationStatusSchema,
        Type.Any({
          description:
            "The association <code>Status</code> setting that you want DNS Firewall to filter on for the list. If you don't specify this, then DNS Firewall returns all associations, regardless of status.",
        }),
      ]),
    ),
    MaxResults: Type.Optional(
      Type.Intersect([
        MaxResultsSchema,
        Type.Any({
          description:
            "<p>The maximum number of objects that you want Resolver to return for this request. If more objects are available, in the response, Resolver provides a <code>NextToken</code> value that you can use in a subsequent call to get the next batch of objects.</p> <p>If you don't specify a value for <code>MaxResults</code>, Resolver returns up to 100 objects. </p>",
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            '<p>For the first call to this list request, omit this value.</p> <p>When you request a list of objects, Resolver returns at most the number of objects specified in <code>MaxResults</code>. If more objects are available for retrieval, Resolver returns a <code>NextToken</code> value in the response. To retrieve the next batch of objects, use the token that was returned for the prior request in your next request.</p>',
        }),
      ]),
    ),
  },
  { ref: 'ListFirewallRuleGroupAssociationsRequest' },
)

export type ListFirewallRuleGroupAssociationsRequest = Static<
  typeof ListFirewallRuleGroupAssociationsRequestSchema
>

export const FirewallRuleGroupMetadataSchema = Type.Object(
  {
    Id: Type.Optional(
      Type.Intersect([ResourceIdSchema, Type.Any({ description: 'The ID of the rule group. ' })]),
    ),
    Arn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({ description: 'The ARN (Amazon Resource Name) of the rule group.' }),
      ]),
    ),
    Name: Type.Optional(
      Type.Intersect([NameSchema, Type.Any({ description: 'The name of the rule group.' })]),
    ),
    OwnerId: Type.Optional(
      Type.Intersect([
        AccountIdSchema,
        Type.Any({
          description:
            'The Amazon Web Services account ID for the account that created the rule group. When a rule group is shared with your account, this is the account that has shared the rule group with you. ',
        }),
      ]),
    ),
    CreatorRequestId: Type.Optional(
      Type.Intersect([
        CreatorRequestIdSchema,
        Type.Any({
          description:
            'A unique string defined by you to identify the request. This allows you to retry failed requests without the risk of running the operation twice. This can be any unique string, for example, a timestamp. ',
        }),
      ]),
    ),
    ShareStatus: Type.Optional(
      Type.Intersect([
        ShareStatusSchema,
        Type.Any({
          description:
            'Whether the rule group is shared with other Amazon Web Services accounts, or was shared with the current account by another Amazon Web Services account. Sharing is configured through Resource Access Manager (RAM).',
        }),
      ]),
    ),
  },
  {
    ref: 'FirewallRuleGroupMetadata',
    description:
      '<p>Minimal high-level information for a firewall rule group. The action <a>ListFirewallRuleGroups</a> returns an array of these objects. </p> <p>To retrieve full information for a firewall rule group, call <a>GetFirewallRuleGroup</a> and <a>ListFirewallRules</a>.</p>',
  },
)

export type FirewallRuleGroupMetadata = Static<typeof FirewallRuleGroupMetadataSchema>

export const FirewallRuleGroupMetadataListSchema = Type.Array(FirewallRuleGroupMetadataSchema, {
  ref: 'FirewallRuleGroupMetadataList',
})

export type FirewallRuleGroupMetadataList = Static<typeof FirewallRuleGroupMetadataListSchema>

export const ListFirewallRuleGroupsResponseSchema = Type.Object(
  {
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'If objects are still available for retrieval, Resolver returns this token in the response. To retrieve the next batch of objects, provide this token in your next request.',
        }),
      ]),
    ),
    FirewallRuleGroups: Type.Optional(
      Type.Intersect([
        FirewallRuleGroupMetadataListSchema,
        Type.Any({
          description:
            '<p>A list of your firewall rule groups.</p> <p>This might be a partial list of the rule groups that you have defined. For information, see <code>MaxResults</code>. </p>',
        }),
      ]),
    ),
  },
  { ref: 'ListFirewallRuleGroupsResponse' },
)

export type ListFirewallRuleGroupsResponse = Static<typeof ListFirewallRuleGroupsResponseSchema>

export const ListFirewallRuleGroupsRequestSchema = Type.Object(
  {
    MaxResults: Type.Optional(
      Type.Intersect([
        MaxResultsSchema,
        Type.Any({
          description:
            "<p>The maximum number of objects that you want Resolver to return for this request. If more objects are available, in the response, Resolver provides a <code>NextToken</code> value that you can use in a subsequent call to get the next batch of objects.</p> <p>If you don't specify a value for <code>MaxResults</code>, Resolver returns up to 100 objects. </p>",
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            '<p>For the first call to this list request, omit this value.</p> <p>When you request a list of objects, Resolver returns at most the number of objects specified in <code>MaxResults</code>. If more objects are available for retrieval, Resolver returns a <code>NextToken</code> value in the response. To retrieve the next batch of objects, use the token that was returned for the prior request in your next request.</p>',
        }),
      ]),
    ),
  },
  { ref: 'ListFirewallRuleGroupsRequest' },
)

export type ListFirewallRuleGroupsRequest = Static<typeof ListFirewallRuleGroupsRequestSchema>

export const FirewallRulesSchema = Type.Array(FirewallRuleSchema, { ref: 'FirewallRules' })

export type FirewallRules = Static<typeof FirewallRulesSchema>

export const ListFirewallRulesResponseSchema = Type.Object(
  {
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'If objects are still available for retrieval, Resolver returns this token in the response. To retrieve the next batch of objects, provide this token in your next request.',
        }),
      ]),
    ),
    FirewallRules: Type.Optional(
      Type.Intersect([
        FirewallRulesSchema,
        Type.Any({
          description:
            "<p>A list of the rules that you have defined. </p> <p>This might be a partial list of the firewall rules that you've defined. For information, see <code>MaxResults</code>. </p>",
        }),
      ]),
    ),
  },
  { ref: 'ListFirewallRulesResponse' },
)

export type ListFirewallRulesResponse = Static<typeof ListFirewallRulesResponseSchema>

export const ListFirewallRulesRequestSchema = Type.Object(
  {
    FirewallRuleGroupId: Type.Intersect([
      ResourceIdSchema,
      Type.Any({
        description:
          'The unique identifier of the firewall rule group that you want to retrieve the rules for. ',
      }),
    ]),
    Priority: Type.Optional(
      Type.Intersect([
        PrioritySchema,
        Type.Any({
          description:
            '<p>Optional additional filter for the rules to retrieve.</p> <p>The setting that determines the processing order of the rules in a rule group. DNS Firewall processes the rules in a rule group by order of priority, starting from the lowest setting.</p>',
        }),
      ]),
    ),
    Action: Type.Optional(
      Type.Intersect([
        ActionSchema,
        Type.Any({
          description:
            "<p>Optional additional filter for the rules to retrieve.</p> <p>The action that DNS Firewall should take on a DNS query when it matches one of the domains in the rule's domain list:</p> <ul> <li> <p> <code>ALLOW</code> - Permit the request to go through.</p> </li> <li> <p> <code>ALERT</code> - Permit the request to go through but send an alert to the logs.</p> </li> <li> <p> <code>BLOCK</code> - Disallow the request. If this is specified, additional handling details are provided in the rule's <code>BlockResponse</code> setting. </p> </li> </ul>",
        }),
      ]),
    ),
    MaxResults: Type.Optional(
      Type.Intersect([
        MaxResultsSchema,
        Type.Any({
          description:
            "<p>The maximum number of objects that you want Resolver to return for this request. If more objects are available, in the response, Resolver provides a <code>NextToken</code> value that you can use in a subsequent call to get the next batch of objects.</p> <p>If you don't specify a value for <code>MaxResults</code>, Resolver returns up to 100 objects. </p>",
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            '<p>For the first call to this list request, omit this value.</p> <p>When you request a list of objects, Resolver returns at most the number of objects specified in <code>MaxResults</code>. If more objects are available for retrieval, Resolver returns a <code>NextToken</code> value in the response. To retrieve the next batch of objects, use the token that was returned for the prior request in your next request.</p>',
        }),
      ]),
    ),
  },
  { ref: 'ListFirewallRulesRequest' },
)

export type ListFirewallRulesRequest = Static<typeof ListFirewallRulesRequestSchema>

export const ResolverConfigListSchema = Type.Array(ResolverConfigSchema, {
  ref: 'ResolverConfigList',
})

export type ResolverConfigList = Static<typeof ResolverConfigListSchema>

export const ListResolverConfigsResponseSchema = Type.Object(
  {
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            "<p>If a response includes the last of the Resolver configurations that are associated with the current Amazon Web Services account, <code>NextToken</code> doesn't appear in the response.</p> <p>If a response doesn't include the last of the configurations, you can get more configurations by submitting another <code>ListResolverConfigs</code> request. Get the value of <code>NextToken</code> that Amazon Route 53 returned in the previous response and include it in <code>NextToken</code> in the next request.</p>",
        }),
      ]),
    ),
    ResolverConfigs: Type.Optional(
      Type.Intersect([
        ResolverConfigListSchema,
        Type.Any({
          description:
            'An array that contains one <code>ResolverConfigs</code> element for each Resolver configuration that is associated with the current Amazon Web Services account.',
        }),
      ]),
    ),
  },
  { ref: 'ListResolverConfigsResponse' },
)

export type ListResolverConfigsResponse = Static<typeof ListResolverConfigsResponseSchema>

export const ListResolverConfigsMaxResultSchema = Type.Integer({
  ref: 'ListResolverConfigsMaxResult',
  minimum: 5,
  maximum: 100,
})

export type ListResolverConfigsMaxResult = Static<typeof ListResolverConfigsMaxResultSchema>

export const ListResolverConfigsRequestSchema = Type.Object(
  {
    MaxResults: Type.Optional(
      Type.Intersect([
        ListResolverConfigsMaxResultSchema,
        Type.Any({
          description:
            "The maximum number of Resolver configurations that you want to return in the response to a <code>ListResolverConfigs</code> request. If you don't specify a value for <code>MaxResults</code>, up to 100 Resolver configurations are returned.",
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            '<p>(Optional) If the current Amazon Web Services account has more than <code>MaxResults</code> Resolver configurations, use <code>NextToken</code> to get the second and subsequent pages of results.</p> <p>For the first <code>ListResolverConfigs</code> request, omit this value.</p> <p>For the second and subsequent requests, get the value of <code>NextToken</code> from the previous response and specify that value for <code>NextToken</code> in the request.</p>',
        }),
      ]),
    ),
  },
  { ref: 'ListResolverConfigsRequest' },
)

export type ListResolverConfigsRequest = Static<typeof ListResolverConfigsRequestSchema>

export const InvalidNextTokenExceptionSchema = Type.Any({ ref: 'InvalidNextTokenException' })

export type InvalidNextTokenException = Static<typeof InvalidNextTokenExceptionSchema>

export const ResolverDnssecConfigListSchema = Type.Array(ResolverDnssecConfigSchema, {
  ref: 'ResolverDnssecConfigList',
})

export type ResolverDnssecConfigList = Static<typeof ResolverDnssecConfigListSchema>

export const ListResolverDnssecConfigsResponseSchema = Type.Object(
  {
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            '<p>If a response includes the last of the DNSSEC configurations that are associated with the current Amazon Web Services account, <code>NextToken</code> doesn\'t appear in the response.</p> <p>If a response doesn\'t include the last of the configurations, you can get more configurations by submitting another <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_ListResolverDnssecConfigs.html">ListResolverDnssecConfigs</a> request. Get the value of <code>NextToken</code> that Amazon Route 53 returned in the previous response and include it in <code>NextToken</code> in the next request.</p>',
        }),
      ]),
    ),
    ResolverDnssecConfigs: Type.Optional(
      Type.Intersect([
        ResolverDnssecConfigListSchema,
        Type.Any({
          description:
            'An array that contains one <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_ResolverDnssecConfig.html">ResolverDnssecConfig</a> element for each configuration for DNSSEC validation that is associated with the current Amazon Web Services account.',
        }),
      ]),
    ),
  },
  { ref: 'ListResolverDnssecConfigsResponse' },
)

export type ListResolverDnssecConfigsResponse = Static<
  typeof ListResolverDnssecConfigsResponseSchema
>

export const FilterNameSchema = Type.String({ ref: 'FilterName', minLength: 1, maxLength: 64 })

export type FilterName = Static<typeof FilterNameSchema>

export const FilterValueSchema = Type.String({ ref: 'FilterValue', minLength: 1, maxLength: 600 })

export type FilterValue = Static<typeof FilterValueSchema>

export const FilterValuesSchema = Type.Array(FilterValueSchema, { ref: 'FilterValues' })

export type FilterValues = Static<typeof FilterValuesSchema>

export const FilterSchema = Type.Object(
  {
    Name: Type.Optional(
      Type.Intersect([
        FilterNameSchema,
        Type.Any({
          description:
            '<p>The name of the parameter that you want to use to filter objects.</p> <p>The valid values for <code>Name</code> depend on the action that you\'re including the filter in, <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_route53resolver_ListResolverEndpoints.html">ListResolverEndpoints</a>, <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_route53resolver_ListResolverRules.html">ListResolverRules</a>, <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_route53resolver_ListResolverRuleAssociations.html">ListResolverRuleAssociations</a>, <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_route53resolver_ListResolverQueryLogConfigs.html">ListResolverQueryLogConfigs</a>, or <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_route53resolver_ListResolverQueryLogConfigAssociations.html">ListResolverQueryLogConfigAssociations</a>.</p> <note> <p>In early versions of Resolver, values for <code>Name</code> were listed as uppercase, with underscore (_) delimiters. For example, <code>CreatorRequestId</code> was originally listed as <code>CREATOR_REQUEST_ID</code>. Uppercase values for <code>Name</code> are still supported.</p> </note> <p> <b>ListResolverEndpoints</b> </p> <p>Valid values for <code>Name</code> include the following:</p> <ul> <li> <p> <code>CreatorRequestId</code>: The value that you specified when you created the Resolver endpoint.</p> </li> <li> <p> <code>Direction</code>: Whether you want to return inbound or outbound Resolver endpoints. If you specify <code>DIRECTION</code> for <code>Name</code>, specify <code>INBOUND</code> or <code>OUTBOUND</code> for <code>Values</code>.</p> </li> <li> <p> <code>HostVPCId</code>: The ID of the VPC that inbound DNS queries pass through on the way from your network to your VPCs in a region, or the VPC that outbound queries pass through on the way from your VPCs to your network. In a <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_route53resolver_CreateResolverEndpoint.html">CreateResolverEndpoint</a> request, <code>SubnetId</code> indirectly identifies the VPC. In a <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_route53resolver_GetResolverEndpoint.html">GetResolverEndpoint</a> request, the VPC ID for a Resolver endpoint is returned in the <code>HostVPCId</code> element. </p> </li> <li> <p> <code>IpAddressCount</code>: The number of IP addresses that you have associated with the Resolver endpoint.</p> </li> <li> <p> <code>Name</code>: The name of the Resolver endpoint.</p> </li> <li> <p> <code>SecurityGroupIds</code>: The IDs of the VPC security groups that you specified when you created the Resolver endpoint.</p> </li> <li> <p> <code>Status</code>: The status of the Resolver endpoint. If you specify <code>Status</code> for <code>Name</code>, specify one of the following status codes for <code>Values</code>: <code>CREATING</code>, <code>OPERATIONAL</code>, <code>UPDATING</code>, <code>AUTO_RECOVERING</code>, <code>ACTION_NEEDED</code>, or <code>DELETING</code>. For more information, see <code>Status</code> in <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_route53resolver_ResolverEndpoint.html">ResolverEndpoint</a>.</p> </li> </ul> <p> <b>ListResolverRules</b> </p> <p>Valid values for <code>Name</code> include the following:</p> <ul> <li> <p> <code>CreatorRequestId</code>: The value that you specified when you created the Resolver rule.</p> </li> <li> <p> <code>DomainName</code>: The domain name for which Resolver is forwarding DNS queries to your network. In the value that you specify for <code>Values</code>, include a trailing dot (.) after the domain name. For example, if the domain name is example.com, specify the following value. Note the "." after <code>com</code>:</p> <p> <code>example.com.</code> </p> </li> <li> <p> <code>Name</code>: The name of the Resolver rule.</p> </li> <li> <p> <code>ResolverEndpointId</code>: The ID of the Resolver endpoint that the Resolver rule is associated with.</p> <note> <p>You can filter on the Resolver endpoint only for rules that have a value of <code>FORWARD</code> for <code>RuleType</code>.</p> </note> </li> <li> <p> <code>Status</code>: The status of the Resolver rule. If you specify <code>Status</code> for <code>Name</code>, specify one of the following status codes for <code>Values</code>: <code>COMPLETE</code>, <code>DELETING</code>, <code>UPDATING</code>, or <code>FAILED</code>.</p> </li> <li> <p> <code>Type</code>: The type of the Resolver rule. If you specify <code>TYPE</code> for <code>Name</code>, specify <code>FORWARD</code> or <code>SYSTEM</code> for <code>Values</code>.</p> </li> </ul> <p> <b>ListResolverRuleAssociations</b> </p> <p>Valid values for <code>Name</code> include the following:</p> <ul> <li> <p> <code>Name</code>: The name of the Resolver rule association.</p> </li> <li> <p> <code>ResolverRuleId</code>: The ID of the Resolver rule that is associated with one or more VPCs.</p> </li> <li> <p> <code>Status</code>: The status of the Resolver rule association. If you specify <code>Status</code> for <code>Name</code>, specify one of the following status codes for <code>Values</code>: <code>CREATING</code>, <code>COMPLETE</code>, <code>DELETING</code>, or <code>FAILED</code>.</p> </li> <li> <p> <code>VPCId</code>: The ID of the VPC that the Resolver rule is associated with.</p> </li> </ul> <p> <b>ListResolverQueryLogConfigs</b> </p> <p>Valid values for <code>Name</code> include the following:</p> <ul> <li> <p> <code>Arn</code>: The ARN for the query logging configuration.</p> </li> <li> <p> <code>AssociationCount</code>: The number of VPCs that are associated with the query logging configuration.</p> </li> <li> <p> <code>CreationTime</code>: The date and time that the query logging configuration was created, in Unix time format and Coordinated Universal Time (UTC). </p> </li> <li> <p> <code>CreatorRequestId</code>: A unique string that identifies the request that created the query logging configuration.</p> </li> <li> <p> <code>Destination</code>: The Amazon Web Services service that you want to forward query logs to. Valid values include the following:</p> <ul> <li> <p> <code>S3</code> </p> </li> <li> <p> <code>CloudWatchLogs</code> </p> </li> <li> <p> <code>KinesisFirehose</code> </p> </li> </ul> </li> <li> <p> <code>DestinationArn</code>: The ARN of the location that Resolver is sending query logs to. This value can be the ARN for an S3 bucket, a CloudWatch Logs log group, or a Kinesis Data Firehose delivery stream.</p> </li> <li> <p> <code>Id</code>: The ID of the query logging configuration</p> </li> <li> <p> <code>Name</code>: The name of the query logging configuration</p> </li> <li> <p> <code>OwnerId</code>: The Amazon Web Services account ID for the account that created the query logging configuration.</p> </li> <li> <p> <code>ShareStatus</code>: An indication of whether the query logging configuration is shared with other Amazon Web Services accounts, or was shared with the current account by another Amazon Web Services account. Valid values include: <code>NOT_SHARED</code>, <code>SHARED_WITH_ME</code>, or <code>SHARED_BY_ME</code>.</p> </li> <li> <p> <code>Status</code>: The status of the query logging configuration. If you specify <code>Status</code> for <code>Name</code>, specify the applicable status code for <code>Values</code>: <code>CREATING</code>, <code>CREATED</code>, <code>DELETING</code>, or <code>FAILED</code>. For more information, see <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_route53resolver_ResolverQueryLogConfig.html#Route53Resolver-Type-route53resolver_ResolverQueryLogConfig-Status">Status</a>. </p> </li> </ul> <p> <b>ListResolverQueryLogConfigAssociations</b> </p> <p>Valid values for <code>Name</code> include the following:</p> <ul> <li> <p> <code>CreationTime</code>: The date and time that the VPC was associated with the query logging configuration, in Unix time format and Coordinated Universal Time (UTC).</p> </li> <li> <p> <code>Error</code>: If the value of <code>Status</code> is <code>FAILED</code>, specify the cause: <code>DESTINATION_NOT_FOUND</code> or <code>ACCESS_DENIED</code>.</p> </li> <li> <p> <code>Id</code>: The ID of the query logging association.</p> </li> <li> <p> <code>ResolverQueryLogConfigId</code>: The ID of the query logging configuration that a VPC is associated with.</p> </li> <li> <p> <code>ResourceId</code>: The ID of the Amazon VPC that is associated with the query logging configuration.</p> </li> <li> <p> <code>Status</code>: The status of the query logging association. If you specify <code>Status</code> for <code>Name</code>, specify the applicable status code for <code>Values</code>: <code>CREATING</code>, <code>CREATED</code>, <code>DELETING</code>, or <code>FAILED</code>. For more information, see <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_route53resolver_ResolverQueryLogConfigAssociation.html#Route53Resolver-Type-route53resolver_ResolverQueryLogConfigAssociation-Status">Status</a>. </p> </li> </ul>',
        }),
      ]),
    ),
    Values: Type.Optional(
      Type.Intersect([
        FilterValuesSchema,
        Type.Any({
          description:
            "When you're using a <code>List</code> operation and you want the operation to return a subset of objects, such as Resolver endpoints or Resolver rules, the value of the parameter that you want to use to filter objects. For example, to list only inbound Resolver endpoints, specify <code>Direction</code> for <code>Name</code> and specify <code>INBOUND</code> for <code>Values</code>.",
        }),
      ]),
    ),
  },
  {
    ref: 'Filter',
    description:
      '<p>For Resolver list operations (<a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_route53resolver_ListResolverEndpoints.html">ListResolverEndpoints</a>, <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_route53resolver_ListResolverRules.html">ListResolverRules</a>, <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_route53resolver_ListResolverRuleAssociations.html">ListResolverRuleAssociations</a>, <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_route53resolver_ListResolverQueryLogConfigs.html">ListResolverQueryLogConfigs</a>, <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_route53resolver_ListResolverQueryLogConfigAssociations.html">ListResolverQueryLogConfigAssociations</a>), and <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_route53resolver_ListResolverDnssecConfigs.html">ListResolverDnssecConfigs</a>), an optional specification to return a subset of objects.</p> <p>To filter objects, such as Resolver endpoints or Resolver rules, you specify <code>Name</code> and <code>Values</code>. For example, to list only inbound Resolver endpoints, specify <code>Direction</code> for <code>Name</code> and specify <code>INBOUND</code> for <code>Values</code>. </p>',
  },
)

export type Filter = Static<typeof FilterSchema>

export const FiltersSchema = Type.Array(FilterSchema, { ref: 'Filters' })

export type Filters = Static<typeof FiltersSchema>

export const ListResolverDnssecConfigsRequestSchema = Type.Object(
  {
    MaxResults: Type.Optional(
      Type.Intersect([
        MaxResultsSchema,
        Type.Any({
          description:
            " <i>Optional</i>: An integer that specifies the maximum number of DNSSEC configuration results that you want Amazon Route 53 to return. If you don't specify a value for <code>MaxResults</code>, Route 53 returns up to 100 configuration per page.",
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            '<p>(Optional) If the current Amazon Web Services account has more than <code>MaxResults</code> DNSSEC configurations, use <code>NextToken</code> to get the second and subsequent pages of results.</p> <p>For the first <code>ListResolverDnssecConfigs</code> request, omit this value.</p> <p>For the second and subsequent requests, get the value of <code>NextToken</code> from the previous response and specify that value for <code>NextToken</code> in the request.</p>',
        }),
      ]),
    ),
    Filters: Type.Optional(
      Type.Intersect([
        FiltersSchema,
        Type.Any({ description: 'An optional specification to return a subset of objects.' }),
      ]),
    ),
  },
  { ref: 'ListResolverDnssecConfigsRequest' },
)

export type ListResolverDnssecConfigsRequest = Static<typeof ListResolverDnssecConfigsRequestSchema>

export const IpAddressStatusSchema = Type.Union(
  [
    Type.Literal('CREATING'),
    Type.Literal('FAILED_CREATION'),
    Type.Literal('ATTACHING'),
    Type.Literal('ATTACHED'),
    Type.Literal('REMAP_DETACHING'),
    Type.Literal('REMAP_ATTACHING'),
    Type.Literal('DETACHING'),
    Type.Literal('FAILED_RESOURCE_GONE'),
    Type.Literal('DELETING'),
    Type.Literal('DELETE_FAILED_FAS_EXPIRED'),
    Type.Literal('UPDATING'),
  ],
  { ref: 'IpAddressStatus' },
)

export type IpAddressStatus = Static<typeof IpAddressStatusSchema>

export const IpAddressResponseSchema = Type.Object(
  {
    IpId: Type.Optional(
      Type.Intersect([ResourceIdSchema, Type.Any({ description: 'The ID of one IP address.' })]),
    ),
    SubnetId: Type.Optional(
      Type.Intersect([SubnetIdSchema, Type.Any({ description: 'The ID of one subnet.' })]),
    ),
    Ip: Type.Optional(
      Type.Intersect([
        IpSchema,
        Type.Any({
          description: 'One IPv4 address that the Resolver endpoint uses for DNS queries.',
        }),
      ]),
    ),
    Ipv6: Type.Optional(
      Type.Intersect([
        Ipv6Schema,
        Type.Any({
          description: ' One IPv6 address that the Resolver endpoint uses for DNS queries. ',
        }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        IpAddressStatusSchema,
        Type.Any({ description: 'A status code that gives the current status of the request.' }),
      ]),
    ),
    StatusMessage: Type.Optional(
      Type.Intersect([
        StatusMessageSchema,
        Type.Any({
          description:
            'A message that provides additional information about the status of the request.',
        }),
      ]),
    ),
    CreationTime: Type.Optional(
      Type.Intersect([
        Rfc3339TimeStringSchema,
        Type.Any({
          description:
            'The date and time that the IP address was created, in Unix time format and Coordinated Universal Time (UTC).',
        }),
      ]),
    ),
    ModificationTime: Type.Optional(
      Type.Intersect([
        Rfc3339TimeStringSchema,
        Type.Any({
          description:
            'The date and time that the IP address was last modified, in Unix time format and Coordinated Universal Time (UTC).',
        }),
      ]),
    ),
  },
  {
    ref: 'IpAddressResponse',
    description:
      'In the response to a <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_route53resolver_GetResolverEndpoint.html">GetResolverEndpoint</a> request, information about the IP addresses that the Resolver endpoint uses for DNS queries.',
  },
)

export type IpAddressResponse = Static<typeof IpAddressResponseSchema>

export const IpAddressesResponseSchema = Type.Array(IpAddressResponseSchema, {
  ref: 'IpAddressesResponse',
})

export type IpAddressesResponse = Static<typeof IpAddressesResponseSchema>

export const ListResolverEndpointIpAddressesResponseSchema = Type.Object(
  {
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'If the specified endpoint has more than <code>MaxResults</code> IP addresses, you can submit another <code>ListResolverEndpointIpAddresses</code> request to get the next group of IP addresses. In the next request, specify the value of <code>NextToken</code> from the previous response. ',
        }),
      ]),
    ),
    MaxResults: Type.Optional(
      Type.Intersect([
        MaxResultsSchema,
        Type.Any({
          description: 'The value that you specified for <code>MaxResults</code> in the request.',
        }),
      ]),
    ),
    IpAddresses: Type.Optional(
      Type.Intersect([
        IpAddressesResponseSchema,
        Type.Any({
          description:
            'Information about the IP addresses in your VPC that DNS queries originate from (for outbound endpoints) or that you forward DNS queries to (for inbound endpoints).',
        }),
      ]),
    ),
  },
  { ref: 'ListResolverEndpointIpAddressesResponse' },
)

export type ListResolverEndpointIpAddressesResponse = Static<
  typeof ListResolverEndpointIpAddressesResponseSchema
>

export const ListResolverEndpointIpAddressesRequestSchema = Type.Object(
  {
    ResolverEndpointId: Type.Intersect([
      ResourceIdSchema,
      Type.Any({
        description: 'The ID of the Resolver endpoint that you want to get IP addresses for.',
      }),
    ]),
    MaxResults: Type.Optional(
      Type.Intersect([
        MaxResultsSchema,
        Type.Any({
          description:
            "The maximum number of IP addresses that you want to return in the response to a <code>ListResolverEndpointIpAddresses</code> request. If you don't specify a value for <code>MaxResults</code>, Resolver returns up to 100 IP addresses. ",
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            '<p>For the first <code>ListResolverEndpointIpAddresses</code> request, omit this value.</p> <p>If the specified Resolver endpoint has more than <code>MaxResults</code> IP addresses, you can submit another <code>ListResolverEndpointIpAddresses</code> request to get the next group of IP addresses. In the next request, specify the value of <code>NextToken</code> from the previous response. </p>',
        }),
      ]),
    ),
  },
  { ref: 'ListResolverEndpointIpAddressesRequest' },
)

export type ListResolverEndpointIpAddressesRequest = Static<
  typeof ListResolverEndpointIpAddressesRequestSchema
>

export const ResolverEndpointsSchema = Type.Array(ResolverEndpointSchema, {
  ref: 'ResolverEndpoints',
})

export type ResolverEndpoints = Static<typeof ResolverEndpointsSchema>

export const ListResolverEndpointsResponseSchema = Type.Object(
  {
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'If more than <code>MaxResults</code> IP addresses match the specified criteria, you can submit another <code>ListResolverEndpoint</code> request to get the next group of results. In the next request, specify the value of <code>NextToken</code> from the previous response. ',
        }),
      ]),
    ),
    MaxResults: Type.Optional(
      Type.Intersect([
        MaxResultsSchema,
        Type.Any({
          description: 'The value that you specified for <code>MaxResults</code> in the request.',
        }),
      ]),
    ),
    ResolverEndpoints: Type.Optional(
      Type.Intersect([
        ResolverEndpointsSchema,
        Type.Any({
          description:
            'The Resolver endpoints that were created by using the current Amazon Web Services account, and that match the specified filters, if any.',
        }),
      ]),
    ),
  },
  { ref: 'ListResolverEndpointsResponse' },
)

export type ListResolverEndpointsResponse = Static<typeof ListResolverEndpointsResponseSchema>

export const ListResolverEndpointsRequestSchema = Type.Object(
  {
    MaxResults: Type.Optional(
      Type.Intersect([
        MaxResultsSchema,
        Type.Any({
          description:
            "The maximum number of Resolver endpoints that you want to return in the response to a <code>ListResolverEndpoints</code> request. If you don't specify a value for <code>MaxResults</code>, Resolver returns up to 100 Resolver endpoints. ",
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            '<p>For the first <code>ListResolverEndpoints</code> request, omit this value.</p> <p>If you have more than <code>MaxResults</code> Resolver endpoints, you can submit another <code>ListResolverEndpoints</code> request to get the next group of Resolver endpoints. In the next request, specify the value of <code>NextToken</code> from the previous response. </p>',
        }),
      ]),
    ),
    Filters: Type.Optional(
      Type.Intersect([
        FiltersSchema,
        Type.Any({
          description:
            '<p>An optional specification to return a subset of Resolver endpoints, such as all inbound Resolver endpoints.</p> <note> <p>If you submit a second or subsequent <code>ListResolverEndpoints</code> request and specify the <code>NextToken</code> parameter, you must use the same values for <code>Filters</code>, if any, as in the previous request.</p> </note>',
        }),
      ]),
    ),
  },
  { ref: 'ListResolverEndpointsRequest' },
)

export type ListResolverEndpointsRequest = Static<typeof ListResolverEndpointsRequestSchema>

export const ResolverQueryLogConfigAssociationListSchema = Type.Array(
  ResolverQueryLogConfigAssociationSchema,
  { ref: 'ResolverQueryLogConfigAssociationList' },
)

export type ResolverQueryLogConfigAssociationList = Static<
  typeof ResolverQueryLogConfigAssociationListSchema
>

export const ListResolverQueryLogConfigAssociationsResponseSchema = Type.Object(
  {
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'If there are more than <code>MaxResults</code> query logging associations, you can submit another <code>ListResolverQueryLogConfigAssociations</code> request to get the next group of associations. In the next request, specify the value of <code>NextToken</code> from the previous response. ',
        }),
      ]),
    ),
    TotalCount: Type.Optional(
      Type.Intersect([
        CountSchema,
        Type.Any({
          description:
            'The total number of query logging associations that were created by the current account in the specified Region. This count can differ from the number of associations that are returned in a <code>ListResolverQueryLogConfigAssociations</code> response, depending on the values that you specify in the request.',
        }),
      ]),
    ),
    TotalFilteredCount: Type.Optional(
      Type.Intersect([
        CountSchema,
        Type.Any({
          description:
            'The total number of query logging associations that were created by the current account in the specified Region and that match the filters that were specified in the <code>ListResolverQueryLogConfigAssociations</code> request. For the total number of associations that were created by the current account in the specified Region, see <code>TotalCount</code>.',
        }),
      ]),
    ),
    ResolverQueryLogConfigAssociations: Type.Optional(
      Type.Intersect([
        ResolverQueryLogConfigAssociationListSchema,
        Type.Any({
          description:
            'A list that contains one <code>ResolverQueryLogConfigAssociations</code> element for each query logging association that matches the values that you specified for <code>Filter</code>.',
        }),
      ]),
    ),
  },
  { ref: 'ListResolverQueryLogConfigAssociationsResponse' },
)

export type ListResolverQueryLogConfigAssociationsResponse = Static<
  typeof ListResolverQueryLogConfigAssociationsResponseSchema
>

export const SortByKeySchema = Type.String({ ref: 'SortByKey', minLength: 1, maxLength: 64 })

export type SortByKey = Static<typeof SortByKeySchema>

export const SortOrderSchema = Type.Union([Type.Literal('ASCENDING'), Type.Literal('DESCENDING')], {
  ref: 'SortOrder',
})

export type SortOrder = Static<typeof SortOrderSchema>

export const ListResolverQueryLogConfigAssociationsRequestSchema = Type.Object(
  {
    MaxResults: Type.Optional(
      Type.Intersect([
        MaxResultsSchema,
        Type.Any({
          description:
            "The maximum number of query logging associations that you want to return in the response to a <code>ListResolverQueryLogConfigAssociations</code> request. If you don't specify a value for <code>MaxResults</code>, Resolver returns up to 100 query logging associations. ",
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            '<p>For the first <code>ListResolverQueryLogConfigAssociations</code> request, omit this value.</p> <p>If there are more than <code>MaxResults</code> query logging associations that match the values that you specify for <code>Filters</code>, you can submit another <code>ListResolverQueryLogConfigAssociations</code> request to get the next group of associations. In the next request, specify the value of <code>NextToken</code> from the previous response. </p>',
        }),
      ]),
    ),
    Filters: Type.Optional(
      Type.Intersect([
        FiltersSchema,
        Type.Any({
          description:
            '<p>An optional specification to return a subset of query logging associations.</p> <note> <p>If you submit a second or subsequent <code>ListResolverQueryLogConfigAssociations</code> request and specify the <code>NextToken</code> parameter, you must use the same values for <code>Filters</code>, if any, as in the previous request.</p> </note>',
        }),
      ]),
    ),
    SortBy: Type.Optional(
      Type.Intersect([
        SortByKeySchema,
        Type.Any({
          description:
            "<p>The element that you want Resolver to sort query logging associations by. </p> <note> <p>If you submit a second or subsequent <code>ListResolverQueryLogConfigAssociations</code> request and specify the <code>NextToken</code> parameter, you must use the same value for <code>SortBy</code>, if any, as in the previous request.</p> </note> <p>Valid values include the following elements:</p> <ul> <li> <p> <code>CreationTime</code>: The ID of the query logging association.</p> </li> <li> <p> <code>Error</code>: If the value of <code>Status</code> is <code>FAILED</code>, the value of <code>Error</code> indicates the cause: </p> <ul> <li> <p> <code>DESTINATION_NOT_FOUND</code>: The specified destination (for example, an Amazon S3 bucket) was deleted.</p> </li> <li> <p> <code>ACCESS_DENIED</code>: Permissions don't allow sending logs to the destination.</p> </li> </ul> <p>If <code>Status</code> is a value other than <code>FAILED</code>, <code>ERROR</code> is null.</p> </li> <li> <p> <code>Id</code>: The ID of the query logging association</p> </li> <li> <p> <code>ResolverQueryLogConfigId</code>: The ID of the query logging configuration</p> </li> <li> <p> <code>ResourceId</code>: The ID of the VPC that is associated with the query logging configuration</p> </li> <li> <p> <code>Status</code>: The current status of the configuration. Valid values include the following:</p> <ul> <li> <p> <code>CREATING</code>: Resolver is creating an association between an Amazon VPC and a query logging configuration.</p> </li> <li> <p> <code>CREATED</code>: The association between an Amazon VPC and a query logging configuration was successfully created. Resolver is logging queries that originate in the specified VPC.</p> </li> <li> <p> <code>DELETING</code>: Resolver is deleting this query logging association.</p> </li> <li> <p> <code>FAILED</code>: Resolver either couldn't create or couldn't delete the query logging association. Here are two common causes:</p> <ul> <li> <p>The specified destination (for example, an Amazon S3 bucket) was deleted.</p> </li> <li> <p>Permissions don't allow sending logs to the destination.</p> </li> </ul> </li> </ul> </li> </ul>",
        }),
      ]),
    ),
    SortOrder: Type.Optional(
      Type.Intersect([
        SortOrderSchema,
        Type.Any({
          description:
            '<p>If you specified a value for <code>SortBy</code>, the order that you want query logging associations to be listed in, <code>ASCENDING</code> or <code>DESCENDING</code>.</p> <note> <p>If you submit a second or subsequent <code>ListResolverQueryLogConfigAssociations</code> request and specify the <code>NextToken</code> parameter, you must use the same value for <code>SortOrder</code>, if any, as in the previous request.</p> </note>',
        }),
      ]),
    ),
  },
  { ref: 'ListResolverQueryLogConfigAssociationsRequest' },
)

export type ListResolverQueryLogConfigAssociationsRequest = Static<
  typeof ListResolverQueryLogConfigAssociationsRequestSchema
>

export const ResolverQueryLogConfigListSchema = Type.Array(ResolverQueryLogConfigSchema, {
  ref: 'ResolverQueryLogConfigList',
})

export type ResolverQueryLogConfigList = Static<typeof ResolverQueryLogConfigListSchema>

export const ListResolverQueryLogConfigsResponseSchema = Type.Object(
  {
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'If there are more than <code>MaxResults</code> query logging configurations, you can submit another <code>ListResolverQueryLogConfigs</code> request to get the next group of configurations. In the next request, specify the value of <code>NextToken</code> from the previous response. ',
        }),
      ]),
    ),
    TotalCount: Type.Optional(
      Type.Intersect([
        CountSchema,
        Type.Any({
          description:
            'The total number of query logging configurations that were created by the current account in the specified Region. This count can differ from the number of query logging configurations that are returned in a <code>ListResolverQueryLogConfigs</code> response, depending on the values that you specify in the request.',
        }),
      ]),
    ),
    TotalFilteredCount: Type.Optional(
      Type.Intersect([
        CountSchema,
        Type.Any({
          description:
            'The total number of query logging configurations that were created by the current account in the specified Region and that match the filters that were specified in the <code>ListResolverQueryLogConfigs</code> request. For the total number of query logging configurations that were created by the current account in the specified Region, see <code>TotalCount</code>.',
        }),
      ]),
    ),
    ResolverQueryLogConfigs: Type.Optional(
      Type.Intersect([
        ResolverQueryLogConfigListSchema,
        Type.Any({
          description:
            'A list that contains one <code>ResolverQueryLogConfig</code> element for each query logging configuration that matches the values that you specified for <code>Filter</code>.',
        }),
      ]),
    ),
  },
  { ref: 'ListResolverQueryLogConfigsResponse' },
)

export type ListResolverQueryLogConfigsResponse = Static<
  typeof ListResolverQueryLogConfigsResponseSchema
>

export const ListResolverQueryLogConfigsRequestSchema = Type.Object(
  {
    MaxResults: Type.Optional(
      Type.Intersect([
        MaxResultsSchema,
        Type.Any({
          description:
            "The maximum number of query logging configurations that you want to return in the response to a <code>ListResolverQueryLogConfigs</code> request. If you don't specify a value for <code>MaxResults</code>, Resolver returns up to 100 query logging configurations. ",
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            '<p>For the first <code>ListResolverQueryLogConfigs</code> request, omit this value.</p> <p>If there are more than <code>MaxResults</code> query logging configurations that match the values that you specify for <code>Filters</code>, you can submit another <code>ListResolverQueryLogConfigs</code> request to get the next group of configurations. In the next request, specify the value of <code>NextToken</code> from the previous response. </p>',
        }),
      ]),
    ),
    Filters: Type.Optional(
      Type.Intersect([
        FiltersSchema,
        Type.Any({
          description:
            '<p>An optional specification to return a subset of query logging configurations.</p> <note> <p>If you submit a second or subsequent <code>ListResolverQueryLogConfigs</code> request and specify the <code>NextToken</code> parameter, you must use the same values for <code>Filters</code>, if any, as in the previous request.</p> </note>',
        }),
      ]),
    ),
    SortBy: Type.Optional(
      Type.Intersect([
        SortByKeySchema,
        Type.Any({
          description:
            "<p>The element that you want Resolver to sort query logging configurations by. </p> <note> <p>If you submit a second or subsequent <code>ListResolverQueryLogConfigs</code> request and specify the <code>NextToken</code> parameter, you must use the same value for <code>SortBy</code>, if any, as in the previous request.</p> </note> <p>Valid values include the following elements:</p> <ul> <li> <p> <code>Arn</code>: The ARN of the query logging configuration</p> </li> <li> <p> <code>AssociationCount</code>: The number of VPCs that are associated with the specified configuration </p> </li> <li> <p> <code>CreationTime</code>: The date and time that Resolver returned when the configuration was created</p> </li> <li> <p> <code>CreatorRequestId</code>: The value that was specified for <code>CreatorRequestId</code> when the configuration was created</p> </li> <li> <p> <code>DestinationArn</code>: The location that logs are sent to</p> </li> <li> <p> <code>Id</code>: The ID of the configuration</p> </li> <li> <p> <code>Name</code>: The name of the configuration</p> </li> <li> <p> <code>OwnerId</code>: The Amazon Web Services account number of the account that created the configuration</p> </li> <li> <p> <code>ShareStatus</code>: Whether the configuration is shared with other Amazon Web Services accounts or shared with the current account by another Amazon Web Services account. Sharing is configured through Resource Access Manager (RAM).</p> </li> <li> <p> <code>Status</code>: The current status of the configuration. Valid values include the following:</p> <ul> <li> <p> <code>CREATING</code>: Resolver is creating the query logging configuration.</p> </li> <li> <p> <code>CREATED</code>: The query logging configuration was successfully created. Resolver is logging queries that originate in the specified VPC.</p> </li> <li> <p> <code>DELETING</code>: Resolver is deleting this query logging configuration.</p> </li> <li> <p> <code>FAILED</code>: Resolver either couldn't create or couldn't delete the query logging configuration. Here are two common causes:</p> <ul> <li> <p>The specified destination (for example, an Amazon S3 bucket) was deleted.</p> </li> <li> <p>Permissions don't allow sending logs to the destination.</p> </li> </ul> </li> </ul> </li> </ul>",
        }),
      ]),
    ),
    SortOrder: Type.Optional(
      Type.Intersect([
        SortOrderSchema,
        Type.Any({
          description:
            '<p>If you specified a value for <code>SortBy</code>, the order that you want query logging configurations to be listed in, <code>ASCENDING</code> or <code>DESCENDING</code>.</p> <note> <p>If you submit a second or subsequent <code>ListResolverQueryLogConfigs</code> request and specify the <code>NextToken</code> parameter, you must use the same value for <code>SortOrder</code>, if any, as in the previous request.</p> </note>',
        }),
      ]),
    ),
  },
  { ref: 'ListResolverQueryLogConfigsRequest' },
)

export type ListResolverQueryLogConfigsRequest = Static<
  typeof ListResolverQueryLogConfigsRequestSchema
>

export const ResolverRuleAssociationsSchema = Type.Array(ResolverRuleAssociationSchema, {
  ref: 'ResolverRuleAssociations',
})

export type ResolverRuleAssociations = Static<typeof ResolverRuleAssociationsSchema>

export const ListResolverRuleAssociationsResponseSchema = Type.Object(
  {
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'If more than <code>MaxResults</code> rule associations match the specified criteria, you can submit another <code>ListResolverRuleAssociation</code> request to get the next group of results. In the next request, specify the value of <code>NextToken</code> from the previous response. ',
        }),
      ]),
    ),
    MaxResults: Type.Optional(
      Type.Intersect([
        MaxResultsSchema,
        Type.Any({
          description: 'The value that you specified for <code>MaxResults</code> in the request.',
        }),
      ]),
    ),
    ResolverRuleAssociations: Type.Optional(
      Type.Intersect([
        ResolverRuleAssociationsSchema,
        Type.Any({
          description:
            'The associations that were created between Resolver rules and VPCs using the current Amazon Web Services account, and that match the specified filters, if any.',
        }),
      ]),
    ),
  },
  { ref: 'ListResolverRuleAssociationsResponse' },
)

export type ListResolverRuleAssociationsResponse = Static<
  typeof ListResolverRuleAssociationsResponseSchema
>

export const ListResolverRuleAssociationsRequestSchema = Type.Object(
  {
    MaxResults: Type.Optional(
      Type.Intersect([
        MaxResultsSchema,
        Type.Any({
          description:
            "The maximum number of rule associations that you want to return in the response to a <code>ListResolverRuleAssociations</code> request. If you don't specify a value for <code>MaxResults</code>, Resolver returns up to 100 rule associations. ",
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            '<p>For the first <code>ListResolverRuleAssociation</code> request, omit this value.</p> <p>If you have more than <code>MaxResults</code> rule associations, you can submit another <code>ListResolverRuleAssociation</code> request to get the next group of rule associations. In the next request, specify the value of <code>NextToken</code> from the previous response. </p>',
        }),
      ]),
    ),
    Filters: Type.Optional(
      Type.Intersect([
        FiltersSchema,
        Type.Any({
          description:
            '<p>An optional specification to return a subset of Resolver rules, such as Resolver rules that are associated with the same VPC ID.</p> <note> <p>If you submit a second or subsequent <code>ListResolverRuleAssociations</code> request and specify the <code>NextToken</code> parameter, you must use the same values for <code>Filters</code>, if any, as in the previous request.</p> </note>',
        }),
      ]),
    ),
  },
  { ref: 'ListResolverRuleAssociationsRequest' },
)

export type ListResolverRuleAssociationsRequest = Static<
  typeof ListResolverRuleAssociationsRequestSchema
>

export const ResolverRulesSchema = Type.Array(ResolverRuleSchema, { ref: 'ResolverRules' })

export type ResolverRules = Static<typeof ResolverRulesSchema>

export const ListResolverRulesResponseSchema = Type.Object(
  {
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'If more than <code>MaxResults</code> Resolver rules match the specified criteria, you can submit another <code>ListResolverRules</code> request to get the next group of results. In the next request, specify the value of <code>NextToken</code> from the previous response. ',
        }),
      ]),
    ),
    MaxResults: Type.Optional(
      Type.Intersect([
        MaxResultsSchema,
        Type.Any({
          description: 'The value that you specified for <code>MaxResults</code> in the request.',
        }),
      ]),
    ),
    ResolverRules: Type.Optional(
      Type.Intersect([
        ResolverRulesSchema,
        Type.Any({
          description:
            'The Resolver rules that were created using the current Amazon Web Services account and that match the specified filters, if any.',
        }),
      ]),
    ),
  },
  { ref: 'ListResolverRulesResponse' },
)

export type ListResolverRulesResponse = Static<typeof ListResolverRulesResponseSchema>

export const ListResolverRulesRequestSchema = Type.Object(
  {
    MaxResults: Type.Optional(
      Type.Intersect([
        MaxResultsSchema,
        Type.Any({
          description:
            "The maximum number of Resolver rules that you want to return in the response to a <code>ListResolverRules</code> request. If you don't specify a value for <code>MaxResults</code>, Resolver returns up to 100 Resolver rules.",
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            '<p>For the first <code>ListResolverRules</code> request, omit this value.</p> <p>If you have more than <code>MaxResults</code> Resolver rules, you can submit another <code>ListResolverRules</code> request to get the next group of Resolver rules. In the next request, specify the value of <code>NextToken</code> from the previous response. </p>',
        }),
      ]),
    ),
    Filters: Type.Optional(
      Type.Intersect([
        FiltersSchema,
        Type.Any({
          description:
            '<p>An optional specification to return a subset of Resolver rules, such as all Resolver rules that are associated with the same Resolver endpoint.</p> <note> <p>If you submit a second or subsequent <code>ListResolverRules</code> request and specify the <code>NextToken</code> parameter, you must use the same values for <code>Filters</code>, if any, as in the previous request.</p> </note>',
        }),
      ]),
    ),
  },
  { ref: 'ListResolverRulesRequest' },
)

export type ListResolverRulesRequest = Static<typeof ListResolverRulesRequestSchema>

export const ListTagsForResourceResponseSchema = Type.Object(
  {
    Tags: Type.Optional(
      Type.Intersect([
        TagListSchema,
        Type.Any({
          description:
            'The tags that are associated with the resource that you specified in the <code>ListTagsForResource</code> request.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'If more than <code>MaxResults</code> tags match the specified criteria, you can submit another <code>ListTagsForResource</code> request to get the next group of results. In the next request, specify the value of <code>NextToken</code> from the previous response. ',
        }),
      ]),
    ),
  },
  { ref: 'ListTagsForResourceResponse' },
)

export type ListTagsForResourceResponse = Static<typeof ListTagsForResourceResponseSchema>

export const ListTagsForResourceRequestSchema = Type.Object(
  {
    ResourceArn: Type.Intersect([
      ArnSchema,
      Type.Any({
        description:
          'The Amazon Resource Name (ARN) for the resource that you want to list tags for.',
      }),
    ]),
    MaxResults: Type.Optional(
      Type.Intersect([
        MaxResultsSchema,
        Type.Any({
          description:
            "The maximum number of tags that you want to return in the response to a <code>ListTagsForResource</code> request. If you don't specify a value for <code>MaxResults</code>, Resolver returns up to 100 tags.",
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            '<p>For the first <code>ListTagsForResource</code> request, omit this value.</p> <p>If you have more than <code>MaxResults</code> tags, you can submit another <code>ListTagsForResource</code> request to get the next group of tags for the resource. In the next request, specify the value of <code>NextToken</code> from the previous response. </p>',
        }),
      ]),
    ),
  },
  { ref: 'ListTagsForResourceRequest' },
)

export type ListTagsForResourceRequest = Static<typeof ListTagsForResourceRequestSchema>

export const BooleanSchema = Type.Boolean({ ref: 'Boolean' })

export type Boolean = Static<typeof BooleanSchema>

export const PutFirewallRuleGroupPolicyResponseSchema = Type.Object(
  {
    ReturnValue: Type.Optional(Type.Intersect([BooleanSchema, Type.Any({ description: '<p/>' })])),
  },
  { ref: 'PutFirewallRuleGroupPolicyResponse' },
)

export type PutFirewallRuleGroupPolicyResponse = Static<
  typeof PutFirewallRuleGroupPolicyResponseSchema
>

export const PutFirewallRuleGroupPolicyRequestSchema = Type.Object(
  {
    Arn: Type.Intersect([
      ArnSchema,
      Type.Any({
        description: 'The ARN (Amazon Resource Name) for the rule group that you want to share.',
      }),
    ]),
    FirewallRuleGroupPolicy: Type.Intersect([
      FirewallRuleGroupPolicySchema,
      Type.Any({
        description:
          'The Identity and Access Management (Amazon Web Services IAM) policy to attach to the rule group.',
      }),
    ]),
  },
  { ref: 'PutFirewallRuleGroupPolicyRequest' },
)

export type PutFirewallRuleGroupPolicyRequest = Static<
  typeof PutFirewallRuleGroupPolicyRequestSchema
>

export const PutResolverQueryLogConfigPolicyResponseSchema = Type.Object(
  {
    ReturnValue: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'Whether the <code>PutResolverQueryLogConfigPolicy</code> request was successful.',
        }),
      ]),
    ),
  },
  {
    ref: 'PutResolverQueryLogConfigPolicyResponse',
    description: 'The response to a <code>PutResolverQueryLogConfigPolicy</code> request.',
  },
)

export type PutResolverQueryLogConfigPolicyResponse = Static<
  typeof PutResolverQueryLogConfigPolicyResponseSchema
>

export const PutResolverQueryLogConfigPolicyRequestSchema = Type.Object(
  {
    Arn: Type.Intersect([
      ArnSchema,
      Type.Any({
        description:
          'The Amazon Resource Name (ARN) of the account that you want to share rules with.',
      }),
    ]),
    ResolverQueryLogConfigPolicy: Type.Intersect([
      ResolverQueryLogConfigPolicySchema,
      Type.Any({
        description:
          '<p>An Identity and Access Management policy statement that lists the query logging configurations that you want to share with another Amazon Web Services account and the operations that you want the account to be able to perform. You can specify the following operations in the <code>Actions</code> section of the statement:</p> <ul> <li> <p> <code>route53resolver:AssociateResolverQueryLogConfig</code> </p> </li> <li> <p> <code>route53resolver:DisassociateResolverQueryLogConfig</code> </p> </li> <li> <p> <code>route53resolver:ListResolverQueryLogConfigAssociations</code> </p> </li> <li> <p> <code>route53resolver:ListResolverQueryLogConfigs</code> </p> </li> </ul> <p>In the <code>Resource</code> section of the statement, you specify the ARNs for the query logging configurations that you want to share with the account that you specified in <code>Arn</code>. </p>',
      }),
    ]),
  },
  { ref: 'PutResolverQueryLogConfigPolicyRequest' },
)

export type PutResolverQueryLogConfigPolicyRequest = Static<
  typeof PutResolverQueryLogConfigPolicyRequestSchema
>

export const InvalidPolicyDocumentSchema = Type.Any({ ref: 'InvalidPolicyDocument' })

export type InvalidPolicyDocument = Static<typeof InvalidPolicyDocumentSchema>

export const PutResolverRulePolicyResponseSchema = Type.Object(
  {
    ReturnValue: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description: 'Whether the <code>PutResolverRulePolicy</code> request was successful.',
        }),
      ]),
    ),
  },
  {
    ref: 'PutResolverRulePolicyResponse',
    description: 'The response to a <code>PutResolverRulePolicy</code> request.',
  },
)

export type PutResolverRulePolicyResponse = Static<typeof PutResolverRulePolicyResponseSchema>

export const PutResolverRulePolicyRequestSchema = Type.Object(
  {
    Arn: Type.Intersect([
      ArnSchema,
      Type.Any({
        description:
          'The Amazon Resource Name (ARN) of the rule that you want to share with another account.',
      }),
    ]),
    ResolverRulePolicy: Type.Intersect([
      ResolverRulePolicySchema,
      Type.Any({
        description:
          '<p>An Identity and Access Management policy statement that lists the rules that you want to share with another Amazon Web Services account and the operations that you want the account to be able to perform. You can specify the following operations in the <code>Action</code> section of the statement:</p> <ul> <li> <p> <code>route53resolver:GetResolverRule</code> </p> </li> <li> <p> <code>route53resolver:AssociateResolverRule</code> </p> </li> <li> <p> <code>route53resolver:DisassociateResolverRule</code> </p> </li> <li> <p> <code>route53resolver:ListResolverRules</code> </p> </li> <li> <p> <code>route53resolver:ListResolverRuleAssociations</code> </p> </li> </ul> <p>In the <code>Resource</code> section of the statement, specify the ARN for the rule that you want to share with another account. Specify the same ARN that you specified in <code>Arn</code>.</p>',
      }),
    ]),
  },
  { ref: 'PutResolverRulePolicyRequest' },
)

export type PutResolverRulePolicyRequest = Static<typeof PutResolverRulePolicyRequestSchema>

export const TagResourceResponseSchema = Type.Object({}, { ref: 'TagResourceResponse' })

export type TagResourceResponse = Static<typeof TagResourceResponseSchema>

export const TagResourceRequestSchema = Type.Object(
  {
    ResourceArn: Type.Intersect([
      ArnSchema,
      Type.Any({
        description:
          '<p>The Amazon Resource Name (ARN) for the resource that you want to add tags to. To get the ARN for a resource, use the applicable <code>Get</code> or <code>List</code> command: </p> <ul> <li> <p> <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_route53resolver_GetResolverEndpoint.html">GetResolverEndpoint</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_route53resolver_GetResolverRule.html">GetResolverRule</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_route53resolver_GetResolverRuleAssociation.html">GetResolverRuleAssociation</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_route53resolver_ListResolverEndpoints.html">ListResolverEndpoints</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_route53resolver_ListResolverRuleAssociations.html">ListResolverRuleAssociations</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_route53resolver_ListResolverRules.html">ListResolverRules</a> </p> </li> </ul>',
      }),
    ]),
    Tags: Type.Intersect([
      TagListSchema,
      Type.Any({ description: 'The tags that you want to add to the specified resource.' }),
    ]),
  },
  { ref: 'TagResourceRequest' },
)

export type TagResourceRequest = Static<typeof TagResourceRequestSchema>

export const InvalidTagExceptionSchema = Type.Any({ ref: 'InvalidTagException' })

export type InvalidTagException = Static<typeof InvalidTagExceptionSchema>

export const UntagResourceResponseSchema = Type.Object({}, { ref: 'UntagResourceResponse' })

export type UntagResourceResponse = Static<typeof UntagResourceResponseSchema>

export const TagKeyListSchema = Type.Array(TagKeySchema, { ref: 'TagKeyList', maxItems: 200 })

export type TagKeyList = Static<typeof TagKeyListSchema>

export const UntagResourceRequestSchema = Type.Object(
  {
    ResourceArn: Type.Intersect([
      ArnSchema,
      Type.Any({
        description:
          '<p>The Amazon Resource Name (ARN) for the resource that you want to remove tags from. To get the ARN for a resource, use the applicable <code>Get</code> or <code>List</code> command: </p> <ul> <li> <p> <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_route53resolver_GetResolverEndpoint.html">GetResolverEndpoint</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_route53resolver_GetResolverRule.html">GetResolverRule</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_route53resolver_GetResolverRuleAssociation.html">GetResolverRuleAssociation</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_route53resolver_ListResolverEndpoints.html">ListResolverEndpoints</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_route53resolver_ListResolverRuleAssociations.html">ListResolverRuleAssociations</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_route53resolver_ListResolverRules.html">ListResolverRules</a> </p> </li> </ul>',
      }),
    ]),
    TagKeys: Type.Intersect([
      TagKeyListSchema,
      Type.Any({ description: 'The tags that you want to remove to the specified resource.' }),
    ]),
  },
  { ref: 'UntagResourceRequest' },
)

export type UntagResourceRequest = Static<typeof UntagResourceRequestSchema>

export const UpdateFirewallConfigResponseSchema = Type.Object(
  {
    FirewallConfig: Type.Optional(
      Type.Intersect([
        FirewallConfigSchema,
        Type.Any({
          description:
            'Configuration of the firewall behavior provided by DNS Firewall for a single VPC. ',
        }),
      ]),
    ),
  },
  { ref: 'UpdateFirewallConfigResponse' },
)

export type UpdateFirewallConfigResponse = Static<typeof UpdateFirewallConfigResponseSchema>

export const UpdateFirewallConfigRequestSchema = Type.Object(
  {
    ResourceId: Type.Intersect([
      ResourceIdSchema,
      Type.Any({ description: 'The ID of the VPC that the configuration is for.' }),
    ]),
    FirewallFailOpen: Type.Intersect([
      FirewallFailOpenStatusSchema,
      Type.Any({
        description:
          '<p>Determines how Route 53 Resolver handles queries during failures, for example when all traffic that is sent to DNS Firewall fails to receive a reply. </p> <ul> <li> <p>By default, fail open is disabled, which means the failure mode is closed. This approach favors security over availability. DNS Firewall blocks queries that it is unable to evaluate properly. </p> </li> <li> <p>If you enable this option, the failure mode is open. This approach favors availability over security. DNS Firewall allows queries to proceed if it is unable to properly evaluate them. </p> </li> </ul> <p>This behavior is only enforced for VPCs that have at least one DNS Firewall rule group association. </p>',
      }),
    ]),
  },
  { ref: 'UpdateFirewallConfigRequest' },
)

export type UpdateFirewallConfigRequest = Static<typeof UpdateFirewallConfigRequestSchema>

export const UpdateFirewallDomainsResponseSchema = Type.Object(
  {
    Id: Type.Optional(
      Type.Intersect([
        ResourceIdSchema,
        Type.Any({
          description: 'The ID of the firewall domain list that DNS Firewall just updated.',
        }),
      ]),
    ),
    Name: Type.Optional(
      Type.Intersect([NameSchema, Type.Any({ description: 'The name of the domain list. ' })]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        FirewallDomainListStatusSchema,
        Type.Any({ description: 'Status of the <code>UpdateFirewallDomains</code> request.' }),
      ]),
    ),
    StatusMessage: Type.Optional(
      Type.Intersect([
        StatusMessageSchema,
        Type.Any({
          description: 'Additional information about the status of the list, if available.',
        }),
      ]),
    ),
  },
  { ref: 'UpdateFirewallDomainsResponse' },
)

export type UpdateFirewallDomainsResponse = Static<typeof UpdateFirewallDomainsResponseSchema>

export const FirewallDomainUpdateOperationSchema = Type.Union(
  [Type.Literal('ADD'), Type.Literal('REMOVE'), Type.Literal('REPLACE')],
  { ref: 'FirewallDomainUpdateOperation' },
)

export type FirewallDomainUpdateOperation = Static<typeof FirewallDomainUpdateOperationSchema>

export const UpdateFirewallDomainsRequestSchema = Type.Object(
  {
    FirewallDomainListId: Type.Intersect([
      ResourceIdSchema,
      Type.Any({ description: 'The ID of the domain list whose domains you want to update. ' }),
    ]),
    Operation: Type.Intersect([
      FirewallDomainUpdateOperationSchema,
      Type.Any({
        description:
          '<p>What you want DNS Firewall to do with the domains that you are providing: </p> <ul> <li> <p> <code>ADD</code> - Add the domains to the ones that are already in the domain list. </p> </li> <li> <p> <code>REMOVE</code> - Search the domain list for the domains and remove them from the list.</p> </li> <li> <p> <code>REPLACE</code> - Update the domain list to exactly match the list that you are providing. </p> </li> </ul>',
      }),
    ]),
    Domains: Type.Intersect([
      FirewallDomainsSchema,
      Type.Any({
        description:
          '<p>A list of domains to use in the update operation.</p> <important> <p>There is a limit of 1000 domains per request.</p> </important> <p>Each domain specification in your domain list must satisfy the following requirements: </p> <ul> <li> <p>It can optionally start with <code>*</code> (asterisk).</p> </li> <li> <p>With the exception of the optional starting asterisk, it must only contain the following characters: <code>A-Z</code>, <code>a-z</code>, <code>0-9</code>, <code>-</code> (hyphen).</p> </li> <li> <p>It must be from 1-255 characters in length. </p> </li> </ul>',
      }),
    ]),
  },
  { ref: 'UpdateFirewallDomainsRequest' },
)

export type UpdateFirewallDomainsRequest = Static<typeof UpdateFirewallDomainsRequestSchema>

export const UpdateFirewallRuleResponseSchema = Type.Object(
  {
    FirewallRule: Type.Optional(
      Type.Intersect([
        FirewallRuleSchema,
        Type.Any({ description: 'The firewall rule that you just updated. ' }),
      ]),
    ),
  },
  { ref: 'UpdateFirewallRuleResponse' },
)

export type UpdateFirewallRuleResponse = Static<typeof UpdateFirewallRuleResponseSchema>

export const UpdateFirewallRuleRequestSchema = Type.Object(
  {
    FirewallRuleGroupId: Type.Intersect([
      ResourceIdSchema,
      Type.Any({ description: 'The unique identifier of the firewall rule group for the rule. ' }),
    ]),
    FirewallDomainListId: Type.Intersect([
      ResourceIdSchema,
      Type.Any({ description: 'The ID of the domain list to use in the rule. ' }),
    ]),
    Priority: Type.Optional(
      Type.Intersect([
        PrioritySchema,
        Type.Any({
          description:
            '<p>The setting that determines the processing order of the rule in the rule group. DNS Firewall processes the rules in a rule group by order of priority, starting from the lowest setting.</p> <p>You must specify a unique priority for each rule in a rule group. To make it easier to insert rules later, leave space between the numbers, for example, use 100, 200, and so on. You can change the priority setting for the rules in a rule group at any time.</p>',
        }),
      ]),
    ),
    Action: Type.Optional(
      Type.Intersect([
        ActionSchema,
        Type.Any({
          description:
            "<p>The action that DNS Firewall should take on a DNS query when it matches one of the domains in the rule's domain list:</p> <ul> <li> <p> <code>ALLOW</code> - Permit the request to go through.</p> </li> <li> <p> <code>ALERT</code> - Permit the request to go through but send an alert to the logs.</p> </li> <li> <p> <code>BLOCK</code> - Disallow the request. This option requires additional details in the rule's <code>BlockResponse</code>. </p> </li> </ul>",
        }),
      ]),
    ),
    BlockResponse: Type.Optional(
      Type.Intersect([
        BlockResponseSchema,
        Type.Any({
          description:
            "<p>The way that you want DNS Firewall to block the request. Used for the rule action setting <code>BLOCK</code>.</p> <ul> <li> <p> <code>NODATA</code> - Respond indicating that the query was successful, but no response is available for it.</p> </li> <li> <p> <code>NXDOMAIN</code> - Respond indicating that the domain name that's in the query doesn't exist.</p> </li> <li> <p> <code>OVERRIDE</code> - Provide a custom override in the response. This option requires custom handling details in the rule's <code>BlockOverride*</code> settings. </p> </li> </ul>",
        }),
      ]),
    ),
    BlockOverrideDomain: Type.Optional(
      Type.Intersect([
        BlockOverrideDomainSchema,
        Type.Any({
          description:
            'The custom DNS record to send back in response to the query. Used for the rule action <code>BLOCK</code> with a <code>BlockResponse</code> setting of <code>OVERRIDE</code>.',
        }),
      ]),
    ),
    BlockOverrideDnsType: Type.Optional(
      Type.Intersect([
        BlockOverrideDnsTypeSchema,
        Type.Any({
          description:
            "The DNS record's type. This determines the format of the record value that you provided in <code>BlockOverrideDomain</code>. Used for the rule action <code>BLOCK</code> with a <code>BlockResponse</code> setting of <code>OVERRIDE</code>.",
        }),
      ]),
    ),
    BlockOverrideTtl: Type.Optional(
      Type.Intersect([
        BlockOverrideTtlSchema,
        Type.Any({
          description:
            'The recommended amount of time, in seconds, for the DNS resolver or web browser to cache the provided override record. Used for the rule action <code>BLOCK</code> with a <code>BlockResponse</code> setting of <code>OVERRIDE</code>.',
        }),
      ]),
    ),
    Name: Type.Optional(
      Type.Intersect([NameSchema, Type.Any({ description: 'The name of the rule.' })]),
    ),
  },
  { ref: 'UpdateFirewallRuleRequest' },
)

export type UpdateFirewallRuleRequest = Static<typeof UpdateFirewallRuleRequestSchema>

export const UpdateFirewallRuleGroupAssociationResponseSchema = Type.Object(
  {
    FirewallRuleGroupAssociation: Type.Optional(
      Type.Intersect([
        FirewallRuleGroupAssociationSchema,
        Type.Any({ description: 'The association that you just updated. ' }),
      ]),
    ),
  },
  { ref: 'UpdateFirewallRuleGroupAssociationResponse' },
)

export type UpdateFirewallRuleGroupAssociationResponse = Static<
  typeof UpdateFirewallRuleGroupAssociationResponseSchema
>

export const UpdateFirewallRuleGroupAssociationRequestSchema = Type.Object(
  {
    FirewallRuleGroupAssociationId: Type.Intersect([
      ResourceIdSchema,
      Type.Any({ description: 'The identifier of the <a>FirewallRuleGroupAssociation</a>. ' }),
    ]),
    Priority: Type.Optional(
      Type.Intersect([
        PrioritySchema,
        Type.Any({
          description:
            '<p>The setting that determines the processing order of the rule group among the rule groups that you associate with the specified VPC. DNS Firewall filters VPC traffic starting from the rule group with the lowest numeric priority setting. </p> <p>You must specify a unique priority for each rule group that you associate with a single VPC. To make it easier to insert rule groups later, leave space between the numbers, for example, use 100, 200, and so on. You can change the priority setting for a rule group association after you create it.</p>',
        }),
      ]),
    ),
    MutationProtection: Type.Optional(
      Type.Intersect([
        MutationProtectionStatusSchema,
        Type.Any({
          description:
            'If enabled, this setting disallows modification or removal of the association, to help prevent against accidentally altering DNS firewall protections. ',
        }),
      ]),
    ),
    Name: Type.Optional(
      Type.Intersect([
        NameSchema,
        Type.Any({ description: 'The name of the rule group association.' }),
      ]),
    ),
  },
  { ref: 'UpdateFirewallRuleGroupAssociationRequest' },
)

export type UpdateFirewallRuleGroupAssociationRequest = Static<
  typeof UpdateFirewallRuleGroupAssociationRequestSchema
>

export const UpdateResolverConfigResponseSchema = Type.Object(
  {
    ResolverConfig: Type.Optional(
      Type.Intersect([
        ResolverConfigSchema,
        Type.Any({
          description: 'An array that contains settings for the specified Resolver configuration.',
        }),
      ]),
    ),
  },
  { ref: 'UpdateResolverConfigResponse' },
)

export type UpdateResolverConfigResponse = Static<typeof UpdateResolverConfigResponseSchema>

export const AutodefinedReverseFlagSchema = Type.Union(
  [Type.Literal('ENABLE'), Type.Literal('DISABLE'), Type.Literal('USE_LOCAL_RESOURCE_SETTING')],
  { ref: 'AutodefinedReverseFlag' },
)

export type AutodefinedReverseFlag = Static<typeof AutodefinedReverseFlagSchema>

export const UpdateResolverConfigRequestSchema = Type.Object(
  {
    ResourceId: Type.Intersect([
      ResourceIdSchema,
      Type.Any({
        description:
          'Resource ID of the Amazon VPC that you want to update the Resolver configuration for.',
      }),
    ]),
    AutodefinedReverseFlag: Type.Intersect([
      AutodefinedReverseFlagSchema,
      Type.Any({
        description:
          '<p>Indicates whether or not the Resolver will create autodefined rules for reverse DNS lookups. This is enabled by default. Disabling this option will also affect EC2-Classic instances using ClassicLink. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/vpc-classiclink.html">ClassicLink</a> in the <i>Amazon EC2 guide</i>.</p> <important> <p>We are retiring EC2-Classic on August 15, 2022. We recommend that you migrate from EC2-Classic to a VPC. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/vpc-migrate.html">Migrate from EC2-Classic to a VPC</a> in the <i>Amazon EC2 guide</i> and the blog <a href="http://aws.amazon.com/blogs/aws/ec2-classic-is-retiring-heres-how-to-prepare/">EC2-Classic Networking is Retiring – Here’s How to Prepare</a>.</p> </important> <note> <p>It can take some time for the status change to be completed.</p> </note> <p/>',
      }),
    ]),
  },
  { ref: 'UpdateResolverConfigRequest' },
)

export type UpdateResolverConfigRequest = Static<typeof UpdateResolverConfigRequestSchema>

export const UpdateResolverDnssecConfigResponseSchema = Type.Object(
  {
    ResolverDNSSECConfig: Type.Optional(
      Type.Intersect([
        ResolverDnssecConfigSchema,
        Type.Any({
          description:
            'A complex type that contains settings for the specified DNSSEC configuration.',
        }),
      ]),
    ),
  },
  { ref: 'UpdateResolverDnssecConfigResponse' },
)

export type UpdateResolverDnssecConfigResponse = Static<
  typeof UpdateResolverDnssecConfigResponseSchema
>

export const ValidationSchema = Type.Union(
  [Type.Literal('ENABLE'), Type.Literal('DISABLE'), Type.Literal('USE_LOCAL_RESOURCE_SETTING')],
  { ref: 'Validation' },
)

export type Validation = Static<typeof ValidationSchema>

export const UpdateResolverDnssecConfigRequestSchema = Type.Object(
  {
    ResourceId: Type.Intersect([
      ResourceIdSchema,
      Type.Any({
        description:
          "The ID of the virtual private cloud (VPC) that you're updating the DNSSEC validation status for.",
      }),
    ]),
    Validation: Type.Intersect([
      ValidationSchema,
      Type.Any({
        description:
          'The new value that you are specifying for DNSSEC validation for the VPC. The value can be <code>ENABLE</code> or <code>DISABLE</code>. Be aware that it can take time for a validation status change to be completed.',
      }),
    ]),
  },
  { ref: 'UpdateResolverDnssecConfigRequest' },
)

export type UpdateResolverDnssecConfigRequest = Static<
  typeof UpdateResolverDnssecConfigRequestSchema
>

export const UpdateResolverEndpointResponseSchema = Type.Object(
  {
    ResolverEndpoint: Type.Optional(
      Type.Intersect([
        ResolverEndpointSchema,
        Type.Any({
          description: 'The response to an <code>UpdateResolverEndpoint</code> request.',
        }),
      ]),
    ),
  },
  { ref: 'UpdateResolverEndpointResponse' },
)

export type UpdateResolverEndpointResponse = Static<typeof UpdateResolverEndpointResponseSchema>

export const UpdateIpAddressSchema = Type.Object(
  {
    IpId: Type.Intersect([
      ResourceIdSchema,
      Type.Any({
        description:
          ' The ID of the IP address, specified by the <code>ResolverEndpointId</code>. ',
      }),
    ]),
    Ipv6: Type.Intersect([
      Ipv6Schema,
      Type.Any({ description: ' The IPv6 address that you want to use for DNS queries. ' }),
    ]),
  },
  {
    ref: 'UpdateIpAddress',
    description:
      ' Provides information about the IP address type in response to <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_route53resolver_UpdateResolverEndpoint.html">UpdateResolverEndpoint</a>. ',
  },
)

export type UpdateIpAddress = Static<typeof UpdateIpAddressSchema>

export const UpdateIpAddressesSchema = Type.Array(UpdateIpAddressSchema, {
  ref: 'UpdateIpAddresses',
  minItems: 0,
  maxItems: 50,
})

export type UpdateIpAddresses = Static<typeof UpdateIpAddressesSchema>

export const UpdateResolverEndpointRequestSchema = Type.Object(
  {
    ResolverEndpointId: Type.Intersect([
      ResourceIdSchema,
      Type.Any({ description: 'The ID of the Resolver endpoint that you want to update.' }),
    ]),
    Name: Type.Optional(
      Type.Intersect([
        NameSchema,
        Type.Any({ description: 'The name of the Resolver endpoint that you want to update.' }),
      ]),
    ),
    ResolverEndpointType: Type.Optional(
      Type.Intersect([
        ResolverEndpointTypeSchema,
        Type.Any({
          description:
            ' Specifies the endpoint type for what type of IP address the endpoint uses to forward DNS queries. ',
        }),
      ]),
    ),
    UpdateIpAddresses: Type.Optional(
      Type.Intersect([
        UpdateIpAddressesSchema,
        Type.Any({
          description: ' Updates the Resolver endpoint type to IpV4, Ipv6, or dual-stack. ',
        }),
      ]),
    ),
  },
  { ref: 'UpdateResolverEndpointRequest' },
)

export type UpdateResolverEndpointRequest = Static<typeof UpdateResolverEndpointRequestSchema>

export const UpdateResolverRuleResponseSchema = Type.Object(
  {
    ResolverRule: Type.Optional(
      Type.Intersect([
        ResolverRuleSchema,
        Type.Any({ description: 'The response to an <code>UpdateResolverRule</code> request.' }),
      ]),
    ),
  },
  { ref: 'UpdateResolverRuleResponse' },
)

export type UpdateResolverRuleResponse = Static<typeof UpdateResolverRuleResponseSchema>

export const ResolverRuleConfigSchema = Type.Object(
  {
    Name: Type.Optional(
      Type.Intersect([
        NameSchema,
        Type.Any({
          description:
            'The new name for the Resolver rule. The name that you specify appears in the Resolver dashboard in the Route 53 console. ',
        }),
      ]),
    ),
    TargetIps: Type.Optional(
      Type.Intersect([
        TargetListSchema,
        Type.Any({
          description:
            'For DNS queries that originate in your VPC, the new IP addresses that you want to route outbound DNS queries to.',
        }),
      ]),
    ),
    ResolverEndpointId: Type.Optional(
      Type.Intersect([
        ResourceIdSchema,
        Type.Any({
          description:
            'The ID of the new outbound Resolver endpoint that you want to use to route DNS queries to the IP addresses that you specify in <code>TargetIps</code>.',
        }),
      ]),
    ),
  },
  {
    ref: 'ResolverRuleConfig',
    description:
      'In an <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_route53resolver_UpdateResolverRule.html">UpdateResolverRule</a> request, information about the changes that you want to make.',
  },
)

export type ResolverRuleConfig = Static<typeof ResolverRuleConfigSchema>

export const UpdateResolverRuleRequestSchema = Type.Object(
  {
    ResolverRuleId: Type.Intersect([
      ResourceIdSchema,
      Type.Any({ description: 'The ID of the Resolver rule that you want to update.' }),
    ]),
    Config: Type.Intersect([
      ResolverRuleConfigSchema,
      Type.Any({ description: 'The new settings for the Resolver rule.' }),
    ]),
  },
  { ref: 'UpdateResolverRuleRequest' },
)

export type UpdateResolverRuleRequest = Static<typeof UpdateResolverRuleRequestSchema>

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
