import { resolver } from 'hono-openapi'
import * as v from 'valibot'

export const PolicyIdSchema = v.pipe(
  v.pipe(v.string(), v.regex(/policy-[A-Za-z0-9]+/), v.minCodePoints(0), v.maxCodePoints(64)),
  v.metadata({ ref: 'PolicyId' }),
)

export type PolicyId = v.InferOutput<typeof PolicyIdSchema>

export const CreateLifecyclePolicyResponseSchema = v.pipe(
  v.partial(
    v.object({
      PolicyId: v.intersect([
        PolicyIdSchema,
        v.pipe(v.any(), v.description('The identifier of the lifecycle policy.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'CreateLifecyclePolicyResponse' }),
)

export type CreateLifecyclePolicyResponse = v.InferOutput<
  typeof CreateLifecyclePolicyResponseSchema
>

export const PolicyTypeValuesSchema = v.pipe(
  v.picklist(['EBS_SNAPSHOT_MANAGEMENT', 'IMAGE_MANAGEMENT', 'EVENT_BASED_POLICY']),
  v.metadata({ ref: 'PolicyTypeValues' }),
)

export type PolicyTypeValues = v.InferOutput<typeof PolicyTypeValuesSchema>

export const ResourceTypeValuesSchema = v.pipe(
  v.picklist(['VOLUME', 'INSTANCE']),
  v.metadata({ ref: 'ResourceTypeValues' }),
)

export type ResourceTypeValues = v.InferOutput<typeof ResourceTypeValuesSchema>

export const ResourceTypeValuesListSchema = v.pipe(
  v.pipe(v.array(ResourceTypeValuesSchema), v.length(1)),
  v.metadata({ ref: 'ResourceTypeValuesList' }),
)

export type ResourceTypeValuesList = v.InferOutput<typeof ResourceTypeValuesListSchema>

export const ResourceLocationValuesSchema = v.pipe(
  v.picklist(['CLOUD', 'OUTPOST']),
  v.metadata({ ref: 'ResourceLocationValues' }),
)

export type ResourceLocationValues = v.InferOutput<typeof ResourceLocationValuesSchema>

export const ResourceLocationListSchema = v.pipe(
  v.pipe(v.array(ResourceLocationValuesSchema), v.length(1)),
  v.metadata({ ref: 'ResourceLocationList' }),
)

export type ResourceLocationList = v.InferOutput<typeof ResourceLocationListSchema>

export const StringSchema = v.pipe(
  v.pipe(v.string(), v.regex(/[\p{all}]*/u), v.minCodePoints(0), v.maxCodePoints(500)),
  v.metadata({ ref: 'String' }),
)

export type String = v.InferOutput<typeof StringSchema>

export const TagSchema = v.pipe(
  v.pipe(
    v.object({
      Key: v.intersect([StringSchema, v.pipe(v.any(), v.description('The tag key.'))]),
      Value: v.intersect([StringSchema, v.pipe(v.any(), v.description('The tag value.'))]),
    }),
    v.description('Specifies a tag for a resource.'),
  ),
  v.metadata({ ref: 'Tag' }),
)

export type Tag = v.InferOutput<typeof TagSchema>

export const TargetTagListSchema = v.pipe(
  v.pipe(v.array(TagSchema), v.minLength(1), v.maxLength(50)),
  v.metadata({ ref: 'TargetTagList' }),
)

export type TargetTagList = v.InferOutput<typeof TargetTagListSchema>

export const ScheduleNameSchema = v.pipe(
  v.pipe(v.string(), v.regex(/[0-9A-Za-z _-]+/), v.minCodePoints(0), v.maxCodePoints(120)),
  v.metadata({ ref: 'ScheduleName' }),
)

export type ScheduleName = v.InferOutput<typeof ScheduleNameSchema>

export const CopyTagsSchema = v.pipe(v.boolean(), v.metadata({ ref: 'CopyTags' }))

export type CopyTags = v.InferOutput<typeof CopyTagsSchema>

export const TagsToAddListSchema = v.pipe(
  v.pipe(v.array(TagSchema), v.minLength(0), v.maxLength(45)),
  v.metadata({ ref: 'TagsToAddList' }),
)

export type TagsToAddList = v.InferOutput<typeof TagsToAddListSchema>

export const VariableTagsListSchema = v.pipe(
  v.pipe(v.array(TagSchema), v.minLength(0), v.maxLength(45)),
  v.metadata({ ref: 'VariableTagsList' }),
)

export type VariableTagsList = v.InferOutput<typeof VariableTagsListSchema>

export const LocationValuesSchema = v.pipe(
  v.picklist(['CLOUD', 'OUTPOST_LOCAL']),
  v.metadata({ ref: 'LocationValues' }),
)

export type LocationValues = v.InferOutput<typeof LocationValuesSchema>

export const IntervalSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(1)),
  v.metadata({ ref: 'Interval' }),
)

export type Interval = v.InferOutput<typeof IntervalSchema>

export const IntervalUnitValuesSchema = v.pipe(
  v.literal('HOURS'),
  v.metadata({ ref: 'IntervalUnitValues' }),
)

export type IntervalUnitValues = v.InferOutput<typeof IntervalUnitValuesSchema>

export const TimeSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^(0[0-9]|1[0-9]|2[0-3]):[0-5][0-9]$/), v.codePoints(5)),
  v.metadata({ ref: 'Time' }),
)

export type Time = v.InferOutput<typeof TimeSchema>

export const TimesListSchema = v.pipe(
  v.pipe(v.array(TimeSchema), v.maxLength(1)),
  v.metadata({ ref: 'TimesList' }),
)

export type TimesList = v.InferOutput<typeof TimesListSchema>

export const CronExpressionSchema = v.pipe(
  v.pipe(v.string(), v.regex(/cron\([^\n]{11,100}\)/), v.minCodePoints(17), v.maxCodePoints(106)),
  v.metadata({ ref: 'CronExpression' }),
)

export type CronExpression = v.InferOutput<typeof CronExpressionSchema>

export const CreateRuleSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Location: v.intersect([
          LocationValuesSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p> <b>[Snapshot policies only]</b> Specifies the destination for snapshots created by the policy. To create snapshots in the same Region as the source resource, specify <code>CLOUD</code>. To create snapshots on the same Outpost as the source resource, specify <code>OUTPOST_LOCAL</code>. If you omit this parameter, <code>CLOUD</code> is used by default.</p> <p>If the policy targets resources in an Amazon Web Services Region, then you must create snapshots in the same Region as the source resource. If the policy targets resources on an Outpost, then you can create snapshots on the same Outpost as the source resource, or in the Region of that Outpost.</p>',
            ),
          ),
        ]),
        Interval: v.intersect([
          IntervalSchema,
          v.pipe(
            v.any(),
            v.description(
              'The interval between snapshots. The supported values are 1, 2, 3, 4, 6, 8, 12, and 24.',
            ),
          ),
        ]),
        IntervalUnit: v.intersect([
          IntervalUnitValuesSchema,
          v.pipe(v.any(), v.description('The interval unit.')),
        ]),
        Times: v.intersect([
          TimesListSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The time, in UTC, to start the operation. The supported format is hh:mm.</p> <p>The operation occurs within a one-hour window following the specified time. If you do not specify a time, Amazon Data Lifecycle Manager selects a time within the next 24 hours.</p>',
            ),
          ),
        ]),
        CronExpression: v.intersect([
          CronExpressionSchema,
          v.pipe(
            v.any(),
            v.description(
              'The schedule, as a Cron expression. The schedule interval must be between 1 hour and 1 year. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/events/ScheduledEvents.html#CronExpressions">Cron expressions</a> in the <i>Amazon CloudWatch User Guide</i>.',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      '<p> <b>[Snapshot and AMI policies only]</b> Specifies when the policy should create snapshots or AMIs.</p> <note> <ul> <li> <p>You must specify either <b>CronExpression</b>, or <b>Interval</b>, <b>IntervalUnit</b>, and <b>Times</b>.</p> </li> <li> <p>If you need to specify an <a>ArchiveRule</a> for the schedule, then you must specify a creation frequency of at least 28 days.</p> </li> </ul> </note>',
    ),
  ),
  v.metadata({ ref: 'CreateRule' }),
)

export type CreateRule = v.InferOutput<typeof CreateRuleSchema>

export const StandardTierRetainRuleCountSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(1000)),
  v.metadata({ ref: 'StandardTierRetainRuleCount' }),
)

