import { resolver } from 'hono-openapi'
import * as v from 'valibot'

export const CancelLegalHoldOutputSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'CancelLegalHoldOutput' }),
)

export type CancelLegalHoldOutput = v.InferOutput<typeof CancelLegalHoldOutputSchema>

export const InvalidParameterValueExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'InvalidParameterValueException' }),
)

export type InvalidParameterValueException = v.InferOutput<
  typeof InvalidParameterValueExceptionSchema
>

export const InvalidResourceStateExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'InvalidResourceStateException' }),
)

export type InvalidResourceStateException = v.InferOutput<
  typeof InvalidResourceStateExceptionSchema
>

export const MissingParameterValueExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'MissingParameterValueException' }),
)

export type MissingParameterValueException = v.InferOutput<
  typeof MissingParameterValueExceptionSchema
>

export const ServiceUnavailableExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'ServiceUnavailableException' }),
)

export type ServiceUnavailableException = v.InferOutput<typeof ServiceUnavailableExceptionSchema>

export const ResourceNotFoundExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'ResourceNotFoundException' }),
)

export type ResourceNotFoundException = v.InferOutput<typeof ResourceNotFoundExceptionSchema>

export const StringSchema = v.pipe(v.string(), v.metadata({ ref: 'string' }))

export type String = v.InferOutput<typeof StringSchema>

export const ARNSchema = v.pipe(v.string(), v.metadata({ ref: 'ARN' }))

export type ARN = v.InferOutput<typeof ARNSchema>

export const TimestampSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  v.metadata({ ref: 'timestamp' }),
)

export type Timestamp = v.InferOutput<typeof TimestampSchema>

export const ResourceTypeSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^[a-zA-Z0-9\-\_\.]{1,50}$/)),
  v.metadata({ ref: 'ResourceType' }),
)

export type ResourceType = v.InferOutput<typeof ResourceTypeSchema>

export const BackupOptionValueSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^[a-zA-Z0-9\-\_\.]{1,50}$/)),
  v.metadata({ ref: 'BackupOptionValue' }),
)

export type BackupOptionValue = v.InferOutput<typeof BackupOptionValueSchema>

export const BackupOptionsSchema = v.pipe(
  v.record(v.string(), BackupOptionValueSchema),
  v.metadata({ ref: 'BackupOptions' }),
)

export type BackupOptions = v.InferOutput<typeof BackupOptionsSchema>

export const AdvancedBackupSettingSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        ResourceType: v.intersect([
          ResourceTypeSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>Specifies an object containing resource type and backup options. The only supported resource type is Amazon EC2 instances with Windows Volume Shadow Copy Service (VSS). For a CloudFormation example, see the <a href="https://docs.aws.amazon.com/aws-backup/latest/devguide/integrate-cloudformation-with-aws-backup.html">sample CloudFormation template to enable Windows VSS</a> in the <i>Backup User Guide</i>.</p> <p>Valid values: <code>EC2</code>.</p>',
            ),
          ),
        ]),
        BackupOptions: v.intersect([
          BackupOptionsSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>Specifies the backup option for a selected resource. This option is only available for Windows VSS backup jobs.</p> <p>Valid values: </p> <p>Set to <code>"WindowsVSS":"enabled"</code> to enable the <code>WindowsVSS</code> backup option and create a Windows VSS backup. </p> <p>Set to <code>"WindowsVSS":"disabled"</code> to create a regular backup. The <code>WindowsVSS</code> option is not enabled by default.</p> <p>If you specify an invalid option, you get an <code>InvalidParameterValueException</code> exception.</p> <p>For more information about Windows VSS backups, see <a href="https://docs.aws.amazon.com/aws-backup/latest/devguide/windows-backups.html">Creating a VSS-Enabled Windows Backup</a>.</p>',
            ),
          ),
        ]),
      }),
    ),
    v.description('A list of backup options for each resource type.'),
  ),
  v.metadata({ ref: 'AdvancedBackupSetting' }),
)

export type AdvancedBackupSetting = v.InferOutput<typeof AdvancedBackupSettingSchema>

export const AdvancedBackupSettingsSchema = v.pipe(
  v.array(AdvancedBackupSettingSchema),
  v.metadata({ ref: 'AdvancedBackupSettings' }),
)

export type AdvancedBackupSettings = v.InferOutput<typeof AdvancedBackupSettingsSchema>

export const CreateBackupPlanOutputSchema = v.pipe(
  v.partial(
    v.object({
      BackupPlanId: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('Uniquely identifies a backup plan.')),
      ]),
      BackupPlanArn: v.intersect([
        ARNSchema,
        v.pipe(
          v.any(),
          v.description(
            'An Amazon Resource Name (ARN) that uniquely identifies a backup plan; for example, <code>arn:aws:backup:us-east-1:123456789012:plan:8F81F553-3A74-4A3F-B93D-B3360DC80C50</code>.',
          ),
        ),
      ]),
      CreationDate: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description(
            'The date and time that a backup plan is created, in Unix format and Coordinated Universal Time (UTC). The value of <code>CreationDate</code> is accurate to milliseconds. For example, the value 1516925490.087 represents Friday, January 26, 2018 12:11:30.087 AM.',
          ),
        ),
      ]),
      VersionId: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'Unique, randomly generated, Unicode, UTF-8 encoded strings that are at most 1,024 bytes long. They cannot be edited.',
          ),
        ),
      ]),
      AdvancedBackupSettings: v.intersect([
        AdvancedBackupSettingsSchema,
        v.pipe(
          v.any(),
          v.description(
            'A list of <code>BackupOptions</code> settings for a resource type. This option is only available for Windows Volume Shadow Copy Service (VSS) backup jobs.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'CreateBackupPlanOutput' }),
)

export type CreateBackupPlanOutput = v.InferOutput<typeof CreateBackupPlanOutputSchema>

export const BackupPlanNameSchema = v.pipe(v.string(), v.metadata({ ref: 'BackupPlanName' }))

export type BackupPlanName = v.InferOutput<typeof BackupPlanNameSchema>

export const BackupRuleNameSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^[a-zA-Z0-9\-\_\.]{1,50}$/)),
  v.metadata({ ref: 'BackupRuleName' }),
)

export type BackupRuleName = v.InferOutput<typeof BackupRuleNameSchema>

export const BackupVaultNameSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^[a-zA-Z0-9\-\_]{2,50}$/)),
  v.metadata({ ref: 'BackupVaultName' }),
)

export type BackupVaultName = v.InferOutput<typeof BackupVaultNameSchema>

export const CronExpressionSchema = v.pipe(v.string(), v.metadata({ ref: 'CronExpression' }))

export type CronExpression = v.InferOutput<typeof CronExpressionSchema>

export const WindowMinutesSchema = v.pipe(
  v.pipe(v.number(), v.integer()),
  v.metadata({ ref: 'WindowMinutes' }),
)

export type WindowMinutes = v.InferOutput<typeof WindowMinutesSchema>

export const LongSchema = v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ ref: 'Long' }))

export type Long = v.InferOutput<typeof LongSchema>

export const LifecycleSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        MoveToColdStorageAfterDays: v.intersect([
          LongSchema,
          v.pipe(
            v.any(),
            v.description(
              'Specifies the number of days after creation that a recovery point is moved to cold storage.',
            ),
          ),
        ]),
        DeleteAfterDays: v.intersect([
          LongSchema,
          v.pipe(
            v.any(),
            v.description(
              'Specifies the number of days after creation that a recovery point is deleted. Must be greater than 90 days plus <code>MoveToColdStorageAfterDays</code>.',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      '<p>Contains an array of <code>Transition</code> objects specifying how long in days before a recovery point transitions to cold storage or is deleted.</p> <p>Backups transitioned to cold storage must be stored in cold storage for a minimum of 90 days. Therefore, on the console, the “retention” setting must be 90 days greater than the “transition to cold after days” setting. The “transition to cold after days” setting cannot be changed after a backup has been transitioned to cold.</p> <p>Resource types that are able to be transitioned to cold storage are listed in the "Lifecycle to cold storage" section of the <a href="https://docs.aws.amazon.com/aws-backup/latest/devguide/whatisbackup.html#features-by-resource"> Feature availability by resource</a> table. Backup ignores this expression for other resource types.</p>',
    ),
  ),
  v.metadata({ ref: 'Lifecycle' }),
)

export type Lifecycle = v.InferOutput<typeof LifecycleSchema>

export const TagValueSchema = v.pipe(v.string(), v.metadata({ ref: 'TagValue' }))

export type TagValue = v.InferOutput<typeof TagValueSchema>

export const TagsSchema = v.pipe(v.record(v.string(), TagValueSchema), v.metadata({ ref: 'Tags' }))

export type Tags = v.InferOutput<typeof TagsSchema>

export const CopyActionSchema = v.pipe(
  v.pipe(
    v.object({
      Lifecycle: v.optional(LifecycleSchema),
      DestinationBackupVaultArn: v.intersect([
        ARNSchema,
        v.pipe(
          v.any(),
          v.description(
            'An Amazon Resource Name (ARN) that uniquely identifies the destination backup vault for the copied backup. For example, <code>arn:aws:backup:us-east-1:123456789012:vault:aBackupVault</code>.',
          ),
        ),
      ]),
    }),
    v.description('The details of the copy operation.'),
  ),
  v.metadata({ ref: 'CopyAction' }),
)

export type CopyAction = v.InferOutput<typeof CopyActionSchema>

export const CopyActionsSchema = v.pipe(
  v.array(CopyActionSchema),
  v.metadata({ ref: 'CopyActions' }),
)

export type CopyActions = v.InferOutput<typeof CopyActionsSchema>

export const Boolean2Schema = v.pipe(v.boolean(), v.metadata({ ref: 'Boolean' }))

export type Boolean2 = v.InferOutput<typeof Boolean2Schema>

export const BackupRuleInputSchema = v.pipe(
  v.pipe(
    v.object({
      RuleName: v.intersect([
        BackupRuleNameSchema,
        v.pipe(
          v.any(),
          v.description(
            "A display name for a backup rule. Must contain 1 to 50 alphanumeric or '-_.' characters.",
          ),
        ),
      ]),
      TargetBackupVaultName: v.intersect([
        BackupVaultNameSchema,
        v.pipe(
          v.any(),
          v.description(
            'The name of a logical container where backups are stored. Backup vaults are identified by names that are unique to the account used to create them and the Amazon Web Services Region where they are created. They consist of lowercase letters, numbers, and hyphens.',
          ),
        ),
      ]),
      ScheduleExpression: v.optional(
        v.intersect([
          CronExpressionSchema,
          v.pipe(
            v.any(),
            v.description(
              'A CRON expression in UTC specifying when Backup initiates a backup job.',
            ),
          ),
        ]),
      ),
      StartWindowMinutes: v.optional(
        v.intersect([
          WindowMinutesSchema,
          v.pipe(
            v.any(),
            v.description(
              "A value in minutes after a backup is scheduled before a job will be canceled if it doesn't start successfully. This value is optional. If this value is included, it must be at least 60 minutes to avoid errors.",
            ),
          ),
        ]),
      ),
      CompletionWindowMinutes: v.optional(
        v.intersect([
          WindowMinutesSchema,
          v.pipe(
            v.any(),
            v.description(
              'A value in minutes after a backup job is successfully started before it must be completed or it will be canceled by Backup. This value is optional.',
            ),
          ),
        ]),
      ),
      Lifecycle: v.optional(
        v.intersect([
          LifecycleSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The lifecycle defines when a protected resource is transitioned to cold storage and when it expires. Backup will transition and expire backups automatically according to the lifecycle that you define. </p> <p>Backups transitioned to cold storage must be stored in cold storage for a minimum of 90 days. Therefore, the “retention” setting must be 90 days greater than the “transition to cold after days” setting. The “transition to cold after days” setting cannot be changed after a backup has been transitioned to cold.</p> <p>Resource types that are able to be transitioned to cold storage are listed in the "Lifecycle to cold storage" section of the <a href="https://docs.aws.amazon.com/aws-backup/latest/devguide/whatisbackup.html#features-by-resource"> Feature availability by resource</a> table. Backup ignores this expression for other resource types.</p>',
            ),
          ),
        ]),
      ),
      RecoveryPointTags: v.optional(
        v.intersect([
          TagsSchema,
          v.pipe(
            v.any(),
            v.description(
              'To help organize your resources, you can assign your own metadata to the resources that you create. Each tag is a key-value pair.',
            ),
          ),
        ]),
      ),
      CopyActions: v.optional(
        v.intersect([
          CopyActionsSchema,
          v.pipe(
            v.any(),
            v.description(
              'An array of <code>CopyAction</code> objects, which contains the details of the copy operation.',
            ),
          ),
        ]),
      ),
      EnableContinuousBackup: v.optional(
        v.intersect([
          Boolean2Schema,
          v.pipe(
            v.any(),
            v.description(
              'Specifies whether Backup creates continuous backups. True causes Backup to create continuous backups capable of point-in-time restore (PITR). False (or not specified) causes Backup to create snapshot backups.',
            ),
          ),
        ]),
      ),
    }),
    v.description('Specifies a scheduled task used to back up a selection of resources.'),
  ),
  v.metadata({ ref: 'BackupRuleInput' }),
)

export type BackupRuleInput = v.InferOutput<typeof BackupRuleInputSchema>

export const BackupRulesInputSchema = v.pipe(
  v.array(BackupRuleInputSchema),
  v.metadata({ ref: 'BackupRulesInput' }),
)

export type BackupRulesInput = v.InferOutput<typeof BackupRulesInputSchema>

export const LimitExceededExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'LimitExceededException' }),
)

export type LimitExceededException = v.InferOutput<typeof LimitExceededExceptionSchema>

export const AlreadyExistsExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'AlreadyExistsException' }),
)

export type AlreadyExistsException = v.InferOutput<typeof AlreadyExistsExceptionSchema>

export const CreateBackupSelectionOutputSchema = v.pipe(
  v.partial(
    v.object({
      SelectionId: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'Uniquely identifies the body of a request to assign a set of resources to a backup plan.',
          ),
        ),
      ]),
      BackupPlanId: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('Uniquely identifies a backup plan.')),
      ]),
      CreationDate: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description(
            'The date and time a backup selection is created, in Unix format and Coordinated Universal Time (UTC). The value of <code>CreationDate</code> is accurate to milliseconds. For example, the value 1516925490.087 represents Friday, January 26, 2018 12:11:30.087 AM.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'CreateBackupSelectionOutput' }),
)

export type CreateBackupSelectionOutput = v.InferOutput<typeof CreateBackupSelectionOutputSchema>

export const BackupSelectionNameSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^[a-zA-Z0-9\-\_\.]{1,50}$/)),
  v.metadata({ ref: 'BackupSelectionName' }),
)

export type BackupSelectionName = v.InferOutput<typeof BackupSelectionNameSchema>

export const IAMRoleArnSchema = v.pipe(v.string(), v.metadata({ ref: 'IAMRoleArn' }))

export type IAMRoleArn = v.InferOutput<typeof IAMRoleArnSchema>

export const ResourceArnsSchema = v.pipe(v.array(ARNSchema), v.metadata({ ref: 'ResourceArns' }))

export type ResourceArns = v.InferOutput<typeof ResourceArnsSchema>

export const ConditionTypeSchema = v.pipe(
  v.literal('STRINGEQUALS'),
  v.metadata({ ref: 'ConditionType' }),
)

export type ConditionType = v.InferOutput<typeof ConditionTypeSchema>

export const ConditionKeySchema = v.pipe(v.string(), v.metadata({ ref: 'ConditionKey' }))

export type ConditionKey = v.InferOutput<typeof ConditionKeySchema>

export const ConditionValueSchema = v.pipe(v.string(), v.metadata({ ref: 'ConditionValue' }))

export type ConditionValue = v.InferOutput<typeof ConditionValueSchema>

export const ConditionSchema = v.pipe(
  v.pipe(
    v.object({
      ConditionType: v.intersect([
        ConditionTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'An operation applied to a key-value pair used to assign resources to your backup plan. Condition only supports <code>StringEquals</code>. For more flexible assignment options, including <code>StringLike</code> and the ability to exclude resources from your backup plan, use <code>Conditions</code> (with an "s" on the end) for your <a href="https://docs.aws.amazon.com/aws-backup/latest/devguide/API_BackupSelection.html"> <code>BackupSelection</code> </a>.',
          ),
        ),
      ]),
      ConditionKey: v.intersect([
        ConditionKeySchema,
        v.pipe(
          v.any(),
          v.description(
            'The key in a key-value pair. For example, in the tag <code>Department: Accounting</code>, <code>Department</code> is the key.',
          ),
        ),
      ]),
      ConditionValue: v.intersect([
        ConditionValueSchema,
        v.pipe(
          v.any(),
          v.description(
            'The value in a key-value pair. For example, in the tag <code>Department: Accounting</code>, <code>Accounting</code> is the value.',
          ),
        ),
      ]),
    }),
    v.description(
      'Contains an array of triplets made up of a condition type (such as <code>StringEquals</code>), a key, and a value. Used to filter resources using their tags and assign them to a backup plan. Case sensitive.',
    ),
  ),
  v.metadata({ ref: 'Condition' }),
)

export type Condition = v.InferOutput<typeof ConditionSchema>

export const ListOfTagsSchema = v.pipe(v.array(ConditionSchema), v.metadata({ ref: 'ListOfTags' }))

export type ListOfTags = v.InferOutput<typeof ListOfTagsSchema>

export const ConditionParameterSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        ConditionKey: v.intersect([
          ConditionKeySchema,
          v.pipe(
            v.any(),
            v.description(
              'The key in a key-value pair. For example, in the tag <code>Department: Accounting</code>, <code>Department</code> is the key.',
            ),
          ),
        ]),
        ConditionValue: v.intersect([
          ConditionValueSchema,
          v.pipe(
            v.any(),
            v.description(
              'The value in a key-value pair. For example, in the tag <code>Department: Accounting</code>, <code>Accounting</code> is the value.',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      'Includes information about tags you define to assign tagged resources to a backup plan.',
    ),
  ),
  v.metadata({ ref: 'ConditionParameter' }),
)

export type ConditionParameter = v.InferOutput<typeof ConditionParameterSchema>

export const ConditionParametersSchema = v.pipe(
  v.array(ConditionParameterSchema),
  v.metadata({ ref: 'ConditionParameters' }),
)

export type ConditionParameters = v.InferOutput<typeof ConditionParametersSchema>

export const ConditionsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        StringEquals: v.intersect([
          ConditionParametersSchema,
          v.pipe(
            v.any(),
            v.description(
              'Filters the values of your tagged resources for only those resources that you tagged with the same value. Also called "exact matching."',
            ),
          ),
        ]),
        StringNotEquals: v.intersect([
          ConditionParametersSchema,
          v.pipe(
            v.any(),
            v.description(
              'Filters the values of your tagged resources for only those resources that you tagged that do not have the same value. Also called "negated matching."',
            ),
          ),
        ]),
        StringLike: v.intersect([
          ConditionParametersSchema,
          v.pipe(
            v.any(),
            v.description(
              'Filters the values of your tagged resources for matching tag values with the use of a wildcard character (*) anywhere in the string. For example, "prod*" or "*rod*" matches the tag value "production".',
            ),
          ),
        ]),
        StringNotLike: v.intersect([
          ConditionParametersSchema,
          v.pipe(
            v.any(),
            v.description(
              'Filters the values of your tagged resources for non-matching tag values with the use of a wildcard character (*) anywhere in the string.',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      'Contains information about which resources to include or exclude from a backup plan using their tags. Conditions are case sensitive.',
    ),
  ),
  v.metadata({ ref: 'Conditions' }),
)

export type Conditions = v.InferOutput<typeof ConditionsSchema>

export const CreateBackupVaultOutputSchema = v.pipe(
  v.partial(
    v.object({
      BackupVaultName: v.intersect([
        BackupVaultNameSchema,
        v.pipe(
          v.any(),
          v.description(
            'The name of a logical container where backups are stored. Backup vaults are identified by names that are unique to the account used to create them and the Region where they are created. They consist of lowercase letters, numbers, and hyphens.',
          ),
        ),
      ]),
      BackupVaultArn: v.intersect([
        ARNSchema,
        v.pipe(
          v.any(),
          v.description(
            'An Amazon Resource Name (ARN) that uniquely identifies a backup vault; for example, <code>arn:aws:backup:us-east-1:123456789012:vault:aBackupVault</code>.',
          ),
        ),
      ]),
      CreationDate: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description(
            'The date and time a backup vault is created, in Unix format and Coordinated Universal Time (UTC). The value of <code>CreationDate</code> is accurate to milliseconds. For example, the value 1516925490.087 represents Friday, January 26, 2018 12:11:30.087 AM.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'CreateBackupVaultOutput' }),
)

export type CreateBackupVaultOutput = v.InferOutput<typeof CreateBackupVaultOutputSchema>

export const FrameworkNameSchema = v.pipe(
  v.pipe(v.string(), v.regex(/[a-zA-Z][_a-zA-Z0-9]*/), v.minCodePoints(1), v.maxCodePoints(256)),
  v.metadata({ ref: 'FrameworkName' }),
)

export type FrameworkName = v.InferOutput<typeof FrameworkNameSchema>

export const CreateFrameworkOutputSchema = v.pipe(
  v.partial(
    v.object({
      FrameworkName: v.intersect([
        FrameworkNameSchema,
        v.pipe(
          v.any(),
          v.description(
            'The unique name of the framework. The name must be between 1 and 256 characters, starting with a letter, and consisting of letters (a-z, A-Z), numbers (0-9), and underscores (_).',
          ),
        ),
      ]),
      FrameworkArn: v.intersect([
        ARNSchema,
        v.pipe(
          v.any(),
          v.description(
            'An Amazon Resource Name (ARN) that uniquely identifies a resource. The format of the ARN depends on the resource type.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'CreateFrameworkOutput' }),
)

export type CreateFrameworkOutput = v.InferOutput<typeof CreateFrameworkOutputSchema>

export const ControlNameSchema = v.pipe(v.string(), v.metadata({ ref: 'ControlName' }))

export type ControlName = v.InferOutput<typeof ControlNameSchema>

export const ParameterNameSchema = v.pipe(v.string(), v.metadata({ ref: 'ParameterName' }))

export type ParameterName = v.InferOutput<typeof ParameterNameSchema>

export const ParameterValueSchema = v.pipe(v.string(), v.metadata({ ref: 'ParameterValue' }))

export type ParameterValue = v.InferOutput<typeof ParameterValueSchema>

export const ControlInputParameterSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        ParameterName: v.intersect([
          ParameterNameSchema,
          v.pipe(
            v.any(),
            v.description(
              'The name of a parameter, for example, <code>BackupPlanFrequency</code>.',
            ),
          ),
        ]),
        ParameterValue: v.intersect([
          ParameterValueSchema,
          v.pipe(
            v.any(),
            v.description('The value of parameter, for example, <code>hourly</code>.'),
          ),
        ]),
      }),
    ),
    v.description(
      'A list of parameters for a control. A control can have zero, one, or more than one parameter. An example of a control with two parameters is: "backup plan frequency is at least <code>daily</code> and the retention period is at least <code>1 year</code>". The first parameter is <code>daily</code>. The second parameter is <code>1 year</code>.',
    ),
  ),
  v.metadata({ ref: 'ControlInputParameter' }),
)

export type ControlInputParameter = v.InferOutput<typeof ControlInputParameterSchema>

export const ControlInputParametersSchema = v.pipe(
  v.array(ControlInputParameterSchema),
  v.metadata({ ref: 'ControlInputParameters' }),
)

export type ControlInputParameters = v.InferOutput<typeof ControlInputParametersSchema>

export const ComplianceResourceIdListSchema = v.pipe(
  v.pipe(v.array(StringSchema), v.minLength(1), v.maxLength(100)),
  v.metadata({ ref: 'ComplianceResourceIdList' }),
)

export type ComplianceResourceIdList = v.InferOutput<typeof ComplianceResourceIdListSchema>

export const ResourceTypeListSchema = v.pipe(
  v.array(ARNSchema),
  v.metadata({ ref: 'ResourceTypeList' }),
)

export type ResourceTypeList = v.InferOutput<typeof ResourceTypeListSchema>

export const StringMapSchema = v.pipe(
  v.record(v.string(), StringSchema),
  v.metadata({ ref: 'stringMap' }),
)

export type StringMap = v.InferOutput<typeof StringMapSchema>

export const ControlScopeSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        ComplianceResourceIds: v.intersect([
          ComplianceResourceIdListSchema,
          v.pipe(
            v.any(),
            v.description(
              'The ID of the only Amazon Web Services resource that you want your control scope to contain.',
            ),
          ),
        ]),
        ComplianceResourceTypes: v.intersect([
          ResourceTypeListSchema,
          v.pipe(
            v.any(),
            v.description(
              'Describes whether the control scope includes one or more types of resources, such as <code>EFS</code> or <code>RDS</code>.',
            ),
          ),
        ]),
        Tags: v.intersect([
          StringMapSchema,
          v.pipe(
            v.any(),
            v.description(
              'The tag key-value pair applied to those Amazon Web Services resources that you want to trigger an evaluation for a rule. A maximum of one key-value pair can be provided. The tag value is optional, but it cannot be an empty string. The structure to assign a tag is: <code>[{"Key":"string","Value":"string"}]</code>.',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      '<p>A framework consists of one or more controls. Each control has its own control scope. The control scope can include one or more resource types, a combination of a tag key and value, or a combination of one resource type and one resource ID. If no scope is specified, evaluations for the rule are triggered when any resource in your recording group changes in configuration.</p> <note> <p>To set a control scope that includes all of a particular resource, leave the <code>ControlScope</code> empty or do not pass it when calling <code>CreateFramework</code>.</p> </note>',
    ),
  ),
  v.metadata({ ref: 'ControlScope' }),
)

export type ControlScope = v.InferOutput<typeof ControlScopeSchema>

export const FrameworkControlSchema = v.pipe(
  v.pipe(
    v.object({
      ControlName: v.intersect([
        ControlNameSchema,
        v.pipe(
          v.any(),
          v.description('The name of a control. This name is between 1 and 256 characters.'),
        ),
      ]),
      ControlInputParameters: v.optional(
        v.intersect([
          ControlInputParametersSchema,
          v.pipe(
            v.any(),
            v.description(
              'A list of <code>ParameterName</code> and <code>ParameterValue</code> pairs.',
            ),
          ),
        ]),
      ),
      ControlScope: v.optional(
        v.intersect([
          ControlScopeSchema,
          v.pipe(
            v.any(),
            v.description(
              'The scope of a control. The control scope defines what the control will evaluate. Three examples of control scopes are: a specific backup plan, all backup plans with a specific tag, or all backup plans. For more information, see <a href="aws-backup/latest/devguide/API_ControlScope.html"> <code>ControlScope</code>.</a> ',
            ),
          ),
        ]),
      ),
    }),
    v.description(
      'Contains detailed information about all of the controls of a framework. Each framework must contain at least one control.',
    ),
  ),
  v.metadata({ ref: 'FrameworkControl' }),
)

export type FrameworkControl = v.InferOutput<typeof FrameworkControlSchema>

export const LegalHoldStatusSchema = v.pipe(
  v.picklist(['CREATING', 'ACTIVE', 'CANCELING', 'CANCELED']),
  v.metadata({ ref: 'LegalHoldStatus' }),
)

export type LegalHoldStatus = v.InferOutput<typeof LegalHoldStatusSchema>

export const VaultNamesSchema = v.pipe(v.array(StringSchema), v.metadata({ ref: 'VaultNames' }))

export type VaultNames = v.InferOutput<typeof VaultNamesSchema>

export const ResourceIdentifiersSchema = v.pipe(
  v.array(StringSchema),
  v.metadata({ ref: 'ResourceIdentifiers' }),
)

export type ResourceIdentifiers = v.InferOutput<typeof ResourceIdentifiersSchema>

export const DateRangeSchema = v.pipe(
  v.pipe(
    v.object({
      FromDate: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>This value is the beginning date, inclusive.</p> <p>The date and time are in Unix format and Coordinated Universal Time (UTC), and it is accurate to milliseconds (milliseconds are optional).</p>',
          ),
        ),
      ]),
      ToDate: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>This value is the end date, inclusive.</p> <p>The date and time are in Unix format and Coordinated Universal Time (UTC), and it is accurate to milliseconds (milliseconds are optional).</p>',
          ),
        ),
      ]),
    }),
    v.description(
      '<p>This is a resource filter containing FromDate: DateTime and ToDate: DateTime. Both values are required. Future DateTime values are not permitted.</p> <p>The date and time are in Unix format and Coordinated Universal Time (UTC), and it is accurate to milliseconds ((milliseconds are optional). For example, the value 1516925490.087 represents Friday, January 26, 2018 12:11:30.087 AM.</p>',
    ),
  ),
  v.metadata({ ref: 'DateRange' }),
)

export type DateRange = v.InferOutput<typeof DateRangeSchema>

export const RecoveryPointSelectionSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        VaultNames: v.intersect([
          VaultNamesSchema,
          v.pipe(
            v.any(),
            v.description(
              'These are the names of the vaults in which the selected recovery points are contained.',
            ),
          ),
        ]),
        ResourceIdentifiers: v.intersect([
          ResourceIdentifiersSchema,
          v.pipe(
            v.any(),
            v.description(
              'These are the resources included in the resource selection (including type of resources and vaults).',
            ),
          ),
        ]),
        DateRange: DateRangeSchema,
      }),
    ),
    v.description(
      'This specifies criteria to assign a set of resources, such as resource types or backup vaults.',
    ),
  ),
  v.metadata({ ref: 'RecoveryPointSelection' }),
)

