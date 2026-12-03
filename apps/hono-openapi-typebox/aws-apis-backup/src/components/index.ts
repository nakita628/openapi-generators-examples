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

export const CancelLegalHoldOutputSchema = Type.Object({}, { ref: 'CancelLegalHoldOutput' })

export type CancelLegalHoldOutput = Static<typeof CancelLegalHoldOutputSchema>

export const InvalidParameterValueExceptionSchema = Type.Any({
  ref: 'InvalidParameterValueException',
})

export type InvalidParameterValueException = Static<typeof InvalidParameterValueExceptionSchema>

export const InvalidResourceStateExceptionSchema = Type.Any({
  ref: 'InvalidResourceStateException',
})

export type InvalidResourceStateException = Static<typeof InvalidResourceStateExceptionSchema>

export const MissingParameterValueExceptionSchema = Type.Any({
  ref: 'MissingParameterValueException',
})

export type MissingParameterValueException = Static<typeof MissingParameterValueExceptionSchema>

export const ServiceUnavailableExceptionSchema = Type.Any({ ref: 'ServiceUnavailableException' })

export type ServiceUnavailableException = Static<typeof ServiceUnavailableExceptionSchema>

export const ResourceNotFoundExceptionSchema = Type.Any({ ref: 'ResourceNotFoundException' })

export type ResourceNotFoundException = Static<typeof ResourceNotFoundExceptionSchema>

export const StringSchema = Type.String({ ref: 'string' })

export type String = Static<typeof StringSchema>

export const ARNSchema = Type.String({ ref: 'ARN' })

export type ARN = Static<typeof ARNSchema>

export const TimestampSchema = Type.String({ ref: 'timestamp', format: 'date-time' })

export type Timestamp = Static<typeof TimestampSchema>

export const ResourceTypeSchema = Type.String({
  ref: 'ResourceType',
  pattern: '^[a-zA-Z0-9\\-\\_\\.]{1,50}$',
})

export type ResourceType = Static<typeof ResourceTypeSchema>

export const BackupOptionValueSchema = Type.String({
  ref: 'BackupOptionValue',
  pattern: '^[a-zA-Z0-9\\-\\_\\.]{1,50}$',
})

export type BackupOptionValue = Static<typeof BackupOptionValueSchema>

export const BackupOptionsSchema = Type.Record(Type.String(), BackupOptionValueSchema, {
  ref: 'BackupOptions',
})

export type BackupOptions = Static<typeof BackupOptionsSchema>

export const AdvancedBackupSettingSchema = Type.Object(
  {
    ResourceType: Type.Optional(
      Type.Intersect([
        ResourceTypeSchema,
        Type.Any({
          description:
            '<p>Specifies an object containing resource type and backup options. The only supported resource type is Amazon EC2 instances with Windows Volume Shadow Copy Service (VSS). For a CloudFormation example, see the <a href="https://docs.aws.amazon.com/aws-backup/latest/devguide/integrate-cloudformation-with-aws-backup.html">sample CloudFormation template to enable Windows VSS</a> in the <i>Backup User Guide</i>.</p> <p>Valid values: <code>EC2</code>.</p>',
        }),
      ]),
    ),
    BackupOptions: Type.Optional(
      Type.Intersect([
        BackupOptionsSchema,
        Type.Any({
          description:
            '<p>Specifies the backup option for a selected resource. This option is only available for Windows VSS backup jobs.</p> <p>Valid values: </p> <p>Set to <code>"WindowsVSS":"enabled"</code> to enable the <code>WindowsVSS</code> backup option and create a Windows VSS backup. </p> <p>Set to <code>"WindowsVSS":"disabled"</code> to create a regular backup. The <code>WindowsVSS</code> option is not enabled by default.</p> <p>If you specify an invalid option, you get an <code>InvalidParameterValueException</code> exception.</p> <p>For more information about Windows VSS backups, see <a href="https://docs.aws.amazon.com/aws-backup/latest/devguide/windows-backups.html">Creating a VSS-Enabled Windows Backup</a>.</p>',
        }),
      ]),
    ),
  },
  { ref: 'AdvancedBackupSetting', description: 'A list of backup options for each resource type.' },
)

export type AdvancedBackupSetting = Static<typeof AdvancedBackupSettingSchema>

export const AdvancedBackupSettingsSchema = Type.Array(AdvancedBackupSettingSchema, {
  ref: 'AdvancedBackupSettings',
})

export type AdvancedBackupSettings = Static<typeof AdvancedBackupSettingsSchema>

export const CreateBackupPlanOutputSchema = Type.Object(
  {
    BackupPlanId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'Uniquely identifies a backup plan.' }),
      ]),
    ),
    BackupPlanArn: Type.Optional(
      Type.Intersect([
        ARNSchema,
        Type.Any({
          description:
            'An Amazon Resource Name (ARN) that uniquely identifies a backup plan; for example, <code>arn:aws:backup:us-east-1:123456789012:plan:8F81F553-3A74-4A3F-B93D-B3360DC80C50</code>.',
        }),
      ]),
    ),
    CreationDate: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description:
            'The date and time that a backup plan is created, in Unix format and Coordinated Universal Time (UTC). The value of <code>CreationDate</code> is accurate to milliseconds. For example, the value 1516925490.087 represents Friday, January 26, 2018 12:11:30.087 AM.',
        }),
      ]),
    ),
    VersionId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'Unique, randomly generated, Unicode, UTF-8 encoded strings that are at most 1,024 bytes long. They cannot be edited.',
        }),
      ]),
    ),
    AdvancedBackupSettings: Type.Optional(
      Type.Intersect([
        AdvancedBackupSettingsSchema,
        Type.Any({
          description:
            'A list of <code>BackupOptions</code> settings for a resource type. This option is only available for Windows Volume Shadow Copy Service (VSS) backup jobs.',
        }),
      ]),
    ),
  },
  { ref: 'CreateBackupPlanOutput' },
)

export type CreateBackupPlanOutput = Static<typeof CreateBackupPlanOutputSchema>

export const BackupPlanNameSchema = Type.String({ ref: 'BackupPlanName' })

export type BackupPlanName = Static<typeof BackupPlanNameSchema>

export const BackupRuleNameSchema = Type.String({
  ref: 'BackupRuleName',
  pattern: '^[a-zA-Z0-9\\-\\_\\.]{1,50}$',
})

export type BackupRuleName = Static<typeof BackupRuleNameSchema>

export const BackupVaultNameSchema = Type.String({
  ref: 'BackupVaultName',
  pattern: '^[a-zA-Z0-9\\-\\_]{2,50}$',
})

export type BackupVaultName = Static<typeof BackupVaultNameSchema>

export const CronExpressionSchema = Type.String({ ref: 'CronExpression' })

export type CronExpression = Static<typeof CronExpressionSchema>

export const WindowMinutesSchema = Type.Integer({ ref: 'WindowMinutes' })

export type WindowMinutes = Static<typeof WindowMinutesSchema>

export const LongSchema = Type.Integer({ ref: 'Long' })

export type Long = Static<typeof LongSchema>

export const LifecycleSchema = Type.Object(
  {
    MoveToColdStorageAfterDays: Type.Optional(
      Type.Intersect([
        LongSchema,
        Type.Any({
          description:
            'Specifies the number of days after creation that a recovery point is moved to cold storage.',
        }),
      ]),
    ),
    DeleteAfterDays: Type.Optional(
      Type.Intersect([
        LongSchema,
        Type.Any({
          description:
            'Specifies the number of days after creation that a recovery point is deleted. Must be greater than 90 days plus <code>MoveToColdStorageAfterDays</code>.',
        }),
      ]),
    ),
  },
  {
    ref: 'Lifecycle',
    description:
      '<p>Contains an array of <code>Transition</code> objects specifying how long in days before a recovery point transitions to cold storage or is deleted.</p> <p>Backups transitioned to cold storage must be stored in cold storage for a minimum of 90 days. Therefore, on the console, the “retention” setting must be 90 days greater than the “transition to cold after days” setting. The “transition to cold after days” setting cannot be changed after a backup has been transitioned to cold.</p> <p>Resource types that are able to be transitioned to cold storage are listed in the "Lifecycle to cold storage" section of the <a href="https://docs.aws.amazon.com/aws-backup/latest/devguide/whatisbackup.html#features-by-resource"> Feature availability by resource</a> table. Backup ignores this expression for other resource types.</p>',
  },
)

export type Lifecycle = Static<typeof LifecycleSchema>

export const TagValueSchema = Type.String({ ref: 'TagValue' })

export type TagValue = Static<typeof TagValueSchema>

export const TagsSchema = Type.Record(Type.String(), TagValueSchema, { ref: 'Tags' })

export type Tags = Static<typeof TagsSchema>

export const CopyActionSchema = Type.Object(
  {
    Lifecycle: Type.Optional(LifecycleSchema),
    DestinationBackupVaultArn: Type.Intersect([
      ARNSchema,
      Type.Any({
        description:
          'An Amazon Resource Name (ARN) that uniquely identifies the destination backup vault for the copied backup. For example, <code>arn:aws:backup:us-east-1:123456789012:vault:aBackupVault</code>.',
      }),
    ]),
  },
  { ref: 'CopyAction', description: 'The details of the copy operation.' },
)

export type CopyAction = Static<typeof CopyActionSchema>

export const CopyActionsSchema = Type.Array(CopyActionSchema, { ref: 'CopyActions' })

export type CopyActions = Static<typeof CopyActionsSchema>

export const Boolean2Schema = Type.Boolean({ ref: 'Boolean' })

export type Boolean2 = Static<typeof Boolean2Schema>

export const BackupRuleInputSchema = Type.Object(
  {
    RuleName: Type.Intersect([
      BackupRuleNameSchema,
      Type.Any({
        description:
          "A display name for a backup rule. Must contain 1 to 50 alphanumeric or '-_.' characters.",
      }),
    ]),
    TargetBackupVaultName: Type.Intersect([
      BackupVaultNameSchema,
      Type.Any({
        description:
          'The name of a logical container where backups are stored. Backup vaults are identified by names that are unique to the account used to create them and the Amazon Web Services Region where they are created. They consist of lowercase letters, numbers, and hyphens.',
      }),
    ]),
    ScheduleExpression: Type.Optional(
      Type.Intersect([
        CronExpressionSchema,
        Type.Any({
          description: 'A CRON expression in UTC specifying when Backup initiates a backup job.',
        }),
      ]),
    ),
    StartWindowMinutes: Type.Optional(
      Type.Intersect([
        WindowMinutesSchema,
        Type.Any({
          description:
            "A value in minutes after a backup is scheduled before a job will be canceled if it doesn't start successfully. This value is optional. If this value is included, it must be at least 60 minutes to avoid errors.",
        }),
      ]),
    ),
    CompletionWindowMinutes: Type.Optional(
      Type.Intersect([
        WindowMinutesSchema,
        Type.Any({
          description:
            'A value in minutes after a backup job is successfully started before it must be completed or it will be canceled by Backup. This value is optional.',
        }),
      ]),
    ),
    Lifecycle: Type.Optional(
      Type.Intersect([
        LifecycleSchema,
        Type.Any({
          description:
            '<p>The lifecycle defines when a protected resource is transitioned to cold storage and when it expires. Backup will transition and expire backups automatically according to the lifecycle that you define. </p> <p>Backups transitioned to cold storage must be stored in cold storage for a minimum of 90 days. Therefore, the “retention” setting must be 90 days greater than the “transition to cold after days” setting. The “transition to cold after days” setting cannot be changed after a backup has been transitioned to cold.</p> <p>Resource types that are able to be transitioned to cold storage are listed in the "Lifecycle to cold storage" section of the <a href="https://docs.aws.amazon.com/aws-backup/latest/devguide/whatisbackup.html#features-by-resource"> Feature availability by resource</a> table. Backup ignores this expression for other resource types.</p>',
        }),
      ]),
    ),
    RecoveryPointTags: Type.Optional(
      Type.Intersect([
        TagsSchema,
        Type.Any({
          description:
            'To help organize your resources, you can assign your own metadata to the resources that you create. Each tag is a key-value pair.',
        }),
      ]),
    ),
    CopyActions: Type.Optional(
      Type.Intersect([
        CopyActionsSchema,
        Type.Any({
          description:
            'An array of <code>CopyAction</code> objects, which contains the details of the copy operation.',
        }),
      ]),
    ),
    EnableContinuousBackup: Type.Optional(
      Type.Intersect([
        Boolean2Schema,
        Type.Any({
          description:
            'Specifies whether Backup creates continuous backups. True causes Backup to create continuous backups capable of point-in-time restore (PITR). False (or not specified) causes Backup to create snapshot backups.',
        }),
      ]),
    ),
  },
  {
    ref: 'BackupRuleInput',
    description: 'Specifies a scheduled task used to back up a selection of resources.',
  },
)

export type BackupRuleInput = Static<typeof BackupRuleInputSchema>

export const BackupRulesInputSchema = Type.Array(BackupRuleInputSchema, { ref: 'BackupRulesInput' })

export type BackupRulesInput = Static<typeof BackupRulesInputSchema>

export const LimitExceededExceptionSchema = Type.Any({ ref: 'LimitExceededException' })

export type LimitExceededException = Static<typeof LimitExceededExceptionSchema>

export const AlreadyExistsExceptionSchema = Type.Any({ ref: 'AlreadyExistsException' })

export type AlreadyExistsException = Static<typeof AlreadyExistsExceptionSchema>

export const CreateBackupSelectionOutputSchema = Type.Object(
  {
    SelectionId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'Uniquely identifies the body of a request to assign a set of resources to a backup plan.',
        }),
      ]),
    ),
    BackupPlanId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'Uniquely identifies a backup plan.' }),
      ]),
    ),
    CreationDate: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description:
            'The date and time a backup selection is created, in Unix format and Coordinated Universal Time (UTC). The value of <code>CreationDate</code> is accurate to milliseconds. For example, the value 1516925490.087 represents Friday, January 26, 2018 12:11:30.087 AM.',
        }),
      ]),
    ),
  },
  { ref: 'CreateBackupSelectionOutput' },
)

export type CreateBackupSelectionOutput = Static<typeof CreateBackupSelectionOutputSchema>

export const BackupSelectionNameSchema = Type.String({
  ref: 'BackupSelectionName',
  pattern: '^[a-zA-Z0-9\\-\\_\\.]{1,50}$',
})

export type BackupSelectionName = Static<typeof BackupSelectionNameSchema>

export const IAMRoleArnSchema = Type.String({ ref: 'IAMRoleArn' })

export type IAMRoleArn = Static<typeof IAMRoleArnSchema>

export const ResourceArnsSchema = Type.Array(ARNSchema, { ref: 'ResourceArns' })

export type ResourceArns = Static<typeof ResourceArnsSchema>

export const ConditionTypeSchema = Type.Literal('STRINGEQUALS', { ref: 'ConditionType' })

export type ConditionType = Static<typeof ConditionTypeSchema>

export const ConditionKeySchema = Type.String({ ref: 'ConditionKey' })

export type ConditionKey = Static<typeof ConditionKeySchema>

export const ConditionValueSchema = Type.String({ ref: 'ConditionValue' })

export type ConditionValue = Static<typeof ConditionValueSchema>

export const ConditionSchema = Type.Object(
  {
    ConditionType: Type.Intersect([
      ConditionTypeSchema,
      Type.Any({
        description:
          'An operation applied to a key-value pair used to assign resources to your backup plan. Condition only supports <code>StringEquals</code>. For more flexible assignment options, including <code>StringLike</code> and the ability to exclude resources from your backup plan, use <code>Conditions</code> (with an "s" on the end) for your <a href="https://docs.aws.amazon.com/aws-backup/latest/devguide/API_BackupSelection.html"> <code>BackupSelection</code> </a>.',
      }),
    ]),
    ConditionKey: Type.Intersect([
      ConditionKeySchema,
      Type.Any({
        description:
          'The key in a key-value pair. For example, in the tag <code>Department: Accounting</code>, <code>Department</code> is the key.',
      }),
    ]),
    ConditionValue: Type.Intersect([
      ConditionValueSchema,
      Type.Any({
        description:
          'The value in a key-value pair. For example, in the tag <code>Department: Accounting</code>, <code>Accounting</code> is the value.',
      }),
    ]),
  },
  {
    ref: 'Condition',
    description:
      'Contains an array of triplets made up of a condition type (such as <code>StringEquals</code>), a key, and a value. Used to filter resources using their tags and assign them to a backup plan. Case sensitive.',
  },
)

export type Condition = Static<typeof ConditionSchema>

export const ListOfTagsSchema = Type.Array(ConditionSchema, { ref: 'ListOfTags' })

export type ListOfTags = Static<typeof ListOfTagsSchema>

export const ConditionParameterSchema = Type.Object(
  {
    ConditionKey: Type.Optional(
      Type.Intersect([
        ConditionKeySchema,
        Type.Any({
          description:
            'The key in a key-value pair. For example, in the tag <code>Department: Accounting</code>, <code>Department</code> is the key.',
        }),
      ]),
    ),
    ConditionValue: Type.Optional(
      Type.Intersect([
        ConditionValueSchema,
        Type.Any({
          description:
            'The value in a key-value pair. For example, in the tag <code>Department: Accounting</code>, <code>Accounting</code> is the value.',
        }),
      ]),
    ),
  },
  {
    ref: 'ConditionParameter',
    description:
      'Includes information about tags you define to assign tagged resources to a backup plan.',
  },
)

export type ConditionParameter = Static<typeof ConditionParameterSchema>

export const ConditionParametersSchema = Type.Array(ConditionParameterSchema, {
  ref: 'ConditionParameters',
})

export type ConditionParameters = Static<typeof ConditionParametersSchema>

export const ConditionsSchema = Type.Object(
  {
    StringEquals: Type.Optional(
      Type.Intersect([
        ConditionParametersSchema,
        Type.Any({
          description:
            'Filters the values of your tagged resources for only those resources that you tagged with the same value. Also called "exact matching."',
        }),
      ]),
    ),
    StringNotEquals: Type.Optional(
      Type.Intersect([
        ConditionParametersSchema,
        Type.Any({
          description:
            'Filters the values of your tagged resources for only those resources that you tagged that do not have the same value. Also called "negated matching."',
        }),
      ]),
    ),
    StringLike: Type.Optional(
      Type.Intersect([
        ConditionParametersSchema,
        Type.Any({
          description:
            'Filters the values of your tagged resources for matching tag values with the use of a wildcard character (*) anywhere in the string. For example, "prod*" or "*rod*" matches the tag value "production".',
        }),
      ]),
    ),
    StringNotLike: Type.Optional(
      Type.Intersect([
        ConditionParametersSchema,
        Type.Any({
          description:
            'Filters the values of your tagged resources for non-matching tag values with the use of a wildcard character (*) anywhere in the string.',
        }),
      ]),
    ),
  },
  {
    ref: 'Conditions',
    description:
      'Contains information about which resources to include or exclude from a backup plan using their tags. Conditions are case sensitive.',
  },
)

export type Conditions = Static<typeof ConditionsSchema>

export const CreateBackupVaultOutputSchema = Type.Object(
  {
    BackupVaultName: Type.Optional(
      Type.Intersect([
        BackupVaultNameSchema,
        Type.Any({
          description:
            'The name of a logical container where backups are stored. Backup vaults are identified by names that are unique to the account used to create them and the Region where they are created. They consist of lowercase letters, numbers, and hyphens.',
        }),
      ]),
    ),
    BackupVaultArn: Type.Optional(
      Type.Intersect([
        ARNSchema,
        Type.Any({
          description:
            'An Amazon Resource Name (ARN) that uniquely identifies a backup vault; for example, <code>arn:aws:backup:us-east-1:123456789012:vault:aBackupVault</code>.',
        }),
      ]),
    ),
    CreationDate: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description:
            'The date and time a backup vault is created, in Unix format and Coordinated Universal Time (UTC). The value of <code>CreationDate</code> is accurate to milliseconds. For example, the value 1516925490.087 represents Friday, January 26, 2018 12:11:30.087 AM.',
        }),
      ]),
    ),
  },
  { ref: 'CreateBackupVaultOutput' },
)

export type CreateBackupVaultOutput = Static<typeof CreateBackupVaultOutputSchema>

export const FrameworkNameSchema = Type.String({
  ref: 'FrameworkName',
  pattern: '[a-zA-Z][_a-zA-Z0-9]*',
  minLength: 1,
  maxLength: 256,
})

export type FrameworkName = Static<typeof FrameworkNameSchema>

export const CreateFrameworkOutputSchema = Type.Object(
  {
    FrameworkName: Type.Optional(
      Type.Intersect([
        FrameworkNameSchema,
        Type.Any({
          description:
            'The unique name of the framework. The name must be between 1 and 256 characters, starting with a letter, and consisting of letters (a-z, A-Z), numbers (0-9), and underscores (_).',
        }),
      ]),
    ),
    FrameworkArn: Type.Optional(
      Type.Intersect([
        ARNSchema,
        Type.Any({
          description:
            'An Amazon Resource Name (ARN) that uniquely identifies a resource. The format of the ARN depends on the resource type.',
        }),
      ]),
    ),
  },
  { ref: 'CreateFrameworkOutput' },
)

export type CreateFrameworkOutput = Static<typeof CreateFrameworkOutputSchema>

export const ControlNameSchema = Type.String({ ref: 'ControlName' })

export type ControlName = Static<typeof ControlNameSchema>

export const ParameterNameSchema = Type.String({ ref: 'ParameterName' })

export type ParameterName = Static<typeof ParameterNameSchema>

export const ParameterValueSchema = Type.String({ ref: 'ParameterValue' })

export type ParameterValue = Static<typeof ParameterValueSchema>

export const ControlInputParameterSchema = Type.Object(
  {
    ParameterName: Type.Optional(
      Type.Intersect([
        ParameterNameSchema,
        Type.Any({
          description: 'The name of a parameter, for example, <code>BackupPlanFrequency</code>.',
        }),
      ]),
    ),
    ParameterValue: Type.Optional(
      Type.Intersect([
        ParameterValueSchema,
        Type.Any({ description: 'The value of parameter, for example, <code>hourly</code>.' }),
      ]),
    ),
  },
  {
    ref: 'ControlInputParameter',
    description:
      'A list of parameters for a control. A control can have zero, one, or more than one parameter. An example of a control with two parameters is: "backup plan frequency is at least <code>daily</code> and the retention period is at least <code>1 year</code>". The first parameter is <code>daily</code>. The second parameter is <code>1 year</code>.',
  },
)

export type ControlInputParameter = Static<typeof ControlInputParameterSchema>

export const ControlInputParametersSchema = Type.Array(ControlInputParameterSchema, {
  ref: 'ControlInputParameters',
})

export type ControlInputParameters = Static<typeof ControlInputParametersSchema>

export const ComplianceResourceIdListSchema = Type.Array(StringSchema, {
  ref: 'ComplianceResourceIdList',
  minItems: 1,
  maxItems: 100,
})

export type ComplianceResourceIdList = Static<typeof ComplianceResourceIdListSchema>

export const ResourceTypeListSchema = Type.Array(ARNSchema, { ref: 'ResourceTypeList' })

export type ResourceTypeList = Static<typeof ResourceTypeListSchema>

export const StringMapSchema = Type.Record(Type.String(), StringSchema, { ref: 'stringMap' })

export type StringMap = Static<typeof StringMapSchema>

