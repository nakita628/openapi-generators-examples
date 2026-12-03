import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const PolicyIdSchema = type('string')
  .and(/policy-[A-Za-z0-9]+/)
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))

export type PolicyId = typeof PolicyIdSchema.infer

export const CreateLifecyclePolicyResponseSchema = type({
  'PolicyId?': type(PolicyIdSchema).and(
    type('unknown').describe('The identifier of the lifecycle policy.'),
  ),
})

export type CreateLifecyclePolicyResponse = typeof CreateLifecyclePolicyResponseSchema.infer

export const PolicyTypeValuesSchema = type(
  "'EBS_SNAPSHOT_MANAGEMENT' | 'IMAGE_MANAGEMENT' | 'EVENT_BASED_POLICY'",
)

export type PolicyTypeValues = typeof PolicyTypeValuesSchema.infer

export const ResourceTypeValuesSchema = type("'VOLUME' | 'INSTANCE'")

export type ResourceTypeValues = typeof ResourceTypeValuesSchema.infer

export const ResourceTypeValuesListSchema = type(type(ResourceTypeValuesSchema).array()).and(
  type('unknown[] == 1'),
)

export type ResourceTypeValuesList = typeof ResourceTypeValuesListSchema.infer

export const ResourceLocationValuesSchema = type("'CLOUD' | 'OUTPOST'")

export type ResourceLocationValues = typeof ResourceLocationValuesSchema.infer

export const ResourceLocationListSchema = type(type(ResourceLocationValuesSchema).array()).and(
  type('unknown[] == 1'),
)

export type ResourceLocationList = typeof ResourceLocationListSchema.infer

export const StringSchema = type('string')
  .and(/[\p{all}]*/u)
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'))

export type String = typeof StringSchema.infer

export const TagSchema = type({
  Key: type(StringSchema).and(type('unknown').describe('The tag key.')),
  Value: type(StringSchema).and(type('unknown').describe('The tag value.')),
}).describe('Specifies a tag for a resource.')

export type Tag = typeof TagSchema.infer

export const TargetTagListSchema = type(type(TagSchema).array()).and(type('1 <= unknown[] <= 50'))

export type TargetTagList = typeof TargetTagListSchema.infer

export const ScheduleNameSchema = type('string')
  .and(/[0-9A-Za-z _-]+/)
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 120 || ctx.mustBe('at most 120 characters'))

export type ScheduleName = typeof ScheduleNameSchema.infer

export const CopyTagsSchema = type('boolean')

export type CopyTags = typeof CopyTagsSchema.infer

export const TagsToAddListSchema = type(type(TagSchema).array()).and(type('0 <= unknown[] <= 45'))

export type TagsToAddList = typeof TagsToAddListSchema.infer

export const VariableTagsListSchema = type(type(TagSchema).array()).and(
  type('0 <= unknown[] <= 45'),
)

export type VariableTagsList = typeof VariableTagsListSchema.infer

export const LocationValuesSchema = type("'CLOUD' | 'OUTPOST_LOCAL'")

export type LocationValues = typeof LocationValuesSchema.infer

export const IntervalSchema = type('number.integer >= 1')

export type Interval = typeof IntervalSchema.infer

export const IntervalUnitValuesSchema = type("'HOURS'")

export type IntervalUnitValues = typeof IntervalUnitValuesSchema.infer

export const TimeSchema = type('string')
  .and(/^(0[0-9]|1[0-9]|2[0-3]):[0-5][0-9]$/)
  .narrow((data, ctx) => [...data].length === 5 || ctx.mustBe('exactly 5 characters'))

export type Time = typeof TimeSchema.infer

export const TimesListSchema = type(type(TimeSchema).array()).and(type('unknown[] <= 1'))

export type TimesList = typeof TimesListSchema.infer

export const CronExpressionSchema = type('string')
  .and(/cron\([^\n]{11,100}\)/)
  .narrow((data, ctx) => [...data].length >= 17 || ctx.mustBe('at least 17 characters'))
  .narrow((data, ctx) => [...data].length <= 106 || ctx.mustBe('at most 106 characters'))

export type CronExpression = typeof CronExpressionSchema.infer

export const CreateRuleSchema = type({
  'Location?': type(LocationValuesSchema).and(
    type('unknown').describe(
      '<p> <b>[Snapshot policies only]</b> Specifies the destination for snapshots created by the policy. To create snapshots in the same Region as the source resource, specify <code>CLOUD</code>. To create snapshots on the same Outpost as the source resource, specify <code>OUTPOST_LOCAL</code>. If you omit this parameter, <code>CLOUD</code> is used by default.</p> <p>If the policy targets resources in an Amazon Web Services Region, then you must create snapshots in the same Region as the source resource. If the policy targets resources on an Outpost, then you can create snapshots on the same Outpost as the source resource, or in the Region of that Outpost.</p>',
    ),
  ),
  'Interval?': type(IntervalSchema).and(
    type('unknown').describe(
      'The interval between snapshots. The supported values are 1, 2, 3, 4, 6, 8, 12, and 24.',
    ),
  ),
  'IntervalUnit?': type(IntervalUnitValuesSchema).and(
    type('unknown').describe('The interval unit.'),
  ),
  'Times?': type(TimesListSchema).and(
    type('unknown').describe(
      '<p>The time, in UTC, to start the operation. The supported format is hh:mm.</p> <p>The operation occurs within a one-hour window following the specified time. If you do not specify a time, Amazon Data Lifecycle Manager selects a time within the next 24 hours.</p>',
    ),
  ),
  'CronExpression?': type(CronExpressionSchema).and(
    type('unknown').describe(
      'The schedule, as a Cron expression. The schedule interval must be between 1 hour and 1 year. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/events/ScheduledEvents.html#CronExpressions">Cron expressions</a> in the <i>Amazon CloudWatch User Guide</i>.',
    ),
  ),
}).describe(
  '<p> <b>[Snapshot and AMI policies only]</b> Specifies when the policy should create snapshots or AMIs.</p> <note> <ul> <li> <p>You must specify either <b>CronExpression</b>, or <b>Interval</b>, <b>IntervalUnit</b>, and <b>Times</b>.</p> </li> <li> <p>If you need to specify an <a>ArchiveRule</a> for the schedule, then you must specify a creation frequency of at least 28 days.</p> </li> </ul> </note>',
)

export type CreateRule = typeof CreateRuleSchema.infer

export const StandardTierRetainRuleCountSchema = type(
  'number.integer >= 0 & number.integer <= 1000',
)

export type StandardTierRetainRuleCount = typeof StandardTierRetainRuleCountSchema.infer

export const StandardTierRetainRuleIntervalSchema = type('number.integer >= 0')

export type StandardTierRetainRuleInterval = typeof StandardTierRetainRuleIntervalSchema.infer

export const RetentionIntervalUnitValuesSchema = type("'DAYS' | 'WEEKS' | 'MONTHS' | 'YEARS'")

export type RetentionIntervalUnitValues = typeof RetentionIntervalUnitValuesSchema.infer