export type StandardTierRetainRuleCount = v.InferOutput<typeof StandardTierRetainRuleCountSchema>

export const StandardTierRetainRuleIntervalSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(0)),
  v.metadata({ ref: 'StandardTierRetainRuleInterval' }),
)

export type StandardTierRetainRuleInterval = v.InferOutput<
  typeof StandardTierRetainRuleIntervalSchema
>

export const RetentionIntervalUnitValuesSchema = v.pipe(
  v.picklist(['DAYS', 'WEEKS', 'MONTHS', 'YEARS']),
  v.metadata({ ref: 'RetentionIntervalUnitValues' }),
)

export type RetentionIntervalUnitValues = v.InferOutput<typeof RetentionIntervalUnitValuesSchema>

export const RetainRuleSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Count: v.intersect([
          StandardTierRetainRuleCountSchema,
          v.pipe(
            v.any(),
            v.description(
              'The number of snapshots to retain for each volume, up to a maximum of 1000. For example if you want to retain a maximum of three snapshots, specify <code>3</code>. When the fourth snapshot is created, the oldest retained snapshot is deleted, or it is moved to the archive tier if you have specified an <a>ArchiveRule</a>.',
            ),
          ),
        ]),
        Interval: v.intersect([
          StandardTierRetainRuleIntervalSchema,
          v.pipe(
            v.any(),
            v.description(
              'The amount of time to retain each snapshot. The maximum is 100 years. This is equivalent to 1200 months, 5200 weeks, or 36500 days.',
            ),
          ),
        ]),
        IntervalUnit: v.intersect([
          RetentionIntervalUnitValuesSchema,
          v.pipe(
            v.any(),
            v.description(
              'The unit of time for time-based retention. For example, to retain snapshots for 3 months, specify <code>Interval=3</code> and <code>IntervalUnit=MONTHS</code>. Once the snapshot has been retained for 3 months, it is deleted, or it is moved to the archive tier if you have specified an <a>ArchiveRule</a>.',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      '<p> <b>[Snapshot and AMI policies only]</b> Specifies a retention rule for snapshots created by snapshot policies, or for AMIs created by AMI policies.</p> <note> <p>For snapshot policies that have an <a>ArchiveRule</a>, this retention rule applies to standard tier retention. When the retention threshold is met, snapshots are moved from the standard to the archive tier.</p> <p>For snapshot policies that do not have an <b>ArchiveRule</b>, snapshots are permanently deleted when this retention threshold is met.</p> </note> <p>You can retain snapshots based on either a count or a time interval.</p> <ul> <li> <p> <b>Count-based retention</b> </p> <p>You must specify <b>Count</b>. If you specify an <a>ArchiveRule</a> for the schedule, then you can specify a retention count of <code>0</code> to archive snapshots immediately after creation. If you specify a <a>FastRestoreRule</a>, <a>ShareRule</a>, or a <a>CrossRegionCopyRule</a>, then you must specify a retention count of <code>1</code> or more.</p> </li> <li> <p> <b>Age-based retention</b> </p> <p>You must specify <b>Interval</b> and <b>IntervalUnit</b>. If you specify an <a>ArchiveRule</a> for the schedule, then you can specify a retention interval of <code>0</code> days to archive snapshots immediately after creation. If you specify a <a>FastRestoreRule</a>, <a>ShareRule</a>, or a <a>CrossRegionCopyRule</a>, then you must specify a retention interval of <code>1</code> day or more.</p> </li> </ul>',
    ),
  ),
  v.metadata({ ref: 'RetainRule' }),
)

export type RetainRule = v.InferOutput<typeof RetainRuleSchema>

export const CountSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(1000)),
  v.metadata({ ref: 'Count' }),
)

export type Count = v.InferOutput<typeof CountSchema>

export const AvailabilityZoneSchema = v.pipe(
  v.pipe(v.string(), v.regex(/([a-z]+-){2,3}\d[a-z]/), v.minCodePoints(0), v.maxCodePoints(16)),
  v.metadata({ ref: 'AvailabilityZone' }),
)

export type AvailabilityZone = v.InferOutput<typeof AvailabilityZoneSchema>

export const AvailabilityZoneListSchema = v.pipe(
  v.pipe(v.array(AvailabilityZoneSchema), v.minLength(1), v.maxLength(10)),
  v.metadata({ ref: 'AvailabilityZoneList' }),
)

export type AvailabilityZoneList = v.InferOutput<typeof AvailabilityZoneListSchema>

export const FastRestoreRuleSchema = v.pipe(
  v.pipe(
    v.object({
      Count: v.optional(
        v.intersect([
          CountSchema,
          v.pipe(
            v.any(),
            v.description('The number of snapshots to be enabled with fast snapshot restore.'),
          ),
        ]),
      ),
      Interval: v.optional(
        v.intersect([
          IntervalSchema,
          v.pipe(
            v.any(),
            v.description(
              'The amount of time to enable fast snapshot restore. The maximum is 100 years. This is equivalent to 1200 months, 5200 weeks, or 36500 days.',
            ),
          ),
        ]),
      ),
      IntervalUnit: v.optional(
        v.intersect([
          RetentionIntervalUnitValuesSchema,
          v.pipe(v.any(), v.description('The unit of time for enabling fast snapshot restore.')),
        ]),
      ),
      AvailabilityZones: v.intersect([
        AvailabilityZoneListSchema,
        v.pipe(
          v.any(),
          v.description('The Availability Zones in which to enable fast snapshot restore.'),
        ),
      ]),
    }),
    v.description(
      ' <b>[Snapshot policies only]</b> Specifies a rule for enabling fast snapshot restore for snapshots created by snapshot policies. You can enable fast snapshot restore based on either a count or a time interval.',
    ),
  ),
  v.metadata({ ref: 'FastRestoreRule' }),
)

export type FastRestoreRule = v.InferOutput<typeof FastRestoreRuleSchema>

export const TargetRegionSchema = v.pipe(
  v.pipe(v.string(), v.regex(/([a-z]+-){2,3}\d/), v.minCodePoints(0), v.maxCodePoints(16)),
  v.metadata({ ref: 'TargetRegion' }),
)

export type TargetRegion = v.InferOutput<typeof TargetRegionSchema>

export const TargetSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^[\w:\-\/\*]+$/), v.minCodePoints(0), v.maxCodePoints(2048)),
  v.metadata({ ref: 'Target' }),
)

export type Target = v.InferOutput<typeof TargetSchema>

export const EncryptedSchema = v.pipe(v.boolean(), v.metadata({ ref: 'Encrypted' }))

