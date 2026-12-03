import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const CancelLegalHoldOutputSchema = z.object({})

export type CancelLegalHoldOutput = z.infer<typeof CancelLegalHoldOutputSchema>

export const InvalidParameterValueExceptionSchema = z.any()

export type InvalidParameterValueException = z.infer<typeof InvalidParameterValueExceptionSchema>

export const InvalidResourceStateExceptionSchema = z.any()

export type InvalidResourceStateException = z.infer<typeof InvalidResourceStateExceptionSchema>

export const MissingParameterValueExceptionSchema = z.any()

export type MissingParameterValueException = z.infer<typeof MissingParameterValueExceptionSchema>

export const ServiceUnavailableExceptionSchema = z.any()

export type ServiceUnavailableException = z.infer<typeof ServiceUnavailableExceptionSchema>

export const ResourceNotFoundExceptionSchema = z.any()

export type ResourceNotFoundException = z.infer<typeof ResourceNotFoundExceptionSchema>

export const StringSchema = z.string()

export type String = z.infer<typeof StringSchema>

export const ARNSchema = z.string()

export type ARN = z.infer<typeof ARNSchema>

export const TimestampSchema = z.iso.datetime({ offset: true })

export type Timestamp = z.infer<typeof TimestampSchema>

export const ResourceTypeSchema = z.string().regex(/^[a-zA-Z0-9\-\_\.]{1,50}$/)

export type ResourceType = z.infer<typeof ResourceTypeSchema>

export const BackupOptionValueSchema = z.string().regex(/^[a-zA-Z0-9\-\_\.]{1,50}$/)

export type BackupOptionValue = z.infer<typeof BackupOptionValueSchema>

export const BackupOptionsSchema = z.record(z.string(), BackupOptionValueSchema)

export type BackupOptions = z.infer<typeof BackupOptionsSchema>

export const AdvancedBackupSettingSchema = z
  .object({
    ResourceType: z
      .intersection(
        ResourceTypeSchema,
        z
          .any()
          .meta({
            description:
              '<p>Specifies an object containing resource type and backup options. The only supported resource type is Amazon EC2 instances with Windows Volume Shadow Copy Service (VSS). For a CloudFormation example, see the <a href="https://docs.aws.amazon.com/aws-backup/latest/devguide/integrate-cloudformation-with-aws-backup.html">sample CloudFormation template to enable Windows VSS</a> in the <i>Backup User Guide</i>.</p> <p>Valid values: <code>EC2</code>.</p>',
          }),
      )
      .exactOptional(),
    BackupOptions: z
      .intersection(
        BackupOptionsSchema,
        z
          .any()
          .meta({
            description:
              '<p>Specifies the backup option for a selected resource. This option is only available for Windows VSS backup jobs.</p> <p>Valid values: </p> <p>Set to <code>"WindowsVSS":"enabled"</code> to enable the <code>WindowsVSS</code> backup option and create a Windows VSS backup. </p> <p>Set to <code>"WindowsVSS":"disabled"</code> to create a regular backup. The <code>WindowsVSS</code> option is not enabled by default.</p> <p>If you specify an invalid option, you get an <code>InvalidParameterValueException</code> exception.</p> <p>For more information about Windows VSS backups, see <a href="https://docs.aws.amazon.com/aws-backup/latest/devguide/windows-backups.html">Creating a VSS-Enabled Windows Backup</a>.</p>',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'A list of backup options for each resource type.' })

export type AdvancedBackupSetting = z.infer<typeof AdvancedBackupSettingSchema>

export const AdvancedBackupSettingsSchema = z.array(AdvancedBackupSettingSchema)

export type AdvancedBackupSettings = z.infer<typeof AdvancedBackupSettingsSchema>

export const CreateBackupPlanOutputSchema = z.object({
  BackupPlanId: z
    .intersection(StringSchema, z.any().meta({ description: 'Uniquely identifies a backup plan.' }))
    .exactOptional(),
  BackupPlanArn: z
    .intersection(
      ARNSchema,
      z
        .any()
        .meta({
          description:
            'An Amazon Resource Name (ARN) that uniquely identifies a backup plan; for example, <code>arn:aws:backup:us-east-1:123456789012:plan:8F81F553-3A74-4A3F-B93D-B3360DC80C50</code>.',
        }),
    )
    .exactOptional(),
  CreationDate: z
    .intersection(
      TimestampSchema,
      z
        .any()
        .meta({
          description:
            'The date and time that a backup plan is created, in Unix format and Coordinated Universal Time (UTC). The value of <code>CreationDate</code> is accurate to milliseconds. For example, the value 1516925490.087 represents Friday, January 26, 2018 12:11:30.087 AM.',
        }),
    )
    .exactOptional(),
  VersionId: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'Unique, randomly generated, Unicode, UTF-8 encoded strings that are at most 1,024 bytes long. They cannot be edited.',
        }),
    )
    .exactOptional(),
  AdvancedBackupSettings: z
    .intersection(
      AdvancedBackupSettingsSchema,
      z
        .any()
        .meta({
          description:
            'A list of <code>BackupOptions</code> settings for a resource type. This option is only available for Windows Volume Shadow Copy Service (VSS) backup jobs.',
        }),
    )
    .exactOptional(),
})

export type CreateBackupPlanOutput = z.infer<typeof CreateBackupPlanOutputSchema>

export const BackupPlanNameSchema = z.string()

export type BackupPlanName = z.infer<typeof BackupPlanNameSchema>

export const BackupRuleNameSchema = z.string().regex(/^[a-zA-Z0-9\-\_\.]{1,50}$/)

export type BackupRuleName = z.infer<typeof BackupRuleNameSchema>

export const BackupVaultNameSchema = z.string().regex(/^[a-zA-Z0-9\-\_]{2,50}$/)

export type BackupVaultName = z.infer<typeof BackupVaultNameSchema>

export const CronExpressionSchema = z.string()

export type CronExpression = z.infer<typeof CronExpressionSchema>

export const WindowMinutesSchema = z.int()

export type WindowMinutes = z.infer<typeof WindowMinutesSchema>

export const LongSchema = z.int()

export type Long = z.infer<typeof LongSchema>

export const LifecycleSchema = z
  .object({
    MoveToColdStorageAfterDays: z
      .intersection(
        LongSchema,
        z
          .any()
          .meta({
            description:
              'Specifies the number of days after creation that a recovery point is moved to cold storage.',
          }),
      )
      .exactOptional(),
    DeleteAfterDays: z
      .intersection(
        LongSchema,
        z
          .any()
          .meta({
            description:
              'Specifies the number of days after creation that a recovery point is deleted. Must be greater than 90 days plus <code>MoveToColdStorageAfterDays</code>.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>Contains an array of <code>Transition</code> objects specifying how long in days before a recovery point transitions to cold storage or is deleted.</p> <p>Backups transitioned to cold storage must be stored in cold storage for a minimum of 90 days. Therefore, on the console, the “retention” setting must be 90 days greater than the “transition to cold after days” setting. The “transition to cold after days” setting cannot be changed after a backup has been transitioned to cold.</p> <p>Resource types that are able to be transitioned to cold storage are listed in the "Lifecycle to cold storage" section of the <a href="https://docs.aws.amazon.com/aws-backup/latest/devguide/whatisbackup.html#features-by-resource"> Feature availability by resource</a> table. Backup ignores this expression for other resource types.</p>',
  })

export type Lifecycle = z.infer<typeof LifecycleSchema>

export const TagValueSchema = z.string()

export type TagValue = z.infer<typeof TagValueSchema>

export const TagsSchema = z.record(z.string(), TagValueSchema)

export type Tags = z.infer<typeof TagsSchema>

export const CopyActionSchema = z
  .object({
    Lifecycle: LifecycleSchema.exactOptional(),
    DestinationBackupVaultArn: z.intersection(
      ARNSchema,
      z
        .any()
        .meta({
          description:
            'An Amazon Resource Name (ARN) that uniquely identifies the destination backup vault for the copied backup. For example, <code>arn:aws:backup:us-east-1:123456789012:vault:aBackupVault</code>.',
        }),
    ),
  })
  .meta({ description: 'The details of the copy operation.' })

export type CopyAction = z.infer<typeof CopyActionSchema>

export const CopyActionsSchema = z.array(CopyActionSchema)

export type CopyActions = z.infer<typeof CopyActionsSchema>

export const Boolean2Schema = z.boolean()

export type Boolean2 = z.infer<typeof Boolean2Schema>

export const BackupRuleInputSchema = z
  .object({
    RuleName: z.intersection(
      BackupRuleNameSchema,
      z
        .any()
        .meta({
          description:
            "A display name for a backup rule. Must contain 1 to 50 alphanumeric or '-_.' characters.",
        }),
    ),
    TargetBackupVaultName: z.intersection(
      BackupVaultNameSchema,
      z
        .any()
        .meta({
          description:
            'The name of a logical container where backups are stored. Backup vaults are identified by names that are unique to the account used to create them and the Amazon Web Services Region where they are created. They consist of lowercase letters, numbers, and hyphens.',
        }),
    ),
    ScheduleExpression: z
      .intersection(
        CronExpressionSchema,
        z
          .any()
          .meta({
            description: 'A CRON expression in UTC specifying when Backup initiates a backup job.',
          }),
      )
      .exactOptional(),
    StartWindowMinutes: z
      .intersection(
        WindowMinutesSchema,
        z
          .any()
          .meta({
            description:
              "A value in minutes after a backup is scheduled before a job will be canceled if it doesn't start successfully. This value is optional. If this value is included, it must be at least 60 minutes to avoid errors.",
          }),
      )
      .exactOptional(),
    CompletionWindowMinutes: z
      .intersection(
        WindowMinutesSchema,
        z
          .any()
          .meta({
            description:
              'A value in minutes after a backup job is successfully started before it must be completed or it will be canceled by Backup. This value is optional.',
          }),
      )
      .exactOptional(),
    Lifecycle: z
      .intersection(
        LifecycleSchema,
        z
          .any()
          .meta({
            description:
              '<p>The lifecycle defines when a protected resource is transitioned to cold storage and when it expires. Backup will transition and expire backups automatically according to the lifecycle that you define. </p> <p>Backups transitioned to cold storage must be stored in cold storage for a minimum of 90 days. Therefore, the “retention” setting must be 90 days greater than the “transition to cold after days” setting. The “transition to cold after days” setting cannot be changed after a backup has been transitioned to cold.</p> <p>Resource types that are able to be transitioned to cold storage are listed in the "Lifecycle to cold storage" section of the <a href="https://docs.aws.amazon.com/aws-backup/latest/devguide/whatisbackup.html#features-by-resource"> Feature availability by resource</a> table. Backup ignores this expression for other resource types.</p>',
          }),
      )
      .exactOptional(),
    RecoveryPointTags: z
      .intersection(
        TagsSchema,
        z
          .any()
          .meta({
            description:
              'To help organize your resources, you can assign your own metadata to the resources that you create. Each tag is a key-value pair.',
          }),
      )
      .exactOptional(),
    CopyActions: z
      .intersection(
        CopyActionsSchema,
        z
          .any()
          .meta({
            description:
              'An array of <code>CopyAction</code> objects, which contains the details of the copy operation.',
          }),
      )
      .exactOptional(),
    EnableContinuousBackup: z
      .intersection(
        Boolean2Schema,
        z
          .any()
          .meta({
            description:
              'Specifies whether Backup creates continuous backups. True causes Backup to create continuous backups capable of point-in-time restore (PITR). False (or not specified) causes Backup to create snapshot backups.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Specifies a scheduled task used to back up a selection of resources.' })

export type BackupRuleInput = z.infer<typeof BackupRuleInputSchema>

export const BackupRulesInputSchema = z.array(BackupRuleInputSchema)

export type BackupRulesInput = z.infer<typeof BackupRulesInputSchema>

export const LimitExceededExceptionSchema = z.any()

export type LimitExceededException = z.infer<typeof LimitExceededExceptionSchema>

export const AlreadyExistsExceptionSchema = z.any()

export type AlreadyExistsException = z.infer<typeof AlreadyExistsExceptionSchema>

export const CreateBackupSelectionOutputSchema = z.object({
  SelectionId: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'Uniquely identifies the body of a request to assign a set of resources to a backup plan.',
        }),
    )
    .exactOptional(),
  BackupPlanId: z
    .intersection(StringSchema, z.any().meta({ description: 'Uniquely identifies a backup plan.' }))
    .exactOptional(),
  CreationDate: z
    .intersection(
      TimestampSchema,
      z
        .any()
        .meta({
          description:
            'The date and time a backup selection is created, in Unix format and Coordinated Universal Time (UTC). The value of <code>CreationDate</code> is accurate to milliseconds. For example, the value 1516925490.087 represents Friday, January 26, 2018 12:11:30.087 AM.',
        }),
    )
    .exactOptional(),
})

export type CreateBackupSelectionOutput = z.infer<typeof CreateBackupSelectionOutputSchema>

export const BackupSelectionNameSchema = z.string().regex(/^[a-zA-Z0-9\-\_\.]{1,50}$/)

export type BackupSelectionName = z.infer<typeof BackupSelectionNameSchema>

export const IAMRoleArnSchema = z.string()

export type IAMRoleArn = z.infer<typeof IAMRoleArnSchema>

export const ResourceArnsSchema = z.array(ARNSchema)

export type ResourceArns = z.infer<typeof ResourceArnsSchema>

export const ConditionTypeSchema = z.literal('STRINGEQUALS')

export type ConditionType = z.infer<typeof ConditionTypeSchema>

export const ConditionKeySchema = z.string()

export type ConditionKey = z.infer<typeof ConditionKeySchema>

export const ConditionValueSchema = z.string()

export type ConditionValue = z.infer<typeof ConditionValueSchema>

export const ConditionSchema = z
  .object({
    ConditionType: z.intersection(
      ConditionTypeSchema,
      z
        .any()
        .meta({
          description:
            'An operation applied to a key-value pair used to assign resources to your backup plan. Condition only supports <code>StringEquals</code>. For more flexible assignment options, including <code>StringLike</code> and the ability to exclude resources from your backup plan, use <code>Conditions</code> (with an "s" on the end) for your <a href="https://docs.aws.amazon.com/aws-backup/latest/devguide/API_BackupSelection.html"> <code>BackupSelection</code> </a>.',
        }),
    ),
    ConditionKey: z.intersection(
      ConditionKeySchema,
      z
        .any()
        .meta({
          description:
            'The key in a key-value pair. For example, in the tag <code>Department: Accounting</code>, <code>Department</code> is the key.',
        }),
    ),
    ConditionValue: z.intersection(
      ConditionValueSchema,
      z
        .any()
        .meta({
          description:
            'The value in a key-value pair. For example, in the tag <code>Department: Accounting</code>, <code>Accounting</code> is the value.',
        }),
    ),
  })
  .meta({
    description:
      'Contains an array of triplets made up of a condition type (such as <code>StringEquals</code>), a key, and a value. Used to filter resources using their tags and assign them to a backup plan. Case sensitive.',
  })

export type Condition = z.infer<typeof ConditionSchema>

export const ListOfTagsSchema = z.array(ConditionSchema)

export type ListOfTags = z.infer<typeof ListOfTagsSchema>

export const ConditionParameterSchema = z
  .object({
    ConditionKey: z
      .intersection(
        ConditionKeySchema,
        z
          .any()
          .meta({
            description:
              'The key in a key-value pair. For example, in the tag <code>Department: Accounting</code>, <code>Department</code> is the key.',
          }),
      )
      .exactOptional(),
    ConditionValue: z
      .intersection(
        ConditionValueSchema,
        z
          .any()
          .meta({
            description:
              'The value in a key-value pair. For example, in the tag <code>Department: Accounting</code>, <code>Accounting</code> is the value.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Includes information about tags you define to assign tagged resources to a backup plan.',
  })

export type ConditionParameter = z.infer<typeof ConditionParameterSchema>

export const ConditionParametersSchema = z.array(ConditionParameterSchema)

export type ConditionParameters = z.infer<typeof ConditionParametersSchema>

export const ConditionsSchema = z
  .object({
    StringEquals: z
      .intersection(
        ConditionParametersSchema,
        z
          .any()
          .meta({
            description:
              'Filters the values of your tagged resources for only those resources that you tagged with the same value. Also called "exact matching."',
          }),
      )
      .exactOptional(),
    StringNotEquals: z
      .intersection(
        ConditionParametersSchema,
        z
          .any()
          .meta({
            description:
              'Filters the values of your tagged resources for only those resources that you tagged that do not have the same value. Also called "negated matching."',
          }),
      )
      .exactOptional(),
    StringLike: z
      .intersection(
        ConditionParametersSchema,
        z
          .any()
          .meta({
            description:
              'Filters the values of your tagged resources for matching tag values with the use of a wildcard character (*) anywhere in the string. For example, "prod*" or "*rod*" matches the tag value "production".',
          }),
      )
      .exactOptional(),
    StringNotLike: z
      .intersection(
        ConditionParametersSchema,
        z
          .any()
          .meta({
            description:
              'Filters the values of your tagged resources for non-matching tag values with the use of a wildcard character (*) anywhere in the string.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Contains information about which resources to include or exclude from a backup plan using their tags. Conditions are case sensitive.',
  })

export type Conditions = z.infer<typeof ConditionsSchema>

export const CreateBackupVaultOutputSchema = z.object({
  BackupVaultName: z
    .intersection(
      BackupVaultNameSchema,
      z
        .any()
        .meta({
          description:
            'The name of a logical container where backups are stored. Backup vaults are identified by names that are unique to the account used to create them and the Region where they are created. They consist of lowercase letters, numbers, and hyphens.',
        }),
    )
    .exactOptional(),
  BackupVaultArn: z
    .intersection(
      ARNSchema,
      z
        .any()
        .meta({
          description:
            'An Amazon Resource Name (ARN) that uniquely identifies a backup vault; for example, <code>arn:aws:backup:us-east-1:123456789012:vault:aBackupVault</code>.',
        }),
    )
    .exactOptional(),
  CreationDate: z
    .intersection(
      TimestampSchema,
      z
        .any()
        .meta({
          description:
            'The date and time a backup vault is created, in Unix format and Coordinated Universal Time (UTC). The value of <code>CreationDate</code> is accurate to milliseconds. For example, the value 1516925490.087 represents Friday, January 26, 2018 12:11:30.087 AM.',
        }),
    )
    .exactOptional(),
})

export type CreateBackupVaultOutput = z.infer<typeof CreateBackupVaultOutputSchema>

export const FrameworkNameSchema = z
  .string()
  .regex(/[a-zA-Z][_a-zA-Z0-9]*/)
  .min(1)
  .max(256)

export type FrameworkName = z.infer<typeof FrameworkNameSchema>

export const CreateFrameworkOutputSchema = z.object({
  FrameworkName: z
    .intersection(
      FrameworkNameSchema,
      z
        .any()
        .meta({
          description:
            'The unique name of the framework. The name must be between 1 and 256 characters, starting with a letter, and consisting of letters (a-z, A-Z), numbers (0-9), and underscores (_).',
        }),
    )
    .exactOptional(),
  FrameworkArn: z
    .intersection(
      ARNSchema,
      z
        .any()
        .meta({
          description:
            'An Amazon Resource Name (ARN) that uniquely identifies a resource. The format of the ARN depends on the resource type.',
        }),
    )
    .exactOptional(),
})

export type CreateFrameworkOutput = z.infer<typeof CreateFrameworkOutputSchema>

export const ControlNameSchema = z.string()

export type ControlName = z.infer<typeof ControlNameSchema>

export const ParameterNameSchema = z.string()

export type ParameterName = z.infer<typeof ParameterNameSchema>

export const ParameterValueSchema = z.string()

export type ParameterValue = z.infer<typeof ParameterValueSchema>

export const ControlInputParameterSchema = z
  .object({
    ParameterName: z
      .intersection(
        ParameterNameSchema,
        z
          .any()
          .meta({
            description: 'The name of a parameter, for example, <code>BackupPlanFrequency</code>.',
          }),
      )
      .exactOptional(),
    ParameterValue: z
      .intersection(
        ParameterValueSchema,
        z.any().meta({ description: 'The value of parameter, for example, <code>hourly</code>.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'A list of parameters for a control. A control can have zero, one, or more than one parameter. An example of a control with two parameters is: "backup plan frequency is at least <code>daily</code> and the retention period is at least <code>1 year</code>". The first parameter is <code>daily</code>. The second parameter is <code>1 year</code>.',
  })

export type ControlInputParameter = z.infer<typeof ControlInputParameterSchema>

export const ControlInputParametersSchema = z.array(ControlInputParameterSchema)

export type ControlInputParameters = z.infer<typeof ControlInputParametersSchema>

export const ComplianceResourceIdListSchema = z.array(StringSchema).min(1).max(100)

export type ComplianceResourceIdList = z.infer<typeof ComplianceResourceIdListSchema>

export const ResourceTypeListSchema = z.array(ARNSchema)

export type ResourceTypeList = z.infer<typeof ResourceTypeListSchema>

export const StringMapSchema = z.record(z.string(), StringSchema)

export type StringMap = z.infer<typeof StringMapSchema>

export const ControlScopeSchema = z
  .object({
    ComplianceResourceIds: z
      .intersection(
        ComplianceResourceIdListSchema,
        z
          .any()
          .meta({
            description:
              'The ID of the only Amazon Web Services resource that you want your control scope to contain.',
          }),
      )
      .exactOptional(),
    ComplianceResourceTypes: z
      .intersection(
        ResourceTypeListSchema,
        z
          .any()
          .meta({
            description:
              'Describes whether the control scope includes one or more types of resources, such as <code>EFS</code> or <code>RDS</code>.',
          }),
      )
      .exactOptional(),
    Tags: z
      .intersection(
        StringMapSchema,
        z
          .any()
          .meta({
            description:
              'The tag key-value pair applied to those Amazon Web Services resources that you want to trigger an evaluation for a rule. A maximum of one key-value pair can be provided. The tag value is optional, but it cannot be an empty string. The structure to assign a tag is: <code>[{"Key":"string","Value":"string"}]</code>.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>A framework consists of one or more controls. Each control has its own control scope. The control scope can include one or more resource types, a combination of a tag key and value, or a combination of one resource type and one resource ID. If no scope is specified, evaluations for the rule are triggered when any resource in your recording group changes in configuration.</p> <note> <p>To set a control scope that includes all of a particular resource, leave the <code>ControlScope</code> empty or do not pass it when calling <code>CreateFramework</code>.</p> </note>',
  })

export type ControlScope = z.infer<typeof ControlScopeSchema>

export const FrameworkControlSchema = z
  .object({
    ControlName: z.intersection(
      ControlNameSchema,
      z
        .any()
        .meta({ description: 'The name of a control. This name is between 1 and 256 characters.' }),
    ),
    ControlInputParameters: z
      .intersection(
        ControlInputParametersSchema,
        z
          .any()
          .meta({
            description:
              'A list of <code>ParameterName</code> and <code>ParameterValue</code> pairs.',
          }),
      )
      .exactOptional(),
    ControlScope: z
      .intersection(
        ControlScopeSchema,
        z
          .any()
          .meta({
            description:
              'The scope of a control. The control scope defines what the control will evaluate. Three examples of control scopes are: a specific backup plan, all backup plans with a specific tag, or all backup plans. For more information, see <a href="aws-backup/latest/devguide/API_ControlScope.html"> <code>ControlScope</code>.</a> ',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Contains detailed information about all of the controls of a framework. Each framework must contain at least one control.',
  })

export type FrameworkControl = z.infer<typeof FrameworkControlSchema>

export const LegalHoldStatusSchema = z.enum(['CREATING', 'ACTIVE', 'CANCELING', 'CANCELED'])

export type LegalHoldStatus = z.infer<typeof LegalHoldStatusSchema>

export const VaultNamesSchema = z.array(StringSchema)

export type VaultNames = z.infer<typeof VaultNamesSchema>

export const ResourceIdentifiersSchema = z.array(StringSchema)

export type ResourceIdentifiers = z.infer<typeof ResourceIdentifiersSchema>

export const DateRangeSchema = z
  .object({
    FromDate: z.intersection(
      TimestampSchema,
      z
        .any()
        .meta({
          description:
            '<p>This value is the beginning date, inclusive.</p> <p>The date and time are in Unix format and Coordinated Universal Time (UTC), and it is accurate to milliseconds (milliseconds are optional).</p>',
        }),
    ),
    ToDate: z.intersection(
      TimestampSchema,
      z
        .any()
        .meta({
          description:
            '<p>This value is the end date, inclusive.</p> <p>The date and time are in Unix format and Coordinated Universal Time (UTC), and it is accurate to milliseconds (milliseconds are optional).</p>',
        }),
    ),
  })
  .meta({
    description:
      '<p>This is a resource filter containing FromDate: DateTime and ToDate: DateTime. Both values are required. Future DateTime values are not permitted.</p> <p>The date and time are in Unix format and Coordinated Universal Time (UTC), and it is accurate to milliseconds ((milliseconds are optional). For example, the value 1516925490.087 represents Friday, January 26, 2018 12:11:30.087 AM.</p>',
  })

export type DateRange = z.infer<typeof DateRangeSchema>

export const RecoveryPointSelectionSchema = z
  .object({
    VaultNames: z
      .intersection(
        VaultNamesSchema,
        z
          .any()
          .meta({
            description:
              'These are the names of the vaults in which the selected recovery points are contained.',
          }),
      )
      .exactOptional(),
    ResourceIdentifiers: z
      .intersection(
        ResourceIdentifiersSchema,
        z
          .any()
          .meta({
            description:
              'These are the resources included in the resource selection (including type of resources and vaults).',
          }),
      )
      .exactOptional(),
    DateRange: DateRangeSchema.exactOptional(),
  })
  .meta({
    description:
      'This specifies criteria to assign a set of resources, such as resource types or backup vaults.',
  })

export type RecoveryPointSelection = z.infer<typeof RecoveryPointSelectionSchema>

export const CreateLegalHoldOutputSchema = z.object({
  Title: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'This is the string title of the legal hold returned after creating the legal hold.',
        }),
    )
    .exactOptional(),
  Status: z
    .intersection(
      LegalHoldStatusSchema,
      z
        .any()
        .meta({
          description:
            'This displays the status of the legal hold returned after creating the legal hold. Statuses can be <code>ACTIVE</code>, <code>PENDING</code>, <code>CANCELED</code>, <code>CANCELING</code>, or <code>FAILED</code>.',
        }),
    )
    .exactOptional(),
  Description: z
    .intersection(
      StringSchema,
      z.any().meta({ description: 'This is the returned string description of the legal hold.' }),
    )
    .exactOptional(),
  LegalHoldId: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description: 'Legal hold ID returned for the specified legal hold on a recovery point.',
        }),
    )
    .exactOptional(),
  LegalHoldArn: z
    .intersection(
      ARNSchema,
      z
        .any()
        .meta({
          description: 'This is the ARN (Amazon Resource Number) of the created legal hold.',
        }),
    )
    .exactOptional(),
  CreationDate: z
    .intersection(
      TimestampSchema,
      z.any().meta({ description: 'Time in number format when legal hold was created.' }),
    )
    .exactOptional(),
  RecoveryPointSelection: z
    .intersection(
      RecoveryPointSelectionSchema,
      z
        .any()
        .meta({
          description:
            'This specifies criteria to assign a set of resources, such as resource types or backup vaults.',
        }),
    )
    .exactOptional(),
})

export type CreateLegalHoldOutput = z.infer<typeof CreateLegalHoldOutputSchema>

export const ReportPlanNameSchema = z
  .string()
  .regex(/[a-zA-Z][_a-zA-Z0-9]*/)
  .min(1)
  .max(256)

export type ReportPlanName = z.infer<typeof ReportPlanNameSchema>

export const CreateReportPlanOutputSchema = z.object({
  ReportPlanName: z
    .intersection(
      ReportPlanNameSchema,
      z.any().meta({ description: 'The unique name of the report plan.' }),
    )
    .exactOptional(),
  ReportPlanArn: z
    .intersection(
      ARNSchema,
      z
        .any()
        .meta({
          description:
            'An Amazon Resource Name (ARN) that uniquely identifies a resource. The format of the ARN depends on the resource type.',
        }),
    )
    .exactOptional(),
  CreationTime: z
    .intersection(
      TimestampSchema,
      z
        .any()
        .meta({
          description:
            'The date and time a backup vault is created, in Unix format and Coordinated Universal Time (UTC). The value of <code>CreationTime</code> is accurate to milliseconds. For example, the value 1516925490.087 represents Friday, January 26, 2018 12:11:30.087 AM.',
        }),
    )
    .exactOptional(),
})

export type CreateReportPlanOutput = z.infer<typeof CreateReportPlanOutputSchema>

export const FormatListSchema = z.array(StringSchema)

export type FormatList = z.infer<typeof FormatListSchema>

export const StringListSchema = z.array(StringSchema)

export type StringList = z.infer<typeof StringListSchema>

export const IntegerSchema = z.int()

export type Integer = z.infer<typeof IntegerSchema>

export const DeleteBackupPlanOutputSchema = z.object({
  BackupPlanId: z
    .intersection(StringSchema, z.any().meta({ description: 'Uniquely identifies a backup plan.' }))
    .exactOptional(),
  BackupPlanArn: z
    .intersection(
      ARNSchema,
      z
        .any()
        .meta({
          description:
            'An Amazon Resource Name (ARN) that uniquely identifies a backup plan; for example, <code>arn:aws:backup:us-east-1:123456789012:plan:8F81F553-3A74-4A3F-B93D-B3360DC80C50</code>.',
        }),
    )
    .exactOptional(),
  DeletionDate: z
    .intersection(
      TimestampSchema,
      z
        .any()
        .meta({
          description:
            'The date and time a backup plan is deleted, in Unix format and Coordinated Universal Time (UTC). The value of <code>DeletionDate</code> is accurate to milliseconds. For example, the value 1516925490.087 represents Friday, January 26, 2018 12:11:30.087 AM.',
        }),
    )
    .exactOptional(),
  VersionId: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'Unique, randomly generated, Unicode, UTF-8 encoded strings that are at most 1,024 bytes long. Version IDs cannot be edited.',
        }),
    )
    .exactOptional(),
})

export type DeleteBackupPlanOutput = z.infer<typeof DeleteBackupPlanOutputSchema>

export const InvalidRequestExceptionSchema = z.any()

export type InvalidRequestException = z.infer<typeof InvalidRequestExceptionSchema>

export const ConflictExceptionSchema = z.any()

export type ConflictException = z.infer<typeof ConflictExceptionSchema>

export const AccountIdSchema = z.string().regex(/^[0-9]{12}$/)

export type AccountId = z.infer<typeof AccountIdSchema>

export const BackupJobStateSchema = z.enum([
  'CREATED',
  'PENDING',
  'RUNNING',
  'ABORTING',
  'ABORTED',
  'COMPLETED',
  'FAILED',
  'EXPIRED',
  'PARTIAL',
])

export type BackupJobState = z.infer<typeof BackupJobStateSchema>

export const RecoveryPointCreatorSchema = z
  .object({
    BackupPlanId: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'Uniquely identifies a backup plan.' }),
      )
      .exactOptional(),
    BackupPlanArn: z
      .intersection(
        ARNSchema,
        z
          .any()
          .meta({
            description:
              'An Amazon Resource Name (ARN) that uniquely identifies a backup plan; for example, <code>arn:aws:backup:us-east-1:123456789012:plan:8F81F553-3A74-4A3F-B93D-B3360DC80C50</code>.',
          }),
      )
      .exactOptional(),
    BackupPlanVersion: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'Version IDs are unique, randomly generated, Unicode, UTF-8 encoded strings that are at most 1,024 bytes long. They cannot be edited.',
          }),
      )
      .exactOptional(),
    BackupRuleId: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'Uniquely identifies a rule used to schedule the backup of a selection of resources.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Contains information about the backup plan and rule that Backup used to initiate the recovery point backup.',
  })

export type RecoveryPointCreator = z.infer<typeof RecoveryPointCreatorSchema>

export const BooleanSchema = z.boolean()

export type Boolean = z.infer<typeof BooleanSchema>

export const BackupJobChildJobsInStateSchema = z.record(z.string(), LongSchema)

export type BackupJobChildJobsInState = z.infer<typeof BackupJobChildJobsInStateSchema>

export const DescribeBackupJobOutputSchema = z.object({
  AccountId: z
    .intersection(
      AccountIdSchema,
      z.any().meta({ description: 'Returns the account ID that owns the backup job.' }),
    )
    .exactOptional(),
  BackupJobId: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({ description: 'Uniquely identifies a request to Backup to back up a resource.' }),
    )
    .exactOptional(),
  BackupVaultName: z
    .intersection(
      BackupVaultNameSchema,
      z
        .any()
        .meta({
          description:
            'The name of a logical container where backups are stored. Backup vaults are identified by names that are unique to the account used to create them and the Amazon Web Services Region where they are created. They consist of lowercase letters, numbers, and hyphens.',
        }),
    )
    .exactOptional(),
  BackupVaultArn: z
    .intersection(
      ARNSchema,
      z
        .any()
        .meta({
          description:
            'An Amazon Resource Name (ARN) that uniquely identifies a backup vault; for example, <code>arn:aws:backup:us-east-1:123456789012:vault:aBackupVault</code>.',
        }),
    )
    .exactOptional(),
  RecoveryPointArn: z
    .intersection(
      ARNSchema,
      z
        .any()
        .meta({
          description:
            'An ARN that uniquely identifies a recovery point; for example, <code>arn:aws:backup:us-east-1:123456789012:recovery-point:1EB3B5E7-9EB0-435A-A80B-108B488B0D45</code>.',
        }),
    )
    .exactOptional(),
  ResourceArn: z
    .intersection(
      ARNSchema,
      z
        .any()
        .meta({
          description:
            'An ARN that uniquely identifies a saved resource. The format of the ARN depends on the resource type.',
        }),
    )
    .exactOptional(),
  CreationDate: z
    .intersection(
      TimestampSchema,
      z
        .any()
        .meta({
          description:
            'The date and time that a backup job is created, in Unix format and Coordinated Universal Time (UTC). The value of <code>CreationDate</code> is accurate to milliseconds. For example, the value 1516925490.087 represents Friday, January 26, 2018 12:11:30.087 AM.',
        }),
    )
    .exactOptional(),
  CompletionDate: z
    .intersection(
      TimestampSchema,
      z
        .any()
        .meta({
          description:
            'The date and time that a job to create a backup job is completed, in Unix format and Coordinated Universal Time (UTC). The value of <code>CompletionDate</code> is accurate to milliseconds. For example, the value 1516925490.087 represents Friday, January 26, 2018 12:11:30.087 AM.',
        }),
    )
    .exactOptional(),
  State: z
    .intersection(
      BackupJobStateSchema,
      z.any().meta({ description: 'The current state of a resource recovery point.' }),
    )
    .exactOptional(),
  StatusMessage: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description: 'A detailed message explaining the status of the job to back up a resource.',
        }),
    )
    .exactOptional(),
  PercentDone: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'Contains an estimated percentage that is complete of a job at the time the job status was queried.',
        }),
    )
    .exactOptional(),
  BackupSizeInBytes: z
    .intersection(LongSchema, z.any().meta({ description: 'The size, in bytes, of a backup.' }))
    .exactOptional(),
  IamRoleArn: z
    .intersection(
      IAMRoleArnSchema,
      z
        .any()
        .meta({
          description:
            'Specifies the IAM role ARN used to create the target recovery point; for example, <code>arn:aws:iam::123456789012:role/S3Access</code>.',
        }),
    )
    .exactOptional(),
  CreatedBy: z
    .intersection(
      RecoveryPointCreatorSchema,
      z
        .any()
        .meta({
          description:
            'Contains identifying information about the creation of a backup job, including the <code>BackupPlanArn</code>, <code>BackupPlanId</code>, <code>BackupPlanVersion</code>, and <code>BackupRuleId</code> of the backup plan that is used to create it.',
        }),
    )
    .exactOptional(),
  ResourceType: z
    .intersection(
      ResourceTypeSchema,
      z
        .any()
        .meta({
          description:
            'The type of Amazon Web Services resource to be backed up; for example, an Amazon Elastic Block Store (Amazon EBS) volume or an Amazon Relational Database Service (Amazon RDS) database.',
        }),
    )
    .exactOptional(),
  BytesTransferred: z
    .intersection(
      LongSchema,
      z
        .any()
        .meta({
          description:
            'The size in bytes transferred to a backup vault at the time that the job status was queried.',
        }),
    )
    .exactOptional(),
  ExpectedCompletionDate: z
    .intersection(
      TimestampSchema,
      z
        .any()
        .meta({
          description:
            'The date and time that a job to back up resources is expected to be completed, in Unix format and Coordinated Universal Time (UTC). The value of <code>ExpectedCompletionDate</code> is accurate to milliseconds. For example, the value 1516925490.087 represents Friday, January 26, 2018 12:11:30.087 AM.',
        }),
    )
    .exactOptional(),
  StartBy: z
    .intersection(
      TimestampSchema,
      z
        .any()
        .meta({
          description:
            'Specifies the time in Unix format and Coordinated Universal Time (UTC) when a backup job must be started before it is canceled. The value is calculated by adding the start window to the scheduled time. So if the scheduled time were 6:00 PM and the start window is 2 hours, the <code>StartBy</code> time would be 8:00 PM on the date specified. The value of <code>StartBy</code> is accurate to milliseconds. For example, the value 1516925490.087 represents Friday, January 26, 2018 12:11:30.087 AM.',
        }),
    )
    .exactOptional(),
  BackupOptions: z
    .intersection(
      BackupOptionsSchema,
      z
        .any()
        .meta({
          description:
            'Represents the options specified as part of backup plan or on-demand backup job.',
        }),
    )
    .exactOptional(),
  BackupType: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'Represents the actual backup type selected for a backup job. For example, if a successful Windows Volume Shadow Copy Service (VSS) backup was taken, <code>BackupType</code> returns <code>"WindowsVSS"</code>. If <code>BackupType</code> is empty, then the backup type was a regular backup.',
        }),
    )
    .exactOptional(),
  ParentJobId: z
    .intersection(
      StringSchema,
      z.any().meta({ description: 'This returns the parent (composite) resource backup job ID.' }),
    )
    .exactOptional(),
  IsParent: z
    .intersection(
      BooleanSchema,
      z
        .any()
        .meta({
          description:
            'This returns the boolean value that a backup job is a parent (composite) job.',
        }),
    )
    .exactOptional(),
  NumberOfChildJobs: z
    .intersection(
      LongSchema,
      z.any().meta({ description: 'This returns the number of child (nested) backup jobs.' }),
    )
    .exactOptional(),
  ChildJobsInState: z
    .intersection(
      BackupJobChildJobsInStateSchema,
      z
        .any()
        .meta({
          description: 'This returns the statistics of the included child (nested) backup jobs.',
        }),
    )
    .exactOptional(),
  ResourceName: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'This is the non-unique name of the resource that belongs to the specified backup.',
        }),
    )
    .exactOptional(),
})

