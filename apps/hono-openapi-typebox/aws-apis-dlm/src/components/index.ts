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

export const PolicyIdSchema = Type.String({
  ref: 'PolicyId',
  pattern: 'policy-[A-Za-z0-9]+',
  minLength: 0,
  maxLength: 64,
})

export type PolicyId = Static<typeof PolicyIdSchema>

export const CreateLifecyclePolicyResponseSchema = Type.Object(
  {
    PolicyId: Type.Optional(
      Type.Intersect([
        PolicyIdSchema,
        Type.Any({ description: 'The identifier of the lifecycle policy.' }),
      ]),
    ),
  },
  { ref: 'CreateLifecyclePolicyResponse' },
)

export type CreateLifecyclePolicyResponse = Static<typeof CreateLifecyclePolicyResponseSchema>

export const PolicyTypeValuesSchema = Type.Union(
  [
    Type.Literal('EBS_SNAPSHOT_MANAGEMENT'),
    Type.Literal('IMAGE_MANAGEMENT'),
    Type.Literal('EVENT_BASED_POLICY'),
  ],
  { ref: 'PolicyTypeValues' },
)

export type PolicyTypeValues = Static<typeof PolicyTypeValuesSchema>

export const ResourceTypeValuesSchema = Type.Union(
  [Type.Literal('VOLUME'), Type.Literal('INSTANCE')],
  { ref: 'ResourceTypeValues' },
)

export type ResourceTypeValues = Static<typeof ResourceTypeValuesSchema>

export const ResourceTypeValuesListSchema = Type.Array(ResourceTypeValuesSchema, {
  ref: 'ResourceTypeValuesList',
  minItems: 1,
  maxItems: 1,
})

export type ResourceTypeValuesList = Static<typeof ResourceTypeValuesListSchema>

export const ResourceLocationValuesSchema = Type.Union(
  [Type.Literal('CLOUD'), Type.Literal('OUTPOST')],
  { ref: 'ResourceLocationValues' },
)

export type ResourceLocationValues = Static<typeof ResourceLocationValuesSchema>

export const ResourceLocationListSchema = Type.Array(ResourceLocationValuesSchema, {
  ref: 'ResourceLocationList',
  minItems: 1,
  maxItems: 1,
})

export type ResourceLocationList = Static<typeof ResourceLocationListSchema>

export const StringSchema = Type.String({
  ref: 'String',
  pattern: '[\\p{all}]*',
  minLength: 0,
  maxLength: 500,
})

export type String = Static<typeof StringSchema>

export const TagSchema = Type.Object(
  {
    Key: Type.Intersect([StringSchema, Type.Any({ description: 'The tag key.' })]),
    Value: Type.Intersect([StringSchema, Type.Any({ description: 'The tag value.' })]),
  },
  { ref: 'Tag', description: 'Specifies a tag for a resource.' },
)

export type Tag = Static<typeof TagSchema>

export const TargetTagListSchema = Type.Array(TagSchema, {
  ref: 'TargetTagList',
  minItems: 1,
  maxItems: 50,
})

export type TargetTagList = Static<typeof TargetTagListSchema>

export const ScheduleNameSchema = Type.String({
  ref: 'ScheduleName',
  pattern: '[0-9A-Za-z _-]+',
  minLength: 0,
  maxLength: 120,
})

export type ScheduleName = Static<typeof ScheduleNameSchema>

export const CopyTagsSchema = Type.Boolean({ ref: 'CopyTags' })

export type CopyTags = Static<typeof CopyTagsSchema>

export const TagsToAddListSchema = Type.Array(TagSchema, {
  ref: 'TagsToAddList',
  minItems: 0,
  maxItems: 45,
})

export type TagsToAddList = Static<typeof TagsToAddListSchema>

export const VariableTagsListSchema = Type.Array(TagSchema, {
  ref: 'VariableTagsList',
  minItems: 0,
  maxItems: 45,
})

export type VariableTagsList = Static<typeof VariableTagsListSchema>

export const LocationValuesSchema = Type.Union(
  [Type.Literal('CLOUD'), Type.Literal('OUTPOST_LOCAL')],
  { ref: 'LocationValues' },
)

export type LocationValues = Static<typeof LocationValuesSchema>

export const IntervalSchema = Type.Integer({ ref: 'Interval', minimum: 1 })

export type Interval = Static<typeof IntervalSchema>

export const IntervalUnitValuesSchema = Type.Literal('HOURS', { ref: 'IntervalUnitValues' })

export type IntervalUnitValues = Static<typeof IntervalUnitValuesSchema>

export const TimeSchema = Type.String({
  ref: 'Time',
  pattern: '^(0[0-9]|1[0-9]|2[0-3]):[0-5][0-9]$',
  minLength: 5,
  maxLength: 5,
})

export type Time = Static<typeof TimeSchema>

export const TimesListSchema = Type.Array(TimeSchema, { ref: 'TimesList', maxItems: 1 })

export type TimesList = Static<typeof TimesListSchema>

export const CronExpressionSchema = Type.String({
  ref: 'CronExpression',
  pattern: 'cron\\([^\\n]{11,100}\\)',
  minLength: 17,
  maxLength: 106,
})

export type CronExpression = Static<typeof CronExpressionSchema>

export const CreateRuleSchema = Type.Object(
  {
    Location: Type.Optional(
      Type.Intersect([
        LocationValuesSchema,
        Type.Any({
          description:
            '<p> <b>[Snapshot policies only]</b> Specifies the destination for snapshots created by the policy. To create snapshots in the same Region as the source resource, specify <code>CLOUD</code>. To create snapshots on the same Outpost as the source resource, specify <code>OUTPOST_LOCAL</code>. If you omit this parameter, <code>CLOUD</code> is used by default.</p> <p>If the policy targets resources in an Amazon Web Services Region, then you must create snapshots in the same Region as the source resource. If the policy targets resources on an Outpost, then you can create snapshots on the same Outpost as the source resource, or in the Region of that Outpost.</p>',
        }),
      ]),
    ),
    Interval: Type.Optional(
      Type.Intersect([
        IntervalSchema,
        Type.Any({
          description:
            'The interval between snapshots. The supported values are 1, 2, 3, 4, 6, 8, 12, and 24.',
        }),
      ]),
    ),
    IntervalUnit: Type.Optional(
      Type.Intersect([IntervalUnitValuesSchema, Type.Any({ description: 'The interval unit.' })]),
    ),
    Times: Type.Optional(
      Type.Intersect([
        TimesListSchema,
        Type.Any({
          description:
            '<p>The time, in UTC, to start the operation. The supported format is hh:mm.</p> <p>The operation occurs within a one-hour window following the specified time. If you do not specify a time, Amazon Data Lifecycle Manager selects a time within the next 24 hours.</p>',
        }),
      ]),
    ),
    CronExpression: Type.Optional(
      Type.Intersect([
        CronExpressionSchema,
        Type.Any({
          description:
            'The schedule, as a Cron expression. The schedule interval must be between 1 hour and 1 year. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/events/ScheduledEvents.html#CronExpressions">Cron expressions</a> in the <i>Amazon CloudWatch User Guide</i>.',
        }),
      ]),
    ),
  },
  {
    ref: 'CreateRule',
    description:
      '<p> <b>[Snapshot and AMI policies only]</b> Specifies when the policy should create snapshots or AMIs.</p> <note> <ul> <li> <p>You must specify either <b>CronExpression</b>, or <b>Interval</b>, <b>IntervalUnit</b>, and <b>Times</b>.</p> </li> <li> <p>If you need to specify an <a>ArchiveRule</a> for the schedule, then you must specify a creation frequency of at least 28 days.</p> </li> </ul> </note>',
  },
)

