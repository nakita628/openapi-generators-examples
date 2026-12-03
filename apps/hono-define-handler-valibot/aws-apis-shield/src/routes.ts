import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const AssociateDRTLogBucketResponseSchema = v.partial(v.object({}))

export type AssociateDRTLogBucketResponse = v.InferOutput<
  typeof AssociateDRTLogBucketResponseSchema
>

export const LogBucketSchema = v.pipe(
  v.string(),
  v.regex(
    /^([a-z]|(\d(?!\d{0,2}\.\d{1,3}\.\d{1,3}\.\d{1,3})))([a-z\d]|(\.(?!(\.|-)))|(-(?!\.))){1,61}[a-z\d]$/,
  ),
  v.minCodePoints(3),
  v.maxCodePoints(63),
)

export type LogBucket = v.InferOutput<typeof LogBucketSchema>

export const AssociateDRTLogBucketRequestSchema = v.object({
  LogBucket: v.intersect([
    LogBucketSchema,
    v.pipe(
      v.any(),
      v.description('The Amazon S3 bucket that contains the logs that you want to share.'),
    ),
  ]),
})

export type AssociateDRTLogBucketRequest = v.InferOutput<typeof AssociateDRTLogBucketRequestSchema>

export const InternalErrorExceptionSchema = v.any()

export type InternalErrorException = v.InferOutput<typeof InternalErrorExceptionSchema>

export const InvalidOperationExceptionSchema = v.any()

export type InvalidOperationException = v.InferOutput<typeof InvalidOperationExceptionSchema>

export const NoAssociatedRoleExceptionSchema = v.any()

export type NoAssociatedRoleException = v.InferOutput<typeof NoAssociatedRoleExceptionSchema>

export const LimitsExceededExceptionSchema = v.any()

export type LimitsExceededException = v.InferOutput<typeof LimitsExceededExceptionSchema>

export const InvalidParameterExceptionSchema = v.any()

export type InvalidParameterException = v.InferOutput<typeof InvalidParameterExceptionSchema>

export const AccessDeniedForDependencyExceptionSchema = v.any()

export type AccessDeniedForDependencyException = v.InferOutput<
  typeof AccessDeniedForDependencyExceptionSchema
>

export const OptimisticLockExceptionSchema = v.any()

export type OptimisticLockException = v.InferOutput<typeof OptimisticLockExceptionSchema>

export const ResourceNotFoundExceptionSchema = v.any()

export type ResourceNotFoundException = v.InferOutput<typeof ResourceNotFoundExceptionSchema>

export const AssociateDRTRoleResponseSchema = v.partial(v.object({}))

export type AssociateDRTRoleResponse = v.InferOutput<typeof AssociateDRTRoleResponseSchema>

export const RoleArnSchema = v.pipe(
  v.string(),
  v.regex(/^arn:aws:iam::\d{12}:role\/?[a-zA-Z_0-9+=,.@\-_\/]+/),
  v.minCodePoints(1),
  v.maxCodePoints(2048),
)

export type RoleArn = v.InferOutput<typeof RoleArnSchema>

export const AssociateDRTRoleRequestSchema = v.object({
  RoleArn: v.intersect([
    RoleArnSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The Amazon Resource Name (ARN) of the role the SRT will use to access your Amazon Web Services account.</p> <p>Prior to making the <code>AssociateDRTRole</code> request, you must attach the <a href="https://console.aws.amazon.com/iam/home?#/policies/arn:aws:iam::aws:policy/service-role/AWSShieldDRTAccessPolicy">AWSShieldDRTAccessPolicy</a> managed policy to this role. For more information see <a href=" https://docs.aws.amazon.com/IAM/latest/UserGuide/access_policies_manage-attach-detach.html">Attaching and Detaching IAM Policies</a>.</p>',
      ),
    ),
  ]),
})

export type AssociateDRTRoleRequest = v.InferOutput<typeof AssociateDRTRoleRequestSchema>

export const AssociateHealthCheckResponseSchema = v.partial(v.object({}))

export type AssociateHealthCheckResponse = v.InferOutput<typeof AssociateHealthCheckResponseSchema>

export const ProtectionIdSchema = v.pipe(v.string(), v.regex(/[a-zA-Z0-9\\-]*/), v.codePoints(36))

export type ProtectionId = v.InferOutput<typeof ProtectionIdSchema>

export const HealthCheckArnSchema = v.pipe(
  v.string(),
  v.regex(/^arn:aws:route53:::healthcheck\/\S{36}$/),
  v.minCodePoints(1),
  v.maxCodePoints(2048),
)

export type HealthCheckArn = v.InferOutput<typeof HealthCheckArnSchema>

export const AssociateHealthCheckRequestSchema = v.object({
  ProtectionId: v.intersect([
    ProtectionIdSchema,
    v.pipe(
      v.any(),
      v.description(
        'The unique identifier (ID) for the <a>Protection</a> object to add the health check association to. ',
      ),
    ),
  ]),
  HealthCheckArn: v.intersect([
    HealthCheckArnSchema,
    v.pipe(
      v.any(),
      v.description(
        'The Amazon Resource Name (ARN) of the health check to associate with the protection.',
      ),
    ),
  ]),
})

export type AssociateHealthCheckRequest = v.InferOutput<typeof AssociateHealthCheckRequestSchema>

export const InvalidResourceExceptionSchema = v.any()

export type InvalidResourceException = v.InferOutput<typeof InvalidResourceExceptionSchema>

export const AssociateProactiveEngagementDetailsResponseSchema = v.partial(v.object({}))

export type AssociateProactiveEngagementDetailsResponse = v.InferOutput<
  typeof AssociateProactiveEngagementDetailsResponseSchema
>

export const EmailAddressSchema = v.pipe(
  v.string(),
  v.regex(/^\S+@\S+\.\S+$/),
  v.minCodePoints(1),
  v.maxCodePoints(150),
)

export type EmailAddress = v.InferOutput<typeof EmailAddressSchema>

export const PhoneNumberSchema = v.pipe(
  v.string(),
  v.regex(/^\+[1-9]\d{1,14}$/),
  v.minCodePoints(1),
  v.maxCodePoints(16),
)

export type PhoneNumber = v.InferOutput<typeof PhoneNumberSchema>

export const ContactNotesSchema = v.pipe(
  v.string(),
  v.regex(/^[\w\s\.\-,:\/()+@]*$/),
  v.minCodePoints(1),
  v.maxCodePoints(1024),
)

export type ContactNotes = v.InferOutput<typeof ContactNotesSchema>

export const EmergencyContactSchema = v.pipe(
  v.object({
    EmailAddress: v.intersect([
      EmailAddressSchema,
      v.pipe(v.any(), v.description('The email address for the contact.')),
    ]),
    PhoneNumber: v.optional(
      v.intersect([
        PhoneNumberSchema,
        v.pipe(v.any(), v.description('The phone number for the contact.')),
      ]),
    ),
    ContactNotes: v.optional(
      v.intersect([
        ContactNotesSchema,
        v.pipe(v.any(), v.description('Additional notes regarding the contact. ')),
      ]),
    ),
  }),
  v.description(
    'Contact information that the SRT can use to contact you if you have proactive engagement enabled, for escalations to the SRT and to initiate proactive customer support.',
  ),
)

export type EmergencyContact = v.InferOutput<typeof EmergencyContactSchema>

export const EmergencyContactListSchema = v.pipe(
  v.array(EmergencyContactSchema),
  v.minLength(0),
  v.maxLength(10),
)

export type EmergencyContactList = v.InferOutput<typeof EmergencyContactListSchema>

export const AssociateProactiveEngagementDetailsRequestSchema = v.object({
  EmergencyContactList: v.intersect([
    EmergencyContactListSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>A list of email addresses and phone numbers that the Shield Response Team (SRT) can use to contact you for escalations to the SRT and to initiate proactive customer support. </p> <p>To enable proactive engagement, the contact list must include at least one phone number.</p> <note> <p>The contacts that you provide here replace any contacts that were already defined. If you already have contacts defined and want to use them, retrieve the list using <code>DescribeEmergencyContactSettings</code> and then provide it here. </p> </note>',
      ),
    ),
  ]),
})

export type AssociateProactiveEngagementDetailsRequest = v.InferOutput<
  typeof AssociateProactiveEngagementDetailsRequestSchema
>

export const CreateProtectionResponseSchema = v.partial(
  v.object({
    ProtectionId: v.intersect([
      ProtectionIdSchema,
      v.pipe(
        v.any(),
        v.description(
          'The unique identifier (ID) for the <a>Protection</a> object that is created.',
        ),
      ),
    ]),
  }),
)

export type CreateProtectionResponse = v.InferOutput<typeof CreateProtectionResponseSchema>

export const ProtectionNameSchema = v.pipe(
  v.string(),
  v.regex(/[ a-zA-Z0-9_\\.\\-]*/),
  v.minCodePoints(1),
  v.maxCodePoints(128),
)

export type ProtectionName = v.InferOutput<typeof ProtectionNameSchema>

export const ResourceArnSchema = v.pipe(
  v.string(),
  v.regex(/^arn:aws.*/),
  v.minCodePoints(1),
  v.maxCodePoints(2048),
)

export type ResourceArn = v.InferOutput<typeof ResourceArnSchema>

export const TagKeySchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128))

export type TagKey = v.InferOutput<typeof TagKeySchema>

export const TagValueSchema = v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(256))

export type TagValue = v.InferOutput<typeof TagValueSchema>

