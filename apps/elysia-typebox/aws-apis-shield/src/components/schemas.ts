import { t } from 'elysia'

export const AssociateDRTLogBucketResponseSchema = t.Object({})

export const LogBucketSchema = t.String({
  pattern:
    '^([a-z]|(\\d(?!\\d{0,2}\\.\\d{1,3}\\.\\d{1,3}\\.\\d{1,3})))([a-z\\d]|(\\.(?!(\\.|-)))|(-(?!\\.))){1,61}[a-z\\d]$',
  minLength: 3,
  maxLength: 63,
})

export const AssociateDRTLogBucketRequestSchema = t.Object(
  { LogBucket: t.Intersect([LogBucketSchema, t.Unknown()]) },
  { title: 'AssociateDRTLogBucketRequest' },
)

export const InternalErrorExceptionSchema = t.Unknown()

export const InvalidOperationExceptionSchema = t.Unknown()

export const NoAssociatedRoleExceptionSchema = t.Unknown()

export const LimitsExceededExceptionSchema = t.Unknown()

export const InvalidParameterExceptionSchema = t.Unknown()

export const AccessDeniedForDependencyExceptionSchema = t.Unknown()

export const OptimisticLockExceptionSchema = t.Unknown()

export const ResourceNotFoundExceptionSchema = t.Unknown()

export const AssociateDRTRoleResponseSchema = t.Object({})

export const RoleArnSchema = t.String({
  pattern: '^arn:aws:iam::\\d{12}:role/?[a-zA-Z_0-9+=,.@\\-_/]+',
  minLength: 1,
  maxLength: 2048,
})

export const AssociateDRTRoleRequestSchema = t.Object(
  { RoleArn: t.Intersect([RoleArnSchema, t.Unknown()]) },
  { title: 'AssociateDRTRoleRequest' },
)

export const AssociateHealthCheckResponseSchema = t.Object({})

export const ProtectionIdSchema = t.String({
  pattern: '[a-zA-Z0-9\\\\-]*',
  minLength: 36,
  maxLength: 36,
})

export const HealthCheckArnSchema = t.String({
  pattern: '^arn:aws:route53:::healthcheck/\\S{36}$',
  minLength: 1,
  maxLength: 2048,
})

export const AssociateHealthCheckRequestSchema = t.Object(
  {
    ProtectionId: t.Intersect([ProtectionIdSchema, t.Unknown()]),
    HealthCheckArn: t.Intersect([HealthCheckArnSchema, t.Unknown()]),
  },
  { title: 'AssociateHealthCheckRequest' },
)

export const InvalidResourceExceptionSchema = t.Unknown()

export const AssociateProactiveEngagementDetailsResponseSchema = t.Object({})

export const EmailAddressSchema = t.String({
  pattern: '^\\S+@\\S+\\.\\S+$',
  minLength: 1,
  maxLength: 150,
})

export const PhoneNumberSchema = t.String({
  pattern: '^\\+[1-9]\\d{1,14}$',
  minLength: 1,
  maxLength: 16,
})

export const ContactNotesSchema = t.String({
  pattern: '^[\\w\\s\\.\\-,:/()+@]*$',
  minLength: 1,
  maxLength: 1024,
})

export const EmergencyContactSchema = t.Object(
  {
    EmailAddress: t.Intersect([EmailAddressSchema, t.Unknown()]),
    PhoneNumber: t.Optional(t.Intersect([PhoneNumberSchema, t.Unknown()])),
    ContactNotes: t.Optional(t.Intersect([ContactNotesSchema, t.Unknown()])),
  },
  {
    description:
      'Contact information that the SRT can use to contact you if you have proactive engagement enabled, for escalations to the SRT and to initiate proactive customer support.',
  },
)

export const EmergencyContactListSchema = t.Array(EmergencyContactSchema, {
  minItems: 0,
  maxItems: 10,
})

export const AssociateProactiveEngagementDetailsRequestSchema = t.Object(
  { EmergencyContactList: t.Intersect([EmergencyContactListSchema, t.Unknown()]) },
  { title: 'AssociateProactiveEngagementDetailsRequest' },
)

export const CreateProtectionResponseSchema = t.Object({
  ProtectionId: t.Optional(t.Intersect([ProtectionIdSchema, t.Unknown()])),
})

export const ProtectionNameSchema = t.String({
  pattern: '[ a-zA-Z0-9_\\\\.\\\\-]*',
  minLength: 1,
  maxLength: 128,
})

export const ResourceArnSchema = t.String({ pattern: '^arn:aws.*', minLength: 1, maxLength: 2048 })