export type DescribeBackupJobOutput = z.infer<typeof DescribeBackupJobOutputSchema>

export const DependencyFailureExceptionSchema = z.any()

export type DependencyFailureException = z.infer<typeof DependencyFailureExceptionSchema>

export const Long2Schema = z.int()

export type Long2 = z.infer<typeof Long2Schema>

export const DescribeBackupVaultOutputSchema = z.object({
  BackupVaultName: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The name of a logical container where backups are stored. Backup vaults are identified by names that are unique to the account used to create them and the Region where they are created. They consist of lowercase letters, numbers, and hyphens.',
        }),
    )
    .exactOptional(),
  BackupVaultArn: z
    .intersection(
      ARNSchema,
      z
        .any()
        .meta({
          description:
            'An Amazon Resource Name (ARN) that uniquely identifies a backup vault; for example, <code>arn:aws:backup:us-east-1:123456789012:vault:aBackupVault</code>.',
        }),
    )
    .exactOptional(),
  EncryptionKeyArn: z
    .intersection(
      ARNSchema,
      z
        .any()
        .meta({
          description:
            'The server-side encryption key that is used to protect your backups; for example, <code>arn:aws:kms:us-west-2:111122223333:key/1234abcd-12ab-34cd-56ef-1234567890ab</code>.',
        }),
    )
    .exactOptional(),
  CreationDate: z
    .intersection(
      TimestampSchema,
      z
        .any()
        .meta({
          description:
            'The date and time that a backup vault is created, in Unix format and Coordinated Universal Time (UTC). The value of <code>CreationDate</code> is accurate to milliseconds. For example, the value 1516925490.087 represents Friday, January 26, 2018 12:11:30.087 AM.',
        }),
    )
    .exactOptional(),
  CreatorRequestId: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'A unique string that identifies the request and allows failed requests to be retried without the risk of running the operation twice.',
        }),
    )
    .exactOptional(),
  NumberOfRecoveryPoints: z
    .intersection(
      Long2Schema,
      z
        .any()
        .meta({ description: 'The number of recovery points that are stored in a backup vault.' }),
    )
    .exactOptional(),
  Locked: z
    .intersection(
      Boolean2Schema,
      z
        .any()
        .meta({
          description:
            'A Boolean that indicates whether Backup Vault Lock is currently protecting the backup vault. <code>True</code> means that Vault Lock causes delete or update operations on the recovery points stored in the vault to fail.',
        }),
    )
    .exactOptional(),
  MinRetentionDays: z
    .intersection(
      LongSchema,
      z
        .any()
        .meta({
          description:
            "<p>The Backup Vault Lock setting that specifies the minimum retention period that the vault retains its recovery points. If this parameter is not specified, Vault Lock does not enforce a minimum retention period.</p> <p>If specified, any backup or copy job to the vault must have a lifecycle policy with a retention period equal to or longer than the minimum retention period. If the job's retention period is shorter than that minimum retention period, then the vault fails the backup or copy job, and you should either modify your lifecycle settings or use a different vault. Recovery points already stored in the vault prior to Vault Lock are not affected.</p>",
        }),
    )
    .exactOptional(),
  MaxRetentionDays: z
    .intersection(
      LongSchema,
      z
        .any()
        .meta({
          description:
            "<p>The Backup Vault Lock setting that specifies the maximum retention period that the vault retains its recovery points. If this parameter is not specified, Vault Lock does not enforce a maximum retention period on the recovery points in the vault (allowing indefinite storage).</p> <p>If specified, any backup or copy job to the vault must have a lifecycle policy with a retention period equal to or shorter than the maximum retention period. If the job's retention period is longer than that maximum retention period, then the vault fails the backup or copy job, and you should either modify your lifecycle settings or use a different vault. Recovery points already stored in the vault prior to Vault Lock are not affected.</p>",
        }),
    )
    .exactOptional(),
  LockDate: z
    .intersection(
      TimestampSchema,
      z
        .any()
        .meta({
          description:
            '<p>The date and time when Backup Vault Lock configuration cannot be changed or deleted.</p> <p>If you applied Vault Lock to your vault without specifying a lock date, you can change any of your Vault Lock settings, or delete Vault Lock from the vault entirely, at any time.</p> <p>This value is in Unix format, Coordinated Universal Time (UTC), and accurate to milliseconds. For example, the value 1516925490.087 represents Friday, January 26, 2018 12:11:30.087 AM.</p>',
        }),
    )
    .exactOptional(),
})

export type DescribeBackupVaultOutput = z.infer<typeof DescribeBackupVaultOutputSchema>

export const CopyJobStateSchema = z.enum(['CREATED', 'RUNNING', 'COMPLETED', 'FAILED', 'PARTIAL'])

export type CopyJobState = z.infer<typeof CopyJobStateSchema>

export const CopyJobChildJobsInStateSchema = z.record(z.string(), LongSchema)

export type CopyJobChildJobsInState = z.infer<typeof CopyJobChildJobsInStateSchema>

export const CopyJobSchema = z
  .object({
    AccountId: z
      .intersection(
        AccountIdSchema,
        z.any().meta({ description: 'The account ID that owns the copy job.' }),
      )
      .exactOptional(),
    CopyJobId: z
      .intersection(StringSchema, z.any().meta({ description: 'Uniquely identifies a copy job.' }))
      .exactOptional(),
    SourceBackupVaultArn: z
      .intersection(
        ARNSchema,
        z
          .any()
          .meta({
            description:
              'An Amazon Resource Name (ARN) that uniquely identifies a source copy vault; for example, <code>arn:aws:backup:us-east-1:123456789012:vault:aBackupVault</code>. ',
          }),
      )
      .exactOptional(),
    SourceRecoveryPointArn: z
      .intersection(
        ARNSchema,
        z
          .any()
          .meta({
            description:
              'An ARN that uniquely identifies a source recovery point; for example, <code>arn:aws:backup:us-east-1:123456789012:recovery-point:1EB3B5E7-9EB0-435A-A80B-108B488B0D45</code>.',
          }),
      )
      .exactOptional(),
    DestinationBackupVaultArn: z
      .intersection(
        ARNSchema,
        z
          .any()
          .meta({
            description:
              'An Amazon Resource Name (ARN) that uniquely identifies a destination copy vault; for example, <code>arn:aws:backup:us-east-1:123456789012:vault:aBackupVault</code>.',
          }),
      )
      .exactOptional(),
    DestinationRecoveryPointArn: z
      .intersection(
        ARNSchema,
        z
          .any()
          .meta({
            description:
              'An ARN that uniquely identifies a destination recovery point; for example, <code>arn:aws:backup:us-east-1:123456789012:recovery-point:1EB3B5E7-9EB0-435A-A80B-108B488B0D45</code>.',
          }),
      )
      .exactOptional(),
    ResourceArn: z
      .intersection(
        ARNSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Web Services resource to be copied; for example, an Amazon Elastic Block Store (Amazon EBS) volume or an Amazon Relational Database Service (Amazon RDS) database.',
          }),
      )
      .exactOptional(),
    CreationDate: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description:
              'The date and time a copy job is created, in Unix format and Coordinated Universal Time (UTC). The value of <code>CreationDate</code> is accurate to milliseconds. For example, the value 1516925490.087 represents Friday, January 26, 2018 12:11:30.087 AM.',
          }),
      )
      .exactOptional(),
    CompletionDate: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description:
              'The date and time a copy job is completed, in Unix format and Coordinated Universal Time (UTC). The value of <code>CompletionDate</code> is accurate to milliseconds. For example, the value 1516925490.087 represents Friday, January 26, 2018 12:11:30.087 AM.',
          }),
      )
      .exactOptional(),
    State: z
      .intersection(
        CopyJobStateSchema,
        z.any().meta({ description: 'The current state of a copy job.' }),
      )
      .exactOptional(),
    StatusMessage: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description: 'A detailed message explaining the status of the job to copy a resource.',
          }),
      )
      .exactOptional(),
    BackupSizeInBytes: z
      .intersection(LongSchema, z.any().meta({ description: 'The size, in bytes, of a copy job.' }))
      .exactOptional(),
    IamRoleArn: z
      .intersection(
        IAMRoleArnSchema,
        z
          .any()
          .meta({
            description:
              'Specifies the IAM role ARN used to copy the target recovery point; for example, <code>arn:aws:iam::123456789012:role/S3Access</code>.',
          }),
      )
      .exactOptional(),
    CreatedBy: RecoveryPointCreatorSchema.exactOptional(),
    ResourceType: z
      .intersection(
        ResourceTypeSchema,
        z
          .any()
          .meta({
            description:
              'The type of Amazon Web Services resource to be copied; for example, an Amazon Elastic Block Store (Amazon EBS) volume or an Amazon Relational Database Service (Amazon RDS) database.',
          }),
      )
      .exactOptional(),
    ParentJobId: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'This uniquely identifies a request to Backup to copy a resource. The return will be the parent (composite) job ID.',
          }),
      )
      .exactOptional(),
    IsParent: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              'This is a boolean value indicating this is a parent (composite) copy job.',
          }),
      )
      .exactOptional(),
    CompositeMemberIdentifier: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'This is the identifier of a resource within a composite group, such as nested (child) recovery point belonging to a composite (parent) stack. The ID is transferred from the <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/resources-section-structure.html#resources-section-structure-syntax"> logical ID</a> within a stack.',
          }),
      )
      .exactOptional(),
    NumberOfChildJobs: z
      .intersection(
        LongSchema,
        z.any().meta({ description: 'This is the number of child (nested) copy jobs.' }),
      )
      .exactOptional(),
    ChildJobsInState: z
      .intersection(
        CopyJobChildJobsInStateSchema,
        z
          .any()
          .meta({
            description: 'This returns the statistics of the included child (nested) copy jobs.',
          }),
      )
      .exactOptional(),
    ResourceName: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'This is the non-unique name of the resource that belongs to the specified backup.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Contains detailed information about a copy job.' })

export type CopyJob = z.infer<typeof CopyJobSchema>

export const DescribeCopyJobOutputSchema = z.object({
  CopyJob: z
    .intersection(
      CopyJobSchema,
      z.any().meta({ description: 'Contains detailed information about a copy job.' }),
    )
    .exactOptional(),
})

export type DescribeCopyJobOutput = z.infer<typeof DescribeCopyJobOutputSchema>

export const FrameworkDescriptionSchema = z
  .string()
  .regex(/.*\S.*/)
  .min(0)
  .max(1024)

export type FrameworkDescription = z.infer<typeof FrameworkDescriptionSchema>

export const FrameworkControlsSchema = z.array(FrameworkControlSchema)

export type FrameworkControls = z.infer<typeof FrameworkControlsSchema>

export const DescribeFrameworkOutputSchema = z.object({
  FrameworkName: z
    .intersection(
      FrameworkNameSchema,
      z.any().meta({ description: 'The unique name of a framework.' }),
    )
    .exactOptional(),
  FrameworkArn: z
    .intersection(
      ARNSchema,
      z
        .any()
        .meta({
          description:
            'An Amazon Resource Name (ARN) that uniquely identifies a resource. The format of the ARN depends on the resource type.',
        }),
    )
    .exactOptional(),
  FrameworkDescription: z
    .intersection(
      FrameworkDescriptionSchema,
      z.any().meta({ description: 'An optional description of the framework.' }),
    )
    .exactOptional(),
  FrameworkControls: z
    .intersection(
      FrameworkControlsSchema,
      z
        .any()
        .meta({
          description:
            'A list of the controls that make up the framework. Each control in the list has a name, input parameters, and scope.',
        }),
    )
    .exactOptional(),
  CreationTime: z
    .intersection(
      TimestampSchema,
      z
        .any()
        .meta({
          description:
            'The date and time that a framework is created, in ISO 8601 representation. The value of <code>CreationTime</code> is accurate to milliseconds. For example, 2020-07-10T15:00:00.000-08:00 represents the 10th of July 2020 at 3:00 PM 8 hours behind UTC.',
        }),
    )
    .exactOptional(),
  DeploymentStatus: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            '<p>The deployment status of a framework. The statuses are:</p> <p> <code>CREATE_IN_PROGRESS | UPDATE_IN_PROGRESS | DELETE_IN_PROGRESS | COMPLETED | FAILED</code> </p>',
        }),
    )
    .exactOptional(),
  FrameworkStatus: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            '<p>A framework consists of one or more controls. Each control governs a resource, such as backup plans, backup selections, backup vaults, or recovery points. You can also turn Config recording on or off for each resource. The statuses are:</p> <ul> <li> <p> <code>ACTIVE</code> when recording is turned on for all resources governed by the framework.</p> </li> <li> <p> <code>PARTIALLY_ACTIVE</code> when recording is turned off for at least one resource governed by the framework.</p> </li> <li> <p> <code>INACTIVE</code> when recording is turned off for all resources governed by the framework.</p> </li> <li> <p> <code>UNAVAILABLE</code> when Backup is unable to validate recording status at this time.</p> </li> </ul>',
        }),
    )
    .exactOptional(),
  IdempotencyToken: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'A customer-chosen string that you can use to distinguish between otherwise identical calls to <code>DescribeFrameworkOutput</code>. Retrying a successful request with the same idempotency token results in a success message with no action taken.',
        }),
    )
    .exactOptional(),
})

export type DescribeFrameworkOutput = z.infer<typeof DescribeFrameworkOutputSchema>

export const GlobalSettingsValueSchema = z.string()

export type GlobalSettingsValue = z.infer<typeof GlobalSettingsValueSchema>

export const GlobalSettingsSchema = z.record(z.string(), GlobalSettingsValueSchema)

export type GlobalSettings = z.infer<typeof GlobalSettingsSchema>

export const DescribeGlobalSettingsOutputSchema = z.object({
  GlobalSettings: z
    .intersection(
      GlobalSettingsSchema,
      z
        .any()
        .meta({ description: 'The status of the flag <code>isCrossAccountBackupEnabled</code>.' }),
    )
    .exactOptional(),
  LastUpdateTime: z
    .intersection(
      TimestampSchema,
      z
        .any()
        .meta({
          description:
            'The date and time that the flag <code>isCrossAccountBackupEnabled</code> was last updated. This update is in Unix format and Coordinated Universal Time (UTC). The value of <code>LastUpdateTime</code> is accurate to milliseconds. For example, the value 1516925490.087 represents Friday, January 26, 2018 12:11:30.087 AM.',
        }),
    )
    .exactOptional(),
})

export type DescribeGlobalSettingsOutput = z.infer<typeof DescribeGlobalSettingsOutputSchema>

export const DescribeProtectedResourceOutputSchema = z.object({
  ResourceArn: z
    .intersection(
      ARNSchema,
      z
        .any()
        .meta({
          description:
            'An ARN that uniquely identifies a resource. The format of the ARN depends on the resource type.',
        }),
    )
    .exactOptional(),
  ResourceType: z
    .intersection(
      ResourceTypeSchema,
      z
        .any()
        .meta({
          description:
            'The type of Amazon Web Services resource saved as a recovery point; for example, an Amazon EBS volume or an Amazon RDS database.',
        }),
    )
    .exactOptional(),
  LastBackupTime: z
    .intersection(
      TimestampSchema,
      z
        .any()
        .meta({
          description:
            'The date and time that a resource was last backed up, in Unix format and Coordinated Universal Time (UTC). The value of <code>LastBackupTime</code> is accurate to milliseconds. For example, the value 1516925490.087 represents Friday, January 26, 2018 12:11:30.087 AM.',
        }),
    )
    .exactOptional(),
  ResourceName: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'This is the non-unique name of the resource that belongs to the specified backup.',
        }),
    )
    .exactOptional(),
})

export type DescribeProtectedResourceOutput = z.infer<typeof DescribeProtectedResourceOutputSchema>

export const RecoveryPointStatusSchema = z.enum(['COMPLETED', 'PARTIAL', 'DELETING', 'EXPIRED'])

export type RecoveryPointStatus = z.infer<typeof RecoveryPointStatusSchema>

export const CalculatedLifecycleSchema = z
  .object({
    MoveToColdStorageAt: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description:
              'A timestamp that specifies when to transition a recovery point to cold storage.',
          }),
      )
      .exactOptional(),
    DeleteAt: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({ description: 'A timestamp that specifies when to delete a recovery point.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>Contains <code>DeleteAt</code> and <code>MoveToColdStorageAt</code> timestamps, which are used to specify a lifecycle for a recovery point.</p> <p>The lifecycle defines when a protected resource is transitioned to cold storage and when it expires. Backup transitions and expires backups automatically according to the lifecycle that you define.</p> <p>Backups transitioned to cold storage must be stored in cold storage for a minimum of 90 days. Therefore, the “retention” setting must be 90 days greater than the “transition to cold after days” setting. The “transition to cold after days” setting cannot be changed after a backup has been transitioned to cold.</p> <p>Resource types that are able to be transitioned to cold storage are listed in the "Lifecycle to cold storage" section of the <a href="https://docs.aws.amazon.com/aws-backup/latest/devguide/whatisbackup.html#features-by-resource"> Feature availability by resource</a> table. Backup ignores this expression for other resource types.</p>',
  })

export type CalculatedLifecycle = z.infer<typeof CalculatedLifecycleSchema>

export const StorageClassSchema = z.enum(['WARM', 'COLD', 'DELETED'])

export type StorageClass = z.infer<typeof StorageClassSchema>

export const DescribeRecoveryPointOutputSchema = z.object({
  RecoveryPointArn: z
    .intersection(
      ARNSchema,
      z
        .any()
        .meta({
          description:
            'An ARN that uniquely identifies a recovery point; for example, <code>arn:aws:backup:us-east-1:123456789012:recovery-point:1EB3B5E7-9EB0-435A-A80B-108B488B0D45</code>.',
        }),
    )
    .exactOptional(),
  BackupVaultName: z
    .intersection(
      BackupVaultNameSchema,
      z
        .any()
        .meta({
          description:
            'The name of a logical container where backups are stored. Backup vaults are identified by names that are unique to the account used to create them and the Region where they are created. They consist of lowercase letters, numbers, and hyphens.',
        }),
    )
    .exactOptional(),
  BackupVaultArn: z
    .intersection(
      ARNSchema,
      z
        .any()
        .meta({
          description:
            'An ARN that uniquely identifies a backup vault; for example, <code>arn:aws:backup:us-east-1:123456789012:vault:aBackupVault</code>.',
        }),
    )
    .exactOptional(),
  SourceBackupVaultArn: z
    .intersection(
      ARNSchema,
      z
        .any()
        .meta({
          description:
            'An Amazon Resource Name (ARN) that uniquely identifies the source vault where the resource was originally backed up in; for example, <code>arn:aws:backup:us-east-1:123456789012:vault:BackupVault</code>. If the recovery is restored to the same Amazon Web Services account or Region, this value will be <code>null</code>.',
        }),
    )
    .exactOptional(),
  ResourceArn: z
    .intersection(
      ARNSchema,
      z
        .any()
        .meta({
          description:
            'An ARN that uniquely identifies a saved resource. The format of the ARN depends on the resource type.',
        }),
    )
    .exactOptional(),
  ResourceType: z
    .intersection(
      ResourceTypeSchema,
      z
        .any()
        .meta({
          description:
            'The type of Amazon Web Services resource to save as a recovery point; for example, an Amazon Elastic Block Store (Amazon EBS) volume or an Amazon Relational Database Service (Amazon RDS) database.',
        }),
    )
    .exactOptional(),
  CreatedBy: z
    .intersection(
      RecoveryPointCreatorSchema,
      z
        .any()
        .meta({
          description:
            'Contains identifying information about the creation of a recovery point, including the <code>BackupPlanArn</code>, <code>BackupPlanId</code>, <code>BackupPlanVersion</code>, and <code>BackupRuleId</code> of the backup plan used to create it.',
        }),
    )
    .exactOptional(),
  IamRoleArn: z
    .intersection(
      IAMRoleArnSchema,
      z
        .any()
        .meta({
          description:
            'Specifies the IAM role ARN used to create the target recovery point; for example, <code>arn:aws:iam::123456789012:role/S3Access</code>.',
        }),
    )
    .exactOptional(),
  Status: z
    .intersection(
      RecoveryPointStatusSchema,
      z
        .any()
        .meta({
          description:
            '<p>A status code specifying the state of the recovery point.</p> <p> <code>PARTIAL</code> status indicates Backup could not create the recovery point before the backup window closed. To increase your backup plan window using the API, see <a href="https://docs.aws.amazon.com/aws-backup/latest/devguide/API_UpdateBackupPlan.html">UpdateBackupPlan</a>. You can also increase your backup plan window using the Console by choosing and editing your backup plan.</p> <p> <code>EXPIRED</code> status indicates that the recovery point has exceeded its retention period, but Backup lacks permission or is otherwise unable to delete it. To manually delete these recovery points, see <a href="https://docs.aws.amazon.com/aws-backup/latest/devguide/gs-cleanup-resources.html#cleanup-backups"> Step 3: Delete the recovery points</a> in the <i>Clean up resources</i> section of <i>Getting started</i>.</p> <p> <code>STOPPED</code> status occurs on a continuous backup where a user has taken some action that causes the continuous backup to be disabled. This can be caused by the removal of permissions, turning off versioning, turning off events being sent to EventBridge, or disabling the EventBridge rules that are put in place by Backup.</p> <p>To resolve <code>STOPPED</code> status, ensure that all requested permissions are in place and that versioning is enabled on the S3 bucket. Once these conditions are met, the next instance of a backup rule running will result in a new continuous recovery point being created. The recovery points with STOPPED status do not need to be deleted.</p>',
        }),
    )
    .exactOptional(),
  StatusMessage: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'A status message explaining the reason for the recovery point deletion failure.',
        }),
    )
    .exactOptional(),
  CreationDate: z
    .intersection(
      TimestampSchema,
      z
        .any()
        .meta({
          description:
            'The date and time that a recovery point is created, in Unix format and Coordinated Universal Time (UTC). The value of <code>CreationDate</code> is accurate to milliseconds. For example, the value 1516925490.087 represents Friday, January 26, 2018 12:11:30.087 AM.',
        }),
    )
    .exactOptional(),
  CompletionDate: z
    .intersection(
      TimestampSchema,
      z
        .any()
        .meta({
          description:
            'The date and time that a job to create a recovery point is completed, in Unix format and Coordinated Universal Time (UTC). The value of <code>CompletionDate</code> is accurate to milliseconds. For example, the value 1516925490.087 represents Friday, January 26, 2018 12:11:30.087 AM.',
        }),
    )
    .exactOptional(),
  BackupSizeInBytes: z
    .intersection(LongSchema, z.any().meta({ description: 'The size, in bytes, of a backup.' }))
    .exactOptional(),
  CalculatedLifecycle: z
    .intersection(
      CalculatedLifecycleSchema,
      z
        .any()
        .meta({
          description:
            'A <code>CalculatedLifecycle</code> object containing <code>DeleteAt</code> and <code>MoveToColdStorageAt</code> timestamps.',
        }),
    )
    .exactOptional(),
  Lifecycle: z
    .intersection(
      LifecycleSchema,
      z
        .any()
        .meta({
          description:
            '<p>The lifecycle defines when a protected resource is transitioned to cold storage and when it expires. Backup transitions and expires backups automatically according to the lifecycle that you define.</p> <p>Backups that are transitioned to cold storage must be stored in cold storage for a minimum of 90 days. Therefore, the “retention” setting must be 90 days greater than the “transition to cold after days” setting. The “transition to cold after days” setting cannot be changed after a backup has been transitioned to cold. </p> <p>Resource types that are able to be transitioned to cold storage are listed in the "Lifecycle to cold storage" section of the <a href="https://docs.aws.amazon.com/aws-backup/latest/devguide/whatisbackup.html#features-by-resource"> Feature availability by resource</a> table. Backup ignores this expression for other resource types.</p>',
        }),
    )
    .exactOptional(),
  EncryptionKeyArn: z
    .intersection(
      ARNSchema,
      z
        .any()
        .meta({
          description:
            'The server-side encryption key used to protect your backups; for example, <code>arn:aws:kms:us-west-2:111122223333:key/1234abcd-12ab-34cd-56ef-1234567890ab</code>.',
        }),
    )
    .exactOptional(),
  IsEncrypted: z
    .intersection(
      BooleanSchema,
      z
        .any()
        .meta({
          description:
            'A Boolean value that is returned as <code>TRUE</code> if the specified recovery point is encrypted, or <code>FALSE</code> if the recovery point is not encrypted.',
        }),
    )
    .exactOptional(),
  StorageClass: z
    .intersection(
      StorageClassSchema,
      z
        .any()
        .meta({
          description:
            'Specifies the storage class of the recovery point. Valid values are <code>WARM</code> or <code>COLD</code>.',
        }),
    )
    .exactOptional(),
  LastRestoreTime: z
    .intersection(
      TimestampSchema,
      z
        .any()
        .meta({
          description:
            'The date and time that a recovery point was last restored, in Unix format and Coordinated Universal Time (UTC). The value of <code>LastRestoreTime</code> is accurate to milliseconds. For example, the value 1516925490.087 represents Friday, January 26, 2018 12:11:30.087 AM.',
        }),
    )
    .exactOptional(),
  ParentRecoveryPointArn: z
    .intersection(
      ARNSchema,
      z
        .any()
        .meta({
          description:
            'This is an ARN that uniquely identifies a parent (composite) recovery point; for example, <code>arn:aws:backup:us-east-1:123456789012:recovery-point:1EB3B5E7-9EB0-435A-A80B-108B488B0D45</code>.',
        }),
    )
    .exactOptional(),
  CompositeMemberIdentifier: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'This is the identifier of a resource within a composite group, such as nested (child) recovery point belonging to a composite (parent) stack. The ID is transferred from the <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/resources-section-structure.html#resources-section-structure-syntax"> logical ID</a> within a stack.',
        }),
    )
    .exactOptional(),
  IsParent: z
    .intersection(
      BooleanSchema,
      z
        .any()
        .meta({
          description:
            'This returns the boolean value that a recovery point is a parent (composite) job.',
        }),
    )
    .exactOptional(),
  ResourceName: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'This is the non-unique name of the resource that belongs to the specified backup.',
        }),
    )
    .exactOptional(),
})

