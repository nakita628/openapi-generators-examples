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

export const AssociateDRTLogBucketResponseSchema = Type.Object(
  {},
  { ref: 'AssociateDRTLogBucketResponse' },
)

export type AssociateDRTLogBucketResponse = Static<typeof AssociateDRTLogBucketResponseSchema>

export const LogBucketSchema = Type.String({
  ref: 'LogBucket',
  pattern:
    '^([a-z]|(\\d(?!\\d{0,2}\\.\\d{1,3}\\.\\d{1,3}\\.\\d{1,3})))([a-z\\d]|(\\.(?!(\\.|-)))|(-(?!\\.))){1,61}[a-z\\d]$',
  minLength: 3,
  maxLength: 63,
})

export type LogBucket = Static<typeof LogBucketSchema>

export const AssociateDRTLogBucketRequestSchema = Type.Object(
  {
    LogBucket: Type.Intersect([
      LogBucketSchema,
      Type.Any({
        description: 'The Amazon S3 bucket that contains the logs that you want to share.',
      }),
    ]),
  },
  { ref: 'AssociateDRTLogBucketRequest' },
)

export type AssociateDRTLogBucketRequest = Static<typeof AssociateDRTLogBucketRequestSchema>

export const InternalErrorExceptionSchema = Type.Any({ ref: 'InternalErrorException' })

export type InternalErrorException = Static<typeof InternalErrorExceptionSchema>

export const InvalidOperationExceptionSchema = Type.Any({ ref: 'InvalidOperationException' })

export type InvalidOperationException = Static<typeof InvalidOperationExceptionSchema>

export const NoAssociatedRoleExceptionSchema = Type.Any({ ref: 'NoAssociatedRoleException' })

export type NoAssociatedRoleException = Static<typeof NoAssociatedRoleExceptionSchema>

export const LimitsExceededExceptionSchema = Type.Any({ ref: 'LimitsExceededException' })

export type LimitsExceededException = Static<typeof LimitsExceededExceptionSchema>

export const InvalidParameterExceptionSchema = Type.Any({ ref: 'InvalidParameterException' })

export type InvalidParameterException = Static<typeof InvalidParameterExceptionSchema>

export const AccessDeniedForDependencyExceptionSchema = Type.Any({
  ref: 'AccessDeniedForDependencyException',
})

export type AccessDeniedForDependencyException = Static<
  typeof AccessDeniedForDependencyExceptionSchema
>

export const OptimisticLockExceptionSchema = Type.Any({ ref: 'OptimisticLockException' })

export type OptimisticLockException = Static<typeof OptimisticLockExceptionSchema>

export const ResourceNotFoundExceptionSchema = Type.Any({ ref: 'ResourceNotFoundException' })

export type ResourceNotFoundException = Static<typeof ResourceNotFoundExceptionSchema>

export const AssociateDRTRoleResponseSchema = Type.Object({}, { ref: 'AssociateDRTRoleResponse' })

export type AssociateDRTRoleResponse = Static<typeof AssociateDRTRoleResponseSchema>

export const RoleArnSchema = Type.String({
  ref: 'RoleArn',
  pattern: '^arn:aws:iam::\\d{12}:role/?[a-zA-Z_0-9+=,.@\\-_/]+',
  minLength: 1,
  maxLength: 2048,
})

export type RoleArn = Static<typeof RoleArnSchema>

export const AssociateDRTRoleRequestSchema = Type.Object(
  {
    RoleArn: Type.Intersect([
      RoleArnSchema,
      Type.Any({
        description:
          '<p>The Amazon Resource Name (ARN) of the role the SRT will use to access your Amazon Web Services account.</p> <p>Prior to making the <code>AssociateDRTRole</code> request, you must attach the <a href="https://console.aws.amazon.com/iam/home?#/policies/arn:aws:iam::aws:policy/service-role/AWSShieldDRTAccessPolicy">AWSShieldDRTAccessPolicy</a> managed policy to this role. For more information see <a href=" https://docs.aws.amazon.com/IAM/latest/UserGuide/access_policies_manage-attach-detach.html">Attaching and Detaching IAM Policies</a>.</p>',
      }),
    ]),
  },
  { ref: 'AssociateDRTRoleRequest' },
)

export type AssociateDRTRoleRequest = Static<typeof AssociateDRTRoleRequestSchema>

export const AssociateHealthCheckResponseSchema = Type.Object(
  {},
  { ref: 'AssociateHealthCheckResponse' },
)

export type AssociateHealthCheckResponse = Static<typeof AssociateHealthCheckResponseSchema>

export const ProtectionIdSchema = Type.String({
  ref: 'ProtectionId',
  pattern: '[a-zA-Z0-9\\\\-]*',
  minLength: 36,
  maxLength: 36,
})

export type ProtectionId = Static<typeof ProtectionIdSchema>

export const HealthCheckArnSchema = Type.String({
  ref: 'HealthCheckArn',
  pattern: '^arn:aws:route53:::healthcheck/\\S{36}$',
  minLength: 1,
  maxLength: 2048,
})

export type HealthCheckArn = Static<typeof HealthCheckArnSchema>

export const AssociateHealthCheckRequestSchema = Type.Object(
  {
    ProtectionId: Type.Intersect([
      ProtectionIdSchema,
      Type.Any({
        description:
          'The unique identifier (ID) for the <a>Protection</a> object to add the health check association to. ',
      }),
    ]),
    HealthCheckArn: Type.Intersect([
      HealthCheckArnSchema,
      Type.Any({
        description:
          'The Amazon Resource Name (ARN) of the health check to associate with the protection.',
      }),
    ]),
  },
  { ref: 'AssociateHealthCheckRequest' },
)

export type AssociateHealthCheckRequest = Static<typeof AssociateHealthCheckRequestSchema>

export const InvalidResourceExceptionSchema = Type.Any({ ref: 'InvalidResourceException' })

export type InvalidResourceException = Static<typeof InvalidResourceExceptionSchema>

export const AssociateProactiveEngagementDetailsResponseSchema = Type.Object(
  {},
  { ref: 'AssociateProactiveEngagementDetailsResponse' },
)

export type AssociateProactiveEngagementDetailsResponse = Static<
  typeof AssociateProactiveEngagementDetailsResponseSchema
>

export const EmailAddressSchema = Type.String({
  ref: 'EmailAddress',
  pattern: '^\\S+@\\S+\\.\\S+$',
  minLength: 1,
  maxLength: 150,
})

export type EmailAddress = Static<typeof EmailAddressSchema>

export const PhoneNumberSchema = Type.String({
  ref: 'PhoneNumber',
  pattern: '^\\+[1-9]\\d{1,14}$',
  minLength: 1,
  maxLength: 16,
})

export type PhoneNumber = Static<typeof PhoneNumberSchema>

export const ContactNotesSchema = Type.String({
  ref: 'ContactNotes',
  pattern: '^[\\w\\s\\.\\-,:/()+@]*$',
  minLength: 1,
  maxLength: 1024,
})

export type ContactNotes = Static<typeof ContactNotesSchema>

export const EmergencyContactSchema = Type.Object(
  {
    EmailAddress: Type.Intersect([
      EmailAddressSchema,
      Type.Any({ description: 'The email address for the contact.' }),
    ]),
    PhoneNumber: Type.Optional(
      Type.Intersect([
        PhoneNumberSchema,
        Type.Any({ description: 'The phone number for the contact.' }),
      ]),
    ),
    ContactNotes: Type.Optional(
      Type.Intersect([
        ContactNotesSchema,
        Type.Any({ description: 'Additional notes regarding the contact. ' }),
      ]),
    ),
  },
  {
    ref: 'EmergencyContact',
    description:
      'Contact information that the SRT can use to contact you if you have proactive engagement enabled, for escalations to the SRT and to initiate proactive customer support.',
  },
)

export type EmergencyContact = Static<typeof EmergencyContactSchema>

export const EmergencyContactListSchema = Type.Array(EmergencyContactSchema, {
  ref: 'EmergencyContactList',
  minItems: 0,
  maxItems: 10,
})

export type EmergencyContactList = Static<typeof EmergencyContactListSchema>

export const AssociateProactiveEngagementDetailsRequestSchema = Type.Object(
  {
    EmergencyContactList: Type.Intersect([
      EmergencyContactListSchema,
      Type.Any({
        description:
          '<p>A list of email addresses and phone numbers that the Shield Response Team (SRT) can use to contact you for escalations to the SRT and to initiate proactive customer support. </p> <p>To enable proactive engagement, the contact list must include at least one phone number.</p> <note> <p>The contacts that you provide here replace any contacts that were already defined. If you already have contacts defined and want to use them, retrieve the list using <code>DescribeEmergencyContactSettings</code> and then provide it here. </p> </note>',
      }),
    ]),
  },
  { ref: 'AssociateProactiveEngagementDetailsRequest' },
)

export type AssociateProactiveEngagementDetailsRequest = Static<
  typeof AssociateProactiveEngagementDetailsRequestSchema
>

export const CreateProtectionResponseSchema = Type.Object(
  {
    ProtectionId: Type.Optional(
      Type.Intersect([
        ProtectionIdSchema,
        Type.Any({
          description:
            'The unique identifier (ID) for the <a>Protection</a> object that is created.',
        }),
      ]),
    ),
  },
  { ref: 'CreateProtectionResponse' },
)

export type CreateProtectionResponse = Static<typeof CreateProtectionResponseSchema>

export const ProtectionNameSchema = Type.String({
  ref: 'ProtectionName',
  pattern: '[ a-zA-Z0-9_\\\\.\\\\-]*',
  minLength: 1,
  maxLength: 128,
})

export type ProtectionName = Static<typeof ProtectionNameSchema>

export const ResourceArnSchema = Type.String({
  ref: 'ResourceArn',
  pattern: '^arn:aws.*',
  minLength: 1,
  maxLength: 2048,
})

export type ResourceArn = Static<typeof ResourceArnSchema>

export const TagKeySchema = Type.String({ ref: 'TagKey', minLength: 1, maxLength: 128 })

export type TagKey = Static<typeof TagKeySchema>

export const TagValueSchema = Type.String({ ref: 'TagValue', minLength: 0, maxLength: 256 })

export type TagValue = Static<typeof TagValueSchema>

export const TagSchema = Type.Object(
  {
    Key: Type.Optional(
      Type.Intersect([
        TagKeySchema,
        Type.Any({
          description:
            'Part of the key:value pair that defines a tag. You can use a tag key to describe a category of information, such as "customer." Tag keys are case-sensitive.',
        }),
      ]),
    ),
    Value: Type.Optional(
      Type.Intersect([
        TagValueSchema,
        Type.Any({
          description:
            'Part of the key:value pair that defines a tag. You can use a tag value to describe a specific value within a category, such as "companyA" or "companyB." Tag values are case-sensitive.',
        }),
      ]),
    ),
  },
  {
    ref: 'Tag',
    description:
      'A tag associated with an Amazon Web Services resource. Tags are key:value pairs that you can use to categorize and manage your resources, for purposes like billing or other management. Typically, the tag key represents a category, such as "environment", and the tag value represents a specific value within that category, such as "test," "development," or "production". Or you might set the tag key to "customer" and the value to the customer name or ID. You can specify one or more tags to add to each Amazon Web Services resource, up to 50 tags for a resource.',
  },
)

export type Tag = Static<typeof TagSchema>

export const TagListSchema = Type.Array(TagSchema, { ref: 'TagList', minItems: 0, maxItems: 200 })

export type TagList = Static<typeof TagListSchema>