export const ControlScopeSchema = Type.Object(
  {
    ComplianceResourceIds: Type.Optional(
      Type.Intersect([
        ComplianceResourceIdListSchema,
        Type.Any({
          description:
            'The ID of the only Amazon Web Services resource that you want your control scope to contain.',
        }),
      ]),
    ),
    ComplianceResourceTypes: Type.Optional(
      Type.Intersect([
        ResourceTypeListSchema,
        Type.Any({
          description:
            'Describes whether the control scope includes one or more types of resources, such as <code>EFS</code> or <code>RDS</code>.',
        }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([
        StringMapSchema,
        Type.Any({
          description:
            'The tag key-value pair applied to those Amazon Web Services resources that you want to trigger an evaluation for a rule. A maximum of one key-value pair can be provided. The tag value is optional, but it cannot be an empty string. The structure to assign a tag is: <code>[{"Key":"string","Value":"string"}]</code>.',
        }),
      ]),
    ),
  },
  {
    ref: 'ControlScope',
    description:
      '<p>A framework consists of one or more controls. Each control has its own control scope. The control scope can include one or more resource types, a combination of a tag key and value, or a combination of one resource type and one resource ID. If no scope is specified, evaluations for the rule are triggered when any resource in your recording group changes in configuration.</p> <note> <p>To set a control scope that includes all of a particular resource, leave the <code>ControlScope</code> empty or do not pass it when calling <code>CreateFramework</code>.</p> </note>',
  },
)

export type ControlScope = Static<typeof ControlScopeSchema>

export const FrameworkControlSchema = Type.Object(
  {
    ControlName: Type.Intersect([
      ControlNameSchema,
      Type.Any({
        description: 'The name of a control. This name is between 1 and 256 characters.',
      }),
    ]),
    ControlInputParameters: Type.Optional(
      Type.Intersect([
        ControlInputParametersSchema,
        Type.Any({
          description:
            'A list of <code>ParameterName</code> and <code>ParameterValue</code> pairs.',
        }),
      ]),
    ),
    ControlScope: Type.Optional(
      Type.Intersect([
        ControlScopeSchema,
        Type.Any({
          description:
            'The scope of a control. The control scope defines what the control will evaluate. Three examples of control scopes are: a specific backup plan, all backup plans with a specific tag, or all backup plans. For more information, see <a href="aws-backup/latest/devguide/API_ControlScope.html"> <code>ControlScope</code>.</a> ',
        }),
      ]),
    ),
  },
  {
    ref: 'FrameworkControl',
    description:
      'Contains detailed information about all of the controls of a framework. Each framework must contain at least one control.',
  },
)

export type FrameworkControl = Static<typeof FrameworkControlSchema>

export const LegalHoldStatusSchema = Type.Union(
  [
    Type.Literal('CREATING'),
    Type.Literal('ACTIVE'),
    Type.Literal('CANCELING'),
    Type.Literal('CANCELED'),
  ],
  { ref: 'LegalHoldStatus' },
)

export type LegalHoldStatus = Static<typeof LegalHoldStatusSchema>

export const VaultNamesSchema = Type.Array(StringSchema, { ref: 'VaultNames' })

export type VaultNames = Static<typeof VaultNamesSchema>

export const ResourceIdentifiersSchema = Type.Array(StringSchema, { ref: 'ResourceIdentifiers' })

export type ResourceIdentifiers = Static<typeof ResourceIdentifiersSchema>

export const DateRangeSchema = Type.Object(
  {
    FromDate: Type.Intersect([
      TimestampSchema,
      Type.Any({
        description:
          '<p>This value is the beginning date, inclusive.</p> <p>The date and time are in Unix format and Coordinated Universal Time (UTC), and it is accurate to milliseconds (milliseconds are optional).</p>',
      }),
    ]),
    ToDate: Type.Intersect([
      TimestampSchema,
      Type.Any({
        description:
          '<p>This value is the end date, inclusive.</p> <p>The date and time are in Unix format and Coordinated Universal Time (UTC), and it is accurate to milliseconds (milliseconds are optional).</p>',
      }),
    ]),
  },
  {
    ref: 'DateRange',
    description:
      '<p>This is a resource filter containing FromDate: DateTime and ToDate: DateTime. Both values are required. Future DateTime values are not permitted.</p> <p>The date and time are in Unix format and Coordinated Universal Time (UTC), and it is accurate to milliseconds ((milliseconds are optional). For example, the value 1516925490.087 represents Friday, January 26, 2018 12:11:30.087 AM.</p>',
  },
)

export type DateRange = Static<typeof DateRangeSchema>

export const RecoveryPointSelectionSchema = Type.Object(
  {
    VaultNames: Type.Optional(
      Type.Intersect([
        VaultNamesSchema,
        Type.Any({
          description:
            'These are the names of the vaults in which the selected recovery points are contained.',
        }),
      ]),
    ),
    ResourceIdentifiers: Type.Optional(
      Type.Intersect([
        ResourceIdentifiersSchema,
        Type.Any({
          description:
            'These are the resources included in the resource selection (including type of resources and vaults).',
        }),
      ]),
    ),
    DateRange: Type.Optional(DateRangeSchema),
  },
  {
    ref: 'RecoveryPointSelection',
    description:
      'This specifies criteria to assign a set of resources, such as resource types or backup vaults.',
  },
)

export type RecoveryPointSelection = Static<typeof RecoveryPointSelectionSchema>

export const CreateLegalHoldOutputSchema = Type.Object(
  {
    Title: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'This is the string title of the legal hold returned after creating the legal hold.',
        }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        LegalHoldStatusSchema,
        Type.Any({
          description:
            'This displays the status of the legal hold returned after creating the legal hold. Statuses can be <code>ACTIVE</code>, <code>PENDING</code>, <code>CANCELED</code>, <code>CANCELING</code>, or <code>FAILED</code>.',
        }),
      ]),
    ),
    Description: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'This is the returned string description of the legal hold.' }),
      ]),
    ),
    LegalHoldId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: 'Legal hold ID returned for the specified legal hold on a recovery point.',
        }),
      ]),
    ),
    LegalHoldArn: Type.Optional(
      Type.Intersect([
        ARNSchema,
        Type.Any({
          description: 'This is the ARN (Amazon Resource Number) of the created legal hold.',
        }),
      ]),
    ),
    CreationDate: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'Time in number format when legal hold was created.' }),
      ]),
    ),
    RecoveryPointSelection: Type.Optional(
      Type.Intersect([
        RecoveryPointSelectionSchema,
        Type.Any({
          description:
            'This specifies criteria to assign a set of resources, such as resource types or backup vaults.',
        }),
      ]),
    ),
  },
  { ref: 'CreateLegalHoldOutput' },
)

export type CreateLegalHoldOutput = Static<typeof CreateLegalHoldOutputSchema>

export const ReportPlanNameSchema = Type.String({
  ref: 'ReportPlanName',
  pattern: '[a-zA-Z][_a-zA-Z0-9]*',
  minLength: 1,
  maxLength: 256,
})

export type ReportPlanName = Static<typeof ReportPlanNameSchema>

export const CreateReportPlanOutputSchema = Type.Object(
  {
    ReportPlanName: Type.Optional(
      Type.Intersect([
        ReportPlanNameSchema,
        Type.Any({ description: 'The unique name of the report plan.' }),
      ]),
    ),
    ReportPlanArn: Type.Optional(
      Type.Intersect([
        ARNSchema,
        Type.Any({
          description:
            'An Amazon Resource Name (ARN) that uniquely identifies a resource. The format of the ARN depends on the resource type.',
        }),
      ]),
    ),
    CreationTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description:
            'The date and time a backup vault is created, in Unix format and Coordinated Universal Time (UTC). The value of <code>CreationTime</code> is accurate to milliseconds. For example, the value 1516925490.087 represents Friday, January 26, 2018 12:11:30.087 AM.',
        }),
      ]),
    ),
  },
  { ref: 'CreateReportPlanOutput' },
)

export type CreateReportPlanOutput = Static<typeof CreateReportPlanOutputSchema>

export const FormatListSchema = Type.Array(StringSchema, { ref: 'FormatList' })

export type FormatList = Static<typeof FormatListSchema>

export const StringListSchema = Type.Array(StringSchema, { ref: 'stringList' })

export type StringList = Static<typeof StringListSchema>

export const IntegerSchema = Type.Integer({ ref: 'integer' })

export type Integer = Static<typeof IntegerSchema>

export const DeleteBackupPlanOutputSchema = Type.Object(
  {
    BackupPlanId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'Uniquely identifies a backup plan.' }),
      ]),
    ),
    BackupPlanArn: Type.Optional(
      Type.Intersect([
        ARNSchema,
        Type.Any({
          description:
            'An Amazon Resource Name (ARN) that uniquely identifies a backup plan; for example, <code>arn:aws:backup:us-east-1:123456789012:plan:8F81F553-3A74-4A3F-B93D-B3360DC80C50</code>.',
        }),
      ]),
    ),
    DeletionDate: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description:
            'The date and time a backup plan is deleted, in Unix format and Coordinated Universal Time (UTC). The value of <code>DeletionDate</code> is accurate to milliseconds. For example, the value 1516925490.087 represents Friday, January 26, 2018 12:11:30.087 AM.',
        }),
      ]),
    ),
    VersionId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'Unique, randomly generated, Unicode, UTF-8 encoded strings that are at most 1,024 bytes long. Version IDs cannot be edited.',
        }),
      ]),
    ),
  },
  { ref: 'DeleteBackupPlanOutput' },
)

export type DeleteBackupPlanOutput = Static<typeof DeleteBackupPlanOutputSchema>

export const InvalidRequestExceptionSchema = Type.Any({ ref: 'InvalidRequestException' })

export type InvalidRequestException = Static<typeof InvalidRequestExceptionSchema>

export const ConflictExceptionSchema = Type.Any({ ref: 'ConflictException' })

export type ConflictException = Static<typeof ConflictExceptionSchema>

export const AccountIdSchema = Type.String({ ref: 'AccountId', pattern: '^[0-9]{12}$' })

export type AccountId = Static<typeof AccountIdSchema>

export const BackupJobStateSchema = Type.Union(
  [
    Type.Literal('CREATED'),
    Type.Literal('PENDING'),
    Type.Literal('RUNNING'),
    Type.Literal('ABORTING'),
    Type.Literal('ABORTED'),
    Type.Literal('COMPLETED'),
    Type.Literal('FAILED'),
    Type.Literal('EXPIRED'),
    Type.Literal('PARTIAL'),
  ],
  { ref: 'BackupJobState' },
)

export type BackupJobState = Static<typeof BackupJobStateSchema>

export const RecoveryPointCreatorSchema = Type.Object(
  {
    BackupPlanId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'Uniquely identifies a backup plan.' }),
      ]),
    ),
    BackupPlanArn: Type.Optional(
      Type.Intersect([
        ARNSchema,
        Type.Any({
          description:
            'An Amazon Resource Name (ARN) that uniquely identifies a backup plan; for example, <code>arn:aws:backup:us-east-1:123456789012:plan:8F81F553-3A74-4A3F-B93D-B3360DC80C50</code>.',
        }),
      ]),
    ),
    BackupPlanVersion: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'Version IDs are unique, randomly generated, Unicode, UTF-8 encoded strings that are at most 1,024 bytes long. They cannot be edited.',
        }),
      ]),
    ),
    BackupRuleId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'Uniquely identifies a rule used to schedule the backup of a selection of resources.',
        }),
      ]),
    ),
  },
  {
    ref: 'RecoveryPointCreator',
    description:
      'Contains information about the backup plan and rule that Backup used to initiate the recovery point backup.',
  },
)

export type RecoveryPointCreator = Static<typeof RecoveryPointCreatorSchema>

export const BooleanSchema = Type.Boolean({ ref: 'boolean' })

export type Boolean = Static<typeof BooleanSchema>

export const BackupJobChildJobsInStateSchema = Type.Record(Type.String(), LongSchema, {
  ref: 'BackupJobChildJobsInState',
})

export type BackupJobChildJobsInState = Static<typeof BackupJobChildJobsInStateSchema>

export const DescribeBackupJobOutputSchema = Type.Object(
  {
    AccountId: Type.Optional(
      Type.Intersect([
        AccountIdSchema,
        Type.Any({ description: 'Returns the account ID that owns the backup job.' }),
      ]),
    ),
    BackupJobId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'Uniquely identifies a request to Backup to back up a resource.' }),
      ]),
    ),
    BackupVaultName: Type.Optional(
      Type.Intersect([
        BackupVaultNameSchema,
        Type.Any({
          description:
            'The name of a logical container where backups are stored. Backup vaults are identified by names that are unique to the account used to create them and the Amazon Web Services Region where they are created. They consist of lowercase letters, numbers, and hyphens.',
        }),
      ]),
    ),
    BackupVaultArn: Type.Optional(
      Type.Intersect([
        ARNSchema,
        Type.Any({
          description:
            'An Amazon Resource Name (ARN) that uniquely identifies a backup vault; for example, <code>arn:aws:backup:us-east-1:123456789012:vault:aBackupVault</code>.',
        }),
      ]),
    ),
    RecoveryPointArn: Type.Optional(
      Type.Intersect([
        ARNSchema,
        Type.Any({
          description:
            'An ARN that uniquely identifies a recovery point; for example, <code>arn:aws:backup:us-east-1:123456789012:recovery-point:1EB3B5E7-9EB0-435A-A80B-108B488B0D45</code>.',
        }),
      ]),
    ),
    ResourceArn: Type.Optional(
      Type.Intersect([
        ARNSchema,
        Type.Any({
          description:
            'An ARN that uniquely identifies a saved resource. The format of the ARN depends on the resource type.',
        }),
      ]),
    ),
    CreationDate: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description:
            'The date and time that a backup job is created, in Unix format and Coordinated Universal Time (UTC). The value of <code>CreationDate</code> is accurate to milliseconds. For example, the value 1516925490.087 represents Friday, January 26, 2018 12:11:30.087 AM.',
        }),
      ]),
    ),
    CompletionDate: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description:
            'The date and time that a job to create a backup job is completed, in Unix format and Coordinated Universal Time (UTC). The value of <code>CompletionDate</code> is accurate to milliseconds. For example, the value 1516925490.087 represents Friday, January 26, 2018 12:11:30.087 AM.',
        }),
      ]),
    ),
    State: Type.Optional(
      Type.Intersect([
        BackupJobStateSchema,
        Type.Any({ description: 'The current state of a resource recovery point.' }),
      ]),
    ),
    StatusMessage: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: 'A detailed message explaining the status of the job to back up a resource.',
        }),
      ]),
    ),
    PercentDone: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'Contains an estimated percentage that is complete of a job at the time the job status was queried.',
        }),
      ]),
    ),
    BackupSizeInBytes: Type.Optional(
      Type.Intersect([LongSchema, Type.Any({ description: 'The size, in bytes, of a backup.' })]),
    ),
    IamRoleArn: Type.Optional(
      Type.Intersect([
        IAMRoleArnSchema,
        Type.Any({
          description:
            'Specifies the IAM role ARN used to create the target recovery point; for example, <code>arn:aws:iam::123456789012:role/S3Access</code>.',
        }),
      ]),
    ),
    CreatedBy: Type.Optional(
      Type.Intersect([
        RecoveryPointCreatorSchema,
        Type.Any({
          description:
            'Contains identifying information about the creation of a backup job, including the <code>BackupPlanArn</code>, <code>BackupPlanId</code>, <code>BackupPlanVersion</code>, and <code>BackupRuleId</code> of the backup plan that is used to create it.',
        }),
      ]),
    ),
    ResourceType: Type.Optional(
      Type.Intersect([
        ResourceTypeSchema,
        Type.Any({
          description:
            'The type of Amazon Web Services resource to be backed up; for example, an Amazon Elastic Block Store (Amazon EBS) volume or an Amazon Relational Database Service (Amazon RDS) database.',
        }),
      ]),
    ),
    BytesTransferred: Type.Optional(
      Type.Intersect([
        LongSchema,
        Type.Any({
          description:
            'The size in bytes transferred to a backup vault at the time that the job status was queried.',
        }),
      ]),
    ),
    ExpectedCompletionDate: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description:
            'The date and time that a job to back up resources is expected to be completed, in Unix format and Coordinated Universal Time (UTC). The value of <code>ExpectedCompletionDate</code> is accurate to milliseconds. For example, the value 1516925490.087 represents Friday, January 26, 2018 12:11:30.087 AM.',
        }),
      ]),
    ),
    StartBy: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description:
            'Specifies the time in Unix format and Coordinated Universal Time (UTC) when a backup job must be started before it is canceled. The value is calculated by adding the start window to the scheduled time. So if the scheduled time were 6:00 PM and the start window is 2 hours, the <code>StartBy</code> time would be 8:00 PM on the date specified. The value of <code>StartBy</code> is accurate to milliseconds. For example, the value 1516925490.087 represents Friday, January 26, 2018 12:11:30.087 AM.',
        }),
      ]),
    ),
    BackupOptions: Type.Optional(
      Type.Intersect([
        BackupOptionsSchema,
        Type.Any({
          description:
            'Represents the options specified as part of backup plan or on-demand backup job.',
        }),
      ]),
    ),
    BackupType: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'Represents the actual backup type selected for a backup job. For example, if a successful Windows Volume Shadow Copy Service (VSS) backup was taken, <code>BackupType</code> returns <code>"WindowsVSS"</code>. If <code>BackupType</code> is empty, then the backup type was a regular backup.',
        }),
      ]),
    ),
    ParentJobId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'This returns the parent (composite) resource backup job ID.' }),
      ]),
    ),
    IsParent: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'This returns the boolean value that a backup job is a parent (composite) job.',
        }),
      ]),
    ),
    NumberOfChildJobs: Type.Optional(
      Type.Intersect([
        LongSchema,
        Type.Any({ description: 'This returns the number of child (nested) backup jobs.' }),
      ]),
    ),
    ChildJobsInState: Type.Optional(
      Type.Intersect([
        BackupJobChildJobsInStateSchema,
        Type.Any({
          description: 'This returns the statistics of the included child (nested) backup jobs.',
        }),
      ]),
    ),
    ResourceName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'This is the non-unique name of the resource that belongs to the specified backup.',
        }),
      ]),
    ),
  },
  { ref: 'DescribeBackupJobOutput' },
)

export type DescribeBackupJobOutput = Static<typeof DescribeBackupJobOutputSchema>

export const DependencyFailureExceptionSchema = Type.Any({ ref: 'DependencyFailureException' })

export type DependencyFailureException = Static<typeof DependencyFailureExceptionSchema>

export const Long2Schema = Type.Integer({ ref: 'long' })

export type Long2 = Static<typeof Long2Schema>

export const DescribeBackupVaultOutputSchema = Type.Object(
  {
    BackupVaultName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The name of a logical container where backups are stored. Backup vaults are identified by names that are unique to the account used to create them and the Region where they are created. They consist of lowercase letters, numbers, and hyphens.',
        }),
      ]),
    ),
    BackupVaultArn: Type.Optional(
      Type.Intersect([
        ARNSchema,
        Type.Any({
          description:
            'An Amazon Resource Name (ARN) that uniquely identifies a backup vault; for example, <code>arn:aws:backup:us-east-1:123456789012:vault:aBackupVault</code>.',
        }),
      ]),
    ),
    EncryptionKeyArn: Type.Optional(
      Type.Intersect([
        ARNSchema,
        Type.Any({
          description:
            'The server-side encryption key that is used to protect your backups; for example, <code>arn:aws:kms:us-west-2:111122223333:key/1234abcd-12ab-34cd-56ef-1234567890ab</code>.',
        }),
      ]),
    ),
    CreationDate: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description:
            'The date and time that a backup vault is created, in Unix format and Coordinated Universal Time (UTC). The value of <code>CreationDate</code> is accurate to milliseconds. For example, the value 1516925490.087 represents Friday, January 26, 2018 12:11:30.087 AM.',
        }),
      ]),
    ),
    CreatorRequestId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'A unique string that identifies the request and allows failed requests to be retried without the risk of running the operation twice.',
        }),
      ]),
    ),
    NumberOfRecoveryPoints: Type.Optional(
      Type.Intersect([
        Long2Schema,
        Type.Any({
          description: 'The number of recovery points that are stored in a backup vault.',
        }),
      ]),
    ),
    Locked: Type.Optional(
      Type.Intersect([
        Boolean2Schema,
        Type.Any({
          description:
            'A Boolean that indicates whether Backup Vault Lock is currently protecting the backup vault. <code>True</code> means that Vault Lock causes delete or update operations on the recovery points stored in the vault to fail.',
        }),
      ]),
    ),
    MinRetentionDays: Type.Optional(
      Type.Intersect([
        LongSchema,
        Type.Any({
          description:
            "<p>The Backup Vault Lock setting that specifies the minimum retention period that the vault retains its recovery points. If this parameter is not specified, Vault Lock does not enforce a minimum retention period.</p> <p>If specified, any backup or copy job to the vault must have a lifecycle policy with a retention period equal to or longer than the minimum retention period. If the job's retention period is shorter than that minimum retention period, then the vault fails the backup or copy job, and you should either modify your lifecycle settings or use a different vault. Recovery points already stored in the vault prior to Vault Lock are not affected.</p>",
        }),
      ]),
    ),
    MaxRetentionDays: Type.Optional(
      Type.Intersect([
        LongSchema,
        Type.Any({
          description:
            "<p>The Backup Vault Lock setting that specifies the maximum retention period that the vault retains its recovery points. If this parameter is not specified, Vault Lock does not enforce a maximum retention period on the recovery points in the vault (allowing indefinite storage).</p> <p>If specified, any backup or copy job to the vault must have a lifecycle policy with a retention period equal to or shorter than the maximum retention period. If the job's retention period is longer than that maximum retention period, then the vault fails the backup or copy job, and you should either modify your lifecycle settings or use a different vault. Recovery points already stored in the vault prior to Vault Lock are not affected.</p>",
        }),
      ]),
    ),
    LockDate: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description:
            '<p>The date and time when Backup Vault Lock configuration cannot be changed or deleted.</p> <p>If you applied Vault Lock to your vault without specifying a lock date, you can change any of your Vault Lock settings, or delete Vault Lock from the vault entirely, at any time.</p> <p>This value is in Unix format, Coordinated Universal Time (UTC), and accurate to milliseconds. For example, the value 1516925490.087 represents Friday, January 26, 2018 12:11:30.087 AM.</p>',
        }),
      ]),
    ),
  },
  { ref: 'DescribeBackupVaultOutput' },
)

export type DescribeBackupVaultOutput = Static<typeof DescribeBackupVaultOutputSchema>

export const CopyJobStateSchema = Type.Union(
  [
    Type.Literal('CREATED'),
    Type.Literal('RUNNING'),
    Type.Literal('COMPLETED'),
    Type.Literal('FAILED'),
    Type.Literal('PARTIAL'),
  ],
  { ref: 'CopyJobState' },
)

export type CopyJobState = Static<typeof CopyJobStateSchema>

export const CopyJobChildJobsInStateSchema = Type.Record(Type.String(), LongSchema, {
  ref: 'CopyJobChildJobsInState',
})

export type CopyJobChildJobsInState = Static<typeof CopyJobChildJobsInStateSchema>

export const CopyJobSchema = Type.Object(
  {
    AccountId: Type.Optional(
      Type.Intersect([
        AccountIdSchema,
        Type.Any({ description: 'The account ID that owns the copy job.' }),
      ]),
    ),
    CopyJobId: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'Uniquely identifies a copy job.' })]),
    ),
    SourceBackupVaultArn: Type.Optional(
      Type.Intersect([
        ARNSchema,
        Type.Any({
          description:
            'An Amazon Resource Name (ARN) that uniquely identifies a source copy vault; for example, <code>arn:aws:backup:us-east-1:123456789012:vault:aBackupVault</code>. ',
        }),
      ]),
    ),
    SourceRecoveryPointArn: Type.Optional(
      Type.Intersect([
        ARNSchema,
        Type.Any({
          description:
            'An ARN that uniquely identifies a source recovery point; for example, <code>arn:aws:backup:us-east-1:123456789012:recovery-point:1EB3B5E7-9EB0-435A-A80B-108B488B0D45</code>.',
        }),
      ]),
    ),
    DestinationBackupVaultArn: Type.Optional(
      Type.Intersect([
        ARNSchema,
        Type.Any({
          description:
            'An Amazon Resource Name (ARN) that uniquely identifies a destination copy vault; for example, <code>arn:aws:backup:us-east-1:123456789012:vault:aBackupVault</code>.',
        }),
      ]),
    ),
    DestinationRecoveryPointArn: Type.Optional(
      Type.Intersect([
        ARNSchema,
        Type.Any({
          description:
            'An ARN that uniquely identifies a destination recovery point; for example, <code>arn:aws:backup:us-east-1:123456789012:recovery-point:1EB3B5E7-9EB0-435A-A80B-108B488B0D45</code>.',
        }),
      ]),
    ),
    ResourceArn: Type.Optional(
      Type.Intersect([
        ARNSchema,
        Type.Any({
          description:
            'The Amazon Web Services resource to be copied; for example, an Amazon Elastic Block Store (Amazon EBS) volume or an Amazon Relational Database Service (Amazon RDS) database.',
        }),
      ]),
    ),
    CreationDate: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description:
            'The date and time a copy job is created, in Unix format and Coordinated Universal Time (UTC). The value of <code>CreationDate</code> is accurate to milliseconds. For example, the value 1516925490.087 represents Friday, January 26, 2018 12:11:30.087 AM.',
        }),
      ]),
    ),
    CompletionDate: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description:
            'The date and time a copy job is completed, in Unix format and Coordinated Universal Time (UTC). The value of <code>CompletionDate</code> is accurate to milliseconds. For example, the value 1516925490.087 represents Friday, January 26, 2018 12:11:30.087 AM.',
        }),
      ]),
    ),
    State: Type.Optional(
      Type.Intersect([
        CopyJobStateSchema,
        Type.Any({ description: 'The current state of a copy job.' }),
      ]),
    ),
    StatusMessage: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: 'A detailed message explaining the status of the job to copy a resource.',
        }),
      ]),
    ),
    BackupSizeInBytes: Type.Optional(
      Type.Intersect([LongSchema, Type.Any({ description: 'The size, in bytes, of a copy job.' })]),
    ),
    IamRoleArn: Type.Optional(
      Type.Intersect([
        IAMRoleArnSchema,
        Type.Any({
          description:
            'Specifies the IAM role ARN used to copy the target recovery point; for example, <code>arn:aws:iam::123456789012:role/S3Access</code>.',
        }),
      ]),
    ),
    CreatedBy: Type.Optional(RecoveryPointCreatorSchema),
    ResourceType: Type.Optional(
      Type.Intersect([
        ResourceTypeSchema,
        Type.Any({
          description:
            'The type of Amazon Web Services resource to be copied; for example, an Amazon Elastic Block Store (Amazon EBS) volume or an Amazon Relational Database Service (Amazon RDS) database.',
        }),
      ]),
    ),
    ParentJobId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'This uniquely identifies a request to Backup to copy a resource. The return will be the parent (composite) job ID.',
        }),
      ]),
    ),
    IsParent: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description: 'This is a boolean value indicating this is a parent (composite) copy job.',
        }),
      ]),
    ),
    CompositeMemberIdentifier: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'This is the identifier of a resource within a composite group, such as nested (child) recovery point belonging to a composite (parent) stack. The ID is transferred from the <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/resources-section-structure.html#resources-section-structure-syntax"> logical ID</a> within a stack.',
        }),
      ]),
    ),
    NumberOfChildJobs: Type.Optional(
      Type.Intersect([
        LongSchema,
        Type.Any({ description: 'This is the number of child (nested) copy jobs.' }),
      ]),
    ),
    ChildJobsInState: Type.Optional(
      Type.Intersect([
        CopyJobChildJobsInStateSchema,
        Type.Any({
          description: 'This returns the statistics of the included child (nested) copy jobs.',
        }),
      ]),
    ),
    ResourceName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'This is the non-unique name of the resource that belongs to the specified backup.',
        }),
      ]),
    ),
  },
  { ref: 'CopyJob', description: 'Contains detailed information about a copy job.' },
)

export type CopyJob = Static<typeof CopyJobSchema>

export const DescribeCopyJobOutputSchema = Type.Object(
  {
    CopyJob: Type.Optional(
      Type.Intersect([
        CopyJobSchema,
        Type.Any({ description: 'Contains detailed information about a copy job.' }),
      ]),
    ),
  },
  { ref: 'DescribeCopyJobOutput' },
)