export type CreateRule = Static<typeof CreateRuleSchema>

export const StandardTierRetainRuleCountSchema = Type.Integer({
  ref: 'StandardTierRetainRuleCount',
  minimum: 0,
  maximum: 1000,
})

export type StandardTierRetainRuleCount = Static<typeof StandardTierRetainRuleCountSchema>

export const StandardTierRetainRuleIntervalSchema = Type.Integer({
  ref: 'StandardTierRetainRuleInterval',
  minimum: 0,
})

export type StandardTierRetainRuleInterval = Static<typeof StandardTierRetainRuleIntervalSchema>

export const RetentionIntervalUnitValuesSchema = Type.Union(
  [Type.Literal('DAYS'), Type.Literal('WEEKS'), Type.Literal('MONTHS'), Type.Literal('YEARS')],
  { ref: 'RetentionIntervalUnitValues' },
)

export type RetentionIntervalUnitValues = Static<typeof RetentionIntervalUnitValuesSchema>

export const RetainRuleSchema = Type.Object(
  {
    Count: Type.Optional(
      Type.Intersect([
        StandardTierRetainRuleCountSchema,
        Type.Any({
          description:
            'The number of snapshots to retain for each volume, up to a maximum of 1000. For example if you want to retain a maximum of three snapshots, specify <code>3</code>. When the fourth snapshot is created, the oldest retained snapshot is deleted, or it is moved to the archive tier if you have specified an <a>ArchiveRule</a>.',
        }),
      ]),
    ),
    Interval: Type.Optional(
      Type.Intersect([
        StandardTierRetainRuleIntervalSchema,
        Type.Any({
          description:
            'The amount of time to retain each snapshot. The maximum is 100 years. This is equivalent to 1200 months, 5200 weeks, or 36500 days.',
        }),
      ]),
    ),
    IntervalUnit: Type.Optional(
      Type.Intersect([
        RetentionIntervalUnitValuesSchema,
        Type.Any({
          description:
            'The unit of time for time-based retention. For example, to retain snapshots for 3 months, specify <code>Interval=3</code> and <code>IntervalUnit=MONTHS</code>. Once the snapshot has been retained for 3 months, it is deleted, or it is moved to the archive tier if you have specified an <a>ArchiveRule</a>.',
        }),
      ]),
    ),
  },
  {
    ref: 'RetainRule',
    description:
      '<p> <b>[Snapshot and AMI policies only]</b> Specifies a retention rule for snapshots created by snapshot policies, or for AMIs created by AMI policies.</p> <note> <p>For snapshot policies that have an <a>ArchiveRule</a>, this retention rule applies to standard tier retention. When the retention threshold is met, snapshots are moved from the standard to the archive tier.</p> <p>For snapshot policies that do not have an <b>ArchiveRule</b>, snapshots are permanently deleted when this retention threshold is met.</p> </note> <p>You can retain snapshots based on either a count or a time interval.</p> <ul> <li> <p> <b>Count-based retention</b> </p> <p>You must specify <b>Count</b>. If you specify an <a>ArchiveRule</a> for the schedule, then you can specify a retention count of <code>0</code> to archive snapshots immediately after creation. If you specify a <a>FastRestoreRule</a>, <a>ShareRule</a>, or a <a>CrossRegionCopyRule</a>, then you must specify a retention count of <code>1</code> or more.</p> </li> <li> <p> <b>Age-based retention</b> </p> <p>You must specify <b>Interval</b> and <b>IntervalUnit</b>. If you specify an <a>ArchiveRule</a> for the schedule, then you can specify a retention interval of <code>0</code> days to archive snapshots immediately after creation. If you specify a <a>FastRestoreRule</a>, <a>ShareRule</a>, or a <a>CrossRegionCopyRule</a>, then you must specify a retention interval of <code>1</code> day or more.</p> </li> </ul>',
  },
)

export type RetainRule = Static<typeof RetainRuleSchema>

export const CountSchema = Type.Integer({ ref: 'Count', minimum: 1, maximum: 1000 })

export type Count = Static<typeof CountSchema>

export const AvailabilityZoneSchema = Type.String({
  ref: 'AvailabilityZone',
  pattern: '([a-z]+-){2,3}\\d[a-z]',
  minLength: 0,
  maxLength: 16,
})

export type AvailabilityZone = Static<typeof AvailabilityZoneSchema>

export const AvailabilityZoneListSchema = Type.Array(AvailabilityZoneSchema, {
  ref: 'AvailabilityZoneList',
  minItems: 1,
  maxItems: 10,
})

export type AvailabilityZoneList = Static<typeof AvailabilityZoneListSchema>

export const FastRestoreRuleSchema = Type.Object(
  {
    Count: Type.Optional(
      Type.Intersect([
        CountSchema,
        Type.Any({
          description: 'The number of snapshots to be enabled with fast snapshot restore.',
        }),
      ]),
    ),
    Interval: Type.Optional(
      Type.Intersect([
        IntervalSchema,
        Type.Any({
          description:
            'The amount of time to enable fast snapshot restore. The maximum is 100 years. This is equivalent to 1200 months, 5200 weeks, or 36500 days.',
        }),
      ]),
    ),
    IntervalUnit: Type.Optional(
      Type.Intersect([
        RetentionIntervalUnitValuesSchema,
        Type.Any({ description: 'The unit of time for enabling fast snapshot restore.' }),
      ]),
    ),
    AvailabilityZones: Type.Intersect([
      AvailabilityZoneListSchema,
      Type.Any({ description: 'The Availability Zones in which to enable fast snapshot restore.' }),
    ]),
  },
  {
    ref: 'FastRestoreRule',
    description:
      ' <b>[Snapshot policies only]</b> Specifies a rule for enabling fast snapshot restore for snapshots created by snapshot policies. You can enable fast snapshot restore based on either a count or a time interval.',
  },
)

export type FastRestoreRule = Static<typeof FastRestoreRuleSchema>

export const TargetRegionSchema = Type.String({
  ref: 'TargetRegion',
  pattern: '([a-z]+-){2,3}\\d',
  minLength: 0,
  maxLength: 16,
})

export type TargetRegion = Static<typeof TargetRegionSchema>

export const TargetSchema = Type.String({
  ref: 'Target',
  pattern: '^[\\w:\\-\\/\\*]+$',
  minLength: 0,
  maxLength: 2048,
})

export type Target = Static<typeof TargetSchema>

export const EncryptedSchema = Type.Boolean({ ref: 'Encrypted' })

export type Encrypted = Static<typeof EncryptedSchema>