export const TagSchema = v.pipe(
  v.partial(
    v.object({
      Key: v.intersect([
        TagKeySchema,
        v.pipe(
          v.any(),
          v.description(
            'Part of the key:value pair that defines a tag. You can use a tag key to describe a category of information, such as "customer." Tag keys are case-sensitive.',
          ),
        ),
      ]),
      Value: v.intersect([
        TagValueSchema,
        v.pipe(
          v.any(),
          v.description(
            'Part of the key:value pair that defines a tag. You can use a tag value to describe a specific value within a category, such as "companyA" or "companyB." Tag values are case-sensitive.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'A tag associated with an Amazon Web Services resource. Tags are key:value pairs that you can use to categorize and manage your resources, for purposes like billing or other management. Typically, the tag key represents a category, such as "environment", and the tag value represents a specific value within that category, such as "test," "development," or "production". Or you might set the tag key to "customer" and the value to the customer name or ID. You can specify one or more tags to add to each Amazon Web Services resource, up to 50 tags for a resource.',
  ),
)

export type Tag = v.InferOutput<typeof TagSchema>

export const TagListSchema = v.pipe(v.array(TagSchema), v.minLength(0), v.maxLength(200))

export type TagList = v.InferOutput<typeof TagListSchema>

export const CreateProtectionRequestSchema = v.object({
  Name: v.intersect([
    ProtectionNameSchema,
    v.pipe(
      v.any(),
      v.description('Friendly name for the <code>Protection</code> you are creating.'),
    ),
  ]),
  ResourceArn: v.intersect([
    ResourceArnSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The ARN (Amazon Resource Name) of the resource to be protected.</p> <p>The ARN should be in one of the following formats:</p> <ul> <li> <p>For an Application Load Balancer: <code>arn:aws:elasticloadbalancing:<i>region</i>:<i>account-id</i>:loadbalancer/app/<i>load-balancer-name</i>/<i>load-balancer-id</i> </code> </p> </li> <li> <p>For an Elastic Load Balancer (Classic Load Balancer): <code>arn:aws:elasticloadbalancing:<i>region</i>:<i>account-id</i>:loadbalancer/<i>load-balancer-name</i> </code> </p> </li> <li> <p>For an Amazon CloudFront distribution: <code>arn:aws:cloudfront::<i>account-id</i>:distribution/<i>distribution-id</i> </code> </p> </li> <li> <p>For an Global Accelerator standard accelerator: <code>arn:aws:globalaccelerator::<i>account-id</i>:accelerator/<i>accelerator-id</i> </code> </p> </li> <li> <p>For Amazon Route 53: <code>arn:aws:route53:::hostedzone/<i>hosted-zone-id</i> </code> </p> </li> <li> <p>For an Elastic IP address: <code>arn:aws:ec2:<i>region</i>:<i>account-id</i>:eip-allocation/<i>allocation-id</i> </code> </p> </li> </ul>',
      ),
    ),
  ]),
  Tags: v.optional(
    v.intersect([
      TagListSchema,
      v.pipe(
        v.any(),
        v.description(
          'One or more tag key-value pairs for the <a>Protection</a> object that is created.',
        ),
      ),
    ]),
  ),
})

export type CreateProtectionRequest = v.InferOutput<typeof CreateProtectionRequestSchema>

export const ResourceAlreadyExistsExceptionSchema = v.any()

export type ResourceAlreadyExistsException = v.InferOutput<
  typeof ResourceAlreadyExistsExceptionSchema
>

export const CreateProtectionGroupResponseSchema = v.partial(v.object({}))

export type CreateProtectionGroupResponse = v.InferOutput<
  typeof CreateProtectionGroupResponseSchema
>

export const ProtectionGroupIdSchema = v.pipe(
  v.string(),
  v.regex(/[a-zA-Z0-9\\-]*/),
  v.minCodePoints(1),
  v.maxCodePoints(36),
)

export type ProtectionGroupId = v.InferOutput<typeof ProtectionGroupIdSchema>

export const ProtectionGroupAggregationSchema = v.picklist(['SUM', 'MEAN', 'MAX'])

export type ProtectionGroupAggregation = v.InferOutput<typeof ProtectionGroupAggregationSchema>

export const ProtectionGroupPatternSchema = v.picklist(['ALL', 'ARBITRARY', 'BY_RESOURCE_TYPE'])

export type ProtectionGroupPattern = v.InferOutput<typeof ProtectionGroupPatternSchema>

export const ProtectedResourceTypeSchema = v.picklist([
  'CLOUDFRONT_DISTRIBUTION',
  'ROUTE_53_HOSTED_ZONE',
  'ELASTIC_IP_ALLOCATION',
  'CLASSIC_LOAD_BALANCER',
  'APPLICATION_LOAD_BALANCER',
  'GLOBAL_ACCELERATOR',
])

export type ProtectedResourceType = v.InferOutput<typeof ProtectedResourceTypeSchema>

export const ProtectionGroupMembersSchema = v.pipe(
  v.array(ResourceArnSchema),
  v.minLength(0),
  v.maxLength(10000),
)

export type ProtectionGroupMembers = v.InferOutput<typeof ProtectionGroupMembersSchema>

export const CreateProtectionGroupRequestSchema = v.object({
  ProtectionGroupId: v.intersect([
    ProtectionGroupIdSchema,
    v.pipe(
      v.any(),
      v.description(
        'The name of the protection group. You use this to identify the protection group in lists and to manage the protection group, for example to update, delete, or describe it. ',
      ),
    ),
  ]),
  Aggregation: v.intersect([
    ProtectionGroupAggregationSchema,
    v.pipe(
      v.any(),
      v.description(
        "<p>Defines how Shield combines resource data for the group in order to detect, mitigate, and report events.</p> <ul> <li> <p>Sum - Use the total traffic across the group. This is a good choice for most cases. Examples include Elastic IP addresses for EC2 instances that scale manually or automatically.</p> </li> <li> <p>Mean - Use the average of the traffic across the group. This is a good choice for resources that share traffic uniformly. Examples include accelerators and load balancers.</p> </li> <li> <p>Max - Use the highest traffic from each resource. This is useful for resources that don't share traffic and for resources that share that traffic in a non-uniform way. Examples include Amazon CloudFront and origin resources for CloudFront distributions.</p> </li> </ul>",
      ),
    ),
  ]),
  Pattern: v.intersect([
    ProtectionGroupPatternSchema,
    v.pipe(
      v.any(),
      v.description(
        'The criteria to use to choose the protected resources for inclusion in the group. You can include all resources that have protections, provide a list of resource Amazon Resource Names (ARNs), or include all resources of a specified resource type. ',
      ),
    ),
  ]),
  ResourceType: v.optional(
    v.intersect([
      ProtectedResourceTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          'The resource type to include in the protection group. All protected resources of this type are included in the protection group. Newly protected resources of this type are automatically added to the group. You must set this when you set <code>Pattern</code> to <code>BY_RESOURCE_TYPE</code> and you must not set it for any other <code>Pattern</code> setting. ',
        ),
      ),
    ]),
  ),
  Members: v.optional(
    v.intersect([
      ProtectionGroupMembersSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon Resource Names (ARNs) of the resources to include in the protection group. You must set this when you set <code>Pattern</code> to <code>ARBITRARY</code> and you must not set it for any other <code>Pattern</code> setting. ',
        ),
      ),
    ]),
  ),
  Tags: v.optional(
    v.intersect([
      TagListSchema,
      v.pipe(v.any(), v.description('One or more tag key-value pairs for the protection group.')),
    ]),
  ),
})

export type CreateProtectionGroupRequest = v.InferOutput<typeof CreateProtectionGroupRequestSchema>

export const CreateSubscriptionResponseSchema = v.partial(v.object({}))

export type CreateSubscriptionResponse = v.InferOutput<typeof CreateSubscriptionResponseSchema>

export const CreateSubscriptionRequestSchema = v.partial(v.object({}))

export type CreateSubscriptionRequest = v.InferOutput<typeof CreateSubscriptionRequestSchema>

export const DeleteProtectionResponseSchema = v.partial(v.object({}))

export type DeleteProtectionResponse = v.InferOutput<typeof DeleteProtectionResponseSchema>

export const DeleteProtectionRequestSchema = v.object({
  ProtectionId: v.intersect([
    ProtectionIdSchema,
    v.pipe(
      v.any(),
      v.description('The unique identifier (ID) for the <a>Protection</a> object to be deleted.'),
    ),
  ]),
})

export type DeleteProtectionRequest = v.InferOutput<typeof DeleteProtectionRequestSchema>

export const DeleteProtectionGroupResponseSchema = v.partial(v.object({}))

export type DeleteProtectionGroupResponse = v.InferOutput<
  typeof DeleteProtectionGroupResponseSchema
>

export const DeleteProtectionGroupRequestSchema = v.object({
  ProtectionGroupId: v.intersect([
    ProtectionGroupIdSchema,
    v.pipe(
      v.any(),
      v.description(
        'The name of the protection group. You use this to identify the protection group in lists and to manage the protection group, for example to update, delete, or describe it. ',
      ),
    ),
  ]),
})

export type DeleteProtectionGroupRequest = v.InferOutput<typeof DeleteProtectionGroupRequestSchema>

export const DeleteSubscriptionResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ deprecated: true }),
)

export type DeleteSubscriptionResponse = v.InferOutput<typeof DeleteSubscriptionResponseSchema>

export const DeleteSubscriptionRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ deprecated: true }),
)

export type DeleteSubscriptionRequest = v.InferOutput<typeof DeleteSubscriptionRequestSchema>

export const LockedSubscriptionExceptionSchema = v.any()

export type LockedSubscriptionException = v.InferOutput<typeof LockedSubscriptionExceptionSchema>

export const AttackIdSchema = v.pipe(
  v.string(),
  v.regex(/[a-zA-Z0-9\\-]*/),
  v.minCodePoints(1),
  v.maxCodePoints(128),
)

export type AttackId = v.InferOutput<typeof AttackIdSchema>

export const SubResourceTypeSchema = v.picklist(['IP', 'URL'])

export type SubResourceType = v.InferOutput<typeof SubResourceTypeSchema>

export const StringSchema = v.string()

export type String = v.InferOutput<typeof StringSchema>

export const DoubleSchema = v.number()

export type Double = v.InferOutput<typeof DoubleSchema>

export const IntegerSchema = v.pipe(v.number(), v.integer())

export type Integer = v.InferOutput<typeof IntegerSchema>

export const SummarizedCounterSchema = v.pipe(
  v.partial(
    v.object({
      Name: v.intersect([StringSchema, v.pipe(v.any(), v.description('The counter name.'))]),
      Max: v.intersect([
        DoubleSchema,
        v.pipe(
          v.any(),
          v.description('The maximum value of the counter for a specified time period.'),
        ),
      ]),
      Average: v.intersect([
        DoubleSchema,
        v.pipe(
          v.any(),
          v.description('The average value of the counter for a specified time period.'),
        ),
      ]),
      Sum: v.intersect([
        DoubleSchema,
        v.pipe(v.any(), v.description('The total of counter values for a specified time period.')),
      ]),
      N: v.intersect([
        IntegerSchema,
        v.pipe(v.any(), v.description('The number of counters for a specified time period.')),
      ]),
      Unit: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The unit of the counters.')),
      ]),
    }),
  ),
  v.description('The counter that describes a DDoS attack.'),
)

export type SummarizedCounter = v.InferOutput<typeof SummarizedCounterSchema>

export const SummarizedCounterListSchema = v.array(SummarizedCounterSchema)

export type SummarizedCounterList = v.InferOutput<typeof SummarizedCounterListSchema>

export const SummarizedAttackVectorSchema = v.pipe(
  v.object({
    VectorType: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The attack type, for example, SNMP reflection or SYN flood.')),
    ]),
    VectorCounters: v.optional(
      v.intersect([
        SummarizedCounterListSchema,
        v.pipe(
          v.any(),
          v.description('The list of counters that describe the details of the attack.'),
        ),
      ]),
    ),
  }),
  v.description('A summary of information about the attack.'),
)

export type SummarizedAttackVector = v.InferOutput<typeof SummarizedAttackVectorSchema>

export const SummarizedAttackVectorListSchema = v.array(SummarizedAttackVectorSchema)

export type SummarizedAttackVectorList = v.InferOutput<typeof SummarizedAttackVectorListSchema>

export const SubResourceSummarySchema = v.pipe(
  v.partial(
    v.object({
      Type: v.intersect([
        SubResourceTypeSchema,
        v.pipe(v.any(), v.description('The <code>SubResource</code> type.')),
      ]),
      Id: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('The unique identifier (ID) of the <code>SubResource</code>.'),
        ),
      ]),
      AttackVectors: v.intersect([
        SummarizedAttackVectorListSchema,
        v.pipe(v.any(), v.description('The list of attack types and associated counters.')),
      ]),
      Counters: v.intersect([
        SummarizedCounterListSchema,
        v.pipe(v.any(), v.description('The counters that describe the details of the attack.')),
      ]),
    }),
  ),
  v.description('The attack information for the specified SubResource.'),
)

export type SubResourceSummary = v.InferOutput<typeof SubResourceSummarySchema>

export const SubResourceSummaryListSchema = v.array(SubResourceSummarySchema)

export type SubResourceSummaryList = v.InferOutput<typeof SubResourceSummaryListSchema>

export const AttackTimestampSchema = v.pipe(
  v.string(),
  v.regex(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
)

export type AttackTimestamp = v.InferOutput<typeof AttackTimestampSchema>

export const AttackLayerSchema = v.picklist(['NETWORK', 'APPLICATION'])

export type AttackLayer = v.InferOutput<typeof AttackLayerSchema>

export const AttackPropertyIdentifierSchema = v.picklist([
  'DESTINATION_URL',
  'REFERRER',
  'SOURCE_ASN',
  'SOURCE_COUNTRY',
  'SOURCE_IP_ADDRESS',
  'SOURCE_USER_AGENT',
  'WORDPRESS_PINGBACK_REFLECTOR',
  'WORDPRESS_PINGBACK_SOURCE',
])

export type AttackPropertyIdentifier = v.InferOutput<typeof AttackPropertyIdentifierSchema>

export const LongSchema = v.pipe(v.number(), v.integer())

export type Long = v.InferOutput<typeof LongSchema>

export const ContributorSchema = v.pipe(
  v.partial(
    v.object({
      Name: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            "The name of the contributor. The type of name that you'll find here depends on the <code>AttackPropertyIdentifier</code> setting in the <code>AttackProperty</code> where this contributor is defined. For example, if the <code>AttackPropertyIdentifier</code> is <code>SOURCE_COUNTRY</code>, the <code>Name</code> could be <code>United States</code>.",
          ),
        ),
      ]),
      Value: v.intersect([
        LongSchema,
        v.pipe(
          v.any(),
          v.description(
            'The contribution of this contributor expressed in <a>Protection</a> units. For example <code>10,000</code>.',
          ),
        ),
      ]),
    }),
  ),
  v.description('A contributor to the attack and their contribution. '),
)