export type RecoveryPointSelection = v.InferOutput<typeof RecoveryPointSelectionSchema>

export const CreateLegalHoldOutputSchema = v.pipe(
  v.partial(
    v.object({
      Title: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'This is the string title of the legal hold returned after creating the legal hold.',
          ),
        ),
      ]),
      Status: v.intersect([
        LegalHoldStatusSchema,
        v.pipe(
          v.any(),
          v.description(
            'This displays the status of the legal hold returned after creating the legal hold. Statuses can be <code>ACTIVE</code>, <code>PENDING</code>, <code>CANCELED</code>, <code>CANCELING</code>, or <code>FAILED</code>.',
          ),
        ),
      ]),
      Description: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('This is the returned string description of the legal hold.'),
        ),
      ]),
      LegalHoldId: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('Legal hold ID returned for the specified legal hold on a recovery point.'),
        ),
      ]),
      LegalHoldArn: v.intersect([
        ARNSchema,
        v.pipe(
          v.any(),
          v.description('This is the ARN (Amazon Resource Number) of the created legal hold.'),
        ),
      ]),
      CreationDate: v.intersect([
        TimestampSchema,
        v.pipe(v.any(), v.description('Time in number format when legal hold was created.')),
      ]),
      RecoveryPointSelection: v.intersect([
        RecoveryPointSelectionSchema,
        v.pipe(
          v.any(),
          v.description(
            'This specifies criteria to assign a set of resources, such as resource types or backup vaults.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'CreateLegalHoldOutput' }),
)

export type CreateLegalHoldOutput = v.InferOutput<typeof CreateLegalHoldOutputSchema>

export const ReportPlanNameSchema = v.pipe(
  v.pipe(v.string(), v.regex(/[a-zA-Z][_a-zA-Z0-9]*/), v.minCodePoints(1), v.maxCodePoints(256)),
  v.metadata({ ref: 'ReportPlanName' }),
)

export type ReportPlanName = v.InferOutput<typeof ReportPlanNameSchema>

export const CreateReportPlanOutputSchema = v.pipe(
  v.partial(
    v.object({
      ReportPlanName: v.intersect([
        ReportPlanNameSchema,
        v.pipe(v.any(), v.description('The unique name of the report plan.')),
      ]),
      ReportPlanArn: v.intersect([
        ARNSchema,
        v.pipe(
          v.any(),
          v.description(
            'An Amazon Resource Name (ARN) that uniquely identifies a resource. The format of the ARN depends on the resource type.',
          ),
        ),
      ]),
      CreationTime: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description(
            'The date and time a backup vault is created, in Unix format and Coordinated Universal Time (UTC). The value of <code>CreationTime</code> is accurate to milliseconds. For example, the value 1516925490.087 represents Friday, January 26, 2018 12:11:30.087 AM.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'CreateReportPlanOutput' }),
)

export type CreateReportPlanOutput = v.InferOutput<typeof CreateReportPlanOutputSchema>

export const FormatListSchema = v.pipe(v.array(StringSchema), v.metadata({ ref: 'FormatList' }))

export type FormatList = v.InferOutput<typeof FormatListSchema>

export const StringListSchema = v.pipe(v.array(StringSchema), v.metadata({ ref: 'stringList' }))

export type StringList = v.InferOutput<typeof StringListSchema>

export const IntegerSchema = v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ ref: 'integer' }))

export type Integer = v.InferOutput<typeof IntegerSchema>

export const DeleteBackupPlanOutputSchema = v.pipe(
  v.partial(
    v.object({
      BackupPlanId: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('Uniquely identifies a backup plan.')),
      ]),
      BackupPlanArn: v.intersect([
        ARNSchema,
        v.pipe(
          v.any(),
          v.description(
            'An Amazon Resource Name (ARN) that uniquely identifies a backup plan; for example, <code>arn:aws:backup:us-east-1:123456789012:plan:8F81F553-3A74-4A3F-B93D-B3360DC80C50</code>.',
          ),
        ),
      ]),
      DeletionDate: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description(
            'The date and time a backup plan is deleted, in Unix format and Coordinated Universal Time (UTC). The value of <code>DeletionDate</code> is accurate to milliseconds. For example, the value 1516925490.087 represents Friday, January 26, 2018 12:11:30.087 AM.',
          ),
        ),
      ]),
      VersionId: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'Unique, randomly generated, Unicode, UTF-8 encoded strings that are at most 1,024 bytes long. Version IDs cannot be edited.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'DeleteBackupPlanOutput' }),
)

export type DeleteBackupPlanOutput = v.InferOutput<typeof DeleteBackupPlanOutputSchema>

export const InvalidRequestExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'InvalidRequestException' }),
)

export type InvalidRequestException = v.InferOutput<typeof InvalidRequestExceptionSchema>

export const ConflictExceptionSchema = v.pipe(v.any(), v.metadata({ ref: 'ConflictException' }))

export type ConflictException = v.InferOutput<typeof ConflictExceptionSchema>

export const AccountIdSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^[0-9]{12}$/)),
  v.metadata({ ref: 'AccountId' }),
)

export type AccountId = v.InferOutput<typeof AccountIdSchema>

export const BackupJobStateSchema = v.pipe(
  v.picklist([
    'CREATED',
    'PENDING',
    'RUNNING',
    'ABORTING',
    'ABORTED',
    'COMPLETED',
    'FAILED',
    'EXPIRED',
    'PARTIAL',
  ]),
  v.metadata({ ref: 'BackupJobState' }),
)

export type BackupJobState = v.InferOutput<typeof BackupJobStateSchema>

export const RecoveryPointCreatorSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        BackupPlanId: v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('Uniquely identifies a backup plan.')),
        ]),
        BackupPlanArn: v.intersect([
          ARNSchema,
          v.pipe(
            v.any(),
            v.description(
              'An Amazon Resource Name (ARN) that uniquely identifies a backup plan; for example, <code>arn:aws:backup:us-east-1:123456789012:plan:8F81F553-3A74-4A3F-B93D-B3360DC80C50</code>.',
            ),
          ),
        ]),
        BackupPlanVersion: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              'Version IDs are unique, randomly generated, Unicode, UTF-8 encoded strings that are at most 1,024 bytes long. They cannot be edited.',
            ),
          ),
        ]),
        BackupRuleId: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              'Uniquely identifies a rule used to schedule the backup of a selection of resources.',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      'Contains information about the backup plan and rule that Backup used to initiate the recovery point backup.',
    ),
  ),
  v.metadata({ ref: 'RecoveryPointCreator' }),
)

export type RecoveryPointCreator = v.InferOutput<typeof RecoveryPointCreatorSchema>

export const BooleanSchema = v.pipe(v.boolean(), v.metadata({ ref: 'boolean' }))

export type Boolean = v.InferOutput<typeof BooleanSchema>

export const BackupJobChildJobsInStateSchema = v.pipe(
  v.record(v.string(), LongSchema),
  v.metadata({ ref: 'BackupJobChildJobsInState' }),
)

export type BackupJobChildJobsInState = v.InferOutput<typeof BackupJobChildJobsInStateSchema>

export const DescribeBackupJobOutputSchema = v.pipe(
  v.partial(
    v.object({
      AccountId: v.intersect([
        AccountIdSchema,
        v.pipe(v.any(), v.description('Returns the account ID that owns the backup job.')),
      ]),
      BackupJobId: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('Uniquely identifies a request to Backup to back up a resource.'),
        ),
      ]),
      BackupVaultName: v.intersect([
        BackupVaultNameSchema,
        v.pipe(
          v.any(),
          v.description(
            'The name of a logical container where backups are stored. Backup vaults are identified by names that are unique to the account used to create them and the Amazon Web Services Region where they are created. They consist of lowercase letters, numbers, and hyphens.',
          ),
        ),
      ]),
      BackupVaultArn: v.intersect([
        ARNSchema,
        v.pipe(
          v.any(),
          v.description(
            'An Amazon Resource Name (ARN) that uniquely identifies a backup vault; for example, <code>arn:aws:backup:us-east-1:123456789012:vault:aBackupVault</code>.',
          ),
        ),
      ]),
      RecoveryPointArn: v.intersect([
        ARNSchema,
        v.pipe(
          v.any(),
          v.description(
            'An ARN that uniquely identifies a recovery point; for example, <code>arn:aws:backup:us-east-1:123456789012:recovery-point:1EB3B5E7-9EB0-435A-A80B-108B488B0D45</code>.',
          ),
        ),
      ]),
      ResourceArn: v.intersect([
        ARNSchema,
        v.pipe(
          v.any(),
          v.description(
            'An ARN that uniquely identifies a saved resource. The format of the ARN depends on the resource type.',
          ),
        ),
      ]),
      CreationDate: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description(
            'The date and time that a backup job is created, in Unix format and Coordinated Universal Time (UTC). The value of <code>CreationDate</code> is accurate to milliseconds. For example, the value 1516925490.087 represents Friday, January 26, 2018 12:11:30.087 AM.',
          ),
        ),
      ]),
      CompletionDate: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description(
            'The date and time that a job to create a backup job is completed, in Unix format and Coordinated Universal Time (UTC). The value of <code>CompletionDate</code> is accurate to milliseconds. For example, the value 1516925490.087 represents Friday, January 26, 2018 12:11:30.087 AM.',
          ),
        ),
      ]),
      State: v.intersect([
        BackupJobStateSchema,
        v.pipe(v.any(), v.description('The current state of a resource recovery point.')),
      ]),
      StatusMessage: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'A detailed message explaining the status of the job to back up a resource.',
          ),
        ),
      ]),
      PercentDone: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'Contains an estimated percentage that is complete of a job at the time the job status was queried.',
          ),
        ),
      ]),
      BackupSizeInBytes: v.intersect([
        LongSchema,
        v.pipe(v.any(), v.description('The size, in bytes, of a backup.')),
      ]),
      IamRoleArn: v.intersect([
        IAMRoleArnSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies the IAM role ARN used to create the target recovery point; for example, <code>arn:aws:iam::123456789012:role/S3Access</code>.',
          ),
        ),
      ]),
      CreatedBy: v.intersect([
        RecoveryPointCreatorSchema,
        v.pipe(
          v.any(),
          v.description(
            'Contains identifying information about the creation of a backup job, including the <code>BackupPlanArn</code>, <code>BackupPlanId</code>, <code>BackupPlanVersion</code>, and <code>BackupRuleId</code> of the backup plan that is used to create it.',
          ),
        ),
      ]),
      ResourceType: v.intersect([
        ResourceTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The type of Amazon Web Services resource to be backed up; for example, an Amazon Elastic Block Store (Amazon EBS) volume or an Amazon Relational Database Service (Amazon RDS) database.',
          ),
        ),
      ]),
      BytesTransferred: v.intersect([
        LongSchema,
        v.pipe(
          v.any(),
          v.description(
            'The size in bytes transferred to a backup vault at the time that the job status was queried.',
          ),
        ),
      ]),
      ExpectedCompletionDate: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description(
            'The date and time that a job to back up resources is expected to be completed, in Unix format and Coordinated Universal Time (UTC). The value of <code>ExpectedCompletionDate</code> is accurate to milliseconds. For example, the value 1516925490.087 represents Friday, January 26, 2018 12:11:30.087 AM.',
          ),
        ),
      ]),
      StartBy: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies the time in Unix format and Coordinated Universal Time (UTC) when a backup job must be started before it is canceled. The value is calculated by adding the start window to the scheduled time. So if the scheduled time were 6:00 PM and the start window is 2 hours, the <code>StartBy</code> time would be 8:00 PM on the date specified. The value of <code>StartBy</code> is accurate to milliseconds. For example, the value 1516925490.087 represents Friday, January 26, 2018 12:11:30.087 AM.',
          ),
        ),
      ]),
      BackupOptions: v.intersect([
        BackupOptionsSchema,
        v.pipe(
          v.any(),
          v.description(
            'Represents the options specified as part of backup plan or on-demand backup job.',
          ),
        ),
      ]),
      BackupType: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'Represents the actual backup type selected for a backup job. For example, if a successful Windows Volume Shadow Copy Service (VSS) backup was taken, <code>BackupType</code> returns <code>"WindowsVSS"</code>. If <code>BackupType</code> is empty, then the backup type was a regular backup.',
          ),
        ),
      ]),
      ParentJobId: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('This returns the parent (composite) resource backup job ID.'),
        ),
      ]),
      IsParent: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            'This returns the boolean value that a backup job is a parent (composite) job.',
          ),
        ),
      ]),
      NumberOfChildJobs: v.intersect([
        LongSchema,
        v.pipe(v.any(), v.description('This returns the number of child (nested) backup jobs.')),
      ]),
      ChildJobsInState: v.intersect([
        BackupJobChildJobsInStateSchema,
        v.pipe(
          v.any(),
          v.description('This returns the statistics of the included child (nested) backup jobs.'),
        ),
      ]),
      ResourceName: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'This is the non-unique name of the resource that belongs to the specified backup.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'DescribeBackupJobOutput' }),
)

export type DescribeBackupJobOutput = v.InferOutput<typeof DescribeBackupJobOutputSchema>

export const DependencyFailureExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'DependencyFailureException' }),
)

export type DependencyFailureException = v.InferOutput<typeof DependencyFailureExceptionSchema>

export const Long2Schema = v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ ref: 'long' }))

export type Long2 = v.InferOutput<typeof Long2Schema>

export const DescribeBackupVaultOutputSchema = v.pipe(
  v.partial(
    v.object({
      BackupVaultName: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The name of a logical container where backups are stored. Backup vaults are identified by names that are unique to the account used to create them and the Region where they are created. They consist of lowercase letters, numbers, and hyphens.',
          ),
        ),
      ]),
      BackupVaultArn: v.intersect([
        ARNSchema,
        v.pipe(
          v.any(),
          v.description(
            'An Amazon Resource Name (ARN) that uniquely identifies a backup vault; for example, <code>arn:aws:backup:us-east-1:123456789012:vault:aBackupVault</code>.',
          ),
        ),
      ]),
      EncryptionKeyArn: v.intersect([
        ARNSchema,
        v.pipe(
          v.any(),
          v.description(
            'The server-side encryption key that is used to protect your backups; for example, <code>arn:aws:kms:us-west-2:111122223333:key/1234abcd-12ab-34cd-56ef-1234567890ab</code>.',
          ),
        ),
      ]),
      CreationDate: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description(
            'The date and time that a backup vault is created, in Unix format and Coordinated Universal Time (UTC). The value of <code>CreationDate</code> is accurate to milliseconds. For example, the value 1516925490.087 represents Friday, January 26, 2018 12:11:30.087 AM.',
          ),
        ),
      ]),
      CreatorRequestId: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'A unique string that identifies the request and allows failed requests to be retried without the risk of running the operation twice.',
          ),
        ),
      ]),
      NumberOfRecoveryPoints: v.intersect([
        Long2Schema,
        v.pipe(
          v.any(),
          v.description('The number of recovery points that are stored in a backup vault.'),
        ),
      ]),
      Locked: v.intersect([
        Boolean2Schema,
        v.pipe(
          v.any(),
          v.description(
            'A Boolean that indicates whether Backup Vault Lock is currently protecting the backup vault. <code>True</code> means that Vault Lock causes delete or update operations on the recovery points stored in the vault to fail.',
          ),
        ),
      ]),
      MinRetentionDays: v.intersect([
        LongSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The Backup Vault Lock setting that specifies the minimum retention period that the vault retains its recovery points. If this parameter is not specified, Vault Lock does not enforce a minimum retention period.</p> <p>If specified, any backup or copy job to the vault must have a lifecycle policy with a retention period equal to or longer than the minimum retention period. If the job's retention period is shorter than that minimum retention period, then the vault fails the backup or copy job, and you should either modify your lifecycle settings or use a different vault. Recovery points already stored in the vault prior to Vault Lock are not affected.</p>",
          ),
        ),
      ]),
      MaxRetentionDays: v.intersect([
        LongSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The Backup Vault Lock setting that specifies the maximum retention period that the vault retains its recovery points. If this parameter is not specified, Vault Lock does not enforce a maximum retention period on the recovery points in the vault (allowing indefinite storage).</p> <p>If specified, any backup or copy job to the vault must have a lifecycle policy with a retention period equal to or shorter than the maximum retention period. If the job's retention period is longer than that maximum retention period, then the vault fails the backup or copy job, and you should either modify your lifecycle settings or use a different vault. Recovery points already stored in the vault prior to Vault Lock are not affected.</p>",
          ),
        ),
      ]),
      LockDate: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The date and time when Backup Vault Lock configuration cannot be changed or deleted.</p> <p>If you applied Vault Lock to your vault without specifying a lock date, you can change any of your Vault Lock settings, or delete Vault Lock from the vault entirely, at any time.</p> <p>This value is in Unix format, Coordinated Universal Time (UTC), and accurate to milliseconds. For example, the value 1516925490.087 represents Friday, January 26, 2018 12:11:30.087 AM.</p>',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'DescribeBackupVaultOutput' }),
)

export type DescribeBackupVaultOutput = v.InferOutput<typeof DescribeBackupVaultOutputSchema>

export const CopyJobStateSchema = v.pipe(
  v.picklist(['CREATED', 'RUNNING', 'COMPLETED', 'FAILED', 'PARTIAL']),
  v.metadata({ ref: 'CopyJobState' }),
)

export type CopyJobState = v.InferOutput<typeof CopyJobStateSchema>

export const CopyJobChildJobsInStateSchema = v.pipe(
  v.record(v.string(), LongSchema),
  v.metadata({ ref: 'CopyJobChildJobsInState' }),
)

export type CopyJobChildJobsInState = v.InferOutput<typeof CopyJobChildJobsInStateSchema>

export const CopyJobSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        AccountId: v.intersect([
          AccountIdSchema,
          v.pipe(v.any(), v.description('The account ID that owns the copy job.')),
        ]),
        CopyJobId: v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('Uniquely identifies a copy job.')),
        ]),
        SourceBackupVaultArn: v.intersect([
          ARNSchema,
          v.pipe(
            v.any(),
            v.description(
              'An Amazon Resource Name (ARN) that uniquely identifies a source copy vault; for example, <code>arn:aws:backup:us-east-1:123456789012:vault:aBackupVault</code>. ',
            ),
          ),
        ]),
        SourceRecoveryPointArn: v.intersect([
          ARNSchema,
          v.pipe(
            v.any(),
            v.description(
              'An ARN that uniquely identifies a source recovery point; for example, <code>arn:aws:backup:us-east-1:123456789012:recovery-point:1EB3B5E7-9EB0-435A-A80B-108B488B0D45</code>.',
            ),
          ),
        ]),
        DestinationBackupVaultArn: v.intersect([
          ARNSchema,
          v.pipe(
            v.any(),
            v.description(
              'An Amazon Resource Name (ARN) that uniquely identifies a destination copy vault; for example, <code>arn:aws:backup:us-east-1:123456789012:vault:aBackupVault</code>.',
            ),
          ),
        ]),
        DestinationRecoveryPointArn: v.intersect([
          ARNSchema,
          v.pipe(
            v.any(),
            v.description(
              'An ARN that uniquely identifies a destination recovery point; for example, <code>arn:aws:backup:us-east-1:123456789012:recovery-point:1EB3B5E7-9EB0-435A-A80B-108B488B0D45</code>.',
            ),
          ),
        ]),
        ResourceArn: v.intersect([
          ARNSchema,
          v.pipe(
            v.any(),
            v.description(
              'The Amazon Web Services resource to be copied; for example, an Amazon Elastic Block Store (Amazon EBS) volume or an Amazon Relational Database Service (Amazon RDS) database.',
            ),
          ),
        ]),
        CreationDate: v.intersect([
          TimestampSchema,
          v.pipe(
            v.any(),
            v.description(
              'The date and time a copy job is created, in Unix format and Coordinated Universal Time (UTC). The value of <code>CreationDate</code> is accurate to milliseconds. For example, the value 1516925490.087 represents Friday, January 26, 2018 12:11:30.087 AM.',
            ),
          ),
        ]),
        CompletionDate: v.intersect([
          TimestampSchema,
          v.pipe(
            v.any(),
            v.description(
              'The date and time a copy job is completed, in Unix format and Coordinated Universal Time (UTC). The value of <code>CompletionDate</code> is accurate to milliseconds. For example, the value 1516925490.087 represents Friday, January 26, 2018 12:11:30.087 AM.',
            ),
          ),
        ]),
        State: v.intersect([
          CopyJobStateSchema,
          v.pipe(v.any(), v.description('The current state of a copy job.')),
        ]),
        StatusMessage: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              'A detailed message explaining the status of the job to copy a resource.',
            ),
          ),
        ]),
        BackupSizeInBytes: v.intersect([
          LongSchema,
          v.pipe(v.any(), v.description('The size, in bytes, of a copy job.')),
        ]),
        IamRoleArn: v.intersect([
          IAMRoleArnSchema,
          v.pipe(
            v.any(),
            v.description(
              'Specifies the IAM role ARN used to copy the target recovery point; for example, <code>arn:aws:iam::123456789012:role/S3Access</code>.',
            ),
          ),
        ]),
        CreatedBy: RecoveryPointCreatorSchema,
        ResourceType: v.intersect([
          ResourceTypeSchema,
          v.pipe(
            v.any(),
            v.description(
              'The type of Amazon Web Services resource to be copied; for example, an Amazon Elastic Block Store (Amazon EBS) volume or an Amazon Relational Database Service (Amazon RDS) database.',
            ),
          ),
        ]),
        ParentJobId: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              'This uniquely identifies a request to Backup to copy a resource. The return will be the parent (composite) job ID.',
            ),
          ),
        ]),
        IsParent: v.intersect([
          BooleanSchema,
          v.pipe(
            v.any(),
            v.description(
              'This is a boolean value indicating this is a parent (composite) copy job.',
            ),
          ),
        ]),
        CompositeMemberIdentifier: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              'This is the identifier of a resource within a composite group, such as nested (child) recovery point belonging to a composite (parent) stack. The ID is transferred from the <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/resources-section-structure.html#resources-section-structure-syntax"> logical ID</a> within a stack.',
            ),
          ),
        ]),
        NumberOfChildJobs: v.intersect([
          LongSchema,
          v.pipe(v.any(), v.description('This is the number of child (nested) copy jobs.')),
        ]),
        ChildJobsInState: v.intersect([
          CopyJobChildJobsInStateSchema,
          v.pipe(
            v.any(),
            v.description('This returns the statistics of the included child (nested) copy jobs.'),
          ),
        ]),
        ResourceName: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              'This is the non-unique name of the resource that belongs to the specified backup.',
            ),
          ),
        ]),
      }),
    ),
    v.description('Contains detailed information about a copy job.'),
  ),
  v.metadata({ ref: 'CopyJob' }),
)