export type DescribeCopyJobOutput = Static<typeof DescribeCopyJobOutputSchema>

export const FrameworkDescriptionSchema = Type.String({
  ref: 'FrameworkDescription',
  pattern: '.*\\S.*',
  minLength: 0,
  maxLength: 1024,
})

export type FrameworkDescription = Static<typeof FrameworkDescriptionSchema>

export const FrameworkControlsSchema = Type.Array(FrameworkControlSchema, {
  ref: 'FrameworkControls',
})

export type FrameworkControls = Static<typeof FrameworkControlsSchema>

export const DescribeFrameworkOutputSchema = Type.Object(
  {
    FrameworkName: Type.Optional(
      Type.Intersect([
        FrameworkNameSchema,
        Type.Any({ description: 'The unique name of a framework.' }),
      ]),
    ),
    FrameworkArn: Type.Optional(
      Type.Intersect([
        ARNSchema,
        Type.Any({
          description:
            'An Amazon Resource Name (ARN) that uniquely identifies a resource. The format of the ARN depends on the resource type.',
        }),
      ]),
    ),
    FrameworkDescription: Type.Optional(
      Type.Intersect([
        FrameworkDescriptionSchema,
        Type.Any({ description: 'An optional description of the framework.' }),
      ]),
    ),
    FrameworkControls: Type.Optional(
      Type.Intersect([
        FrameworkControlsSchema,
        Type.Any({
          description:
            'A list of the controls that make up the framework. Each control in the list has a name, input parameters, and scope.',
        }),
      ]),
    ),
    CreationTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description:
            'The date and time that a framework is created, in ISO 8601 representation. The value of <code>CreationTime</code> is accurate to milliseconds. For example, 2020-07-10T15:00:00.000-08:00 represents the 10th of July 2020 at 3:00 PM 8 hours behind UTC.',
        }),
      ]),
    ),
    DeploymentStatus: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>The deployment status of a framework. The statuses are:</p> <p> <code>CREATE_IN_PROGRESS | UPDATE_IN_PROGRESS | DELETE_IN_PROGRESS | COMPLETED | FAILED</code> </p>',
        }),
      ]),
    ),
    FrameworkStatus: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>A framework consists of one or more controls. Each control governs a resource, such as backup plans, backup selections, backup vaults, or recovery points. You can also turn Config recording on or off for each resource. The statuses are:</p> <ul> <li> <p> <code>ACTIVE</code> when recording is turned on for all resources governed by the framework.</p> </li> <li> <p> <code>PARTIALLY_ACTIVE</code> when recording is turned off for at least one resource governed by the framework.</p> </li> <li> <p> <code>INACTIVE</code> when recording is turned off for all resources governed by the framework.</p> </li> <li> <p> <code>UNAVAILABLE</code> when Backup is unable to validate recording status at this time.</p> </li> </ul>',
        }),
      ]),
    ),
    IdempotencyToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'A customer-chosen string that you can use to distinguish between otherwise identical calls to <code>DescribeFrameworkOutput</code>. Retrying a successful request with the same idempotency token results in a success message with no action taken.',
        }),
      ]),
    ),
  },
  { ref: 'DescribeFrameworkOutput' },
)

export type DescribeFrameworkOutput = Static<typeof DescribeFrameworkOutputSchema>

export const GlobalSettingsValueSchema = Type.String({ ref: 'GlobalSettingsValue' })

export type GlobalSettingsValue = Static<typeof GlobalSettingsValueSchema>

export const GlobalSettingsSchema = Type.Record(Type.String(), GlobalSettingsValueSchema, {
  ref: 'GlobalSettings',
})

export type GlobalSettings = Static<typeof GlobalSettingsSchema>

export const DescribeGlobalSettingsOutputSchema = Type.Object(
  {
    GlobalSettings: Type.Optional(
      Type.Intersect([
        GlobalSettingsSchema,
        Type.Any({
          description: 'The status of the flag <code>isCrossAccountBackupEnabled</code>.',
        }),
      ]),
    ),
    LastUpdateTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description:
            'The date and time that the flag <code>isCrossAccountBackupEnabled</code> was last updated. This update is in Unix format and Coordinated Universal Time (UTC). The value of <code>LastUpdateTime</code> is accurate to milliseconds. For example, the value 1516925490.087 represents Friday, January 26, 2018 12:11:30.087 AM.',
        }),
      ]),
    ),
  },
  { ref: 'DescribeGlobalSettingsOutput' },
)

export type DescribeGlobalSettingsOutput = Static<typeof DescribeGlobalSettingsOutputSchema>

export const DescribeProtectedResourceOutputSchema = Type.Object(
  {
    ResourceArn: Type.Optional(
      Type.Intersect([
        ARNSchema,
        Type.Any({
          description:
            'An ARN that uniquely identifies a resource. The format of the ARN depends on the resource type.',
        }),
      ]),
    ),
    ResourceType: Type.Optional(
      Type.Intersect([
        ResourceTypeSchema,
        Type.Any({
          description:
            'The type of Amazon Web Services resource saved as a recovery point; for example, an Amazon EBS volume or an Amazon RDS database.',
        }),
      ]),
    ),
    LastBackupTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description:
            'The date and time that a resource was last backed up, in Unix format and Coordinated Universal Time (UTC). The value of <code>LastBackupTime</code> is accurate to milliseconds. For example, the value 1516925490.087 represents Friday, January 26, 2018 12:11:30.087 AM.',
        }),
      ]),
    ),
    ResourceName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'This is the non-unique name of the resource that belongs to the specified backup.',
        }),
      ]),
    ),
  },
  { ref: 'DescribeProtectedResourceOutput' },
)

export type DescribeProtectedResourceOutput = Static<typeof DescribeProtectedResourceOutputSchema>

export const RecoveryPointStatusSchema = Type.Union(
  [
    Type.Literal('COMPLETED'),
    Type.Literal('PARTIAL'),
    Type.Literal('DELETING'),
    Type.Literal('EXPIRED'),
  ],
  { ref: 'RecoveryPointStatus' },
)

export type RecoveryPointStatus = Static<typeof RecoveryPointStatusSchema>

export const CalculatedLifecycleSchema = Type.Object(
  {
    MoveToColdStorageAt: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description:
            'A timestamp that specifies when to transition a recovery point to cold storage.',
        }),
      ]),
    ),
    DeleteAt: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'A timestamp that specifies when to delete a recovery point.' }),
      ]),
    ),
  },
  {
    ref: 'CalculatedLifecycle',
    description:
      '<p>Contains <code>DeleteAt</code> and <code>MoveToColdStorageAt</code> timestamps, which are used to specify a lifecycle for a recovery point.</p> <p>The lifecycle defines when a protected resource is transitioned to cold storage and when it expires. Backup transitions and expires backups automatically according to the lifecycle that you define.</p> <p>Backups transitioned to cold storage must be stored in cold storage for a minimum of 90 days. Therefore, the “retention” setting must be 90 days greater than the “transition to cold after days” setting. The “transition to cold after days” setting cannot be changed after a backup has been transitioned to cold.</p> <p>Resource types that are able to be transitioned to cold storage are listed in the "Lifecycle to cold storage" section of the <a href="https://docs.aws.amazon.com/aws-backup/latest/devguide/whatisbackup.html#features-by-resource"> Feature availability by resource</a> table. Backup ignores this expression for other resource types.</p>',
  },
)

export type CalculatedLifecycle = Static<typeof CalculatedLifecycleSchema>

export const StorageClassSchema = Type.Union(
  [Type.Literal('WARM'), Type.Literal('COLD'), Type.Literal('DELETED')],
  { ref: 'StorageClass' },
)

export type StorageClass = Static<typeof StorageClassSchema>

export const DescribeRecoveryPointOutputSchema = Type.Object(
  {
    RecoveryPointArn: Type.Optional(
      Type.Intersect([
        ARNSchema,
        Type.Any({
          description:
            'An ARN that uniquely identifies a recovery point; for example, <code>arn:aws:backup:us-east-1:123456789012:recovery-point:1EB3B5E7-9EB0-435A-A80B-108B488B0D45</code>.',
        }),
      ]),
    ),
    BackupVaultName: Type.Optional(
      Type.Intersect([
        BackupVaultNameSchema,
        Type.Any({
          description:
            'The name of a logical container where backups are stored. Backup vaults are identified by names that are unique to the account used to create them and the Region where they are created. They consist of lowercase letters, numbers, and hyphens.',
        }),
      ]),
    ),
    BackupVaultArn: Type.Optional(
      Type.Intersect([
        ARNSchema,
        Type.Any({
          description:
            'An ARN that uniquely identifies a backup vault; for example, <code>arn:aws:backup:us-east-1:123456789012:vault:aBackupVault</code>.',
        }),
      ]),
    ),
    SourceBackupVaultArn: Type.Optional(
      Type.Intersect([
        ARNSchema,
        Type.Any({
          description:
            'An Amazon Resource Name (ARN) that uniquely identifies the source vault where the resource was originally backed up in; for example, <code>arn:aws:backup:us-east-1:123456789012:vault:BackupVault</code>. If the recovery is restored to the same Amazon Web Services account or Region, this value will be <code>null</code>.',
        }),
      ]),
    ),
    ResourceArn: Type.Optional(
      Type.Intersect([
        ARNSchema,
        Type.Any({
          description:
            'An ARN that uniquely identifies a saved resource. The format of the ARN depends on the resource type.',
        }),
      ]),
    ),
    ResourceType: Type.Optional(
      Type.Intersect([
        ResourceTypeSchema,
        Type.Any({
          description:
            'The type of Amazon Web Services resource to save as a recovery point; for example, an Amazon Elastic Block Store (Amazon EBS) volume or an Amazon Relational Database Service (Amazon RDS) database.',
        }),
      ]),
    ),
    CreatedBy: Type.Optional(
      Type.Intersect([
        RecoveryPointCreatorSchema,
        Type.Any({
          description:
            'Contains identifying information about the creation of a recovery point, including the <code>BackupPlanArn</code>, <code>BackupPlanId</code>, <code>BackupPlanVersion</code>, and <code>BackupRuleId</code> of the backup plan used to create it.',
        }),
      ]),
    ),
    IamRoleArn: Type.Optional(
      Type.Intersect([
        IAMRoleArnSchema,
        Type.Any({
          description:
            'Specifies the IAM role ARN used to create the target recovery point; for example, <code>arn:aws:iam::123456789012:role/S3Access</code>.',
        }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        RecoveryPointStatusSchema,
        Type.Any({
          description:
            '<p>A status code specifying the state of the recovery point.</p> <p> <code>PARTIAL</code> status indicates Backup could not create the recovery point before the backup window closed. To increase your backup plan window using the API, see <a href="https://docs.aws.amazon.com/aws-backup/latest/devguide/API_UpdateBackupPlan.html">UpdateBackupPlan</a>. You can also increase your backup plan window using the Console by choosing and editing your backup plan.</p> <p> <code>EXPIRED</code> status indicates that the recovery point has exceeded its retention period, but Backup lacks permission or is otherwise unable to delete it. To manually delete these recovery points, see <a href="https://docs.aws.amazon.com/aws-backup/latest/devguide/gs-cleanup-resources.html#cleanup-backups"> Step 3: Delete the recovery points</a> in the <i>Clean up resources</i> section of <i>Getting started</i>.</p> <p> <code>STOPPED</code> status occurs on a continuous backup where a user has taken some action that causes the continuous backup to be disabled. This can be caused by the removal of permissions, turning off versioning, turning off events being sent to EventBridge, or disabling the EventBridge rules that are put in place by Backup.</p> <p>To resolve <code>STOPPED</code> status, ensure that all requested permissions are in place and that versioning is enabled on the S3 bucket. Once these conditions are met, the next instance of a backup rule running will result in a new continuous recovery point being created. The recovery points with STOPPED status do not need to be deleted.</p>',
        }),
      ]),
    ),
    StatusMessage: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'A status message explaining the reason for the recovery point deletion failure.',
        }),
      ]),
    ),
    CreationDate: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description:
            'The date and time that a recovery point is created, in Unix format and Coordinated Universal Time (UTC). The value of <code>CreationDate</code> is accurate to milliseconds. For example, the value 1516925490.087 represents Friday, January 26, 2018 12:11:30.087 AM.',
        }),
      ]),
    ),
    CompletionDate: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description:
            'The date and time that a job to create a recovery point is completed, in Unix format and Coordinated Universal Time (UTC). The value of <code>CompletionDate</code> is accurate to milliseconds. For example, the value 1516925490.087 represents Friday, January 26, 2018 12:11:30.087 AM.',
        }),
      ]),
    ),
    BackupSizeInBytes: Type.Optional(
      Type.Intersect([LongSchema, Type.Any({ description: 'The size, in bytes, of a backup.' })]),
    ),
    CalculatedLifecycle: Type.Optional(
      Type.Intersect([
        CalculatedLifecycleSchema,
        Type.Any({
          description:
            'A <code>CalculatedLifecycle</code> object containing <code>DeleteAt</code> and <code>MoveToColdStorageAt</code> timestamps.',
        }),
      ]),
    ),
    Lifecycle: Type.Optional(
      Type.Intersect([
        LifecycleSchema,
        Type.Any({
          description:
            '<p>The lifecycle defines when a protected resource is transitioned to cold storage and when it expires. Backup transitions and expires backups automatically according to the lifecycle that you define.</p> <p>Backups that are transitioned to cold storage must be stored in cold storage for a minimum of 90 days. Therefore, the “retention” setting must be 90 days greater than the “transition to cold after days” setting. The “transition to cold after days” setting cannot be changed after a backup has been transitioned to cold. </p> <p>Resource types that are able to be transitioned to cold storage are listed in the "Lifecycle to cold storage" section of the <a href="https://docs.aws.amazon.com/aws-backup/latest/devguide/whatisbackup.html#features-by-resource"> Feature availability by resource</a> table. Backup ignores this expression for other resource types.</p>',
        }),
      ]),
    ),
    EncryptionKeyArn: Type.Optional(
      Type.Intersect([
        ARNSchema,
        Type.Any({
          description:
            'The server-side encryption key used to protect your backups; for example, <code>arn:aws:kms:us-west-2:111122223333:key/1234abcd-12ab-34cd-56ef-1234567890ab</code>.',
        }),
      ]),
    ),
    IsEncrypted: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'A Boolean value that is returned as <code>TRUE</code> if the specified recovery point is encrypted, or <code>FALSE</code> if the recovery point is not encrypted.',
        }),
      ]),
    ),
    StorageClass: Type.Optional(
      Type.Intersect([
        StorageClassSchema,
        Type.Any({
          description:
            'Specifies the storage class of the recovery point. Valid values are <code>WARM</code> or <code>COLD</code>.',
        }),
      ]),
    ),
    LastRestoreTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description:
            'The date and time that a recovery point was last restored, in Unix format and Coordinated Universal Time (UTC). The value of <code>LastRestoreTime</code> is accurate to milliseconds. For example, the value 1516925490.087 represents Friday, January 26, 2018 12:11:30.087 AM.',
        }),
      ]),
    ),
    ParentRecoveryPointArn: Type.Optional(
      Type.Intersect([
        ARNSchema,
        Type.Any({
          description:
            'This is an ARN that uniquely identifies a parent (composite) recovery point; for example, <code>arn:aws:backup:us-east-1:123456789012:recovery-point:1EB3B5E7-9EB0-435A-A80B-108B488B0D45</code>.',
        }),
      ]),
    ),
    CompositeMemberIdentifier: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'This is the identifier of a resource within a composite group, such as nested (child) recovery point belonging to a composite (parent) stack. The ID is transferred from the <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/resources-section-structure.html#resources-section-structure-syntax"> logical ID</a> within a stack.',
        }),
      ]),
    ),
    IsParent: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'This returns the boolean value that a recovery point is a parent (composite) job.',
        }),
      ]),
    ),
    ResourceName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'This is the non-unique name of the resource that belongs to the specified backup.',
        }),
      ]),
    ),
  },
  { ref: 'DescribeRecoveryPointOutput' },
)

export type DescribeRecoveryPointOutput = Static<typeof DescribeRecoveryPointOutputSchema>

export const IsEnabledSchema = Type.Boolean({ ref: 'IsEnabled' })

export type IsEnabled = Static<typeof IsEnabledSchema>

export const ResourceTypeOptInPreferenceSchema = Type.Record(Type.String(), IsEnabledSchema, {
  ref: 'ResourceTypeOptInPreference',
})

export type ResourceTypeOptInPreference = Static<typeof ResourceTypeOptInPreferenceSchema>

export const ResourceTypeManagementPreferenceSchema = Type.Record(Type.String(), IsEnabledSchema, {
  ref: 'ResourceTypeManagementPreference',
})

export type ResourceTypeManagementPreference = Static<typeof ResourceTypeManagementPreferenceSchema>

export const DescribeRegionSettingsOutputSchema = Type.Object(
  {
    ResourceTypeOptInPreference: Type.Optional(
      Type.Intersect([
        ResourceTypeOptInPreferenceSchema,
        Type.Any({
          description:
            'Returns a list of all services along with the opt-in preferences in the Region.',
        }),
      ]),
    ),
    ResourceTypeManagementPreference: Type.Optional(
      Type.Intersect([
        ResourceTypeManagementPreferenceSchema,
        Type.Any({
          description:
            '<p>Returns whether Backup fully manages the backups for a resource type.</p> <p>For the benefits of full Backup management, see <a href="https://docs.aws.amazon.com/aws-backup/latest/devguide/whatisbackup.html#full-management"> Full Backup management</a>.</p> <p>For a list of resource types and whether each supports full Backup management, see the <a href="https://docs.aws.amazon.com/aws-backup/latest/devguide/whatisbackup.html#features-by-resource"> Feature availability by resource</a> table.</p> <p>If <code>"DynamoDB":false</code>, you can enable full Backup management for DynamoDB backup by enabling <a href="https://docs.aws.amazon.com/aws-backup/latest/devguide/advanced-ddb-backup.html#advanced-ddb-backup-enable-cli"> Backup\'s advanced DynamoDB backup features</a>.</p>',
        }),
      ]),
    ),
  },
  { ref: 'DescribeRegionSettingsOutput' },
)

export type DescribeRegionSettingsOutput = Static<typeof DescribeRegionSettingsOutputSchema>

export const ReportJobIdSchema = Type.String({ ref: 'ReportJobId' })

export type ReportJobId = Static<typeof ReportJobIdSchema>

export const ReportDestinationSchema = Type.Object(
  {
    S3BucketName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: 'The unique name of the Amazon S3 bucket that receives your reports.',
        }),
      ]),
    ),
    S3Keys: Type.Optional(
      Type.Intersect([
        StringListSchema,
        Type.Any({
          description: 'The object key that uniquely identifies your reports in your S3 bucket.',
        }),
      ]),
    ),
  },
  {
    ref: 'ReportDestination',
    description: 'Contains information from your report job about your report destination.',
  },
)

export type ReportDestination = Static<typeof ReportDestinationSchema>

export const ReportJobSchema = Type.Object(
  {
    ReportJobId: Type.Optional(
      Type.Intersect([
        ReportJobIdSchema,
        Type.Any({
          description:
            'The identifier for a report job. A unique, randomly generated, Unicode, UTF-8 encoded string that is at most 1,024 bytes long. Report job IDs cannot be edited.',
        }),
      ]),
    ),
    ReportPlanArn: Type.Optional(
      Type.Intersect([
        ARNSchema,
        Type.Any({
          description:
            'An Amazon Resource Name (ARN) that uniquely identifies a resource. The format of the ARN depends on the resource type.',
        }),
      ]),
    ),
    ReportTemplate: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>Identifies the report template for the report. Reports are built using a report template. The report templates are: </p> <p> <code>RESOURCE_COMPLIANCE_REPORT | CONTROL_COMPLIANCE_REPORT | BACKUP_JOB_REPORT | COPY_JOB_REPORT | RESTORE_JOB_REPORT</code> </p>',
        }),
      ]),
    ),
    CreationTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description:
            'The date and time that a report job is created, in Unix format and Coordinated Universal Time (UTC). The value of <code>CreationTime</code> is accurate to milliseconds. For example, the value 1516925490.087 represents Friday, January 26, 2018 12:11:30.087 AM.',
        }),
      ]),
    ),
    CompletionTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description:
            'The date and time that a report job is completed, in Unix format and Coordinated Universal Time (UTC). The value of <code>CompletionTime</code> is accurate to milliseconds. For example, the value 1516925490.087 represents Friday, January 26, 2018 12:11:30.087 AM.',
        }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>The status of a report job. The statuses are:</p> <p> <code>CREATED | RUNNING | COMPLETED | FAILED</code> </p> <p> <code>COMPLETED</code> means that the report is available for your review at your designated destination. If the status is <code>FAILED</code>, review the <code>StatusMessage</code> for the reason.</p>',
        }),
      ]),
    ),
    StatusMessage: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'A message explaining the status of the report job.' }),
      ]),
    ),
    ReportDestination: Type.Optional(
      Type.Intersect([
        ReportDestinationSchema,
        Type.Any({
          description:
            'The S3 bucket name and S3 keys for the destination where the report job publishes the report.',
        }),
      ]),
    ),
  },
  {
    ref: 'ReportJob',
    description:
      'Contains detailed information about a report job. A report job compiles a report based on a report plan and publishes it to Amazon S3.',
  },
)

export type ReportJob = Static<typeof ReportJobSchema>

export const DescribeReportJobOutputSchema = Type.Object(
  {
    ReportJob: Type.Optional(
      Type.Intersect([
        ReportJobSchema,
        Type.Any({
          description:
            'A list of information about a report job, including its completion and creation times, report destination, unique report job ID, Amazon Resource Name (ARN), report template, status, and status message.',
        }),
      ]),
    ),
  },
  { ref: 'DescribeReportJobOutput' },
)

export type DescribeReportJobOutput = Static<typeof DescribeReportJobOutputSchema>

export const ReportPlanDescriptionSchema = Type.String({
  ref: 'ReportPlanDescription',
  pattern: '.*\\S.*',
  minLength: 0,
  maxLength: 1024,
})

export type ReportPlanDescription = Static<typeof ReportPlanDescriptionSchema>

export const ReportSettingSchema = Type.Object(
  {
    ReportTemplate: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          '<p>Identifies the report template for the report. Reports are built using a report template. The report templates are:</p> <p> <code>RESOURCE_COMPLIANCE_REPORT | CONTROL_COMPLIANCE_REPORT | BACKUP_JOB_REPORT | COPY_JOB_REPORT | RESTORE_JOB_REPORT</code> </p>',
      }),
    ]),
    FrameworkArns: Type.Optional(
      Type.Intersect([
        StringListSchema,
        Type.Any({
          description: 'The Amazon Resource Names (ARNs) of the frameworks a report covers.',
        }),
      ]),
    ),
    NumberOfFrameworks: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({ description: 'The number of frameworks a report covers.' }),
      ]),
    ),
    Accounts: Type.Optional(
      Type.Intersect([
        StringListSchema,
        Type.Any({ description: 'These are the accounts to be included in the report.' }),
      ]),
    ),
    OrganizationUnits: Type.Optional(
      Type.Intersect([
        StringListSchema,
        Type.Any({
          description: 'These are the Organizational Units to be included in the report.',
        }),
      ]),
    ),
    Regions: Type.Optional(
      Type.Intersect([
        StringListSchema,
        Type.Any({ description: 'These are the Regions to be included in the report.' }),
      ]),
    ),
  },
  { ref: 'ReportSetting', description: 'Contains detailed information about a report setting.' },
)

export type ReportSetting = Static<typeof ReportSettingSchema>

export const ReportDeliveryChannelSchema = Type.Object(
  {
    S3BucketName: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The unique name of the S3 bucket that receives your reports.' }),
    ]),
    S3KeyPrefix: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The prefix for where Backup Audit Manager delivers your reports to Amazon S3. The prefix is this part of the following path: s3://your-bucket-name/<code>prefix</code>/Backup/us-west-2/year/month/day/report-name. If not specified, there is no prefix.',
        }),
      ]),
    ),
    Formats: Type.Optional(
      Type.Intersect([
        FormatListSchema,
        Type.Any({
          description:
            'A list of the format of your reports: <code>CSV</code>, <code>JSON</code>, or both. If not specified, the default format is <code>CSV</code>.',
        }),
      ]),
    ),
  },
  {
    ref: 'ReportDeliveryChannel',
    description:
      'Contains information from your report plan about where to deliver your reports, specifically your Amazon S3 bucket name, S3 key prefix, and the formats of your reports.',
  },
)

export type ReportDeliveryChannel = Static<typeof ReportDeliveryChannelSchema>