export type Contributor = v.InferOutput<typeof ContributorSchema>

export const TopContributorsSchema = v.array(ContributorSchema)

export type TopContributors = v.InferOutput<typeof TopContributorsSchema>

export const UnitSchema = v.picklist(['BITS', 'BYTES', 'PACKETS', 'REQUESTS'])

export type Unit = v.InferOutput<typeof UnitSchema>

export const AttackPropertySchema = v.pipe(
  v.partial(
    v.object({
      AttackLayer: v.intersect([
        AttackLayerSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The type of Shield event that was observed. <code>NETWORK</code> indicates layer 3 and layer 4 events and <code>APPLICATION</code> indicates layer 7 events.</p> <p>For infrastructure layer events (L3 and L4 events), you can view metrics for top contributors in Amazon CloudWatch metrics. For more information, see <a href="https://docs.aws.amazon.com/waf/latest/developerguide/monitoring-cloudwatch.html#set-ddos-alarms">Shield metrics and alarms</a> in the <i>WAF Developer Guide</i>. </p>',
          ),
        ),
      ]),
      AttackPropertyIdentifier: v.intersect([
        AttackPropertyIdentifierSchema,
        v.pipe(
          v.any(),
          v.description(
            'Defines the Shield event property information that is provided. The <code>WORDPRESS_PINGBACK_REFLECTOR</code> and <code>WORDPRESS_PINGBACK_SOURCE</code> values are valid only for WordPress reflective pingback events.',
          ),
        ),
      ]),
      TopContributors: v.intersect([
        TopContributorsSchema,
        v.pipe(
          v.any(),
          v.description(
            'Contributor objects for the top five contributors to a Shield event. A contributor is a source of traffic that Shield Advanced identifies as responsible for some or all of an event.',
          ),
        ),
      ]),
      Unit: v.intersect([
        UnitSchema,
        v.pipe(
          v.any(),
          v.description(
            'The unit used for the <code>Contributor</code> <code>Value</code> property. ',
          ),
        ),
      ]),
      Total: v.intersect([
        LongSchema,
        v.pipe(
          v.any(),
          v.description('The total contributions made to this Shield event by all contributors.'),
        ),
      ]),
    }),
  ),
  v.description('Details of a Shield event. This is provided as part of an <a>AttackDetail</a>.'),
)

export type AttackProperty = v.InferOutput<typeof AttackPropertySchema>

export const AttackPropertiesSchema = v.array(AttackPropertySchema)

export type AttackProperties = v.InferOutput<typeof AttackPropertiesSchema>

export const MitigationSchema = v.pipe(
  v.partial(
    v.object({
      MitigationName: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The name of the mitigation taken for this attack.')),
      ]),
    }),
  ),
  v.description('The mitigation applied to a DDoS attack.'),
)

export type Mitigation = v.InferOutput<typeof MitigationSchema>

export const MitigationListSchema = v.array(MitigationSchema)

export type MitigationList = v.InferOutput<typeof MitigationListSchema>

export const AttackDetailSchema = v.pipe(
  v.partial(
    v.object({
      AttackId: v.intersect([
        AttackIdSchema,
        v.pipe(v.any(), v.description('The unique identifier (ID) of the attack.')),
      ]),
      ResourceArn: v.intersect([
        ResourceArnSchema,
        v.pipe(
          v.any(),
          v.description('The ARN (Amazon Resource Name) of the resource that was attacked.'),
        ),
      ]),
      SubResources: v.intersect([
        SubResourceSummaryListSchema,
        v.pipe(
          v.any(),
          v.description(
            'If applicable, additional detail about the resource being attacked, for example, IP address or URL.',
          ),
        ),
      ]),
      StartTime: v.intersect([
        AttackTimestampSchema,
        v.pipe(v.any(), v.description('The time the attack started, in Unix time in seconds. ')),
      ]),
      EndTime: v.intersect([
        AttackTimestampSchema,
        v.pipe(v.any(), v.description('The time the attack ended, in Unix time in seconds. ')),
      ]),
      AttackCounters: v.intersect([
        SummarizedCounterListSchema,
        v.pipe(
          v.any(),
          v.description('List of counters that describe the attack for the specified time period.'),
        ),
      ]),
      AttackProperties: v.intersect([
        AttackPropertiesSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The array of objects that provide details of the Shield event. </p> <p>For infrastructure layer events (L3 and L4 events), you can view metrics for top contributors in Amazon CloudWatch metrics. For more information, see <a href="https://docs.aws.amazon.com/waf/latest/developerguide/monitoring-cloudwatch.html#set-ddos-alarms">Shield metrics and alarms</a> in the <i>WAF Developer Guide</i>. </p>',
          ),
        ),
      ]),
      Mitigations: v.intersect([
        MitigationListSchema,
        v.pipe(v.any(), v.description('List of mitigation actions taken for the attack.')),
      ]),
    }),
  ),
  v.description('The details of a DDoS attack.'),
)

export type AttackDetail = v.InferOutput<typeof AttackDetailSchema>

export const DescribeAttackResponseSchema = v.partial(
  v.object({
    Attack: v.intersect([
      AttackDetailSchema,
      v.pipe(v.any(), v.description('The attack that you requested. ')),
    ]),
  }),
)

export type DescribeAttackResponse = v.InferOutput<typeof DescribeAttackResponseSchema>

export const DescribeAttackRequestSchema = v.object({
  AttackId: v.intersect([
    AttackIdSchema,
    v.pipe(v.any(), v.description('The unique identifier (ID) for the attack.')),
  ]),
})

export type DescribeAttackRequest = v.InferOutput<typeof DescribeAttackRequestSchema>

export const AccessDeniedExceptionSchema = v.any()

export type AccessDeniedException = v.InferOutput<typeof AccessDeniedExceptionSchema>

