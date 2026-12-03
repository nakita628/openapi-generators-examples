import { t } from 'elysia'

export const PolicyIdSchema = t.String({
  pattern: 'policy-[A-Za-z0-9]+',
  minLength: 0,
  maxLength: 64,
})

export const CreateLifecyclePolicyResponseSchema = t.Object({
  PolicyId: t.Optional(t.Intersect([PolicyIdSchema, t.Unknown()])),
})

export const PolicyTypeValuesSchema = t.UnionEnum(
  ['EBS_SNAPSHOT_MANAGEMENT', 'IMAGE_MANAGEMENT', 'EVENT_BASED_POLICY'],
  { default: undefined },
)

export const ResourceTypeValuesSchema = t.UnionEnum(['VOLUME', 'INSTANCE'], { default: undefined })

export const ResourceTypeValuesListSchema = t.Array(ResourceTypeValuesSchema, {
  minItems: 1,
  maxItems: 1,
})

export const ResourceLocationValuesSchema = t.UnionEnum(['CLOUD', 'OUTPOST'], {
  default: undefined,
})

export const ResourceLocationListSchema = t.Array(ResourceLocationValuesSchema, {
  minItems: 1,
  maxItems: 1,
})

export const StringSchema = t.String({ pattern: '[\\p{all}]*', minLength: 0, maxLength: 500 })

export const TagSchema = t.Object(
  {
    Key: t.Intersect([StringSchema, t.Unknown()]),
    Value: t.Intersect([StringSchema, t.Unknown()]),
  },
  { description: 'Specifies a tag for a resource.' },
)

export const TargetTagListSchema = t.Array(TagSchema, { minItems: 1, maxItems: 50 })

export const ScheduleNameSchema = t.String({
  pattern: '[0-9A-Za-z _-]+',
  minLength: 0,
  maxLength: 120,
})

export const CopyTagsSchema = t.Boolean()

export const TagsToAddListSchema = t.Array(TagSchema, { minItems: 0, maxItems: 45 })

export const VariableTagsListSchema = t.Array(TagSchema, { minItems: 0, maxItems: 45 })

export const LocationValuesSchema = t.UnionEnum(['CLOUD', 'OUTPOST_LOCAL'], { default: undefined })

export const IntervalSchema = t.Integer({ minimum: 1, maximum: 9007199254740991 })

export const IntervalUnitValuesSchema = t.Literal('HOURS')

export const TimeSchema = t.String({
  pattern: '^(0[0-9]|1[0-9]|2[0-3]):[0-5][0-9]$',
  minLength: 5,
  maxLength: 5,
})

export const TimesListSchema = t.Array(TimeSchema, { maxItems: 1 })

export const CronExpressionSchema = t.String({
  pattern: 'cron\\([^\\n]{11,100}\\)',
  minLength: 17,
  maxLength: 106,
})

export const CreateRuleSchema = t.Object(
  {
    Location: t.Optional(t.Intersect([LocationValuesSchema, t.Unknown()])),
    Interval: t.Optional(t.Intersect([IntervalSchema, t.Unknown()])),
    IntervalUnit: t.Optional(t.Intersect([IntervalUnitValuesSchema, t.Unknown()])),
    Times: t.Optional(t.Intersect([TimesListSchema, t.Unknown()])),
    CronExpression: t.Optional(t.Intersect([CronExpressionSchema, t.Unknown()])),
  },
  {
    description:
      '<p> <b>[Snapshot and AMI policies only]</b> Specifies when the policy should create snapshots or AMIs.</p> <note> <ul> <li> <p>You must specify either <b>CronExpression</b>, or <b>Interval</b>, <b>IntervalUnit</b>, and <b>Times</b>.</p> </li> <li> <p>If you need to specify an <a>ArchiveRule</a> for the schedule, then you must specify a creation frequency of at least 28 days.</p> </li> </ul> </note>',
  },
)