export const RetainRuleSchema = type({
  'Count?': type(StandardTierRetainRuleCountSchema).and(
    type('unknown').describe(
      'The number of snapshots to retain for each volume, up to a maximum of 1000. For example if you want to retain a maximum of three snapshots, specify <code>3</code>. When the fourth snapshot is created, the oldest retained snapshot is deleted, or it is moved to the archive tier if you have specified an <a>ArchiveRule</a>.',
    ),
  ),
  'Interval?': type(StandardTierRetainRuleIntervalSchema).and(
    type('unknown').describe(
      'The amount of time to retain each snapshot. The maximum is 100 years. This is equivalent to 1200 months, 5200 weeks, or 36500 days.',
    ),
  ),
  'IntervalUnit?': type(RetentionIntervalUnitValuesSchema).and(
    type('unknown').describe(
      'The unit of time for time-based retention. For example, to retain snapshots for 3 months, specify <code>Interval=3</code> and <code>IntervalUnit=MONTHS</code>. Once the snapshot has been retained for 3 months, it is deleted, or it is moved to the archive tier if you have specified an <a>ArchiveRule</a>.',
    ),
  ),
}).describe(
  '<p> <b>[Snapshot and AMI policies only]</b> Specifies a retention rule for snapshots created by snapshot policies, or for AMIs created by AMI policies.</p> <note> <p>For snapshot policies that have an <a>ArchiveRule</a>, this retention rule applies to standard tier retention. When the retention threshold is met, snapshots are moved from the standard to the archive tier.</p> <p>For snapshot policies that do not have an <b>ArchiveRule</b>, snapshots are permanently deleted when this retention threshold is met.</p> </note> <p>You can retain snapshots based on either a count or a time interval.</p> <ul> <li> <p> <b>Count-based retention</b> </p> <p>You must specify <b>Count</b>. If you specify an <a>ArchiveRule</a> for the schedule, then you can specify a retention count of <code>0</code> to archive snapshots immediately after creation. If you specify a <a>FastRestoreRule</a>, <a>ShareRule</a>, or a <a>CrossRegionCopyRule</a>, then you must specify a retention count of <code>1</code> or more.</p> </li> <li> <p> <b>Age-based retention</b> </p> <p>You must specify <b>Interval</b> and <b>IntervalUnit</b>. If you specify an <a>ArchiveRule</a> for the schedule, then you can specify a retention interval of <code>0</code> days to archive snapshots immediately after creation. If you specify a <a>FastRestoreRule</a>, <a>ShareRule</a>, or a <a>CrossRegionCopyRule</a>, then you must specify a retention interval of <code>1</code> day or more.</p> </li> </ul>',
)

export type RetainRule = typeof RetainRuleSchema.infer

export const CountSchema = type('number.integer >= 1 & number.integer <= 1000')

export type Count = typeof CountSchema.infer

export const AvailabilityZoneSchema = type('string')
  .and(/([a-z]+-){2,3}\d[a-z]/)
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 16 || ctx.mustBe('at most 16 characters'))

export type AvailabilityZone = typeof AvailabilityZoneSchema.infer

export const AvailabilityZoneListSchema = type(type(AvailabilityZoneSchema).array()).and(
  type('1 <= unknown[] <= 10'),
)

export type AvailabilityZoneList = typeof AvailabilityZoneListSchema.infer

export const FastRestoreRuleSchema = type({
  'Count?': type(CountSchema).and(
    type('unknown').describe('The number of snapshots to be enabled with fast snapshot restore.'),
  ),
  'Interval?': type(IntervalSchema).and(
    type('unknown').describe(
      'The amount of time to enable fast snapshot restore. The maximum is 100 years. This is equivalent to 1200 months, 5200 weeks, or 36500 days.',
    ),
  ),
  'IntervalUnit?': type(RetentionIntervalUnitValuesSchema).and(
    type('unknown').describe('The unit of time for enabling fast snapshot restore.'),
  ),
  AvailabilityZones: type(AvailabilityZoneListSchema).and(
    type('unknown').describe('The Availability Zones in which to enable fast snapshot restore.'),
  ),
}).describe(
  ' <b>[Snapshot policies only]</b> Specifies a rule for enabling fast snapshot restore for snapshots created by snapshot policies. You can enable fast snapshot restore based on either a count or a time interval.',
)

export type FastRestoreRule = typeof FastRestoreRuleSchema.infer

export const TargetRegionSchema = type('string')
  .and(/([a-z]+-){2,3}\d/)
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 16 || ctx.mustBe('at most 16 characters'))

export type TargetRegion = typeof TargetRegionSchema.infer

export const TargetSchema = type('string')
  .and(/^[\w:\-\/\*]+$/)
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))

export type Target = typeof TargetSchema.infer

export const EncryptedSchema = type('boolean')

export type Encrypted = typeof EncryptedSchema.infer

export const CmkArnSchema = type('string')
  .and(/arn:aws(-[a-z]{1,3}){0,2}:kms:([a-z]+-){2,3}\d:\d+:key\/.*/)
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))

export type CmkArn = typeof CmkArnSchema.infer

export const CopyTagsNullableSchema = type('boolean')

export type CopyTagsNullable = typeof CopyTagsNullableSchema.infer

export const CrossRegionCopyRetainRuleSchema = type({
  'Interval?': type(IntervalSchema).and(
    type('unknown').describe(
      'The amount of time to retain a cross-Region snapshot or AMI copy. The maximum is 100 years. This is equivalent to 1200 months, 5200 weeks, or 36500 days.',
    ),
  ),
  'IntervalUnit?': type(RetentionIntervalUnitValuesSchema).and(
    type('unknown').describe(
      'The unit of time for time-based retention. For example, to retain a cross-Region copy for 3 months, specify <code>Interval=3</code> and <code>IntervalUnit=MONTHS</code>.',
    ),
  ),
}).describe(
  'Specifies a retention rule for cross-Region snapshot copies created by snapshot or event-based policies, or cross-Region AMI copies created by AMI policies. After the retention period expires, the cross-Region copy is deleted.',
)

export type CrossRegionCopyRetainRule = typeof CrossRegionCopyRetainRuleSchema.infer

export const CrossRegionCopyDeprecateRuleSchema = type({
  'Interval?': type(IntervalSchema).and(
    type('unknown').describe(
      "The period after which to deprecate the cross-Region AMI copies. The period must be less than or equal to the cross-Region AMI copy retention period, and it can't be greater than 10 years. This is equivalent to 120 months, 520 weeks, or 3650 days.",
    ),
  ),
  'IntervalUnit?': type(RetentionIntervalUnitValuesSchema).and(
    type('unknown').describe(
      'The unit of time in which to measure the <b>Interval</b>. For example, to deprecate a cross-Region AMI copy after 3 months, specify <code>Interval=3</code> and <code>IntervalUnit=MONTHS</code>.',
    ),
  ),
}).describe(
  ' <b>[AMI policies only]</b> Specifies an AMI deprecation rule for cross-Region AMI copies created by an AMI policy.',
)

export type CrossRegionCopyDeprecateRule = typeof CrossRegionCopyDeprecateRuleSchema.infer