export type Encrypted = v.InferOutput<typeof EncryptedSchema>

export const CmkArnSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(/arn:aws(-[a-z]{1,3}){0,2}:kms:([a-z]+-){2,3}\d:\d+:key\/.*/),
    v.minCodePoints(0),
    v.maxCodePoints(2048),
  ),
  v.metadata({ ref: 'CmkArn' }),
)

export type CmkArn = v.InferOutput<typeof CmkArnSchema>

export const CopyTagsNullableSchema = v.pipe(v.boolean(), v.metadata({ ref: 'CopyTagsNullable' }))

export type CopyTagsNullable = v.InferOutput<typeof CopyTagsNullableSchema>

export const CrossRegionCopyRetainRuleSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Interval: v.intersect([
          IntervalSchema,
          v.pipe(
            v.any(),
            v.description(
              'The amount of time to retain a cross-Region snapshot or AMI copy. The maximum is 100 years. This is equivalent to 1200 months, 5200 weeks, or 36500 days.',
            ),
          ),
        ]),
        IntervalUnit: v.intersect([
          RetentionIntervalUnitValuesSchema,
          v.pipe(
            v.any(),
            v.description(
              'The unit of time for time-based retention. For example, to retain a cross-Region copy for 3 months, specify <code>Interval=3</code> and <code>IntervalUnit=MONTHS</code>.',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      'Specifies a retention rule for cross-Region snapshot copies created by snapshot or event-based policies, or cross-Region AMI copies created by AMI policies. After the retention period expires, the cross-Region copy is deleted.',
    ),
  ),
  v.metadata({ ref: 'CrossRegionCopyRetainRule' }),
)

export type CrossRegionCopyRetainRule = v.InferOutput<typeof CrossRegionCopyRetainRuleSchema>

export const CrossRegionCopyDeprecateRuleSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Interval: v.intersect([
          IntervalSchema,
          v.pipe(
            v.any(),
            v.description(
              "The period after which to deprecate the cross-Region AMI copies. The period must be less than or equal to the cross-Region AMI copy retention period, and it can't be greater than 10 years. This is equivalent to 120 months, 520 weeks, or 3650 days.",
            ),
          ),
        ]),
        IntervalUnit: v.intersect([
          RetentionIntervalUnitValuesSchema,
          v.pipe(
            v.any(),
            v.description(
              'The unit of time in which to measure the <b>Interval</b>. For example, to deprecate a cross-Region AMI copy after 3 months, specify <code>Interval=3</code> and <code>IntervalUnit=MONTHS</code>.',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      ' <b>[AMI policies only]</b> Specifies an AMI deprecation rule for cross-Region AMI copies created by an AMI policy.',
    ),
  ),
  v.metadata({ ref: 'CrossRegionCopyDeprecateRule' }),
)

export type CrossRegionCopyDeprecateRule = v.InferOutput<typeof CrossRegionCopyDeprecateRuleSchema>

export const CrossRegionCopyRuleSchema = v.pipe(
  v.pipe(
    v.object({
      TargetRegion: v.optional(
        v.intersect([
          TargetRegionSchema,
          v.pipe(
            v.any(),
            v.description(
              '<note> <p>Avoid using this parameter when creating new policies. Instead, use <b>Target</b> to specify a target Region or a target Outpost for snapshot copies.</p> <p>For policies created before the <b>Target</b> parameter was introduced, this parameter indicates the target Region for snapshot copies.</p> </note>',
            ),
          ),
        ]),
      ),
      Target: v.optional(
        v.intersect([
          TargetSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The target Region or the Amazon Resource Name (ARN) of the target Outpost for the snapshot copies.</p> <p>Use this parameter instead of <b>TargetRegion</b>. Do not specify both.</p>',
            ),
          ),
        ]),
      ),
      Encrypted: v.intersect([
        EncryptedSchema,
        v.pipe(
          v.any(),
          v.description(
            'To encrypt a copy of an unencrypted snapshot if encryption by default is not enabled, enable encryption using this parameter. Copies of encrypted snapshots are encrypted, even if this parameter is false or if encryption by default is not enabled.',
          ),
        ),
      ]),
      CmkArn: v.optional(
        v.intersect([
          CmkArnSchema,
          v.pipe(
            v.any(),
            v.description(
              'The Amazon Resource Name (ARN) of the KMS key to use for EBS encryption. If this parameter is not specified, the default KMS key for the account is used.',
            ),
          ),
        ]),
      ),
      CopyTags: v.optional(
        v.intersect([
          CopyTagsNullableSchema,
          v.pipe(
            v.any(),
            v.description(
              'Indicates whether to copy all user-defined tags from the source snapshot or AMI to the cross-Region copy.',
            ),
          ),
        ]),
      ),
      RetainRule: v.optional(
        v.intersect([
          CrossRegionCopyRetainRuleSchema,
          v.pipe(
            v.any(),
            v.description(
              'The retention rule that indicates how long the cross-Region snapshot or AMI copies are to be retained in the destination Region.',
            ),
          ),
        ]),
      ),
      DeprecateRule: v.optional(
        v.intersect([
          CrossRegionCopyDeprecateRuleSchema,
          v.pipe(
            v.any(),
            v.description(
              ' <b>[AMI policies only]</b> The AMI deprecation rule for cross-Region AMI copies created by the rule.',
            ),
          ),
        ]),
      ),
    }),
    v.description(
      '<p> <b>[Snapshot and AMI policies only]</b> Specifies a cross-Region copy rule for snapshot and AMI policies.</p> <note> <p>To specify a cross-Region copy action for event-based polices, use <a>CrossRegionCopyAction</a>.</p> </note>',
    ),
  ),
  v.metadata({ ref: 'CrossRegionCopyRule' }),
)

export type CrossRegionCopyRule = v.InferOutput<typeof CrossRegionCopyRuleSchema>

export const CrossRegionCopyRulesSchema = v.pipe(
  v.pipe(v.array(CrossRegionCopyRuleSchema), v.minLength(0), v.maxLength(3)),
  v.metadata({ ref: 'CrossRegionCopyRules' }),
)

export type CrossRegionCopyRules = v.InferOutput<typeof CrossRegionCopyRulesSchema>

export const AwsAccountIdSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^[0-9]{12}$/), v.codePoints(12)),
  v.metadata({ ref: 'AwsAccountId' }),
)

export type AwsAccountId = v.InferOutput<typeof AwsAccountIdSchema>

export const ShareTargetAccountListSchema = v.pipe(
  v.pipe(v.array(AwsAccountIdSchema), v.minLength(1)),
  v.metadata({ ref: 'ShareTargetAccountList' }),
)

export type ShareTargetAccountList = v.InferOutput<typeof ShareTargetAccountListSchema>

export const ShareRuleSchema = v.pipe(
  v.pipe(
    v.object({
      TargetAccounts: v.intersect([
        ShareTargetAccountListSchema,
        v.pipe(
          v.any(),
          v.description(
            'The IDs of the Amazon Web Services accounts with which to share the snapshots.',
          ),
        ),
      ]),
      UnshareInterval: v.optional(
        v.intersect([
          IntervalSchema,
          v.pipe(
            v.any(),
            v.description(
              'The period after which snapshots that are shared with other Amazon Web Services accounts are automatically unshared.',
            ),
          ),
        ]),
      ),
      UnshareIntervalUnit: v.optional(
        v.intersect([
          RetentionIntervalUnitValuesSchema,
          v.pipe(v.any(), v.description('The unit of time for the automatic unsharing interval.')),
        ]),
      ),
    }),
    v.description(
      ' <b>[Snapshot policies only]</b> Specifies a rule for sharing snapshots across Amazon Web Services accounts.',
    ),
  ),
  v.metadata({ ref: 'ShareRule' }),
)