export const StandardTierRetainRuleCountSchema = t.Integer({ minimum: 0, maximum: 1000 })

export const StandardTierRetainRuleIntervalSchema = t.Integer({
  minimum: 0,
  maximum: 9007199254740991,
})

export const RetentionIntervalUnitValuesSchema = t.UnionEnum(['DAYS', 'WEEKS', 'MONTHS', 'YEARS'], {
  default: undefined,
})

export const RetainRuleSchema = t.Object(
  {
    Count: t.Optional(t.Intersect([StandardTierRetainRuleCountSchema, t.Unknown()])),
    Interval: t.Optional(t.Intersect([StandardTierRetainRuleIntervalSchema, t.Unknown()])),
    IntervalUnit: t.Optional(t.Intersect([RetentionIntervalUnitValuesSchema, t.Unknown()])),
  },
  {
    description:
      '<p> <b>[Snapshot and AMI policies only]</b> Specifies a retention rule for snapshots created by snapshot policies, or for AMIs created by AMI policies.</p> <note> <p>For snapshot policies that have an <a>ArchiveRule</a>, this retention rule applies to standard tier retention. When the retention threshold is met, snapshots are moved from the standard to the archive tier.</p> <p>For snapshot policies that do not have an <b>ArchiveRule</b>, snapshots are permanently deleted when this retention threshold is met.</p> </note> <p>You can retain snapshots based on either a count or a time interval.</p> <ul> <li> <p> <b>Count-based retention</b> </p> <p>You must specify <b>Count</b>. If you specify an <a>ArchiveRule</a> for the schedule, then you can specify a retention count of <code>0</code> to archive snapshots immediately after creation. If you specify a <a>FastRestoreRule</a>, <a>ShareRule</a>, or a <a>CrossRegionCopyRule</a>, then you must specify a retention count of <code>1</code> or more.</p> </li> <li> <p> <b>Age-based retention</b> </p> <p>You must specify <b>Interval</b> and <b>IntervalUnit</b>. If you specify an <a>ArchiveRule</a> for the schedule, then you can specify a retention interval of <code>0</code> days to archive snapshots immediately after creation. If you specify a <a>FastRestoreRule</a>, <a>ShareRule</a>, or a <a>CrossRegionCopyRule</a>, then you must specify a retention interval of <code>1</code> day or more.</p> </li> </ul>',
  },
)

export const CountSchema = t.Integer({ minimum: 1, maximum: 1000 })

export const AvailabilityZoneSchema = t.String({
  pattern: '([a-z]+-){2,3}\\d[a-z]',
  minLength: 0,
  maxLength: 16,
})

export const AvailabilityZoneListSchema = t.Array(AvailabilityZoneSchema, {
  minItems: 1,
  maxItems: 10,
})

export const FastRestoreRuleSchema = t.Object(
  {
    Count: t.Optional(t.Intersect([CountSchema, t.Unknown()])),
    Interval: t.Optional(t.Intersect([IntervalSchema, t.Unknown()])),
    IntervalUnit: t.Optional(t.Intersect([RetentionIntervalUnitValuesSchema, t.Unknown()])),
    AvailabilityZones: t.Intersect([AvailabilityZoneListSchema, t.Unknown()]),
  },
  {
    description:
      ' <b>[Snapshot policies only]</b> Specifies a rule for enabling fast snapshot restore for snapshots created by snapshot policies. You can enable fast snapshot restore based on either a count or a time interval.',
  },
)

export const TargetRegionSchema = t.String({
  pattern: '([a-z]+-){2,3}\\d',
  minLength: 0,
  maxLength: 16,
})

export const TargetSchema = t.String({
  pattern: '^[\\w:\\-\\/\\*]+$',
  minLength: 0,
  maxLength: 2048,
})

export const EncryptedSchema = t.Boolean()