export const CreateProtectionRequestSchema = Type.Object(
  {
    Name: Type.Intersect([
      ProtectionNameSchema,
      Type.Any({ description: 'Friendly name for the <code>Protection</code> you are creating.' }),
    ]),
    ResourceArn: Type.Intersect([
      ResourceArnSchema,
      Type.Any({
        description:
          '<p>The ARN (Amazon Resource Name) of the resource to be protected.</p> <p>The ARN should be in one of the following formats:</p> <ul> <li> <p>For an Application Load Balancer: <code>arn:aws:elasticloadbalancing:<i>region</i>:<i>account-id</i>:loadbalancer/app/<i>load-balancer-name</i>/<i>load-balancer-id</i> </code> </p> </li> <li> <p>For an Elastic Load Balancer (Classic Load Balancer): <code>arn:aws:elasticloadbalancing:<i>region</i>:<i>account-id</i>:loadbalancer/<i>load-balancer-name</i> </code> </p> </li> <li> <p>For an Amazon CloudFront distribution: <code>arn:aws:cloudfront::<i>account-id</i>:distribution/<i>distribution-id</i> </code> </p> </li> <li> <p>For an Global Accelerator standard accelerator: <code>arn:aws:globalaccelerator::<i>account-id</i>:accelerator/<i>accelerator-id</i> </code> </p> </li> <li> <p>For Amazon Route 53: <code>arn:aws:route53:::hostedzone/<i>hosted-zone-id</i> </code> </p> </li> <li> <p>For an Elastic IP address: <code>arn:aws:ec2:<i>region</i>:<i>account-id</i>:eip-allocation/<i>allocation-id</i> </code> </p> </li> </ul>',
      }),
    ]),
    Tags: Type.Optional(
      Type.Intersect([
        TagListSchema,
        Type.Any({
          description:
            'One or more tag key-value pairs for the <a>Protection</a> object that is created.',
        }),
      ]),
    ),
  },
  { ref: 'CreateProtectionRequest' },
)

export type CreateProtectionRequest = Static<typeof CreateProtectionRequestSchema>

export const ResourceAlreadyExistsExceptionSchema = Type.Any({
  ref: 'ResourceAlreadyExistsException',
})

export type ResourceAlreadyExistsException = Static<typeof ResourceAlreadyExistsExceptionSchema>

export const CreateProtectionGroupResponseSchema = Type.Object(
  {},
  { ref: 'CreateProtectionGroupResponse' },
)

export type CreateProtectionGroupResponse = Static<typeof CreateProtectionGroupResponseSchema>

export const ProtectionGroupIdSchema = Type.String({
  ref: 'ProtectionGroupId',
  pattern: '[a-zA-Z0-9\\\\-]*',
  minLength: 1,
  maxLength: 36,
})

export type ProtectionGroupId = Static<typeof ProtectionGroupIdSchema>

export const ProtectionGroupAggregationSchema = Type.Union(
  [Type.Literal('SUM'), Type.Literal('MEAN'), Type.Literal('MAX')],
  { ref: 'ProtectionGroupAggregation' },
)

export type ProtectionGroupAggregation = Static<typeof ProtectionGroupAggregationSchema>

export const ProtectionGroupPatternSchema = Type.Union(
  [Type.Literal('ALL'), Type.Literal('ARBITRARY'), Type.Literal('BY_RESOURCE_TYPE')],
  { ref: 'ProtectionGroupPattern' },
)

export type ProtectionGroupPattern = Static<typeof ProtectionGroupPatternSchema>

export const ProtectedResourceTypeSchema = Type.Union(
  [
    Type.Literal('CLOUDFRONT_DISTRIBUTION'),
    Type.Literal('ROUTE_53_HOSTED_ZONE'),
    Type.Literal('ELASTIC_IP_ALLOCATION'),
    Type.Literal('CLASSIC_LOAD_BALANCER'),
    Type.Literal('APPLICATION_LOAD_BALANCER'),
    Type.Literal('GLOBAL_ACCELERATOR'),
  ],
  { ref: 'ProtectedResourceType' },
)

export type ProtectedResourceType = Static<typeof ProtectedResourceTypeSchema>

export const ProtectionGroupMembersSchema = Type.Array(ResourceArnSchema, {
  ref: 'ProtectionGroupMembers',
  minItems: 0,
  maxItems: 10000,
})

export type ProtectionGroupMembers = Static<typeof ProtectionGroupMembersSchema>

export const CreateProtectionGroupRequestSchema = Type.Object(
  {
    ProtectionGroupId: Type.Intersect([
      ProtectionGroupIdSchema,
      Type.Any({
        description:
          'The name of the protection group. You use this to identify the protection group in lists and to manage the protection group, for example to update, delete, or describe it. ',
      }),
    ]),
    Aggregation: Type.Intersect([
      ProtectionGroupAggregationSchema,
      Type.Any({
        description:
          "<p>Defines how Shield combines resource data for the group in order to detect, mitigate, and report events.</p> <ul> <li> <p>Sum - Use the total traffic across the group. This is a good choice for most cases. Examples include Elastic IP addresses for EC2 instances that scale manually or automatically.</p> </li> <li> <p>Mean - Use the average of the traffic across the group. This is a good choice for resources that share traffic uniformly. Examples include accelerators and load balancers.</p> </li> <li> <p>Max - Use the highest traffic from each resource. This is useful for resources that don't share traffic and for resources that share that traffic in a non-uniform way. Examples include Amazon CloudFront and origin resources for CloudFront distributions.</p> </li> </ul>",
      }),
    ]),
    Pattern: Type.Intersect([
      ProtectionGroupPatternSchema,
      Type.Any({
        description:
          'The criteria to use to choose the protected resources for inclusion in the group. You can include all resources that have protections, provide a list of resource Amazon Resource Names (ARNs), or include all resources of a specified resource type. ',
      }),
    ]),
    ResourceType: Type.Optional(
      Type.Intersect([
        ProtectedResourceTypeSchema,
        Type.Any({
          description:
            'The resource type to include in the protection group. All protected resources of this type are included in the protection group. Newly protected resources of this type are automatically added to the group. You must set this when you set <code>Pattern</code> to <code>BY_RESOURCE_TYPE</code> and you must not set it for any other <code>Pattern</code> setting. ',
        }),
      ]),
    ),
    Members: Type.Optional(
      Type.Intersect([
        ProtectionGroupMembersSchema,
        Type.Any({
          description:
            'The Amazon Resource Names (ARNs) of the resources to include in the protection group. You must set this when you set <code>Pattern</code> to <code>ARBITRARY</code> and you must not set it for any other <code>Pattern</code> setting. ',
        }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([
        TagListSchema,
        Type.Any({ description: 'One or more tag key-value pairs for the protection group.' }),
      ]),
    ),
  },
  { ref: 'CreateProtectionGroupRequest' },
)

export type CreateProtectionGroupRequest = Static<typeof CreateProtectionGroupRequestSchema>

export const CreateSubscriptionResponseSchema = Type.Object(
  {},
  { ref: 'CreateSubscriptionResponse' },
)

export type CreateSubscriptionResponse = Static<typeof CreateSubscriptionResponseSchema>

export const CreateSubscriptionRequestSchema = Type.Object({}, { ref: 'CreateSubscriptionRequest' })

export type CreateSubscriptionRequest = Static<typeof CreateSubscriptionRequestSchema>

export const DeleteProtectionResponseSchema = Type.Object({}, { ref: 'DeleteProtectionResponse' })

export type DeleteProtectionResponse = Static<typeof DeleteProtectionResponseSchema>

export const DeleteProtectionRequestSchema = Type.Object(
  {
    ProtectionId: Type.Intersect([
      ProtectionIdSchema,
      Type.Any({
        description: 'The unique identifier (ID) for the <a>Protection</a> object to be deleted.',
      }),
    ]),
  },
  { ref: 'DeleteProtectionRequest' },
)

export type DeleteProtectionRequest = Static<typeof DeleteProtectionRequestSchema>

export const DeleteProtectionGroupResponseSchema = Type.Object(
  {},
  { ref: 'DeleteProtectionGroupResponse' },
)

export type DeleteProtectionGroupResponse = Static<typeof DeleteProtectionGroupResponseSchema>

export const DeleteProtectionGroupRequestSchema = Type.Object(
  {
    ProtectionGroupId: Type.Intersect([
      ProtectionGroupIdSchema,
      Type.Any({
        description:
          'The name of the protection group. You use this to identify the protection group in lists and to manage the protection group, for example to update, delete, or describe it. ',
      }),
    ]),
  },
  { ref: 'DeleteProtectionGroupRequest' },
)

export type DeleteProtectionGroupRequest = Static<typeof DeleteProtectionGroupRequestSchema>

export const DeleteSubscriptionResponseSchema = Type.Object(
  {},
  { ref: 'DeleteSubscriptionResponse', deprecated: true },
)

export type DeleteSubscriptionResponse = Static<typeof DeleteSubscriptionResponseSchema>

export const DeleteSubscriptionRequestSchema = Type.Object(
  {},
  { ref: 'DeleteSubscriptionRequest', deprecated: true },
)

export type DeleteSubscriptionRequest = Static<typeof DeleteSubscriptionRequestSchema>

export const LockedSubscriptionExceptionSchema = Type.Any({ ref: 'LockedSubscriptionException' })

export type LockedSubscriptionException = Static<typeof LockedSubscriptionExceptionSchema>

export const AttackIdSchema = Type.String({
  ref: 'AttackId',
  pattern: '[a-zA-Z0-9\\\\-]*',
  minLength: 1,
  maxLength: 128,
})

export type AttackId = Static<typeof AttackIdSchema>

export const SubResourceTypeSchema = Type.Union([Type.Literal('IP'), Type.Literal('URL')], {
  ref: 'SubResourceType',
})

export type SubResourceType = Static<typeof SubResourceTypeSchema>

export const StringSchema = Type.String({ ref: 'String' })

export type String = Static<typeof StringSchema>

export const DoubleSchema = Type.Number({ ref: 'Double' })

export type Double = Static<typeof DoubleSchema>

export const IntegerSchema = Type.Integer({ ref: 'Integer' })

export type Integer = Static<typeof IntegerSchema>

export const SummarizedCounterSchema = Type.Object(
  {
    Name: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The counter name.' })]),
    ),
    Max: Type.Optional(
      Type.Intersect([
        DoubleSchema,
        Type.Any({ description: 'The maximum value of the counter for a specified time period.' }),
      ]),
    ),
    Average: Type.Optional(
      Type.Intersect([
        DoubleSchema,
        Type.Any({ description: 'The average value of the counter for a specified time period.' }),
      ]),
    ),
    Sum: Type.Optional(
      Type.Intersect([
        DoubleSchema,
        Type.Any({ description: 'The total of counter values for a specified time period.' }),
      ]),
    ),
    N: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({ description: 'The number of counters for a specified time period.' }),
      ]),
    ),
    Unit: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The unit of the counters.' })]),
    ),
  },
  { ref: 'SummarizedCounter', description: 'The counter that describes a DDoS attack.' },
)

export type SummarizedCounter = Static<typeof SummarizedCounterSchema>

export const SummarizedCounterListSchema = Type.Array(SummarizedCounterSchema, {
  ref: 'SummarizedCounterList',
})

export type SummarizedCounterList = Static<typeof SummarizedCounterListSchema>

export const SummarizedAttackVectorSchema = Type.Object(
  {
    VectorType: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The attack type, for example, SNMP reflection or SYN flood.' }),
    ]),
    VectorCounters: Type.Optional(
      Type.Intersect([
        SummarizedCounterListSchema,
        Type.Any({ description: 'The list of counters that describe the details of the attack.' }),
      ]),
    ),
  },
  { ref: 'SummarizedAttackVector', description: 'A summary of information about the attack.' },
)

export type SummarizedAttackVector = Static<typeof SummarizedAttackVectorSchema>

