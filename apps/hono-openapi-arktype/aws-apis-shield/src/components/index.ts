import { resolver } from 'hono-openapi'
import { type } from 'arktype'

declare global {
  interface ArkEnv {
    meta(): { ref?: string }
  }
}

export const AssociateDRTLogBucketResponseSchema = type({}).configure({
  ref: 'AssociateDRTLogBucketResponse',
})

export type AssociateDRTLogBucketResponse = typeof AssociateDRTLogBucketResponseSchema.infer

export const LogBucketSchema = type('string')
  .and(
    /^([a-z]|(\d(?!\d{0,2}\.\d{1,3}\.\d{1,3}\.\d{1,3})))([a-z\d]|(\.(?!(\.|-)))|(-(?!\.))){1,61}[a-z\d]$/,
  )
  .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
  .narrow((data, ctx) => [...data].length <= 63 || ctx.mustBe('at most 63 characters'))
  .configure({ ref: 'LogBucket' })

export type LogBucket = typeof LogBucketSchema.infer

export const AssociateDRTLogBucketRequestSchema = type({
  LogBucket: type(LogBucketSchema).and(
    type('unknown').describe('The Amazon S3 bucket that contains the logs that you want to share.'),
  ),
}).configure({ ref: 'AssociateDRTLogBucketRequest' })

export type AssociateDRTLogBucketRequest = typeof AssociateDRTLogBucketRequestSchema.infer

export const InternalErrorExceptionSchema = type('unknown').configure({
  ref: 'InternalErrorException',
})

export type InternalErrorException = typeof InternalErrorExceptionSchema.infer

export const InvalidOperationExceptionSchema = type('unknown').configure({
  ref: 'InvalidOperationException',
})

export type InvalidOperationException = typeof InvalidOperationExceptionSchema.infer

export const NoAssociatedRoleExceptionSchema = type('unknown').configure({
  ref: 'NoAssociatedRoleException',
})

export type NoAssociatedRoleException = typeof NoAssociatedRoleExceptionSchema.infer

export const LimitsExceededExceptionSchema = type('unknown').configure({
  ref: 'LimitsExceededException',
})

export type LimitsExceededException = typeof LimitsExceededExceptionSchema.infer

export const InvalidParameterExceptionSchema = type('unknown').configure({
  ref: 'InvalidParameterException',
})

export type InvalidParameterException = typeof InvalidParameterExceptionSchema.infer

export const AccessDeniedForDependencyExceptionSchema = type('unknown').configure({
  ref: 'AccessDeniedForDependencyException',
})

export type AccessDeniedForDependencyException =
  typeof AccessDeniedForDependencyExceptionSchema.infer

export const OptimisticLockExceptionSchema = type('unknown').configure({
  ref: 'OptimisticLockException',
})

export type OptimisticLockException = typeof OptimisticLockExceptionSchema.infer

export const ResourceNotFoundExceptionSchema = type('unknown').configure({
  ref: 'ResourceNotFoundException',
})

export type ResourceNotFoundException = typeof ResourceNotFoundExceptionSchema.infer

export const AssociateDRTRoleResponseSchema = type({}).configure({
  ref: 'AssociateDRTRoleResponse',
})

export type AssociateDRTRoleResponse = typeof AssociateDRTRoleResponseSchema.infer