export const CmkArnSchema = t.String({
  pattern: 'arn:aws(-[a-z]{1,3}){0,2}:kms:([a-z]+-){2,3}\\d:\\d+:key/.*',
  minLength: 0,
  maxLength: 2048,
})

export const CopyTagsNullableSchema = t.Boolean()

export const CrossRegionCopyRetainRuleSchema = t.Object(
  {
    Interval: t.Optional(t.Intersect([IntervalSchema, t.Unknown()])),
    IntervalUnit: t.Optional(t.Intersect([RetentionIntervalUnitValuesSchema, t.Unknown()])),
  },
  {
    description:
      'Specifies a retention rule for cross-Region snapshot copies created by snapshot or event-based policies, or cross-Region AMI copies created by AMI policies. After the retention period expires, the cross-Region copy is deleted.',
  },
)

export const CrossRegionCopyDeprecateRuleSchema = t.Object(
  {
    Interval: t.Optional(t.Intersect([IntervalSchema, t.Unknown()])),
    IntervalUnit: t.Optional(t.Intersect([RetentionIntervalUnitValuesSchema, t.Unknown()])),
  },
  {
    description:
      ' <b>[AMI policies only]</b> Specifies an AMI deprecation rule for cross-Region AMI copies created by an AMI policy.',
  },
)

export const CrossRegionCopyRuleSchema = t.Object(
  {
    TargetRegion: t.Optional(t.Intersect([TargetRegionSchema, t.Unknown()])),
    Target: t.Optional(t.Intersect([TargetSchema, t.Unknown()])),
    Encrypted: t.Intersect([EncryptedSchema, t.Unknown()]),
    CmkArn: t.Optional(t.Intersect([CmkArnSchema, t.Unknown()])),
    CopyTags: t.Optional(t.Intersect([CopyTagsNullableSchema, t.Unknown()])),
    RetainRule: t.Optional(t.Intersect([CrossRegionCopyRetainRuleSchema, t.Unknown()])),
    DeprecateRule: t.Optional(t.Intersect([CrossRegionCopyDeprecateRuleSchema, t.Unknown()])),
  },
  {
    description:
      '<p> <b>[Snapshot and AMI policies only]</b> Specifies a cross-Region copy rule for snapshot and AMI policies.</p> <note> <p>To specify a cross-Region copy action for event-based polices, use <a>CrossRegionCopyAction</a>.</p> </note>',
  },
)

export const CrossRegionCopyRulesSchema = t.Array(CrossRegionCopyRuleSchema, {
  minItems: 0,
  maxItems: 3,
})

export const AwsAccountIdSchema = t.String({ pattern: '^[0-9]{12}$', minLength: 12, maxLength: 12 })

export const ShareTargetAccountListSchema = t.Array(AwsAccountIdSchema, { minItems: 1 })

export const ShareRuleSchema = t.Object(
  {
    TargetAccounts: t.Intersect([ShareTargetAccountListSchema, t.Unknown()]),
    UnshareInterval: t.Optional(t.Intersect([IntervalSchema, t.Unknown()])),
    UnshareIntervalUnit: t.Optional(t.Intersect([RetentionIntervalUnitValuesSchema, t.Unknown()])),
  },
  {
    description:
      ' <b>[Snapshot policies only]</b> Specifies a rule for sharing snapshots across Amazon Web Services accounts.',
  },
)

export const ShareRulesSchema = t.Array(ShareRuleSchema, { minItems: 0, maxItems: 1 })

export const DeprecateRuleSchema = t.Object(
  {
    Count: t.Optional(t.Intersect([CountSchema, t.Unknown()])),
    Interval: t.Optional(t.Intersect([IntervalSchema, t.Unknown()])),
    IntervalUnit: t.Optional(t.Intersect([RetentionIntervalUnitValuesSchema, t.Unknown()])),
  },
  {
    description:
      '<p> <b>[AMI policies only]</b> Specifies an AMI deprecation rule for AMIs created by an AMI lifecycle policy.</p> <p>For age-based schedules, you must specify <b>Interval</b> and <b>IntervalUnit</b>. For count-based schedules, you must specify <b>Count</b>.</p>',
  },
)