export type ShareRule = v.InferOutput<typeof ShareRuleSchema>

export const ShareRulesSchema = v.pipe(
  v.pipe(v.array(ShareRuleSchema), v.minLength(0), v.maxLength(1)),
  v.metadata({ ref: 'ShareRules' }),
)

export type ShareRules = v.InferOutput<typeof ShareRulesSchema>

export const DeprecateRuleSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Count: v.intersect([
          CountSchema,
          v.pipe(
            v.any(),
            v.description(
              "If the schedule has a count-based retention rule, this parameter specifies the number of oldest AMIs to deprecate. The count must be less than or equal to the schedule's retention count, and it can't be greater than 1000.",
            ),
          ),
        ]),
        Interval: v.intersect([
          IntervalSchema,
          v.pipe(
            v.any(),
            v.description(
              "If the schedule has an age-based retention rule, this parameter specifies the period after which to deprecate AMIs created by the schedule. The period must be less than or equal to the schedule's retention period, and it can't be greater than 10 years. This is equivalent to 120 months, 520 weeks, or 3650 days.",
            ),
          ),
        ]),
        IntervalUnit: v.intersect([
          RetentionIntervalUnitValuesSchema,
          v.pipe(
            v.any(),
            v.description('The unit of time in which to measure the <b>Interval</b>.'),
          ),
        ]),
      }),
    ),
    v.description(
      '<p> <b>[AMI policies only]</b> Specifies an AMI deprecation rule for AMIs created by an AMI lifecycle policy.</p> <p>For age-based schedules, you must specify <b>Interval</b> and <b>IntervalUnit</b>. For count-based schedules, you must specify <b>Count</b>.</p>',
    ),
  ),
  v.metadata({ ref: 'DeprecateRule' }),
)

export type DeprecateRule = v.InferOutput<typeof DeprecateRuleSchema>

export const RetentionArchiveTierSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Count: v.intersect([
          CountSchema,
          v.pipe(
            v.any(),
            v.description(
              'The maximum number of snapshots to retain in the archive storage tier for each volume. The count must ensure that each snapshot remains in the archive tier for at least 90 days. For example, if the schedule creates snapshots every 30 days, you must specify a count of 3 or more to ensure that each snapshot is archived for at least 90 days.',
            ),
          ),
        ]),
        Interval: v.intersect([
          IntervalSchema,
          v.pipe(
            v.any(),
            v.description(
              'Specifies the period of time to retain snapshots in the archive tier. After this period expires, the snapshot is permanently deleted.',
            ),
          ),
        ]),
        IntervalUnit: v.intersect([
          RetentionIntervalUnitValuesSchema,
          v.pipe(
            v.any(),
            v.description(
              'The unit of time in which to measure the <b>Interval</b>. For example, to retain a snapshots in the archive tier for 6 months, specify <code>Interval=6</code> and <code>IntervalUnit=MONTHS</code>.',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      '<p> <b>[Snapshot policies only]</b> Describes the retention rule for archived snapshots. Once the archive retention threshold is met, the snapshots are permanently deleted from the archive tier.</p> <note> <p>The archive retention rule must retain snapshots in the archive tier for a minimum of 90 days.</p> </note> <p>For <b>count-based schedules</b>, you must specify <b>Count</b>. For <b>age-based schedules</b>, you must specify <b>Interval</b> and <b> IntervalUnit</b>.</p> <p>For more information about using snapshot archiving, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/snapshot-ami-policy.html#dlm-archive">Considerations for snapshot lifecycle policies</a>.</p>',
    ),
  ),
  v.metadata({ ref: 'RetentionArchiveTier' }),
)

export type RetentionArchiveTier = v.InferOutput<typeof RetentionArchiveTierSchema>

export const ArchiveRetainRuleSchema = v.pipe(
  v.pipe(
    v.object({
      RetentionArchiveTier: v.intersect([
        RetentionArchiveTierSchema,
        v.pipe(
          v.any(),
          v.description(
            'Information about retention period in the Amazon EBS Snapshots Archive. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/WindowsGuide/snapshot-archive.html">Archive Amazon EBS snapshots</a>.',
          ),
        ),
      ]),
    }),
    v.description(
      ' <b>[Snapshot policies only]</b> Specifies information about the archive storage tier retention period.',
    ),
  ),
  v.metadata({ ref: 'ArchiveRetainRule' }),
)

export type ArchiveRetainRule = v.InferOutput<typeof ArchiveRetainRuleSchema>

export const ArchiveRuleSchema = v.pipe(
  v.pipe(
    v.object({
      RetainRule: v.intersect([
        ArchiveRetainRuleSchema,
        v.pipe(
          v.any(),
          v.description('Information about the retention period for the snapshot archiving rule.'),
        ),
      ]),
    }),
    v.description(
      ' <b>[Snapshot policies only]</b> Specifies a snapshot archiving rule for a schedule.',
    ),
  ),
  v.metadata({ ref: 'ArchiveRule' }),
)

export type ArchiveRule = v.InferOutput<typeof ArchiveRuleSchema>

export const ScheduleSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Name: v.intersect([
          ScheduleNameSchema,
          v.pipe(v.any(), v.description('The name of the schedule.')),
        ]),
        CopyTags: v.intersect([
          CopyTagsSchema,
          v.pipe(
            v.any(),
            v.description(
              'Copy all user-defined tags on a source volume to snapshots of the volume created by this policy.',
            ),
          ),
        ]),
        TagsToAdd: v.intersect([
          TagsToAddListSchema,
          v.pipe(
            v.any(),
            v.description(
              'The tags to apply to policy-created resources. These user-defined tags are in addition to the Amazon Web Services-added lifecycle tags.',
            ),
          ),
        ]),
        VariableTags: v.intersect([
          VariableTagsListSchema,
          v.pipe(
            v.any(),
            v.description(
              ' <b>[AMI policies and snapshot policies that target instances only]</b> A collection of key/value pairs with values determined dynamically when the policy is executed. Keys may be any valid Amazon EC2 tag key. Values must be in one of the two following formats: <code>$(instance-id)</code> or <code>$(timestamp)</code>. Variable tags are only valid for EBS Snapshot Management – Instance policies.',
            ),
          ),
        ]),
        CreateRule: v.intersect([
          CreateRuleSchema,
          v.pipe(v.any(), v.description('The creation rule.')),
        ]),
        RetainRule: v.intersect([
          RetainRuleSchema,
          v.pipe(
            v.any(),
            v.description('The retention rule for snapshots or AMIs created by the policy.'),
          ),
        ]),
        FastRestoreRule: v.intersect([
          FastRestoreRuleSchema,
          v.pipe(
            v.any(),
            v.description(
              ' <b>[Snapshot policies only]</b> The rule for enabling fast snapshot restore.',
            ),
          ),
        ]),
        CrossRegionCopyRules: v.intersect([
          CrossRegionCopyRulesSchema,
          v.pipe(
            v.any(),
            v.description(
              "<p>Specifies a rule for copying snapshots or AMIs across regions.</p> <note> <p>You can't specify cross-Region copy rules for policies that create snapshots on an Outpost. If the policy creates snapshots in a Region, then snapshots can be copied to up to three Regions or Outposts.</p> </note>",
            ),
          ),
        ]),
        ShareRules: v.intersect([
          ShareRulesSchema,
          v.pipe(
            v.any(),
            v.description(
              ' <b>[Snapshot policies only]</b> The rule for sharing snapshots with other Amazon Web Services accounts.',
            ),
          ),
        ]),
        DeprecateRule: v.intersect([
          DeprecateRuleSchema,
          v.pipe(
            v.any(),
            v.description(' <b>[AMI policies only]</b> The AMI deprecation rule for the schedule.'),
          ),
        ]),
        ArchiveRule: v.intersect([
          ArchiveRuleSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p> <b>[Snapshot policies that target volumes only]</b> The snapshot archiving rule for the schedule. When you specify an archiving rule, snapshots are automatically moved from the standard tier to the archive tier once the schedule\'s retention threshold is met. Snapshots are then retained in the archive tier for the archive retention period that you specify. </p> <p>For more information about using snapshot archiving, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/snapshot-ami-policy.html#dlm-archive">Considerations for snapshot lifecycle policies</a>.</p>',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      ' <b>[Snapshot and AMI policies only]</b> Specifies a schedule for a snapshot or AMI lifecycle policy.',
    ),
  ),
  v.metadata({ ref: 'Schedule' }),
)