export type DescribeRecoveryPointOutput = z.infer<typeof DescribeRecoveryPointOutputSchema>

export const IsEnabledSchema = z.boolean()

export type IsEnabled = z.infer<typeof IsEnabledSchema>

export const ResourceTypeOptInPreferenceSchema = z.record(z.string(), IsEnabledSchema)

export type ResourceTypeOptInPreference = z.infer<typeof ResourceTypeOptInPreferenceSchema>

export const ResourceTypeManagementPreferenceSchema = z.record(z.string(), IsEnabledSchema)

export type ResourceTypeManagementPreference = z.infer<
  typeof ResourceTypeManagementPreferenceSchema
>

export const DescribeRegionSettingsOutputSchema = z.object({
  ResourceTypeOptInPreference: z
    .intersection(
      ResourceTypeOptInPreferenceSchema,
      z
        .any()
        .meta({
          description:
            'Returns a list of all services along with the opt-in preferences in the Region.',
        }),
    )
    .exactOptional(),
  ResourceTypeManagementPreference: z
    .intersection(
      ResourceTypeManagementPreferenceSchema,
      z
        .any()
        .meta({
          description:
            '<p>Returns whether Backup fully manages the backups for a resource type.</p> <p>For the benefits of full Backup management, see <a href="https://docs.aws.amazon.com/aws-backup/latest/devguide/whatisbackup.html#full-management"> Full Backup management</a>.</p> <p>For a list of resource types and whether each supports full Backup management, see the <a href="https://docs.aws.amazon.com/aws-backup/latest/devguide/whatisbackup.html#features-by-resource"> Feature availability by resource</a> table.</p> <p>If <code>"DynamoDB":false</code>, you can enable full Backup management for DynamoDB backup by enabling <a href="https://docs.aws.amazon.com/aws-backup/latest/devguide/advanced-ddb-backup.html#advanced-ddb-backup-enable-cli"> Backup\'s advanced DynamoDB backup features</a>.</p>',
        }),
    )
    .exactOptional(),
})

export type DescribeRegionSettingsOutput = z.infer<typeof DescribeRegionSettingsOutputSchema>

export const ReportJobIdSchema = z.string()

export type ReportJobId = z.infer<typeof ReportJobIdSchema>

export const ReportDestinationSchema = z
  .object({
    S3BucketName: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description: 'The unique name of the Amazon S3 bucket that receives your reports.',
          }),
      )
      .exactOptional(),
    S3Keys: z
      .intersection(
        StringListSchema,
        z
          .any()
          .meta({
            description: 'The object key that uniquely identifies your reports in your S3 bucket.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Contains information from your report job about your report destination.' })

export type ReportDestination = z.infer<typeof ReportDestinationSchema>

export const ReportJobSchema = z
  .object({
    ReportJobId: z
      .intersection(
        ReportJobIdSchema,
        z
          .any()
          .meta({
            description:
              'The identifier for a report job. A unique, randomly generated, Unicode, UTF-8 encoded string that is at most 1,024 bytes long. Report job IDs cannot be edited.',
          }),
      )
      .exactOptional(),
    ReportPlanArn: z
      .intersection(
        ARNSchema,
        z
          .any()
          .meta({
            description:
              'An Amazon Resource Name (ARN) that uniquely identifies a resource. The format of the ARN depends on the resource type.',
          }),
      )
      .exactOptional(),
    ReportTemplate: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '<p>Identifies the report template for the report. Reports are built using a report template. The report templates are: </p> <p> <code>RESOURCE_COMPLIANCE_REPORT | CONTROL_COMPLIANCE_REPORT | BACKUP_JOB_REPORT | COPY_JOB_REPORT | RESTORE_JOB_REPORT</code> </p>',
          }),
      )
      .exactOptional(),
    CreationTime: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description:
              'The date and time that a report job is created, in Unix format and Coordinated Universal Time (UTC). The value of <code>CreationTime</code> is accurate to milliseconds. For example, the value 1516925490.087 represents Friday, January 26, 2018 12:11:30.087 AM.',
          }),
      )
      .exactOptional(),
    CompletionTime: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description:
              'The date and time that a report job is completed, in Unix format and Coordinated Universal Time (UTC). The value of <code>CompletionTime</code> is accurate to milliseconds. For example, the value 1516925490.087 represents Friday, January 26, 2018 12:11:30.087 AM.',
          }),
      )
      .exactOptional(),
    Status: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '<p>The status of a report job. The statuses are:</p> <p> <code>CREATED | RUNNING | COMPLETED | FAILED</code> </p> <p> <code>COMPLETED</code> means that the report is available for your review at your designated destination. If the status is <code>FAILED</code>, review the <code>StatusMessage</code> for the reason.</p>',
          }),
      )
      .exactOptional(),
    StatusMessage: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'A message explaining the status of the report job.' }),
      )
      .exactOptional(),
    ReportDestination: z
      .intersection(
        ReportDestinationSchema,
        z
          .any()
          .meta({
            description:
              'The S3 bucket name and S3 keys for the destination where the report job publishes the report.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Contains detailed information about a report job. A report job compiles a report based on a report plan and publishes it to Amazon S3.',
  })

export type ReportJob = z.infer<typeof ReportJobSchema>

export const DescribeReportJobOutputSchema = z.object({
  ReportJob: z
    .intersection(
      ReportJobSchema,
      z
        .any()
        .meta({
          description:
            'A list of information about a report job, including its completion and creation times, report destination, unique report job ID, Amazon Resource Name (ARN), report template, status, and status message.',
        }),
    )
    .exactOptional(),
})

export type DescribeReportJobOutput = z.infer<typeof DescribeReportJobOutputSchema>

export const ReportPlanDescriptionSchema = z
  .string()
  .regex(/.*\S.*/)
  .min(0)
  .max(1024)

export type ReportPlanDescription = z.infer<typeof ReportPlanDescriptionSchema>

export const ReportSettingSchema = z
  .object({
    ReportTemplate: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            '<p>Identifies the report template for the report. Reports are built using a report template. The report templates are:</p> <p> <code>RESOURCE_COMPLIANCE_REPORT | CONTROL_COMPLIANCE_REPORT | BACKUP_JOB_REPORT | COPY_JOB_REPORT | RESTORE_JOB_REPORT</code> </p>',
        }),
    ),
    FrameworkArns: z
      .intersection(
        StringListSchema,
        z
          .any()
          .meta({
            description: 'The Amazon Resource Names (ARNs) of the frameworks a report covers.',
          }),
      )
      .exactOptional(),
    NumberOfFrameworks: z
      .intersection(
        IntegerSchema,
        z.any().meta({ description: 'The number of frameworks a report covers.' }),
      )
      .exactOptional(),
    Accounts: z
      .intersection(
        StringListSchema,
        z.any().meta({ description: 'These are the accounts to be included in the report.' }),
      )
      .exactOptional(),
    OrganizationUnits: z
      .intersection(
        StringListSchema,
        z
          .any()
          .meta({
            description: 'These are the Organizational Units to be included in the report.',
          }),
      )
      .exactOptional(),
    Regions: z
      .intersection(
        StringListSchema,
        z.any().meta({ description: 'These are the Regions to be included in the report.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Contains detailed information about a report setting.' })

export type ReportSetting = z.infer<typeof ReportSettingSchema>

export const ReportDeliveryChannelSchema = z
  .object({
    S3BucketName: z.intersection(
      StringSchema,
      z.any().meta({ description: 'The unique name of the S3 bucket that receives your reports.' }),
    ),
    S3KeyPrefix: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The prefix for where Backup Audit Manager delivers your reports to Amazon S3. The prefix is this part of the following path: s3://your-bucket-name/<code>prefix</code>/Backup/us-west-2/year/month/day/report-name. If not specified, there is no prefix.',
          }),
      )
      .exactOptional(),
    Formats: z
      .intersection(
        FormatListSchema,
        z
          .any()
          .meta({
            description:
              'A list of the format of your reports: <code>CSV</code>, <code>JSON</code>, or both. If not specified, the default format is <code>CSV</code>.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Contains information from your report plan about where to deliver your reports, specifically your Amazon S3 bucket name, S3 key prefix, and the formats of your reports.',
  })

export type ReportDeliveryChannel = z.infer<typeof ReportDeliveryChannelSchema>

export const ReportPlanSchema = z
  .object({
    ReportPlanArn: z
      .intersection(
        ARNSchema,
        z
          .any()
          .meta({
            description:
              'An Amazon Resource Name (ARN) that uniquely identifies a resource. The format of the ARN depends on the resource type.',
          }),
      )
      .exactOptional(),
    ReportPlanName: z
      .intersection(
        ReportPlanNameSchema,
        z
          .any()
          .meta({
            description:
              'The unique name of the report plan. This name is between 1 and 256 characters starting with a letter, and consisting of letters (a-z, A-Z), numbers (0-9), and underscores (_).',
          }),
      )
      .exactOptional(),
    ReportPlanDescription: z
      .intersection(
        ReportPlanDescriptionSchema,
        z
          .any()
          .meta({
            description:
              'An optional description of the report plan with a maximum 1,024 characters.',
          }),
      )
      .exactOptional(),
    ReportSetting: z
      .intersection(
        ReportSettingSchema,
        z
          .any()
          .meta({
            description:
              '<p>Identifies the report template for the report. Reports are built using a report template. The report templates are:</p> <p> <code>RESOURCE_COMPLIANCE_REPORT | CONTROL_COMPLIANCE_REPORT | BACKUP_JOB_REPORT | COPY_JOB_REPORT | RESTORE_JOB_REPORT</code> </p> <p>If the report template is <code>RESOURCE_COMPLIANCE_REPORT</code> or <code>CONTROL_COMPLIANCE_REPORT</code>, this API resource also describes the report coverage by Amazon Web Services Regions and frameworks.</p>',
          }),
      )
      .exactOptional(),
    ReportDeliveryChannel: z
      .intersection(
        ReportDeliveryChannelSchema,
        z
          .any()
          .meta({
            description:
              'Contains information about where and how to deliver your reports, specifically your Amazon S3 bucket name, S3 key prefix, and the formats of your reports.',
          }),
      )
      .exactOptional(),
    DeploymentStatus: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '<p>The deployment status of a report plan. The statuses are:</p> <p> <code>CREATE_IN_PROGRESS | UPDATE_IN_PROGRESS | DELETE_IN_PROGRESS | COMPLETED</code> </p>',
          }),
      )
      .exactOptional(),
    CreationTime: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description:
              'The date and time that a report plan is created, in Unix format and Coordinated Universal Time (UTC). The value of <code>CreationTime</code> is accurate to milliseconds. For example, the value 1516925490.087 represents Friday, January 26, 2018 12:11:30.087 AM.',
          }),
      )
      .exactOptional(),
    LastAttemptedExecutionTime: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description:
              'The date and time that a report job associated with this report plan last attempted to run, in Unix format and Coordinated Universal Time (UTC). The value of <code>LastAttemptedExecutionTime</code> is accurate to milliseconds. For example, the value 1516925490.087 represents Friday, January 26, 2018 12:11:30.087 AM.',
          }),
      )
      .exactOptional(),
    LastSuccessfulExecutionTime: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description:
              'The date and time that a report job associated with this report plan last successfully ran, in Unix format and Coordinated Universal Time (UTC). The value of <code>LastSuccessfulExecutionTime</code> is accurate to milliseconds. For example, the value 1516925490.087 represents Friday, January 26, 2018 12:11:30.087 AM.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Contains detailed information about a report plan.' })

export type ReportPlan = z.infer<typeof ReportPlanSchema>

export const DescribeReportPlanOutputSchema = z.object({
  ReportPlan: z
    .intersection(
      ReportPlanSchema,
      z
        .any()
        .meta({
          description:
            "Returns details about the report plan that is specified by its name. These details include the report plan's Amazon Resource Name (ARN), description, settings, delivery channel, deployment status, creation time, and last attempted and successful run times.",
        }),
    )
    .exactOptional(),
})

export type DescribeReportPlanOutput = z.infer<typeof DescribeReportPlanOutputSchema>

export const RestoreJobStatusSchema = z.enum([
  'PENDING',
  'RUNNING',
  'COMPLETED',
  'ABORTED',
  'FAILED',
])

export type RestoreJobStatus = z.infer<typeof RestoreJobStatusSchema>

export const DescribeRestoreJobOutputSchema = z.object({
  AccountId: z
    .intersection(
      AccountIdSchema,
      z.any().meta({ description: 'Returns the account ID that owns the restore job.' }),
    )
    .exactOptional(),
  RestoreJobId: z
    .intersection(
      StringSchema,
      z.any().meta({ description: 'Uniquely identifies the job that restores a recovery point.' }),
    )
    .exactOptional(),
  RecoveryPointArn: z
    .intersection(
      ARNSchema,
      z
        .any()
        .meta({
          description:
            'An ARN that uniquely identifies a recovery point; for example, <code>arn:aws:backup:us-east-1:123456789012:recovery-point:1EB3B5E7-9EB0-435A-A80B-108B488B0D45</code>.',
        }),
    )
    .exactOptional(),
  CreationDate: z
    .intersection(
      TimestampSchema,
      z
        .any()
        .meta({
          description:
            'The date and time that a restore job is created, in Unix format and Coordinated Universal Time (UTC). The value of <code>CreationDate</code> is accurate to milliseconds. For example, the value 1516925490.087 represents Friday, January 26, 2018 12:11:30.087 AM.',
        }),
    )
    .exactOptional(),
  CompletionDate: z
    .intersection(
      TimestampSchema,
      z
        .any()
        .meta({
          description:
            'The date and time that a job to restore a recovery point is completed, in Unix format and Coordinated Universal Time (UTC). The value of <code>CompletionDate</code> is accurate to milliseconds. For example, the value 1516925490.087 represents Friday, January 26, 2018 12:11:30.087 AM.',
        }),
    )
    .exactOptional(),
  Status: z
    .intersection(
      RestoreJobStatusSchema,
      z
        .any()
        .meta({
          description:
            'Status code specifying the state of the job that is initiated by Backup to restore a recovery point.',
        }),
    )
    .exactOptional(),
  StatusMessage: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description: 'A message showing the status of a job to restore a recovery point.',
        }),
    )
    .exactOptional(),
  PercentDone: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'Contains an estimated percentage that is complete of a job at the time the job status was queried.',
        }),
    )
    .exactOptional(),
  BackupSizeInBytes: z
    .intersection(
      LongSchema,
      z.any().meta({ description: 'The size, in bytes, of the restored resource.' }),
    )
    .exactOptional(),
  IamRoleArn: z
    .intersection(
      IAMRoleArnSchema,
      z
        .any()
        .meta({
          description:
            'Specifies the IAM role ARN used to create the target recovery point; for example, <code>arn:aws:iam::123456789012:role/S3Access</code>.',
        }),
    )
    .exactOptional(),
  ExpectedCompletionTimeMinutes: z
    .intersection(
      LongSchema,
      z
        .any()
        .meta({
          description:
            'The amount of time in minutes that a job restoring a recovery point is expected to take.',
        }),
    )
    .exactOptional(),
  CreatedResourceArn: z
    .intersection(
      ARNSchema,
      z
        .any()
        .meta({
          description:
            'An Amazon Resource Name (ARN) that uniquely identifies a resource whose recovery point is being restored. The format of the ARN depends on the resource type of the backed-up resource.',
        }),
    )
    .exactOptional(),
  ResourceType: z
    .intersection(
      ResourceTypeSchema,
      z
        .any()
        .meta({
          description: 'Returns metadata associated with a restore job listed by resource type.',
        }),
    )
    .exactOptional(),
})

export type DescribeRestoreJobOutput = z.infer<typeof DescribeRestoreJobOutputSchema>

export const ExportBackupPlanTemplateOutputSchema = z.object({
  BackupPlanTemplateJson: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            '<p>The body of a backup plan template in JSON format.</p> <note> <p>This is a signed JSON document that cannot be modified before being passed to <code>GetBackupPlanFromJSON.</code> </p> </note>',
        }),
    )
    .exactOptional(),
})

export type ExportBackupPlanTemplateOutput = z.infer<typeof ExportBackupPlanTemplateOutputSchema>

export const BackupRuleSchema = z
  .object({
    RuleName: z.intersection(
      BackupRuleNameSchema,
      z
        .any()
        .meta({
          description:
            "A display name for a backup rule. Must contain 1 to 50 alphanumeric or '-_.' characters.",
        }),
    ),
    TargetBackupVaultName: z.intersection(
      BackupVaultNameSchema,
      z
        .any()
        .meta({
          description:
            'The name of a logical container where backups are stored. Backup vaults are identified by names that are unique to the account used to create them and the Amazon Web Services Region where they are created. They consist of lowercase letters, numbers, and hyphens.',
        }),
    ),
    ScheduleExpression: z
      .intersection(
        CronExpressionSchema,
        z
          .any()
          .meta({
            description:
              'A cron expression in UTC specifying when Backup initiates a backup job. For more information about Amazon Web Services cron expressions, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/events/ScheduledEvents.html">Schedule Expressions for Rules</a> in the <i>Amazon CloudWatch Events User Guide.</i>. Two examples of Amazon Web Services cron expressions are <code> 15 * ? * * *</code> (take a backup every hour at 15 minutes past the hour) and <code>0 12 * * ? *</code> (take a backup every day at 12 noon UTC). For a table of examples, click the preceding link and scroll down the page.',
          }),
      )
      .exactOptional(),
    StartWindowMinutes: z
      .intersection(
        WindowMinutesSchema,
        z
          .any()
          .meta({
            description:
              "A value in minutes after a backup is scheduled before a job will be canceled if it doesn't start successfully. This value is optional. If this value is included, it must be at least 60 minutes to avoid errors.",
          }),
      )
      .exactOptional(),
    CompletionWindowMinutes: z
      .intersection(
        WindowMinutesSchema,
        z
          .any()
          .meta({
            description:
              'A value in minutes after a backup job is successfully started before it must be completed or it will be canceled by Backup. This value is optional.',
          }),
      )
      .exactOptional(),
    Lifecycle: z
      .intersection(
        LifecycleSchema,
        z
          .any()
          .meta({
            description:
              '<p>The lifecycle defines when a protected resource is transitioned to cold storage and when it expires. Backup transitions and expires backups automatically according to the lifecycle that you define. </p> <p>Backups transitioned to cold storage must be stored in cold storage for a minimum of 90 days. Therefore, the “retention” setting must be 90 days greater than the “transition to cold after days” setting. The “transition to cold after days” setting cannot be changed after a backup has been transitioned to cold. </p> <p>Resource types that are able to be transitioned to cold storage are listed in the "Lifecycle to cold storage" section of the <a href="https://docs.aws.amazon.com/aws-backup/latest/devguide/whatisbackup.html#features-by-resource"> Feature availability by resource</a> table. Backup ignores this expression for other resource types.</p>',
          }),
      )
      .exactOptional(),
    RecoveryPointTags: z
      .intersection(
        TagsSchema,
        z
          .any()
          .meta({
            description:
              'An array of key-value pair strings that are assigned to resources that are associated with this rule when restored from backup.',
          }),
      )
      .exactOptional(),
    RuleId: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'Uniquely identifies a rule that is used to schedule the backup of a selection of resources.',
          }),
      )
      .exactOptional(),
    CopyActions: z
      .intersection(
        CopyActionsSchema,
        z
          .any()
          .meta({
            description:
              'An array of <code>CopyAction</code> objects, which contains the details of the copy operation.',
          }),
      )
      .exactOptional(),
    EnableContinuousBackup: z
      .intersection(
        Boolean2Schema,
        z
          .any()
          .meta({
            description:
              'Specifies whether Backup creates continuous backups. True causes Backup to create continuous backups capable of point-in-time restore (PITR). False (or not specified) causes Backup to create snapshot backups.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Specifies a scheduled task used to back up a selection of resources.' })

export type BackupRule = z.infer<typeof BackupRuleSchema>

export const BackupRulesSchema = z.array(BackupRuleSchema)

export type BackupRules = z.infer<typeof BackupRulesSchema>

export const BackupPlanSchema = z
  .object({
    BackupPlanName: z.intersection(
      BackupPlanNameSchema,
      z
        .any()
        .meta({
          description:
            "The display name of a backup plan. Must contain 1 to 50 alphanumeric or '-_.' characters.",
        }),
    ),
    Rules: z.intersection(
      BackupRulesSchema,
      z
        .any()
        .meta({
          description:
            'An array of <code>BackupRule</code> objects, each of which specifies a scheduled task that is used to back up a selection of resources. ',
        }),
    ),
    AdvancedBackupSettings: z
      .intersection(
        AdvancedBackupSettingsSchema,
        z
          .any()
          .meta({
            description: 'Contains a list of <code>BackupOptions</code> for each resource type.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Contains an optional backup plan display name and an array of <code>BackupRule</code> objects, each of which specifies a backup rule. Each rule in a backup plan is a separate scheduled task and can back up a different selection of Amazon Web Services resources.',
  })

export type BackupPlan = z.infer<typeof BackupPlanSchema>

export const GetBackupPlanOutputSchema = z.object({
  BackupPlan: z
    .intersection(
      BackupPlanSchema,
      z
        .any()
        .meta({
          description:
            'Specifies the body of a backup plan. Includes a <code>BackupPlanName</code> and one or more sets of <code>Rules</code>.',
        }),
    )
    .exactOptional(),
  BackupPlanId: z
    .intersection(StringSchema, z.any().meta({ description: 'Uniquely identifies a backup plan.' }))
    .exactOptional(),
  BackupPlanArn: z
    .intersection(
      ARNSchema,
      z
        .any()
        .meta({
          description:
            'An Amazon Resource Name (ARN) that uniquely identifies a backup plan; for example, <code>arn:aws:backup:us-east-1:123456789012:plan:8F81F553-3A74-4A3F-B93D-B3360DC80C50</code>.',
        }),
    )
    .exactOptional(),
  VersionId: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'Unique, randomly generated, Unicode, UTF-8 encoded strings that are at most 1,024 bytes long. Version IDs cannot be edited.',
        }),
    )
    .exactOptional(),
  CreatorRequestId: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'A unique string that identifies the request and allows failed requests to be retried without the risk of running the operation twice.',
        }),
    )
    .exactOptional(),
  CreationDate: z
    .intersection(
      TimestampSchema,
      z
        .any()
        .meta({
          description:
            'The date and time that a backup plan is created, in Unix format and Coordinated Universal Time (UTC). The value of <code>CreationDate</code> is accurate to milliseconds. For example, the value 1516925490.087 represents Friday, January 26, 2018 12:11:30.087 AM.',
        }),
    )
    .exactOptional(),
  DeletionDate: z
    .intersection(
      TimestampSchema,
      z
        .any()
        .meta({
          description:
            'The date and time that a backup plan is deleted, in Unix format and Coordinated Universal Time (UTC). The value of <code>DeletionDate</code> is accurate to milliseconds. For example, the value 1516925490.087 represents Friday, January 26, 2018 12:11:30.087 AM.',
        }),
    )
    .exactOptional(),
  LastExecutionDate: z
    .intersection(
      TimestampSchema,
      z
        .any()
        .meta({
          description:
            'The last time a job to back up resources was run with this backup plan. A date and time, in Unix format and Coordinated Universal Time (UTC). The value of <code>LastExecutionDate</code> is accurate to milliseconds. For example, the value 1516925490.087 represents Friday, January 26, 2018 12:11:30.087 AM.',
        }),
    )
    .exactOptional(),
  AdvancedBackupSettings: z
    .intersection(
      AdvancedBackupSettingsSchema,
      z
        .any()
        .meta({
          description:
            'Contains a list of <code>BackupOptions</code> for each resource type. The list is populated only if the advanced option is set for the backup plan.',
        }),
    )
    .exactOptional(),
})

export type GetBackupPlanOutput = z.infer<typeof GetBackupPlanOutputSchema>

export const GetBackupPlanFromJSONOutputSchema = z.object({
  BackupPlan: z
    .intersection(
      BackupPlanSchema,
      z
        .any()
        .meta({
          description:
            'Specifies the body of a backup plan. Includes a <code>BackupPlanName</code> and one or more sets of <code>Rules</code>.',
        }),
    )
    .exactOptional(),
})

export type GetBackupPlanFromJSONOutput = z.infer<typeof GetBackupPlanFromJSONOutputSchema>

export const GetBackupPlanFromTemplateOutputSchema = z.object({
  BackupPlanDocument: z
    .intersection(
      BackupPlanSchema,
      z
        .any()
        .meta({
          description:
            'Returns the body of a backup plan based on the target template, including the name, rules, and backup vault of the plan.',
        }),
    )
    .exactOptional(),
})

export type GetBackupPlanFromTemplateOutput = z.infer<typeof GetBackupPlanFromTemplateOutputSchema>

export const BackupSelectionSchema = z
  .object({
    SelectionName: z.intersection(
      BackupSelectionNameSchema,
      z
        .any()
        .meta({
          description:
            "The display name of a resource selection document. Must contain 1 to 50 alphanumeric or '-_.' characters.",
        }),
    ),
    IamRoleArn: z.intersection(
      IAMRoleArnSchema,
      z
        .any()
        .meta({
          description:
            'The ARN of the IAM role that Backup uses to authenticate when backing up the target resource; for example, <code>arn:aws:iam::123456789012:role/S3Access</code>.',
        }),
    ),
    Resources: z
      .intersection(
        ResourceArnsSchema,
        z
          .any()
          .meta({
            description:
              '<p>A list of Amazon Resource Names (ARNs) to assign to a backup plan. The maximum number of ARNs is 500 without wildcards, or 30 ARNs with wildcards.</p> <p>If you need to assign many resources to a backup plan, consider a different resource selection strategy, such as assigning all resources of a resource type or refining your resource selection using tags.</p>',
          }),
      )
      .exactOptional(),
    ListOfTags: z
      .intersection(
        ListOfTagsSchema,
        z
          .any()
          .meta({
            description:
              '<p>A list of conditions that you define to assign resources to your backup plans using tags. For example, <code>"StringEquals": { "ConditionKey": "aws:ResourceTag/CreatedByCryo", "ConditionValue": "true" },</code>. Condition operators are case sensitive.</p> <p> <code>ListOfTags</code> differs from <code>Conditions</code> as follows:</p> <ul> <li> <p>When you specify more than one condition, you assign all resources that match AT LEAST ONE condition (using OR logic).</p> </li> <li> <p> <code>ListOfTags</code> only supports <code>StringEquals</code>. <code>Conditions</code> supports <code>StringEquals</code>, <code>StringLike</code>, <code>StringNotEquals</code>, and <code>StringNotLike</code>. </p> </li> </ul>',
          }),
      )
      .exactOptional(),
    NotResources: z
      .intersection(
        ResourceArnsSchema,
        z
          .any()
          .meta({
            description:
              '<p>A list of Amazon Resource Names (ARNs) to exclude from a backup plan. The maximum number of ARNs is 500 without wildcards, or 30 ARNs with wildcards.</p> <p>If you need to exclude many resources from a backup plan, consider a different resource selection strategy, such as assigning only one or a few resource types or refining your resource selection using tags.</p>',
          }),
      )
      .exactOptional(),
    Conditions: z
      .intersection(
        ConditionsSchema,
        z
          .any()
          .meta({
            description:
              '<p>A list of conditions that you define to assign resources to your backup plans using tags. For example, <code>"StringEquals": { "ConditionKey": "aws:ResourceTag/CreatedByCryo", "ConditionValue": "true" },</code>. Condition operators are case sensitive.</p> <p> <code>Conditions</code> differs from <code>ListOfTags</code> as follows:</p> <ul> <li> <p>When you specify more than one condition, you only assign the resources that match ALL conditions (using AND logic).</p> </li> <li> <p> <code>Conditions</code> supports <code>StringEquals</code>, <code>StringLike</code>, <code>StringNotEquals</code>, and <code>StringNotLike</code>. <code>ListOfTags</code> only supports <code>StringEquals</code>.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>Used to specify a set of resources to a backup plan.</p> <p>Specifying your desired <code>Conditions</code>, <code>ListOfTags</code>, <code>NotResources</code>, and/or <code>Resources</code> is recommended. If none of these are specified, Backup will attempt to select all supported and opted-in storage resources, which could have unintended cost implications.</p>',
  })

export type BackupSelection = z.infer<typeof BackupSelectionSchema>

export const GetBackupSelectionOutputSchema = z.object({
  BackupSelection: z
    .intersection(
      BackupSelectionSchema,
      z
        .any()
        .meta({
          description:
            'Specifies the body of a request to assign a set of resources to a backup plan.',
        }),
    )
    .exactOptional(),
  SelectionId: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'Uniquely identifies the body of a request to assign a set of resources to a backup plan.',
        }),
    )
    .exactOptional(),
  BackupPlanId: z
    .intersection(StringSchema, z.any().meta({ description: 'Uniquely identifies a backup plan.' }))
    .exactOptional(),
  CreationDate: z
    .intersection(
      TimestampSchema,
      z
        .any()
        .meta({
          description:
            'The date and time a backup selection is created, in Unix format and Coordinated Universal Time (UTC). The value of <code>CreationDate</code> is accurate to milliseconds. For example, the value 1516925490.087 represents Friday, January 26, 2018 12:11:30.087 AM.',
        }),
    )
    .exactOptional(),
  CreatorRequestId: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'A unique string that identifies the request and allows failed requests to be retried without the risk of running the operation twice.',
        }),
    )
    .exactOptional(),
})

export type GetBackupSelectionOutput = z.infer<typeof GetBackupSelectionOutputSchema>