export const ReportPlanSchema = Type.Object(
  {
    ReportPlanArn: Type.Optional(
      Type.Intersect([
        ARNSchema,
        Type.Any({
          description:
            'An Amazon Resource Name (ARN) that uniquely identifies a resource. The format of the ARN depends on the resource type.',
        }),
      ]),
    ),
    ReportPlanName: Type.Optional(
      Type.Intersect([
        ReportPlanNameSchema,
        Type.Any({
          description:
            'The unique name of the report plan. This name is between 1 and 256 characters starting with a letter, and consisting of letters (a-z, A-Z), numbers (0-9), and underscores (_).',
        }),
      ]),
    ),
    ReportPlanDescription: Type.Optional(
      Type.Intersect([
        ReportPlanDescriptionSchema,
        Type.Any({
          description:
            'An optional description of the report plan with a maximum 1,024 characters.',
        }),
      ]),
    ),
    ReportSetting: Type.Optional(
      Type.Intersect([
        ReportSettingSchema,
        Type.Any({
          description:
            '<p>Identifies the report template for the report. Reports are built using a report template. The report templates are:</p> <p> <code>RESOURCE_COMPLIANCE_REPORT | CONTROL_COMPLIANCE_REPORT | BACKUP_JOB_REPORT | COPY_JOB_REPORT | RESTORE_JOB_REPORT</code> </p> <p>If the report template is <code>RESOURCE_COMPLIANCE_REPORT</code> or <code>CONTROL_COMPLIANCE_REPORT</code>, this API resource also describes the report coverage by Amazon Web Services Regions and frameworks.</p>',
        }),
      ]),
    ),
    ReportDeliveryChannel: Type.Optional(
      Type.Intersect([
        ReportDeliveryChannelSchema,
        Type.Any({
          description:
            'Contains information about where and how to deliver your reports, specifically your Amazon S3 bucket name, S3 key prefix, and the formats of your reports.',
        }),
      ]),
    ),
    DeploymentStatus: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>The deployment status of a report plan. The statuses are:</p> <p> <code>CREATE_IN_PROGRESS | UPDATE_IN_PROGRESS | DELETE_IN_PROGRESS | COMPLETED</code> </p>',
        }),
      ]),
    ),
    CreationTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description:
            'The date and time that a report plan is created, in Unix format and Coordinated Universal Time (UTC). The value of <code>CreationTime</code> is accurate to milliseconds. For example, the value 1516925490.087 represents Friday, January 26, 2018 12:11:30.087 AM.',
        }),
      ]),
    ),
    LastAttemptedExecutionTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description:
            'The date and time that a report job associated with this report plan last attempted to run, in Unix format and Coordinated Universal Time (UTC). The value of <code>LastAttemptedExecutionTime</code> is accurate to milliseconds. For example, the value 1516925490.087 represents Friday, January 26, 2018 12:11:30.087 AM.',
        }),
      ]),
    ),
    LastSuccessfulExecutionTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description:
            'The date and time that a report job associated with this report plan last successfully ran, in Unix format and Coordinated Universal Time (UTC). The value of <code>LastSuccessfulExecutionTime</code> is accurate to milliseconds. For example, the value 1516925490.087 represents Friday, January 26, 2018 12:11:30.087 AM.',
        }),
      ]),
    ),
  },
  { ref: 'ReportPlan', description: 'Contains detailed information about a report plan.' },
)

export type ReportPlan = Static<typeof ReportPlanSchema>

export const DescribeReportPlanOutputSchema = Type.Object(
  {
    ReportPlan: Type.Optional(
      Type.Intersect([
        ReportPlanSchema,
        Type.Any({
          description:
            "Returns details about the report plan that is specified by its name. These details include the report plan's Amazon Resource Name (ARN), description, settings, delivery channel, deployment status, creation time, and last attempted and successful run times.",
        }),
      ]),
    ),
  },
  { ref: 'DescribeReportPlanOutput' },
)

export type DescribeReportPlanOutput = Static<typeof DescribeReportPlanOutputSchema>

export const RestoreJobStatusSchema = Type.Union(
  [
    Type.Literal('PENDING'),
    Type.Literal('RUNNING'),
    Type.Literal('COMPLETED'),
    Type.Literal('ABORTED'),
    Type.Literal('FAILED'),
  ],
  { ref: 'RestoreJobStatus' },
)

export type RestoreJobStatus = Static<typeof RestoreJobStatusSchema>

export const DescribeRestoreJobOutputSchema = Type.Object(
  {
    AccountId: Type.Optional(
      Type.Intersect([
        AccountIdSchema,
        Type.Any({ description: 'Returns the account ID that owns the restore job.' }),
      ]),
    ),
    RestoreJobId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'Uniquely identifies the job that restores a recovery point.' }),
      ]),
    ),
    RecoveryPointArn: Type.Optional(
      Type.Intersect([
        ARNSchema,
        Type.Any({
          description:
            'An ARN that uniquely identifies a recovery point; for example, <code>arn:aws:backup:us-east-1:123456789012:recovery-point:1EB3B5E7-9EB0-435A-A80B-108B488B0D45</code>.',
        }),
      ]),
    ),
    CreationDate: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description:
            'The date and time that a restore job is created, in Unix format and Coordinated Universal Time (UTC). The value of <code>CreationDate</code> is accurate to milliseconds. For example, the value 1516925490.087 represents Friday, January 26, 2018 12:11:30.087 AM.',
        }),
      ]),
    ),
    CompletionDate: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description:
            'The date and time that a job to restore a recovery point is completed, in Unix format and Coordinated Universal Time (UTC). The value of <code>CompletionDate</code> is accurate to milliseconds. For example, the value 1516925490.087 represents Friday, January 26, 2018 12:11:30.087 AM.',
        }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        RestoreJobStatusSchema,
        Type.Any({
          description:
            'Status code specifying the state of the job that is initiated by Backup to restore a recovery point.',
        }),
      ]),
    ),
    StatusMessage: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: 'A message showing the status of a job to restore a recovery point.',
        }),
      ]),
    ),
    PercentDone: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'Contains an estimated percentage that is complete of a job at the time the job status was queried.',
        }),
      ]),
    ),
    BackupSizeInBytes: Type.Optional(
      Type.Intersect([
        LongSchema,
        Type.Any({ description: 'The size, in bytes, of the restored resource.' }),
      ]),
    ),
    IamRoleArn: Type.Optional(
      Type.Intersect([
        IAMRoleArnSchema,
        Type.Any({
          description:
            'Specifies the IAM role ARN used to create the target recovery point; for example, <code>arn:aws:iam::123456789012:role/S3Access</code>.',
        }),
      ]),
    ),
    ExpectedCompletionTimeMinutes: Type.Optional(
      Type.Intersect([
        LongSchema,
        Type.Any({
          description:
            'The amount of time in minutes that a job restoring a recovery point is expected to take.',
        }),
      ]),
    ),
    CreatedResourceArn: Type.Optional(
      Type.Intersect([
        ARNSchema,
        Type.Any({
          description:
            'An Amazon Resource Name (ARN) that uniquely identifies a resource whose recovery point is being restored. The format of the ARN depends on the resource type of the backed-up resource.',
        }),
      ]),
    ),
    ResourceType: Type.Optional(
      Type.Intersect([
        ResourceTypeSchema,
        Type.Any({
          description: 'Returns metadata associated with a restore job listed by resource type.',
        }),
      ]),
    ),
  },
  { ref: 'DescribeRestoreJobOutput' },
)

export type DescribeRestoreJobOutput = Static<typeof DescribeRestoreJobOutputSchema>

export const ExportBackupPlanTemplateOutputSchema = Type.Object(
  {
    BackupPlanTemplateJson: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>The body of a backup plan template in JSON format.</p> <note> <p>This is a signed JSON document that cannot be modified before being passed to <code>GetBackupPlanFromJSON.</code> </p> </note>',
        }),
      ]),
    ),
  },
  { ref: 'ExportBackupPlanTemplateOutput' },
)

export type ExportBackupPlanTemplateOutput = Static<typeof ExportBackupPlanTemplateOutputSchema>

export const BackupRuleSchema = Type.Object(
  {
    RuleName: Type.Intersect([
      BackupRuleNameSchema,
      Type.Any({
        description:
          "A display name for a backup rule. Must contain 1 to 50 alphanumeric or '-_.' characters.",
      }),
    ]),
    TargetBackupVaultName: Type.Intersect([
      BackupVaultNameSchema,
      Type.Any({
        description:
          'The name of a logical container where backups are stored. Backup vaults are identified by names that are unique to the account used to create them and the Amazon Web Services Region where they are created. They consist of lowercase letters, numbers, and hyphens.',
      }),
    ]),
    ScheduleExpression: Type.Optional(
      Type.Intersect([
        CronExpressionSchema,
        Type.Any({
          description:
            'A cron expression in UTC specifying when Backup initiates a backup job. For more information about Amazon Web Services cron expressions, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/events/ScheduledEvents.html">Schedule Expressions for Rules</a> in the <i>Amazon CloudWatch Events User Guide.</i>. Two examples of Amazon Web Services cron expressions are <code> 15 * ? * * *</code> (take a backup every hour at 15 minutes past the hour) and <code>0 12 * * ? *</code> (take a backup every day at 12 noon UTC). For a table of examples, click the preceding link and scroll down the page.',
        }),
      ]),
    ),
    StartWindowMinutes: Type.Optional(
      Type.Intersect([
        WindowMinutesSchema,
        Type.Any({
          description:
            "A value in minutes after a backup is scheduled before a job will be canceled if it doesn't start successfully. This value is optional. If this value is included, it must be at least 60 minutes to avoid errors.",
        }),
      ]),
    ),
    CompletionWindowMinutes: Type.Optional(
      Type.Intersect([
        WindowMinutesSchema,
        Type.Any({
          description:
            'A value in minutes after a backup job is successfully started before it must be completed or it will be canceled by Backup. This value is optional.',
        }),
      ]),
    ),
    Lifecycle: Type.Optional(
      Type.Intersect([
        LifecycleSchema,
        Type.Any({
          description:
            '<p>The lifecycle defines when a protected resource is transitioned to cold storage and when it expires. Backup transitions and expires backups automatically according to the lifecycle that you define. </p> <p>Backups transitioned to cold storage must be stored in cold storage for a minimum of 90 days. Therefore, the “retention” setting must be 90 days greater than the “transition to cold after days” setting. The “transition to cold after days” setting cannot be changed after a backup has been transitioned to cold. </p> <p>Resource types that are able to be transitioned to cold storage are listed in the "Lifecycle to cold storage" section of the <a href="https://docs.aws.amazon.com/aws-backup/latest/devguide/whatisbackup.html#features-by-resource"> Feature availability by resource</a> table. Backup ignores this expression for other resource types.</p>',
        }),
      ]),
    ),
    RecoveryPointTags: Type.Optional(
      Type.Intersect([
        TagsSchema,
        Type.Any({
          description:
            'An array of key-value pair strings that are assigned to resources that are associated with this rule when restored from backup.',
        }),
      ]),
    ),
    RuleId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'Uniquely identifies a rule that is used to schedule the backup of a selection of resources.',
        }),
      ]),
    ),
    CopyActions: Type.Optional(
      Type.Intersect([
        CopyActionsSchema,
        Type.Any({
          description:
            'An array of <code>CopyAction</code> objects, which contains the details of the copy operation.',
        }),
      ]),
    ),
    EnableContinuousBackup: Type.Optional(
      Type.Intersect([
        Boolean2Schema,
        Type.Any({
          description:
            'Specifies whether Backup creates continuous backups. True causes Backup to create continuous backups capable of point-in-time restore (PITR). False (or not specified) causes Backup to create snapshot backups.',
        }),
      ]),
    ),
  },
  {
    ref: 'BackupRule',
    description: 'Specifies a scheduled task used to back up a selection of resources.',
  },
)

export type BackupRule = Static<typeof BackupRuleSchema>

export const BackupRulesSchema = Type.Array(BackupRuleSchema, { ref: 'BackupRules' })

export type BackupRules = Static<typeof BackupRulesSchema>

export const BackupPlanSchema = Type.Object(
  {
    BackupPlanName: Type.Intersect([
      BackupPlanNameSchema,
      Type.Any({
        description:
          "The display name of a backup plan. Must contain 1 to 50 alphanumeric or '-_.' characters.",
      }),
    ]),
    Rules: Type.Intersect([
      BackupRulesSchema,
      Type.Any({
        description:
          'An array of <code>BackupRule</code> objects, each of which specifies a scheduled task that is used to back up a selection of resources. ',
      }),
    ]),
    AdvancedBackupSettings: Type.Optional(
      Type.Intersect([
        AdvancedBackupSettingsSchema,
        Type.Any({
          description: 'Contains a list of <code>BackupOptions</code> for each resource type.',
        }),
      ]),
    ),
  },
  {
    ref: 'BackupPlan',
    description:
      'Contains an optional backup plan display name and an array of <code>BackupRule</code> objects, each of which specifies a backup rule. Each rule in a backup plan is a separate scheduled task and can back up a different selection of Amazon Web Services resources.',
  },
)

export type BackupPlan = Static<typeof BackupPlanSchema>

export const GetBackupPlanOutputSchema = Type.Object(
  {
    BackupPlan: Type.Optional(
      Type.Intersect([
        BackupPlanSchema,
        Type.Any({
          description:
            'Specifies the body of a backup plan. Includes a <code>BackupPlanName</code> and one or more sets of <code>Rules</code>.',
        }),
      ]),
    ),
    BackupPlanId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'Uniquely identifies a backup plan.' }),
      ]),
    ),
    BackupPlanArn: Type.Optional(
      Type.Intersect([
        ARNSchema,
        Type.Any({
          description:
            'An Amazon Resource Name (ARN) that uniquely identifies a backup plan; for example, <code>arn:aws:backup:us-east-1:123456789012:plan:8F81F553-3A74-4A3F-B93D-B3360DC80C50</code>.',
        }),
      ]),
    ),
    VersionId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'Unique, randomly generated, Unicode, UTF-8 encoded strings that are at most 1,024 bytes long. Version IDs cannot be edited.',
        }),
      ]),
    ),
    CreatorRequestId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'A unique string that identifies the request and allows failed requests to be retried without the risk of running the operation twice.',
        }),
      ]),
    ),
    CreationDate: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description:
            'The date and time that a backup plan is created, in Unix format and Coordinated Universal Time (UTC). The value of <code>CreationDate</code> is accurate to milliseconds. For example, the value 1516925490.087 represents Friday, January 26, 2018 12:11:30.087 AM.',
        }),
      ]),
    ),
    DeletionDate: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description:
            'The date and time that a backup plan is deleted, in Unix format and Coordinated Universal Time (UTC). The value of <code>DeletionDate</code> is accurate to milliseconds. For example, the value 1516925490.087 represents Friday, January 26, 2018 12:11:30.087 AM.',
        }),
      ]),
    ),
    LastExecutionDate: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description:
            'The last time a job to back up resources was run with this backup plan. A date and time, in Unix format and Coordinated Universal Time (UTC). The value of <code>LastExecutionDate</code> is accurate to milliseconds. For example, the value 1516925490.087 represents Friday, January 26, 2018 12:11:30.087 AM.',
        }),
      ]),
    ),
    AdvancedBackupSettings: Type.Optional(
      Type.Intersect([
        AdvancedBackupSettingsSchema,
        Type.Any({
          description:
            'Contains a list of <code>BackupOptions</code> for each resource type. The list is populated only if the advanced option is set for the backup plan.',
        }),
      ]),
    ),
  },
  { ref: 'GetBackupPlanOutput' },
)

export type GetBackupPlanOutput = Static<typeof GetBackupPlanOutputSchema>

export const GetBackupPlanFromJSONOutputSchema = Type.Object(
  {
    BackupPlan: Type.Optional(
      Type.Intersect([
        BackupPlanSchema,
        Type.Any({
          description:
            'Specifies the body of a backup plan. Includes a <code>BackupPlanName</code> and one or more sets of <code>Rules</code>.',
        }),
      ]),
    ),
  },
  { ref: 'GetBackupPlanFromJSONOutput' },
)

export type GetBackupPlanFromJSONOutput = Static<typeof GetBackupPlanFromJSONOutputSchema>

export const GetBackupPlanFromTemplateOutputSchema = Type.Object(
  {
    BackupPlanDocument: Type.Optional(
      Type.Intersect([
        BackupPlanSchema,
        Type.Any({
          description:
            'Returns the body of a backup plan based on the target template, including the name, rules, and backup vault of the plan.',
        }),
      ]),
    ),
  },
  { ref: 'GetBackupPlanFromTemplateOutput' },
)

export type GetBackupPlanFromTemplateOutput = Static<typeof GetBackupPlanFromTemplateOutputSchema>

export const BackupSelectionSchema = Type.Object(
  {
    SelectionName: Type.Intersect([
      BackupSelectionNameSchema,
      Type.Any({
        description:
          "The display name of a resource selection document. Must contain 1 to 50 alphanumeric or '-_.' characters.",
      }),
    ]),
    IamRoleArn: Type.Intersect([
      IAMRoleArnSchema,
      Type.Any({
        description:
          'The ARN of the IAM role that Backup uses to authenticate when backing up the target resource; for example, <code>arn:aws:iam::123456789012:role/S3Access</code>.',
      }),
    ]),
    Resources: Type.Optional(
      Type.Intersect([
        ResourceArnsSchema,
        Type.Any({
          description:
            '<p>A list of Amazon Resource Names (ARNs) to assign to a backup plan. The maximum number of ARNs is 500 without wildcards, or 30 ARNs with wildcards.</p> <p>If you need to assign many resources to a backup plan, consider a different resource selection strategy, such as assigning all resources of a resource type or refining your resource selection using tags.</p>',
        }),
      ]),
    ),
    ListOfTags: Type.Optional(
      Type.Intersect([
        ListOfTagsSchema,
        Type.Any({
          description:
            '<p>A list of conditions that you define to assign resources to your backup plans using tags. For example, <code>"StringEquals": { "ConditionKey": "aws:ResourceTag/CreatedByCryo", "ConditionValue": "true" },</code>. Condition operators are case sensitive.</p> <p> <code>ListOfTags</code> differs from <code>Conditions</code> as follows:</p> <ul> <li> <p>When you specify more than one condition, you assign all resources that match AT LEAST ONE condition (using OR logic).</p> </li> <li> <p> <code>ListOfTags</code> only supports <code>StringEquals</code>. <code>Conditions</code> supports <code>StringEquals</code>, <code>StringLike</code>, <code>StringNotEquals</code>, and <code>StringNotLike</code>. </p> </li> </ul>',
        }),
      ]),
    ),
    NotResources: Type.Optional(
      Type.Intersect([
        ResourceArnsSchema,
        Type.Any({
          description:
            '<p>A list of Amazon Resource Names (ARNs) to exclude from a backup plan. The maximum number of ARNs is 500 without wildcards, or 30 ARNs with wildcards.</p> <p>If you need to exclude many resources from a backup plan, consider a different resource selection strategy, such as assigning only one or a few resource types or refining your resource selection using tags.</p>',
        }),
      ]),
    ),
    Conditions: Type.Optional(
      Type.Intersect([
        ConditionsSchema,
        Type.Any({
          description:
            '<p>A list of conditions that you define to assign resources to your backup plans using tags. For example, <code>"StringEquals": { "ConditionKey": "aws:ResourceTag/CreatedByCryo", "ConditionValue": "true" },</code>. Condition operators are case sensitive.</p> <p> <code>Conditions</code> differs from <code>ListOfTags</code> as follows:</p> <ul> <li> <p>When you specify more than one condition, you only assign the resources that match ALL conditions (using AND logic).</p> </li> <li> <p> <code>Conditions</code> supports <code>StringEquals</code>, <code>StringLike</code>, <code>StringNotEquals</code>, and <code>StringNotLike</code>. <code>ListOfTags</code> only supports <code>StringEquals</code>.</p> </li> </ul>',
        }),
      ]),
    ),
  },
  {
    ref: 'BackupSelection',
    description:
      '<p>Used to specify a set of resources to a backup plan.</p> <p>Specifying your desired <code>Conditions</code>, <code>ListOfTags</code>, <code>NotResources</code>, and/or <code>Resources</code> is recommended. If none of these are specified, Backup will attempt to select all supported and opted-in storage resources, which could have unintended cost implications.</p>',
  },
)

export type BackupSelection = Static<typeof BackupSelectionSchema>

export const GetBackupSelectionOutputSchema = Type.Object(
  {
    BackupSelection: Type.Optional(
      Type.Intersect([
        BackupSelectionSchema,
        Type.Any({
          description:
            'Specifies the body of a request to assign a set of resources to a backup plan.',
        }),
      ]),
    ),
    SelectionId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'Uniquely identifies the body of a request to assign a set of resources to a backup plan.',
        }),
      ]),
    ),
    BackupPlanId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'Uniquely identifies a backup plan.' }),
      ]),
    ),
    CreationDate: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description:
            'The date and time a backup selection is created, in Unix format and Coordinated Universal Time (UTC). The value of <code>CreationDate</code> is accurate to milliseconds. For example, the value 1516925490.087 represents Friday, January 26, 2018 12:11:30.087 AM.',
        }),
      ]),
    ),
    CreatorRequestId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'A unique string that identifies the request and allows failed requests to be retried without the risk of running the operation twice.',
        }),
      ]),
    ),
  },
  { ref: 'GetBackupSelectionOutput' },
)

export type GetBackupSelectionOutput = Static<typeof GetBackupSelectionOutputSchema>

export const IAMPolicySchema = Type.String({ ref: 'IAMPolicy' })

export type IAMPolicy = Static<typeof IAMPolicySchema>

export const GetBackupVaultAccessPolicyOutputSchema = Type.Object(
  {
    BackupVaultName: Type.Optional(
      Type.Intersect([
        BackupVaultNameSchema,
        Type.Any({
          description:
            'The name of a logical container where backups are stored. Backup vaults are identified by names that are unique to the account used to create them and the Region where they are created. They consist of lowercase letters, numbers, and hyphens.',
        }),
      ]),
    ),
    BackupVaultArn: Type.Optional(
      Type.Intersect([
        ARNSchema,
        Type.Any({
          description:
            'An Amazon Resource Name (ARN) that uniquely identifies a backup vault; for example, <code>arn:aws:backup:us-east-1:123456789012:vault:aBackupVault</code>.',
        }),
      ]),
    ),
    Policy: Type.Optional(
      Type.Intersect([
        IAMPolicySchema,
        Type.Any({ description: 'The backup vault access policy document in JSON format.' }),
      ]),
    ),
  },
  { ref: 'GetBackupVaultAccessPolicyOutput' },
)

export type GetBackupVaultAccessPolicyOutput = Static<typeof GetBackupVaultAccessPolicyOutputSchema>

export const BackupVaultEventSchema = Type.Union(
  [
    Type.Literal('BACKUP_JOB_STARTED'),
    Type.Literal('BACKUP_JOB_COMPLETED'),
    Type.Literal('BACKUP_JOB_SUCCESSFUL'),
    Type.Literal('BACKUP_JOB_FAILED'),
    Type.Literal('BACKUP_JOB_EXPIRED'),
    Type.Literal('RESTORE_JOB_STARTED'),
    Type.Literal('RESTORE_JOB_COMPLETED'),
    Type.Literal('RESTORE_JOB_SUCCESSFUL'),
    Type.Literal('RESTORE_JOB_FAILED'),
    Type.Literal('COPY_JOB_STARTED'),
    Type.Literal('COPY_JOB_SUCCESSFUL'),
    Type.Literal('COPY_JOB_FAILED'),
    Type.Literal('RECOVERY_POINT_MODIFIED'),
    Type.Literal('BACKUP_PLAN_CREATED'),
    Type.Literal('BACKUP_PLAN_MODIFIED'),
    Type.Literal('S3_BACKUP_OBJECT_FAILED'),
    Type.Literal('S3_RESTORE_OBJECT_FAILED'),
  ],
  { ref: 'BackupVaultEvent' },
)

export type BackupVaultEvent = Static<typeof BackupVaultEventSchema>

export const BackupVaultEventsSchema = Type.Array(BackupVaultEventSchema, {
  ref: 'BackupVaultEvents',
})

export type BackupVaultEvents = Static<typeof BackupVaultEventsSchema>

export const GetBackupVaultNotificationsOutputSchema = Type.Object(
  {
    BackupVaultName: Type.Optional(
      Type.Intersect([
        BackupVaultNameSchema,
        Type.Any({
          description:
            'The name of a logical container where backups are stored. Backup vaults are identified by names that are unique to the account used to create them and the Region where they are created. They consist of lowercase letters, numbers, and hyphens.',
        }),
      ]),
    ),
    BackupVaultArn: Type.Optional(
      Type.Intersect([
        ARNSchema,
        Type.Any({
          description:
            'An Amazon Resource Name (ARN) that uniquely identifies a backup vault; for example, <code>arn:aws:backup:us-east-1:123456789012:vault:aBackupVault</code>.',
        }),
      ]),
    ),
    SNSTopicArn: Type.Optional(
      Type.Intersect([
        ARNSchema,
        Type.Any({
          description:
            'An ARN that uniquely identifies an Amazon Simple Notification Service (Amazon SNS) topic; for example, <code>arn:aws:sns:us-west-2:111122223333:MyTopic</code>.',
        }),
      ]),
    ),
    BackupVaultEvents: Type.Optional(
      Type.Intersect([
        BackupVaultEventsSchema,
        Type.Any({
          description:
            'An array of events that indicate the status of jobs to back up resources to the backup vault.',
        }),
      ]),
    ),
  },
  { ref: 'GetBackupVaultNotificationsOutput' },
)

export type GetBackupVaultNotificationsOutput = Static<
  typeof GetBackupVaultNotificationsOutputSchema
>

export const GetLegalHoldOutputSchema = Type.Object(
  {
    Title: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'This is the string title of the legal hold.' }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        LegalHoldStatusSchema,
        Type.Any({
          description:
            'This is the status of the legal hold. Statuses can be <code>ACTIVE</code>, <code>CREATING</code>, <code>CANCELED</code>, and <code>CANCELING</code>.',
        }),
      ]),
    ),
    Description: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'This is the returned string description of the legal hold.' }),
      ]),
    ),
    CancelDescription: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'String describing the reason for removing the legal hold.' }),
      ]),
    ),
    LegalHoldId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: 'This is the returned ID associated with a specified legal hold.',
        }),
      ]),
    ),
    LegalHoldArn: Type.Optional(
      Type.Intersect([
        ARNSchema,
        Type.Any({
          description:
            'This is the returned framework ARN for the specified legal hold. An Amazon Resource Name (ARN) uniquely identifies a resource. The format of the ARN depends on the resource type.',
        }),
      ]),
    ),
    CreationDate: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'Time in number format when legal hold was created.' }),
      ]),
    ),
    CancellationDate: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'Time in number when legal hold was cancelled.' }),
      ]),
    ),
    RetainRecordUntil: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description:
            'This is the date and time until which the legal hold record will be retained.',
        }),
      ]),
    ),
    RecoveryPointSelection: Type.Optional(
      Type.Intersect([
        RecoveryPointSelectionSchema,
        Type.Any({
          description:
            'This specifies criteria to assign a set of resources, such as resource types or backup vaults.',
        }),
      ]),
    ),
  },
  { ref: 'GetLegalHoldOutput' },
)