export const CmkArnSchema = Type.String({
  ref: 'CmkArn',
  pattern: 'arn:aws(-[a-z]{1,3}){0,2}:kms:([a-z]+-){2,3}\\d:\\d+:key/.*',
  minLength: 0,
  maxLength: 2048,
})

export type CmkArn = Static<typeof CmkArnSchema>

export const CopyTagsNullableSchema = Type.Boolean({ ref: 'CopyTagsNullable' })

export type CopyTagsNullable = Static<typeof CopyTagsNullableSchema>

export const CrossRegionCopyRetainRuleSchema = Type.Object(
  {
    Interval: Type.Optional(
      Type.Intersect([
        IntervalSchema,
        Type.Any({
          description:
            'The amount of time to retain a cross-Region snapshot or AMI copy. The maximum is 100 years. This is equivalent to 1200 months, 5200 weeks, or 36500 days.',
        }),
      ]),
    ),
    IntervalUnit: Type.Optional(
      Type.Intersect([
        RetentionIntervalUnitValuesSchema,
        Type.Any({
          description:
            'The unit of time for time-based retention. For example, to retain a cross-Region copy for 3 months, specify <code>Interval=3</code> and <code>IntervalUnit=MONTHS</code>.',
        }),
      ]),
    ),
  },
  {
    ref: 'CrossRegionCopyRetainRule',
    description:
      'Specifies a retention rule for cross-Region snapshot copies created by snapshot or event-based policies, or cross-Region AMI copies created by AMI policies. After the retention period expires, the cross-Region copy is deleted.',
  },
)

export type CrossRegionCopyRetainRule = Static<typeof CrossRegionCopyRetainRuleSchema>

export const CrossRegionCopyDeprecateRuleSchema = Type.Object(
  {
    Interval: Type.Optional(
      Type.Intersect([
        IntervalSchema,
        Type.Any({
          description:
            "The period after which to deprecate the cross-Region AMI copies. The period must be less than or equal to the cross-Region AMI copy retention period, and it can't be greater than 10 years. This is equivalent to 120 months, 520 weeks, or 3650 days.",
        }),
      ]),
    ),
    IntervalUnit: Type.Optional(
      Type.Intersect([
        RetentionIntervalUnitValuesSchema,
        Type.Any({
          description:
            'The unit of time in which to measure the <b>Interval</b>. For example, to deprecate a cross-Region AMI copy after 3 months, specify <code>Interval=3</code> and <code>IntervalUnit=MONTHS</code>.',
        }),
      ]),
    ),
  },
  {
    ref: 'CrossRegionCopyDeprecateRule',
    description:
      ' <b>[AMI policies only]</b> Specifies an AMI deprecation rule for cross-Region AMI copies created by an AMI policy.',
  },
)

export type CrossRegionCopyDeprecateRule = Static<typeof CrossRegionCopyDeprecateRuleSchema>

export const CrossRegionCopyRuleSchema = Type.Object(
  {
    TargetRegion: Type.Optional(
      Type.Intersect([
        TargetRegionSchema,
        Type.Any({
          description:
            '<note> <p>Avoid using this parameter when creating new policies. Instead, use <b>Target</b> to specify a target Region or a target Outpost for snapshot copies.</p> <p>For policies created before the <b>Target</b> parameter was introduced, this parameter indicates the target Region for snapshot copies.</p> </note>',
        }),
      ]),
    ),
    Target: Type.Optional(
      Type.Intersect([
        TargetSchema,
        Type.Any({
          description:
            '<p>The target Region or the Amazon Resource Name (ARN) of the target Outpost for the snapshot copies.</p> <p>Use this parameter instead of <b>TargetRegion</b>. Do not specify both.</p>',
        }),
      ]),
    ),
    Encrypted: Type.Intersect([
      EncryptedSchema,
      Type.Any({
        description:
          'To encrypt a copy of an unencrypted snapshot if encryption by default is not enabled, enable encryption using this parameter. Copies of encrypted snapshots are encrypted, even if this parameter is false or if encryption by default is not enabled.',
      }),
    ]),
    CmkArn: Type.Optional(
      Type.Intersect([
        CmkArnSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) of the KMS key to use for EBS encryption. If this parameter is not specified, the default KMS key for the account is used.',
        }),
      ]),
    ),
    CopyTags: Type.Optional(
      Type.Intersect([
        CopyTagsNullableSchema,
        Type.Any({
          description:
            'Indicates whether to copy all user-defined tags from the source snapshot or AMI to the cross-Region copy.',
        }),
      ]),
    ),
    RetainRule: Type.Optional(
      Type.Intersect([
        CrossRegionCopyRetainRuleSchema,
        Type.Any({
          description:
            'The retention rule that indicates how long the cross-Region snapshot or AMI copies are to be retained in the destination Region.',
        }),
      ]),
    ),
    DeprecateRule: Type.Optional(
      Type.Intersect([
        CrossRegionCopyDeprecateRuleSchema,
        Type.Any({
          description:
            ' <b>[AMI policies only]</b> The AMI deprecation rule for cross-Region AMI copies created by the rule.',
        }),
      ]),
    ),
  },
  {
    ref: 'CrossRegionCopyRule',
    description:
      '<p> <b>[Snapshot and AMI policies only]</b> Specifies a cross-Region copy rule for snapshot and AMI policies.</p> <note> <p>To specify a cross-Region copy action for event-based polices, use <a>CrossRegionCopyAction</a>.</p> </note>',
  },
)

export type CrossRegionCopyRule = Static<typeof CrossRegionCopyRuleSchema>

export const CrossRegionCopyRulesSchema = Type.Array(CrossRegionCopyRuleSchema, {
  ref: 'CrossRegionCopyRules',
  minItems: 0,
  maxItems: 3,
})

export type CrossRegionCopyRules = Static<typeof CrossRegionCopyRulesSchema>

export const AwsAccountIdSchema = Type.String({
  ref: 'AwsAccountId',
  pattern: '^[0-9]{12}$',
  minLength: 12,
  maxLength: 12,
})

export type AwsAccountId = Static<typeof AwsAccountIdSchema>

export const ShareTargetAccountListSchema = Type.Array(AwsAccountIdSchema, {
  ref: 'ShareTargetAccountList',
  minItems: 1,
})

export type ShareTargetAccountList = Static<typeof ShareTargetAccountListSchema>

export const ShareRuleSchema = Type.Object(
  {
    TargetAccounts: Type.Intersect([
      ShareTargetAccountListSchema,
      Type.Any({
        description:
          'The IDs of the Amazon Web Services accounts with which to share the snapshots.',
      }),
    ]),
    UnshareInterval: Type.Optional(
      Type.Intersect([
        IntervalSchema,
        Type.Any({
          description:
            'The period after which snapshots that are shared with other Amazon Web Services accounts are automatically unshared.',
        }),
      ]),
    ),
    UnshareIntervalUnit: Type.Optional(
      Type.Intersect([
        RetentionIntervalUnitValuesSchema,
        Type.Any({ description: 'The unit of time for the automatic unsharing interval.' }),
      ]),
    ),
  },
  {
    ref: 'ShareRule',
    description:
      ' <b>[Snapshot policies only]</b> Specifies a rule for sharing snapshots across Amazon Web Services accounts.',
  },
)