export const CrossRegionCopyRuleSchema = type({
  'TargetRegion?': type(TargetRegionSchema).and(
    type('unknown').describe(
      '<note> <p>Avoid using this parameter when creating new policies. Instead, use <b>Target</b> to specify a target Region or a target Outpost for snapshot copies.</p> <p>For policies created before the <b>Target</b> parameter was introduced, this parameter indicates the target Region for snapshot copies.</p> </note>',
    ),
  ),
  'Target?': type(TargetSchema).and(
    type('unknown').describe(
      '<p>The target Region or the Amazon Resource Name (ARN) of the target Outpost for the snapshot copies.</p> <p>Use this parameter instead of <b>TargetRegion</b>. Do not specify both.</p>',
    ),
  ),
  Encrypted: type(EncryptedSchema).and(
    type('unknown').describe(
      'To encrypt a copy of an unencrypted snapshot if encryption by default is not enabled, enable encryption using this parameter. Copies of encrypted snapshots are encrypted, even if this parameter is false or if encryption by default is not enabled.',
    ),
  ),
  'CmkArn?': type(CmkArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the KMS key to use for EBS encryption. If this parameter is not specified, the default KMS key for the account is used.',
    ),
  ),
  'CopyTags?': type(CopyTagsNullableSchema).and(
    type('unknown').describe(
      'Indicates whether to copy all user-defined tags from the source snapshot or AMI to the cross-Region copy.',
    ),
  ),
  'RetainRule?': type(CrossRegionCopyRetainRuleSchema).and(
    type('unknown').describe(
      'The retention rule that indicates how long the cross-Region snapshot or AMI copies are to be retained in the destination Region.',
    ),
  ),
  'DeprecateRule?': type(CrossRegionCopyDeprecateRuleSchema).and(
    type('unknown').describe(
      ' <b>[AMI policies only]</b> The AMI deprecation rule for cross-Region AMI copies created by the rule.',
    ),
  ),
}).describe(
  '<p> <b>[Snapshot and AMI policies only]</b> Specifies a cross-Region copy rule for snapshot and AMI policies.</p> <note> <p>To specify a cross-Region copy action for event-based polices, use <a>CrossRegionCopyAction</a>.</p> </note>',
)

export type CrossRegionCopyRule = typeof CrossRegionCopyRuleSchema.infer

export const CrossRegionCopyRulesSchema = type(type(CrossRegionCopyRuleSchema).array()).and(
  type('0 <= unknown[] <= 3'),
)

export type CrossRegionCopyRules = typeof CrossRegionCopyRulesSchema.infer

export const AwsAccountIdSchema = type('string')
  .and(/^[0-9]{12}$/)
  .narrow((data, ctx) => [...data].length === 12 || ctx.mustBe('exactly 12 characters'))

export type AwsAccountId = typeof AwsAccountIdSchema.infer

export const ShareTargetAccountListSchema = type(type(AwsAccountIdSchema).array()).and(
  type('unknown[] >= 1'),
)

export type ShareTargetAccountList = typeof ShareTargetAccountListSchema.infer

export const ShareRuleSchema = type({
  TargetAccounts: type(ShareTargetAccountListSchema).and(
    type('unknown').describe(
      'The IDs of the Amazon Web Services accounts with which to share the snapshots.',
    ),
  ),
  'UnshareInterval?': type(IntervalSchema).and(
    type('unknown').describe(
      'The period after which snapshots that are shared with other Amazon Web Services accounts are automatically unshared.',
    ),
  ),
  'UnshareIntervalUnit?': type(RetentionIntervalUnitValuesSchema).and(
    type('unknown').describe('The unit of time for the automatic unsharing interval.'),
  ),
}).describe(
  ' <b>[Snapshot policies only]</b> Specifies a rule for sharing snapshots across Amazon Web Services accounts.',
)

export type ShareRule = typeof ShareRuleSchema.infer

export const ShareRulesSchema = type(type(ShareRuleSchema).array()).and(type('0 <= unknown[] <= 1'))

export type ShareRules = typeof ShareRulesSchema.infer

export const DeprecateRuleSchema = type({
  'Count?': type(CountSchema).and(
    type('unknown').describe(
      "If the schedule has a count-based retention rule, this parameter specifies the number of oldest AMIs to deprecate. The count must be less than or equal to the schedule's retention count, and it can't be greater than 1000.",
    ),
  ),
  'Interval?': type(IntervalSchema).and(
    type('unknown').describe(
      "If the schedule has an age-based retention rule, this parameter specifies the period after which to deprecate AMIs created by the schedule. The period must be less than or equal to the schedule's retention period, and it can't be greater than 10 years. This is equivalent to 120 months, 520 weeks, or 3650 days.",
    ),
  ),
  'IntervalUnit?': type(RetentionIntervalUnitValuesSchema).and(
    type('unknown').describe('The unit of time in which to measure the <b>Interval</b>.'),
  ),
}).describe(
  '<p> <b>[AMI policies only]</b> Specifies an AMI deprecation rule for AMIs created by an AMI lifecycle policy.</p> <p>For age-based schedules, you must specify <b>Interval</b> and <b>IntervalUnit</b>. For count-based schedules, you must specify <b>Count</b>.</p>',
)

export type DeprecateRule = typeof DeprecateRuleSchema.infer

export const RetentionArchiveTierSchema = type({
  'Count?': type(CountSchema).and(
    type('unknown').describe(
      'The maximum number of snapshots to retain in the archive storage tier for each volume. The count must ensure that each snapshot remains in the archive tier for at least 90 days. For example, if the schedule creates snapshots every 30 days, you must specify a count of 3 or more to ensure that each snapshot is archived for at least 90 days.',
    ),
  ),
  'Interval?': type(IntervalSchema).and(
    type('unknown').describe(
      'Specifies the period of time to retain snapshots in the archive tier. After this period expires, the snapshot is permanently deleted.',
    ),
  ),
  'IntervalUnit?': type(RetentionIntervalUnitValuesSchema).and(
    type('unknown').describe(
      'The unit of time in which to measure the <b>Interval</b>. For example, to retain a snapshots in the archive tier for 6 months, specify <code>Interval=6</code> and <code>IntervalUnit=MONTHS</code>.',
    ),
  ),
}).describe(
  '<p> <b>[Snapshot policies only]</b> Describes the retention rule for archived snapshots. Once the archive retention threshold is met, the snapshots are permanently deleted from the archive tier.</p> <note> <p>The archive retention rule must retain snapshots in the archive tier for a minimum of 90 days.</p> </note> <p>For <b>count-based schedules</b>, you must specify <b>Count</b>. For <b>age-based schedules</b>, you must specify <b>Interval</b> and <b> IntervalUnit</b>.</p> <p>For more information about using snapshot archiving, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/snapshot-ami-policy.html#dlm-archive">Considerations for snapshot lifecycle policies</a>.</p>',
)

export type RetentionArchiveTier = typeof RetentionArchiveTierSchema.infer

export const ArchiveRetainRuleSchema = type({
  RetentionArchiveTier: type(RetentionArchiveTierSchema).and(
    type('unknown').describe(
      'Information about retention period in the Amazon EBS Snapshots Archive. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/WindowsGuide/snapshot-archive.html">Archive Amazon EBS snapshots</a>.',
    ),
  ),
}).describe(
  ' <b>[Snapshot policies only]</b> Specifies information about the archive storage tier retention period.',
)