export type GetLegalHoldOutput = Static<typeof GetLegalHoldOutputSchema>

export const MetadataValueSchema = Type.String({ ref: 'MetadataValue' })

export type MetadataValue = Static<typeof MetadataValueSchema>

export const MetadataSchema = Type.Record(Type.String(), MetadataValueSchema, { ref: 'Metadata' })

export type Metadata = Static<typeof MetadataSchema>

export const GetRecoveryPointRestoreMetadataOutputSchema = Type.Object(
  {
    BackupVaultArn: Type.Optional(
      Type.Intersect([
        ARNSchema,
        Type.Any({
          description:
            'An ARN that uniquely identifies a backup vault; for example, <code>arn:aws:backup:us-east-1:123456789012:vault:aBackupVault</code>.',
        }),
      ]),
    ),
    RecoveryPointArn: Type.Optional(
      Type.Intersect([
        ARNSchema,
        Type.Any({
          description:
            'An ARN that uniquely identifies a recovery point; for example, <code>arn:aws:backup:us-east-1:123456789012:recovery-point:1EB3B5E7-9EB0-435A-A80B-108B488B0D45</code>.',
        }),
      ]),
    ),
    RestoreMetadata: Type.Optional(
      Type.Intersect([
        MetadataSchema,
        Type.Any({
          description:
            'The set of metadata key-value pairs that describe the original configuration of the backed-up resource. These values vary depending on the service that is being restored.',
        }),
      ]),
    ),
  },
  { ref: 'GetRecoveryPointRestoreMetadataOutput' },
)

export type GetRecoveryPointRestoreMetadataOutput = Static<
  typeof GetRecoveryPointRestoreMetadataOutputSchema
>

export const ResourceTypesSchema = Type.Array(ResourceTypeSchema, { ref: 'ResourceTypes' })

export type ResourceTypes = Static<typeof ResourceTypesSchema>

export const GetSupportedResourceTypesOutputSchema = Type.Object(
  {
    ResourceTypes: Type.Optional(
      Type.Intersect([
        ResourceTypesSchema,
        Type.Any({
          description:
            '<p>Contains a string with the supported Amazon Web Services resource types:</p> <ul> <li> <p> <code>Aurora</code> for Amazon Aurora</p> </li> <li> <p> <code>DynamoDB</code> for Amazon DynamoDB</p> </li> <li> <p> <code>EBS</code> for Amazon Elastic Block Store</p> </li> <li> <p> <code>EC2</code> for Amazon Elastic Compute Cloud</p> </li> <li> <p> <code>EFS</code> for Amazon Elastic File System</p> </li> <li> <p> <code>FSX</code> for Amazon FSx</p> </li> <li> <p> <code>RDS</code> for Amazon Relational Database Service</p> </li> <li> <p> <code>Storage Gateway</code> for Storage Gateway</p> </li> <li> <p> <code>DocDB</code> for Amazon DocumentDB (with MongoDB compatibility)</p> </li> <li> <p> <code>Neptune</code> for Amazon Neptune</p> </li> </ul>',
        }),
      ]),
    ),
  },
  { ref: 'GetSupportedResourceTypesOutput' },
)

export type GetSupportedResourceTypesOutput = Static<typeof GetSupportedResourceTypesOutputSchema>

export const BackupJobSchema = Type.Object(
  {
    AccountId: Type.Optional(
      Type.Intersect([
        AccountIdSchema,
        Type.Any({ description: 'The account ID that owns the backup job.' }),
      ]),
    ),
    BackupJobId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'Uniquely identifies a request to Backup to back up a resource.' }),
      ]),
    ),
    BackupVaultName: Type.Optional(
      Type.Intersect([
        BackupVaultNameSchema,
        Type.Any({
          description:
            'The name of a logical container where backups are stored. Backup vaults are identified by names that are unique to the account used to create them and the Amazon Web Services Region where they are created. They consist of lowercase letters, numbers, and hyphens.',
        }),
      ]),
    ),
    BackupVaultArn: Type.Optional(
      Type.Intersect([
        ARNSchema,
        Type.Any({
          description:
            'An Amazon Resource Name (ARN) that uniquely identifies a backup vault; for example, <code>arn:aws:backup:us-east-1:123456789012:vault:aBackupVault</code>.',
        }),
      ]),
    ),
    RecoveryPointArn: Type.Optional(
      Type.Intersect([
        ARNSchema,
        Type.Any({
          description:
            'An ARN that uniquely identifies a recovery point; for example, <code>arn:aws:backup:us-east-1:123456789012:recovery-point:1EB3B5E7-9EB0-435A-A80B-108B488B0D45</code>.',
        }),
      ]),
    ),
    ResourceArn: Type.Optional(
      Type.Intersect([
        ARNSchema,
        Type.Any({
          description:
            'An ARN that uniquely identifies a resource. The format of the ARN depends on the resource type.',
        }),
      ]),
    ),
    CreationDate: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description:
            'The date and time a backup job is created, in Unix format and Coordinated Universal Time (UTC). The value of <code>CreationDate</code> is accurate to milliseconds. For example, the value 1516925490.087 represents Friday, January 26, 2018 12:11:30.087 AM.',
        }),
      ]),
    ),
    CompletionDate: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description:
            'The date and time a job to create a backup job is completed, in Unix format and Coordinated Universal Time (UTC). The value of <code>CompletionDate</code> is accurate to milliseconds. For example, the value 1516925490.087 represents Friday, January 26, 2018 12:11:30.087 AM.',
        }),
      ]),
    ),
    State: Type.Optional(
      Type.Intersect([
        BackupJobStateSchema,
        Type.Any({ description: 'The current state of a resource recovery point.' }),
      ]),
    ),
    StatusMessage: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: 'A detailed message explaining the status of the job to back up a resource.',
        }),
      ]),
    ),
    PercentDone: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'Contains an estimated percentage complete of a job at the time the job status was queried.',
        }),
      ]),
    ),
    BackupSizeInBytes: Type.Optional(
      Type.Intersect([LongSchema, Type.Any({ description: 'The size, in bytes, of a backup.' })]),
    ),
    IamRoleArn: Type.Optional(
      Type.Intersect([
        IAMRoleArnSchema,
        Type.Any({
          description:
            'Specifies the IAM role ARN used to create the target recovery point. IAM roles other than the default role must include either <code>AWSBackup</code> or <code>AwsBackup</code> in the role name. For example, <code>arn:aws:iam::123456789012:role/AWSBackupRDSAccess</code>. Role names without those strings lack permissions to perform backup jobs.',
        }),
      ]),
    ),
    CreatedBy: Type.Optional(
      Type.Intersect([
        RecoveryPointCreatorSchema,
        Type.Any({
          description:
            'Contains identifying information about the creation of a backup job, including the <code>BackupPlanArn</code>, <code>BackupPlanId</code>, <code>BackupPlanVersion</code>, and <code>BackupRuleId</code> of the backup plan used to create it.',
        }),
      ]),
    ),
    ExpectedCompletionDate: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description:
            'The date and time a job to back up resources is expected to be completed, in Unix format and Coordinated Universal Time (UTC). The value of <code>ExpectedCompletionDate</code> is accurate to milliseconds. For example, the value 1516925490.087 represents Friday, January 26, 2018 12:11:30.087 AM.',
        }),
      ]),
    ),
    StartBy: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description:
            'Specifies the time in Unix format and Coordinated Universal Time (UTC) when a backup job must be started before it is canceled. The value is calculated by adding the start window to the scheduled time. So if the scheduled time were 6:00 PM and the start window is 2 hours, the <code>StartBy</code> time would be 8:00 PM on the date specified. The value of <code>StartBy</code> is accurate to milliseconds. For example, the value 1516925490.087 represents Friday, January 26, 2018 12:11:30.087 AM.',
        }),
      ]),
    ),
    ResourceType: Type.Optional(
      Type.Intersect([
        ResourceTypeSchema,
        Type.Any({
          description:
            'The type of Amazon Web Services resource to be backed up; for example, an Amazon Elastic Block Store (Amazon EBS) volume or an Amazon Relational Database Service (Amazon RDS) database. For Windows Volume Shadow Copy Service (VSS) backups, the only supported resource type is Amazon EC2.',
        }),
      ]),
    ),
    BytesTransferred: Type.Optional(
      Type.Intersect([
        LongSchema,
        Type.Any({
          description:
            'The size in bytes transferred to a backup vault at the time that the job status was queried.',
        }),
      ]),
    ),
    BackupOptions: Type.Optional(
      Type.Intersect([
        BackupOptionsSchema,
        Type.Any({
          description:
            '<p>Specifies the backup option for a selected resource. This option is only available for Windows Volume Shadow Copy Service (VSS) backup jobs.</p> <p>Valid values: Set to <code>"WindowsVSS":"enabled"</code> to enable the <code>WindowsVSS</code> backup option and create a Windows VSS backup. Set to <code>"WindowsVSS":"disabled"</code> to create a regular backup. If you specify an invalid option, you get an <code>InvalidParameterValueException</code> exception.</p>',
        }),
      ]),
    ),
    BackupType: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'Represents the type of backup for a backup job.' }),
      ]),
    ),
    ParentJobId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'This uniquely identifies a request to Backup to back up a resource. The return will be the parent (composite) job ID.',
        }),
      ]),
    ),
    IsParent: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'This is a boolean value indicating this is a parent (composite) backup job.',
        }),
      ]),
    ),
    ResourceName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'This is the non-unique name of the resource that belongs to the specified backup.',
        }),
      ]),
    ),
  },
  { ref: 'BackupJob', description: 'Contains detailed information about a backup job.' },
)

export type BackupJob = Static<typeof BackupJobSchema>

export const BackupJobsListSchema = Type.Array(BackupJobSchema, { ref: 'BackupJobsList' })

export type BackupJobsList = Static<typeof BackupJobsListSchema>

export const ListBackupJobsOutputSchema = Type.Object(
  {
    BackupJobs: Type.Optional(
      Type.Intersect([
        BackupJobsListSchema,
        Type.Any({
          description:
            'An array of structures containing metadata about your backup jobs returned in JSON format.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The next item following a partial list of returned items. For example, if a request is made to return <code>maxResults</code> number of items, <code>NextToken</code> allows you to return more items in your list starting at the location pointed to by the next token.',
        }),
      ]),
    ),
  },
  { ref: 'ListBackupJobsOutput' },
)

export type ListBackupJobsOutput = Static<typeof ListBackupJobsOutputSchema>

export const BackupPlanTemplatesListMemberSchema = Type.Object(
  {
    BackupPlanTemplateId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'Uniquely identifies a stored backup plan template.' }),
      ]),
    ),
    BackupPlanTemplateName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The optional display name of a backup plan template.' }),
      ]),
    ),
  },
  {
    ref: 'BackupPlanTemplatesListMember',
    description: 'An object specifying metadata associated with a backup plan template.',
  },
)

export type BackupPlanTemplatesListMember = Static<typeof BackupPlanTemplatesListMemberSchema>

export const BackupPlanTemplatesListSchema = Type.Array(BackupPlanTemplatesListMemberSchema, {
  ref: 'BackupPlanTemplatesList',
})

export type BackupPlanTemplatesList = Static<typeof BackupPlanTemplatesListSchema>

export const ListBackupPlanTemplatesOutputSchema = Type.Object(
  {
    NextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The next item following a partial list of returned items. For example, if a request is made to return <code>maxResults</code> number of items, <code>NextToken</code> allows you to return more items in your list starting at the location pointed to by the next token.',
        }),
      ]),
    ),
    BackupPlanTemplatesList: Type.Optional(
      Type.Intersect([
        BackupPlanTemplatesListSchema,
        Type.Any({
          description:
            'An array of template list items containing metadata about your saved templates.',
        }),
      ]),
    ),
  },
  { ref: 'ListBackupPlanTemplatesOutput' },
)

export type ListBackupPlanTemplatesOutput = Static<typeof ListBackupPlanTemplatesOutputSchema>

export const BackupPlansListMemberSchema = Type.Object(
  {
    BackupPlanArn: Type.Optional(
      Type.Intersect([
        ARNSchema,
        Type.Any({
          description:
            'An Amazon Resource Name (ARN) that uniquely identifies a backup plan; for example, <code>arn:aws:backup:us-east-1:123456789012:plan:8F81F553-3A74-4A3F-B93D-B3360DC80C50</code>.',
        }),
      ]),
    ),
    BackupPlanId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'Uniquely identifies a backup plan.' }),
      ]),
    ),
    CreationDate: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description:
            'The date and time a resource backup plan is created, in Unix format and Coordinated Universal Time (UTC). The value of <code>CreationDate</code> is accurate to milliseconds. For example, the value 1516925490.087 represents Friday, January 26, 2018 12:11:30.087 AM.',
        }),
      ]),
    ),
    DeletionDate: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description:
            'The date and time a backup plan is deleted, in Unix format and Coordinated Universal Time (UTC). The value of <code>DeletionDate</code> is accurate to milliseconds. For example, the value 1516925490.087 represents Friday, January 26, 2018 12:11:30.087 AM.',
        }),
      ]),
    ),
    VersionId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'Unique, randomly generated, Unicode, UTF-8 encoded strings that are at most 1,024 bytes long. Version IDs cannot be edited.',
        }),
      ]),
    ),
    BackupPlanName: Type.Optional(
      Type.Intersect([
        BackupPlanNameSchema,
        Type.Any({ description: 'The display name of a saved backup plan.' }),
      ]),
    ),
    CreatorRequestId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            "<p>A unique string that identifies the request and allows failed requests to be retried without the risk of running the operation twice. This parameter is optional.</p> <p>If used, this parameter must contain 1 to 50 alphanumeric or '-_.' characters.</p>",
        }),
      ]),
    ),
    LastExecutionDate: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description:
            'The last time a job to back up resources was run with this rule. A date and time, in Unix format and Coordinated Universal Time (UTC). The value of <code>LastExecutionDate</code> is accurate to milliseconds. For example, the value 1516925490.087 represents Friday, January 26, 2018 12:11:30.087 AM.',
        }),
      ]),
    ),
    AdvancedBackupSettings: Type.Optional(
      Type.Intersect([
        AdvancedBackupSettingsSchema,
        Type.Any({
          description: 'Contains a list of <code>BackupOptions</code> for a resource type.',
        }),
      ]),
    ),
  },
  { ref: 'BackupPlansListMember', description: 'Contains metadata about a backup plan.' },
)

export type BackupPlansListMember = Static<typeof BackupPlansListMemberSchema>

export const BackupPlanVersionsListSchema = Type.Array(BackupPlansListMemberSchema, {
  ref: 'BackupPlanVersionsList',
})

export type BackupPlanVersionsList = Static<typeof BackupPlanVersionsListSchema>

export const ListBackupPlanVersionsOutputSchema = Type.Object(
  {
    NextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The next item following a partial list of returned items. For example, if a request is made to return <code>maxResults</code> number of items, <code>NextToken</code> allows you to return more items in your list starting at the location pointed to by the next token.',
        }),
      ]),
    ),
    BackupPlanVersionsList: Type.Optional(
      Type.Intersect([
        BackupPlanVersionsListSchema,
        Type.Any({
          description:
            'An array of version list items containing metadata about your backup plans.',
        }),
      ]),
    ),
  },
  { ref: 'ListBackupPlanVersionsOutput' },
)

export type ListBackupPlanVersionsOutput = Static<typeof ListBackupPlanVersionsOutputSchema>

export const BackupPlansListSchema = Type.Array(BackupPlansListMemberSchema, {
  ref: 'BackupPlansList',
})

export type BackupPlansList = Static<typeof BackupPlansListSchema>

export const ListBackupPlansOutputSchema = Type.Object(
  {
    NextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The next item following a partial list of returned items. For example, if a request is made to return <code>maxResults</code> number of items, <code>NextToken</code> allows you to return more items in your list starting at the location pointed to by the next token.',
        }),
      ]),
    ),
    BackupPlansList: Type.Optional(
      Type.Intersect([
        BackupPlansListSchema,
        Type.Any({
          description:
            'An array of backup plan list items containing metadata about your saved backup plans.',
        }),
      ]),
    ),
  },
  { ref: 'ListBackupPlansOutput' },
)

export type ListBackupPlansOutput = Static<typeof ListBackupPlansOutputSchema>

export const BackupSelectionsListMemberSchema = Type.Object(
  {
    SelectionId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'Uniquely identifies a request to assign a set of resources to a backup plan.',
        }),
      ]),
    ),
    SelectionName: Type.Optional(
      Type.Intersect([
        BackupSelectionNameSchema,
        Type.Any({ description: 'The display name of a resource selection document.' }),
      ]),
    ),
    BackupPlanId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'Uniquely identifies a backup plan.' }),
      ]),
    ),
    CreationDate: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description:
            'The date and time a backup plan is created, in Unix format and Coordinated Universal Time (UTC). The value of <code>CreationDate</code> is accurate to milliseconds. For example, the value 1516925490.087 represents Friday, January 26, 2018 12:11:30.087 AM.',
        }),
      ]),
    ),
    CreatorRequestId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            "<p>A unique string that identifies the request and allows failed requests to be retried without the risk of running the operation twice. This parameter is optional.</p> <p>If used, this parameter must contain 1 to 50 alphanumeric or '-_.' characters.</p>",
        }),
      ]),
    ),
    IamRoleArn: Type.Optional(
      Type.Intersect([
        IAMRoleArnSchema,
        Type.Any({
          description:
            'Specifies the IAM role Amazon Resource Name (ARN) to create the target recovery point; for example, <code>arn:aws:iam::123456789012:role/S3Access</code>.',
        }),
      ]),
    ),
  },
  {
    ref: 'BackupSelectionsListMember',
    description: 'Contains metadata about a <code>BackupSelection</code> object.',
  },
)

export type BackupSelectionsListMember = Static<typeof BackupSelectionsListMemberSchema>

export const BackupSelectionsListSchema = Type.Array(BackupSelectionsListMemberSchema, {
  ref: 'BackupSelectionsList',
})

export type BackupSelectionsList = Static<typeof BackupSelectionsListSchema>

export const ListBackupSelectionsOutputSchema = Type.Object(
  {
    NextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The next item following a partial list of returned items. For example, if a request is made to return <code>maxResults</code> number of items, <code>NextToken</code> allows you to return more items in your list starting at the location pointed to by the next token.',
        }),
      ]),
    ),
    BackupSelectionsList: Type.Optional(
      Type.Intersect([
        BackupSelectionsListSchema,
        Type.Any({
          description:
            'An array of backup selection list items containing metadata about each resource in the list.',
        }),
      ]),
    ),
  },
  { ref: 'ListBackupSelectionsOutput' },
)

export type ListBackupSelectionsOutput = Static<typeof ListBackupSelectionsOutputSchema>

export const BackupVaultListMemberSchema = Type.Object(
  {
    BackupVaultName: Type.Optional(
      Type.Intersect([
        BackupVaultNameSchema,
        Type.Any({
          description:
            'The name of a logical container where backups are stored. Backup vaults are identified by names that are unique to the account used to create them and the Amazon Web Services Region where they are created. They consist of lowercase letters, numbers, and hyphens.',
        }),
      ]),
    ),
    BackupVaultArn: Type.Optional(
      Type.Intersect([
        ARNSchema,
        Type.Any({
          description:
            'An Amazon Resource Name (ARN) that uniquely identifies a backup vault; for example, <code>arn:aws:backup:us-east-1:123456789012:vault:aBackupVault</code>.',
        }),
      ]),
    ),
    CreationDate: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description:
            'The date and time a resource backup is created, in Unix format and Coordinated Universal Time (UTC). The value of <code>CreationDate</code> is accurate to milliseconds. For example, the value 1516925490.087 represents Friday, January 26, 2018 12:11:30.087 AM.',
        }),
      ]),
    ),
    EncryptionKeyArn: Type.Optional(
      Type.Intersect([
        ARNSchema,
        Type.Any({
          description:
            '<p>A server-side encryption key you can specify to encrypt your backups from services that support full Backup management; for example, <code>arn:aws:kms:us-west-2:111122223333:key/1234abcd-12ab-34cd-56ef-1234567890ab</code>. If you specify a key, you must specify its ARN, not its alias. If you do not specify a key, Backup creates a KMS key for you by default.</p> <p>To learn which Backup services support full Backup management and how Backup handles encryption for backups from services that do not yet support full Backup, see <a href="https://docs.aws.amazon.com/aws-backup/latest/devguide/encryption.html"> Encryption for backups in Backup</a> </p>',
        }),
      ]),
    ),
    CreatorRequestId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            "<p>A unique string that identifies the request and allows failed requests to be retried without the risk of running the operation twice. This parameter is optional.</p> <p>If used, this parameter must contain 1 to 50 alphanumeric or '-_.' characters.</p>",
        }),
      ]),
    ),
    NumberOfRecoveryPoints: Type.Optional(
      Type.Intersect([
        Long2Schema,
        Type.Any({
          description: 'The number of recovery points that are stored in a backup vault.',
        }),
      ]),
    ),
    Locked: Type.Optional(
      Type.Intersect([
        Boolean2Schema,
        Type.Any({
          description:
            'A Boolean value that indicates whether Backup Vault Lock applies to the selected backup vault. If <code>true</code>, Vault Lock prevents delete and update operations on the recovery points in the selected vault.',
        }),
      ]),
    ),
    MinRetentionDays: Type.Optional(
      Type.Intersect([
        LongSchema,
        Type.Any({
          description:
            "<p>The Backup Vault Lock setting that specifies the minimum retention period that the vault retains its recovery points. If this parameter is not specified, Vault Lock does not enforce a minimum retention period.</p> <p>If specified, any backup or copy job to the vault must have a lifecycle policy with a retention period equal to or longer than the minimum retention period. If the job's retention period is shorter than that minimum retention period, then the vault fails the backup or copy job, and you should either modify your lifecycle settings or use a different vault. Recovery points already stored in the vault prior to Vault Lock are not affected.</p>",
        }),
      ]),
    ),
    MaxRetentionDays: Type.Optional(
      Type.Intersect([
        LongSchema,
        Type.Any({
          description:
            "<p>The Backup Vault Lock setting that specifies the maximum retention period that the vault retains its recovery points. If this parameter is not specified, Vault Lock does not enforce a maximum retention period on the recovery points in the vault (allowing indefinite storage).</p> <p>If specified, any backup or copy job to the vault must have a lifecycle policy with a retention period equal to or shorter than the maximum retention period. If the job's retention period is longer than that maximum retention period, then the vault fails the backup or copy job, and you should either modify your lifecycle settings or use a different vault. Recovery points already stored in the vault prior to Vault Lock are not affected.</p>",
        }),
      ]),
    ),
    LockDate: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description:
            '<p>The date and time when Backup Vault Lock configuration becomes immutable, meaning it cannot be changed or deleted.</p> <p>If you applied Vault Lock to your vault without specifying a lock date, you can change your Vault Lock settings, or delete Vault Lock from the vault entirely, at any time.</p> <p>This value is in Unix format, Coordinated Universal Time (UTC), and accurate to milliseconds. For example, the value 1516925490.087 represents Friday, January 26, 2018 12:11:30.087 AM.</p>',
        }),
      ]),
    ),
  },
  { ref: 'BackupVaultListMember', description: 'Contains metadata about a backup vault.' },
)

export type BackupVaultListMember = Static<typeof BackupVaultListMemberSchema>

export const BackupVaultListSchema = Type.Array(BackupVaultListMemberSchema, {
  ref: 'BackupVaultList',
})

export type BackupVaultList = Static<typeof BackupVaultListSchema>

export const ListBackupVaultsOutputSchema = Type.Object(
  {
    BackupVaultList: Type.Optional(
      Type.Intersect([
        BackupVaultListSchema,
        Type.Any({
          description:
            'An array of backup vault list members containing vault metadata, including Amazon Resource Name (ARN), display name, creation date, number of saved recovery points, and encryption information if the resources saved in the backup vault are encrypted.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The next item following a partial list of returned items. For example, if a request is made to return <code>maxResults</code> number of items, <code>NextToken</code> allows you to return more items in your list starting at the location pointed to by the next token.',
        }),
      ]),
    ),
  },
  { ref: 'ListBackupVaultsOutput' },
)

export type ListBackupVaultsOutput = Static<typeof ListBackupVaultsOutputSchema>

export const CopyJobsListSchema = Type.Array(CopyJobSchema, { ref: 'CopyJobsList' })

export type CopyJobsList = Static<typeof CopyJobsListSchema>

export const ListCopyJobsOutputSchema = Type.Object(
  {
    CopyJobs: Type.Optional(
      Type.Intersect([
        CopyJobsListSchema,
        Type.Any({
          description:
            'An array of structures containing metadata about your copy jobs returned in JSON format. ',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The next item following a partial list of returned items. For example, if a request is made to return maxResults number of items, NextToken allows you to return more items in your list starting at the location pointed to by the next token. ',
        }),
      ]),
    ),
  },
  { ref: 'ListCopyJobsOutput' },
)

export type ListCopyJobsOutput = Static<typeof ListCopyJobsOutputSchema>