export const IAMPolicySchema = z.string()

export type IAMPolicy = z.infer<typeof IAMPolicySchema>

export const GetBackupVaultAccessPolicyOutputSchema = z.object({
  BackupVaultName: z
    .intersection(
      BackupVaultNameSchema,
      z
        .any()
        .meta({
          description:
            'The name of a logical container where backups are stored. Backup vaults are identified by names that are unique to the account used to create them and the Region where they are created. They consist of lowercase letters, numbers, and hyphens.',
        }),
    )
    .exactOptional(),
  BackupVaultArn: z
    .intersection(
      ARNSchema,
      z
        .any()
        .meta({
          description:
            'An Amazon Resource Name (ARN) that uniquely identifies a backup vault; for example, <code>arn:aws:backup:us-east-1:123456789012:vault:aBackupVault</code>.',
        }),
    )
    .exactOptional(),
  Policy: z
    .intersection(
      IAMPolicySchema,
      z.any().meta({ description: 'The backup vault access policy document in JSON format.' }),
    )
    .exactOptional(),
})

export type GetBackupVaultAccessPolicyOutput = z.infer<
  typeof GetBackupVaultAccessPolicyOutputSchema
>

export const BackupVaultEventSchema = z.enum([
  'BACKUP_JOB_STARTED',
  'BACKUP_JOB_COMPLETED',
  'BACKUP_JOB_SUCCESSFUL',
  'BACKUP_JOB_FAILED',
  'BACKUP_JOB_EXPIRED',
  'RESTORE_JOB_STARTED',
  'RESTORE_JOB_COMPLETED',
  'RESTORE_JOB_SUCCESSFUL',
  'RESTORE_JOB_FAILED',
  'COPY_JOB_STARTED',
  'COPY_JOB_SUCCESSFUL',
  'COPY_JOB_FAILED',
  'RECOVERY_POINT_MODIFIED',
  'BACKUP_PLAN_CREATED',
  'BACKUP_PLAN_MODIFIED',
  'S3_BACKUP_OBJECT_FAILED',
  'S3_RESTORE_OBJECT_FAILED',
])

export type BackupVaultEvent = z.infer<typeof BackupVaultEventSchema>

export const BackupVaultEventsSchema = z.array(BackupVaultEventSchema)

export type BackupVaultEvents = z.infer<typeof BackupVaultEventsSchema>

export const GetBackupVaultNotificationsOutputSchema = z.object({
  BackupVaultName: z
    .intersection(
      BackupVaultNameSchema,
      z
        .any()
        .meta({
          description:
            'The name of a logical container where backups are stored. Backup vaults are identified by names that are unique to the account used to create them and the Region where they are created. They consist of lowercase letters, numbers, and hyphens.',
        }),
    )
    .exactOptional(),
  BackupVaultArn: z
    .intersection(
      ARNSchema,
      z
        .any()
        .meta({
          description:
            'An Amazon Resource Name (ARN) that uniquely identifies a backup vault; for example, <code>arn:aws:backup:us-east-1:123456789012:vault:aBackupVault</code>.',
        }),
    )
    .exactOptional(),
  SNSTopicArn: z
    .intersection(
      ARNSchema,
      z
        .any()
        .meta({
          description:
            'An ARN that uniquely identifies an Amazon Simple Notification Service (Amazon SNS) topic; for example, <code>arn:aws:sns:us-west-2:111122223333:MyTopic</code>.',
        }),
    )
    .exactOptional(),
  BackupVaultEvents: z
    .intersection(
      BackupVaultEventsSchema,
      z
        .any()
        .meta({
          description:
            'An array of events that indicate the status of jobs to back up resources to the backup vault.',
        }),
    )
    .exactOptional(),
})

export type GetBackupVaultNotificationsOutput = z.infer<
  typeof GetBackupVaultNotificationsOutputSchema
>

export const GetLegalHoldOutputSchema = z.object({
  Title: z
    .intersection(
      StringSchema,
      z.any().meta({ description: 'This is the string title of the legal hold.' }),
    )
    .exactOptional(),
  Status: z
    .intersection(
      LegalHoldStatusSchema,
      z
        .any()
        .meta({
          description:
            'This is the status of the legal hold. Statuses can be <code>ACTIVE</code>, <code>CREATING</code>, <code>CANCELED</code>, and <code>CANCELING</code>.',
        }),
    )
    .exactOptional(),
  Description: z
    .intersection(
      StringSchema,
      z.any().meta({ description: 'This is the returned string description of the legal hold.' }),
    )
    .exactOptional(),
  CancelDescription: z
    .intersection(
      StringSchema,
      z.any().meta({ description: 'String describing the reason for removing the legal hold.' }),
    )
    .exactOptional(),
  LegalHoldId: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({ description: 'This is the returned ID associated with a specified legal hold.' }),
    )
    .exactOptional(),
  LegalHoldArn: z
    .intersection(
      ARNSchema,
      z
        .any()
        .meta({
          description:
            'This is the returned framework ARN for the specified legal hold. An Amazon Resource Name (ARN) uniquely identifies a resource. The format of the ARN depends on the resource type.',
        }),
    )
    .exactOptional(),
  CreationDate: z
    .intersection(
      TimestampSchema,
      z.any().meta({ description: 'Time in number format when legal hold was created.' }),
    )
    .exactOptional(),
  CancellationDate: z
    .intersection(
      TimestampSchema,
      z.any().meta({ description: 'Time in number when legal hold was cancelled.' }),
    )
    .exactOptional(),
  RetainRecordUntil: z
    .intersection(
      TimestampSchema,
      z
        .any()
        .meta({
          description:
            'This is the date and time until which the legal hold record will be retained.',
        }),
    )
    .exactOptional(),
  RecoveryPointSelection: z
    .intersection(
      RecoveryPointSelectionSchema,
      z
        .any()
        .meta({
          description:
            'This specifies criteria to assign a set of resources, such as resource types or backup vaults.',
        }),
    )
    .exactOptional(),
})

export type GetLegalHoldOutput = z.infer<typeof GetLegalHoldOutputSchema>

export const MetadataValueSchema = z.string()

export type MetadataValue = z.infer<typeof MetadataValueSchema>

export const MetadataSchema = z.record(z.string(), MetadataValueSchema)

export type Metadata = z.infer<typeof MetadataSchema>

export const GetRecoveryPointRestoreMetadataOutputSchema = z.object({
  BackupVaultArn: z
    .intersection(
      ARNSchema,
      z
        .any()
        .meta({
          description:
            'An ARN that uniquely identifies a backup vault; for example, <code>arn:aws:backup:us-east-1:123456789012:vault:aBackupVault</code>.',
        }),
    )
    .exactOptional(),
  RecoveryPointArn: z
    .intersection(
      ARNSchema,
      z
        .any()
        .meta({
          description:
            'An ARN that uniquely identifies a recovery point; for example, <code>arn:aws:backup:us-east-1:123456789012:recovery-point:1EB3B5E7-9EB0-435A-A80B-108B488B0D45</code>.',
        }),
    )
    .exactOptional(),
  RestoreMetadata: z
    .intersection(
      MetadataSchema,
      z
        .any()
        .meta({
          description:
            'The set of metadata key-value pairs that describe the original configuration of the backed-up resource. These values vary depending on the service that is being restored.',
        }),
    )
    .exactOptional(),
})

export type GetRecoveryPointRestoreMetadataOutput = z.infer<
  typeof GetRecoveryPointRestoreMetadataOutputSchema
>

export const ResourceTypesSchema = z.array(ResourceTypeSchema)

export type ResourceTypes = z.infer<typeof ResourceTypesSchema>

export const GetSupportedResourceTypesOutputSchema = z.object({
  ResourceTypes: z
    .intersection(
      ResourceTypesSchema,
      z
        .any()
        .meta({
          description:
            '<p>Contains a string with the supported Amazon Web Services resource types:</p> <ul> <li> <p> <code>Aurora</code> for Amazon Aurora</p> </li> <li> <p> <code>DynamoDB</code> for Amazon DynamoDB</p> </li> <li> <p> <code>EBS</code> for Amazon Elastic Block Store</p> </li> <li> <p> <code>EC2</code> for Amazon Elastic Compute Cloud</p> </li> <li> <p> <code>EFS</code> for Amazon Elastic File System</p> </li> <li> <p> <code>FSX</code> for Amazon FSx</p> </li> <li> <p> <code>RDS</code> for Amazon Relational Database Service</p> </li> <li> <p> <code>Storage Gateway</code> for Storage Gateway</p> </li> <li> <p> <code>DocDB</code> for Amazon DocumentDB (with MongoDB compatibility)</p> </li> <li> <p> <code>Neptune</code> for Amazon Neptune</p> </li> </ul>',
        }),
    )
    .exactOptional(),
})

export type GetSupportedResourceTypesOutput = z.infer<typeof GetSupportedResourceTypesOutputSchema>

export const BackupJobSchema = z
  .object({
    AccountId: z
      .intersection(
        AccountIdSchema,
        z.any().meta({ description: 'The account ID that owns the backup job.' }),
      )
      .exactOptional(),
    BackupJobId: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({ description: 'Uniquely identifies a request to Backup to back up a resource.' }),
      )
      .exactOptional(),
    BackupVaultName: z
      .intersection(
        BackupVaultNameSchema,
        z
          .any()
          .meta({
            description:
              'The name of a logical container where backups are stored. Backup vaults are identified by names that are unique to the account used to create them and the Amazon Web Services Region where they are created. They consist of lowercase letters, numbers, and hyphens.',
          }),
      )
      .exactOptional(),
    BackupVaultArn: z
      .intersection(
        ARNSchema,
        z
          .any()
          .meta({
            description:
              'An Amazon Resource Name (ARN) that uniquely identifies a backup vault; for example, <code>arn:aws:backup:us-east-1:123456789012:vault:aBackupVault</code>.',
          }),
      )
      .exactOptional(),
    RecoveryPointArn: z
      .intersection(
        ARNSchema,
        z
          .any()
          .meta({
            description:
              'An ARN that uniquely identifies a recovery point; for example, <code>arn:aws:backup:us-east-1:123456789012:recovery-point:1EB3B5E7-9EB0-435A-A80B-108B488B0D45</code>.',
          }),
      )
      .exactOptional(),
    ResourceArn: z
      .intersection(
        ARNSchema,
        z
          .any()
          .meta({
            description:
              'An ARN that uniquely identifies a resource. The format of the ARN depends on the resource type.',
          }),
      )
      .exactOptional(),
    CreationDate: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description:
              'The date and time a backup job is created, in Unix format and Coordinated Universal Time (UTC). The value of <code>CreationDate</code> is accurate to milliseconds. For example, the value 1516925490.087 represents Friday, January 26, 2018 12:11:30.087 AM.',
          }),
      )
      .exactOptional(),
    CompletionDate: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description:
              'The date and time a job to create a backup job is completed, in Unix format and Coordinated Universal Time (UTC). The value of <code>CompletionDate</code> is accurate to milliseconds. For example, the value 1516925490.087 represents Friday, January 26, 2018 12:11:30.087 AM.',
          }),
      )
      .exactOptional(),
    State: z
      .intersection(
        BackupJobStateSchema,
        z.any().meta({ description: 'The current state of a resource recovery point.' }),
      )
      .exactOptional(),
    StatusMessage: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'A detailed message explaining the status of the job to back up a resource.',
          }),
      )
      .exactOptional(),
    PercentDone: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'Contains an estimated percentage complete of a job at the time the job status was queried.',
          }),
      )
      .exactOptional(),
    BackupSizeInBytes: z
      .intersection(LongSchema, z.any().meta({ description: 'The size, in bytes, of a backup.' }))
      .exactOptional(),
    IamRoleArn: z
      .intersection(
        IAMRoleArnSchema,
        z
          .any()
          .meta({
            description:
              'Specifies the IAM role ARN used to create the target recovery point. IAM roles other than the default role must include either <code>AWSBackup</code> or <code>AwsBackup</code> in the role name. For example, <code>arn:aws:iam::123456789012:role/AWSBackupRDSAccess</code>. Role names without those strings lack permissions to perform backup jobs.',
          }),
      )
      .exactOptional(),
    CreatedBy: z
      .intersection(
        RecoveryPointCreatorSchema,
        z
          .any()
          .meta({
            description:
              'Contains identifying information about the creation of a backup job, including the <code>BackupPlanArn</code>, <code>BackupPlanId</code>, <code>BackupPlanVersion</code>, and <code>BackupRuleId</code> of the backup plan used to create it.',
          }),
      )
      .exactOptional(),
    ExpectedCompletionDate: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description:
              'The date and time a job to back up resources is expected to be completed, in Unix format and Coordinated Universal Time (UTC). The value of <code>ExpectedCompletionDate</code> is accurate to milliseconds. For example, the value 1516925490.087 represents Friday, January 26, 2018 12:11:30.087 AM.',
          }),
      )
      .exactOptional(),
    StartBy: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description:
              'Specifies the time in Unix format and Coordinated Universal Time (UTC) when a backup job must be started before it is canceled. The value is calculated by adding the start window to the scheduled time. So if the scheduled time were 6:00 PM and the start window is 2 hours, the <code>StartBy</code> time would be 8:00 PM on the date specified. The value of <code>StartBy</code> is accurate to milliseconds. For example, the value 1516925490.087 represents Friday, January 26, 2018 12:11:30.087 AM.',
          }),
      )
      .exactOptional(),
    ResourceType: z
      .intersection(
        ResourceTypeSchema,
        z
          .any()
          .meta({
            description:
              'The type of Amazon Web Services resource to be backed up; for example, an Amazon Elastic Block Store (Amazon EBS) volume or an Amazon Relational Database Service (Amazon RDS) database. For Windows Volume Shadow Copy Service (VSS) backups, the only supported resource type is Amazon EC2.',
          }),
      )
      .exactOptional(),
    BytesTransferred: z
      .intersection(
        LongSchema,
        z
          .any()
          .meta({
            description:
              'The size in bytes transferred to a backup vault at the time that the job status was queried.',
          }),
      )
      .exactOptional(),
    BackupOptions: z
      .intersection(
        BackupOptionsSchema,
        z
          .any()
          .meta({
            description:
              '<p>Specifies the backup option for a selected resource. This option is only available for Windows Volume Shadow Copy Service (VSS) backup jobs.</p> <p>Valid values: Set to <code>"WindowsVSS":"enabled"</code> to enable the <code>WindowsVSS</code> backup option and create a Windows VSS backup. Set to <code>"WindowsVSS":"disabled"</code> to create a regular backup. If you specify an invalid option, you get an <code>InvalidParameterValueException</code> exception.</p>',
          }),
      )
      .exactOptional(),
    BackupType: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'Represents the type of backup for a backup job.' }),
      )
      .exactOptional(),
    ParentJobId: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'This uniquely identifies a request to Backup to back up a resource. The return will be the parent (composite) job ID.',
          }),
      )
      .exactOptional(),
    IsParent: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              'This is a boolean value indicating this is a parent (composite) backup job.',
          }),
      )
      .exactOptional(),
    ResourceName: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'This is the non-unique name of the resource that belongs to the specified backup.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Contains detailed information about a backup job.' })

export type BackupJob = z.infer<typeof BackupJobSchema>

export const BackupJobsListSchema = z.array(BackupJobSchema)

export type BackupJobsList = z.infer<typeof BackupJobsListSchema>

export const ListBackupJobsOutputSchema = z.object({
  BackupJobs: z
    .intersection(
      BackupJobsListSchema,
      z
        .any()
        .meta({
          description:
            'An array of structures containing metadata about your backup jobs returned in JSON format.',
        }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The next item following a partial list of returned items. For example, if a request is made to return <code>maxResults</code> number of items, <code>NextToken</code> allows you to return more items in your list starting at the location pointed to by the next token.',
        }),
    )
    .exactOptional(),
})

export type ListBackupJobsOutput = z.infer<typeof ListBackupJobsOutputSchema>

export const BackupPlanTemplatesListMemberSchema = z
  .object({
    BackupPlanTemplateId: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'Uniquely identifies a stored backup plan template.' }),
      )
      .exactOptional(),
    BackupPlanTemplateName: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The optional display name of a backup plan template.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'An object specifying metadata associated with a backup plan template.' })

export type BackupPlanTemplatesListMember = z.infer<typeof BackupPlanTemplatesListMemberSchema>

export const BackupPlanTemplatesListSchema = z.array(BackupPlanTemplatesListMemberSchema)

export type BackupPlanTemplatesList = z.infer<typeof BackupPlanTemplatesListSchema>

export const ListBackupPlanTemplatesOutputSchema = z.object({
  NextToken: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The next item following a partial list of returned items. For example, if a request is made to return <code>maxResults</code> number of items, <code>NextToken</code> allows you to return more items in your list starting at the location pointed to by the next token.',
        }),
    )
    .exactOptional(),
  BackupPlanTemplatesList: z
    .intersection(
      BackupPlanTemplatesListSchema,
      z
        .any()
        .meta({
          description:
            'An array of template list items containing metadata about your saved templates.',
        }),
    )
    .exactOptional(),
})

export type ListBackupPlanTemplatesOutput = z.infer<typeof ListBackupPlanTemplatesOutputSchema>

export const BackupPlansListMemberSchema = z
  .object({
    BackupPlanArn: z
      .intersection(
        ARNSchema,
        z
          .any()
          .meta({
            description:
              'An Amazon Resource Name (ARN) that uniquely identifies a backup plan; for example, <code>arn:aws:backup:us-east-1:123456789012:plan:8F81F553-3A74-4A3F-B93D-B3360DC80C50</code>.',
          }),
      )
      .exactOptional(),
    BackupPlanId: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'Uniquely identifies a backup plan.' }),
      )
      .exactOptional(),
    CreationDate: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description:
              'The date and time a resource backup plan is created, in Unix format and Coordinated Universal Time (UTC). The value of <code>CreationDate</code> is accurate to milliseconds. For example, the value 1516925490.087 represents Friday, January 26, 2018 12:11:30.087 AM.',
          }),
      )
      .exactOptional(),
    DeletionDate: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description:
              'The date and time a backup plan is deleted, in Unix format and Coordinated Universal Time (UTC). The value of <code>DeletionDate</code> is accurate to milliseconds. For example, the value 1516925490.087 represents Friday, January 26, 2018 12:11:30.087 AM.',
          }),
      )
      .exactOptional(),
    VersionId: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'Unique, randomly generated, Unicode, UTF-8 encoded strings that are at most 1,024 bytes long. Version IDs cannot be edited.',
          }),
      )
      .exactOptional(),
    BackupPlanName: z
      .intersection(
        BackupPlanNameSchema,
        z.any().meta({ description: 'The display name of a saved backup plan.' }),
      )
      .exactOptional(),
    CreatorRequestId: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              "<p>A unique string that identifies the request and allows failed requests to be retried without the risk of running the operation twice. This parameter is optional.</p> <p>If used, this parameter must contain 1 to 50 alphanumeric or '-_.' characters.</p>",
          }),
      )
      .exactOptional(),
    LastExecutionDate: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description:
              'The last time a job to back up resources was run with this rule. A date and time, in Unix format and Coordinated Universal Time (UTC). The value of <code>LastExecutionDate</code> is accurate to milliseconds. For example, the value 1516925490.087 represents Friday, January 26, 2018 12:11:30.087 AM.',
          }),
      )
      .exactOptional(),
    AdvancedBackupSettings: z
      .intersection(
        AdvancedBackupSettingsSchema,
        z
          .any()
          .meta({
            description: 'Contains a list of <code>BackupOptions</code> for a resource type.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Contains metadata about a backup plan.' })

export type BackupPlansListMember = z.infer<typeof BackupPlansListMemberSchema>

export const BackupPlanVersionsListSchema = z.array(BackupPlansListMemberSchema)

export type BackupPlanVersionsList = z.infer<typeof BackupPlanVersionsListSchema>

export const ListBackupPlanVersionsOutputSchema = z.object({
  NextToken: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The next item following a partial list of returned items. For example, if a request is made to return <code>maxResults</code> number of items, <code>NextToken</code> allows you to return more items in your list starting at the location pointed to by the next token.',
        }),
    )
    .exactOptional(),
  BackupPlanVersionsList: z
    .intersection(
      BackupPlanVersionsListSchema,
      z
        .any()
        .meta({
          description:
            'An array of version list items containing metadata about your backup plans.',
        }),
    )
    .exactOptional(),
})

export type ListBackupPlanVersionsOutput = z.infer<typeof ListBackupPlanVersionsOutputSchema>

export const BackupPlansListSchema = z.array(BackupPlansListMemberSchema)

export type BackupPlansList = z.infer<typeof BackupPlansListSchema>

export const ListBackupPlansOutputSchema = z.object({
  NextToken: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The next item following a partial list of returned items. For example, if a request is made to return <code>maxResults</code> number of items, <code>NextToken</code> allows you to return more items in your list starting at the location pointed to by the next token.',
        }),
    )
    .exactOptional(),
  BackupPlansList: z
    .intersection(
      BackupPlansListSchema,
      z
        .any()
        .meta({
          description:
            'An array of backup plan list items containing metadata about your saved backup plans.',
        }),
    )
    .exactOptional(),
})

export type ListBackupPlansOutput = z.infer<typeof ListBackupPlansOutputSchema>

export const BackupSelectionsListMemberSchema = z
  .object({
    SelectionId: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'Uniquely identifies a request to assign a set of resources to a backup plan.',
          }),
      )
      .exactOptional(),
    SelectionName: z
      .intersection(
        BackupSelectionNameSchema,
        z.any().meta({ description: 'The display name of a resource selection document.' }),
      )
      .exactOptional(),
    BackupPlanId: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'Uniquely identifies a backup plan.' }),
      )
      .exactOptional(),
    CreationDate: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description:
              'The date and time a backup plan is created, in Unix format and Coordinated Universal Time (UTC). The value of <code>CreationDate</code> is accurate to milliseconds. For example, the value 1516925490.087 represents Friday, January 26, 2018 12:11:30.087 AM.',
          }),
      )
      .exactOptional(),
    CreatorRequestId: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              "<p>A unique string that identifies the request and allows failed requests to be retried without the risk of running the operation twice. This parameter is optional.</p> <p>If used, this parameter must contain 1 to 50 alphanumeric or '-_.' characters.</p>",
          }),
      )
      .exactOptional(),
    IamRoleArn: z
      .intersection(
        IAMRoleArnSchema,
        z
          .any()
          .meta({
            description:
              'Specifies the IAM role Amazon Resource Name (ARN) to create the target recovery point; for example, <code>arn:aws:iam::123456789012:role/S3Access</code>.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Contains metadata about a <code>BackupSelection</code> object.' })

export type BackupSelectionsListMember = z.infer<typeof BackupSelectionsListMemberSchema>

export const BackupSelectionsListSchema = z.array(BackupSelectionsListMemberSchema)

export type BackupSelectionsList = z.infer<typeof BackupSelectionsListSchema>

export const ListBackupSelectionsOutputSchema = z.object({
  NextToken: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The next item following a partial list of returned items. For example, if a request is made to return <code>maxResults</code> number of items, <code>NextToken</code> allows you to return more items in your list starting at the location pointed to by the next token.',
        }),
    )
    .exactOptional(),
  BackupSelectionsList: z
    .intersection(
      BackupSelectionsListSchema,
      z
        .any()
        .meta({
          description:
            'An array of backup selection list items containing metadata about each resource in the list.',
        }),
    )
    .exactOptional(),
})

export type ListBackupSelectionsOutput = z.infer<typeof ListBackupSelectionsOutputSchema>

export const BackupVaultListMemberSchema = z
  .object({
    BackupVaultName: z
      .intersection(
        BackupVaultNameSchema,
        z
          .any()
          .meta({
            description:
              'The name of a logical container where backups are stored. Backup vaults are identified by names that are unique to the account used to create them and the Amazon Web Services Region where they are created. They consist of lowercase letters, numbers, and hyphens.',
          }),
      )
      .exactOptional(),
    BackupVaultArn: z
      .intersection(
        ARNSchema,
        z
          .any()
          .meta({
            description:
              'An Amazon Resource Name (ARN) that uniquely identifies a backup vault; for example, <code>arn:aws:backup:us-east-1:123456789012:vault:aBackupVault</code>.',
          }),
      )
      .exactOptional(),
    CreationDate: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description:
              'The date and time a resource backup is created, in Unix format and Coordinated Universal Time (UTC). The value of <code>CreationDate</code> is accurate to milliseconds. For example, the value 1516925490.087 represents Friday, January 26, 2018 12:11:30.087 AM.',
          }),
      )
      .exactOptional(),
    EncryptionKeyArn: z
      .intersection(
        ARNSchema,
        z
          .any()
          .meta({
            description:
              '<p>A server-side encryption key you can specify to encrypt your backups from services that support full Backup management; for example, <code>arn:aws:kms:us-west-2:111122223333:key/1234abcd-12ab-34cd-56ef-1234567890ab</code>. If you specify a key, you must specify its ARN, not its alias. If you do not specify a key, Backup creates a KMS key for you by default.</p> <p>To learn which Backup services support full Backup management and how Backup handles encryption for backups from services that do not yet support full Backup, see <a href="https://docs.aws.amazon.com/aws-backup/latest/devguide/encryption.html"> Encryption for backups in Backup</a> </p>',
          }),
      )
      .exactOptional(),
    CreatorRequestId: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              "<p>A unique string that identifies the request and allows failed requests to be retried without the risk of running the operation twice. This parameter is optional.</p> <p>If used, this parameter must contain 1 to 50 alphanumeric or '-_.' characters.</p>",
          }),
      )
      .exactOptional(),
    NumberOfRecoveryPoints: z
      .intersection(
        Long2Schema,
        z
          .any()
          .meta({
            description: 'The number of recovery points that are stored in a backup vault.',
          }),
      )
      .exactOptional(),
    Locked: z
      .intersection(
        Boolean2Schema,
        z
          .any()
          .meta({
            description:
              'A Boolean value that indicates whether Backup Vault Lock applies to the selected backup vault. If <code>true</code>, Vault Lock prevents delete and update operations on the recovery points in the selected vault.',
          }),
      )
      .exactOptional(),
    MinRetentionDays: z
      .intersection(
        LongSchema,
        z
          .any()
          .meta({
            description:
              "<p>The Backup Vault Lock setting that specifies the minimum retention period that the vault retains its recovery points. If this parameter is not specified, Vault Lock does not enforce a minimum retention period.</p> <p>If specified, any backup or copy job to the vault must have a lifecycle policy with a retention period equal to or longer than the minimum retention period. If the job's retention period is shorter than that minimum retention period, then the vault fails the backup or copy job, and you should either modify your lifecycle settings or use a different vault. Recovery points already stored in the vault prior to Vault Lock are not affected.</p>",
          }),
      )
      .exactOptional(),
    MaxRetentionDays: z
      .intersection(
        LongSchema,
        z
          .any()
          .meta({
            description:
              "<p>The Backup Vault Lock setting that specifies the maximum retention period that the vault retains its recovery points. If this parameter is not specified, Vault Lock does not enforce a maximum retention period on the recovery points in the vault (allowing indefinite storage).</p> <p>If specified, any backup or copy job to the vault must have a lifecycle policy with a retention period equal to or shorter than the maximum retention period. If the job's retention period is longer than that maximum retention period, then the vault fails the backup or copy job, and you should either modify your lifecycle settings or use a different vault. Recovery points already stored in the vault prior to Vault Lock are not affected.</p>",
          }),
      )
      .exactOptional(),
    LockDate: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description:
              '<p>The date and time when Backup Vault Lock configuration becomes immutable, meaning it cannot be changed or deleted.</p> <p>If you applied Vault Lock to your vault without specifying a lock date, you can change your Vault Lock settings, or delete Vault Lock from the vault entirely, at any time.</p> <p>This value is in Unix format, Coordinated Universal Time (UTC), and accurate to milliseconds. For example, the value 1516925490.087 represents Friday, January 26, 2018 12:11:30.087 AM.</p>',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Contains metadata about a backup vault.' })

export type BackupVaultListMember = z.infer<typeof BackupVaultListMemberSchema>

export const BackupVaultListSchema = z.array(BackupVaultListMemberSchema)

export type BackupVaultList = z.infer<typeof BackupVaultListSchema>

export const ListBackupVaultsOutputSchema = z.object({
  BackupVaultList: z
    .intersection(
      BackupVaultListSchema,
      z
        .any()
        .meta({
          description:
            'An array of backup vault list members containing vault metadata, including Amazon Resource Name (ARN), display name, creation date, number of saved recovery points, and encryption information if the resources saved in the backup vault are encrypted.',
        }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The next item following a partial list of returned items. For example, if a request is made to return <code>maxResults</code> number of items, <code>NextToken</code> allows you to return more items in your list starting at the location pointed to by the next token.',
        }),
    )
    .exactOptional(),
})

export type ListBackupVaultsOutput = z.infer<typeof ListBackupVaultsOutputSchema>

export const CopyJobsListSchema = z.array(CopyJobSchema)

export type CopyJobsList = z.infer<typeof CopyJobsListSchema>

export const ListCopyJobsOutputSchema = z.object({
  CopyJobs: z
    .intersection(
      CopyJobsListSchema,
      z
        .any()
        .meta({
          description:
            'An array of structures containing metadata about your copy jobs returned in JSON format. ',
        }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The next item following a partial list of returned items. For example, if a request is made to return maxResults number of items, NextToken allows you to return more items in your list starting at the location pointed to by the next token. ',
        }),
    )
    .exactOptional(),
})

export type ListCopyJobsOutput = z.infer<typeof ListCopyJobsOutputSchema>

export const FrameworkSchema = z
  .object({
    FrameworkName: z
      .intersection(
        FrameworkNameSchema,
        z
          .any()
          .meta({
            description:
              'The unique name of a framework. This name is between 1 and 256 characters, starting with a letter, and consisting of letters (a-z, A-Z), numbers (0-9), and underscores (_).',
          }),
      )
      .exactOptional(),
    FrameworkArn: z
      .intersection(
        ARNSchema,
        z
          .any()
          .meta({
            description:
              'An Amazon Resource Name (ARN) that uniquely identifies a resource. The format of the ARN depends on the resource type.',
          }),
      )
      .exactOptional(),
    FrameworkDescription: z
      .intersection(
        FrameworkDescriptionSchema,
        z
          .any()
          .meta({
            description:
              'An optional description of the framework with a maximum 1,024 characters.',
          }),
      )
      .exactOptional(),
    NumberOfControls: z
      .intersection(
        IntegerSchema,
        z.any().meta({ description: 'The number of controls contained by the framework.' }),
      )
      .exactOptional(),
    CreationTime: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description:
              'The date and time that a framework is created, in ISO 8601 representation. The value of <code>CreationTime</code> is accurate to milliseconds. For example, 2020-07-10T15:00:00.000-08:00 represents the 10th of July 2020 at 3:00 PM 8 hours behind UTC.',
          }),
      )
      .exactOptional(),
    DeploymentStatus: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '<p>The deployment status of a framework. The statuses are:</p> <p> <code>CREATE_IN_PROGRESS | UPDATE_IN_PROGRESS | DELETE_IN_PROGRESS | COMPLETED | FAILED</code> </p>',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Contains detailed information about a framework. Frameworks contain controls, which evaluate and report on your backup events and resources. Frameworks generate daily compliance results.',
  })

export type Framework = z.infer<typeof FrameworkSchema>

export const FrameworkListSchema = z.array(FrameworkSchema)

export type FrameworkList = z.infer<typeof FrameworkListSchema>

