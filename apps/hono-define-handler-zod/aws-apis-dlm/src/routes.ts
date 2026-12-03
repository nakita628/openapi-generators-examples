import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const PolicyIdSchema = z
  .string()
  .regex(/policy-[A-Za-z0-9]+/)
  .min(0)
  .max(64)

export type PolicyId = z.infer<typeof PolicyIdSchema>

export const CreateLifecyclePolicyResponseSchema = z.object({
  PolicyId: z
    .intersection(
      PolicyIdSchema,
      z.any().meta({ description: 'The identifier of the lifecycle policy.' }),
    )
    .exactOptional(),
})

export type CreateLifecyclePolicyResponse = z.infer<typeof CreateLifecyclePolicyResponseSchema>

export const PolicyTypeValuesSchema = z.enum([
  'EBS_SNAPSHOT_MANAGEMENT',
  'IMAGE_MANAGEMENT',
  'EVENT_BASED_POLICY',
])

export type PolicyTypeValues = z.infer<typeof PolicyTypeValuesSchema>

export const ResourceTypeValuesSchema = z.enum(['VOLUME', 'INSTANCE'])

export type ResourceTypeValues = z.infer<typeof ResourceTypeValuesSchema>

export const ResourceTypeValuesListSchema = z.array(ResourceTypeValuesSchema).length(1)

export type ResourceTypeValuesList = z.infer<typeof ResourceTypeValuesListSchema>

export const ResourceLocationValuesSchema = z.enum(['CLOUD', 'OUTPOST'])

export type ResourceLocationValues = z.infer<typeof ResourceLocationValuesSchema>

export const ResourceLocationListSchema = z.array(ResourceLocationValuesSchema).length(1)

export type ResourceLocationList = z.infer<typeof ResourceLocationListSchema>

export const StringSchema = z
  .string()
  .regex(/[\p{all}]*/u)
  .min(0)
  .max(500)

export type String = z.infer<typeof StringSchema>

export const TagSchema = z
  .object({
    Key: z.intersection(StringSchema, z.any().meta({ description: 'The tag key.' })),
    Value: z.intersection(StringSchema, z.any().meta({ description: 'The tag value.' })),
  })
  .meta({ description: 'Specifies a tag for a resource.' })

export type Tag = z.infer<typeof TagSchema>

export const TargetTagListSchema = z.array(TagSchema).min(1).max(50)

export type TargetTagList = z.infer<typeof TargetTagListSchema>

export const ScheduleNameSchema = z
  .string()
  .regex(/[0-9A-Za-z _-]+/)
  .min(0)
  .max(120)

export type ScheduleName = z.infer<typeof ScheduleNameSchema>

export const CopyTagsSchema = z.boolean()

export type CopyTags = z.infer<typeof CopyTagsSchema>

export const TagsToAddListSchema = z.array(TagSchema).min(0).max(45)

export type TagsToAddList = z.infer<typeof TagsToAddListSchema>

export const VariableTagsListSchema = z.array(TagSchema).min(0).max(45)

export type VariableTagsList = z.infer<typeof VariableTagsListSchema>

export const LocationValuesSchema = z.enum(['CLOUD', 'OUTPOST_LOCAL'])

export type LocationValues = z.infer<typeof LocationValuesSchema>

export const IntervalSchema = z.int().min(1)

export type Interval = z.infer<typeof IntervalSchema>

export const IntervalUnitValuesSchema = z.literal('HOURS')

export type IntervalUnitValues = z.infer<typeof IntervalUnitValuesSchema>

export const TimeSchema = z
  .string()
  .regex(/^(0[0-9]|1[0-9]|2[0-3]):[0-5][0-9]$/)
  .length(5)

export type Time = z.infer<typeof TimeSchema>

export const TimesListSchema = z.array(TimeSchema).max(1)

export type TimesList = z.infer<typeof TimesListSchema>

export const CronExpressionSchema = z
  .string()
  .regex(/cron\([^\n]{11,100}\)/)
  .min(17)
  .max(106)

export type CronExpression = z.infer<typeof CronExpressionSchema>