export const SummarizedAttackVectorListSchema = Type.Array(SummarizedAttackVectorSchema, {
  ref: 'SummarizedAttackVectorList',
})

export type SummarizedAttackVectorList = Static<typeof SummarizedAttackVectorListSchema>

export const SubResourceSummarySchema = Type.Object(
  {
    Type: Type.Optional(
      Type.Intersect([
        SubResourceTypeSchema,
        Type.Any({ description: 'The <code>SubResource</code> type.' }),
      ]),
    ),
    Id: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The unique identifier (ID) of the <code>SubResource</code>.' }),
      ]),
    ),
    AttackVectors: Type.Optional(
      Type.Intersect([
        SummarizedAttackVectorListSchema,
        Type.Any({ description: 'The list of attack types and associated counters.' }),
      ]),
    ),
    Counters: Type.Optional(
      Type.Intersect([
        SummarizedCounterListSchema,
        Type.Any({ description: 'The counters that describe the details of the attack.' }),
      ]),
    ),
  },
  {
    ref: 'SubResourceSummary',
    description: 'The attack information for the specified SubResource.',
  },
)

export type SubResourceSummary = Static<typeof SubResourceSummarySchema>

export const SubResourceSummaryListSchema = Type.Array(SubResourceSummarySchema, {
  ref: 'SubResourceSummaryList',
})

export type SubResourceSummaryList = Static<typeof SubResourceSummaryListSchema>

export const AttackTimestampSchema = Type.String({ ref: 'AttackTimestamp', format: 'date-time' })

export type AttackTimestamp = Static<typeof AttackTimestampSchema>

export const AttackLayerSchema = Type.Union(
  [Type.Literal('NETWORK'), Type.Literal('APPLICATION')],
  { ref: 'AttackLayer' },
)

export type AttackLayer = Static<typeof AttackLayerSchema>

export const AttackPropertyIdentifierSchema = Type.Union(
  [
    Type.Literal('DESTINATION_URL'),
    Type.Literal('REFERRER'),
    Type.Literal('SOURCE_ASN'),
    Type.Literal('SOURCE_COUNTRY'),
    Type.Literal('SOURCE_IP_ADDRESS'),
    Type.Literal('SOURCE_USER_AGENT'),
    Type.Literal('WORDPRESS_PINGBACK_REFLECTOR'),
    Type.Literal('WORDPRESS_PINGBACK_SOURCE'),
  ],
  { ref: 'AttackPropertyIdentifier' },
)

export type AttackPropertyIdentifier = Static<typeof AttackPropertyIdentifierSchema>

export const LongSchema = Type.Integer({ ref: 'Long' })

export type Long = Static<typeof LongSchema>

export const ContributorSchema = Type.Object(
  {
    Name: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            "The name of the contributor. The type of name that you'll find here depends on the <code>AttackPropertyIdentifier</code> setting in the <code>AttackProperty</code> where this contributor is defined. For example, if the <code>AttackPropertyIdentifier</code> is <code>SOURCE_COUNTRY</code>, the <code>Name</code> could be <code>United States</code>.",
        }),
      ]),
    ),
    Value: Type.Optional(
      Type.Intersect([
        LongSchema,
        Type.Any({
          description:
            'The contribution of this contributor expressed in <a>Protection</a> units. For example <code>10,000</code>.',
        }),
      ]),
    ),
  },
  { ref: 'Contributor', description: 'A contributor to the attack and their contribution. ' },
)

export type Contributor = Static<typeof ContributorSchema>

export const TopContributorsSchema = Type.Array(ContributorSchema, { ref: 'TopContributors' })

export type TopContributors = Static<typeof TopContributorsSchema>

export const UnitSchema = Type.Union(
  [Type.Literal('BITS'), Type.Literal('BYTES'), Type.Literal('PACKETS'), Type.Literal('REQUESTS')],
  { ref: 'Unit' },
)

export type Unit = Static<typeof UnitSchema>

export const AttackPropertySchema = Type.Object(
  {
    AttackLayer: Type.Optional(
      Type.Intersect([
        AttackLayerSchema,
        Type.Any({
          description:
            '<p>The type of Shield event that was observed. <code>NETWORK</code> indicates layer 3 and layer 4 events and <code>APPLICATION</code> indicates layer 7 events.</p> <p>For infrastructure layer events (L3 and L4 events), you can view metrics for top contributors in Amazon CloudWatch metrics. For more information, see <a href="https://docs.aws.amazon.com/waf/latest/developerguide/monitoring-cloudwatch.html#set-ddos-alarms">Shield metrics and alarms</a> in the <i>WAF Developer Guide</i>. </p>',
        }),
      ]),
    ),
    AttackPropertyIdentifier: Type.Optional(
      Type.Intersect([
        AttackPropertyIdentifierSchema,
        Type.Any({
          description:
            'Defines the Shield event property information that is provided. The <code>WORDPRESS_PINGBACK_REFLECTOR</code> and <code>WORDPRESS_PINGBACK_SOURCE</code> values are valid only for WordPress reflective pingback events.',
        }),
      ]),
    ),
    TopContributors: Type.Optional(
      Type.Intersect([
        TopContributorsSchema,
        Type.Any({
          description:
            'Contributor objects for the top five contributors to a Shield event. A contributor is a source of traffic that Shield Advanced identifies as responsible for some or all of an event.',
        }),
      ]),
    ),
    Unit: Type.Optional(
      Type.Intersect([
        UnitSchema,
        Type.Any({
          description:
            'The unit used for the <code>Contributor</code> <code>Value</code> property. ',
        }),
      ]),
    ),
    Total: Type.Optional(
      Type.Intersect([
        LongSchema,
        Type.Any({
          description: 'The total contributions made to this Shield event by all contributors.',
        }),
      ]),
    ),
  },
  {
    ref: 'AttackProperty',
    description: 'Details of a Shield event. This is provided as part of an <a>AttackDetail</a>.',
  },
)

export type AttackProperty = Static<typeof AttackPropertySchema>

export const AttackPropertiesSchema = Type.Array(AttackPropertySchema, { ref: 'AttackProperties' })

export type AttackProperties = Static<typeof AttackPropertiesSchema>

export const MitigationSchema = Type.Object(
  {
    MitigationName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The name of the mitigation taken for this attack.' }),
      ]),
    ),
  },
  { ref: 'Mitigation', description: 'The mitigation applied to a DDoS attack.' },
)

export type Mitigation = Static<typeof MitigationSchema>

export const MitigationListSchema = Type.Array(MitigationSchema, { ref: 'MitigationList' })

export type MitigationList = Static<typeof MitigationListSchema>

export const AttackDetailSchema = Type.Object(
  {
    AttackId: Type.Optional(
      Type.Intersect([
        AttackIdSchema,
        Type.Any({ description: 'The unique identifier (ID) of the attack.' }),
      ]),
    ),
    ResourceArn: Type.Optional(
      Type.Intersect([
        ResourceArnSchema,
        Type.Any({
          description: 'The ARN (Amazon Resource Name) of the resource that was attacked.',
        }),
      ]),
    ),
    SubResources: Type.Optional(
      Type.Intersect([
        SubResourceSummaryListSchema,
        Type.Any({
          description:
            'If applicable, additional detail about the resource being attacked, for example, IP address or URL.',
        }),
      ]),
    ),
    StartTime: Type.Optional(
      Type.Intersect([
        AttackTimestampSchema,
        Type.Any({ description: 'The time the attack started, in Unix time in seconds. ' }),
      ]),
    ),
    EndTime: Type.Optional(
      Type.Intersect([
        AttackTimestampSchema,
        Type.Any({ description: 'The time the attack ended, in Unix time in seconds. ' }),
      ]),
    ),
    AttackCounters: Type.Optional(
      Type.Intersect([
        SummarizedCounterListSchema,
        Type.Any({
          description: 'List of counters that describe the attack for the specified time period.',
        }),
      ]),
    ),
    AttackProperties: Type.Optional(
      Type.Intersect([
        AttackPropertiesSchema,
        Type.Any({
          description:
            '<p>The array of objects that provide details of the Shield event. </p> <p>For infrastructure layer events (L3 and L4 events), you can view metrics for top contributors in Amazon CloudWatch metrics. For more information, see <a href="https://docs.aws.amazon.com/waf/latest/developerguide/monitoring-cloudwatch.html#set-ddos-alarms">Shield metrics and alarms</a> in the <i>WAF Developer Guide</i>. </p>',
        }),
      ]),
    ),
    Mitigations: Type.Optional(
      Type.Intersect([
        MitigationListSchema,
        Type.Any({ description: 'List of mitigation actions taken for the attack.' }),
      ]),
    ),
  },
  { ref: 'AttackDetail', description: 'The details of a DDoS attack.' },
)

export type AttackDetail = Static<typeof AttackDetailSchema>

export const DescribeAttackResponseSchema = Type.Object(
  {
    Attack: Type.Optional(
      Type.Intersect([
        AttackDetailSchema,
        Type.Any({ description: 'The attack that you requested. ' }),
      ]),
    ),
  },
  { ref: 'DescribeAttackResponse' },
)

export type DescribeAttackResponse = Static<typeof DescribeAttackResponseSchema>

export const DescribeAttackRequestSchema = Type.Object(
  {
    AttackId: Type.Intersect([
      AttackIdSchema,
      Type.Any({ description: 'The unique identifier (ID) for the attack.' }),
    ]),
  },
  { ref: 'DescribeAttackRequest' },
)

export type DescribeAttackRequest = Static<typeof DescribeAttackRequestSchema>

export const AccessDeniedExceptionSchema = Type.Any({ ref: 'AccessDeniedException' })

export type AccessDeniedException = Static<typeof AccessDeniedExceptionSchema>

export const TimestampSchema = Type.String({ ref: 'Timestamp', format: 'date-time' })

export type Timestamp = Static<typeof TimestampSchema>

export const TimeRangeSchema = Type.Object(
  {
    FromInclusive: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The start time, in Unix time in seconds. ' }),
      ]),
    ),
    ToExclusive: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The end time, in Unix time in seconds. ' }),
      ]),
    ),
  },
  { ref: 'TimeRange', description: 'The time range. ' },
)

export type TimeRange = Static<typeof TimeRangeSchema>

export const AttackVolumeStatisticsSchema = Type.Object(
  {
    Max: Type.Intersect([
      DoubleSchema,
      Type.Any({ description: 'The maximum attack volume observed for the given unit.' }),
    ]),
  },
  {
    ref: 'AttackVolumeStatistics',
    description: 'Statistics objects for the various data types in <a>AttackVolume</a>. ',
  },
)

export type AttackVolumeStatistics = Static<typeof AttackVolumeStatisticsSchema>

export const AttackVolumeSchema = Type.Object(
  {
    BitsPerSecond: Type.Optional(
      Type.Intersect([
        AttackVolumeStatisticsSchema,
        Type.Any({
          description:
            'A statistics object that uses bits per second as the unit. This is included for network level attacks. ',
        }),
      ]),
    ),
    PacketsPerSecond: Type.Optional(
      Type.Intersect([
        AttackVolumeStatisticsSchema,
        Type.Any({
          description:
            'A statistics object that uses packets per second as the unit. This is included for network level attacks. ',
        }),
      ]),
    ),
    RequestsPerSecond: Type.Optional(
      Type.Intersect([
        AttackVolumeStatisticsSchema,
        Type.Any({
          description:
            'A statistics object that uses requests per second as the unit. This is included for application level attacks, and is only available for accounts that are subscribed to Shield Advanced.',
        }),
      ]),
    ),
  },
  {
    ref: 'AttackVolume',
    description:
      'Information about the volume of attacks during the time period, included in an <a>AttackStatisticsDataItem</a>. If the accompanying <code>AttackCount</code> in the statistics object is zero, this setting might be empty.',
  },
)