export const RetentionArchiveTierSchema = t.Object(
  {
    Count: t.Optional(t.Intersect([CountSchema, t.Unknown()])),
    Interval: t.Optional(t.Intersect([IntervalSchema, t.Unknown()])),
    IntervalUnit: t.Optional(t.Intersect([RetentionIntervalUnitValuesSchema, t.Unknown()])),
  },
  {
    description:
      '<p> <b>[Snapshot policies only]</b> Describes the retention rule for archived snapshots. Once the archive retention threshold is met, the snapshots are permanently deleted from the archive tier.</p> <note> <p>The archive retention rule must retain snapshots in the archive tier for a minimum of 90 days.</p> </note> <p>For <b>count-based schedules</b>, you must specify <b>Count</b>. For <b>age-based schedules</b>, you must specify <b>Interval</b> and <b> IntervalUnit</b>.</p> <p>For more information about using snapshot archiving, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/snapshot-ami-policy.html#dlm-archive">Considerations for snapshot lifecycle policies</a>.</p>',
  },
)

export const ArchiveRetainRuleSchema = t.Object(
  { RetentionArchiveTier: t.Intersect([RetentionArchiveTierSchema, t.Unknown()]) },
  {
    description:
      ' <b>[Snapshot policies only]</b> Specifies information about the archive storage tier retention period.',
  },
)

export const ArchiveRuleSchema = t.Object(
  { RetainRule: t.Intersect([ArchiveRetainRuleSchema, t.Unknown()]) },
  {
    description:
      ' <b>[Snapshot policies only]</b> Specifies a snapshot archiving rule for a schedule.',
  },
)

export const ScheduleSchema = t.Object(
  {
    Name: t.Optional(t.Intersect([ScheduleNameSchema, t.Unknown()])),
    CopyTags: t.Optional(t.Intersect([CopyTagsSchema, t.Unknown()])),
    TagsToAdd: t.Optional(t.Intersect([TagsToAddListSchema, t.Unknown()])),
    VariableTags: t.Optional(t.Intersect([VariableTagsListSchema, t.Unknown()])),
    CreateRule: t.Optional(t.Intersect([CreateRuleSchema, t.Unknown()])),
    RetainRule: t.Optional(t.Intersect([RetainRuleSchema, t.Unknown()])),
    FastRestoreRule: t.Optional(t.Intersect([FastRestoreRuleSchema, t.Unknown()])),
    CrossRegionCopyRules: t.Optional(t.Intersect([CrossRegionCopyRulesSchema, t.Unknown()])),
    ShareRules: t.Optional(t.Intersect([ShareRulesSchema, t.Unknown()])),
    DeprecateRule: t.Optional(t.Intersect([DeprecateRuleSchema, t.Unknown()])),
    ArchiveRule: t.Optional(t.Intersect([ArchiveRuleSchema, t.Unknown()])),
  },
  {
    description:
      ' <b>[Snapshot and AMI policies only]</b> Specifies a schedule for a snapshot or AMI lifecycle policy.',
  },
)

export const ScheduleListSchema = t.Array(ScheduleSchema, { minItems: 1, maxItems: 4 })

export const ExcludeBootVolumeSchema = t.Boolean()

export const NoRebootSchema = t.Boolean()

export const ExcludeDataVolumeTagListSchema = t.Array(TagSchema, { minItems: 0, maxItems: 50 })