export const RoleArnSchema = type('string')
  .and(/^arn:aws:iam::\d{12}:role\/?[a-zA-Z_0-9+=,.@\-_\/]+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
  .configure({ ref: 'RoleArn' })

export type RoleArn = typeof RoleArnSchema.infer

export const AssociateDRTRoleRequestSchema = type({
  RoleArn: type(RoleArnSchema).and(
    type('unknown').describe(
      '<p>The Amazon Resource Name (ARN) of the role the SRT will use to access your Amazon Web Services account.</p> <p>Prior to making the <code>AssociateDRTRole</code> request, you must attach the <a href="https://console.aws.amazon.com/iam/home?#/policies/arn:aws:iam::aws:policy/service-role/AWSShieldDRTAccessPolicy">AWSShieldDRTAccessPolicy</a> managed policy to this role. For more information see <a href=" https://docs.aws.amazon.com/IAM/latest/UserGuide/access_policies_manage-attach-detach.html">Attaching and Detaching IAM Policies</a>.</p>',
    ),
  ),
}).configure({ ref: 'AssociateDRTRoleRequest' })

export type AssociateDRTRoleRequest = typeof AssociateDRTRoleRequestSchema.infer

export const AssociateHealthCheckResponseSchema = type({}).configure({
  ref: 'AssociateHealthCheckResponse',
})

export type AssociateHealthCheckResponse = typeof AssociateHealthCheckResponseSchema.infer

export const ProtectionIdSchema = type('string')
  .and(/[a-zA-Z0-9\\-]*/)
  .narrow((data, ctx) => [...data].length === 36 || ctx.mustBe('exactly 36 characters'))
  .configure({ ref: 'ProtectionId' })

export type ProtectionId = typeof ProtectionIdSchema.infer

export const HealthCheckArnSchema = type('string')
  .and(/^arn:aws:route53:::healthcheck\/\S{36}$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
  .configure({ ref: 'HealthCheckArn' })

export type HealthCheckArn = typeof HealthCheckArnSchema.infer

export const AssociateHealthCheckRequestSchema = type({
  ProtectionId: type(ProtectionIdSchema).and(
    type('unknown').describe(
      'The unique identifier (ID) for the <a>Protection</a> object to add the health check association to. ',
    ),
  ),
  HealthCheckArn: type(HealthCheckArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the health check to associate with the protection.',
    ),
  ),
}).configure({ ref: 'AssociateHealthCheckRequest' })

export type AssociateHealthCheckRequest = typeof AssociateHealthCheckRequestSchema.infer

export const InvalidResourceExceptionSchema = type('unknown').configure({
  ref: 'InvalidResourceException',
})

export type InvalidResourceException = typeof InvalidResourceExceptionSchema.infer

export const AssociateProactiveEngagementDetailsResponseSchema = type({}).configure({
  ref: 'AssociateProactiveEngagementDetailsResponse',
})

export type AssociateProactiveEngagementDetailsResponse =
  typeof AssociateProactiveEngagementDetailsResponseSchema.infer

export const EmailAddressSchema = type('string')
  .and(/^\S+@\S+\.\S+$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 150 || ctx.mustBe('at most 150 characters'))
  .configure({ ref: 'EmailAddress' })

export type EmailAddress = typeof EmailAddressSchema.infer

export const PhoneNumberSchema = type('string')
  .and(/^\+[1-9]\d{1,14}$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 16 || ctx.mustBe('at most 16 characters'))
  .configure({ ref: 'PhoneNumber' })

export type PhoneNumber = typeof PhoneNumberSchema.infer

export const ContactNotesSchema = type('string')
  .and(/^[\w\s\.\-,:\/()+@]*$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
  .configure({ ref: 'ContactNotes' })

export type ContactNotes = typeof ContactNotesSchema.infer

export const EmergencyContactSchema = type({
  EmailAddress: type(EmailAddressSchema).and(
    type('unknown').describe('The email address for the contact.'),
  ),
  'PhoneNumber?': type(PhoneNumberSchema).and(
    type('unknown').describe('The phone number for the contact.'),
  ),
  'ContactNotes?': type(ContactNotesSchema).and(
    type('unknown').describe('Additional notes regarding the contact. '),
  ),
})
  .describe(
    'Contact information that the SRT can use to contact you if you have proactive engagement enabled, for escalations to the SRT and to initiate proactive customer support.',
  )
  .configure({ ref: 'EmergencyContact' })

export type EmergencyContact = typeof EmergencyContactSchema.infer

export const EmergencyContactListSchema = type(type(EmergencyContactSchema).array())
  .and(type('0 <= unknown[] <= 10'))
  .configure({ ref: 'EmergencyContactList' })

export type EmergencyContactList = typeof EmergencyContactListSchema.infer

export const AssociateProactiveEngagementDetailsRequestSchema = type({
  EmergencyContactList: type(EmergencyContactListSchema).and(
    type('unknown').describe(
      '<p>A list of email addresses and phone numbers that the Shield Response Team (SRT) can use to contact you for escalations to the SRT and to initiate proactive customer support. </p> <p>To enable proactive engagement, the contact list must include at least one phone number.</p> <note> <p>The contacts that you provide here replace any contacts that were already defined. If you already have contacts defined and want to use them, retrieve the list using <code>DescribeEmergencyContactSettings</code> and then provide it here. </p> </note>',
    ),
  ),
}).configure({ ref: 'AssociateProactiveEngagementDetailsRequest' })

export type AssociateProactiveEngagementDetailsRequest =
  typeof AssociateProactiveEngagementDetailsRequestSchema.infer

export const CreateProtectionResponseSchema = type({
  'ProtectionId?': type(ProtectionIdSchema).and(
    type('unknown').describe(
      'The unique identifier (ID) for the <a>Protection</a> object that is created.',
    ),
  ),
}).configure({ ref: 'CreateProtectionResponse' })

export type CreateProtectionResponse = typeof CreateProtectionResponseSchema.infer

export const ProtectionNameSchema = type('string')
  .and(/[ a-zA-Z0-9_\\.\\-]*/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
  .configure({ ref: 'ProtectionName' })

export type ProtectionName = typeof ProtectionNameSchema.infer

export const ResourceArnSchema = type('string')
  .and(/^arn:aws.*/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
  .configure({ ref: 'ResourceArn' })

export type ResourceArn = typeof ResourceArnSchema.infer

export const TagKeySchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
  .configure({ ref: 'TagKey' })

export type TagKey = typeof TagKeySchema.infer

export const TagValueSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
  .configure({ ref: 'TagValue' })

export type TagValue = typeof TagValueSchema.infer

export const TagSchema = type({
  'Key?': type(TagKeySchema).and(
    type('unknown').describe(
      'Part of the key:value pair that defines a tag. You can use a tag key to describe a category of information, such as "customer." Tag keys are case-sensitive.',
    ),
  ),
  'Value?': type(TagValueSchema).and(
    type('unknown').describe(
      'Part of the key:value pair that defines a tag. You can use a tag value to describe a specific value within a category, such as "companyA" or "companyB." Tag values are case-sensitive.',
    ),
  ),
})
  .describe(
    'A tag associated with an Amazon Web Services resource. Tags are key:value pairs that you can use to categorize and manage your resources, for purposes like billing or other management. Typically, the tag key represents a category, such as "environment", and the tag value represents a specific value within that category, such as "test," "development," or "production". Or you might set the tag key to "customer" and the value to the customer name or ID. You can specify one or more tags to add to each Amazon Web Services resource, up to 50 tags for a resource.',
  )
  .configure({ ref: 'Tag' })

export type Tag = typeof TagSchema.infer

export const TagListSchema = type(type(TagSchema).array())
  .and(type('0 <= unknown[] <= 200'))
  .configure({ ref: 'TagList' })

export type TagList = typeof TagListSchema.infer

export const CreateProtectionRequestSchema = type({
  Name: type(ProtectionNameSchema).and(
    type('unknown').describe('Friendly name for the <code>Protection</code> you are creating.'),
  ),
  ResourceArn: type(ResourceArnSchema).and(
    type('unknown').describe(
      '<p>The ARN (Amazon Resource Name) of the resource to be protected.</p> <p>The ARN should be in one of the following formats:</p> <ul> <li> <p>For an Application Load Balancer: <code>arn:aws:elasticloadbalancing:<i>region</i>:<i>account-id</i>:loadbalancer/app/<i>load-balancer-name</i>/<i>load-balancer-id</i> </code> </p> </li> <li> <p>For an Elastic Load Balancer (Classic Load Balancer): <code>arn:aws:elasticloadbalancing:<i>region</i>:<i>account-id</i>:loadbalancer/<i>load-balancer-name</i> </code> </p> </li> <li> <p>For an Amazon CloudFront distribution: <code>arn:aws:cloudfront::<i>account-id</i>:distribution/<i>distribution-id</i> </code> </p> </li> <li> <p>For an Global Accelerator standard accelerator: <code>arn:aws:globalaccelerator::<i>account-id</i>:accelerator/<i>accelerator-id</i> </code> </p> </li> <li> <p>For Amazon Route 53: <code>arn:aws:route53:::hostedzone/<i>hosted-zone-id</i> </code> </p> </li> <li> <p>For an Elastic IP address: <code>arn:aws:ec2:<i>region</i>:<i>account-id</i>:eip-allocation/<i>allocation-id</i> </code> </p> </li> </ul>',
    ),
  ),
  'Tags?': type(TagListSchema).and(
    type('unknown').describe(
      'One or more tag key-value pairs for the <a>Protection</a> object that is created.',
    ),
  ),
}).configure({ ref: 'CreateProtectionRequest' })

export type CreateProtectionRequest = typeof CreateProtectionRequestSchema.infer

export const ResourceAlreadyExistsExceptionSchema = type('unknown').configure({
  ref: 'ResourceAlreadyExistsException',
})

export type ResourceAlreadyExistsException = typeof ResourceAlreadyExistsExceptionSchema.infer

export const CreateProtectionGroupResponseSchema = type({}).configure({
  ref: 'CreateProtectionGroupResponse',
})

export type CreateProtectionGroupResponse = typeof CreateProtectionGroupResponseSchema.infer

export const ProtectionGroupIdSchema = type('string')
  .and(/[a-zA-Z0-9\\-]*/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 36 || ctx.mustBe('at most 36 characters'))
  .configure({ ref: 'ProtectionGroupId' })

export type ProtectionGroupId = typeof ProtectionGroupIdSchema.infer

export const ProtectionGroupAggregationSchema = type("'SUM' | 'MEAN' | 'MAX'").configure({
  ref: 'ProtectionGroupAggregation',
})

export type ProtectionGroupAggregation = typeof ProtectionGroupAggregationSchema.infer

export const ProtectionGroupPatternSchema = type(
  "'ALL' | 'ARBITRARY' | 'BY_RESOURCE_TYPE'",
).configure({ ref: 'ProtectionGroupPattern' })

export type ProtectionGroupPattern = typeof ProtectionGroupPatternSchema.infer

export const ProtectedResourceTypeSchema = type(
  "'CLOUDFRONT_DISTRIBUTION' | 'ROUTE_53_HOSTED_ZONE' | 'ELASTIC_IP_ALLOCATION' | 'CLASSIC_LOAD_BALANCER' | 'APPLICATION_LOAD_BALANCER' | 'GLOBAL_ACCELERATOR'",
).configure({ ref: 'ProtectedResourceType' })

export type ProtectedResourceType = typeof ProtectedResourceTypeSchema.infer

export const ProtectionGroupMembersSchema = type(type(ResourceArnSchema).array())
  .and(type('0 <= unknown[] <= 10000'))
  .configure({ ref: 'ProtectionGroupMembers' })

export type ProtectionGroupMembers = typeof ProtectionGroupMembersSchema.infer

export const CreateProtectionGroupRequestSchema = type({
  ProtectionGroupId: type(ProtectionGroupIdSchema).and(
    type('unknown').describe(
      'The name of the protection group. You use this to identify the protection group in lists and to manage the protection group, for example to update, delete, or describe it. ',
    ),
  ),
  Aggregation: type(ProtectionGroupAggregationSchema).and(
    type('unknown').describe(
      "<p>Defines how Shield combines resource data for the group in order to detect, mitigate, and report events.</p> <ul> <li> <p>Sum - Use the total traffic across the group. This is a good choice for most cases. Examples include Elastic IP addresses for EC2 instances that scale manually or automatically.</p> </li> <li> <p>Mean - Use the average of the traffic across the group. This is a good choice for resources that share traffic uniformly. Examples include accelerators and load balancers.</p> </li> <li> <p>Max - Use the highest traffic from each resource. This is useful for resources that don't share traffic and for resources that share that traffic in a non-uniform way. Examples include Amazon CloudFront and origin resources for CloudFront distributions.</p> </li> </ul>",
    ),
  ),
  Pattern: type(ProtectionGroupPatternSchema).and(
    type('unknown').describe(
      'The criteria to use to choose the protected resources for inclusion in the group. You can include all resources that have protections, provide a list of resource Amazon Resource Names (ARNs), or include all resources of a specified resource type. ',
    ),
  ),
  'ResourceType?': type(ProtectedResourceTypeSchema).and(
    type('unknown').describe(
      'The resource type to include in the protection group. All protected resources of this type are included in the protection group. Newly protected resources of this type are automatically added to the group. You must set this when you set <code>Pattern</code> to <code>BY_RESOURCE_TYPE</code> and you must not set it for any other <code>Pattern</code> setting. ',
    ),
  ),
  'Members?': type(ProtectionGroupMembersSchema).and(
    type('unknown').describe(
      'The Amazon Resource Names (ARNs) of the resources to include in the protection group. You must set this when you set <code>Pattern</code> to <code>ARBITRARY</code> and you must not set it for any other <code>Pattern</code> setting. ',
    ),
  ),
  'Tags?': type(TagListSchema).and(
    type('unknown').describe('One or more tag key-value pairs for the protection group.'),
  ),
}).configure({ ref: 'CreateProtectionGroupRequest' })

export type CreateProtectionGroupRequest = typeof CreateProtectionGroupRequestSchema.infer

export const CreateSubscriptionResponseSchema = type({}).configure({
  ref: 'CreateSubscriptionResponse',
})

export type CreateSubscriptionResponse = typeof CreateSubscriptionResponseSchema.infer

export const CreateSubscriptionRequestSchema = type({}).configure({
  ref: 'CreateSubscriptionRequest',
})

export type CreateSubscriptionRequest = typeof CreateSubscriptionRequestSchema.infer

export const DeleteProtectionResponseSchema = type({}).configure({
  ref: 'DeleteProtectionResponse',
})

export type DeleteProtectionResponse = typeof DeleteProtectionResponseSchema.infer

export const DeleteProtectionRequestSchema = type({
  ProtectionId: type(ProtectionIdSchema).and(
    type('unknown').describe(
      'The unique identifier (ID) for the <a>Protection</a> object to be deleted.',
    ),
  ),
}).configure({ ref: 'DeleteProtectionRequest' })

export type DeleteProtectionRequest = typeof DeleteProtectionRequestSchema.infer

export const DeleteProtectionGroupResponseSchema = type({}).configure({
  ref: 'DeleteProtectionGroupResponse',
})

export type DeleteProtectionGroupResponse = typeof DeleteProtectionGroupResponseSchema.infer

export const DeleteProtectionGroupRequestSchema = type({
  ProtectionGroupId: type(ProtectionGroupIdSchema).and(
    type('unknown').describe(
      'The name of the protection group. You use this to identify the protection group in lists and to manage the protection group, for example to update, delete, or describe it. ',
    ),
  ),
}).configure({ ref: 'DeleteProtectionGroupRequest' })

export type DeleteProtectionGroupRequest = typeof DeleteProtectionGroupRequestSchema.infer

export const DeleteSubscriptionResponseSchema = type({}).configure({
  ref: 'DeleteSubscriptionResponse',
})

export type DeleteSubscriptionResponse = typeof DeleteSubscriptionResponseSchema.infer

export const DeleteSubscriptionRequestSchema = type({}).configure({
  ref: 'DeleteSubscriptionRequest',
})

export type DeleteSubscriptionRequest = typeof DeleteSubscriptionRequestSchema.infer

export const LockedSubscriptionExceptionSchema = type('unknown').configure({
  ref: 'LockedSubscriptionException',
})

export type LockedSubscriptionException = typeof LockedSubscriptionExceptionSchema.infer

export const AttackIdSchema = type('string')
  .and(/[a-zA-Z0-9\\-]*/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
  .configure({ ref: 'AttackId' })

export type AttackId = typeof AttackIdSchema.infer

export const SubResourceTypeSchema = type("'IP' | 'URL'").configure({ ref: 'SubResourceType' })

export type SubResourceType = typeof SubResourceTypeSchema.infer

export const StringSchema = type('string').configure({ ref: 'String' })

export type String = typeof StringSchema.infer

export const DoubleSchema = type('number').configure({ ref: 'Double' })

export type Double = typeof DoubleSchema.infer

export const IntegerSchema = type('number.integer').configure({ ref: 'Integer' })

export type Integer = typeof IntegerSchema.infer

export const SummarizedCounterSchema = type({
  'Name?': type(StringSchema).and(type('unknown').describe('The counter name.')),
  'Max?': type(DoubleSchema).and(
    type('unknown').describe('The maximum value of the counter for a specified time period.'),
  ),
  'Average?': type(DoubleSchema).and(
    type('unknown').describe('The average value of the counter for a specified time period.'),
  ),
  'Sum?': type(DoubleSchema).and(
    type('unknown').describe('The total of counter values for a specified time period.'),
  ),
  'N?': type(IntegerSchema).and(
    type('unknown').describe('The number of counters for a specified time period.'),
  ),
  'Unit?': type(StringSchema).and(type('unknown').describe('The unit of the counters.')),
})
  .describe('The counter that describes a DDoS attack.')
  .configure({ ref: 'SummarizedCounter' })

export type SummarizedCounter = typeof SummarizedCounterSchema.infer

export const SummarizedCounterListSchema = type(SummarizedCounterSchema)
  .array()
  .configure({ ref: 'SummarizedCounterList' })

export type SummarizedCounterList = typeof SummarizedCounterListSchema.infer

export const SummarizedAttackVectorSchema = type({
  VectorType: type(StringSchema).and(
    type('unknown').describe('The attack type, for example, SNMP reflection or SYN flood.'),
  ),
  'VectorCounters?': type(SummarizedCounterListSchema).and(
    type('unknown').describe('The list of counters that describe the details of the attack.'),
  ),
})
  .describe('A summary of information about the attack.')
  .configure({ ref: 'SummarizedAttackVector' })

export type SummarizedAttackVector = typeof SummarizedAttackVectorSchema.infer

export const SummarizedAttackVectorListSchema = type(SummarizedAttackVectorSchema)
  .array()
  .configure({ ref: 'SummarizedAttackVectorList' })

export type SummarizedAttackVectorList = typeof SummarizedAttackVectorListSchema.infer

export const SubResourceSummarySchema = type({
  'Type?': type(SubResourceTypeSchema).and(
    type('unknown').describe('The <code>SubResource</code> type.'),
  ),
  'Id?': type(StringSchema).and(
    type('unknown').describe('The unique identifier (ID) of the <code>SubResource</code>.'),
  ),
  'AttackVectors?': type(SummarizedAttackVectorListSchema).and(
    type('unknown').describe('The list of attack types and associated counters.'),
  ),
  'Counters?': type(SummarizedCounterListSchema).and(
    type('unknown').describe('The counters that describe the details of the attack.'),
  ),
})
  .describe('The attack information for the specified SubResource.')
  .configure({ ref: 'SubResourceSummary' })

export type SubResourceSummary = typeof SubResourceSummarySchema.infer

export const SubResourceSummaryListSchema = type(SubResourceSummarySchema)
  .array()
  .configure({ ref: 'SubResourceSummaryList' })

export type SubResourceSummaryList = typeof SubResourceSummaryListSchema.infer

export const AttackTimestampSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
).configure({ ref: 'AttackTimestamp' })

export type AttackTimestamp = typeof AttackTimestampSchema.infer

export const AttackLayerSchema = type("'NETWORK' | 'APPLICATION'").configure({ ref: 'AttackLayer' })

export type AttackLayer = typeof AttackLayerSchema.infer

export const AttackPropertyIdentifierSchema = type(
  "'DESTINATION_URL' | 'REFERRER' | 'SOURCE_ASN' | 'SOURCE_COUNTRY' | 'SOURCE_IP_ADDRESS' | 'SOURCE_USER_AGENT' | 'WORDPRESS_PINGBACK_REFLECTOR' | 'WORDPRESS_PINGBACK_SOURCE'",
).configure({ ref: 'AttackPropertyIdentifier' })

export type AttackPropertyIdentifier = typeof AttackPropertyIdentifierSchema.infer

export const LongSchema = type('number.integer').configure({ ref: 'Long' })

export type Long = typeof LongSchema.infer

export const ContributorSchema = type({
  'Name?': type(StringSchema).and(
    type('unknown').describe(
      "The name of the contributor. The type of name that you'll find here depends on the <code>AttackPropertyIdentifier</code> setting in the <code>AttackProperty</code> where this contributor is defined. For example, if the <code>AttackPropertyIdentifier</code> is <code>SOURCE_COUNTRY</code>, the <code>Name</code> could be <code>United States</code>.",
    ),
  ),
  'Value?': type(LongSchema).and(
    type('unknown').describe(
      'The contribution of this contributor expressed in <a>Protection</a> units. For example <code>10,000</code>.',
    ),
  ),
})
  .describe('A contributor to the attack and their contribution. ')
  .configure({ ref: 'Contributor' })

export type Contributor = typeof ContributorSchema.infer

export const TopContributorsSchema = type(ContributorSchema)
  .array()
  .configure({ ref: 'TopContributors' })

export type TopContributors = typeof TopContributorsSchema.infer

export const UnitSchema = type("'BITS' | 'BYTES' | 'PACKETS' | 'REQUESTS'").configure({
  ref: 'Unit',
})

export type Unit = typeof UnitSchema.infer

export const AttackPropertySchema = type({
  'AttackLayer?': type(AttackLayerSchema).and(
    type('unknown').describe(
      '<p>The type of Shield event that was observed. <code>NETWORK</code> indicates layer 3 and layer 4 events and <code>APPLICATION</code> indicates layer 7 events.</p> <p>For infrastructure layer events (L3 and L4 events), you can view metrics for top contributors in Amazon CloudWatch metrics. For more information, see <a href="https://docs.aws.amazon.com/waf/latest/developerguide/monitoring-cloudwatch.html#set-ddos-alarms">Shield metrics and alarms</a> in the <i>WAF Developer Guide</i>. </p>',
    ),
  ),
  'AttackPropertyIdentifier?': type(AttackPropertyIdentifierSchema).and(
    type('unknown').describe(
      'Defines the Shield event property information that is provided. The <code>WORDPRESS_PINGBACK_REFLECTOR</code> and <code>WORDPRESS_PINGBACK_SOURCE</code> values are valid only for WordPress reflective pingback events.',
    ),
  ),
  'TopContributors?': type(TopContributorsSchema).and(
    type('unknown').describe(
      'Contributor objects for the top five contributors to a Shield event. A contributor is a source of traffic that Shield Advanced identifies as responsible for some or all of an event.',
    ),
  ),
  'Unit?': type(UnitSchema).and(
    type('unknown').describe(
      'The unit used for the <code>Contributor</code> <code>Value</code> property. ',
    ),
  ),
  'Total?': type(LongSchema).and(
    type('unknown').describe(
      'The total contributions made to this Shield event by all contributors.',
    ),
  ),
})
  .describe('Details of a Shield event. This is provided as part of an <a>AttackDetail</a>.')
  .configure({ ref: 'AttackProperty' })

export type AttackProperty = typeof AttackPropertySchema.infer

export const AttackPropertiesSchema = type(AttackPropertySchema)
  .array()
  .configure({ ref: 'AttackProperties' })

export type AttackProperties = typeof AttackPropertiesSchema.infer

export const MitigationSchema = type({
  'MitigationName?': type(StringSchema).and(
    type('unknown').describe('The name of the mitigation taken for this attack.'),
  ),
})
  .describe('The mitigation applied to a DDoS attack.')
  .configure({ ref: 'Mitigation' })

export type Mitigation = typeof MitigationSchema.infer

export const MitigationListSchema = type(MitigationSchema)
  .array()
  .configure({ ref: 'MitigationList' })

export type MitigationList = typeof MitigationListSchema.infer

export const AttackDetailSchema = type({
  'AttackId?': type(AttackIdSchema).and(
    type('unknown').describe('The unique identifier (ID) of the attack.'),
  ),
  'ResourceArn?': type(ResourceArnSchema).and(
    type('unknown').describe('The ARN (Amazon Resource Name) of the resource that was attacked.'),
  ),
  'SubResources?': type(SubResourceSummaryListSchema).and(
    type('unknown').describe(
      'If applicable, additional detail about the resource being attacked, for example, IP address or URL.',
    ),
  ),
  'StartTime?': type(AttackTimestampSchema).and(
    type('unknown').describe('The time the attack started, in Unix time in seconds. '),
  ),
  'EndTime?': type(AttackTimestampSchema).and(
    type('unknown').describe('The time the attack ended, in Unix time in seconds. '),
  ),
  'AttackCounters?': type(SummarizedCounterListSchema).and(
    type('unknown').describe(
      'List of counters that describe the attack for the specified time period.',
    ),
  ),
  'AttackProperties?': type(AttackPropertiesSchema).and(
    type('unknown').describe(
      '<p>The array of objects that provide details of the Shield event. </p> <p>For infrastructure layer events (L3 and L4 events), you can view metrics for top contributors in Amazon CloudWatch metrics. For more information, see <a href="https://docs.aws.amazon.com/waf/latest/developerguide/monitoring-cloudwatch.html#set-ddos-alarms">Shield metrics and alarms</a> in the <i>WAF Developer Guide</i>. </p>',
    ),
  ),
  'Mitigations?': type(MitigationListSchema).and(
    type('unknown').describe('List of mitigation actions taken for the attack.'),
  ),
})
  .describe('The details of a DDoS attack.')
  .configure({ ref: 'AttackDetail' })

export type AttackDetail = typeof AttackDetailSchema.infer

export const DescribeAttackResponseSchema = type({
  'Attack?': type(AttackDetailSchema).and(
    type('unknown').describe('The attack that you requested. '),
  ),
}).configure({ ref: 'DescribeAttackResponse' })

export type DescribeAttackResponse = typeof DescribeAttackResponseSchema.infer

export const DescribeAttackRequestSchema = type({
  AttackId: type(AttackIdSchema).and(
    type('unknown').describe('The unique identifier (ID) for the attack.'),
  ),
}).configure({ ref: 'DescribeAttackRequest' })

export type DescribeAttackRequest = typeof DescribeAttackRequestSchema.infer

export const AccessDeniedExceptionSchema = type('unknown').configure({
  ref: 'AccessDeniedException',
})

export type AccessDeniedException = typeof AccessDeniedExceptionSchema.infer

export const TimestampSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
).configure({ ref: 'Timestamp' })

export type Timestamp = typeof TimestampSchema.infer

export const TimeRangeSchema = type({
  'FromInclusive?': type(TimestampSchema).and(
    type('unknown').describe('The start time, in Unix time in seconds. '),
  ),
  'ToExclusive?': type(TimestampSchema).and(
    type('unknown').describe('The end time, in Unix time in seconds. '),
  ),
})
  .describe('The time range. ')
  .configure({ ref: 'TimeRange' })

export type TimeRange = typeof TimeRangeSchema.infer

export const AttackVolumeStatisticsSchema = type({
  Max: type(DoubleSchema).and(
    type('unknown').describe('The maximum attack volume observed for the given unit.'),
  ),
})
  .describe('Statistics objects for the various data types in <a>AttackVolume</a>. ')
  .configure({ ref: 'AttackVolumeStatistics' })

export type AttackVolumeStatistics = typeof AttackVolumeStatisticsSchema.infer

export const AttackVolumeSchema = type({
  'BitsPerSecond?': type(AttackVolumeStatisticsSchema).and(
    type('unknown').describe(
      'A statistics object that uses bits per second as the unit. This is included for network level attacks. ',
    ),
  ),
  'PacketsPerSecond?': type(AttackVolumeStatisticsSchema).and(
    type('unknown').describe(
      'A statistics object that uses packets per second as the unit. This is included for network level attacks. ',
    ),
  ),
  'RequestsPerSecond?': type(AttackVolumeStatisticsSchema).and(
    type('unknown').describe(
      'A statistics object that uses requests per second as the unit. This is included for application level attacks, and is only available for accounts that are subscribed to Shield Advanced.',
    ),
  ),
})
  .describe(
    'Information about the volume of attacks during the time period, included in an <a>AttackStatisticsDataItem</a>. If the accompanying <code>AttackCount</code> in the statistics object is zero, this setting might be empty.',
  )
  .configure({ ref: 'AttackVolume' })

export type AttackVolume = typeof AttackVolumeSchema.infer

export const AttackStatisticsDataItemSchema = type({
  'AttackVolume?': type(AttackVolumeSchema).and(
    type('unknown').describe(
      'Information about the volume of attacks during the time period. If the accompanying <code>AttackCount</code> is zero, this setting might be empty.',
    ),
  ),
  AttackCount: type(LongSchema).and(
    type('unknown').describe(
      'The number of attacks detected during the time period. This is always present, but might be zero. ',
    ),
  ),
})
  .describe(
    'A single attack statistics data record. This is returned by <a>DescribeAttackStatistics</a> along with a time range indicating the time period that the attack statistics apply to. ',
  )
  .configure({ ref: 'AttackStatisticsDataItem' })

export type AttackStatisticsDataItem = typeof AttackStatisticsDataItemSchema.infer

export const AttackStatisticsDataListSchema = type(AttackStatisticsDataItemSchema)
  .array()
  .configure({ ref: 'AttackStatisticsDataList' })

export type AttackStatisticsDataList = typeof AttackStatisticsDataListSchema.infer

export const DescribeAttackStatisticsResponseSchema = type({
  TimeRange: type(TimeRangeSchema).and(type('unknown').describe('The time range of the attack.')),
  DataItems: type(AttackStatisticsDataListSchema).and(
    type('unknown').describe(
      'The data that describes the attacks detected during the time period.',
    ),
  ),
}).configure({ ref: 'DescribeAttackStatisticsResponse' })

export type DescribeAttackStatisticsResponse = typeof DescribeAttackStatisticsResponseSchema.infer

export const DescribeAttackStatisticsRequestSchema = type({}).configure({
  ref: 'DescribeAttackStatisticsRequest',
})

export type DescribeAttackStatisticsRequest = typeof DescribeAttackStatisticsRequestSchema.infer

export const LogBucketListSchema = type(type(LogBucketSchema).array())
  .and(type('0 <= unknown[] <= 10'))
  .configure({ ref: 'LogBucketList' })

export type LogBucketList = typeof LogBucketListSchema.infer

export const DescribeDRTAccessResponseSchema = type({
  'RoleArn?': type(RoleArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the role the SRT used to access your Amazon Web Services account.',
    ),
  ),
  'LogBucketList?': type(LogBucketListSchema).and(
    type('unknown').describe('The list of Amazon S3 buckets accessed by the SRT.'),
  ),
}).configure({ ref: 'DescribeDRTAccessResponse' })

export type DescribeDRTAccessResponse = typeof DescribeDRTAccessResponseSchema.infer

export const DescribeDRTAccessRequestSchema = type({}).configure({
  ref: 'DescribeDRTAccessRequest',
})

export type DescribeDRTAccessRequest = typeof DescribeDRTAccessRequestSchema.infer

export const DescribeEmergencyContactSettingsResponseSchema = type({
  'EmergencyContactList?': type(EmergencyContactListSchema).and(
    type('unknown').describe(
      'A list of email addresses and phone numbers that the Shield Response Team (SRT) can use to contact you if you have proactive engagement enabled, for escalations to the SRT and to initiate proactive customer support.',
    ),
  ),
}).configure({ ref: 'DescribeEmergencyContactSettingsResponse' })

export type DescribeEmergencyContactSettingsResponse =
  typeof DescribeEmergencyContactSettingsResponseSchema.infer

export const DescribeEmergencyContactSettingsRequestSchema = type({}).configure({
  ref: 'DescribeEmergencyContactSettingsRequest',
})

export type DescribeEmergencyContactSettingsRequest =
  typeof DescribeEmergencyContactSettingsRequestSchema.infer

export const HealthCheckIdSchema = type('string').configure({ ref: 'HealthCheckId' })

export type HealthCheckId = typeof HealthCheckIdSchema.infer

export const HealthCheckIdsSchema = type(HealthCheckIdSchema)
  .array()
  .configure({ ref: 'HealthCheckIds' })

export type HealthCheckIds = typeof HealthCheckIdsSchema.infer

export const ApplicationLayerAutomaticResponseStatusSchema = type(
  "'ENABLED' | 'DISABLED'",
).configure({ ref: 'ApplicationLayerAutomaticResponseStatus' })

export type ApplicationLayerAutomaticResponseStatus =
  typeof ApplicationLayerAutomaticResponseStatusSchema.infer

export const BlockActionSchema = type({})
  .describe(
    '<p>Specifies that Shield Advanced should configure its WAF rules with the WAF <code>Block</code> action. </p> <p>This is only used in the context of the <code>ResponseAction</code> setting. </p> <p>JSON specification: <code>"Block": {}</code> </p>',
  )
  .configure({ ref: 'BlockAction' })

export type BlockAction = typeof BlockActionSchema.infer

export const CountActionSchema = type({})
  .describe(
    '<p>Specifies that Shield Advanced should configure its WAF rules with the WAF <code>Count</code> action. </p> <p>This is only used in the context of the <code>ResponseAction</code> setting. </p> <p>JSON specification: <code>"Count": {}</code> </p>',
  )
  .configure({ ref: 'CountAction' })

export type CountAction = typeof CountActionSchema.infer

export const ResponseActionSchema = type({
  'Block?': type(BlockActionSchema).and(
    type('unknown').describe(
      '<p>Specifies that Shield Advanced should configure its WAF rules with the WAF <code>Block</code> action. </p> <p>You must specify exactly one action, either <code>Block</code> or <code>Count</code>.</p>',
    ),
  ),
  'Count?': type(CountActionSchema).and(
    type('unknown').describe(
      '<p>Specifies that Shield Advanced should configure its WAF rules with the WAF <code>Count</code> action. </p> <p>You must specify exactly one action, either <code>Block</code> or <code>Count</code>.</p>',
    ),
  ),
})
  .describe(
    'Specifies the action setting that Shield Advanced should use in the WAF rules that it creates on behalf of the protected resource in response to DDoS attacks. You specify this as part of the configuration for the automatic application layer DDoS mitigation feature, when you enable or update automatic mitigation. Shield Advanced creates the WAF rules in a Shield Advanced-managed rule group, inside the web ACL that you have associated with the resource. ',
  )
  .configure({ ref: 'ResponseAction' })

export type ResponseAction = typeof ResponseActionSchema.infer

export const ApplicationLayerAutomaticResponseConfigurationSchema = type({
  Status: type(ApplicationLayerAutomaticResponseStatusSchema).and(
    type('unknown').describe(
      'Indicates whether automatic application layer DDoS mitigation is enabled for the protection. ',
    ),
  ),
  Action: type(ResponseActionSchema).and(
    type('unknown').describe(
      'Specifies the action setting that Shield Advanced should use in the WAF rules that it creates on behalf of the protected resource in response to DDoS attacks. You specify this as part of the configuration for the automatic application layer DDoS mitigation feature, when you enable or update automatic mitigation. Shield Advanced creates the WAF rules in a Shield Advanced-managed rule group, inside the web ACL that you have associated with the resource. ',
    ),
  ),
})
  .describe(
    'The automatic application layer DDoS mitigation settings for a <a>Protection</a>. This configuration determines whether Shield Advanced automatically manages rules in the web ACL in order to respond to application layer events that Shield Advanced determines to be DDoS attacks. ',
  )
  .configure({ ref: 'ApplicationLayerAutomaticResponseConfiguration' })

export type ApplicationLayerAutomaticResponseConfiguration =
  typeof ApplicationLayerAutomaticResponseConfigurationSchema.infer

export const ProtectionSchema = type({
  'Id?': type(ProtectionIdSchema).and(
    type('unknown').describe('The unique identifier (ID) of the protection.'),
  ),
  'Name?': type(ProtectionNameSchema).and(
    type('unknown').describe(
      'The name of the protection. For example, <code>My CloudFront distributions</code>.',
    ),
  ),
  'ResourceArn?': type(ResourceArnSchema).and(
    type('unknown').describe(
      'The ARN (Amazon Resource Name) of the Amazon Web Services resource that is protected.',
    ),
  ),
  'HealthCheckIds?': type(HealthCheckIdsSchema).and(
    type('unknown').describe(
      "The unique identifier (ID) for the Route 53 health check that's associated with the protection. ",
    ),
  ),
  'ProtectionArn?': type(ResourceArnSchema).and(
    type('unknown').describe('The ARN (Amazon Resource Name) of the protection.'),
  ),
  'ApplicationLayerAutomaticResponseConfiguration?': type(
    ApplicationLayerAutomaticResponseConfigurationSchema,
  ).and(
    type('unknown').describe(
      'The automatic application layer DDoS mitigation settings for the protection. This configuration determines whether Shield Advanced automatically manages rules in the web ACL in order to respond to application layer events that Shield Advanced determines to be DDoS attacks. ',
    ),
  ),
})
  .describe('An object that represents a resource that is under DDoS protection.')
  .configure({ ref: 'Protection' })

export type Protection = typeof ProtectionSchema.infer

export const DescribeProtectionResponseSchema = type({
  'Protection?': type(ProtectionSchema).and(
    type('unknown').describe('The <a>Protection</a> that you requested. '),
  ),
}).configure({ ref: 'DescribeProtectionResponse' })

export type DescribeProtectionResponse = typeof DescribeProtectionResponseSchema.infer

export const DescribeProtectionRequestSchema = type({
  'ProtectionId?': type(ProtectionIdSchema).and(
    type('unknown').describe(
      'The unique identifier (ID) for the <a>Protection</a> object to describe. You must provide either the <code>ResourceArn</code> of the protected resource or the <code>ProtectionID</code> of the protection, but not both.',
    ),
  ),
  'ResourceArn?': type(ResourceArnSchema).and(
    type('unknown').describe(
      'The ARN (Amazon Resource Name) of the protected Amazon Web Services resource. You must provide either the <code>ResourceArn</code> of the protected resource or the <code>ProtectionID</code> of the protection, but not both.',
    ),
  ),
}).configure({ ref: 'DescribeProtectionRequest' })

export type DescribeProtectionRequest = typeof DescribeProtectionRequestSchema.infer

export const ProtectionGroupSchema = type({
  ProtectionGroupId: type(ProtectionGroupIdSchema).and(
    type('unknown').describe(
      'The name of the protection group. You use this to identify the protection group in lists and to manage the protection group, for example to update, delete, or describe it. ',
    ),
  ),
  Aggregation: type(ProtectionGroupAggregationSchema).and(
    type('unknown').describe(
      "<p>Defines how Shield combines resource data for the group in order to detect, mitigate, and report events.</p> <ul> <li> <p>Sum - Use the total traffic across the group. This is a good choice for most cases. Examples include Elastic IP addresses for EC2 instances that scale manually or automatically.</p> </li> <li> <p>Mean - Use the average of the traffic across the group. This is a good choice for resources that share traffic uniformly. Examples include accelerators and load balancers.</p> </li> <li> <p>Max - Use the highest traffic from each resource. This is useful for resources that don't share traffic and for resources that share that traffic in a non-uniform way. Examples include Amazon CloudFront distributions and origin resources for CloudFront distributions.</p> </li> </ul>",
    ),
  ),
  Pattern: type(ProtectionGroupPatternSchema).and(
    type('unknown').describe(
      'The criteria to use to choose the protected resources for inclusion in the group. You can include all resources that have protections, provide a list of resource ARNs (Amazon Resource Names), or include all resources of a specified resource type.',
    ),
  ),
  'ResourceType?': type(ProtectedResourceTypeSchema).and(
    type('unknown').describe(
      'The resource type to include in the protection group. All protected resources of this type are included in the protection group. You must set this when you set <code>Pattern</code> to <code>BY_RESOURCE_TYPE</code> and you must not set it for any other <code>Pattern</code> setting. ',
    ),
  ),
  Members: type(ProtectionGroupMembersSchema).and(
    type('unknown').describe(
      'The ARNs (Amazon Resource Names) of the resources to include in the protection group. You must set this when you set <code>Pattern</code> to <code>ARBITRARY</code> and you must not set it for any other <code>Pattern</code> setting. ',
    ),
  ),
  'ProtectionGroupArn?': type(ResourceArnSchema).and(
    type('unknown').describe('The ARN (Amazon Resource Name) of the protection group.'),
  ),
})
  .describe(
    'A grouping of protected resources that you and Shield Advanced can monitor as a collective. This resource grouping improves the accuracy of detection and reduces false positives. ',
  )
  .configure({ ref: 'ProtectionGroup' })

export type ProtectionGroup = typeof ProtectionGroupSchema.infer

export const DescribeProtectionGroupResponseSchema = type({
  ProtectionGroup: type(ProtectionGroupSchema).and(
    type('unknown').describe(
      'A grouping of protected resources that you and Shield Advanced can monitor as a collective. This resource grouping improves the accuracy of detection and reduces false positives. ',
    ),
  ),
}).configure({ ref: 'DescribeProtectionGroupResponse' })

export type DescribeProtectionGroupResponse = typeof DescribeProtectionGroupResponseSchema.infer

export const DescribeProtectionGroupRequestSchema = type({
  ProtectionGroupId: type(ProtectionGroupIdSchema).and(
    type('unknown').describe(
      'The name of the protection group. You use this to identify the protection group in lists and to manage the protection group, for example to update, delete, or describe it. ',
    ),
  ),
}).configure({ ref: 'DescribeProtectionGroupRequest' })

export type DescribeProtectionGroupRequest = typeof DescribeProtectionGroupRequestSchema.infer

export const DurationInSecondsSchema = type('number.integer >= 0').configure({
  ref: 'DurationInSeconds',
})

export type DurationInSeconds = typeof DurationInSecondsSchema.infer

export const AutoRenewSchema = type("'ENABLED' | 'DISABLED'").configure({ ref: 'AutoRenew' })

export type AutoRenew = typeof AutoRenewSchema.infer

export const LimitSchema = type({
  'Type?': type(StringSchema).and(type('unknown').describe('The type of protection.')),
  'Max?': type(LongSchema).and(
    type('unknown').describe(
      'The maximum number of protections that can be created for the specified <code>Type</code>.',
    ),
  ),
})
  .describe('Specifies how many protections of a given type you can create.')
  .configure({ ref: 'Limit' })

export type Limit = typeof LimitSchema.infer

export const LimitsSchema = type(LimitSchema).array().configure({ ref: 'Limits' })

export type Limits = typeof LimitsSchema.infer

export const ProactiveEngagementStatusSchema = type("'ENABLED' | 'DISABLED' | 'PENDING'").configure(
  { ref: 'ProactiveEngagementStatus' },
)

export type ProactiveEngagementStatus = typeof ProactiveEngagementStatusSchema.infer

export const ProtectionLimitsSchema = type({
  ProtectedResourceTypeLimits: type(LimitsSchema).and(
    type('unknown').describe(
      'The maximum number of resource types that you can specify in a protection.',
    ),
  ),
})
  .describe('Limits settings on protections for your subscription. ')
  .configure({ ref: 'ProtectionLimits' })

export type ProtectionLimits = typeof ProtectionLimitsSchema.infer

export const ProtectionGroupArbitraryPatternLimitsSchema = type({
  MaxMembers: type(LongSchema).and(
    type('unknown').describe(
      'The maximum number of resources you can specify for a single arbitrary pattern in a protection group.',
    ),
  ),
})
  .describe('Limits settings on protection groups with arbitrary pattern type. ')
  .configure({ ref: 'ProtectionGroupArbitraryPatternLimits' })

export type ProtectionGroupArbitraryPatternLimits =
  typeof ProtectionGroupArbitraryPatternLimitsSchema.infer

export const ProtectionGroupPatternTypeLimitsSchema = type({
  ArbitraryPatternLimits: type(ProtectionGroupArbitraryPatternLimitsSchema).and(
    type('unknown').describe('Limits settings on protection groups with arbitrary pattern type. '),
  ),
})
  .describe('Limits settings by pattern type in the protection groups for your subscription. ')
  .configure({ ref: 'ProtectionGroupPatternTypeLimits' })

export type ProtectionGroupPatternTypeLimits = typeof ProtectionGroupPatternTypeLimitsSchema.infer

export const ProtectionGroupLimitsSchema = type({
  MaxProtectionGroups: type(LongSchema).and(
    type('unknown').describe(
      'The maximum number of protection groups that you can have at one time. ',
    ),
  ),
  PatternTypeLimits: type(ProtectionGroupPatternTypeLimitsSchema).and(
    type('unknown').describe(
      'Limits settings by pattern type in the protection groups for your subscription. ',
    ),
  ),
})
  .describe('Limits settings on protection groups for your subscription. ')
  .configure({ ref: 'ProtectionGroupLimits' })

export type ProtectionGroupLimits = typeof ProtectionGroupLimitsSchema.infer

export const SubscriptionLimitsSchema = type({
  ProtectionLimits: type(ProtectionLimitsSchema).and(
    type('unknown').describe('Limits settings on protections for your subscription. '),
  ),
  ProtectionGroupLimits: type(ProtectionGroupLimitsSchema).and(
    type('unknown').describe('Limits settings on protection groups for your subscription. '),
  ),
})
  .describe('Limits settings for your subscription. ')
  .configure({ ref: 'SubscriptionLimits' })

export type SubscriptionLimits = typeof SubscriptionLimitsSchema.infer

export const SubscriptionSchema = type({
  'StartTime?': type(TimestampSchema).and(
    type('unknown').describe('The start time of the subscription, in Unix time in seconds. '),
  ),
  'EndTime?': type(TimestampSchema).and(
    type('unknown').describe('The date and time your subscription will end.'),
  ),
  'TimeCommitmentInSeconds?': type(DurationInSecondsSchema).and(
    type('unknown').describe(
      'The length, in seconds, of the Shield Advanced subscription for the account.',
    ),
  ),
  'AutoRenew?': type(AutoRenewSchema).and(
    type('unknown').describe(
      '<p>If <code>ENABLED</code>, the subscription will be automatically renewed at the end of the existing subscription period.</p> <p>When you initally create a subscription, <code>AutoRenew</code> is set to <code>ENABLED</code>. You can change this by submitting an <code>UpdateSubscription</code> request. If the <code>UpdateSubscription</code> request does not included a value for <code>AutoRenew</code>, the existing value for <code>AutoRenew</code> remains unchanged.</p>',
    ),
  ),
  'Limits?': type(LimitsSchema).and(
    type('unknown').describe('Specifies how many protections of a given type you can create.'),
  ),
  'ProactiveEngagementStatus?': type(ProactiveEngagementStatusSchema).and(
    type('unknown').describe(
      '<p>If <code>ENABLED</code>, the Shield Response Team (SRT) will use email and phone to notify contacts about escalations to the SRT and to initiate proactive customer support.</p> <p>If <code>PENDING</code>, you have requested proactive engagement and the request is pending. The status changes to <code>ENABLED</code> when your request is fully processed.</p> <p>If <code>DISABLED</code>, the SRT will not proactively notify contacts about escalations or to initiate proactive customer support. </p>',
    ),
  ),
  SubscriptionLimits: type(SubscriptionLimitsSchema).and(
    type('unknown').describe('Limits settings for your subscription. '),
  ),
  'SubscriptionArn?': type(ResourceArnSchema).and(
    type('unknown').describe('The ARN (Amazon Resource Name) of the subscription.'),
  ),
})
  .describe('Information about the Shield Advanced subscription for an account.')
  .configure({ ref: 'Subscription' })

export type Subscription = typeof SubscriptionSchema.infer

export const DescribeSubscriptionResponseSchema = type({
  'Subscription?': type(SubscriptionSchema).and(
    type('unknown').describe('The Shield Advanced subscription details for an account.'),
  ),
}).configure({ ref: 'DescribeSubscriptionResponse' })

export type DescribeSubscriptionResponse = typeof DescribeSubscriptionResponseSchema.infer

export const DescribeSubscriptionRequestSchema = type({}).configure({
  ref: 'DescribeSubscriptionRequest',
})

export type DescribeSubscriptionRequest = typeof DescribeSubscriptionRequestSchema.infer

export const DisableApplicationLayerAutomaticResponseResponseSchema = type({}).configure({
  ref: 'DisableApplicationLayerAutomaticResponseResponse',
})

export type DisableApplicationLayerAutomaticResponseResponse =
  typeof DisableApplicationLayerAutomaticResponseResponseSchema.infer

export const DisableApplicationLayerAutomaticResponseRequestSchema = type({
  ResourceArn: type(ResourceArnSchema).and(
    type('unknown').describe('The ARN (Amazon Resource Name) of the protected resource.'),
  ),
}).configure({ ref: 'DisableApplicationLayerAutomaticResponseRequest' })

export type DisableApplicationLayerAutomaticResponseRequest =
  typeof DisableApplicationLayerAutomaticResponseRequestSchema.infer

export const DisableProactiveEngagementResponseSchema = type({}).configure({
  ref: 'DisableProactiveEngagementResponse',
})

export type DisableProactiveEngagementResponse =
  typeof DisableProactiveEngagementResponseSchema.infer

export const DisableProactiveEngagementRequestSchema = type({}).configure({
  ref: 'DisableProactiveEngagementRequest',
})

export type DisableProactiveEngagementRequest = typeof DisableProactiveEngagementRequestSchema.infer

export const DisassociateDRTLogBucketResponseSchema = type({}).configure({
  ref: 'DisassociateDRTLogBucketResponse',
})

export type DisassociateDRTLogBucketResponse = typeof DisassociateDRTLogBucketResponseSchema.infer

export const DisassociateDRTLogBucketRequestSchema = type({
  LogBucket: type(LogBucketSchema).and(
    type('unknown').describe('The Amazon S3 bucket that contains the logs that you want to share.'),
  ),
}).configure({ ref: 'DisassociateDRTLogBucketRequest' })

export type DisassociateDRTLogBucketRequest = typeof DisassociateDRTLogBucketRequestSchema.infer

export const DisassociateDRTRoleResponseSchema = type({}).configure({
  ref: 'DisassociateDRTRoleResponse',
})

export type DisassociateDRTRoleResponse = typeof DisassociateDRTRoleResponseSchema.infer

export const DisassociateDRTRoleRequestSchema = type({}).configure({
  ref: 'DisassociateDRTRoleRequest',
})

export type DisassociateDRTRoleRequest = typeof DisassociateDRTRoleRequestSchema.infer

export const DisassociateHealthCheckResponseSchema = type({}).configure({
  ref: 'DisassociateHealthCheckResponse',
})

export type DisassociateHealthCheckResponse = typeof DisassociateHealthCheckResponseSchema.infer

export const DisassociateHealthCheckRequestSchema = type({
  ProtectionId: type(ProtectionIdSchema).and(
    type('unknown').describe(
      'The unique identifier (ID) for the <a>Protection</a> object to remove the health check association from. ',
    ),
  ),
  HealthCheckArn: type(HealthCheckArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the health check that is associated with the protection.',
    ),
  ),
}).configure({ ref: 'DisassociateHealthCheckRequest' })

export type DisassociateHealthCheckRequest = typeof DisassociateHealthCheckRequestSchema.infer

export const EnableApplicationLayerAutomaticResponseResponseSchema = type({}).configure({
  ref: 'EnableApplicationLayerAutomaticResponseResponse',
})

export type EnableApplicationLayerAutomaticResponseResponse =
  typeof EnableApplicationLayerAutomaticResponseResponseSchema.infer

export const EnableApplicationLayerAutomaticResponseRequestSchema = type({
  ResourceArn: type(ResourceArnSchema).and(
    type('unknown').describe('The ARN (Amazon Resource Name) of the protected resource.'),
  ),
  Action: type(ResponseActionSchema).and(
    type('unknown').describe(
      'Specifies the action setting that Shield Advanced should use in the WAF rules that it creates on behalf of the protected resource in response to DDoS attacks. You specify this as part of the configuration for the automatic application layer DDoS mitigation feature, when you enable or update automatic mitigation. Shield Advanced creates the WAF rules in a Shield Advanced-managed rule group, inside the web ACL that you have associated with the resource. ',
    ),
  ),
}).configure({ ref: 'EnableApplicationLayerAutomaticResponseRequest' })

export type EnableApplicationLayerAutomaticResponseRequest =
  typeof EnableApplicationLayerAutomaticResponseRequestSchema.infer

export const EnableProactiveEngagementResponseSchema = type({}).configure({
  ref: 'EnableProactiveEngagementResponse',
})

export type EnableProactiveEngagementResponse = typeof EnableProactiveEngagementResponseSchema.infer

export const EnableProactiveEngagementRequestSchema = type({}).configure({
  ref: 'EnableProactiveEngagementRequest',
})

export type EnableProactiveEngagementRequest = typeof EnableProactiveEngagementRequestSchema.infer

export const SubscriptionStateSchema = type("'ACTIVE' | 'INACTIVE'").configure({
  ref: 'SubscriptionState',
})

export type SubscriptionState = typeof SubscriptionStateSchema.infer

export const GetSubscriptionStateResponseSchema = type({
  SubscriptionState: type(SubscriptionStateSchema).and(
    type('unknown').describe('The status of the subscription.'),
  ),
}).configure({ ref: 'GetSubscriptionStateResponse' })

export type GetSubscriptionStateResponse = typeof GetSubscriptionStateResponseSchema.infer

export const GetSubscriptionStateRequestSchema = type({}).configure({
  ref: 'GetSubscriptionStateRequest',
})

export type GetSubscriptionStateRequest = typeof GetSubscriptionStateRequestSchema.infer

export const AttackVectorDescriptionSchema = type({
  VectorType: type(StringSchema).and(
    type('unknown').describe(
      '<p>The attack type. Valid values:</p> <ul> <li> <p>UDP_TRAFFIC</p> </li> <li> <p>UDP_FRAGMENT</p> </li> <li> <p>GENERIC_UDP_REFLECTION</p> </li> <li> <p>DNS_REFLECTION</p> </li> <li> <p>NTP_REFLECTION</p> </li> <li> <p>CHARGEN_REFLECTION</p> </li> <li> <p>SSDP_REFLECTION</p> </li> <li> <p>PORT_MAPPER</p> </li> <li> <p>RIP_REFLECTION</p> </li> <li> <p>SNMP_REFLECTION</p> </li> <li> <p>MSSQL_REFLECTION</p> </li> <li> <p>NET_BIOS_REFLECTION</p> </li> <li> <p>SYN_FLOOD</p> </li> <li> <p>ACK_FLOOD</p> </li> <li> <p>REQUEST_FLOOD</p> </li> <li> <p>HTTP_REFLECTION</p> </li> <li> <p>UDS_REFLECTION</p> </li> <li> <p>MEMCACHED_REFLECTION</p> </li> </ul>',
    ),
  ),
})
  .describe('Describes the attack.')
  .configure({ ref: 'AttackVectorDescription' })

export type AttackVectorDescription = typeof AttackVectorDescriptionSchema.infer

export const AttackVectorDescriptionListSchema = type(AttackVectorDescriptionSchema)
  .array()
  .configure({ ref: 'AttackVectorDescriptionList' })

export type AttackVectorDescriptionList = typeof AttackVectorDescriptionListSchema.infer

export const AttackSummarySchema = type({
  'AttackId?': type(StringSchema).and(
    type('unknown').describe('The unique identifier (ID) of the attack.'),
  ),
  'ResourceArn?': type(StringSchema).and(
    type('unknown').describe('The ARN (Amazon Resource Name) of the resource that was attacked.'),
  ),
  'StartTime?': type(AttackTimestampSchema).and(
    type('unknown').describe('The start time of the attack, in Unix time in seconds. '),
  ),
  'EndTime?': type(AttackTimestampSchema).and(
    type('unknown').describe('The end time of the attack, in Unix time in seconds. '),
  ),
  'AttackVectors?': type(AttackVectorDescriptionListSchema).and(
    type('unknown').describe('The list of attacks for a specified time period.'),
  ),
})
  .describe('Summarizes all DDoS attacks for a specified time period.')
  .configure({ ref: 'AttackSummary' })

export type AttackSummary = typeof AttackSummarySchema.infer

export const AttackSummariesSchema = type(AttackSummarySchema)
  .array()
  .configure({ ref: 'AttackSummaries' })

export type AttackSummaries = typeof AttackSummariesSchema.infer

export const TokenSchema = type('string')
  .and(/^.*$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'))
  .configure({ ref: 'Token' })

export type Token = typeof TokenSchema.infer

export const ListAttacksResponseSchema = type({
  'AttackSummaries?': type(AttackSummariesSchema).and(
    type('unknown').describe('The attack information for the specified time range.'),
  ),
  'NextToken?': type(TokenSchema).and(
    type('unknown').describe(
      '<p>When you request a list of objects from Shield Advanced, if the response does not include all of the remaining available objects, Shield Advanced includes a <code>NextToken</code> value in the response. You can retrieve the next batch of objects by requesting the list again and providing the token that was returned by the prior call in your request. </p> <p>You can indicate the maximum number of objects that you want Shield Advanced to return for a single call with the <code>MaxResults</code> setting. Shield Advanced will not return more than <code>MaxResults</code> objects, but may return fewer, even if more objects are still available.</p> <p>Whenever more objects remain that Shield Advanced has not yet returned to you, the response will include a <code>NextToken</code> value.</p>',
    ),
  ),
}).configure({ ref: 'ListAttacksResponse' })

export type ListAttacksResponse = typeof ListAttacksResponseSchema.infer

export const ResourceArnFilterListSchema = type(ResourceArnSchema)
  .array()
  .configure({ ref: 'ResourceArnFilterList' })

export type ResourceArnFilterList = typeof ResourceArnFilterListSchema.infer

export const MaxResultsSchema = type('number.integer >= 0 & number.integer <= 10000').configure({
  ref: 'MaxResults',
})

export type MaxResults = typeof MaxResultsSchema.infer

export const ListAttacksRequestSchema = type({
  'ResourceArns?': type(ResourceArnFilterListSchema).and(
    type('unknown').describe(
      'The ARNs (Amazon Resource Names) of the resources that were attacked. If you leave this blank, all applicable resources for this account will be included.',
    ),
  ),
  'StartTime?': type(TimeRangeSchema).and(
    type('unknown').describe(
      'The start of the time period for the attacks. This is a <code>timestamp</code> type. The request syntax listing for this call indicates a <code>number</code> type, but you can provide the time in any valid <a href="https://docs.aws.amazon.com/cli/latest/userguide/cli-usage-parameters-types.html#parameter-type-timestamp">timestamp format</a> setting. ',
    ),
  ),
  'EndTime?': type(TimeRangeSchema).and(
    type('unknown').describe(
      'The end of the time period for the attacks. This is a <code>timestamp</code> type. The request syntax listing for this call indicates a <code>number</code> type, but you can provide the time in any valid <a href="https://docs.aws.amazon.com/cli/latest/userguide/cli-usage-parameters-types.html#parameter-type-timestamp">timestamp format</a> setting. ',
    ),
  ),
  'NextToken?': type(TokenSchema).and(
    type('unknown').describe(
      '<p>When you request a list of objects from Shield Advanced, if the response does not include all of the remaining available objects, Shield Advanced includes a <code>NextToken</code> value in the response. You can retrieve the next batch of objects by requesting the list again and providing the token that was returned by the prior call in your request. </p> <p>You can indicate the maximum number of objects that you want Shield Advanced to return for a single call with the <code>MaxResults</code> setting. Shield Advanced will not return more than <code>MaxResults</code> objects, but may return fewer, even if more objects are still available.</p> <p>Whenever more objects remain that Shield Advanced has not yet returned to you, the response will include a <code>NextToken</code> value.</p> <p>On your first call to a list operation, leave this setting empty.</p>',
    ),
  ),
  'MaxResults?': type(MaxResultsSchema).and(
    type('unknown').describe(
      '<p>The greatest number of objects that you want Shield Advanced to return to the list request. Shield Advanced might return fewer objects than you indicate in this setting, even if more objects are available. If there are more objects remaining, Shield Advanced will always also return a <code>NextToken</code> value in the response.</p> <p>The default setting is 20.</p>',
    ),
  ),
}).configure({ ref: 'ListAttacksRequest' })

export type ListAttacksRequest = typeof ListAttacksRequestSchema.infer

export const ProtectionGroupsSchema = type(ProtectionGroupSchema)
  .array()
  .configure({ ref: 'ProtectionGroups' })

export type ProtectionGroups = typeof ProtectionGroupsSchema.infer

export const ListProtectionGroupsResponseSchema = type({
  ProtectionGroups: type(ProtectionGroupsSchema).and(type('unknown').describe('<p/>')),
  'NextToken?': type(TokenSchema).and(
    type('unknown').describe(
      '<p>When you request a list of objects from Shield Advanced, if the response does not include all of the remaining available objects, Shield Advanced includes a <code>NextToken</code> value in the response. You can retrieve the next batch of objects by requesting the list again and providing the token that was returned by the prior call in your request. </p> <p>You can indicate the maximum number of objects that you want Shield Advanced to return for a single call with the <code>MaxResults</code> setting. Shield Advanced will not return more than <code>MaxResults</code> objects, but may return fewer, even if more objects are still available.</p> <p>Whenever more objects remain that Shield Advanced has not yet returned to you, the response will include a <code>NextToken</code> value.</p>',
    ),
  ),
}).configure({ ref: 'ListProtectionGroupsResponse' })

export type ListProtectionGroupsResponse = typeof ListProtectionGroupsResponseSchema.infer

export const ProtectionGroupIdFiltersSchema = type(type(ProtectionGroupIdSchema).array())
  .and(type('unknown[] == 1'))
  .configure({ ref: 'ProtectionGroupIdFilters' })

export type ProtectionGroupIdFilters = typeof ProtectionGroupIdFiltersSchema.infer

export const ProtectionGroupPatternFiltersSchema = type(type(ProtectionGroupPatternSchema).array())
  .and(type('unknown[] == 1'))
  .configure({ ref: 'ProtectionGroupPatternFilters' })

export type ProtectionGroupPatternFilters = typeof ProtectionGroupPatternFiltersSchema.infer

export const ProtectedResourceTypeFiltersSchema = type(type(ProtectedResourceTypeSchema).array())
  .and(type('unknown[] == 1'))
  .configure({ ref: 'ProtectedResourceTypeFilters' })

export type ProtectedResourceTypeFilters = typeof ProtectedResourceTypeFiltersSchema.infer

export const ProtectionGroupAggregationFiltersSchema = type(
  type(ProtectionGroupAggregationSchema).array(),
)
  .and(type('unknown[] == 1'))
  .configure({ ref: 'ProtectionGroupAggregationFilters' })

export type ProtectionGroupAggregationFilters = typeof ProtectionGroupAggregationFiltersSchema.infer

export const InclusionProtectionGroupFiltersSchema = type({
  'ProtectionGroupIds?': type(ProtectionGroupIdFiltersSchema).and(
    type('unknown').describe('The ID of the protection group that you want to retrieve. '),
  ),
  'Patterns?': type(ProtectionGroupPatternFiltersSchema).and(
    type('unknown').describe(
      'The pattern specification of the protection groups that you want to retrieve. ',
    ),
  ),
  'ResourceTypes?': type(ProtectedResourceTypeFiltersSchema).and(
    type('unknown').describe(
      "The resource type configuration of the protection groups that you want to retrieve. In the protection group configuration, you specify the resource type when you set the group's <code>Pattern</code> to <code>BY_RESOURCE_TYPE</code>. ",
    ),
  ),
  'Aggregations?': type(ProtectionGroupAggregationFiltersSchema).and(
    type('unknown').describe(
      'The aggregation setting of the protection groups that you want to retrieve. ',
    ),
  ),
})
  .describe(
    'Narrows the set of protection groups that the call retrieves. You can retrieve a single protection group by its name and you can retrieve all protection groups that are configured with a specific pattern, aggregation, or resource type. You can provide up to one criteria per filter type. Shield Advanced returns the protection groups that exactly match all of the search criteria that you provide.',
  )
  .configure({ ref: 'InclusionProtectionGroupFilters' })

export type InclusionProtectionGroupFilters = typeof InclusionProtectionGroupFiltersSchema.infer

export const ListProtectionGroupsRequestSchema = type({
  'NextToken?': type(TokenSchema).and(
    type('unknown').describe(
      '<p>When you request a list of objects from Shield Advanced, if the response does not include all of the remaining available objects, Shield Advanced includes a <code>NextToken</code> value in the response. You can retrieve the next batch of objects by requesting the list again and providing the token that was returned by the prior call in your request. </p> <p>You can indicate the maximum number of objects that you want Shield Advanced to return for a single call with the <code>MaxResults</code> setting. Shield Advanced will not return more than <code>MaxResults</code> objects, but may return fewer, even if more objects are still available.</p> <p>Whenever more objects remain that Shield Advanced has not yet returned to you, the response will include a <code>NextToken</code> value.</p> <p>On your first call to a list operation, leave this setting empty.</p>',
    ),
  ),
  'MaxResults?': type(MaxResultsSchema).and(
    type('unknown').describe(
      '<p>The greatest number of objects that you want Shield Advanced to return to the list request. Shield Advanced might return fewer objects than you indicate in this setting, even if more objects are available. If there are more objects remaining, Shield Advanced will always also return a <code>NextToken</code> value in the response.</p> <p>The default setting is 20.</p>',
    ),
  ),
  'InclusionFilters?': type(InclusionProtectionGroupFiltersSchema).and(
    type('unknown').describe(
      'Narrows the set of protection groups that the call retrieves. You can retrieve a single protection group by its name and you can retrieve all protection groups that are configured with specific pattern or aggregation settings. You can provide up to one criteria per filter type. Shield Advanced returns the protection groups that exactly match all of the search criteria that you provide.',
    ),
  ),
}).configure({ ref: 'ListProtectionGroupsRequest' })

export type ListProtectionGroupsRequest = typeof ListProtectionGroupsRequestSchema.infer

export const InvalidPaginationTokenExceptionSchema = type('unknown').configure({
  ref: 'InvalidPaginationTokenException',
})

export type InvalidPaginationTokenException = typeof InvalidPaginationTokenExceptionSchema.infer

export const ProtectionsSchema = type(ProtectionSchema).array().configure({ ref: 'Protections' })

export type Protections = typeof ProtectionsSchema.infer

export const ListProtectionsResponseSchema = type({
  'Protections?': type(ProtectionsSchema).and(
    type('unknown').describe('The array of enabled <a>Protection</a> objects.'),
  ),
  'NextToken?': type(TokenSchema).and(
    type('unknown').describe(
      '<p>When you request a list of objects from Shield Advanced, if the response does not include all of the remaining available objects, Shield Advanced includes a <code>NextToken</code> value in the response. You can retrieve the next batch of objects by requesting the list again and providing the token that was returned by the prior call in your request. </p> <p>You can indicate the maximum number of objects that you want Shield Advanced to return for a single call with the <code>MaxResults</code> setting. Shield Advanced will not return more than <code>MaxResults</code> objects, but may return fewer, even if more objects are still available.</p> <p>Whenever more objects remain that Shield Advanced has not yet returned to you, the response will include a <code>NextToken</code> value.</p>',
    ),
  ),
}).configure({ ref: 'ListProtectionsResponse' })

export type ListProtectionsResponse = typeof ListProtectionsResponseSchema.infer

export const ResourceArnFiltersSchema = type(type(ResourceArnSchema).array())
  .and(type('unknown[] == 1'))
  .configure({ ref: 'ResourceArnFilters' })

export type ResourceArnFilters = typeof ResourceArnFiltersSchema.infer

export const ProtectionNameFiltersSchema = type(type(ProtectionNameSchema).array())
  .and(type('unknown[] == 1'))
  .configure({ ref: 'ProtectionNameFilters' })

export type ProtectionNameFilters = typeof ProtectionNameFiltersSchema.infer

export const InclusionProtectionFiltersSchema = type({
  'ResourceArns?': type(ResourceArnFiltersSchema).and(
    type('unknown').describe(
      'The ARN (Amazon Resource Name) of the resource whose protection you want to retrieve. ',
    ),
  ),
  'ProtectionNames?': type(ProtectionNameFiltersSchema).and(
    type('unknown').describe('The name of the protection that you want to retrieve. '),
  ),
  'ResourceTypes?': type(ProtectedResourceTypeFiltersSchema).and(
    type('unknown').describe(
      'The type of protected resource whose protections you want to retrieve. ',
    ),
  ),
})
  .describe(
    'Narrows the set of protections that the call retrieves. You can retrieve a single protection by providing its name or the ARN (Amazon Resource Name) of its protected resource. You can also retrieve all protections for a specific resource type. You can provide up to one criteria per filter type. Shield Advanced returns protections that exactly match all of the filter criteria that you provide.',
  )
  .configure({ ref: 'InclusionProtectionFilters' })

export type InclusionProtectionFilters = typeof InclusionProtectionFiltersSchema.infer

export const ListProtectionsRequestSchema = type({
  'NextToken?': type(TokenSchema).and(
    type('unknown').describe(
      '<p>When you request a list of objects from Shield Advanced, if the response does not include all of the remaining available objects, Shield Advanced includes a <code>NextToken</code> value in the response. You can retrieve the next batch of objects by requesting the list again and providing the token that was returned by the prior call in your request. </p> <p>You can indicate the maximum number of objects that you want Shield Advanced to return for a single call with the <code>MaxResults</code> setting. Shield Advanced will not return more than <code>MaxResults</code> objects, but may return fewer, even if more objects are still available.</p> <p>Whenever more objects remain that Shield Advanced has not yet returned to you, the response will include a <code>NextToken</code> value.</p> <p>On your first call to a list operation, leave this setting empty.</p>',
    ),
  ),
  'MaxResults?': type(MaxResultsSchema).and(
    type('unknown').describe(
      '<p>The greatest number of objects that you want Shield Advanced to return to the list request. Shield Advanced might return fewer objects than you indicate in this setting, even if more objects are available. If there are more objects remaining, Shield Advanced will always also return a <code>NextToken</code> value in the response.</p> <p>The default setting is 20.</p>',
    ),
  ),
  'InclusionFilters?': type(InclusionProtectionFiltersSchema).and(
    type('unknown').describe(
      'Narrows the set of protections that the call retrieves. You can retrieve a single protection by providing its name or the ARN (Amazon Resource Name) of its protected resource. You can also retrieve all protections for a specific resource type. You can provide up to one criteria per filter type. Shield Advanced returns protections that exactly match all of the filter criteria that you provide.',
    ),
  ),
}).configure({ ref: 'ListProtectionsRequest' })

export type ListProtectionsRequest = typeof ListProtectionsRequestSchema.infer

export const ResourceArnListSchema = type(ResourceArnSchema)
  .array()
  .configure({ ref: 'ResourceArnList' })

export type ResourceArnList = typeof ResourceArnListSchema.infer

export const ListResourcesInProtectionGroupResponseSchema = type({
  ResourceArns: type(ResourceArnListSchema).and(
    type('unknown').describe(
      'The Amazon Resource Names (ARNs) of the resources that are included in the protection group.',
    ),
  ),
  'NextToken?': type(TokenSchema).and(
    type('unknown').describe(
      '<p>When you request a list of objects from Shield Advanced, if the response does not include all of the remaining available objects, Shield Advanced includes a <code>NextToken</code> value in the response. You can retrieve the next batch of objects by requesting the list again and providing the token that was returned by the prior call in your request. </p> <p>You can indicate the maximum number of objects that you want Shield Advanced to return for a single call with the <code>MaxResults</code> setting. Shield Advanced will not return more than <code>MaxResults</code> objects, but may return fewer, even if more objects are still available.</p> <p>Whenever more objects remain that Shield Advanced has not yet returned to you, the response will include a <code>NextToken</code> value.</p>',
    ),
  ),
}).configure({ ref: 'ListResourcesInProtectionGroupResponse' })

export type ListResourcesInProtectionGroupResponse =
  typeof ListResourcesInProtectionGroupResponseSchema.infer

export const ListResourcesInProtectionGroupRequestSchema = type({
  ProtectionGroupId: type(ProtectionGroupIdSchema).and(
    type('unknown').describe(
      'The name of the protection group. You use this to identify the protection group in lists and to manage the protection group, for example to update, delete, or describe it. ',
    ),
  ),
  'NextToken?': type(TokenSchema).and(
    type('unknown').describe(
      '<p>When you request a list of objects from Shield Advanced, if the response does not include all of the remaining available objects, Shield Advanced includes a <code>NextToken</code> value in the response. You can retrieve the next batch of objects by requesting the list again and providing the token that was returned by the prior call in your request. </p> <p>You can indicate the maximum number of objects that you want Shield Advanced to return for a single call with the <code>MaxResults</code> setting. Shield Advanced will not return more than <code>MaxResults</code> objects, but may return fewer, even if more objects are still available.</p> <p>Whenever more objects remain that Shield Advanced has not yet returned to you, the response will include a <code>NextToken</code> value.</p> <p>On your first call to a list operation, leave this setting empty.</p>',
    ),
  ),
  'MaxResults?': type(MaxResultsSchema).and(
    type('unknown').describe(
      '<p>The greatest number of objects that you want Shield Advanced to return to the list request. Shield Advanced might return fewer objects than you indicate in this setting, even if more objects are available. If there are more objects remaining, Shield Advanced will always also return a <code>NextToken</code> value in the response.</p> <p>The default setting is 20.</p>',
    ),
  ),
}).configure({ ref: 'ListResourcesInProtectionGroupRequest' })

export type ListResourcesInProtectionGroupRequest =
  typeof ListResourcesInProtectionGroupRequestSchema.infer

export const ListTagsForResourceResponseSchema = type({
  'Tags?': type(TagListSchema).and(
    type('unknown').describe(
      'A list of tag key and value pairs associated with the specified resource.',
    ),
  ),
}).configure({ ref: 'ListTagsForResourceResponse' })

export type ListTagsForResourceResponse = typeof ListTagsForResourceResponseSchema.infer

export const ListTagsForResourceRequestSchema = type({
  ResourceARN: type(ResourceArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the resource to get tags for.'),
  ),
}).configure({ ref: 'ListTagsForResourceRequest' })

export type ListTagsForResourceRequest = typeof ListTagsForResourceRequestSchema.infer

export const TagResourceResponseSchema = type({}).configure({ ref: 'TagResourceResponse' })

export type TagResourceResponse = typeof TagResourceResponseSchema.infer

export const TagResourceRequestSchema = type({
  ResourceARN: type(ResourceArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the resource that you want to add or update tags for.',
    ),
  ),
  Tags: type(TagListSchema).and(
    type('unknown').describe('The tags that you want to modify or add to the resource.'),
  ),
}).configure({ ref: 'TagResourceRequest' })

export type TagResourceRequest = typeof TagResourceRequestSchema.infer

export const UntagResourceResponseSchema = type({}).configure({ ref: 'UntagResourceResponse' })

export type UntagResourceResponse = typeof UntagResourceResponseSchema.infer

export const TagKeyListSchema = type(type(TagKeySchema).array())
  .and(type('0 <= unknown[] <= 200'))
  .configure({ ref: 'TagKeyList' })

export type TagKeyList = typeof TagKeyListSchema.infer

export const UntagResourceRequestSchema = type({
  ResourceARN: type(ResourceArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the resource that you want to remove tags from.',
    ),
  ),
  TagKeys: type(TagKeyListSchema).and(
    type('unknown').describe('The tag key for each tag that you want to remove from the resource.'),
  ),
}).configure({ ref: 'UntagResourceRequest' })

