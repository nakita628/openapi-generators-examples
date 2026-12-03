import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const AssociateDRTLogBucketResponseSchema = z.object({})

export type AssociateDRTLogBucketResponse = z.infer<typeof AssociateDRTLogBucketResponseSchema>

export const LogBucketSchema = z
  .string()
  .regex(
    /^([a-z]|(\d(?!\d{0,2}\.\d{1,3}\.\d{1,3}\.\d{1,3})))([a-z\d]|(\.(?!(\.|-)))|(-(?!\.))){1,61}[a-z\d]$/,
  )
  .min(3)
  .max(63)

export type LogBucket = z.infer<typeof LogBucketSchema>

export const AssociateDRTLogBucketRequestSchema = z.object({
  LogBucket: z.intersection(
    LogBucketSchema,
    z
      .any()
      .meta({ description: 'The Amazon S3 bucket that contains the logs that you want to share.' }),
  ),
})

export type AssociateDRTLogBucketRequest = z.infer<typeof AssociateDRTLogBucketRequestSchema>

export const InternalErrorExceptionSchema = z.any()

export type InternalErrorException = z.infer<typeof InternalErrorExceptionSchema>

export const InvalidOperationExceptionSchema = z.any()

export type InvalidOperationException = z.infer<typeof InvalidOperationExceptionSchema>

export const NoAssociatedRoleExceptionSchema = z.any()

export type NoAssociatedRoleException = z.infer<typeof NoAssociatedRoleExceptionSchema>

export const LimitsExceededExceptionSchema = z.any()

export type LimitsExceededException = z.infer<typeof LimitsExceededExceptionSchema>

export const InvalidParameterExceptionSchema = z.any()

export type InvalidParameterException = z.infer<typeof InvalidParameterExceptionSchema>

export const AccessDeniedForDependencyExceptionSchema = z.any()

export type AccessDeniedForDependencyException = z.infer<
  typeof AccessDeniedForDependencyExceptionSchema
>

export const OptimisticLockExceptionSchema = z.any()

export type OptimisticLockException = z.infer<typeof OptimisticLockExceptionSchema>

export const ResourceNotFoundExceptionSchema = z.any()

export type ResourceNotFoundException = z.infer<typeof ResourceNotFoundExceptionSchema>

export const AssociateDRTRoleResponseSchema = z.object({})

export type AssociateDRTRoleResponse = z.infer<typeof AssociateDRTRoleResponseSchema>

export const RoleArnSchema = z
  .string()
  .regex(/^arn:aws:iam::\d{12}:role\/?[a-zA-Z_0-9+=,.@\-_\/]+/)
  .min(1)
  .max(2048)

export type RoleArn = z.infer<typeof RoleArnSchema>

export const AssociateDRTRoleRequestSchema = z.object({
  RoleArn: z.intersection(
    RoleArnSchema,
    z
      .any()
      .meta({
        description:
          '<p>The Amazon Resource Name (ARN) of the role the SRT will use to access your Amazon Web Services account.</p> <p>Prior to making the <code>AssociateDRTRole</code> request, you must attach the <a href="https://console.aws.amazon.com/iam/home?#/policies/arn:aws:iam::aws:policy/service-role/AWSShieldDRTAccessPolicy">AWSShieldDRTAccessPolicy</a> managed policy to this role. For more information see <a href=" https://docs.aws.amazon.com/IAM/latest/UserGuide/access_policies_manage-attach-detach.html">Attaching and Detaching IAM Policies</a>.</p>',
      }),
  ),
})

export type AssociateDRTRoleRequest = z.infer<typeof AssociateDRTRoleRequestSchema>

export const AssociateHealthCheckResponseSchema = z.object({})

export type AssociateHealthCheckResponse = z.infer<typeof AssociateHealthCheckResponseSchema>

export const ProtectionIdSchema = z
  .string()
  .regex(/[a-zA-Z0-9\\-]*/)
  .length(36)

export type ProtectionId = z.infer<typeof ProtectionIdSchema>

export const HealthCheckArnSchema = z
  .string()
  .regex(/^arn:aws:route53:::healthcheck\/\S{36}$/)
  .min(1)
  .max(2048)

export type HealthCheckArn = z.infer<typeof HealthCheckArnSchema>

export const AssociateHealthCheckRequestSchema = z.object({
  ProtectionId: z.intersection(
    ProtectionIdSchema,
    z
      .any()
      .meta({
        description:
          'The unique identifier (ID) for the <a>Protection</a> object to add the health check association to. ',
      }),
  ),
  HealthCheckArn: z.intersection(
    HealthCheckArnSchema,
    z
      .any()
      .meta({
        description:
          'The Amazon Resource Name (ARN) of the health check to associate with the protection.',
      }),
  ),
})

export type AssociateHealthCheckRequest = z.infer<typeof AssociateHealthCheckRequestSchema>

export const InvalidResourceExceptionSchema = z.any()

export type InvalidResourceException = z.infer<typeof InvalidResourceExceptionSchema>

export const AssociateProactiveEngagementDetailsResponseSchema = z.object({})

export type AssociateProactiveEngagementDetailsResponse = z.infer<
  typeof AssociateProactiveEngagementDetailsResponseSchema
>

export const EmailAddressSchema = z
  .string()
  .regex(/^\S+@\S+\.\S+$/)
  .min(1)
  .max(150)

export type EmailAddress = z.infer<typeof EmailAddressSchema>

export const PhoneNumberSchema = z
  .string()
  .regex(/^\+[1-9]\d{1,14}$/)
  .min(1)
  .max(16)

export type PhoneNumber = z.infer<typeof PhoneNumberSchema>

export const ContactNotesSchema = z
  .string()
  .regex(/^[\w\s\.\-,:\/()+@]*$/)
  .min(1)
  .max(1024)

export type ContactNotes = z.infer<typeof ContactNotesSchema>