export const FrameworkSchema = Type.Object(
  {
    FrameworkName: Type.Optional(
      Type.Intersect([
        FrameworkNameSchema,
        Type.Any({
          description:
            'The unique name of a framework. This name is between 1 and 256 characters, starting with a letter, and consisting of letters (a-z, A-Z), numbers (0-9), and underscores (_).',
        }),
      ]),
    ),
    FrameworkArn: Type.Optional(
      Type.Intersect([
        ARNSchema,
        Type.Any({
          description:
            'An Amazon Resource Name (ARN) that uniquely identifies a resource. The format of the ARN depends on the resource type.',
        }),
      ]),
    ),
    FrameworkDescription: Type.Optional(
      Type.Intersect([
        FrameworkDescriptionSchema,
        Type.Any({
          description: 'An optional description of the framework with a maximum 1,024 characters.',
        }),
      ]),
    ),
    NumberOfControls: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({ description: 'The number of controls contained by the framework.' }),
      ]),
    ),
    CreationTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description:
            'The date and time that a framework is created, in ISO 8601 representation. The value of <code>CreationTime</code> is accurate to milliseconds. For example, 2020-07-10T15:00:00.000-08:00 represents the 10th of July 2020 at 3:00 PM 8 hours behind UTC.',
        }),
      ]),
    ),
    DeploymentStatus: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>The deployment status of a framework. The statuses are:</p> <p> <code>CREATE_IN_PROGRESS | UPDATE_IN_PROGRESS | DELETE_IN_PROGRESS | COMPLETED | FAILED</code> </p>',
        }),
      ]),
    ),
  },
  {
    ref: 'Framework',
    description:
      'Contains detailed information about a framework. Frameworks contain controls, which evaluate and report on your backup events and resources. Frameworks generate daily compliance results.',
  },
)

export type Framework = Static<typeof FrameworkSchema>

export const FrameworkListSchema = Type.Array(FrameworkSchema, { ref: 'FrameworkList' })

export type FrameworkList = Static<typeof FrameworkListSchema>

export const ListFrameworksOutputSchema = Type.Object(
  {
    Frameworks: Type.Optional(
      Type.Intersect([
        FrameworkListSchema,
        Type.Any({
          description:
            'A list of frameworks with details for each framework, including the framework name, Amazon Resource Name (ARN), description, number of controls, creation time, and deployment status.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'An identifier that was returned from the previous call to this operation, which can be used to return the next set of items in the list.',
        }),
      ]),
    ),
  },
  { ref: 'ListFrameworksOutput' },
)

export type ListFrameworksOutput = Static<typeof ListFrameworksOutputSchema>

export const LegalHoldSchema = Type.Object(
  {
    Title: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'This is the title of a legal hold.' }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        LegalHoldStatusSchema,
        Type.Any({
          description:
            'This is the status of the legal hold. Statuses can be <code>ACTIVE</code>, <code>CREATING</code>, <code>CANCELED</code>, and <code>CANCELING</code>.',
        }),
      ]),
    ),
    Description: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'This is the description of a legal hold.' }),
      ]),
    ),
    LegalHoldId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'ID of specific legal hold on one or more recovery points.' }),
      ]),
    ),
    LegalHoldArn: Type.Optional(
      Type.Intersect([
        ARNSchema,
        Type.Any({
          description:
            'This is an Amazon Resource Number (ARN) that uniquely identifies the legal hold; for example, <code>arn:aws:backup:us-east-1:123456789012:recovery-point:1EB3B5E7-9EB0-435A-A80B-108B488B0D45</code>.',
        }),
      ]),
    ),
    CreationDate: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'This is the time in number format when legal hold was created.' }),
      ]),
    ),
    CancellationDate: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description: 'This is the time in number format when legal hold was cancelled.',
        }),
      ]),
    ),
  },
  {
    ref: 'LegalHold',
    description:
      'A legal hold is an administrative tool that helps prevent backups from being deleted while under a hold. While the hold is in place, backups under a hold cannot be deleted and lifecycle policies that would alter the backup status (such as transition to cold storage) are delayed until the legal hold is removed. A backup can have more than one legal hold. Legal holds are applied to one or more backups (also known as recovery points). These backups can be filtered by resource types and by resource IDs.',
  },
)

export type LegalHold = Static<typeof LegalHoldSchema>

export const LegalHoldsListSchema = Type.Array(LegalHoldSchema, { ref: 'LegalHoldsList' })

export type LegalHoldsList = Static<typeof LegalHoldsListSchema>

export const ListLegalHoldsOutputSchema = Type.Object(
  {
    NextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The next item following a partial list of returned resources. For example, if a request is made to return <code>maxResults</code> number of resources, <code>NextToken</code> allows you to return more items in your list starting at the location pointed to by the next token.',
        }),
      ]),
    ),
    LegalHolds: Type.Optional(
      Type.Intersect([
        LegalHoldsListSchema,
        Type.Any({
          description: 'This is an array of returned legal holds, both active and previous.',
        }),
      ]),
    ),
  },
  { ref: 'ListLegalHoldsOutput' },
)

export type ListLegalHoldsOutput = Static<typeof ListLegalHoldsOutputSchema>

export const ProtectedResourceSchema = Type.Object(
  {
    ResourceArn: Type.Optional(
      Type.Intersect([
        ARNSchema,
        Type.Any({
          description:
            'An Amazon Resource Name (ARN) that uniquely identifies a resource. The format of the ARN depends on the resource type.',
        }),
      ]),
    ),
    ResourceType: Type.Optional(
      Type.Intersect([
        ResourceTypeSchema,
        Type.Any({
          description:
            'The type of Amazon Web Services resource; for example, an Amazon Elastic Block Store (Amazon EBS) volume or an Amazon Relational Database Service (Amazon RDS) database. For Windows Volume Shadow Copy Service (VSS) backups, the only supported resource type is Amazon EC2.',
        }),
      ]),
    ),
    LastBackupTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description:
            'The date and time a resource was last backed up, in Unix format and Coordinated Universal Time (UTC). The value of <code>LastBackupTime</code> is accurate to milliseconds. For example, the value 1516925490.087 represents Friday, January 26, 2018 12:11:30.087 AM.',
        }),
      ]),
    ),
    ResourceName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'This is the non-unique name of the resource that belongs to the specified backup.',
        }),
      ]),
    ),
  },
  {
    ref: 'ProtectedResource',
    description: 'A structure that contains information about a backed-up resource.',
  },
)

export type ProtectedResource = Static<typeof ProtectedResourceSchema>

export const ProtectedResourcesListSchema = Type.Array(ProtectedResourceSchema, {
  ref: 'ProtectedResourcesList',
})

export type ProtectedResourcesList = Static<typeof ProtectedResourcesListSchema>

export const ListProtectedResourcesOutputSchema = Type.Object(
  {
    Results: Type.Optional(
      Type.Intersect([
        ProtectedResourcesListSchema,
        Type.Any({
          description:
            'An array of resources successfully backed up by Backup including the time the resource was saved, an Amazon Resource Name (ARN) of the resource, and a resource type.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The next item following a partial list of returned items. For example, if a request is made to return <code>maxResults</code> number of items, <code>NextToken</code> allows you to return more items in your list starting at the location pointed to by the next token.',
        }),
      ]),
    ),
  },
  { ref: 'ListProtectedResourcesOutput' },
)

export type ListProtectedResourcesOutput = Static<typeof ListProtectedResourcesOutputSchema>

export const RecoveryPointByBackupVaultSchema = Type.Object(
  {
    RecoveryPointArn: Type.Optional(
      Type.Intersect([
        ARNSchema,
        Type.Any({
          description:
            'An Amazon Resource Name (ARN) that uniquely identifies a recovery point; for example, <code>arn:aws:backup:us-east-1:123456789012:recovery-point:1EB3B5E7-9EB0-435A-A80B-108B488B0D45</code>.',
        }),
      ]),
    ),
    BackupVaultName: Type.Optional(
      Type.Intersect([
        BackupVaultNameSchema,
        Type.Any({
          description:
            'The name of a logical container where backups are stored. Backup vaults are identified by names that are unique to the account used to create them and the Amazon Web Services Region where they are created. They consist of lowercase letters, numbers, and hyphens.',
        }),
      ]),
    ),
    BackupVaultArn: Type.Optional(
      Type.Intersect([
        ARNSchema,
        Type.Any({
          description:
            'An ARN that uniquely identifies a backup vault; for example, <code>arn:aws:backup:us-east-1:123456789012:vault:aBackupVault</code>.',
        }),
      ]),
    ),
    SourceBackupVaultArn: Type.Optional(
      Type.Intersect([
        ARNSchema,
        Type.Any({
          description:
            'The backup vault where the recovery point was originally copied from. If the recovery point is restored to the same account this value will be <code>null</code>.',
        }),
      ]),
    ),
    ResourceArn: Type.Optional(
      Type.Intersect([
        ARNSchema,
        Type.Any({
          description:
            'An ARN that uniquely identifies a resource. The format of the ARN depends on the resource type.',
        }),
      ]),
    ),
    ResourceType: Type.Optional(
      Type.Intersect([
        ResourceTypeSchema,
        Type.Any({
          description:
            'The type of Amazon Web Services resource saved as a recovery point; for example, an Amazon Elastic Block Store (Amazon EBS) volume or an Amazon Relational Database Service (Amazon RDS) database. For Windows Volume Shadow Copy Service (VSS) backups, the only supported resource type is Amazon EC2.',
        }),
      ]),
    ),
    CreatedBy: Type.Optional(
      Type.Intersect([
        RecoveryPointCreatorSchema,
        Type.Any({
          description:
            'Contains identifying information about the creation of a recovery point, including the <code>BackupPlanArn</code>, <code>BackupPlanId</code>, <code>BackupPlanVersion</code>, and <code>BackupRuleId</code> of the backup plan that is used to create it.',
        }),
      ]),
    ),
    IamRoleArn: Type.Optional(
      Type.Intersect([
        IAMRoleArnSchema,
        Type.Any({
          description:
            'Specifies the IAM role ARN used to create the target recovery point; for example, <code>arn:aws:iam::123456789012:role/S3Access</code>.',
        }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        RecoveryPointStatusSchema,
        Type.Any({ description: 'A status code specifying the state of the recovery point.' }),
      ]),
    ),
    StatusMessage: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: 'A message explaining the reason of the recovery point deletion failure.',
        }),
      ]),
    ),
    CreationDate: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description:
            'The date and time a recovery point is created, in Unix format and Coordinated Universal Time (UTC). The value of <code>CreationDate</code> is accurate to milliseconds. For example, the value 1516925490.087 represents Friday, January 26, 2018 12:11:30.087 AM.',
        }),
      ]),
    ),
    CompletionDate: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description:
            'The date and time a job to restore a recovery point is completed, in Unix format and Coordinated Universal Time (UTC). The value of <code>CompletionDate</code> is accurate to milliseconds. For example, the value 1516925490.087 represents Friday, January 26, 2018 12:11:30.087 AM.',
        }),
      ]),
    ),
    BackupSizeInBytes: Type.Optional(
      Type.Intersect([LongSchema, Type.Any({ description: 'The size, in bytes, of a backup.' })]),
    ),
    CalculatedLifecycle: Type.Optional(
      Type.Intersect([
        CalculatedLifecycleSchema,
        Type.Any({
          description:
            'A <code>CalculatedLifecycle</code> object containing <code>DeleteAt</code> and <code>MoveToColdStorageAt</code> timestamps.',
        }),
      ]),
    ),
    Lifecycle: Type.Optional(
      Type.Intersect([
        LifecycleSchema,
        Type.Any({
          description:
            '<p>The lifecycle defines when a protected resource is transitioned to cold storage and when it expires. Backup transitions and expires backups automatically according to the lifecycle that you define. </p> <p>Backups transitioned to cold storage must be stored in cold storage for a minimum of 90 days. Therefore, the “retention” setting must be 90 days greater than the “transition to cold after days” setting. The “transition to cold after days” setting cannot be changed after a backup has been transitioned to cold. </p> <p>Resource types that are able to be transitioned to cold storage are listed in the "Lifecycle to cold storage" section of the <a href="https://docs.aws.amazon.com/aws-backup/latest/devguide/whatisbackup.html#features-by-resource"> Feature availability by resource</a> table. Backup ignores this expression for other resource types.</p>',
        }),
      ]),
    ),
    EncryptionKeyArn: Type.Optional(
      Type.Intersect([
        ARNSchema,
        Type.Any({
          description:
            'The server-side encryption key that is used to protect your backups; for example, <code>arn:aws:kms:us-west-2:111122223333:key/1234abcd-12ab-34cd-56ef-1234567890ab</code>.',
        }),
      ]),
    ),
    IsEncrypted: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'A Boolean value that is returned as <code>TRUE</code> if the specified recovery point is encrypted, or <code>FALSE</code> if the recovery point is not encrypted.',
        }),
      ]),
    ),
    LastRestoreTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description:
            'The date and time a recovery point was last restored, in Unix format and Coordinated Universal Time (UTC). The value of <code>LastRestoreTime</code> is accurate to milliseconds. For example, the value 1516925490.087 represents Friday, January 26, 2018 12:11:30.087 AM.',
        }),
      ]),
    ),
    ParentRecoveryPointArn: Type.Optional(
      Type.Intersect([
        ARNSchema,
        Type.Any({
          description:
            'This is the Amazon Resource Name (ARN) of the parent (composite) recovery point.',
        }),
      ]),
    ),
    CompositeMemberIdentifier: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'This is the identifier of a resource within a composite group, such as nested (child) recovery point belonging to a composite (parent) stack. The ID is transferred from the <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/resources-section-structure.html#resources-section-structure-syntax"> logical ID</a> within a stack.',
        }),
      ]),
    ),
    IsParent: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'This is a boolean value indicating this is a parent (composite) recovery point.',
        }),
      ]),
    ),
    ResourceName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'This is the non-unique name of the resource that belongs to the specified backup.',
        }),
      ]),
    ),
  },
  {
    ref: 'RecoveryPointByBackupVault',
    description:
      'Contains detailed information about the recovery points stored in a backup vault.',
  },
)

export type RecoveryPointByBackupVault = Static<typeof RecoveryPointByBackupVaultSchema>

export const RecoveryPointByBackupVaultListSchema = Type.Array(RecoveryPointByBackupVaultSchema, {
  ref: 'RecoveryPointByBackupVaultList',
})

export type RecoveryPointByBackupVaultList = Static<typeof RecoveryPointByBackupVaultListSchema>

export const ListRecoveryPointsByBackupVaultOutputSchema = Type.Object(
  {
    NextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The next item following a partial list of returned items. For example, if a request is made to return <code>maxResults</code> number of items, <code>NextToken</code> allows you to return more items in your list starting at the location pointed to by the next token.',
        }),
      ]),
    ),
    RecoveryPoints: Type.Optional(
      Type.Intersect([
        RecoveryPointByBackupVaultListSchema,
        Type.Any({
          description:
            'An array of objects that contain detailed information about recovery points saved in a backup vault.',
        }),
      ]),
    ),
  },
  { ref: 'ListRecoveryPointsByBackupVaultOutput' },
)

export type ListRecoveryPointsByBackupVaultOutput = Static<
  typeof ListRecoveryPointsByBackupVaultOutputSchema
>

export const RecoveryPointMemberSchema = Type.Object(
  {
    RecoveryPointArn: Type.Optional(
      Type.Intersect([
        ARNSchema,
        Type.Any({
          description:
            'This is the Amazon Resource Name (ARN) of the parent (composite) recovery point.',
        }),
      ]),
    ),
  },
  {
    ref: 'RecoveryPointMember',
    description:
      'This is a recovery point which is a child (nested) recovery point of a parent (composite) recovery point. These recovery points can be disassociated from their parent (composite) recovery point, in which case they will no longer be a member.',
  },
)

export type RecoveryPointMember = Static<typeof RecoveryPointMemberSchema>

export const RecoveryPointsListSchema = Type.Array(RecoveryPointMemberSchema, {
  ref: 'RecoveryPointsList',
})

export type RecoveryPointsList = Static<typeof RecoveryPointsListSchema>

export const ListRecoveryPointsByLegalHoldOutputSchema = Type.Object(
  {
    RecoveryPoints: Type.Optional(
      Type.Intersect([
        RecoveryPointsListSchema,
        Type.Any({
          description:
            'This is a list of the recovery points returned by <code>ListRecoveryPointsByLegalHold</code>.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'This return is the next item following a partial list of returned resources.',
        }),
      ]),
    ),
  },
  { ref: 'ListRecoveryPointsByLegalHoldOutput' },
)

export type ListRecoveryPointsByLegalHoldOutput = Static<
  typeof ListRecoveryPointsByLegalHoldOutputSchema
>

export const RecoveryPointByResourceSchema = Type.Object(
  {
    RecoveryPointArn: Type.Optional(
      Type.Intersect([
        ARNSchema,
        Type.Any({
          description:
            'An Amazon Resource Name (ARN) that uniquely identifies a recovery point; for example, <code>arn:aws:backup:us-east-1:123456789012:recovery-point:1EB3B5E7-9EB0-435A-A80B-108B488B0D45</code>.',
        }),
      ]),
    ),
    CreationDate: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description:
            'The date and time a recovery point is created, in Unix format and Coordinated Universal Time (UTC). The value of <code>CreationDate</code> is accurate to milliseconds. For example, the value 1516925490.087 represents Friday, January 26, 2018 12:11:30.087 AM.',
        }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        RecoveryPointStatusSchema,
        Type.Any({ description: 'A status code specifying the state of the recovery point.' }),
      ]),
    ),
    StatusMessage: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: 'A message explaining the reason of the recovery point deletion failure.',
        }),
      ]),
    ),
    EncryptionKeyArn: Type.Optional(
      Type.Intersect([
        ARNSchema,
        Type.Any({
          description:
            'The server-side encryption key that is used to protect your backups; for example, <code>arn:aws:kms:us-west-2:111122223333:key/1234abcd-12ab-34cd-56ef-1234567890ab</code>.',
        }),
      ]),
    ),
    BackupSizeBytes: Type.Optional(
      Type.Intersect([LongSchema, Type.Any({ description: 'The size, in bytes, of a backup.' })]),
    ),
    BackupVaultName: Type.Optional(
      Type.Intersect([
        BackupVaultNameSchema,
        Type.Any({
          description:
            'The name of a logical container where backups are stored. Backup vaults are identified by names that are unique to the account used to create them and the Amazon Web Services Region where they are created. They consist of lowercase letters, numbers, and hyphens.',
        }),
      ]),
    ),
    IsParent: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'This is a boolean value indicating this is a parent (composite) recovery point.',
        }),
      ]),
    ),
    ParentRecoveryPointArn: Type.Optional(
      Type.Intersect([
        ARNSchema,
        Type.Any({
          description:
            'This is the Amazon Resource Name (ARN) of the parent (composite) recovery point.',
        }),
      ]),
    ),
    ResourceName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'This is the non-unique name of the resource that belongs to the specified backup.',
        }),
      ]),
    ),
  },
  {
    ref: 'RecoveryPointByResource',
    description: 'Contains detailed information about a saved recovery point.',
  },
)

export type RecoveryPointByResource = Static<typeof RecoveryPointByResourceSchema>

export const RecoveryPointByResourceListSchema = Type.Array(RecoveryPointByResourceSchema, {
  ref: 'RecoveryPointByResourceList',
})

export type RecoveryPointByResourceList = Static<typeof RecoveryPointByResourceListSchema>

export const ListRecoveryPointsByResourceOutputSchema = Type.Object(
  {
    NextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The next item following a partial list of returned items. For example, if a request is made to return <code>maxResults</code> number of items, <code>NextToken</code> allows you to return more items in your list starting at the location pointed to by the next token.',
        }),
      ]),
    ),
    RecoveryPoints: Type.Optional(
      Type.Intersect([
        RecoveryPointByResourceListSchema,
        Type.Any({
          description:
            '<p>An array of objects that contain detailed information about recovery points of the specified resource type.</p> <note> <p>Only Amazon EFS and Amazon EC2 recovery points return BackupVaultName.</p> </note>',
        }),
      ]),
    ),
  },
  { ref: 'ListRecoveryPointsByResourceOutput' },
)

export type ListRecoveryPointsByResourceOutput = Static<
  typeof ListRecoveryPointsByResourceOutputSchema
>

export const ReportJobListSchema = Type.Array(ReportJobSchema, { ref: 'ReportJobList' })

export type ReportJobList = Static<typeof ReportJobListSchema>

export const ListReportJobsOutputSchema = Type.Object(
  {
    ReportJobs: Type.Optional(
      Type.Intersect([
        ReportJobListSchema,
        Type.Any({ description: 'Details about your report jobs in JSON format.' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'An identifier that was returned from the previous call to this operation, which can be used to return the next set of items in the list.',
        }),
      ]),
    ),
  },
  { ref: 'ListReportJobsOutput' },
)

export type ListReportJobsOutput = Static<typeof ListReportJobsOutputSchema>

export const ReportPlanListSchema = Type.Array(ReportPlanSchema, { ref: 'ReportPlanList' })

export type ReportPlanList = Static<typeof ReportPlanListSchema>

export const ListReportPlansOutputSchema = Type.Object(
  {
    ReportPlans: Type.Optional(
      Type.Intersect([
        ReportPlanListSchema,
        Type.Any({
          description:
            'A list of your report plans with detailed information for each plan. This information includes the Amazon Resource Name (ARN), report plan name, description, settings, delivery channel, deployment status, creation time, and last times the report plan attempted to and successfully ran.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'An identifier that was returned from the previous call to this operation, which can be used to return the next set of items in the list.',
        }),
      ]),
    ),
  },
  { ref: 'ListReportPlansOutput' },
)

export type ListReportPlansOutput = Static<typeof ListReportPlansOutputSchema>

export const RestoreJobsListMemberSchema = Type.Object(
  {
    AccountId: Type.Optional(
      Type.Intersect([
        AccountIdSchema,
        Type.Any({ description: 'The account ID that owns the restore job.' }),
      ]),
    ),
    RestoreJobId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'Uniquely identifies the job that restores a recovery point.' }),
      ]),
    ),
    RecoveryPointArn: Type.Optional(
      Type.Intersect([
        ARNSchema,
        Type.Any({
          description:
            'An ARN that uniquely identifies a recovery point; for example, <code>arn:aws:backup:us-east-1:123456789012:recovery-point:1EB3B5E7-9EB0-435A-A80B-108B488B0D45</code>.',
        }),
      ]),
    ),
    CreationDate: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description:
            'The date and time a restore job is created, in Unix format and Coordinated Universal Time (UTC). The value of <code>CreationDate</code> is accurate to milliseconds. For example, the value 1516925490.087 represents Friday, January 26, 2018 12:11:30.087 AM.',
        }),
      ]),
    ),
    CompletionDate: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description:
            'The date and time a job to restore a recovery point is completed, in Unix format and Coordinated Universal Time (UTC). The value of <code>CompletionDate</code> is accurate to milliseconds. For example, the value 1516925490.087 represents Friday, January 26, 2018 12:11:30.087 AM.',
        }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        RestoreJobStatusSchema,
        Type.Any({
          description:
            'A status code specifying the state of the job initiated by Backup to restore a recovery point.',
        }),
      ]),
    ),
    StatusMessage: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'A detailed message explaining the status of the job to restore a recovery point.',
        }),
      ]),
    ),
    PercentDone: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'Contains an estimated percentage complete of a job at the time the job status was queried.',
        }),
      ]),
    ),
    BackupSizeInBytes: Type.Optional(
      Type.Intersect([
        LongSchema,
        Type.Any({ description: 'The size, in bytes, of the restored resource.' }),
      ]),
    ),
    IamRoleArn: Type.Optional(
      Type.Intersect([
        IAMRoleArnSchema,
        Type.Any({
          description:
            'Specifies the IAM role ARN used to create the target recovery point; for example, <code>arn:aws:iam::123456789012:role/S3Access</code>.',
        }),
      ]),
    ),
    ExpectedCompletionTimeMinutes: Type.Optional(
      Type.Intersect([
        LongSchema,
        Type.Any({
          description:
            'The amount of time in minutes that a job restoring a recovery point is expected to take.',
        }),
      ]),
    ),
    CreatedResourceArn: Type.Optional(
      Type.Intersect([
        ARNSchema,
        Type.Any({
          description:
            'An Amazon Resource Name (ARN) that uniquely identifies a resource. The format of the ARN depends on the resource type.',
        }),
      ]),
    ),
    ResourceType: Type.Optional(
      Type.Intersect([
        ResourceTypeSchema,
        Type.Any({
          description:
            'The resource type of the listed restore jobs; for example, an Amazon Elastic Block Store (Amazon EBS) volume or an Amazon Relational Database Service (Amazon RDS) database. For Windows Volume Shadow Copy Service (VSS) backups, the only supported resource type is Amazon EC2.',
        }),
      ]),
    ),
  },
  { ref: 'RestoreJobsListMember', description: 'Contains metadata about a restore job.' },
)

export type RestoreJobsListMember = Static<typeof RestoreJobsListMemberSchema>

export const RestoreJobsListSchema = Type.Array(RestoreJobsListMemberSchema, {
  ref: 'RestoreJobsList',
})

export type RestoreJobsList = Static<typeof RestoreJobsListSchema>

export const ListRestoreJobsOutputSchema = Type.Object(
  {
    RestoreJobs: Type.Optional(
      Type.Intersect([
        RestoreJobsListSchema,
        Type.Any({
          description:
            'An array of objects that contain detailed information about jobs to restore saved resources.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The next item following a partial list of returned items. For example, if a request is made to return <code>maxResults</code> number of items, <code>NextToken</code> allows you to return more items in your list starting at the location pointed to by the next token.',
        }),
      ]),
    ),
  },
  { ref: 'ListRestoreJobsOutput' },
)

export type ListRestoreJobsOutput = Static<typeof ListRestoreJobsOutputSchema>

export const ListTagsOutputSchema = Type.Object(
  {
    NextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The next item following a partial list of returned items. For example, if a request is made to return <code>maxResults</code> number of items, <code>NextToken</code> allows you to return more items in your list starting at the location pointed to by the next token.',
        }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([
        TagsSchema,
        Type.Any({
          description:
            'To help organize your resources, you can assign your own metadata to the resources you create. Each tag is a key-value pair.',
        }),
      ]),
    ),
  },
  { ref: 'ListTagsOutput' },
)

export type ListTagsOutput = Static<typeof ListTagsOutputSchema>