export const ParametersSchema = t.Object(
  {
    ExcludeBootVolume: t.Optional(t.Intersect([ExcludeBootVolumeSchema, t.Unknown()])),
    NoReboot: t.Optional(t.Intersect([NoRebootSchema, t.Unknown()])),
    ExcludeDataVolumeTags: t.Optional(t.Intersect([ExcludeDataVolumeTagListSchema, t.Unknown()])),
  },
  {
    description:
      '<p> <b>[Snapshot and AMI policies only]</b> Specifies optional parameters for snapshot and AMI policies. The set of valid parameters depends on the combination of policy type and target resource type.</p> <p>If you choose to exclude boot volumes and you specify tags that consequently exclude all of the additional data volumes attached to an instance, then Amazon Data Lifecycle Manager will not create any snapshots for the affected instance, and it will emit a <code>SnapshotsCreateFailed</code> Amazon CloudWatch metric. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/monitor-dlm-cw-metrics.html">Monitor your policies using Amazon CloudWatch</a>.</p>',
  },
)

export const EventSourceValuesSchema = t.Literal('MANAGED_CWE')

export const EventTypeValuesSchema = t.Literal('shareSnapshot')

export const SnapshotOwnerListSchema = t.Array(AwsAccountIdSchema, { minItems: 0, maxItems: 50 })

export const DescriptionRegexSchema = t.String({
  pattern: '[\\p{all}]*',
  minLength: 0,
  maxLength: 1000,
})

export const EventParametersSchema = t.Object(
  {
    EventType: t.Intersect([EventTypeValuesSchema, t.Unknown()]),
    SnapshotOwner: t.Intersect([SnapshotOwnerListSchema, t.Unknown()]),
    DescriptionRegex: t.Intersect([DescriptionRegexSchema, t.Unknown()]),
  },
  {
    description:
      ' <b>[Event-based policies only]</b> Specifies an event that activates an event-based policy.',
  },
)

export const EventSourceSchema = t.Object(
  {
    Type: t.Intersect([EventSourceValuesSchema, t.Unknown()]),
    Parameters: t.Optional(t.Intersect([EventParametersSchema, t.Unknown()])),
  },
  {
    description:
      ' <b>[Event-based policies only]</b> Specifies an event that activates an event-based policy.',
  },
)

export const ActionNameSchema = t.String({
  pattern: '[0-9A-Za-z _-]+',
  minLength: 0,
  maxLength: 120,
})

export const EncryptionConfigurationSchema = t.Object(
  {
    Encrypted: t.Intersect([EncryptedSchema, t.Unknown()]),
    CmkArn: t.Optional(t.Intersect([CmkArnSchema, t.Unknown()])),
  },
  {
    description:
      ' <b>[Event-based policies only]</b> Specifies the encryption settings for cross-Region snapshot copies created by event-based policies.',
  },
)

export const CrossRegionCopyActionSchema = t.Object(
  {
    Target: t.Intersect([TargetSchema, t.Unknown()]),
    EncryptionConfiguration: t.Intersect([EncryptionConfigurationSchema, t.Unknown()]),
    RetainRule: t.Optional(CrossRegionCopyRetainRuleSchema),
  },
  {
    description:
      '<p> <b>[Event-based policies only]</b> Specifies a cross-Region copy action for event-based policies.</p> <note> <p>To specify a cross-Region copy rule for snapshot and AMI policies, use <a>CrossRegionCopyRule</a>.</p> </note>',
  },
)

export const CrossRegionCopyActionListSchema = t.Array(CrossRegionCopyActionSchema, {
  minItems: 0,
  maxItems: 3,
})

export const ActionSchema = t.Object(
  {
    Name: t.Intersect([ActionNameSchema, t.Unknown()]),
    CrossRegionCopy: t.Intersect([CrossRegionCopyActionListSchema, t.Unknown()]),
  },
  {
    description:
      ' <b>[Event-based policies only]</b> Specifies an action for an event-based policy.',
  },
)

export const ActionListSchema = t.Array(ActionSchema, { minItems: 1, maxItems: 1 })

export const TagValueSchema = t.String({ pattern: '[\\p{all}]*', maxLength: 256 })