export const ListFrameworksOutputSchema = z.object({
  Frameworks: z
    .intersection(
      FrameworkListSchema,
      z
        .any()
        .meta({
          description:
            'A list of frameworks with details for each framework, including the framework name, Amazon Resource Name (ARN), description, number of controls, creation time, and deployment status.',
        }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'An identifier that was returned from the previous call to this operation, which can be used to return the next set of items in the list.',
        }),
    )
    .exactOptional(),
})

export type ListFrameworksOutput = z.infer<typeof ListFrameworksOutputSchema>

export const LegalHoldSchema = z
  .object({
    Title: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'This is the title of a legal hold.' }),
      )
      .exactOptional(),
    Status: z
      .intersection(
        LegalHoldStatusSchema,
        z
          .any()
          .meta({
            description:
              'This is the status of the legal hold. Statuses can be <code>ACTIVE</code>, <code>CREATING</code>, <code>CANCELED</code>, and <code>CANCELING</code>.',
          }),
      )
      .exactOptional(),
    Description: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'This is the description of a legal hold.' }),
      )
      .exactOptional(),
    LegalHoldId: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'ID of specific legal hold on one or more recovery points.' }),
      )
      .exactOptional(),
    LegalHoldArn: z
      .intersection(
        ARNSchema,
        z
          .any()
          .meta({
            description:
              'This is an Amazon Resource Number (ARN) that uniquely identifies the legal hold; for example, <code>arn:aws:backup:us-east-1:123456789012:recovery-point:1EB3B5E7-9EB0-435A-A80B-108B488B0D45</code>.',
          }),
      )
      .exactOptional(),
    CreationDate: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({ description: 'This is the time in number format when legal hold was created.' }),
      )
      .exactOptional(),
    CancellationDate: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description: 'This is the time in number format when legal hold was cancelled.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'A legal hold is an administrative tool that helps prevent backups from being deleted while under a hold. While the hold is in place, backups under a hold cannot be deleted and lifecycle policies that would alter the backup status (such as transition to cold storage) are delayed until the legal hold is removed. A backup can have more than one legal hold. Legal holds are applied to one or more backups (also known as recovery points). These backups can be filtered by resource types and by resource IDs.',
  })

export type LegalHold = z.infer<typeof LegalHoldSchema>

export const LegalHoldsListSchema = z.array(LegalHoldSchema)

export type LegalHoldsList = z.infer<typeof LegalHoldsListSchema>

export const ListLegalHoldsOutputSchema = z.object({
  NextToken: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The next item following a partial list of returned resources. For example, if a request is made to return <code>maxResults</code> number of resources, <code>NextToken</code> allows you to return more items in your list starting at the location pointed to by the next token.',
        }),
    )
    .exactOptional(),
  LegalHolds: z
    .intersection(
      LegalHoldsListSchema,
      z
        .any()
        .meta({
          description: 'This is an array of returned legal holds, both active and previous.',
        }),
    )
    .exactOptional(),
})

export type ListLegalHoldsOutput = z.infer<typeof ListLegalHoldsOutputSchema>

export const ProtectedResourceSchema = z
  .object({
    ResourceArn: z
      .intersection(
        ARNSchema,
        z
          .any()
          .meta({
            description:
              'An Amazon Resource Name (ARN) that uniquely identifies a resource. The format of the ARN depends on the resource type.',
          }),
      )
      .exactOptional(),
    ResourceType: z
      .intersection(
        ResourceTypeSchema,
        z
          .any()
          .meta({
            description:
              'The type of Amazon Web Services resource; for example, an Amazon Elastic Block Store (Amazon EBS) volume or an Amazon Relational Database Service (Amazon RDS) database. For Windows Volume Shadow Copy Service (VSS) backups, the only supported resource type is Amazon EC2.',
          }),
      )
      .exactOptional(),
    LastBackupTime: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description:
              'The date and time a resource was last backed up, in Unix format and Coordinated Universal Time (UTC). The value of <code>LastBackupTime</code> is accurate to milliseconds. For example, the value 1516925490.087 represents Friday, January 26, 2018 12:11:30.087 AM.',
          }),
      )
      .exactOptional(),
    ResourceName: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'This is the non-unique name of the resource that belongs to the specified backup.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'A structure that contains information about a backed-up resource.' })

export type ProtectedResource = z.infer<typeof ProtectedResourceSchema>

export const ProtectedResourcesListSchema = z.array(ProtectedResourceSchema)

export type ProtectedResourcesList = z.infer<typeof ProtectedResourcesListSchema>

export const ListProtectedResourcesOutputSchema = z.object({
  Results: z
    .intersection(
      ProtectedResourcesListSchema,
      z
        .any()
        .meta({
          description:
            'An array of resources successfully backed up by Backup including the time the resource was saved, an Amazon Resource Name (ARN) of the resource, and a resource type.',
        }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The next item following a partial list of returned items. For example, if a request is made to return <code>maxResults</code> number of items, <code>NextToken</code> allows you to return more items in your list starting at the location pointed to by the next token.',
        }),
    )
    .exactOptional(),
})

export type ListProtectedResourcesOutput = z.infer<typeof ListProtectedResourcesOutputSchema>

export const RecoveryPointByBackupVaultSchema = z
  .object({
    RecoveryPointArn: z
      .intersection(
        ARNSchema,
        z
          .any()
          .meta({
            description:
              'An Amazon Resource Name (ARN) that uniquely identifies a recovery point; for example, <code>arn:aws:backup:us-east-1:123456789012:recovery-point:1EB3B5E7-9EB0-435A-A80B-108B488B0D45</code>.',
          }),
      )
      .exactOptional(),
    BackupVaultName: z
      .intersection(
        BackupVaultNameSchema,
        z
          .any()
          .meta({
            description:
              'The name of a logical container where backups are stored. Backup vaults are identified by names that are unique to the account used to create them and the Amazon Web Services Region where they are created. They consist of lowercase letters, numbers, and hyphens.',
          }),
      )
      .exactOptional(),
    BackupVaultArn: z
      .intersection(
        ARNSchema,
        z
          .any()
          .meta({
            description:
              'An ARN that uniquely identifies a backup vault; for example, <code>arn:aws:backup:us-east-1:123456789012:vault:aBackupVault</code>.',
          }),
      )
      .exactOptional(),
    SourceBackupVaultArn: z
      .intersection(
        ARNSchema,
        z
          .any()
          .meta({
            description:
              'The backup vault where the recovery point was originally copied from. If the recovery point is restored to the same account this value will be <code>null</code>.',
          }),
      )
      .exactOptional(),
    ResourceArn: z
      .intersection(
        ARNSchema,
        z
          .any()
          .meta({
            description:
              'An ARN that uniquely identifies a resource. The format of the ARN depends on the resource type.',
          }),
      )
      .exactOptional(),
    ResourceType: z
      .intersection(
        ResourceTypeSchema,
        z
          .any()
          .meta({
            description:
              'The type of Amazon Web Services resource saved as a recovery point; for example, an Amazon Elastic Block Store (Amazon EBS) volume or an Amazon Relational Database Service (Amazon RDS) database. For Windows Volume Shadow Copy Service (VSS) backups, the only supported resource type is Amazon EC2.',
          }),
      )
      .exactOptional(),
    CreatedBy: z
      .intersection(
        RecoveryPointCreatorSchema,
        z
          .any()
          .meta({
            description:
              'Contains identifying information about the creation of a recovery point, including the <code>BackupPlanArn</code>, <code>BackupPlanId</code>, <code>BackupPlanVersion</code>, and <code>BackupRuleId</code> of the backup plan that is used to create it.',
          }),
      )
      .exactOptional(),
    IamRoleArn: z
      .intersection(
        IAMRoleArnSchema,
        z
          .any()
          .meta({
            description:
              'Specifies the IAM role ARN used to create the target recovery point; for example, <code>arn:aws:iam::123456789012:role/S3Access</code>.',
          }),
      )
      .exactOptional(),
    Status: z
      .intersection(
        RecoveryPointStatusSchema,
        z.any().meta({ description: 'A status code specifying the state of the recovery point.' }),
      )
      .exactOptional(),
    StatusMessage: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description: 'A message explaining the reason of the recovery point deletion failure.',
          }),
      )
      .exactOptional(),
    CreationDate: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description:
              'The date and time a recovery point is created, in Unix format and Coordinated Universal Time (UTC). The value of <code>CreationDate</code> is accurate to milliseconds. For example, the value 1516925490.087 represents Friday, January 26, 2018 12:11:30.087 AM.',
          }),
      )
      .exactOptional(),
    CompletionDate: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description:
              'The date and time a job to restore a recovery point is completed, in Unix format and Coordinated Universal Time (UTC). The value of <code>CompletionDate</code> is accurate to milliseconds. For example, the value 1516925490.087 represents Friday, January 26, 2018 12:11:30.087 AM.',
          }),
      )
      .exactOptional(),
    BackupSizeInBytes: z
      .intersection(LongSchema, z.any().meta({ description: 'The size, in bytes, of a backup.' }))
      .exactOptional(),
    CalculatedLifecycle: z
      .intersection(
        CalculatedLifecycleSchema,
        z
          .any()
          .meta({
            description:
              'A <code>CalculatedLifecycle</code> object containing <code>DeleteAt</code> and <code>MoveToColdStorageAt</code> timestamps.',
          }),
      )
      .exactOptional(),
    Lifecycle: z
      .intersection(
        LifecycleSchema,
        z
          .any()
          .meta({
            description:
              '<p>The lifecycle defines when a protected resource is transitioned to cold storage and when it expires. Backup transitions and expires backups automatically according to the lifecycle that you define. </p> <p>Backups transitioned to cold storage must be stored in cold storage for a minimum of 90 days. Therefore, the “retention” setting must be 90 days greater than the “transition to cold after days” setting. The “transition to cold after days” setting cannot be changed after a backup has been transitioned to cold. </p> <p>Resource types that are able to be transitioned to cold storage are listed in the "Lifecycle to cold storage" section of the <a href="https://docs.aws.amazon.com/aws-backup/latest/devguide/whatisbackup.html#features-by-resource"> Feature availability by resource</a> table. Backup ignores this expression for other resource types.</p>',
          }),
      )
      .exactOptional(),
    EncryptionKeyArn: z
      .intersection(
        ARNSchema,
        z
          .any()
          .meta({
            description:
              'The server-side encryption key that is used to protect your backups; for example, <code>arn:aws:kms:us-west-2:111122223333:key/1234abcd-12ab-34cd-56ef-1234567890ab</code>.',
          }),
      )
      .exactOptional(),
    IsEncrypted: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              'A Boolean value that is returned as <code>TRUE</code> if the specified recovery point is encrypted, or <code>FALSE</code> if the recovery point is not encrypted.',
          }),
      )
      .exactOptional(),
    LastRestoreTime: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description:
              'The date and time a recovery point was last restored, in Unix format and Coordinated Universal Time (UTC). The value of <code>LastRestoreTime</code> is accurate to milliseconds. For example, the value 1516925490.087 represents Friday, January 26, 2018 12:11:30.087 AM.',
          }),
      )
      .exactOptional(),
    ParentRecoveryPointArn: z
      .intersection(
        ARNSchema,
        z
          .any()
          .meta({
            description:
              'This is the Amazon Resource Name (ARN) of the parent (composite) recovery point.',
          }),
      )
      .exactOptional(),
    CompositeMemberIdentifier: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'This is the identifier of a resource within a composite group, such as nested (child) recovery point belonging to a composite (parent) stack. The ID is transferred from the <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/resources-section-structure.html#resources-section-structure-syntax"> logical ID</a> within a stack.',
          }),
      )
      .exactOptional(),
    IsParent: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              'This is a boolean value indicating this is a parent (composite) recovery point.',
          }),
      )
      .exactOptional(),
    ResourceName: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'This is the non-unique name of the resource that belongs to the specified backup.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Contains detailed information about the recovery points stored in a backup vault.',
  })

export type RecoveryPointByBackupVault = z.infer<typeof RecoveryPointByBackupVaultSchema>

export const RecoveryPointByBackupVaultListSchema = z.array(RecoveryPointByBackupVaultSchema)

export type RecoveryPointByBackupVaultList = z.infer<typeof RecoveryPointByBackupVaultListSchema>

export const ListRecoveryPointsByBackupVaultOutputSchema = z.object({
  NextToken: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The next item following a partial list of returned items. For example, if a request is made to return <code>maxResults</code> number of items, <code>NextToken</code> allows you to return more items in your list starting at the location pointed to by the next token.',
        }),
    )
    .exactOptional(),
  RecoveryPoints: z
    .intersection(
      RecoveryPointByBackupVaultListSchema,
      z
        .any()
        .meta({
          description:
            'An array of objects that contain detailed information about recovery points saved in a backup vault.',
        }),
    )
    .exactOptional(),
})

export type ListRecoveryPointsByBackupVaultOutput = z.infer<
  typeof ListRecoveryPointsByBackupVaultOutputSchema
>

export const RecoveryPointMemberSchema = z
  .object({
    RecoveryPointArn: z
      .intersection(
        ARNSchema,
        z
          .any()
          .meta({
            description:
              'This is the Amazon Resource Name (ARN) of the parent (composite) recovery point.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'This is a recovery point which is a child (nested) recovery point of a parent (composite) recovery point. These recovery points can be disassociated from their parent (composite) recovery point, in which case they will no longer be a member.',
  })

export type RecoveryPointMember = z.infer<typeof RecoveryPointMemberSchema>

export const RecoveryPointsListSchema = z.array(RecoveryPointMemberSchema)

export type RecoveryPointsList = z.infer<typeof RecoveryPointsListSchema>

export const ListRecoveryPointsByLegalHoldOutputSchema = z.object({
  RecoveryPoints: z
    .intersection(
      RecoveryPointsListSchema,
      z
        .any()
        .meta({
          description:
            'This is a list of the recovery points returned by <code>ListRecoveryPointsByLegalHold</code>.',
        }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'This return is the next item following a partial list of returned resources.',
        }),
    )
    .exactOptional(),
})

export type ListRecoveryPointsByLegalHoldOutput = z.infer<
  typeof ListRecoveryPointsByLegalHoldOutputSchema
>

export const RecoveryPointByResourceSchema = z
  .object({
    RecoveryPointArn: z
      .intersection(
        ARNSchema,
        z
          .any()
          .meta({
            description:
              'An Amazon Resource Name (ARN) that uniquely identifies a recovery point; for example, <code>arn:aws:backup:us-east-1:123456789012:recovery-point:1EB3B5E7-9EB0-435A-A80B-108B488B0D45</code>.',
          }),
      )
      .exactOptional(),
    CreationDate: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description:
              'The date and time a recovery point is created, in Unix format and Coordinated Universal Time (UTC). The value of <code>CreationDate</code> is accurate to milliseconds. For example, the value 1516925490.087 represents Friday, January 26, 2018 12:11:30.087 AM.',
          }),
      )
      .exactOptional(),
    Status: z
      .intersection(
        RecoveryPointStatusSchema,
        z.any().meta({ description: 'A status code specifying the state of the recovery point.' }),
      )
      .exactOptional(),
    StatusMessage: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description: 'A message explaining the reason of the recovery point deletion failure.',
          }),
      )
      .exactOptional(),
    EncryptionKeyArn: z
      .intersection(
        ARNSchema,
        z
          .any()
          .meta({
            description:
              'The server-side encryption key that is used to protect your backups; for example, <code>arn:aws:kms:us-west-2:111122223333:key/1234abcd-12ab-34cd-56ef-1234567890ab</code>.',
          }),
      )
      .exactOptional(),
    BackupSizeBytes: z
      .intersection(LongSchema, z.any().meta({ description: 'The size, in bytes, of a backup.' }))
      .exactOptional(),
    BackupVaultName: z
      .intersection(
        BackupVaultNameSchema,
        z
          .any()
          .meta({
            description:
              'The name of a logical container where backups are stored. Backup vaults are identified by names that are unique to the account used to create them and the Amazon Web Services Region where they are created. They consist of lowercase letters, numbers, and hyphens.',
          }),
      )
      .exactOptional(),
    IsParent: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              'This is a boolean value indicating this is a parent (composite) recovery point.',
          }),
      )
      .exactOptional(),
    ParentRecoveryPointArn: z
      .intersection(
        ARNSchema,
        z
          .any()
          .meta({
            description:
              'This is the Amazon Resource Name (ARN) of the parent (composite) recovery point.',
          }),
      )
      .exactOptional(),
    ResourceName: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'This is the non-unique name of the resource that belongs to the specified backup.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Contains detailed information about a saved recovery point.' })

export type RecoveryPointByResource = z.infer<typeof RecoveryPointByResourceSchema>

export const RecoveryPointByResourceListSchema = z.array(RecoveryPointByResourceSchema)

export type RecoveryPointByResourceList = z.infer<typeof RecoveryPointByResourceListSchema>

export const ListRecoveryPointsByResourceOutputSchema = z.object({
  NextToken: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The next item following a partial list of returned items. For example, if a request is made to return <code>maxResults</code> number of items, <code>NextToken</code> allows you to return more items in your list starting at the location pointed to by the next token.',
        }),
    )
    .exactOptional(),
  RecoveryPoints: z
    .intersection(
      RecoveryPointByResourceListSchema,
      z
        .any()
        .meta({
          description:
            '<p>An array of objects that contain detailed information about recovery points of the specified resource type.</p> <note> <p>Only Amazon EFS and Amazon EC2 recovery points return BackupVaultName.</p> </note>',
        }),
    )
    .exactOptional(),
})

export type ListRecoveryPointsByResourceOutput = z.infer<
  typeof ListRecoveryPointsByResourceOutputSchema
>

export const ReportJobListSchema = z.array(ReportJobSchema)

export type ReportJobList = z.infer<typeof ReportJobListSchema>

export const ListReportJobsOutputSchema = z.object({
  ReportJobs: z
    .intersection(
      ReportJobListSchema,
      z.any().meta({ description: 'Details about your report jobs in JSON format.' }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'An identifier that was returned from the previous call to this operation, which can be used to return the next set of items in the list.',
        }),
    )
    .exactOptional(),
})

export type ListReportJobsOutput = z.infer<typeof ListReportJobsOutputSchema>

export const ReportPlanListSchema = z.array(ReportPlanSchema)

export type ReportPlanList = z.infer<typeof ReportPlanListSchema>

export const ListReportPlansOutputSchema = z.object({
  ReportPlans: z
    .intersection(
      ReportPlanListSchema,
      z
        .any()
        .meta({
          description:
            'A list of your report plans with detailed information for each plan. This information includes the Amazon Resource Name (ARN), report plan name, description, settings, delivery channel, deployment status, creation time, and last times the report plan attempted to and successfully ran.',
        }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'An identifier that was returned from the previous call to this operation, which can be used to return the next set of items in the list.',
        }),
    )
    .exactOptional(),
})

export type ListReportPlansOutput = z.infer<typeof ListReportPlansOutputSchema>

export const RestoreJobsListMemberSchema = z
  .object({
    AccountId: z
      .intersection(
        AccountIdSchema,
        z.any().meta({ description: 'The account ID that owns the restore job.' }),
      )
      .exactOptional(),
    RestoreJobId: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({ description: 'Uniquely identifies the job that restores a recovery point.' }),
      )
      .exactOptional(),
    RecoveryPointArn: z
      .intersection(
        ARNSchema,
        z
          .any()
          .meta({
            description:
              'An ARN that uniquely identifies a recovery point; for example, <code>arn:aws:backup:us-east-1:123456789012:recovery-point:1EB3B5E7-9EB0-435A-A80B-108B488B0D45</code>.',
          }),
      )
      .exactOptional(),
    CreationDate: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description:
              'The date and time a restore job is created, in Unix format and Coordinated Universal Time (UTC). The value of <code>CreationDate</code> is accurate to milliseconds. For example, the value 1516925490.087 represents Friday, January 26, 2018 12:11:30.087 AM.',
          }),
      )
      .exactOptional(),
    CompletionDate: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description:
              'The date and time a job to restore a recovery point is completed, in Unix format and Coordinated Universal Time (UTC). The value of <code>CompletionDate</code> is accurate to milliseconds. For example, the value 1516925490.087 represents Friday, January 26, 2018 12:11:30.087 AM.',
          }),
      )
      .exactOptional(),
    Status: z
      .intersection(
        RestoreJobStatusSchema,
        z
          .any()
          .meta({
            description:
              'A status code specifying the state of the job initiated by Backup to restore a recovery point.',
          }),
      )
      .exactOptional(),
    StatusMessage: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'A detailed message explaining the status of the job to restore a recovery point.',
          }),
      )
      .exactOptional(),
    PercentDone: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'Contains an estimated percentage complete of a job at the time the job status was queried.',
          }),
      )
      .exactOptional(),
    BackupSizeInBytes: z
      .intersection(
        LongSchema,
        z.any().meta({ description: 'The size, in bytes, of the restored resource.' }),
      )
      .exactOptional(),
    IamRoleArn: z
      .intersection(
        IAMRoleArnSchema,
        z
          .any()
          .meta({
            description:
              'Specifies the IAM role ARN used to create the target recovery point; for example, <code>arn:aws:iam::123456789012:role/S3Access</code>.',
          }),
      )
      .exactOptional(),
    ExpectedCompletionTimeMinutes: z
      .intersection(
        LongSchema,
        z
          .any()
          .meta({
            description:
              'The amount of time in minutes that a job restoring a recovery point is expected to take.',
          }),
      )
      .exactOptional(),
    CreatedResourceArn: z
      .intersection(
        ARNSchema,
        z
          .any()
          .meta({
            description:
              'An Amazon Resource Name (ARN) that uniquely identifies a resource. The format of the ARN depends on the resource type.',
          }),
      )
      .exactOptional(),
    ResourceType: z
      .intersection(
        ResourceTypeSchema,
        z
          .any()
          .meta({
            description:
              'The resource type of the listed restore jobs; for example, an Amazon Elastic Block Store (Amazon EBS) volume or an Amazon Relational Database Service (Amazon RDS) database. For Windows Volume Shadow Copy Service (VSS) backups, the only supported resource type is Amazon EC2.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Contains metadata about a restore job.' })

export type RestoreJobsListMember = z.infer<typeof RestoreJobsListMemberSchema>

export const RestoreJobsListSchema = z.array(RestoreJobsListMemberSchema)

export type RestoreJobsList = z.infer<typeof RestoreJobsListSchema>

export const ListRestoreJobsOutputSchema = z.object({
  RestoreJobs: z
    .intersection(
      RestoreJobsListSchema,
      z
        .any()
        .meta({
          description:
            'An array of objects that contain detailed information about jobs to restore saved resources.',
        }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The next item following a partial list of returned items. For example, if a request is made to return <code>maxResults</code> number of items, <code>NextToken</code> allows you to return more items in your list starting at the location pointed to by the next token.',
        }),
    )
    .exactOptional(),
})

export type ListRestoreJobsOutput = z.infer<typeof ListRestoreJobsOutputSchema>

export const ListTagsOutputSchema = z.object({
  NextToken: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The next item following a partial list of returned items. For example, if a request is made to return <code>maxResults</code> number of items, <code>NextToken</code> allows you to return more items in your list starting at the location pointed to by the next token.',
        }),
    )
    .exactOptional(),
  Tags: z
    .intersection(
      TagsSchema,
      z
        .any()
        .meta({
          description:
            'To help organize your resources, you can assign your own metadata to the resources you create. Each tag is a key-value pair.',
        }),
    )
    .exactOptional(),
})

export type ListTagsOutput = z.infer<typeof ListTagsOutputSchema>

export const StartBackupJobOutputSchema = z.object({
  BackupJobId: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({ description: 'Uniquely identifies a request to Backup to back up a resource.' }),
    )
    .exactOptional(),
  RecoveryPointArn: z
    .intersection(
      ARNSchema,
      z
        .any()
        .meta({
          description:
            '<p> <i>Note: This field is only returned for Amazon EFS and Advanced DynamoDB resources.</i> </p> <p>An ARN that uniquely identifies a recovery point; for example, <code>arn:aws:backup:us-east-1:123456789012:recovery-point:1EB3B5E7-9EB0-435A-A80B-108B488B0D45</code>.</p>',
        }),
    )
    .exactOptional(),
  CreationDate: z
    .intersection(
      TimestampSchema,
      z
        .any()
        .meta({
          description:
            'The date and time that a backup job is created, in Unix format and Coordinated Universal Time (UTC). The value of <code>CreationDate</code> is accurate to milliseconds. For example, the value 1516925490.087 represents Friday, January 26, 2018 12:11:30.087 AM.',
        }),
    )
    .exactOptional(),
  IsParent: z
    .intersection(
      BooleanSchema,
      z
        .any()
        .meta({
          description:
            'This is a returned boolean value indicating this is a parent (composite) backup job.',
        }),
    )
    .exactOptional(),
})

export type StartBackupJobOutput = z.infer<typeof StartBackupJobOutputSchema>

export const StartCopyJobOutputSchema = z.object({
  CopyJobId: z
    .intersection(StringSchema, z.any().meta({ description: 'Uniquely identifies a copy job.' }))
    .exactOptional(),
  CreationDate: z
    .intersection(
      TimestampSchema,
      z
        .any()
        .meta({
          description:
            'The date and time that a copy job is created, in Unix format and Coordinated Universal Time (UTC). The value of <code>CreationDate</code> is accurate to milliseconds. For example, the value 1516925490.087 represents Friday, January 26, 2018 12:11:30.087 AM.',
        }),
    )
    .exactOptional(),
  IsParent: z
    .intersection(
      BooleanSchema,
      z
        .any()
        .meta({
          description:
            'This is a returned boolean value indicating this is a parent (composite) copy job.',
        }),
    )
    .exactOptional(),
})

export type StartCopyJobOutput = z.infer<typeof StartCopyJobOutputSchema>

export const StartReportJobOutputSchema = z.object({
  ReportJobId: z
    .intersection(
      ReportJobIdSchema,
      z
        .any()
        .meta({
          description:
            'The identifier of the report job. A unique, randomly generated, Unicode, UTF-8 encoded string that is at most 1,024 bytes long. The report job ID cannot be edited.',
        }),
    )
    .exactOptional(),
})

export type StartReportJobOutput = z.infer<typeof StartReportJobOutputSchema>

export const RestoreJobIdSchema = z.string()

export type RestoreJobId = z.infer<typeof RestoreJobIdSchema>

export const StartRestoreJobOutputSchema = z.object({
  RestoreJobId: z
    .intersection(
      RestoreJobIdSchema,
      z.any().meta({ description: 'Uniquely identifies the job that restores a recovery point.' }),
    )
    .exactOptional(),
})

export type StartRestoreJobOutput = z.infer<typeof StartRestoreJobOutputSchema>

export const UpdateBackupPlanOutputSchema = z.object({
  BackupPlanId: z
    .intersection(StringSchema, z.any().meta({ description: 'Uniquely identifies a backup plan.' }))
    .exactOptional(),
  BackupPlanArn: z
    .intersection(
      ARNSchema,
      z
        .any()
        .meta({
          description:
            'An Amazon Resource Name (ARN) that uniquely identifies a backup plan; for example, <code>arn:aws:backup:us-east-1:123456789012:plan:8F81F553-3A74-4A3F-B93D-B3360DC80C50</code>.',
        }),
    )
    .exactOptional(),
  CreationDate: z
    .intersection(
      TimestampSchema,
      z
        .any()
        .meta({
          description:
            'The date and time a backup plan is created, in Unix format and Coordinated Universal Time (UTC). The value of <code>CreationDate</code> is accurate to milliseconds. For example, the value 1516925490.087 represents Friday, January 26, 2018 12:11:30.087 AM.',
        }),
    )
    .exactOptional(),
  VersionId: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'Unique, randomly generated, Unicode, UTF-8 encoded strings that are at most 1,024 bytes long. Version Ids cannot be edited.',
        }),
    )
    .exactOptional(),
  AdvancedBackupSettings: z
    .intersection(
      AdvancedBackupSettingsSchema,
      z
        .any()
        .meta({
          description: 'Contains a list of <code>BackupOptions</code> for each resource type.',
        }),
    )
    .exactOptional(),
})

export type UpdateBackupPlanOutput = z.infer<typeof UpdateBackupPlanOutputSchema>

export const UpdateFrameworkOutputSchema = z.object({
  FrameworkName: z
    .intersection(
      FrameworkNameSchema,
      z
        .any()
        .meta({
          description:
            'The unique name of a framework. This name is between 1 and 256 characters, starting with a letter, and consisting of letters (a-z, A-Z), numbers (0-9), and underscores (_).',
        }),
    )
    .exactOptional(),
  FrameworkArn: z
    .intersection(
      ARNSchema,
      z
        .any()
        .meta({
          description:
            'An Amazon Resource Name (ARN) that uniquely identifies a resource. The format of the ARN depends on the resource type.',
        }),
    )
    .exactOptional(),
  CreationTime: z
    .intersection(
      TimestampSchema,
      z
        .any()
        .meta({
          description:
            'The date and time that a framework is created, in ISO 8601 representation. The value of <code>CreationTime</code> is accurate to milliseconds. For example, 2020-07-10T15:00:00.000-08:00 represents the 10th of July 2020 at 3:00 PM 8 hours behind UTC.',
        }),
    )
    .exactOptional(),
})

export type UpdateFrameworkOutput = z.infer<typeof UpdateFrameworkOutputSchema>

export const UpdateRecoveryPointLifecycleOutputSchema = z.object({
  BackupVaultArn: z
    .intersection(
      ARNSchema,
      z
        .any()
        .meta({
          description:
            'An ARN that uniquely identifies a backup vault; for example, <code>arn:aws:backup:us-east-1:123456789012:vault:aBackupVault</code>.',
        }),
    )
    .exactOptional(),
  RecoveryPointArn: z
    .intersection(
      ARNSchema,
      z
        .any()
        .meta({
          description:
            'An Amazon Resource Name (ARN) that uniquely identifies a recovery point; for example, <code>arn:aws:backup:us-east-1:123456789012:recovery-point:1EB3B5E7-9EB0-435A-A80B-108B488B0D45</code>.',
        }),
    )
    .exactOptional(),
  Lifecycle: z
    .intersection(
      LifecycleSchema,
      z
        .any()
        .meta({
          description:
            '<p>The lifecycle defines when a protected resource is transitioned to cold storage and when it expires. Backup transitions and expires backups automatically according to the lifecycle that you define.</p> <p>Backups transitioned to cold storage must be stored in cold storage for a minimum of 90 days. Therefore, the “retention” setting must be 90 days greater than the “transition to cold after days” setting. The “transition to cold after days” setting cannot be changed after a backup has been transitioned to cold.</p> <p>Resource types that are able to be transitioned to cold storage are listed in the "Lifecycle to cold storage" section of the <a href="https://docs.aws.amazon.com/aws-backup/latest/devguide/whatisbackup.html#features-by-resource"> Feature availability by resource</a> table. Backup ignores this expression for other resource types.</p>',
        }),
    )
    .exactOptional(),
  CalculatedLifecycle: z
    .intersection(
      CalculatedLifecycleSchema,
      z
        .any()
        .meta({
          description:
            'A <code>CalculatedLifecycle</code> object containing <code>DeleteAt</code> and <code>MoveToColdStorageAt</code> timestamps.',
        }),
    )
    .exactOptional(),
})

export type UpdateRecoveryPointLifecycleOutput = z.infer<
  typeof UpdateRecoveryPointLifecycleOutputSchema
>