export const CreateRuleSchema = z
  .object({
    Location: z
      .intersection(
        LocationValuesSchema,
        z
          .any()
          .meta({
            description:
              '<p> <b>[Snapshot policies only]</b> Specifies the destination for snapshots created by the policy. To create snapshots in the same Region as the source resource, specify <code>CLOUD</code>. To create snapshots on the same Outpost as the source resource, specify <code>OUTPOST_LOCAL</code>. If you omit this parameter, <code>CLOUD</code> is used by default.</p> <p>If the policy targets resources in an Amazon Web Services Region, then you must create snapshots in the same Region as the source resource. If the policy targets resources on an Outpost, then you can create snapshots on the same Outpost as the source resource, or in the Region of that Outpost.</p>',
          }),
      )
      .exactOptional(),
    Interval: z
      .intersection(
        IntervalSchema,
        z
          .any()
          .meta({
            description:
              'The interval between snapshots. The supported values are 1, 2, 3, 4, 6, 8, 12, and 24.',
          }),
      )
      .exactOptional(),
    IntervalUnit: z
      .intersection(IntervalUnitValuesSchema, z.any().meta({ description: 'The interval unit.' }))
      .exactOptional(),
    Times: z
      .intersection(
        TimesListSchema,
        z
          .any()
          .meta({
            description:
              '<p>The time, in UTC, to start the operation. The supported format is hh:mm.</p> <p>The operation occurs within a one-hour window following the specified time. If you do not specify a time, Amazon Data Lifecycle Manager selects a time within the next 24 hours.</p>',
          }),
      )
      .exactOptional(),
    CronExpression: z
      .intersection(
        CronExpressionSchema,
        z
          .any()
          .meta({
            description:
              'The schedule, as a Cron expression. The schedule interval must be between 1 hour and 1 year. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/events/ScheduledEvents.html#CronExpressions">Cron expressions</a> in the <i>Amazon CloudWatch User Guide</i>.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p> <b>[Snapshot and AMI policies only]</b> Specifies when the policy should create snapshots or AMIs.</p> <note> <ul> <li> <p>You must specify either <b>CronExpression</b>, or <b>Interval</b>, <b>IntervalUnit</b>, and <b>Times</b>.</p> </li> <li> <p>If you need to specify an <a>ArchiveRule</a> for the schedule, then you must specify a creation frequency of at least 28 days.</p> </li> </ul> </note>',
  })

export type CreateRule = z.infer<typeof CreateRuleSchema>

export const StandardTierRetainRuleCountSchema = z.int().min(0).max(1000)

export type StandardTierRetainRuleCount = z.infer<typeof StandardTierRetainRuleCountSchema>

export const StandardTierRetainRuleIntervalSchema = z.int().min(0)

export type StandardTierRetainRuleInterval = z.infer<typeof StandardTierRetainRuleIntervalSchema>

export const RetentionIntervalUnitValuesSchema = z.enum(['DAYS', 'WEEKS', 'MONTHS', 'YEARS'])

export type RetentionIntervalUnitValues = z.infer<typeof RetentionIntervalUnitValuesSchema>

export const RetainRuleSchema = z
  .object({
    Count: z
      .intersection(
        StandardTierRetainRuleCountSchema,
        z
          .any()
          .meta({
            description:
              'The number of snapshots to retain for each volume, up to a maximum of 1000. For example if you want to retain a maximum of three snapshots, specify <code>3</code>. When the fourth snapshot is created, the oldest retained snapshot is deleted, or it is moved to the archive tier if you have specified an <a>ArchiveRule</a>.',
          }),
      )
      .exactOptional(),
    Interval: z
      .intersection(
        StandardTierRetainRuleIntervalSchema,
        z
          .any()
          .meta({
            description:
              'The amount of time to retain each snapshot. The maximum is 100 years. This is equivalent to 1200 months, 5200 weeks, or 36500 days.',
          }),
      )
      .exactOptional(),
    IntervalUnit: z
      .intersection(
        RetentionIntervalUnitValuesSchema,
        z
          .any()
          .meta({
            description:
              'The unit of time for time-based retention. For example, to retain snapshots for 3 months, specify <code>Interval=3</code> and <code>IntervalUnit=MONTHS</code>. Once the snapshot has been retained for 3 months, it is deleted, or it is moved to the archive tier if you have specified an <a>ArchiveRule</a>.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p> <b>[Snapshot and AMI policies only]</b> Specifies a retention rule for snapshots created by snapshot policies, or for AMIs created by AMI policies.</p> <note> <p>For snapshot policies that have an <a>ArchiveRule</a>, this retention rule applies to standard tier retention. When the retention threshold is met, snapshots are moved from the standard to the archive tier.</p> <p>For snapshot policies that do not have an <b>ArchiveRule</b>, snapshots are permanently deleted when this retention threshold is met.</p> </note> <p>You can retain snapshots based on either a count or a time interval.</p> <ul> <li> <p> <b>Count-based retention</b> </p> <p>You must specify <b>Count</b>. If you specify an <a>ArchiveRule</a> for the schedule, then you can specify a retention count of <code>0</code> to archive snapshots immediately after creation. If you specify a <a>FastRestoreRule</a>, <a>ShareRule</a>, or a <a>CrossRegionCopyRule</a>, then you must specify a retention count of <code>1</code> or more.</p> </li> <li> <p> <b>Age-based retention</b> </p> <p>You must specify <b>Interval</b> and <b>IntervalUnit</b>. If you specify an <a>ArchiveRule</a> for the schedule, then you can specify a retention interval of <code>0</code> days to archive snapshots immediately after creation. If you specify a <a>FastRestoreRule</a>, <a>ShareRule</a>, or a <a>CrossRegionCopyRule</a>, then you must specify a retention interval of <code>1</code> day or more.</p> </li> </ul>',
  })

export type RetainRule = z.infer<typeof RetainRuleSchema>

export const CountSchema = z.int().min(1).max(1000)

export type Count = z.infer<typeof CountSchema>

export const AvailabilityZoneSchema = z
  .string()
  .regex(/([a-z]+-){2,3}\d[a-z]/)
  .min(0)
  .max(16)

export type AvailabilityZone = z.infer<typeof AvailabilityZoneSchema>

export const AvailabilityZoneListSchema = z.array(AvailabilityZoneSchema).min(1).max(10)

export type AvailabilityZoneList = z.infer<typeof AvailabilityZoneListSchema>

export const FastRestoreRuleSchema = z
  .object({
    Count: z
      .intersection(
        CountSchema,
        z
          .any()
          .meta({
            description: 'The number of snapshots to be enabled with fast snapshot restore.',
          }),
      )
      .exactOptional(),
    Interval: z
      .intersection(
        IntervalSchema,
        z
          .any()
          .meta({
            description:
              'The amount of time to enable fast snapshot restore. The maximum is 100 years. This is equivalent to 1200 months, 5200 weeks, or 36500 days.',
          }),
      )
      .exactOptional(),
    IntervalUnit: z
      .intersection(
        RetentionIntervalUnitValuesSchema,
        z.any().meta({ description: 'The unit of time for enabling fast snapshot restore.' }),
      )
      .exactOptional(),
    AvailabilityZones: z.intersection(
      AvailabilityZoneListSchema,
      z
        .any()
        .meta({ description: 'The Availability Zones in which to enable fast snapshot restore.' }),
    ),
  })
  .meta({
    description:
      ' <b>[Snapshot policies only]</b> Specifies a rule for enabling fast snapshot restore for snapshots created by snapshot policies. You can enable fast snapshot restore based on either a count or a time interval.',
  })

export type FastRestoreRule = z.infer<typeof FastRestoreRuleSchema>

export const TargetRegionSchema = z
  .string()
  .regex(/([a-z]+-){2,3}\d/)
  .min(0)
  .max(16)

export type TargetRegion = z.infer<typeof TargetRegionSchema>

export const TargetSchema = z
  .string()
  .regex(/^[\w:\-\/\*]+$/)
  .min(0)
  .max(2048)

export type Target = z.infer<typeof TargetSchema>

export const EncryptedSchema = z.boolean()

export type Encrypted = z.infer<typeof EncryptedSchema>

export const CmkArnSchema = z
  .string()
  .regex(/arn:aws(-[a-z]{1,3}){0,2}:kms:([a-z]+-){2,3}\d:\d+:key\/.*/)
  .min(0)
  .max(2048)

export type CmkArn = z.infer<typeof CmkArnSchema>

export const CopyTagsNullableSchema = z.boolean()

export type CopyTagsNullable = z.infer<typeof CopyTagsNullableSchema>

export const CrossRegionCopyRetainRuleSchema = z
  .object({
    Interval: z
      .intersection(
        IntervalSchema,
        z
          .any()
          .meta({
            description:
              'The amount of time to retain a cross-Region snapshot or AMI copy. The maximum is 100 years. This is equivalent to 1200 months, 5200 weeks, or 36500 days.',
          }),
      )
      .exactOptional(),
    IntervalUnit: z
      .intersection(
        RetentionIntervalUnitValuesSchema,
        z
          .any()
          .meta({
            description:
              'The unit of time for time-based retention. For example, to retain a cross-Region copy for 3 months, specify <code>Interval=3</code> and <code>IntervalUnit=MONTHS</code>.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Specifies a retention rule for cross-Region snapshot copies created by snapshot or event-based policies, or cross-Region AMI copies created by AMI policies. After the retention period expires, the cross-Region copy is deleted.',
  })

export type CrossRegionCopyRetainRule = z.infer<typeof CrossRegionCopyRetainRuleSchema>

export const CrossRegionCopyDeprecateRuleSchema = z
  .object({
    Interval: z
      .intersection(
        IntervalSchema,
        z
          .any()
          .meta({
            description:
              "The period after which to deprecate the cross-Region AMI copies. The period must be less than or equal to the cross-Region AMI copy retention period, and it can't be greater than 10 years. This is equivalent to 120 months, 520 weeks, or 3650 days.",
          }),
      )
      .exactOptional(),
    IntervalUnit: z
      .intersection(
        RetentionIntervalUnitValuesSchema,
        z
          .any()
          .meta({
            description:
              'The unit of time in which to measure the <b>Interval</b>. For example, to deprecate a cross-Region AMI copy after 3 months, specify <code>Interval=3</code> and <code>IntervalUnit=MONTHS</code>.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      ' <b>[AMI policies only]</b> Specifies an AMI deprecation rule for cross-Region AMI copies created by an AMI policy.',
  })

export type CrossRegionCopyDeprecateRule = z.infer<typeof CrossRegionCopyDeprecateRuleSchema>

export const CrossRegionCopyRuleSchema = z
  .object({
    TargetRegion: z
      .intersection(
        TargetRegionSchema,
        z
          .any()
          .meta({
            description:
              '<note> <p>Avoid using this parameter when creating new policies. Instead, use <b>Target</b> to specify a target Region or a target Outpost for snapshot copies.</p> <p>For policies created before the <b>Target</b> parameter was introduced, this parameter indicates the target Region for snapshot copies.</p> </note>',
          }),
      )
      .exactOptional(),
    Target: z
      .intersection(
        TargetSchema,
        z
          .any()
          .meta({
            description:
              '<p>The target Region or the Amazon Resource Name (ARN) of the target Outpost for the snapshot copies.</p> <p>Use this parameter instead of <b>TargetRegion</b>. Do not specify both.</p>',
          }),
      )
      .exactOptional(),
    Encrypted: z.intersection(
      EncryptedSchema,
      z
        .any()
        .meta({
          description:
            'To encrypt a copy of an unencrypted snapshot if encryption by default is not enabled, enable encryption using this parameter. Copies of encrypted snapshots are encrypted, even if this parameter is false or if encryption by default is not enabled.',
        }),
    ),
    CmkArn: z
      .intersection(
        CmkArnSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Resource Name (ARN) of the KMS key to use for EBS encryption. If this parameter is not specified, the default KMS key for the account is used.',
          }),
      )
      .exactOptional(),
    CopyTags: z
      .intersection(
        CopyTagsNullableSchema,
        z
          .any()
          .meta({
            description:
              'Indicates whether to copy all user-defined tags from the source snapshot or AMI to the cross-Region copy.',
          }),
      )
      .exactOptional(),
    RetainRule: z
      .intersection(
        CrossRegionCopyRetainRuleSchema,
        z
          .any()
          .meta({
            description:
              'The retention rule that indicates how long the cross-Region snapshot or AMI copies are to be retained in the destination Region.',
          }),
      )
      .exactOptional(),
    DeprecateRule: z
      .intersection(
        CrossRegionCopyDeprecateRuleSchema,
        z
          .any()
          .meta({
            description:
              ' <b>[AMI policies only]</b> The AMI deprecation rule for cross-Region AMI copies created by the rule.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p> <b>[Snapshot and AMI policies only]</b> Specifies a cross-Region copy rule for snapshot and AMI policies.</p> <note> <p>To specify a cross-Region copy action for event-based polices, use <a>CrossRegionCopyAction</a>.</p> </note>',
  })

export type CrossRegionCopyRule = z.infer<typeof CrossRegionCopyRuleSchema>

export const CrossRegionCopyRulesSchema = z.array(CrossRegionCopyRuleSchema).min(0).max(3)

export type CrossRegionCopyRules = z.infer<typeof CrossRegionCopyRulesSchema>

export const AwsAccountIdSchema = z
  .string()
  .regex(/^[0-9]{12}$/)
  .length(12)

export type AwsAccountId = z.infer<typeof AwsAccountIdSchema>

export const ShareTargetAccountListSchema = z.array(AwsAccountIdSchema).min(1)

export type ShareTargetAccountList = z.infer<typeof ShareTargetAccountListSchema>

export const ShareRuleSchema = z
  .object({
    TargetAccounts: z.intersection(
      ShareTargetAccountListSchema,
      z
        .any()
        .meta({
          description:
            'The IDs of the Amazon Web Services accounts with which to share the snapshots.',
        }),
    ),
    UnshareInterval: z
      .intersection(
        IntervalSchema,
        z
          .any()
          .meta({
            description:
              'The period after which snapshots that are shared with other Amazon Web Services accounts are automatically unshared.',
          }),
      )
      .exactOptional(),
    UnshareIntervalUnit: z
      .intersection(
        RetentionIntervalUnitValuesSchema,
        z.any().meta({ description: 'The unit of time for the automatic unsharing interval.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      ' <b>[Snapshot policies only]</b> Specifies a rule for sharing snapshots across Amazon Web Services accounts.',
  })

export type ShareRule = z.infer<typeof ShareRuleSchema>

export const ShareRulesSchema = z.array(ShareRuleSchema).min(0).max(1)

export type ShareRules = z.infer<typeof ShareRulesSchema>

export const DeprecateRuleSchema = z
  .object({
    Count: z
      .intersection(
        CountSchema,
        z
          .any()
          .meta({
            description:
              "If the schedule has a count-based retention rule, this parameter specifies the number of oldest AMIs to deprecate. The count must be less than or equal to the schedule's retention count, and it can't be greater than 1000.",
          }),
      )
      .exactOptional(),
    Interval: z
      .intersection(
        IntervalSchema,
        z
          .any()
          .meta({
            description:
              "If the schedule has an age-based retention rule, this parameter specifies the period after which to deprecate AMIs created by the schedule. The period must be less than or equal to the schedule's retention period, and it can't be greater than 10 years. This is equivalent to 120 months, 520 weeks, or 3650 days.",
          }),
      )
      .exactOptional(),
    IntervalUnit: z
      .intersection(
        RetentionIntervalUnitValuesSchema,
        z.any().meta({ description: 'The unit of time in which to measure the <b>Interval</b>.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p> <b>[AMI policies only]</b> Specifies an AMI deprecation rule for AMIs created by an AMI lifecycle policy.</p> <p>For age-based schedules, you must specify <b>Interval</b> and <b>IntervalUnit</b>. For count-based schedules, you must specify <b>Count</b>.</p>',
  })

export type DeprecateRule = z.infer<typeof DeprecateRuleSchema>

export const RetentionArchiveTierSchema = z
  .object({
    Count: z
      .intersection(
        CountSchema,
        z
          .any()
          .meta({
            description:
              'The maximum number of snapshots to retain in the archive storage tier for each volume. The count must ensure that each snapshot remains in the archive tier for at least 90 days. For example, if the schedule creates snapshots every 30 days, you must specify a count of 3 or more to ensure that each snapshot is archived for at least 90 days.',
          }),
      )
      .exactOptional(),
    Interval: z
      .intersection(
        IntervalSchema,
        z
          .any()
          .meta({
            description:
              'Specifies the period of time to retain snapshots in the archive tier. After this period expires, the snapshot is permanently deleted.',
          }),
      )
      .exactOptional(),
    IntervalUnit: z
      .intersection(
        RetentionIntervalUnitValuesSchema,
        z
          .any()
          .meta({
            description:
              'The unit of time in which to measure the <b>Interval</b>. For example, to retain a snapshots in the archive tier for 6 months, specify <code>Interval=6</code> and <code>IntervalUnit=MONTHS</code>.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p> <b>[Snapshot policies only]</b> Describes the retention rule for archived snapshots. Once the archive retention threshold is met, the snapshots are permanently deleted from the archive tier.</p> <note> <p>The archive retention rule must retain snapshots in the archive tier for a minimum of 90 days.</p> </note> <p>For <b>count-based schedules</b>, you must specify <b>Count</b>. For <b>age-based schedules</b>, you must specify <b>Interval</b> and <b> IntervalUnit</b>.</p> <p>For more information about using snapshot archiving, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/snapshot-ami-policy.html#dlm-archive">Considerations for snapshot lifecycle policies</a>.</p>',
  })

export type RetentionArchiveTier = z.infer<typeof RetentionArchiveTierSchema>

export const ArchiveRetainRuleSchema = z
  .object({
    RetentionArchiveTier: z.intersection(
      RetentionArchiveTierSchema,
      z
        .any()
        .meta({
          description:
            'Information about retention period in the Amazon EBS Snapshots Archive. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/WindowsGuide/snapshot-archive.html">Archive Amazon EBS snapshots</a>.',
        }),
    ),
  })
  .meta({
    description:
      ' <b>[Snapshot policies only]</b> Specifies information about the archive storage tier retention period.',
  })

export type ArchiveRetainRule = z.infer<typeof ArchiveRetainRuleSchema>

export const ArchiveRuleSchema = z
  .object({
    RetainRule: z.intersection(
      ArchiveRetainRuleSchema,
      z
        .any()
        .meta({
          description: 'Information about the retention period for the snapshot archiving rule.',
        }),
    ),
  })
  .meta({
    description:
      ' <b>[Snapshot policies only]</b> Specifies a snapshot archiving rule for a schedule.',
  })

export type ArchiveRule = z.infer<typeof ArchiveRuleSchema>

export const ScheduleSchema = z
  .object({
    Name: z
      .intersection(ScheduleNameSchema, z.any().meta({ description: 'The name of the schedule.' }))
      .exactOptional(),
    CopyTags: z
      .intersection(
        CopyTagsSchema,
        z
          .any()
          .meta({
            description:
              'Copy all user-defined tags on a source volume to snapshots of the volume created by this policy.',
          }),
      )
      .exactOptional(),
    TagsToAdd: z
      .intersection(
        TagsToAddListSchema,
        z
          .any()
          .meta({
            description:
              'The tags to apply to policy-created resources. These user-defined tags are in addition to the Amazon Web Services-added lifecycle tags.',
          }),
      )
      .exactOptional(),
    VariableTags: z
      .intersection(
        VariableTagsListSchema,
        z
          .any()
          .meta({
            description:
              ' <b>[AMI policies and snapshot policies that target instances only]</b> A collection of key/value pairs with values determined dynamically when the policy is executed. Keys may be any valid Amazon EC2 tag key. Values must be in one of the two following formats: <code>$(instance-id)</code> or <code>$(timestamp)</code>. Variable tags are only valid for EBS Snapshot Management – Instance policies.',
          }),
      )
      .exactOptional(),
    CreateRule: z
      .intersection(CreateRuleSchema, z.any().meta({ description: 'The creation rule.' }))
      .exactOptional(),
    RetainRule: z
      .intersection(
        RetainRuleSchema,
        z
          .any()
          .meta({ description: 'The retention rule for snapshots or AMIs created by the policy.' }),
      )
      .exactOptional(),
    FastRestoreRule: z
      .intersection(
        FastRestoreRuleSchema,
        z
          .any()
          .meta({
            description:
              ' <b>[Snapshot policies only]</b> The rule for enabling fast snapshot restore.',
          }),
      )
      .exactOptional(),
    CrossRegionCopyRules: z
      .intersection(
        CrossRegionCopyRulesSchema,
        z
          .any()
          .meta({
            description:
              "<p>Specifies a rule for copying snapshots or AMIs across regions.</p> <note> <p>You can't specify cross-Region copy rules for policies that create snapshots on an Outpost. If the policy creates snapshots in a Region, then snapshots can be copied to up to three Regions or Outposts.</p> </note>",
          }),
      )
      .exactOptional(),
    ShareRules: z
      .intersection(
        ShareRulesSchema,
        z
          .any()
          .meta({
            description:
              ' <b>[Snapshot policies only]</b> The rule for sharing snapshots with other Amazon Web Services accounts.',
          }),
      )
      .exactOptional(),
    DeprecateRule: z
      .intersection(
        DeprecateRuleSchema,
        z
          .any()
          .meta({
            description: ' <b>[AMI policies only]</b> The AMI deprecation rule for the schedule.',
          }),
      )
      .exactOptional(),
    ArchiveRule: z
      .intersection(
        ArchiveRuleSchema,
        z
          .any()
          .meta({
            description:
              '<p> <b>[Snapshot policies that target volumes only]</b> The snapshot archiving rule for the schedule. When you specify an archiving rule, snapshots are automatically moved from the standard tier to the archive tier once the schedule\'s retention threshold is met. Snapshots are then retained in the archive tier for the archive retention period that you specify. </p> <p>For more information about using snapshot archiving, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/snapshot-ami-policy.html#dlm-archive">Considerations for snapshot lifecycle policies</a>.</p>',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      ' <b>[Snapshot and AMI policies only]</b> Specifies a schedule for a snapshot or AMI lifecycle policy.',
  })

export type Schedule = z.infer<typeof ScheduleSchema>

export const ScheduleListSchema = z.array(ScheduleSchema).min(1).max(4)

export type ScheduleList = z.infer<typeof ScheduleListSchema>

export const ExcludeBootVolumeSchema = z.boolean()

export type ExcludeBootVolume = z.infer<typeof ExcludeBootVolumeSchema>

export const NoRebootSchema = z.boolean()

export type NoReboot = z.infer<typeof NoRebootSchema>

export const ExcludeDataVolumeTagListSchema = z.array(TagSchema).min(0).max(50)

export type ExcludeDataVolumeTagList = z.infer<typeof ExcludeDataVolumeTagListSchema>

export const ParametersSchema = z
  .object({
    ExcludeBootVolume: z
      .intersection(
        ExcludeBootVolumeSchema,
        z
          .any()
          .meta({
            description:
              ' <b>[Snapshot policies that target instances only]</b> Indicates whether to exclude the root volume from multi-volume snapshot sets. The default is <code>false</code>. If you specify <code>true</code>, then the root volumes attached to targeted instances will be excluded from the multi-volume snapshot sets created by the policy.',
          }),
      )
      .exactOptional(),
    NoReboot: z
      .intersection(
        NoRebootSchema,
        z
          .any()
          .meta({
            description:
              ' <b>[AMI policies only]</b> Indicates whether targeted instances are rebooted when the lifecycle policy runs. <code>true</code> indicates that targeted instances are not rebooted when the policy runs. <code>false</code> indicates that target instances are rebooted when the policy runs. The default is <code>true</code> (instances are not rebooted).',
          }),
      )
      .exactOptional(),
    ExcludeDataVolumeTags: z
      .intersection(
        ExcludeDataVolumeTagListSchema,
        z
          .any()
          .meta({
            description:
              '<p> <b>[Snapshot policies that target instances only]</b> The tags used to identify data (non-root) volumes to exclude from multi-volume snapshot sets.</p> <p>If you create a snapshot lifecycle policy that targets instances and you specify tags for this parameter, then data volumes with the specified tags that are attached to targeted instances will be excluded from the multi-volume snapshot sets created by the policy.</p>',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p> <b>[Snapshot and AMI policies only]</b> Specifies optional parameters for snapshot and AMI policies. The set of valid parameters depends on the combination of policy type and target resource type.</p> <p>If you choose to exclude boot volumes and you specify tags that consequently exclude all of the additional data volumes attached to an instance, then Amazon Data Lifecycle Manager will not create any snapshots for the affected instance, and it will emit a <code>SnapshotsCreateFailed</code> Amazon CloudWatch metric. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/monitor-dlm-cw-metrics.html">Monitor your policies using Amazon CloudWatch</a>.</p>',
  })

export type Parameters = z.infer<typeof ParametersSchema>

export const EventSourceValuesSchema = z.literal('MANAGED_CWE')

export type EventSourceValues = z.infer<typeof EventSourceValuesSchema>

export const EventTypeValuesSchema = z.literal('shareSnapshot')

export type EventTypeValues = z.infer<typeof EventTypeValuesSchema>

export const SnapshotOwnerListSchema = z.array(AwsAccountIdSchema).min(0).max(50)

export type SnapshotOwnerList = z.infer<typeof SnapshotOwnerListSchema>

export const DescriptionRegexSchema = z
  .string()
  .regex(/[\p{all}]*/u)
  .min(0)
  .max(1000)

export type DescriptionRegex = z.infer<typeof DescriptionRegexSchema>

export const EventParametersSchema = z
  .object({
    EventType: z.intersection(
      EventTypeValuesSchema,
      z
        .any()
        .meta({
          description: 'The type of event. Currently, only snapshot sharing events are supported.',
        }),
    ),
    SnapshotOwner: z.intersection(
      SnapshotOwnerListSchema,
      z
        .any()
        .meta({
          description:
            'The IDs of the Amazon Web Services accounts that can trigger policy by sharing snapshots with your account. The policy only runs if one of the specified Amazon Web Services accounts shares a snapshot with your account.',
        }),
    ),
    DescriptionRegex: z.intersection(
      DescriptionRegexSchema,
      z
        .any()
        .meta({
          description:
            '<p>The snapshot description that can trigger the policy. The description pattern is specified using a regular expression. The policy runs only if a snapshot with a description that matches the specified pattern is shared with your account.</p> <p>For example, specifying <code>^.*Created for policy: policy-1234567890abcdef0.*$</code> configures the policy to run only if snapshots created by policy <code>policy-1234567890abcdef0</code> are shared with your account.</p>',
        }),
    ),
  })
  .meta({
    description:
      ' <b>[Event-based policies only]</b> Specifies an event that activates an event-based policy.',
  })

export type EventParameters = z.infer<typeof EventParametersSchema>

export const EventSourceSchema = z
  .object({
    Type: z.intersection(
      EventSourceValuesSchema,
      z
        .any()
        .meta({
          description:
            'The source of the event. Currently only managed CloudWatch Events rules are supported.',
        }),
    ),
    Parameters: z
      .intersection(
        EventParametersSchema,
        z.any().meta({ description: 'Information about the event.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      ' <b>[Event-based policies only]</b> Specifies an event that activates an event-based policy.',
  })

export type EventSource = z.infer<typeof EventSourceSchema>

export const ActionNameSchema = z
  .string()
  .regex(/[0-9A-Za-z _-]+/)
  .min(0)
  .max(120)

export type ActionName = z.infer<typeof ActionNameSchema>

export const EncryptionConfigurationSchema = z
  .object({
    Encrypted: z.intersection(
      EncryptedSchema,
      z
        .any()
        .meta({
          description:
            'To encrypt a copy of an unencrypted snapshot when encryption by default is not enabled, enable encryption using this parameter. Copies of encrypted snapshots are encrypted, even if this parameter is false or when encryption by default is not enabled.',
        }),
    ),
    CmkArn: z
      .intersection(
        CmkArnSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Resource Name (ARN) of the KMS key to use for EBS encryption. If this parameter is not specified, the default KMS key for the account is used.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      ' <b>[Event-based policies only]</b> Specifies the encryption settings for cross-Region snapshot copies created by event-based policies.',
  })

export type EncryptionConfiguration = z.infer<typeof EncryptionConfigurationSchema>

export const CrossRegionCopyActionSchema = z
  .object({
    Target: z.intersection(TargetSchema, z.any().meta({ description: 'The target Region.' })),
    EncryptionConfiguration: z.intersection(
      EncryptionConfigurationSchema,
      z.any().meta({ description: 'The encryption settings for the copied snapshot.' }),
    ),
    RetainRule: CrossRegionCopyRetainRuleSchema.exactOptional(),
  })
  .meta({
    description:
      '<p> <b>[Event-based policies only]</b> Specifies a cross-Region copy action for event-based policies.</p> <note> <p>To specify a cross-Region copy rule for snapshot and AMI policies, use <a>CrossRegionCopyRule</a>.</p> </note>',
  })

export type CrossRegionCopyAction = z.infer<typeof CrossRegionCopyActionSchema>

export const CrossRegionCopyActionListSchema = z.array(CrossRegionCopyActionSchema).min(0).max(3)

export type CrossRegionCopyActionList = z.infer<typeof CrossRegionCopyActionListSchema>

export const ActionSchema = z
  .object({
    Name: z.intersection(
      ActionNameSchema,
      z.any().meta({ description: 'A descriptive name for the action.' }),
    ),
    CrossRegionCopy: z.intersection(
      CrossRegionCopyActionListSchema,
      z.any().meta({ description: 'The rule for copying shared snapshots across Regions.' }),
    ),
  })
  .meta({
    description:
      ' <b>[Event-based policies only]</b> Specifies an action for an event-based policy.',
  })

export type Action = z.infer<typeof ActionSchema>

export const ActionListSchema = z.array(ActionSchema).length(1)

export type ActionList = z.infer<typeof ActionListSchema>

export const TagValueSchema = z
  .string()
  .regex(/[\p{all}]*/u)
  .max(256)

export type TagValue = z.infer<typeof TagValueSchema>

export const InvalidRequestExceptionSchema = z.any()

export type InvalidRequestException = z.infer<typeof InvalidRequestExceptionSchema>

export const LimitExceededExceptionSchema = z.any()

export type LimitExceededException = z.infer<typeof LimitExceededExceptionSchema>

export const InternalServerExceptionSchema = z.any()

export type InternalServerException = z.infer<typeof InternalServerExceptionSchema>

export const DeleteLifecyclePolicyResponseSchema = z.object({})

export type DeleteLifecyclePolicyResponse = z.infer<typeof DeleteLifecyclePolicyResponseSchema>

export const ResourceNotFoundExceptionSchema = z.any()

export type ResourceNotFoundException = z.infer<typeof ResourceNotFoundExceptionSchema>

export const PolicyDescriptionSchema = z
  .string()
  .regex(/[0-9A-Za-z _-]+/)
  .min(0)
  .max(500)

export type PolicyDescription = z.infer<typeof PolicyDescriptionSchema>

export const GettablePolicyStateValuesSchema = z.enum(['ENABLED', 'DISABLED', 'ERROR'])

export type GettablePolicyStateValues = z.infer<typeof GettablePolicyStateValuesSchema>

export const TagMapSchema = z.record(z.string(), TagValueSchema)

export type TagMap = z.infer<typeof TagMapSchema>

export const LifecyclePolicySummarySchema = z
  .object({
    PolicyId: z
      .intersection(
        PolicyIdSchema,
        z.any().meta({ description: 'The identifier of the lifecycle policy.' }),
      )
      .exactOptional(),
    Description: z
      .intersection(
        PolicyDescriptionSchema,
        z.any().meta({ description: 'The description of the lifecycle policy.' }),
      )
      .exactOptional(),
    State: z
      .intersection(
        GettablePolicyStateValuesSchema,
        z.any().meta({ description: 'The activation state of the lifecycle policy.' }),
      )
      .exactOptional(),
    Tags: z.intersection(TagMapSchema, z.any().meta({ description: 'The tags.' })).exactOptional(),
    PolicyType: z
      .intersection(
        PolicyTypeValuesSchema,
        z
          .any()
          .meta({
            description:
              'The type of policy. <code>EBS_SNAPSHOT_MANAGEMENT</code> indicates that the policy manages the lifecycle of Amazon EBS snapshots. <code>IMAGE_MANAGEMENT</code> indicates that the policy manages the lifecycle of EBS-backed AMIs. <code>EVENT_BASED_POLICY</code> indicates that the policy automates cross-account snapshot copies for snapshots that are shared with your account.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Summary information about a lifecycle policy.' })

export type LifecyclePolicySummary = z.infer<typeof LifecyclePolicySummarySchema>

export const LifecyclePolicySummaryListSchema = z.array(LifecyclePolicySummarySchema)

export type LifecyclePolicySummaryList = z.infer<typeof LifecyclePolicySummaryListSchema>

export const GetLifecyclePoliciesResponseSchema = z.object({
  Policies: z
    .intersection(
      LifecyclePolicySummaryListSchema,
      z.any().meta({ description: 'Summary information about the lifecycle policies.' }),
    )
    .exactOptional(),
})

export type GetLifecyclePoliciesResponse = z.infer<typeof GetLifecyclePoliciesResponseSchema>

export const TagFilterSchema = z
  .string()
  .regex(/[\p{all}]*/u)
  .min(0)
  .max(256)

export type TagFilter = z.infer<typeof TagFilterSchema>

export const StatusMessageSchema = z
  .string()
  .regex(/[\p{all}]*/u)
  .min(0)
  .max(500)

export type StatusMessage = z.infer<typeof StatusMessageSchema>

export const ExecutionRoleArnSchema = z
  .string()
  .regex(/arn:aws(-[a-z]{1,3}){0,2}:iam::\d+:role\/.*/)
  .min(0)
  .max(2048)

export type ExecutionRoleArn = z.infer<typeof ExecutionRoleArnSchema>

export const TimestampSchema = z.iso.datetime({ offset: true })

export type Timestamp = z.infer<typeof TimestampSchema>

export const PolicyDetailsSchema = z
  .object({
    PolicyType: z
      .intersection(
        PolicyTypeValuesSchema,
        z
          .any()
          .meta({
            description:
              '<p> <b>[All policy types]</b> The valid target resource types and actions a policy can manage. Specify <code>EBS_SNAPSHOT_MANAGEMENT</code> to create a lifecycle policy that manages the lifecycle of Amazon EBS snapshots. Specify <code>IMAGE_MANAGEMENT</code> to create a lifecycle policy that manages the lifecycle of EBS-backed AMIs. Specify <code>EVENT_BASED_POLICY </code> to create an event-based policy that performs specific actions when a defined event occurs in your Amazon Web Services account.</p> <p>The default is <code>EBS_SNAPSHOT_MANAGEMENT</code>.</p>',
          }),
      )
      .exactOptional(),
    ResourceTypes: z
      .intersection(
        ResourceTypeValuesListSchema,
        z
          .any()
          .meta({
            description:
              ' <b>[Snapshot policies only]</b> The target resource type for snapshot and AMI lifecycle policies. Use <code>VOLUME </code>to create snapshots of individual volumes or use <code>INSTANCE</code> to create multi-volume snapshots from the volumes for an instance.',
          }),
      )
      .exactOptional(),
    ResourceLocations: z
      .intersection(
        ResourceLocationListSchema,
        z
          .any()
          .meta({
            description:
              '<p> <b>[Snapshot and AMI policies only]</b> The location of the resources to backup. If the source resources are located in an Amazon Web Services Region, specify <code>CLOUD</code>. If the source resources are located on an Outpost in your account, specify <code>OUTPOST</code>.</p> <p>If you specify <code>OUTPOST</code>, Amazon Data Lifecycle Manager backs up all resources of the specified type with matching target tags across all of the Outposts in your account.</p>',
          }),
      )
      .exactOptional(),
    TargetTags: z
      .intersection(
        TargetTagListSchema,
        z
          .any()
          .meta({
            description:
              ' <b>[Snapshot and AMI policies only]</b> The single tag that identifies targeted resources for this policy.',
          }),
      )
      .exactOptional(),
    Schedules: z
      .intersection(
        ScheduleListSchema,
        z
          .any()
          .meta({
            description:
              ' <b>[Snapshot and AMI policies only]</b> The schedules of policy-defined actions for snapshot and AMI lifecycle policies. A policy can have up to four schedules—one mandatory schedule and up to three optional schedules.',
          }),
      )
      .exactOptional(),
    Parameters: z
      .intersection(
        ParametersSchema,
        z
          .any()
          .meta({
            description:
              "<p> <b>[Snapshot and AMI policies only]</b> A set of optional parameters for snapshot and AMI lifecycle policies. </p> <note> <p>If you are modifying a policy that was created or previously modified using the Amazon Data Lifecycle Manager console, then you must include this parameter and specify either the default values or the new values that you require. You can't omit this parameter or set its values to null.</p> </note>",
          }),
      )
      .exactOptional(),
    EventSource: z
      .intersection(
        EventSourceSchema,
        z
          .any()
          .meta({
            description:
              ' <b>[Event-based policies only]</b> The event that activates the event-based policy.',
          }),
      )
      .exactOptional(),
    Actions: z
      .intersection(
        ActionListSchema,
        z
          .any()
          .meta({
            description:
              ' <b>[Event-based policies only]</b> The actions to be performed when the event-based policy is activated. You can specify only one action per policy.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description: ' <b>[All policy types]</b> Specifies the configuration of a lifecycle policy.',
  })

export type PolicyDetails = z.infer<typeof PolicyDetailsSchema>

export const PolicyArnSchema = z
  .string()
  .regex(/^arn:aws(-[a-z]{1,3}){0,2}:dlm:[A-Za-z0-9_\/.-]{0,63}:\d+:policy\/[0-9A-Za-z_-]{1,128}$/)
  .min(0)
  .max(2048)

export type PolicyArn = z.infer<typeof PolicyArnSchema>

export const LifecyclePolicySchema = z
  .object({
    PolicyId: z
      .intersection(
        PolicyIdSchema,
        z.any().meta({ description: 'The identifier of the lifecycle policy.' }),
      )
      .exactOptional(),
    Description: z
      .intersection(
        PolicyDescriptionSchema,
        z.any().meta({ description: 'The description of the lifecycle policy.' }),
      )
      .exactOptional(),
    State: z
      .intersection(
        GettablePolicyStateValuesSchema,
        z.any().meta({ description: 'The activation state of the lifecycle policy.' }),
      )
      .exactOptional(),
    StatusMessage: z
      .intersection(
        StatusMessageSchema,
        z.any().meta({ description: 'The description of the status.' }),
      )
      .exactOptional(),
    ExecutionRoleArn: z
      .intersection(
        ExecutionRoleArnSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Resource Name (ARN) of the IAM role used to run the operations specified by the lifecycle policy.',
          }),
      )
      .exactOptional(),
    DateCreated: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({ description: 'The local date and time when the lifecycle policy was created.' }),
      )
      .exactOptional(),
    DateModified: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description: 'The local date and time when the lifecycle policy was last modified.',
          }),
      )
      .exactOptional(),
    PolicyDetails: z
      .intersection(
        PolicyDetailsSchema,
        z.any().meta({ description: 'The configuration of the lifecycle policy' }),
      )
      .exactOptional(),
    Tags: z.intersection(TagMapSchema, z.any().meta({ description: 'The tags.' })).exactOptional(),
    PolicyArn: z
      .intersection(
        PolicyArnSchema,
        z.any().meta({ description: 'The Amazon Resource Name (ARN) of the policy.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      ' <b>[All policy types]</b> Detailed information about a snapshot, AMI, or event-based lifecycle policy.',
  })

export type LifecyclePolicy = z.infer<typeof LifecyclePolicySchema>

export const GetLifecyclePolicyResponseSchema = z.object({
  Policy: z
    .intersection(
      LifecyclePolicySchema,
      z.any().meta({ description: 'Detailed information about the lifecycle policy.' }),
    )
    .exactOptional(),
})

export type GetLifecyclePolicyResponse = z.infer<typeof GetLifecyclePolicyResponseSchema>

export const ListTagsForResourceResponseSchema = z.object({
  Tags: z
    .intersection(TagMapSchema, z.any().meta({ description: 'Information about the tags.' }))
    .exactOptional(),
})

export type ListTagsForResourceResponse = z.infer<typeof ListTagsForResourceResponseSchema>

export const TagResourceResponseSchema = z.object({})

export type TagResourceResponse = z.infer<typeof TagResourceResponseSchema>

export const UntagResourceResponseSchema = z.object({})

export type UntagResourceResponse = z.infer<typeof UntagResourceResponseSchema>

export const TagKeySchema = z
  .string()
  .regex(/^(?!aws:)[a-zA-Z+-=._:\/]+$/)
  .min(1)
  .max(128)

export type TagKey = z.infer<typeof TagKeySchema>

export const UpdateLifecyclePolicyResponseSchema = z.object({})

export type UpdateLifecyclePolicyResponse = z.infer<typeof UpdateLifecyclePolicyResponseSchema>

export const SettablePolicyStateValuesSchema = z.enum(['ENABLED', 'DISABLED'])

export type SettablePolicyStateValues = z.infer<typeof SettablePolicyStateValuesSchema>

export const CreateLifecyclePolicyRequestSchema = z.object({
  ExecutionRoleArn: z.intersection(
    ExecutionRoleArnSchema,
    z
      .any()
      .meta({
        description:
          'The Amazon Resource Name (ARN) of the IAM role used to run the operations specified by the lifecycle policy.',
      }),
  ),
  Description: z.intersection(
    PolicyDescriptionSchema,
    z
      .any()
      .meta({
        description:
          'A description of the lifecycle policy. The characters ^[0-9A-Za-z _-]+$ are supported.',
      }),
  ),
  State: z.intersection(
    SettablePolicyStateValuesSchema,
    z
      .any()
      .meta({
        description: 'The desired activation state of the lifecycle policy after creation.',
      }),
  ),
  PolicyDetails: z.intersection(
    PolicyDetailsSchema,
    z.any().meta({ description: 'The configuration details of the lifecycle policy.' }),
  ),
  Tags: z
    .intersection(
      TagMapSchema,
      z.any().meta({ description: 'The tags to apply to the lifecycle policy during creation.' }),
    )
    .exactOptional(),
})

export type CreateLifecyclePolicyRequest = z.infer<typeof CreateLifecyclePolicyRequestSchema>

export const DeleteLifecyclePolicyRequestSchema = z.object({})

export type DeleteLifecyclePolicyRequest = z.infer<typeof DeleteLifecyclePolicyRequestSchema>

export const PolicyIdListSchema = z.array(PolicyIdSchema)

export type PolicyIdList = z.infer<typeof PolicyIdListSchema>

export const TargetTagsFilterListSchema = z.array(TagFilterSchema).min(1).max(50)

export type TargetTagsFilterList = z.infer<typeof TargetTagsFilterListSchema>

export const TagsToAddFilterListSchema = z.array(TagFilterSchema).min(0).max(50)

export type TagsToAddFilterList = z.infer<typeof TagsToAddFilterListSchema>

export const GetLifecyclePoliciesRequestSchema = z.object({})

export type GetLifecyclePoliciesRequest = z.infer<typeof GetLifecyclePoliciesRequestSchema>

export const GetLifecyclePolicyRequestSchema = z.object({})

export type GetLifecyclePolicyRequest = z.infer<typeof GetLifecyclePolicyRequestSchema>

export const ListTagsForResourceRequestSchema = z.object({})

export type ListTagsForResourceRequest = z.infer<typeof ListTagsForResourceRequestSchema>

export const TagKeyListSchema = z.array(TagKeySchema).min(1).max(200)

export type TagKeyList = z.infer<typeof TagKeyListSchema>

export const TagResourceRequestSchema = z.object({
  Tags: z.intersection(TagMapSchema, z.any().meta({ description: 'One or more tags.' })),
})

export type TagResourceRequest = z.infer<typeof TagResourceRequestSchema>

export const UntagResourceRequestSchema = z.object({})

export type UntagResourceRequest = z.infer<typeof UntagResourceRequestSchema>

export const UpdateLifecyclePolicyRequestSchema = z.object({
  ExecutionRoleArn: z
    .intersection(
      ExecutionRoleArnSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Resource Name (ARN) of the IAM role used to run the operations specified by the lifecycle policy.',
        }),
    )
    .exactOptional(),
  State: z
    .intersection(
      SettablePolicyStateValuesSchema,
      z
        .any()
        .meta({
          description: 'The desired activation state of the lifecycle policy after creation.',
        }),
    )
    .exactOptional(),
  Description: z
    .intersection(
      PolicyDescriptionSchema,
      z.any().meta({ description: 'A description of the lifecycle policy.' }),
    )
    .exactOptional(),
  PolicyDetails: z
    .intersection(
      PolicyDetailsSchema,
      z
        .any()
        .meta({
          description:
            'The configuration of the lifecycle policy. You cannot update the policy type or the resource type.',
        }),
    )
    .exactOptional(),
})

export type UpdateLifecyclePolicyRequest = z.infer<typeof UpdateLifecyclePolicyRequestSchema>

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

export const getPoliciesHandler = defineHandler({
  query: z.object({
    policyIds: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(PolicyIdSchema),
      )
      .exactOptional(),
    state: z.enum(['ENABLED', 'DISABLED', 'ERROR']).exactOptional(),
    resourceTypes: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(ResourceTypeValuesSchema).length(1),
      )
      .exactOptional(),
    targetTags: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(TagFilterSchema).min(1).max(50),
      )
      .exactOptional(),
    tagsToAdd: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(TagFilterSchema).min(0).max(50),
      )
      .exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: GetLifecyclePoliciesResponseSchema,
})

export const postPoliciesHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    ExecutionRoleArn: z
      .string()
      .regex(/arn:aws(-[a-z]{1,3}){0,2}:iam::\d+:role\/.*/)
      .min(0)
      .max(2048)
      .meta({
        description:
          'The Amazon Resource Name (ARN) of the IAM role used to run the operations specified by the lifecycle policy.',
      }),
    Description: z
      .string()
      .regex(/[0-9A-Za-z _-]+/)
      .min(0)
      .max(500)
      .meta({
        description:
          'A description of the lifecycle policy. The characters ^[0-9A-Za-z _-]+$ are supported.',
      }),
    State: z
      .enum(['ENABLED', 'DISABLED'])
      .meta({
        description: 'The desired activation state of the lifecycle policy after creation.',
      }),
    PolicyDetails: z
      .object({
        PolicyType: z
          .intersection(
            PolicyTypeValuesSchema,
            z
              .any()
              .meta({
                description:
                  '<p> <b>[All policy types]</b> The valid target resource types and actions a policy can manage. Specify <code>EBS_SNAPSHOT_MANAGEMENT</code> to create a lifecycle policy that manages the lifecycle of Amazon EBS snapshots. Specify <code>IMAGE_MANAGEMENT</code> to create a lifecycle policy that manages the lifecycle of EBS-backed AMIs. Specify <code>EVENT_BASED_POLICY </code> to create an event-based policy that performs specific actions when a defined event occurs in your Amazon Web Services account.</p> <p>The default is <code>EBS_SNAPSHOT_MANAGEMENT</code>.</p>',
              }),
          )
          .exactOptional(),
        ResourceTypes: z
          .intersection(
            ResourceTypeValuesListSchema,
            z
              .any()
              .meta({
                description:
                  ' <b>[Snapshot policies only]</b> The target resource type for snapshot and AMI lifecycle policies. Use <code>VOLUME </code>to create snapshots of individual volumes or use <code>INSTANCE</code> to create multi-volume snapshots from the volumes for an instance.',
              }),
          )
          .exactOptional(),
        ResourceLocations: z
          .intersection(
            ResourceLocationListSchema,
            z
              .any()
              .meta({
                description:
                  '<p> <b>[Snapshot and AMI policies only]</b> The location of the resources to backup. If the source resources are located in an Amazon Web Services Region, specify <code>CLOUD</code>. If the source resources are located on an Outpost in your account, specify <code>OUTPOST</code>.</p> <p>If you specify <code>OUTPOST</code>, Amazon Data Lifecycle Manager backs up all resources of the specified type with matching target tags across all of the Outposts in your account.</p>',
              }),
          )
          .exactOptional(),
        TargetTags: z
          .intersection(
            TargetTagListSchema,
            z
              .any()
              .meta({
                description:
                  ' <b>[Snapshot and AMI policies only]</b> The single tag that identifies targeted resources for this policy.',
              }),
          )
          .exactOptional(),
        Schedules: z
          .intersection(
            ScheduleListSchema,
            z
              .any()
              .meta({
                description:
                  ' <b>[Snapshot and AMI policies only]</b> The schedules of policy-defined actions for snapshot and AMI lifecycle policies. A policy can have up to four schedules—one mandatory schedule and up to three optional schedules.',
              }),
          )
          .exactOptional(),
        Parameters: z
          .intersection(
            ParametersSchema,
            z
              .any()
              .meta({
                description:
                  "<p> <b>[Snapshot and AMI policies only]</b> A set of optional parameters for snapshot and AMI lifecycle policies. </p> <note> <p>If you are modifying a policy that was created or previously modified using the Amazon Data Lifecycle Manager console, then you must include this parameter and specify either the default values or the new values that you require. You can't omit this parameter or set its values to null.</p> </note>",
              }),
          )
          .exactOptional(),
        EventSource: z
          .intersection(
            EventSourceSchema,
            z
              .any()
              .meta({
                description:
                  ' <b>[Event-based policies only]</b> The event that activates the event-based policy.',
              }),
          )
          .exactOptional(),
        Actions: z
          .intersection(
            ActionListSchema,
            z
              .any()
              .meta({
                description:
                  ' <b>[Event-based policies only]</b> The actions to be performed when the event-based policy is activated. You can specify only one action per policy.',
              }),
          )
          .exactOptional(),
      })
      .meta({
        description:
          ' <b>[All policy types]</b> Specifies the configuration of a lifecycle policy.',
      }),
    Tags: z
      .record(z.string(), TagValueSchema)
      .meta({ description: 'The tags to apply to the lifecycle policy during creation.' })
      .exactOptional(),
  }),
  response: CreateLifecyclePolicyResponseSchema,
})

export const getPoliciesPolicyIdIndexHandler = defineHandler({
  param: z.object({
    policyId: z
      .string()
      .regex(/policy-[A-Za-z0-9]+/)
      .min(0)
      .max(64),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: GetLifecyclePolicyResponseSchema,
})

export const deletePoliciesPolicyIdIndexHandler = defineHandler({
  param: z.object({
    policyId: z
      .string()
      .regex(/policy-[A-Za-z0-9]+/)
      .min(0)
      .max(64),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: DeleteLifecyclePolicyResponseSchema,
})

export const patchPoliciesPolicyIdHandler = defineHandler({
  param: z.object({
    policyId: z
      .string()
      .regex(/policy-[A-Za-z0-9]+/)
      .min(0)
      .max(64),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    ExecutionRoleArn: z
      .string()
      .regex(/arn:aws(-[a-z]{1,3}){0,2}:iam::\d+:role\/.*/)
      .min(0)
      .max(2048)
      .meta({
        description:
          'The Amazon Resource Name (ARN) of the IAM role used to run the operations specified by the lifecycle policy.',
      })
      .exactOptional(),
    State: z
      .enum(['ENABLED', 'DISABLED'])
      .meta({ description: 'The desired activation state of the lifecycle policy after creation.' })
      .exactOptional(),
    Description: z
      .string()
      .regex(/[0-9A-Za-z _-]+/)
      .min(0)
      .max(500)
      .meta({ description: 'A description of the lifecycle policy.' })
      .exactOptional(),
    PolicyDetails: z
      .object({
        PolicyType: z
          .intersection(
            PolicyTypeValuesSchema,
            z
              .any()
              .meta({
                description:
                  '<p> <b>[All policy types]</b> The valid target resource types and actions a policy can manage. Specify <code>EBS_SNAPSHOT_MANAGEMENT</code> to create a lifecycle policy that manages the lifecycle of Amazon EBS snapshots. Specify <code>IMAGE_MANAGEMENT</code> to create a lifecycle policy that manages the lifecycle of EBS-backed AMIs. Specify <code>EVENT_BASED_POLICY </code> to create an event-based policy that performs specific actions when a defined event occurs in your Amazon Web Services account.</p> <p>The default is <code>EBS_SNAPSHOT_MANAGEMENT</code>.</p>',
              }),
          )
          .exactOptional(),
        ResourceTypes: z
          .intersection(
            ResourceTypeValuesListSchema,
            z
              .any()
              .meta({
                description:
                  ' <b>[Snapshot policies only]</b> The target resource type for snapshot and AMI lifecycle policies. Use <code>VOLUME </code>to create snapshots of individual volumes or use <code>INSTANCE</code> to create multi-volume snapshots from the volumes for an instance.',
              }),
          )
          .exactOptional(),
        ResourceLocations: z
          .intersection(
            ResourceLocationListSchema,
            z
              .any()
              .meta({
                description:
                  '<p> <b>[Snapshot and AMI policies only]</b> The location of the resources to backup. If the source resources are located in an Amazon Web Services Region, specify <code>CLOUD</code>. If the source resources are located on an Outpost in your account, specify <code>OUTPOST</code>.</p> <p>If you specify <code>OUTPOST</code>, Amazon Data Lifecycle Manager backs up all resources of the specified type with matching target tags across all of the Outposts in your account.</p>',
              }),
          )
          .exactOptional(),
        TargetTags: z
          .intersection(
            TargetTagListSchema,
            z
              .any()
              .meta({
                description:
                  ' <b>[Snapshot and AMI policies only]</b> The single tag that identifies targeted resources for this policy.',
              }),
          )
          .exactOptional(),
        Schedules: z
          .intersection(
            ScheduleListSchema,
            z
              .any()
              .meta({
                description:
                  ' <b>[Snapshot and AMI policies only]</b> The schedules of policy-defined actions for snapshot and AMI lifecycle policies. A policy can have up to four schedules—one mandatory schedule and up to three optional schedules.',
              }),
          )
          .exactOptional(),
        Parameters: z
          .intersection(
            ParametersSchema,
            z
              .any()
              .meta({
                description:
                  "<p> <b>[Snapshot and AMI policies only]</b> A set of optional parameters for snapshot and AMI lifecycle policies. </p> <note> <p>If you are modifying a policy that was created or previously modified using the Amazon Data Lifecycle Manager console, then you must include this parameter and specify either the default values or the new values that you require. You can't omit this parameter or set its values to null.</p> </note>",
              }),
          )
          .exactOptional(),
        EventSource: z
          .intersection(
            EventSourceSchema,
            z
              .any()
              .meta({
                description:
                  ' <b>[Event-based policies only]</b> The event that activates the event-based policy.',
              }),
          )
          .exactOptional(),
        Actions: z
          .intersection(
            ActionListSchema,
            z
              .any()
              .meta({
                description:
                  ' <b>[Event-based policies only]</b> The actions to be performed when the event-based policy is activated. You can specify only one action per policy.',
              }),
          )
          .exactOptional(),
      })
      .meta({
        description:
          ' <b>[All policy types]</b> Specifies the configuration of a lifecycle policy.',
      })
      .exactOptional(),
  }),
  response: UpdateLifecyclePolicyResponseSchema,
})

export const getTagsResourceArnHandler = defineHandler({
  param: z.object({
    resourceArn: z
      .string()
      .regex(
        /^arn:aws(-[a-z]{1,3}){0,2}:dlm:[A-Za-z0-9_\/.-]{0,63}:\d+:policy\/[0-9A-Za-z_-]{1,128}$/,
      )
      .min(0)
      .max(2048),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: ListTagsForResourceResponseSchema,
})

export const postTagsResourceArnHandler = defineHandler({
  param: z.object({
    resourceArn: z
      .string()
      .regex(
        /^arn:aws(-[a-z]{1,3}){0,2}:dlm:[A-Za-z0-9_\/.-]{0,63}:\d+:policy\/[0-9A-Za-z_-]{1,128}$/,
      )
      .min(0)
      .max(2048),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    Tags: z.record(z.string(), TagValueSchema).meta({ description: 'One or more tags.' }),
  }),
  response: TagResourceResponseSchema,
})

export const deleteTagsResourceArnTagKeysHandler = defineHandler({
  param: z.object({
    resourceArn: z
      .string()
      .regex(
        /^arn:aws(-[a-z]{1,3}){0,2}:dlm:[A-Za-z0-9_\/.-]{0,63}:\d+:policy\/[0-9A-Za-z_-]{1,128}$/,
      )
      .min(0)
      .max(2048),
  }),
  query: z.object({
    tagKeys: z.preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z.array(TagKeySchema).min(1).max(200),
    ),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: UntagResourceResponseSchema,
})