export const InvalidRequestExceptionSchema = t.Unknown()

export const LimitExceededExceptionSchema = t.Unknown()

export const InternalServerExceptionSchema = t.Unknown()

export const DeleteLifecyclePolicyResponseSchema = t.Object({})

export const ResourceNotFoundExceptionSchema = t.Unknown()

export const PolicyDescriptionSchema = t.String({
  pattern: '[0-9A-Za-z _-]+',
  minLength: 0,
  maxLength: 500,
})

export const GettablePolicyStateValuesSchema = t.UnionEnum(['ENABLED', 'DISABLED', 'ERROR'], {
  default: undefined,
})

export const TagMapSchema = t.Record(t.String(), TagValueSchema, {
  minProperties: 1,
  maxProperties: 200,
})

export const LifecyclePolicySummarySchema = t.Object(
  {
    PolicyId: t.Optional(t.Intersect([PolicyIdSchema, t.Unknown()])),
    Description: t.Optional(t.Intersect([PolicyDescriptionSchema, t.Unknown()])),
    State: t.Optional(t.Intersect([GettablePolicyStateValuesSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagMapSchema, t.Unknown()])),
    PolicyType: t.Optional(t.Intersect([PolicyTypeValuesSchema, t.Unknown()])),
  },
  { description: 'Summary information about a lifecycle policy.' },
)

export const LifecyclePolicySummaryListSchema = t.Array(LifecyclePolicySummarySchema)

export const GetLifecyclePoliciesResponseSchema = t.Object({
  Policies: t.Optional(t.Intersect([LifecyclePolicySummaryListSchema, t.Unknown()])),
})

export const TagFilterSchema = t.String({ pattern: '[\\p{all}]*', minLength: 0, maxLength: 256 })

export const StatusMessageSchema = t.String({
  pattern: '[\\p{all}]*',
  minLength: 0,
  maxLength: 500,
})

export const ExecutionRoleArnSchema = t.String({
  pattern: 'arn:aws(-[a-z]{1,3}){0,2}:iam::\\d+:role/.*',
  minLength: 0,
  maxLength: 2048,
})

export const TimestampSchema = t.Date()

export const PolicyDetailsSchema = t.Object(
  {
    PolicyType: t.Optional(t.Intersect([PolicyTypeValuesSchema, t.Unknown()])),
    ResourceTypes: t.Optional(t.Intersect([ResourceTypeValuesListSchema, t.Unknown()])),
    ResourceLocations: t.Optional(t.Intersect([ResourceLocationListSchema, t.Unknown()])),
    TargetTags: t.Optional(t.Intersect([TargetTagListSchema, t.Unknown()])),
    Schedules: t.Optional(t.Intersect([ScheduleListSchema, t.Unknown()])),
    Parameters: t.Optional(t.Intersect([ParametersSchema, t.Unknown()])),
    EventSource: t.Optional(t.Intersect([EventSourceSchema, t.Unknown()])),
    Actions: t.Optional(t.Intersect([ActionListSchema, t.Unknown()])),
  },
  { description: ' <b>[All policy types]</b> Specifies the configuration of a lifecycle policy.' },
)

export const PolicyArnSchema = t.String({
  pattern: '^arn:aws(-[a-z]{1,3}){0,2}:dlm:[A-Za-z0-9_/.-]{0,63}:\\d+:policy/[0-9A-Za-z_-]{1,128}$',
  minLength: 0,
  maxLength: 2048,
})