export const UpdateReportPlanOutputSchema = z.object({
  ReportPlanName: z
    .intersection(
      ReportPlanNameSchema,
      z.any().meta({ description: 'The unique name of the report plan.' }),
    )
    .exactOptional(),
  ReportPlanArn: z
    .intersection(
      ARNSchema,
      z
        .any()
        .meta({
          description:
            'An Amazon Resource Name (ARN) that uniquely identifies a resource. The format of the ARN depends on the resource type.',
        }),
    )
    .exactOptional(),
  CreationTime: z
    .intersection(
      TimestampSchema,
      z
        .any()
        .meta({
          description:
            'The date and time that a report plan is created, in Unix format and Coordinated Universal Time (UTC). The value of <code>CreationTime</code> is accurate to milliseconds. For example, the value 1516925490.087 represents Friday, January 26, 2018 12:11:30.087 AM.',
        }),
    )
    .exactOptional(),
})

export type UpdateReportPlanOutput = z.infer<typeof UpdateReportPlanOutputSchema>

export const BackupOptionKeySchema = z.string().regex(/^[a-zA-Z0-9\-\_\.]{1,50}$/)

export type BackupOptionKey = z.infer<typeof BackupOptionKeySchema>

export const BackupPlanInputSchema = z
  .object({
    BackupPlanName: z.intersection(
      BackupPlanNameSchema,
      z
        .any()
        .meta({
          description:
            "The display name of a backup plan. Must contain 1 to 50 alphanumeric or '-_.' characters.",
        }),
    ),
    Rules: z.intersection(
      BackupRulesInputSchema,
      z
        .any()
        .meta({
          description:
            'An array of <code>BackupRule</code> objects, each of which specifies a scheduled task that is used to back up a selection of resources.',
        }),
    ),
    AdvancedBackupSettings: z
      .intersection(
        AdvancedBackupSettingsSchema,
        z
          .any()
          .meta({
            description:
              'Specifies a list of <code>BackupOptions</code> for each resource type. These settings are only available for Windows Volume Shadow Copy Service (VSS) backup jobs.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Contains an optional backup plan display name and an array of <code>BackupRule</code> objects, each of which specifies a backup rule. Each rule in a backup plan is a separate scheduled task. ',
  })

export type BackupPlanInput = z.infer<typeof BackupPlanInputSchema>

export const CancelLegalHoldInputSchema = z.object({})

export type CancelLegalHoldInput = z.infer<typeof CancelLegalHoldInputSchema>

export const CreateBackupPlanInputSchema = z.object({
  BackupPlan: z.intersection(
    BackupPlanInputSchema,
    z
      .any()
      .meta({
        description:
          'Specifies the body of a backup plan. Includes a <code>BackupPlanName</code> and one or more sets of <code>Rules</code>.',
      }),
  ),
  BackupPlanTags: z
    .intersection(
      TagsSchema,
      z
        .any()
        .meta({
          description:
            'To help organize your resources, you can assign your own metadata to the resources that you create. Each tag is a key-value pair. The specified tags are assigned to all backups created with this plan.',
        }),
    )
    .exactOptional(),
  CreatorRequestId: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            "<p>Identifies the request and allows failed requests to be retried without the risk of running the operation twice. If the request includes a <code>CreatorRequestId</code> that matches an existing backup plan, that plan is returned. This parameter is optional.</p> <p>If used, this parameter must contain 1 to 50 alphanumeric or '-_.' characters.</p>",
        }),
    )
    .exactOptional(),
})

export type CreateBackupPlanInput = z.infer<typeof CreateBackupPlanInputSchema>

export const CreateBackupSelectionInputSchema = z.object({
  BackupSelection: z.intersection(
    BackupSelectionSchema,
    z
      .any()
      .meta({
        description:
          'Specifies the body of a request to assign a set of resources to a backup plan.',
      }),
  ),
  CreatorRequestId: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            "<p>A unique string that identifies the request and allows failed requests to be retried without the risk of running the operation twice. This parameter is optional.</p> <p>If used, this parameter must contain 1 to 50 alphanumeric or '-_.' characters.</p>",
        }),
    )
    .exactOptional(),
})

export type CreateBackupSelectionInput = z.infer<typeof CreateBackupSelectionInputSchema>

export const CreateBackupVaultInputSchema = z.object({
  BackupVaultTags: z
    .intersection(
      TagsSchema,
      z
        .any()
        .meta({
          description:
            'Metadata that you can assign to help organize the resources that you create. Each tag is a key-value pair.',
        }),
    )
    .exactOptional(),
  EncryptionKeyArn: z
    .intersection(
      ARNSchema,
      z
        .any()
        .meta({
          description:
            'The server-side encryption key that is used to protect your backups; for example, <code>arn:aws:kms:us-west-2:111122223333:key/1234abcd-12ab-34cd-56ef-1234567890ab</code>.',
        }),
    )
    .exactOptional(),
  CreatorRequestId: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            "<p>A unique string that identifies the request and allows failed requests to be retried without the risk of running the operation twice. This parameter is optional.</p> <p>If used, this parameter must contain 1 to 50 alphanumeric or '-_.' characters.</p>",
        }),
    )
    .exactOptional(),
})

export type CreateBackupVaultInput = z.infer<typeof CreateBackupVaultInputSchema>

export const CreateFrameworkInputSchema = z.object({
  FrameworkName: z.intersection(
    FrameworkNameSchema,
    z
      .any()
      .meta({
        description:
          'The unique name of the framework. The name must be between 1 and 256 characters, starting with a letter, and consisting of letters (a-z, A-Z), numbers (0-9), and underscores (_).',
      }),
  ),
  FrameworkDescription: z
    .intersection(
      FrameworkDescriptionSchema,
      z
        .any()
        .meta({
          description:
            'An optional description of the framework with a maximum of 1,024 characters.',
        }),
    )
    .exactOptional(),
  FrameworkControls: z.intersection(
    FrameworkControlsSchema,
    z
      .any()
      .meta({
        description:
          'A list of the controls that make up the framework. Each control in the list has a name, input parameters, and scope.',
      }),
  ),
  IdempotencyToken: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'A customer-chosen string that you can use to distinguish between otherwise identical calls to <code>CreateFrameworkInput</code>. Retrying a successful request with the same idempotency token results in a success message with no action taken.',
        }),
    )
    .exactOptional(),
  FrameworkTags: z
    .intersection(
      StringMapSchema,
      z
        .any()
        .meta({
          description:
            'Metadata that you can assign to help organize the frameworks that you create. Each tag is a key-value pair.',
        }),
    )
    .exactOptional(),
})

export type CreateFrameworkInput = z.infer<typeof CreateFrameworkInputSchema>

export const CreateLegalHoldInputSchema = z.object({
  Title: z.intersection(
    StringSchema,
    z.any().meta({ description: 'This is the string title of the legal hold.' }),
  ),
  Description: z.intersection(
    StringSchema,
    z.any().meta({ description: 'This is the string description of the legal hold.' }),
  ),
  IdempotencyToken: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'This is a user-chosen string used to distinguish between otherwise identical calls. Retrying a successful request with the same idempotency token results in a success message with no action taken.',
        }),
    )
    .exactOptional(),
  RecoveryPointSelection: z
    .intersection(
      RecoveryPointSelectionSchema,
      z
        .any()
        .meta({
          description:
            'This specifies criteria to assign a set of resources, such as resource types or backup vaults.',
        }),
    )
    .exactOptional(),
  Tags: z
    .intersection(
      TagsSchema,
      z
        .any()
        .meta({
          description:
            'Optional tags to include. A tag is a key-value pair you can use to manage, filter, and search for your resources. Allowed characters include UTF-8 letters, numbers, spaces, and the following characters: + - = . _ : /. ',
        }),
    )
    .exactOptional(),
})

export type CreateLegalHoldInput = z.infer<typeof CreateLegalHoldInputSchema>

export const CreateReportPlanInputSchema = z.object({
  ReportPlanName: z.intersection(
    ReportPlanNameSchema,
    z
      .any()
      .meta({
        description:
          'The unique name of the report plan. The name must be between 1 and 256 characters, starting with a letter, and consisting of letters (a-z, A-Z), numbers (0-9), and underscores (_).',
      }),
  ),
  ReportPlanDescription: z
    .intersection(
      ReportPlanDescriptionSchema,
      z
        .any()
        .meta({
          description:
            'An optional description of the report plan with a maximum of 1,024 characters.',
        }),
    )
    .exactOptional(),
  ReportDeliveryChannel: z.intersection(
    ReportDeliveryChannelSchema,
    z
      .any()
      .meta({
        description:
          'A structure that contains information about where and how to deliver your reports, specifically your Amazon S3 bucket name, S3 key prefix, and the formats of your reports.',
      }),
  ),
  ReportSetting: z.intersection(
    ReportSettingSchema,
    z
      .any()
      .meta({
        description:
          '<p>Identifies the report template for the report. Reports are built using a report template. The report templates are:</p> <p> <code>RESOURCE_COMPLIANCE_REPORT | CONTROL_COMPLIANCE_REPORT | BACKUP_JOB_REPORT | COPY_JOB_REPORT | RESTORE_JOB_REPORT</code> </p> <p>If the report template is <code>RESOURCE_COMPLIANCE_REPORT</code> or <code>CONTROL_COMPLIANCE_REPORT</code>, this API resource also describes the report coverage by Amazon Web Services Regions and frameworks.</p>',
      }),
  ),
  ReportPlanTags: z
    .intersection(
      StringMapSchema,
      z
        .any()
        .meta({
          description:
            'Metadata that you can assign to help organize the report plans that you create. Each tag is a key-value pair.',
        }),
    )
    .exactOptional(),
  IdempotencyToken: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'A customer-chosen string that you can use to distinguish between otherwise identical calls to <code>CreateReportPlanInput</code>. Retrying a successful request with the same idempotency token results in a success message with no action taken.',
        }),
    )
    .exactOptional(),
})

export type CreateReportPlanInput = z.infer<typeof CreateReportPlanInputSchema>

export const DeleteBackupPlanInputSchema = z.object({})

export type DeleteBackupPlanInput = z.infer<typeof DeleteBackupPlanInputSchema>

export const DeleteBackupSelectionInputSchema = z.object({})

export type DeleteBackupSelectionInput = z.infer<typeof DeleteBackupSelectionInputSchema>

export const DeleteBackupVaultAccessPolicyInputSchema = z.object({})

export type DeleteBackupVaultAccessPolicyInput = z.infer<
  typeof DeleteBackupVaultAccessPolicyInputSchema
>

export const DeleteBackupVaultInputSchema = z.object({})

export type DeleteBackupVaultInput = z.infer<typeof DeleteBackupVaultInputSchema>

export const DeleteBackupVaultLockConfigurationInputSchema = z.object({})

export type DeleteBackupVaultLockConfigurationInput = z.infer<
  typeof DeleteBackupVaultLockConfigurationInputSchema
>

export const DeleteBackupVaultNotificationsInputSchema = z.object({})

export type DeleteBackupVaultNotificationsInput = z.infer<
  typeof DeleteBackupVaultNotificationsInputSchema
>

export const DeleteFrameworkInputSchema = z.object({})

export type DeleteFrameworkInput = z.infer<typeof DeleteFrameworkInputSchema>

export const DeleteRecoveryPointInputSchema = z.object({})

export type DeleteRecoveryPointInput = z.infer<typeof DeleteRecoveryPointInputSchema>

export const DeleteReportPlanInputSchema = z.object({})

export type DeleteReportPlanInput = z.infer<typeof DeleteReportPlanInputSchema>

export const DescribeBackupJobInputSchema = z.object({})

export type DescribeBackupJobInput = z.infer<typeof DescribeBackupJobInputSchema>

export const DescribeBackupVaultInputSchema = z.object({})

export type DescribeBackupVaultInput = z.infer<typeof DescribeBackupVaultInputSchema>

export const DescribeCopyJobInputSchema = z.object({})

export type DescribeCopyJobInput = z.infer<typeof DescribeCopyJobInputSchema>

export const DescribeFrameworkInputSchema = z.object({})

export type DescribeFrameworkInput = z.infer<typeof DescribeFrameworkInputSchema>

export const DescribeGlobalSettingsInputSchema = z.object({})

export type DescribeGlobalSettingsInput = z.infer<typeof DescribeGlobalSettingsInputSchema>

export const DescribeProtectedResourceInputSchema = z.object({})

export type DescribeProtectedResourceInput = z.infer<typeof DescribeProtectedResourceInputSchema>

export const DescribeRecoveryPointInputSchema = z.object({})

export type DescribeRecoveryPointInput = z.infer<typeof DescribeRecoveryPointInputSchema>

export const DescribeRegionSettingsInputSchema = z.object({})

export type DescribeRegionSettingsInput = z.infer<typeof DescribeRegionSettingsInputSchema>

export const DescribeReportJobInputSchema = z.object({})

export type DescribeReportJobInput = z.infer<typeof DescribeReportJobInputSchema>

export const DescribeReportPlanInputSchema = z.object({})

export type DescribeReportPlanInput = z.infer<typeof DescribeReportPlanInputSchema>

export const DescribeRestoreJobInputSchema = z.object({})

export type DescribeRestoreJobInput = z.infer<typeof DescribeRestoreJobInputSchema>

export const DisassociateRecoveryPointFromParentInputSchema = z.object({})

export type DisassociateRecoveryPointFromParentInput = z.infer<
  typeof DisassociateRecoveryPointFromParentInputSchema
>

export const DisassociateRecoveryPointInputSchema = z.object({})

export type DisassociateRecoveryPointInput = z.infer<typeof DisassociateRecoveryPointInputSchema>

export const ExportBackupPlanTemplateInputSchema = z.object({})

export type ExportBackupPlanTemplateInput = z.infer<typeof ExportBackupPlanTemplateInputSchema>

export const GetBackupPlanFromJSONInputSchema = z.object({
  BackupPlanTemplateJson: z.intersection(
    StringSchema,
    z.any().meta({ description: 'A customer-supplied backup plan document in JSON format.' }),
  ),
})

export type GetBackupPlanFromJSONInput = z.infer<typeof GetBackupPlanFromJSONInputSchema>

export const GetBackupPlanFromTemplateInputSchema = z.object({})

export type GetBackupPlanFromTemplateInput = z.infer<typeof GetBackupPlanFromTemplateInputSchema>

export const GetBackupPlanInputSchema = z.object({})

export type GetBackupPlanInput = z.infer<typeof GetBackupPlanInputSchema>

export const GetBackupSelectionInputSchema = z.object({})

export type GetBackupSelectionInput = z.infer<typeof GetBackupSelectionInputSchema>

export const GetBackupVaultAccessPolicyInputSchema = z.object({})

export type GetBackupVaultAccessPolicyInput = z.infer<typeof GetBackupVaultAccessPolicyInputSchema>

export const GetBackupVaultNotificationsInputSchema = z.object({})

export type GetBackupVaultNotificationsInput = z.infer<
  typeof GetBackupVaultNotificationsInputSchema
>

export const GetLegalHoldInputSchema = z.object({})

export type GetLegalHoldInput = z.infer<typeof GetLegalHoldInputSchema>

export const GetRecoveryPointRestoreMetadataInputSchema = z.object({})

export type GetRecoveryPointRestoreMetadataInput = z.infer<
  typeof GetRecoveryPointRestoreMetadataInputSchema
>

export const GlobalSettingsNameSchema = z.string()

export type GlobalSettingsName = z.infer<typeof GlobalSettingsNameSchema>

export const MaxResultsSchema = z.int().min(1).max(1000)

export type MaxResults = z.infer<typeof MaxResultsSchema>

export const ListBackupJobsInputSchema = z.object({})

export type ListBackupJobsInput = z.infer<typeof ListBackupJobsInputSchema>

export const ListBackupPlanTemplatesInputSchema = z.object({})

export type ListBackupPlanTemplatesInput = z.infer<typeof ListBackupPlanTemplatesInputSchema>

export const ListBackupPlanVersionsInputSchema = z.object({})

export type ListBackupPlanVersionsInput = z.infer<typeof ListBackupPlanVersionsInputSchema>

export const ListBackupPlansInputSchema = z.object({})

export type ListBackupPlansInput = z.infer<typeof ListBackupPlansInputSchema>

export const ListBackupSelectionsInputSchema = z.object({})

export type ListBackupSelectionsInput = z.infer<typeof ListBackupSelectionsInputSchema>

export const ListBackupVaultsInputSchema = z.object({})

export type ListBackupVaultsInput = z.infer<typeof ListBackupVaultsInputSchema>

export const ListCopyJobsInputSchema = z.object({})

export type ListCopyJobsInput = z.infer<typeof ListCopyJobsInputSchema>

export const MaxFrameworkInputsSchema = z.int().min(1).max(1000)

export type MaxFrameworkInputs = z.infer<typeof MaxFrameworkInputsSchema>

export const ListFrameworksInputSchema = z.object({})

export type ListFrameworksInput = z.infer<typeof ListFrameworksInputSchema>

export const ListLegalHoldsInputSchema = z.object({})

export type ListLegalHoldsInput = z.infer<typeof ListLegalHoldsInputSchema>

export const ListProtectedResourcesInputSchema = z.object({})

export type ListProtectedResourcesInput = z.infer<typeof ListProtectedResourcesInputSchema>

export const ListRecoveryPointsByBackupVaultInputSchema = z.object({})

export type ListRecoveryPointsByBackupVaultInput = z.infer<
  typeof ListRecoveryPointsByBackupVaultInputSchema
>

export const ListRecoveryPointsByLegalHoldInputSchema = z.object({})

export type ListRecoveryPointsByLegalHoldInput = z.infer<
  typeof ListRecoveryPointsByLegalHoldInputSchema
>

export const ListRecoveryPointsByResourceInputSchema = z.object({})

export type ListRecoveryPointsByResourceInput = z.infer<
  typeof ListRecoveryPointsByResourceInputSchema
>

export const ListReportJobsInputSchema = z.object({})

export type ListReportJobsInput = z.infer<typeof ListReportJobsInputSchema>

export const ListReportPlansInputSchema = z.object({})

export type ListReportPlansInput = z.infer<typeof ListReportPlansInputSchema>

export const ListRestoreJobsInputSchema = z.object({})

export type ListRestoreJobsInput = z.infer<typeof ListRestoreJobsInputSchema>

export const ListTagsInputSchema = z.object({})

export type ListTagsInput = z.infer<typeof ListTagsInputSchema>

export const MetadataKeySchema = z.string()

export type MetadataKey = z.infer<typeof MetadataKeySchema>

export const PutBackupVaultAccessPolicyInputSchema = z.object({
  Policy: z
    .intersection(
      IAMPolicySchema,
      z.any().meta({ description: 'The backup vault access policy document in JSON format.' }),
    )
    .exactOptional(),
})

export type PutBackupVaultAccessPolicyInput = z.infer<typeof PutBackupVaultAccessPolicyInputSchema>

export const PutBackupVaultLockConfigurationInputSchema = z.object({
  MinRetentionDays: z
    .intersection(
      LongSchema,
      z
        .any()
        .meta({
          description:
            "<p>The Backup Vault Lock configuration that specifies the minimum retention period that the vault retains its recovery points. This setting can be useful if, for example, your organization's policies require you to retain certain data for at least seven years (2555 days).</p> <p>If this parameter is not specified, Vault Lock will not enforce a minimum retention period.</p> <p>If this parameter is specified, any backup or copy job to the vault must have a lifecycle policy with a retention period equal to or longer than the minimum retention period. If the job's retention period is shorter than that minimum retention period, then the vault fails that backup or copy job, and you should either modify your lifecycle settings or use a different vault. The shortest minimum retention period you can specify is 1 day. Recovery points already saved in the vault prior to Vault Lock are not affected.</p>",
        }),
    )
    .exactOptional(),
  MaxRetentionDays: z
    .intersection(
      LongSchema,
      z
        .any()
        .meta({
          description:
            "<p>The Backup Vault Lock configuration that specifies the maximum retention period that the vault retains its recovery points. This setting can be useful if, for example, your organization's policies require you to destroy certain data after retaining it for four years (1460 days).</p> <p>If this parameter is not included, Vault Lock does not enforce a maximum retention period on the recovery points in the vault. If this parameter is included without a value, Vault Lock will not enforce a maximum retention period.</p> <p>If this parameter is specified, any backup or copy job to the vault must have a lifecycle policy with a retention period equal to or shorter than the maximum retention period. If the job's retention period is longer than that maximum retention period, then the vault fails the backup or copy job, and you should either modify your lifecycle settings or use a different vault. The longest maximum retention period you can specify is 36500 days (approximately 100 years). Recovery points already saved in the vault prior to Vault Lock are not affected.</p>",
        }),
    )
    .exactOptional(),
  ChangeableForDays: z
    .intersection(
      LongSchema,
      z
        .any()
        .meta({
          description:
            '<p>The Backup Vault Lock configuration that specifies the number of days before the lock date. For example, setting <code>ChangeableForDays</code> to 30 on Jan. 1, 2022 at 8pm UTC will set the lock date to Jan. 31, 2022 at 8pm UTC.</p> <p>Backup enforces a 72-hour cooling-off period before Vault Lock takes effect and becomes immutable. Therefore, you must set <code>ChangeableForDays</code> to 3 or greater.</p> <p>Before the lock date, you can delete Vault Lock from the vault using <code>DeleteBackupVaultLockConfiguration</code> or change the Vault Lock configuration using <code>PutBackupVaultLockConfiguration</code>. On and after the lock date, the Vault Lock becomes immutable and cannot be changed or deleted.</p> <p>If this parameter is not specified, you can delete Vault Lock from the vault using <code>DeleteBackupVaultLockConfiguration</code> or change the Vault Lock configuration using <code>PutBackupVaultLockConfiguration</code> at any time.</p>',
        }),
    )
    .exactOptional(),
})

export type PutBackupVaultLockConfigurationInput = z.infer<
  typeof PutBackupVaultLockConfigurationInputSchema
>

export const PutBackupVaultNotificationsInputSchema = z.object({
  SNSTopicArn: z.intersection(
    ARNSchema,
    z
      .any()
      .meta({
        description:
          'The Amazon Resource Name (ARN) that specifies the topic for a backup vault’s events; for example, <code>arn:aws:sns:us-west-2:111122223333:MyVaultTopic</code>.',
      }),
  ),
  BackupVaultEvents: z.intersection(
    BackupVaultEventsSchema,
    z
      .any()
      .meta({
        description:
          '<p>An array of events that indicate the status of jobs to back up resources to the backup vault.</p> <p>For common use cases and code samples, see <a href="https://docs.aws.amazon.com/aws-backup/latest/devguide/sns-notifications.html">Using Amazon SNS to track Backup events</a>.</p> <p>The following events are supported:</p> <ul> <li> <p> <code>BACKUP_JOB_STARTED</code> | <code>BACKUP_JOB_COMPLETED</code> </p> </li> <li> <p> <code>COPY_JOB_STARTED</code> | <code>COPY_JOB_SUCCESSFUL</code> | <code>COPY_JOB_FAILED</code> </p> </li> <li> <p> <code>RESTORE_JOB_STARTED</code> | <code>RESTORE_JOB_COMPLETED</code> | <code>RECOVERY_POINT_MODIFIED</code> </p> </li> <li> <p> <code>S3_BACKUP_OBJECT_FAILED</code> | <code>S3_RESTORE_OBJECT_FAILED</code> </p> </li> </ul> <note> <p>The list below shows items that are deprecated events (for reference) and are no longer in use. They are no longer supported and will not return statuses or notifications. Refer to the list above for current supported events.</p> </note>',
      }),
  ),
})

export type PutBackupVaultNotificationsInput = z.infer<
  typeof PutBackupVaultNotificationsInputSchema
>

export const StartBackupJobInputSchema = z.object({
  BackupVaultName: z.intersection(
    BackupVaultNameSchema,
    z
      .any()
      .meta({
        description:
          'The name of a logical container where backups are stored. Backup vaults are identified by names that are unique to the account used to create them and the Amazon Web Services Region where they are created. They consist of lowercase letters, numbers, and hyphens.',
      }),
  ),
  ResourceArn: z.intersection(
    ARNSchema,
    z
      .any()
      .meta({
        description:
          'An Amazon Resource Name (ARN) that uniquely identifies a resource. The format of the ARN depends on the resource type.',
      }),
  ),
  IamRoleArn: z.intersection(
    IAMRoleArnSchema,
    z
      .any()
      .meta({
        description:
          'Specifies the IAM role ARN used to create the target recovery point; for example, <code>arn:aws:iam::123456789012:role/S3Access</code>.',
      }),
  ),
  IdempotencyToken: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'A customer-chosen string that you can use to distinguish between otherwise identical calls to <code>StartBackupJob</code>. Retrying a successful request with the same idempotency token results in a success message with no action taken.',
        }),
    )
    .exactOptional(),
  StartWindowMinutes: z
    .intersection(
      WindowMinutesSchema,
      z
        .any()
        .meta({
          description:
            "A value in minutes after a backup is scheduled before a job will be canceled if it doesn't start successfully. This value is optional, and the default is 8 hours. If this value is included, it must be at least 60 minutes to avoid errors.",
        }),
    )
    .exactOptional(),
  CompleteWindowMinutes: z
    .intersection(
      WindowMinutesSchema,
      z
        .any()
        .meta({
          description:
            'A value in minutes during which a successfully started backup must complete, or else Backup will cancel the job. This value is optional. This value begins counting down from when the backup was scheduled. It does not add additional time for <code>StartWindowMinutes</code>, or if the backup started later than scheduled.',
        }),
    )
    .exactOptional(),
  Lifecycle: z
    .intersection(
      LifecycleSchema,
      z
        .any()
        .meta({
          description:
            '<p>The lifecycle defines when a protected resource is transitioned to cold storage and when it expires. Backup will transition and expire backups automatically according to the lifecycle that you define. </p> <p>Backups transitioned to cold storage must be stored in cold storage for a minimum of 90 days. Therefore, the “retention” setting must be 90 days greater than the “transition to cold after days” setting. The “transition to cold after days” setting cannot be changed after a backup has been transitioned to cold. </p> <p>Resource types that are able to be transitioned to cold storage are listed in the "Lifecycle to cold storage" section of the <a href="https://docs.aws.amazon.com/aws-backup/latest/devguide/whatisbackup.html#features-by-resource"> Feature availability by resource</a> table. Backup ignores this expression for other resource types.</p>',
        }),
    )
    .exactOptional(),
  RecoveryPointTags: z
    .intersection(
      TagsSchema,
      z
        .any()
        .meta({
          description:
            'To help organize your resources, you can assign your own metadata to the resources that you create. Each tag is a key-value pair.',
        }),
    )
    .exactOptional(),
  BackupOptions: z
    .intersection(
      BackupOptionsSchema,
      z
        .any()
        .meta({
          description:
            '<p>Specifies the backup option for a selected resource. This option is only available for Windows Volume Shadow Copy Service (VSS) backup jobs.</p> <p>Valid values: Set to <code>"WindowsVSS":"enabled"</code> to enable the <code>WindowsVSS</code> backup option and create a Windows VSS backup. Set to <code>"WindowsVSS""disabled"</code> to create a regular backup. The <code>WindowsVSS</code> option is not enabled by default.</p>',
        }),
    )
    .exactOptional(),
})

export type StartBackupJobInput = z.infer<typeof StartBackupJobInputSchema>

export const StartCopyJobInputSchema = z.object({
  RecoveryPointArn: z.intersection(
    ARNSchema,
    z
      .any()
      .meta({
        description:
          'An ARN that uniquely identifies a recovery point to use for the copy job; for example, arn:aws:backup:us-east-1:123456789012:recovery-point:1EB3B5E7-9EB0-435A-A80B-108B488B0D45. ',
      }),
  ),
  SourceBackupVaultName: z.intersection(
    BackupVaultNameSchema,
    z
      .any()
      .meta({
        description:
          'The name of a logical source container where backups are stored. Backup vaults are identified by names that are unique to the account used to create them and the Amazon Web Services Region where they are created. They consist of lowercase letters, numbers, and hyphens.',
      }),
  ),
  DestinationBackupVaultArn: z.intersection(
    ARNSchema,
    z
      .any()
      .meta({
        description:
          'An Amazon Resource Name (ARN) that uniquely identifies a destination backup vault to copy to; for example, <code>arn:aws:backup:us-east-1:123456789012:vault:aBackupVault</code>.',
      }),
  ),
  IamRoleArn: z.intersection(
    IAMRoleArnSchema,
    z
      .any()
      .meta({
        description:
          'Specifies the IAM role ARN used to copy the target recovery point; for example, <code>arn:aws:iam::123456789012:role/S3Access</code>.',
      }),
  ),
  IdempotencyToken: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'A customer-chosen string that you can use to distinguish between otherwise identical calls to <code>StartCopyJob</code>. Retrying a successful request with the same idempotency token results in a success message with no action taken.',
        }),
    )
    .exactOptional(),
  Lifecycle: LifecycleSchema.exactOptional(),
})

export type StartCopyJobInput = z.infer<typeof StartCopyJobInputSchema>

export const StartReportJobInputSchema = z.object({
  IdempotencyToken: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'A customer-chosen string that you can use to distinguish between otherwise identical calls to <code>StartReportJobInput</code>. Retrying a successful request with the same idempotency token results in a success message with no action taken.',
        }),
    )
    .exactOptional(),
})

export type StartReportJobInput = z.infer<typeof StartReportJobInputSchema>

export const StartRestoreJobInputSchema = z.object({
  RecoveryPointArn: z.intersection(
    ARNSchema,
    z
      .any()
      .meta({
        description:
          'An ARN that uniquely identifies a recovery point; for example, <code>arn:aws:backup:us-east-1:123456789012:recovery-point:1EB3B5E7-9EB0-435A-A80B-108B488B0D45</code>.',
      }),
  ),
  Metadata: z.intersection(
    MetadataSchema,
    z
      .any()
      .meta({
        description:
          '<p>A set of metadata key-value pairs. Contains information, such as a resource name, required to restore a recovery point.</p> <p> You can get configuration metadata about a resource at the time it was backed up by calling <code>GetRecoveryPointRestoreMetadata</code>. However, values in addition to those provided by <code>GetRecoveryPointRestoreMetadata</code> might be required to restore a resource. For example, you might need to provide a new resource name if the original already exists.</p> <p>You need to specify specific metadata to restore an Amazon Elastic File System (Amazon EFS) instance:</p> <ul> <li> <p> <code>file-system-id</code>: The ID of the Amazon EFS file system that is backed up by Backup. Returned in <code>GetRecoveryPointRestoreMetadata</code>.</p> </li> <li> <p> <code>Encrypted</code>: A Boolean value that, if true, specifies that the file system is encrypted. If <code>KmsKeyId</code> is specified, <code>Encrypted</code> must be set to <code>true</code>.</p> </li> <li> <p> <code>KmsKeyId</code>: Specifies the Amazon Web Services KMS key that is used to encrypt the restored file system. You can specify a key from another Amazon Web Services account provided that key it is properly shared with your account via Amazon Web Services KMS.</p> </li> <li> <p> <code>PerformanceMode</code>: Specifies the throughput mode of the file system.</p> </li> <li> <p> <code>CreationToken</code>: A user-supplied value that ensures the uniqueness (idempotency) of the request.</p> </li> <li> <p> <code>newFileSystem</code>: A Boolean value that, if true, specifies that the recovery point is restored to a new Amazon EFS file system.</p> </li> <li> <p> <code>ItemsToRestore</code>: An array of one to five strings where each string is a file path. Use <code>ItemsToRestore</code> to restore specific files or directories rather than the entire file system. This parameter is optional. For example, <code>"itemsToRestore":"[\\"/my.test\\"]"</code>.</p> </li> </ul>',
      }),
  ),
  IamRoleArn: z
    .intersection(
      IAMRoleArnSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Resource Name (ARN) of the IAM role that Backup uses to create the target resource; for example: <code>arn:aws:iam::123456789012:role/S3Access</code>.',
        }),
    )
    .exactOptional(),
  IdempotencyToken: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'A customer-chosen string that you can use to distinguish between otherwise identical calls to <code>StartRestoreJob</code>. Retrying a successful request with the same idempotency token results in a success message with no action taken.',
        }),
    )
    .exactOptional(),
  ResourceType: z
    .intersection(
      ResourceTypeSchema,
      z
        .any()
        .meta({
          description:
            '<p>Starts a job to restore a recovery point for one of the following resources:</p> <ul> <li> <p> <code>Aurora</code> for Amazon Aurora</p> </li> <li> <p> <code>DocumentDB</code> for Amazon DocumentDB (with MongoDB compatibility)</p> </li> <li> <p> <code>DynamoDB</code> for Amazon DynamoDB</p> </li> <li> <p> <code>EBS</code> for Amazon Elastic Block Store</p> </li> <li> <p> <code>EC2</code> for Amazon Elastic Compute Cloud</p> </li> <li> <p> <code>EFS</code> for Amazon Elastic File System</p> </li> <li> <p> <code>FSx</code> for Amazon FSx</p> </li> <li> <p> <code>Neptune</code> for Amazon Neptune</p> </li> <li> <p> <code>RDS</code> for Amazon Relational Database Service</p> </li> <li> <p> <code>Storage Gateway</code> for Storage Gateway</p> </li> <li> <p> <code>S3</code> for Amazon S3</p> </li> <li> <p> <code>VirtualMachine</code> for virtual machines</p> </li> </ul>',
        }),
    )
    .exactOptional(),
})