export const TimestampSchema = v.pipe(
  v.string(),
  v.regex(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
)

export type Timestamp = v.InferOutput<typeof TimestampSchema>

export const TimeRangeSchema = v.pipe(
  v.partial(
    v.object({
      FromInclusive: v.intersect([
        TimestampSchema,
        v.pipe(v.any(), v.description('The start time, in Unix time in seconds. ')),
      ]),
      ToExclusive: v.intersect([
        TimestampSchema,
        v.pipe(v.any(), v.description('The end time, in Unix time in seconds. ')),
      ]),
    }),
  ),
  v.description('The time range. '),
)

export type TimeRange = v.InferOutput<typeof TimeRangeSchema>

export const AttackVolumeStatisticsSchema = v.pipe(
  v.object({
    Max: v.intersect([
      DoubleSchema,
      v.pipe(v.any(), v.description('The maximum attack volume observed for the given unit.')),
    ]),
  }),
  v.description('Statistics objects for the various data types in <a>AttackVolume</a>. '),
)

export type AttackVolumeStatistics = v.InferOutput<typeof AttackVolumeStatisticsSchema>

export const AttackVolumeSchema = v.pipe(
  v.partial(
    v.object({
      BitsPerSecond: v.intersect([
        AttackVolumeStatisticsSchema,
        v.pipe(
          v.any(),
          v.description(
            'A statistics object that uses bits per second as the unit. This is included for network level attacks. ',
          ),
        ),
      ]),
      PacketsPerSecond: v.intersect([
        AttackVolumeStatisticsSchema,
        v.pipe(
          v.any(),
          v.description(
            'A statistics object that uses packets per second as the unit. This is included for network level attacks. ',
          ),
        ),
      ]),
      RequestsPerSecond: v.intersect([
        AttackVolumeStatisticsSchema,
        v.pipe(
          v.any(),
          v.description(
            'A statistics object that uses requests per second as the unit. This is included for application level attacks, and is only available for accounts that are subscribed to Shield Advanced.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'Information about the volume of attacks during the time period, included in an <a>AttackStatisticsDataItem</a>. If the accompanying <code>AttackCount</code> in the statistics object is zero, this setting might be empty.',
  ),
)

export type AttackVolume = v.InferOutput<typeof AttackVolumeSchema>

export const AttackStatisticsDataItemSchema = v.pipe(
  v.object({
    AttackVolume: v.optional(
      v.intersect([
        AttackVolumeSchema,
        v.pipe(
          v.any(),
          v.description(
            'Information about the volume of attacks during the time period. If the accompanying <code>AttackCount</code> is zero, this setting might be empty.',
          ),
        ),
      ]),
    ),
    AttackCount: v.intersect([
      LongSchema,
      v.pipe(
        v.any(),
        v.description(
          'The number of attacks detected during the time period. This is always present, but might be zero. ',
        ),
      ),
    ]),
  }),
  v.description(
    'A single attack statistics data record. This is returned by <a>DescribeAttackStatistics</a> along with a time range indicating the time period that the attack statistics apply to. ',
  ),
)

export type AttackStatisticsDataItem = v.InferOutput<typeof AttackStatisticsDataItemSchema>

export const AttackStatisticsDataListSchema = v.array(AttackStatisticsDataItemSchema)

export type AttackStatisticsDataList = v.InferOutput<typeof AttackStatisticsDataListSchema>

export const DescribeAttackStatisticsResponseSchema = v.object({
  TimeRange: v.intersect([
    TimeRangeSchema,
    v.pipe(v.any(), v.description('The time range of the attack.')),
  ]),
  DataItems: v.intersect([
    AttackStatisticsDataListSchema,
    v.pipe(
      v.any(),
      v.description('The data that describes the attacks detected during the time period.'),
    ),
  ]),
})

export type DescribeAttackStatisticsResponse = v.InferOutput<
  typeof DescribeAttackStatisticsResponseSchema
>

export const DescribeAttackStatisticsRequestSchema = v.partial(v.object({}))

export type DescribeAttackStatisticsRequest = v.InferOutput<
  typeof DescribeAttackStatisticsRequestSchema
>

export const LogBucketListSchema = v.pipe(v.array(LogBucketSchema), v.minLength(0), v.maxLength(10))

export type LogBucketList = v.InferOutput<typeof LogBucketListSchema>

export const DescribeDRTAccessResponseSchema = v.partial(
  v.object({
    RoleArn: v.intersect([
      RoleArnSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon Resource Name (ARN) of the role the SRT used to access your Amazon Web Services account.',
        ),
      ),
    ]),
    LogBucketList: v.intersect([
      LogBucketListSchema,
      v.pipe(v.any(), v.description('The list of Amazon S3 buckets accessed by the SRT.')),
    ]),
  }),
)

export type DescribeDRTAccessResponse = v.InferOutput<typeof DescribeDRTAccessResponseSchema>

export const DescribeDRTAccessRequestSchema = v.partial(v.object({}))

export type DescribeDRTAccessRequest = v.InferOutput<typeof DescribeDRTAccessRequestSchema>

export const DescribeEmergencyContactSettingsResponseSchema = v.partial(
  v.object({
    EmergencyContactList: v.intersect([
      EmergencyContactListSchema,
      v.pipe(
        v.any(),
        v.description(
          'A list of email addresses and phone numbers that the Shield Response Team (SRT) can use to contact you if you have proactive engagement enabled, for escalations to the SRT and to initiate proactive customer support.',
        ),
      ),
    ]),
  }),
)

export type DescribeEmergencyContactSettingsResponse = v.InferOutput<
  typeof DescribeEmergencyContactSettingsResponseSchema
>

export const DescribeEmergencyContactSettingsRequestSchema = v.partial(v.object({}))

export type DescribeEmergencyContactSettingsRequest = v.InferOutput<
  typeof DescribeEmergencyContactSettingsRequestSchema
>

export const HealthCheckIdSchema = v.string()

export type HealthCheckId = v.InferOutput<typeof HealthCheckIdSchema>

export const HealthCheckIdsSchema = v.array(HealthCheckIdSchema)

export type HealthCheckIds = v.InferOutput<typeof HealthCheckIdsSchema>

export const ApplicationLayerAutomaticResponseStatusSchema = v.picklist(['ENABLED', 'DISABLED'])

export type ApplicationLayerAutomaticResponseStatus = v.InferOutput<
  typeof ApplicationLayerAutomaticResponseStatusSchema
>

export const BlockActionSchema = v.pipe(
  v.partial(v.object({})),
  v.description(
    '<p>Specifies that Shield Advanced should configure its WAF rules with the WAF <code>Block</code> action. </p> <p>This is only used in the context of the <code>ResponseAction</code> setting. </p> <p>JSON specification: <code>"Block": {}</code> </p>',
  ),
)

export type BlockAction = v.InferOutput<typeof BlockActionSchema>

export const CountActionSchema = v.pipe(
  v.partial(v.object({})),
  v.description(
    '<p>Specifies that Shield Advanced should configure its WAF rules with the WAF <code>Count</code> action. </p> <p>This is only used in the context of the <code>ResponseAction</code> setting. </p> <p>JSON specification: <code>"Count": {}</code> </p>',
  ),
)

export type CountAction = v.InferOutput<typeof CountActionSchema>

export const ResponseActionSchema = v.pipe(
  v.partial(
    v.object({
      Block: v.intersect([
        BlockActionSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Specifies that Shield Advanced should configure its WAF rules with the WAF <code>Block</code> action. </p> <p>You must specify exactly one action, either <code>Block</code> or <code>Count</code>.</p>',
          ),
        ),
      ]),
      Count: v.intersect([
        CountActionSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Specifies that Shield Advanced should configure its WAF rules with the WAF <code>Count</code> action. </p> <p>You must specify exactly one action, either <code>Block</code> or <code>Count</code>.</p>',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'Specifies the action setting that Shield Advanced should use in the WAF rules that it creates on behalf of the protected resource in response to DDoS attacks. You specify this as part of the configuration for the automatic application layer DDoS mitigation feature, when you enable or update automatic mitigation. Shield Advanced creates the WAF rules in a Shield Advanced-managed rule group, inside the web ACL that you have associated with the resource. ',
  ),
)

export type ResponseAction = v.InferOutput<typeof ResponseActionSchema>

export const ApplicationLayerAutomaticResponseConfigurationSchema = v.pipe(
  v.object({
    Status: v.intersect([
      ApplicationLayerAutomaticResponseStatusSchema,
      v.pipe(
        v.any(),
        v.description(
          'Indicates whether automatic application layer DDoS mitigation is enabled for the protection. ',
        ),
      ),
    ]),
    Action: v.intersect([
      ResponseActionSchema,
      v.pipe(
        v.any(),
        v.description(
          'Specifies the action setting that Shield Advanced should use in the WAF rules that it creates on behalf of the protected resource in response to DDoS attacks. You specify this as part of the configuration for the automatic application layer DDoS mitigation feature, when you enable or update automatic mitigation. Shield Advanced creates the WAF rules in a Shield Advanced-managed rule group, inside the web ACL that you have associated with the resource. ',
        ),
      ),
    ]),
  }),
  v.description(
    'The automatic application layer DDoS mitigation settings for a <a>Protection</a>. This configuration determines whether Shield Advanced automatically manages rules in the web ACL in order to respond to application layer events that Shield Advanced determines to be DDoS attacks. ',
  ),
)

export type ApplicationLayerAutomaticResponseConfiguration = v.InferOutput<
  typeof ApplicationLayerAutomaticResponseConfigurationSchema
>

export const ProtectionSchema = v.pipe(
  v.partial(
    v.object({
      Id: v.intersect([
        ProtectionIdSchema,
        v.pipe(v.any(), v.description('The unique identifier (ID) of the protection.')),
      ]),
      Name: v.intersect([
        ProtectionNameSchema,
        v.pipe(
          v.any(),
          v.description(
            'The name of the protection. For example, <code>My CloudFront distributions</code>.',
          ),
        ),
      ]),
      ResourceArn: v.intersect([
        ResourceArnSchema,
        v.pipe(
          v.any(),
          v.description(
            'The ARN (Amazon Resource Name) of the Amazon Web Services resource that is protected.',
          ),
        ),
      ]),
      HealthCheckIds: v.intersect([
        HealthCheckIdsSchema,
        v.pipe(
          v.any(),
          v.description(
            "The unique identifier (ID) for the Route 53 health check that's associated with the protection. ",
          ),
        ),
      ]),
      ProtectionArn: v.intersect([
        ResourceArnSchema,
        v.pipe(v.any(), v.description('The ARN (Amazon Resource Name) of the protection.')),
      ]),
      ApplicationLayerAutomaticResponseConfiguration: v.intersect([
        ApplicationLayerAutomaticResponseConfigurationSchema,
        v.pipe(
          v.any(),
          v.description(
            'The automatic application layer DDoS mitigation settings for the protection. This configuration determines whether Shield Advanced automatically manages rules in the web ACL in order to respond to application layer events that Shield Advanced determines to be DDoS attacks. ',
          ),
        ),
      ]),
    }),
  ),
  v.description('An object that represents a resource that is under DDoS protection.'),
)

export type Protection = v.InferOutput<typeof ProtectionSchema>

export const DescribeProtectionResponseSchema = v.partial(
  v.object({
    Protection: v.intersect([
      ProtectionSchema,
      v.pipe(v.any(), v.description('The <a>Protection</a> that you requested. ')),
    ]),
  }),
)

export type DescribeProtectionResponse = v.InferOutput<typeof DescribeProtectionResponseSchema>

export const DescribeProtectionRequestSchema = v.partial(
  v.object({
    ProtectionId: v.intersect([
      ProtectionIdSchema,
      v.pipe(
        v.any(),
        v.description(
          'The unique identifier (ID) for the <a>Protection</a> object to describe. You must provide either the <code>ResourceArn</code> of the protected resource or the <code>ProtectionID</code> of the protection, but not both.',
        ),
      ),
    ]),
    ResourceArn: v.intersect([
      ResourceArnSchema,
      v.pipe(
        v.any(),
        v.description(
          'The ARN (Amazon Resource Name) of the protected Amazon Web Services resource. You must provide either the <code>ResourceArn</code> of the protected resource or the <code>ProtectionID</code> of the protection, but not both.',
        ),
      ),
    ]),
  }),
)

export type DescribeProtectionRequest = v.InferOutput<typeof DescribeProtectionRequestSchema>

export const ProtectionGroupSchema = v.pipe(
  v.object({
    ProtectionGroupId: v.intersect([
      ProtectionGroupIdSchema,
      v.pipe(
        v.any(),
        v.description(
          'The name of the protection group. You use this to identify the protection group in lists and to manage the protection group, for example to update, delete, or describe it. ',
        ),
      ),
    ]),
    Aggregation: v.intersect([
      ProtectionGroupAggregationSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>Defines how Shield combines resource data for the group in order to detect, mitigate, and report events.</p> <ul> <li> <p>Sum - Use the total traffic across the group. This is a good choice for most cases. Examples include Elastic IP addresses for EC2 instances that scale manually or automatically.</p> </li> <li> <p>Mean - Use the average of the traffic across the group. This is a good choice for resources that share traffic uniformly. Examples include accelerators and load balancers.</p> </li> <li> <p>Max - Use the highest traffic from each resource. This is useful for resources that don't share traffic and for resources that share that traffic in a non-uniform way. Examples include Amazon CloudFront distributions and origin resources for CloudFront distributions.</p> </li> </ul>",
        ),
      ),
    ]),
    Pattern: v.intersect([
      ProtectionGroupPatternSchema,
      v.pipe(
        v.any(),
        v.description(
          'The criteria to use to choose the protected resources for inclusion in the group. You can include all resources that have protections, provide a list of resource ARNs (Amazon Resource Names), or include all resources of a specified resource type.',
        ),
      ),
    ]),
    ResourceType: v.optional(
      v.intersect([
        ProtectedResourceTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The resource type to include in the protection group. All protected resources of this type are included in the protection group. You must set this when you set <code>Pattern</code> to <code>BY_RESOURCE_TYPE</code> and you must not set it for any other <code>Pattern</code> setting. ',
          ),
        ),
      ]),
    ),
    Members: v.intersect([
      ProtectionGroupMembersSchema,
      v.pipe(
        v.any(),
        v.description(
          'The ARNs (Amazon Resource Names) of the resources to include in the protection group. You must set this when you set <code>Pattern</code> to <code>ARBITRARY</code> and you must not set it for any other <code>Pattern</code> setting. ',
        ),
      ),
    ]),
    ProtectionGroupArn: v.optional(
      v.intersect([
        ResourceArnSchema,
        v.pipe(v.any(), v.description('The ARN (Amazon Resource Name) of the protection group.')),
      ]),
    ),
  }),
  v.description(
    'A grouping of protected resources that you and Shield Advanced can monitor as a collective. This resource grouping improves the accuracy of detection and reduces false positives. ',
  ),
)

export type ProtectionGroup = v.InferOutput<typeof ProtectionGroupSchema>

export const DescribeProtectionGroupResponseSchema = v.object({
  ProtectionGroup: v.intersect([
    ProtectionGroupSchema,
    v.pipe(
      v.any(),
      v.description(
        'A grouping of protected resources that you and Shield Advanced can monitor as a collective. This resource grouping improves the accuracy of detection and reduces false positives. ',
      ),
    ),
  ]),
})

export type DescribeProtectionGroupResponse = v.InferOutput<
  typeof DescribeProtectionGroupResponseSchema
>

export const DescribeProtectionGroupRequestSchema = v.object({
  ProtectionGroupId: v.intersect([
    ProtectionGroupIdSchema,
    v.pipe(
      v.any(),
      v.description(
        'The name of the protection group. You use this to identify the protection group in lists and to manage the protection group, for example to update, delete, or describe it. ',
      ),
    ),
  ]),
})

export type DescribeProtectionGroupRequest = v.InferOutput<
  typeof DescribeProtectionGroupRequestSchema
>

export const DurationInSecondsSchema = v.pipe(v.number(), v.integer(), v.minValue(0))

export type DurationInSeconds = v.InferOutput<typeof DurationInSecondsSchema>

export const AutoRenewSchema = v.picklist(['ENABLED', 'DISABLED'])

export type AutoRenew = v.InferOutput<typeof AutoRenewSchema>

export const LimitSchema = v.pipe(
  v.partial(
    v.object({
      Type: v.intersect([StringSchema, v.pipe(v.any(), v.description('The type of protection.'))]),
      Max: v.intersect([
        LongSchema,
        v.pipe(
          v.any(),
          v.description(
            'The maximum number of protections that can be created for the specified <code>Type</code>.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Specifies how many protections of a given type you can create.'),
)

export type Limit = v.InferOutput<typeof LimitSchema>

export const LimitsSchema = v.array(LimitSchema)

export type Limits = v.InferOutput<typeof LimitsSchema>

export const ProactiveEngagementStatusSchema = v.picklist(['ENABLED', 'DISABLED', 'PENDING'])

export type ProactiveEngagementStatus = v.InferOutput<typeof ProactiveEngagementStatusSchema>

export const ProtectionLimitsSchema = v.pipe(
  v.object({
    ProtectedResourceTypeLimits: v.intersect([
      LimitsSchema,
      v.pipe(
        v.any(),
        v.description('The maximum number of resource types that you can specify in a protection.'),
      ),
    ]),
  }),
  v.description('Limits settings on protections for your subscription. '),
)

export type ProtectionLimits = v.InferOutput<typeof ProtectionLimitsSchema>

export const ProtectionGroupArbitraryPatternLimitsSchema = v.pipe(
  v.object({
    MaxMembers: v.intersect([
      LongSchema,
      v.pipe(
        v.any(),
        v.description(
          'The maximum number of resources you can specify for a single arbitrary pattern in a protection group.',
        ),
      ),
    ]),
  }),
  v.description('Limits settings on protection groups with arbitrary pattern type. '),
)

export type ProtectionGroupArbitraryPatternLimits = v.InferOutput<
  typeof ProtectionGroupArbitraryPatternLimitsSchema
>

export const ProtectionGroupPatternTypeLimitsSchema = v.pipe(
  v.object({
    ArbitraryPatternLimits: v.intersect([
      ProtectionGroupArbitraryPatternLimitsSchema,
      v.pipe(
        v.any(),
        v.description('Limits settings on protection groups with arbitrary pattern type. '),
      ),
    ]),
  }),
  v.description('Limits settings by pattern type in the protection groups for your subscription. '),
)

export type ProtectionGroupPatternTypeLimits = v.InferOutput<
  typeof ProtectionGroupPatternTypeLimitsSchema
>

export const ProtectionGroupLimitsSchema = v.pipe(
  v.object({
    MaxProtectionGroups: v.intersect([
      LongSchema,
      v.pipe(
        v.any(),
        v.description('The maximum number of protection groups that you can have at one time. '),
      ),
    ]),
    PatternTypeLimits: v.intersect([
      ProtectionGroupPatternTypeLimitsSchema,
      v.pipe(
        v.any(),
        v.description(
          'Limits settings by pattern type in the protection groups for your subscription. ',
        ),
      ),
    ]),
  }),
  v.description('Limits settings on protection groups for your subscription. '),
)

export type ProtectionGroupLimits = v.InferOutput<typeof ProtectionGroupLimitsSchema>

export const SubscriptionLimitsSchema = v.pipe(
  v.object({
    ProtectionLimits: v.intersect([
      ProtectionLimitsSchema,
      v.pipe(v.any(), v.description('Limits settings on protections for your subscription. ')),
    ]),
    ProtectionGroupLimits: v.intersect([
      ProtectionGroupLimitsSchema,
      v.pipe(
        v.any(),
        v.description('Limits settings on protection groups for your subscription. '),
      ),
    ]),
  }),
  v.description('Limits settings for your subscription. '),
)

export type SubscriptionLimits = v.InferOutput<typeof SubscriptionLimitsSchema>

export const SubscriptionSchema = v.pipe(
  v.object({
    StartTime: v.optional(
      v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description('The start time of the subscription, in Unix time in seconds. '),
        ),
      ]),
    ),
    EndTime: v.optional(
      v.intersect([
        TimestampSchema,
        v.pipe(v.any(), v.description('The date and time your subscription will end.')),
      ]),
    ),
    TimeCommitmentInSeconds: v.optional(
      v.intersect([
        DurationInSecondsSchema,
        v.pipe(
          v.any(),
          v.description(
            'The length, in seconds, of the Shield Advanced subscription for the account.',
          ),
        ),
      ]),
    ),
    AutoRenew: v.optional(
      v.intersect([
        AutoRenewSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>If <code>ENABLED</code>, the subscription will be automatically renewed at the end of the existing subscription period.</p> <p>When you initally create a subscription, <code>AutoRenew</code> is set to <code>ENABLED</code>. You can change this by submitting an <code>UpdateSubscription</code> request. If the <code>UpdateSubscription</code> request does not included a value for <code>AutoRenew</code>, the existing value for <code>AutoRenew</code> remains unchanged.</p>',
          ),
        ),
      ]),
    ),
    Limits: v.optional(
      v.intersect([
        LimitsSchema,
        v.pipe(
          v.any(),
          v.description('Specifies how many protections of a given type you can create.'),
        ),
      ]),
    ),
    ProactiveEngagementStatus: v.optional(
      v.intersect([
        ProactiveEngagementStatusSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>If <code>ENABLED</code>, the Shield Response Team (SRT) will use email and phone to notify contacts about escalations to the SRT and to initiate proactive customer support.</p> <p>If <code>PENDING</code>, you have requested proactive engagement and the request is pending. The status changes to <code>ENABLED</code> when your request is fully processed.</p> <p>If <code>DISABLED</code>, the SRT will not proactively notify contacts about escalations or to initiate proactive customer support. </p>',
          ),
        ),
      ]),
    ),
    SubscriptionLimits: v.intersect([
      SubscriptionLimitsSchema,
      v.pipe(v.any(), v.description('Limits settings for your subscription. ')),
    ]),
    SubscriptionArn: v.optional(
      v.intersect([
        ResourceArnSchema,
        v.pipe(v.any(), v.description('The ARN (Amazon Resource Name) of the subscription.')),
      ]),
    ),
  }),
  v.description('Information about the Shield Advanced subscription for an account.'),
)

export type Subscription = v.InferOutput<typeof SubscriptionSchema>

export const DescribeSubscriptionResponseSchema = v.partial(
  v.object({
    Subscription: v.intersect([
      SubscriptionSchema,
      v.pipe(v.any(), v.description('The Shield Advanced subscription details for an account.')),
    ]),
  }),
)

export type DescribeSubscriptionResponse = v.InferOutput<typeof DescribeSubscriptionResponseSchema>

export const DescribeSubscriptionRequestSchema = v.partial(v.object({}))

export type DescribeSubscriptionRequest = v.InferOutput<typeof DescribeSubscriptionRequestSchema>

export const DisableApplicationLayerAutomaticResponseResponseSchema = v.partial(v.object({}))

export type DisableApplicationLayerAutomaticResponseResponse = v.InferOutput<
  typeof DisableApplicationLayerAutomaticResponseResponseSchema
>

export const DisableApplicationLayerAutomaticResponseRequestSchema = v.object({
  ResourceArn: v.intersect([
    ResourceArnSchema,
    v.pipe(v.any(), v.description('The ARN (Amazon Resource Name) of the protected resource.')),
  ]),
})

export type DisableApplicationLayerAutomaticResponseRequest = v.InferOutput<
  typeof DisableApplicationLayerAutomaticResponseRequestSchema
>

export const DisableProactiveEngagementResponseSchema = v.partial(v.object({}))

export type DisableProactiveEngagementResponse = v.InferOutput<
  typeof DisableProactiveEngagementResponseSchema
>

export const DisableProactiveEngagementRequestSchema = v.partial(v.object({}))

export type DisableProactiveEngagementRequest = v.InferOutput<
  typeof DisableProactiveEngagementRequestSchema
>

export const DisassociateDRTLogBucketResponseSchema = v.partial(v.object({}))

export type DisassociateDRTLogBucketResponse = v.InferOutput<
  typeof DisassociateDRTLogBucketResponseSchema
>

export const DisassociateDRTLogBucketRequestSchema = v.object({
  LogBucket: v.intersect([
    LogBucketSchema,
    v.pipe(
      v.any(),
      v.description('The Amazon S3 bucket that contains the logs that you want to share.'),
    ),
  ]),
})

export type DisassociateDRTLogBucketRequest = v.InferOutput<
  typeof DisassociateDRTLogBucketRequestSchema
>

export const DisassociateDRTRoleResponseSchema = v.partial(v.object({}))

export type DisassociateDRTRoleResponse = v.InferOutput<typeof DisassociateDRTRoleResponseSchema>

export const DisassociateDRTRoleRequestSchema = v.partial(v.object({}))

export type DisassociateDRTRoleRequest = v.InferOutput<typeof DisassociateDRTRoleRequestSchema>

export const DisassociateHealthCheckResponseSchema = v.partial(v.object({}))

export type DisassociateHealthCheckResponse = v.InferOutput<
  typeof DisassociateHealthCheckResponseSchema
>

export const DisassociateHealthCheckRequestSchema = v.object({
  ProtectionId: v.intersect([
    ProtectionIdSchema,
    v.pipe(
      v.any(),
      v.description(
        'The unique identifier (ID) for the <a>Protection</a> object to remove the health check association from. ',
      ),
    ),
  ]),
  HealthCheckArn: v.intersect([
    HealthCheckArnSchema,
    v.pipe(
      v.any(),
      v.description(
        'The Amazon Resource Name (ARN) of the health check that is associated with the protection.',
      ),
    ),
  ]),
})

export type DisassociateHealthCheckRequest = v.InferOutput<
  typeof DisassociateHealthCheckRequestSchema
>

export const EnableApplicationLayerAutomaticResponseResponseSchema = v.partial(v.object({}))

export type EnableApplicationLayerAutomaticResponseResponse = v.InferOutput<
  typeof EnableApplicationLayerAutomaticResponseResponseSchema
>

export const EnableApplicationLayerAutomaticResponseRequestSchema = v.object({
  ResourceArn: v.intersect([
    ResourceArnSchema,
    v.pipe(v.any(), v.description('The ARN (Amazon Resource Name) of the protected resource.')),
  ]),
  Action: v.intersect([
    ResponseActionSchema,
    v.pipe(
      v.any(),
      v.description(
        'Specifies the action setting that Shield Advanced should use in the WAF rules that it creates on behalf of the protected resource in response to DDoS attacks. You specify this as part of the configuration for the automatic application layer DDoS mitigation feature, when you enable or update automatic mitigation. Shield Advanced creates the WAF rules in a Shield Advanced-managed rule group, inside the web ACL that you have associated with the resource. ',
      ),
    ),
  ]),
})

export type EnableApplicationLayerAutomaticResponseRequest = v.InferOutput<
  typeof EnableApplicationLayerAutomaticResponseRequestSchema
>

export const EnableProactiveEngagementResponseSchema = v.partial(v.object({}))

export type EnableProactiveEngagementResponse = v.InferOutput<
  typeof EnableProactiveEngagementResponseSchema
>

export const EnableProactiveEngagementRequestSchema = v.partial(v.object({}))

export type EnableProactiveEngagementRequest = v.InferOutput<
  typeof EnableProactiveEngagementRequestSchema
>

export const SubscriptionStateSchema = v.picklist(['ACTIVE', 'INACTIVE'])

export type SubscriptionState = v.InferOutput<typeof SubscriptionStateSchema>

export const GetSubscriptionStateResponseSchema = v.object({
  SubscriptionState: v.intersect([
    SubscriptionStateSchema,
    v.pipe(v.any(), v.description('The status of the subscription.')),
  ]),
})

export type GetSubscriptionStateResponse = v.InferOutput<typeof GetSubscriptionStateResponseSchema>

export const GetSubscriptionStateRequestSchema = v.partial(v.object({}))

export type GetSubscriptionStateRequest = v.InferOutput<typeof GetSubscriptionStateRequestSchema>

export const AttackVectorDescriptionSchema = v.pipe(
  v.object({
    VectorType: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The attack type. Valid values:</p> <ul> <li> <p>UDP_TRAFFIC</p> </li> <li> <p>UDP_FRAGMENT</p> </li> <li> <p>GENERIC_UDP_REFLECTION</p> </li> <li> <p>DNS_REFLECTION</p> </li> <li> <p>NTP_REFLECTION</p> </li> <li> <p>CHARGEN_REFLECTION</p> </li> <li> <p>SSDP_REFLECTION</p> </li> <li> <p>PORT_MAPPER</p> </li> <li> <p>RIP_REFLECTION</p> </li> <li> <p>SNMP_REFLECTION</p> </li> <li> <p>MSSQL_REFLECTION</p> </li> <li> <p>NET_BIOS_REFLECTION</p> </li> <li> <p>SYN_FLOOD</p> </li> <li> <p>ACK_FLOOD</p> </li> <li> <p>REQUEST_FLOOD</p> </li> <li> <p>HTTP_REFLECTION</p> </li> <li> <p>UDS_REFLECTION</p> </li> <li> <p>MEMCACHED_REFLECTION</p> </li> </ul>',
        ),
      ),
    ]),
  }),
  v.description('Describes the attack.'),
)