export type AttackVolume = Static<typeof AttackVolumeSchema>

export const AttackStatisticsDataItemSchema = Type.Object(
  {
    AttackVolume: Type.Optional(
      Type.Intersect([
        AttackVolumeSchema,
        Type.Any({
          description:
            'Information about the volume of attacks during the time period. If the accompanying <code>AttackCount</code> is zero, this setting might be empty.',
        }),
      ]),
    ),
    AttackCount: Type.Intersect([
      LongSchema,
      Type.Any({
        description:
          'The number of attacks detected during the time period. This is always present, but might be zero. ',
      }),
    ]),
  },
  {
    ref: 'AttackStatisticsDataItem',
    description:
      'A single attack statistics data record. This is returned by <a>DescribeAttackStatistics</a> along with a time range indicating the time period that the attack statistics apply to. ',
  },
)

export type AttackStatisticsDataItem = Static<typeof AttackStatisticsDataItemSchema>

export const AttackStatisticsDataListSchema = Type.Array(AttackStatisticsDataItemSchema, {
  ref: 'AttackStatisticsDataList',
})

export type AttackStatisticsDataList = Static<typeof AttackStatisticsDataListSchema>

export const DescribeAttackStatisticsResponseSchema = Type.Object(
  {
    TimeRange: Type.Intersect([
      TimeRangeSchema,
      Type.Any({ description: 'The time range of the attack.' }),
    ]),
    DataItems: Type.Intersect([
      AttackStatisticsDataListSchema,
      Type.Any({
        description: 'The data that describes the attacks detected during the time period.',
      }),
    ]),
  },
  { ref: 'DescribeAttackStatisticsResponse' },
)

export type DescribeAttackStatisticsResponse = Static<typeof DescribeAttackStatisticsResponseSchema>

export const DescribeAttackStatisticsRequestSchema = Type.Object(
  {},
  { ref: 'DescribeAttackStatisticsRequest' },
)

export type DescribeAttackStatisticsRequest = Static<typeof DescribeAttackStatisticsRequestSchema>

export const LogBucketListSchema = Type.Array(LogBucketSchema, {
  ref: 'LogBucketList',
  minItems: 0,
  maxItems: 10,
})

export type LogBucketList = Static<typeof LogBucketListSchema>

export const DescribeDRTAccessResponseSchema = Type.Object(
  {
    RoleArn: Type.Optional(
      Type.Intersect([
        RoleArnSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) of the role the SRT used to access your Amazon Web Services account.',
        }),
      ]),
    ),
    LogBucketList: Type.Optional(
      Type.Intersect([
        LogBucketListSchema,
        Type.Any({ description: 'The list of Amazon S3 buckets accessed by the SRT.' }),
      ]),
    ),
  },
  { ref: 'DescribeDRTAccessResponse' },
)

export type DescribeDRTAccessResponse = Static<typeof DescribeDRTAccessResponseSchema>

export const DescribeDRTAccessRequestSchema = Type.Object({}, { ref: 'DescribeDRTAccessRequest' })

export type DescribeDRTAccessRequest = Static<typeof DescribeDRTAccessRequestSchema>

export const DescribeEmergencyContactSettingsResponseSchema = Type.Object(
  {
    EmergencyContactList: Type.Optional(
      Type.Intersect([
        EmergencyContactListSchema,
        Type.Any({
          description:
            'A list of email addresses and phone numbers that the Shield Response Team (SRT) can use to contact you if you have proactive engagement enabled, for escalations to the SRT and to initiate proactive customer support.',
        }),
      ]),
    ),
  },
  { ref: 'DescribeEmergencyContactSettingsResponse' },
)

export type DescribeEmergencyContactSettingsResponse = Static<
  typeof DescribeEmergencyContactSettingsResponseSchema
>

export const DescribeEmergencyContactSettingsRequestSchema = Type.Object(
  {},
  { ref: 'DescribeEmergencyContactSettingsRequest' },
)

export type DescribeEmergencyContactSettingsRequest = Static<
  typeof DescribeEmergencyContactSettingsRequestSchema
>

export const HealthCheckIdSchema = Type.String({ ref: 'HealthCheckId' })

export type HealthCheckId = Static<typeof HealthCheckIdSchema>

export const HealthCheckIdsSchema = Type.Array(HealthCheckIdSchema, { ref: 'HealthCheckIds' })

export type HealthCheckIds = Static<typeof HealthCheckIdsSchema>

export const ApplicationLayerAutomaticResponseStatusSchema = Type.Union(
  [Type.Literal('ENABLED'), Type.Literal('DISABLED')],
  { ref: 'ApplicationLayerAutomaticResponseStatus' },
)

export type ApplicationLayerAutomaticResponseStatus = Static<
  typeof ApplicationLayerAutomaticResponseStatusSchema
>

export const BlockActionSchema = Type.Object(
  {},
  {
    ref: 'BlockAction',
    description:
      '<p>Specifies that Shield Advanced should configure its WAF rules with the WAF <code>Block</code> action. </p> <p>This is only used in the context of the <code>ResponseAction</code> setting. </p> <p>JSON specification: <code>"Block": {}</code> </p>',
  },
)

export type BlockAction = Static<typeof BlockActionSchema>

export const CountActionSchema = Type.Object(
  {},
  {
    ref: 'CountAction',
    description:
      '<p>Specifies that Shield Advanced should configure its WAF rules with the WAF <code>Count</code> action. </p> <p>This is only used in the context of the <code>ResponseAction</code> setting. </p> <p>JSON specification: <code>"Count": {}</code> </p>',
  },
)

export type CountAction = Static<typeof CountActionSchema>

export const ResponseActionSchema = Type.Object(
  {
    Block: Type.Optional(
      Type.Intersect([
        BlockActionSchema,
        Type.Any({
          description:
            '<p>Specifies that Shield Advanced should configure its WAF rules with the WAF <code>Block</code> action. </p> <p>You must specify exactly one action, either <code>Block</code> or <code>Count</code>.</p>',
        }),
      ]),
    ),
    Count: Type.Optional(
      Type.Intersect([
        CountActionSchema,
        Type.Any({
          description:
            '<p>Specifies that Shield Advanced should configure its WAF rules with the WAF <code>Count</code> action. </p> <p>You must specify exactly one action, either <code>Block</code> or <code>Count</code>.</p>',
        }),
      ]),
    ),
  },
  {
    ref: 'ResponseAction',
    description:
      'Specifies the action setting that Shield Advanced should use in the WAF rules that it creates on behalf of the protected resource in response to DDoS attacks. You specify this as part of the configuration for the automatic application layer DDoS mitigation feature, when you enable or update automatic mitigation. Shield Advanced creates the WAF rules in a Shield Advanced-managed rule group, inside the web ACL that you have associated with the resource. ',
  },
)

export type ResponseAction = Static<typeof ResponseActionSchema>

export const ApplicationLayerAutomaticResponseConfigurationSchema = Type.Object(
  {
    Status: Type.Intersect([
      ApplicationLayerAutomaticResponseStatusSchema,
      Type.Any({
        description:
          'Indicates whether automatic application layer DDoS mitigation is enabled for the protection. ',
      }),
    ]),
    Action: Type.Intersect([
      ResponseActionSchema,
      Type.Any({
        description:
          'Specifies the action setting that Shield Advanced should use in the WAF rules that it creates on behalf of the protected resource in response to DDoS attacks. You specify this as part of the configuration for the automatic application layer DDoS mitigation feature, when you enable or update automatic mitigation. Shield Advanced creates the WAF rules in a Shield Advanced-managed rule group, inside the web ACL that you have associated with the resource. ',
      }),
    ]),
  },
  {
    ref: 'ApplicationLayerAutomaticResponseConfiguration',
    description:
      'The automatic application layer DDoS mitigation settings for a <a>Protection</a>. This configuration determines whether Shield Advanced automatically manages rules in the web ACL in order to respond to application layer events that Shield Advanced determines to be DDoS attacks. ',
  },
)

export type ApplicationLayerAutomaticResponseConfiguration = Static<
  typeof ApplicationLayerAutomaticResponseConfigurationSchema
>

export const ProtectionSchema = Type.Object(
  {
    Id: Type.Optional(
      Type.Intersect([
        ProtectionIdSchema,
        Type.Any({ description: 'The unique identifier (ID) of the protection.' }),
      ]),
    ),
    Name: Type.Optional(
      Type.Intersect([
        ProtectionNameSchema,
        Type.Any({
          description:
            'The name of the protection. For example, <code>My CloudFront distributions</code>.',
        }),
      ]),
    ),
    ResourceArn: Type.Optional(
      Type.Intersect([
        ResourceArnSchema,
        Type.Any({
          description:
            'The ARN (Amazon Resource Name) of the Amazon Web Services resource that is protected.',
        }),
      ]),
    ),
    HealthCheckIds: Type.Optional(
      Type.Intersect([
        HealthCheckIdsSchema,
        Type.Any({
          description:
            "The unique identifier (ID) for the Route 53 health check that's associated with the protection. ",
        }),
      ]),
    ),
    ProtectionArn: Type.Optional(
      Type.Intersect([
        ResourceArnSchema,
        Type.Any({ description: 'The ARN (Amazon Resource Name) of the protection.' }),
      ]),
    ),
    ApplicationLayerAutomaticResponseConfiguration: Type.Optional(
      Type.Intersect([
        ApplicationLayerAutomaticResponseConfigurationSchema,
        Type.Any({
          description:
            'The automatic application layer DDoS mitigation settings for the protection. This configuration determines whether Shield Advanced automatically manages rules in the web ACL in order to respond to application layer events that Shield Advanced determines to be DDoS attacks. ',
        }),
      ]),
    ),
  },
  {
    ref: 'Protection',
    description: 'An object that represents a resource that is under DDoS protection.',
  },
)

export type Protection = Static<typeof ProtectionSchema>

export const DescribeProtectionResponseSchema = Type.Object(
  {
    Protection: Type.Optional(
      Type.Intersect([
        ProtectionSchema,
        Type.Any({ description: 'The <a>Protection</a> that you requested. ' }),
      ]),
    ),
  },
  { ref: 'DescribeProtectionResponse' },
)

export type DescribeProtectionResponse = Static<typeof DescribeProtectionResponseSchema>

export const DescribeProtectionRequestSchema = Type.Object(
  {
    ProtectionId: Type.Optional(
      Type.Intersect([
        ProtectionIdSchema,
        Type.Any({
          description:
            'The unique identifier (ID) for the <a>Protection</a> object to describe. You must provide either the <code>ResourceArn</code> of the protected resource or the <code>ProtectionID</code> of the protection, but not both.',
        }),
      ]),
    ),
    ResourceArn: Type.Optional(
      Type.Intersect([
        ResourceArnSchema,
        Type.Any({
          description:
            'The ARN (Amazon Resource Name) of the protected Amazon Web Services resource. You must provide either the <code>ResourceArn</code> of the protected resource or the <code>ProtectionID</code> of the protection, but not both.',
        }),
      ]),
    ),
  },
  { ref: 'DescribeProtectionRequest' },
)

export type DescribeProtectionRequest = Static<typeof DescribeProtectionRequestSchema>