export const EmergencyContactSchema = z
  .object({
    EmailAddress: z.intersection(
      EmailAddressSchema,
      z.any().meta({ description: 'The email address for the contact.' }),
    ),
    PhoneNumber: z
      .intersection(
        PhoneNumberSchema,
        z.any().meta({ description: 'The phone number for the contact.' }),
      )
      .exactOptional(),
    ContactNotes: z
      .intersection(
        ContactNotesSchema,
        z.any().meta({ description: 'Additional notes regarding the contact. ' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Contact information that the SRT can use to contact you if you have proactive engagement enabled, for escalations to the SRT and to initiate proactive customer support.',
  })

export type EmergencyContact = z.infer<typeof EmergencyContactSchema>

export const EmergencyContactListSchema = z.array(EmergencyContactSchema).min(0).max(10)

export type EmergencyContactList = z.infer<typeof EmergencyContactListSchema>

export const AssociateProactiveEngagementDetailsRequestSchema = z.object({
  EmergencyContactList: z.intersection(
    EmergencyContactListSchema,
    z
      .any()
      .meta({
        description:
          '<p>A list of email addresses and phone numbers that the Shield Response Team (SRT) can use to contact you for escalations to the SRT and to initiate proactive customer support. </p> <p>To enable proactive engagement, the contact list must include at least one phone number.</p> <note> <p>The contacts that you provide here replace any contacts that were already defined. If you already have contacts defined and want to use them, retrieve the list using <code>DescribeEmergencyContactSettings</code> and then provide it here. </p> </note>',
      }),
  ),
})

export type AssociateProactiveEngagementDetailsRequest = z.infer<
  typeof AssociateProactiveEngagementDetailsRequestSchema
>

export const CreateProtectionResponseSchema = z.object({
  ProtectionId: z
    .intersection(
      ProtectionIdSchema,
      z
        .any()
        .meta({
          description:
            'The unique identifier (ID) for the <a>Protection</a> object that is created.',
        }),
    )
    .exactOptional(),
})

export type CreateProtectionResponse = z.infer<typeof CreateProtectionResponseSchema>

export const ProtectionNameSchema = z
  .string()
  .regex(/[ a-zA-Z0-9_\\.\\-]*/)
  .min(1)
  .max(128)

export type ProtectionName = z.infer<typeof ProtectionNameSchema>

export const ResourceArnSchema = z
  .string()
  .regex(/^arn:aws.*/)
  .min(1)
  .max(2048)

export type ResourceArn = z.infer<typeof ResourceArnSchema>

export const TagKeySchema = z.string().min(1).max(128)

export type TagKey = z.infer<typeof TagKeySchema>

export const TagValueSchema = z.string().min(0).max(256)

export type TagValue = z.infer<typeof TagValueSchema>

export const TagSchema = z
  .object({
    Key: z
      .intersection(
        TagKeySchema,
        z
          .any()
          .meta({
            description:
              'Part of the key:value pair that defines a tag. You can use a tag key to describe a category of information, such as "customer." Tag keys are case-sensitive.',
          }),
      )
      .exactOptional(),
    Value: z
      .intersection(
        TagValueSchema,
        z
          .any()
          .meta({
            description:
              'Part of the key:value pair that defines a tag. You can use a tag value to describe a specific value within a category, such as "companyA" or "companyB." Tag values are case-sensitive.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'A tag associated with an Amazon Web Services resource. Tags are key:value pairs that you can use to categorize and manage your resources, for purposes like billing or other management. Typically, the tag key represents a category, such as "environment", and the tag value represents a specific value within that category, such as "test," "development," or "production". Or you might set the tag key to "customer" and the value to the customer name or ID. You can specify one or more tags to add to each Amazon Web Services resource, up to 50 tags for a resource.',
  })

export type Tag = z.infer<typeof TagSchema>

export const TagListSchema = z.array(TagSchema).min(0).max(200)

export type TagList = z.infer<typeof TagListSchema>

export const CreateProtectionRequestSchema = z.object({
  Name: z.intersection(
    ProtectionNameSchema,
    z
      .any()
      .meta({ description: 'Friendly name for the <code>Protection</code> you are creating.' }),
  ),
  ResourceArn: z.intersection(
    ResourceArnSchema,
    z
      .any()
      .meta({
        description:
          '<p>The ARN (Amazon Resource Name) of the resource to be protected.</p> <p>The ARN should be in one of the following formats:</p> <ul> <li> <p>For an Application Load Balancer: <code>arn:aws:elasticloadbalancing:<i>region</i>:<i>account-id</i>:loadbalancer/app/<i>load-balancer-name</i>/<i>load-balancer-id</i> </code> </p> </li> <li> <p>For an Elastic Load Balancer (Classic Load Balancer): <code>arn:aws:elasticloadbalancing:<i>region</i>:<i>account-id</i>:loadbalancer/<i>load-balancer-name</i> </code> </p> </li> <li> <p>For an Amazon CloudFront distribution: <code>arn:aws:cloudfront::<i>account-id</i>:distribution/<i>distribution-id</i> </code> </p> </li> <li> <p>For an Global Accelerator standard accelerator: <code>arn:aws:globalaccelerator::<i>account-id</i>:accelerator/<i>accelerator-id</i> </code> </p> </li> <li> <p>For Amazon Route 53: <code>arn:aws:route53:::hostedzone/<i>hosted-zone-id</i> </code> </p> </li> <li> <p>For an Elastic IP address: <code>arn:aws:ec2:<i>region</i>:<i>account-id</i>:eip-allocation/<i>allocation-id</i> </code> </p> </li> </ul>',
      }),
  ),
  Tags: z
    .intersection(
      TagListSchema,
      z
        .any()
        .meta({
          description:
            'One or more tag key-value pairs for the <a>Protection</a> object that is created.',
        }),
    )
    .exactOptional(),
})

export type CreateProtectionRequest = z.infer<typeof CreateProtectionRequestSchema>

export const ResourceAlreadyExistsExceptionSchema = z.any()

export type ResourceAlreadyExistsException = z.infer<typeof ResourceAlreadyExistsExceptionSchema>

export const CreateProtectionGroupResponseSchema = z.object({})

export type CreateProtectionGroupResponse = z.infer<typeof CreateProtectionGroupResponseSchema>

export const ProtectionGroupIdSchema = z
  .string()
  .regex(/[a-zA-Z0-9\\-]*/)
  .min(1)
  .max(36)

export type ProtectionGroupId = z.infer<typeof ProtectionGroupIdSchema>

export const ProtectionGroupAggregationSchema = z.enum(['SUM', 'MEAN', 'MAX'])

export type ProtectionGroupAggregation = z.infer<typeof ProtectionGroupAggregationSchema>

export const ProtectionGroupPatternSchema = z.enum(['ALL', 'ARBITRARY', 'BY_RESOURCE_TYPE'])

export type ProtectionGroupPattern = z.infer<typeof ProtectionGroupPatternSchema>

export const ProtectedResourceTypeSchema = z.enum([
  'CLOUDFRONT_DISTRIBUTION',
  'ROUTE_53_HOSTED_ZONE',
  'ELASTIC_IP_ALLOCATION',
  'CLASSIC_LOAD_BALANCER',
  'APPLICATION_LOAD_BALANCER',
  'GLOBAL_ACCELERATOR',
])

export type ProtectedResourceType = z.infer<typeof ProtectedResourceTypeSchema>

export const ProtectionGroupMembersSchema = z.array(ResourceArnSchema).min(0).max(10000)

export type ProtectionGroupMembers = z.infer<typeof ProtectionGroupMembersSchema>

export const CreateProtectionGroupRequestSchema = z.object({
  ProtectionGroupId: z.intersection(
    ProtectionGroupIdSchema,
    z
      .any()
      .meta({
        description:
          'The name of the protection group. You use this to identify the protection group in lists and to manage the protection group, for example to update, delete, or describe it. ',
      }),
  ),
  Aggregation: z.intersection(
    ProtectionGroupAggregationSchema,
    z
      .any()
      .meta({
        description:
          "<p>Defines how Shield combines resource data for the group in order to detect, mitigate, and report events.</p> <ul> <li> <p>Sum - Use the total traffic across the group. This is a good choice for most cases. Examples include Elastic IP addresses for EC2 instances that scale manually or automatically.</p> </li> <li> <p>Mean - Use the average of the traffic across the group. This is a good choice for resources that share traffic uniformly. Examples include accelerators and load balancers.</p> </li> <li> <p>Max - Use the highest traffic from each resource. This is useful for resources that don't share traffic and for resources that share that traffic in a non-uniform way. Examples include Amazon CloudFront and origin resources for CloudFront distributions.</p> </li> </ul>",
      }),
  ),
  Pattern: z.intersection(
    ProtectionGroupPatternSchema,
    z
      .any()
      .meta({
        description:
          'The criteria to use to choose the protected resources for inclusion in the group. You can include all resources that have protections, provide a list of resource Amazon Resource Names (ARNs), or include all resources of a specified resource type. ',
      }),
  ),
  ResourceType: z
    .intersection(
      ProtectedResourceTypeSchema,
      z
        .any()
        .meta({
          description:
            'The resource type to include in the protection group. All protected resources of this type are included in the protection group. Newly protected resources of this type are automatically added to the group. You must set this when you set <code>Pattern</code> to <code>BY_RESOURCE_TYPE</code> and you must not set it for any other <code>Pattern</code> setting. ',
        }),
    )
    .exactOptional(),
  Members: z
    .intersection(
      ProtectionGroupMembersSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Resource Names (ARNs) of the resources to include in the protection group. You must set this when you set <code>Pattern</code> to <code>ARBITRARY</code> and you must not set it for any other <code>Pattern</code> setting. ',
        }),
    )
    .exactOptional(),
  Tags: z
    .intersection(
      TagListSchema,
      z.any().meta({ description: 'One or more tag key-value pairs for the protection group.' }),
    )
    .exactOptional(),
})

export type CreateProtectionGroupRequest = z.infer<typeof CreateProtectionGroupRequestSchema>

export const CreateSubscriptionResponseSchema = z.object({})

export type CreateSubscriptionResponse = z.infer<typeof CreateSubscriptionResponseSchema>

export const CreateSubscriptionRequestSchema = z.object({})

export type CreateSubscriptionRequest = z.infer<typeof CreateSubscriptionRequestSchema>

export const DeleteProtectionResponseSchema = z.object({})

export type DeleteProtectionResponse = z.infer<typeof DeleteProtectionResponseSchema>

export const DeleteProtectionRequestSchema = z.object({
  ProtectionId: z.intersection(
    ProtectionIdSchema,
    z
      .any()
      .meta({
        description: 'The unique identifier (ID) for the <a>Protection</a> object to be deleted.',
      }),
  ),
})

export type DeleteProtectionRequest = z.infer<typeof DeleteProtectionRequestSchema>

export const DeleteProtectionGroupResponseSchema = z.object({})

export type DeleteProtectionGroupResponse = z.infer<typeof DeleteProtectionGroupResponseSchema>

export const DeleteProtectionGroupRequestSchema = z.object({
  ProtectionGroupId: z.intersection(
    ProtectionGroupIdSchema,
    z
      .any()
      .meta({
        description:
          'The name of the protection group. You use this to identify the protection group in lists and to manage the protection group, for example to update, delete, or describe it. ',
      }),
  ),
})

export type DeleteProtectionGroupRequest = z.infer<typeof DeleteProtectionGroupRequestSchema>

export const DeleteSubscriptionResponseSchema = z.object({}).meta({ deprecated: true })

export type DeleteSubscriptionResponse = z.infer<typeof DeleteSubscriptionResponseSchema>

export const DeleteSubscriptionRequestSchema = z.object({}).meta({ deprecated: true })

export type DeleteSubscriptionRequest = z.infer<typeof DeleteSubscriptionRequestSchema>

export const LockedSubscriptionExceptionSchema = z.any()

export type LockedSubscriptionException = z.infer<typeof LockedSubscriptionExceptionSchema>

export const AttackIdSchema = z
  .string()
  .regex(/[a-zA-Z0-9\\-]*/)
  .min(1)
  .max(128)

export type AttackId = z.infer<typeof AttackIdSchema>

export const SubResourceTypeSchema = z.enum(['IP', 'URL'])

export type SubResourceType = z.infer<typeof SubResourceTypeSchema>

export const StringSchema = z.string()

export type String = z.infer<typeof StringSchema>

export const DoubleSchema = z.number()

export type Double = z.infer<typeof DoubleSchema>

export const IntegerSchema = z.int()

export type Integer = z.infer<typeof IntegerSchema>

export const SummarizedCounterSchema = z
  .object({
    Name: z
      .intersection(StringSchema, z.any().meta({ description: 'The counter name.' }))
      .exactOptional(),
    Max: z
      .intersection(
        DoubleSchema,
        z
          .any()
          .meta({ description: 'The maximum value of the counter for a specified time period.' }),
      )
      .exactOptional(),
    Average: z
      .intersection(
        DoubleSchema,
        z
          .any()
          .meta({ description: 'The average value of the counter for a specified time period.' }),
      )
      .exactOptional(),
    Sum: z
      .intersection(
        DoubleSchema,
        z.any().meta({ description: 'The total of counter values for a specified time period.' }),
      )
      .exactOptional(),
    N: z
      .intersection(
        IntegerSchema,
        z.any().meta({ description: 'The number of counters for a specified time period.' }),
      )
      .exactOptional(),
    Unit: z
      .intersection(StringSchema, z.any().meta({ description: 'The unit of the counters.' }))
      .exactOptional(),
  })
  .meta({ description: 'The counter that describes a DDoS attack.' })

export type SummarizedCounter = z.infer<typeof SummarizedCounterSchema>

export const SummarizedCounterListSchema = z.array(SummarizedCounterSchema)

export type SummarizedCounterList = z.infer<typeof SummarizedCounterListSchema>

export const SummarizedAttackVectorSchema = z
  .object({
    VectorType: z.intersection(
      StringSchema,
      z.any().meta({ description: 'The attack type, for example, SNMP reflection or SYN flood.' }),
    ),
    VectorCounters: z
      .intersection(
        SummarizedCounterListSchema,
        z
          .any()
          .meta({ description: 'The list of counters that describe the details of the attack.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'A summary of information about the attack.' })

export type SummarizedAttackVector = z.infer<typeof SummarizedAttackVectorSchema>

export const SummarizedAttackVectorListSchema = z.array(SummarizedAttackVectorSchema)

export type SummarizedAttackVectorList = z.infer<typeof SummarizedAttackVectorListSchema>

export const SubResourceSummarySchema = z
  .object({
    Type: z
      .intersection(
        SubResourceTypeSchema,
        z.any().meta({ description: 'The <code>SubResource</code> type.' }),
      )
      .exactOptional(),
    Id: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({ description: 'The unique identifier (ID) of the <code>SubResource</code>.' }),
      )
      .exactOptional(),
    AttackVectors: z
      .intersection(
        SummarizedAttackVectorListSchema,
        z.any().meta({ description: 'The list of attack types and associated counters.' }),
      )
      .exactOptional(),
    Counters: z
      .intersection(
        SummarizedCounterListSchema,
        z.any().meta({ description: 'The counters that describe the details of the attack.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The attack information for the specified SubResource.' })

export type SubResourceSummary = z.infer<typeof SubResourceSummarySchema>

export const SubResourceSummaryListSchema = z.array(SubResourceSummarySchema)

export type SubResourceSummaryList = z.infer<typeof SubResourceSummaryListSchema>

export const AttackTimestampSchema = z.iso.datetime({ offset: true })

export type AttackTimestamp = z.infer<typeof AttackTimestampSchema>

export const AttackLayerSchema = z.enum(['NETWORK', 'APPLICATION'])

export type AttackLayer = z.infer<typeof AttackLayerSchema>

export const AttackPropertyIdentifierSchema = z.enum([
  'DESTINATION_URL',
  'REFERRER',
  'SOURCE_ASN',
  'SOURCE_COUNTRY',
  'SOURCE_IP_ADDRESS',
  'SOURCE_USER_AGENT',
  'WORDPRESS_PINGBACK_REFLECTOR',
  'WORDPRESS_PINGBACK_SOURCE',
])

export type AttackPropertyIdentifier = z.infer<typeof AttackPropertyIdentifierSchema>

export const LongSchema = z.int()

export type Long = z.infer<typeof LongSchema>

export const ContributorSchema = z
  .object({
    Name: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              "The name of the contributor. The type of name that you'll find here depends on the <code>AttackPropertyIdentifier</code> setting in the <code>AttackProperty</code> where this contributor is defined. For example, if the <code>AttackPropertyIdentifier</code> is <code>SOURCE_COUNTRY</code>, the <code>Name</code> could be <code>United States</code>.",
          }),
      )
      .exactOptional(),
    Value: z
      .intersection(
        LongSchema,
        z
          .any()
          .meta({
            description:
              'The contribution of this contributor expressed in <a>Protection</a> units. For example <code>10,000</code>.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'A contributor to the attack and their contribution. ' })

export type Contributor = z.infer<typeof ContributorSchema>

export const TopContributorsSchema = z.array(ContributorSchema)

export type TopContributors = z.infer<typeof TopContributorsSchema>

export const UnitSchema = z.enum(['BITS', 'BYTES', 'PACKETS', 'REQUESTS'])

export type Unit = z.infer<typeof UnitSchema>

export const AttackPropertySchema = z
  .object({
    AttackLayer: z
      .intersection(
        AttackLayerSchema,
        z
          .any()
          .meta({
            description:
              '<p>The type of Shield event that was observed. <code>NETWORK</code> indicates layer 3 and layer 4 events and <code>APPLICATION</code> indicates layer 7 events.</p> <p>For infrastructure layer events (L3 and L4 events), you can view metrics for top contributors in Amazon CloudWatch metrics. For more information, see <a href="https://docs.aws.amazon.com/waf/latest/developerguide/monitoring-cloudwatch.html#set-ddos-alarms">Shield metrics and alarms</a> in the <i>WAF Developer Guide</i>. </p>',
          }),
      )
      .exactOptional(),
    AttackPropertyIdentifier: z
      .intersection(
        AttackPropertyIdentifierSchema,
        z
          .any()
          .meta({
            description:
              'Defines the Shield event property information that is provided. The <code>WORDPRESS_PINGBACK_REFLECTOR</code> and <code>WORDPRESS_PINGBACK_SOURCE</code> values are valid only for WordPress reflective pingback events.',
          }),
      )
      .exactOptional(),
    TopContributors: z
      .intersection(
        TopContributorsSchema,
        z
          .any()
          .meta({
            description:
              'Contributor objects for the top five contributors to a Shield event. A contributor is a source of traffic that Shield Advanced identifies as responsible for some or all of an event.',
          }),
      )
      .exactOptional(),
    Unit: z
      .intersection(
        UnitSchema,
        z
          .any()
          .meta({
            description:
              'The unit used for the <code>Contributor</code> <code>Value</code> property. ',
          }),
      )
      .exactOptional(),
    Total: z
      .intersection(
        LongSchema,
        z
          .any()
          .meta({
            description: 'The total contributions made to this Shield event by all contributors.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'Details of a Shield event. This is provided as part of an <a>AttackDetail</a>.',
  })

export type AttackProperty = z.infer<typeof AttackPropertySchema>

export const AttackPropertiesSchema = z.array(AttackPropertySchema)

export type AttackProperties = z.infer<typeof AttackPropertiesSchema>

export const MitigationSchema = z
  .object({
    MitigationName: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The name of the mitigation taken for this attack.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The mitigation applied to a DDoS attack.' })

export type Mitigation = z.infer<typeof MitigationSchema>

export const MitigationListSchema = z.array(MitigationSchema)

export type MitigationList = z.infer<typeof MitigationListSchema>

export const AttackDetailSchema = z
  .object({
    AttackId: z
      .intersection(
        AttackIdSchema,
        z.any().meta({ description: 'The unique identifier (ID) of the attack.' }),
      )
      .exactOptional(),
    ResourceArn: z
      .intersection(
        ResourceArnSchema,
        z
          .any()
          .meta({
            description: 'The ARN (Amazon Resource Name) of the resource that was attacked.',
          }),
      )
      .exactOptional(),
    SubResources: z
      .intersection(
        SubResourceSummaryListSchema,
        z
          .any()
          .meta({
            description:
              'If applicable, additional detail about the resource being attacked, for example, IP address or URL.',
          }),
      )
      .exactOptional(),
    StartTime: z
      .intersection(
        AttackTimestampSchema,
        z.any().meta({ description: 'The time the attack started, in Unix time in seconds. ' }),
      )
      .exactOptional(),
    EndTime: z
      .intersection(
        AttackTimestampSchema,
        z.any().meta({ description: 'The time the attack ended, in Unix time in seconds. ' }),
      )
      .exactOptional(),
    AttackCounters: z
      .intersection(
        SummarizedCounterListSchema,
        z
          .any()
          .meta({
            description: 'List of counters that describe the attack for the specified time period.',
          }),
      )
      .exactOptional(),
    AttackProperties: z
      .intersection(
        AttackPropertiesSchema,
        z
          .any()
          .meta({
            description:
              '<p>The array of objects that provide details of the Shield event. </p> <p>For infrastructure layer events (L3 and L4 events), you can view metrics for top contributors in Amazon CloudWatch metrics. For more information, see <a href="https://docs.aws.amazon.com/waf/latest/developerguide/monitoring-cloudwatch.html#set-ddos-alarms">Shield metrics and alarms</a> in the <i>WAF Developer Guide</i>. </p>',
          }),
      )
      .exactOptional(),
    Mitigations: z
      .intersection(
        MitigationListSchema,
        z.any().meta({ description: 'List of mitigation actions taken for the attack.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The details of a DDoS attack.' })

export type AttackDetail = z.infer<typeof AttackDetailSchema>

export const DescribeAttackResponseSchema = z.object({
  Attack: z
    .intersection(
      AttackDetailSchema,
      z.any().meta({ description: 'The attack that you requested. ' }),
    )
    .exactOptional(),
})

export type DescribeAttackResponse = z.infer<typeof DescribeAttackResponseSchema>

export const DescribeAttackRequestSchema = z.object({
  AttackId: z.intersection(
    AttackIdSchema,
    z.any().meta({ description: 'The unique identifier (ID) for the attack.' }),
  ),
})

export type DescribeAttackRequest = z.infer<typeof DescribeAttackRequestSchema>

export const AccessDeniedExceptionSchema = z.any()

export type AccessDeniedException = z.infer<typeof AccessDeniedExceptionSchema>

export const TimestampSchema = z.iso.datetime({ offset: true })

export type Timestamp = z.infer<typeof TimestampSchema>

export const TimeRangeSchema = z
  .object({
    FromInclusive: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: 'The start time, in Unix time in seconds. ' }),
      )
      .exactOptional(),
    ToExclusive: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: 'The end time, in Unix time in seconds. ' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The time range. ' })

export type TimeRange = z.infer<typeof TimeRangeSchema>

export const AttackVolumeStatisticsSchema = z
  .object({
    Max: z.intersection(
      DoubleSchema,
      z.any().meta({ description: 'The maximum attack volume observed for the given unit.' }),
    ),
  })
  .meta({ description: 'Statistics objects for the various data types in <a>AttackVolume</a>. ' })

export type AttackVolumeStatistics = z.infer<typeof AttackVolumeStatisticsSchema>

export const AttackVolumeSchema = z
  .object({
    BitsPerSecond: z
      .intersection(
        AttackVolumeStatisticsSchema,
        z
          .any()
          .meta({
            description:
              'A statistics object that uses bits per second as the unit. This is included for network level attacks. ',
          }),
      )
      .exactOptional(),
    PacketsPerSecond: z
      .intersection(
        AttackVolumeStatisticsSchema,
        z
          .any()
          .meta({
            description:
              'A statistics object that uses packets per second as the unit. This is included for network level attacks. ',
          }),
      )
      .exactOptional(),
    RequestsPerSecond: z
      .intersection(
        AttackVolumeStatisticsSchema,
        z
          .any()
          .meta({
            description:
              'A statistics object that uses requests per second as the unit. This is included for application level attacks, and is only available for accounts that are subscribed to Shield Advanced.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Information about the volume of attacks during the time period, included in an <a>AttackStatisticsDataItem</a>. If the accompanying <code>AttackCount</code> in the statistics object is zero, this setting might be empty.',
  })

export type AttackVolume = z.infer<typeof AttackVolumeSchema>

export const AttackStatisticsDataItemSchema = z
  .object({
    AttackVolume: z
      .intersection(
        AttackVolumeSchema,
        z
          .any()
          .meta({
            description:
              'Information about the volume of attacks during the time period. If the accompanying <code>AttackCount</code> is zero, this setting might be empty.',
          }),
      )
      .exactOptional(),
    AttackCount: z.intersection(
      LongSchema,
      z
        .any()
        .meta({
          description:
            'The number of attacks detected during the time period. This is always present, but might be zero. ',
        }),
    ),
  })
  .meta({
    description:
      'A single attack statistics data record. This is returned by <a>DescribeAttackStatistics</a> along with a time range indicating the time period that the attack statistics apply to. ',
  })

export type AttackStatisticsDataItem = z.infer<typeof AttackStatisticsDataItemSchema>

export const AttackStatisticsDataListSchema = z.array(AttackStatisticsDataItemSchema)

export type AttackStatisticsDataList = z.infer<typeof AttackStatisticsDataListSchema>

export const DescribeAttackStatisticsResponseSchema = z.object({
  TimeRange: z.intersection(
    TimeRangeSchema,
    z.any().meta({ description: 'The time range of the attack.' }),
  ),
  DataItems: z.intersection(
    AttackStatisticsDataListSchema,
    z
      .any()
      .meta({
        description: 'The data that describes the attacks detected during the time period.',
      }),
  ),
})

export type DescribeAttackStatisticsResponse = z.infer<
  typeof DescribeAttackStatisticsResponseSchema
>

export const DescribeAttackStatisticsRequestSchema = z.object({})

export type DescribeAttackStatisticsRequest = z.infer<typeof DescribeAttackStatisticsRequestSchema>

export const LogBucketListSchema = z.array(LogBucketSchema).min(0).max(10)

export type LogBucketList = z.infer<typeof LogBucketListSchema>

export const DescribeDRTAccessResponseSchema = z.object({
  RoleArn: z
    .intersection(
      RoleArnSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Resource Name (ARN) of the role the SRT used to access your Amazon Web Services account.',
        }),
    )
    .exactOptional(),
  LogBucketList: z
    .intersection(
      LogBucketListSchema,
      z.any().meta({ description: 'The list of Amazon S3 buckets accessed by the SRT.' }),
    )
    .exactOptional(),
})

export type DescribeDRTAccessResponse = z.infer<typeof DescribeDRTAccessResponseSchema>

export const DescribeDRTAccessRequestSchema = z.object({})

export type DescribeDRTAccessRequest = z.infer<typeof DescribeDRTAccessRequestSchema>

export const DescribeEmergencyContactSettingsResponseSchema = z.object({
  EmergencyContactList: z
    .intersection(
      EmergencyContactListSchema,
      z
        .any()
        .meta({
          description:
            'A list of email addresses and phone numbers that the Shield Response Team (SRT) can use to contact you if you have proactive engagement enabled, for escalations to the SRT and to initiate proactive customer support.',
        }),
    )
    .exactOptional(),
})

export type DescribeEmergencyContactSettingsResponse = z.infer<
  typeof DescribeEmergencyContactSettingsResponseSchema
>

export const DescribeEmergencyContactSettingsRequestSchema = z.object({})

export type DescribeEmergencyContactSettingsRequest = z.infer<
  typeof DescribeEmergencyContactSettingsRequestSchema
>

export const HealthCheckIdSchema = z.string()

export type HealthCheckId = z.infer<typeof HealthCheckIdSchema>

export const HealthCheckIdsSchema = z.array(HealthCheckIdSchema)

export type HealthCheckIds = z.infer<typeof HealthCheckIdsSchema>

export const ApplicationLayerAutomaticResponseStatusSchema = z.enum(['ENABLED', 'DISABLED'])

export type ApplicationLayerAutomaticResponseStatus = z.infer<
  typeof ApplicationLayerAutomaticResponseStatusSchema
>

export const BlockActionSchema = z
  .object({})
  .meta({
    description:
      '<p>Specifies that Shield Advanced should configure its WAF rules with the WAF <code>Block</code> action. </p> <p>This is only used in the context of the <code>ResponseAction</code> setting. </p> <p>JSON specification: <code>"Block": {}</code> </p>',
  })

export type BlockAction = z.infer<typeof BlockActionSchema>

export const CountActionSchema = z
  .object({})
  .meta({
    description:
      '<p>Specifies that Shield Advanced should configure its WAF rules with the WAF <code>Count</code> action. </p> <p>This is only used in the context of the <code>ResponseAction</code> setting. </p> <p>JSON specification: <code>"Count": {}</code> </p>',
  })

export type CountAction = z.infer<typeof CountActionSchema>

export const ResponseActionSchema = z
  .object({
    Block: z
      .intersection(
        BlockActionSchema,
        z
          .any()
          .meta({
            description:
              '<p>Specifies that Shield Advanced should configure its WAF rules with the WAF <code>Block</code> action. </p> <p>You must specify exactly one action, either <code>Block</code> or <code>Count</code>.</p>',
          }),
      )
      .exactOptional(),
    Count: z
      .intersection(
        CountActionSchema,
        z
          .any()
          .meta({
            description:
              '<p>Specifies that Shield Advanced should configure its WAF rules with the WAF <code>Count</code> action. </p> <p>You must specify exactly one action, either <code>Block</code> or <code>Count</code>.</p>',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Specifies the action setting that Shield Advanced should use in the WAF rules that it creates on behalf of the protected resource in response to DDoS attacks. You specify this as part of the configuration for the automatic application layer DDoS mitigation feature, when you enable or update automatic mitigation. Shield Advanced creates the WAF rules in a Shield Advanced-managed rule group, inside the web ACL that you have associated with the resource. ',
  })

export type ResponseAction = z.infer<typeof ResponseActionSchema>

export const ApplicationLayerAutomaticResponseConfigurationSchema = z
  .object({
    Status: z.intersection(
      ApplicationLayerAutomaticResponseStatusSchema,
      z
        .any()
        .meta({
          description:
            'Indicates whether automatic application layer DDoS mitigation is enabled for the protection. ',
        }),
    ),
    Action: z.intersection(
      ResponseActionSchema,
      z
        .any()
        .meta({
          description:
            'Specifies the action setting that Shield Advanced should use in the WAF rules that it creates on behalf of the protected resource in response to DDoS attacks. You specify this as part of the configuration for the automatic application layer DDoS mitigation feature, when you enable or update automatic mitigation. Shield Advanced creates the WAF rules in a Shield Advanced-managed rule group, inside the web ACL that you have associated with the resource. ',
        }),
    ),
  })
  .meta({
    description:
      'The automatic application layer DDoS mitigation settings for a <a>Protection</a>. This configuration determines whether Shield Advanced automatically manages rules in the web ACL in order to respond to application layer events that Shield Advanced determines to be DDoS attacks. ',
  })

export type ApplicationLayerAutomaticResponseConfiguration = z.infer<
  typeof ApplicationLayerAutomaticResponseConfigurationSchema
>

export const ProtectionSchema = z
  .object({
    Id: z
      .intersection(
        ProtectionIdSchema,
        z.any().meta({ description: 'The unique identifier (ID) of the protection.' }),
      )
      .exactOptional(),
    Name: z
      .intersection(
        ProtectionNameSchema,
        z
          .any()
          .meta({
            description:
              'The name of the protection. For example, <code>My CloudFront distributions</code>.',
          }),
      )
      .exactOptional(),
    ResourceArn: z
      .intersection(
        ResourceArnSchema,
        z
          .any()
          .meta({
            description:
              'The ARN (Amazon Resource Name) of the Amazon Web Services resource that is protected.',
          }),
      )
      .exactOptional(),
    HealthCheckIds: z
      .intersection(
        HealthCheckIdsSchema,
        z
          .any()
          .meta({
            description:
              "The unique identifier (ID) for the Route 53 health check that's associated with the protection. ",
          }),
      )
      .exactOptional(),
    ProtectionArn: z
      .intersection(
        ResourceArnSchema,
        z.any().meta({ description: 'The ARN (Amazon Resource Name) of the protection.' }),
      )
      .exactOptional(),
    ApplicationLayerAutomaticResponseConfiguration: z
      .intersection(
        ApplicationLayerAutomaticResponseConfigurationSchema,
        z
          .any()
          .meta({
            description:
              'The automatic application layer DDoS mitigation settings for the protection. This configuration determines whether Shield Advanced automatically manages rules in the web ACL in order to respond to application layer events that Shield Advanced determines to be DDoS attacks. ',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'An object that represents a resource that is under DDoS protection.' })

export type Protection = z.infer<typeof ProtectionSchema>

export const DescribeProtectionResponseSchema = z.object({
  Protection: z
    .intersection(
      ProtectionSchema,
      z.any().meta({ description: 'The <a>Protection</a> that you requested. ' }),
    )
    .exactOptional(),
})

export type DescribeProtectionResponse = z.infer<typeof DescribeProtectionResponseSchema>

export const DescribeProtectionRequestSchema = z.object({
  ProtectionId: z
    .intersection(
      ProtectionIdSchema,
      z
        .any()
        .meta({
          description:
            'The unique identifier (ID) for the <a>Protection</a> object to describe. You must provide either the <code>ResourceArn</code> of the protected resource or the <code>ProtectionID</code> of the protection, but not both.',
        }),
    )
    .exactOptional(),
  ResourceArn: z
    .intersection(
      ResourceArnSchema,
      z
        .any()
        .meta({
          description:
            'The ARN (Amazon Resource Name) of the protected Amazon Web Services resource. You must provide either the <code>ResourceArn</code> of the protected resource or the <code>ProtectionID</code> of the protection, but not both.',
        }),
    )
    .exactOptional(),
})

export type DescribeProtectionRequest = z.infer<typeof DescribeProtectionRequestSchema>

export const ProtectionGroupSchema = z
  .object({
    ProtectionGroupId: z.intersection(
      ProtectionGroupIdSchema,
      z
        .any()
        .meta({
          description:
            'The name of the protection group. You use this to identify the protection group in lists and to manage the protection group, for example to update, delete, or describe it. ',
        }),
    ),
    Aggregation: z.intersection(
      ProtectionGroupAggregationSchema,
      z
        .any()
        .meta({
          description:
            "<p>Defines how Shield combines resource data for the group in order to detect, mitigate, and report events.</p> <ul> <li> <p>Sum - Use the total traffic across the group. This is a good choice for most cases. Examples include Elastic IP addresses for EC2 instances that scale manually or automatically.</p> </li> <li> <p>Mean - Use the average of the traffic across the group. This is a good choice for resources that share traffic uniformly. Examples include accelerators and load balancers.</p> </li> <li> <p>Max - Use the highest traffic from each resource. This is useful for resources that don't share traffic and for resources that share that traffic in a non-uniform way. Examples include Amazon CloudFront distributions and origin resources for CloudFront distributions.</p> </li> </ul>",
        }),
    ),
    Pattern: z.intersection(
      ProtectionGroupPatternSchema,
      z
        .any()
        .meta({
          description:
            'The criteria to use to choose the protected resources for inclusion in the group. You can include all resources that have protections, provide a list of resource ARNs (Amazon Resource Names), or include all resources of a specified resource type.',
        }),
    ),
    ResourceType: z
      .intersection(
        ProtectedResourceTypeSchema,
        z
          .any()
          .meta({
            description:
              'The resource type to include in the protection group. All protected resources of this type are included in the protection group. You must set this when you set <code>Pattern</code> to <code>BY_RESOURCE_TYPE</code> and you must not set it for any other <code>Pattern</code> setting. ',
          }),
      )
      .exactOptional(),
    Members: z.intersection(
      ProtectionGroupMembersSchema,
      z
        .any()
        .meta({
          description:
            'The ARNs (Amazon Resource Names) of the resources to include in the protection group. You must set this when you set <code>Pattern</code> to <code>ARBITRARY</code> and you must not set it for any other <code>Pattern</code> setting. ',
        }),
    ),
    ProtectionGroupArn: z
      .intersection(
        ResourceArnSchema,
        z.any().meta({ description: 'The ARN (Amazon Resource Name) of the protection group.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'A grouping of protected resources that you and Shield Advanced can monitor as a collective. This resource grouping improves the accuracy of detection and reduces false positives. ',
  })

export type ProtectionGroup = z.infer<typeof ProtectionGroupSchema>

export const DescribeProtectionGroupResponseSchema = z.object({
  ProtectionGroup: z.intersection(
    ProtectionGroupSchema,
    z
      .any()
      .meta({
        description:
          'A grouping of protected resources that you and Shield Advanced can monitor as a collective. This resource grouping improves the accuracy of detection and reduces false positives. ',
      }),
  ),
})

export type DescribeProtectionGroupResponse = z.infer<typeof DescribeProtectionGroupResponseSchema>

export const DescribeProtectionGroupRequestSchema = z.object({
  ProtectionGroupId: z.intersection(
    ProtectionGroupIdSchema,
    z
      .any()
      .meta({
        description:
          'The name of the protection group. You use this to identify the protection group in lists and to manage the protection group, for example to update, delete, or describe it. ',
      }),
  ),
})

export type DescribeProtectionGroupRequest = z.infer<typeof DescribeProtectionGroupRequestSchema>

export const DurationInSecondsSchema = z.int().min(0)

export type DurationInSeconds = z.infer<typeof DurationInSecondsSchema>

export const AutoRenewSchema = z.enum(['ENABLED', 'DISABLED'])

export type AutoRenew = z.infer<typeof AutoRenewSchema>

export const LimitSchema = z
  .object({
    Type: z
      .intersection(StringSchema, z.any().meta({ description: 'The type of protection.' }))
      .exactOptional(),
    Max: z
      .intersection(
        LongSchema,
        z
          .any()
          .meta({
            description:
              'The maximum number of protections that can be created for the specified <code>Type</code>.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Specifies how many protections of a given type you can create.' })

export type Limit = z.infer<typeof LimitSchema>

export const LimitsSchema = z.array(LimitSchema)

export type Limits = z.infer<typeof LimitsSchema>

export const ProactiveEngagementStatusSchema = z.enum(['ENABLED', 'DISABLED', 'PENDING'])

export type ProactiveEngagementStatus = z.infer<typeof ProactiveEngagementStatusSchema>

export const ProtectionLimitsSchema = z
  .object({
    ProtectedResourceTypeLimits: z.intersection(
      LimitsSchema,
      z
        .any()
        .meta({
          description: 'The maximum number of resource types that you can specify in a protection.',
        }),
    ),
  })
  .meta({ description: 'Limits settings on protections for your subscription. ' })

export type ProtectionLimits = z.infer<typeof ProtectionLimitsSchema>

export const ProtectionGroupArbitraryPatternLimitsSchema = z
  .object({
    MaxMembers: z.intersection(
      LongSchema,
      z
        .any()
        .meta({
          description:
            'The maximum number of resources you can specify for a single arbitrary pattern in a protection group.',
        }),
    ),
  })
  .meta({ description: 'Limits settings on protection groups with arbitrary pattern type. ' })

export type ProtectionGroupArbitraryPatternLimits = z.infer<
  typeof ProtectionGroupArbitraryPatternLimitsSchema
>

export const ProtectionGroupPatternTypeLimitsSchema = z
  .object({
    ArbitraryPatternLimits: z.intersection(
      ProtectionGroupArbitraryPatternLimitsSchema,
      z
        .any()
        .meta({
          description: 'Limits settings on protection groups with arbitrary pattern type. ',
        }),
    ),
  })
  .meta({
    description: 'Limits settings by pattern type in the protection groups for your subscription. ',
  })

export type ProtectionGroupPatternTypeLimits = z.infer<
  typeof ProtectionGroupPatternTypeLimitsSchema
>

export const ProtectionGroupLimitsSchema = z
  .object({
    MaxProtectionGroups: z.intersection(
      LongSchema,
      z
        .any()
        .meta({
          description: 'The maximum number of protection groups that you can have at one time. ',
        }),
    ),
    PatternTypeLimits: z.intersection(
      ProtectionGroupPatternTypeLimitsSchema,
      z
        .any()
        .meta({
          description:
            'Limits settings by pattern type in the protection groups for your subscription. ',
        }),
    ),
  })
  .meta({ description: 'Limits settings on protection groups for your subscription. ' })

export type ProtectionGroupLimits = z.infer<typeof ProtectionGroupLimitsSchema>

export const SubscriptionLimitsSchema = z
  .object({
    ProtectionLimits: z.intersection(
      ProtectionLimitsSchema,
      z.any().meta({ description: 'Limits settings on protections for your subscription. ' }),
    ),
    ProtectionGroupLimits: z.intersection(
      ProtectionGroupLimitsSchema,
      z.any().meta({ description: 'Limits settings on protection groups for your subscription. ' }),
    ),
  })
  .meta({ description: 'Limits settings for your subscription. ' })

export type SubscriptionLimits = z.infer<typeof SubscriptionLimitsSchema>

export const SubscriptionSchema = z
  .object({
    StartTime: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({ description: 'The start time of the subscription, in Unix time in seconds. ' }),
      )
      .exactOptional(),
    EndTime: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: 'The date and time your subscription will end.' }),
      )
      .exactOptional(),
    TimeCommitmentInSeconds: z
      .intersection(
        DurationInSecondsSchema,
        z
          .any()
          .meta({
            description:
              'The length, in seconds, of the Shield Advanced subscription for the account.',
          }),
      )
      .exactOptional(),
    AutoRenew: z
      .intersection(
        AutoRenewSchema,
        z
          .any()
          .meta({
            description:
              '<p>If <code>ENABLED</code>, the subscription will be automatically renewed at the end of the existing subscription period.</p> <p>When you initally create a subscription, <code>AutoRenew</code> is set to <code>ENABLED</code>. You can change this by submitting an <code>UpdateSubscription</code> request. If the <code>UpdateSubscription</code> request does not included a value for <code>AutoRenew</code>, the existing value for <code>AutoRenew</code> remains unchanged.</p>',
          }),
      )
      .exactOptional(),
    Limits: z
      .intersection(
        LimitsSchema,
        z
          .any()
          .meta({ description: 'Specifies how many protections of a given type you can create.' }),
      )
      .exactOptional(),
    ProactiveEngagementStatus: z
      .intersection(
        ProactiveEngagementStatusSchema,
        z
          .any()
          .meta({
            description:
              '<p>If <code>ENABLED</code>, the Shield Response Team (SRT) will use email and phone to notify contacts about escalations to the SRT and to initiate proactive customer support.</p> <p>If <code>PENDING</code>, you have requested proactive engagement and the request is pending. The status changes to <code>ENABLED</code> when your request is fully processed.</p> <p>If <code>DISABLED</code>, the SRT will not proactively notify contacts about escalations or to initiate proactive customer support. </p>',
          }),
      )
      .exactOptional(),
    SubscriptionLimits: z.intersection(
      SubscriptionLimitsSchema,
      z.any().meta({ description: 'Limits settings for your subscription. ' }),
    ),
    SubscriptionArn: z
      .intersection(
        ResourceArnSchema,
        z.any().meta({ description: 'The ARN (Amazon Resource Name) of the subscription.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Information about the Shield Advanced subscription for an account.' })

export type Subscription = z.infer<typeof SubscriptionSchema>

export const DescribeSubscriptionResponseSchema = z.object({
  Subscription: z
    .intersection(
      SubscriptionSchema,
      z.any().meta({ description: 'The Shield Advanced subscription details for an account.' }),
    )
    .exactOptional(),
})

export type DescribeSubscriptionResponse = z.infer<typeof DescribeSubscriptionResponseSchema>

export const DescribeSubscriptionRequestSchema = z.object({})

export type DescribeSubscriptionRequest = z.infer<typeof DescribeSubscriptionRequestSchema>

export const DisableApplicationLayerAutomaticResponseResponseSchema = z.object({})

export type DisableApplicationLayerAutomaticResponseResponse = z.infer<
  typeof DisableApplicationLayerAutomaticResponseResponseSchema
>

export const DisableApplicationLayerAutomaticResponseRequestSchema = z.object({
  ResourceArn: z.intersection(
    ResourceArnSchema,
    z.any().meta({ description: 'The ARN (Amazon Resource Name) of the protected resource.' }),
  ),
})

export type DisableApplicationLayerAutomaticResponseRequest = z.infer<
  typeof DisableApplicationLayerAutomaticResponseRequestSchema
>

export const DisableProactiveEngagementResponseSchema = z.object({})

export type DisableProactiveEngagementResponse = z.infer<
  typeof DisableProactiveEngagementResponseSchema
>

export const DisableProactiveEngagementRequestSchema = z.object({})

export type DisableProactiveEngagementRequest = z.infer<
  typeof DisableProactiveEngagementRequestSchema
>

export const DisassociateDRTLogBucketResponseSchema = z.object({})

export type DisassociateDRTLogBucketResponse = z.infer<
  typeof DisassociateDRTLogBucketResponseSchema
>

export const DisassociateDRTLogBucketRequestSchema = z.object({
  LogBucket: z.intersection(
    LogBucketSchema,
    z
      .any()
      .meta({ description: 'The Amazon S3 bucket that contains the logs that you want to share.' }),
  ),
})

export type DisassociateDRTLogBucketRequest = z.infer<typeof DisassociateDRTLogBucketRequestSchema>

export const DisassociateDRTRoleResponseSchema = z.object({})

export type DisassociateDRTRoleResponse = z.infer<typeof DisassociateDRTRoleResponseSchema>

export const DisassociateDRTRoleRequestSchema = z.object({})

export type DisassociateDRTRoleRequest = z.infer<typeof DisassociateDRTRoleRequestSchema>

export const DisassociateHealthCheckResponseSchema = z.object({})

export type DisassociateHealthCheckResponse = z.infer<typeof DisassociateHealthCheckResponseSchema>

export const DisassociateHealthCheckRequestSchema = z.object({
  ProtectionId: z.intersection(
    ProtectionIdSchema,
    z
      .any()
      .meta({
        description:
          'The unique identifier (ID) for the <a>Protection</a> object to remove the health check association from. ',
      }),
  ),
  HealthCheckArn: z.intersection(
    HealthCheckArnSchema,
    z
      .any()
      .meta({
        description:
          'The Amazon Resource Name (ARN) of the health check that is associated with the protection.',
      }),
  ),
})

export type DisassociateHealthCheckRequest = z.infer<typeof DisassociateHealthCheckRequestSchema>

export const EnableApplicationLayerAutomaticResponseResponseSchema = z.object({})

export type EnableApplicationLayerAutomaticResponseResponse = z.infer<
  typeof EnableApplicationLayerAutomaticResponseResponseSchema
>

export const EnableApplicationLayerAutomaticResponseRequestSchema = z.object({
  ResourceArn: z.intersection(
    ResourceArnSchema,
    z.any().meta({ description: 'The ARN (Amazon Resource Name) of the protected resource.' }),
  ),
  Action: z.intersection(
    ResponseActionSchema,
    z
      .any()
      .meta({
        description:
          'Specifies the action setting that Shield Advanced should use in the WAF rules that it creates on behalf of the protected resource in response to DDoS attacks. You specify this as part of the configuration for the automatic application layer DDoS mitigation feature, when you enable or update automatic mitigation. Shield Advanced creates the WAF rules in a Shield Advanced-managed rule group, inside the web ACL that you have associated with the resource. ',
      }),
  ),
})

export type EnableApplicationLayerAutomaticResponseRequest = z.infer<
  typeof EnableApplicationLayerAutomaticResponseRequestSchema
>

export const EnableProactiveEngagementResponseSchema = z.object({})

export type EnableProactiveEngagementResponse = z.infer<
  typeof EnableProactiveEngagementResponseSchema
>

export const EnableProactiveEngagementRequestSchema = z.object({})

export type EnableProactiveEngagementRequest = z.infer<
  typeof EnableProactiveEngagementRequestSchema
>

export const SubscriptionStateSchema = z.enum(['ACTIVE', 'INACTIVE'])

export type SubscriptionState = z.infer<typeof SubscriptionStateSchema>

export const GetSubscriptionStateResponseSchema = z.object({
  SubscriptionState: z.intersection(
    SubscriptionStateSchema,
    z.any().meta({ description: 'The status of the subscription.' }),
  ),
})

export type GetSubscriptionStateResponse = z.infer<typeof GetSubscriptionStateResponseSchema>

export const GetSubscriptionStateRequestSchema = z.object({})

export type GetSubscriptionStateRequest = z.infer<typeof GetSubscriptionStateRequestSchema>

export const AttackVectorDescriptionSchema = z
  .object({
    VectorType: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            '<p>The attack type. Valid values:</p> <ul> <li> <p>UDP_TRAFFIC</p> </li> <li> <p>UDP_FRAGMENT</p> </li> <li> <p>GENERIC_UDP_REFLECTION</p> </li> <li> <p>DNS_REFLECTION</p> </li> <li> <p>NTP_REFLECTION</p> </li> <li> <p>CHARGEN_REFLECTION</p> </li> <li> <p>SSDP_REFLECTION</p> </li> <li> <p>PORT_MAPPER</p> </li> <li> <p>RIP_REFLECTION</p> </li> <li> <p>SNMP_REFLECTION</p> </li> <li> <p>MSSQL_REFLECTION</p> </li> <li> <p>NET_BIOS_REFLECTION</p> </li> <li> <p>SYN_FLOOD</p> </li> <li> <p>ACK_FLOOD</p> </li> <li> <p>REQUEST_FLOOD</p> </li> <li> <p>HTTP_REFLECTION</p> </li> <li> <p>UDS_REFLECTION</p> </li> <li> <p>MEMCACHED_REFLECTION</p> </li> </ul>',
        }),
    ),
  })
  .meta({ description: 'Describes the attack.' })

export type AttackVectorDescription = z.infer<typeof AttackVectorDescriptionSchema>

export const AttackVectorDescriptionListSchema = z.array(AttackVectorDescriptionSchema)

export type AttackVectorDescriptionList = z.infer<typeof AttackVectorDescriptionListSchema>

export const AttackSummarySchema = z
  .object({
    AttackId: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The unique identifier (ID) of the attack.' }),
      )
      .exactOptional(),
    ResourceArn: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description: 'The ARN (Amazon Resource Name) of the resource that was attacked.',
          }),
      )
      .exactOptional(),
    StartTime: z
      .intersection(
        AttackTimestampSchema,
        z.any().meta({ description: 'The start time of the attack, in Unix time in seconds. ' }),
      )
      .exactOptional(),
    EndTime: z
      .intersection(
        AttackTimestampSchema,
        z.any().meta({ description: 'The end time of the attack, in Unix time in seconds. ' }),
      )
      .exactOptional(),
    AttackVectors: z
      .intersection(
        AttackVectorDescriptionListSchema,
        z.any().meta({ description: 'The list of attacks for a specified time period.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Summarizes all DDoS attacks for a specified time period.' })

export type AttackSummary = z.infer<typeof AttackSummarySchema>

export const AttackSummariesSchema = z.array(AttackSummarySchema)

export type AttackSummaries = z.infer<typeof AttackSummariesSchema>

export const TokenSchema = z.string().regex(/^.*$/).min(1).max(4096)

export type Token = z.infer<typeof TokenSchema>

export const ListAttacksResponseSchema = z.object({
  AttackSummaries: z
    .intersection(
      AttackSummariesSchema,
      z.any().meta({ description: 'The attack information for the specified time range.' }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      TokenSchema,
      z
        .any()
        .meta({
          description:
            '<p>When you request a list of objects from Shield Advanced, if the response does not include all of the remaining available objects, Shield Advanced includes a <code>NextToken</code> value in the response. You can retrieve the next batch of objects by requesting the list again and providing the token that was returned by the prior call in your request. </p> <p>You can indicate the maximum number of objects that you want Shield Advanced to return for a single call with the <code>MaxResults</code> setting. Shield Advanced will not return more than <code>MaxResults</code> objects, but may return fewer, even if more objects are still available.</p> <p>Whenever more objects remain that Shield Advanced has not yet returned to you, the response will include a <code>NextToken</code> value.</p>',
        }),
    )
    .exactOptional(),
})

export type ListAttacksResponse = z.infer<typeof ListAttacksResponseSchema>

export const ResourceArnFilterListSchema = z.array(ResourceArnSchema)

export type ResourceArnFilterList = z.infer<typeof ResourceArnFilterListSchema>

export const MaxResultsSchema = z.int().min(0).max(10000)

export type MaxResults = z.infer<typeof MaxResultsSchema>

export const ListAttacksRequestSchema = z.object({
  ResourceArns: z
    .intersection(
      ResourceArnFilterListSchema,
      z
        .any()
        .meta({
          description:
            'The ARNs (Amazon Resource Names) of the resources that were attacked. If you leave this blank, all applicable resources for this account will be included.',
        }),
    )
    .exactOptional(),
  StartTime: z
    .intersection(
      TimeRangeSchema,
      z
        .any()
        .meta({
          description:
            'The start of the time period for the attacks. This is a <code>timestamp</code> type. The request syntax listing for this call indicates a <code>number</code> type, but you can provide the time in any valid <a href="https://docs.aws.amazon.com/cli/latest/userguide/cli-usage-parameters-types.html#parameter-type-timestamp">timestamp format</a> setting. ',
        }),
    )
    .exactOptional(),
  EndTime: z
    .intersection(
      TimeRangeSchema,
      z
        .any()
        .meta({
          description:
            'The end of the time period for the attacks. This is a <code>timestamp</code> type. The request syntax listing for this call indicates a <code>number</code> type, but you can provide the time in any valid <a href="https://docs.aws.amazon.com/cli/latest/userguide/cli-usage-parameters-types.html#parameter-type-timestamp">timestamp format</a> setting. ',
        }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      TokenSchema,
      z
        .any()
        .meta({
          description:
            '<p>When you request a list of objects from Shield Advanced, if the response does not include all of the remaining available objects, Shield Advanced includes a <code>NextToken</code> value in the response. You can retrieve the next batch of objects by requesting the list again and providing the token that was returned by the prior call in your request. </p> <p>You can indicate the maximum number of objects that you want Shield Advanced to return for a single call with the <code>MaxResults</code> setting. Shield Advanced will not return more than <code>MaxResults</code> objects, but may return fewer, even if more objects are still available.</p> <p>Whenever more objects remain that Shield Advanced has not yet returned to you, the response will include a <code>NextToken</code> value.</p> <p>On your first call to a list operation, leave this setting empty.</p>',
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
            '<p>The greatest number of objects that you want Shield Advanced to return to the list request. Shield Advanced might return fewer objects than you indicate in this setting, even if more objects are available. If there are more objects remaining, Shield Advanced will always also return a <code>NextToken</code> value in the response.</p> <p>The default setting is 20.</p>',
        }),
    )
    .exactOptional(),
})

export type ListAttacksRequest = z.infer<typeof ListAttacksRequestSchema>

export const ProtectionGroupsSchema = z.array(ProtectionGroupSchema)

export type ProtectionGroups = z.infer<typeof ProtectionGroupsSchema>

export const ListProtectionGroupsResponseSchema = z.object({
  ProtectionGroups: z.intersection(ProtectionGroupsSchema, z.any().meta({ description: '<p/>' })),
  NextToken: z
    .intersection(
      TokenSchema,
      z
        .any()
        .meta({
          description:
            '<p>When you request a list of objects from Shield Advanced, if the response does not include all of the remaining available objects, Shield Advanced includes a <code>NextToken</code> value in the response. You can retrieve the next batch of objects by requesting the list again and providing the token that was returned by the prior call in your request. </p> <p>You can indicate the maximum number of objects that you want Shield Advanced to return for a single call with the <code>MaxResults</code> setting. Shield Advanced will not return more than <code>MaxResults</code> objects, but may return fewer, even if more objects are still available.</p> <p>Whenever more objects remain that Shield Advanced has not yet returned to you, the response will include a <code>NextToken</code> value.</p>',
        }),
    )
    .exactOptional(),
})

export type ListProtectionGroupsResponse = z.infer<typeof ListProtectionGroupsResponseSchema>

export const ProtectionGroupIdFiltersSchema = z.array(ProtectionGroupIdSchema).length(1)

export type ProtectionGroupIdFilters = z.infer<typeof ProtectionGroupIdFiltersSchema>

export const ProtectionGroupPatternFiltersSchema = z.array(ProtectionGroupPatternSchema).length(1)

export type ProtectionGroupPatternFilters = z.infer<typeof ProtectionGroupPatternFiltersSchema>

export const ProtectedResourceTypeFiltersSchema = z.array(ProtectedResourceTypeSchema).length(1)

export type ProtectedResourceTypeFilters = z.infer<typeof ProtectedResourceTypeFiltersSchema>

export const ProtectionGroupAggregationFiltersSchema = z
  .array(ProtectionGroupAggregationSchema)
  .length(1)

export type ProtectionGroupAggregationFilters = z.infer<
  typeof ProtectionGroupAggregationFiltersSchema
>

export const InclusionProtectionGroupFiltersSchema = z
  .object({
    ProtectionGroupIds: z
      .intersection(
        ProtectionGroupIdFiltersSchema,
        z.any().meta({ description: 'The ID of the protection group that you want to retrieve. ' }),
      )
      .exactOptional(),
    Patterns: z
      .intersection(
        ProtectionGroupPatternFiltersSchema,
        z
          .any()
          .meta({
            description:
              'The pattern specification of the protection groups that you want to retrieve. ',
          }),
      )
      .exactOptional(),
    ResourceTypes: z
      .intersection(
        ProtectedResourceTypeFiltersSchema,
        z
          .any()
          .meta({
            description:
              "The resource type configuration of the protection groups that you want to retrieve. In the protection group configuration, you specify the resource type when you set the group's <code>Pattern</code> to <code>BY_RESOURCE_TYPE</code>. ",
          }),
      )
      .exactOptional(),
    Aggregations: z
      .intersection(
        ProtectionGroupAggregationFiltersSchema,
        z
          .any()
          .meta({
            description:
              'The aggregation setting of the protection groups that you want to retrieve. ',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Narrows the set of protection groups that the call retrieves. You can retrieve a single protection group by its name and you can retrieve all protection groups that are configured with a specific pattern, aggregation, or resource type. You can provide up to one criteria per filter type. Shield Advanced returns the protection groups that exactly match all of the search criteria that you provide.',
  })

export type InclusionProtectionGroupFilters = z.infer<typeof InclusionProtectionGroupFiltersSchema>

export const ListProtectionGroupsRequestSchema = z.object({
  NextToken: z
    .intersection(
      TokenSchema,
      z
        .any()
        .meta({
          description:
            '<p>When you request a list of objects from Shield Advanced, if the response does not include all of the remaining available objects, Shield Advanced includes a <code>NextToken</code> value in the response. You can retrieve the next batch of objects by requesting the list again and providing the token that was returned by the prior call in your request. </p> <p>You can indicate the maximum number of objects that you want Shield Advanced to return for a single call with the <code>MaxResults</code> setting. Shield Advanced will not return more than <code>MaxResults</code> objects, but may return fewer, even if more objects are still available.</p> <p>Whenever more objects remain that Shield Advanced has not yet returned to you, the response will include a <code>NextToken</code> value.</p> <p>On your first call to a list operation, leave this setting empty.</p>',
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
            '<p>The greatest number of objects that you want Shield Advanced to return to the list request. Shield Advanced might return fewer objects than you indicate in this setting, even if more objects are available. If there are more objects remaining, Shield Advanced will always also return a <code>NextToken</code> value in the response.</p> <p>The default setting is 20.</p>',
        }),
    )
    .exactOptional(),
  InclusionFilters: z
    .intersection(
      InclusionProtectionGroupFiltersSchema,
      z
        .any()
        .meta({
          description:
            'Narrows the set of protection groups that the call retrieves. You can retrieve a single protection group by its name and you can retrieve all protection groups that are configured with specific pattern or aggregation settings. You can provide up to one criteria per filter type. Shield Advanced returns the protection groups that exactly match all of the search criteria that you provide.',
        }),
    )
    .exactOptional(),
})

export type ListProtectionGroupsRequest = z.infer<typeof ListProtectionGroupsRequestSchema>

export const InvalidPaginationTokenExceptionSchema = z.any()

export type InvalidPaginationTokenException = z.infer<typeof InvalidPaginationTokenExceptionSchema>

export const ProtectionsSchema = z.array(ProtectionSchema)

export type Protections = z.infer<typeof ProtectionsSchema>

export const ListProtectionsResponseSchema = z.object({
  Protections: z
    .intersection(
      ProtectionsSchema,
      z.any().meta({ description: 'The array of enabled <a>Protection</a> objects.' }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      TokenSchema,
      z
        .any()
        .meta({
          description:
            '<p>When you request a list of objects from Shield Advanced, if the response does not include all of the remaining available objects, Shield Advanced includes a <code>NextToken</code> value in the response. You can retrieve the next batch of objects by requesting the list again and providing the token that was returned by the prior call in your request. </p> <p>You can indicate the maximum number of objects that you want Shield Advanced to return for a single call with the <code>MaxResults</code> setting. Shield Advanced will not return more than <code>MaxResults</code> objects, but may return fewer, even if more objects are still available.</p> <p>Whenever more objects remain that Shield Advanced has not yet returned to you, the response will include a <code>NextToken</code> value.</p>',
        }),
    )
    .exactOptional(),
})

export type ListProtectionsResponse = z.infer<typeof ListProtectionsResponseSchema>

export const ResourceArnFiltersSchema = z.array(ResourceArnSchema).length(1)

export type ResourceArnFilters = z.infer<typeof ResourceArnFiltersSchema>

export const ProtectionNameFiltersSchema = z.array(ProtectionNameSchema).length(1)

export type ProtectionNameFilters = z.infer<typeof ProtectionNameFiltersSchema>

export const InclusionProtectionFiltersSchema = z
  .object({
    ResourceArns: z
      .intersection(
        ResourceArnFiltersSchema,
        z
          .any()
          .meta({
            description:
              'The ARN (Amazon Resource Name) of the resource whose protection you want to retrieve. ',
          }),
      )
      .exactOptional(),
    ProtectionNames: z
      .intersection(
        ProtectionNameFiltersSchema,
        z.any().meta({ description: 'The name of the protection that you want to retrieve. ' }),
      )
      .exactOptional(),
    ResourceTypes: z
      .intersection(
        ProtectedResourceTypeFiltersSchema,
        z
          .any()
          .meta({
            description: 'The type of protected resource whose protections you want to retrieve. ',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Narrows the set of protections that the call retrieves. You can retrieve a single protection by providing its name or the ARN (Amazon Resource Name) of its protected resource. You can also retrieve all protections for a specific resource type. You can provide up to one criteria per filter type. Shield Advanced returns protections that exactly match all of the filter criteria that you provide.',
  })

export type InclusionProtectionFilters = z.infer<typeof InclusionProtectionFiltersSchema>

export const ListProtectionsRequestSchema = z.object({
  NextToken: z
    .intersection(
      TokenSchema,
      z
        .any()
        .meta({
          description:
            '<p>When you request a list of objects from Shield Advanced, if the response does not include all of the remaining available objects, Shield Advanced includes a <code>NextToken</code> value in the response. You can retrieve the next batch of objects by requesting the list again and providing the token that was returned by the prior call in your request. </p> <p>You can indicate the maximum number of objects that you want Shield Advanced to return for a single call with the <code>MaxResults</code> setting. Shield Advanced will not return more than <code>MaxResults</code> objects, but may return fewer, even if more objects are still available.</p> <p>Whenever more objects remain that Shield Advanced has not yet returned to you, the response will include a <code>NextToken</code> value.</p> <p>On your first call to a list operation, leave this setting empty.</p>',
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
            '<p>The greatest number of objects that you want Shield Advanced to return to the list request. Shield Advanced might return fewer objects than you indicate in this setting, even if more objects are available. If there are more objects remaining, Shield Advanced will always also return a <code>NextToken</code> value in the response.</p> <p>The default setting is 20.</p>',
        }),
    )
    .exactOptional(),
  InclusionFilters: z
    .intersection(
      InclusionProtectionFiltersSchema,
      z
        .any()
        .meta({
          description:
            'Narrows the set of protections that the call retrieves. You can retrieve a single protection by providing its name or the ARN (Amazon Resource Name) of its protected resource. You can also retrieve all protections for a specific resource type. You can provide up to one criteria per filter type. Shield Advanced returns protections that exactly match all of the filter criteria that you provide.',
        }),
    )
    .exactOptional(),
})

export type ListProtectionsRequest = z.infer<typeof ListProtectionsRequestSchema>

export const ResourceArnListSchema = z.array(ResourceArnSchema)

export type ResourceArnList = z.infer<typeof ResourceArnListSchema>

export const ListResourcesInProtectionGroupResponseSchema = z.object({
  ResourceArns: z.intersection(
    ResourceArnListSchema,
    z
      .any()
      .meta({
        description:
          'The Amazon Resource Names (ARNs) of the resources that are included in the protection group.',
      }),
  ),
  NextToken: z
    .intersection(
      TokenSchema,
      z
        .any()
        .meta({
          description:
            '<p>When you request a list of objects from Shield Advanced, if the response does not include all of the remaining available objects, Shield Advanced includes a <code>NextToken</code> value in the response. You can retrieve the next batch of objects by requesting the list again and providing the token that was returned by the prior call in your request. </p> <p>You can indicate the maximum number of objects that you want Shield Advanced to return for a single call with the <code>MaxResults</code> setting. Shield Advanced will not return more than <code>MaxResults</code> objects, but may return fewer, even if more objects are still available.</p> <p>Whenever more objects remain that Shield Advanced has not yet returned to you, the response will include a <code>NextToken</code> value.</p>',
        }),
    )
    .exactOptional(),
})

export type ListResourcesInProtectionGroupResponse = z.infer<
  typeof ListResourcesInProtectionGroupResponseSchema
>

export const ListResourcesInProtectionGroupRequestSchema = z.object({
  ProtectionGroupId: z.intersection(
    ProtectionGroupIdSchema,
    z
      .any()
      .meta({
        description:
          'The name of the protection group. You use this to identify the protection group in lists and to manage the protection group, for example to update, delete, or describe it. ',
      }),
  ),
  NextToken: z
    .intersection(
      TokenSchema,
      z
        .any()
        .meta({
          description:
            '<p>When you request a list of objects from Shield Advanced, if the response does not include all of the remaining available objects, Shield Advanced includes a <code>NextToken</code> value in the response. You can retrieve the next batch of objects by requesting the list again and providing the token that was returned by the prior call in your request. </p> <p>You can indicate the maximum number of objects that you want Shield Advanced to return for a single call with the <code>MaxResults</code> setting. Shield Advanced will not return more than <code>MaxResults</code> objects, but may return fewer, even if more objects are still available.</p> <p>Whenever more objects remain that Shield Advanced has not yet returned to you, the response will include a <code>NextToken</code> value.</p> <p>On your first call to a list operation, leave this setting empty.</p>',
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
            '<p>The greatest number of objects that you want Shield Advanced to return to the list request. Shield Advanced might return fewer objects than you indicate in this setting, even if more objects are available. If there are more objects remaining, Shield Advanced will always also return a <code>NextToken</code> value in the response.</p> <p>The default setting is 20.</p>',
        }),
    )
    .exactOptional(),
})

export type ListResourcesInProtectionGroupRequest = z.infer<
  typeof ListResourcesInProtectionGroupRequestSchema
>

export const ListTagsForResourceResponseSchema = z.object({
  Tags: z
    .intersection(
      TagListSchema,
      z
        .any()
        .meta({
          description: 'A list of tag key and value pairs associated with the specified resource.',
        }),
    )
    .exactOptional(),
})

export type ListTagsForResourceResponse = z.infer<typeof ListTagsForResourceResponseSchema>

export const ListTagsForResourceRequestSchema = z.object({
  ResourceARN: z.intersection(
    ResourceArnSchema,
    z
      .any()
      .meta({ description: 'The Amazon Resource Name (ARN) of the resource to get tags for.' }),
  ),
})

export type ListTagsForResourceRequest = z.infer<typeof ListTagsForResourceRequestSchema>

export const TagResourceResponseSchema = z.object({})

export type TagResourceResponse = z.infer<typeof TagResourceResponseSchema>

export const TagResourceRequestSchema = z.object({
  ResourceARN: z.intersection(
    ResourceArnSchema,
    z
      .any()
      .meta({
        description:
          'The Amazon Resource Name (ARN) of the resource that you want to add or update tags for.',
      }),
  ),
  Tags: z.intersection(
    TagListSchema,
    z.any().meta({ description: 'The tags that you want to modify or add to the resource.' }),
  ),
})

export type TagResourceRequest = z.infer<typeof TagResourceRequestSchema>

export const UntagResourceResponseSchema = z.object({})

export type UntagResourceResponse = z.infer<typeof UntagResourceResponseSchema>

export const TagKeyListSchema = z.array(TagKeySchema).min(0).max(200)

export type TagKeyList = z.infer<typeof TagKeyListSchema>

export const UntagResourceRequestSchema = z.object({
  ResourceARN: z.intersection(
    ResourceArnSchema,
    z
      .any()
      .meta({
        description:
          'The Amazon Resource Name (ARN) of the resource that you want to remove tags from.',
      }),
  ),
  TagKeys: z.intersection(
    TagKeyListSchema,
    z
      .any()
      .meta({ description: 'The tag key for each tag that you want to remove from the resource.' }),
  ),
})

export type UntagResourceRequest = z.infer<typeof UntagResourceRequestSchema>

export const UpdateApplicationLayerAutomaticResponseResponseSchema = z.object({})

export type UpdateApplicationLayerAutomaticResponseResponse = z.infer<
  typeof UpdateApplicationLayerAutomaticResponseResponseSchema
>

export const UpdateApplicationLayerAutomaticResponseRequestSchema = z.object({
  ResourceArn: z.intersection(
    ResourceArnSchema,
    z.any().meta({ description: 'The ARN (Amazon Resource Name) of the resource.' }),
  ),
  Action: z.intersection(
    ResponseActionSchema,
    z
      .any()
      .meta({
        description:
          'Specifies the action setting that Shield Advanced should use in the WAF rules that it creates on behalf of the protected resource in response to DDoS attacks. You specify this as part of the configuration for the automatic application layer DDoS mitigation feature, when you enable or update automatic mitigation. Shield Advanced creates the WAF rules in a Shield Advanced-managed rule group, inside the web ACL that you have associated with the resource. ',
      }),
  ),
})

export type UpdateApplicationLayerAutomaticResponseRequest = z.infer<
  typeof UpdateApplicationLayerAutomaticResponseRequestSchema
>

export const UpdateEmergencyContactSettingsResponseSchema = z.object({})

export type UpdateEmergencyContactSettingsResponse = z.infer<
  typeof UpdateEmergencyContactSettingsResponseSchema
>

export const UpdateEmergencyContactSettingsRequestSchema = z.object({
  EmergencyContactList: z
    .intersection(
      EmergencyContactListSchema,
      z
        .any()
        .meta({
          description:
            '<p>A list of email addresses and phone numbers that the Shield Response Team (SRT) can use to contact you if you have proactive engagement enabled, for escalations to the SRT and to initiate proactive customer support.</p> <p>If you have proactive engagement enabled, the contact list must include at least one phone number.</p>',
        }),
    )
    .exactOptional(),
})

export type UpdateEmergencyContactSettingsRequest = z.infer<
  typeof UpdateEmergencyContactSettingsRequestSchema
>

export const UpdateProtectionGroupResponseSchema = z.object({})

export type UpdateProtectionGroupResponse = z.infer<typeof UpdateProtectionGroupResponseSchema>

export const UpdateProtectionGroupRequestSchema = z.object({
  ProtectionGroupId: z.intersection(
    ProtectionGroupIdSchema,
    z
      .any()
      .meta({
        description:
          'The name of the protection group. You use this to identify the protection group in lists and to manage the protection group, for example to update, delete, or describe it. ',
      }),
  ),
  Aggregation: z.intersection(
    ProtectionGroupAggregationSchema,
    z
      .any()
      .meta({
        description:
          "<p>Defines how Shield combines resource data for the group in order to detect, mitigate, and report events.</p> <ul> <li> <p>Sum - Use the total traffic across the group. This is a good choice for most cases. Examples include Elastic IP addresses for EC2 instances that scale manually or automatically.</p> </li> <li> <p>Mean - Use the average of the traffic across the group. This is a good choice for resources that share traffic uniformly. Examples include accelerators and load balancers.</p> </li> <li> <p>Max - Use the highest traffic from each resource. This is useful for resources that don't share traffic and for resources that share that traffic in a non-uniform way. Examples include Amazon CloudFront distributions and origin resources for CloudFront distributions.</p> </li> </ul>",
      }),
  ),
  Pattern: z.intersection(
    ProtectionGroupPatternSchema,
    z
      .any()
      .meta({
        description:
          'The criteria to use to choose the protected resources for inclusion in the group. You can include all resources that have protections, provide a list of resource Amazon Resource Names (ARNs), or include all resources of a specified resource type.',
      }),
  ),
  ResourceType: z
    .intersection(
      ProtectedResourceTypeSchema,
      z
        .any()
        .meta({
          description:
            'The resource type to include in the protection group. All protected resources of this type are included in the protection group. You must set this when you set <code>Pattern</code> to <code>BY_RESOURCE_TYPE</code> and you must not set it for any other <code>Pattern</code> setting. ',
        }),
    )
    .exactOptional(),
  Members: z
    .intersection(
      ProtectionGroupMembersSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Resource Names (ARNs) of the resources to include in the protection group. You must set this when you set <code>Pattern</code> to <code>ARBITRARY</code> and you must not set it for any other <code>Pattern</code> setting. ',
        }),
    )
    .exactOptional(),
})

export type UpdateProtectionGroupRequest = z.infer<typeof UpdateProtectionGroupRequestSchema>

export const UpdateSubscriptionResponseSchema = z.object({})

export type UpdateSubscriptionResponse = z.infer<typeof UpdateSubscriptionResponseSchema>

export const UpdateSubscriptionRequestSchema = z.object({
  AutoRenew: z
    .intersection(
      AutoRenewSchema,
      z
        .any()
        .meta({
          description:
            'When you initally create a subscription, <code>AutoRenew</code> is set to <code>ENABLED</code>. If <code>ENABLED</code>, the subscription will be automatically renewed at the end of the existing subscription period. You can change this by submitting an <code>UpdateSubscription</code> request. If the <code>UpdateSubscription</code> request does not included a value for <code>AutoRenew</code>, the existing value for <code>AutoRenew</code> remains unchanged.',
        }),
    )
    .exactOptional(),
})

export type UpdateSubscriptionRequest = z.infer<typeof UpdateSubscriptionRequestSchema>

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

export const postXAmzTargetAWSShield20160616AssociateDRTLogBucketHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSShield_20160616.AssociateDRTLogBucket'),
  }),
  json: AssociateDRTLogBucketRequestSchema,
  response: AssociateDRTLogBucketResponseSchema,
})

export const postXAmzTargetAWSShield20160616AssociateDRTRoleHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSShield_20160616.AssociateDRTRole'),
  }),
  json: AssociateDRTRoleRequestSchema,
  response: AssociateDRTRoleResponseSchema,
})

export const postXAmzTargetAWSShield20160616AssociateHealthCheckHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSShield_20160616.AssociateHealthCheck'),
  }),
  json: AssociateHealthCheckRequestSchema,
  response: AssociateHealthCheckResponseSchema,
})

export const postXAmzTargetAWSShield20160616AssociateProactiveEngagementDetailsHandler =
  defineHandler({
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('AWSShield_20160616.AssociateProactiveEngagementDetails'),
    }),
    json: AssociateProactiveEngagementDetailsRequestSchema,
    response: AssociateProactiveEngagementDetailsResponseSchema,
  })

export const postXAmzTargetAWSShield20160616CreateProtectionHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSShield_20160616.CreateProtection'),
  }),
  json: CreateProtectionRequestSchema,
  response: CreateProtectionResponseSchema,
})

export const postXAmzTargetAWSShield20160616CreateProtectionGroupHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSShield_20160616.CreateProtectionGroup'),
  }),
  json: CreateProtectionGroupRequestSchema,
  response: CreateProtectionGroupResponseSchema,
})

export const postXAmzTargetAWSShield20160616CreateSubscriptionHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSShield_20160616.CreateSubscription'),
  }),
  json: CreateSubscriptionRequestSchema,
  response: CreateSubscriptionResponseSchema,
})

export const postXAmzTargetAWSShield20160616DeleteProtectionHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSShield_20160616.DeleteProtection'),
  }),
  json: DeleteProtectionRequestSchema,
  response: DeleteProtectionResponseSchema,
})

export const postXAmzTargetAWSShield20160616DeleteProtectionGroupHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSShield_20160616.DeleteProtectionGroup'),
  }),
  json: DeleteProtectionGroupRequestSchema,
  response: DeleteProtectionGroupResponseSchema,
})

export const postXAmzTargetAWSShield20160616DeleteSubscriptionHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSShield_20160616.DeleteSubscription'),
  }),
  json: DeleteSubscriptionRequestSchema,
  response: DeleteSubscriptionResponseSchema,
})