export type ArchiveRetainRule = typeof ArchiveRetainRuleSchema.infer

export const ArchiveRuleSchema = type({
  RetainRule: type(ArchiveRetainRuleSchema).and(
    type('unknown').describe(
      'Information about the retention period for the snapshot archiving rule.',
    ),
  ),
}).describe(' <b>[Snapshot policies only]</b> Specifies a snapshot archiving rule for a schedule.')

export type ArchiveRule = typeof ArchiveRuleSchema.infer

export const ScheduleSchema = type({
  'Name?': type(ScheduleNameSchema).and(type('unknown').describe('The name of the schedule.')),
  'CopyTags?': type(CopyTagsSchema).and(
    type('unknown').describe(
      'Copy all user-defined tags on a source volume to snapshots of the volume created by this policy.',
    ),
  ),
  'TagsToAdd?': type(TagsToAddListSchema).and(
    type('unknown').describe(
      'The tags to apply to policy-created resources. These user-defined tags are in addition to the Amazon Web Services-added lifecycle tags.',
    ),
  ),
  'VariableTags?': type(VariableTagsListSchema).and(
    type('unknown').describe(
      ' <b>[AMI policies and snapshot policies that target instances only]</b> A collection of key/value pairs with values determined dynamically when the policy is executed. Keys may be any valid Amazon EC2 tag key. Values must be in one of the two following formats: <code>$(instance-id)</code> or <code>$(timestamp)</code>. Variable tags are only valid for EBS Snapshot Management – Instance policies.',
    ),
  ),
  'CreateRule?': type(CreateRuleSchema).and(type('unknown').describe('The creation rule.')),
  'RetainRule?': type(RetainRuleSchema).and(
    type('unknown').describe('The retention rule for snapshots or AMIs created by the policy.'),
  ),
  'FastRestoreRule?': type(FastRestoreRuleSchema).and(
    type('unknown').describe(
      ' <b>[Snapshot policies only]</b> The rule for enabling fast snapshot restore.',
    ),
  ),
  'CrossRegionCopyRules?': type(CrossRegionCopyRulesSchema).and(
    type('unknown').describe(
      "<p>Specifies a rule for copying snapshots or AMIs across regions.</p> <note> <p>You can't specify cross-Region copy rules for policies that create snapshots on an Outpost. If the policy creates snapshots in a Region, then snapshots can be copied to up to three Regions or Outposts.</p> </note>",
    ),
  ),
  'ShareRules?': type(ShareRulesSchema).and(
    type('unknown').describe(
      ' <b>[Snapshot policies only]</b> The rule for sharing snapshots with other Amazon Web Services accounts.',
    ),
  ),
  'DeprecateRule?': type(DeprecateRuleSchema).and(
    type('unknown').describe(
      ' <b>[AMI policies only]</b> The AMI deprecation rule for the schedule.',
    ),
  ),
  'ArchiveRule?': type(ArchiveRuleSchema).and(
    type('unknown').describe(
      '<p> <b>[Snapshot policies that target volumes only]</b> The snapshot archiving rule for the schedule. When you specify an archiving rule, snapshots are automatically moved from the standard tier to the archive tier once the schedule\'s retention threshold is met. Snapshots are then retained in the archive tier for the archive retention period that you specify. </p> <p>For more information about using snapshot archiving, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/snapshot-ami-policy.html#dlm-archive">Considerations for snapshot lifecycle policies</a>.</p>',
    ),
  ),
}).describe(
  ' <b>[Snapshot and AMI policies only]</b> Specifies a schedule for a snapshot or AMI lifecycle policy.',
)

export type Schedule = typeof ScheduleSchema.infer

export const ScheduleListSchema = type(type(ScheduleSchema).array()).and(
  type('1 <= unknown[] <= 4'),
)

export type ScheduleList = typeof ScheduleListSchema.infer

export const ExcludeBootVolumeSchema = type('boolean')

export type ExcludeBootVolume = typeof ExcludeBootVolumeSchema.infer

export const NoRebootSchema = type('boolean')

export type NoReboot = typeof NoRebootSchema.infer

export const ExcludeDataVolumeTagListSchema = type(type(TagSchema).array()).and(
  type('0 <= unknown[] <= 50'),
)

export type ExcludeDataVolumeTagList = typeof ExcludeDataVolumeTagListSchema.infer

export const ParametersSchema = type({
  'ExcludeBootVolume?': type(ExcludeBootVolumeSchema).and(
    type('unknown').describe(
      ' <b>[Snapshot policies that target instances only]</b> Indicates whether to exclude the root volume from multi-volume snapshot sets. The default is <code>false</code>. If you specify <code>true</code>, then the root volumes attached to targeted instances will be excluded from the multi-volume snapshot sets created by the policy.',
    ),
  ),
  'NoReboot?': type(NoRebootSchema).and(
    type('unknown').describe(
      ' <b>[AMI policies only]</b> Indicates whether targeted instances are rebooted when the lifecycle policy runs. <code>true</code> indicates that targeted instances are not rebooted when the policy runs. <code>false</code> indicates that target instances are rebooted when the policy runs. The default is <code>true</code> (instances are not rebooted).',
    ),
  ),
  'ExcludeDataVolumeTags?': type(ExcludeDataVolumeTagListSchema).and(
    type('unknown').describe(
      '<p> <b>[Snapshot policies that target instances only]</b> The tags used to identify data (non-root) volumes to exclude from multi-volume snapshot sets.</p> <p>If you create a snapshot lifecycle policy that targets instances and you specify tags for this parameter, then data volumes with the specified tags that are attached to targeted instances will be excluded from the multi-volume snapshot sets created by the policy.</p>',
    ),
  ),
}).describe(
  '<p> <b>[Snapshot and AMI policies only]</b> Specifies optional parameters for snapshot and AMI policies. The set of valid parameters depends on the combination of policy type and target resource type.</p> <p>If you choose to exclude boot volumes and you specify tags that consequently exclude all of the additional data volumes attached to an instance, then Amazon Data Lifecycle Manager will not create any snapshots for the affected instance, and it will emit a <code>SnapshotsCreateFailed</code> Amazon CloudWatch metric. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/monitor-dlm-cw-metrics.html">Monitor your policies using Amazon CloudWatch</a>.</p>',
)

export type Parameters = typeof ParametersSchema.infer

export const EventSourceValuesSchema = type("'MANAGED_CWE'")

export type EventSourceValues = typeof EventSourceValuesSchema.infer

export const EventTypeValuesSchema = type("'shareSnapshot'")

export type EventTypeValues = typeof EventTypeValuesSchema.infer

export const SnapshotOwnerListSchema = type(type(AwsAccountIdSchema).array()).and(
  type('0 <= unknown[] <= 50'),
)

export type SnapshotOwnerList = typeof SnapshotOwnerListSchema.infer

export const DescriptionRegexSchema = type('string')
  .and(/[\p{all}]*/u)
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))

export type DescriptionRegex = typeof DescriptionRegexSchema.infer