export const ProtectionGroupSchema = Type.Object(
  {
    ProtectionGroupId: Type.Intersect([
      ProtectionGroupIdSchema,
      Type.Any({
        description:
          'The name of the protection group. You use this to identify the protection group in lists and to manage the protection group, for example to update, delete, or describe it. ',
      }),
    ]),
    Aggregation: Type.Intersect([
      ProtectionGroupAggregationSchema,
      Type.Any({
        description:
          "<p>Defines how Shield combines resource data for the group in order to detect, mitigate, and report events.</p> <ul> <li> <p>Sum - Use the total traffic across the group. This is a good choice for most cases. Examples include Elastic IP addresses for EC2 instances that scale manually or automatically.</p> </li> <li> <p>Mean - Use the average of the traffic across the group. This is a good choice for resources that share traffic uniformly. Examples include accelerators and load balancers.</p> </li> <li> <p>Max - Use the highest traffic from each resource. This is useful for resources that don't share traffic and for resources that share that traffic in a non-uniform way. Examples include Amazon CloudFront distributions and origin resources for CloudFront distributions.</p> </li> </ul>",
      }),
    ]),
    Pattern: Type.Intersect([
      ProtectionGroupPatternSchema,
      Type.Any({
        description:
          'The criteria to use to choose the protected resources for inclusion in the group. You can include all resources that have protections, provide a list of resource ARNs (Amazon Resource Names), or include all resources of a specified resource type.',
      }),
    ]),
    ResourceType: Type.Optional(
      Type.Intersect([
        ProtectedResourceTypeSchema,
        Type.Any({
          description:
            'The resource type to include in the protection group. All protected resources of this type are included in the protection group. You must set this when you set <code>Pattern</code> to <code>BY_RESOURCE_TYPE</code> and you must not set it for any other <code>Pattern</code> setting. ',
        }),
      ]),
    ),
    Members: Type.Intersect([
      ProtectionGroupMembersSchema,
      Type.Any({
        description:
          'The ARNs (Amazon Resource Names) of the resources to include in the protection group. You must set this when you set <code>Pattern</code> to <code>ARBITRARY</code> and you must not set it for any other <code>Pattern</code> setting. ',
      }),
    ]),
    ProtectionGroupArn: Type.Optional(
      Type.Intersect([
        ResourceArnSchema,
        Type.Any({ description: 'The ARN (Amazon Resource Name) of the protection group.' }),
      ]),
    ),
  },
  {
    ref: 'ProtectionGroup',
    description:
      'A grouping of protected resources that you and Shield Advanced can monitor as a collective. This resource grouping improves the accuracy of detection and reduces false positives. ',
  },
)

export type ProtectionGroup = Static<typeof ProtectionGroupSchema>

export const DescribeProtectionGroupResponseSchema = Type.Object(
  {
    ProtectionGroup: Type.Intersect([
      ProtectionGroupSchema,
      Type.Any({
        description:
          'A grouping of protected resources that you and Shield Advanced can monitor as a collective. This resource grouping improves the accuracy of detection and reduces false positives. ',
      }),
    ]),
  },
  { ref: 'DescribeProtectionGroupResponse' },
)

export type DescribeProtectionGroupResponse = Static<typeof DescribeProtectionGroupResponseSchema>

export const DescribeProtectionGroupRequestSchema = Type.Object(
  {
    ProtectionGroupId: Type.Intersect([
      ProtectionGroupIdSchema,
      Type.Any({
        description:
          'The name of the protection group. You use this to identify the protection group in lists and to manage the protection group, for example to update, delete, or describe it. ',
      }),
    ]),
  },
  { ref: 'DescribeProtectionGroupRequest' },
)

export type DescribeProtectionGroupRequest = Static<typeof DescribeProtectionGroupRequestSchema>

export const DurationInSecondsSchema = Type.Integer({ ref: 'DurationInSeconds', minimum: 0 })

export type DurationInSeconds = Static<typeof DurationInSecondsSchema>

export const AutoRenewSchema = Type.Union([Type.Literal('ENABLED'), Type.Literal('DISABLED')], {
  ref: 'AutoRenew',
})

export type AutoRenew = Static<typeof AutoRenewSchema>

export const LimitSchema = Type.Object(
  {
    Type: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The type of protection.' })]),
    ),
    Max: Type.Optional(
      Type.Intersect([
        LongSchema,
        Type.Any({
          description:
            'The maximum number of protections that can be created for the specified <code>Type</code>.',
        }),
      ]),
    ),
  },
  { ref: 'Limit', description: 'Specifies how many protections of a given type you can create.' },
)

export type Limit = Static<typeof LimitSchema>

export const LimitsSchema = Type.Array(LimitSchema, { ref: 'Limits' })

export type Limits = Static<typeof LimitsSchema>

export const ProactiveEngagementStatusSchema = Type.Union(
  [Type.Literal('ENABLED'), Type.Literal('DISABLED'), Type.Literal('PENDING')],
  { ref: 'ProactiveEngagementStatus' },
)

export type ProactiveEngagementStatus = Static<typeof ProactiveEngagementStatusSchema>

export const ProtectionLimitsSchema = Type.Object(
  {
    ProtectedResourceTypeLimits: Type.Intersect([
      LimitsSchema,
      Type.Any({
        description: 'The maximum number of resource types that you can specify in a protection.',
      }),
    ]),
  },
  {
    ref: 'ProtectionLimits',
    description: 'Limits settings on protections for your subscription. ',
  },
)

export type ProtectionLimits = Static<typeof ProtectionLimitsSchema>

export const ProtectionGroupArbitraryPatternLimitsSchema = Type.Object(
  {
    MaxMembers: Type.Intersect([
      LongSchema,
      Type.Any({
        description:
          'The maximum number of resources you can specify for a single arbitrary pattern in a protection group.',
      }),
    ]),
  },
  {
    ref: 'ProtectionGroupArbitraryPatternLimits',
    description: 'Limits settings on protection groups with arbitrary pattern type. ',
  },
)

export type ProtectionGroupArbitraryPatternLimits = Static<
  typeof ProtectionGroupArbitraryPatternLimitsSchema
>

export const ProtectionGroupPatternTypeLimitsSchema = Type.Object(
  {
    ArbitraryPatternLimits: Type.Intersect([
      ProtectionGroupArbitraryPatternLimitsSchema,
      Type.Any({
        description: 'Limits settings on protection groups with arbitrary pattern type. ',
      }),
    ]),
  },
  {
    ref: 'ProtectionGroupPatternTypeLimits',
    description: 'Limits settings by pattern type in the protection groups for your subscription. ',
  },
)

export type ProtectionGroupPatternTypeLimits = Static<typeof ProtectionGroupPatternTypeLimitsSchema>

export const ProtectionGroupLimitsSchema = Type.Object(
  {
    MaxProtectionGroups: Type.Intersect([
      LongSchema,
      Type.Any({
        description: 'The maximum number of protection groups that you can have at one time. ',
      }),
    ]),
    PatternTypeLimits: Type.Intersect([
      ProtectionGroupPatternTypeLimitsSchema,
      Type.Any({
        description:
          'Limits settings by pattern type in the protection groups for your subscription. ',
      }),
    ]),
  },
  {
    ref: 'ProtectionGroupLimits',
    description: 'Limits settings on protection groups for your subscription. ',
  },
)

export type ProtectionGroupLimits = Static<typeof ProtectionGroupLimitsSchema>

export const SubscriptionLimitsSchema = Type.Object(
  {
    ProtectionLimits: Type.Intersect([
      ProtectionLimitsSchema,
      Type.Any({ description: 'Limits settings on protections for your subscription. ' }),
    ]),
    ProtectionGroupLimits: Type.Intersect([
      ProtectionGroupLimitsSchema,
      Type.Any({ description: 'Limits settings on protection groups for your subscription. ' }),
    ]),
  },
  { ref: 'SubscriptionLimits', description: 'Limits settings for your subscription. ' },
)

export type SubscriptionLimits = Static<typeof SubscriptionLimitsSchema>

export const SubscriptionSchema = Type.Object(
  {
    StartTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The start time of the subscription, in Unix time in seconds. ' }),
      ]),
    ),
    EndTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The date and time your subscription will end.' }),
      ]),
    ),
    TimeCommitmentInSeconds: Type.Optional(
      Type.Intersect([
        DurationInSecondsSchema,
        Type.Any({
          description:
            'The length, in seconds, of the Shield Advanced subscription for the account.',
        }),
      ]),
    ),
    AutoRenew: Type.Optional(
      Type.Intersect([
        AutoRenewSchema,
        Type.Any({
          description:
            '<p>If <code>ENABLED</code>, the subscription will be automatically renewed at the end of the existing subscription period.</p> <p>When you initally create a subscription, <code>AutoRenew</code> is set to <code>ENABLED</code>. You can change this by submitting an <code>UpdateSubscription</code> request. If the <code>UpdateSubscription</code> request does not included a value for <code>AutoRenew</code>, the existing value for <code>AutoRenew</code> remains unchanged.</p>',
        }),
      ]),
    ),
    Limits: Type.Optional(
      Type.Intersect([
        LimitsSchema,
        Type.Any({ description: 'Specifies how many protections of a given type you can create.' }),
      ]),
    ),
    ProactiveEngagementStatus: Type.Optional(
      Type.Intersect([
        ProactiveEngagementStatusSchema,
        Type.Any({
          description:
            '<p>If <code>ENABLED</code>, the Shield Response Team (SRT) will use email and phone to notify contacts about escalations to the SRT and to initiate proactive customer support.</p> <p>If <code>PENDING</code>, you have requested proactive engagement and the request is pending. The status changes to <code>ENABLED</code> when your request is fully processed.</p> <p>If <code>DISABLED</code>, the SRT will not proactively notify contacts about escalations or to initiate proactive customer support. </p>',
        }),
      ]),
    ),
    SubscriptionLimits: Type.Intersect([
      SubscriptionLimitsSchema,
      Type.Any({ description: 'Limits settings for your subscription. ' }),
    ]),
    SubscriptionArn: Type.Optional(
      Type.Intersect([
        ResourceArnSchema,
        Type.Any({ description: 'The ARN (Amazon Resource Name) of the subscription.' }),
      ]),
    ),
  },
  {
    ref: 'Subscription',
    description: 'Information about the Shield Advanced subscription for an account.',
  },
)

export type Subscription = Static<typeof SubscriptionSchema>

export const DescribeSubscriptionResponseSchema = Type.Object(
  {
    Subscription: Type.Optional(
      Type.Intersect([
        SubscriptionSchema,
        Type.Any({ description: 'The Shield Advanced subscription details for an account.' }),
      ]),
    ),
  },
  { ref: 'DescribeSubscriptionResponse' },
)

export type DescribeSubscriptionResponse = Static<typeof DescribeSubscriptionResponseSchema>

export const DescribeSubscriptionRequestSchema = Type.Object(
  {},
  { ref: 'DescribeSubscriptionRequest' },
)

export type DescribeSubscriptionRequest = Static<typeof DescribeSubscriptionRequestSchema>

export const DisableApplicationLayerAutomaticResponseResponseSchema = Type.Object(
  {},
  { ref: 'DisableApplicationLayerAutomaticResponseResponse' },
)

export type DisableApplicationLayerAutomaticResponseResponse = Static<
  typeof DisableApplicationLayerAutomaticResponseResponseSchema
>

export const DisableApplicationLayerAutomaticResponseRequestSchema = Type.Object(
  {
    ResourceArn: Type.Intersect([
      ResourceArnSchema,
      Type.Any({ description: 'The ARN (Amazon Resource Name) of the protected resource.' }),
    ]),
  },
  { ref: 'DisableApplicationLayerAutomaticResponseRequest' },
)

export type DisableApplicationLayerAutomaticResponseRequest = Static<
  typeof DisableApplicationLayerAutomaticResponseRequestSchema
>

export const DisableProactiveEngagementResponseSchema = Type.Object(
  {},
  { ref: 'DisableProactiveEngagementResponse' },
)

export type DisableProactiveEngagementResponse = Static<
  typeof DisableProactiveEngagementResponseSchema
>

export const DisableProactiveEngagementRequestSchema = Type.Object(
  {},
  { ref: 'DisableProactiveEngagementRequest' },
)