export const StartBackupJobOutputSchema = Type.Object(
  {
    BackupJobId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'Uniquely identifies a request to Backup to back up a resource.' }),
      ]),
    ),
    RecoveryPointArn: Type.Optional(
      Type.Intersect([
        ARNSchema,
        Type.Any({
          description:
            '<p> <i>Note: This field is only returned for Amazon EFS and Advanced DynamoDB resources.</i> </p> <p>An ARN that uniquely identifies a recovery point; for example, <code>arn:aws:backup:us-east-1:123456789012:recovery-point:1EB3B5E7-9EB0-435A-A80B-108B488B0D45</code>.</p>',
        }),
      ]),
    ),
    CreationDate: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description:
            'The date and time that a backup job is created, in Unix format and Coordinated Universal Time (UTC). The value of <code>CreationDate</code> is accurate to milliseconds. For example, the value 1516925490.087 represents Friday, January 26, 2018 12:11:30.087 AM.',
        }),
      ]),
    ),
    IsParent: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'This is a returned boolean value indicating this is a parent (composite) backup job.',
        }),
      ]),
    ),
  },
  { ref: 'StartBackupJobOutput' },
)

export type StartBackupJobOutput = Static<typeof StartBackupJobOutputSchema>

export const StartCopyJobOutputSchema = Type.Object(
  {
    CopyJobId: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'Uniquely identifies a copy job.' })]),
    ),
    CreationDate: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description:
            'The date and time that a copy job is created, in Unix format and Coordinated Universal Time (UTC). The value of <code>CreationDate</code> is accurate to milliseconds. For example, the value 1516925490.087 represents Friday, January 26, 2018 12:11:30.087 AM.',
        }),
      ]),
    ),
    IsParent: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'This is a returned boolean value indicating this is a parent (composite) copy job.',
        }),
      ]),
    ),
  },
  { ref: 'StartCopyJobOutput' },
)

export type StartCopyJobOutput = Static<typeof StartCopyJobOutputSchema>

export const StartReportJobOutputSchema = Type.Object(
  {
    ReportJobId: Type.Optional(
      Type.Intersect([
        ReportJobIdSchema,
        Type.Any({
          description:
            'The identifier of the report job. A unique, randomly generated, Unicode, UTF-8 encoded string that is at most 1,024 bytes long. The report job ID cannot be edited.',
        }),
      ]),
    ),
  },
  { ref: 'StartReportJobOutput' },
)

export type StartReportJobOutput = Static<typeof StartReportJobOutputSchema>

export const RestoreJobIdSchema = Type.String({ ref: 'RestoreJobId' })

export type RestoreJobId = Static<typeof RestoreJobIdSchema>

export const StartRestoreJobOutputSchema = Type.Object(
  {
    RestoreJobId: Type.Optional(
      Type.Intersect([
        RestoreJobIdSchema,
        Type.Any({ description: 'Uniquely identifies the job that restores a recovery point.' }),
      ]),
    ),
  },
  { ref: 'StartRestoreJobOutput' },
)

export type StartRestoreJobOutput = Static<typeof StartRestoreJobOutputSchema>

export const UpdateBackupPlanOutputSchema = Type.Object(
  {
    BackupPlanId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'Uniquely identifies a backup plan.' }),
      ]),
    ),
    BackupPlanArn: Type.Optional(
      Type.Intersect([
        ARNSchema,
        Type.Any({
          description:
            'An Amazon Resource Name (ARN) that uniquely identifies a backup plan; for example, <code>arn:aws:backup:us-east-1:123456789012:plan:8F81F553-3A74-4A3F-B93D-B3360DC80C50</code>.',
        }),
      ]),
    ),
    CreationDate: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description:
            'The date and time a backup plan is created, in Unix format and Coordinated Universal Time (UTC). The value of <code>CreationDate</code> is accurate to milliseconds. For example, the value 1516925490.087 represents Friday, January 26, 2018 12:11:30.087 AM.',
        }),
      ]),
    ),
    VersionId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'Unique, randomly generated, Unicode, UTF-8 encoded strings that are at most 1,024 bytes long. Version Ids cannot be edited.',
        }),
      ]),
    ),
    AdvancedBackupSettings: Type.Optional(
      Type.Intersect([
        AdvancedBackupSettingsSchema,
        Type.Any({
          description: 'Contains a list of <code>BackupOptions</code> for each resource type.',
        }),
      ]),
    ),
  },
  { ref: 'UpdateBackupPlanOutput' },
)

export type UpdateBackupPlanOutput = Static<typeof UpdateBackupPlanOutputSchema>

export const UpdateFrameworkOutputSchema = Type.Object(
  {
    FrameworkName: Type.Optional(
      Type.Intersect([
        FrameworkNameSchema,
        Type.Any({
          description:
            'The unique name of a framework. This name is between 1 and 256 characters, starting with a letter, and consisting of letters (a-z, A-Z), numbers (0-9), and underscores (_).',
        }),
      ]),
    ),
    FrameworkArn: Type.Optional(
      Type.Intersect([
        ARNSchema,
        Type.Any({
          description:
            'An Amazon Resource Name (ARN) that uniquely identifies a resource. The format of the ARN depends on the resource type.',
        }),
      ]),
    ),
    CreationTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description:
            'The date and time that a framework is created, in ISO 8601 representation. The value of <code>CreationTime</code> is accurate to milliseconds. For example, 2020-07-10T15:00:00.000-08:00 represents the 10th of July 2020 at 3:00 PM 8 hours behind UTC.',
        }),
      ]),
    ),
  },
  { ref: 'UpdateFrameworkOutput' },
)

export type UpdateFrameworkOutput = Static<typeof UpdateFrameworkOutputSchema>

export const UpdateRecoveryPointLifecycleOutputSchema = Type.Object(
  {
    BackupVaultArn: Type.Optional(
      Type.Intersect([
        ARNSchema,
        Type.Any({
          description:
            'An ARN that uniquely identifies a backup vault; for example, <code>arn:aws:backup:us-east-1:123456789012:vault:aBackupVault</code>.',
        }),
      ]),
    ),
    RecoveryPointArn: Type.Optional(
      Type.Intersect([
        ARNSchema,
        Type.Any({
          description:
            'An Amazon Resource Name (ARN) that uniquely identifies a recovery point; for example, <code>arn:aws:backup:us-east-1:123456789012:recovery-point:1EB3B5E7-9EB0-435A-A80B-108B488B0D45</code>.',
        }),
      ]),
    ),
    Lifecycle: Type.Optional(
      Type.Intersect([
        LifecycleSchema,
        Type.Any({
          description:
            '<p>The lifecycle defines when a protected resource is transitioned to cold storage and when it expires. Backup transitions and expires backups automatically according to the lifecycle that you define.</p> <p>Backups transitioned to cold storage must be stored in cold storage for a minimum of 90 days. Therefore, the “retention” setting must be 90 days greater than the “transition to cold after days” setting. The “transition to cold after days” setting cannot be changed after a backup has been transitioned to cold.</p> <p>Resource types that are able to be transitioned to cold storage are listed in the "Lifecycle to cold storage" section of the <a href="https://docs.aws.amazon.com/aws-backup/latest/devguide/whatisbackup.html#features-by-resource"> Feature availability by resource</a> table. Backup ignores this expression for other resource types.</p>',
        }),
      ]),
    ),
    CalculatedLifecycle: Type.Optional(
      Type.Intersect([
        CalculatedLifecycleSchema,
        Type.Any({
          description:
            'A <code>CalculatedLifecycle</code> object containing <code>DeleteAt</code> and <code>MoveToColdStorageAt</code> timestamps.',
        }),
      ]),
    ),
  },
  { ref: 'UpdateRecoveryPointLifecycleOutput' },
)

export type UpdateRecoveryPointLifecycleOutput = Static<
  typeof UpdateRecoveryPointLifecycleOutputSchema
>

export const UpdateReportPlanOutputSchema = Type.Object(
  {
    ReportPlanName: Type.Optional(
      Type.Intersect([
        ReportPlanNameSchema,
        Type.Any({ description: 'The unique name of the report plan.' }),
      ]),
    ),
    ReportPlanArn: Type.Optional(
      Type.Intersect([
        ARNSchema,
        Type.Any({
          description:
            'An Amazon Resource Name (ARN) that uniquely identifies a resource. The format of the ARN depends on the resource type.',
        }),
      ]),
    ),
    CreationTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description:
            'The date and time that a report plan is created, in Unix format and Coordinated Universal Time (UTC). The value of <code>CreationTime</code> is accurate to milliseconds. For example, the value 1516925490.087 represents Friday, January 26, 2018 12:11:30.087 AM.',
        }),
      ]),
    ),
  },
  { ref: 'UpdateReportPlanOutput' },
)

export type UpdateReportPlanOutput = Static<typeof UpdateReportPlanOutputSchema>

export const BackupOptionKeySchema = Type.String({
  ref: 'BackupOptionKey',
  pattern: '^[a-zA-Z0-9\\-\\_\\.]{1,50}$',
})

export type BackupOptionKey = Static<typeof BackupOptionKeySchema>

export const BackupPlanInputSchema = Type.Object(
  {
    BackupPlanName: Type.Intersect([
      BackupPlanNameSchema,
      Type.Any({
        description:
          "The display name of a backup plan. Must contain 1 to 50 alphanumeric or '-_.' characters.",
      }),
    ]),
    Rules: Type.Intersect([
      BackupRulesInputSchema,
      Type.Any({
        description:
          'An array of <code>BackupRule</code> objects, each of which specifies a scheduled task that is used to back up a selection of resources.',
      }),
    ]),
    AdvancedBackupSettings: Type.Optional(
      Type.Intersect([
        AdvancedBackupSettingsSchema,
        Type.Any({
          description:
            'Specifies a list of <code>BackupOptions</code> for each resource type. These settings are only available for Windows Volume Shadow Copy Service (VSS) backup jobs.',
        }),
      ]),
    ),
  },
  {
    ref: 'BackupPlanInput',
    description:
      'Contains an optional backup plan display name and an array of <code>BackupRule</code> objects, each of which specifies a backup rule. Each rule in a backup plan is a separate scheduled task. ',
  },
)

export type BackupPlanInput = Static<typeof BackupPlanInputSchema>

export const CancelLegalHoldInputSchema = Type.Object({}, { ref: 'CancelLegalHoldInput' })

export type CancelLegalHoldInput = Static<typeof CancelLegalHoldInputSchema>

export const CreateBackupPlanInputSchema = Type.Object(
  {
    BackupPlan: Type.Intersect([
      BackupPlanInputSchema,
      Type.Any({
        description:
          'Specifies the body of a backup plan. Includes a <code>BackupPlanName</code> and one or more sets of <code>Rules</code>.',
      }),
    ]),
    BackupPlanTags: Type.Optional(
      Type.Intersect([
        TagsSchema,
        Type.Any({
          description:
            'To help organize your resources, you can assign your own metadata to the resources that you create. Each tag is a key-value pair. The specified tags are assigned to all backups created with this plan.',
        }),
      ]),
    ),
    CreatorRequestId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            "<p>Identifies the request and allows failed requests to be retried without the risk of running the operation twice. If the request includes a <code>CreatorRequestId</code> that matches an existing backup plan, that plan is returned. This parameter is optional.</p> <p>If used, this parameter must contain 1 to 50 alphanumeric or '-_.' characters.</p>",
        }),
      ]),
    ),
  },
  { ref: 'CreateBackupPlanInput' },
)

export type CreateBackupPlanInput = Static<typeof CreateBackupPlanInputSchema>

export const CreateBackupSelectionInputSchema = Type.Object(
  {
    BackupSelection: Type.Intersect([
      BackupSelectionSchema,
      Type.Any({
        description:
          'Specifies the body of a request to assign a set of resources to a backup plan.',
      }),
    ]),
    CreatorRequestId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            "<p>A unique string that identifies the request and allows failed requests to be retried without the risk of running the operation twice. This parameter is optional.</p> <p>If used, this parameter must contain 1 to 50 alphanumeric or '-_.' characters.</p>",
        }),
      ]),
    ),
  },
  { ref: 'CreateBackupSelectionInput' },
)

export type CreateBackupSelectionInput = Static<typeof CreateBackupSelectionInputSchema>

export const CreateBackupVaultInputSchema = Type.Object(
  {
    BackupVaultTags: Type.Optional(
      Type.Intersect([
        TagsSchema,
        Type.Any({
          description:
            'Metadata that you can assign to help organize the resources that you create. Each tag is a key-value pair.',
        }),
      ]),
    ),
    EncryptionKeyArn: Type.Optional(
      Type.Intersect([
        ARNSchema,
        Type.Any({
          description:
            'The server-side encryption key that is used to protect your backups; for example, <code>arn:aws:kms:us-west-2:111122223333:key/1234abcd-12ab-34cd-56ef-1234567890ab</code>.',
        }),
      ]),
    ),
    CreatorRequestId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            "<p>A unique string that identifies the request and allows failed requests to be retried without the risk of running the operation twice. This parameter is optional.</p> <p>If used, this parameter must contain 1 to 50 alphanumeric or '-_.' characters.</p>",
        }),
      ]),
    ),
  },
  { ref: 'CreateBackupVaultInput' },
)

export type CreateBackupVaultInput = Static<typeof CreateBackupVaultInputSchema>

export const CreateFrameworkInputSchema = Type.Object(
  {
    FrameworkName: Type.Intersect([
      FrameworkNameSchema,
      Type.Any({
        description:
          'The unique name of the framework. The name must be between 1 and 256 characters, starting with a letter, and consisting of letters (a-z, A-Z), numbers (0-9), and underscores (_).',
      }),
    ]),
    FrameworkDescription: Type.Optional(
      Type.Intersect([
        FrameworkDescriptionSchema,
        Type.Any({
          description:
            'An optional description of the framework with a maximum of 1,024 characters.',
        }),
      ]),
    ),
    FrameworkControls: Type.Intersect([
      FrameworkControlsSchema,
      Type.Any({
        description:
          'A list of the controls that make up the framework. Each control in the list has a name, input parameters, and scope.',
      }),
    ]),
    IdempotencyToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'A customer-chosen string that you can use to distinguish between otherwise identical calls to <code>CreateFrameworkInput</code>. Retrying a successful request with the same idempotency token results in a success message with no action taken.',
        }),
      ]),
    ),
    FrameworkTags: Type.Optional(
      Type.Intersect([
        StringMapSchema,
        Type.Any({
          description:
            'Metadata that you can assign to help organize the frameworks that you create. Each tag is a key-value pair.',
        }),
      ]),
    ),
  },
  { ref: 'CreateFrameworkInput' },
)

export type CreateFrameworkInput = Static<typeof CreateFrameworkInputSchema>

export const CreateLegalHoldInputSchema = Type.Object(
  {
    Title: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'This is the string title of the legal hold.' }),
    ]),
    Description: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'This is the string description of the legal hold.' }),
    ]),
    IdempotencyToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'This is a user-chosen string used to distinguish between otherwise identical calls. Retrying a successful request with the same idempotency token results in a success message with no action taken.',
        }),
      ]),
    ),
    RecoveryPointSelection: Type.Optional(
      Type.Intersect([
        RecoveryPointSelectionSchema,
        Type.Any({
          description:
            'This specifies criteria to assign a set of resources, such as resource types or backup vaults.',
        }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([
        TagsSchema,
        Type.Any({
          description:
            'Optional tags to include. A tag is a key-value pair you can use to manage, filter, and search for your resources. Allowed characters include UTF-8 letters, numbers, spaces, and the following characters: + - = . _ : /. ',
        }),
      ]),
    ),
  },
  { ref: 'CreateLegalHoldInput' },
)

export type CreateLegalHoldInput = Static<typeof CreateLegalHoldInputSchema>

export const CreateReportPlanInputSchema = Type.Object(
  {
    ReportPlanName: Type.Intersect([
      ReportPlanNameSchema,
      Type.Any({
        description:
          'The unique name of the report plan. The name must be between 1 and 256 characters, starting with a letter, and consisting of letters (a-z, A-Z), numbers (0-9), and underscores (_).',
      }),
    ]),
    ReportPlanDescription: Type.Optional(
      Type.Intersect([
        ReportPlanDescriptionSchema,
        Type.Any({
          description:
            'An optional description of the report plan with a maximum of 1,024 characters.',
        }),
      ]),
    ),
    ReportDeliveryChannel: Type.Intersect([
      ReportDeliveryChannelSchema,
      Type.Any({
        description:
          'A structure that contains information about where and how to deliver your reports, specifically your Amazon S3 bucket name, S3 key prefix, and the formats of your reports.',
      }),
    ]),
    ReportSetting: Type.Intersect([
      ReportSettingSchema,
      Type.Any({
        description:
          '<p>Identifies the report template for the report. Reports are built using a report template. The report templates are:</p> <p> <code>RESOURCE_COMPLIANCE_REPORT | CONTROL_COMPLIANCE_REPORT | BACKUP_JOB_REPORT | COPY_JOB_REPORT | RESTORE_JOB_REPORT</code> </p> <p>If the report template is <code>RESOURCE_COMPLIANCE_REPORT</code> or <code>CONTROL_COMPLIANCE_REPORT</code>, this API resource also describes the report coverage by Amazon Web Services Regions and frameworks.</p>',
      }),
    ]),
    ReportPlanTags: Type.Optional(
      Type.Intersect([
        StringMapSchema,
        Type.Any({
          description:
            'Metadata that you can assign to help organize the report plans that you create. Each tag is a key-value pair.',
        }),
      ]),
    ),
    IdempotencyToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'A customer-chosen string that you can use to distinguish between otherwise identical calls to <code>CreateReportPlanInput</code>. Retrying a successful request with the same idempotency token results in a success message with no action taken.',
        }),
      ]),
    ),
  },
  { ref: 'CreateReportPlanInput' },
)

export type CreateReportPlanInput = Static<typeof CreateReportPlanInputSchema>

export const DeleteBackupPlanInputSchema = Type.Object({}, { ref: 'DeleteBackupPlanInput' })

export type DeleteBackupPlanInput = Static<typeof DeleteBackupPlanInputSchema>

export const DeleteBackupSelectionInputSchema = Type.Object(
  {},
  { ref: 'DeleteBackupSelectionInput' },
)

export type DeleteBackupSelectionInput = Static<typeof DeleteBackupSelectionInputSchema>

export const DeleteBackupVaultAccessPolicyInputSchema = Type.Object(
  {},
  { ref: 'DeleteBackupVaultAccessPolicyInput' },
)

export type DeleteBackupVaultAccessPolicyInput = Static<
  typeof DeleteBackupVaultAccessPolicyInputSchema
>

export const DeleteBackupVaultInputSchema = Type.Object({}, { ref: 'DeleteBackupVaultInput' })

export type DeleteBackupVaultInput = Static<typeof DeleteBackupVaultInputSchema>

export const DeleteBackupVaultLockConfigurationInputSchema = Type.Object(
  {},
  { ref: 'DeleteBackupVaultLockConfigurationInput' },
)

export type DeleteBackupVaultLockConfigurationInput = Static<
  typeof DeleteBackupVaultLockConfigurationInputSchema
>

export const DeleteBackupVaultNotificationsInputSchema = Type.Object(
  {},
  { ref: 'DeleteBackupVaultNotificationsInput' },
)

export type DeleteBackupVaultNotificationsInput = Static<
  typeof DeleteBackupVaultNotificationsInputSchema
>

export const DeleteFrameworkInputSchema = Type.Object({}, { ref: 'DeleteFrameworkInput' })

export type DeleteFrameworkInput = Static<typeof DeleteFrameworkInputSchema>

export const DeleteRecoveryPointInputSchema = Type.Object({}, { ref: 'DeleteRecoveryPointInput' })

export type DeleteRecoveryPointInput = Static<typeof DeleteRecoveryPointInputSchema>

export const DeleteReportPlanInputSchema = Type.Object({}, { ref: 'DeleteReportPlanInput' })

export type DeleteReportPlanInput = Static<typeof DeleteReportPlanInputSchema>

export const DescribeBackupJobInputSchema = Type.Object({}, { ref: 'DescribeBackupJobInput' })

export type DescribeBackupJobInput = Static<typeof DescribeBackupJobInputSchema>

export const DescribeBackupVaultInputSchema = Type.Object({}, { ref: 'DescribeBackupVaultInput' })

export type DescribeBackupVaultInput = Static<typeof DescribeBackupVaultInputSchema>

export const DescribeCopyJobInputSchema = Type.Object({}, { ref: 'DescribeCopyJobInput' })

export type DescribeCopyJobInput = Static<typeof DescribeCopyJobInputSchema>

export const DescribeFrameworkInputSchema = Type.Object({}, { ref: 'DescribeFrameworkInput' })

export type DescribeFrameworkInput = Static<typeof DescribeFrameworkInputSchema>

export const DescribeGlobalSettingsInputSchema = Type.Object(
  {},
  { ref: 'DescribeGlobalSettingsInput' },
)

export type DescribeGlobalSettingsInput = Static<typeof DescribeGlobalSettingsInputSchema>

export const DescribeProtectedResourceInputSchema = Type.Object(
  {},
  { ref: 'DescribeProtectedResourceInput' },
)

export type DescribeProtectedResourceInput = Static<typeof DescribeProtectedResourceInputSchema>

export const DescribeRecoveryPointInputSchema = Type.Object(
  {},
  { ref: 'DescribeRecoveryPointInput' },
)

export type DescribeRecoveryPointInput = Static<typeof DescribeRecoveryPointInputSchema>

export const DescribeRegionSettingsInputSchema = Type.Object(
  {},
  { ref: 'DescribeRegionSettingsInput' },
)

export type DescribeRegionSettingsInput = Static<typeof DescribeRegionSettingsInputSchema>

export const DescribeReportJobInputSchema = Type.Object({}, { ref: 'DescribeReportJobInput' })

export type DescribeReportJobInput = Static<typeof DescribeReportJobInputSchema>

export const DescribeReportPlanInputSchema = Type.Object({}, { ref: 'DescribeReportPlanInput' })

export type DescribeReportPlanInput = Static<typeof DescribeReportPlanInputSchema>

export const DescribeRestoreJobInputSchema = Type.Object({}, { ref: 'DescribeRestoreJobInput' })

export type DescribeRestoreJobInput = Static<typeof DescribeRestoreJobInputSchema>

export const DisassociateRecoveryPointFromParentInputSchema = Type.Object(
  {},
  { ref: 'DisassociateRecoveryPointFromParentInput' },
)

export type DisassociateRecoveryPointFromParentInput = Static<
  typeof DisassociateRecoveryPointFromParentInputSchema
>

export const DisassociateRecoveryPointInputSchema = Type.Object(
  {},
  { ref: 'DisassociateRecoveryPointInput' },
)

export type DisassociateRecoveryPointInput = Static<typeof DisassociateRecoveryPointInputSchema>

export const ExportBackupPlanTemplateInputSchema = Type.Object(
  {},
  { ref: 'ExportBackupPlanTemplateInput' },
)

export type ExportBackupPlanTemplateInput = Static<typeof ExportBackupPlanTemplateInputSchema>

export const GetBackupPlanFromJSONInputSchema = Type.Object(
  {
    BackupPlanTemplateJson: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'A customer-supplied backup plan document in JSON format.' }),
    ]),
  },
  { ref: 'GetBackupPlanFromJSONInput' },
)

export type GetBackupPlanFromJSONInput = Static<typeof GetBackupPlanFromJSONInputSchema>

export const GetBackupPlanFromTemplateInputSchema = Type.Object(
  {},
  { ref: 'GetBackupPlanFromTemplateInput' },
)

export type GetBackupPlanFromTemplateInput = Static<typeof GetBackupPlanFromTemplateInputSchema>

export const GetBackupPlanInputSchema = Type.Object({}, { ref: 'GetBackupPlanInput' })

export type GetBackupPlanInput = Static<typeof GetBackupPlanInputSchema>

export const GetBackupSelectionInputSchema = Type.Object({}, { ref: 'GetBackupSelectionInput' })

export type GetBackupSelectionInput = Static<typeof GetBackupSelectionInputSchema>

export const GetBackupVaultAccessPolicyInputSchema = Type.Object(
  {},
  { ref: 'GetBackupVaultAccessPolicyInput' },
)

export type GetBackupVaultAccessPolicyInput = Static<typeof GetBackupVaultAccessPolicyInputSchema>

export const GetBackupVaultNotificationsInputSchema = Type.Object(
  {},
  { ref: 'GetBackupVaultNotificationsInput' },
)

export type GetBackupVaultNotificationsInput = Static<typeof GetBackupVaultNotificationsInputSchema>

export const GetLegalHoldInputSchema = Type.Object({}, { ref: 'GetLegalHoldInput' })

export type GetLegalHoldInput = Static<typeof GetLegalHoldInputSchema>

export const GetRecoveryPointRestoreMetadataInputSchema = Type.Object(
  {},
  { ref: 'GetRecoveryPointRestoreMetadataInput' },
)

export type GetRecoveryPointRestoreMetadataInput = Static<
  typeof GetRecoveryPointRestoreMetadataInputSchema
>

export const GlobalSettingsNameSchema = Type.String({ ref: 'GlobalSettingsName' })

export type GlobalSettingsName = Static<typeof GlobalSettingsNameSchema>

export const MaxResultsSchema = Type.Integer({ ref: 'MaxResults', minimum: 1, maximum: 1000 })

export type MaxResults = Static<typeof MaxResultsSchema>

export const ListBackupJobsInputSchema = Type.Object({}, { ref: 'ListBackupJobsInput' })

export type ListBackupJobsInput = Static<typeof ListBackupJobsInputSchema>

export const ListBackupPlanTemplatesInputSchema = Type.Object(
  {},
  { ref: 'ListBackupPlanTemplatesInput' },
)

export type ListBackupPlanTemplatesInput = Static<typeof ListBackupPlanTemplatesInputSchema>

export const ListBackupPlanVersionsInputSchema = Type.Object(
  {},
  { ref: 'ListBackupPlanVersionsInput' },
)