export const EventParametersSchema = type({
  EventType: type(EventTypeValuesSchema).and(
    type('unknown').describe(
      'The type of event. Currently, only snapshot sharing events are supported.',
    ),
  ),
  SnapshotOwner: type(SnapshotOwnerListSchema).and(
    type('unknown').describe(
      'The IDs of the Amazon Web Services accounts that can trigger policy by sharing snapshots with your account. The policy only runs if one of the specified Amazon Web Services accounts shares a snapshot with your account.',
    ),
  ),
  DescriptionRegex: type(DescriptionRegexSchema).and(
    type('unknown').describe(
      '<p>The snapshot description that can trigger the policy. The description pattern is specified using a regular expression. The policy runs only if a snapshot with a description that matches the specified pattern is shared with your account.</p> <p>For example, specifying <code>^.*Created for policy: policy-1234567890abcdef0.*$</code> configures the policy to run only if snapshots created by policy <code>policy-1234567890abcdef0</code> are shared with your account.</p>',
    ),
  ),
}).describe(
  ' <b>[Event-based policies only]</b> Specifies an event that activates an event-based policy.',
)

export type EventParameters = typeof EventParametersSchema.infer

export const EventSourceSchema = type({
  Type: type(EventSourceValuesSchema).and(
    type('unknown').describe(
      'The source of the event. Currently only managed CloudWatch Events rules are supported.',
    ),
  ),
  'Parameters?': type(EventParametersSchema).and(
    type('unknown').describe('Information about the event.'),
  ),
}).describe(
  ' <b>[Event-based policies only]</b> Specifies an event that activates an event-based policy.',
)

export type EventSource = typeof EventSourceSchema.infer

export const ActionNameSchema = type('string')
  .and(/[0-9A-Za-z _-]+/)
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 120 || ctx.mustBe('at most 120 characters'))

export type ActionName = typeof ActionNameSchema.infer

export const EncryptionConfigurationSchema = type({
  Encrypted: type(EncryptedSchema).and(
    type('unknown').describe(
      'To encrypt a copy of an unencrypted snapshot when encryption by default is not enabled, enable encryption using this parameter. Copies of encrypted snapshots are encrypted, even if this parameter is false or when encryption by default is not enabled.',
    ),
  ),
  'CmkArn?': type(CmkArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the KMS key to use for EBS encryption. If this parameter is not specified, the default KMS key for the account is used.',
    ),
  ),
}).describe(
  ' <b>[Event-based policies only]</b> Specifies the encryption settings for cross-Region snapshot copies created by event-based policies.',
)

export type EncryptionConfiguration = typeof EncryptionConfigurationSchema.infer

export const CrossRegionCopyActionSchema = type({
  Target: type(TargetSchema).and(type('unknown').describe('The target Region.')),
  EncryptionConfiguration: type(EncryptionConfigurationSchema).and(
    type('unknown').describe('The encryption settings for the copied snapshot.'),
  ),
  'RetainRule?': CrossRegionCopyRetainRuleSchema,
}).describe(
  '<p> <b>[Event-based policies only]</b> Specifies a cross-Region copy action for event-based policies.</p> <note> <p>To specify a cross-Region copy rule for snapshot and AMI policies, use <a>CrossRegionCopyRule</a>.</p> </note>',
)

export type CrossRegionCopyAction = typeof CrossRegionCopyActionSchema.infer

export const CrossRegionCopyActionListSchema = type(type(CrossRegionCopyActionSchema).array()).and(
  type('0 <= unknown[] <= 3'),
)

export type CrossRegionCopyActionList = typeof CrossRegionCopyActionListSchema.infer

export const ActionSchema = type({
  Name: type(ActionNameSchema).and(type('unknown').describe('A descriptive name for the action.')),
  CrossRegionCopy: type(CrossRegionCopyActionListSchema).and(
    type('unknown').describe('The rule for copying shared snapshots across Regions.'),
  ),
}).describe(' <b>[Event-based policies only]</b> Specifies an action for an event-based policy.')

export type Action = typeof ActionSchema.infer

export const ActionListSchema = type(type(ActionSchema).array()).and(type('unknown[] == 1'))

export type ActionList = typeof ActionListSchema.infer

export const TagValueSchema = type('string')
  .and(/[\p{all}]*/u)
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type TagValue = typeof TagValueSchema.infer

export const InvalidRequestExceptionSchema = type('unknown')

export type InvalidRequestException = typeof InvalidRequestExceptionSchema.infer

export const LimitExceededExceptionSchema = type('unknown')

export type LimitExceededException = typeof LimitExceededExceptionSchema.infer

export const InternalServerExceptionSchema = type('unknown')

export type InternalServerException = typeof InternalServerExceptionSchema.infer

export const DeleteLifecyclePolicyResponseSchema = type({})

export type DeleteLifecyclePolicyResponse = typeof DeleteLifecyclePolicyResponseSchema.infer

export const ResourceNotFoundExceptionSchema = type('unknown')

export type ResourceNotFoundException = typeof ResourceNotFoundExceptionSchema.infer

export const PolicyDescriptionSchema = type('string')
  .and(/[0-9A-Za-z _-]+/)
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'))

export type PolicyDescription = typeof PolicyDescriptionSchema.infer

export const GettablePolicyStateValuesSchema = type("'ENABLED' | 'DISABLED' | 'ERROR'")

export type GettablePolicyStateValues = typeof GettablePolicyStateValuesSchema.infer

export const TagMapSchema = type({ '[string]': TagValueSchema })

export type TagMap = typeof TagMapSchema.infer

export const LifecyclePolicySummarySchema = type({
  'PolicyId?': type(PolicyIdSchema).and(
    type('unknown').describe('The identifier of the lifecycle policy.'),
  ),
  'Description?': type(PolicyDescriptionSchema).and(
    type('unknown').describe('The description of the lifecycle policy.'),
  ),
  'State?': type(GettablePolicyStateValuesSchema).and(
    type('unknown').describe('The activation state of the lifecycle policy.'),
  ),
  'Tags?': type(TagMapSchema).and(type('unknown').describe('The tags.')),
  'PolicyType?': type(PolicyTypeValuesSchema).and(
    type('unknown').describe(
      'The type of policy. <code>EBS_SNAPSHOT_MANAGEMENT</code> indicates that the policy manages the lifecycle of Amazon EBS snapshots. <code>IMAGE_MANAGEMENT</code> indicates that the policy manages the lifecycle of EBS-backed AMIs. <code>EVENT_BASED_POLICY</code> indicates that the policy automates cross-account snapshot copies for snapshots that are shared with your account.',
    ),
  ),
}).describe('Summary information about a lifecycle policy.')

export type LifecyclePolicySummary = typeof LifecyclePolicySummarySchema.infer

export const LifecyclePolicySummaryListSchema = type(LifecyclePolicySummarySchema).array()

export type LifecyclePolicySummaryList = typeof LifecyclePolicySummaryListSchema.infer

export const GetLifecyclePoliciesResponseSchema = type({
  'Policies?': type(LifecyclePolicySummaryListSchema).and(
    type('unknown').describe('Summary information about the lifecycle policies.'),
  ),
})

export type GetLifecyclePoliciesResponse = typeof GetLifecyclePoliciesResponseSchema.infer