export type DisableProactiveEngagementRequest = Static<
  typeof DisableProactiveEngagementRequestSchema
>

export const DisassociateDRTLogBucketResponseSchema = Type.Object(
  {},
  { ref: 'DisassociateDRTLogBucketResponse' },
)

export type DisassociateDRTLogBucketResponse = Static<typeof DisassociateDRTLogBucketResponseSchema>

export const DisassociateDRTLogBucketRequestSchema = Type.Object(
  {
    LogBucket: Type.Intersect([
      LogBucketSchema,
      Type.Any({
        description: 'The Amazon S3 bucket that contains the logs that you want to share.',
      }),
    ]),
  },
  { ref: 'DisassociateDRTLogBucketRequest' },
)

export type DisassociateDRTLogBucketRequest = Static<typeof DisassociateDRTLogBucketRequestSchema>

export const DisassociateDRTRoleResponseSchema = Type.Object(
  {},
  { ref: 'DisassociateDRTRoleResponse' },
)

export type DisassociateDRTRoleResponse = Static<typeof DisassociateDRTRoleResponseSchema>

export const DisassociateDRTRoleRequestSchema = Type.Object(
  {},
  { ref: 'DisassociateDRTRoleRequest' },
)

export type DisassociateDRTRoleRequest = Static<typeof DisassociateDRTRoleRequestSchema>

export const DisassociateHealthCheckResponseSchema = Type.Object(
  {},
  { ref: 'DisassociateHealthCheckResponse' },
)

export type DisassociateHealthCheckResponse = Static<typeof DisassociateHealthCheckResponseSchema>

export const DisassociateHealthCheckRequestSchema = Type.Object(
  {
    ProtectionId: Type.Intersect([
      ProtectionIdSchema,
      Type.Any({
        description:
          'The unique identifier (ID) for the <a>Protection</a> object to remove the health check association from. ',
      }),
    ]),
    HealthCheckArn: Type.Intersect([
      HealthCheckArnSchema,
      Type.Any({
        description:
          'The Amazon Resource Name (ARN) of the health check that is associated with the protection.',
      }),
    ]),
  },
  { ref: 'DisassociateHealthCheckRequest' },
)

export type DisassociateHealthCheckRequest = Static<typeof DisassociateHealthCheckRequestSchema>

export const EnableApplicationLayerAutomaticResponseResponseSchema = Type.Object(
  {},
  { ref: 'EnableApplicationLayerAutomaticResponseResponse' },
)

export type EnableApplicationLayerAutomaticResponseResponse = Static<
  typeof EnableApplicationLayerAutomaticResponseResponseSchema
>

export const EnableApplicationLayerAutomaticResponseRequestSchema = Type.Object(
  {
    ResourceArn: Type.Intersect([
      ResourceArnSchema,
      Type.Any({ description: 'The ARN (Amazon Resource Name) of the protected resource.' }),
    ]),
    Action: Type.Intersect([
      ResponseActionSchema,
      Type.Any({
        description:
          'Specifies the action setting that Shield Advanced should use in the WAF rules that it creates on behalf of the protected resource in response to DDoS attacks. You specify this as part of the configuration for the automatic application layer DDoS mitigation feature, when you enable or update automatic mitigation. Shield Advanced creates the WAF rules in a Shield Advanced-managed rule group, inside the web ACL that you have associated with the resource. ',
      }),
    ]),
  },
  { ref: 'EnableApplicationLayerAutomaticResponseRequest' },
)

export type EnableApplicationLayerAutomaticResponseRequest = Static<
  typeof EnableApplicationLayerAutomaticResponseRequestSchema
>

export const EnableProactiveEngagementResponseSchema = Type.Object(
  {},
  { ref: 'EnableProactiveEngagementResponse' },
)

export type EnableProactiveEngagementResponse = Static<
  typeof EnableProactiveEngagementResponseSchema
>

export const EnableProactiveEngagementRequestSchema = Type.Object(
  {},
  { ref: 'EnableProactiveEngagementRequest' },
)

export type EnableProactiveEngagementRequest = Static<typeof EnableProactiveEngagementRequestSchema>

export const SubscriptionStateSchema = Type.Union(
  [Type.Literal('ACTIVE'), Type.Literal('INACTIVE')],
  { ref: 'SubscriptionState' },
)

export type SubscriptionState = Static<typeof SubscriptionStateSchema>

export const GetSubscriptionStateResponseSchema = Type.Object(
  {
    SubscriptionState: Type.Intersect([
      SubscriptionStateSchema,
      Type.Any({ description: 'The status of the subscription.' }),
    ]),
  },
  { ref: 'GetSubscriptionStateResponse' },
)

export type GetSubscriptionStateResponse = Static<typeof GetSubscriptionStateResponseSchema>

export const GetSubscriptionStateRequestSchema = Type.Object(
  {},
  { ref: 'GetSubscriptionStateRequest' },
)

export type GetSubscriptionStateRequest = Static<typeof GetSubscriptionStateRequestSchema>

export const AttackVectorDescriptionSchema = Type.Object(
  {
    VectorType: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          '<p>The attack type. Valid values:</p> <ul> <li> <p>UDP_TRAFFIC</p> </li> <li> <p>UDP_FRAGMENT</p> </li> <li> <p>GENERIC_UDP_REFLECTION</p> </li> <li> <p>DNS_REFLECTION</p> </li> <li> <p>NTP_REFLECTION</p> </li> <li> <p>CHARGEN_REFLECTION</p> </li> <li> <p>SSDP_REFLECTION</p> </li> <li> <p>PORT_MAPPER</p> </li> <li> <p>RIP_REFLECTION</p> </li> <li> <p>SNMP_REFLECTION</p> </li> <li> <p>MSSQL_REFLECTION</p> </li> <li> <p>NET_BIOS_REFLECTION</p> </li> <li> <p>SYN_FLOOD</p> </li> <li> <p>ACK_FLOOD</p> </li> <li> <p>REQUEST_FLOOD</p> </li> <li> <p>HTTP_REFLECTION</p> </li> <li> <p>UDS_REFLECTION</p> </li> <li> <p>MEMCACHED_REFLECTION</p> </li> </ul>',
      }),
    ]),
  },
  { ref: 'AttackVectorDescription', description: 'Describes the attack.' },
)

export type AttackVectorDescription = Static<typeof AttackVectorDescriptionSchema>

export const AttackVectorDescriptionListSchema = Type.Array(AttackVectorDescriptionSchema, {
  ref: 'AttackVectorDescriptionList',
})

export type AttackVectorDescriptionList = Static<typeof AttackVectorDescriptionListSchema>

export const AttackSummarySchema = Type.Object(
  {
    AttackId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The unique identifier (ID) of the attack.' }),
      ]),
    ),
    ResourceArn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: 'The ARN (Amazon Resource Name) of the resource that was attacked.',
        }),
      ]),
    ),
    StartTime: Type.Optional(
      Type.Intersect([
        AttackTimestampSchema,
        Type.Any({ description: 'The start time of the attack, in Unix time in seconds. ' }),
      ]),
    ),
    EndTime: Type.Optional(
      Type.Intersect([
        AttackTimestampSchema,
        Type.Any({ description: 'The end time of the attack, in Unix time in seconds. ' }),
      ]),
    ),
    AttackVectors: Type.Optional(
      Type.Intersect([
        AttackVectorDescriptionListSchema,
        Type.Any({ description: 'The list of attacks for a specified time period.' }),
      ]),
    ),
  },
  { ref: 'AttackSummary', description: 'Summarizes all DDoS attacks for a specified time period.' },
)

export type AttackSummary = Static<typeof AttackSummarySchema>

export const AttackSummariesSchema = Type.Array(AttackSummarySchema, { ref: 'AttackSummaries' })

export type AttackSummaries = Static<typeof AttackSummariesSchema>

export const TokenSchema = Type.String({
  ref: 'Token',
  pattern: '^.*$',
  minLength: 1,
  maxLength: 4096,
})

export type Token = Static<typeof TokenSchema>