export const postXAmzTargetAWSShield20160616DescribeAttackHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSShield_20160616.DescribeAttack'),
  }),
  json: DescribeAttackRequestSchema,
  response: DescribeAttackResponseSchema,
})

export const postXAmzTargetAWSShield20160616DescribeAttackStatisticsHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSShield_20160616.DescribeAttackStatistics'),
  }),
  json: DescribeAttackStatisticsRequestSchema,
  response: DescribeAttackStatisticsResponseSchema,
})

export const postXAmzTargetAWSShield20160616DescribeDRTAccessHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSShield_20160616.DescribeDRTAccess'),
  }),
  json: DescribeDRTAccessRequestSchema,
  response: DescribeDRTAccessResponseSchema,
})

export const postXAmzTargetAWSShield20160616DescribeEmergencyContactSettingsHandler = defineHandler(
  {
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('AWSShield_20160616.DescribeEmergencyContactSettings'),
    }),
    json: DescribeEmergencyContactSettingsRequestSchema,
    response: DescribeEmergencyContactSettingsResponseSchema,
  },
)

export const postXAmzTargetAWSShield20160616DescribeProtectionHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSShield_20160616.DescribeProtection'),
  }),
  json: DescribeProtectionRequestSchema,
  response: DescribeProtectionResponseSchema,
})