export type StartRestoreJobInput = z.infer<typeof StartRestoreJobInputSchema>

export const StopBackupJobInputSchema = z.object({})

export type StopBackupJobInput = z.infer<typeof StopBackupJobInputSchema>

export const TagKeySchema = z.string()

export type TagKey = z.infer<typeof TagKeySchema>

export const TagKeyListSchema = z.array(StringSchema)

export type TagKeyList = z.infer<typeof TagKeyListSchema>

export const TagResourceInputSchema = z.object({
  Tags: z.intersection(
    TagsSchema,
    z
      .any()
      .meta({
        description:
          'Key-value pairs that are used to help organize your resources. You can assign your own metadata to the resources you create. For clarity, this is the structure to assign tags: <code>[{"Key":"string","Value":"string"}]</code>.',
      }),
  ),
})

export type TagResourceInput = z.infer<typeof TagResourceInputSchema>

export const UntagResourceInputSchema = z.object({
  TagKeyList: z.intersection(
    TagKeyListSchema,
    z
      .any()
      .meta({
        description: 'A list of keys to identify which key-value tags to remove from a resource.',
      }),
  ),
})

export type UntagResourceInput = z.infer<typeof UntagResourceInputSchema>

export const UpdateBackupPlanInputSchema = z.object({
  BackupPlan: z.intersection(
    BackupPlanInputSchema,
    z
      .any()
      .meta({
        description:
          'Specifies the body of a backup plan. Includes a <code>BackupPlanName</code> and one or more sets of <code>Rules</code>.',
      }),
  ),
})

export type UpdateBackupPlanInput = z.infer<typeof UpdateBackupPlanInputSchema>

export const UpdateFrameworkInputSchema = z.object({
  FrameworkDescription: z
    .intersection(
      FrameworkDescriptionSchema,
      z
        .any()
        .meta({
          description: 'An optional description of the framework with a maximum 1,024 characters.',
        }),
    )
    .exactOptional(),
  FrameworkControls: z
    .intersection(
      FrameworkControlsSchema,
      z
        .any()
        .meta({
          description:
            'A list of the controls that make up the framework. Each control in the list has a name, input parameters, and scope.',
        }),
    )
    .exactOptional(),
  IdempotencyToken: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'A customer-chosen string that you can use to distinguish between otherwise identical calls to <code>UpdateFrameworkInput</code>. Retrying a successful request with the same idempotency token results in a success message with no action taken.',
        }),
    )
    .exactOptional(),
})

export type UpdateFrameworkInput = z.infer<typeof UpdateFrameworkInputSchema>

export const UpdateGlobalSettingsInputSchema = z.object({
  GlobalSettings: z
    .intersection(
      GlobalSettingsSchema,
      z
        .any()
        .meta({
          description:
            'A value for <code>isCrossAccountBackupEnabled</code> and a Region. Example: <code>update-global-settings --global-settings isCrossAccountBackupEnabled=false --region us-west-2</code>.',
        }),
    )
    .exactOptional(),
})

export type UpdateGlobalSettingsInput = z.infer<typeof UpdateGlobalSettingsInputSchema>

export const UpdateRecoveryPointLifecycleInputSchema = z.object({
  Lifecycle: z
    .intersection(
      LifecycleSchema,
      z
        .any()
        .meta({
          description:
            '<p>The lifecycle defines when a protected resource is transitioned to cold storage and when it expires. Backup transitions and expires backups automatically according to the lifecycle that you define. </p> <p>Backups transitioned to cold storage must be stored in cold storage for a minimum of 90 days. Therefore, the “retention” setting must be 90 days greater than the “transition to cold after days” setting. The “transition to cold after days” setting cannot be changed after a backup has been transitioned to cold. </p>',
        }),
    )
    .exactOptional(),
})

export type UpdateRecoveryPointLifecycleInput = z.infer<
  typeof UpdateRecoveryPointLifecycleInputSchema
>

export const UpdateRegionSettingsInputSchema = z.object({
  ResourceTypeOptInPreference: z
    .intersection(
      ResourceTypeOptInPreferenceSchema,
      z
        .any()
        .meta({
          description:
            'Updates the list of services along with the opt-in preferences for the Region.',
        }),
    )
    .exactOptional(),
  ResourceTypeManagementPreference: z
    .intersection(
      ResourceTypeManagementPreferenceSchema,
      z
        .any()
        .meta({
          description:
            'Enables or disables full Backup management of backups for a resource type. To enable full Backup management for DynamoDB along with <a href="https://docs.aws.amazon.com/aws-backup/latest/devguide/advanced-ddb-backup.html"> Backup\'s advanced DynamoDB backup features</a>, follow the procedure to <a href="https://docs.aws.amazon.com/aws-backup/latest/devguide/advanced-ddb-backup.html#advanced-ddb-backup-enable-cli"> enable advanced DynamoDB backup programmatically</a>.',
        }),
    )
    .exactOptional(),
})

export type UpdateRegionSettingsInput = z.infer<typeof UpdateRegionSettingsInputSchema>

export const UpdateReportPlanInputSchema = z.object({
  ReportPlanDescription: z
    .intersection(
      ReportPlanDescriptionSchema,
      z
        .any()
        .meta({
          description:
            'An optional description of the report plan with a maximum 1,024 characters.',
        }),
    )
    .exactOptional(),
  ReportDeliveryChannel: z
    .intersection(
      ReportDeliveryChannelSchema,
      z
        .any()
        .meta({
          description:
            'A structure that contains information about where to deliver your reports, specifically your Amazon S3 bucket name, S3 key prefix, and the formats of your reports.',
        }),
    )
    .exactOptional(),
  ReportSetting: z
    .intersection(
      ReportSettingSchema,
      z
        .any()
        .meta({
          description:
            '<p>Identifies the report template for the report. Reports are built using a report template. The report templates are:</p> <p> <code>RESOURCE_COMPLIANCE_REPORT | CONTROL_COMPLIANCE_REPORT | BACKUP_JOB_REPORT | COPY_JOB_REPORT | RESTORE_JOB_REPORT</code> </p> <p>If the report template is <code>RESOURCE_COMPLIANCE_REPORT</code> or <code>CONTROL_COMPLIANCE_REPORT</code>, this API resource also describes the report coverage by Amazon Web Services Regions and frameworks.</p>',
        }),
    )
    .exactOptional(),
  IdempotencyToken: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'A customer-chosen string that you can use to distinguish between otherwise identical calls to <code>UpdateReportPlanInput</code>. Retrying a successful request with the same idempotency token results in a success message with no action taken.',
        }),
    )
    .exactOptional(),
})

export type UpdateReportPlanInput = z.infer<typeof UpdateReportPlanInputSchema>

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

export const deleteLegalHoldsLegalHoldIdCancelDescriptionHandler = defineHandler({
  param: z.object({ legalHoldId: z.string() }),
  query: z.object({
    cancelDescription: z.string(),
    retainRecordInDays: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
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
  response: CancelLegalHoldOutputSchema,
})

export const getLegalHoldsIndexHandler = defineHandler({
  query: z.object({
    nextToken: z.string().exactOptional(),
    maxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(1000),
      )
      .exactOptional(),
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
  }),
  response: ListLegalHoldsOutputSchema,
})

export const postLegalHoldsIndexHandler = defineHandler({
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
    Title: z.string().meta({ description: 'This is the string title of the legal hold.' }),
    Description: z
      .string()
      .meta({ description: 'This is the string description of the legal hold.' }),
    IdempotencyToken: z
      .string()
      .meta({
        description:
          'This is a user-chosen string used to distinguish between otherwise identical calls. Retrying a successful request with the same idempotency token results in a success message with no action taken.',
      })
      .exactOptional(),
    RecoveryPointSelection: z
      .object({
        VaultNames: z
          .intersection(
            VaultNamesSchema,
            z
              .any()
              .meta({
                description:
                  'These are the names of the vaults in which the selected recovery points are contained.',
              }),
          )
          .exactOptional(),
        ResourceIdentifiers: z
          .intersection(
            ResourceIdentifiersSchema,
            z
              .any()
              .meta({
                description:
                  'These are the resources included in the resource selection (including type of resources and vaults).',
              }),
          )
          .exactOptional(),
        DateRange: DateRangeSchema.exactOptional(),
      })
      .meta({
        description:
          'This specifies criteria to assign a set of resources, such as resource types or backup vaults.',
      })
      .exactOptional(),
    Tags: z
      .record(z.string(), TagValueSchema)
      .meta({
        description:
          'Optional tags to include. A tag is a key-value pair you can use to manage, filter, and search for your resources. Allowed characters include UTF-8 letters, numbers, spaces, and the following characters: + - = . _ : /. ',
      })
      .exactOptional(),
  }),
  response: CreateLegalHoldOutputSchema,
})

export const getLegalHoldsLegalHoldIdIndexHandler = defineHandler({
  param: z.object({ legalHoldId: z.string() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: GetLegalHoldOutputSchema,
})

export const getLegalHoldsLegalHoldIdRecoveryPointsHandler = defineHandler({
  param: z.object({ legalHoldId: z.string() }),
  query: z.object({
    nextToken: z.string().exactOptional(),
    maxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(1000),
      )
      .exactOptional(),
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
  }),
  response: ListRecoveryPointsByLegalHoldOutputSchema,
})

export const getBackupPlansIndexHandler = defineHandler({
  query: z.object({
    nextToken: z.string().exactOptional(),
    maxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(1000),
      )
      .exactOptional(),
    includeDeleted: z.stringbool().exactOptional(),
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
  }),
  response: ListBackupPlansOutputSchema,
})

export const putBackupPlansIndexHandler = defineHandler({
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
    BackupPlan: z
      .object({
        BackupPlanName: z
          .intersection(
            BackupPlanNameSchema,
            z
              .any()
              .meta({
                description:
                  "The display name of a backup plan. Must contain 1 to 50 alphanumeric or '-_.' characters.",
              }),
          )
          .exactOptional(),
        Rules: z
          .intersection(
            BackupRulesInputSchema,
            z
              .any()
              .meta({
                description:
                  'An array of <code>BackupRule</code> objects, each of which specifies a scheduled task that is used to back up a selection of resources.',
              }),
          )
          .exactOptional(),
        AdvancedBackupSettings: z
          .intersection(
            AdvancedBackupSettingsSchema,
            z
              .any()
              .meta({
                description:
                  'Specifies a list of <code>BackupOptions</code> for each resource type. These settings are only available for Windows Volume Shadow Copy Service (VSS) backup jobs.',
              }),
          )
          .exactOptional(),
      })
      .meta({
        description:
          'Contains an optional backup plan display name and an array of <code>BackupRule</code> objects, each of which specifies a backup rule. Each rule in a backup plan is a separate scheduled task. ',
      }),
    BackupPlanTags: z
      .record(z.string(), TagValueSchema)
      .meta({
        description:
          'To help organize your resources, you can assign your own metadata to the resources that you create. Each tag is a key-value pair. The specified tags are assigned to all backups created with this plan.',
      })
      .exactOptional(),
    CreatorRequestId: z
      .string()
      .meta({
        description:
          "<p>Identifies the request and allows failed requests to be retried without the risk of running the operation twice. If the request includes a <code>CreatorRequestId</code> that matches an existing backup plan, that plan is returned. This parameter is optional.</p> <p>If used, this parameter must contain 1 to 50 alphanumeric or '-_.' characters.</p>",
      })
      .exactOptional(),
  }),
  response: CreateBackupPlanOutputSchema,
})

export const getBackupPlansBackupPlanIdSelectionsIndexHandler = defineHandler({
  param: z.object({ backupPlanId: z.string() }),
  query: z.object({
    nextToken: z.string().exactOptional(),
    maxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(1000),
      )
      .exactOptional(),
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
  }),
  response: ListBackupSelectionsOutputSchema,
})

export const putBackupPlansBackupPlanIdSelectionsIndexHandler = defineHandler({
  param: z.object({ backupPlanId: z.string() }),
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
    BackupSelection: z
      .object({
        SelectionName: z
          .intersection(
            BackupSelectionNameSchema,
            z
              .any()
              .meta({
                description:
                  "The display name of a resource selection document. Must contain 1 to 50 alphanumeric or '-_.' characters.",
              }),
          )
          .exactOptional(),
        IamRoleArn: z
          .intersection(
            IAMRoleArnSchema,
            z
              .any()
              .meta({
                description:
                  'The ARN of the IAM role that Backup uses to authenticate when backing up the target resource; for example, <code>arn:aws:iam::123456789012:role/S3Access</code>.',
              }),
          )
          .exactOptional(),
        Resources: z
          .intersection(
            ResourceArnsSchema,
            z
              .any()
              .meta({
                description:
                  '<p>A list of Amazon Resource Names (ARNs) to assign to a backup plan. The maximum number of ARNs is 500 without wildcards, or 30 ARNs with wildcards.</p> <p>If you need to assign many resources to a backup plan, consider a different resource selection strategy, such as assigning all resources of a resource type or refining your resource selection using tags.</p>',
              }),
          )
          .exactOptional(),
        ListOfTags: z
          .intersection(
            ListOfTagsSchema,
            z
              .any()
              .meta({
                description:
                  '<p>A list of conditions that you define to assign resources to your backup plans using tags. For example, <code>"StringEquals": { "ConditionKey": "aws:ResourceTag/CreatedByCryo", "ConditionValue": "true" },</code>. Condition operators are case sensitive.</p> <p> <code>ListOfTags</code> differs from <code>Conditions</code> as follows:</p> <ul> <li> <p>When you specify more than one condition, you assign all resources that match AT LEAST ONE condition (using OR logic).</p> </li> <li> <p> <code>ListOfTags</code> only supports <code>StringEquals</code>. <code>Conditions</code> supports <code>StringEquals</code>, <code>StringLike</code>, <code>StringNotEquals</code>, and <code>StringNotLike</code>. </p> </li> </ul>',
              }),
          )
          .exactOptional(),
        NotResources: z
          .intersection(
            ResourceArnsSchema,
            z
              .any()
              .meta({
                description:
                  '<p>A list of Amazon Resource Names (ARNs) to exclude from a backup plan. The maximum number of ARNs is 500 without wildcards, or 30 ARNs with wildcards.</p> <p>If you need to exclude many resources from a backup plan, consider a different resource selection strategy, such as assigning only one or a few resource types or refining your resource selection using tags.</p>',
              }),
          )
          .exactOptional(),
        Conditions: z
          .intersection(
            ConditionsSchema,
            z
              .any()
              .meta({
                description:
                  '<p>A list of conditions that you define to assign resources to your backup plans using tags. For example, <code>"StringEquals": { "ConditionKey": "aws:ResourceTag/CreatedByCryo", "ConditionValue": "true" },</code>. Condition operators are case sensitive.</p> <p> <code>Conditions</code> differs from <code>ListOfTags</code> as follows:</p> <ul> <li> <p>When you specify more than one condition, you only assign the resources that match ALL conditions (using AND logic).</p> </li> <li> <p> <code>Conditions</code> supports <code>StringEquals</code>, <code>StringLike</code>, <code>StringNotEquals</code>, and <code>StringNotLike</code>. <code>ListOfTags</code> only supports <code>StringEquals</code>.</p> </li> </ul>',
              }),
          )
          .exactOptional(),
      })
      .meta({
        description:
          '<p>Used to specify a set of resources to a backup plan.</p> <p>Specifying your desired <code>Conditions</code>, <code>ListOfTags</code>, <code>NotResources</code>, and/or <code>Resources</code> is recommended. If none of these are specified, Backup will attempt to select all supported and opted-in storage resources, which could have unintended cost implications.</p>',
      }),
    CreatorRequestId: z
      .string()
      .meta({
        description:
          "<p>A unique string that identifies the request and allows failed requests to be retried without the risk of running the operation twice. This parameter is optional.</p> <p>If used, this parameter must contain 1 to 50 alphanumeric or '-_.' characters.</p>",
      })
      .exactOptional(),
  }),
  response: CreateBackupSelectionOutputSchema,
})

export const postBackupPlansBackupPlanIdHandler = defineHandler({
  param: z.object({ backupPlanId: z.string() }),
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
    BackupPlan: z
      .object({
        BackupPlanName: z
          .intersection(
            BackupPlanNameSchema,
            z
              .any()
              .meta({
                description:
                  "The display name of a backup plan. Must contain 1 to 50 alphanumeric or '-_.' characters.",
              }),
          )
          .exactOptional(),
        Rules: z
          .intersection(
            BackupRulesInputSchema,
            z
              .any()
              .meta({
                description:
                  'An array of <code>BackupRule</code> objects, each of which specifies a scheduled task that is used to back up a selection of resources.',
              }),
          )
          .exactOptional(),
        AdvancedBackupSettings: z
          .intersection(
            AdvancedBackupSettingsSchema,
            z
              .any()
              .meta({
                description:
                  'Specifies a list of <code>BackupOptions</code> for each resource type. These settings are only available for Windows Volume Shadow Copy Service (VSS) backup jobs.',
              }),
          )
          .exactOptional(),
      })
      .meta({
        description:
          'Contains an optional backup plan display name and an array of <code>BackupRule</code> objects, each of which specifies a backup rule. Each rule in a backup plan is a separate scheduled task. ',
      }),
  }),
  response: UpdateBackupPlanOutputSchema,
})