export type ShareRule = Static<typeof ShareRuleSchema>

export const ShareRulesSchema = Type.Array(ShareRuleSchema, {
  ref: 'ShareRules',
  minItems: 0,
  maxItems: 1,
})

export type ShareRules = Static<typeof ShareRulesSchema>

export const DeprecateRuleSchema = Type.Object(
  {
    Count: Type.Optional(
      Type.Intersect([
        CountSchema,
        Type.Any({
          description:
            "If the schedule has a count-based retention rule, this parameter specifies the number of oldest AMIs to deprecate. The count must be less than or equal to the schedule's retention count, and it can't be greater than 1000.",
        }),
      ]),
    ),
    Interval: Type.Optional(
      Type.Intersect([
        IntervalSchema,
        Type.Any({
          description:
            "If the schedule has an age-based retention rule, this parameter specifies the period after which to deprecate AMIs created by the schedule. The period must be less than or equal to the schedule's retention period, and it can't be greater than 10 years. This is equivalent to 120 months, 520 weeks, or 3650 days.",
        }),
      ]),
    ),
    IntervalUnit: Type.Optional(
      Type.Intersect([
        RetentionIntervalUnitValuesSchema,
        Type.Any({ description: 'The unit of time in which to measure the <b>Interval</b>.' }),
      ]),
    ),
  },
  {
    ref: 'DeprecateRule',
    description:
      '<p> <b>[AMI policies only]</b> Specifies an AMI deprecation rule for AMIs created by an AMI lifecycle policy.</p> <p>For age-based schedules, you must specify <b>Interval</b> and <b>IntervalUnit</b>. For count-based schedules, you must specify <b>Count</b>.</p>',
  },
)

export type DeprecateRule = Static<typeof DeprecateRuleSchema>

export const RetentionArchiveTierSchema = Type.Object(
  {
    Count: Type.Optional(
      Type.Intersect([
        CountSchema,
        Type.Any({
          description:
            'The maximum number of snapshots to retain in the archive storage tier for each volume. The count must ensure that each snapshot remains in the archive tier for at least 90 days. For example, if the schedule creates snapshots every 30 days, you must specify a count of 3 or more to ensure that each snapshot is archived for at least 90 days.',
        }),
      ]),
    ),
    Interval: Type.Optional(
      Type.Intersect([
        IntervalSchema,
        Type.Any({
          description:
            'Specifies the period of time to retain snapshots in the archive tier. After this period expires, the snapshot is permanently deleted.',
        }),
      ]),
    ),
    IntervalUnit: Type.Optional(
      Type.Intersect([
        RetentionIntervalUnitValuesSchema,
        Type.Any({
          description:
            'The unit of time in which to measure the <b>Interval</b>. For example, to retain a snapshots in the archive tier for 6 months, specify <code>Interval=6</code> and <code>IntervalUnit=MONTHS</code>.',
        }),
      ]),
    ),
  },
  {
    ref: 'RetentionArchiveTier',
    description:
      '<p> <b>[Snapshot policies only]</b> Describes the retention rule for archived snapshots. Once the archive retention threshold is met, the snapshots are permanently deleted from the archive tier.</p> <note> <p>The archive retention rule must retain snapshots in the archive tier for a minimum of 90 days.</p> </note> <p>For <b>count-based schedules</b>, you must specify <b>Count</b>. For <b>age-based schedules</b>, you must specify <b>Interval</b> and <b> IntervalUnit</b>.</p> <p>For more information about using snapshot archiving, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/snapshot-ami-policy.html#dlm-archive">Considerations for snapshot lifecycle policies</a>.</p>',
  },
)

export type RetentionArchiveTier = Static<typeof RetentionArchiveTierSchema>

export const ArchiveRetainRuleSchema = Type.Object(
  {
    RetentionArchiveTier: Type.Intersect([
      RetentionArchiveTierSchema,
      Type.Any({
        description:
          'Information about retention period in the Amazon EBS Snapshots Archive. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/WindowsGuide/snapshot-archive.html">Archive Amazon EBS snapshots</a>.',
      }),
    ]),
  },
  {
    ref: 'ArchiveRetainRule',
    description:
      ' <b>[Snapshot policies only]</b> Specifies information about the archive storage tier retention period.',
  },
)

export type ArchiveRetainRule = Static<typeof ArchiveRetainRuleSchema>

export const ArchiveRuleSchema = Type.Object(
  {
    RetainRule: Type.Intersect([
      ArchiveRetainRuleSchema,
      Type.Any({
        description: 'Information about the retention period for the snapshot archiving rule.',
      }),
    ]),
  },
  {
    ref: 'ArchiveRule',
    description:
      ' <b>[Snapshot policies only]</b> Specifies a snapshot archiving rule for a schedule.',
  },
)

export type ArchiveRule = Static<typeof ArchiveRuleSchema>

export const ScheduleSchema = Type.Object(
  {
    Name: Type.Optional(
      Type.Intersect([ScheduleNameSchema, Type.Any({ description: 'The name of the schedule.' })]),
    ),
    CopyTags: Type.Optional(
      Type.Intersect([
        CopyTagsSchema,
        Type.Any({
          description:
            'Copy all user-defined tags on a source volume to snapshots of the volume created by this policy.',
        }),
      ]),
    ),
    TagsToAdd: Type.Optional(
      Type.Intersect([
        TagsToAddListSchema,
        Type.Any({
          description:
            'The tags to apply to policy-created resources. These user-defined tags are in addition to the Amazon Web Services-added lifecycle tags.',
        }),
      ]),
    ),
    VariableTags: Type.Optional(
      Type.Intersect([
        VariableTagsListSchema,
        Type.Any({
          description:
            ' <b>[AMI policies and snapshot policies that target instances only]</b> A collection of key/value pairs with values determined dynamically when the policy is executed. Keys may be any valid Amazon EC2 tag key. Values must be in one of the two following formats: <code>$(instance-id)</code> or <code>$(timestamp)</code>. Variable tags are only valid for EBS Snapshot Management – Instance policies.',
        }),
      ]),
    ),
    CreateRule: Type.Optional(
      Type.Intersect([CreateRuleSchema, Type.Any({ description: 'The creation rule.' })]),
    ),
    RetainRule: Type.Optional(
      Type.Intersect([
        RetainRuleSchema,
        Type.Any({
          description: 'The retention rule for snapshots or AMIs created by the policy.',
        }),
      ]),
    ),
    FastRestoreRule: Type.Optional(
      Type.Intersect([
        FastRestoreRuleSchema,
        Type.Any({
          description:
            ' <b>[Snapshot policies only]</b> The rule for enabling fast snapshot restore.',
        }),
      ]),
    ),
    CrossRegionCopyRules: Type.Optional(
      Type.Intersect([
        CrossRegionCopyRulesSchema,
        Type.Any({
          description:
            "<p>Specifies a rule for copying snapshots or AMIs across regions.</p> <note> <p>You can't specify cross-Region copy rules for policies that create snapshots on an Outpost. If the policy creates snapshots in a Region, then snapshots can be copied to up to three Regions or Outposts.</p> </note>",
        }),
      ]),
    ),
    ShareRules: Type.Optional(
      Type.Intersect([
        ShareRulesSchema,
        Type.Any({
          description:
            ' <b>[Snapshot policies only]</b> The rule for sharing snapshots with other Amazon Web Services accounts.',
        }),
      ]),
    ),
    DeprecateRule: Type.Optional(
      Type.Intersect([
        DeprecateRuleSchema,
        Type.Any({
          description: ' <b>[AMI policies only]</b> The AMI deprecation rule for the schedule.',
        }),
      ]),
    ),
    ArchiveRule: Type.Optional(
      Type.Intersect([
        ArchiveRuleSchema,
        Type.Any({
          description:
            '<p> <b>[Snapshot policies that target volumes only]</b> The snapshot archiving rule for the schedule. When you specify an archiving rule, snapshots are automatically moved from the standard tier to the archive tier once the schedule\'s retention threshold is met. Snapshots are then retained in the archive tier for the archive retention period that you specify. </p> <p>For more information about using snapshot archiving, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/snapshot-ami-policy.html#dlm-archive">Considerations for snapshot lifecycle policies</a>.</p>',
        }),
      ]),
    ),
  },
  {
    ref: 'Schedule',
    description:
      ' <b>[Snapshot and AMI policies only]</b> Specifies a schedule for a snapshot or AMI lifecycle policy.',
  },
)