export const postXAmzTargetAWSShield20160616DescribeProtectionGroupHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSShield_20160616.DescribeProtectionGroup'),
  }),
  json: DescribeProtectionGroupRequestSchema,
  response: DescribeProtectionGroupResponseSchema,
})

export const postXAmzTargetAWSShield20160616DescribeSubscriptionHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSShield_20160616.DescribeSubscription'),
  }),
  json: DescribeSubscriptionRequestSchema,
  response: DescribeSubscriptionResponseSchema,
})

export const postXAmzTargetAWSShield20160616DisableApplicationLayerAutomaticResponseHandler =
  defineHandler({
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('AWSShield_20160616.DisableApplicationLayerAutomaticResponse'),
    }),
    json: DisableApplicationLayerAutomaticResponseRequestSchema,
    response: DisableApplicationLayerAutomaticResponseResponseSchema,
  })

export const postXAmzTargetAWSShield20160616DisableProactiveEngagementHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSShield_20160616.DisableProactiveEngagement'),
  }),
  json: DisableProactiveEngagementRequestSchema,
  response: DisableProactiveEngagementResponseSchema,
})

export const postXAmzTargetAWSShield20160616DisassociateDRTLogBucketHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSShield_20160616.DisassociateDRTLogBucket'),
  }),
  json: DisassociateDRTLogBucketRequestSchema,
  response: DisassociateDRTLogBucketResponseSchema,
})