export type AttackVectorDescription = v.InferOutput<typeof AttackVectorDescriptionSchema>

export const AttackVectorDescriptionListSchema = v.array(AttackVectorDescriptionSchema)

export type AttackVectorDescriptionList = v.InferOutput<typeof AttackVectorDescriptionListSchema>

export const AttackSummarySchema = v.pipe(
  v.partial(
    v.object({
      AttackId: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The unique identifier (ID) of the attack.')),
      ]),
      ResourceArn: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('The ARN (Amazon Resource Name) of the resource that was attacked.'),
        ),
      ]),
      StartTime: v.intersect([
        AttackTimestampSchema,
        v.pipe(v.any(), v.description('The start time of the attack, in Unix time in seconds. ')),
      ]),
      EndTime: v.intersect([
        AttackTimestampSchema,
        v.pipe(v.any(), v.description('The end time of the attack, in Unix time in seconds. ')),
      ]),
      AttackVectors: v.intersect([
        AttackVectorDescriptionListSchema,
        v.pipe(v.any(), v.description('The list of attacks for a specified time period.')),
      ]),
    }),
  ),
  v.description('Summarizes all DDoS attacks for a specified time period.'),
)

export type AttackSummary = v.InferOutput<typeof AttackSummarySchema>

export const AttackSummariesSchema = v.array(AttackSummarySchema)