export type Schedule = v.InferOutput<typeof ScheduleSchema>

export const ScheduleListSchema = v.pipe(
  v.pipe(v.array(ScheduleSchema), v.minLength(1), v.maxLength(4)),
  v.metadata({ ref: 'ScheduleList' }),
)

export type ScheduleList = v.InferOutput<typeof ScheduleListSchema>

export const ExcludeBootVolumeSchema = v.pipe(v.boolean(), v.metadata({ ref: 'ExcludeBootVolume' }))

export type ExcludeBootVolume = v.InferOutput<typeof ExcludeBootVolumeSchema>

export const NoRebootSchema = v.pipe(v.boolean(), v.metadata({ ref: 'NoReboot' }))

export type NoReboot = v.InferOutput<typeof NoRebootSchema>

export const ExcludeDataVolumeTagListSchema = v.pipe(
  v.pipe(v.array(TagSchema), v.minLength(0), v.maxLength(50)),
  v.metadata({ ref: 'ExcludeDataVolumeTagList' }),
)

export type ExcludeDataVolumeTagList = v.InferOutput<typeof ExcludeDataVolumeTagListSchema>

export const ParametersSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        ExcludeBootVolume: v.intersect([
          ExcludeBootVolumeSchema,
          v.pipe(
            v.any(),
            v.description(
              ' <b>[Snapshot policies that target instances only]</b> Indicates whether to exclude the root volume from multi-volume snapshot sets. The default is <code>false</code>. If you specify <code>true</code>, then the root volumes attached to targeted instances will be excluded from the multi-volume snapshot sets created by the policy.',
            ),
          ),
        ]),
        NoReboot: v.intersect([
          NoRebootSchema,
          v.pipe(
            v.any(),
            v.description(
              ' <b>[AMI policies only]</b> Indicates whether targeted instances are rebooted when the lifecycle policy runs. <code>true</code> indicates that targeted instances are not rebooted when the policy runs. <code>false</code> indicates that target instances are rebooted when the policy runs. The default is <code>true</code> (instances are not rebooted).',
            ),
          ),
        ]),
        ExcludeDataVolumeTags: v.intersect([
          ExcludeDataVolumeTagListSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p> <b>[Snapshot policies that target instances only]</b> The tags used to identify data (non-root) volumes to exclude from multi-volume snapshot sets.</p> <p>If you create a snapshot lifecycle policy that targets instances and you specify tags for this parameter, then data volumes with the specified tags that are attached to targeted instances will be excluded from the multi-volume snapshot sets created by the policy.</p>',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      '<p> <b>[Snapshot and AMI policies only]</b> Specifies optional parameters for snapshot and AMI policies. The set of valid parameters depends on the combination of policy type and target resource type.</p> <p>If you choose to exclude boot volumes and you specify tags that consequently exclude all of the additional data volumes attached to an instance, then Amazon Data Lifecycle Manager will not create any snapshots for the affected instance, and it will emit a <code>SnapshotsCreateFailed</code> Amazon CloudWatch metric. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/monitor-dlm-cw-metrics.html">Monitor your policies using Amazon CloudWatch</a>.</p>',
    ),
  ),
  v.metadata({ ref: 'Parameters' }),
)

export type Parameters = v.InferOutput<typeof ParametersSchema>

export const EventSourceValuesSchema = v.pipe(
  v.literal('MANAGED_CWE'),
  v.metadata({ ref: 'EventSourceValues' }),
)

export type EventSourceValues = v.InferOutput<typeof EventSourceValuesSchema>

export const EventTypeValuesSchema = v.pipe(
  v.literal('shareSnapshot'),
  v.metadata({ ref: 'EventTypeValues' }),
)

export type EventTypeValues = v.InferOutput<typeof EventTypeValuesSchema>

export const SnapshotOwnerListSchema = v.pipe(
  v.pipe(v.array(AwsAccountIdSchema), v.minLength(0), v.maxLength(50)),
  v.metadata({ ref: 'SnapshotOwnerList' }),
)

export type SnapshotOwnerList = v.InferOutput<typeof SnapshotOwnerListSchema>

export const DescriptionRegexSchema = v.pipe(
  v.pipe(v.string(), v.regex(/[\p{all}]*/u), v.minCodePoints(0), v.maxCodePoints(1000)),
  v.metadata({ ref: 'DescriptionRegex' }),
)

export type DescriptionRegex = v.InferOutput<typeof DescriptionRegexSchema>

export const EventParametersSchema = v.pipe(
  v.pipe(
    v.object({
      EventType: v.intersect([
        EventTypeValuesSchema,
        v.pipe(
          v.any(),
          v.description(
            'The type of event. Currently, only snapshot sharing events are supported.',
          ),
        ),
      ]),
      SnapshotOwner: v.intersect([
        SnapshotOwnerListSchema,
        v.pipe(
          v.any(),
          v.description(
            'The IDs of the Amazon Web Services accounts that can trigger policy by sharing snapshots with your account. The policy only runs if one of the specified Amazon Web Services accounts shares a snapshot with your account.',
          ),
        ),
      ]),
      DescriptionRegex: v.intersect([
        DescriptionRegexSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The snapshot description that can trigger the policy. The description pattern is specified using a regular expression. The policy runs only if a snapshot with a description that matches the specified pattern is shared with your account.</p> <p>For example, specifying <code>^.*Created for policy: policy-1234567890abcdef0.*$</code> configures the policy to run only if snapshots created by policy <code>policy-1234567890abcdef0</code> are shared with your account.</p>',
          ),
        ),
      ]),
    }),
    v.description(
      ' <b>[Event-based policies only]</b> Specifies an event that activates an event-based policy.',
    ),
  ),
  v.metadata({ ref: 'EventParameters' }),
)

export type EventParameters = v.InferOutput<typeof EventParametersSchema>

export const EventSourceSchema = v.pipe(
  v.pipe(
    v.object({
      Type: v.intersect([
        EventSourceValuesSchema,
        v.pipe(
          v.any(),
          v.description(
            'The source of the event. Currently only managed CloudWatch Events rules are supported.',
          ),
        ),
      ]),
      Parameters: v.optional(
        v.intersect([
          EventParametersSchema,
          v.pipe(v.any(), v.description('Information about the event.')),
        ]),
      ),
    }),
    v.description(
      ' <b>[Event-based policies only]</b> Specifies an event that activates an event-based policy.',
    ),
  ),
  v.metadata({ ref: 'EventSource' }),
)