export const postXAmzTargetAWSShield20160616DisassociateDRTRoleHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSShield_20160616.DisassociateDRTRole'),
  }),
  json: DisassociateDRTRoleRequestSchema,
  response: DisassociateDRTRoleResponseSchema,
})

export const postXAmzTargetAWSShield20160616DisassociateHealthCheckHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSShield_20160616.DisassociateHealthCheck'),
  }),
  json: DisassociateHealthCheckRequestSchema,
  response: DisassociateHealthCheckResponseSchema,
})

export const postXAmzTargetAWSShield20160616EnableApplicationLayerAutomaticResponseHandler =
  defineHandler({
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('AWSShield_20160616.EnableApplicationLayerAutomaticResponse'),
    }),
    json: EnableApplicationLayerAutomaticResponseRequestSchema,
    response: EnableApplicationLayerAutomaticResponseResponseSchema,
  })

export const postXAmzTargetAWSShield20160616EnableProactiveEngagementHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSShield_20160616.EnableProactiveEngagement'),
  }),
  json: EnableProactiveEngagementRequestSchema,
  response: EnableProactiveEngagementResponseSchema,
})

export const postXAmzTargetAWSShield20160616GetSubscriptionStateHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSShield_20160616.GetSubscriptionState'),
  }),
  json: GetSubscriptionStateRequestSchema,
  response: GetSubscriptionStateResponseSchema,
})