export type Schedule = Static<typeof ScheduleSchema>

export const ScheduleListSchema = Type.Array(ScheduleSchema, {
  ref: 'ScheduleList',
  minItems: 1,
  maxItems: 4,
})

export type ScheduleList = Static<typeof ScheduleListSchema>

export const ExcludeBootVolumeSchema = Type.Boolean({ ref: 'ExcludeBootVolume' })

export type ExcludeBootVolume = Static<typeof ExcludeBootVolumeSchema>

export const NoRebootSchema = Type.Boolean({ ref: 'NoReboot' })

export type NoReboot = Static<typeof NoRebootSchema>

export const ExcludeDataVolumeTagListSchema = Type.Array(TagSchema, {
  ref: 'ExcludeDataVolumeTagList',
  minItems: 0,
  maxItems: 50,
})

export type ExcludeDataVolumeTagList = Static<typeof ExcludeDataVolumeTagListSchema>

export const ParametersSchema = Type.Object(
  {
    ExcludeBootVolume: Type.Optional(
      Type.Intersect([
        ExcludeBootVolumeSchema,
        Type.Any({
          description:
            ' <b>[Snapshot policies that target instances only]</b> Indicates whether to exclude the root volume from multi-volume snapshot sets. The default is <code>false</code>. If you specify <code>true</code>, then the root volumes attached to targeted instances will be excluded from the multi-volume snapshot sets created by the policy.',
        }),
      ]),
    ),
    NoReboot: Type.Optional(
      Type.Intersect([
        NoRebootSchema,
        Type.Any({
          description:
            ' <b>[AMI policies only]</b> Indicates whether targeted instances are rebooted when the lifecycle policy runs. <code>true</code> indicates that targeted instances are not rebooted when the policy runs. <code>false</code> indicates that target instances are rebooted when the policy runs. The default is <code>true</code> (instances are not rebooted).',
        }),
      ]),
    ),
    ExcludeDataVolumeTags: Type.Optional(
      Type.Intersect([
        ExcludeDataVolumeTagListSchema,
        Type.Any({
          description:
            '<p> <b>[Snapshot policies that target instances only]</b> The tags used to identify data (non-root) volumes to exclude from multi-volume snapshot sets.</p> <p>If you create a snapshot lifecycle policy that targets instances and you specify tags for this parameter, then data volumes with the specified tags that are attached to targeted instances will be excluded from the multi-volume snapshot sets created by the policy.</p>',
        }),
      ]),
    ),
  },
  {
    ref: 'Parameters',
    description:
      '<p> <b>[Snapshot and AMI policies only]</b> Specifies optional parameters for snapshot and AMI policies. The set of valid parameters depends on the combination of policy type and target resource type.</p> <p>If you choose to exclude boot volumes and you specify tags that consequently exclude all of the additional data volumes attached to an instance, then Amazon Data Lifecycle Manager will not create any snapshots for the affected instance, and it will emit a <code>SnapshotsCreateFailed</code> Amazon CloudWatch metric. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/monitor-dlm-cw-metrics.html">Monitor your policies using Amazon CloudWatch</a>.</p>',
  },
)

export type Parameters = Static<typeof ParametersSchema>

export const EventSourceValuesSchema = Type.Literal('MANAGED_CWE', { ref: 'EventSourceValues' })

export type EventSourceValues = Static<typeof EventSourceValuesSchema>

export const EventTypeValuesSchema = Type.Literal('shareSnapshot', { ref: 'EventTypeValues' })

export type EventTypeValues = Static<typeof EventTypeValuesSchema>

export const SnapshotOwnerListSchema = Type.Array(AwsAccountIdSchema, {
  ref: 'SnapshotOwnerList',
  minItems: 0,
  maxItems: 50,
})

export type SnapshotOwnerList = Static<typeof SnapshotOwnerListSchema>

export const DescriptionRegexSchema = Type.String({
  ref: 'DescriptionRegex',
  pattern: '[\\p{all}]*',
  minLength: 0,
  maxLength: 1000,
})

export type DescriptionRegex = Static<typeof DescriptionRegexSchema>

export const EventParametersSchema = Type.Object(
  {
    EventType: Type.Intersect([
      EventTypeValuesSchema,
      Type.Any({
        description: 'The type of event. Currently, only snapshot sharing events are supported.',
      }),
    ]),
    SnapshotOwner: Type.Intersect([
      SnapshotOwnerListSchema,
      Type.Any({
        description:
          'The IDs of the Amazon Web Services accounts that can trigger policy by sharing snapshots with your account. The policy only runs if one of the specified Amazon Web Services accounts shares a snapshot with your account.',
      }),
    ]),
    DescriptionRegex: Type.Intersect([
      DescriptionRegexSchema,
      Type.Any({
        description:
          '<p>The snapshot description that can trigger the policy. The description pattern is specified using a regular expression. The policy runs only if a snapshot with a description that matches the specified pattern is shared with your account.</p> <p>For example, specifying <code>^.*Created for policy: policy-1234567890abcdef0.*$</code> configures the policy to run only if snapshots created by policy <code>policy-1234567890abcdef0</code> are shared with your account.</p>',
      }),
    ]),
  },
  {
    ref: 'EventParameters',
    description:
      ' <b>[Event-based policies only]</b> Specifies an event that activates an event-based policy.',
  },
)

export type EventParameters = Static<typeof EventParametersSchema>

export const EventSourceSchema = Type.Object(
  {
    Type: Type.Intersect([
      EventSourceValuesSchema,
      Type.Any({
        description:
          'The source of the event. Currently only managed CloudWatch Events rules are supported.',
      }),
    ]),
    Parameters: Type.Optional(
      Type.Intersect([
        EventParametersSchema,
        Type.Any({ description: 'Information about the event.' }),
      ]),
    ),
  },
  {
    ref: 'EventSource',
    description:
      ' <b>[Event-based policies only]</b> Specifies an event that activates an event-based policy.',
  },
)