export type EventSource = v.InferOutput<typeof EventSourceSchema>

export const ActionNameSchema = v.pipe(
  v.pipe(v.string(), v.regex(/[0-9A-Za-z _-]+/), v.minCodePoints(0), v.maxCodePoints(120)),
  v.metadata({ ref: 'ActionName' }),
)

export type ActionName = v.InferOutput<typeof ActionNameSchema>

export const EncryptionConfigurationSchema = v.pipe(
  v.pipe(
    v.object({
      Encrypted: v.intersect([
        EncryptedSchema,
        v.pipe(
          v.any(),
          v.description(
            'To encrypt a copy of an unencrypted snapshot when encryption by default is not enabled, enable encryption using this parameter. Copies of encrypted snapshots are encrypted, even if this parameter is false or when encryption by default is not enabled.',
          ),
        ),
      ]),
      CmkArn: v.optional(
        v.intersect([
          CmkArnSchema,
          v.pipe(
            v.any(),
            v.description(
              'The Amazon Resource Name (ARN) of the KMS key to use for EBS encryption. If this parameter is not specified, the default KMS key for the account is used.',
            ),
          ),
        ]),
      ),
    }),
    v.description(
      ' <b>[Event-based policies only]</b> Specifies the encryption settings for cross-Region snapshot copies created by event-based policies.',
    ),
  ),
  v.metadata({ ref: 'EncryptionConfiguration' }),
)

export type EncryptionConfiguration = v.InferOutput<typeof EncryptionConfigurationSchema>

export const CrossRegionCopyActionSchema = v.pipe(
  v.pipe(
    v.object({
      Target: v.intersect([TargetSchema, v.pipe(v.any(), v.description('The target Region.'))]),
      EncryptionConfiguration: v.intersect([
        EncryptionConfigurationSchema,
        v.pipe(v.any(), v.description('The encryption settings for the copied snapshot.')),
      ]),
      RetainRule: v.optional(CrossRegionCopyRetainRuleSchema),
    }),
    v.description(
      '<p> <b>[Event-based policies only]</b> Specifies a cross-Region copy action for event-based policies.</p> <note> <p>To specify a cross-Region copy rule for snapshot and AMI policies, use <a>CrossRegionCopyRule</a>.</p> </note>',
    ),
  ),
  v.metadata({ ref: 'CrossRegionCopyAction' }),
)

export type CrossRegionCopyAction = v.InferOutput<typeof CrossRegionCopyActionSchema>

export const CrossRegionCopyActionListSchema = v.pipe(
  v.pipe(v.array(CrossRegionCopyActionSchema), v.minLength(0), v.maxLength(3)),
  v.metadata({ ref: 'CrossRegionCopyActionList' }),
)

export type CrossRegionCopyActionList = v.InferOutput<typeof CrossRegionCopyActionListSchema>

export const ActionSchema = v.pipe(
  v.pipe(
    v.object({
      Name: v.intersect([
        ActionNameSchema,
        v.pipe(v.any(), v.description('A descriptive name for the action.')),
      ]),
      CrossRegionCopy: v.intersect([
        CrossRegionCopyActionListSchema,
        v.pipe(v.any(), v.description('The rule for copying shared snapshots across Regions.')),
      ]),
    }),
    v.description(
      ' <b>[Event-based policies only]</b> Specifies an action for an event-based policy.',
    ),
  ),
  v.metadata({ ref: 'Action' }),
)

export type Action = v.InferOutput<typeof ActionSchema>

export const ActionListSchema = v.pipe(
  v.pipe(v.array(ActionSchema), v.length(1)),
  v.metadata({ ref: 'ActionList' }),
)

export type ActionList = v.InferOutput<typeof ActionListSchema>

export const TagValueSchema = v.pipe(
  v.pipe(v.string(), v.regex(/[\p{all}]*/u), v.maxCodePoints(256)),
  v.metadata({ ref: 'TagValue' }),
)

export type TagValue = v.InferOutput<typeof TagValueSchema>

export const InvalidRequestExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'InvalidRequestException' }),
)

export type InvalidRequestException = v.InferOutput<typeof InvalidRequestExceptionSchema>

export const LimitExceededExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'LimitExceededException' }),
)

export type LimitExceededException = v.InferOutput<typeof LimitExceededExceptionSchema>

export const InternalServerExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'InternalServerException' }),
)

export type InternalServerException = v.InferOutput<typeof InternalServerExceptionSchema>

export const DeleteLifecyclePolicyResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DeleteLifecyclePolicyResponse' }),
)

export type DeleteLifecyclePolicyResponse = v.InferOutput<
  typeof DeleteLifecyclePolicyResponseSchema
>

export const ResourceNotFoundExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'ResourceNotFoundException' }),
)

export type ResourceNotFoundException = v.InferOutput<typeof ResourceNotFoundExceptionSchema>

export const PolicyDescriptionSchema = v.pipe(
  v.pipe(v.string(), v.regex(/[0-9A-Za-z _-]+/), v.minCodePoints(0), v.maxCodePoints(500)),
  v.metadata({ ref: 'PolicyDescription' }),
)

export type PolicyDescription = v.InferOutput<typeof PolicyDescriptionSchema>

export const GettablePolicyStateValuesSchema = v.pipe(
  v.picklist(['ENABLED', 'DISABLED', 'ERROR']),
  v.metadata({ ref: 'GettablePolicyStateValues' }),
)

export type GettablePolicyStateValues = v.InferOutput<typeof GettablePolicyStateValuesSchema>

export const TagMapSchema = v.pipe(
  v.record(v.string(), TagValueSchema),
  v.metadata({ ref: 'TagMap' }),
)

export type TagMap = v.InferOutput<typeof TagMapSchema>

export const LifecyclePolicySummarySchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        PolicyId: v.intersect([
          PolicyIdSchema,
          v.pipe(v.any(), v.description('The identifier of the lifecycle policy.')),
        ]),
        Description: v.intersect([
          PolicyDescriptionSchema,
          v.pipe(v.any(), v.description('The description of the lifecycle policy.')),
        ]),
        State: v.intersect([
          GettablePolicyStateValuesSchema,
          v.pipe(v.any(), v.description('The activation state of the lifecycle policy.')),
        ]),
        Tags: v.intersect([TagMapSchema, v.pipe(v.any(), v.description('The tags.'))]),
        PolicyType: v.intersect([
          PolicyTypeValuesSchema,
          v.pipe(
            v.any(),
            v.description(
              'The type of policy. <code>EBS_SNAPSHOT_MANAGEMENT</code> indicates that the policy manages the lifecycle of Amazon EBS snapshots. <code>IMAGE_MANAGEMENT</code> indicates that the policy manages the lifecycle of EBS-backed AMIs. <code>EVENT_BASED_POLICY</code> indicates that the policy automates cross-account snapshot copies for snapshots that are shared with your account.',
            ),
          ),
        ]),
      }),
    ),
    v.description('Summary information about a lifecycle policy.'),
  ),
  v.metadata({ ref: 'LifecyclePolicySummary' }),
)

export type LifecyclePolicySummary = v.InferOutput<typeof LifecyclePolicySummarySchema>

export const LifecyclePolicySummaryListSchema = v.pipe(
  v.array(LifecyclePolicySummarySchema),
  v.metadata({ ref: 'LifecyclePolicySummaryList' }),
)