export const deleteBackupPlansBackupPlanIdHandler = defineHandler({
  param: z.object({ backupPlanId: z.string() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: DeleteBackupPlanOutputSchema,
})

export const getBackupPlansBackupPlanIdSelectionsSelectionIdHandler = defineHandler({
  param: z.object({ backupPlanId: z.string(), selectionId: z.string() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: GetBackupSelectionOutputSchema,
})

export const deleteBackupPlansBackupPlanIdSelectionsSelectionIdHandler = defineHandler({
  param: z.object({ backupPlanId: z.string(), selectionId: z.string() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const getBackupPlansBackupPlanIdToTemplateIndexHandler = defineHandler({
  param: z.object({ backupPlanId: z.string() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: ExportBackupPlanTemplateOutputSchema,
})

export const getBackupPlansBackupPlanIdIndexHandler = defineHandler({
  param: z.object({ backupPlanId: z.string() }),
  query: z.object({ versionId: z.string().exactOptional() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: GetBackupPlanOutputSchema,
})

export const postBackupTemplateJsonToPlanHandler = defineHandler({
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
    BackupPlanTemplateJson: z
      .string()
      .meta({ description: 'A customer-supplied backup plan document in JSON format.' }),
  }),
  response: GetBackupPlanFromJSONOutputSchema,
})

export const getBackupTemplatePlansTemplateIdToPlanHandler = defineHandler({
  param: z.object({ templateId: z.string() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: GetBackupPlanFromTemplateOutputSchema,
})

export const getBackupTemplatePlansHandler = defineHandler({
  query: z.object({
    nextToken: z.string().exactOptional(),
    maxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(1000),
      )
      .exactOptional(),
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
  }),
  response: ListBackupPlanTemplatesOutputSchema,
})

export const getBackupPlansBackupPlanIdVersionsIndexHandler = defineHandler({
  param: z.object({ backupPlanId: z.string() }),
  query: z.object({
    nextToken: z.string().exactOptional(),
    maxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(1000),
      )
      .exactOptional(),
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
  }),
  response: ListBackupPlanVersionsOutputSchema,
})

export const getBackupVaultsBackupVaultNameHandler = defineHandler({
  param: z.object({ backupVaultName: z.string() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: DescribeBackupVaultOutputSchema,
})

export const putBackupVaultsBackupVaultNameHandler = defineHandler({
  param: z.object({ backupVaultName: z.string().regex(/^[a-zA-Z0-9\-\_]{2,50}$/) }),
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
    BackupVaultTags: z
      .record(z.string(), TagValueSchema)
      .meta({
        description:
          'Metadata that you can assign to help organize the resources that you create. Each tag is a key-value pair.',
      })
      .exactOptional(),
    EncryptionKeyArn: z
      .string()
      .meta({
        description:
          'The server-side encryption key that is used to protect your backups; for example, <code>arn:aws:kms:us-west-2:111122223333:key/1234abcd-12ab-34cd-56ef-1234567890ab</code>.',
      })
      .exactOptional(),
    CreatorRequestId: z
      .string()
      .meta({
        description:
          "<p>A unique string that identifies the request and allows failed requests to be retried without the risk of running the operation twice. This parameter is optional.</p> <p>If used, this parameter must contain 1 to 50 alphanumeric or '-_.' characters.</p>",
      })
      .exactOptional(),
  }),
  response: CreateBackupVaultOutputSchema,
})

export const deleteBackupVaultsBackupVaultNameHandler = defineHandler({
  param: z.object({ backupVaultName: z.string() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const getBackupVaultsBackupVaultNameAccessPolicyHandler = defineHandler({
  param: z.object({ backupVaultName: z.string().regex(/^[a-zA-Z0-9\-\_]{2,50}$/) }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: GetBackupVaultAccessPolicyOutputSchema,
})

export const putBackupVaultsBackupVaultNameAccessPolicyHandler = defineHandler({
  param: z.object({ backupVaultName: z.string().regex(/^[a-zA-Z0-9\-\_]{2,50}$/) }),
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
    Policy: z
      .string()
      .meta({ description: 'The backup vault access policy document in JSON format.' })
      .exactOptional(),
  }),
})

export const deleteBackupVaultsBackupVaultNameAccessPolicyHandler = defineHandler({
  param: z.object({ backupVaultName: z.string().regex(/^[a-zA-Z0-9\-\_]{2,50}$/) }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const putBackupVaultsBackupVaultNameVaultLockHandler = defineHandler({
  param: z.object({ backupVaultName: z.string().regex(/^[a-zA-Z0-9\-\_]{2,50}$/) }),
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
    MinRetentionDays: z
      .int()
      .meta({
        description:
          "<p>The Backup Vault Lock configuration that specifies the minimum retention period that the vault retains its recovery points. This setting can be useful if, for example, your organization's policies require you to retain certain data for at least seven years (2555 days).</p> <p>If this parameter is not specified, Vault Lock will not enforce a minimum retention period.</p> <p>If this parameter is specified, any backup or copy job to the vault must have a lifecycle policy with a retention period equal to or longer than the minimum retention period. If the job's retention period is shorter than that minimum retention period, then the vault fails that backup or copy job, and you should either modify your lifecycle settings or use a different vault. The shortest minimum retention period you can specify is 1 day. Recovery points already saved in the vault prior to Vault Lock are not affected.</p>",
      })
      .exactOptional(),
    MaxRetentionDays: z
      .int()
      .meta({
        description:
          "<p>The Backup Vault Lock configuration that specifies the maximum retention period that the vault retains its recovery points. This setting can be useful if, for example, your organization's policies require you to destroy certain data after retaining it for four years (1460 days).</p> <p>If this parameter is not included, Vault Lock does not enforce a maximum retention period on the recovery points in the vault. If this parameter is included without a value, Vault Lock will not enforce a maximum retention period.</p> <p>If this parameter is specified, any backup or copy job to the vault must have a lifecycle policy with a retention period equal to or shorter than the maximum retention period. If the job's retention period is longer than that maximum retention period, then the vault fails the backup or copy job, and you should either modify your lifecycle settings or use a different vault. The longest maximum retention period you can specify is 36500 days (approximately 100 years). Recovery points already saved in the vault prior to Vault Lock are not affected.</p>",
      })
      .exactOptional(),
    ChangeableForDays: z
      .int()
      .meta({
        description:
          '<p>The Backup Vault Lock configuration that specifies the number of days before the lock date. For example, setting <code>ChangeableForDays</code> to 30 on Jan. 1, 2022 at 8pm UTC will set the lock date to Jan. 31, 2022 at 8pm UTC.</p> <p>Backup enforces a 72-hour cooling-off period before Vault Lock takes effect and becomes immutable. Therefore, you must set <code>ChangeableForDays</code> to 3 or greater.</p> <p>Before the lock date, you can delete Vault Lock from the vault using <code>DeleteBackupVaultLockConfiguration</code> or change the Vault Lock configuration using <code>PutBackupVaultLockConfiguration</code>. On and after the lock date, the Vault Lock becomes immutable and cannot be changed or deleted.</p> <p>If this parameter is not specified, you can delete Vault Lock from the vault using <code>DeleteBackupVaultLockConfiguration</code> or change the Vault Lock configuration using <code>PutBackupVaultLockConfiguration</code> at any time.</p>',
      })
      .exactOptional(),
  }),
})

export const deleteBackupVaultsBackupVaultNameVaultLockHandler = defineHandler({
  param: z.object({ backupVaultName: z.string().regex(/^[a-zA-Z0-9\-\_]{2,50}$/) }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const getBackupVaultsBackupVaultNameNotificationConfigurationHandler = defineHandler({
  param: z.object({ backupVaultName: z.string().regex(/^[a-zA-Z0-9\-\_]{2,50}$/) }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: GetBackupVaultNotificationsOutputSchema,
})

export const putBackupVaultsBackupVaultNameNotificationConfigurationHandler = defineHandler({
  param: z.object({ backupVaultName: z.string().regex(/^[a-zA-Z0-9\-\_]{2,50}$/) }),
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
    SNSTopicArn: z
      .string()
      .meta({
        description:
          'The Amazon Resource Name (ARN) that specifies the topic for a backup vault’s events; for example, <code>arn:aws:sns:us-west-2:111122223333:MyVaultTopic</code>.',
      }),
    BackupVaultEvents: z
      .array(BackupVaultEventSchema)
      .meta({
        description:
          '<p>An array of events that indicate the status of jobs to back up resources to the backup vault.</p> <p>For common use cases and code samples, see <a href="https://docs.aws.amazon.com/aws-backup/latest/devguide/sns-notifications.html">Using Amazon SNS to track Backup events</a>.</p> <p>The following events are supported:</p> <ul> <li> <p> <code>BACKUP_JOB_STARTED</code> | <code>BACKUP_JOB_COMPLETED</code> </p> </li> <li> <p> <code>COPY_JOB_STARTED</code> | <code>COPY_JOB_SUCCESSFUL</code> | <code>COPY_JOB_FAILED</code> </p> </li> <li> <p> <code>RESTORE_JOB_STARTED</code> | <code>RESTORE_JOB_COMPLETED</code> | <code>RECOVERY_POINT_MODIFIED</code> </p> </li> <li> <p> <code>S3_BACKUP_OBJECT_FAILED</code> | <code>S3_RESTORE_OBJECT_FAILED</code> </p> </li> </ul> <note> <p>The list below shows items that are deprecated events (for reference) and are no longer in use. They are no longer supported and will not return statuses or notifications. Refer to the list above for current supported events.</p> </note>',
      }),
  }),
})

export const deleteBackupVaultsBackupVaultNameNotificationConfigurationHandler = defineHandler({
  param: z.object({ backupVaultName: z.string().regex(/^[a-zA-Z0-9\-\_]{2,50}$/) }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const getBackupVaultsBackupVaultNameRecoveryPointsRecoveryPointArnHandler = defineHandler({
  param: z.object({
    backupVaultName: z.string().regex(/^[a-zA-Z0-9\-\_]{2,50}$/),
    recoveryPointArn: z.string(),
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
  response: DescribeRecoveryPointOutputSchema,
})

export const postBackupVaultsBackupVaultNameRecoveryPointsRecoveryPointArnHandler = defineHandler({
  param: z.object({
    backupVaultName: z.string().regex(/^[a-zA-Z0-9\-\_]{2,50}$/),
    recoveryPointArn: z.string(),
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
    Lifecycle: z
      .object({
        MoveToColdStorageAfterDays: z
          .intersection(
            LongSchema,
            z
              .any()
              .meta({
                description:
                  'Specifies the number of days after creation that a recovery point is moved to cold storage.',
              }),
          )
          .exactOptional(),
        DeleteAfterDays: z
          .intersection(
            LongSchema,
            z
              .any()
              .meta({
                description:
                  'Specifies the number of days after creation that a recovery point is deleted. Must be greater than 90 days plus <code>MoveToColdStorageAfterDays</code>.',
              }),
          )
          .exactOptional(),
      })
      .meta({
        description:
          '<p>Contains an array of <code>Transition</code> objects specifying how long in days before a recovery point transitions to cold storage or is deleted.</p> <p>Backups transitioned to cold storage must be stored in cold storage for a minimum of 90 days. Therefore, on the console, the “retention” setting must be 90 days greater than the “transition to cold after days” setting. The “transition to cold after days” setting cannot be changed after a backup has been transitioned to cold.</p> <p>Resource types that are able to be transitioned to cold storage are listed in the "Lifecycle to cold storage" section of the <a href="https://docs.aws.amazon.com/aws-backup/latest/devguide/whatisbackup.html#features-by-resource"> Feature availability by resource</a> table. Backup ignores this expression for other resource types.</p>',
      })
      .exactOptional(),
  }),
  response: UpdateRecoveryPointLifecycleOutputSchema,
})

export const deleteBackupVaultsBackupVaultNameRecoveryPointsRecoveryPointArnHandler = defineHandler(
  {
    param: z.object({
      backupVaultName: z.string().regex(/^[a-zA-Z0-9\-\_]{2,50}$/),
      recoveryPointArn: z.string(),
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
  },
)

export const postBackupVaultsBackupVaultNameRecoveryPointsRecoveryPointArnDisassociateHandler =
  defineHandler({
    param: z.object({
      backupVaultName: z.string().regex(/^[a-zA-Z0-9\-\_]{2,50}$/),
      recoveryPointArn: z.string(),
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
  })

export const deleteBackupVaultsBackupVaultNameRecoveryPointsRecoveryPointArnParentAssociationHandler =
  defineHandler({
    param: z.object({
      backupVaultName: z.string().regex(/^[a-zA-Z0-9\-\_]{2,50}$/),
      recoveryPointArn: z.string(),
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
  })

export const getBackupVaultsBackupVaultNameRecoveryPointsRecoveryPointArnRestoreMetadataHandler =
  defineHandler({
    param: z.object({
      backupVaultName: z.string().regex(/^[a-zA-Z0-9\-\_]{2,50}$/),
      recoveryPointArn: z.string(),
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
    response: GetRecoveryPointRestoreMetadataOutputSchema,
  })

export const getBackupVaultsIndexHandler = defineHandler({
  query: z.object({
    nextToken: z.string().exactOptional(),
    maxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(1000),
      )
      .exactOptional(),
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
  }),
  response: ListBackupVaultsOutputSchema,
})

export const getBackupVaultsBackupVaultNameRecoveryPointsIndexHandler = defineHandler({
  param: z.object({ backupVaultName: z.string().regex(/^[a-zA-Z0-9\-\_]{2,50}$/) }),
  query: z.object({
    nextToken: z.string().exactOptional(),
    maxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(1000),
      )
      .exactOptional(),
    resourceArn: z.string().exactOptional(),
    resourceType: z
      .string()
      .regex(/^[a-zA-Z0-9\-\_\.]{1,50}$/)
      .exactOptional(),
    backupPlanId: z.string().exactOptional(),
    createdBefore: z.iso.datetime({ offset: true }).exactOptional(),
    createdAfter: z.iso.datetime({ offset: true }).exactOptional(),
    parentRecoveryPointArn: z.string().exactOptional(),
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
  }),
  response: ListRecoveryPointsByBackupVaultOutputSchema,
})

export const getAuditFrameworksHandler = defineHandler({
  query: z.object({
    MaxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(1000),
      )
      .exactOptional(),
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
  }),
  response: ListFrameworksOutputSchema,
})

export const postAuditFrameworksHandler = defineHandler({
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
    FrameworkName: z
      .string()
      .regex(/[a-zA-Z][_a-zA-Z0-9]*/)
      .min(1)
      .max(256)
      .meta({
        description:
          'The unique name of the framework. The name must be between 1 and 256 characters, starting with a letter, and consisting of letters (a-z, A-Z), numbers (0-9), and underscores (_).',
      }),
    FrameworkDescription: z
      .string()
      .regex(/.*\S.*/)
      .min(0)
      .max(1024)
      .meta({
        description: 'An optional description of the framework with a maximum of 1,024 characters.',
      })
      .exactOptional(),
    FrameworkControls: z
      .array(FrameworkControlSchema)
      .meta({
        description:
          'A list of the controls that make up the framework. Each control in the list has a name, input parameters, and scope.',
      }),
    IdempotencyToken: z
      .string()
      .meta({
        description:
          'A customer-chosen string that you can use to distinguish between otherwise identical calls to <code>CreateFrameworkInput</code>. Retrying a successful request with the same idempotency token results in a success message with no action taken.',
      })
      .exactOptional(),
    FrameworkTags: z
      .record(z.string(), StringSchema)
      .meta({
        description:
          'Metadata that you can assign to help organize the frameworks that you create. Each tag is a key-value pair.',
      })
      .exactOptional(),
  }),
  response: CreateFrameworkOutputSchema,
})

export const getAuditReportPlansHandler = defineHandler({
  query: z.object({
    MaxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(1000),
      )
      .exactOptional(),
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
  }),
  response: ListReportPlansOutputSchema,
})

export const postAuditReportPlansHandler = defineHandler({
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
    ReportPlanName: z
      .string()
      .regex(/[a-zA-Z][_a-zA-Z0-9]*/)
      .min(1)
      .max(256)
      .meta({
        description:
          'The unique name of the report plan. The name must be between 1 and 256 characters, starting with a letter, and consisting of letters (a-z, A-Z), numbers (0-9), and underscores (_).',
      }),
    ReportPlanDescription: z
      .string()
      .regex(/.*\S.*/)
      .min(0)
      .max(1024)
      .meta({
        description:
          'An optional description of the report plan with a maximum of 1,024 characters.',
      })
      .exactOptional(),
    ReportDeliveryChannel: z
      .object({
        S3BucketName: z
          .intersection(
            StringSchema,
            z
              .any()
              .meta({
                description: 'The unique name of the S3 bucket that receives your reports.',
              }),
          )
          .exactOptional(),
        S3KeyPrefix: z
          .intersection(
            StringSchema,
            z
              .any()
              .meta({
                description:
                  'The prefix for where Backup Audit Manager delivers your reports to Amazon S3. The prefix is this part of the following path: s3://your-bucket-name/<code>prefix</code>/Backup/us-west-2/year/month/day/report-name. If not specified, there is no prefix.',
              }),
          )
          .exactOptional(),
        Formats: z
          .intersection(
            FormatListSchema,
            z
              .any()
              .meta({
                description:
                  'A list of the format of your reports: <code>CSV</code>, <code>JSON</code>, or both. If not specified, the default format is <code>CSV</code>.',
              }),
          )
          .exactOptional(),
      })
      .meta({
        description:
          'Contains information from your report plan about where to deliver your reports, specifically your Amazon S3 bucket name, S3 key prefix, and the formats of your reports.',
      }),
    ReportSetting: z
      .object({
        ReportTemplate: z
          .intersection(
            StringSchema,
            z
              .any()
              .meta({
                description:
                  '<p>Identifies the report template for the report. Reports are built using a report template. The report templates are:</p> <p> <code>RESOURCE_COMPLIANCE_REPORT | CONTROL_COMPLIANCE_REPORT | BACKUP_JOB_REPORT | COPY_JOB_REPORT | RESTORE_JOB_REPORT</code> </p>',
              }),
          )
          .exactOptional(),
        FrameworkArns: z
          .intersection(
            StringListSchema,
            z
              .any()
              .meta({
                description: 'The Amazon Resource Names (ARNs) of the frameworks a report covers.',
              }),
          )
          .exactOptional(),
        NumberOfFrameworks: z
          .intersection(
            IntegerSchema,
            z.any().meta({ description: 'The number of frameworks a report covers.' }),
          )
          .exactOptional(),
        Accounts: z
          .intersection(
            StringListSchema,
            z.any().meta({ description: 'These are the accounts to be included in the report.' }),
          )
          .exactOptional(),
        OrganizationUnits: z
          .intersection(
            StringListSchema,
            z
              .any()
              .meta({
                description: 'These are the Organizational Units to be included in the report.',
              }),
          )
          .exactOptional(),
        Regions: z
          .intersection(
            StringListSchema,
            z.any().meta({ description: 'These are the Regions to be included in the report.' }),
          )
          .exactOptional(),
      })
      .meta({ description: 'Contains detailed information about a report setting.' }),
    ReportPlanTags: z
      .record(z.string(), StringSchema)
      .meta({
        description:
          'Metadata that you can assign to help organize the report plans that you create. Each tag is a key-value pair.',
      })
      .exactOptional(),
    IdempotencyToken: z
      .string()
      .meta({
        description:
          'A customer-chosen string that you can use to distinguish between otherwise identical calls to <code>CreateReportPlanInput</code>. Retrying a successful request with the same idempotency token results in a success message with no action taken.',
      })
      .exactOptional(),
  }),
  response: CreateReportPlanOutputSchema,
})

export const getAuditFrameworksFrameworkNameHandler = defineHandler({
  param: z.object({
    frameworkName: z
      .string()
      .regex(/[a-zA-Z][_a-zA-Z0-9]*/)
      .min(1)
      .max(256),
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
  response: DescribeFrameworkOutputSchema,
})

export const putAuditFrameworksFrameworkNameHandler = defineHandler({
  param: z.object({
    frameworkName: z
      .string()
      .regex(/[a-zA-Z][_a-zA-Z0-9]*/)
      .min(1)
      .max(256),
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
    FrameworkDescription: z
      .string()
      .regex(/.*\S.*/)
      .min(0)
      .max(1024)
      .meta({
        description: 'An optional description of the framework with a maximum 1,024 characters.',
      })
      .exactOptional(),
    FrameworkControls: z
      .array(FrameworkControlSchema)
      .meta({
        description:
          'A list of the controls that make up the framework. Each control in the list has a name, input parameters, and scope.',
      })
      .exactOptional(),
    IdempotencyToken: z
      .string()
      .meta({
        description:
          'A customer-chosen string that you can use to distinguish between otherwise identical calls to <code>UpdateFrameworkInput</code>. Retrying a successful request with the same idempotency token results in a success message with no action taken.',
      })
      .exactOptional(),
  }),
  response: UpdateFrameworkOutputSchema,
})

export const deleteAuditFrameworksFrameworkNameHandler = defineHandler({
  param: z.object({
    frameworkName: z
      .string()
      .regex(/[a-zA-Z][_a-zA-Z0-9]*/)
      .min(1)
      .max(256),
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
})

export const getAuditReportPlansReportPlanNameHandler = defineHandler({
  param: z.object({
    reportPlanName: z
      .string()
      .regex(/[a-zA-Z][_a-zA-Z0-9]*/)
      .min(1)
      .max(256),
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
  response: DescribeReportPlanOutputSchema,
})

export const putAuditReportPlansReportPlanNameHandler = defineHandler({
  param: z.object({
    reportPlanName: z
      .string()
      .regex(/[a-zA-Z][_a-zA-Z0-9]*/)
      .min(1)
      .max(256),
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
    ReportPlanDescription: z
      .string()
      .regex(/.*\S.*/)
      .min(0)
      .max(1024)
      .meta({
        description: 'An optional description of the report plan with a maximum 1,024 characters.',
      })
      .exactOptional(),
    ReportDeliveryChannel: z
      .object({
        S3BucketName: z
          .intersection(
            StringSchema,
            z
              .any()
              .meta({
                description: 'The unique name of the S3 bucket that receives your reports.',
              }),
          )
          .exactOptional(),
        S3KeyPrefix: z
          .intersection(
            StringSchema,
            z
              .any()
              .meta({
                description:
                  'The prefix for where Backup Audit Manager delivers your reports to Amazon S3. The prefix is this part of the following path: s3://your-bucket-name/<code>prefix</code>/Backup/us-west-2/year/month/day/report-name. If not specified, there is no prefix.',
              }),
          )
          .exactOptional(),
        Formats: z
          .intersection(
            FormatListSchema,
            z
              .any()
              .meta({
                description:
                  'A list of the format of your reports: <code>CSV</code>, <code>JSON</code>, or both. If not specified, the default format is <code>CSV</code>.',
              }),
          )
          .exactOptional(),
      })
      .meta({
        description:
          'Contains information from your report plan about where to deliver your reports, specifically your Amazon S3 bucket name, S3 key prefix, and the formats of your reports.',
      })
      .exactOptional(),
    ReportSetting: z
      .object({
        ReportTemplate: z
          .intersection(
            StringSchema,
            z
              .any()
              .meta({
                description:
                  '<p>Identifies the report template for the report. Reports are built using a report template. The report templates are:</p> <p> <code>RESOURCE_COMPLIANCE_REPORT | CONTROL_COMPLIANCE_REPORT | BACKUP_JOB_REPORT | COPY_JOB_REPORT | RESTORE_JOB_REPORT</code> </p>',
              }),
          )
          .exactOptional(),
        FrameworkArns: z
          .intersection(
            StringListSchema,
            z
              .any()
              .meta({
                description: 'The Amazon Resource Names (ARNs) of the frameworks a report covers.',
              }),
          )
          .exactOptional(),
        NumberOfFrameworks: z
          .intersection(
            IntegerSchema,
            z.any().meta({ description: 'The number of frameworks a report covers.' }),
          )
          .exactOptional(),
        Accounts: z
          .intersection(
            StringListSchema,
            z.any().meta({ description: 'These are the accounts to be included in the report.' }),
          )
          .exactOptional(),
        OrganizationUnits: z
          .intersection(
            StringListSchema,
            z
              .any()
              .meta({
                description: 'These are the Organizational Units to be included in the report.',
              }),
          )
          .exactOptional(),
        Regions: z
          .intersection(
            StringListSchema,
            z.any().meta({ description: 'These are the Regions to be included in the report.' }),
          )
          .exactOptional(),
      })
      .meta({ description: 'Contains detailed information about a report setting.' })
      .exactOptional(),
    IdempotencyToken: z
      .string()
      .meta({
        description:
          'A customer-chosen string that you can use to distinguish between otherwise identical calls to <code>UpdateReportPlanInput</code>. Retrying a successful request with the same idempotency token results in a success message with no action taken.',
      })
      .exactOptional(),
  }),
  response: UpdateReportPlanOutputSchema,
})

export const deleteAuditReportPlansReportPlanNameHandler = defineHandler({
  param: z.object({
    reportPlanName: z
      .string()
      .regex(/[a-zA-Z][_a-zA-Z0-9]*/)
      .min(1)
      .max(256),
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
})

export const getAuditReportJobsReportJobIdHandler = defineHandler({
  param: z.object({ reportJobId: z.string() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: DescribeReportJobOutputSchema,
})

export const getAuditReportJobsHandler = defineHandler({
  query: z.object({
    ReportPlanName: z
      .string()
      .regex(/[a-zA-Z][_a-zA-Z0-9]*/)
      .min(1)
      .max(256)
      .exactOptional(),
    CreationBefore: z.iso.datetime({ offset: true }).exactOptional(),
    CreationAfter: z.iso.datetime({ offset: true }).exactOptional(),
    Status: z.string().exactOptional(),
    MaxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(1000),
      )
      .exactOptional(),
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
  }),
  response: ListReportJobsOutputSchema,
})

export const postAuditReportJobsReportPlanNameHandler = defineHandler({
  param: z.object({
    reportPlanName: z
      .string()
      .regex(/[a-zA-Z][_a-zA-Z0-9]*/)
      .min(1)
      .max(256),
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
    IdempotencyToken: z
      .string()
      .meta({
        description:
          'A customer-chosen string that you can use to distinguish between otherwise identical calls to <code>StartReportJobInput</code>. Retrying a successful request with the same idempotency token results in a success message with no action taken.',
      })
      .exactOptional(),
  }),
  response: StartReportJobOutputSchema,
})

export const getBackupJobsBackupJobIdHandler = defineHandler({
  param: z.object({ backupJobId: z.string() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: DescribeBackupJobOutputSchema,
})

export const postBackupJobsBackupJobIdHandler = defineHandler({
  param: z.object({ backupJobId: z.string() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const getBackupJobsIndexHandler = defineHandler({
  query: z.object({
    nextToken: z.string().exactOptional(),
    maxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(1000),
      )
      .exactOptional(),
    resourceArn: z.string().exactOptional(),
    state: z
      .enum([
        'CREATED',
        'PENDING',
        'RUNNING',
        'ABORTING',
        'ABORTED',
        'COMPLETED',
        'FAILED',
        'EXPIRED',
        'PARTIAL',
      ])
      .exactOptional(),
    backupVaultName: z
      .string()
      .regex(/^[a-zA-Z0-9\-\_]{2,50}$/)
      .exactOptional(),
    createdBefore: z.iso.datetime({ offset: true }).exactOptional(),
    createdAfter: z.iso.datetime({ offset: true }).exactOptional(),
    resourceType: z
      .string()
      .regex(/^[a-zA-Z0-9\-\_\.]{1,50}$/)
      .exactOptional(),
    accountId: z
      .string()
      .regex(/^[0-9]{12}$/)
      .exactOptional(),
    completeAfter: z.iso.datetime({ offset: true }).exactOptional(),
    completeBefore: z.iso.datetime({ offset: true }).exactOptional(),
    parentJobId: z.string().exactOptional(),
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
  }),
  response: ListBackupJobsOutputSchema,
})

export const putBackupJobsHandler = defineHandler({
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
    BackupVaultName: z
      .string()
      .regex(/^[a-zA-Z0-9\-\_]{2,50}$/)
      .meta({
        description:
          'The name of a logical container where backups are stored. Backup vaults are identified by names that are unique to the account used to create them and the Amazon Web Services Region where they are created. They consist of lowercase letters, numbers, and hyphens.',
      }),
    ResourceArn: z
      .string()
      .meta({
        description:
          'An Amazon Resource Name (ARN) that uniquely identifies a resource. The format of the ARN depends on the resource type.',
      }),
    IamRoleArn: z
      .string()
      .meta({
        description:
          'Specifies the IAM role ARN used to create the target recovery point; for example, <code>arn:aws:iam::123456789012:role/S3Access</code>.',
      }),
    IdempotencyToken: z
      .string()
      .meta({
        description:
          'A customer-chosen string that you can use to distinguish between otherwise identical calls to <code>StartBackupJob</code>. Retrying a successful request with the same idempotency token results in a success message with no action taken.',
      })
      .exactOptional(),
    StartWindowMinutes: z
      .int()
      .meta({
        description:
          "A value in minutes after a backup is scheduled before a job will be canceled if it doesn't start successfully. This value is optional, and the default is 8 hours. If this value is included, it must be at least 60 minutes to avoid errors.",
      })
      .exactOptional(),
    CompleteWindowMinutes: z
      .int()
      .meta({
        description:
          'A value in minutes during which a successfully started backup must complete, or else Backup will cancel the job. This value is optional. This value begins counting down from when the backup was scheduled. It does not add additional time for <code>StartWindowMinutes</code>, or if the backup started later than scheduled.',
      })
      .exactOptional(),
    Lifecycle: z
      .object({
        MoveToColdStorageAfterDays: z
          .intersection(
            LongSchema,
            z
              .any()
              .meta({
                description:
                  'Specifies the number of days after creation that a recovery point is moved to cold storage.',
              }),
          )
          .exactOptional(),
        DeleteAfterDays: z
          .intersection(
            LongSchema,
            z
              .any()
              .meta({
                description:
                  'Specifies the number of days after creation that a recovery point is deleted. Must be greater than 90 days plus <code>MoveToColdStorageAfterDays</code>.',
              }),
          )
          .exactOptional(),
      })
      .meta({
        description:
          '<p>Contains an array of <code>Transition</code> objects specifying how long in days before a recovery point transitions to cold storage or is deleted.</p> <p>Backups transitioned to cold storage must be stored in cold storage for a minimum of 90 days. Therefore, on the console, the “retention” setting must be 90 days greater than the “transition to cold after days” setting. The “transition to cold after days” setting cannot be changed after a backup has been transitioned to cold.</p> <p>Resource types that are able to be transitioned to cold storage are listed in the "Lifecycle to cold storage" section of the <a href="https://docs.aws.amazon.com/aws-backup/latest/devguide/whatisbackup.html#features-by-resource"> Feature availability by resource</a> table. Backup ignores this expression for other resource types.</p>',
      })
      .exactOptional(),
    RecoveryPointTags: z
      .record(z.string(), TagValueSchema)
      .meta({
        description:
          'To help organize your resources, you can assign your own metadata to the resources that you create. Each tag is a key-value pair.',
      })
      .exactOptional(),
    BackupOptions: z
      .record(z.string(), BackupOptionValueSchema)
      .meta({
        description:
          '<p>Specifies the backup option for a selected resource. This option is only available for Windows Volume Shadow Copy Service (VSS) backup jobs.</p> <p>Valid values: Set to <code>"WindowsVSS":"enabled"</code> to enable the <code>WindowsVSS</code> backup option and create a Windows VSS backup. Set to <code>"WindowsVSS""disabled"</code> to create a regular backup. The <code>WindowsVSS</code> option is not enabled by default.</p>',
      })
      .exactOptional(),
  }),
  response: StartBackupJobOutputSchema,
})

export const getCopyJobsCopyJobIdHandler = defineHandler({
  param: z.object({ copyJobId: z.string() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: DescribeCopyJobOutputSchema,
})

export const getCopyJobsIndexHandler = defineHandler({
  query: z.object({
    nextToken: z.string().exactOptional(),
    maxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(1000),
      )
      .exactOptional(),
    resourceArn: z.string().exactOptional(),
    state: z.enum(['CREATED', 'RUNNING', 'COMPLETED', 'FAILED', 'PARTIAL']).exactOptional(),
    createdBefore: z.iso.datetime({ offset: true }).exactOptional(),
    createdAfter: z.iso.datetime({ offset: true }).exactOptional(),
    resourceType: z
      .string()
      .regex(/^[a-zA-Z0-9\-\_\.]{1,50}$/)
      .exactOptional(),
    destinationVaultArn: z.string().exactOptional(),
    accountId: z
      .string()
      .regex(/^[0-9]{12}$/)
      .exactOptional(),
    completeBefore: z.iso.datetime({ offset: true }).exactOptional(),
    completeAfter: z.iso.datetime({ offset: true }).exactOptional(),
    parentJobId: z.string().exactOptional(),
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
  }),
  response: ListCopyJobsOutputSchema,
})

export const putCopyJobsHandler = defineHandler({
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
    RecoveryPointArn: z
      .string()
      .meta({
        description:
          'An ARN that uniquely identifies a recovery point to use for the copy job; for example, arn:aws:backup:us-east-1:123456789012:recovery-point:1EB3B5E7-9EB0-435A-A80B-108B488B0D45. ',
      }),
    SourceBackupVaultName: z
      .string()
      .regex(/^[a-zA-Z0-9\-\_]{2,50}$/)
      .meta({
        description:
          'The name of a logical source container where backups are stored. Backup vaults are identified by names that are unique to the account used to create them and the Amazon Web Services Region where they are created. They consist of lowercase letters, numbers, and hyphens.',
      }),
    DestinationBackupVaultArn: z
      .string()
      .meta({
        description:
          'An Amazon Resource Name (ARN) that uniquely identifies a destination backup vault to copy to; for example, <code>arn:aws:backup:us-east-1:123456789012:vault:aBackupVault</code>.',
      }),
    IamRoleArn: z
      .string()
      .meta({
        description:
          'Specifies the IAM role ARN used to copy the target recovery point; for example, <code>arn:aws:iam::123456789012:role/S3Access</code>.',
      }),
    IdempotencyToken: z
      .string()
      .meta({
        description:
          'A customer-chosen string that you can use to distinguish between otherwise identical calls to <code>StartCopyJob</code>. Retrying a successful request with the same idempotency token results in a success message with no action taken.',
      })
      .exactOptional(),
    Lifecycle: z
      .object({
        MoveToColdStorageAfterDays: z
          .intersection(
            LongSchema,
            z
              .any()
              .meta({
                description:
                  'Specifies the number of days after creation that a recovery point is moved to cold storage.',
              }),
          )
          .exactOptional(),
        DeleteAfterDays: z
          .intersection(
            LongSchema,
            z
              .any()
              .meta({
                description:
                  'Specifies the number of days after creation that a recovery point is deleted. Must be greater than 90 days plus <code>MoveToColdStorageAfterDays</code>.',
              }),
          )
          .exactOptional(),
      })
      .meta({
        description:
          '<p>Contains an array of <code>Transition</code> objects specifying how long in days before a recovery point transitions to cold storage or is deleted.</p> <p>Backups transitioned to cold storage must be stored in cold storage for a minimum of 90 days. Therefore, on the console, the “retention” setting must be 90 days greater than the “transition to cold after days” setting. The “transition to cold after days” setting cannot be changed after a backup has been transitioned to cold.</p> <p>Resource types that are able to be transitioned to cold storage are listed in the "Lifecycle to cold storage" section of the <a href="https://docs.aws.amazon.com/aws-backup/latest/devguide/whatisbackup.html#features-by-resource"> Feature availability by resource</a> table. Backup ignores this expression for other resource types.</p>',
      })
      .exactOptional(),
  }),
  response: StartCopyJobOutputSchema,
})

export const getGlobalSettingsHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: DescribeGlobalSettingsOutputSchema,
})

export const putGlobalSettingsHandler = defineHandler({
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
    GlobalSettings: z
      .record(z.string(), GlobalSettingsValueSchema)
      .meta({
        description:
          'A value for <code>isCrossAccountBackupEnabled</code> and a Region. Example: <code>update-global-settings --global-settings isCrossAccountBackupEnabled=false --region us-west-2</code>.',
      })
      .exactOptional(),
  }),
})

export const getResourcesResourceArnHandler = defineHandler({
  param: z.object({ resourceArn: z.string() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: DescribeProtectedResourceOutputSchema,
})

export const getResourcesIndexHandler = defineHandler({
  query: z.object({
    nextToken: z.string().exactOptional(),
    maxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(1000),
      )
      .exactOptional(),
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
  }),
  response: ListProtectedResourcesOutputSchema,
})

export const getResourcesResourceArnRecoveryPointsIndexHandler = defineHandler({
  param: z.object({ resourceArn: z.string() }),
  query: z.object({
    nextToken: z.string().exactOptional(),
    maxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(1000),
      )
      .exactOptional(),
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
  }),
  response: ListRecoveryPointsByResourceOutputSchema,
})

export const getAccountSettingsHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: DescribeRegionSettingsOutputSchema,
})

export const putAccountSettingsHandler = defineHandler({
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
    ResourceTypeOptInPreference: z
      .record(z.string(), IsEnabledSchema)
      .meta({
        description:
          'Updates the list of services along with the opt-in preferences for the Region.',
      })
      .exactOptional(),
    ResourceTypeManagementPreference: z
      .record(z.string(), IsEnabledSchema)
      .meta({
        description:
          'Enables or disables full Backup management of backups for a resource type. To enable full Backup management for DynamoDB along with <a href="https://docs.aws.amazon.com/aws-backup/latest/devguide/advanced-ddb-backup.html"> Backup\'s advanced DynamoDB backup features</a>, follow the procedure to <a href="https://docs.aws.amazon.com/aws-backup/latest/devguide/advanced-ddb-backup.html#advanced-ddb-backup-enable-cli"> enable advanced DynamoDB backup programmatically</a>.',
      })
      .exactOptional(),
  }),
})

export const getRestoreJobsRestoreJobIdHandler = defineHandler({
  param: z.object({ restoreJobId: z.string() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: DescribeRestoreJobOutputSchema,
})

export const getRestoreJobsIndexHandler = defineHandler({
  query: z.object({
    nextToken: z.string().exactOptional(),
    maxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(1000),
      )
      .exactOptional(),
    accountId: z
      .string()
      .regex(/^[0-9]{12}$/)
      .exactOptional(),
    createdBefore: z.iso.datetime({ offset: true }).exactOptional(),
    createdAfter: z.iso.datetime({ offset: true }).exactOptional(),
    status: z.enum(['PENDING', 'RUNNING', 'COMPLETED', 'ABORTED', 'FAILED']).exactOptional(),
    completeBefore: z.iso.datetime({ offset: true }).exactOptional(),
    completeAfter: z.iso.datetime({ offset: true }).exactOptional(),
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
  }),
  response: ListRestoreJobsOutputSchema,
})

export const putRestoreJobsHandler = defineHandler({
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
    RecoveryPointArn: z
      .string()
      .meta({
        description:
          'An ARN that uniquely identifies a recovery point; for example, <code>arn:aws:backup:us-east-1:123456789012:recovery-point:1EB3B5E7-9EB0-435A-A80B-108B488B0D45</code>.',
      }),
    Metadata: z
      .record(z.string(), MetadataValueSchema)
      .meta({
        description:
          '<p>A set of metadata key-value pairs. Contains information, such as a resource name, required to restore a recovery point.</p> <p> You can get configuration metadata about a resource at the time it was backed up by calling <code>GetRecoveryPointRestoreMetadata</code>. However, values in addition to those provided by <code>GetRecoveryPointRestoreMetadata</code> might be required to restore a resource. For example, you might need to provide a new resource name if the original already exists.</p> <p>You need to specify specific metadata to restore an Amazon Elastic File System (Amazon EFS) instance:</p> <ul> <li> <p> <code>file-system-id</code>: The ID of the Amazon EFS file system that is backed up by Backup. Returned in <code>GetRecoveryPointRestoreMetadata</code>.</p> </li> <li> <p> <code>Encrypted</code>: A Boolean value that, if true, specifies that the file system is encrypted. If <code>KmsKeyId</code> is specified, <code>Encrypted</code> must be set to <code>true</code>.</p> </li> <li> <p> <code>KmsKeyId</code>: Specifies the Amazon Web Services KMS key that is used to encrypt the restored file system. You can specify a key from another Amazon Web Services account provided that key it is properly shared with your account via Amazon Web Services KMS.</p> </li> <li> <p> <code>PerformanceMode</code>: Specifies the throughput mode of the file system.</p> </li> <li> <p> <code>CreationToken</code>: A user-supplied value that ensures the uniqueness (idempotency) of the request.</p> </li> <li> <p> <code>newFileSystem</code>: A Boolean value that, if true, specifies that the recovery point is restored to a new Amazon EFS file system.</p> </li> <li> <p> <code>ItemsToRestore</code>: An array of one to five strings where each string is a file path. Use <code>ItemsToRestore</code> to restore specific files or directories rather than the entire file system. This parameter is optional. For example, <code>"itemsToRestore":"[\\"/my.test\\"]"</code>.</p> </li> </ul>',
      }),
    IamRoleArn: z
      .string()
      .meta({
        description:
          'The Amazon Resource Name (ARN) of the IAM role that Backup uses to create the target resource; for example: <code>arn:aws:iam::123456789012:role/S3Access</code>.',
      })
      .exactOptional(),
    IdempotencyToken: z
      .string()
      .meta({
        description:
          'A customer-chosen string that you can use to distinguish between otherwise identical calls to <code>StartRestoreJob</code>. Retrying a successful request with the same idempotency token results in a success message with no action taken.',
      })
      .exactOptional(),
    ResourceType: z
      .string()
      .regex(/^[a-zA-Z0-9\-\_\.]{1,50}$/)
      .meta({
        description:
          '<p>Starts a job to restore a recovery point for one of the following resources:</p> <ul> <li> <p> <code>Aurora</code> for Amazon Aurora</p> </li> <li> <p> <code>DocumentDB</code> for Amazon DocumentDB (with MongoDB compatibility)</p> </li> <li> <p> <code>DynamoDB</code> for Amazon DynamoDB</p> </li> <li> <p> <code>EBS</code> for Amazon Elastic Block Store</p> </li> <li> <p> <code>EC2</code> for Amazon Elastic Compute Cloud</p> </li> <li> <p> <code>EFS</code> for Amazon Elastic File System</p> </li> <li> <p> <code>FSx</code> for Amazon FSx</p> </li> <li> <p> <code>Neptune</code> for Amazon Neptune</p> </li> <li> <p> <code>RDS</code> for Amazon Relational Database Service</p> </li> <li> <p> <code>Storage Gateway</code> for Storage Gateway</p> </li> <li> <p> <code>S3</code> for Amazon S3</p> </li> <li> <p> <code>VirtualMachine</code> for virtual machines</p> </li> </ul>',
      })
      .exactOptional(),
  }),
  response: StartRestoreJobOutputSchema,
})

export const getSupportedResourceTypesHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: GetSupportedResourceTypesOutputSchema,
})

export const getTagsResourceArnIndexHandler = defineHandler({
  param: z.object({ resourceArn: z.string() }),
  query: z.object({
    nextToken: z.string().exactOptional(),
    maxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(1000),
      )
      .exactOptional(),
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
  }),
  response: ListTagsOutputSchema,
})

export const postTagsResourceArnHandler = defineHandler({
  param: z.object({ resourceArn: z.string() }),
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
    Tags: z
      .record(z.string(), TagValueSchema)
      .meta({
        description:
          'Key-value pairs that are used to help organize your resources. You can assign your own metadata to the resources you create. For clarity, this is the structure to assign tags: <code>[{"Key":"string","Value":"string"}]</code>.',
      }),
  }),
})

export const postUntagResourceArnHandler = defineHandler({
  param: z.object({ resourceArn: z.string() }),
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
    TagKeyList: z
      .array(StringSchema)
      .meta({
        description: 'A list of keys to identify which key-value tags to remove from a resource.',
      }),
  }),
})