export const TagFilterSchema = type('string')
  .and(/[\p{all}]*/u)
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type TagFilter = typeof TagFilterSchema.infer

export const StatusMessageSchema = type('string')
  .and(/[\p{all}]*/u)
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'))

export type StatusMessage = typeof StatusMessageSchema.infer

export const ExecutionRoleArnSchema = type('string')
  .and(/arn:aws(-[a-z]{1,3}){0,2}:iam::\d+:role\/.*/)
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))

export type ExecutionRoleArn = typeof ExecutionRoleArnSchema.infer

export const TimestampSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
)

export type Timestamp = typeof TimestampSchema.infer

export const PolicyDetailsSchema = type({
  'PolicyType?': type(PolicyTypeValuesSchema).and(
    type('unknown').describe(
      '<p> <b>[All policy types]</b> The valid target resource types and actions a policy can manage. Specify <code>EBS_SNAPSHOT_MANAGEMENT</code> to create a lifecycle policy that manages the lifecycle of Amazon EBS snapshots. Specify <code>IMAGE_MANAGEMENT</code> to create a lifecycle policy that manages the lifecycle of EBS-backed AMIs. Specify <code>EVENT_BASED_POLICY </code> to create an event-based policy that performs specific actions when a defined event occurs in your Amazon Web Services account.</p> <p>The default is <code>EBS_SNAPSHOT_MANAGEMENT</code>.</p>',
    ),
  ),
  'ResourceTypes?': type(ResourceTypeValuesListSchema).and(
    type('unknown').describe(
      ' <b>[Snapshot policies only]</b> The target resource type for snapshot and AMI lifecycle policies. Use <code>VOLUME </code>to create snapshots of individual volumes or use <code>INSTANCE</code> to create multi-volume snapshots from the volumes for an instance.',
    ),
  ),
  'ResourceLocations?': type(ResourceLocationListSchema).and(
    type('unknown').describe(
      '<p> <b>[Snapshot and AMI policies only]</b> The location of the resources to backup. If the source resources are located in an Amazon Web Services Region, specify <code>CLOUD</code>. If the source resources are located on an Outpost in your account, specify <code>OUTPOST</code>.</p> <p>If you specify <code>OUTPOST</code>, Amazon Data Lifecycle Manager backs up all resources of the specified type with matching target tags across all of the Outposts in your account.</p>',
    ),
  ),
  'TargetTags?': type(TargetTagListSchema).and(
    type('unknown').describe(
      ' <b>[Snapshot and AMI policies only]</b> The single tag that identifies targeted resources for this policy.',
    ),
  ),
  'Schedules?': type(ScheduleListSchema).and(
    type('unknown').describe(
      ' <b>[Snapshot and AMI policies only]</b> The schedules of policy-defined actions for snapshot and AMI lifecycle policies. A policy can have up to four schedules—one mandatory schedule and up to three optional schedules.',
    ),
  ),
  'Parameters?': type(ParametersSchema).and(
    type('unknown').describe(
      "<p> <b>[Snapshot and AMI policies only]</b> A set of optional parameters for snapshot and AMI lifecycle policies. </p> <note> <p>If you are modifying a policy that was created or previously modified using the Amazon Data Lifecycle Manager console, then you must include this parameter and specify either the default values or the new values that you require. You can't omit this parameter or set its values to null.</p> </note>",
    ),
  ),
  'EventSource?': type(EventSourceSchema).and(
    type('unknown').describe(
      ' <b>[Event-based policies only]</b> The event that activates the event-based policy.',
    ),
  ),
  'Actions?': type(ActionListSchema).and(
    type('unknown').describe(
      ' <b>[Event-based policies only]</b> The actions to be performed when the event-based policy is activated. You can specify only one action per policy.',
    ),
  ),
}).describe(' <b>[All policy types]</b> Specifies the configuration of a lifecycle policy.')

export type PolicyDetails = typeof PolicyDetailsSchema.infer

export const PolicyArnSchema = type('string')
  .and(/^arn:aws(-[a-z]{1,3}){0,2}:dlm:[A-Za-z0-9_\/.-]{0,63}:\d+:policy\/[0-9A-Za-z_-]{1,128}$/)
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))

export type PolicyArn = typeof PolicyArnSchema.infer

export const LifecyclePolicySchema = type({
  'PolicyId?': type(PolicyIdSchema).and(
    type('unknown').describe('The identifier of the lifecycle policy.'),
  ),
  'Description?': type(PolicyDescriptionSchema).and(
    type('unknown').describe('The description of the lifecycle policy.'),
  ),
  'State?': type(GettablePolicyStateValuesSchema).and(
    type('unknown').describe('The activation state of the lifecycle policy.'),
  ),
  'StatusMessage?': type(StatusMessageSchema).and(
    type('unknown').describe('The description of the status.'),
  ),
  'ExecutionRoleArn?': type(ExecutionRoleArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the IAM role used to run the operations specified by the lifecycle policy.',
    ),
  ),
  'DateCreated?': type(TimestampSchema).and(
    type('unknown').describe('The local date and time when the lifecycle policy was created.'),
  ),
  'DateModified?': type(TimestampSchema).and(
    type('unknown').describe(
      'The local date and time when the lifecycle policy was last modified.',
    ),
  ),
  'PolicyDetails?': type(PolicyDetailsSchema).and(
    type('unknown').describe('The configuration of the lifecycle policy'),
  ),
  'Tags?': type(TagMapSchema).and(type('unknown').describe('The tags.')),
  'PolicyArn?': type(PolicyArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the policy.'),
  ),
}).describe(
  ' <b>[All policy types]</b> Detailed information about a snapshot, AMI, or event-based lifecycle policy.',
)

export type LifecyclePolicy = typeof LifecyclePolicySchema.infer

export const GetLifecyclePolicyResponseSchema = type({
  'Policy?': type(LifecyclePolicySchema).and(
    type('unknown').describe('Detailed information about the lifecycle policy.'),
  ),
})

export type GetLifecyclePolicyResponse = typeof GetLifecyclePolicyResponseSchema.infer

export const ListTagsForResourceResponseSchema = type({
  'Tags?': type(TagMapSchema).and(type('unknown').describe('Information about the tags.')),
})

export type ListTagsForResourceResponse = typeof ListTagsForResourceResponseSchema.infer

export const TagResourceResponseSchema = type({})

export type TagResourceResponse = typeof TagResourceResponseSchema.infer

export const UntagResourceResponseSchema = type({})

export type UntagResourceResponse = typeof UntagResourceResponseSchema.infer

export const TagKeySchema = type('string')
  .and(/^(?!aws:)[a-zA-Z+-=._:\/]+$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))

export type TagKey = typeof TagKeySchema.infer

export const UpdateLifecyclePolicyResponseSchema = type({})

export type UpdateLifecyclePolicyResponse = typeof UpdateLifecyclePolicyResponseSchema.infer

export const SettablePolicyStateValuesSchema = type("'ENABLED' | 'DISABLED'")

export type SettablePolicyStateValues = typeof SettablePolicyStateValuesSchema.infer