export type LifecyclePolicySummaryList = v.InferOutput<typeof LifecyclePolicySummaryListSchema>

export const GetLifecyclePoliciesResponseSchema = v.pipe(
  v.partial(
    v.object({
      Policies: v.intersect([
        LifecyclePolicySummaryListSchema,
        v.pipe(v.any(), v.description('Summary information about the lifecycle policies.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'GetLifecyclePoliciesResponse' }),
)

export type GetLifecyclePoliciesResponse = v.InferOutput<typeof GetLifecyclePoliciesResponseSchema>

export const TagFilterSchema = v.pipe(
  v.pipe(v.string(), v.regex(/[\p{all}]*/u), v.minCodePoints(0), v.maxCodePoints(256)),
  v.metadata({ ref: 'TagFilter' }),
)

export type TagFilter = v.InferOutput<typeof TagFilterSchema>

export const StatusMessageSchema = v.pipe(
  v.pipe(v.string(), v.regex(/[\p{all}]*/u), v.minCodePoints(0), v.maxCodePoints(500)),
  v.metadata({ ref: 'StatusMessage' }),
)

export type StatusMessage = v.InferOutput<typeof StatusMessageSchema>

export const ExecutionRoleArnSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(/arn:aws(-[a-z]{1,3}){0,2}:iam::\d+:role\/.*/),
    v.minCodePoints(0),
    v.maxCodePoints(2048),
  ),
  v.metadata({ ref: 'ExecutionRoleArn' }),
)

export type ExecutionRoleArn = v.InferOutput<typeof ExecutionRoleArnSchema>

export const TimestampSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  v.metadata({ ref: 'Timestamp' }),
)

export type Timestamp = v.InferOutput<typeof TimestampSchema>

export const PolicyDetailsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        PolicyType: v.intersect([
          PolicyTypeValuesSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p> <b>[All policy types]</b> The valid target resource types and actions a policy can manage. Specify <code>EBS_SNAPSHOT_MANAGEMENT</code> to create a lifecycle policy that manages the lifecycle of Amazon EBS snapshots. Specify <code>IMAGE_MANAGEMENT</code> to create a lifecycle policy that manages the lifecycle of EBS-backed AMIs. Specify <code>EVENT_BASED_POLICY </code> to create an event-based policy that performs specific actions when a defined event occurs in your Amazon Web Services account.</p> <p>The default is <code>EBS_SNAPSHOT_MANAGEMENT</code>.</p>',
            ),
          ),
        ]),
        ResourceTypes: v.intersect([
          ResourceTypeValuesListSchema,
          v.pipe(
            v.any(),
            v.description(
              ' <b>[Snapshot policies only]</b> The target resource type for snapshot and AMI lifecycle policies. Use <code>VOLUME </code>to create snapshots of individual volumes or use <code>INSTANCE</code> to create multi-volume snapshots from the volumes for an instance.',
            ),
          ),
        ]),
        ResourceLocations: v.intersect([
          ResourceLocationListSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p> <b>[Snapshot and AMI policies only]</b> The location of the resources to backup. If the source resources are located in an Amazon Web Services Region, specify <code>CLOUD</code>. If the source resources are located on an Outpost in your account, specify <code>OUTPOST</code>.</p> <p>If you specify <code>OUTPOST</code>, Amazon Data Lifecycle Manager backs up all resources of the specified type with matching target tags across all of the Outposts in your account.</p>',
            ),
          ),
        ]),
        TargetTags: v.intersect([
          TargetTagListSchema,
          v.pipe(
            v.any(),
            v.description(
              ' <b>[Snapshot and AMI policies only]</b> The single tag that identifies targeted resources for this policy.',
            ),
          ),
        ]),
        Schedules: v.intersect([
          ScheduleListSchema,
          v.pipe(
            v.any(),
            v.description(
              ' <b>[Snapshot and AMI policies only]</b> The schedules of policy-defined actions for snapshot and AMI lifecycle policies. A policy can have up to four schedules—one mandatory schedule and up to three optional schedules.',
            ),
          ),
        ]),
        Parameters: v.intersect([
          ParametersSchema,
          v.pipe(
            v.any(),
            v.description(
              "<p> <b>[Snapshot and AMI policies only]</b> A set of optional parameters for snapshot and AMI lifecycle policies. </p> <note> <p>If you are modifying a policy that was created or previously modified using the Amazon Data Lifecycle Manager console, then you must include this parameter and specify either the default values or the new values that you require. You can't omit this parameter or set its values to null.</p> </note>",
            ),
          ),
        ]),
        EventSource: v.intersect([
          EventSourceSchema,
          v.pipe(
            v.any(),
            v.description(
              ' <b>[Event-based policies only]</b> The event that activates the event-based policy.',
            ),
          ),
        ]),
        Actions: v.intersect([
          ActionListSchema,
          v.pipe(
            v.any(),
            v.description(
              ' <b>[Event-based policies only]</b> The actions to be performed when the event-based policy is activated. You can specify only one action per policy.',
            ),
          ),
        ]),
      }),
    ),
    v.description(' <b>[All policy types]</b> Specifies the configuration of a lifecycle policy.'),
  ),
  v.metadata({ ref: 'PolicyDetails' }),
)

export type PolicyDetails = v.InferOutput<typeof PolicyDetailsSchema>

export const PolicyArnSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(
      /^arn:aws(-[a-z]{1,3}){0,2}:dlm:[A-Za-z0-9_\/.-]{0,63}:\d+:policy\/[0-9A-Za-z_-]{1,128}$/,
    ),
    v.minCodePoints(0),
    v.maxCodePoints(2048),
  ),
  v.metadata({ ref: 'PolicyArn' }),
)

export type PolicyArn = v.InferOutput<typeof PolicyArnSchema>

export const LifecyclePolicySchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        PolicyId: v.intersect([
          PolicyIdSchema,
          v.pipe(v.any(), v.description('The identifier of the lifecycle policy.')),
        ]),
        Description: v.intersect([
          PolicyDescriptionSchema,
          v.pipe(v.any(), v.description('The description of the lifecycle policy.')),
        ]),
        State: v.intersect([
          GettablePolicyStateValuesSchema,
          v.pipe(v.any(), v.description('The activation state of the lifecycle policy.')),
        ]),
        StatusMessage: v.intersect([
          StatusMessageSchema,
          v.pipe(v.any(), v.description('The description of the status.')),
        ]),
        ExecutionRoleArn: v.intersect([
          ExecutionRoleArnSchema,
          v.pipe(
            v.any(),
            v.description(
              'The Amazon Resource Name (ARN) of the IAM role used to run the operations specified by the lifecycle policy.',
            ),
          ),
        ]),
        DateCreated: v.intersect([
          TimestampSchema,
          v.pipe(
            v.any(),
            v.description('The local date and time when the lifecycle policy was created.'),
          ),
        ]),
        DateModified: v.intersect([
          TimestampSchema,
          v.pipe(
            v.any(),
            v.description('The local date and time when the lifecycle policy was last modified.'),
          ),
        ]),
        PolicyDetails: v.intersect([
          PolicyDetailsSchema,
          v.pipe(v.any(), v.description('The configuration of the lifecycle policy')),
        ]),
        Tags: v.intersect([TagMapSchema, v.pipe(v.any(), v.description('The tags.'))]),
        PolicyArn: v.intersect([
          PolicyArnSchema,
          v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the policy.')),
        ]),
      }),
    ),
    v.description(
      ' <b>[All policy types]</b> Detailed information about a snapshot, AMI, or event-based lifecycle policy.',
    ),
  ),
  v.metadata({ ref: 'LifecyclePolicy' }),
)