export type EventSource = Static<typeof EventSourceSchema>

export const ActionNameSchema = Type.String({
  ref: 'ActionName',
  pattern: '[0-9A-Za-z _-]+',
  minLength: 0,
  maxLength: 120,
})

export type ActionName = Static<typeof ActionNameSchema>

export const EncryptionConfigurationSchema = Type.Object(
  {
    Encrypted: Type.Intersect([
      EncryptedSchema,
      Type.Any({
        description:
          'To encrypt a copy of an unencrypted snapshot when encryption by default is not enabled, enable encryption using this parameter. Copies of encrypted snapshots are encrypted, even if this parameter is false or when encryption by default is not enabled.',
      }),
    ]),
    CmkArn: Type.Optional(
      Type.Intersect([
        CmkArnSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) of the KMS key to use for EBS encryption. If this parameter is not specified, the default KMS key for the account is used.',
        }),
      ]),
    ),
  },
  {
    ref: 'EncryptionConfiguration',
    description:
      ' <b>[Event-based policies only]</b> Specifies the encryption settings for cross-Region snapshot copies created by event-based policies.',
  },
)

export type EncryptionConfiguration = Static<typeof EncryptionConfigurationSchema>

export const CrossRegionCopyActionSchema = Type.Object(
  {
    Target: Type.Intersect([TargetSchema, Type.Any({ description: 'The target Region.' })]),
    EncryptionConfiguration: Type.Intersect([
      EncryptionConfigurationSchema,
      Type.Any({ description: 'The encryption settings for the copied snapshot.' }),
    ]),
    RetainRule: Type.Optional(CrossRegionCopyRetainRuleSchema),
  },
  {
    ref: 'CrossRegionCopyAction',
    description:
      '<p> <b>[Event-based policies only]</b> Specifies a cross-Region copy action for event-based policies.</p> <note> <p>To specify a cross-Region copy rule for snapshot and AMI policies, use <a>CrossRegionCopyRule</a>.</p> </note>',
  },
)

export type CrossRegionCopyAction = Static<typeof CrossRegionCopyActionSchema>

export const CrossRegionCopyActionListSchema = Type.Array(CrossRegionCopyActionSchema, {
  ref: 'CrossRegionCopyActionList',
  minItems: 0,
  maxItems: 3,
})

export type CrossRegionCopyActionList = Static<typeof CrossRegionCopyActionListSchema>

export const ActionSchema = Type.Object(
  {
    Name: Type.Intersect([
      ActionNameSchema,
      Type.Any({ description: 'A descriptive name for the action.' }),
    ]),
    CrossRegionCopy: Type.Intersect([
      CrossRegionCopyActionListSchema,
      Type.Any({ description: 'The rule for copying shared snapshots across Regions.' }),
    ]),
  },
  {
    ref: 'Action',
    description:
      ' <b>[Event-based policies only]</b> Specifies an action for an event-based policy.',
  },
)

export type Action = Static<typeof ActionSchema>

export const ActionListSchema = Type.Array(ActionSchema, {
  ref: 'ActionList',
  minItems: 1,
  maxItems: 1,
})

export type ActionList = Static<typeof ActionListSchema>

export const TagValueSchema = Type.String({
  ref: 'TagValue',
  pattern: '[\\p{all}]*',
  maxLength: 256,
})

export type TagValue = Static<typeof TagValueSchema>

export const InvalidRequestExceptionSchema = Type.Any({ ref: 'InvalidRequestException' })

export type InvalidRequestException = Static<typeof InvalidRequestExceptionSchema>

export const LimitExceededExceptionSchema = Type.Any({ ref: 'LimitExceededException' })

export type LimitExceededException = Static<typeof LimitExceededExceptionSchema>

export const InternalServerExceptionSchema = Type.Any({ ref: 'InternalServerException' })

export type InternalServerException = Static<typeof InternalServerExceptionSchema>

export const DeleteLifecyclePolicyResponseSchema = Type.Object(
  {},
  { ref: 'DeleteLifecyclePolicyResponse' },
)

export type DeleteLifecyclePolicyResponse = Static<typeof DeleteLifecyclePolicyResponseSchema>

export const ResourceNotFoundExceptionSchema = Type.Any({ ref: 'ResourceNotFoundException' })

export type ResourceNotFoundException = Static<typeof ResourceNotFoundExceptionSchema>

export const PolicyDescriptionSchema = Type.String({
  ref: 'PolicyDescription',
  pattern: '[0-9A-Za-z _-]+',
  minLength: 0,
  maxLength: 500,
})

export type PolicyDescription = Static<typeof PolicyDescriptionSchema>

export const GettablePolicyStateValuesSchema = Type.Union(
  [Type.Literal('ENABLED'), Type.Literal('DISABLED'), Type.Literal('ERROR')],
  { ref: 'GettablePolicyStateValues' },
)

export type GettablePolicyStateValues = Static<typeof GettablePolicyStateValuesSchema>

export const TagMapSchema = Type.Record(Type.String(), TagValueSchema, {
  ref: 'TagMap',
  minProperties: 1,
  maxProperties: 200,
})

export type TagMap = Static<typeof TagMapSchema>

export const LifecyclePolicySummarySchema = Type.Object(
  {
    PolicyId: Type.Optional(
      Type.Intersect([
        PolicyIdSchema,
        Type.Any({ description: 'The identifier of the lifecycle policy.' }),
      ]),
    ),
    Description: Type.Optional(
      Type.Intersect([
        PolicyDescriptionSchema,
        Type.Any({ description: 'The description of the lifecycle policy.' }),
      ]),
    ),
    State: Type.Optional(
      Type.Intersect([
        GettablePolicyStateValuesSchema,
        Type.Any({ description: 'The activation state of the lifecycle policy.' }),
      ]),
    ),
    Tags: Type.Optional(Type.Intersect([TagMapSchema, Type.Any({ description: 'The tags.' })])),
    PolicyType: Type.Optional(
      Type.Intersect([
        PolicyTypeValuesSchema,
        Type.Any({
          description:
            'The type of policy. <code>EBS_SNAPSHOT_MANAGEMENT</code> indicates that the policy manages the lifecycle of Amazon EBS snapshots. <code>IMAGE_MANAGEMENT</code> indicates that the policy manages the lifecycle of EBS-backed AMIs. <code>EVENT_BASED_POLICY</code> indicates that the policy automates cross-account snapshot copies for snapshots that are shared with your account.',
        }),
      ]),
    ),
  },
  { ref: 'LifecyclePolicySummary', description: 'Summary information about a lifecycle policy.' },
)

export type LifecyclePolicySummary = Static<typeof LifecyclePolicySummarySchema>

export const LifecyclePolicySummaryListSchema = Type.Array(LifecyclePolicySummarySchema, {
  ref: 'LifecyclePolicySummaryList',
})

export type LifecyclePolicySummaryList = Static<typeof LifecyclePolicySummaryListSchema>