export type CopyJob = v.InferOutput<typeof CopyJobSchema>

export const DescribeCopyJobOutputSchema = v.pipe(
  v.partial(
    v.object({
      CopyJob: v.intersect([
        CopyJobSchema,
        v.pipe(v.any(), v.description('Contains detailed information about a copy job.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'DescribeCopyJobOutput' }),
)

export type DescribeCopyJobOutput = v.InferOutput<typeof DescribeCopyJobOutputSchema>

export const FrameworkDescriptionSchema = v.pipe(
  v.pipe(v.string(), v.regex(/.*\S.*/), v.minCodePoints(0), v.maxCodePoints(1024)),
  v.metadata({ ref: 'FrameworkDescription' }),
)

export type FrameworkDescription = v.InferOutput<typeof FrameworkDescriptionSchema>

export const FrameworkControlsSchema = v.pipe(
  v.array(FrameworkControlSchema),
  v.metadata({ ref: 'FrameworkControls' }),
)

export type FrameworkControls = v.InferOutput<typeof FrameworkControlsSchema>

export const DescribeFrameworkOutputSchema = v.pipe(
  v.partial(
    v.object({
      FrameworkName: v.intersect([
        FrameworkNameSchema,
        v.pipe(v.any(), v.description('The unique name of a framework.')),
      ]),
      FrameworkArn: v.intersect([
        ARNSchema,
        v.pipe(
          v.any(),
          v.description(
            'An Amazon Resource Name (ARN) that uniquely identifies a resource. The format of the ARN depends on the resource type.',
          ),
        ),
      ]),
      FrameworkDescription: v.intersect([
        FrameworkDescriptionSchema,
        v.pipe(v.any(), v.description('An optional description of the framework.')),
      ]),
      FrameworkControls: v.intersect([
        FrameworkControlsSchema,
        v.pipe(
          v.any(),
          v.description(
            'A list of the controls that make up the framework. Each control in the list has a name, input parameters, and scope.',
          ),
        ),
      ]),
      CreationTime: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description(
            'The date and time that a framework is created, in ISO 8601 representation. The value of <code>CreationTime</code> is accurate to milliseconds. For example, 2020-07-10T15:00:00.000-08:00 represents the 10th of July 2020 at 3:00 PM 8 hours behind UTC.',
          ),
        ),
      ]),
      DeploymentStatus: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The deployment status of a framework. The statuses are:</p> <p> <code>CREATE_IN_PROGRESS | UPDATE_IN_PROGRESS | DELETE_IN_PROGRESS | COMPLETED | FAILED</code> </p>',
          ),
        ),
      ]),
      FrameworkStatus: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>A framework consists of one or more controls. Each control governs a resource, such as backup plans, backup selections, backup vaults, or recovery points. You can also turn Config recording on or off for each resource. The statuses are:</p> <ul> <li> <p> <code>ACTIVE</code> when recording is turned on for all resources governed by the framework.</p> </li> <li> <p> <code>PARTIALLY_ACTIVE</code> when recording is turned off for at least one resource governed by the framework.</p> </li> <li> <p> <code>INACTIVE</code> when recording is turned off for all resources governed by the framework.</p> </li> <li> <p> <code>UNAVAILABLE</code> when Backup is unable to validate recording status at this time.</p> </li> </ul>',
          ),
        ),
      ]),
      IdempotencyToken: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'A customer-chosen string that you can use to distinguish between otherwise identical calls to <code>DescribeFrameworkOutput</code>. Retrying a successful request with the same idempotency token results in a success message with no action taken.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'DescribeFrameworkOutput' }),
)

export type DescribeFrameworkOutput = v.InferOutput<typeof DescribeFrameworkOutputSchema>

export const GlobalSettingsValueSchema = v.pipe(
  v.string(),
  v.metadata({ ref: 'GlobalSettingsValue' }),
)

export type GlobalSettingsValue = v.InferOutput<typeof GlobalSettingsValueSchema>

export const GlobalSettingsSchema = v.pipe(
  v.record(v.string(), GlobalSettingsValueSchema),
  v.metadata({ ref: 'GlobalSettings' }),
)

export type GlobalSettings = v.InferOutput<typeof GlobalSettingsSchema>

export const DescribeGlobalSettingsOutputSchema = v.pipe(
  v.partial(
    v.object({
      GlobalSettings: v.intersect([
        GlobalSettingsSchema,
        v.pipe(
          v.any(),
          v.description('The status of the flag <code>isCrossAccountBackupEnabled</code>.'),
        ),
      ]),
      LastUpdateTime: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description(
            'The date and time that the flag <code>isCrossAccountBackupEnabled</code> was last updated. This update is in Unix format and Coordinated Universal Time (UTC). The value of <code>LastUpdateTime</code> is accurate to milliseconds. For example, the value 1516925490.087 represents Friday, January 26, 2018 12:11:30.087 AM.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'DescribeGlobalSettingsOutput' }),
)

export type DescribeGlobalSettingsOutput = v.InferOutput<typeof DescribeGlobalSettingsOutputSchema>

export const DescribeProtectedResourceOutputSchema = v.pipe(
  v.partial(
    v.object({
      ResourceArn: v.intersect([
        ARNSchema,
        v.pipe(
          v.any(),
          v.description(
            'An ARN that uniquely identifies a resource. The format of the ARN depends on the resource type.',
          ),
        ),
      ]),
      ResourceType: v.intersect([
        ResourceTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The type of Amazon Web Services resource saved as a recovery point; for example, an Amazon EBS volume or an Amazon RDS database.',
          ),
        ),
      ]),
      LastBackupTime: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description(
            'The date and time that a resource was last backed up, in Unix format and Coordinated Universal Time (UTC). The value of <code>LastBackupTime</code> is accurate to milliseconds. For example, the value 1516925490.087 represents Friday, January 26, 2018 12:11:30.087 AM.',
          ),
        ),
      ]),
      ResourceName: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'This is the non-unique name of the resource that belongs to the specified backup.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'DescribeProtectedResourceOutput' }),
)

export type DescribeProtectedResourceOutput = v.InferOutput<
  typeof DescribeProtectedResourceOutputSchema
>

export const RecoveryPointStatusSchema = v.pipe(
  v.picklist(['COMPLETED', 'PARTIAL', 'DELETING', 'EXPIRED']),
  v.metadata({ ref: 'RecoveryPointStatus' }),
)

export type RecoveryPointStatus = v.InferOutput<typeof RecoveryPointStatusSchema>

export const CalculatedLifecycleSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        MoveToColdStorageAt: v.intersect([
          TimestampSchema,
          v.pipe(
            v.any(),
            v.description(
              'A timestamp that specifies when to transition a recovery point to cold storage.',
            ),
          ),
        ]),
        DeleteAt: v.intersect([
          TimestampSchema,
          v.pipe(
            v.any(),
            v.description('A timestamp that specifies when to delete a recovery point.'),
          ),
        ]),
      }),
    ),
    v.description(
      '<p>Contains <code>DeleteAt</code> and <code>MoveToColdStorageAt</code> timestamps, which are used to specify a lifecycle for a recovery point.</p> <p>The lifecycle defines when a protected resource is transitioned to cold storage and when it expires. Backup transitions and expires backups automatically according to the lifecycle that you define.</p> <p>Backups transitioned to cold storage must be stored in cold storage for a minimum of 90 days. Therefore, the “retention” setting must be 90 days greater than the “transition to cold after days” setting. The “transition to cold after days” setting cannot be changed after a backup has been transitioned to cold.</p> <p>Resource types that are able to be transitioned to cold storage are listed in the "Lifecycle to cold storage" section of the <a href="https://docs.aws.amazon.com/aws-backup/latest/devguide/whatisbackup.html#features-by-resource"> Feature availability by resource</a> table. Backup ignores this expression for other resource types.</p>',
    ),
  ),
  v.metadata({ ref: 'CalculatedLifecycle' }),
)

export type CalculatedLifecycle = v.InferOutput<typeof CalculatedLifecycleSchema>

export const StorageClassSchema = v.pipe(
  v.picklist(['WARM', 'COLD', 'DELETED']),
  v.metadata({ ref: 'StorageClass' }),
)

export type StorageClass = v.InferOutput<typeof StorageClassSchema>

export const DescribeRecoveryPointOutputSchema = v.pipe(
  v.partial(
    v.object({
      RecoveryPointArn: v.intersect([
        ARNSchema,
        v.pipe(
          v.any(),
          v.description(
            'An ARN that uniquely identifies a recovery point; for example, <code>arn:aws:backup:us-east-1:123456789012:recovery-point:1EB3B5E7-9EB0-435A-A80B-108B488B0D45</code>.',
          ),
        ),
      ]),
      BackupVaultName: v.intersect([
        BackupVaultNameSchema,
        v.pipe(
          v.any(),
          v.description(
            'The name of a logical container where backups are stored. Backup vaults are identified by names that are unique to the account used to create them and the Region where they are created. They consist of lowercase letters, numbers, and hyphens.',
          ),
        ),
      ]),
      BackupVaultArn: v.intersect([
        ARNSchema,
        v.pipe(
          v.any(),
          v.description(
            'An ARN that uniquely identifies a backup vault; for example, <code>arn:aws:backup:us-east-1:123456789012:vault:aBackupVault</code>.',
          ),
        ),
      ]),
      SourceBackupVaultArn: v.intersect([
        ARNSchema,
        v.pipe(
          v.any(),
          v.description(
            'An Amazon Resource Name (ARN) that uniquely identifies the source vault where the resource was originally backed up in; for example, <code>arn:aws:backup:us-east-1:123456789012:vault:BackupVault</code>. If the recovery is restored to the same Amazon Web Services account or Region, this value will be <code>null</code>.',
          ),
        ),
      ]),
      ResourceArn: v.intersect([
        ARNSchema,
        v.pipe(
          v.any(),
          v.description(
            'An ARN that uniquely identifies a saved resource. The format of the ARN depends on the resource type.',
          ),
        ),
      ]),
      ResourceType: v.intersect([
        ResourceTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The type of Amazon Web Services resource to save as a recovery point; for example, an Amazon Elastic Block Store (Amazon EBS) volume or an Amazon Relational Database Service (Amazon RDS) database.',
          ),
        ),
      ]),
      CreatedBy: v.intersect([
        RecoveryPointCreatorSchema,
        v.pipe(
          v.any(),
          v.description(
            'Contains identifying information about the creation of a recovery point, including the <code>BackupPlanArn</code>, <code>BackupPlanId</code>, <code>BackupPlanVersion</code>, and <code>BackupRuleId</code> of the backup plan used to create it.',
          ),
        ),
      ]),
      IamRoleArn: v.intersect([
        IAMRoleArnSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies the IAM role ARN used to create the target recovery point; for example, <code>arn:aws:iam::123456789012:role/S3Access</code>.',
          ),
        ),
      ]),
      Status: v.intersect([
        RecoveryPointStatusSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>A status code specifying the state of the recovery point.</p> <p> <code>PARTIAL</code> status indicates Backup could not create the recovery point before the backup window closed. To increase your backup plan window using the API, see <a href="https://docs.aws.amazon.com/aws-backup/latest/devguide/API_UpdateBackupPlan.html">UpdateBackupPlan</a>. You can also increase your backup plan window using the Console by choosing and editing your backup plan.</p> <p> <code>EXPIRED</code> status indicates that the recovery point has exceeded its retention period, but Backup lacks permission or is otherwise unable to delete it. To manually delete these recovery points, see <a href="https://docs.aws.amazon.com/aws-backup/latest/devguide/gs-cleanup-resources.html#cleanup-backups"> Step 3: Delete the recovery points</a> in the <i>Clean up resources</i> section of <i>Getting started</i>.</p> <p> <code>STOPPED</code> status occurs on a continuous backup where a user has taken some action that causes the continuous backup to be disabled. This can be caused by the removal of permissions, turning off versioning, turning off events being sent to EventBridge, or disabling the EventBridge rules that are put in place by Backup.</p> <p>To resolve <code>STOPPED</code> status, ensure that all requested permissions are in place and that versioning is enabled on the S3 bucket. Once these conditions are met, the next instance of a backup rule running will result in a new continuous recovery point being created. The recovery points with STOPPED status do not need to be deleted.</p>',
          ),
        ),
      ]),
      StatusMessage: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'A status message explaining the reason for the recovery point deletion failure.',
          ),
        ),
      ]),
      CreationDate: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description(
            'The date and time that a recovery point is created, in Unix format and Coordinated Universal Time (UTC). The value of <code>CreationDate</code> is accurate to milliseconds. For example, the value 1516925490.087 represents Friday, January 26, 2018 12:11:30.087 AM.',
          ),
        ),
      ]),
      CompletionDate: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description(
            'The date and time that a job to create a recovery point is completed, in Unix format and Coordinated Universal Time (UTC). The value of <code>CompletionDate</code> is accurate to milliseconds. For example, the value 1516925490.087 represents Friday, January 26, 2018 12:11:30.087 AM.',
          ),
        ),
      ]),
      BackupSizeInBytes: v.intersect([
        LongSchema,
        v.pipe(v.any(), v.description('The size, in bytes, of a backup.')),
      ]),
      CalculatedLifecycle: v.intersect([
        CalculatedLifecycleSchema,
        v.pipe(
          v.any(),
          v.description(
            'A <code>CalculatedLifecycle</code> object containing <code>DeleteAt</code> and <code>MoveToColdStorageAt</code> timestamps.',
          ),
        ),
      ]),
      Lifecycle: v.intersect([
        LifecycleSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The lifecycle defines when a protected resource is transitioned to cold storage and when it expires. Backup transitions and expires backups automatically according to the lifecycle that you define.</p> <p>Backups that are transitioned to cold storage must be stored in cold storage for a minimum of 90 days. Therefore, the “retention” setting must be 90 days greater than the “transition to cold after days” setting. The “transition to cold after days” setting cannot be changed after a backup has been transitioned to cold. </p> <p>Resource types that are able to be transitioned to cold storage are listed in the "Lifecycle to cold storage" section of the <a href="https://docs.aws.amazon.com/aws-backup/latest/devguide/whatisbackup.html#features-by-resource"> Feature availability by resource</a> table. Backup ignores this expression for other resource types.</p>',
          ),
        ),
      ]),
      EncryptionKeyArn: v.intersect([
        ARNSchema,
        v.pipe(
          v.any(),
          v.description(
            'The server-side encryption key used to protect your backups; for example, <code>arn:aws:kms:us-west-2:111122223333:key/1234abcd-12ab-34cd-56ef-1234567890ab</code>.',
          ),
        ),
      ]),
      IsEncrypted: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            'A Boolean value that is returned as <code>TRUE</code> if the specified recovery point is encrypted, or <code>FALSE</code> if the recovery point is not encrypted.',
          ),
        ),
      ]),
      StorageClass: v.intersect([
        StorageClassSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies the storage class of the recovery point. Valid values are <code>WARM</code> or <code>COLD</code>.',
          ),
        ),
      ]),
      LastRestoreTime: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description(
            'The date and time that a recovery point was last restored, in Unix format and Coordinated Universal Time (UTC). The value of <code>LastRestoreTime</code> is accurate to milliseconds. For example, the value 1516925490.087 represents Friday, January 26, 2018 12:11:30.087 AM.',
          ),
        ),
      ]),
      ParentRecoveryPointArn: v.intersect([
        ARNSchema,
        v.pipe(
          v.any(),
          v.description(
            'This is an ARN that uniquely identifies a parent (composite) recovery point; for example, <code>arn:aws:backup:us-east-1:123456789012:recovery-point:1EB3B5E7-9EB0-435A-A80B-108B488B0D45</code>.',
          ),
        ),
      ]),
      CompositeMemberIdentifier: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'This is the identifier of a resource within a composite group, such as nested (child) recovery point belonging to a composite (parent) stack. The ID is transferred from the <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/resources-section-structure.html#resources-section-structure-syntax"> logical ID</a> within a stack.',
          ),
        ),
      ]),
      IsParent: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            'This returns the boolean value that a recovery point is a parent (composite) job.',
          ),
        ),
      ]),
      ResourceName: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'This is the non-unique name of the resource that belongs to the specified backup.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'DescribeRecoveryPointOutput' }),
)

export type DescribeRecoveryPointOutput = v.InferOutput<typeof DescribeRecoveryPointOutputSchema>

export const IsEnabledSchema = v.pipe(v.boolean(), v.metadata({ ref: 'IsEnabled' }))

export type IsEnabled = v.InferOutput<typeof IsEnabledSchema>

export const ResourceTypeOptInPreferenceSchema = v.pipe(
  v.record(v.string(), IsEnabledSchema),
  v.metadata({ ref: 'ResourceTypeOptInPreference' }),
)

export type ResourceTypeOptInPreference = v.InferOutput<typeof ResourceTypeOptInPreferenceSchema>

export const ResourceTypeManagementPreferenceSchema = v.pipe(
  v.record(v.string(), IsEnabledSchema),
  v.metadata({ ref: 'ResourceTypeManagementPreference' }),
)

export type ResourceTypeManagementPreference = v.InferOutput<
  typeof ResourceTypeManagementPreferenceSchema
>

export const DescribeRegionSettingsOutputSchema = v.pipe(
  v.partial(
    v.object({
      ResourceTypeOptInPreference: v.intersect([
        ResourceTypeOptInPreferenceSchema,
        v.pipe(
          v.any(),
          v.description(
            'Returns a list of all services along with the opt-in preferences in the Region.',
          ),
        ),
      ]),
      ResourceTypeManagementPreference: v.intersect([
        ResourceTypeManagementPreferenceSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Returns whether Backup fully manages the backups for a resource type.</p> <p>For the benefits of full Backup management, see <a href="https://docs.aws.amazon.com/aws-backup/latest/devguide/whatisbackup.html#full-management"> Full Backup management</a>.</p> <p>For a list of resource types and whether each supports full Backup management, see the <a href="https://docs.aws.amazon.com/aws-backup/latest/devguide/whatisbackup.html#features-by-resource"> Feature availability by resource</a> table.</p> <p>If <code>"DynamoDB":false</code>, you can enable full Backup management for DynamoDB backup by enabling <a href="https://docs.aws.amazon.com/aws-backup/latest/devguide/advanced-ddb-backup.html#advanced-ddb-backup-enable-cli"> Backup\'s advanced DynamoDB backup features</a>.</p>',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'DescribeRegionSettingsOutput' }),
)

export type DescribeRegionSettingsOutput = v.InferOutput<typeof DescribeRegionSettingsOutputSchema>

export const ReportJobIdSchema = v.pipe(v.string(), v.metadata({ ref: 'ReportJobId' }))

export type ReportJobId = v.InferOutput<typeof ReportJobIdSchema>

export const ReportDestinationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        S3BucketName: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description('The unique name of the Amazon S3 bucket that receives your reports.'),
          ),
        ]),
        S3Keys: v.intersect([
          StringListSchema,
          v.pipe(
            v.any(),
            v.description(
              'The object key that uniquely identifies your reports in your S3 bucket.',
            ),
          ),
        ]),
      }),
    ),
    v.description('Contains information from your report job about your report destination.'),
  ),
  v.metadata({ ref: 'ReportDestination' }),
)

export type ReportDestination = v.InferOutput<typeof ReportDestinationSchema>

export const ReportJobSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        ReportJobId: v.intersect([
          ReportJobIdSchema,
          v.pipe(
            v.any(),
            v.description(
              'The identifier for a report job. A unique, randomly generated, Unicode, UTF-8 encoded string that is at most 1,024 bytes long. Report job IDs cannot be edited.',
            ),
          ),
        ]),
        ReportPlanArn: v.intersect([
          ARNSchema,
          v.pipe(
            v.any(),
            v.description(
              'An Amazon Resource Name (ARN) that uniquely identifies a resource. The format of the ARN depends on the resource type.',
            ),
          ),
        ]),
        ReportTemplate: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>Identifies the report template for the report. Reports are built using a report template. The report templates are: </p> <p> <code>RESOURCE_COMPLIANCE_REPORT | CONTROL_COMPLIANCE_REPORT | BACKUP_JOB_REPORT | COPY_JOB_REPORT | RESTORE_JOB_REPORT</code> </p>',
            ),
          ),
        ]),
        CreationTime: v.intersect([
          TimestampSchema,
          v.pipe(
            v.any(),
            v.description(
              'The date and time that a report job is created, in Unix format and Coordinated Universal Time (UTC). The value of <code>CreationTime</code> is accurate to milliseconds. For example, the value 1516925490.087 represents Friday, January 26, 2018 12:11:30.087 AM.',
            ),
          ),
        ]),
        CompletionTime: v.intersect([
          TimestampSchema,
          v.pipe(
            v.any(),
            v.description(
              'The date and time that a report job is completed, in Unix format and Coordinated Universal Time (UTC). The value of <code>CompletionTime</code> is accurate to milliseconds. For example, the value 1516925490.087 represents Friday, January 26, 2018 12:11:30.087 AM.',
            ),
          ),
        ]),
        Status: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The status of a report job. The statuses are:</p> <p> <code>CREATED | RUNNING | COMPLETED | FAILED</code> </p> <p> <code>COMPLETED</code> means that the report is available for your review at your designated destination. If the status is <code>FAILED</code>, review the <code>StatusMessage</code> for the reason.</p>',
            ),
          ),
        ]),
        StatusMessage: v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('A message explaining the status of the report job.')),
        ]),
        ReportDestination: v.intersect([
          ReportDestinationSchema,
          v.pipe(
            v.any(),
            v.description(
              'The S3 bucket name and S3 keys for the destination where the report job publishes the report.',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      'Contains detailed information about a report job. A report job compiles a report based on a report plan and publishes it to Amazon S3.',
    ),
  ),
  v.metadata({ ref: 'ReportJob' }),
)

export type ReportJob = v.InferOutput<typeof ReportJobSchema>

export const DescribeReportJobOutputSchema = v.pipe(
  v.partial(
    v.object({
      ReportJob: v.intersect([
        ReportJobSchema,
        v.pipe(
          v.any(),
          v.description(
            'A list of information about a report job, including its completion and creation times, report destination, unique report job ID, Amazon Resource Name (ARN), report template, status, and status message.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'DescribeReportJobOutput' }),
)

export type DescribeReportJobOutput = v.InferOutput<typeof DescribeReportJobOutputSchema>

export const ReportPlanDescriptionSchema = v.pipe(
  v.pipe(v.string(), v.regex(/.*\S.*/), v.minCodePoints(0), v.maxCodePoints(1024)),
  v.metadata({ ref: 'ReportPlanDescription' }),
)

export type ReportPlanDescription = v.InferOutput<typeof ReportPlanDescriptionSchema>

export const ReportSettingSchema = v.pipe(
  v.pipe(
    v.object({
      ReportTemplate: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Identifies the report template for the report. Reports are built using a report template. The report templates are:</p> <p> <code>RESOURCE_COMPLIANCE_REPORT | CONTROL_COMPLIANCE_REPORT | BACKUP_JOB_REPORT | COPY_JOB_REPORT | RESTORE_JOB_REPORT</code> </p>',
          ),
        ),
      ]),
      FrameworkArns: v.optional(
        v.intersect([
          StringListSchema,
          v.pipe(
            v.any(),
            v.description('The Amazon Resource Names (ARNs) of the frameworks a report covers.'),
          ),
        ]),
      ),
      NumberOfFrameworks: v.optional(
        v.intersect([
          IntegerSchema,
          v.pipe(v.any(), v.description('The number of frameworks a report covers.')),
        ]),
      ),
      Accounts: v.optional(
        v.intersect([
          StringListSchema,
          v.pipe(v.any(), v.description('These are the accounts to be included in the report.')),
        ]),
      ),
      OrganizationUnits: v.optional(
        v.intersect([
          StringListSchema,
          v.pipe(
            v.any(),
            v.description('These are the Organizational Units to be included in the report.'),
          ),
        ]),
      ),
      Regions: v.optional(
        v.intersect([
          StringListSchema,
          v.pipe(v.any(), v.description('These are the Regions to be included in the report.')),
        ]),
      ),
    }),
    v.description('Contains detailed information about a report setting.'),
  ),
  v.metadata({ ref: 'ReportSetting' }),
)

export type ReportSetting = v.InferOutput<typeof ReportSettingSchema>

export const ReportDeliveryChannelSchema = v.pipe(
  v.pipe(
    v.object({
      S3BucketName: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('The unique name of the S3 bucket that receives your reports.'),
        ),
      ]),
      S3KeyPrefix: v.optional(
        v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              'The prefix for where Backup Audit Manager delivers your reports to Amazon S3. The prefix is this part of the following path: s3://your-bucket-name/<code>prefix</code>/Backup/us-west-2/year/month/day/report-name. If not specified, there is no prefix.',
            ),
          ),
        ]),
      ),
      Formats: v.optional(
        v.intersect([
          FormatListSchema,
          v.pipe(
            v.any(),
            v.description(
              'A list of the format of your reports: <code>CSV</code>, <code>JSON</code>, or both. If not specified, the default format is <code>CSV</code>.',
            ),
          ),
        ]),
      ),
    }),
    v.description(
      'Contains information from your report plan about where to deliver your reports, specifically your Amazon S3 bucket name, S3 key prefix, and the formats of your reports.',
    ),
  ),
  v.metadata({ ref: 'ReportDeliveryChannel' }),
)

export type ReportDeliveryChannel = v.InferOutput<typeof ReportDeliveryChannelSchema>