export type LifecyclePolicy = v.InferOutput<typeof LifecyclePolicySchema>

export const GetLifecyclePolicyResponseSchema = v.pipe(
  v.partial(
    v.object({
      Policy: v.intersect([
        LifecyclePolicySchema,
        v.pipe(v.any(), v.description('Detailed information about the lifecycle policy.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'GetLifecyclePolicyResponse' }),
)

export type GetLifecyclePolicyResponse = v.InferOutput<typeof GetLifecyclePolicyResponseSchema>

export const ListTagsForResourceResponseSchema = v.pipe(
  v.partial(
    v.object({
      Tags: v.intersect([
        TagMapSchema,
        v.pipe(v.any(), v.description('Information about the tags.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListTagsForResourceResponse' }),
)

export type ListTagsForResourceResponse = v.InferOutput<typeof ListTagsForResourceResponseSchema>

export const TagResourceResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'TagResourceResponse' }),
)

export type TagResourceResponse = v.InferOutput<typeof TagResourceResponseSchema>

export const UntagResourceResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'UntagResourceResponse' }),
)

export type UntagResourceResponse = v.InferOutput<typeof UntagResourceResponseSchema>

export const TagKeySchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(/^(?!aws:)[a-zA-Z+-=._:\/]+$/),
    v.minCodePoints(1),
    v.maxCodePoints(128),
  ),
  v.metadata({ ref: 'TagKey' }),
)

export type TagKey = v.InferOutput<typeof TagKeySchema>

export const UpdateLifecyclePolicyResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'UpdateLifecyclePolicyResponse' }),
)

export type UpdateLifecyclePolicyResponse = v.InferOutput<
  typeof UpdateLifecyclePolicyResponseSchema
>

export const SettablePolicyStateValuesSchema = v.pipe(
  v.picklist(['ENABLED', 'DISABLED']),
  v.metadata({ ref: 'SettablePolicyStateValues' }),
)

export type SettablePolicyStateValues = v.InferOutput<typeof SettablePolicyStateValuesSchema>

export const CreateLifecyclePolicyRequestSchema = v.pipe(
  v.object({
    ExecutionRoleArn: v.intersect([
      ExecutionRoleArnSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon Resource Name (ARN) of the IAM role used to run the operations specified by the lifecycle policy.',
        ),
      ),
    ]),
    Description: v.intersect([
      PolicyDescriptionSchema,
      v.pipe(
        v.any(),
        v.description(
          'A description of the lifecycle policy. The characters ^[0-9A-Za-z _-]+$ are supported.',
        ),
      ),
    ]),
    State: v.intersect([
      SettablePolicyStateValuesSchema,
      v.pipe(
        v.any(),
        v.description('The desired activation state of the lifecycle policy after creation.'),
      ),
    ]),
    PolicyDetails: v.intersect([
      PolicyDetailsSchema,
      v.pipe(v.any(), v.description('The configuration details of the lifecycle policy.')),
    ]),
    Tags: v.optional(
      v.intersect([
        TagMapSchema,
        v.pipe(
          v.any(),
          v.description('The tags to apply to the lifecycle policy during creation.'),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'CreateLifecyclePolicyRequest' }),
)

export type CreateLifecyclePolicyRequest = v.InferOutput<typeof CreateLifecyclePolicyRequestSchema>

export const DeleteLifecyclePolicyRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DeleteLifecyclePolicyRequest' }),
)

export type DeleteLifecyclePolicyRequest = v.InferOutput<typeof DeleteLifecyclePolicyRequestSchema>

export const PolicyIdListSchema = v.pipe(
  v.array(PolicyIdSchema),
  v.metadata({ ref: 'PolicyIdList' }),
)

export type PolicyIdList = v.InferOutput<typeof PolicyIdListSchema>

export const TargetTagsFilterListSchema = v.pipe(
  v.pipe(v.array(TagFilterSchema), v.minLength(1), v.maxLength(50)),
  v.metadata({ ref: 'TargetTagsFilterList' }),
)

export type TargetTagsFilterList = v.InferOutput<typeof TargetTagsFilterListSchema>

export const TagsToAddFilterListSchema = v.pipe(
  v.pipe(v.array(TagFilterSchema), v.minLength(0), v.maxLength(50)),
  v.metadata({ ref: 'TagsToAddFilterList' }),
)

export type TagsToAddFilterList = v.InferOutput<typeof TagsToAddFilterListSchema>

export const GetLifecyclePoliciesRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'GetLifecyclePoliciesRequest' }),
)

export type GetLifecyclePoliciesRequest = v.InferOutput<typeof GetLifecyclePoliciesRequestSchema>

export const GetLifecyclePolicyRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'GetLifecyclePolicyRequest' }),
)

export type GetLifecyclePolicyRequest = v.InferOutput<typeof GetLifecyclePolicyRequestSchema>

export const ListTagsForResourceRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'ListTagsForResourceRequest' }),
)

export type ListTagsForResourceRequest = v.InferOutput<typeof ListTagsForResourceRequestSchema>

export const TagKeyListSchema = v.pipe(
  v.pipe(v.array(TagKeySchema), v.minLength(1), v.maxLength(200)),
  v.metadata({ ref: 'TagKeyList' }),
)

export type TagKeyList = v.InferOutput<typeof TagKeyListSchema>

export const TagResourceRequestSchema = v.pipe(
  v.object({
    Tags: v.intersect([TagMapSchema, v.pipe(v.any(), v.description('One or more tags.'))]),
  }),
  v.metadata({ ref: 'TagResourceRequest' }),
)

export type TagResourceRequest = v.InferOutput<typeof TagResourceRequestSchema>

export const UntagResourceRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'UntagResourceRequest' }),
)

export type UntagResourceRequest = v.InferOutput<typeof UntagResourceRequestSchema>

export const UpdateLifecyclePolicyRequestSchema = v.pipe(
  v.partial(
    v.object({
      ExecutionRoleArn: v.intersect([
        ExecutionRoleArnSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Resource Name (ARN) of the IAM role used to run the operations specified by the lifecycle policy.',
          ),
        ),
      ]),
      State: v.intersect([
        SettablePolicyStateValuesSchema,
        v.pipe(
          v.any(),
          v.description('The desired activation state of the lifecycle policy after creation.'),
        ),
      ]),
      Description: v.intersect([
        PolicyDescriptionSchema,
        v.pipe(v.any(), v.description('A description of the lifecycle policy.')),
      ]),
      PolicyDetails: v.intersect([
        PolicyDetailsSchema,
        v.pipe(
          v.any(),
          v.description(
            'The configuration of the lifecycle policy. You cannot update the policy type or the resource type.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'UpdateLifecyclePolicyRequest' }),
)

export type UpdateLifecyclePolicyRequest = v.InferOutput<typeof UpdateLifecyclePolicyRequestSchema>

export const XAmzContentSha256ParamsSchema = resolver(v.string())
export const XAmzDateParamsSchema = resolver(v.string())
export const XAmzAlgorithmParamsSchema = resolver(v.string())
export const XAmzCredentialParamsSchema = resolver(v.string())
export const XAmzSecurityTokenParamsSchema = resolver(v.string())
export const XAmzSignatureParamsSchema = resolver(v.string())
export const XAmzSignedHeadersParamsSchema = resolver(v.string())

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}