export const GetLifecyclePoliciesResponseSchema = Type.Object(
  {
    Policies: Type.Optional(
      Type.Intersect([
        LifecyclePolicySummaryListSchema,
        Type.Any({ description: 'Summary information about the lifecycle policies.' }),
      ]),
    ),
  },
  { ref: 'GetLifecyclePoliciesResponse' },
)

export type GetLifecyclePoliciesResponse = Static<typeof GetLifecyclePoliciesResponseSchema>

export const TagFilterSchema = Type.String({
  ref: 'TagFilter',
  pattern: '[\\p{all}]*',
  minLength: 0,
  maxLength: 256,
})

export type TagFilter = Static<typeof TagFilterSchema>

export const StatusMessageSchema = Type.String({
  ref: 'StatusMessage',
  pattern: '[\\p{all}]*',
  minLength: 0,
  maxLength: 500,
})

export type StatusMessage = Static<typeof StatusMessageSchema>

export const ExecutionRoleArnSchema = Type.String({
  ref: 'ExecutionRoleArn',
  pattern: 'arn:aws(-[a-z]{1,3}){0,2}:iam::\\d+:role/.*',
  minLength: 0,
  maxLength: 2048,
})

export type ExecutionRoleArn = Static<typeof ExecutionRoleArnSchema>

export const TimestampSchema = Type.String({ ref: 'Timestamp', format: 'date-time' })

export type Timestamp = Static<typeof TimestampSchema>

export const PolicyDetailsSchema = Type.Object(
  {
    PolicyType: Type.Optional(
      Type.Intersect([
        PolicyTypeValuesSchema,
        Type.Any({
          description:
            '<p> <b>[All policy types]</b> The valid target resource types and actions a policy can manage. Specify <code>EBS_SNAPSHOT_MANAGEMENT</code> to create a lifecycle policy that manages the lifecycle of Amazon EBS snapshots. Specify <code>IMAGE_MANAGEMENT</code> to create a lifecycle policy that manages the lifecycle of EBS-backed AMIs. Specify <code>EVENT_BASED_POLICY </code> to create an event-based policy that performs specific actions when a defined event occurs in your Amazon Web Services account.</p> <p>The default is <code>EBS_SNAPSHOT_MANAGEMENT</code>.</p>',
        }),
      ]),
    ),
    ResourceTypes: Type.Optional(
      Type.Intersect([
        ResourceTypeValuesListSchema,
        Type.Any({
          description:
            ' <b>[Snapshot policies only]</b> The target resource type for snapshot and AMI lifecycle policies. Use <code>VOLUME </code>to create snapshots of individual volumes or use <code>INSTANCE</code> to create multi-volume snapshots from the volumes for an instance.',
        }),
      ]),
    ),
    ResourceLocations: Type.Optional(
      Type.Intersect([
        ResourceLocationListSchema,
        Type.Any({
          description:
            '<p> <b>[Snapshot and AMI policies only]</b> The location of the resources to backup. If the source resources are located in an Amazon Web Services Region, specify <code>CLOUD</code>. If the source resources are located on an Outpost in your account, specify <code>OUTPOST</code>.</p> <p>If you specify <code>OUTPOST</code>, Amazon Data Lifecycle Manager backs up all resources of the specified type with matching target tags across all of the Outposts in your account.</p>',
        }),
      ]),
    ),
    TargetTags: Type.Optional(
      Type.Intersect([
        TargetTagListSchema,
        Type.Any({
          description:
            ' <b>[Snapshot and AMI policies only]</b> The single tag that identifies targeted resources for this policy.',
        }),
      ]),
    ),
    Schedules: Type.Optional(
      Type.Intersect([
        ScheduleListSchema,
        Type.Any({
          description:
            ' <b>[Snapshot and AMI policies only]</b> The schedules of policy-defined actions for snapshot and AMI lifecycle policies. A policy can have up to four schedules—one mandatory schedule and up to three optional schedules.',
        }),
      ]),
    ),
    Parameters: Type.Optional(
      Type.Intersect([
        ParametersSchema,
        Type.Any({
          description:
            "<p> <b>[Snapshot and AMI policies only]</b> A set of optional parameters for snapshot and AMI lifecycle policies. </p> <note> <p>If you are modifying a policy that was created or previously modified using the Amazon Data Lifecycle Manager console, then you must include this parameter and specify either the default values or the new values that you require. You can't omit this parameter or set its values to null.</p> </note>",
        }),
      ]),
    ),
    EventSource: Type.Optional(
      Type.Intersect([
        EventSourceSchema,
        Type.Any({
          description:
            ' <b>[Event-based policies only]</b> The event that activates the event-based policy.',
        }),
      ]),
    ),
    Actions: Type.Optional(
      Type.Intersect([
        ActionListSchema,
        Type.Any({
          description:
            ' <b>[Event-based policies only]</b> The actions to be performed when the event-based policy is activated. You can specify only one action per policy.',
        }),
      ]),
    ),
  },
  {
    ref: 'PolicyDetails',
    description: ' <b>[All policy types]</b> Specifies the configuration of a lifecycle policy.',
  },
)

export type PolicyDetails = Static<typeof PolicyDetailsSchema>

export const PolicyArnSchema = Type.String({
  ref: 'PolicyArn',
  pattern: '^arn:aws(-[a-z]{1,3}){0,2}:dlm:[A-Za-z0-9_/.-]{0,63}:\\d+:policy/[0-9A-Za-z_-]{1,128}$',
  minLength: 0,
  maxLength: 2048,
})

export type PolicyArn = Static<typeof PolicyArnSchema>

export const LifecyclePolicySchema = Type.Object(
  {
    PolicyId: Type.Optional(
      Type.Intersect([
        PolicyIdSchema,
        Type.Any({ description: 'The identifier of the lifecycle policy.' }),
      ]),
    ),
    Description: Type.Optional(
      Type.Intersect([
        PolicyDescriptionSchema,
        Type.Any({ description: 'The description of the lifecycle policy.' }),
      ]),
    ),
    State: Type.Optional(
      Type.Intersect([
        GettablePolicyStateValuesSchema,
        Type.Any({ description: 'The activation state of the lifecycle policy.' }),
      ]),
    ),
    StatusMessage: Type.Optional(
      Type.Intersect([
        StatusMessageSchema,
        Type.Any({ description: 'The description of the status.' }),
      ]),
    ),
    ExecutionRoleArn: Type.Optional(
      Type.Intersect([
        ExecutionRoleArnSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) of the IAM role used to run the operations specified by the lifecycle policy.',
        }),
      ]),
    ),
    DateCreated: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The local date and time when the lifecycle policy was created.' }),
      ]),
    ),
    DateModified: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description: 'The local date and time when the lifecycle policy was last modified.',
        }),
      ]),
    ),
    PolicyDetails: Type.Optional(
      Type.Intersect([
        PolicyDetailsSchema,
        Type.Any({ description: 'The configuration of the lifecycle policy' }),
      ]),
    ),
    Tags: Type.Optional(Type.Intersect([TagMapSchema, Type.Any({ description: 'The tags.' })])),
    PolicyArn: Type.Optional(
      Type.Intersect([
        PolicyArnSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the policy.' }),
      ]),
    ),
  },
  {
    ref: 'LifecyclePolicy',
    description:
      ' <b>[All policy types]</b> Detailed information about a snapshot, AMI, or event-based lifecycle policy.',
  },
)