export const ReportPlanSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        ReportPlanArn: v.intersect([
          ARNSchema,
          v.pipe(
            v.any(),
            v.description(
              'An Amazon Resource Name (ARN) that uniquely identifies a resource. The format of the ARN depends on the resource type.',
            ),
          ),
        ]),
        ReportPlanName: v.intersect([
          ReportPlanNameSchema,
          v.pipe(
            v.any(),
            v.description(
              'The unique name of the report plan. This name is between 1 and 256 characters starting with a letter, and consisting of letters (a-z, A-Z), numbers (0-9), and underscores (_).',
            ),
          ),
        ]),
        ReportPlanDescription: v.intersect([
          ReportPlanDescriptionSchema,
          v.pipe(
            v.any(),
            v.description(
              'An optional description of the report plan with a maximum 1,024 characters.',
            ),
          ),
        ]),
        ReportSetting: v.intersect([
          ReportSettingSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>Identifies the report template for the report. Reports are built using a report template. The report templates are:</p> <p> <code>RESOURCE_COMPLIANCE_REPORT | CONTROL_COMPLIANCE_REPORT | BACKUP_JOB_REPORT | COPY_JOB_REPORT | RESTORE_JOB_REPORT</code> </p> <p>If the report template is <code>RESOURCE_COMPLIANCE_REPORT</code> or <code>CONTROL_COMPLIANCE_REPORT</code>, this API resource also describes the report coverage by Amazon Web Services Regions and frameworks.</p>',
            ),
          ),
        ]),
        ReportDeliveryChannel: v.intersect([
          ReportDeliveryChannelSchema,
          v.pipe(
            v.any(),
            v.description(
              'Contains information about where and how to deliver your reports, specifically your Amazon S3 bucket name, S3 key prefix, and the formats of your reports.',
            ),
          ),
        ]),
        DeploymentStatus: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The deployment status of a report plan. The statuses are:</p> <p> <code>CREATE_IN_PROGRESS | UPDATE_IN_PROGRESS | DELETE_IN_PROGRESS | COMPLETED</code> </p>',
            ),
          ),
        ]),
        CreationTime: v.intersect([
          TimestampSchema,
          v.pipe(
            v.any(),
            v.description(
              'The date and time that a report plan is created, in Unix format and Coordinated Universal Time (UTC). The value of <code>CreationTime</code> is accurate to milliseconds. For example, the value 1516925490.087 represents Friday, January 26, 2018 12:11:30.087 AM.',
            ),
          ),
        ]),
        LastAttemptedExecutionTime: v.intersect([
          TimestampSchema,
          v.pipe(
            v.any(),
            v.description(
              'The date and time that a report job associated with this report plan last attempted to run, in Unix format and Coordinated Universal Time (UTC). The value of <code>LastAttemptedExecutionTime</code> is accurate to milliseconds. For example, the value 1516925490.087 represents Friday, January 26, 2018 12:11:30.087 AM.',
            ),
          ),
        ]),
        LastSuccessfulExecutionTime: v.intersect([
          TimestampSchema,
          v.pipe(
            v.any(),
            v.description(
              'The date and time that a report job associated with this report plan last successfully ran, in Unix format and Coordinated Universal Time (UTC). The value of <code>LastSuccessfulExecutionTime</code> is accurate to milliseconds. For example, the value 1516925490.087 represents Friday, January 26, 2018 12:11:30.087 AM.',
            ),
          ),
        ]),
      }),
    ),
    v.description('Contains detailed information about a report plan.'),
  ),
  v.metadata({ ref: 'ReportPlan' }),
)

export type ReportPlan = v.InferOutput<typeof ReportPlanSchema>

export const DescribeReportPlanOutputSchema = v.pipe(
  v.partial(
    v.object({
      ReportPlan: v.intersect([
        ReportPlanSchema,
        v.pipe(
          v.any(),
          v.description(
            "Returns details about the report plan that is specified by its name. These details include the report plan's Amazon Resource Name (ARN), description, settings, delivery channel, deployment status, creation time, and last attempted and successful run times.",
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'DescribeReportPlanOutput' }),
)

export type DescribeReportPlanOutput = v.InferOutput<typeof DescribeReportPlanOutputSchema>

export const RestoreJobStatusSchema = v.pipe(
  v.picklist(['PENDING', 'RUNNING', 'COMPLETED', 'ABORTED', 'FAILED']),
  v.metadata({ ref: 'RestoreJobStatus' }),
)

export type RestoreJobStatus = v.InferOutput<typeof RestoreJobStatusSchema>

export const DescribeRestoreJobOutputSchema = v.pipe(
  v.partial(
    v.object({
      AccountId: v.intersect([
        AccountIdSchema,
        v.pipe(v.any(), v.description('Returns the account ID that owns the restore job.')),
      ]),
      RestoreJobId: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('Uniquely identifies the job that restores a recovery point.'),
        ),
      ]),
      RecoveryPointArn: v.intersect([
        ARNSchema,
        v.pipe(
          v.any(),
          v.description(
            'An ARN that uniquely identifies a recovery point; for example, <code>arn:aws:backup:us-east-1:123456789012:recovery-point:1EB3B5E7-9EB0-435A-A80B-108B488B0D45</code>.',
          ),
        ),
      ]),
      CreationDate: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description(
            'The date and time that a restore job is created, in Unix format and Coordinated Universal Time (UTC). The value of <code>CreationDate</code> is accurate to milliseconds. For example, the value 1516925490.087 represents Friday, January 26, 2018 12:11:30.087 AM.',
          ),
        ),
      ]),
      CompletionDate: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description(
            'The date and time that a job to restore a recovery point is completed, in Unix format and Coordinated Universal Time (UTC). The value of <code>CompletionDate</code> is accurate to milliseconds. For example, the value 1516925490.087 represents Friday, January 26, 2018 12:11:30.087 AM.',
          ),
        ),
      ]),
      Status: v.intersect([
        RestoreJobStatusSchema,
        v.pipe(
          v.any(),
          v.description(
            'Status code specifying the state of the job that is initiated by Backup to restore a recovery point.',
          ),
        ),
      ]),
      StatusMessage: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('A message showing the status of a job to restore a recovery point.'),
        ),
      ]),
      PercentDone: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'Contains an estimated percentage that is complete of a job at the time the job status was queried.',
          ),
        ),
      ]),
      BackupSizeInBytes: v.intersect([
        LongSchema,
        v.pipe(v.any(), v.description('The size, in bytes, of the restored resource.')),
      ]),
      IamRoleArn: v.intersect([
        IAMRoleArnSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies the IAM role ARN used to create the target recovery point; for example, <code>arn:aws:iam::123456789012:role/S3Access</code>.',
          ),
        ),
      ]),
      ExpectedCompletionTimeMinutes: v.intersect([
        LongSchema,
        v.pipe(
          v.any(),
          v.description(
            'The amount of time in minutes that a job restoring a recovery point is expected to take.',
          ),
        ),
      ]),
      CreatedResourceArn: v.intersect([
        ARNSchema,
        v.pipe(
          v.any(),
          v.description(
            'An Amazon Resource Name (ARN) that uniquely identifies a resource whose recovery point is being restored. The format of the ARN depends on the resource type of the backed-up resource.',
          ),
        ),
      ]),
      ResourceType: v.intersect([
        ResourceTypeSchema,
        v.pipe(
          v.any(),
          v.description('Returns metadata associated with a restore job listed by resource type.'),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'DescribeRestoreJobOutput' }),
)

export type DescribeRestoreJobOutput = v.InferOutput<typeof DescribeRestoreJobOutputSchema>

export const ExportBackupPlanTemplateOutputSchema = v.pipe(
  v.partial(
    v.object({
      BackupPlanTemplateJson: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The body of a backup plan template in JSON format.</p> <note> <p>This is a signed JSON document that cannot be modified before being passed to <code>GetBackupPlanFromJSON.</code> </p> </note>',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'ExportBackupPlanTemplateOutput' }),
)

export type ExportBackupPlanTemplateOutput = v.InferOutput<
  typeof ExportBackupPlanTemplateOutputSchema
>

export const BackupRuleSchema = v.pipe(
  v.pipe(
    v.object({
      RuleName: v.intersect([
        BackupRuleNameSchema,
        v.pipe(
          v.any(),
          v.description(
            "A display name for a backup rule. Must contain 1 to 50 alphanumeric or '-_.' characters.",
          ),
        ),
      ]),
      TargetBackupVaultName: v.intersect([
        BackupVaultNameSchema,
        v.pipe(
          v.any(),
          v.description(
            'The name of a logical container where backups are stored. Backup vaults are identified by names that are unique to the account used to create them and the Amazon Web Services Region where they are created. They consist of lowercase letters, numbers, and hyphens.',
          ),
        ),
      ]),
      ScheduleExpression: v.optional(
        v.intersect([
          CronExpressionSchema,
          v.pipe(
            v.any(),
            v.description(
              'A cron expression in UTC specifying when Backup initiates a backup job. For more information about Amazon Web Services cron expressions, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/events/ScheduledEvents.html">Schedule Expressions for Rules</a> in the <i>Amazon CloudWatch Events User Guide.</i>. Two examples of Amazon Web Services cron expressions are <code> 15 * ? * * *</code> (take a backup every hour at 15 minutes past the hour) and <code>0 12 * * ? *</code> (take a backup every day at 12 noon UTC). For a table of examples, click the preceding link and scroll down the page.',
            ),
          ),
        ]),
      ),
      StartWindowMinutes: v.optional(
        v.intersect([
          WindowMinutesSchema,
          v.pipe(
            v.any(),
            v.description(
              "A value in minutes after a backup is scheduled before a job will be canceled if it doesn't start successfully. This value is optional. If this value is included, it must be at least 60 minutes to avoid errors.",
            ),
          ),
        ]),
      ),
      CompletionWindowMinutes: v.optional(
        v.intersect([
          WindowMinutesSchema,
          v.pipe(
            v.any(),
            v.description(
              'A value in minutes after a backup job is successfully started before it must be completed or it will be canceled by Backup. This value is optional.',
            ),
          ),
        ]),
      ),
      Lifecycle: v.optional(
        v.intersect([
          LifecycleSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The lifecycle defines when a protected resource is transitioned to cold storage and when it expires. Backup transitions and expires backups automatically according to the lifecycle that you define. </p> <p>Backups transitioned to cold storage must be stored in cold storage for a minimum of 90 days. Therefore, the “retention” setting must be 90 days greater than the “transition to cold after days” setting. The “transition to cold after days” setting cannot be changed after a backup has been transitioned to cold. </p> <p>Resource types that are able to be transitioned to cold storage are listed in the "Lifecycle to cold storage" section of the <a href="https://docs.aws.amazon.com/aws-backup/latest/devguide/whatisbackup.html#features-by-resource"> Feature availability by resource</a> table. Backup ignores this expression for other resource types.</p>',
            ),
          ),
        ]),
      ),
      RecoveryPointTags: v.optional(
        v.intersect([
          TagsSchema,
          v.pipe(
            v.any(),
            v.description(
              'An array of key-value pair strings that are assigned to resources that are associated with this rule when restored from backup.',
            ),
          ),
        ]),
      ),
      RuleId: v.optional(
        v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              'Uniquely identifies a rule that is used to schedule the backup of a selection of resources.',
            ),
          ),
        ]),
      ),
      CopyActions: v.optional(
        v.intersect([
          CopyActionsSchema,
          v.pipe(
            v.any(),
            v.description(
              'An array of <code>CopyAction</code> objects, which contains the details of the copy operation.',
            ),
          ),
        ]),
      ),
      EnableContinuousBackup: v.optional(
        v.intersect([
          Boolean2Schema,
          v.pipe(
            v.any(),
            v.description(
              'Specifies whether Backup creates continuous backups. True causes Backup to create continuous backups capable of point-in-time restore (PITR). False (or not specified) causes Backup to create snapshot backups.',
            ),
          ),
        ]),
      ),
    }),
    v.description('Specifies a scheduled task used to back up a selection of resources.'),
  ),
  v.metadata({ ref: 'BackupRule' }),
)

export type BackupRule = v.InferOutput<typeof BackupRuleSchema>

export const BackupRulesSchema = v.pipe(
  v.array(BackupRuleSchema),
  v.metadata({ ref: 'BackupRules' }),
)

export type BackupRules = v.InferOutput<typeof BackupRulesSchema>

export const BackupPlanSchema = v.pipe(
  v.pipe(
    v.object({
      BackupPlanName: v.intersect([
        BackupPlanNameSchema,
        v.pipe(
          v.any(),
          v.description(
            "The display name of a backup plan. Must contain 1 to 50 alphanumeric or '-_.' characters.",
          ),
        ),
      ]),
      Rules: v.intersect([
        BackupRulesSchema,
        v.pipe(
          v.any(),
          v.description(
            'An array of <code>BackupRule</code> objects, each of which specifies a scheduled task that is used to back up a selection of resources. ',
          ),
        ),
      ]),
      AdvancedBackupSettings: v.optional(
        v.intersect([
          AdvancedBackupSettingsSchema,
          v.pipe(
            v.any(),
            v.description('Contains a list of <code>BackupOptions</code> for each resource type.'),
          ),
        ]),
      ),
    }),
    v.description(
      'Contains an optional backup plan display name and an array of <code>BackupRule</code> objects, each of which specifies a backup rule. Each rule in a backup plan is a separate scheduled task and can back up a different selection of Amazon Web Services resources.',
    ),
  ),
  v.metadata({ ref: 'BackupPlan' }),
)

export type BackupPlan = v.InferOutput<typeof BackupPlanSchema>

export const GetBackupPlanOutputSchema = v.pipe(
  v.partial(
    v.object({
      BackupPlan: v.intersect([
        BackupPlanSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies the body of a backup plan. Includes a <code>BackupPlanName</code> and one or more sets of <code>Rules</code>.',
          ),
        ),
      ]),
      BackupPlanId: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('Uniquely identifies a backup plan.')),
      ]),
      BackupPlanArn: v.intersect([
        ARNSchema,
        v.pipe(
          v.any(),
          v.description(
            'An Amazon Resource Name (ARN) that uniquely identifies a backup plan; for example, <code>arn:aws:backup:us-east-1:123456789012:plan:8F81F553-3A74-4A3F-B93D-B3360DC80C50</code>.',
          ),
        ),
      ]),
      VersionId: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'Unique, randomly generated, Unicode, UTF-8 encoded strings that are at most 1,024 bytes long. Version IDs cannot be edited.',
          ),
        ),
      ]),
      CreatorRequestId: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'A unique string that identifies the request and allows failed requests to be retried without the risk of running the operation twice.',
          ),
        ),
      ]),
      CreationDate: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description(
            'The date and time that a backup plan is created, in Unix format and Coordinated Universal Time (UTC). The value of <code>CreationDate</code> is accurate to milliseconds. For example, the value 1516925490.087 represents Friday, January 26, 2018 12:11:30.087 AM.',
          ),
        ),
      ]),
      DeletionDate: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description(
            'The date and time that a backup plan is deleted, in Unix format and Coordinated Universal Time (UTC). The value of <code>DeletionDate</code> is accurate to milliseconds. For example, the value 1516925490.087 represents Friday, January 26, 2018 12:11:30.087 AM.',
          ),
        ),
      ]),
      LastExecutionDate: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description(
            'The last time a job to back up resources was run with this backup plan. A date and time, in Unix format and Coordinated Universal Time (UTC). The value of <code>LastExecutionDate</code> is accurate to milliseconds. For example, the value 1516925490.087 represents Friday, January 26, 2018 12:11:30.087 AM.',
          ),
        ),
      ]),
      AdvancedBackupSettings: v.intersect([
        AdvancedBackupSettingsSchema,
        v.pipe(
          v.any(),
          v.description(
            'Contains a list of <code>BackupOptions</code> for each resource type. The list is populated only if the advanced option is set for the backup plan.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'GetBackupPlanOutput' }),
)

export type GetBackupPlanOutput = v.InferOutput<typeof GetBackupPlanOutputSchema>

export const GetBackupPlanFromJSONOutputSchema = v.pipe(
  v.partial(
    v.object({
      BackupPlan: v.intersect([
        BackupPlanSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies the body of a backup plan. Includes a <code>BackupPlanName</code> and one or more sets of <code>Rules</code>.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'GetBackupPlanFromJSONOutput' }),
)

export type GetBackupPlanFromJSONOutput = v.InferOutput<typeof GetBackupPlanFromJSONOutputSchema>

export const GetBackupPlanFromTemplateOutputSchema = v.pipe(
  v.partial(
    v.object({
      BackupPlanDocument: v.intersect([
        BackupPlanSchema,
        v.pipe(
          v.any(),
          v.description(
            'Returns the body of a backup plan based on the target template, including the name, rules, and backup vault of the plan.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'GetBackupPlanFromTemplateOutput' }),
)

export type GetBackupPlanFromTemplateOutput = v.InferOutput<
  typeof GetBackupPlanFromTemplateOutputSchema
>

export const BackupSelectionSchema = v.pipe(
  v.pipe(
    v.object({
      SelectionName: v.intersect([
        BackupSelectionNameSchema,
        v.pipe(
          v.any(),
          v.description(
            "The display name of a resource selection document. Must contain 1 to 50 alphanumeric or '-_.' characters.",
          ),
        ),
      ]),
      IamRoleArn: v.intersect([
        IAMRoleArnSchema,
        v.pipe(
          v.any(),
          v.description(
            'The ARN of the IAM role that Backup uses to authenticate when backing up the target resource; for example, <code>arn:aws:iam::123456789012:role/S3Access</code>.',
          ),
        ),
      ]),
      Resources: v.optional(
        v.intersect([
          ResourceArnsSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>A list of Amazon Resource Names (ARNs) to assign to a backup plan. The maximum number of ARNs is 500 without wildcards, or 30 ARNs with wildcards.</p> <p>If you need to assign many resources to a backup plan, consider a different resource selection strategy, such as assigning all resources of a resource type or refining your resource selection using tags.</p>',
            ),
          ),
        ]),
      ),
      ListOfTags: v.optional(
        v.intersect([
          ListOfTagsSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>A list of conditions that you define to assign resources to your backup plans using tags. For example, <code>"StringEquals": { "ConditionKey": "aws:ResourceTag/CreatedByCryo", "ConditionValue": "true" },</code>. Condition operators are case sensitive.</p> <p> <code>ListOfTags</code> differs from <code>Conditions</code> as follows:</p> <ul> <li> <p>When you specify more than one condition, you assign all resources that match AT LEAST ONE condition (using OR logic).</p> </li> <li> <p> <code>ListOfTags</code> only supports <code>StringEquals</code>. <code>Conditions</code> supports <code>StringEquals</code>, <code>StringLike</code>, <code>StringNotEquals</code>, and <code>StringNotLike</code>. </p> </li> </ul>',
            ),
          ),
        ]),
      ),
      NotResources: v.optional(
        v.intersect([
          ResourceArnsSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>A list of Amazon Resource Names (ARNs) to exclude from a backup plan. The maximum number of ARNs is 500 without wildcards, or 30 ARNs with wildcards.</p> <p>If you need to exclude many resources from a backup plan, consider a different resource selection strategy, such as assigning only one or a few resource types or refining your resource selection using tags.</p>',
            ),
          ),
        ]),
      ),
      Conditions: v.optional(
        v.intersect([
          ConditionsSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>A list of conditions that you define to assign resources to your backup plans using tags. For example, <code>"StringEquals": { "ConditionKey": "aws:ResourceTag/CreatedByCryo", "ConditionValue": "true" },</code>. Condition operators are case sensitive.</p> <p> <code>Conditions</code> differs from <code>ListOfTags</code> as follows:</p> <ul> <li> <p>When you specify more than one condition, you only assign the resources that match ALL conditions (using AND logic).</p> </li> <li> <p> <code>Conditions</code> supports <code>StringEquals</code>, <code>StringLike</code>, <code>StringNotEquals</code>, and <code>StringNotLike</code>. <code>ListOfTags</code> only supports <code>StringEquals</code>.</p> </li> </ul>',
            ),
          ),
        ]),
      ),
    }),
    v.description(
      '<p>Used to specify a set of resources to a backup plan.</p> <p>Specifying your desired <code>Conditions</code>, <code>ListOfTags</code>, <code>NotResources</code>, and/or <code>Resources</code> is recommended. If none of these are specified, Backup will attempt to select all supported and opted-in storage resources, which could have unintended cost implications.</p>',
    ),
  ),
  v.metadata({ ref: 'BackupSelection' }),
)

export type BackupSelection = v.InferOutput<typeof BackupSelectionSchema>

export const GetBackupSelectionOutputSchema = v.pipe(
  v.partial(
    v.object({
      BackupSelection: v.intersect([
        BackupSelectionSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies the body of a request to assign a set of resources to a backup plan.',
          ),
        ),
      ]),
      SelectionId: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'Uniquely identifies the body of a request to assign a set of resources to a backup plan.',
          ),
        ),
      ]),
      BackupPlanId: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('Uniquely identifies a backup plan.')),
      ]),
      CreationDate: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description(
            'The date and time a backup selection is created, in Unix format and Coordinated Universal Time (UTC). The value of <code>CreationDate</code> is accurate to milliseconds. For example, the value 1516925490.087 represents Friday, January 26, 2018 12:11:30.087 AM.',
          ),
        ),
      ]),
      CreatorRequestId: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'A unique string that identifies the request and allows failed requests to be retried without the risk of running the operation twice.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'GetBackupSelectionOutput' }),
)

export type GetBackupSelectionOutput = v.InferOutput<typeof GetBackupSelectionOutputSchema>

export const IAMPolicySchema = v.pipe(v.string(), v.metadata({ ref: 'IAMPolicy' }))

export type IAMPolicy = v.InferOutput<typeof IAMPolicySchema>