export type AttackSummaries = v.InferOutput<typeof AttackSummariesSchema>

export const TokenSchema = v.pipe(
  v.string(),
  v.regex(/^.*$/),
  v.minCodePoints(1),
  v.maxCodePoints(4096),
)

export type Token = v.InferOutput<typeof TokenSchema>

export const ListAttacksResponseSchema = v.partial(
  v.object({
    AttackSummaries: v.intersect([
      AttackSummariesSchema,
      v.pipe(v.any(), v.description('The attack information for the specified time range.')),
    ]),
    NextToken: v.intersect([
      TokenSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>When you request a list of objects from Shield Advanced, if the response does not include all of the remaining available objects, Shield Advanced includes a <code>NextToken</code> value in the response. You can retrieve the next batch of objects by requesting the list again and providing the token that was returned by the prior call in your request. </p> <p>You can indicate the maximum number of objects that you want Shield Advanced to return for a single call with the <code>MaxResults</code> setting. Shield Advanced will not return more than <code>MaxResults</code> objects, but may return fewer, even if more objects are still available.</p> <p>Whenever more objects remain that Shield Advanced has not yet returned to you, the response will include a <code>NextToken</code> value.</p>',
        ),
      ),
    ]),
  }),
)

export type ListAttacksResponse = v.InferOutput<typeof ListAttacksResponseSchema>

export const ResourceArnFilterListSchema = v.array(ResourceArnSchema)

export type ResourceArnFilterList = v.InferOutput<typeof ResourceArnFilterListSchema>

export const MaxResultsSchema = v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(10000))

export type MaxResults = v.InferOutput<typeof MaxResultsSchema>

export const ListAttacksRequestSchema = v.partial(
  v.object({
    ResourceArns: v.intersect([
      ResourceArnFilterListSchema,
      v.pipe(
        v.any(),
        v.description(
          'The ARNs (Amazon Resource Names) of the resources that were attacked. If you leave this blank, all applicable resources for this account will be included.',
        ),
      ),
    ]),
    StartTime: v.intersect([
      TimeRangeSchema,
      v.pipe(
        v.any(),
        v.description(
          'The start of the time period for the attacks. This is a <code>timestamp</code> type. The request syntax listing for this call indicates a <code>number</code> type, but you can provide the time in any valid <a href="https://docs.aws.amazon.com/cli/latest/userguide/cli-usage-parameters-types.html#parameter-type-timestamp">timestamp format</a> setting. ',
        ),
      ),
    ]),
    EndTime: v.intersect([
      TimeRangeSchema,
      v.pipe(
        v.any(),
        v.description(
          'The end of the time period for the attacks. This is a <code>timestamp</code> type. The request syntax listing for this call indicates a <code>number</code> type, but you can provide the time in any valid <a href="https://docs.aws.amazon.com/cli/latest/userguide/cli-usage-parameters-types.html#parameter-type-timestamp">timestamp format</a> setting. ',
        ),
      ),
    ]),
    NextToken: v.intersect([
      TokenSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>When you request a list of objects from Shield Advanced, if the response does not include all of the remaining available objects, Shield Advanced includes a <code>NextToken</code> value in the response. You can retrieve the next batch of objects by requesting the list again and providing the token that was returned by the prior call in your request. </p> <p>You can indicate the maximum number of objects that you want Shield Advanced to return for a single call with the <code>MaxResults</code> setting. Shield Advanced will not return more than <code>MaxResults</code> objects, but may return fewer, even if more objects are still available.</p> <p>Whenever more objects remain that Shield Advanced has not yet returned to you, the response will include a <code>NextToken</code> value.</p> <p>On your first call to a list operation, leave this setting empty.</p>',
        ),
      ),
    ]),
    MaxResults: v.intersect([
      MaxResultsSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The greatest number of objects that you want Shield Advanced to return to the list request. Shield Advanced might return fewer objects than you indicate in this setting, even if more objects are available. If there are more objects remaining, Shield Advanced will always also return a <code>NextToken</code> value in the response.</p> <p>The default setting is 20.</p>',
        ),
      ),
    ]),
  }),
)

export type ListAttacksRequest = v.InferOutput<typeof ListAttacksRequestSchema>

export const ProtectionGroupsSchema = v.array(ProtectionGroupSchema)

export type ProtectionGroups = v.InferOutput<typeof ProtectionGroupsSchema>

export const ListProtectionGroupsResponseSchema = v.object({
  ProtectionGroups: v.intersect([ProtectionGroupsSchema, v.pipe(v.any(), v.description('<p/>'))]),
  NextToken: v.optional(
    v.intersect([
      TokenSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>When you request a list of objects from Shield Advanced, if the response does not include all of the remaining available objects, Shield Advanced includes a <code>NextToken</code> value in the response. You can retrieve the next batch of objects by requesting the list again and providing the token that was returned by the prior call in your request. </p> <p>You can indicate the maximum number of objects that you want Shield Advanced to return for a single call with the <code>MaxResults</code> setting. Shield Advanced will not return more than <code>MaxResults</code> objects, but may return fewer, even if more objects are still available.</p> <p>Whenever more objects remain that Shield Advanced has not yet returned to you, the response will include a <code>NextToken</code> value.</p>',
        ),
      ),
    ]),
  ),
})

export type ListProtectionGroupsResponse = v.InferOutput<typeof ListProtectionGroupsResponseSchema>

export const ProtectionGroupIdFiltersSchema = v.pipe(v.array(ProtectionGroupIdSchema), v.length(1))

export type ProtectionGroupIdFilters = v.InferOutput<typeof ProtectionGroupIdFiltersSchema>

export const ProtectionGroupPatternFiltersSchema = v.pipe(
  v.array(ProtectionGroupPatternSchema),
  v.length(1),
)

export type ProtectionGroupPatternFilters = v.InferOutput<
  typeof ProtectionGroupPatternFiltersSchema
>

export const ProtectedResourceTypeFiltersSchema = v.pipe(
  v.array(ProtectedResourceTypeSchema),
  v.length(1),
)

export type ProtectedResourceTypeFilters = v.InferOutput<typeof ProtectedResourceTypeFiltersSchema>

export const ProtectionGroupAggregationFiltersSchema = v.pipe(
  v.array(ProtectionGroupAggregationSchema),
  v.length(1),
)

export type ProtectionGroupAggregationFilters = v.InferOutput<
  typeof ProtectionGroupAggregationFiltersSchema
>

export const InclusionProtectionGroupFiltersSchema = v.pipe(
  v.partial(
    v.object({
      ProtectionGroupIds: v.intersect([
        ProtectionGroupIdFiltersSchema,
        v.pipe(
          v.any(),
          v.description('The ID of the protection group that you want to retrieve. '),
        ),
      ]),
      Patterns: v.intersect([
        ProtectionGroupPatternFiltersSchema,
        v.pipe(
          v.any(),
          v.description(
            'The pattern specification of the protection groups that you want to retrieve. ',
          ),
        ),
      ]),
      ResourceTypes: v.intersect([
        ProtectedResourceTypeFiltersSchema,
        v.pipe(
          v.any(),
          v.description(
            "The resource type configuration of the protection groups that you want to retrieve. In the protection group configuration, you specify the resource type when you set the group's <code>Pattern</code> to <code>BY_RESOURCE_TYPE</code>. ",
          ),
        ),
      ]),
      Aggregations: v.intersect([
        ProtectionGroupAggregationFiltersSchema,
        v.pipe(
          v.any(),
          v.description(
            'The aggregation setting of the protection groups that you want to retrieve. ',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'Narrows the set of protection groups that the call retrieves. You can retrieve a single protection group by its name and you can retrieve all protection groups that are configured with a specific pattern, aggregation, or resource type. You can provide up to one criteria per filter type. Shield Advanced returns the protection groups that exactly match all of the search criteria that you provide.',
  ),
)

export type InclusionProtectionGroupFilters = v.InferOutput<
  typeof InclusionProtectionGroupFiltersSchema
>

export const ListProtectionGroupsRequestSchema = v.partial(
  v.object({
    NextToken: v.intersect([
      TokenSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>When you request a list of objects from Shield Advanced, if the response does not include all of the remaining available objects, Shield Advanced includes a <code>NextToken</code> value in the response. You can retrieve the next batch of objects by requesting the list again and providing the token that was returned by the prior call in your request. </p> <p>You can indicate the maximum number of objects that you want Shield Advanced to return for a single call with the <code>MaxResults</code> setting. Shield Advanced will not return more than <code>MaxResults</code> objects, but may return fewer, even if more objects are still available.</p> <p>Whenever more objects remain that Shield Advanced has not yet returned to you, the response will include a <code>NextToken</code> value.</p> <p>On your first call to a list operation, leave this setting empty.</p>',
        ),
      ),
    ]),
    MaxResults: v.intersect([
      MaxResultsSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The greatest number of objects that you want Shield Advanced to return to the list request. Shield Advanced might return fewer objects than you indicate in this setting, even if more objects are available. If there are more objects remaining, Shield Advanced will always also return a <code>NextToken</code> value in the response.</p> <p>The default setting is 20.</p>',
        ),
      ),
    ]),
    InclusionFilters: v.intersect([
      InclusionProtectionGroupFiltersSchema,
      v.pipe(
        v.any(),
        v.description(
          'Narrows the set of protection groups that the call retrieves. You can retrieve a single protection group by its name and you can retrieve all protection groups that are configured with specific pattern or aggregation settings. You can provide up to one criteria per filter type. Shield Advanced returns the protection groups that exactly match all of the search criteria that you provide.',
        ),
      ),
    ]),
  }),
)

export type ListProtectionGroupsRequest = v.InferOutput<typeof ListProtectionGroupsRequestSchema>

export const InvalidPaginationTokenExceptionSchema = v.any()

export type InvalidPaginationTokenException = v.InferOutput<
  typeof InvalidPaginationTokenExceptionSchema
>

export const ProtectionsSchema = v.array(ProtectionSchema)

export type Protections = v.InferOutput<typeof ProtectionsSchema>

export const ListProtectionsResponseSchema = v.partial(
  v.object({
    Protections: v.intersect([
      ProtectionsSchema,
      v.pipe(v.any(), v.description('The array of enabled <a>Protection</a> objects.')),
    ]),
    NextToken: v.intersect([
      TokenSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>When you request a list of objects from Shield Advanced, if the response does not include all of the remaining available objects, Shield Advanced includes a <code>NextToken</code> value in the response. You can retrieve the next batch of objects by requesting the list again and providing the token that was returned by the prior call in your request. </p> <p>You can indicate the maximum number of objects that you want Shield Advanced to return for a single call with the <code>MaxResults</code> setting. Shield Advanced will not return more than <code>MaxResults</code> objects, but may return fewer, even if more objects are still available.</p> <p>Whenever more objects remain that Shield Advanced has not yet returned to you, the response will include a <code>NextToken</code> value.</p>',
        ),
      ),
    ]),
  }),
)