export const LifecyclePolicySchema = t.Object(
  {
    PolicyId: t.Optional(t.Intersect([PolicyIdSchema, t.Unknown()])),
    Description: t.Optional(t.Intersect([PolicyDescriptionSchema, t.Unknown()])),
    State: t.Optional(t.Intersect([GettablePolicyStateValuesSchema, t.Unknown()])),
    StatusMessage: t.Optional(t.Intersect([StatusMessageSchema, t.Unknown()])),
    ExecutionRoleArn: t.Optional(t.Intersect([ExecutionRoleArnSchema, t.Unknown()])),
    DateCreated: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    DateModified: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    PolicyDetails: t.Optional(t.Intersect([PolicyDetailsSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagMapSchema, t.Unknown()])),
    PolicyArn: t.Optional(t.Intersect([PolicyArnSchema, t.Unknown()])),
  },
  {
    description:
      ' <b>[All policy types]</b> Detailed information about a snapshot, AMI, or event-based lifecycle policy.',
  },
)

export const GetLifecyclePolicyResponseSchema = t.Object({
  Policy: t.Optional(t.Intersect([LifecyclePolicySchema, t.Unknown()])),
})

export const ListTagsForResourceResponseSchema = t.Object({
  Tags: t.Optional(t.Intersect([TagMapSchema, t.Unknown()])),
})

export const TagResourceResponseSchema = t.Object({})

export const UntagResourceResponseSchema = t.Object({})

export const TagKeySchema = t.String({
  pattern: '^(?!aws:)[a-zA-Z+-=._:/]+$',
  minLength: 1,
  maxLength: 128,
})

export const UpdateLifecyclePolicyResponseSchema = t.Object({})

export const SettablePolicyStateValuesSchema = t.UnionEnum(['ENABLED', 'DISABLED'], {
  default: undefined,
})

export const CreateLifecyclePolicyRequestSchema = t.Object(
  {
    ExecutionRoleArn: t.Intersect([ExecutionRoleArnSchema, t.Unknown()]),
    Description: t.Intersect([PolicyDescriptionSchema, t.Unknown()]),
    State: t.Intersect([SettablePolicyStateValuesSchema, t.Unknown()]),
    PolicyDetails: t.Intersect([PolicyDetailsSchema, t.Unknown()]),
    Tags: t.Optional(t.Intersect([TagMapSchema, t.Unknown()])),
  },
  { title: 'CreateLifecyclePolicyRequest' },
)

export const DeleteLifecyclePolicyRequestSchema = t.Object(
  {},
  { title: 'DeleteLifecyclePolicyRequest' },
)

export const PolicyIdListSchema = t.Array(PolicyIdSchema)

export const TargetTagsFilterListSchema = t.Array(TagFilterSchema, { minItems: 1, maxItems: 50 })

export const TagsToAddFilterListSchema = t.Array(TagFilterSchema, { minItems: 0, maxItems: 50 })

export const GetLifecyclePoliciesRequestSchema = t.Object(
  {},
  { title: 'GetLifecyclePoliciesRequest' },
)

export const GetLifecyclePolicyRequestSchema = t.Object({}, { title: 'GetLifecyclePolicyRequest' })

export const ListTagsForResourceRequestSchema = t.Object(
  {},
  { title: 'ListTagsForResourceRequest' },
)

export const TagKeyListSchema = t.Array(TagKeySchema, { minItems: 1, maxItems: 200 })

export const TagResourceRequestSchema = t.Object(
  { Tags: t.Intersect([TagMapSchema, t.Unknown()]) },
  { title: 'TagResourceRequest' },
)

export const UntagResourceRequestSchema = t.Object({}, { title: 'UntagResourceRequest' })

export const UpdateLifecyclePolicyRequestSchema = t.Object(
  {
    ExecutionRoleArn: t.Optional(t.Intersect([ExecutionRoleArnSchema, t.Unknown()])),
    State: t.Optional(t.Intersect([SettablePolicyStateValuesSchema, t.Unknown()])),
    Description: t.Optional(t.Intersect([PolicyDescriptionSchema, t.Unknown()])),
    PolicyDetails: t.Optional(t.Intersect([PolicyDetailsSchema, t.Unknown()])),
  },
  { title: 'UpdateLifecyclePolicyRequest' },
)