export const GetBackupVaultAccessPolicyOutputSchema = v.pipe(
  v.partial(
    v.object({
      BackupVaultName: v.intersect([
        BackupVaultNameSchema,
        v.pipe(
          v.any(),
          v.description(
            'The name of a logical container where backups are stored. Backup vaults are identified by names that are unique to the account used to create them and the Region where they are created. They consist of lowercase letters, numbers, and hyphens.',
          ),
        ),
      ]),
      BackupVaultArn: v.intersect([
        ARNSchema,
        v.pipe(
          v.any(),
          v.description(
            'An Amazon Resource Name (ARN) that uniquely identifies a backup vault; for example, <code>arn:aws:backup:us-east-1:123456789012:vault:aBackupVault</code>.',
          ),
        ),
      ]),
      Policy: v.intersect([
        IAMPolicySchema,
        v.pipe(v.any(), v.description('The backup vault access policy document in JSON format.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'GetBackupVaultAccessPolicyOutput' }),
)

export type GetBackupVaultAccessPolicyOutput = v.InferOutput<
  typeof GetBackupVaultAccessPolicyOutputSchema
>

export const BackupVaultEventSchema = v.pipe(
  v.picklist([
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
  ]),
  v.metadata({ ref: 'BackupVaultEvent' }),
)

export type BackupVaultEvent = v.InferOutput<typeof BackupVaultEventSchema>

export const BackupVaultEventsSchema = v.pipe(
  v.array(BackupVaultEventSchema),
  v.metadata({ ref: 'BackupVaultEvents' }),
)

export type BackupVaultEvents = v.InferOutput<typeof BackupVaultEventsSchema>

export const GetBackupVaultNotificationsOutputSchema = v.pipe(
  v.partial(
    v.object({
      BackupVaultName: v.intersect([
        BackupVaultNameSchema,
        v.pipe(
          v.any(),
          v.description(
            'The name of a logical container where backups are stored. Backup vaults are identified by names that are unique to the account used to create them and the Region where they are created. They consist of lowercase letters, numbers, and hyphens.',
          ),
        ),
      ]),
      BackupVaultArn: v.intersect([
        ARNSchema,
        v.pipe(
          v.any(),
          v.description(
            'An Amazon Resource Name (ARN) that uniquely identifies a backup vault; for example, <code>arn:aws:backup:us-east-1:123456789012:vault:aBackupVault</code>.',
          ),
        ),
      ]),
      SNSTopicArn: v.intersect([
        ARNSchema,
        v.pipe(
          v.any(),
          v.description(
            'An ARN that uniquely identifies an Amazon Simple Notification Service (Amazon SNS) topic; for example, <code>arn:aws:sns:us-west-2:111122223333:MyTopic</code>.',
          ),
        ),
      ]),
      BackupVaultEvents: v.intersect([
        BackupVaultEventsSchema,
        v.pipe(
          v.any(),
          v.description(
            'An array of events that indicate the status of jobs to back up resources to the backup vault.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'GetBackupVaultNotificationsOutput' }),
)

export type GetBackupVaultNotificationsOutput = v.InferOutput<
  typeof GetBackupVaultNotificationsOutputSchema
>

export const GetLegalHoldOutputSchema = v.pipe(
  v.partial(
    v.object({
      Title: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('This is the string title of the legal hold.')),
      ]),
      Status: v.intersect([
        LegalHoldStatusSchema,
        v.pipe(
          v.any(),
          v.description(
            'This is the status of the legal hold. Statuses can be <code>ACTIVE</code>, <code>CREATING</code>, <code>CANCELED</code>, and <code>CANCELING</code>.',
          ),
        ),
      ]),
      Description: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('This is the returned string description of the legal hold.'),
        ),
      ]),
      CancelDescription: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('String describing the reason for removing the legal hold.')),
      ]),
      LegalHoldId: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('This is the returned ID associated with a specified legal hold.'),
        ),
      ]),
      LegalHoldArn: v.intersect([
        ARNSchema,
        v.pipe(
          v.any(),
          v.description(
            'This is the returned framework ARN for the specified legal hold. An Amazon Resource Name (ARN) uniquely identifies a resource. The format of the ARN depends on the resource type.',
          ),
        ),
      ]),
      CreationDate: v.intersect([
        TimestampSchema,
        v.pipe(v.any(), v.description('Time in number format when legal hold was created.')),
      ]),
      CancellationDate: v.intersect([
        TimestampSchema,
        v.pipe(v.any(), v.description('Time in number when legal hold was cancelled.')),
      ]),
      RetainRecordUntil: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description(
            'This is the date and time until which the legal hold record will be retained.',
          ),
        ),
      ]),
      RecoveryPointSelection: v.intersect([
        RecoveryPointSelectionSchema,
        v.pipe(
          v.any(),
          v.description(
            'This specifies criteria to assign a set of resources, such as resource types or backup vaults.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'GetLegalHoldOutput' }),
)

export type GetLegalHoldOutput = v.InferOutput<typeof GetLegalHoldOutputSchema>

export const MetadataValueSchema = v.pipe(v.string(), v.metadata({ ref: 'MetadataValue' }))

export type MetadataValue = v.InferOutput<typeof MetadataValueSchema>

export const MetadataSchema = v.pipe(
  v.record(v.string(), MetadataValueSchema),
  v.metadata({ ref: 'Metadata' }),
)

export type Metadata = v.InferOutput<typeof MetadataSchema>

export const GetRecoveryPointRestoreMetadataOutputSchema = v.pipe(
  v.partial(
    v.object({
      BackupVaultArn: v.intersect([
        ARNSchema,
        v.pipe(
          v.any(),
          v.description(
            'An ARN that uniquely identifies a backup vault; for example, <code>arn:aws:backup:us-east-1:123456789012:vault:aBackupVault</code>.',
          ),
        ),
      ]),
      RecoveryPointArn: v.intersect([
        ARNSchema,
        v.pipe(
          v.any(),
          v.description(
            'An ARN that uniquely identifies a recovery point; for example, <code>arn:aws:backup:us-east-1:123456789012:recovery-point:1EB3B5E7-9EB0-435A-A80B-108B488B0D45</code>.',
          ),
        ),
      ]),
      RestoreMetadata: v.intersect([
        MetadataSchema,
        v.pipe(
          v.any(),
          v.description(
            'The set of metadata key-value pairs that describe the original configuration of the backed-up resource. These values vary depending on the service that is being restored.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'GetRecoveryPointRestoreMetadataOutput' }),
)

export type GetRecoveryPointRestoreMetadataOutput = v.InferOutput<
  typeof GetRecoveryPointRestoreMetadataOutputSchema
>

export const ResourceTypesSchema = v.pipe(
  v.array(ResourceTypeSchema),
  v.metadata({ ref: 'ResourceTypes' }),
)

export type ResourceTypes = v.InferOutput<typeof ResourceTypesSchema>

export const GetSupportedResourceTypesOutputSchema = v.pipe(
  v.partial(
    v.object({
      ResourceTypes: v.intersect([
        ResourceTypesSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Contains a string with the supported Amazon Web Services resource types:</p> <ul> <li> <p> <code>Aurora</code> for Amazon Aurora</p> </li> <li> <p> <code>DynamoDB</code> for Amazon DynamoDB</p> </li> <li> <p> <code>EBS</code> for Amazon Elastic Block Store</p> </li> <li> <p> <code>EC2</code> for Amazon Elastic Compute Cloud</p> </li> <li> <p> <code>EFS</code> for Amazon Elastic File System</p> </li> <li> <p> <code>FSX</code> for Amazon FSx</p> </li> <li> <p> <code>RDS</code> for Amazon Relational Database Service</p> </li> <li> <p> <code>Storage Gateway</code> for Storage Gateway</p> </li> <li> <p> <code>DocDB</code> for Amazon DocumentDB (with MongoDB compatibility)</p> </li> <li> <p> <code>Neptune</code> for Amazon Neptune</p> </li> </ul>',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'GetSupportedResourceTypesOutput' }),
)

export type GetSupportedResourceTypesOutput = v.InferOutput<
  typeof GetSupportedResourceTypesOutputSchema
>

export const BackupJobSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        AccountId: v.intersect([
          AccountIdSchema,
          v.pipe(v.any(), v.description('The account ID that owns the backup job.')),
        ]),
        BackupJobId: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description('Uniquely identifies a request to Backup to back up a resource.'),
          ),
        ]),
        BackupVaultName: v.intersect([
          BackupVaultNameSchema,
          v.pipe(
            v.any(),
            v.description(
              'The name of a logical container where backups are stored. Backup vaults are identified by names that are unique to the account used to create them and the Amazon Web Services Region where they are created. They consist of lowercase letters, numbers, and hyphens.',
            ),
          ),
        ]),
        BackupVaultArn: v.intersect([
          ARNSchema,
          v.pipe(
            v.any(),
            v.description(
              'An Amazon Resource Name (ARN) that uniquely identifies a backup vault; for example, <code>arn:aws:backup:us-east-1:123456789012:vault:aBackupVault</code>.',
            ),
          ),
        ]),
        RecoveryPointArn: v.intersect([
          ARNSchema,
          v.pipe(
            v.any(),
            v.description(
              'An ARN that uniquely identifies a recovery point; for example, <code>arn:aws:backup:us-east-1:123456789012:recovery-point:1EB3B5E7-9EB0-435A-A80B-108B488B0D45</code>.',
            ),
          ),
        ]),
        ResourceArn: v.intersect([
          ARNSchema,
          v.pipe(
            v.any(),
            v.description(
              'An ARN that uniquely identifies a resource. The format of the ARN depends on the resource type.',
            ),
          ),
        ]),
        CreationDate: v.intersect([
          TimestampSchema,
          v.pipe(
            v.any(),
            v.description(
              'The date and time a backup job is created, in Unix format and Coordinated Universal Time (UTC). The value of <code>CreationDate</code> is accurate to milliseconds. For example, the value 1516925490.087 represents Friday, January 26, 2018 12:11:30.087 AM.',
            ),
          ),
        ]),
        CompletionDate: v.intersect([
          TimestampSchema,
          v.pipe(
            v.any(),
            v.description(
              'The date and time a job to create a backup job is completed, in Unix format and Coordinated Universal Time (UTC). The value of <code>CompletionDate</code> is accurate to milliseconds. For example, the value 1516925490.087 represents Friday, January 26, 2018 12:11:30.087 AM.',
            ),
          ),
        ]),
        State: v.intersect([
          BackupJobStateSchema,
          v.pipe(v.any(), v.description('The current state of a resource recovery point.')),
        ]),
        StatusMessage: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              'A detailed message explaining the status of the job to back up a resource.',
            ),
          ),
        ]),
        PercentDone: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              'Contains an estimated percentage complete of a job at the time the job status was queried.',
            ),
          ),
        ]),
        BackupSizeInBytes: v.intersect([
          LongSchema,
          v.pipe(v.any(), v.description('The size, in bytes, of a backup.')),
        ]),
        IamRoleArn: v.intersect([
          IAMRoleArnSchema,
          v.pipe(
            v.any(),
            v.description(
              'Specifies the IAM role ARN used to create the target recovery point. IAM roles other than the default role must include either <code>AWSBackup</code> or <code>AwsBackup</code> in the role name. For example, <code>arn:aws:iam::123456789012:role/AWSBackupRDSAccess</code>. Role names without those strings lack permissions to perform backup jobs.',
            ),
          ),
        ]),
        CreatedBy: v.intersect([
          RecoveryPointCreatorSchema,
          v.pipe(
            v.any(),
            v.description(
              'Contains identifying information about the creation of a backup job, including the <code>BackupPlanArn</code>, <code>BackupPlanId</code>, <code>BackupPlanVersion</code>, and <code>BackupRuleId</code> of the backup plan used to create it.',
            ),
          ),
        ]),
        ExpectedCompletionDate: v.intersect([
          TimestampSchema,
          v.pipe(
            v.any(),
            v.description(
              'The date and time a job to back up resources is expected to be completed, in Unix format and Coordinated Universal Time (UTC). The value of <code>ExpectedCompletionDate</code> is accurate to milliseconds. For example, the value 1516925490.087 represents Friday, January 26, 2018 12:11:30.087 AM.',
            ),
          ),
        ]),
        StartBy: v.intersect([
          TimestampSchema,
          v.pipe(
            v.any(),
            v.description(
              'Specifies the time in Unix format and Coordinated Universal Time (UTC) when a backup job must be started before it is canceled. The value is calculated by adding the start window to the scheduled time. So if the scheduled time were 6:00 PM and the start window is 2 hours, the <code>StartBy</code> time would be 8:00 PM on the date specified. The value of <code>StartBy</code> is accurate to milliseconds. For example, the value 1516925490.087 represents Friday, January 26, 2018 12:11:30.087 AM.',
            ),
          ),
        ]),
        ResourceType: v.intersect([
          ResourceTypeSchema,
          v.pipe(
            v.any(),
            v.description(
              'The type of Amazon Web Services resource to be backed up; for example, an Amazon Elastic Block Store (Amazon EBS) volume or an Amazon Relational Database Service (Amazon RDS) database. For Windows Volume Shadow Copy Service (VSS) backups, the only supported resource type is Amazon EC2.',
            ),
          ),
        ]),
        BytesTransferred: v.intersect([
          LongSchema,
          v.pipe(
            v.any(),
            v.description(
              'The size in bytes transferred to a backup vault at the time that the job status was queried.',
            ),
          ),
        ]),
        BackupOptions: v.intersect([
          BackupOptionsSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>Specifies the backup option for a selected resource. This option is only available for Windows Volume Shadow Copy Service (VSS) backup jobs.</p> <p>Valid values: Set to <code>"WindowsVSS":"enabled"</code> to enable the <code>WindowsVSS</code> backup option and create a Windows VSS backup. Set to <code>"WindowsVSS":"disabled"</code> to create a regular backup. If you specify an invalid option, you get an <code>InvalidParameterValueException</code> exception.</p>',
            ),
          ),
        ]),
        BackupType: v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('Represents the type of backup for a backup job.')),
        ]),
        ParentJobId: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              'This uniquely identifies a request to Backup to back up a resource. The return will be the parent (composite) job ID.',
            ),
          ),
        ]),
        IsParent: v.intersect([
          BooleanSchema,
          v.pipe(
            v.any(),
            v.description(
              'This is a boolean value indicating this is a parent (composite) backup job.',
            ),
          ),
        ]),
        ResourceName: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              'This is the non-unique name of the resource that belongs to the specified backup.',
            ),
          ),
        ]),
      }),
    ),
    v.description('Contains detailed information about a backup job.'),
  ),
  v.metadata({ ref: 'BackupJob' }),
)

export type BackupJob = v.InferOutput<typeof BackupJobSchema>

export const BackupJobsListSchema = v.pipe(
  v.array(BackupJobSchema),
  v.metadata({ ref: 'BackupJobsList' }),
)

export type BackupJobsList = v.InferOutput<typeof BackupJobsListSchema>

export const ListBackupJobsOutputSchema = v.pipe(
  v.partial(
    v.object({
      BackupJobs: v.intersect([
        BackupJobsListSchema,
        v.pipe(
          v.any(),
          v.description(
            'An array of structures containing metadata about your backup jobs returned in JSON format.',
          ),
        ),
      ]),
      NextToken: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The next item following a partial list of returned items. For example, if a request is made to return <code>maxResults</code> number of items, <code>NextToken</code> allows you to return more items in your list starting at the location pointed to by the next token.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListBackupJobsOutput' }),
)

export type ListBackupJobsOutput = v.InferOutput<typeof ListBackupJobsOutputSchema>

export const BackupPlanTemplatesListMemberSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        BackupPlanTemplateId: v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('Uniquely identifies a stored backup plan template.')),
        ]),
        BackupPlanTemplateName: v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('The optional display name of a backup plan template.')),
        ]),
      }),
    ),
    v.description('An object specifying metadata associated with a backup plan template.'),
  ),
  v.metadata({ ref: 'BackupPlanTemplatesListMember' }),
)

export type BackupPlanTemplatesListMember = v.InferOutput<
  typeof BackupPlanTemplatesListMemberSchema
>

export const BackupPlanTemplatesListSchema = v.pipe(
  v.array(BackupPlanTemplatesListMemberSchema),
  v.metadata({ ref: 'BackupPlanTemplatesList' }),
)

export type BackupPlanTemplatesList = v.InferOutput<typeof BackupPlanTemplatesListSchema>

export const ListBackupPlanTemplatesOutputSchema = v.pipe(
  v.partial(
    v.object({
      NextToken: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The next item following a partial list of returned items. For example, if a request is made to return <code>maxResults</code> number of items, <code>NextToken</code> allows you to return more items in your list starting at the location pointed to by the next token.',
          ),
        ),
      ]),
      BackupPlanTemplatesList: v.intersect([
        BackupPlanTemplatesListSchema,
        v.pipe(
          v.any(),
          v.description(
            'An array of template list items containing metadata about your saved templates.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListBackupPlanTemplatesOutput' }),
)

export type ListBackupPlanTemplatesOutput = v.InferOutput<
  typeof ListBackupPlanTemplatesOutputSchema
>

export const BackupPlansListMemberSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        BackupPlanArn: v.intersect([
          ARNSchema,
          v.pipe(
            v.any(),
            v.description(
              'An Amazon Resource Name (ARN) that uniquely identifies a backup plan; for example, <code>arn:aws:backup:us-east-1:123456789012:plan:8F81F553-3A74-4A3F-B93D-B3360DC80C50</code>.',
            ),
          ),
        ]),
        BackupPlanId: v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('Uniquely identifies a backup plan.')),
        ]),
        CreationDate: v.intersect([
          TimestampSchema,
          v.pipe(
            v.any(),
            v.description(
              'The date and time a resource backup plan is created, in Unix format and Coordinated Universal Time (UTC). The value of <code>CreationDate</code> is accurate to milliseconds. For example, the value 1516925490.087 represents Friday, January 26, 2018 12:11:30.087 AM.',
            ),
          ),
        ]),
        DeletionDate: v.intersect([
          TimestampSchema,
          v.pipe(
            v.any(),
            v.description(
              'The date and time a backup plan is deleted, in Unix format and Coordinated Universal Time (UTC). The value of <code>DeletionDate</code> is accurate to milliseconds. For example, the value 1516925490.087 represents Friday, January 26, 2018 12:11:30.087 AM.',
            ),
          ),
        ]),
        VersionId: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              'Unique, randomly generated, Unicode, UTF-8 encoded strings that are at most 1,024 bytes long. Version IDs cannot be edited.',
            ),
          ),
        ]),
        BackupPlanName: v.intersect([
          BackupPlanNameSchema,
          v.pipe(v.any(), v.description('The display name of a saved backup plan.')),
        ]),
        CreatorRequestId: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              "<p>A unique string that identifies the request and allows failed requests to be retried without the risk of running the operation twice. This parameter is optional.</p> <p>If used, this parameter must contain 1 to 50 alphanumeric or '-_.' characters.</p>",
            ),
          ),
        ]),
        LastExecutionDate: v.intersect([
          TimestampSchema,
          v.pipe(
            v.any(),
            v.description(
              'The last time a job to back up resources was run with this rule. A date and time, in Unix format and Coordinated Universal Time (UTC). The value of <code>LastExecutionDate</code> is accurate to milliseconds. For example, the value 1516925490.087 represents Friday, January 26, 2018 12:11:30.087 AM.',
            ),
          ),
        ]),
        AdvancedBackupSettings: v.intersect([
          AdvancedBackupSettingsSchema,
          v.pipe(
            v.any(),
            v.description('Contains a list of <code>BackupOptions</code> for a resource type.'),
          ),
        ]),
      }),
    ),
    v.description('Contains metadata about a backup plan.'),
  ),
  v.metadata({ ref: 'BackupPlansListMember' }),
)

export type BackupPlansListMember = v.InferOutput<typeof BackupPlansListMemberSchema>

export const BackupPlanVersionsListSchema = v.pipe(
  v.array(BackupPlansListMemberSchema),
  v.metadata({ ref: 'BackupPlanVersionsList' }),
)

export type BackupPlanVersionsList = v.InferOutput<typeof BackupPlanVersionsListSchema>

export const ListBackupPlanVersionsOutputSchema = v.pipe(
  v.partial(
    v.object({
      NextToken: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The next item following a partial list of returned items. For example, if a request is made to return <code>maxResults</code> number of items, <code>NextToken</code> allows you to return more items in your list starting at the location pointed to by the next token.',
          ),
        ),
      ]),
      BackupPlanVersionsList: v.intersect([
        BackupPlanVersionsListSchema,
        v.pipe(
          v.any(),
          v.description(
            'An array of version list items containing metadata about your backup plans.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListBackupPlanVersionsOutput' }),
)

export type ListBackupPlanVersionsOutput = v.InferOutput<typeof ListBackupPlanVersionsOutputSchema>

export const BackupPlansListSchema = v.pipe(
  v.array(BackupPlansListMemberSchema),
  v.metadata({ ref: 'BackupPlansList' }),
)

export type BackupPlansList = v.InferOutput<typeof BackupPlansListSchema>

export const ListBackupPlansOutputSchema = v.pipe(
  v.partial(
    v.object({
      NextToken: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The next item following a partial list of returned items. For example, if a request is made to return <code>maxResults</code> number of items, <code>NextToken</code> allows you to return more items in your list starting at the location pointed to by the next token.',
          ),
        ),
      ]),
      BackupPlansList: v.intersect([
        BackupPlansListSchema,
        v.pipe(
          v.any(),
          v.description(
            'An array of backup plan list items containing metadata about your saved backup plans.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListBackupPlansOutput' }),
)

export type ListBackupPlansOutput = v.InferOutput<typeof ListBackupPlansOutputSchema>

export const BackupSelectionsListMemberSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        SelectionId: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              'Uniquely identifies a request to assign a set of resources to a backup plan.',
            ),
          ),
        ]),
        SelectionName: v.intersect([
          BackupSelectionNameSchema,
          v.pipe(v.any(), v.description('The display name of a resource selection document.')),
        ]),
        BackupPlanId: v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('Uniquely identifies a backup plan.')),
        ]),
        CreationDate: v.intersect([
          TimestampSchema,
          v.pipe(
            v.any(),
            v.description(
              'The date and time a backup plan is created, in Unix format and Coordinated Universal Time (UTC). The value of <code>CreationDate</code> is accurate to milliseconds. For example, the value 1516925490.087 represents Friday, January 26, 2018 12:11:30.087 AM.',
            ),
          ),
        ]),
        CreatorRequestId: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              "<p>A unique string that identifies the request and allows failed requests to be retried without the risk of running the operation twice. This parameter is optional.</p> <p>If used, this parameter must contain 1 to 50 alphanumeric or '-_.' characters.</p>",
            ),
          ),
        ]),
        IamRoleArn: v.intersect([
          IAMRoleArnSchema,
          v.pipe(
            v.any(),
            v.description(
              'Specifies the IAM role Amazon Resource Name (ARN) to create the target recovery point; for example, <code>arn:aws:iam::123456789012:role/S3Access</code>.',
            ),
          ),
        ]),
      }),
    ),
    v.description('Contains metadata about a <code>BackupSelection</code> object.'),
  ),
  v.metadata({ ref: 'BackupSelectionsListMember' }),
)

export type BackupSelectionsListMember = v.InferOutput<typeof BackupSelectionsListMemberSchema>

export const BackupSelectionsListSchema = v.pipe(
  v.array(BackupSelectionsListMemberSchema),
  v.metadata({ ref: 'BackupSelectionsList' }),
)

export type BackupSelectionsList = v.InferOutput<typeof BackupSelectionsListSchema>

export const ListBackupSelectionsOutputSchema = v.pipe(
  v.partial(
    v.object({
      NextToken: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The next item following a partial list of returned items. For example, if a request is made to return <code>maxResults</code> number of items, <code>NextToken</code> allows you to return more items in your list starting at the location pointed to by the next token.',
          ),
        ),
      ]),
      BackupSelectionsList: v.intersect([
        BackupSelectionsListSchema,
        v.pipe(
          v.any(),
          v.description(
            'An array of backup selection list items containing metadata about each resource in the list.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListBackupSelectionsOutput' }),
)

export type ListBackupSelectionsOutput = v.InferOutput<typeof ListBackupSelectionsOutputSchema>

export const BackupVaultListMemberSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        BackupVaultName: v.intersect([
          BackupVaultNameSchema,
          v.pipe(
            v.any(),
            v.description(
              'The name of a logical container where backups are stored. Backup vaults are identified by names that are unique to the account used to create them and the Amazon Web Services Region where they are created. They consist of lowercase letters, numbers, and hyphens.',
            ),
          ),
        ]),
        BackupVaultArn: v.intersect([
          ARNSchema,
          v.pipe(
            v.any(),
            v.description(
              'An Amazon Resource Name (ARN) that uniquely identifies a backup vault; for example, <code>arn:aws:backup:us-east-1:123456789012:vault:aBackupVault</code>.',
            ),
          ),
        ]),
        CreationDate: v.intersect([
          TimestampSchema,
          v.pipe(
            v.any(),
            v.description(
              'The date and time a resource backup is created, in Unix format and Coordinated Universal Time (UTC). The value of <code>CreationDate</code> is accurate to milliseconds. For example, the value 1516925490.087 represents Friday, January 26, 2018 12:11:30.087 AM.',
            ),
          ),
        ]),
        EncryptionKeyArn: v.intersect([
          ARNSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>A server-side encryption key you can specify to encrypt your backups from services that support full Backup management; for example, <code>arn:aws:kms:us-west-2:111122223333:key/1234abcd-12ab-34cd-56ef-1234567890ab</code>. If you specify a key, you must specify its ARN, not its alias. If you do not specify a key, Backup creates a KMS key for you by default.</p> <p>To learn which Backup services support full Backup management and how Backup handles encryption for backups from services that do not yet support full Backup, see <a href="https://docs.aws.amazon.com/aws-backup/latest/devguide/encryption.html"> Encryption for backups in Backup</a> </p>',
            ),
          ),
        ]),
        CreatorRequestId: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              "<p>A unique string that identifies the request and allows failed requests to be retried without the risk of running the operation twice. This parameter is optional.</p> <p>If used, this parameter must contain 1 to 50 alphanumeric or '-_.' characters.</p>",
            ),
          ),
        ]),
        NumberOfRecoveryPoints: v.intersect([
          Long2Schema,
          v.pipe(
            v.any(),
            v.description('The number of recovery points that are stored in a backup vault.'),
          ),
        ]),
        Locked: v.intersect([
          Boolean2Schema,
          v.pipe(
            v.any(),
            v.description(
              'A Boolean value that indicates whether Backup Vault Lock applies to the selected backup vault. If <code>true</code>, Vault Lock prevents delete and update operations on the recovery points in the selected vault.',
            ),
          ),
        ]),
        MinRetentionDays: v.intersect([
          LongSchema,
          v.pipe(
            v.any(),
            v.description(
              "<p>The Backup Vault Lock setting that specifies the minimum retention period that the vault retains its recovery points. If this parameter is not specified, Vault Lock does not enforce a minimum retention period.</p> <p>If specified, any backup or copy job to the vault must have a lifecycle policy with a retention period equal to or longer than the minimum retention period. If the job's retention period is shorter than that minimum retention period, then the vault fails the backup or copy job, and you should either modify your lifecycle settings or use a different vault. Recovery points already stored in the vault prior to Vault Lock are not affected.</p>",
            ),
          ),
        ]),
        MaxRetentionDays: v.intersect([
          LongSchema,
          v.pipe(
            v.any(),
            v.description(
              "<p>The Backup Vault Lock setting that specifies the maximum retention period that the vault retains its recovery points. If this parameter is not specified, Vault Lock does not enforce a maximum retention period on the recovery points in the vault (allowing indefinite storage).</p> <p>If specified, any backup or copy job to the vault must have a lifecycle policy with a retention period equal to or shorter than the maximum retention period. If the job's retention period is longer than that maximum retention period, then the vault fails the backup or copy job, and you should either modify your lifecycle settings or use a different vault. Recovery points already stored in the vault prior to Vault Lock are not affected.</p>",
            ),
          ),
        ]),
        LockDate: v.intersect([
          TimestampSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The date and time when Backup Vault Lock configuration becomes immutable, meaning it cannot be changed or deleted.</p> <p>If you applied Vault Lock to your vault without specifying a lock date, you can change your Vault Lock settings, or delete Vault Lock from the vault entirely, at any time.</p> <p>This value is in Unix format, Coordinated Universal Time (UTC), and accurate to milliseconds. For example, the value 1516925490.087 represents Friday, January 26, 2018 12:11:30.087 AM.</p>',
            ),
          ),
        ]),
      }),
    ),
    v.description('Contains metadata about a backup vault.'),
  ),
  v.metadata({ ref: 'BackupVaultListMember' }),
)

export type BackupVaultListMember = v.InferOutput<typeof BackupVaultListMemberSchema>

export const BackupVaultListSchema = v.pipe(
  v.array(BackupVaultListMemberSchema),
  v.metadata({ ref: 'BackupVaultList' }),
)

export type BackupVaultList = v.InferOutput<typeof BackupVaultListSchema>