export type ListProtectionsResponse = v.InferOutput<typeof ListProtectionsResponseSchema>

export const ResourceArnFiltersSchema = v.pipe(v.array(ResourceArnSchema), v.length(1))

export type ResourceArnFilters = v.InferOutput<typeof ResourceArnFiltersSchema>

export const ProtectionNameFiltersSchema = v.pipe(v.array(ProtectionNameSchema), v.length(1))

export type ProtectionNameFilters = v.InferOutput<typeof ProtectionNameFiltersSchema>

export const InclusionProtectionFiltersSchema = v.pipe(
  v.partial(
    v.object({
      ResourceArns: v.intersect([
        ResourceArnFiltersSchema,
        v.pipe(
          v.any(),
          v.description(
            'The ARN (Amazon Resource Name) of the resource whose protection you want to retrieve. ',
          ),
        ),
      ]),
      ProtectionNames: v.intersect([
        ProtectionNameFiltersSchema,
        v.pipe(v.any(), v.description('The name of the protection that you want to retrieve. ')),
      ]),
      ResourceTypes: v.intersect([
        ProtectedResourceTypeFiltersSchema,
        v.pipe(
          v.any(),
          v.description('The type of protected resource whose protections you want to retrieve. '),
        ),
      ]),
    }),
  ),
  v.description(
    'Narrows the set of protections that the call retrieves. You can retrieve a single protection by providing its name or the ARN (Amazon Resource Name) of its protected resource. You can also retrieve all protections for a specific resource type. You can provide up to one criteria per filter type. Shield Advanced returns protections that exactly match all of the filter criteria that you provide.',
  ),
)

export type InclusionProtectionFilters = v.InferOutput<typeof InclusionProtectionFiltersSchema>

export const ListProtectionsRequestSchema = v.partial(
  v.object({
    NextToken: v.intersect([
      TokenSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>When you request a list of objects from Shield Advanced, if the response does not include all of the remaining available objects, Shield Advanced includes a <code>NextToken</code> value in the response. You can retrieve the next batch of objects by requesting the list again and providing the token that was returned by the prior call in your request. </p> <p>You can indicate the maximum number of objects that you want Shield Advanced to return for a single call with the <code>MaxResults</code> setting. Shield Advanced will not return more than <code>MaxResults</code> objects, but may return fewer, even if more objects are still available.</p> <p>Whenever more objects remain that Shield Advanced has not yet returned to you, the response will include a <code>NextToken</code> value.</p> <p>On your first call to a list operation, leave this setting empty.</p>',
        ),
      ),
    ]),
    MaxResults: v.intersect([
      MaxResultsSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The greatest number of objects that you want Shield Advanced to return to the list request. Shield Advanced might return fewer objects than you indicate in this setting, even if more objects are available. If there are more objects remaining, Shield Advanced will always also return a <code>NextToken</code> value in the response.</p> <p>The default setting is 20.</p>',
        ),
      ),
    ]),
    InclusionFilters: v.intersect([
      InclusionProtectionFiltersSchema,
      v.pipe(
        v.any(),
        v.description(
          'Narrows the set of protections that the call retrieves. You can retrieve a single protection by providing its name or the ARN (Amazon Resource Name) of its protected resource. You can also retrieve all protections for a specific resource type. You can provide up to one criteria per filter type. Shield Advanced returns protections that exactly match all of the filter criteria that you provide.',
        ),
      ),
    ]),
  }),
)

export type ListProtectionsRequest = v.InferOutput<typeof ListProtectionsRequestSchema>

export const ResourceArnListSchema = v.array(ResourceArnSchema)

export type ResourceArnList = v.InferOutput<typeof ResourceArnListSchema>

export const ListResourcesInProtectionGroupResponseSchema = v.object({
  ResourceArns: v.intersect([
    ResourceArnListSchema,
    v.pipe(
      v.any(),
      v.description(
        'The Amazon Resource Names (ARNs) of the resources that are included in the protection group.',
      ),
    ),
  ]),
  NextToken: v.optional(
    v.intersect([
      TokenSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>When you request a list of objects from Shield Advanced, if the response does not include all of the remaining available objects, Shield Advanced includes a <code>NextToken</code> value in the response. You can retrieve the next batch of objects by requesting the list again and providing the token that was returned by the prior call in your request. </p> <p>You can indicate the maximum number of objects that you want Shield Advanced to return for a single call with the <code>MaxResults</code> setting. Shield Advanced will not return more than <code>MaxResults</code> objects, but may return fewer, even if more objects are still available.</p> <p>Whenever more objects remain that Shield Advanced has not yet returned to you, the response will include a <code>NextToken</code> value.</p>',
        ),
      ),
    ]),
  ),
})

export type ListResourcesInProtectionGroupResponse = v.InferOutput<
  typeof ListResourcesInProtectionGroupResponseSchema
>

export const ListResourcesInProtectionGroupRequestSchema = v.object({
  ProtectionGroupId: v.intersect([
    ProtectionGroupIdSchema,
    v.pipe(
      v.any(),
      v.description(
        'The name of the protection group. You use this to identify the protection group in lists and to manage the protection group, for example to update, delete, or describe it. ',
      ),
    ),
  ]),
  NextToken: v.optional(
    v.intersect([
      TokenSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>When you request a list of objects from Shield Advanced, if the response does not include all of the remaining available objects, Shield Advanced includes a <code>NextToken</code> value in the response. You can retrieve the next batch of objects by requesting the list again and providing the token that was returned by the prior call in your request. </p> <p>You can indicate the maximum number of objects that you want Shield Advanced to return for a single call with the <code>MaxResults</code> setting. Shield Advanced will not return more than <code>MaxResults</code> objects, but may return fewer, even if more objects are still available.</p> <p>Whenever more objects remain that Shield Advanced has not yet returned to you, the response will include a <code>NextToken</code> value.</p> <p>On your first call to a list operation, leave this setting empty.</p>',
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
          '<p>The greatest number of objects that you want Shield Advanced to return to the list request. Shield Advanced might return fewer objects than you indicate in this setting, even if more objects are available. If there are more objects remaining, Shield Advanced will always also return a <code>NextToken</code> value in the response.</p> <p>The default setting is 20.</p>',
        ),
      ),
    ]),
  ),
})

export type ListResourcesInProtectionGroupRequest = v.InferOutput<
  typeof ListResourcesInProtectionGroupRequestSchema
>

export const ListTagsForResourceResponseSchema = v.partial(
  v.object({
    Tags: v.intersect([
      TagListSchema,
      v.pipe(
        v.any(),
        v.description('A list of tag key and value pairs associated with the specified resource.'),
      ),
    ]),
  }),
)

export type ListTagsForResourceResponse = v.InferOutput<typeof ListTagsForResourceResponseSchema>

export const ListTagsForResourceRequestSchema = v.object({
  ResourceARN: v.intersect([
    ResourceArnSchema,
    v.pipe(
      v.any(),
      v.description('The Amazon Resource Name (ARN) of the resource to get tags for.'),
    ),
  ]),
})

export type ListTagsForResourceRequest = v.InferOutput<typeof ListTagsForResourceRequestSchema>

export const TagResourceResponseSchema = v.partial(v.object({}))

export type TagResourceResponse = v.InferOutput<typeof TagResourceResponseSchema>

export const TagResourceRequestSchema = v.object({
  ResourceARN: v.intersect([
    ResourceArnSchema,
    v.pipe(
      v.any(),
      v.description(
        'The Amazon Resource Name (ARN) of the resource that you want to add or update tags for.',
      ),
    ),
  ]),
  Tags: v.intersect([
    TagListSchema,
    v.pipe(v.any(), v.description('The tags that you want to modify or add to the resource.')),
  ]),
})

export type TagResourceRequest = v.InferOutput<typeof TagResourceRequestSchema>

export const UntagResourceResponseSchema = v.partial(v.object({}))

export type UntagResourceResponse = v.InferOutput<typeof UntagResourceResponseSchema>

export const TagKeyListSchema = v.pipe(v.array(TagKeySchema), v.minLength(0), v.maxLength(200))

export type TagKeyList = v.InferOutput<typeof TagKeyListSchema>

export const UntagResourceRequestSchema = v.object({
  ResourceARN: v.intersect([
    ResourceArnSchema,
    v.pipe(
      v.any(),
      v.description(
        'The Amazon Resource Name (ARN) of the resource that you want to remove tags from.',
      ),
    ),
  ]),
  TagKeys: v.intersect([
    TagKeyListSchema,
    v.pipe(
      v.any(),
      v.description('The tag key for each tag that you want to remove from the resource.'),
    ),
  ]),
})

export type UntagResourceRequest = v.InferOutput<typeof UntagResourceRequestSchema>

export const UpdateApplicationLayerAutomaticResponseResponseSchema = v.partial(v.object({}))

export type UpdateApplicationLayerAutomaticResponseResponse = v.InferOutput<
  typeof UpdateApplicationLayerAutomaticResponseResponseSchema
>

export const UpdateApplicationLayerAutomaticResponseRequestSchema = v.object({
  ResourceArn: v.intersect([
    ResourceArnSchema,
    v.pipe(v.any(), v.description('The ARN (Amazon Resource Name) of the resource.')),
  ]),
  Action: v.intersect([
    ResponseActionSchema,
    v.pipe(
      v.any(),
      v.description(
        'Specifies the action setting that Shield Advanced should use in the WAF rules that it creates on behalf of the protected resource in response to DDoS attacks. You specify this as part of the configuration for the automatic application layer DDoS mitigation feature, when you enable or update automatic mitigation. Shield Advanced creates the WAF rules in a Shield Advanced-managed rule group, inside the web ACL that you have associated with the resource. ',
      ),
    ),
  ]),
})

export type UpdateApplicationLayerAutomaticResponseRequest = v.InferOutput<
  typeof UpdateApplicationLayerAutomaticResponseRequestSchema
>

export const UpdateEmergencyContactSettingsResponseSchema = v.partial(v.object({}))

export type UpdateEmergencyContactSettingsResponse = v.InferOutput<
  typeof UpdateEmergencyContactSettingsResponseSchema
>

export const UpdateEmergencyContactSettingsRequestSchema = v.partial(
  v.object({
    EmergencyContactList: v.intersect([
      EmergencyContactListSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>A list of email addresses and phone numbers that the Shield Response Team (SRT) can use to contact you if you have proactive engagement enabled, for escalations to the SRT and to initiate proactive customer support.</p> <p>If you have proactive engagement enabled, the contact list must include at least one phone number.</p>',
        ),
      ),
    ]),
  }),
)

export type UpdateEmergencyContactSettingsRequest = v.InferOutput<
  typeof UpdateEmergencyContactSettingsRequestSchema
>

export const UpdateProtectionGroupResponseSchema = v.partial(v.object({}))

export type UpdateProtectionGroupResponse = v.InferOutput<
  typeof UpdateProtectionGroupResponseSchema
>