export type ListBackupPlanVersionsInput = Static<typeof ListBackupPlanVersionsInputSchema>

export const ListBackupPlansInputSchema = Type.Object({}, { ref: 'ListBackupPlansInput' })

export type ListBackupPlansInput = Static<typeof ListBackupPlansInputSchema>

export const ListBackupSelectionsInputSchema = Type.Object({}, { ref: 'ListBackupSelectionsInput' })

export type ListBackupSelectionsInput = Static<typeof ListBackupSelectionsInputSchema>

export const ListBackupVaultsInputSchema = Type.Object({}, { ref: 'ListBackupVaultsInput' })

export type ListBackupVaultsInput = Static<typeof ListBackupVaultsInputSchema>

export const ListCopyJobsInputSchema = Type.Object({}, { ref: 'ListCopyJobsInput' })

export type ListCopyJobsInput = Static<typeof ListCopyJobsInputSchema>

export const MaxFrameworkInputsSchema = Type.Integer({
  ref: 'MaxFrameworkInputs',
  minimum: 1,
  maximum: 1000,
})

export type MaxFrameworkInputs = Static<typeof MaxFrameworkInputsSchema>

export const ListFrameworksInputSchema = Type.Object({}, { ref: 'ListFrameworksInput' })

export type ListFrameworksInput = Static<typeof ListFrameworksInputSchema>

export const ListLegalHoldsInputSchema = Type.Object({}, { ref: 'ListLegalHoldsInput' })

export type ListLegalHoldsInput = Static<typeof ListLegalHoldsInputSchema>

export const ListProtectedResourcesInputSchema = Type.Object(
  {},
  { ref: 'ListProtectedResourcesInput' },
)

export type ListProtectedResourcesInput = Static<typeof ListProtectedResourcesInputSchema>

export const ListRecoveryPointsByBackupVaultInputSchema = Type.Object(
  {},
  { ref: 'ListRecoveryPointsByBackupVaultInput' },
)

export type ListRecoveryPointsByBackupVaultInput = Static<
  typeof ListRecoveryPointsByBackupVaultInputSchema
>

export const ListRecoveryPointsByLegalHoldInputSchema = Type.Object(
  {},
  { ref: 'ListRecoveryPointsByLegalHoldInput' },
)

export type ListRecoveryPointsByLegalHoldInput = Static<
  typeof ListRecoveryPointsByLegalHoldInputSchema
>

export const ListRecoveryPointsByResourceInputSchema = Type.Object(
  {},
  { ref: 'ListRecoveryPointsByResourceInput' },
)

export type ListRecoveryPointsByResourceInput = Static<
  typeof ListRecoveryPointsByResourceInputSchema
>

export const ListReportJobsInputSchema = Type.Object({}, { ref: 'ListReportJobsInput' })

export type ListReportJobsInput = Static<typeof ListReportJobsInputSchema>

export const ListReportPlansInputSchema = Type.Object({}, { ref: 'ListReportPlansInput' })

export type ListReportPlansInput = Static<typeof ListReportPlansInputSchema>

export const ListRestoreJobsInputSchema = Type.Object({}, { ref: 'ListRestoreJobsInput' })

export type ListRestoreJobsInput = Static<typeof ListRestoreJobsInputSchema>

export const ListTagsInputSchema = Type.Object({}, { ref: 'ListTagsInput' })

export type ListTagsInput = Static<typeof ListTagsInputSchema>

export const MetadataKeySchema = Type.String({ ref: 'MetadataKey' })

export type MetadataKey = Static<typeof MetadataKeySchema>

export const PutBackupVaultAccessPolicyInputSchema = Type.Object(
  {
    Policy: Type.Optional(
      Type.Intersect([
        IAMPolicySchema,
        Type.Any({ description: 'The backup vault access policy document in JSON format.' }),
      ]),
    ),
  },
  { ref: 'PutBackupVaultAccessPolicyInput' },
)

export type PutBackupVaultAccessPolicyInput = Static<typeof PutBackupVaultAccessPolicyInputSchema>

export const PutBackupVaultLockConfigurationInputSchema = Type.Object(
  {
    MinRetentionDays: Type.Optional(
      Type.Intersect([
        LongSchema,
        Type.Any({
          description:
            "<p>The Backup Vault Lock configuration that specifies the minimum retention period that the vault retains its recovery points. This setting can be useful if, for example, your organization's policies require you to retain certain data for at least seven years (2555 days).</p> <p>If this parameter is not specified, Vault Lock will not enforce a minimum retention period.</p> <p>If this parameter is specified, any backup or copy job to the vault must have a lifecycle policy with a retention period equal to or longer than the minimum retention period. If the job's retention period is shorter than that minimum retention period, then the vault fails that backup or copy job, and you should either modify your lifecycle settings or use a different vault. The shortest minimum retention period you can specify is 1 day. Recovery points already saved in the vault prior to Vault Lock are not affected.</p>",
        }),
      ]),
    ),
    MaxRetentionDays: Type.Optional(
      Type.Intersect([
        LongSchema,
        Type.Any({
          description:
            "<p>The Backup Vault Lock configuration that specifies the maximum retention period that the vault retains its recovery points. This setting can be useful if, for example, your organization's policies require you to destroy certain data after retaining it for four years (1460 days).</p> <p>If this parameter is not included, Vault Lock does not enforce a maximum retention period on the recovery points in the vault. If this parameter is included without a value, Vault Lock will not enforce a maximum retention period.</p> <p>If this parameter is specified, any backup or copy job to the vault must have a lifecycle policy with a retention period equal to or shorter than the maximum retention period. If the job's retention period is longer than that maximum retention period, then the vault fails the backup or copy job, and you should either modify your lifecycle settings or use a different vault. The longest maximum retention period you can specify is 36500 days (approximately 100 years). Recovery points already saved in the vault prior to Vault Lock are not affected.</p>",
        }),
      ]),
    ),
    ChangeableForDays: Type.Optional(
      Type.Intersect([
        LongSchema,
        Type.Any({
          description:
            '<p>The Backup Vault Lock configuration that specifies the number of days before the lock date. For example, setting <code>ChangeableForDays</code> to 30 on Jan. 1, 2022 at 8pm UTC will set the lock date to Jan. 31, 2022 at 8pm UTC.</p> <p>Backup enforces a 72-hour cooling-off period before Vault Lock takes effect and becomes immutable. Therefore, you must set <code>ChangeableForDays</code> to 3 or greater.</p> <p>Before the lock date, you can delete Vault Lock from the vault using <code>DeleteBackupVaultLockConfiguration</code> or change the Vault Lock configuration using <code>PutBackupVaultLockConfiguration</code>. On and after the lock date, the Vault Lock becomes immutable and cannot be changed or deleted.</p> <p>If this parameter is not specified, you can delete Vault Lock from the vault using <code>DeleteBackupVaultLockConfiguration</code> or change the Vault Lock configuration using <code>PutBackupVaultLockConfiguration</code> at any time.</p>',
        }),
      ]),
    ),
  },
  { ref: 'PutBackupVaultLockConfigurationInput' },
)

export type PutBackupVaultLockConfigurationInput = Static<
  typeof PutBackupVaultLockConfigurationInputSchema
>

export const PutBackupVaultNotificationsInputSchema = Type.Object(
  {
    SNSTopicArn: Type.Intersect([
      ARNSchema,
      Type.Any({
        description:
          'The Amazon Resource Name (ARN) that specifies the topic for a backup vault’s events; for example, <code>arn:aws:sns:us-west-2:111122223333:MyVaultTopic</code>.',
      }),
    ]),
    BackupVaultEvents: Type.Intersect([
      BackupVaultEventsSchema,
      Type.Any({
        description:
          '<p>An array of events that indicate the status of jobs to back up resources to the backup vault.</p> <p>For common use cases and code samples, see <a href="https://docs.aws.amazon.com/aws-backup/latest/devguide/sns-notifications.html">Using Amazon SNS to track Backup events</a>.</p> <p>The following events are supported:</p> <ul> <li> <p> <code>BACKUP_JOB_STARTED</code> | <code>BACKUP_JOB_COMPLETED</code> </p> </li> <li> <p> <code>COPY_JOB_STARTED</code> | <code>COPY_JOB_SUCCESSFUL</code> | <code>COPY_JOB_FAILED</code> </p> </li> <li> <p> <code>RESTORE_JOB_STARTED</code> | <code>RESTORE_JOB_COMPLETED</code> | <code>RECOVERY_POINT_MODIFIED</code> </p> </li> <li> <p> <code>S3_BACKUP_OBJECT_FAILED</code> | <code>S3_RESTORE_OBJECT_FAILED</code> </p> </li> </ul> <note> <p>The list below shows items that are deprecated events (for reference) and are no longer in use. They are no longer supported and will not return statuses or notifications. Refer to the list above for current supported events.</p> </note>',
      }),
    ]),
  },
  { ref: 'PutBackupVaultNotificationsInput' },
)

export type PutBackupVaultNotificationsInput = Static<typeof PutBackupVaultNotificationsInputSchema>

export const StartBackupJobInputSchema = Type.Object(
  {
    BackupVaultName: Type.Intersect([
      BackupVaultNameSchema,
      Type.Any({
        description:
          'The name of a logical container where backups are stored. Backup vaults are identified by names that are unique to the account used to create them and the Amazon Web Services Region where they are created. They consist of lowercase letters, numbers, and hyphens.',
      }),
    ]),
    ResourceArn: Type.Intersect([
      ARNSchema,
      Type.Any({
        description:
          'An Amazon Resource Name (ARN) that uniquely identifies a resource. The format of the ARN depends on the resource type.',
      }),
    ]),
    IamRoleArn: Type.Intersect([
      IAMRoleArnSchema,
      Type.Any({
        description:
          'Specifies the IAM role ARN used to create the target recovery point; for example, <code>arn:aws:iam::123456789012:role/S3Access</code>.',
      }),
    ]),
    IdempotencyToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'A customer-chosen string that you can use to distinguish between otherwise identical calls to <code>StartBackupJob</code>. Retrying a successful request with the same idempotency token results in a success message with no action taken.',
        }),
      ]),
    ),
    StartWindowMinutes: Type.Optional(
      Type.Intersect([
        WindowMinutesSchema,
        Type.Any({
          description:
            "A value in minutes after a backup is scheduled before a job will be canceled if it doesn't start successfully. This value is optional, and the default is 8 hours. If this value is included, it must be at least 60 minutes to avoid errors.",
        }),
      ]),
    ),
    CompleteWindowMinutes: Type.Optional(
      Type.Intersect([
        WindowMinutesSchema,
        Type.Any({
          description:
            'A value in minutes during which a successfully started backup must complete, or else Backup will cancel the job. This value is optional. This value begins counting down from when the backup was scheduled. It does not add additional time for <code>StartWindowMinutes</code>, or if the backup started later than scheduled.',
        }),
      ]),
    ),
    Lifecycle: Type.Optional(
      Type.Intersect([
        LifecycleSchema,
        Type.Any({
          description:
            '<p>The lifecycle defines when a protected resource is transitioned to cold storage and when it expires. Backup will transition and expire backups automatically according to the lifecycle that you define. </p> <p>Backups transitioned to cold storage must be stored in cold storage for a minimum of 90 days. Therefore, the “retention” setting must be 90 days greater than the “transition to cold after days” setting. The “transition to cold after days” setting cannot be changed after a backup has been transitioned to cold. </p> <p>Resource types that are able to be transitioned to cold storage are listed in the "Lifecycle to cold storage" section of the <a href="https://docs.aws.amazon.com/aws-backup/latest/devguide/whatisbackup.html#features-by-resource"> Feature availability by resource</a> table. Backup ignores this expression for other resource types.</p>',
        }),
      ]),
    ),
    RecoveryPointTags: Type.Optional(
      Type.Intersect([
        TagsSchema,
        Type.Any({
          description:
            'To help organize your resources, you can assign your own metadata to the resources that you create. Each tag is a key-value pair.',
        }),
      ]),
    ),
    BackupOptions: Type.Optional(
      Type.Intersect([
        BackupOptionsSchema,
        Type.Any({
          description:
            '<p>Specifies the backup option for a selected resource. This option is only available for Windows Volume Shadow Copy Service (VSS) backup jobs.</p> <p>Valid values: Set to <code>"WindowsVSS":"enabled"</code> to enable the <code>WindowsVSS</code> backup option and create a Windows VSS backup. Set to <code>"WindowsVSS""disabled"</code> to create a regular backup. The <code>WindowsVSS</code> option is not enabled by default.</p>',
        }),
      ]),
    ),
  },
  { ref: 'StartBackupJobInput' },
)

export type StartBackupJobInput = Static<typeof StartBackupJobInputSchema>

export const StartCopyJobInputSchema = Type.Object(
  {
    RecoveryPointArn: Type.Intersect([
      ARNSchema,
      Type.Any({
        description:
          'An ARN that uniquely identifies a recovery point to use for the copy job; for example, arn:aws:backup:us-east-1:123456789012:recovery-point:1EB3B5E7-9EB0-435A-A80B-108B488B0D45. ',
      }),
    ]),
    SourceBackupVaultName: Type.Intersect([
      BackupVaultNameSchema,
      Type.Any({
        description:
          'The name of a logical source container where backups are stored. Backup vaults are identified by names that are unique to the account used to create them and the Amazon Web Services Region where they are created. They consist of lowercase letters, numbers, and hyphens.',
      }),
    ]),
    DestinationBackupVaultArn: Type.Intersect([
      ARNSchema,
      Type.Any({
        description:
          'An Amazon Resource Name (ARN) that uniquely identifies a destination backup vault to copy to; for example, <code>arn:aws:backup:us-east-1:123456789012:vault:aBackupVault</code>.',
      }),
    ]),
    IamRoleArn: Type.Intersect([
      IAMRoleArnSchema,
      Type.Any({
        description:
          'Specifies the IAM role ARN used to copy the target recovery point; for example, <code>arn:aws:iam::123456789012:role/S3Access</code>.',
      }),
    ]),
    IdempotencyToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'A customer-chosen string that you can use to distinguish between otherwise identical calls to <code>StartCopyJob</code>. Retrying a successful request with the same idempotency token results in a success message with no action taken.',
        }),
      ]),
    ),
    Lifecycle: Type.Optional(LifecycleSchema),
  },
  { ref: 'StartCopyJobInput' },
)

export type StartCopyJobInput = Static<typeof StartCopyJobInputSchema>

export const StartReportJobInputSchema = Type.Object(
  {
    IdempotencyToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'A customer-chosen string that you can use to distinguish between otherwise identical calls to <code>StartReportJobInput</code>. Retrying a successful request with the same idempotency token results in a success message with no action taken.',
        }),
      ]),
    ),
  },
  { ref: 'StartReportJobInput' },
)

export type StartReportJobInput = Static<typeof StartReportJobInputSchema>

export const StartRestoreJobInputSchema = Type.Object(
  {
    RecoveryPointArn: Type.Intersect([
      ARNSchema,
      Type.Any({
        description:
          'An ARN that uniquely identifies a recovery point; for example, <code>arn:aws:backup:us-east-1:123456789012:recovery-point:1EB3B5E7-9EB0-435A-A80B-108B488B0D45</code>.',
      }),
    ]),
    Metadata: Type.Intersect([
      MetadataSchema,
      Type.Any({
        description:
          '<p>A set of metadata key-value pairs. Contains information, such as a resource name, required to restore a recovery point.</p> <p> You can get configuration metadata about a resource at the time it was backed up by calling <code>GetRecoveryPointRestoreMetadata</code>. However, values in addition to those provided by <code>GetRecoveryPointRestoreMetadata</code> might be required to restore a resource. For example, you might need to provide a new resource name if the original already exists.</p> <p>You need to specify specific metadata to restore an Amazon Elastic File System (Amazon EFS) instance:</p> <ul> <li> <p> <code>file-system-id</code>: The ID of the Amazon EFS file system that is backed up by Backup. Returned in <code>GetRecoveryPointRestoreMetadata</code>.</p> </li> <li> <p> <code>Encrypted</code>: A Boolean value that, if true, specifies that the file system is encrypted. If <code>KmsKeyId</code> is specified, <code>Encrypted</code> must be set to <code>true</code>.</p> </li> <li> <p> <code>KmsKeyId</code>: Specifies the Amazon Web Services KMS key that is used to encrypt the restored file system. You can specify a key from another Amazon Web Services account provided that key it is properly shared with your account via Amazon Web Services KMS.</p> </li> <li> <p> <code>PerformanceMode</code>: Specifies the throughput mode of the file system.</p> </li> <li> <p> <code>CreationToken</code>: A user-supplied value that ensures the uniqueness (idempotency) of the request.</p> </li> <li> <p> <code>newFileSystem</code>: A Boolean value that, if true, specifies that the recovery point is restored to a new Amazon EFS file system.</p> </li> <li> <p> <code>ItemsToRestore</code>: An array of one to five strings where each string is a file path. Use <code>ItemsToRestore</code> to restore specific files or directories rather than the entire file system. This parameter is optional. For example, <code>"itemsToRestore":"[\\"/my.test\\"]"</code>.</p> </li> </ul>',
      }),
    ]),
    IamRoleArn: Type.Optional(
      Type.Intersect([
        IAMRoleArnSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) of the IAM role that Backup uses to create the target resource; for example: <code>arn:aws:iam::123456789012:role/S3Access</code>.',
        }),
      ]),
    ),
    IdempotencyToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'A customer-chosen string that you can use to distinguish between otherwise identical calls to <code>StartRestoreJob</code>. Retrying a successful request with the same idempotency token results in a success message with no action taken.',
        }),
      ]),
    ),
    ResourceType: Type.Optional(
      Type.Intersect([
        ResourceTypeSchema,
        Type.Any({
          description:
            '<p>Starts a job to restore a recovery point for one of the following resources:</p> <ul> <li> <p> <code>Aurora</code> for Amazon Aurora</p> </li> <li> <p> <code>DocumentDB</code> for Amazon DocumentDB (with MongoDB compatibility)</p> </li> <li> <p> <code>DynamoDB</code> for Amazon DynamoDB</p> </li> <li> <p> <code>EBS</code> for Amazon Elastic Block Store</p> </li> <li> <p> <code>EC2</code> for Amazon Elastic Compute Cloud</p> </li> <li> <p> <code>EFS</code> for Amazon Elastic File System</p> </li> <li> <p> <code>FSx</code> for Amazon FSx</p> </li> <li> <p> <code>Neptune</code> for Amazon Neptune</p> </li> <li> <p> <code>RDS</code> for Amazon Relational Database Service</p> </li> <li> <p> <code>Storage Gateway</code> for Storage Gateway</p> </li> <li> <p> <code>S3</code> for Amazon S3</p> </li> <li> <p> <code>VirtualMachine</code> for virtual machines</p> </li> </ul>',
        }),
      ]),
    ),
  },
  { ref: 'StartRestoreJobInput' },
)

export type StartRestoreJobInput = Static<typeof StartRestoreJobInputSchema>

export const StopBackupJobInputSchema = Type.Object({}, { ref: 'StopBackupJobInput' })

export type StopBackupJobInput = Static<typeof StopBackupJobInputSchema>

export const TagKeySchema = Type.String({ ref: 'TagKey' })

export type TagKey = Static<typeof TagKeySchema>

export const TagKeyListSchema = Type.Array(StringSchema, { ref: 'TagKeyList' })

export type TagKeyList = Static<typeof TagKeyListSchema>

export const TagResourceInputSchema = Type.Object(
  {
    Tags: Type.Intersect([
      TagsSchema,
      Type.Any({
        description:
          'Key-value pairs that are used to help organize your resources. You can assign your own metadata to the resources you create. For clarity, this is the structure to assign tags: <code>[{"Key":"string","Value":"string"}]</code>.',
      }),
    ]),
  },
  { ref: 'TagResourceInput' },
)

export type TagResourceInput = Static<typeof TagResourceInputSchema>

export const UntagResourceInputSchema = Type.Object(
  {
    TagKeyList: Type.Intersect([
      TagKeyListSchema,
      Type.Any({
        description: 'A list of keys to identify which key-value tags to remove from a resource.',
      }),
    ]),
  },
  { ref: 'UntagResourceInput' },
)

export type UntagResourceInput = Static<typeof UntagResourceInputSchema>

export const UpdateBackupPlanInputSchema = Type.Object(
  {
    BackupPlan: Type.Intersect([
      BackupPlanInputSchema,
      Type.Any({
        description:
          'Specifies the body of a backup plan. Includes a <code>BackupPlanName</code> and one or more sets of <code>Rules</code>.',
      }),
    ]),
  },
  { ref: 'UpdateBackupPlanInput' },
)

export type UpdateBackupPlanInput = Static<typeof UpdateBackupPlanInputSchema>

export const UpdateFrameworkInputSchema = Type.Object(
  {
    FrameworkDescription: Type.Optional(
      Type.Intersect([
        FrameworkDescriptionSchema,
        Type.Any({
          description: 'An optional description of the framework with a maximum 1,024 characters.',
        }),
      ]),
    ),
    FrameworkControls: Type.Optional(
      Type.Intersect([
        FrameworkControlsSchema,
        Type.Any({
          description:
            'A list of the controls that make up the framework. Each control in the list has a name, input parameters, and scope.',
        }),
      ]),
    ),
    IdempotencyToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'A customer-chosen string that you can use to distinguish between otherwise identical calls to <code>UpdateFrameworkInput</code>. Retrying a successful request with the same idempotency token results in a success message with no action taken.',
        }),
      ]),
    ),
  },
  { ref: 'UpdateFrameworkInput' },
)

export type UpdateFrameworkInput = Static<typeof UpdateFrameworkInputSchema>

export const UpdateGlobalSettingsInputSchema = Type.Object(
  {
    GlobalSettings: Type.Optional(
      Type.Intersect([
        GlobalSettingsSchema,
        Type.Any({
          description:
            'A value for <code>isCrossAccountBackupEnabled</code> and a Region. Example: <code>update-global-settings --global-settings isCrossAccountBackupEnabled=false --region us-west-2</code>.',
        }),
      ]),
    ),
  },
  { ref: 'UpdateGlobalSettingsInput' },
)

export type UpdateGlobalSettingsInput = Static<typeof UpdateGlobalSettingsInputSchema>

export const UpdateRecoveryPointLifecycleInputSchema = Type.Object(
  {
    Lifecycle: Type.Optional(
      Type.Intersect([
        LifecycleSchema,
        Type.Any({
          description:
            '<p>The lifecycle defines when a protected resource is transitioned to cold storage and when it expires. Backup transitions and expires backups automatically according to the lifecycle that you define. </p> <p>Backups transitioned to cold storage must be stored in cold storage for a minimum of 90 days. Therefore, the “retention” setting must be 90 days greater than the “transition to cold after days” setting. The “transition to cold after days” setting cannot be changed after a backup has been transitioned to cold. </p>',
        }),
      ]),
    ),
  },
  { ref: 'UpdateRecoveryPointLifecycleInput' },
)

export type UpdateRecoveryPointLifecycleInput = Static<
  typeof UpdateRecoveryPointLifecycleInputSchema
>

export const UpdateRegionSettingsInputSchema = Type.Object(
  {
    ResourceTypeOptInPreference: Type.Optional(
      Type.Intersect([
        ResourceTypeOptInPreferenceSchema,
        Type.Any({
          description:
            'Updates the list of services along with the opt-in preferences for the Region.',
        }),
      ]),
    ),
    ResourceTypeManagementPreference: Type.Optional(
      Type.Intersect([
        ResourceTypeManagementPreferenceSchema,
        Type.Any({
          description:
            'Enables or disables full Backup management of backups for a resource type. To enable full Backup management for DynamoDB along with <a href="https://docs.aws.amazon.com/aws-backup/latest/devguide/advanced-ddb-backup.html"> Backup\'s advanced DynamoDB backup features</a>, follow the procedure to <a href="https://docs.aws.amazon.com/aws-backup/latest/devguide/advanced-ddb-backup.html#advanced-ddb-backup-enable-cli"> enable advanced DynamoDB backup programmatically</a>.',
        }),
      ]),
    ),
  },
  { ref: 'UpdateRegionSettingsInput' },
)

export type UpdateRegionSettingsInput = Static<typeof UpdateRegionSettingsInputSchema>

export const UpdateReportPlanInputSchema = Type.Object(
  {
    ReportPlanDescription: Type.Optional(
      Type.Intersect([
        ReportPlanDescriptionSchema,
        Type.Any({
          description:
            'An optional description of the report plan with a maximum 1,024 characters.',
        }),
      ]),
    ),
    ReportDeliveryChannel: Type.Optional(
      Type.Intersect([
        ReportDeliveryChannelSchema,
        Type.Any({
          description:
            'A structure that contains information about where to deliver your reports, specifically your Amazon S3 bucket name, S3 key prefix, and the formats of your reports.',
        }),
      ]),
    ),
    ReportSetting: Type.Optional(
      Type.Intersect([
        ReportSettingSchema,
        Type.Any({
          description:
            '<p>Identifies the report template for the report. Reports are built using a report template. The report templates are:</p> <p> <code>RESOURCE_COMPLIANCE_REPORT | CONTROL_COMPLIANCE_REPORT | BACKUP_JOB_REPORT | COPY_JOB_REPORT | RESTORE_JOB_REPORT</code> </p> <p>If the report template is <code>RESOURCE_COMPLIANCE_REPORT</code> or <code>CONTROL_COMPLIANCE_REPORT</code>, this API resource also describes the report coverage by Amazon Web Services Regions and frameworks.</p>',
        }),
      ]),
    ),
    IdempotencyToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'A customer-chosen string that you can use to distinguish between otherwise identical calls to <code>UpdateReportPlanInput</code>. Retrying a successful request with the same idempotency token results in a success message with no action taken.',
        }),
      ]),
    ),
  },
  { ref: 'UpdateReportPlanInput' },
)

export type UpdateReportPlanInput = Static<typeof UpdateReportPlanInputSchema>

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