export const ListBackupVaultsOutputSchema = v.pipe(
  v.partial(
    v.object({
      BackupVaultList: v.intersect([
        BackupVaultListSchema,
        v.pipe(
          v.any(),
          v.description(
            'An array of backup vault list members containing vault metadata, including Amazon Resource Name (ARN), display name, creation date, number of saved recovery points, and encryption information if the resources saved in the backup vault are encrypted.',
          ),
        ),
      ]),
      NextToken: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The next item following a partial list of returned items. For example, if a request is made to return <code>maxResults</code> number of items, <code>NextToken</code> allows you to return more items in your list starting at the location pointed to by the next token.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListBackupVaultsOutput' }),
)

export type ListBackupVaultsOutput = v.InferOutput<typeof ListBackupVaultsOutputSchema>

export const CopyJobsListSchema = v.pipe(
  v.array(CopyJobSchema),
  v.metadata({ ref: 'CopyJobsList' }),
)

export type CopyJobsList = v.InferOutput<typeof CopyJobsListSchema>

export const ListCopyJobsOutputSchema = v.pipe(
  v.partial(
    v.object({
      CopyJobs: v.intersect([
        CopyJobsListSchema,
        v.pipe(
          v.any(),
          v.description(
            'An array of structures containing metadata about your copy jobs returned in JSON format. ',
          ),
        ),
      ]),
      NextToken: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The next item following a partial list of returned items. For example, if a request is made to return maxResults number of items, NextToken allows you to return more items in your list starting at the location pointed to by the next token. ',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListCopyJobsOutput' }),
)

export type ListCopyJobsOutput = v.InferOutput<typeof ListCopyJobsOutputSchema>

export const FrameworkSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        FrameworkName: v.intersect([
          FrameworkNameSchema,
          v.pipe(
            v.any(),
            v.description(
              'The unique name of a framework. This name is between 1 and 256 characters, starting with a letter, and consisting of letters (a-z, A-Z), numbers (0-9), and underscores (_).',
            ),
          ),
        ]),
        FrameworkArn: v.intersect([
          ARNSchema,
          v.pipe(
            v.any(),
            v.description(
              'An Amazon Resource Name (ARN) that uniquely identifies a resource. The format of the ARN depends on the resource type.',
            ),
          ),
        ]),
        FrameworkDescription: v.intersect([
          FrameworkDescriptionSchema,
          v.pipe(
            v.any(),
            v.description(
              'An optional description of the framework with a maximum 1,024 characters.',
            ),
          ),
        ]),
        NumberOfControls: v.intersect([
          IntegerSchema,
          v.pipe(v.any(), v.description('The number of controls contained by the framework.')),
        ]),
        CreationTime: v.intersect([
          TimestampSchema,
          v.pipe(
            v.any(),
            v.description(
              'The date and time that a framework is created, in ISO 8601 representation. The value of <code>CreationTime</code> is accurate to milliseconds. For example, 2020-07-10T15:00:00.000-08:00 represents the 10th of July 2020 at 3:00 PM 8 hours behind UTC.',
            ),
          ),
        ]),
        DeploymentStatus: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The deployment status of a framework. The statuses are:</p> <p> <code>CREATE_IN_PROGRESS | UPDATE_IN_PROGRESS | DELETE_IN_PROGRESS | COMPLETED | FAILED</code> </p>',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      'Contains detailed information about a framework. Frameworks contain controls, which evaluate and report on your backup events and resources. Frameworks generate daily compliance results.',
    ),
  ),
  v.metadata({ ref: 'Framework' }),
)

export type Framework = v.InferOutput<typeof FrameworkSchema>

export const FrameworkListSchema = v.pipe(
  v.array(FrameworkSchema),
  v.metadata({ ref: 'FrameworkList' }),
)

export type FrameworkList = v.InferOutput<typeof FrameworkListSchema>

export const ListFrameworksOutputSchema = v.pipe(
  v.partial(
    v.object({
      Frameworks: v.intersect([
        FrameworkListSchema,
        v.pipe(
          v.any(),
          v.description(
            'A list of frameworks with details for each framework, including the framework name, Amazon Resource Name (ARN), description, number of controls, creation time, and deployment status.',
          ),
        ),
      ]),
      NextToken: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'An identifier that was returned from the previous call to this operation, which can be used to return the next set of items in the list.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListFrameworksOutput' }),
)

export type ListFrameworksOutput = v.InferOutput<typeof ListFrameworksOutputSchema>

export const LegalHoldSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Title: v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('This is the title of a legal hold.')),
        ]),
        Status: v.intersect([
          LegalHoldStatusSchema,
          v.pipe(
            v.any(),
            v.description(
              'This is the status of the legal hold. Statuses can be <code>ACTIVE</code>, <code>CREATING</code>, <code>CANCELED</code>, and <code>CANCELING</code>.',
            ),
          ),
        ]),
        Description: v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('This is the description of a legal hold.')),
        ]),
        LegalHoldId: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description('ID of specific legal hold on one or more recovery points.'),
          ),
        ]),
        LegalHoldArn: v.intersect([
          ARNSchema,
          v.pipe(
            v.any(),
            v.description(
              'This is an Amazon Resource Number (ARN) that uniquely identifies the legal hold; for example, <code>arn:aws:backup:us-east-1:123456789012:recovery-point:1EB3B5E7-9EB0-435A-A80B-108B488B0D45</code>.',
            ),
          ),
        ]),
        CreationDate: v.intersect([
          TimestampSchema,
          v.pipe(
            v.any(),
            v.description('This is the time in number format when legal hold was created.'),
          ),
        ]),
        CancellationDate: v.intersect([
          TimestampSchema,
          v.pipe(
            v.any(),
            v.description('This is the time in number format when legal hold was cancelled.'),
          ),
        ]),
      }),
    ),
    v.description(
      'A legal hold is an administrative tool that helps prevent backups from being deleted while under a hold. While the hold is in place, backups under a hold cannot be deleted and lifecycle policies that would alter the backup status (such as transition to cold storage) are delayed until the legal hold is removed. A backup can have more than one legal hold. Legal holds are applied to one or more backups (also known as recovery points). These backups can be filtered by resource types and by resource IDs.',
    ),
  ),
  v.metadata({ ref: 'LegalHold' }),
)

export type LegalHold = v.InferOutput<typeof LegalHoldSchema>

export const LegalHoldsListSchema = v.pipe(
  v.array(LegalHoldSchema),
  v.metadata({ ref: 'LegalHoldsList' }),
)

export type LegalHoldsList = v.InferOutput<typeof LegalHoldsListSchema>

export const ListLegalHoldsOutputSchema = v.pipe(
  v.partial(
    v.object({
      NextToken: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The next item following a partial list of returned resources. For example, if a request is made to return <code>maxResults</code> number of resources, <code>NextToken</code> allows you to return more items in your list starting at the location pointed to by the next token.',
          ),
        ),
      ]),
      LegalHolds: v.intersect([
        LegalHoldsListSchema,
        v.pipe(
          v.any(),
          v.description('This is an array of returned legal holds, both active and previous.'),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListLegalHoldsOutput' }),
)

export type ListLegalHoldsOutput = v.InferOutput<typeof ListLegalHoldsOutputSchema>

export const ProtectedResourceSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        ResourceArn: v.intersect([
          ARNSchema,
          v.pipe(
            v.any(),
            v.description(
              'An Amazon Resource Name (ARN) that uniquely identifies a resource. The format of the ARN depends on the resource type.',
            ),
          ),
        ]),
        ResourceType: v.intersect([
          ResourceTypeSchema,
          v.pipe(
            v.any(),
            v.description(
              'The type of Amazon Web Services resource; for example, an Amazon Elastic Block Store (Amazon EBS) volume or an Amazon Relational Database Service (Amazon RDS) database. For Windows Volume Shadow Copy Service (VSS) backups, the only supported resource type is Amazon EC2.',
            ),
          ),
        ]),
        LastBackupTime: v.intersect([
          TimestampSchema,
          v.pipe(
            v.any(),
            v.description(
              'The date and time a resource was last backed up, in Unix format and Coordinated Universal Time (UTC). The value of <code>LastBackupTime</code> is accurate to milliseconds. For example, the value 1516925490.087 represents Friday, January 26, 2018 12:11:30.087 AM.',
            ),
          ),
        ]),
        ResourceName: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              'This is the non-unique name of the resource that belongs to the specified backup.',
            ),
          ),
        ]),
      }),
    ),
    v.description('A structure that contains information about a backed-up resource.'),
  ),
  v.metadata({ ref: 'ProtectedResource' }),
)

export type ProtectedResource = v.InferOutput<typeof ProtectedResourceSchema>

export const ProtectedResourcesListSchema = v.pipe(
  v.array(ProtectedResourceSchema),
  v.metadata({ ref: 'ProtectedResourcesList' }),
)

export type ProtectedResourcesList = v.InferOutput<typeof ProtectedResourcesListSchema>

export const ListProtectedResourcesOutputSchema = v.pipe(
  v.partial(
    v.object({
      Results: v.intersect([
        ProtectedResourcesListSchema,
        v.pipe(
          v.any(),
          v.description(
            'An array of resources successfully backed up by Backup including the time the resource was saved, an Amazon Resource Name (ARN) of the resource, and a resource type.',
          ),
        ),
      ]),
      NextToken: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The next item following a partial list of returned items. For example, if a request is made to return <code>maxResults</code> number of items, <code>NextToken</code> allows you to return more items in your list starting at the location pointed to by the next token.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListProtectedResourcesOutput' }),
)

export type ListProtectedResourcesOutput = v.InferOutput<typeof ListProtectedResourcesOutputSchema>

export const RecoveryPointByBackupVaultSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        RecoveryPointArn: v.intersect([
          ARNSchema,
          v.pipe(
            v.any(),
            v.description(
              'An Amazon Resource Name (ARN) that uniquely identifies a recovery point; for example, <code>arn:aws:backup:us-east-1:123456789012:recovery-point:1EB3B5E7-9EB0-435A-A80B-108B488B0D45</code>.',
            ),
          ),
        ]),
        BackupVaultName: v.intersect([
          BackupVaultNameSchema,
          v.pipe(
            v.any(),
            v.description(
              'The name of a logical container where backups are stored. Backup vaults are identified by names that are unique to the account used to create them and the Amazon Web Services Region where they are created. They consist of lowercase letters, numbers, and hyphens.',
            ),
          ),
        ]),
        BackupVaultArn: v.intersect([
          ARNSchema,
          v.pipe(
            v.any(),
            v.description(
              'An ARN that uniquely identifies a backup vault; for example, <code>arn:aws:backup:us-east-1:123456789012:vault:aBackupVault</code>.',
            ),
          ),
        ]),
        SourceBackupVaultArn: v.intersect([
          ARNSchema,
          v.pipe(
            v.any(),
            v.description(
              'The backup vault where the recovery point was originally copied from. If the recovery point is restored to the same account this value will be <code>null</code>.',
            ),
          ),
        ]),
        ResourceArn: v.intersect([
          ARNSchema,
          v.pipe(
            v.any(),
            v.description(
              'An ARN that uniquely identifies a resource. The format of the ARN depends on the resource type.',
            ),
          ),
        ]),
        ResourceType: v.intersect([
          ResourceTypeSchema,
          v.pipe(
            v.any(),
            v.description(
              'The type of Amazon Web Services resource saved as a recovery point; for example, an Amazon Elastic Block Store (Amazon EBS) volume or an Amazon Relational Database Service (Amazon RDS) database. For Windows Volume Shadow Copy Service (VSS) backups, the only supported resource type is Amazon EC2.',
            ),
          ),
        ]),
        CreatedBy: v.intersect([
          RecoveryPointCreatorSchema,
          v.pipe(
            v.any(),
            v.description(
              'Contains identifying information about the creation of a recovery point, including the <code>BackupPlanArn</code>, <code>BackupPlanId</code>, <code>BackupPlanVersion</code>, and <code>BackupRuleId</code> of the backup plan that is used to create it.',
            ),
          ),
        ]),
        IamRoleArn: v.intersect([
          IAMRoleArnSchema,
          v.pipe(
            v.any(),
            v.description(
              'Specifies the IAM role ARN used to create the target recovery point; for example, <code>arn:aws:iam::123456789012:role/S3Access</code>.',
            ),
          ),
        ]),
        Status: v.intersect([
          RecoveryPointStatusSchema,
          v.pipe(
            v.any(),
            v.description('A status code specifying the state of the recovery point.'),
          ),
        ]),
        StatusMessage: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              'A message explaining the reason of the recovery point deletion failure.',
            ),
          ),
        ]),
        CreationDate: v.intersect([
          TimestampSchema,
          v.pipe(
            v.any(),
            v.description(
              'The date and time a recovery point is created, in Unix format and Coordinated Universal Time (UTC). The value of <code>CreationDate</code> is accurate to milliseconds. For example, the value 1516925490.087 represents Friday, January 26, 2018 12:11:30.087 AM.',
            ),
          ),
        ]),
        CompletionDate: v.intersect([
          TimestampSchema,
          v.pipe(
            v.any(),
            v.description(
              'The date and time a job to restore a recovery point is completed, in Unix format and Coordinated Universal Time (UTC). The value of <code>CompletionDate</code> is accurate to milliseconds. For example, the value 1516925490.087 represents Friday, January 26, 2018 12:11:30.087 AM.',
            ),
          ),
        ]),
        BackupSizeInBytes: v.intersect([
          LongSchema,
          v.pipe(v.any(), v.description('The size, in bytes, of a backup.')),
        ]),
        CalculatedLifecycle: v.intersect([
          CalculatedLifecycleSchema,
          v.pipe(
            v.any(),
            v.description(
              'A <code>CalculatedLifecycle</code> object containing <code>DeleteAt</code> and <code>MoveToColdStorageAt</code> timestamps.',
            ),
          ),
        ]),
        Lifecycle: v.intersect([
          LifecycleSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The lifecycle defines when a protected resource is transitioned to cold storage and when it expires. Backup transitions and expires backups automatically according to the lifecycle that you define. </p> <p>Backups transitioned to cold storage must be stored in cold storage for a minimum of 90 days. Therefore, the “retention” setting must be 90 days greater than the “transition to cold after days” setting. The “transition to cold after days” setting cannot be changed after a backup has been transitioned to cold. </p> <p>Resource types that are able to be transitioned to cold storage are listed in the "Lifecycle to cold storage" section of the <a href="https://docs.aws.amazon.com/aws-backup/latest/devguide/whatisbackup.html#features-by-resource"> Feature availability by resource</a> table. Backup ignores this expression for other resource types.</p>',
            ),
          ),
        ]),
        EncryptionKeyArn: v.intersect([
          ARNSchema,
          v.pipe(
            v.any(),
            v.description(
              'The server-side encryption key that is used to protect your backups; for example, <code>arn:aws:kms:us-west-2:111122223333:key/1234abcd-12ab-34cd-56ef-1234567890ab</code>.',
            ),
          ),
        ]),
        IsEncrypted: v.intersect([
          BooleanSchema,
          v.pipe(
            v.any(),
            v.description(
              'A Boolean value that is returned as <code>TRUE</code> if the specified recovery point is encrypted, or <code>FALSE</code> if the recovery point is not encrypted.',
            ),
          ),
        ]),
        LastRestoreTime: v.intersect([
          TimestampSchema,
          v.pipe(
            v.any(),
            v.description(
              'The date and time a recovery point was last restored, in Unix format and Coordinated Universal Time (UTC). The value of <code>LastRestoreTime</code> is accurate to milliseconds. For example, the value 1516925490.087 represents Friday, January 26, 2018 12:11:30.087 AM.',
            ),
          ),
        ]),
        ParentRecoveryPointArn: v.intersect([
          ARNSchema,
          v.pipe(
            v.any(),
            v.description(
              'This is the Amazon Resource Name (ARN) of the parent (composite) recovery point.',
            ),
          ),
        ]),
        CompositeMemberIdentifier: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              'This is the identifier of a resource within a composite group, such as nested (child) recovery point belonging to a composite (parent) stack. The ID is transferred from the <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/resources-section-structure.html#resources-section-structure-syntax"> logical ID</a> within a stack.',
            ),
          ),
        ]),
        IsParent: v.intersect([
          BooleanSchema,
          v.pipe(
            v.any(),
            v.description(
              'This is a boolean value indicating this is a parent (composite) recovery point.',
            ),
          ),
        ]),
        ResourceName: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              'This is the non-unique name of the resource that belongs to the specified backup.',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      'Contains detailed information about the recovery points stored in a backup vault.',
    ),
  ),
  v.metadata({ ref: 'RecoveryPointByBackupVault' }),
)

export type RecoveryPointByBackupVault = v.InferOutput<typeof RecoveryPointByBackupVaultSchema>

export const RecoveryPointByBackupVaultListSchema = v.pipe(
  v.array(RecoveryPointByBackupVaultSchema),
  v.metadata({ ref: 'RecoveryPointByBackupVaultList' }),
)

export type RecoveryPointByBackupVaultList = v.InferOutput<
  typeof RecoveryPointByBackupVaultListSchema
>

export const ListRecoveryPointsByBackupVaultOutputSchema = v.pipe(
  v.partial(
    v.object({
      NextToken: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The next item following a partial list of returned items. For example, if a request is made to return <code>maxResults</code> number of items, <code>NextToken</code> allows you to return more items in your list starting at the location pointed to by the next token.',
          ),
        ),
      ]),
      RecoveryPoints: v.intersect([
        RecoveryPointByBackupVaultListSchema,
        v.pipe(
          v.any(),
          v.description(
            'An array of objects that contain detailed information about recovery points saved in a backup vault.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListRecoveryPointsByBackupVaultOutput' }),
)

export type ListRecoveryPointsByBackupVaultOutput = v.InferOutput<
  typeof ListRecoveryPointsByBackupVaultOutputSchema
>

export const RecoveryPointMemberSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        RecoveryPointArn: v.intersect([
          ARNSchema,
          v.pipe(
            v.any(),
            v.description(
              'This is the Amazon Resource Name (ARN) of the parent (composite) recovery point.',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      'This is a recovery point which is a child (nested) recovery point of a parent (composite) recovery point. These recovery points can be disassociated from their parent (composite) recovery point, in which case they will no longer be a member.',
    ),
  ),
  v.metadata({ ref: 'RecoveryPointMember' }),
)

export type RecoveryPointMember = v.InferOutput<typeof RecoveryPointMemberSchema>

export const RecoveryPointsListSchema = v.pipe(
  v.array(RecoveryPointMemberSchema),
  v.metadata({ ref: 'RecoveryPointsList' }),
)

export type RecoveryPointsList = v.InferOutput<typeof RecoveryPointsListSchema>

export const ListRecoveryPointsByLegalHoldOutputSchema = v.pipe(
  v.partial(
    v.object({
      RecoveryPoints: v.intersect([
        RecoveryPointsListSchema,
        v.pipe(
          v.any(),
          v.description(
            'This is a list of the recovery points returned by <code>ListRecoveryPointsByLegalHold</code>.',
          ),
        ),
      ]),
      NextToken: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'This return is the next item following a partial list of returned resources.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListRecoveryPointsByLegalHoldOutput' }),
)

export type ListRecoveryPointsByLegalHoldOutput = v.InferOutput<
  typeof ListRecoveryPointsByLegalHoldOutputSchema
>

export const RecoveryPointByResourceSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        RecoveryPointArn: v.intersect([
          ARNSchema,
          v.pipe(
            v.any(),
            v.description(
              'An Amazon Resource Name (ARN) that uniquely identifies a recovery point; for example, <code>arn:aws:backup:us-east-1:123456789012:recovery-point:1EB3B5E7-9EB0-435A-A80B-108B488B0D45</code>.',
            ),
          ),
        ]),
        CreationDate: v.intersect([
          TimestampSchema,
          v.pipe(
            v.any(),
            v.description(
              'The date and time a recovery point is created, in Unix format and Coordinated Universal Time (UTC). The value of <code>CreationDate</code> is accurate to milliseconds. For example, the value 1516925490.087 represents Friday, January 26, 2018 12:11:30.087 AM.',
            ),
          ),
        ]),
        Status: v.intersect([
          RecoveryPointStatusSchema,
          v.pipe(
            v.any(),
            v.description('A status code specifying the state of the recovery point.'),
          ),
        ]),
        StatusMessage: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              'A message explaining the reason of the recovery point deletion failure.',
            ),
          ),
        ]),
        EncryptionKeyArn: v.intersect([
          ARNSchema,
          v.pipe(
            v.any(),
            v.description(
              'The server-side encryption key that is used to protect your backups; for example, <code>arn:aws:kms:us-west-2:111122223333:key/1234abcd-12ab-34cd-56ef-1234567890ab</code>.',
            ),
          ),
        ]),
        BackupSizeBytes: v.intersect([
          LongSchema,
          v.pipe(v.any(), v.description('The size, in bytes, of a backup.')),
        ]),
        BackupVaultName: v.intersect([
          BackupVaultNameSchema,
          v.pipe(
            v.any(),
            v.description(
              'The name of a logical container where backups are stored. Backup vaults are identified by names that are unique to the account used to create them and the Amazon Web Services Region where they are created. They consist of lowercase letters, numbers, and hyphens.',
            ),
          ),
        ]),
        IsParent: v.intersect([
          BooleanSchema,
          v.pipe(
            v.any(),
            v.description(
              'This is a boolean value indicating this is a parent (composite) recovery point.',
            ),
          ),
        ]),
        ParentRecoveryPointArn: v.intersect([
          ARNSchema,
          v.pipe(
            v.any(),
            v.description(
              'This is the Amazon Resource Name (ARN) of the parent (composite) recovery point.',
            ),
          ),
        ]),
        ResourceName: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              'This is the non-unique name of the resource that belongs to the specified backup.',
            ),
          ),
        ]),
      }),
    ),
    v.description('Contains detailed information about a saved recovery point.'),
  ),
  v.metadata({ ref: 'RecoveryPointByResource' }),
)

export type RecoveryPointByResource = v.InferOutput<typeof RecoveryPointByResourceSchema>

export const RecoveryPointByResourceListSchema = v.pipe(
  v.array(RecoveryPointByResourceSchema),
  v.metadata({ ref: 'RecoveryPointByResourceList' }),
)

export type RecoveryPointByResourceList = v.InferOutput<typeof RecoveryPointByResourceListSchema>

export const ListRecoveryPointsByResourceOutputSchema = v.pipe(
  v.partial(
    v.object({
      NextToken: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The next item following a partial list of returned items. For example, if a request is made to return <code>maxResults</code> number of items, <code>NextToken</code> allows you to return more items in your list starting at the location pointed to by the next token.',
          ),
        ),
      ]),
      RecoveryPoints: v.intersect([
        RecoveryPointByResourceListSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>An array of objects that contain detailed information about recovery points of the specified resource type.</p> <note> <p>Only Amazon EFS and Amazon EC2 recovery points return BackupVaultName.</p> </note>',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListRecoveryPointsByResourceOutput' }),
)

export type ListRecoveryPointsByResourceOutput = v.InferOutput<
  typeof ListRecoveryPointsByResourceOutputSchema
>

export const ReportJobListSchema = v.pipe(
  v.array(ReportJobSchema),
  v.metadata({ ref: 'ReportJobList' }),
)

export type ReportJobList = v.InferOutput<typeof ReportJobListSchema>

export const ListReportJobsOutputSchema = v.pipe(
  v.partial(
    v.object({
      ReportJobs: v.intersect([
        ReportJobListSchema,
        v.pipe(v.any(), v.description('Details about your report jobs in JSON format.')),
      ]),
      NextToken: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'An identifier that was returned from the previous call to this operation, which can be used to return the next set of items in the list.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListReportJobsOutput' }),
)

export type ListReportJobsOutput = v.InferOutput<typeof ListReportJobsOutputSchema>

export const ReportPlanListSchema = v.pipe(
  v.array(ReportPlanSchema),
  v.metadata({ ref: 'ReportPlanList' }),
)

export type ReportPlanList = v.InferOutput<typeof ReportPlanListSchema>

export const ListReportPlansOutputSchema = v.pipe(
  v.partial(
    v.object({
      ReportPlans: v.intersect([
        ReportPlanListSchema,
        v.pipe(
          v.any(),
          v.description(
            'A list of your report plans with detailed information for each plan. This information includes the Amazon Resource Name (ARN), report plan name, description, settings, delivery channel, deployment status, creation time, and last times the report plan attempted to and successfully ran.',
          ),
        ),
      ]),
      NextToken: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'An identifier that was returned from the previous call to this operation, which can be used to return the next set of items in the list.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListReportPlansOutput' }),
)

export type ListReportPlansOutput = v.InferOutput<typeof ListReportPlansOutputSchema>

export const RestoreJobsListMemberSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        AccountId: v.intersect([
          AccountIdSchema,
          v.pipe(v.any(), v.description('The account ID that owns the restore job.')),
        ]),
        RestoreJobId: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description('Uniquely identifies the job that restores a recovery point.'),
          ),
        ]),
        RecoveryPointArn: v.intersect([
          ARNSchema,
          v.pipe(
            v.any(),
            v.description(
              'An ARN that uniquely identifies a recovery point; for example, <code>arn:aws:backup:us-east-1:123456789012:recovery-point:1EB3B5E7-9EB0-435A-A80B-108B488B0D45</code>.',
            ),
          ),
        ]),
        CreationDate: v.intersect([
          TimestampSchema,
          v.pipe(
            v.any(),
            v.description(
              'The date and time a restore job is created, in Unix format and Coordinated Universal Time (UTC). The value of <code>CreationDate</code> is accurate to milliseconds. For example, the value 1516925490.087 represents Friday, January 26, 2018 12:11:30.087 AM.',
            ),
          ),
        ]),
        CompletionDate: v.intersect([
          TimestampSchema,
          v.pipe(
            v.any(),
            v.description(
              'The date and time a job to restore a recovery point is completed, in Unix format and Coordinated Universal Time (UTC). The value of <code>CompletionDate</code> is accurate to milliseconds. For example, the value 1516925490.087 represents Friday, January 26, 2018 12:11:30.087 AM.',
            ),
          ),
        ]),
        Status: v.intersect([
          RestoreJobStatusSchema,
          v.pipe(
            v.any(),
            v.description(
              'A status code specifying the state of the job initiated by Backup to restore a recovery point.',
            ),
          ),
        ]),
        StatusMessage: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              'A detailed message explaining the status of the job to restore a recovery point.',
            ),
          ),
        ]),
        PercentDone: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              'Contains an estimated percentage complete of a job at the time the job status was queried.',
            ),
          ),
        ]),
        BackupSizeInBytes: v.intersect([
          LongSchema,
          v.pipe(v.any(), v.description('The size, in bytes, of the restored resource.')),
        ]),
        IamRoleArn: v.intersect([
          IAMRoleArnSchema,
          v.pipe(
            v.any(),
            v.description(
              'Specifies the IAM role ARN used to create the target recovery point; for example, <code>arn:aws:iam::123456789012:role/S3Access</code>.',
            ),
          ),
        ]),
        ExpectedCompletionTimeMinutes: v.intersect([
          LongSchema,
          v.pipe(
            v.any(),
            v.description(
              'The amount of time in minutes that a job restoring a recovery point is expected to take.',
            ),
          ),
        ]),
        CreatedResourceArn: v.intersect([
          ARNSchema,
          v.pipe(
            v.any(),
            v.description(
              'An Amazon Resource Name (ARN) that uniquely identifies a resource. The format of the ARN depends on the resource type.',
            ),
          ),
        ]),
        ResourceType: v.intersect([
          ResourceTypeSchema,
          v.pipe(
            v.any(),
            v.description(
              'The resource type of the listed restore jobs; for example, an Amazon Elastic Block Store (Amazon EBS) volume or an Amazon Relational Database Service (Amazon RDS) database. For Windows Volume Shadow Copy Service (VSS) backups, the only supported resource type is Amazon EC2.',
            ),
          ),
        ]),
      }),
    ),
    v.description('Contains metadata about a restore job.'),
  ),
  v.metadata({ ref: 'RestoreJobsListMember' }),
)