export const CreateLifecyclePolicyRequestSchema = type({
  ExecutionRoleArn: type(ExecutionRoleArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the IAM role used to run the operations specified by the lifecycle policy.',
    ),
  ),
  Description: type(PolicyDescriptionSchema).and(
    type('unknown').describe(
      'A description of the lifecycle policy. The characters ^[0-9A-Za-z _-]+$ are supported.',
    ),
  ),
  State: type(SettablePolicyStateValuesSchema).and(
    type('unknown').describe(
      'The desired activation state of the lifecycle policy after creation.',
    ),
  ),
  PolicyDetails: type(PolicyDetailsSchema).and(
    type('unknown').describe('The configuration details of the lifecycle policy.'),
  ),
  'Tags?': type(TagMapSchema).and(
    type('unknown').describe('The tags to apply to the lifecycle policy during creation.'),
  ),
})

export type CreateLifecyclePolicyRequest = typeof CreateLifecyclePolicyRequestSchema.infer

export const DeleteLifecyclePolicyRequestSchema = type({})

export type DeleteLifecyclePolicyRequest = typeof DeleteLifecyclePolicyRequestSchema.infer

export const PolicyIdListSchema = type(PolicyIdSchema).array()

export type PolicyIdList = typeof PolicyIdListSchema.infer

export const TargetTagsFilterListSchema = type(type(TagFilterSchema).array()).and(
  type('1 <= unknown[] <= 50'),
)

export type TargetTagsFilterList = typeof TargetTagsFilterListSchema.infer

export const TagsToAddFilterListSchema = type(type(TagFilterSchema).array()).and(
  type('0 <= unknown[] <= 50'),
)

export type TagsToAddFilterList = typeof TagsToAddFilterListSchema.infer

export const GetLifecyclePoliciesRequestSchema = type({})

export type GetLifecyclePoliciesRequest = typeof GetLifecyclePoliciesRequestSchema.infer

export const GetLifecyclePolicyRequestSchema = type({})

export type GetLifecyclePolicyRequest = typeof GetLifecyclePolicyRequestSchema.infer

export const ListTagsForResourceRequestSchema = type({})

export type ListTagsForResourceRequest = typeof ListTagsForResourceRequestSchema.infer

export const TagKeyListSchema = type(type(TagKeySchema).array()).and(type('1 <= unknown[] <= 200'))

export type TagKeyList = typeof TagKeyListSchema.infer

export const TagResourceRequestSchema = type({
  Tags: type(TagMapSchema).and(type('unknown').describe('One or more tags.')),
})

export type TagResourceRequest = typeof TagResourceRequestSchema.infer

export const UntagResourceRequestSchema = type({})

export type UntagResourceRequest = typeof UntagResourceRequestSchema.infer

export const UpdateLifecyclePolicyRequestSchema = type({
  'ExecutionRoleArn?': type(ExecutionRoleArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the IAM role used to run the operations specified by the lifecycle policy.',
    ),
  ),
  'State?': type(SettablePolicyStateValuesSchema).and(
    type('unknown').describe(
      'The desired activation state of the lifecycle policy after creation.',
    ),
  ),
  'Description?': type(PolicyDescriptionSchema).and(
    type('unknown').describe('A description of the lifecycle policy.'),
  ),
  'PolicyDetails?': type(PolicyDetailsSchema).and(
    type('unknown').describe(
      'The configuration of the lifecycle policy. You cannot update the policy type or the resource type.',
    ),
  ),
})

export type UpdateLifecyclePolicyRequest = typeof UpdateLifecyclePolicyRequestSchema.infer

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

export const getPoliciesHandler = defineHandler({
  query: {
    '~standard': type({
      'policyIds?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(PolicyIdSchema).array(),
      ),
      'state?': "'ENABLED' | 'DISABLED' | 'ERROR'",
      'resourceTypes?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type(ResourceTypeValuesSchema).array()).and(type('unknown[] == 1')),
      ),
      'targetTags?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type(TagFilterSchema).array()).and(type('1 <= unknown[] <= 50')),
      ),
      'tagsToAdd?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type(TagFilterSchema).array()).and(type('0 <= unknown[] <= 50')),
      ),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': GetLifecyclePoliciesResponseSchema['~standard'] },
})

export const postPoliciesHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      ExecutionRoleArn: type('string')
        .and(/arn:aws(-[a-z]{1,3}){0,2}:iam::\d+:role\/.*/)
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
        .describe(
          'The Amazon Resource Name (ARN) of the IAM role used to run the operations specified by the lifecycle policy.',
        ),
      Description: type('string')
        .and(/[0-9A-Za-z _-]+/)
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow((data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'))
        .describe(
          'A description of the lifecycle policy. The characters ^[0-9A-Za-z _-]+$ are supported.',
        ),
      State: type("'ENABLED' | 'DISABLED'").describe(
        'The desired activation state of the lifecycle policy after creation.',
      ),
      PolicyDetails: type({
        'PolicyType?': type(PolicyTypeValuesSchema).and(
          type('unknown').describe(
            '<p> <b>[All policy types]</b> The valid target resource types and actions a policy can manage. Specify <code>EBS_SNAPSHOT_MANAGEMENT</code> to create a lifecycle policy that manages the lifecycle of Amazon EBS snapshots. Specify <code>IMAGE_MANAGEMENT</code> to create a lifecycle policy that manages the lifecycle of EBS-backed AMIs. Specify <code>EVENT_BASED_POLICY </code> to create an event-based policy that performs specific actions when a defined event occurs in your Amazon Web Services account.</p> <p>The default is <code>EBS_SNAPSHOT_MANAGEMENT</code>.</p>',
          ),
        ),
        'ResourceTypes?': type(ResourceTypeValuesListSchema).and(
          type('unknown').describe(
            ' <b>[Snapshot policies only]</b> The target resource type for snapshot and AMI lifecycle policies. Use <code>VOLUME </code>to create snapshots of individual volumes or use <code>INSTANCE</code> to create multi-volume snapshots from the volumes for an instance.',
          ),
        ),
        'ResourceLocations?': type(ResourceLocationListSchema).and(
          type('unknown').describe(
            '<p> <b>[Snapshot and AMI policies only]</b> The location of the resources to backup. If the source resources are located in an Amazon Web Services Region, specify <code>CLOUD</code>. If the source resources are located on an Outpost in your account, specify <code>OUTPOST</code>.</p> <p>If you specify <code>OUTPOST</code>, Amazon Data Lifecycle Manager backs up all resources of the specified type with matching target tags across all of the Outposts in your account.</p>',
          ),
        ),
        'TargetTags?': type(TargetTagListSchema).and(
          type('unknown').describe(
            ' <b>[Snapshot and AMI policies only]</b> The single tag that identifies targeted resources for this policy.',
          ),
        ),
        'Schedules?': type(ScheduleListSchema).and(
          type('unknown').describe(
            ' <b>[Snapshot and AMI policies only]</b> The schedules of policy-defined actions for snapshot and AMI lifecycle policies. A policy can have up to four schedules—one mandatory schedule and up to three optional schedules.',
          ),
        ),
        'Parameters?': type(ParametersSchema).and(
          type('unknown').describe(
            "<p> <b>[Snapshot and AMI policies only]</b> A set of optional parameters for snapshot and AMI lifecycle policies. </p> <note> <p>If you are modifying a policy that was created or previously modified using the Amazon Data Lifecycle Manager console, then you must include this parameter and specify either the default values or the new values that you require. You can't omit this parameter or set its values to null.</p> </note>",
          ),
        ),
        'EventSource?': type(EventSourceSchema).and(
          type('unknown').describe(
            ' <b>[Event-based policies only]</b> The event that activates the event-based policy.',
          ),
        ),
        'Actions?': type(ActionListSchema).and(
          type('unknown').describe(
            ' <b>[Event-based policies only]</b> The actions to be performed when the event-based policy is activated. You can specify only one action per policy.',
          ),
        ),
      }).describe(' <b>[All policy types]</b> Specifies the configuration of a lifecycle policy.'),
      'Tags?': type({ '[string]': TagValueSchema }).describe(
        'The tags to apply to the lifecycle policy during creation.',
      ),
    })['~standard'],
  },
  response: { '~standard': CreateLifecyclePolicyResponseSchema['~standard'] },
})