export const UpdateProtectionGroupRequestSchema = v.object({
  ProtectionGroupId: v.intersect([
    ProtectionGroupIdSchema,
    v.pipe(
      v.any(),
      v.description(
        'The name of the protection group. You use this to identify the protection group in lists and to manage the protection group, for example to update, delete, or describe it. ',
      ),
    ),
  ]),
  Aggregation: v.intersect([
    ProtectionGroupAggregationSchema,
    v.pipe(
      v.any(),
      v.description(
        "<p>Defines how Shield combines resource data for the group in order to detect, mitigate, and report events.</p> <ul> <li> <p>Sum - Use the total traffic across the group. This is a good choice for most cases. Examples include Elastic IP addresses for EC2 instances that scale manually or automatically.</p> </li> <li> <p>Mean - Use the average of the traffic across the group. This is a good choice for resources that share traffic uniformly. Examples include accelerators and load balancers.</p> </li> <li> <p>Max - Use the highest traffic from each resource. This is useful for resources that don't share traffic and for resources that share that traffic in a non-uniform way. Examples include Amazon CloudFront distributions and origin resources for CloudFront distributions.</p> </li> </ul>",
      ),
    ),
  ]),
  Pattern: v.intersect([
    ProtectionGroupPatternSchema,
    v.pipe(
      v.any(),
      v.description(
        'The criteria to use to choose the protected resources for inclusion in the group. You can include all resources that have protections, provide a list of resource Amazon Resource Names (ARNs), or include all resources of a specified resource type.',
      ),
    ),
  ]),
  ResourceType: v.optional(
    v.intersect([
      ProtectedResourceTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          'The resource type to include in the protection group. All protected resources of this type are included in the protection group. You must set this when you set <code>Pattern</code> to <code>BY_RESOURCE_TYPE</code> and you must not set it for any other <code>Pattern</code> setting. ',
        ),
      ),
    ]),
  ),
  Members: v.optional(
    v.intersect([
      ProtectionGroupMembersSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon Resource Names (ARNs) of the resources to include in the protection group. You must set this when you set <code>Pattern</code> to <code>ARBITRARY</code> and you must not set it for any other <code>Pattern</code> setting. ',
        ),
      ),
    ]),
  ),
})

export type UpdateProtectionGroupRequest = v.InferOutput<typeof UpdateProtectionGroupRequestSchema>

export const UpdateSubscriptionResponseSchema = v.partial(v.object({}))

export type UpdateSubscriptionResponse = v.InferOutput<typeof UpdateSubscriptionResponseSchema>

export const UpdateSubscriptionRequestSchema = v.partial(
  v.object({
    AutoRenew: v.intersect([
      AutoRenewSchema,
      v.pipe(
        v.any(),
        v.description(
          'When you initally create a subscription, <code>AutoRenew</code> is set to <code>ENABLED</code>. If <code>ENABLED</code>, the subscription will be automatically renewed at the end of the existing subscription period. You can change this by submitting an <code>UpdateSubscription</code> request. If the <code>UpdateSubscription</code> request does not included a value for <code>AutoRenew</code>, the existing value for <code>AutoRenew</code> remains unchanged.',
        ),
      ),
    ]),
  }),
)

export type UpdateSubscriptionRequest = v.InferOutput<typeof UpdateSubscriptionRequestSchema>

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

export const postXAmzTargetAWSShield20160616AssociateDRTLogBucketHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AWSShield_20160616.AssociateDRTLogBucket'),
  }),
  json: AssociateDRTLogBucketRequestSchema,
  response: AssociateDRTLogBucketResponseSchema,
})

export const postXAmzTargetAWSShield20160616AssociateDRTRoleHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AWSShield_20160616.AssociateDRTRole'),
  }),
  json: AssociateDRTRoleRequestSchema,
  response: AssociateDRTRoleResponseSchema,
})

export const postXAmzTargetAWSShield20160616AssociateHealthCheckHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AWSShield_20160616.AssociateHealthCheck'),
  }),
  json: AssociateHealthCheckRequestSchema,
  response: AssociateHealthCheckResponseSchema,
})

export const postXAmzTargetAWSShield20160616AssociateProactiveEngagementDetailsHandler =
  defineHandler({
    header: v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('AWSShield_20160616.AssociateProactiveEngagementDetails'),
    }),
    json: AssociateProactiveEngagementDetailsRequestSchema,
    response: AssociateProactiveEngagementDetailsResponseSchema,
  })

export const postXAmzTargetAWSShield20160616CreateProtectionHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AWSShield_20160616.CreateProtection'),
  }),
  json: CreateProtectionRequestSchema,
  response: CreateProtectionResponseSchema,
})

export const postXAmzTargetAWSShield20160616CreateProtectionGroupHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AWSShield_20160616.CreateProtectionGroup'),
  }),
  json: CreateProtectionGroupRequestSchema,
  response: CreateProtectionGroupResponseSchema,
})

export const postXAmzTargetAWSShield20160616CreateSubscriptionHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AWSShield_20160616.CreateSubscription'),
  }),
  json: CreateSubscriptionRequestSchema,
  response: CreateSubscriptionResponseSchema,
})

export const postXAmzTargetAWSShield20160616DeleteProtectionHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AWSShield_20160616.DeleteProtection'),
  }),
  json: DeleteProtectionRequestSchema,
  response: DeleteProtectionResponseSchema,
})

export const postXAmzTargetAWSShield20160616DeleteProtectionGroupHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AWSShield_20160616.DeleteProtectionGroup'),
  }),
  json: DeleteProtectionGroupRequestSchema,
  response: DeleteProtectionGroupResponseSchema,
})

export const postXAmzTargetAWSShield20160616DeleteSubscriptionHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AWSShield_20160616.DeleteSubscription'),
  }),
  json: DeleteSubscriptionRequestSchema,
  response: DeleteSubscriptionResponseSchema,
})

export const postXAmzTargetAWSShield20160616DescribeAttackHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AWSShield_20160616.DescribeAttack'),
  }),
  json: DescribeAttackRequestSchema,
  response: DescribeAttackResponseSchema,
})

export const postXAmzTargetAWSShield20160616DescribeAttackStatisticsHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AWSShield_20160616.DescribeAttackStatistics'),
  }),
  json: DescribeAttackStatisticsRequestSchema,
  response: DescribeAttackStatisticsResponseSchema,
})

export const postXAmzTargetAWSShield20160616DescribeDRTAccessHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AWSShield_20160616.DescribeDRTAccess'),
  }),
  json: DescribeDRTAccessRequestSchema,
  response: DescribeDRTAccessResponseSchema,
})

export const postXAmzTargetAWSShield20160616DescribeEmergencyContactSettingsHandler = defineHandler(
  {
    header: v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('AWSShield_20160616.DescribeEmergencyContactSettings'),
    }),
    json: DescribeEmergencyContactSettingsRequestSchema,
    response: DescribeEmergencyContactSettingsResponseSchema,
  },
)

export const postXAmzTargetAWSShield20160616DescribeProtectionHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AWSShield_20160616.DescribeProtection'),
  }),
  json: DescribeProtectionRequestSchema,
  response: DescribeProtectionResponseSchema,
})

export const postXAmzTargetAWSShield20160616DescribeProtectionGroupHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AWSShield_20160616.DescribeProtectionGroup'),
  }),
  json: DescribeProtectionGroupRequestSchema,
  response: DescribeProtectionGroupResponseSchema,
})

export const postXAmzTargetAWSShield20160616DescribeSubscriptionHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AWSShield_20160616.DescribeSubscription'),
  }),
  json: DescribeSubscriptionRequestSchema,
  response: DescribeSubscriptionResponseSchema,
})

export const postXAmzTargetAWSShield20160616DisableApplicationLayerAutomaticResponseHandler =
  defineHandler({
    header: v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('AWSShield_20160616.DisableApplicationLayerAutomaticResponse'),
    }),
    json: DisableApplicationLayerAutomaticResponseRequestSchema,
    response: DisableApplicationLayerAutomaticResponseResponseSchema,
  })

export const postXAmzTargetAWSShield20160616DisableProactiveEngagementHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AWSShield_20160616.DisableProactiveEngagement'),
  }),
  json: DisableProactiveEngagementRequestSchema,
  response: DisableProactiveEngagementResponseSchema,
})

export const postXAmzTargetAWSShield20160616DisassociateDRTLogBucketHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AWSShield_20160616.DisassociateDRTLogBucket'),
  }),
  json: DisassociateDRTLogBucketRequestSchema,
  response: DisassociateDRTLogBucketResponseSchema,
})

export const postXAmzTargetAWSShield20160616DisassociateDRTRoleHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AWSShield_20160616.DisassociateDRTRole'),
  }),
  json: DisassociateDRTRoleRequestSchema,
  response: DisassociateDRTRoleResponseSchema,
})

export const postXAmzTargetAWSShield20160616DisassociateHealthCheckHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AWSShield_20160616.DisassociateHealthCheck'),
  }),
  json: DisassociateHealthCheckRequestSchema,
  response: DisassociateHealthCheckResponseSchema,
})

export const postXAmzTargetAWSShield20160616EnableApplicationLayerAutomaticResponseHandler =
  defineHandler({
    header: v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('AWSShield_20160616.EnableApplicationLayerAutomaticResponse'),
    }),
    json: EnableApplicationLayerAutomaticResponseRequestSchema,
    response: EnableApplicationLayerAutomaticResponseResponseSchema,
  })

export const postXAmzTargetAWSShield20160616EnableProactiveEngagementHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AWSShield_20160616.EnableProactiveEngagement'),
  }),
  json: EnableProactiveEngagementRequestSchema,
  response: EnableProactiveEngagementResponseSchema,
})

export const postXAmzTargetAWSShield20160616GetSubscriptionStateHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AWSShield_20160616.GetSubscriptionState'),
  }),
  json: GetSubscriptionStateRequestSchema,
  response: GetSubscriptionStateResponseSchema,
})

export const postXAmzTargetAWSShield20160616ListAttacksHandler = defineHandler({
  query: v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() })),
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AWSShield_20160616.ListAttacks'),
  }),
  json: ListAttacksRequestSchema,
  response: ListAttacksResponseSchema,
})

export const postXAmzTargetAWSShield20160616ListProtectionGroupsHandler = defineHandler({
  query: v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() })),
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AWSShield_20160616.ListProtectionGroups'),
  }),
  json: ListProtectionGroupsRequestSchema,
  response: ListProtectionGroupsResponseSchema,
})

export const postXAmzTargetAWSShield20160616ListProtectionsHandler = defineHandler({
  query: v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() })),
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AWSShield_20160616.ListProtections'),
  }),
  json: ListProtectionsRequestSchema,
  response: ListProtectionsResponseSchema,
})

export const postXAmzTargetAWSShield20160616ListResourcesInProtectionGroupHandler = defineHandler({
  query: v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() })),
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AWSShield_20160616.ListResourcesInProtectionGroup'),
  }),
  json: ListResourcesInProtectionGroupRequestSchema,
  response: ListResourcesInProtectionGroupResponseSchema,
})

export const postXAmzTargetAWSShield20160616ListTagsForResourceHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AWSShield_20160616.ListTagsForResource'),
  }),
  json: ListTagsForResourceRequestSchema,
  response: ListTagsForResourceResponseSchema,
})

export const postXAmzTargetAWSShield20160616TagResourceHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AWSShield_20160616.TagResource'),
  }),
  json: TagResourceRequestSchema,
  response: TagResourceResponseSchema,
})

export const postXAmzTargetAWSShield20160616UntagResourceHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AWSShield_20160616.UntagResource'),
  }),
  json: UntagResourceRequestSchema,
  response: UntagResourceResponseSchema,
})

export const postXAmzTargetAWSShield20160616UpdateApplicationLayerAutomaticResponseHandler =
  defineHandler({
    header: v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('AWSShield_20160616.UpdateApplicationLayerAutomaticResponse'),
    }),
    json: UpdateApplicationLayerAutomaticResponseRequestSchema,
    response: UpdateApplicationLayerAutomaticResponseResponseSchema,
  })

export const postXAmzTargetAWSShield20160616UpdateEmergencyContactSettingsHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AWSShield_20160616.UpdateEmergencyContactSettings'),
  }),
  json: UpdateEmergencyContactSettingsRequestSchema,
  response: UpdateEmergencyContactSettingsResponseSchema,
})

export const postXAmzTargetAWSShield20160616UpdateProtectionGroupHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AWSShield_20160616.UpdateProtectionGroup'),
  }),
  json: UpdateProtectionGroupRequestSchema,
  response: UpdateProtectionGroupResponseSchema,
})

export const postXAmzTargetAWSShield20160616UpdateSubscriptionHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AWSShield_20160616.UpdateSubscription'),
  }),
  json: UpdateSubscriptionRequestSchema,
  response: UpdateSubscriptionResponseSchema,
})