export type RestoreJobsListMember = v.InferOutput<typeof RestoreJobsListMemberSchema>

export const RestoreJobsListSchema = v.pipe(
  v.array(RestoreJobsListMemberSchema),
  v.metadata({ ref: 'RestoreJobsList' }),
)

export type RestoreJobsList = v.InferOutput<typeof RestoreJobsListSchema>

export const ListRestoreJobsOutputSchema = v.pipe(
  v.partial(
    v.object({
      RestoreJobs: v.intersect([
        RestoreJobsListSchema,
        v.pipe(
          v.any(),
          v.description(
            'An array of objects that contain detailed information about jobs to restore saved resources.',
          ),
        ),
      ]),
      NextToken: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The next item following a partial list of returned items. For example, if a request is made to return <code>maxResults</code> number of items, <code>NextToken</code> allows you to return more items in your list starting at the location pointed to by the next token.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListRestoreJobsOutput' }),
)

export type ListRestoreJobsOutput = v.InferOutput<typeof ListRestoreJobsOutputSchema>

export const ListTagsOutputSchema = v.pipe(
  v.partial(
    v.object({
      NextToken: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The next item following a partial list of returned items. For example, if a request is made to return <code>maxResults</code> number of items, <code>NextToken</code> allows you to return more items in your list starting at the location pointed to by the next token.',
          ),
        ),
      ]),
      Tags: v.intersect([
        TagsSchema,
        v.pipe(
          v.any(),
          v.description(
            'To help organize your resources, you can assign your own metadata to the resources you create. Each tag is a key-value pair.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListTagsOutput' }),
)

export type ListTagsOutput = v.InferOutput<typeof ListTagsOutputSchema>

export const StartBackupJobOutputSchema = v.pipe(
  v.partial(
    v.object({
      BackupJobId: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('Uniquely identifies a request to Backup to back up a resource.'),
        ),
      ]),
      RecoveryPointArn: v.intersect([
        ARNSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p> <i>Note: This field is only returned for Amazon EFS and Advanced DynamoDB resources.</i> </p> <p>An ARN that uniquely identifies a recovery point; for example, <code>arn:aws:backup:us-east-1:123456789012:recovery-point:1EB3B5E7-9EB0-435A-A80B-108B488B0D45</code>.</p>',
          ),
        ),
      ]),
      CreationDate: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description(
            'The date and time that a backup job is created, in Unix format and Coordinated Universal Time (UTC). The value of <code>CreationDate</code> is accurate to milliseconds. For example, the value 1516925490.087 represents Friday, January 26, 2018 12:11:30.087 AM.',
          ),
        ),
      ]),
      IsParent: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            'This is a returned boolean value indicating this is a parent (composite) backup job.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'StartBackupJobOutput' }),
)

export type StartBackupJobOutput = v.InferOutput<typeof StartBackupJobOutputSchema>

export const StartCopyJobOutputSchema = v.pipe(
  v.partial(
    v.object({
      CopyJobId: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('Uniquely identifies a copy job.')),
      ]),
      CreationDate: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description(
            'The date and time that a copy job is created, in Unix format and Coordinated Universal Time (UTC). The value of <code>CreationDate</code> is accurate to milliseconds. For example, the value 1516925490.087 represents Friday, January 26, 2018 12:11:30.087 AM.',
          ),
        ),
      ]),
      IsParent: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            'This is a returned boolean value indicating this is a parent (composite) copy job.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'StartCopyJobOutput' }),
)

export type StartCopyJobOutput = v.InferOutput<typeof StartCopyJobOutputSchema>

export const StartReportJobOutputSchema = v.pipe(
  v.partial(
    v.object({
      ReportJobId: v.intersect([
        ReportJobIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'The identifier of the report job. A unique, randomly generated, Unicode, UTF-8 encoded string that is at most 1,024 bytes long. The report job ID cannot be edited.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'StartReportJobOutput' }),
)

export type StartReportJobOutput = v.InferOutput<typeof StartReportJobOutputSchema>

export const RestoreJobIdSchema = v.pipe(v.string(), v.metadata({ ref: 'RestoreJobId' }))

export type RestoreJobId = v.InferOutput<typeof RestoreJobIdSchema>

export const StartRestoreJobOutputSchema = v.pipe(
  v.partial(
    v.object({
      RestoreJobId: v.intersect([
        RestoreJobIdSchema,
        v.pipe(
          v.any(),
          v.description('Uniquely identifies the job that restores a recovery point.'),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'StartRestoreJobOutput' }),
)

export type StartRestoreJobOutput = v.InferOutput<typeof StartRestoreJobOutputSchema>

export const UpdateBackupPlanOutputSchema = v.pipe(
  v.partial(
    v.object({
      BackupPlanId: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('Uniquely identifies a backup plan.')),
      ]),
      BackupPlanArn: v.intersect([
        ARNSchema,
        v.pipe(
          v.any(),
          v.description(
            'An Amazon Resource Name (ARN) that uniquely identifies a backup plan; for example, <code>arn:aws:backup:us-east-1:123456789012:plan:8F81F553-3A74-4A3F-B93D-B3360DC80C50</code>.',
          ),
        ),
      ]),
      CreationDate: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description(
            'The date and time a backup plan is created, in Unix format and Coordinated Universal Time (UTC). The value of <code>CreationDate</code> is accurate to milliseconds. For example, the value 1516925490.087 represents Friday, January 26, 2018 12:11:30.087 AM.',
          ),
        ),
      ]),
      VersionId: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'Unique, randomly generated, Unicode, UTF-8 encoded strings that are at most 1,024 bytes long. Version Ids cannot be edited.',
          ),
        ),
      ]),
      AdvancedBackupSettings: v.intersect([
        AdvancedBackupSettingsSchema,
        v.pipe(
          v.any(),
          v.description('Contains a list of <code>BackupOptions</code> for each resource type.'),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'UpdateBackupPlanOutput' }),
)

export type UpdateBackupPlanOutput = v.InferOutput<typeof UpdateBackupPlanOutputSchema>

export const UpdateFrameworkOutputSchema = v.pipe(
  v.partial(
    v.object({
      FrameworkName: v.intersect([
        FrameworkNameSchema,
        v.pipe(
          v.any(),
          v.description(
            'The unique name of a framework. This name is between 1 and 256 characters, starting with a letter, and consisting of letters (a-z, A-Z), numbers (0-9), and underscores (_).',
          ),
        ),
      ]),
      FrameworkArn: v.intersect([
        ARNSchema,
        v.pipe(
          v.any(),
          v.description(
            'An Amazon Resource Name (ARN) that uniquely identifies a resource. The format of the ARN depends on the resource type.',
          ),
        ),
      ]),
      CreationTime: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description(
            'The date and time that a framework is created, in ISO 8601 representation. The value of <code>CreationTime</code> is accurate to milliseconds. For example, 2020-07-10T15:00:00.000-08:00 represents the 10th of July 2020 at 3:00 PM 8 hours behind UTC.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'UpdateFrameworkOutput' }),
)

export type UpdateFrameworkOutput = v.InferOutput<typeof UpdateFrameworkOutputSchema>

export const UpdateRecoveryPointLifecycleOutputSchema = v.pipe(
  v.partial(
    v.object({
      BackupVaultArn: v.intersect([
        ARNSchema,
        v.pipe(
          v.any(),
          v.description(
            'An ARN that uniquely identifies a backup vault; for example, <code>arn:aws:backup:us-east-1:123456789012:vault:aBackupVault</code>.',
          ),
        ),
      ]),
      RecoveryPointArn: v.intersect([
        ARNSchema,
        v.pipe(
          v.any(),
          v.description(
            'An Amazon Resource Name (ARN) that uniquely identifies a recovery point; for example, <code>arn:aws:backup:us-east-1:123456789012:recovery-point:1EB3B5E7-9EB0-435A-A80B-108B488B0D45</code>.',
          ),
        ),
      ]),
      Lifecycle: v.intersect([
        LifecycleSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The lifecycle defines when a protected resource is transitioned to cold storage and when it expires. Backup transitions and expires backups automatically according to the lifecycle that you define.</p> <p>Backups transitioned to cold storage must be stored in cold storage for a minimum of 90 days. Therefore, the “retention” setting must be 90 days greater than the “transition to cold after days” setting. The “transition to cold after days” setting cannot be changed after a backup has been transitioned to cold.</p> <p>Resource types that are able to be transitioned to cold storage are listed in the "Lifecycle to cold storage" section of the <a href="https://docs.aws.amazon.com/aws-backup/latest/devguide/whatisbackup.html#features-by-resource"> Feature availability by resource</a> table. Backup ignores this expression for other resource types.</p>',
          ),
        ),
      ]),
      CalculatedLifecycle: v.intersect([
        CalculatedLifecycleSchema,
        v.pipe(
          v.any(),
          v.description(
            'A <code>CalculatedLifecycle</code> object containing <code>DeleteAt</code> and <code>MoveToColdStorageAt</code> timestamps.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'UpdateRecoveryPointLifecycleOutput' }),
)

export type UpdateRecoveryPointLifecycleOutput = v.InferOutput<
  typeof UpdateRecoveryPointLifecycleOutputSchema
>

export const UpdateReportPlanOutputSchema = v.pipe(
  v.partial(
    v.object({
      ReportPlanName: v.intersect([
        ReportPlanNameSchema,
        v.pipe(v.any(), v.description('The unique name of the report plan.')),
      ]),
      ReportPlanArn: v.intersect([
        ARNSchema,
        v.pipe(
          v.any(),
          v.description(
            'An Amazon Resource Name (ARN) that uniquely identifies a resource. The format of the ARN depends on the resource type.',
          ),
        ),
      ]),
      CreationTime: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description(
            'The date and time that a report plan is created, in Unix format and Coordinated Universal Time (UTC). The value of <code>CreationTime</code> is accurate to milliseconds. For example, the value 1516925490.087 represents Friday, January 26, 2018 12:11:30.087 AM.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'UpdateReportPlanOutput' }),
)

export type UpdateReportPlanOutput = v.InferOutput<typeof UpdateReportPlanOutputSchema>

export const BackupOptionKeySchema = v.pipe(
  v.pipe(v.string(), v.regex(/^[a-zA-Z0-9\-\_\.]{1,50}$/)),
  v.metadata({ ref: 'BackupOptionKey' }),
)

export type BackupOptionKey = v.InferOutput<typeof BackupOptionKeySchema>

export const BackupPlanInputSchema = v.pipe(
  v.pipe(
    v.object({
      BackupPlanName: v.intersect([
        BackupPlanNameSchema,
        v.pipe(
          v.any(),
          v.description(
            "The display name of a backup plan. Must contain 1 to 50 alphanumeric or '-_.' characters.",
          ),
        ),
      ]),
      Rules: v.intersect([
        BackupRulesInputSchema,
        v.pipe(
          v.any(),
          v.description(
            'An array of <code>BackupRule</code> objects, each of which specifies a scheduled task that is used to back up a selection of resources.',
          ),
        ),
      ]),
      AdvancedBackupSettings: v.optional(
        v.intersect([
          AdvancedBackupSettingsSchema,
          v.pipe(
            v.any(),
            v.description(
              'Specifies a list of <code>BackupOptions</code> for each resource type. These settings are only available for Windows Volume Shadow Copy Service (VSS) backup jobs.',
            ),
          ),
        ]),
      ),
    }),
    v.description(
      'Contains an optional backup plan display name and an array of <code>BackupRule</code> objects, each of which specifies a backup rule. Each rule in a backup plan is a separate scheduled task. ',
    ),
  ),
  v.metadata({ ref: 'BackupPlanInput' }),
)

export type BackupPlanInput = v.InferOutput<typeof BackupPlanInputSchema>

export const CancelLegalHoldInputSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'CancelLegalHoldInput' }),
)

export type CancelLegalHoldInput = v.InferOutput<typeof CancelLegalHoldInputSchema>

export const CreateBackupPlanInputSchema = v.pipe(
  v.object({
    BackupPlan: v.intersect([
      BackupPlanInputSchema,
      v.pipe(
        v.any(),
        v.description(
          'Specifies the body of a backup plan. Includes a <code>BackupPlanName</code> and one or more sets of <code>Rules</code>.',
        ),
      ),
    ]),
    BackupPlanTags: v.optional(
      v.intersect([
        TagsSchema,
        v.pipe(
          v.any(),
          v.description(
            'To help organize your resources, you can assign your own metadata to the resources that you create. Each tag is a key-value pair. The specified tags are assigned to all backups created with this plan.',
          ),
        ),
      ]),
    ),
    CreatorRequestId: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>Identifies the request and allows failed requests to be retried without the risk of running the operation twice. If the request includes a <code>CreatorRequestId</code> that matches an existing backup plan, that plan is returned. This parameter is optional.</p> <p>If used, this parameter must contain 1 to 50 alphanumeric or '-_.' characters.</p>",
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'CreateBackupPlanInput' }),
)

export type CreateBackupPlanInput = v.InferOutput<typeof CreateBackupPlanInputSchema>

export const CreateBackupSelectionInputSchema = v.pipe(
  v.object({
    BackupSelection: v.intersect([
      BackupSelectionSchema,
      v.pipe(
        v.any(),
        v.description(
          'Specifies the body of a request to assign a set of resources to a backup plan.',
        ),
      ),
    ]),
    CreatorRequestId: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>A unique string that identifies the request and allows failed requests to be retried without the risk of running the operation twice. This parameter is optional.</p> <p>If used, this parameter must contain 1 to 50 alphanumeric or '-_.' characters.</p>",
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'CreateBackupSelectionInput' }),
)

export type CreateBackupSelectionInput = v.InferOutput<typeof CreateBackupSelectionInputSchema>

export const CreateBackupVaultInputSchema = v.pipe(
  v.partial(
    v.object({
      BackupVaultTags: v.intersect([
        TagsSchema,
        v.pipe(
          v.any(),
          v.description(
            'Metadata that you can assign to help organize the resources that you create. Each tag is a key-value pair.',
          ),
        ),
      ]),
      EncryptionKeyArn: v.intersect([
        ARNSchema,
        v.pipe(
          v.any(),
          v.description(
            'The server-side encryption key that is used to protect your backups; for example, <code>arn:aws:kms:us-west-2:111122223333:key/1234abcd-12ab-34cd-56ef-1234567890ab</code>.',
          ),
        ),
      ]),
      CreatorRequestId: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>A unique string that identifies the request and allows failed requests to be retried without the risk of running the operation twice. This parameter is optional.</p> <p>If used, this parameter must contain 1 to 50 alphanumeric or '-_.' characters.</p>",
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'CreateBackupVaultInput' }),
)

export type CreateBackupVaultInput = v.InferOutput<typeof CreateBackupVaultInputSchema>

export const CreateFrameworkInputSchema = v.pipe(
  v.object({
    FrameworkName: v.intersect([
      FrameworkNameSchema,
      v.pipe(
        v.any(),
        v.description(
          'The unique name of the framework. The name must be between 1 and 256 characters, starting with a letter, and consisting of letters (a-z, A-Z), numbers (0-9), and underscores (_).',
        ),
      ),
    ]),
    FrameworkDescription: v.optional(
      v.intersect([
        FrameworkDescriptionSchema,
        v.pipe(
          v.any(),
          v.description(
            'An optional description of the framework with a maximum of 1,024 characters.',
          ),
        ),
      ]),
    ),
    FrameworkControls: v.intersect([
      FrameworkControlsSchema,
      v.pipe(
        v.any(),
        v.description(
          'A list of the controls that make up the framework. Each control in the list has a name, input parameters, and scope.',
        ),
      ),
    ]),
    IdempotencyToken: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'A customer-chosen string that you can use to distinguish between otherwise identical calls to <code>CreateFrameworkInput</code>. Retrying a successful request with the same idempotency token results in a success message with no action taken.',
          ),
        ),
      ]),
    ),
    FrameworkTags: v.optional(
      v.intersect([
        StringMapSchema,
        v.pipe(
          v.any(),
          v.description(
            'Metadata that you can assign to help organize the frameworks that you create. Each tag is a key-value pair.',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'CreateFrameworkInput' }),
)

export type CreateFrameworkInput = v.InferOutput<typeof CreateFrameworkInputSchema>

export const CreateLegalHoldInputSchema = v.pipe(
  v.object({
    Title: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('This is the string title of the legal hold.')),
    ]),
    Description: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('This is the string description of the legal hold.')),
    ]),
    IdempotencyToken: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'This is a user-chosen string used to distinguish between otherwise identical calls. Retrying a successful request with the same idempotency token results in a success message with no action taken.',
          ),
        ),
      ]),
    ),
    RecoveryPointSelection: v.optional(
      v.intersect([
        RecoveryPointSelectionSchema,
        v.pipe(
          v.any(),
          v.description(
            'This specifies criteria to assign a set of resources, such as resource types or backup vaults.',
          ),
        ),
      ]),
    ),
    Tags: v.optional(
      v.intersect([
        TagsSchema,
        v.pipe(
          v.any(),
          v.description(
            'Optional tags to include. A tag is a key-value pair you can use to manage, filter, and search for your resources. Allowed characters include UTF-8 letters, numbers, spaces, and the following characters: + - = . _ : /. ',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'CreateLegalHoldInput' }),
)

export type CreateLegalHoldInput = v.InferOutput<typeof CreateLegalHoldInputSchema>

export const CreateReportPlanInputSchema = v.pipe(
  v.object({
    ReportPlanName: v.intersect([
      ReportPlanNameSchema,
      v.pipe(
        v.any(),
        v.description(
          'The unique name of the report plan. The name must be between 1 and 256 characters, starting with a letter, and consisting of letters (a-z, A-Z), numbers (0-9), and underscores (_).',
        ),
      ),
    ]),
    ReportPlanDescription: v.optional(
      v.intersect([
        ReportPlanDescriptionSchema,
        v.pipe(
          v.any(),
          v.description(
            'An optional description of the report plan with a maximum of 1,024 characters.',
          ),
        ),
      ]),
    ),
    ReportDeliveryChannel: v.intersect([
      ReportDeliveryChannelSchema,
      v.pipe(
        v.any(),
        v.description(
          'A structure that contains information about where and how to deliver your reports, specifically your Amazon S3 bucket name, S3 key prefix, and the formats of your reports.',
        ),
      ),
    ]),
    ReportSetting: v.intersect([
      ReportSettingSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>Identifies the report template for the report. Reports are built using a report template. The report templates are:</p> <p> <code>RESOURCE_COMPLIANCE_REPORT | CONTROL_COMPLIANCE_REPORT | BACKUP_JOB_REPORT | COPY_JOB_REPORT | RESTORE_JOB_REPORT</code> </p> <p>If the report template is <code>RESOURCE_COMPLIANCE_REPORT</code> or <code>CONTROL_COMPLIANCE_REPORT</code>, this API resource also describes the report coverage by Amazon Web Services Regions and frameworks.</p>',
        ),
      ),
    ]),
    ReportPlanTags: v.optional(
      v.intersect([
        StringMapSchema,
        v.pipe(
          v.any(),
          v.description(
            'Metadata that you can assign to help organize the report plans that you create. Each tag is a key-value pair.',
          ),
        ),
      ]),
    ),
    IdempotencyToken: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'A customer-chosen string that you can use to distinguish between otherwise identical calls to <code>CreateReportPlanInput</code>. Retrying a successful request with the same idempotency token results in a success message with no action taken.',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'CreateReportPlanInput' }),
)

export type CreateReportPlanInput = v.InferOutput<typeof CreateReportPlanInputSchema>

export const DeleteBackupPlanInputSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DeleteBackupPlanInput' }),
)

export type DeleteBackupPlanInput = v.InferOutput<typeof DeleteBackupPlanInputSchema>

export const DeleteBackupSelectionInputSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DeleteBackupSelectionInput' }),
)

export type DeleteBackupSelectionInput = v.InferOutput<typeof DeleteBackupSelectionInputSchema>

export const DeleteBackupVaultAccessPolicyInputSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DeleteBackupVaultAccessPolicyInput' }),
)

export type DeleteBackupVaultAccessPolicyInput = v.InferOutput<
  typeof DeleteBackupVaultAccessPolicyInputSchema
>

export const DeleteBackupVaultInputSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DeleteBackupVaultInput' }),
)

export type DeleteBackupVaultInput = v.InferOutput<typeof DeleteBackupVaultInputSchema>

export const DeleteBackupVaultLockConfigurationInputSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DeleteBackupVaultLockConfigurationInput' }),
)

export type DeleteBackupVaultLockConfigurationInput = v.InferOutput<
  typeof DeleteBackupVaultLockConfigurationInputSchema
>

export const DeleteBackupVaultNotificationsInputSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DeleteBackupVaultNotificationsInput' }),
)

export type DeleteBackupVaultNotificationsInput = v.InferOutput<
  typeof DeleteBackupVaultNotificationsInputSchema
>

export const DeleteFrameworkInputSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DeleteFrameworkInput' }),
)

export type DeleteFrameworkInput = v.InferOutput<typeof DeleteFrameworkInputSchema>

export const DeleteRecoveryPointInputSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DeleteRecoveryPointInput' }),
)

export type DeleteRecoveryPointInput = v.InferOutput<typeof DeleteRecoveryPointInputSchema>

export const DeleteReportPlanInputSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DeleteReportPlanInput' }),
)

export type DeleteReportPlanInput = v.InferOutput<typeof DeleteReportPlanInputSchema>

export const DescribeBackupJobInputSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DescribeBackupJobInput' }),
)

export type DescribeBackupJobInput = v.InferOutput<typeof DescribeBackupJobInputSchema>

export const DescribeBackupVaultInputSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DescribeBackupVaultInput' }),
)

export type DescribeBackupVaultInput = v.InferOutput<typeof DescribeBackupVaultInputSchema>

export const DescribeCopyJobInputSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DescribeCopyJobInput' }),
)

export type DescribeCopyJobInput = v.InferOutput<typeof DescribeCopyJobInputSchema>

export const DescribeFrameworkInputSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DescribeFrameworkInput' }),
)

export type DescribeFrameworkInput = v.InferOutput<typeof DescribeFrameworkInputSchema>

export const DescribeGlobalSettingsInputSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DescribeGlobalSettingsInput' }),
)

export type DescribeGlobalSettingsInput = v.InferOutput<typeof DescribeGlobalSettingsInputSchema>

export const DescribeProtectedResourceInputSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DescribeProtectedResourceInput' }),
)

export type DescribeProtectedResourceInput = v.InferOutput<
  typeof DescribeProtectedResourceInputSchema
>

export const DescribeRecoveryPointInputSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DescribeRecoveryPointInput' }),
)

export type DescribeRecoveryPointInput = v.InferOutput<typeof DescribeRecoveryPointInputSchema>

export const DescribeRegionSettingsInputSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DescribeRegionSettingsInput' }),
)

export type DescribeRegionSettingsInput = v.InferOutput<typeof DescribeRegionSettingsInputSchema>

export const DescribeReportJobInputSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DescribeReportJobInput' }),
)

export type DescribeReportJobInput = v.InferOutput<typeof DescribeReportJobInputSchema>

export const DescribeReportPlanInputSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DescribeReportPlanInput' }),
)

export type DescribeReportPlanInput = v.InferOutput<typeof DescribeReportPlanInputSchema>

export const DescribeRestoreJobInputSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DescribeRestoreJobInput' }),
)

export type DescribeRestoreJobInput = v.InferOutput<typeof DescribeRestoreJobInputSchema>

export const DisassociateRecoveryPointFromParentInputSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DisassociateRecoveryPointFromParentInput' }),
)

export type DisassociateRecoveryPointFromParentInput = v.InferOutput<
  typeof DisassociateRecoveryPointFromParentInputSchema
>

export const DisassociateRecoveryPointInputSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DisassociateRecoveryPointInput' }),
)

export type DisassociateRecoveryPointInput = v.InferOutput<
  typeof DisassociateRecoveryPointInputSchema
>

export const ExportBackupPlanTemplateInputSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'ExportBackupPlanTemplateInput' }),
)

export type ExportBackupPlanTemplateInput = v.InferOutput<
  typeof ExportBackupPlanTemplateInputSchema
>

export const GetBackupPlanFromJSONInputSchema = v.pipe(
  v.object({
    BackupPlanTemplateJson: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('A customer-supplied backup plan document in JSON format.')),
    ]),
  }),
  v.metadata({ ref: 'GetBackupPlanFromJSONInput' }),
)

export type GetBackupPlanFromJSONInput = v.InferOutput<typeof GetBackupPlanFromJSONInputSchema>

export const GetBackupPlanFromTemplateInputSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'GetBackupPlanFromTemplateInput' }),
)

export type GetBackupPlanFromTemplateInput = v.InferOutput<
  typeof GetBackupPlanFromTemplateInputSchema
>

export const GetBackupPlanInputSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'GetBackupPlanInput' }),
)

export type GetBackupPlanInput = v.InferOutput<typeof GetBackupPlanInputSchema>

export const GetBackupSelectionInputSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'GetBackupSelectionInput' }),
)

export type GetBackupSelectionInput = v.InferOutput<typeof GetBackupSelectionInputSchema>

export const GetBackupVaultAccessPolicyInputSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'GetBackupVaultAccessPolicyInput' }),
)

export type GetBackupVaultAccessPolicyInput = v.InferOutput<
  typeof GetBackupVaultAccessPolicyInputSchema
>

export const GetBackupVaultNotificationsInputSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'GetBackupVaultNotificationsInput' }),
)

export type GetBackupVaultNotificationsInput = v.InferOutput<
  typeof GetBackupVaultNotificationsInputSchema
>

export const GetLegalHoldInputSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'GetLegalHoldInput' }),
)

export type GetLegalHoldInput = v.InferOutput<typeof GetLegalHoldInputSchema>

export const GetRecoveryPointRestoreMetadataInputSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'GetRecoveryPointRestoreMetadataInput' }),
)

export type GetRecoveryPointRestoreMetadataInput = v.InferOutput<
  typeof GetRecoveryPointRestoreMetadataInputSchema
>

export const GlobalSettingsNameSchema = v.pipe(
  v.string(),
  v.metadata({ ref: 'GlobalSettingsName' }),
)

export type GlobalSettingsName = v.InferOutput<typeof GlobalSettingsNameSchema>