export const postXAmzTargetAWSShield20160616ListAttacksHandler = defineHandler({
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
    'x-amz-target': z.literal('AWSShield_20160616.ListAttacks'),
  }),
  json: ListAttacksRequestSchema,
  response: ListAttacksResponseSchema,
})

export const postXAmzTargetAWSShield20160616ListProtectionGroupsHandler = defineHandler({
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
    'x-amz-target': z.literal('AWSShield_20160616.ListProtectionGroups'),
  }),
  json: ListProtectionGroupsRequestSchema,
  response: ListProtectionGroupsResponseSchema,
})

export const postXAmzTargetAWSShield20160616ListProtectionsHandler = defineHandler({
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
    'x-amz-target': z.literal('AWSShield_20160616.ListProtections'),
  }),
  json: ListProtectionsRequestSchema,
  response: ListProtectionsResponseSchema,
})

export const postXAmzTargetAWSShield20160616ListResourcesInProtectionGroupHandler = defineHandler({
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
    'x-amz-target': z.literal('AWSShield_20160616.ListResourcesInProtectionGroup'),
  }),
  json: ListResourcesInProtectionGroupRequestSchema,
  response: ListResourcesInProtectionGroupResponseSchema,
})

export const postXAmzTargetAWSShield20160616ListTagsForResourceHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSShield_20160616.ListTagsForResource'),
  }),
  json: ListTagsForResourceRequestSchema,
  response: ListTagsForResourceResponseSchema,
})