export type UntagResourceRequest = typeof UntagResourceRequestSchema.infer

export const UpdateApplicationLayerAutomaticResponseResponseSchema = type({}).configure({
  ref: 'UpdateApplicationLayerAutomaticResponseResponse',
})

export type UpdateApplicationLayerAutomaticResponseResponse =
  typeof UpdateApplicationLayerAutomaticResponseResponseSchema.infer

export const UpdateApplicationLayerAutomaticResponseRequestSchema = type({
  ResourceArn: type(ResourceArnSchema).and(
    type('unknown').describe('The ARN (Amazon Resource Name) of the resource.'),
  ),
  Action: type(ResponseActionSchema).and(
    type('unknown').describe(
      'Specifies the action setting that Shield Advanced should use in the WAF rules that it creates on behalf of the protected resource in response to DDoS attacks. You specify this as part of the configuration for the automatic application layer DDoS mitigation feature, when you enable or update automatic mitigation. Shield Advanced creates the WAF rules in a Shield Advanced-managed rule group, inside the web ACL that you have associated with the resource. ',
    ),
  ),
}).configure({ ref: 'UpdateApplicationLayerAutomaticResponseRequest' })

export type UpdateApplicationLayerAutomaticResponseRequest =
  typeof UpdateApplicationLayerAutomaticResponseRequestSchema.infer