export const MaxResultsSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(1000)),
  v.metadata({ ref: 'MaxResults' }),
)

export type MaxResults = v.InferOutput<typeof MaxResultsSchema>

export const ListBackupJobsInputSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'ListBackupJobsInput' }),
)

export type ListBackupJobsInput = v.InferOutput<typeof ListBackupJobsInputSchema>

export const ListBackupPlanTemplatesInputSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'ListBackupPlanTemplatesInput' }),
)

export type ListBackupPlanTemplatesInput = v.InferOutput<typeof ListBackupPlanTemplatesInputSchema>

export const ListBackupPlanVersionsInputSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'ListBackupPlanVersionsInput' }),
)

export type ListBackupPlanVersionsInput = v.InferOutput<typeof ListBackupPlanVersionsInputSchema>

export const ListBackupPlansInputSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'ListBackupPlansInput' }),
)

export type ListBackupPlansInput = v.InferOutput<typeof ListBackupPlansInputSchema>

export const ListBackupSelectionsInputSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'ListBackupSelectionsInput' }),
)

export type ListBackupSelectionsInput = v.InferOutput<typeof ListBackupSelectionsInputSchema>

export const ListBackupVaultsInputSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'ListBackupVaultsInput' }),
)

export type ListBackupVaultsInput = v.InferOutput<typeof ListBackupVaultsInputSchema>

export const ListCopyJobsInputSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'ListCopyJobsInput' }),
)

export type ListCopyJobsInput = v.InferOutput<typeof ListCopyJobsInputSchema>

export const MaxFrameworkInputsSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(1000)),
  v.metadata({ ref: 'MaxFrameworkInputs' }),
)

export type MaxFrameworkInputs = v.InferOutput<typeof MaxFrameworkInputsSchema>

export const ListFrameworksInputSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'ListFrameworksInput' }),
)

export type ListFrameworksInput = v.InferOutput<typeof ListFrameworksInputSchema>

export const ListLegalHoldsInputSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'ListLegalHoldsInput' }),
)

export type ListLegalHoldsInput = v.InferOutput<typeof ListLegalHoldsInputSchema>

export const ListProtectedResourcesInputSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'ListProtectedResourcesInput' }),
)

export type ListProtectedResourcesInput = v.InferOutput<typeof ListProtectedResourcesInputSchema>

export const ListRecoveryPointsByBackupVaultInputSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'ListRecoveryPointsByBackupVaultInput' }),
)

export type ListRecoveryPointsByBackupVaultInput = v.InferOutput<
  typeof ListRecoveryPointsByBackupVaultInputSchema
>

export const ListRecoveryPointsByLegalHoldInputSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'ListRecoveryPointsByLegalHoldInput' }),
)

export type ListRecoveryPointsByLegalHoldInput = v.InferOutput<
  typeof ListRecoveryPointsByLegalHoldInputSchema
>

export const ListRecoveryPointsByResourceInputSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'ListRecoveryPointsByResourceInput' }),
)

export type ListRecoveryPointsByResourceInput = v.InferOutput<
  typeof ListRecoveryPointsByResourceInputSchema
>

export const ListReportJobsInputSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'ListReportJobsInput' }),
)

export type ListReportJobsInput = v.InferOutput<typeof ListReportJobsInputSchema>

export const ListReportPlansInputSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'ListReportPlansInput' }),
)

export type ListReportPlansInput = v.InferOutput<typeof ListReportPlansInputSchema>

export const ListRestoreJobsInputSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'ListRestoreJobsInput' }),
)

export type ListRestoreJobsInput = v.InferOutput<typeof ListRestoreJobsInputSchema>

export const ListTagsInputSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'ListTagsInput' }),
)

export type ListTagsInput = v.InferOutput<typeof ListTagsInputSchema>

export const MetadataKeySchema = v.pipe(v.string(), v.metadata({ ref: 'MetadataKey' }))

export type MetadataKey = v.InferOutput<typeof MetadataKeySchema>

export const PutBackupVaultAccessPolicyInputSchema = v.pipe(
  v.partial(
    v.object({
      Policy: v.intersect([
        IAMPolicySchema,
        v.pipe(v.any(), v.description('The backup vault access policy document in JSON format.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'PutBackupVaultAccessPolicyInput' }),
)

export type PutBackupVaultAccessPolicyInput = v.InferOutput<
  typeof PutBackupVaultAccessPolicyInputSchema
>

export const PutBackupVaultLockConfigurationInputSchema = v.pipe(
  v.partial(
    v.object({
      MinRetentionDays: v.intersect([
        LongSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The Backup Vault Lock configuration that specifies the minimum retention period that the vault retains its recovery points. This setting can be useful if, for example, your organization's policies require you to retain certain data for at least seven years (2555 days).</p> <p>If this parameter is not specified, Vault Lock will not enforce a minimum retention period.</p> <p>If this parameter is specified, any backup or copy job to the vault must have a lifecycle policy with a retention period equal to or longer than the minimum retention period. If the job's retention period is shorter than that minimum retention period, then the vault fails that backup or copy job, and you should either modify your lifecycle settings or use a different vault. The shortest minimum retention period you can specify is 1 day. Recovery points already saved in the vault prior to Vault Lock are not affected.</p>",
          ),
        ),
      ]),
      MaxRetentionDays: v.intersect([
        LongSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The Backup Vault Lock configuration that specifies the maximum retention period that the vault retains its recovery points. This setting can be useful if, for example, your organization's policies require you to destroy certain data after retaining it for four years (1460 days).</p> <p>If this parameter is not included, Vault Lock does not enforce a maximum retention period on the recovery points in the vault. If this parameter is included without a value, Vault Lock will not enforce a maximum retention period.</p> <p>If this parameter is specified, any backup or copy job to the vault must have a lifecycle policy with a retention period equal to or shorter than the maximum retention period. If the job's retention period is longer than that maximum retention period, then the vault fails the backup or copy job, and you should either modify your lifecycle settings or use a different vault. The longest maximum retention period you can specify is 36500 days (approximately 100 years). Recovery points already saved in the vault prior to Vault Lock are not affected.</p>",
          ),
        ),
      ]),
      ChangeableForDays: v.intersect([
        LongSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The Backup Vault Lock configuration that specifies the number of days before the lock date. For example, setting <code>ChangeableForDays</code> to 30 on Jan. 1, 2022 at 8pm UTC will set the lock date to Jan. 31, 2022 at 8pm UTC.</p> <p>Backup enforces a 72-hour cooling-off period before Vault Lock takes effect and becomes immutable. Therefore, you must set <code>ChangeableForDays</code> to 3 or greater.</p> <p>Before the lock date, you can delete Vault Lock from the vault using <code>DeleteBackupVaultLockConfiguration</code> or change the Vault Lock configuration using <code>PutBackupVaultLockConfiguration</code>. On and after the lock date, the Vault Lock becomes immutable and cannot be changed or deleted.</p> <p>If this parameter is not specified, you can delete Vault Lock from the vault using <code>DeleteBackupVaultLockConfiguration</code> or change the Vault Lock configuration using <code>PutBackupVaultLockConfiguration</code> at any time.</p>',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'PutBackupVaultLockConfigurationInput' }),
)

export type PutBackupVaultLockConfigurationInput = v.InferOutput<
  typeof PutBackupVaultLockConfigurationInputSchema
>

export const PutBackupVaultNotificationsInputSchema = v.pipe(
  v.object({
    SNSTopicArn: v.intersect([
      ARNSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon Resource Name (ARN) that specifies the topic for a backup vault’s events; for example, <code>arn:aws:sns:us-west-2:111122223333:MyVaultTopic</code>.',
        ),
      ),
    ]),
    BackupVaultEvents: v.intersect([
      BackupVaultEventsSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>An array of events that indicate the status of jobs to back up resources to the backup vault.</p> <p>For common use cases and code samples, see <a href="https://docs.aws.amazon.com/aws-backup/latest/devguide/sns-notifications.html">Using Amazon SNS to track Backup events</a>.</p> <p>The following events are supported:</p> <ul> <li> <p> <code>BACKUP_JOB_STARTED</code> | <code>BACKUP_JOB_COMPLETED</code> </p> </li> <li> <p> <code>COPY_JOB_STARTED</code> | <code>COPY_JOB_SUCCESSFUL</code> | <code>COPY_JOB_FAILED</code> </p> </li> <li> <p> <code>RESTORE_JOB_STARTED</code> | <code>RESTORE_JOB_COMPLETED</code> | <code>RECOVERY_POINT_MODIFIED</code> </p> </li> <li> <p> <code>S3_BACKUP_OBJECT_FAILED</code> | <code>S3_RESTORE_OBJECT_FAILED</code> </p> </li> </ul> <note> <p>The list below shows items that are deprecated events (for reference) and are no longer in use. They are no longer supported and will not return statuses or notifications. Refer to the list above for current supported events.</p> </note>',
        ),
      ),
    ]),
  }),
  v.metadata({ ref: 'PutBackupVaultNotificationsInput' }),
)

export type PutBackupVaultNotificationsInput = v.InferOutput<
  typeof PutBackupVaultNotificationsInputSchema
>

export const StartBackupJobInputSchema = v.pipe(
  v.object({
    BackupVaultName: v.intersect([
      BackupVaultNameSchema,
      v.pipe(
        v.any(),
        v.description(
          'The name of a logical container where backups are stored. Backup vaults are identified by names that are unique to the account used to create them and the Amazon Web Services Region where they are created. They consist of lowercase letters, numbers, and hyphens.',
        ),
      ),
    ]),
    ResourceArn: v.intersect([
      ARNSchema,
      v.pipe(
        v.any(),
        v.description(
          'An Amazon Resource Name (ARN) that uniquely identifies a resource. The format of the ARN depends on the resource type.',
        ),
      ),
    ]),
    IamRoleArn: v.intersect([
      IAMRoleArnSchema,
      v.pipe(
        v.any(),
        v.description(
          'Specifies the IAM role ARN used to create the target recovery point; for example, <code>arn:aws:iam::123456789012:role/S3Access</code>.',
        ),
      ),
    ]),
    IdempotencyToken: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'A customer-chosen string that you can use to distinguish between otherwise identical calls to <code>StartBackupJob</code>. Retrying a successful request with the same idempotency token results in a success message with no action taken.',
          ),
        ),
      ]),
    ),
    StartWindowMinutes: v.optional(
      v.intersect([
        WindowMinutesSchema,
        v.pipe(
          v.any(),
          v.description(
            "A value in minutes after a backup is scheduled before a job will be canceled if it doesn't start successfully. This value is optional, and the default is 8 hours. If this value is included, it must be at least 60 minutes to avoid errors.",
          ),
        ),
      ]),
    ),
    CompleteWindowMinutes: v.optional(
      v.intersect([
        WindowMinutesSchema,
        v.pipe(
          v.any(),
          v.description(
            'A value in minutes during which a successfully started backup must complete, or else Backup will cancel the job. This value is optional. This value begins counting down from when the backup was scheduled. It does not add additional time for <code>StartWindowMinutes</code>, or if the backup started later than scheduled.',
          ),
        ),
      ]),
    ),
    Lifecycle: v.optional(
      v.intersect([
        LifecycleSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The lifecycle defines when a protected resource is transitioned to cold storage and when it expires. Backup will transition and expire backups automatically according to the lifecycle that you define. </p> <p>Backups transitioned to cold storage must be stored in cold storage for a minimum of 90 days. Therefore, the “retention” setting must be 90 days greater than the “transition to cold after days” setting. The “transition to cold after days” setting cannot be changed after a backup has been transitioned to cold. </p> <p>Resource types that are able to be transitioned to cold storage are listed in the "Lifecycle to cold storage" section of the <a href="https://docs.aws.amazon.com/aws-backup/latest/devguide/whatisbackup.html#features-by-resource"> Feature availability by resource</a> table. Backup ignores this expression for other resource types.</p>',
          ),
        ),
      ]),
    ),
    RecoveryPointTags: v.optional(
      v.intersect([
        TagsSchema,
        v.pipe(
          v.any(),
          v.description(
            'To help organize your resources, you can assign your own metadata to the resources that you create. Each tag is a key-value pair.',
          ),
        ),
      ]),
    ),
    BackupOptions: v.optional(
      v.intersect([
        BackupOptionsSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Specifies the backup option for a selected resource. This option is only available for Windows Volume Shadow Copy Service (VSS) backup jobs.</p> <p>Valid values: Set to <code>"WindowsVSS":"enabled"</code> to enable the <code>WindowsVSS</code> backup option and create a Windows VSS backup. Set to <code>"WindowsVSS""disabled"</code> to create a regular backup. The <code>WindowsVSS</code> option is not enabled by default.</p>',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'StartBackupJobInput' }),
)

export type StartBackupJobInput = v.InferOutput<typeof StartBackupJobInputSchema>

export const StartCopyJobInputSchema = v.pipe(
  v.object({
    RecoveryPointArn: v.intersect([
      ARNSchema,
      v.pipe(
        v.any(),
        v.description(
          'An ARN that uniquely identifies a recovery point to use for the copy job; for example, arn:aws:backup:us-east-1:123456789012:recovery-point:1EB3B5E7-9EB0-435A-A80B-108B488B0D45. ',
        ),
      ),
    ]),
    SourceBackupVaultName: v.intersect([
      BackupVaultNameSchema,
      v.pipe(
        v.any(),
        v.description(
          'The name of a logical source container where backups are stored. Backup vaults are identified by names that are unique to the account used to create them and the Amazon Web Services Region where they are created. They consist of lowercase letters, numbers, and hyphens.',
        ),
      ),
    ]),
    DestinationBackupVaultArn: v.intersect([
      ARNSchema,
      v.pipe(
        v.any(),
        v.description(
          'An Amazon Resource Name (ARN) that uniquely identifies a destination backup vault to copy to; for example, <code>arn:aws:backup:us-east-1:123456789012:vault:aBackupVault</code>.',
        ),
      ),
    ]),
    IamRoleArn: v.intersect([
      IAMRoleArnSchema,
      v.pipe(
        v.any(),
        v.description(
          'Specifies the IAM role ARN used to copy the target recovery point; for example, <code>arn:aws:iam::123456789012:role/S3Access</code>.',
        ),
      ),
    ]),
    IdempotencyToken: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'A customer-chosen string that you can use to distinguish between otherwise identical calls to <code>StartCopyJob</code>. Retrying a successful request with the same idempotency token results in a success message with no action taken.',
          ),
        ),
      ]),
    ),
    Lifecycle: v.optional(LifecycleSchema),
  }),
  v.metadata({ ref: 'StartCopyJobInput' }),
)

export type StartCopyJobInput = v.InferOutput<typeof StartCopyJobInputSchema>

export const StartReportJobInputSchema = v.pipe(
  v.partial(
    v.object({
      IdempotencyToken: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'A customer-chosen string that you can use to distinguish between otherwise identical calls to <code>StartReportJobInput</code>. Retrying a successful request with the same idempotency token results in a success message with no action taken.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'StartReportJobInput' }),
)

export type StartReportJobInput = v.InferOutput<typeof StartReportJobInputSchema>

export const StartRestoreJobInputSchema = v.pipe(
  v.object({
    RecoveryPointArn: v.intersect([
      ARNSchema,
      v.pipe(
        v.any(),
        v.description(
          'An ARN that uniquely identifies a recovery point; for example, <code>arn:aws:backup:us-east-1:123456789012:recovery-point:1EB3B5E7-9EB0-435A-A80B-108B488B0D45</code>.',
        ),
      ),
    ]),
    Metadata: v.intersect([
      MetadataSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>A set of metadata key-value pairs. Contains information, such as a resource name, required to restore a recovery point.</p> <p> You can get configuration metadata about a resource at the time it was backed up by calling <code>GetRecoveryPointRestoreMetadata</code>. However, values in addition to those provided by <code>GetRecoveryPointRestoreMetadata</code> might be required to restore a resource. For example, you might need to provide a new resource name if the original already exists.</p> <p>You need to specify specific metadata to restore an Amazon Elastic File System (Amazon EFS) instance:</p> <ul> <li> <p> <code>file-system-id</code>: The ID of the Amazon EFS file system that is backed up by Backup. Returned in <code>GetRecoveryPointRestoreMetadata</code>.</p> </li> <li> <p> <code>Encrypted</code>: A Boolean value that, if true, specifies that the file system is encrypted. If <code>KmsKeyId</code> is specified, <code>Encrypted</code> must be set to <code>true</code>.</p> </li> <li> <p> <code>KmsKeyId</code>: Specifies the Amazon Web Services KMS key that is used to encrypt the restored file system. You can specify a key from another Amazon Web Services account provided that key it is properly shared with your account via Amazon Web Services KMS.</p> </li> <li> <p> <code>PerformanceMode</code>: Specifies the throughput mode of the file system.</p> </li> <li> <p> <code>CreationToken</code>: A user-supplied value that ensures the uniqueness (idempotency) of the request.</p> </li> <li> <p> <code>newFileSystem</code>: A Boolean value that, if true, specifies that the recovery point is restored to a new Amazon EFS file system.</p> </li> <li> <p> <code>ItemsToRestore</code>: An array of one to five strings where each string is a file path. Use <code>ItemsToRestore</code> to restore specific files or directories rather than the entire file system. This parameter is optional. For example, <code>"itemsToRestore":"[\\"/my.test\\"]"</code>.</p> </li> </ul>',
        ),
      ),
    ]),
    IamRoleArn: v.optional(
      v.intersect([
        IAMRoleArnSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Resource Name (ARN) of the IAM role that Backup uses to create the target resource; for example: <code>arn:aws:iam::123456789012:role/S3Access</code>.',
          ),
        ),
      ]),
    ),
    IdempotencyToken: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'A customer-chosen string that you can use to distinguish between otherwise identical calls to <code>StartRestoreJob</code>. Retrying a successful request with the same idempotency token results in a success message with no action taken.',
          ),
        ),
      ]),
    ),
    ResourceType: v.optional(
      v.intersect([
        ResourceTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Starts a job to restore a recovery point for one of the following resources:</p> <ul> <li> <p> <code>Aurora</code> for Amazon Aurora</p> </li> <li> <p> <code>DocumentDB</code> for Amazon DocumentDB (with MongoDB compatibility)</p> </li> <li> <p> <code>DynamoDB</code> for Amazon DynamoDB</p> </li> <li> <p> <code>EBS</code> for Amazon Elastic Block Store</p> </li> <li> <p> <code>EC2</code> for Amazon Elastic Compute Cloud</p> </li> <li> <p> <code>EFS</code> for Amazon Elastic File System</p> </li> <li> <p> <code>FSx</code> for Amazon FSx</p> </li> <li> <p> <code>Neptune</code> for Amazon Neptune</p> </li> <li> <p> <code>RDS</code> for Amazon Relational Database Service</p> </li> <li> <p> <code>Storage Gateway</code> for Storage Gateway</p> </li> <li> <p> <code>S3</code> for Amazon S3</p> </li> <li> <p> <code>VirtualMachine</code> for virtual machines</p> </li> </ul>',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'StartRestoreJobInput' }),
)

export type StartRestoreJobInput = v.InferOutput<typeof StartRestoreJobInputSchema>

export const StopBackupJobInputSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'StopBackupJobInput' }),
)

export type StopBackupJobInput = v.InferOutput<typeof StopBackupJobInputSchema>

export const TagKeySchema = v.pipe(v.string(), v.metadata({ ref: 'TagKey' }))

export type TagKey = v.InferOutput<typeof TagKeySchema>

export const TagKeyListSchema = v.pipe(v.array(StringSchema), v.metadata({ ref: 'TagKeyList' }))

export type TagKeyList = v.InferOutput<typeof TagKeyListSchema>

export const TagResourceInputSchema = v.pipe(
  v.object({
    Tags: v.intersect([
      TagsSchema,
      v.pipe(
        v.any(),
        v.description(
          'Key-value pairs that are used to help organize your resources. You can assign your own metadata to the resources you create. For clarity, this is the structure to assign tags: <code>[{"Key":"string","Value":"string"}]</code>.',
        ),
      ),
    ]),
  }),
  v.metadata({ ref: 'TagResourceInput' }),
)

export type TagResourceInput = v.InferOutput<typeof TagResourceInputSchema>

export const UntagResourceInputSchema = v.pipe(
  v.object({
    TagKeyList: v.intersect([
      TagKeyListSchema,
      v.pipe(
        v.any(),
        v.description('A list of keys to identify which key-value tags to remove from a resource.'),
      ),
    ]),
  }),
  v.metadata({ ref: 'UntagResourceInput' }),
)

export type UntagResourceInput = v.InferOutput<typeof UntagResourceInputSchema>

export const UpdateBackupPlanInputSchema = v.pipe(
  v.object({
    BackupPlan: v.intersect([
      BackupPlanInputSchema,
      v.pipe(
        v.any(),
        v.description(
          'Specifies the body of a backup plan. Includes a <code>BackupPlanName</code> and one or more sets of <code>Rules</code>.',
        ),
      ),
    ]),
  }),
  v.metadata({ ref: 'UpdateBackupPlanInput' }),
)

export type UpdateBackupPlanInput = v.InferOutput<typeof UpdateBackupPlanInputSchema>

export const UpdateFrameworkInputSchema = v.pipe(
  v.partial(
    v.object({
      FrameworkDescription: v.intersect([
        FrameworkDescriptionSchema,
        v.pipe(
          v.any(),
          v.description(
            'An optional description of the framework with a maximum 1,024 characters.',
          ),
        ),
      ]),
      FrameworkControls: v.intersect([
        FrameworkControlsSchema,
        v.pipe(
          v.any(),
          v.description(
            'A list of the controls that make up the framework. Each control in the list has a name, input parameters, and scope.',
          ),
        ),
      ]),
      IdempotencyToken: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'A customer-chosen string that you can use to distinguish between otherwise identical calls to <code>UpdateFrameworkInput</code>. Retrying a successful request with the same idempotency token results in a success message with no action taken.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'UpdateFrameworkInput' }),
)

export type UpdateFrameworkInput = v.InferOutput<typeof UpdateFrameworkInputSchema>

export const UpdateGlobalSettingsInputSchema = v.pipe(
  v.partial(
    v.object({
      GlobalSettings: v.intersect([
        GlobalSettingsSchema,
        v.pipe(
          v.any(),
          v.description(
            'A value for <code>isCrossAccountBackupEnabled</code> and a Region. Example: <code>update-global-settings --global-settings isCrossAccountBackupEnabled=false --region us-west-2</code>.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'UpdateGlobalSettingsInput' }),
)

export type UpdateGlobalSettingsInput = v.InferOutput<typeof UpdateGlobalSettingsInputSchema>

export const UpdateRecoveryPointLifecycleInputSchema = v.pipe(
  v.partial(
    v.object({
      Lifecycle: v.intersect([
        LifecycleSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The lifecycle defines when a protected resource is transitioned to cold storage and when it expires. Backup transitions and expires backups automatically according to the lifecycle that you define. </p> <p>Backups transitioned to cold storage must be stored in cold storage for a minimum of 90 days. Therefore, the “retention” setting must be 90 days greater than the “transition to cold after days” setting. The “transition to cold after days” setting cannot be changed after a backup has been transitioned to cold. </p>',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'UpdateRecoveryPointLifecycleInput' }),
)

export type UpdateRecoveryPointLifecycleInput = v.InferOutput<
  typeof UpdateRecoveryPointLifecycleInputSchema
>

export const UpdateRegionSettingsInputSchema = v.pipe(
  v.partial(
    v.object({
      ResourceTypeOptInPreference: v.intersect([
        ResourceTypeOptInPreferenceSchema,
        v.pipe(
          v.any(),
          v.description(
            'Updates the list of services along with the opt-in preferences for the Region.',
          ),
        ),
      ]),
      ResourceTypeManagementPreference: v.intersect([
        ResourceTypeManagementPreferenceSchema,
        v.pipe(
          v.any(),
          v.description(
            'Enables or disables full Backup management of backups for a resource type. To enable full Backup management for DynamoDB along with <a href="https://docs.aws.amazon.com/aws-backup/latest/devguide/advanced-ddb-backup.html"> Backup\'s advanced DynamoDB backup features</a>, follow the procedure to <a href="https://docs.aws.amazon.com/aws-backup/latest/devguide/advanced-ddb-backup.html#advanced-ddb-backup-enable-cli"> enable advanced DynamoDB backup programmatically</a>.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'UpdateRegionSettingsInput' }),
)

export type UpdateRegionSettingsInput = v.InferOutput<typeof UpdateRegionSettingsInputSchema>

export const UpdateReportPlanInputSchema = v.pipe(
  v.partial(
    v.object({
      ReportPlanDescription: v.intersect([
        ReportPlanDescriptionSchema,
        v.pipe(
          v.any(),
          v.description(
            'An optional description of the report plan with a maximum 1,024 characters.',
          ),
        ),
      ]),
      ReportDeliveryChannel: v.intersect([
        ReportDeliveryChannelSchema,
        v.pipe(
          v.any(),
          v.description(
            'A structure that contains information about where to deliver your reports, specifically your Amazon S3 bucket name, S3 key prefix, and the formats of your reports.',
          ),
        ),
      ]),
      ReportSetting: v.intersect([
        ReportSettingSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Identifies the report template for the report. Reports are built using a report template. The report templates are:</p> <p> <code>RESOURCE_COMPLIANCE_REPORT | CONTROL_COMPLIANCE_REPORT | BACKUP_JOB_REPORT | COPY_JOB_REPORT | RESTORE_JOB_REPORT</code> </p> <p>If the report template is <code>RESOURCE_COMPLIANCE_REPORT</code> or <code>CONTROL_COMPLIANCE_REPORT</code>, this API resource also describes the report coverage by Amazon Web Services Regions and frameworks.</p>',
          ),
        ),
      ]),
      IdempotencyToken: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'A customer-chosen string that you can use to distinguish between otherwise identical calls to <code>UpdateReportPlanInput</code>. Retrying a successful request with the same idempotency token results in a success message with no action taken.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'UpdateReportPlanInput' }),
)

export type UpdateReportPlanInput = v.InferOutput<typeof UpdateReportPlanInputSchema>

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