export const TagKeySchema = t.String({ minLength: 1, maxLength: 128 })

export const TagValueSchema = t.String({ minLength: 0, maxLength: 256 })

export const TagSchema = t.Object(
  {
    Key: t.Optional(t.Intersect([TagKeySchema, t.Unknown()])),
    Value: t.Optional(t.Intersect([TagValueSchema, t.Unknown()])),
  },
  {
    description:
      'A tag associated with an Amazon Web Services resource. Tags are key:value pairs that you can use to categorize and manage your resources, for purposes like billing or other management. Typically, the tag key represents a category, such as "environment", and the tag value represents a specific value within that category, such as "test," "development," or "production". Or you might set the tag key to "customer" and the value to the customer name or ID. You can specify one or more tags to add to each Amazon Web Services resource, up to 50 tags for a resource.',
  },
)

export const TagListSchema = t.Array(TagSchema, { minItems: 0, maxItems: 200 })

export const CreateProtectionRequestSchema = t.Object(
  {
    Name: t.Intersect([ProtectionNameSchema, t.Unknown()]),
    ResourceArn: t.Intersect([ResourceArnSchema, t.Unknown()]),
    Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
  },
  { title: 'CreateProtectionRequest' },
)

export const ResourceAlreadyExistsExceptionSchema = t.Unknown()

export const CreateProtectionGroupResponseSchema = t.Object({})

export const ProtectionGroupIdSchema = t.String({
  pattern: '[a-zA-Z0-9\\\\-]*',
  minLength: 1,
  maxLength: 36,
})

export const ProtectionGroupAggregationSchema = t.UnionEnum(['SUM', 'MEAN', 'MAX'], {
  default: undefined,
})

export const ProtectionGroupPatternSchema = t.UnionEnum(['ALL', 'ARBITRARY', 'BY_RESOURCE_TYPE'], {
  default: undefined,
})

export const ProtectedResourceTypeSchema = t.UnionEnum(
  [
    'CLOUDFRONT_DISTRIBUTION',
    'ROUTE_53_HOSTED_ZONE',
    'ELASTIC_IP_ALLOCATION',
    'CLASSIC_LOAD_BALANCER',
    'APPLICATION_LOAD_BALANCER',
    'GLOBAL_ACCELERATOR',
  ],
  { default: undefined },
)

export const ProtectionGroupMembersSchema = t.Array(ResourceArnSchema, {
  minItems: 0,
  maxItems: 10000,
})