export const UpdateEmergencyContactSettingsResponseSchema = type({}).configure({
  ref: 'UpdateEmergencyContactSettingsResponse',
})

export type UpdateEmergencyContactSettingsResponse =
  typeof UpdateEmergencyContactSettingsResponseSchema.infer

export const UpdateEmergencyContactSettingsRequestSchema = type({
  'EmergencyContactList?': type(EmergencyContactListSchema).and(
    type('unknown').describe(
      '<p>A list of email addresses and phone numbers that the Shield Response Team (SRT) can use to contact you if you have proactive engagement enabled, for escalations to the SRT and to initiate proactive customer support.</p> <p>If you have proactive engagement enabled, the contact list must include at least one phone number.</p>',
    ),
  ),
}).configure({ ref: 'UpdateEmergencyContactSettingsRequest' })

export type UpdateEmergencyContactSettingsRequest =
  typeof UpdateEmergencyContactSettingsRequestSchema.infer

export const UpdateProtectionGroupResponseSchema = type({}).configure({
  ref: 'UpdateProtectionGroupResponse',
})

export type UpdateProtectionGroupResponse = typeof UpdateProtectionGroupResponseSchema.infer

export const UpdateProtectionGroupRequestSchema = type({
  ProtectionGroupId: type(ProtectionGroupIdSchema).and(
    type('unknown').describe(
      'The name of the protection group. You use this to identify the protection group in lists and to manage the protection group, for example to update, delete, or describe it. ',
    ),
  ),
  Aggregation: type(ProtectionGroupAggregationSchema).and(
    type('unknown').describe(
      "<p>Defines how Shield combines resource data for the group in order to detect, mitigate, and report events.</p> <ul> <li> <p>Sum - Use the total traffic across the group. This is a good choice for most cases. Examples include Elastic IP addresses for EC2 instances that scale manually or automatically.</p> </li> <li> <p>Mean - Use the average of the traffic across the group. This is a good choice for resources that share traffic uniformly. Examples include accelerators and load balancers.</p> </li> <li> <p>Max - Use the highest traffic from each resource. This is useful for resources that don't share traffic and for resources that share that traffic in a non-uniform way. Examples include Amazon CloudFront distributions and origin resources for CloudFront distributions.</p> </li> </ul>",
    ),
  ),
  Pattern: type(ProtectionGroupPatternSchema).and(
    type('unknown').describe(
      'The criteria to use to choose the protected resources for inclusion in the group. You can include all resources that have protections, provide a list of resource Amazon Resource Names (ARNs), or include all resources of a specified resource type.',
    ),
  ),
  'ResourceType?': type(ProtectedResourceTypeSchema).and(
    type('unknown').describe(
      'The resource type to include in the protection group. All protected resources of this type are included in the protection group. You must set this when you set <code>Pattern</code> to <code>BY_RESOURCE_TYPE</code> and you must not set it for any other <code>Pattern</code> setting. ',
    ),
  ),
  'Members?': type(ProtectionGroupMembersSchema).and(
    type('unknown').describe(
      'The Amazon Resource Names (ARNs) of the resources to include in the protection group. You must set this when you set <code>Pattern</code> to <code>ARBITRARY</code> and you must not set it for any other <code>Pattern</code> setting. ',
    ),
  ),
}).configure({ ref: 'UpdateProtectionGroupRequest' })