export const getPoliciesPolicyIdIndexHandler = defineHandler({
  param: {
    '~standard': type({
      policyId: type('string')
        .and(/policy-[A-Za-z0-9]+/)
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': GetLifecyclePolicyResponseSchema['~standard'] },
})

export const deletePoliciesPolicyIdIndexHandler = defineHandler({
  param: {
    '~standard': type({
      policyId: type('string')
        .and(/policy-[A-Za-z0-9]+/)
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': DeleteLifecyclePolicyResponseSchema['~standard'] },
})

export const patchPoliciesPolicyIdHandler = defineHandler({
  param: {
    '~standard': type({
      policyId: type('string')
        .and(/policy-[A-Za-z0-9]+/)
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      'ExecutionRoleArn?': type('string')
        .and(/arn:aws(-[a-z]{1,3}){0,2}:iam::\d+:role\/.*/)
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
        .describe(
          'The Amazon Resource Name (ARN) of the IAM role used to run the operations specified by the lifecycle policy.',
        ),
      'State?': type("'ENABLED' | 'DISABLED'").describe(
        'The desired activation state of the lifecycle policy after creation.',
      ),
      'Description?': type('string')
        .and(/[0-9A-Za-z _-]+/)
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow((data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'))
        .describe('A description of the lifecycle policy.'),
      'PolicyDetails?': type({
        'PolicyType?': type(PolicyTypeValuesSchema).and(
          type('unknown').describe(
            '<p> <b>[All policy types]</b> The valid target resource types and actions a policy can manage. Specify <code>EBS_SNAPSHOT_MANAGEMENT</code> to create a lifecycle policy that manages the lifecycle of Amazon EBS snapshots. Specify <code>IMAGE_MANAGEMENT</code> to create a lifecycle policy that manages the lifecycle of EBS-backed AMIs. Specify <code>EVENT_BASED_POLICY </code> to create an event-based policy that performs specific actions when a defined event occurs in your Amazon Web Services account.</p> <p>The default is <code>EBS_SNAPSHOT_MANAGEMENT</code>.</p>',
          ),
        ),
        'ResourceTypes?': type(ResourceTypeValuesListSchema).and(
          type('unknown').describe(
            ' <b>[Snapshot policies only]</b> The target resource type for snapshot and AMI lifecycle policies. Use <code>VOLUME </code>to create snapshots of individual volumes or use <code>INSTANCE</code> to create multi-volume snapshots from the volumes for an instance.',
          ),
        ),
        'ResourceLocations?': type(ResourceLocationListSchema).and(
          type('unknown').describe(
            '<p> <b>[Snapshot and AMI policies only]</b> The location of the resources to backup. If the source resources are located in an Amazon Web Services Region, specify <code>CLOUD</code>. If the source resources are located on an Outpost in your account, specify <code>OUTPOST</code>.</p> <p>If you specify <code>OUTPOST</code>, Amazon Data Lifecycle Manager backs up all resources of the specified type with matching target tags across all of the Outposts in your account.</p>',
          ),
        ),
        'TargetTags?': type(TargetTagListSchema).and(
          type('unknown').describe(
            ' <b>[Snapshot and AMI policies only]</b> The single tag that identifies targeted resources for this policy.',
          ),
        ),
        'Schedules?': type(ScheduleListSchema).and(
          type('unknown').describe(
            ' <b>[Snapshot and AMI policies only]</b> The schedules of policy-defined actions for snapshot and AMI lifecycle policies. A policy can have up to four schedules—one mandatory schedule and up to three optional schedules.',
          ),
        ),
        'Parameters?': type(ParametersSchema).and(
          type('unknown').describe(
            "<p> <b>[Snapshot and AMI policies only]</b> A set of optional parameters for snapshot and AMI lifecycle policies. </p> <note> <p>If you are modifying a policy that was created or previously modified using the Amazon Data Lifecycle Manager console, then you must include this parameter and specify either the default values or the new values that you require. You can't omit this parameter or set its values to null.</p> </note>",
          ),
        ),
        'EventSource?': type(EventSourceSchema).and(
          type('unknown').describe(
            ' <b>[Event-based policies only]</b> The event that activates the event-based policy.',
          ),
        ),
        'Actions?': type(ActionListSchema).and(
          type('unknown').describe(
            ' <b>[Event-based policies only]</b> The actions to be performed when the event-based policy is activated. You can specify only one action per policy.',
          ),
        ),
      }).describe(' <b>[All policy types]</b> Specifies the configuration of a lifecycle policy.'),
    })['~standard'],
  },
  response: { '~standard': UpdateLifecyclePolicyResponseSchema['~standard'] },
})

export const getTagsResourceArnHandler = defineHandler({
  param: {
    '~standard': type({
      resourceArn: type('string')
        .and(
          /^arn:aws(-[a-z]{1,3}){0,2}:dlm:[A-Za-z0-9_\/.-]{0,63}:\d+:policy\/[0-9A-Za-z_-]{1,128}$/,
        )
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters')),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListTagsForResourceResponseSchema['~standard'] },
})

export const postTagsResourceArnHandler = defineHandler({
  param: {
    '~standard': type({
      resourceArn: type('string')
        .and(
          /^arn:aws(-[a-z]{1,3}){0,2}:dlm:[A-Za-z0-9_\/.-]{0,63}:\d+:policy\/[0-9A-Za-z_-]{1,128}$/,
        )
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters')),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({ Tags: type({ '[string]': TagValueSchema }).describe('One or more tags.') })[
      '~standard'
    ],
  },
  response: { '~standard': TagResourceResponseSchema['~standard'] },
})

export const deleteTagsResourceArnTagKeysHandler = defineHandler({
  param: {
    '~standard': type({
      resourceArn: type('string')
        .and(
          /^arn:aws(-[a-z]{1,3}){0,2}:dlm:[A-Za-z0-9_\/.-]{0,63}:\d+:policy\/[0-9A-Za-z_-]{1,128}$/,
        )
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters')),
    })['~standard'],
  },
  query: {
    '~standard': type({
      tagKeys: type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type(TagKeySchema).array()).and(type('1 <= unknown[] <= 200')),
      ),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': UntagResourceResponseSchema['~standard'] },
})