export type LifecyclePolicy = Static<typeof LifecyclePolicySchema>

export const GetLifecyclePolicyResponseSchema = Type.Object(
  {
    Policy: Type.Optional(
      Type.Intersect([
        LifecyclePolicySchema,
        Type.Any({ description: 'Detailed information about the lifecycle policy.' }),
      ]),
    ),
  },
  { ref: 'GetLifecyclePolicyResponse' },
)

export type GetLifecyclePolicyResponse = Static<typeof GetLifecyclePolicyResponseSchema>

export const ListTagsForResourceResponseSchema = Type.Object(
  {
    Tags: Type.Optional(
      Type.Intersect([TagMapSchema, Type.Any({ description: 'Information about the tags.' })]),
    ),
  },
  { ref: 'ListTagsForResourceResponse' },
)

export type ListTagsForResourceResponse = Static<typeof ListTagsForResourceResponseSchema>

export const TagResourceResponseSchema = Type.Object({}, { ref: 'TagResourceResponse' })

export type TagResourceResponse = Static<typeof TagResourceResponseSchema>

export const UntagResourceResponseSchema = Type.Object({}, { ref: 'UntagResourceResponse' })

export type UntagResourceResponse = Static<typeof UntagResourceResponseSchema>

export const TagKeySchema = Type.String({
  ref: 'TagKey',
  pattern: '^(?!aws:)[a-zA-Z+-=._:/]+$',
  minLength: 1,
  maxLength: 128,
})

export type TagKey = Static<typeof TagKeySchema>

export const UpdateLifecyclePolicyResponseSchema = Type.Object(
  {},
  { ref: 'UpdateLifecyclePolicyResponse' },
)

export type UpdateLifecyclePolicyResponse = Static<typeof UpdateLifecyclePolicyResponseSchema>

export const SettablePolicyStateValuesSchema = Type.Union(
  [Type.Literal('ENABLED'), Type.Literal('DISABLED')],
  { ref: 'SettablePolicyStateValues' },
)

export type SettablePolicyStateValues = Static<typeof SettablePolicyStateValuesSchema>

export const CreateLifecyclePolicyRequestSchema = Type.Object(
  {
    ExecutionRoleArn: Type.Intersect([
      ExecutionRoleArnSchema,
      Type.Any({
        description:
          'The Amazon Resource Name (ARN) of the IAM role used to run the operations specified by the lifecycle policy.',
      }),
    ]),
    Description: Type.Intersect([
      PolicyDescriptionSchema,
      Type.Any({
        description:
          'A description of the lifecycle policy. The characters ^[0-9A-Za-z _-]+$ are supported.',
      }),
    ]),
    State: Type.Intersect([
      SettablePolicyStateValuesSchema,
      Type.Any({
        description: 'The desired activation state of the lifecycle policy after creation.',
      }),
    ]),
    PolicyDetails: Type.Intersect([
      PolicyDetailsSchema,
      Type.Any({ description: 'The configuration details of the lifecycle policy.' }),
    ]),
    Tags: Type.Optional(
      Type.Intersect([
        TagMapSchema,
        Type.Any({ description: 'The tags to apply to the lifecycle policy during creation.' }),
      ]),
    ),
  },
  { ref: 'CreateLifecyclePolicyRequest' },
)

export type CreateLifecyclePolicyRequest = Static<typeof CreateLifecyclePolicyRequestSchema>

export const DeleteLifecyclePolicyRequestSchema = Type.Object(
  {},
  { ref: 'DeleteLifecyclePolicyRequest' },
)

export type DeleteLifecyclePolicyRequest = Static<typeof DeleteLifecyclePolicyRequestSchema>

export const PolicyIdListSchema = Type.Array(PolicyIdSchema, { ref: 'PolicyIdList' })

export type PolicyIdList = Static<typeof PolicyIdListSchema>

export const TargetTagsFilterListSchema = Type.Array(TagFilterSchema, {
  ref: 'TargetTagsFilterList',
  minItems: 1,
  maxItems: 50,
})

export type TargetTagsFilterList = Static<typeof TargetTagsFilterListSchema>

export const TagsToAddFilterListSchema = Type.Array(TagFilterSchema, {
  ref: 'TagsToAddFilterList',
  minItems: 0,
  maxItems: 50,
})

export type TagsToAddFilterList = Static<typeof TagsToAddFilterListSchema>

export const GetLifecyclePoliciesRequestSchema = Type.Object(
  {},
  { ref: 'GetLifecyclePoliciesRequest' },
)

export type GetLifecyclePoliciesRequest = Static<typeof GetLifecyclePoliciesRequestSchema>

export const GetLifecyclePolicyRequestSchema = Type.Object({}, { ref: 'GetLifecyclePolicyRequest' })

export type GetLifecyclePolicyRequest = Static<typeof GetLifecyclePolicyRequestSchema>

export const ListTagsForResourceRequestSchema = Type.Object(
  {},
  { ref: 'ListTagsForResourceRequest' },
)

export type ListTagsForResourceRequest = Static<typeof ListTagsForResourceRequestSchema>

export const TagKeyListSchema = Type.Array(TagKeySchema, {
  ref: 'TagKeyList',
  minItems: 1,
  maxItems: 200,
})

export type TagKeyList = Static<typeof TagKeyListSchema>

export const TagResourceRequestSchema = Type.Object(
  { Tags: Type.Intersect([TagMapSchema, Type.Any({ description: 'One or more tags.' })]) },
  { ref: 'TagResourceRequest' },
)

export type TagResourceRequest = Static<typeof TagResourceRequestSchema>

export const UntagResourceRequestSchema = Type.Object({}, { ref: 'UntagResourceRequest' })

export type UntagResourceRequest = Static<typeof UntagResourceRequestSchema>

export const UpdateLifecyclePolicyRequestSchema = Type.Object(
  {
    ExecutionRoleArn: Type.Optional(
      Type.Intersect([
        ExecutionRoleArnSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) of the IAM role used to run the operations specified by the lifecycle policy.',
        }),
      ]),
    ),
    State: Type.Optional(
      Type.Intersect([
        SettablePolicyStateValuesSchema,
        Type.Any({
          description: 'The desired activation state of the lifecycle policy after creation.',
        }),
      ]),
    ),
    Description: Type.Optional(
      Type.Intersect([
        PolicyDescriptionSchema,
        Type.Any({ description: 'A description of the lifecycle policy.' }),
      ]),
    ),
    PolicyDetails: Type.Optional(
      Type.Intersect([
        PolicyDetailsSchema,
        Type.Any({
          description:
            'The configuration of the lifecycle policy. You cannot update the policy type or the resource type.',
        }),
      ]),
    ),
  },
  { ref: 'UpdateLifecyclePolicyRequest' },
)

export type UpdateLifecyclePolicyRequest = Static<typeof UpdateLifecyclePolicyRequestSchema>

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