export type UpdateProtectionGroupRequest = typeof UpdateProtectionGroupRequestSchema.infer

export const UpdateSubscriptionResponseSchema = type({}).configure({
  ref: 'UpdateSubscriptionResponse',
})

export type UpdateSubscriptionResponse = typeof UpdateSubscriptionResponseSchema.infer

export const UpdateSubscriptionRequestSchema = type({
  'AutoRenew?': type(AutoRenewSchema).and(
    type('unknown').describe(
      'When you initally create a subscription, <code>AutoRenew</code> is set to <code>ENABLED</code>. If <code>ENABLED</code>, the subscription will be automatically renewed at the end of the existing subscription period. You can change this by submitting an <code>UpdateSubscription</code> request. If the <code>UpdateSubscription</code> request does not included a value for <code>AutoRenew</code>, the existing value for <code>AutoRenew</code> remains unchanged.',
    ),
  ),
}).configure({ ref: 'UpdateSubscriptionRequest' })

export type UpdateSubscriptionRequest = typeof UpdateSubscriptionRequestSchema.infer

export const XAmzContentSha256ParamsSchema = resolver(type('string'))
export const XAmzDateParamsSchema = resolver(type('string'))
export const XAmzAlgorithmParamsSchema = resolver(type('string'))
export const XAmzCredentialParamsSchema = resolver(type('string'))
export const XAmzSecurityTokenParamsSchema = resolver(type('string'))
export const XAmzSignatureParamsSchema = resolver(type('string'))
export const XAmzSignedHeadersParamsSchema = resolver(type('string'))

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}