export const ListAttacksResponseSchema = Type.Object(
  {
    AttackSummaries: Type.Optional(
      Type.Intersect([
        AttackSummariesSchema,
        Type.Any({ description: 'The attack information for the specified time range.' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        TokenSchema,
        Type.Any({
          description:
            '<p>When you request a list of objects from Shield Advanced, if the response does not include all of the remaining available objects, Shield Advanced includes a <code>NextToken</code> value in the response. You can retrieve the next batch of objects by requesting the list again and providing the token that was returned by the prior call in your request. </p> <p>You can indicate the maximum number of objects that you want Shield Advanced to return for a single call with the <code>MaxResults</code> setting. Shield Advanced will not return more than <code>MaxResults</code> objects, but may return fewer, even if more objects are still available.</p> <p>Whenever more objects remain that Shield Advanced has not yet returned to you, the response will include a <code>NextToken</code> value.</p>',
        }),
      ]),
    ),
  },
  { ref: 'ListAttacksResponse' },
)

export type ListAttacksResponse = Static<typeof ListAttacksResponseSchema>

export const ResourceArnFilterListSchema = Type.Array(ResourceArnSchema, {
  ref: 'ResourceArnFilterList',
})

export type ResourceArnFilterList = Static<typeof ResourceArnFilterListSchema>

export const MaxResultsSchema = Type.Integer({ ref: 'MaxResults', minimum: 0, maximum: 10000 })

export type MaxResults = Static<typeof MaxResultsSchema>

export const ListAttacksRequestSchema = Type.Object(
  {
    ResourceArns: Type.Optional(
      Type.Intersect([
        ResourceArnFilterListSchema,
        Type.Any({
          description:
            'The ARNs (Amazon Resource Names) of the resources that were attacked. If you leave this blank, all applicable resources for this account will be included.',
        }),
      ]),
    ),
    StartTime: Type.Optional(
      Type.Intersect([
        TimeRangeSchema,
        Type.Any({
          description:
            'The start of the time period for the attacks. This is a <code>timestamp</code> type. The request syntax listing for this call indicates a <code>number</code> type, but you can provide the time in any valid <a href="https://docs.aws.amazon.com/cli/latest/userguide/cli-usage-parameters-types.html#parameter-type-timestamp">timestamp format</a> setting. ',
        }),
      ]),
    ),
    EndTime: Type.Optional(
      Type.Intersect([
        TimeRangeSchema,
        Type.Any({
          description:
            'The end of the time period for the attacks. This is a <code>timestamp</code> type. The request syntax listing for this call indicates a <code>number</code> type, but you can provide the time in any valid <a href="https://docs.aws.amazon.com/cli/latest/userguide/cli-usage-parameters-types.html#parameter-type-timestamp">timestamp format</a> setting. ',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        TokenSchema,
        Type.Any({
          description:
            '<p>When you request a list of objects from Shield Advanced, if the response does not include all of the remaining available objects, Shield Advanced includes a <code>NextToken</code> value in the response. You can retrieve the next batch of objects by requesting the list again and providing the token that was returned by the prior call in your request. </p> <p>You can indicate the maximum number of objects that you want Shield Advanced to return for a single call with the <code>MaxResults</code> setting. Shield Advanced will not return more than <code>MaxResults</code> objects, but may return fewer, even if more objects are still available.</p> <p>Whenever more objects remain that Shield Advanced has not yet returned to you, the response will include a <code>NextToken</code> value.</p> <p>On your first call to a list operation, leave this setting empty.</p>',
        }),
      ]),
    ),
    MaxResults: Type.Optional(
      Type.Intersect([
        MaxResultsSchema,
        Type.Any({
          description:
            '<p>The greatest number of objects that you want Shield Advanced to return to the list request. Shield Advanced might return fewer objects than you indicate in this setting, even if more objects are available. If there are more objects remaining, Shield Advanced will always also return a <code>NextToken</code> value in the response.</p> <p>The default setting is 20.</p>',
        }),
      ]),
    ),
  },
  { ref: 'ListAttacksRequest' },
)

export type ListAttacksRequest = Static<typeof ListAttacksRequestSchema>

export const ProtectionGroupsSchema = Type.Array(ProtectionGroupSchema, { ref: 'ProtectionGroups' })

export type ProtectionGroups = Static<typeof ProtectionGroupsSchema>

export const ListProtectionGroupsResponseSchema = Type.Object(
  {
    ProtectionGroups: Type.Intersect([ProtectionGroupsSchema, Type.Any({ description: '<p/>' })]),
    NextToken: Type.Optional(
      Type.Intersect([
        TokenSchema,
        Type.Any({
          description:
            '<p>When you request a list of objects from Shield Advanced, if the response does not include all of the remaining available objects, Shield Advanced includes a <code>NextToken</code> value in the response. You can retrieve the next batch of objects by requesting the list again and providing the token that was returned by the prior call in your request. </p> <p>You can indicate the maximum number of objects that you want Shield Advanced to return for a single call with the <code>MaxResults</code> setting. Shield Advanced will not return more than <code>MaxResults</code> objects, but may return fewer, even if more objects are still available.</p> <p>Whenever more objects remain that Shield Advanced has not yet returned to you, the response will include a <code>NextToken</code> value.</p>',
        }),
      ]),
    ),
  },
  { ref: 'ListProtectionGroupsResponse' },
)

export type ListProtectionGroupsResponse = Static<typeof ListProtectionGroupsResponseSchema>

export const ProtectionGroupIdFiltersSchema = Type.Array(ProtectionGroupIdSchema, {
  ref: 'ProtectionGroupIdFilters',
  minItems: 1,
  maxItems: 1,
})

export type ProtectionGroupIdFilters = Static<typeof ProtectionGroupIdFiltersSchema>

export const ProtectionGroupPatternFiltersSchema = Type.Array(ProtectionGroupPatternSchema, {
  ref: 'ProtectionGroupPatternFilters',
  minItems: 1,
  maxItems: 1,
})

export type ProtectionGroupPatternFilters = Static<typeof ProtectionGroupPatternFiltersSchema>

export const ProtectedResourceTypeFiltersSchema = Type.Array(ProtectedResourceTypeSchema, {
  ref: 'ProtectedResourceTypeFilters',
  minItems: 1,
  maxItems: 1,
})

export type ProtectedResourceTypeFilters = Static<typeof ProtectedResourceTypeFiltersSchema>

export const ProtectionGroupAggregationFiltersSchema = Type.Array(
  ProtectionGroupAggregationSchema,
  { ref: 'ProtectionGroupAggregationFilters', minItems: 1, maxItems: 1 },
)

export type ProtectionGroupAggregationFilters = Static<
  typeof ProtectionGroupAggregationFiltersSchema
>

export const InclusionProtectionGroupFiltersSchema = Type.Object(
  {
    ProtectionGroupIds: Type.Optional(
      Type.Intersect([
        ProtectionGroupIdFiltersSchema,
        Type.Any({ description: 'The ID of the protection group that you want to retrieve. ' }),
      ]),
    ),
    Patterns: Type.Optional(
      Type.Intersect([
        ProtectionGroupPatternFiltersSchema,
        Type.Any({
          description:
            'The pattern specification of the protection groups that you want to retrieve. ',
        }),
      ]),
    ),
    ResourceTypes: Type.Optional(
      Type.Intersect([
        ProtectedResourceTypeFiltersSchema,
        Type.Any({
          description:
            "The resource type configuration of the protection groups that you want to retrieve. In the protection group configuration, you specify the resource type when you set the group's <code>Pattern</code> to <code>BY_RESOURCE_TYPE</code>. ",
        }),
      ]),
    ),
    Aggregations: Type.Optional(
      Type.Intersect([
        ProtectionGroupAggregationFiltersSchema,
        Type.Any({
          description:
            'The aggregation setting of the protection groups that you want to retrieve. ',
        }),
      ]),
    ),
  },
  {
    ref: 'InclusionProtectionGroupFilters',
    description:
      'Narrows the set of protection groups that the call retrieves. You can retrieve a single protection group by its name and you can retrieve all protection groups that are configured with a specific pattern, aggregation, or resource type. You can provide up to one criteria per filter type. Shield Advanced returns the protection groups that exactly match all of the search criteria that you provide.',
  },
)

export type InclusionProtectionGroupFilters = Static<typeof InclusionProtectionGroupFiltersSchema>

export const ListProtectionGroupsRequestSchema = Type.Object(
  {
    NextToken: Type.Optional(
      Type.Intersect([
        TokenSchema,
        Type.Any({
          description:
            '<p>When you request a list of objects from Shield Advanced, if the response does not include all of the remaining available objects, Shield Advanced includes a <code>NextToken</code> value in the response. You can retrieve the next batch of objects by requesting the list again and providing the token that was returned by the prior call in your request. </p> <p>You can indicate the maximum number of objects that you want Shield Advanced to return for a single call with the <code>MaxResults</code> setting. Shield Advanced will not return more than <code>MaxResults</code> objects, but may return fewer, even if more objects are still available.</p> <p>Whenever more objects remain that Shield Advanced has not yet returned to you, the response will include a <code>NextToken</code> value.</p> <p>On your first call to a list operation, leave this setting empty.</p>',
        }),
      ]),
    ),
    MaxResults: Type.Optional(
      Type.Intersect([
        MaxResultsSchema,
        Type.Any({
          description:
            '<p>The greatest number of objects that you want Shield Advanced to return to the list request. Shield Advanced might return fewer objects than you indicate in this setting, even if more objects are available. If there are more objects remaining, Shield Advanced will always also return a <code>NextToken</code> value in the response.</p> <p>The default setting is 20.</p>',
        }),
      ]),
    ),
    InclusionFilters: Type.Optional(
      Type.Intersect([
        InclusionProtectionGroupFiltersSchema,
        Type.Any({
          description:
            'Narrows the set of protection groups that the call retrieves. You can retrieve a single protection group by its name and you can retrieve all protection groups that are configured with specific pattern or aggregation settings. You can provide up to one criteria per filter type. Shield Advanced returns the protection groups that exactly match all of the search criteria that you provide.',
        }),
      ]),
    ),
  },
  { ref: 'ListProtectionGroupsRequest' },
)

export type ListProtectionGroupsRequest = Static<typeof ListProtectionGroupsRequestSchema>

export const InvalidPaginationTokenExceptionSchema = Type.Any({
  ref: 'InvalidPaginationTokenException',
})

export type InvalidPaginationTokenException = Static<typeof InvalidPaginationTokenExceptionSchema>

export const ProtectionsSchema = Type.Array(ProtectionSchema, { ref: 'Protections' })

export type Protections = Static<typeof ProtectionsSchema>

export const ListProtectionsResponseSchema = Type.Object(
  {
    Protections: Type.Optional(
      Type.Intersect([
        ProtectionsSchema,
        Type.Any({ description: 'The array of enabled <a>Protection</a> objects.' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        TokenSchema,
        Type.Any({
          description:
            '<p>When you request a list of objects from Shield Advanced, if the response does not include all of the remaining available objects, Shield Advanced includes a <code>NextToken</code> value in the response. You can retrieve the next batch of objects by requesting the list again and providing the token that was returned by the prior call in your request. </p> <p>You can indicate the maximum number of objects that you want Shield Advanced to return for a single call with the <code>MaxResults</code> setting. Shield Advanced will not return more than <code>MaxResults</code> objects, but may return fewer, even if more objects are still available.</p> <p>Whenever more objects remain that Shield Advanced has not yet returned to you, the response will include a <code>NextToken</code> value.</p>',
        }),
      ]),
    ),
  },
  { ref: 'ListProtectionsResponse' },
)

export type ListProtectionsResponse = Static<typeof ListProtectionsResponseSchema>

export const ResourceArnFiltersSchema = Type.Array(ResourceArnSchema, {
  ref: 'ResourceArnFilters',
  minItems: 1,
  maxItems: 1,
})

export type ResourceArnFilters = Static<typeof ResourceArnFiltersSchema>

export const ProtectionNameFiltersSchema = Type.Array(ProtectionNameSchema, {
  ref: 'ProtectionNameFilters',
  minItems: 1,
  maxItems: 1,
})

export type ProtectionNameFilters = Static<typeof ProtectionNameFiltersSchema>

export const InclusionProtectionFiltersSchema = Type.Object(
  {
    ResourceArns: Type.Optional(
      Type.Intersect([
        ResourceArnFiltersSchema,
        Type.Any({
          description:
            'The ARN (Amazon Resource Name) of the resource whose protection you want to retrieve. ',
        }),
      ]),
    ),
    ProtectionNames: Type.Optional(
      Type.Intersect([
        ProtectionNameFiltersSchema,
        Type.Any({ description: 'The name of the protection that you want to retrieve. ' }),
      ]),
    ),
    ResourceTypes: Type.Optional(
      Type.Intersect([
        ProtectedResourceTypeFiltersSchema,
        Type.Any({
          description: 'The type of protected resource whose protections you want to retrieve. ',
        }),
      ]),
    ),
  },
  {
    ref: 'InclusionProtectionFilters',
    description:
      'Narrows the set of protections that the call retrieves. You can retrieve a single protection by providing its name or the ARN (Amazon Resource Name) of its protected resource. You can also retrieve all protections for a specific resource type. You can provide up to one criteria per filter type. Shield Advanced returns protections that exactly match all of the filter criteria that you provide.',
  },
)

export type InclusionProtectionFilters = Static<typeof InclusionProtectionFiltersSchema>

export const ListProtectionsRequestSchema = Type.Object(
  {
    NextToken: Type.Optional(
      Type.Intersect([
        TokenSchema,
        Type.Any({
          description:
            '<p>When you request a list of objects from Shield Advanced, if the response does not include all of the remaining available objects, Shield Advanced includes a <code>NextToken</code> value in the response. You can retrieve the next batch of objects by requesting the list again and providing the token that was returned by the prior call in your request. </p> <p>You can indicate the maximum number of objects that you want Shield Advanced to return for a single call with the <code>MaxResults</code> setting. Shield Advanced will not return more than <code>MaxResults</code> objects, but may return fewer, even if more objects are still available.</p> <p>Whenever more objects remain that Shield Advanced has not yet returned to you, the response will include a <code>NextToken</code> value.</p> <p>On your first call to a list operation, leave this setting empty.</p>',
        }),
      ]),
    ),
    MaxResults: Type.Optional(
      Type.Intersect([
        MaxResultsSchema,
        Type.Any({
          description:
            '<p>The greatest number of objects that you want Shield Advanced to return to the list request. Shield Advanced might return fewer objects than you indicate in this setting, even if more objects are available. If there are more objects remaining, Shield Advanced will always also return a <code>NextToken</code> value in the response.</p> <p>The default setting is 20.</p>',
        }),
      ]),
    ),
    InclusionFilters: Type.Optional(
      Type.Intersect([
        InclusionProtectionFiltersSchema,
        Type.Any({
          description:
            'Narrows the set of protections that the call retrieves. You can retrieve a single protection by providing its name or the ARN (Amazon Resource Name) of its protected resource. You can also retrieve all protections for a specific resource type. You can provide up to one criteria per filter type. Shield Advanced returns protections that exactly match all of the filter criteria that you provide.',
        }),
      ]),
    ),
  },
  { ref: 'ListProtectionsRequest' },
)

export type ListProtectionsRequest = Static<typeof ListProtectionsRequestSchema>

export const ResourceArnListSchema = Type.Array(ResourceArnSchema, { ref: 'ResourceArnList' })

export type ResourceArnList = Static<typeof ResourceArnListSchema>

export const ListResourcesInProtectionGroupResponseSchema = Type.Object(
  {
    ResourceArns: Type.Intersect([
      ResourceArnListSchema,
      Type.Any({
        description:
          'The Amazon Resource Names (ARNs) of the resources that are included in the protection group.',
      }),
    ]),
    NextToken: Type.Optional(
      Type.Intersect([
        TokenSchema,
        Type.Any({
          description:
            '<p>When you request a list of objects from Shield Advanced, if the response does not include all of the remaining available objects, Shield Advanced includes a <code>NextToken</code> value in the response. You can retrieve the next batch of objects by requesting the list again and providing the token that was returned by the prior call in your request. </p> <p>You can indicate the maximum number of objects that you want Shield Advanced to return for a single call with the <code>MaxResults</code> setting. Shield Advanced will not return more than <code>MaxResults</code> objects, but may return fewer, even if more objects are still available.</p> <p>Whenever more objects remain that Shield Advanced has not yet returned to you, the response will include a <code>NextToken</code> value.</p>',
        }),
      ]),
    ),
  },
  { ref: 'ListResourcesInProtectionGroupResponse' },
)

export type ListResourcesInProtectionGroupResponse = Static<
  typeof ListResourcesInProtectionGroupResponseSchema
>

export const ListResourcesInProtectionGroupRequestSchema = Type.Object(
  {
    ProtectionGroupId: Type.Intersect([
      ProtectionGroupIdSchema,
      Type.Any({
        description:
          'The name of the protection group. You use this to identify the protection group in lists and to manage the protection group, for example to update, delete, or describe it. ',
      }),
    ]),
    NextToken: Type.Optional(
      Type.Intersect([
        TokenSchema,
        Type.Any({
          description:
            '<p>When you request a list of objects from Shield Advanced, if the response does not include all of the remaining available objects, Shield Advanced includes a <code>NextToken</code> value in the response. You can retrieve the next batch of objects by requesting the list again and providing the token that was returned by the prior call in your request. </p> <p>You can indicate the maximum number of objects that you want Shield Advanced to return for a single call with the <code>MaxResults</code> setting. Shield Advanced will not return more than <code>MaxResults</code> objects, but may return fewer, even if more objects are still available.</p> <p>Whenever more objects remain that Shield Advanced has not yet returned to you, the response will include a <code>NextToken</code> value.</p> <p>On your first call to a list operation, leave this setting empty.</p>',
        }),
      ]),
    ),
    MaxResults: Type.Optional(
      Type.Intersect([
        MaxResultsSchema,
        Type.Any({
          description:
            '<p>The greatest number of objects that you want Shield Advanced to return to the list request. Shield Advanced might return fewer objects than you indicate in this setting, even if more objects are available. If there are more objects remaining, Shield Advanced will always also return a <code>NextToken</code> value in the response.</p> <p>The default setting is 20.</p>',
        }),
      ]),
    ),
  },
  { ref: 'ListResourcesInProtectionGroupRequest' },
)

export type ListResourcesInProtectionGroupRequest = Static<
  typeof ListResourcesInProtectionGroupRequestSchema
>

export const ListTagsForResourceResponseSchema = Type.Object(
  {
    Tags: Type.Optional(
      Type.Intersect([
        TagListSchema,
        Type.Any({
          description: 'A list of tag key and value pairs associated with the specified resource.',
        }),
      ]),
    ),
  },
  { ref: 'ListTagsForResourceResponse' },
)

export type ListTagsForResourceResponse = Static<typeof ListTagsForResourceResponseSchema>

export const ListTagsForResourceRequestSchema = Type.Object(
  {
    ResourceARN: Type.Intersect([
      ResourceArnSchema,
      Type.Any({ description: 'The Amazon Resource Name (ARN) of the resource to get tags for.' }),
    ]),
  },
  { ref: 'ListTagsForResourceRequest' },
)

export type ListTagsForResourceRequest = Static<typeof ListTagsForResourceRequestSchema>

export const TagResourceResponseSchema = Type.Object({}, { ref: 'TagResourceResponse' })

export type TagResourceResponse = Static<typeof TagResourceResponseSchema>

export const TagResourceRequestSchema = Type.Object(
  {
    ResourceARN: Type.Intersect([
      ResourceArnSchema,
      Type.Any({
        description:
          'The Amazon Resource Name (ARN) of the resource that you want to add or update tags for.',
      }),
    ]),
    Tags: Type.Intersect([
      TagListSchema,
      Type.Any({ description: 'The tags that you want to modify or add to the resource.' }),
    ]),
  },
  { ref: 'TagResourceRequest' },
)

export type TagResourceRequest = Static<typeof TagResourceRequestSchema>

export const UntagResourceResponseSchema = Type.Object({}, { ref: 'UntagResourceResponse' })

export type UntagResourceResponse = Static<typeof UntagResourceResponseSchema>

export const TagKeyListSchema = Type.Array(TagKeySchema, {
  ref: 'TagKeyList',
  minItems: 0,
  maxItems: 200,
})

export type TagKeyList = Static<typeof TagKeyListSchema>

export const UntagResourceRequestSchema = Type.Object(
  {
    ResourceARN: Type.Intersect([
      ResourceArnSchema,
      Type.Any({
        description:
          'The Amazon Resource Name (ARN) of the resource that you want to remove tags from.',
      }),
    ]),
    TagKeys: Type.Intersect([
      TagKeyListSchema,
      Type.Any({
        description: 'The tag key for each tag that you want to remove from the resource.',
      }),
    ]),
  },
  { ref: 'UntagResourceRequest' },
)

export type UntagResourceRequest = Static<typeof UntagResourceRequestSchema>

export const UpdateApplicationLayerAutomaticResponseResponseSchema = Type.Object(
  {},
  { ref: 'UpdateApplicationLayerAutomaticResponseResponse' },
)

export type UpdateApplicationLayerAutomaticResponseResponse = Static<
  typeof UpdateApplicationLayerAutomaticResponseResponseSchema
>

export const UpdateApplicationLayerAutomaticResponseRequestSchema = Type.Object(
  {
    ResourceArn: Type.Intersect([
      ResourceArnSchema,
      Type.Any({ description: 'The ARN (Amazon Resource Name) of the resource.' }),
    ]),
    Action: Type.Intersect([
      ResponseActionSchema,
      Type.Any({
        description:
          'Specifies the action setting that Shield Advanced should use in the WAF rules that it creates on behalf of the protected resource in response to DDoS attacks. You specify this as part of the configuration for the automatic application layer DDoS mitigation feature, when you enable or update automatic mitigation. Shield Advanced creates the WAF rules in a Shield Advanced-managed rule group, inside the web ACL that you have associated with the resource. ',
      }),
    ]),
  },
  { ref: 'UpdateApplicationLayerAutomaticResponseRequest' },
)

export type UpdateApplicationLayerAutomaticResponseRequest = Static<
  typeof UpdateApplicationLayerAutomaticResponseRequestSchema
>

export const UpdateEmergencyContactSettingsResponseSchema = Type.Object(
  {},
  { ref: 'UpdateEmergencyContactSettingsResponse' },
)

export type UpdateEmergencyContactSettingsResponse = Static<
  typeof UpdateEmergencyContactSettingsResponseSchema
>

export const UpdateEmergencyContactSettingsRequestSchema = Type.Object(
  {
    EmergencyContactList: Type.Optional(
      Type.Intersect([
        EmergencyContactListSchema,
        Type.Any({
          description:
            '<p>A list of email addresses and phone numbers that the Shield Response Team (SRT) can use to contact you if you have proactive engagement enabled, for escalations to the SRT and to initiate proactive customer support.</p> <p>If you have proactive engagement enabled, the contact list must include at least one phone number.</p>',
        }),
      ]),
    ),
  },
  { ref: 'UpdateEmergencyContactSettingsRequest' },
)

export type UpdateEmergencyContactSettingsRequest = Static<
  typeof UpdateEmergencyContactSettingsRequestSchema
>

export const UpdateProtectionGroupResponseSchema = Type.Object(
  {},
  { ref: 'UpdateProtectionGroupResponse' },
)

export type UpdateProtectionGroupResponse = Static<typeof UpdateProtectionGroupResponseSchema>

export const UpdateProtectionGroupRequestSchema = Type.Object(
  {
    ProtectionGroupId: Type.Intersect([
      ProtectionGroupIdSchema,
      Type.Any({
        description:
          'The name of the protection group. You use this to identify the protection group in lists and to manage the protection group, for example to update, delete, or describe it. ',
      }),
    ]),
    Aggregation: Type.Intersect([
      ProtectionGroupAggregationSchema,
      Type.Any({
        description:
          "<p>Defines how Shield combines resource data for the group in order to detect, mitigate, and report events.</p> <ul> <li> <p>Sum - Use the total traffic across the group. This is a good choice for most cases. Examples include Elastic IP addresses for EC2 instances that scale manually or automatically.</p> </li> <li> <p>Mean - Use the average of the traffic across the group. This is a good choice for resources that share traffic uniformly. Examples include accelerators and load balancers.</p> </li> <li> <p>Max - Use the highest traffic from each resource. This is useful for resources that don't share traffic and for resources that share that traffic in a non-uniform way. Examples include Amazon CloudFront distributions and origin resources for CloudFront distributions.</p> </li> </ul>",
      }),
    ]),
    Pattern: Type.Intersect([
      ProtectionGroupPatternSchema,
      Type.Any({
        description:
          'The criteria to use to choose the protected resources for inclusion in the group. You can include all resources that have protections, provide a list of resource Amazon Resource Names (ARNs), or include all resources of a specified resource type.',
      }),
    ]),
    ResourceType: Type.Optional(
      Type.Intersect([
        ProtectedResourceTypeSchema,
        Type.Any({
          description:
            'The resource type to include in the protection group. All protected resources of this type are included in the protection group. You must set this when you set <code>Pattern</code> to <code>BY_RESOURCE_TYPE</code> and you must not set it for any other <code>Pattern</code> setting. ',
        }),
      ]),
    ),
    Members: Type.Optional(
      Type.Intersect([
        ProtectionGroupMembersSchema,
        Type.Any({
          description:
            'The Amazon Resource Names (ARNs) of the resources to include in the protection group. You must set this when you set <code>Pattern</code> to <code>ARBITRARY</code> and you must not set it for any other <code>Pattern</code> setting. ',
        }),
      ]),
    ),
  },
  { ref: 'UpdateProtectionGroupRequest' },
)

export type UpdateProtectionGroupRequest = Static<typeof UpdateProtectionGroupRequestSchema>

export const UpdateSubscriptionResponseSchema = Type.Object(
  {},
  { ref: 'UpdateSubscriptionResponse' },
)

export type UpdateSubscriptionResponse = Static<typeof UpdateSubscriptionResponseSchema>

export const UpdateSubscriptionRequestSchema = Type.Object(
  {
    AutoRenew: Type.Optional(
      Type.Intersect([
        AutoRenewSchema,
        Type.Any({
          description:
            'When you initally create a subscription, <code>AutoRenew</code> is set to <code>ENABLED</code>. If <code>ENABLED</code>, the subscription will be automatically renewed at the end of the existing subscription period. You can change this by submitting an <code>UpdateSubscription</code> request. If the <code>UpdateSubscription</code> request does not included a value for <code>AutoRenew</code>, the existing value for <code>AutoRenew</code> remains unchanged.',
        }),
      ]),
    ),
  },
  { ref: 'UpdateSubscriptionRequest' },
)

export type UpdateSubscriptionRequest = Static<typeof UpdateSubscriptionRequestSchema>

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