export const CreateProtectionGroupRequestSchema = t.Object(
  {
    ProtectionGroupId: t.Intersect([ProtectionGroupIdSchema, t.Unknown()]),
    Aggregation: t.Intersect([ProtectionGroupAggregationSchema, t.Unknown()]),
    Pattern: t.Intersect([ProtectionGroupPatternSchema, t.Unknown()]),
    ResourceType: t.Optional(t.Intersect([ProtectedResourceTypeSchema, t.Unknown()])),
    Members: t.Optional(t.Intersect([ProtectionGroupMembersSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
  },
  { title: 'CreateProtectionGroupRequest' },
)

export const CreateSubscriptionResponseSchema = t.Object({})

export const CreateSubscriptionRequestSchema = t.Object({}, { title: 'CreateSubscriptionRequest' })

export const DeleteProtectionResponseSchema = t.Object({})

export const DeleteProtectionRequestSchema = t.Object(
  { ProtectionId: t.Intersect([ProtectionIdSchema, t.Unknown()]) },
  { title: 'DeleteProtectionRequest' },
)

export const DeleteProtectionGroupResponseSchema = t.Object({})

export const DeleteProtectionGroupRequestSchema = t.Object(
  { ProtectionGroupId: t.Intersect([ProtectionGroupIdSchema, t.Unknown()]) },
  { title: 'DeleteProtectionGroupRequest' },
)

export const DeleteSubscriptionResponseSchema = t.Object({}, { deprecated: true })

export const DeleteSubscriptionRequestSchema = t.Object(
  {},
  { title: 'DeleteSubscriptionRequest', deprecated: true },
)

export const LockedSubscriptionExceptionSchema = t.Unknown()

export const AttackIdSchema = t.String({
  pattern: '[a-zA-Z0-9\\\\-]*',
  minLength: 1,
  maxLength: 128,
})

export const SubResourceTypeSchema = t.UnionEnum(['IP', 'URL'], { default: undefined })

export const StringSchema = t.String()

export const DoubleSchema = t.Number({ format: 'double' })

export const IntegerSchema = t.Integer({ maximum: 9007199254740991 })

export const SummarizedCounterSchema = t.Object(
  {
    Name: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Max: t.Optional(t.Intersect([DoubleSchema, t.Unknown()])),
    Average: t.Optional(t.Intersect([DoubleSchema, t.Unknown()])),
    Sum: t.Optional(t.Intersect([DoubleSchema, t.Unknown()])),
    N: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    Unit: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'The counter that describes a DDoS attack.' },
)

export const SummarizedCounterListSchema = t.Array(SummarizedCounterSchema)

export const SummarizedAttackVectorSchema = t.Object(
  {
    VectorType: t.Intersect([StringSchema, t.Unknown()]),
    VectorCounters: t.Optional(t.Intersect([SummarizedCounterListSchema, t.Unknown()])),
  },
  { description: 'A summary of information about the attack.' },
)

export const SummarizedAttackVectorListSchema = t.Array(SummarizedAttackVectorSchema)

export const SubResourceSummarySchema = t.Object(
  {
    Type: t.Optional(t.Intersect([SubResourceTypeSchema, t.Unknown()])),
    Id: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    AttackVectors: t.Optional(t.Intersect([SummarizedAttackVectorListSchema, t.Unknown()])),
    Counters: t.Optional(t.Intersect([SummarizedCounterListSchema, t.Unknown()])),
  },
  { description: 'The attack information for the specified SubResource.' },
)

export const SubResourceSummaryListSchema = t.Array(SubResourceSummarySchema)

export const AttackTimestampSchema = t.Date()

export const AttackLayerSchema = t.UnionEnum(['NETWORK', 'APPLICATION'], { default: undefined })

export const AttackPropertyIdentifierSchema = t.UnionEnum(
  [
    'DESTINATION_URL',
    'REFERRER',
    'SOURCE_ASN',
    'SOURCE_COUNTRY',
    'SOURCE_IP_ADDRESS',
    'SOURCE_USER_AGENT',
    'WORDPRESS_PINGBACK_REFLECTOR',
    'WORDPRESS_PINGBACK_SOURCE',
  ],
  { default: undefined },
)

export const LongSchema = t.Integer({ maximum: 9007199254740991 })

export const ContributorSchema = t.Object(
  {
    Name: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Value: t.Optional(t.Intersect([LongSchema, t.Unknown()])),
  },
  { description: 'A contributor to the attack and their contribution. ' },
)

export const TopContributorsSchema = t.Array(ContributorSchema)

export const UnitSchema = t.UnionEnum(['BITS', 'BYTES', 'PACKETS', 'REQUESTS'], {
  default: undefined,
})

export const AttackPropertySchema = t.Object(
  {
    AttackLayer: t.Optional(t.Intersect([AttackLayerSchema, t.Unknown()])),
    AttackPropertyIdentifier: t.Optional(
      t.Intersect([AttackPropertyIdentifierSchema, t.Unknown()]),
    ),
    TopContributors: t.Optional(t.Intersect([TopContributorsSchema, t.Unknown()])),
    Unit: t.Optional(t.Intersect([UnitSchema, t.Unknown()])),
    Total: t.Optional(t.Intersect([LongSchema, t.Unknown()])),
  },
  { description: 'Details of a Shield event. This is provided as part of an <a>AttackDetail</a>.' },
)

export const AttackPropertiesSchema = t.Array(AttackPropertySchema)

export const MitigationSchema = t.Object(
  { MitigationName: t.Optional(t.Intersect([StringSchema, t.Unknown()])) },
  { description: 'The mitigation applied to a DDoS attack.' },
)

export const MitigationListSchema = t.Array(MitigationSchema)

export const AttackDetailSchema = t.Object(
  {
    AttackId: t.Optional(t.Intersect([AttackIdSchema, t.Unknown()])),
    ResourceArn: t.Optional(t.Intersect([ResourceArnSchema, t.Unknown()])),
    SubResources: t.Optional(t.Intersect([SubResourceSummaryListSchema, t.Unknown()])),
    StartTime: t.Optional(t.Intersect([AttackTimestampSchema, t.Unknown()])),
    EndTime: t.Optional(t.Intersect([AttackTimestampSchema, t.Unknown()])),
    AttackCounters: t.Optional(t.Intersect([SummarizedCounterListSchema, t.Unknown()])),
    AttackProperties: t.Optional(t.Intersect([AttackPropertiesSchema, t.Unknown()])),
    Mitigations: t.Optional(t.Intersect([MitigationListSchema, t.Unknown()])),
  },
  { description: 'The details of a DDoS attack.' },
)

export const DescribeAttackResponseSchema = t.Object({
  Attack: t.Optional(t.Intersect([AttackDetailSchema, t.Unknown()])),
})

export const DescribeAttackRequestSchema = t.Object(
  { AttackId: t.Intersect([AttackIdSchema, t.Unknown()]) },
  { title: 'DescribeAttackRequest' },
)

export const AccessDeniedExceptionSchema = t.Unknown()

export const TimestampSchema = t.Date()

export const TimeRangeSchema = t.Object(
  {
    FromInclusive: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    ToExclusive: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  },
  { description: 'The time range. ' },
)

export const AttackVolumeStatisticsSchema = t.Object(
  { Max: t.Intersect([DoubleSchema, t.Unknown()]) },
  { description: 'Statistics objects for the various data types in <a>AttackVolume</a>. ' },
)

export const AttackVolumeSchema = t.Object(
  {
    BitsPerSecond: t.Optional(t.Intersect([AttackVolumeStatisticsSchema, t.Unknown()])),
    PacketsPerSecond: t.Optional(t.Intersect([AttackVolumeStatisticsSchema, t.Unknown()])),
    RequestsPerSecond: t.Optional(t.Intersect([AttackVolumeStatisticsSchema, t.Unknown()])),
  },
  {
    description:
      'Information about the volume of attacks during the time period, included in an <a>AttackStatisticsDataItem</a>. If the accompanying <code>AttackCount</code> in the statistics object is zero, this setting might be empty.',
  },
)

export const AttackStatisticsDataItemSchema = t.Object(
  {
    AttackVolume: t.Optional(t.Intersect([AttackVolumeSchema, t.Unknown()])),
    AttackCount: t.Intersect([LongSchema, t.Unknown()]),
  },
  {
    description:
      'A single attack statistics data record. This is returned by <a>DescribeAttackStatistics</a> along with a time range indicating the time period that the attack statistics apply to. ',
  },
)

export const AttackStatisticsDataListSchema = t.Array(AttackStatisticsDataItemSchema)

export const DescribeAttackStatisticsResponseSchema = t.Object({
  TimeRange: t.Intersect([TimeRangeSchema, t.Unknown()]),
  DataItems: t.Intersect([AttackStatisticsDataListSchema, t.Unknown()]),
})

export const DescribeAttackStatisticsRequestSchema = t.Object(
  {},
  { title: 'DescribeAttackStatisticsRequest' },
)

export const LogBucketListSchema = t.Array(LogBucketSchema, { minItems: 0, maxItems: 10 })

export const DescribeDRTAccessResponseSchema = t.Object({
  RoleArn: t.Optional(t.Intersect([RoleArnSchema, t.Unknown()])),
  LogBucketList: t.Optional(t.Intersect([LogBucketListSchema, t.Unknown()])),
})

export const DescribeDRTAccessRequestSchema = t.Object({}, { title: 'DescribeDRTAccessRequest' })

export const DescribeEmergencyContactSettingsResponseSchema = t.Object({
  EmergencyContactList: t.Optional(t.Intersect([EmergencyContactListSchema, t.Unknown()])),
})

export const DescribeEmergencyContactSettingsRequestSchema = t.Object(
  {},
  { title: 'DescribeEmergencyContactSettingsRequest' },
)

export const HealthCheckIdSchema = t.String()

export const HealthCheckIdsSchema = t.Array(HealthCheckIdSchema)

export const ApplicationLayerAutomaticResponseStatusSchema = t.UnionEnum(['ENABLED', 'DISABLED'], {
  default: undefined,
})

export const BlockActionSchema = t.Object(
  {},
  {
    description:
      '<p>Specifies that Shield Advanced should configure its WAF rules with the WAF <code>Block</code> action. </p> <p>This is only used in the context of the <code>ResponseAction</code> setting. </p> <p>JSON specification: <code>"Block": {}</code> </p>',
  },
)

export const CountActionSchema = t.Object(
  {},
  {
    description:
      '<p>Specifies that Shield Advanced should configure its WAF rules with the WAF <code>Count</code> action. </p> <p>This is only used in the context of the <code>ResponseAction</code> setting. </p> <p>JSON specification: <code>"Count": {}</code> </p>',
  },
)

export const ResponseActionSchema = t.Object(
  {
    Block: t.Optional(t.Intersect([BlockActionSchema, t.Unknown()])),
    Count: t.Optional(t.Intersect([CountActionSchema, t.Unknown()])),
  },
  {
    description:
      'Specifies the action setting that Shield Advanced should use in the WAF rules that it creates on behalf of the protected resource in response to DDoS attacks. You specify this as part of the configuration for the automatic application layer DDoS mitigation feature, when you enable or update automatic mitigation. Shield Advanced creates the WAF rules in a Shield Advanced-managed rule group, inside the web ACL that you have associated with the resource. ',
  },
)

export const ApplicationLayerAutomaticResponseConfigurationSchema = t.Object(
  {
    Status: t.Intersect([ApplicationLayerAutomaticResponseStatusSchema, t.Unknown()]),
    Action: t.Intersect([ResponseActionSchema, t.Unknown()]),
  },
  {
    description:
      'The automatic application layer DDoS mitigation settings for a <a>Protection</a>. This configuration determines whether Shield Advanced automatically manages rules in the web ACL in order to respond to application layer events that Shield Advanced determines to be DDoS attacks. ',
  },
)

export const ProtectionSchema = t.Object(
  {
    Id: t.Optional(t.Intersect([ProtectionIdSchema, t.Unknown()])),
    Name: t.Optional(t.Intersect([ProtectionNameSchema, t.Unknown()])),
    ResourceArn: t.Optional(t.Intersect([ResourceArnSchema, t.Unknown()])),
    HealthCheckIds: t.Optional(t.Intersect([HealthCheckIdsSchema, t.Unknown()])),
    ProtectionArn: t.Optional(t.Intersect([ResourceArnSchema, t.Unknown()])),
    ApplicationLayerAutomaticResponseConfiguration: t.Optional(
      t.Intersect([ApplicationLayerAutomaticResponseConfigurationSchema, t.Unknown()]),
    ),
  },
  { description: 'An object that represents a resource that is under DDoS protection.' },
)

export const DescribeProtectionResponseSchema = t.Object({
  Protection: t.Optional(t.Intersect([ProtectionSchema, t.Unknown()])),
})

export const DescribeProtectionRequestSchema = t.Object(
  {
    ProtectionId: t.Optional(t.Intersect([ProtectionIdSchema, t.Unknown()])),
    ResourceArn: t.Optional(t.Intersect([ResourceArnSchema, t.Unknown()])),
  },
  { title: 'DescribeProtectionRequest' },
)

export const ProtectionGroupSchema = t.Object(
  {
    ProtectionGroupId: t.Intersect([ProtectionGroupIdSchema, t.Unknown()]),
    Aggregation: t.Intersect([ProtectionGroupAggregationSchema, t.Unknown()]),
    Pattern: t.Intersect([ProtectionGroupPatternSchema, t.Unknown()]),
    ResourceType: t.Optional(t.Intersect([ProtectedResourceTypeSchema, t.Unknown()])),
    Members: t.Intersect([ProtectionGroupMembersSchema, t.Unknown()]),
    ProtectionGroupArn: t.Optional(t.Intersect([ResourceArnSchema, t.Unknown()])),
  },
  {
    description:
      'A grouping of protected resources that you and Shield Advanced can monitor as a collective. This resource grouping improves the accuracy of detection and reduces false positives. ',
  },
)

export const DescribeProtectionGroupResponseSchema = t.Object({
  ProtectionGroup: t.Intersect([ProtectionGroupSchema, t.Unknown()]),
})

export const DescribeProtectionGroupRequestSchema = t.Object(
  { ProtectionGroupId: t.Intersect([ProtectionGroupIdSchema, t.Unknown()]) },
  { title: 'DescribeProtectionGroupRequest' },
)

export const DurationInSecondsSchema = t.Integer({ minimum: 0, maximum: 9007199254740991 })

export const AutoRenewSchema = t.UnionEnum(['ENABLED', 'DISABLED'], { default: undefined })

export const LimitSchema = t.Object(
  {
    Type: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Max: t.Optional(t.Intersect([LongSchema, t.Unknown()])),
  },
  { description: 'Specifies how many protections of a given type you can create.' },
)

export const LimitsSchema = t.Array(LimitSchema)

export const ProactiveEngagementStatusSchema = t.UnionEnum(['ENABLED', 'DISABLED', 'PENDING'], {
  default: undefined,
})

export const ProtectionLimitsSchema = t.Object(
  { ProtectedResourceTypeLimits: t.Intersect([LimitsSchema, t.Unknown()]) },
  { description: 'Limits settings on protections for your subscription. ' },
)

export const ProtectionGroupArbitraryPatternLimitsSchema = t.Object(
  { MaxMembers: t.Intersect([LongSchema, t.Unknown()]) },
  { description: 'Limits settings on protection groups with arbitrary pattern type. ' },
)

export const ProtectionGroupPatternTypeLimitsSchema = t.Object(
  {
    ArbitraryPatternLimits: t.Intersect([ProtectionGroupArbitraryPatternLimitsSchema, t.Unknown()]),
  },
  {
    description: 'Limits settings by pattern type in the protection groups for your subscription. ',
  },
)

export const ProtectionGroupLimitsSchema = t.Object(
  {
    MaxProtectionGroups: t.Intersect([LongSchema, t.Unknown()]),
    PatternTypeLimits: t.Intersect([ProtectionGroupPatternTypeLimitsSchema, t.Unknown()]),
  },
  { description: 'Limits settings on protection groups for your subscription. ' },
)

export const SubscriptionLimitsSchema = t.Object(
  {
    ProtectionLimits: t.Intersect([ProtectionLimitsSchema, t.Unknown()]),
    ProtectionGroupLimits: t.Intersect([ProtectionGroupLimitsSchema, t.Unknown()]),
  },
  { description: 'Limits settings for your subscription. ' },
)

export const SubscriptionSchema = t.Object(
  {
    StartTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    EndTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    TimeCommitmentInSeconds: t.Optional(t.Intersect([DurationInSecondsSchema, t.Unknown()])),
    AutoRenew: t.Optional(t.Intersect([AutoRenewSchema, t.Unknown()])),
    Limits: t.Optional(t.Intersect([LimitsSchema, t.Unknown()])),
    ProactiveEngagementStatus: t.Optional(
      t.Intersect([ProactiveEngagementStatusSchema, t.Unknown()]),
    ),
    SubscriptionLimits: t.Intersect([SubscriptionLimitsSchema, t.Unknown()]),
    SubscriptionArn: t.Optional(t.Intersect([ResourceArnSchema, t.Unknown()])),
  },
  { description: 'Information about the Shield Advanced subscription for an account.' },
)

export const DescribeSubscriptionResponseSchema = t.Object({
  Subscription: t.Optional(t.Intersect([SubscriptionSchema, t.Unknown()])),
})

export const DescribeSubscriptionRequestSchema = t.Object(
  {},
  { title: 'DescribeSubscriptionRequest' },
)

export const DisableApplicationLayerAutomaticResponseResponseSchema = t.Object({})

export const DisableApplicationLayerAutomaticResponseRequestSchema = t.Object(
  { ResourceArn: t.Intersect([ResourceArnSchema, t.Unknown()]) },
  { title: 'DisableApplicationLayerAutomaticResponseRequest' },
)

export const DisableProactiveEngagementResponseSchema = t.Object({})

export const DisableProactiveEngagementRequestSchema = t.Object(
  {},
  { title: 'DisableProactiveEngagementRequest' },
)

export const DisassociateDRTLogBucketResponseSchema = t.Object({})

export const DisassociateDRTLogBucketRequestSchema = t.Object(
  { LogBucket: t.Intersect([LogBucketSchema, t.Unknown()]) },
  { title: 'DisassociateDRTLogBucketRequest' },
)

export const DisassociateDRTRoleResponseSchema = t.Object({})

export const DisassociateDRTRoleRequestSchema = t.Object(
  {},
  { title: 'DisassociateDRTRoleRequest' },
)

export const DisassociateHealthCheckResponseSchema = t.Object({})

export const DisassociateHealthCheckRequestSchema = t.Object(
  {
    ProtectionId: t.Intersect([ProtectionIdSchema, t.Unknown()]),
    HealthCheckArn: t.Intersect([HealthCheckArnSchema, t.Unknown()]),
  },
  { title: 'DisassociateHealthCheckRequest' },
)

export const EnableApplicationLayerAutomaticResponseResponseSchema = t.Object({})

export const EnableApplicationLayerAutomaticResponseRequestSchema = t.Object(
  {
    ResourceArn: t.Intersect([ResourceArnSchema, t.Unknown()]),
    Action: t.Intersect([ResponseActionSchema, t.Unknown()]),
  },
  { title: 'EnableApplicationLayerAutomaticResponseRequest' },
)

export const EnableProactiveEngagementResponseSchema = t.Object({})

export const EnableProactiveEngagementRequestSchema = t.Object(
  {},
  { title: 'EnableProactiveEngagementRequest' },
)

export const SubscriptionStateSchema = t.UnionEnum(['ACTIVE', 'INACTIVE'], { default: undefined })

export const GetSubscriptionStateResponseSchema = t.Object({
  SubscriptionState: t.Intersect([SubscriptionStateSchema, t.Unknown()]),
})

export const GetSubscriptionStateRequestSchema = t.Object(
  {},
  { title: 'GetSubscriptionStateRequest' },
)

export const AttackVectorDescriptionSchema = t.Object(
  { VectorType: t.Intersect([StringSchema, t.Unknown()]) },
  { description: 'Describes the attack.' },
)

export const AttackVectorDescriptionListSchema = t.Array(AttackVectorDescriptionSchema)

export const AttackSummarySchema = t.Object(
  {
    AttackId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ResourceArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    StartTime: t.Optional(t.Intersect([AttackTimestampSchema, t.Unknown()])),
    EndTime: t.Optional(t.Intersect([AttackTimestampSchema, t.Unknown()])),
    AttackVectors: t.Optional(t.Intersect([AttackVectorDescriptionListSchema, t.Unknown()])),
  },
  { description: 'Summarizes all DDoS attacks for a specified time period.' },
)

export const AttackSummariesSchema = t.Array(AttackSummarySchema)

export const TokenSchema = t.String({ pattern: '^.*$', minLength: 1, maxLength: 4096 })

export const ListAttacksResponseSchema = t.Object({
  AttackSummaries: t.Optional(t.Intersect([AttackSummariesSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([TokenSchema, t.Unknown()])),
})

export const ResourceArnFilterListSchema = t.Array(ResourceArnSchema)

export const MaxResultsSchema = t.Integer({ minimum: 0, maximum: 10000 })

export const ListAttacksRequestSchema = t.Object(
  {
    ResourceArns: t.Optional(t.Intersect([ResourceArnFilterListSchema, t.Unknown()])),
    StartTime: t.Optional(t.Intersect([TimeRangeSchema, t.Unknown()])),
    EndTime: t.Optional(t.Intersect([TimeRangeSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([TokenSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([MaxResultsSchema, t.Unknown()])),
  },
  { title: 'ListAttacksRequest' },
)

export const ProtectionGroupsSchema = t.Array(ProtectionGroupSchema)

export const ListProtectionGroupsResponseSchema = t.Object({
  ProtectionGroups: t.Intersect([ProtectionGroupsSchema, t.Unknown()]),
  NextToken: t.Optional(t.Intersect([TokenSchema, t.Unknown()])),
})

export const ProtectionGroupIdFiltersSchema = t.Array(ProtectionGroupIdSchema, {
  minItems: 1,
  maxItems: 1,
})

export const ProtectionGroupPatternFiltersSchema = t.Array(ProtectionGroupPatternSchema, {
  minItems: 1,
  maxItems: 1,
})

export const ProtectedResourceTypeFiltersSchema = t.Array(ProtectedResourceTypeSchema, {
  minItems: 1,
  maxItems: 1,
})

export const ProtectionGroupAggregationFiltersSchema = t.Array(ProtectionGroupAggregationSchema, {
  minItems: 1,
  maxItems: 1,
})

export const InclusionProtectionGroupFiltersSchema = t.Object(
  {
    ProtectionGroupIds: t.Optional(t.Intersect([ProtectionGroupIdFiltersSchema, t.Unknown()])),
    Patterns: t.Optional(t.Intersect([ProtectionGroupPatternFiltersSchema, t.Unknown()])),
    ResourceTypes: t.Optional(t.Intersect([ProtectedResourceTypeFiltersSchema, t.Unknown()])),
    Aggregations: t.Optional(t.Intersect([ProtectionGroupAggregationFiltersSchema, t.Unknown()])),
  },
  {
    description:
      'Narrows the set of protection groups that the call retrieves. You can retrieve a single protection group by its name and you can retrieve all protection groups that are configured with a specific pattern, aggregation, or resource type. You can provide up to one criteria per filter type. Shield Advanced returns the protection groups that exactly match all of the search criteria that you provide.',
  },
)

export const ListProtectionGroupsRequestSchema = t.Object(
  {
    NextToken: t.Optional(t.Intersect([TokenSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([MaxResultsSchema, t.Unknown()])),
    InclusionFilters: t.Optional(t.Intersect([InclusionProtectionGroupFiltersSchema, t.Unknown()])),
  },
  { title: 'ListProtectionGroupsRequest' },
)

export const InvalidPaginationTokenExceptionSchema = t.Unknown()

export const ProtectionsSchema = t.Array(ProtectionSchema)

export const ListProtectionsResponseSchema = t.Object({
  Protections: t.Optional(t.Intersect([ProtectionsSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([TokenSchema, t.Unknown()])),
})

export const ResourceArnFiltersSchema = t.Array(ResourceArnSchema, { minItems: 1, maxItems: 1 })

export const ProtectionNameFiltersSchema = t.Array(ProtectionNameSchema, {
  minItems: 1,
  maxItems: 1,
})

export const InclusionProtectionFiltersSchema = t.Object(
  {
    ResourceArns: t.Optional(t.Intersect([ResourceArnFiltersSchema, t.Unknown()])),
    ProtectionNames: t.Optional(t.Intersect([ProtectionNameFiltersSchema, t.Unknown()])),
    ResourceTypes: t.Optional(t.Intersect([ProtectedResourceTypeFiltersSchema, t.Unknown()])),
  },
  {
    description:
      'Narrows the set of protections that the call retrieves. You can retrieve a single protection by providing its name or the ARN (Amazon Resource Name) of its protected resource. You can also retrieve all protections for a specific resource type. You can provide up to one criteria per filter type. Shield Advanced returns protections that exactly match all of the filter criteria that you provide.',
  },
)

export const ListProtectionsRequestSchema = t.Object(
  {
    NextToken: t.Optional(t.Intersect([TokenSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([MaxResultsSchema, t.Unknown()])),
    InclusionFilters: t.Optional(t.Intersect([InclusionProtectionFiltersSchema, t.Unknown()])),
  },
  { title: 'ListProtectionsRequest' },
)

export const ResourceArnListSchema = t.Array(ResourceArnSchema)

export const ListResourcesInProtectionGroupResponseSchema = t.Object({
  ResourceArns: t.Intersect([ResourceArnListSchema, t.Unknown()]),
  NextToken: t.Optional(t.Intersect([TokenSchema, t.Unknown()])),
})

export const ListResourcesInProtectionGroupRequestSchema = t.Object(
  {
    ProtectionGroupId: t.Intersect([ProtectionGroupIdSchema, t.Unknown()]),
    NextToken: t.Optional(t.Intersect([TokenSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([MaxResultsSchema, t.Unknown()])),
  },
  { title: 'ListResourcesInProtectionGroupRequest' },
)

export const ListTagsForResourceResponseSchema = t.Object({
  Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
})

export const ListTagsForResourceRequestSchema = t.Object(
  { ResourceARN: t.Intersect([ResourceArnSchema, t.Unknown()]) },
  { title: 'ListTagsForResourceRequest' },
)

export const TagResourceResponseSchema = t.Object({})

export const TagResourceRequestSchema = t.Object(
  {
    ResourceARN: t.Intersect([ResourceArnSchema, t.Unknown()]),
    Tags: t.Intersect([TagListSchema, t.Unknown()]),
  },
  { title: 'TagResourceRequest' },
)

export const UntagResourceResponseSchema = t.Object({})

export const TagKeyListSchema = t.Array(TagKeySchema, { minItems: 0, maxItems: 200 })

export const UntagResourceRequestSchema = t.Object(
  {
    ResourceARN: t.Intersect([ResourceArnSchema, t.Unknown()]),
    TagKeys: t.Intersect([TagKeyListSchema, t.Unknown()]),
  },
  { title: 'UntagResourceRequest' },
)

export const UpdateApplicationLayerAutomaticResponseResponseSchema = t.Object({})

export const UpdateApplicationLayerAutomaticResponseRequestSchema = t.Object(
  {
    ResourceArn: t.Intersect([ResourceArnSchema, t.Unknown()]),
    Action: t.Intersect([ResponseActionSchema, t.Unknown()]),
  },
  { title: 'UpdateApplicationLayerAutomaticResponseRequest' },
)

export const UpdateEmergencyContactSettingsResponseSchema = t.Object({})

export const UpdateEmergencyContactSettingsRequestSchema = t.Object(
  { EmergencyContactList: t.Optional(t.Intersect([EmergencyContactListSchema, t.Unknown()])) },
  { title: 'UpdateEmergencyContactSettingsRequest' },
)

export const UpdateProtectionGroupResponseSchema = t.Object({})

export const UpdateProtectionGroupRequestSchema = t.Object(
  {
    ProtectionGroupId: t.Intersect([ProtectionGroupIdSchema, t.Unknown()]),
    Aggregation: t.Intersect([ProtectionGroupAggregationSchema, t.Unknown()]),
    Pattern: t.Intersect([ProtectionGroupPatternSchema, t.Unknown()]),
    ResourceType: t.Optional(t.Intersect([ProtectedResourceTypeSchema, t.Unknown()])),
    Members: t.Optional(t.Intersect([ProtectionGroupMembersSchema, t.Unknown()])),
  },
  { title: 'UpdateProtectionGroupRequest' },
)

export const UpdateSubscriptionResponseSchema = t.Object({})

export const UpdateSubscriptionRequestSchema = t.Object(
  { AutoRenew: t.Optional(t.Intersect([AutoRenewSchema, t.Unknown()])) },
  { title: 'UpdateSubscriptionRequest' },
)