export const postXAmzTargetAWSShield20160616TagResourceHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSShield_20160616.TagResource'),
  }),
  json: TagResourceRequestSchema,
  response: TagResourceResponseSchema,
})

export const postXAmzTargetAWSShield20160616UntagResourceHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSShield_20160616.UntagResource'),
  }),
  json: UntagResourceRequestSchema,
  response: UntagResourceResponseSchema,
})

export const postXAmzTargetAWSShield20160616UpdateApplicationLayerAutomaticResponseHandler =
  defineHandler({
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('AWSShield_20160616.UpdateApplicationLayerAutomaticResponse'),
    }),
    json: UpdateApplicationLayerAutomaticResponseRequestSchema,
    response: UpdateApplicationLayerAutomaticResponseResponseSchema,
  })

export const postXAmzTargetAWSShield20160616UpdateEmergencyContactSettingsHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSShield_20160616.UpdateEmergencyContactSettings'),
  }),
  json: UpdateEmergencyContactSettingsRequestSchema,
  response: UpdateEmergencyContactSettingsResponseSchema,
})

export const postXAmzTargetAWSShield20160616UpdateProtectionGroupHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSShield_20160616.UpdateProtectionGroup'),
  }),
  json: UpdateProtectionGroupRequestSchema,
  response: UpdateProtectionGroupResponseSchema,
})

export const postXAmzTargetAWSShield20160616UpdateSubscriptionHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSShield_20160616.UpdateSubscription'),
  }),
  json: UpdateSubscriptionRequestSchema,
  response: UpdateSubscriptionResponseSchema,
})
