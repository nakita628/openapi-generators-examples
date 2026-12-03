import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const CancelLegalHoldOutputSchema = type({})

export type CancelLegalHoldOutput = typeof CancelLegalHoldOutputSchema.infer

export const InvalidParameterValueExceptionSchema = type('unknown')

export type InvalidParameterValueException = typeof InvalidParameterValueExceptionSchema.infer

export const InvalidResourceStateExceptionSchema = type('unknown')

export type InvalidResourceStateException = typeof InvalidResourceStateExceptionSchema.infer

export const MissingParameterValueExceptionSchema = type('unknown')

export type MissingParameterValueException = typeof MissingParameterValueExceptionSchema.infer

export const ServiceUnavailableExceptionSchema = type('unknown')

export type ServiceUnavailableException = typeof ServiceUnavailableExceptionSchema.infer

export const ResourceNotFoundExceptionSchema = type('unknown')

export type ResourceNotFoundException = typeof ResourceNotFoundExceptionSchema.infer

export const StringSchema = type('string')

export type String = typeof StringSchema.infer

export const ARNSchema = type('string')

export type ARN = typeof ARNSchema.infer

export const TimestampSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
)

export type Timestamp = typeof TimestampSchema.infer

export const ResourceTypeSchema = type('string').and(/^[a-zA-Z0-9\-\_\.]{1,50}$/)

export type ResourceType = typeof ResourceTypeSchema.infer

export const BackupOptionValueSchema = type('string').and(/^[a-zA-Z0-9\-\_\.]{1,50}$/)

export type BackupOptionValue = typeof BackupOptionValueSchema.infer

export const BackupOptionsSchema = type({ '[string]': BackupOptionValueSchema })

export type BackupOptions = typeof BackupOptionsSchema.infer

export const AdvancedBackupSettingSchema = type({
  'ResourceType?': type(ResourceTypeSchema).and(
    type('unknown').describe(
      '<p>Specifies an object containing resource type and backup options. The only supported resource type is Amazon EC2 instances with Windows Volume Shadow Copy Service (VSS). For a CloudFormation example, see the <a href="https://docs.aws.amazon.com/aws-backup/latest/devguide/integrate-cloudformation-with-aws-backup.html">sample CloudFormation template to enable Windows VSS</a> in the <i>Backup User Guide</i>.</p> <p>Valid values: <code>EC2</code>.</p>',
    ),
  ),
  'BackupOptions?': type(BackupOptionsSchema).and(
    type('unknown').describe(
      '<p>Specifies the backup option for a selected resource. This option is only available for Windows VSS backup jobs.</p> <p>Valid values: </p> <p>Set to <code>"WindowsVSS":"enabled"</code> to enable the <code>WindowsVSS</code> backup option and create a Windows VSS backup. </p> <p>Set to <code>"WindowsVSS":"disabled"</code> to create a regular backup. The <code>WindowsVSS</code> option is not enabled by default.</p> <p>If you specify an invalid option, you get an <code>InvalidParameterValueException</code> exception.</p> <p>For more information about Windows VSS backups, see <a href="https://docs.aws.amazon.com/aws-backup/latest/devguide/windows-backups.html">Creating a VSS-Enabled Windows Backup</a>.</p>',
    ),
  ),
}).describe('A list of backup options for each resource type.')

export type AdvancedBackupSetting = typeof AdvancedBackupSettingSchema.infer

export const AdvancedBackupSettingsSchema = type(AdvancedBackupSettingSchema).array()

export type AdvancedBackupSettings = typeof AdvancedBackupSettingsSchema.infer

export const CreateBackupPlanOutputSchema = type({
  'BackupPlanId?': type(StringSchema).and(
    type('unknown').describe('Uniquely identifies a backup plan.'),
  ),
  'BackupPlanArn?': type(ARNSchema).and(
    type('unknown').describe(
      'An Amazon Resource Name (ARN) that uniquely identifies a backup plan; for example, <code>arn:aws:backup:us-east-1:123456789012:plan:8F81F553-3A74-4A3F-B93D-B3360DC80C50</code>.',
    ),
  ),
  'CreationDate?': type(TimestampSchema).and(
    type('unknown').describe(
      'The date and time that a backup plan is created, in Unix format and Coordinated Universal Time (UTC). The value of <code>CreationDate</code> is accurate to milliseconds. For example, the value 1516925490.087 represents Friday, January 26, 2018 12:11:30.087 AM.',
    ),
  ),
  'VersionId?': type(StringSchema).and(
    type('unknown').describe(
      'Unique, randomly generated, Unicode, UTF-8 encoded strings that are at most 1,024 bytes long. They cannot be edited.',
    ),
  ),
  'AdvancedBackupSettings?': type(AdvancedBackupSettingsSchema).and(
    type('unknown').describe(
      'A list of <code>BackupOptions</code> settings for a resource type. This option is only available for Windows Volume Shadow Copy Service (VSS) backup jobs.',
    ),
  ),
})

export type CreateBackupPlanOutput = typeof CreateBackupPlanOutputSchema.infer

export const BackupPlanNameSchema = type('string')

export type BackupPlanName = typeof BackupPlanNameSchema.infer

export const BackupRuleNameSchema = type('string').and(/^[a-zA-Z0-9\-\_\.]{1,50}$/)

export type BackupRuleName = typeof BackupRuleNameSchema.infer

export const BackupVaultNameSchema = type('string').and(/^[a-zA-Z0-9\-\_]{2,50}$/)

export type BackupVaultName = typeof BackupVaultNameSchema.infer

export const CronExpressionSchema = type('string')

export type CronExpression = typeof CronExpressionSchema.infer

export const WindowMinutesSchema = type('number.integer')

export type WindowMinutes = typeof WindowMinutesSchema.infer

export const LongSchema = type('number.integer')

export type Long = typeof LongSchema.infer

export const LifecycleSchema = type({
  'MoveToColdStorageAfterDays?': type(LongSchema).and(
    type('unknown').describe(
      'Specifies the number of days after creation that a recovery point is moved to cold storage.',
    ),
  ),
  'DeleteAfterDays?': type(LongSchema).and(
    type('unknown').describe(
      'Specifies the number of days after creation that a recovery point is deleted. Must be greater than 90 days plus <code>MoveToColdStorageAfterDays</code>.',
    ),
  ),
}).describe(
  '<p>Contains an array of <code>Transition</code> objects specifying how long in days before a recovery point transitions to cold storage or is deleted.</p> <p>Backups transitioned to cold storage must be stored in cold storage for a minimum of 90 days. Therefore, on the console, the “retention” setting must be 90 days greater than the “transition to cold after days” setting. The “transition to cold after days” setting cannot be changed after a backup has been transitioned to cold.</p> <p>Resource types that are able to be transitioned to cold storage are listed in the "Lifecycle to cold storage" section of the <a href="https://docs.aws.amazon.com/aws-backup/latest/devguide/whatisbackup.html#features-by-resource"> Feature availability by resource</a> table. Backup ignores this expression for other resource types.</p>',
)

export type Lifecycle = typeof LifecycleSchema.infer

export const TagValueSchema = type('string')

export type TagValue = typeof TagValueSchema.infer

export const TagsSchema = type({ '[string]': TagValueSchema })

export type Tags = typeof TagsSchema.infer

export const CopyActionSchema = type({
  'Lifecycle?': LifecycleSchema,
  DestinationBackupVaultArn: type(ARNSchema).and(
    type('unknown').describe(
      'An Amazon Resource Name (ARN) that uniquely identifies the destination backup vault for the copied backup. For example, <code>arn:aws:backup:us-east-1:123456789012:vault:aBackupVault</code>.',
    ),
  ),
}).describe('The details of the copy operation.')

export type CopyAction = typeof CopyActionSchema.infer

export const CopyActionsSchema = type(CopyActionSchema).array()

export type CopyActions = typeof CopyActionsSchema.infer

export const Boolean2Schema = type('boolean')

export type Boolean2 = typeof Boolean2Schema.infer

export const BackupRuleInputSchema = type({
  RuleName: type(BackupRuleNameSchema).and(
    type('unknown').describe(
      "A display name for a backup rule. Must contain 1 to 50 alphanumeric or '-_.' characters.",
    ),
  ),
  TargetBackupVaultName: type(BackupVaultNameSchema).and(
    type('unknown').describe(
      'The name of a logical container where backups are stored. Backup vaults are identified by names that are unique to the account used to create them and the Amazon Web Services Region where they are created. They consist of lowercase letters, numbers, and hyphens.',
    ),
  ),
  'ScheduleExpression?': type(CronExpressionSchema).and(
    type('unknown').describe(
      'A CRON expression in UTC specifying when Backup initiates a backup job.',
    ),
  ),
  'StartWindowMinutes?': type(WindowMinutesSchema).and(
    type('unknown').describe(
      "A value in minutes after a backup is scheduled before a job will be canceled if it doesn't start successfully. This value is optional. If this value is included, it must be at least 60 minutes to avoid errors.",
    ),
  ),
  'CompletionWindowMinutes?': type(WindowMinutesSchema).and(
    type('unknown').describe(
      'A value in minutes after a backup job is successfully started before it must be completed or it will be canceled by Backup. This value is optional.',
    ),
  ),
  'Lifecycle?': type(LifecycleSchema).and(
    type('unknown').describe(
      '<p>The lifecycle defines when a protected resource is transitioned to cold storage and when it expires. Backup will transition and expire backups automatically according to the lifecycle that you define. </p> <p>Backups transitioned to cold storage must be stored in cold storage for a minimum of 90 days. Therefore, the “retention” setting must be 90 days greater than the “transition to cold after days” setting. The “transition to cold after days” setting cannot be changed after a backup has been transitioned to cold.</p> <p>Resource types that are able to be transitioned to cold storage are listed in the "Lifecycle to cold storage" section of the <a href="https://docs.aws.amazon.com/aws-backup/latest/devguide/whatisbackup.html#features-by-resource"> Feature availability by resource</a> table. Backup ignores this expression for other resource types.</p>',
    ),
  ),
  'RecoveryPointTags?': type(TagsSchema).and(
    type('unknown').describe(
      'To help organize your resources, you can assign your own metadata to the resources that you create. Each tag is a key-value pair.',
    ),
  ),
  'CopyActions?': type(CopyActionsSchema).and(
    type('unknown').describe(
      'An array of <code>CopyAction</code> objects, which contains the details of the copy operation.',
    ),
  ),
  'EnableContinuousBackup?': type(Boolean2Schema).and(
    type('unknown').describe(
      'Specifies whether Backup creates continuous backups. True causes Backup to create continuous backups capable of point-in-time restore (PITR). False (or not specified) causes Backup to create snapshot backups.',
    ),
  ),
}).describe('Specifies a scheduled task used to back up a selection of resources.')

export type BackupRuleInput = typeof BackupRuleInputSchema.infer

export const BackupRulesInputSchema = type(BackupRuleInputSchema).array()

export type BackupRulesInput = typeof BackupRulesInputSchema.infer

export const LimitExceededExceptionSchema = type('unknown')

export type LimitExceededException = typeof LimitExceededExceptionSchema.infer

export const AlreadyExistsExceptionSchema = type('unknown')

export type AlreadyExistsException = typeof AlreadyExistsExceptionSchema.infer

export const CreateBackupSelectionOutputSchema = type({
  'SelectionId?': type(StringSchema).and(
    type('unknown').describe(
      'Uniquely identifies the body of a request to assign a set of resources to a backup plan.',
    ),
  ),
  'BackupPlanId?': type(StringSchema).and(
    type('unknown').describe('Uniquely identifies a backup plan.'),
  ),
  'CreationDate?': type(TimestampSchema).and(
    type('unknown').describe(
      'The date and time a backup selection is created, in Unix format and Coordinated Universal Time (UTC). The value of <code>CreationDate</code> is accurate to milliseconds. For example, the value 1516925490.087 represents Friday, January 26, 2018 12:11:30.087 AM.',
    ),
  ),
})

export type CreateBackupSelectionOutput = typeof CreateBackupSelectionOutputSchema.infer

export const BackupSelectionNameSchema = type('string').and(/^[a-zA-Z0-9\-\_\.]{1,50}$/)

export type BackupSelectionName = typeof BackupSelectionNameSchema.infer

export const IAMRoleArnSchema = type('string')

export type IAMRoleArn = typeof IAMRoleArnSchema.infer

export const ResourceArnsSchema = type(ARNSchema).array()

export type ResourceArns = typeof ResourceArnsSchema.infer

export const ConditionTypeSchema = type("'STRINGEQUALS'")

export type ConditionType = typeof ConditionTypeSchema.infer

export const ConditionKeySchema = type('string')

export type ConditionKey = typeof ConditionKeySchema.infer

export const ConditionValueSchema = type('string')

export type ConditionValue = typeof ConditionValueSchema.infer

export const ConditionSchema = type({
  ConditionType: type(ConditionTypeSchema).and(
    type('unknown').describe(
      'An operation applied to a key-value pair used to assign resources to your backup plan. Condition only supports <code>StringEquals</code>. For more flexible assignment options, including <code>StringLike</code> and the ability to exclude resources from your backup plan, use <code>Conditions</code> (with an "s" on the end) for your <a href="https://docs.aws.amazon.com/aws-backup/latest/devguide/API_BackupSelection.html"> <code>BackupSelection</code> </a>.',
    ),
  ),
  ConditionKey: type(ConditionKeySchema).and(
    type('unknown').describe(
      'The key in a key-value pair. For example, in the tag <code>Department: Accounting</code>, <code>Department</code> is the key.',
    ),
  ),
  ConditionValue: type(ConditionValueSchema).and(
    type('unknown').describe(
      'The value in a key-value pair. For example, in the tag <code>Department: Accounting</code>, <code>Accounting</code> is the value.',
    ),
  ),
}).describe(
  'Contains an array of triplets made up of a condition type (such as <code>StringEquals</code>), a key, and a value. Used to filter resources using their tags and assign them to a backup plan. Case sensitive.',
)

export type Condition = typeof ConditionSchema.infer

export const ListOfTagsSchema = type(ConditionSchema).array()

export type ListOfTags = typeof ListOfTagsSchema.infer

export const ConditionParameterSchema = type({
  'ConditionKey?': type(ConditionKeySchema).and(
    type('unknown').describe(
      'The key in a key-value pair. For example, in the tag <code>Department: Accounting</code>, <code>Department</code> is the key.',
    ),
  ),
  'ConditionValue?': type(ConditionValueSchema).and(
    type('unknown').describe(
      'The value in a key-value pair. For example, in the tag <code>Department: Accounting</code>, <code>Accounting</code> is the value.',
    ),
  ),
}).describe(
  'Includes information about tags you define to assign tagged resources to a backup plan.',
)

export type ConditionParameter = typeof ConditionParameterSchema.infer

export const ConditionParametersSchema = type(ConditionParameterSchema).array()

export type ConditionParameters = typeof ConditionParametersSchema.infer

export const ConditionsSchema = type({
  'StringEquals?': type(ConditionParametersSchema).and(
    type('unknown').describe(
      'Filters the values of your tagged resources for only those resources that you tagged with the same value. Also called "exact matching."',
    ),
  ),
  'StringNotEquals?': type(ConditionParametersSchema).and(
    type('unknown').describe(
      'Filters the values of your tagged resources for only those resources that you tagged that do not have the same value. Also called "negated matching."',
    ),
  ),
  'StringLike?': type(ConditionParametersSchema).and(
    type('unknown').describe(
      'Filters the values of your tagged resources for matching tag values with the use of a wildcard character (*) anywhere in the string. For example, "prod*" or "*rod*" matches the tag value "production".',
    ),
  ),
  'StringNotLike?': type(ConditionParametersSchema).and(
    type('unknown').describe(
      'Filters the values of your tagged resources for non-matching tag values with the use of a wildcard character (*) anywhere in the string.',
    ),
  ),
}).describe(
  'Contains information about which resources to include or exclude from a backup plan using their tags. Conditions are case sensitive.',
)

export type Conditions = typeof ConditionsSchema.infer

export const CreateBackupVaultOutputSchema = type({
  'BackupVaultName?': type(BackupVaultNameSchema).and(
    type('unknown').describe(
      'The name of a logical container where backups are stored. Backup vaults are identified by names that are unique to the account used to create them and the Region where they are created. They consist of lowercase letters, numbers, and hyphens.',
    ),
  ),
  'BackupVaultArn?': type(ARNSchema).and(
    type('unknown').describe(
      'An Amazon Resource Name (ARN) that uniquely identifies a backup vault; for example, <code>arn:aws:backup:us-east-1:123456789012:vault:aBackupVault</code>.',
    ),
  ),
  'CreationDate?': type(TimestampSchema).and(
    type('unknown').describe(
      'The date and time a backup vault is created, in Unix format and Coordinated Universal Time (UTC). The value of <code>CreationDate</code> is accurate to milliseconds. For example, the value 1516925490.087 represents Friday, January 26, 2018 12:11:30.087 AM.',
    ),
  ),
})

export type CreateBackupVaultOutput = typeof CreateBackupVaultOutputSchema.infer

export const FrameworkNameSchema = type('string')
  .and(/[a-zA-Z][_a-zA-Z0-9]*/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type FrameworkName = typeof FrameworkNameSchema.infer

export const CreateFrameworkOutputSchema = type({
  'FrameworkName?': type(FrameworkNameSchema).and(
    type('unknown').describe(
      'The unique name of the framework. The name must be between 1 and 256 characters, starting with a letter, and consisting of letters (a-z, A-Z), numbers (0-9), and underscores (_).',
    ),
  ),
  'FrameworkArn?': type(ARNSchema).and(
    type('unknown').describe(
      'An Amazon Resource Name (ARN) that uniquely identifies a resource. The format of the ARN depends on the resource type.',
    ),
  ),
})

export type CreateFrameworkOutput = typeof CreateFrameworkOutputSchema.infer

export const ControlNameSchema = type('string')

export type ControlName = typeof ControlNameSchema.infer

export const ParameterNameSchema = type('string')

export type ParameterName = typeof ParameterNameSchema.infer

export const ParameterValueSchema = type('string')

export type ParameterValue = typeof ParameterValueSchema.infer

export const ControlInputParameterSchema = type({
  'ParameterName?': type(ParameterNameSchema).and(
    type('unknown').describe(
      'The name of a parameter, for example, <code>BackupPlanFrequency</code>.',
    ),
  ),
  'ParameterValue?': type(ParameterValueSchema).and(
    type('unknown').describe('The value of parameter, for example, <code>hourly</code>.'),
  ),
}).describe(
  'A list of parameters for a control. A control can have zero, one, or more than one parameter. An example of a control with two parameters is: "backup plan frequency is at least <code>daily</code> and the retention period is at least <code>1 year</code>". The first parameter is <code>daily</code>. The second parameter is <code>1 year</code>.',
)

export type ControlInputParameter = typeof ControlInputParameterSchema.infer

export const ControlInputParametersSchema = type(ControlInputParameterSchema).array()

export type ControlInputParameters = typeof ControlInputParametersSchema.infer

export const ComplianceResourceIdListSchema = type(type(StringSchema).array()).and(
  type('1 <= unknown[] <= 100'),
)

export type ComplianceResourceIdList = typeof ComplianceResourceIdListSchema.infer

export const ResourceTypeListSchema = type(ARNSchema).array()

export type ResourceTypeList = typeof ResourceTypeListSchema.infer

export const StringMapSchema = type({ '[string]': StringSchema })

export type StringMap = typeof StringMapSchema.infer

export const ControlScopeSchema = type({
  'ComplianceResourceIds?': type(ComplianceResourceIdListSchema).and(
    type('unknown').describe(
      'The ID of the only Amazon Web Services resource that you want your control scope to contain.',
    ),
  ),
  'ComplianceResourceTypes?': type(ResourceTypeListSchema).and(
    type('unknown').describe(
      'Describes whether the control scope includes one or more types of resources, such as <code>EFS</code> or <code>RDS</code>.',
    ),
  ),
  'Tags?': type(StringMapSchema).and(
    type('unknown').describe(
      'The tag key-value pair applied to those Amazon Web Services resources that you want to trigger an evaluation for a rule. A maximum of one key-value pair can be provided. The tag value is optional, but it cannot be an empty string. The structure to assign a tag is: <code>[{"Key":"string","Value":"string"}]</code>.',
    ),
  ),
}).describe(
  '<p>A framework consists of one or more controls. Each control has its own control scope. The control scope can include one or more resource types, a combination of a tag key and value, or a combination of one resource type and one resource ID. If no scope is specified, evaluations for the rule are triggered when any resource in your recording group changes in configuration.</p> <note> <p>To set a control scope that includes all of a particular resource, leave the <code>ControlScope</code> empty or do not pass it when calling <code>CreateFramework</code>.</p> </note>',
)

export type ControlScope = typeof ControlScopeSchema.infer

export const FrameworkControlSchema = type({
  ControlName: type(ControlNameSchema).and(
    type('unknown').describe('The name of a control. This name is between 1 and 256 characters.'),
  ),
  'ControlInputParameters?': type(ControlInputParametersSchema).and(
    type('unknown').describe(
      'A list of <code>ParameterName</code> and <code>ParameterValue</code> pairs.',
    ),
  ),
  'ControlScope?': type(ControlScopeSchema).and(
    type('unknown').describe(
      'The scope of a control. The control scope defines what the control will evaluate. Three examples of control scopes are: a specific backup plan, all backup plans with a specific tag, or all backup plans. For more information, see <a href="aws-backup/latest/devguide/API_ControlScope.html"> <code>ControlScope</code>.</a> ',
    ),
  ),
}).describe(
  'Contains detailed information about all of the controls of a framework. Each framework must contain at least one control.',
)

export type FrameworkControl = typeof FrameworkControlSchema.infer

export const LegalHoldStatusSchema = type("'CREATING' | 'ACTIVE' | 'CANCELING' | 'CANCELED'")

export type LegalHoldStatus = typeof LegalHoldStatusSchema.infer

export const VaultNamesSchema = type(StringSchema).array()

export type VaultNames = typeof VaultNamesSchema.infer

export const ResourceIdentifiersSchema = type(StringSchema).array()

export type ResourceIdentifiers = typeof ResourceIdentifiersSchema.infer

export const DateRangeSchema = type({
  FromDate: type(TimestampSchema).and(
    type('unknown').describe(
      '<p>This value is the beginning date, inclusive.</p> <p>The date and time are in Unix format and Coordinated Universal Time (UTC), and it is accurate to milliseconds (milliseconds are optional).</p>',
    ),
  ),
  ToDate: type(TimestampSchema).and(
    type('unknown').describe(
      '<p>This value is the end date, inclusive.</p> <p>The date and time are in Unix format and Coordinated Universal Time (UTC), and it is accurate to milliseconds (milliseconds are optional).</p>',
    ),
  ),
}).describe(
  '<p>This is a resource filter containing FromDate: DateTime and ToDate: DateTime. Both values are required. Future DateTime values are not permitted.</p> <p>The date and time are in Unix format and Coordinated Universal Time (UTC), and it is accurate to milliseconds ((milliseconds are optional). For example, the value 1516925490.087 represents Friday, January 26, 2018 12:11:30.087 AM.</p>',
)

export type DateRange = typeof DateRangeSchema.infer

export const RecoveryPointSelectionSchema = type({
  'VaultNames?': type(VaultNamesSchema).and(
    type('unknown').describe(
      'These are the names of the vaults in which the selected recovery points are contained.',
    ),
  ),
  'ResourceIdentifiers?': type(ResourceIdentifiersSchema).and(
    type('unknown').describe(
      'These are the resources included in the resource selection (including type of resources and vaults).',
    ),
  ),
  'DateRange?': DateRangeSchema,
}).describe(
  'This specifies criteria to assign a set of resources, such as resource types or backup vaults.',
)

export type RecoveryPointSelection = typeof RecoveryPointSelectionSchema.infer

export const CreateLegalHoldOutputSchema = type({
  'Title?': type(StringSchema).and(
    type('unknown').describe(
      'This is the string title of the legal hold returned after creating the legal hold.',
    ),
  ),
  'Status?': type(LegalHoldStatusSchema).and(
    type('unknown').describe(
      'This displays the status of the legal hold returned after creating the legal hold. Statuses can be <code>ACTIVE</code>, <code>PENDING</code>, <code>CANCELED</code>, <code>CANCELING</code>, or <code>FAILED</code>.',
    ),
  ),
  'Description?': type(StringSchema).and(
    type('unknown').describe('This is the returned string description of the legal hold.'),
  ),
  'LegalHoldId?': type(StringSchema).and(
    type('unknown').describe(
      'Legal hold ID returned for the specified legal hold on a recovery point.',
    ),
  ),
  'LegalHoldArn?': type(ARNSchema).and(
    type('unknown').describe('This is the ARN (Amazon Resource Number) of the created legal hold.'),
  ),
  'CreationDate?': type(TimestampSchema).and(
    type('unknown').describe('Time in number format when legal hold was created.'),
  ),
  'RecoveryPointSelection?': type(RecoveryPointSelectionSchema).and(
    type('unknown').describe(
      'This specifies criteria to assign a set of resources, such as resource types or backup vaults.',
    ),
  ),
})

export type CreateLegalHoldOutput = typeof CreateLegalHoldOutputSchema.infer

export const ReportPlanNameSchema = type('string')
  .and(/[a-zA-Z][_a-zA-Z0-9]*/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type ReportPlanName = typeof ReportPlanNameSchema.infer

export const CreateReportPlanOutputSchema = type({
  'ReportPlanName?': type(ReportPlanNameSchema).and(
    type('unknown').describe('The unique name of the report plan.'),
  ),
  'ReportPlanArn?': type(ARNSchema).and(
    type('unknown').describe(
      'An Amazon Resource Name (ARN) that uniquely identifies a resource. The format of the ARN depends on the resource type.',
    ),
  ),
  'CreationTime?': type(TimestampSchema).and(
    type('unknown').describe(
      'The date and time a backup vault is created, in Unix format and Coordinated Universal Time (UTC). The value of <code>CreationTime</code> is accurate to milliseconds. For example, the value 1516925490.087 represents Friday, January 26, 2018 12:11:30.087 AM.',
    ),
  ),
})

export type CreateReportPlanOutput = typeof CreateReportPlanOutputSchema.infer

export const FormatListSchema = type(StringSchema).array()

export type FormatList = typeof FormatListSchema.infer

export const StringListSchema = type(StringSchema).array()

export type StringList = typeof StringListSchema.infer

export const IntegerSchema = type('number.integer')

export type Integer = typeof IntegerSchema.infer

export const DeleteBackupPlanOutputSchema = type({
  'BackupPlanId?': type(StringSchema).and(
    type('unknown').describe('Uniquely identifies a backup plan.'),
  ),
  'BackupPlanArn?': type(ARNSchema).and(
    type('unknown').describe(
      'An Amazon Resource Name (ARN) that uniquely identifies a backup plan; for example, <code>arn:aws:backup:us-east-1:123456789012:plan:8F81F553-3A74-4A3F-B93D-B3360DC80C50</code>.',
    ),
  ),
  'DeletionDate?': type(TimestampSchema).and(
    type('unknown').describe(
      'The date and time a backup plan is deleted, in Unix format and Coordinated Universal Time (UTC). The value of <code>DeletionDate</code> is accurate to milliseconds. For example, the value 1516925490.087 represents Friday, January 26, 2018 12:11:30.087 AM.',
    ),
  ),
  'VersionId?': type(StringSchema).and(
    type('unknown').describe(
      'Unique, randomly generated, Unicode, UTF-8 encoded strings that are at most 1,024 bytes long. Version IDs cannot be edited.',
    ),
  ),
})

export type DeleteBackupPlanOutput = typeof DeleteBackupPlanOutputSchema.infer

export const InvalidRequestExceptionSchema = type('unknown')

export type InvalidRequestException = typeof InvalidRequestExceptionSchema.infer

export const ConflictExceptionSchema = type('unknown')

export type ConflictException = typeof ConflictExceptionSchema.infer

export const AccountIdSchema = type('string').and(/^[0-9]{12}$/)

export type AccountId = typeof AccountIdSchema.infer

export const BackupJobStateSchema = type(
  "'CREATED' | 'PENDING' | 'RUNNING' | 'ABORTING' | 'ABORTED' | 'COMPLETED' | 'FAILED' | 'EXPIRED' | 'PARTIAL'",
)

export type BackupJobState = typeof BackupJobStateSchema.infer

export const RecoveryPointCreatorSchema = type({
  'BackupPlanId?': type(StringSchema).and(
    type('unknown').describe('Uniquely identifies a backup plan.'),
  ),
  'BackupPlanArn?': type(ARNSchema).and(
    type('unknown').describe(
      'An Amazon Resource Name (ARN) that uniquely identifies a backup plan; for example, <code>arn:aws:backup:us-east-1:123456789012:plan:8F81F553-3A74-4A3F-B93D-B3360DC80C50</code>.',
    ),
  ),
  'BackupPlanVersion?': type(StringSchema).and(
    type('unknown').describe(
      'Version IDs are unique, randomly generated, Unicode, UTF-8 encoded strings that are at most 1,024 bytes long. They cannot be edited.',
    ),
  ),
  'BackupRuleId?': type(StringSchema).and(
    type('unknown').describe(
      'Uniquely identifies a rule used to schedule the backup of a selection of resources.',
    ),
  ),
}).describe(
  'Contains information about the backup plan and rule that Backup used to initiate the recovery point backup.',
)

export type RecoveryPointCreator = typeof RecoveryPointCreatorSchema.infer

export const BooleanSchema = type('boolean')

export type Boolean = typeof BooleanSchema.infer

export const BackupJobChildJobsInStateSchema = type({ '[string]': LongSchema })

export type BackupJobChildJobsInState = typeof BackupJobChildJobsInStateSchema.infer

export const DescribeBackupJobOutputSchema = type({
  'AccountId?': type(AccountIdSchema).and(
    type('unknown').describe('Returns the account ID that owns the backup job.'),
  ),
  'BackupJobId?': type(StringSchema).and(
    type('unknown').describe('Uniquely identifies a request to Backup to back up a resource.'),
  ),
  'BackupVaultName?': type(BackupVaultNameSchema).and(
    type('unknown').describe(
      'The name of a logical container where backups are stored. Backup vaults are identified by names that are unique to the account used to create them and the Amazon Web Services Region where they are created. They consist of lowercase letters, numbers, and hyphens.',
    ),
  ),
  'BackupVaultArn?': type(ARNSchema).and(
    type('unknown').describe(
      'An Amazon Resource Name (ARN) that uniquely identifies a backup vault; for example, <code>arn:aws:backup:us-east-1:123456789012:vault:aBackupVault</code>.',
    ),
  ),
  'RecoveryPointArn?': type(ARNSchema).and(
    type('unknown').describe(
      'An ARN that uniquely identifies a recovery point; for example, <code>arn:aws:backup:us-east-1:123456789012:recovery-point:1EB3B5E7-9EB0-435A-A80B-108B488B0D45</code>.',
    ),
  ),
  'ResourceArn?': type(ARNSchema).and(
    type('unknown').describe(
      'An ARN that uniquely identifies a saved resource. The format of the ARN depends on the resource type.',
    ),
  ),
  'CreationDate?': type(TimestampSchema).and(
    type('unknown').describe(
      'The date and time that a backup job is created, in Unix format and Coordinated Universal Time (UTC). The value of <code>CreationDate</code> is accurate to milliseconds. For example, the value 1516925490.087 represents Friday, January 26, 2018 12:11:30.087 AM.',
    ),
  ),
  'CompletionDate?': type(TimestampSchema).and(
    type('unknown').describe(
      'The date and time that a job to create a backup job is completed, in Unix format and Coordinated Universal Time (UTC). The value of <code>CompletionDate</code> is accurate to milliseconds. For example, the value 1516925490.087 represents Friday, January 26, 2018 12:11:30.087 AM.',
    ),
  ),
  'State?': type(BackupJobStateSchema).and(
    type('unknown').describe('The current state of a resource recovery point.'),
  ),
  'StatusMessage?': type(StringSchema).and(
    type('unknown').describe(
      'A detailed message explaining the status of the job to back up a resource.',
    ),
  ),
  'PercentDone?': type(StringSchema).and(
    type('unknown').describe(
      'Contains an estimated percentage that is complete of a job at the time the job status was queried.',
    ),
  ),
  'BackupSizeInBytes?': type(LongSchema).and(
    type('unknown').describe('The size, in bytes, of a backup.'),
  ),
  'IamRoleArn?': type(IAMRoleArnSchema).and(
    type('unknown').describe(
      'Specifies the IAM role ARN used to create the target recovery point; for example, <code>arn:aws:iam::123456789012:role/S3Access</code>.',
    ),
  ),
  'CreatedBy?': type(RecoveryPointCreatorSchema).and(
    type('unknown').describe(
      'Contains identifying information about the creation of a backup job, including the <code>BackupPlanArn</code>, <code>BackupPlanId</code>, <code>BackupPlanVersion</code>, and <code>BackupRuleId</code> of the backup plan that is used to create it.',
    ),
  ),
  'ResourceType?': type(ResourceTypeSchema).and(
    type('unknown').describe(
      'The type of Amazon Web Services resource to be backed up; for example, an Amazon Elastic Block Store (Amazon EBS) volume or an Amazon Relational Database Service (Amazon RDS) database.',
    ),
  ),
  'BytesTransferred?': type(LongSchema).and(
    type('unknown').describe(
      'The size in bytes transferred to a backup vault at the time that the job status was queried.',
    ),
  ),
  'ExpectedCompletionDate?': type(TimestampSchema).and(
    type('unknown').describe(
      'The date and time that a job to back up resources is expected to be completed, in Unix format and Coordinated Universal Time (UTC). The value of <code>ExpectedCompletionDate</code> is accurate to milliseconds. For example, the value 1516925490.087 represents Friday, January 26, 2018 12:11:30.087 AM.',
    ),
  ),
  'StartBy?': type(TimestampSchema).and(
    type('unknown').describe(
      'Specifies the time in Unix format and Coordinated Universal Time (UTC) when a backup job must be started before it is canceled. The value is calculated by adding the start window to the scheduled time. So if the scheduled time were 6:00 PM and the start window is 2 hours, the <code>StartBy</code> time would be 8:00 PM on the date specified. The value of <code>StartBy</code> is accurate to milliseconds. For example, the value 1516925490.087 represents Friday, January 26, 2018 12:11:30.087 AM.',
    ),
  ),
  'BackupOptions?': type(BackupOptionsSchema).and(
    type('unknown').describe(
      'Represents the options specified as part of backup plan or on-demand backup job.',
    ),
  ),
  'BackupType?': type(StringSchema).and(
    type('unknown').describe(
      'Represents the actual backup type selected for a backup job. For example, if a successful Windows Volume Shadow Copy Service (VSS) backup was taken, <code>BackupType</code> returns <code>"WindowsVSS"</code>. If <code>BackupType</code> is empty, then the backup type was a regular backup.',
    ),
  ),
  'ParentJobId?': type(StringSchema).and(
    type('unknown').describe('This returns the parent (composite) resource backup job ID.'),
  ),
  'IsParent?': type(BooleanSchema).and(
    type('unknown').describe(
      'This returns the boolean value that a backup job is a parent (composite) job.',
    ),
  ),
  'NumberOfChildJobs?': type(LongSchema).and(
    type('unknown').describe('This returns the number of child (nested) backup jobs.'),
  ),
  'ChildJobsInState?': type(BackupJobChildJobsInStateSchema).and(
    type('unknown').describe(
      'This returns the statistics of the included child (nested) backup jobs.',
    ),
  ),
  'ResourceName?': type(StringSchema).and(
    type('unknown').describe(
      'This is the non-unique name of the resource that belongs to the specified backup.',
    ),
  ),
})

export type DescribeBackupJobOutput = typeof DescribeBackupJobOutputSchema.infer

export const DependencyFailureExceptionSchema = type('unknown')

export type DependencyFailureException = typeof DependencyFailureExceptionSchema.infer

export const Long2Schema = type('number.integer')

export type Long2 = typeof Long2Schema.infer

export const DescribeBackupVaultOutputSchema = type({
  'BackupVaultName?': type(StringSchema).and(
    type('unknown').describe(
      'The name of a logical container where backups are stored. Backup vaults are identified by names that are unique to the account used to create them and the Region where they are created. They consist of lowercase letters, numbers, and hyphens.',
    ),
  ),
  'BackupVaultArn?': type(ARNSchema).and(
    type('unknown').describe(
      'An Amazon Resource Name (ARN) that uniquely identifies a backup vault; for example, <code>arn:aws:backup:us-east-1:123456789012:vault:aBackupVault</code>.',
    ),
  ),
  'EncryptionKeyArn?': type(ARNSchema).and(
    type('unknown').describe(
      'The server-side encryption key that is used to protect your backups; for example, <code>arn:aws:kms:us-west-2:111122223333:key/1234abcd-12ab-34cd-56ef-1234567890ab</code>.',
    ),
  ),
  'CreationDate?': type(TimestampSchema).and(
    type('unknown').describe(
      'The date and time that a backup vault is created, in Unix format and Coordinated Universal Time (UTC). The value of <code>CreationDate</code> is accurate to milliseconds. For example, the value 1516925490.087 represents Friday, January 26, 2018 12:11:30.087 AM.',
    ),
  ),
  'CreatorRequestId?': type(StringSchema).and(
    type('unknown').describe(
      'A unique string that identifies the request and allows failed requests to be retried without the risk of running the operation twice.',
    ),
  ),
  'NumberOfRecoveryPoints?': type(Long2Schema).and(
    type('unknown').describe('The number of recovery points that are stored in a backup vault.'),
  ),
  'Locked?': type(Boolean2Schema).and(
    type('unknown').describe(
      'A Boolean that indicates whether Backup Vault Lock is currently protecting the backup vault. <code>True</code> means that Vault Lock causes delete or update operations on the recovery points stored in the vault to fail.',
    ),
  ),
  'MinRetentionDays?': type(LongSchema).and(
    type('unknown').describe(
      "<p>The Backup Vault Lock setting that specifies the minimum retention period that the vault retains its recovery points. If this parameter is not specified, Vault Lock does not enforce a minimum retention period.</p> <p>If specified, any backup or copy job to the vault must have a lifecycle policy with a retention period equal to or longer than the minimum retention period. If the job's retention period is shorter than that minimum retention period, then the vault fails the backup or copy job, and you should either modify your lifecycle settings or use a different vault. Recovery points already stored in the vault prior to Vault Lock are not affected.</p>",
    ),
  ),
  'MaxRetentionDays?': type(LongSchema).and(
    type('unknown').describe(
      "<p>The Backup Vault Lock setting that specifies the maximum retention period that the vault retains its recovery points. If this parameter is not specified, Vault Lock does not enforce a maximum retention period on the recovery points in the vault (allowing indefinite storage).</p> <p>If specified, any backup or copy job to the vault must have a lifecycle policy with a retention period equal to or shorter than the maximum retention period. If the job's retention period is longer than that maximum retention period, then the vault fails the backup or copy job, and you should either modify your lifecycle settings or use a different vault. Recovery points already stored in the vault prior to Vault Lock are not affected.</p>",
    ),
  ),
  'LockDate?': type(TimestampSchema).and(
    type('unknown').describe(
      '<p>The date and time when Backup Vault Lock configuration cannot be changed or deleted.</p> <p>If you applied Vault Lock to your vault without specifying a lock date, you can change any of your Vault Lock settings, or delete Vault Lock from the vault entirely, at any time.</p> <p>This value is in Unix format, Coordinated Universal Time (UTC), and accurate to milliseconds. For example, the value 1516925490.087 represents Friday, January 26, 2018 12:11:30.087 AM.</p>',
    ),
  ),
})

export type DescribeBackupVaultOutput = typeof DescribeBackupVaultOutputSchema.infer

export const CopyJobStateSchema = type("'CREATED' | 'RUNNING' | 'COMPLETED' | 'FAILED' | 'PARTIAL'")

export type CopyJobState = typeof CopyJobStateSchema.infer

export const CopyJobChildJobsInStateSchema = type({ '[string]': LongSchema })

export type CopyJobChildJobsInState = typeof CopyJobChildJobsInStateSchema.infer

export const CopyJobSchema = type({
  'AccountId?': type(AccountIdSchema).and(
    type('unknown').describe('The account ID that owns the copy job.'),
  ),
  'CopyJobId?': type(StringSchema).and(type('unknown').describe('Uniquely identifies a copy job.')),
  'SourceBackupVaultArn?': type(ARNSchema).and(
    type('unknown').describe(
      'An Amazon Resource Name (ARN) that uniquely identifies a source copy vault; for example, <code>arn:aws:backup:us-east-1:123456789012:vault:aBackupVault</code>. ',
    ),
  ),
  'SourceRecoveryPointArn?': type(ARNSchema).and(
    type('unknown').describe(
      'An ARN that uniquely identifies a source recovery point; for example, <code>arn:aws:backup:us-east-1:123456789012:recovery-point:1EB3B5E7-9EB0-435A-A80B-108B488B0D45</code>.',
    ),
  ),
  'DestinationBackupVaultArn?': type(ARNSchema).and(
    type('unknown').describe(
      'An Amazon Resource Name (ARN) that uniquely identifies a destination copy vault; for example, <code>arn:aws:backup:us-east-1:123456789012:vault:aBackupVault</code>.',
    ),
  ),
  'DestinationRecoveryPointArn?': type(ARNSchema).and(
    type('unknown').describe(
      'An ARN that uniquely identifies a destination recovery point; for example, <code>arn:aws:backup:us-east-1:123456789012:recovery-point:1EB3B5E7-9EB0-435A-A80B-108B488B0D45</code>.',
    ),
  ),
  'ResourceArn?': type(ARNSchema).and(
    type('unknown').describe(
      'The Amazon Web Services resource to be copied; for example, an Amazon Elastic Block Store (Amazon EBS) volume or an Amazon Relational Database Service (Amazon RDS) database.',
    ),
  ),
  'CreationDate?': type(TimestampSchema).and(
    type('unknown').describe(
      'The date and time a copy job is created, in Unix format and Coordinated Universal Time (UTC). The value of <code>CreationDate</code> is accurate to milliseconds. For example, the value 1516925490.087 represents Friday, January 26, 2018 12:11:30.087 AM.',
    ),
  ),
  'CompletionDate?': type(TimestampSchema).and(
    type('unknown').describe(
      'The date and time a copy job is completed, in Unix format and Coordinated Universal Time (UTC). The value of <code>CompletionDate</code> is accurate to milliseconds. For example, the value 1516925490.087 represents Friday, January 26, 2018 12:11:30.087 AM.',
    ),
  ),
  'State?': type(CopyJobStateSchema).and(
    type('unknown').describe('The current state of a copy job.'),
  ),
  'StatusMessage?': type(StringSchema).and(
    type('unknown').describe(
      'A detailed message explaining the status of the job to copy a resource.',
    ),
  ),
  'BackupSizeInBytes?': type(LongSchema).and(
    type('unknown').describe('The size, in bytes, of a copy job.'),
  ),
  'IamRoleArn?': type(IAMRoleArnSchema).and(
    type('unknown').describe(
      'Specifies the IAM role ARN used to copy the target recovery point; for example, <code>arn:aws:iam::123456789012:role/S3Access</code>.',
    ),
  ),
  'CreatedBy?': RecoveryPointCreatorSchema,
  'ResourceType?': type(ResourceTypeSchema).and(
    type('unknown').describe(
      'The type of Amazon Web Services resource to be copied; for example, an Amazon Elastic Block Store (Amazon EBS) volume or an Amazon Relational Database Service (Amazon RDS) database.',
    ),
  ),
  'ParentJobId?': type(StringSchema).and(
    type('unknown').describe(
      'This uniquely identifies a request to Backup to copy a resource. The return will be the parent (composite) job ID.',
    ),
  ),
  'IsParent?': type(BooleanSchema).and(
    type('unknown').describe(
      'This is a boolean value indicating this is a parent (composite) copy job.',
    ),
  ),
  'CompositeMemberIdentifier?': type(StringSchema).and(
    type('unknown').describe(
      'This is the identifier of a resource within a composite group, such as nested (child) recovery point belonging to a composite (parent) stack. The ID is transferred from the <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/resources-section-structure.html#resources-section-structure-syntax"> logical ID</a> within a stack.',
    ),
  ),
  'NumberOfChildJobs?': type(LongSchema).and(
    type('unknown').describe('This is the number of child (nested) copy jobs.'),
  ),
  'ChildJobsInState?': type(CopyJobChildJobsInStateSchema).and(
    type('unknown').describe(
      'This returns the statistics of the included child (nested) copy jobs.',
    ),
  ),
  'ResourceName?': type(StringSchema).and(
    type('unknown').describe(
      'This is the non-unique name of the resource that belongs to the specified backup.',
    ),
  ),
}).describe('Contains detailed information about a copy job.')

export type CopyJob = typeof CopyJobSchema.infer

export const DescribeCopyJobOutputSchema = type({
  'CopyJob?': type(CopyJobSchema).and(
    type('unknown').describe('Contains detailed information about a copy job.'),
  ),
})

export type DescribeCopyJobOutput = typeof DescribeCopyJobOutputSchema.infer

export const FrameworkDescriptionSchema = type('string')
  .and(/.*\S.*/)
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))

export type FrameworkDescription = typeof FrameworkDescriptionSchema.infer

export const FrameworkControlsSchema = type(FrameworkControlSchema).array()

export type FrameworkControls = typeof FrameworkControlsSchema.infer

export const DescribeFrameworkOutputSchema = type({
  'FrameworkName?': type(FrameworkNameSchema).and(
    type('unknown').describe('The unique name of a framework.'),
  ),
  'FrameworkArn?': type(ARNSchema).and(
    type('unknown').describe(
      'An Amazon Resource Name (ARN) that uniquely identifies a resource. The format of the ARN depends on the resource type.',
    ),
  ),
  'FrameworkDescription?': type(FrameworkDescriptionSchema).and(
    type('unknown').describe('An optional description of the framework.'),
  ),
  'FrameworkControls?': type(FrameworkControlsSchema).and(
    type('unknown').describe(
      'A list of the controls that make up the framework. Each control in the list has a name, input parameters, and scope.',
    ),
  ),
  'CreationTime?': type(TimestampSchema).and(
    type('unknown').describe(
      'The date and time that a framework is created, in ISO 8601 representation. The value of <code>CreationTime</code> is accurate to milliseconds. For example, 2020-07-10T15:00:00.000-08:00 represents the 10th of July 2020 at 3:00 PM 8 hours behind UTC.',
    ),
  ),
  'DeploymentStatus?': type(StringSchema).and(
    type('unknown').describe(
      '<p>The deployment status of a framework. The statuses are:</p> <p> <code>CREATE_IN_PROGRESS | UPDATE_IN_PROGRESS | DELETE_IN_PROGRESS | COMPLETED | FAILED</code> </p>',
    ),
  ),
  'FrameworkStatus?': type(StringSchema).and(
    type('unknown').describe(
      '<p>A framework consists of one or more controls. Each control governs a resource, such as backup plans, backup selections, backup vaults, or recovery points. You can also turn Config recording on or off for each resource. The statuses are:</p> <ul> <li> <p> <code>ACTIVE</code> when recording is turned on for all resources governed by the framework.</p> </li> <li> <p> <code>PARTIALLY_ACTIVE</code> when recording is turned off for at least one resource governed by the framework.</p> </li> <li> <p> <code>INACTIVE</code> when recording is turned off for all resources governed by the framework.</p> </li> <li> <p> <code>UNAVAILABLE</code> when Backup is unable to validate recording status at this time.</p> </li> </ul>',
    ),
  ),
  'IdempotencyToken?': type(StringSchema).and(
    type('unknown').describe(
      'A customer-chosen string that you can use to distinguish between otherwise identical calls to <code>DescribeFrameworkOutput</code>. Retrying a successful request with the same idempotency token results in a success message with no action taken.',
    ),
  ),
})

export type DescribeFrameworkOutput = typeof DescribeFrameworkOutputSchema.infer

export const GlobalSettingsValueSchema = type('string')

export type GlobalSettingsValue = typeof GlobalSettingsValueSchema.infer

export const GlobalSettingsSchema = type({ '[string]': GlobalSettingsValueSchema })

export type GlobalSettings = typeof GlobalSettingsSchema.infer

export const DescribeGlobalSettingsOutputSchema = type({
  'GlobalSettings?': type(GlobalSettingsSchema).and(
    type('unknown').describe('The status of the flag <code>isCrossAccountBackupEnabled</code>.'),
  ),
  'LastUpdateTime?': type(TimestampSchema).and(
    type('unknown').describe(
      'The date and time that the flag <code>isCrossAccountBackupEnabled</code> was last updated. This update is in Unix format and Coordinated Universal Time (UTC). The value of <code>LastUpdateTime</code> is accurate to milliseconds. For example, the value 1516925490.087 represents Friday, January 26, 2018 12:11:30.087 AM.',
    ),
  ),
})

export type DescribeGlobalSettingsOutput = typeof DescribeGlobalSettingsOutputSchema.infer

export const DescribeProtectedResourceOutputSchema = type({
  'ResourceArn?': type(ARNSchema).and(
    type('unknown').describe(
      'An ARN that uniquely identifies a resource. The format of the ARN depends on the resource type.',
    ),
  ),
  'ResourceType?': type(ResourceTypeSchema).and(
    type('unknown').describe(
      'The type of Amazon Web Services resource saved as a recovery point; for example, an Amazon EBS volume or an Amazon RDS database.',
    ),
  ),
  'LastBackupTime?': type(TimestampSchema).and(
    type('unknown').describe(
      'The date and time that a resource was last backed up, in Unix format and Coordinated Universal Time (UTC). The value of <code>LastBackupTime</code> is accurate to milliseconds. For example, the value 1516925490.087 represents Friday, January 26, 2018 12:11:30.087 AM.',
    ),
  ),
  'ResourceName?': type(StringSchema).and(
    type('unknown').describe(
      'This is the non-unique name of the resource that belongs to the specified backup.',
    ),
  ),
})

export type DescribeProtectedResourceOutput = typeof DescribeProtectedResourceOutputSchema.infer

export const RecoveryPointStatusSchema = type("'COMPLETED' | 'PARTIAL' | 'DELETING' | 'EXPIRED'")

export type RecoveryPointStatus = typeof RecoveryPointStatusSchema.infer

export const CalculatedLifecycleSchema = type({
  'MoveToColdStorageAt?': type(TimestampSchema).and(
    type('unknown').describe(
      'A timestamp that specifies when to transition a recovery point to cold storage.',
    ),
  ),
  'DeleteAt?': type(TimestampSchema).and(
    type('unknown').describe('A timestamp that specifies when to delete a recovery point.'),
  ),
}).describe(
  '<p>Contains <code>DeleteAt</code> and <code>MoveToColdStorageAt</code> timestamps, which are used to specify a lifecycle for a recovery point.</p> <p>The lifecycle defines when a protected resource is transitioned to cold storage and when it expires. Backup transitions and expires backups automatically according to the lifecycle that you define.</p> <p>Backups transitioned to cold storage must be stored in cold storage for a minimum of 90 days. Therefore, the “retention” setting must be 90 days greater than the “transition to cold after days” setting. The “transition to cold after days” setting cannot be changed after a backup has been transitioned to cold.</p> <p>Resource types that are able to be transitioned to cold storage are listed in the "Lifecycle to cold storage" section of the <a href="https://docs.aws.amazon.com/aws-backup/latest/devguide/whatisbackup.html#features-by-resource"> Feature availability by resource</a> table. Backup ignores this expression for other resource types.</p>',
)

export type CalculatedLifecycle = typeof CalculatedLifecycleSchema.infer

export const StorageClassSchema = type("'WARM' | 'COLD' | 'DELETED'")

export type StorageClass = typeof StorageClassSchema.infer

export const DescribeRecoveryPointOutputSchema = type({
  'RecoveryPointArn?': type(ARNSchema).and(
    type('unknown').describe(
      'An ARN that uniquely identifies a recovery point; for example, <code>arn:aws:backup:us-east-1:123456789012:recovery-point:1EB3B5E7-9EB0-435A-A80B-108B488B0D45</code>.',
    ),
  ),
  'BackupVaultName?': type(BackupVaultNameSchema).and(
    type('unknown').describe(
      'The name of a logical container where backups are stored. Backup vaults are identified by names that are unique to the account used to create them and the Region where they are created. They consist of lowercase letters, numbers, and hyphens.',
    ),
  ),
  'BackupVaultArn?': type(ARNSchema).and(
    type('unknown').describe(
      'An ARN that uniquely identifies a backup vault; for example, <code>arn:aws:backup:us-east-1:123456789012:vault:aBackupVault</code>.',
    ),
  ),
  'SourceBackupVaultArn?': type(ARNSchema).and(
    type('unknown').describe(
      'An Amazon Resource Name (ARN) that uniquely identifies the source vault where the resource was originally backed up in; for example, <code>arn:aws:backup:us-east-1:123456789012:vault:BackupVault</code>. If the recovery is restored to the same Amazon Web Services account or Region, this value will be <code>null</code>.',
    ),
  ),
  'ResourceArn?': type(ARNSchema).and(
    type('unknown').describe(
      'An ARN that uniquely identifies a saved resource. The format of the ARN depends on the resource type.',
    ),
  ),
  'ResourceType?': type(ResourceTypeSchema).and(
    type('unknown').describe(
      'The type of Amazon Web Services resource to save as a recovery point; for example, an Amazon Elastic Block Store (Amazon EBS) volume or an Amazon Relational Database Service (Amazon RDS) database.',
    ),
  ),
  'CreatedBy?': type(RecoveryPointCreatorSchema).and(
    type('unknown').describe(
      'Contains identifying information about the creation of a recovery point, including the <code>BackupPlanArn</code>, <code>BackupPlanId</code>, <code>BackupPlanVersion</code>, and <code>BackupRuleId</code> of the backup plan used to create it.',
    ),
  ),
  'IamRoleArn?': type(IAMRoleArnSchema).and(
    type('unknown').describe(
      'Specifies the IAM role ARN used to create the target recovery point; for example, <code>arn:aws:iam::123456789012:role/S3Access</code>.',
    ),
  ),
  'Status?': type(RecoveryPointStatusSchema).and(
    type('unknown').describe(
      '<p>A status code specifying the state of the recovery point.</p> <p> <code>PARTIAL</code> status indicates Backup could not create the recovery point before the backup window closed. To increase your backup plan window using the API, see <a href="https://docs.aws.amazon.com/aws-backup/latest/devguide/API_UpdateBackupPlan.html">UpdateBackupPlan</a>. You can also increase your backup plan window using the Console by choosing and editing your backup plan.</p> <p> <code>EXPIRED</code> status indicates that the recovery point has exceeded its retention period, but Backup lacks permission or is otherwise unable to delete it. To manually delete these recovery points, see <a href="https://docs.aws.amazon.com/aws-backup/latest/devguide/gs-cleanup-resources.html#cleanup-backups"> Step 3: Delete the recovery points</a> in the <i>Clean up resources</i> section of <i>Getting started</i>.</p> <p> <code>STOPPED</code> status occurs on a continuous backup where a user has taken some action that causes the continuous backup to be disabled. This can be caused by the removal of permissions, turning off versioning, turning off events being sent to EventBridge, or disabling the EventBridge rules that are put in place by Backup.</p> <p>To resolve <code>STOPPED</code> status, ensure that all requested permissions are in place and that versioning is enabled on the S3 bucket. Once these conditions are met, the next instance of a backup rule running will result in a new continuous recovery point being created. The recovery points with STOPPED status do not need to be deleted.</p>',
    ),
  ),
  'StatusMessage?': type(StringSchema).and(
    type('unknown').describe(
      'A status message explaining the reason for the recovery point deletion failure.',
    ),
  ),
  'CreationDate?': type(TimestampSchema).and(
    type('unknown').describe(
      'The date and time that a recovery point is created, in Unix format and Coordinated Universal Time (UTC). The value of <code>CreationDate</code> is accurate to milliseconds. For example, the value 1516925490.087 represents Friday, January 26, 2018 12:11:30.087 AM.',
    ),
  ),
  'CompletionDate?': type(TimestampSchema).and(
    type('unknown').describe(
      'The date and time that a job to create a recovery point is completed, in Unix format and Coordinated Universal Time (UTC). The value of <code>CompletionDate</code> is accurate to milliseconds. For example, the value 1516925490.087 represents Friday, January 26, 2018 12:11:30.087 AM.',
    ),
  ),
  'BackupSizeInBytes?': type(LongSchema).and(
    type('unknown').describe('The size, in bytes, of a backup.'),
  ),
  'CalculatedLifecycle?': type(CalculatedLifecycleSchema).and(
    type('unknown').describe(
      'A <code>CalculatedLifecycle</code> object containing <code>DeleteAt</code> and <code>MoveToColdStorageAt</code> timestamps.',
    ),
  ),
  'Lifecycle?': type(LifecycleSchema).and(
    type('unknown').describe(
      '<p>The lifecycle defines when a protected resource is transitioned to cold storage and when it expires. Backup transitions and expires backups automatically according to the lifecycle that you define.</p> <p>Backups that are transitioned to cold storage must be stored in cold storage for a minimum of 90 days. Therefore, the “retention” setting must be 90 days greater than the “transition to cold after days” setting. The “transition to cold after days” setting cannot be changed after a backup has been transitioned to cold. </p> <p>Resource types that are able to be transitioned to cold storage are listed in the "Lifecycle to cold storage" section of the <a href="https://docs.aws.amazon.com/aws-backup/latest/devguide/whatisbackup.html#features-by-resource"> Feature availability by resource</a> table. Backup ignores this expression for other resource types.</p>',
    ),
  ),
  'EncryptionKeyArn?': type(ARNSchema).and(
    type('unknown').describe(
      'The server-side encryption key used to protect your backups; for example, <code>arn:aws:kms:us-west-2:111122223333:key/1234abcd-12ab-34cd-56ef-1234567890ab</code>.',
    ),
  ),
  'IsEncrypted?': type(BooleanSchema).and(
    type('unknown').describe(
      'A Boolean value that is returned as <code>TRUE</code> if the specified recovery point is encrypted, or <code>FALSE</code> if the recovery point is not encrypted.',
    ),
  ),
  'StorageClass?': type(StorageClassSchema).and(
    type('unknown').describe(
      'Specifies the storage class of the recovery point. Valid values are <code>WARM</code> or <code>COLD</code>.',
    ),
  ),
  'LastRestoreTime?': type(TimestampSchema).and(
    type('unknown').describe(
      'The date and time that a recovery point was last restored, in Unix format and Coordinated Universal Time (UTC). The value of <code>LastRestoreTime</code> is accurate to milliseconds. For example, the value 1516925490.087 represents Friday, January 26, 2018 12:11:30.087 AM.',
    ),
  ),
  'ParentRecoveryPointArn?': type(ARNSchema).and(
    type('unknown').describe(
      'This is an ARN that uniquely identifies a parent (composite) recovery point; for example, <code>arn:aws:backup:us-east-1:123456789012:recovery-point:1EB3B5E7-9EB0-435A-A80B-108B488B0D45</code>.',
    ),
  ),
  'CompositeMemberIdentifier?': type(StringSchema).and(
    type('unknown').describe(
      'This is the identifier of a resource within a composite group, such as nested (child) recovery point belonging to a composite (parent) stack. The ID is transferred from the <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/resources-section-structure.html#resources-section-structure-syntax"> logical ID</a> within a stack.',
    ),
  ),
  'IsParent?': type(BooleanSchema).and(
    type('unknown').describe(
      'This returns the boolean value that a recovery point is a parent (composite) job.',
    ),
  ),
  'ResourceName?': type(StringSchema).and(
    type('unknown').describe(
      'This is the non-unique name of the resource that belongs to the specified backup.',
    ),
  ),
})

export type DescribeRecoveryPointOutput = typeof DescribeRecoveryPointOutputSchema.infer

export const IsEnabledSchema = type('boolean')

export type IsEnabled = typeof IsEnabledSchema.infer

export const ResourceTypeOptInPreferenceSchema = type({ '[string]': IsEnabledSchema })

export type ResourceTypeOptInPreference = typeof ResourceTypeOptInPreferenceSchema.infer

export const ResourceTypeManagementPreferenceSchema = type({ '[string]': IsEnabledSchema })

export type ResourceTypeManagementPreference = typeof ResourceTypeManagementPreferenceSchema.infer

export const DescribeRegionSettingsOutputSchema = type({
  'ResourceTypeOptInPreference?': type(ResourceTypeOptInPreferenceSchema).and(
    type('unknown').describe(
      'Returns a list of all services along with the opt-in preferences in the Region.',
    ),
  ),
  'ResourceTypeManagementPreference?': type(ResourceTypeManagementPreferenceSchema).and(
    type('unknown').describe(
      '<p>Returns whether Backup fully manages the backups for a resource type.</p> <p>For the benefits of full Backup management, see <a href="https://docs.aws.amazon.com/aws-backup/latest/devguide/whatisbackup.html#full-management"> Full Backup management</a>.</p> <p>For a list of resource types and whether each supports full Backup management, see the <a href="https://docs.aws.amazon.com/aws-backup/latest/devguide/whatisbackup.html#features-by-resource"> Feature availability by resource</a> table.</p> <p>If <code>"DynamoDB":false</code>, you can enable full Backup management for DynamoDB backup by enabling <a href="https://docs.aws.amazon.com/aws-backup/latest/devguide/advanced-ddb-backup.html#advanced-ddb-backup-enable-cli"> Backup\'s advanced DynamoDB backup features</a>.</p>',
    ),
  ),
})

export type DescribeRegionSettingsOutput = typeof DescribeRegionSettingsOutputSchema.infer

export const ReportJobIdSchema = type('string')

export type ReportJobId = typeof ReportJobIdSchema.infer

export const ReportDestinationSchema = type({
  'S3BucketName?': type(StringSchema).and(
    type('unknown').describe('The unique name of the Amazon S3 bucket that receives your reports.'),
  ),
  'S3Keys?': type(StringListSchema).and(
    type('unknown').describe(
      'The object key that uniquely identifies your reports in your S3 bucket.',
    ),
  ),
}).describe('Contains information from your report job about your report destination.')

export type ReportDestination = typeof ReportDestinationSchema.infer

export const ReportJobSchema = type({
  'ReportJobId?': type(ReportJobIdSchema).and(
    type('unknown').describe(
      'The identifier for a report job. A unique, randomly generated, Unicode, UTF-8 encoded string that is at most 1,024 bytes long. Report job IDs cannot be edited.',
    ),
  ),
  'ReportPlanArn?': type(ARNSchema).and(
    type('unknown').describe(
      'An Amazon Resource Name (ARN) that uniquely identifies a resource. The format of the ARN depends on the resource type.',
    ),
  ),
  'ReportTemplate?': type(StringSchema).and(
    type('unknown').describe(
      '<p>Identifies the report template for the report. Reports are built using a report template. The report templates are: </p> <p> <code>RESOURCE_COMPLIANCE_REPORT | CONTROL_COMPLIANCE_REPORT | BACKUP_JOB_REPORT | COPY_JOB_REPORT | RESTORE_JOB_REPORT</code> </p>',
    ),
  ),
  'CreationTime?': type(TimestampSchema).and(
    type('unknown').describe(
      'The date and time that a report job is created, in Unix format and Coordinated Universal Time (UTC). The value of <code>CreationTime</code> is accurate to milliseconds. For example, the value 1516925490.087 represents Friday, January 26, 2018 12:11:30.087 AM.',
    ),
  ),
  'CompletionTime?': type(TimestampSchema).and(
    type('unknown').describe(
      'The date and time that a report job is completed, in Unix format and Coordinated Universal Time (UTC). The value of <code>CompletionTime</code> is accurate to milliseconds. For example, the value 1516925490.087 represents Friday, January 26, 2018 12:11:30.087 AM.',
    ),
  ),
  'Status?': type(StringSchema).and(
    type('unknown').describe(
      '<p>The status of a report job. The statuses are:</p> <p> <code>CREATED | RUNNING | COMPLETED | FAILED</code> </p> <p> <code>COMPLETED</code> means that the report is available for your review at your designated destination. If the status is <code>FAILED</code>, review the <code>StatusMessage</code> for the reason.</p>',
    ),
  ),
  'StatusMessage?': type(StringSchema).and(
    type('unknown').describe('A message explaining the status of the report job.'),
  ),
  'ReportDestination?': type(ReportDestinationSchema).and(
    type('unknown').describe(
      'The S3 bucket name and S3 keys for the destination where the report job publishes the report.',
    ),
  ),
}).describe(
  'Contains detailed information about a report job. A report job compiles a report based on a report plan and publishes it to Amazon S3.',
)

export type ReportJob = typeof ReportJobSchema.infer

export const DescribeReportJobOutputSchema = type({
  'ReportJob?': type(ReportJobSchema).and(
    type('unknown').describe(
      'A list of information about a report job, including its completion and creation times, report destination, unique report job ID, Amazon Resource Name (ARN), report template, status, and status message.',
    ),
  ),
})

export type DescribeReportJobOutput = typeof DescribeReportJobOutputSchema.infer

export const ReportPlanDescriptionSchema = type('string')
  .and(/.*\S.*/)
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))

export type ReportPlanDescription = typeof ReportPlanDescriptionSchema.infer

export const ReportSettingSchema = type({
  ReportTemplate: type(StringSchema).and(
    type('unknown').describe(
      '<p>Identifies the report template for the report. Reports are built using a report template. The report templates are:</p> <p> <code>RESOURCE_COMPLIANCE_REPORT | CONTROL_COMPLIANCE_REPORT | BACKUP_JOB_REPORT | COPY_JOB_REPORT | RESTORE_JOB_REPORT</code> </p>',
    ),
  ),
  'FrameworkArns?': type(StringListSchema).and(
    type('unknown').describe('The Amazon Resource Names (ARNs) of the frameworks a report covers.'),
  ),
  'NumberOfFrameworks?': type(IntegerSchema).and(
    type('unknown').describe('The number of frameworks a report covers.'),
  ),
  'Accounts?': type(StringListSchema).and(
    type('unknown').describe('These are the accounts to be included in the report.'),
  ),
  'OrganizationUnits?': type(StringListSchema).and(
    type('unknown').describe('These are the Organizational Units to be included in the report.'),
  ),
  'Regions?': type(StringListSchema).and(
    type('unknown').describe('These are the Regions to be included in the report.'),
  ),
}).describe('Contains detailed information about a report setting.')

export type ReportSetting = typeof ReportSettingSchema.infer

export const ReportDeliveryChannelSchema = type({
  S3BucketName: type(StringSchema).and(
    type('unknown').describe('The unique name of the S3 bucket that receives your reports.'),
  ),
  'S3KeyPrefix?': type(StringSchema).and(
    type('unknown').describe(
      'The prefix for where Backup Audit Manager delivers your reports to Amazon S3. The prefix is this part of the following path: s3://your-bucket-name/<code>prefix</code>/Backup/us-west-2/year/month/day/report-name. If not specified, there is no prefix.',
    ),
  ),
  'Formats?': type(FormatListSchema).and(
    type('unknown').describe(
      'A list of the format of your reports: <code>CSV</code>, <code>JSON</code>, or both. If not specified, the default format is <code>CSV</code>.',
    ),
  ),
}).describe(
  'Contains information from your report plan about where to deliver your reports, specifically your Amazon S3 bucket name, S3 key prefix, and the formats of your reports.',
)

export type ReportDeliveryChannel = typeof ReportDeliveryChannelSchema.infer

export const ReportPlanSchema = type({
  'ReportPlanArn?': type(ARNSchema).and(
    type('unknown').describe(
      'An Amazon Resource Name (ARN) that uniquely identifies a resource. The format of the ARN depends on the resource type.',
    ),
  ),
  'ReportPlanName?': type(ReportPlanNameSchema).and(
    type('unknown').describe(
      'The unique name of the report plan. This name is between 1 and 256 characters starting with a letter, and consisting of letters (a-z, A-Z), numbers (0-9), and underscores (_).',
    ),
  ),
  'ReportPlanDescription?': type(ReportPlanDescriptionSchema).and(
    type('unknown').describe(
      'An optional description of the report plan with a maximum 1,024 characters.',
    ),
  ),
  'ReportSetting?': type(ReportSettingSchema).and(
    type('unknown').describe(
      '<p>Identifies the report template for the report. Reports are built using a report template. The report templates are:</p> <p> <code>RESOURCE_COMPLIANCE_REPORT | CONTROL_COMPLIANCE_REPORT | BACKUP_JOB_REPORT | COPY_JOB_REPORT | RESTORE_JOB_REPORT</code> </p> <p>If the report template is <code>RESOURCE_COMPLIANCE_REPORT</code> or <code>CONTROL_COMPLIANCE_REPORT</code>, this API resource also describes the report coverage by Amazon Web Services Regions and frameworks.</p>',
    ),
  ),
  'ReportDeliveryChannel?': type(ReportDeliveryChannelSchema).and(
    type('unknown').describe(
      'Contains information about where and how to deliver your reports, specifically your Amazon S3 bucket name, S3 key prefix, and the formats of your reports.',
    ),
  ),
  'DeploymentStatus?': type(StringSchema).and(
    type('unknown').describe(
      '<p>The deployment status of a report plan. The statuses are:</p> <p> <code>CREATE_IN_PROGRESS | UPDATE_IN_PROGRESS | DELETE_IN_PROGRESS | COMPLETED</code> </p>',
    ),
  ),
  'CreationTime?': type(TimestampSchema).and(
    type('unknown').describe(
      'The date and time that a report plan is created, in Unix format and Coordinated Universal Time (UTC). The value of <code>CreationTime</code> is accurate to milliseconds. For example, the value 1516925490.087 represents Friday, January 26, 2018 12:11:30.087 AM.',
    ),
  ),
  'LastAttemptedExecutionTime?': type(TimestampSchema).and(
    type('unknown').describe(
      'The date and time that a report job associated with this report plan last attempted to run, in Unix format and Coordinated Universal Time (UTC). The value of <code>LastAttemptedExecutionTime</code> is accurate to milliseconds. For example, the value 1516925490.087 represents Friday, January 26, 2018 12:11:30.087 AM.',
    ),
  ),
  'LastSuccessfulExecutionTime?': type(TimestampSchema).and(
    type('unknown').describe(
      'The date and time that a report job associated with this report plan last successfully ran, in Unix format and Coordinated Universal Time (UTC). The value of <code>LastSuccessfulExecutionTime</code> is accurate to milliseconds. For example, the value 1516925490.087 represents Friday, January 26, 2018 12:11:30.087 AM.',
    ),
  ),
}).describe('Contains detailed information about a report plan.')

export type ReportPlan = typeof ReportPlanSchema.infer

export const DescribeReportPlanOutputSchema = type({
  'ReportPlan?': type(ReportPlanSchema).and(
    type('unknown').describe(
      "Returns details about the report plan that is specified by its name. These details include the report plan's Amazon Resource Name (ARN), description, settings, delivery channel, deployment status, creation time, and last attempted and successful run times.",
    ),
  ),
})

export type DescribeReportPlanOutput = typeof DescribeReportPlanOutputSchema.infer

export const RestoreJobStatusSchema = type(
  "'PENDING' | 'RUNNING' | 'COMPLETED' | 'ABORTED' | 'FAILED'",
)

export type RestoreJobStatus = typeof RestoreJobStatusSchema.infer

export const DescribeRestoreJobOutputSchema = type({
  'AccountId?': type(AccountIdSchema).and(
    type('unknown').describe('Returns the account ID that owns the restore job.'),
  ),
  'RestoreJobId?': type(StringSchema).and(
    type('unknown').describe('Uniquely identifies the job that restores a recovery point.'),
  ),
  'RecoveryPointArn?': type(ARNSchema).and(
    type('unknown').describe(
      'An ARN that uniquely identifies a recovery point; for example, <code>arn:aws:backup:us-east-1:123456789012:recovery-point:1EB3B5E7-9EB0-435A-A80B-108B488B0D45</code>.',
    ),
  ),
  'CreationDate?': type(TimestampSchema).and(
    type('unknown').describe(
      'The date and time that a restore job is created, in Unix format and Coordinated Universal Time (UTC). The value of <code>CreationDate</code> is accurate to milliseconds. For example, the value 1516925490.087 represents Friday, January 26, 2018 12:11:30.087 AM.',
    ),
  ),
  'CompletionDate?': type(TimestampSchema).and(
    type('unknown').describe(
      'The date and time that a job to restore a recovery point is completed, in Unix format and Coordinated Universal Time (UTC). The value of <code>CompletionDate</code> is accurate to milliseconds. For example, the value 1516925490.087 represents Friday, January 26, 2018 12:11:30.087 AM.',
    ),
  ),
  'Status?': type(RestoreJobStatusSchema).and(
    type('unknown').describe(
      'Status code specifying the state of the job that is initiated by Backup to restore a recovery point.',
    ),
  ),
  'StatusMessage?': type(StringSchema).and(
    type('unknown').describe('A message showing the status of a job to restore a recovery point.'),
  ),
  'PercentDone?': type(StringSchema).and(
    type('unknown').describe(
      'Contains an estimated percentage that is complete of a job at the time the job status was queried.',
    ),
  ),
  'BackupSizeInBytes?': type(LongSchema).and(
    type('unknown').describe('The size, in bytes, of the restored resource.'),
  ),
  'IamRoleArn?': type(IAMRoleArnSchema).and(
    type('unknown').describe(
      'Specifies the IAM role ARN used to create the target recovery point; for example, <code>arn:aws:iam::123456789012:role/S3Access</code>.',
    ),
  ),
  'ExpectedCompletionTimeMinutes?': type(LongSchema).and(
    type('unknown').describe(
      'The amount of time in minutes that a job restoring a recovery point is expected to take.',
    ),
  ),
  'CreatedResourceArn?': type(ARNSchema).and(
    type('unknown').describe(
      'An Amazon Resource Name (ARN) that uniquely identifies a resource whose recovery point is being restored. The format of the ARN depends on the resource type of the backed-up resource.',
    ),
  ),
  'ResourceType?': type(ResourceTypeSchema).and(
    type('unknown').describe(
      'Returns metadata associated with a restore job listed by resource type.',
    ),
  ),
})

export type DescribeRestoreJobOutput = typeof DescribeRestoreJobOutputSchema.infer

export const ExportBackupPlanTemplateOutputSchema = type({
  'BackupPlanTemplateJson?': type(StringSchema).and(
    type('unknown').describe(
      '<p>The body of a backup plan template in JSON format.</p> <note> <p>This is a signed JSON document that cannot be modified before being passed to <code>GetBackupPlanFromJSON.</code> </p> </note>',
    ),
  ),
})

export type ExportBackupPlanTemplateOutput = typeof ExportBackupPlanTemplateOutputSchema.infer

export const BackupRuleSchema = type({
  RuleName: type(BackupRuleNameSchema).and(
    type('unknown').describe(
      "A display name for a backup rule. Must contain 1 to 50 alphanumeric or '-_.' characters.",
    ),
  ),
  TargetBackupVaultName: type(BackupVaultNameSchema).and(
    type('unknown').describe(
      'The name of a logical container where backups are stored. Backup vaults are identified by names that are unique to the account used to create them and the Amazon Web Services Region where they are created. They consist of lowercase letters, numbers, and hyphens.',
    ),
  ),
  'ScheduleExpression?': type(CronExpressionSchema).and(
    type('unknown').describe(
      'A cron expression in UTC specifying when Backup initiates a backup job. For more information about Amazon Web Services cron expressions, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/events/ScheduledEvents.html">Schedule Expressions for Rules</a> in the <i>Amazon CloudWatch Events User Guide.</i>. Two examples of Amazon Web Services cron expressions are <code> 15 * ? * * *</code> (take a backup every hour at 15 minutes past the hour) and <code>0 12 * * ? *</code> (take a backup every day at 12 noon UTC). For a table of examples, click the preceding link and scroll down the page.',
    ),
  ),
  'StartWindowMinutes?': type(WindowMinutesSchema).and(
    type('unknown').describe(
      "A value in minutes after a backup is scheduled before a job will be canceled if it doesn't start successfully. This value is optional. If this value is included, it must be at least 60 minutes to avoid errors.",
    ),
  ),
  'CompletionWindowMinutes?': type(WindowMinutesSchema).and(
    type('unknown').describe(
      'A value in minutes after a backup job is successfully started before it must be completed or it will be canceled by Backup. This value is optional.',
    ),
  ),
  'Lifecycle?': type(LifecycleSchema).and(
    type('unknown').describe(
      '<p>The lifecycle defines when a protected resource is transitioned to cold storage and when it expires. Backup transitions and expires backups automatically according to the lifecycle that you define. </p> <p>Backups transitioned to cold storage must be stored in cold storage for a minimum of 90 days. Therefore, the “retention” setting must be 90 days greater than the “transition to cold after days” setting. The “transition to cold after days” setting cannot be changed after a backup has been transitioned to cold. </p> <p>Resource types that are able to be transitioned to cold storage are listed in the "Lifecycle to cold storage" section of the <a href="https://docs.aws.amazon.com/aws-backup/latest/devguide/whatisbackup.html#features-by-resource"> Feature availability by resource</a> table. Backup ignores this expression for other resource types.</p>',
    ),
  ),
  'RecoveryPointTags?': type(TagsSchema).and(
    type('unknown').describe(
      'An array of key-value pair strings that are assigned to resources that are associated with this rule when restored from backup.',
    ),
  ),
  'RuleId?': type(StringSchema).and(
    type('unknown').describe(
      'Uniquely identifies a rule that is used to schedule the backup of a selection of resources.',
    ),
  ),
  'CopyActions?': type(CopyActionsSchema).and(
    type('unknown').describe(
      'An array of <code>CopyAction</code> objects, which contains the details of the copy operation.',
    ),
  ),
  'EnableContinuousBackup?': type(Boolean2Schema).and(
    type('unknown').describe(
      'Specifies whether Backup creates continuous backups. True causes Backup to create continuous backups capable of point-in-time restore (PITR). False (or not specified) causes Backup to create snapshot backups.',
    ),
  ),
}).describe('Specifies a scheduled task used to back up a selection of resources.')

export type BackupRule = typeof BackupRuleSchema.infer

export const BackupRulesSchema = type(BackupRuleSchema).array()

export type BackupRules = typeof BackupRulesSchema.infer

export const BackupPlanSchema = type({
  BackupPlanName: type(BackupPlanNameSchema).and(
    type('unknown').describe(
      "The display name of a backup plan. Must contain 1 to 50 alphanumeric or '-_.' characters.",
    ),
  ),
  Rules: type(BackupRulesSchema).and(
    type('unknown').describe(
      'An array of <code>BackupRule</code> objects, each of which specifies a scheduled task that is used to back up a selection of resources. ',
    ),
  ),
  'AdvancedBackupSettings?': type(AdvancedBackupSettingsSchema).and(
    type('unknown').describe(
      'Contains a list of <code>BackupOptions</code> for each resource type.',
    ),
  ),
}).describe(
  'Contains an optional backup plan display name and an array of <code>BackupRule</code> objects, each of which specifies a backup rule. Each rule in a backup plan is a separate scheduled task and can back up a different selection of Amazon Web Services resources.',
)

export type BackupPlan = typeof BackupPlanSchema.infer

export const GetBackupPlanOutputSchema = type({
  'BackupPlan?': type(BackupPlanSchema).and(
    type('unknown').describe(
      'Specifies the body of a backup plan. Includes a <code>BackupPlanName</code> and one or more sets of <code>Rules</code>.',
    ),
  ),
  'BackupPlanId?': type(StringSchema).and(
    type('unknown').describe('Uniquely identifies a backup plan.'),
  ),
  'BackupPlanArn?': type(ARNSchema).and(
    type('unknown').describe(
      'An Amazon Resource Name (ARN) that uniquely identifies a backup plan; for example, <code>arn:aws:backup:us-east-1:123456789012:plan:8F81F553-3A74-4A3F-B93D-B3360DC80C50</code>.',
    ),
  ),
  'VersionId?': type(StringSchema).and(
    type('unknown').describe(
      'Unique, randomly generated, Unicode, UTF-8 encoded strings that are at most 1,024 bytes long. Version IDs cannot be edited.',
    ),
  ),
  'CreatorRequestId?': type(StringSchema).and(
    type('unknown').describe(
      'A unique string that identifies the request and allows failed requests to be retried without the risk of running the operation twice.',
    ),
  ),
  'CreationDate?': type(TimestampSchema).and(
    type('unknown').describe(
      'The date and time that a backup plan is created, in Unix format and Coordinated Universal Time (UTC). The value of <code>CreationDate</code> is accurate to milliseconds. For example, the value 1516925490.087 represents Friday, January 26, 2018 12:11:30.087 AM.',
    ),
  ),
  'DeletionDate?': type(TimestampSchema).and(
    type('unknown').describe(
      'The date and time that a backup plan is deleted, in Unix format and Coordinated Universal Time (UTC). The value of <code>DeletionDate</code> is accurate to milliseconds. For example, the value 1516925490.087 represents Friday, January 26, 2018 12:11:30.087 AM.',
    ),
  ),
  'LastExecutionDate?': type(TimestampSchema).and(
    type('unknown').describe(
      'The last time a job to back up resources was run with this backup plan. A date and time, in Unix format and Coordinated Universal Time (UTC). The value of <code>LastExecutionDate</code> is accurate to milliseconds. For example, the value 1516925490.087 represents Friday, January 26, 2018 12:11:30.087 AM.',
    ),
  ),
  'AdvancedBackupSettings?': type(AdvancedBackupSettingsSchema).and(
    type('unknown').describe(
      'Contains a list of <code>BackupOptions</code> for each resource type. The list is populated only if the advanced option is set for the backup plan.',
    ),
  ),
})

export type GetBackupPlanOutput = typeof GetBackupPlanOutputSchema.infer

export const GetBackupPlanFromJSONOutputSchema = type({
  'BackupPlan?': type(BackupPlanSchema).and(
    type('unknown').describe(
      'Specifies the body of a backup plan. Includes a <code>BackupPlanName</code> and one or more sets of <code>Rules</code>.',
    ),
  ),
})

export type GetBackupPlanFromJSONOutput = typeof GetBackupPlanFromJSONOutputSchema.infer

export const GetBackupPlanFromTemplateOutputSchema = type({
  'BackupPlanDocument?': type(BackupPlanSchema).and(
    type('unknown').describe(
      'Returns the body of a backup plan based on the target template, including the name, rules, and backup vault of the plan.',
    ),
  ),
})

export type GetBackupPlanFromTemplateOutput = typeof GetBackupPlanFromTemplateOutputSchema.infer

export const BackupSelectionSchema = type({
  SelectionName: type(BackupSelectionNameSchema).and(
    type('unknown').describe(
      "The display name of a resource selection document. Must contain 1 to 50 alphanumeric or '-_.' characters.",
    ),
  ),
  IamRoleArn: type(IAMRoleArnSchema).and(
    type('unknown').describe(
      'The ARN of the IAM role that Backup uses to authenticate when backing up the target resource; for example, <code>arn:aws:iam::123456789012:role/S3Access</code>.',
    ),
  ),
  'Resources?': type(ResourceArnsSchema).and(
    type('unknown').describe(
      '<p>A list of Amazon Resource Names (ARNs) to assign to a backup plan. The maximum number of ARNs is 500 without wildcards, or 30 ARNs with wildcards.</p> <p>If you need to assign many resources to a backup plan, consider a different resource selection strategy, such as assigning all resources of a resource type or refining your resource selection using tags.</p>',
    ),
  ),
  'ListOfTags?': type(ListOfTagsSchema).and(
    type('unknown').describe(
      '<p>A list of conditions that you define to assign resources to your backup plans using tags. For example, <code>"StringEquals": { "ConditionKey": "aws:ResourceTag/CreatedByCryo", "ConditionValue": "true" },</code>. Condition operators are case sensitive.</p> <p> <code>ListOfTags</code> differs from <code>Conditions</code> as follows:</p> <ul> <li> <p>When you specify more than one condition, you assign all resources that match AT LEAST ONE condition (using OR logic).</p> </li> <li> <p> <code>ListOfTags</code> only supports <code>StringEquals</code>. <code>Conditions</code> supports <code>StringEquals</code>, <code>StringLike</code>, <code>StringNotEquals</code>, and <code>StringNotLike</code>. </p> </li> </ul>',
    ),
  ),
  'NotResources?': type(ResourceArnsSchema).and(
    type('unknown').describe(
      '<p>A list of Amazon Resource Names (ARNs) to exclude from a backup plan. The maximum number of ARNs is 500 without wildcards, or 30 ARNs with wildcards.</p> <p>If you need to exclude many resources from a backup plan, consider a different resource selection strategy, such as assigning only one or a few resource types or refining your resource selection using tags.</p>',
    ),
  ),
  'Conditions?': type(ConditionsSchema).and(
    type('unknown').describe(
      '<p>A list of conditions that you define to assign resources to your backup plans using tags. For example, <code>"StringEquals": { "ConditionKey": "aws:ResourceTag/CreatedByCryo", "ConditionValue": "true" },</code>. Condition operators are case sensitive.</p> <p> <code>Conditions</code> differs from <code>ListOfTags</code> as follows:</p> <ul> <li> <p>When you specify more than one condition, you only assign the resources that match ALL conditions (using AND logic).</p> </li> <li> <p> <code>Conditions</code> supports <code>StringEquals</code>, <code>StringLike</code>, <code>StringNotEquals</code>, and <code>StringNotLike</code>. <code>ListOfTags</code> only supports <code>StringEquals</code>.</p> </li> </ul>',
    ),
  ),
}).describe(
  '<p>Used to specify a set of resources to a backup plan.</p> <p>Specifying your desired <code>Conditions</code>, <code>ListOfTags</code>, <code>NotResources</code>, and/or <code>Resources</code> is recommended. If none of these are specified, Backup will attempt to select all supported and opted-in storage resources, which could have unintended cost implications.</p>',
)

export type BackupSelection = typeof BackupSelectionSchema.infer

export const GetBackupSelectionOutputSchema = type({
  'BackupSelection?': type(BackupSelectionSchema).and(
    type('unknown').describe(
      'Specifies the body of a request to assign a set of resources to a backup plan.',
    ),
  ),
  'SelectionId?': type(StringSchema).and(
    type('unknown').describe(
      'Uniquely identifies the body of a request to assign a set of resources to a backup plan.',
    ),
  ),
  'BackupPlanId?': type(StringSchema).and(
    type('unknown').describe('Uniquely identifies a backup plan.'),
  ),
  'CreationDate?': type(TimestampSchema).and(
    type('unknown').describe(
      'The date and time a backup selection is created, in Unix format and Coordinated Universal Time (UTC). The value of <code>CreationDate</code> is accurate to milliseconds. For example, the value 1516925490.087 represents Friday, January 26, 2018 12:11:30.087 AM.',
    ),
  ),
  'CreatorRequestId?': type(StringSchema).and(
    type('unknown').describe(
      'A unique string that identifies the request and allows failed requests to be retried without the risk of running the operation twice.',
    ),
  ),
})

export type GetBackupSelectionOutput = typeof GetBackupSelectionOutputSchema.infer

export const IAMPolicySchema = type('string')

export type IAMPolicy = typeof IAMPolicySchema.infer

export const GetBackupVaultAccessPolicyOutputSchema = type({
  'BackupVaultName?': type(BackupVaultNameSchema).and(
    type('unknown').describe(
      'The name of a logical container where backups are stored. Backup vaults are identified by names that are unique to the account used to create them and the Region where they are created. They consist of lowercase letters, numbers, and hyphens.',
    ),
  ),
  'BackupVaultArn?': type(ARNSchema).and(
    type('unknown').describe(
      'An Amazon Resource Name (ARN) that uniquely identifies a backup vault; for example, <code>arn:aws:backup:us-east-1:123456789012:vault:aBackupVault</code>.',
    ),
  ),
  'Policy?': type(IAMPolicySchema).and(
    type('unknown').describe('The backup vault access policy document in JSON format.'),
  ),
})

export type GetBackupVaultAccessPolicyOutput = typeof GetBackupVaultAccessPolicyOutputSchema.infer

export const BackupVaultEventSchema = type.enumerated(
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
)

export type BackupVaultEvent = typeof BackupVaultEventSchema.infer

export const BackupVaultEventsSchema = type(BackupVaultEventSchema).array()

export type BackupVaultEvents = typeof BackupVaultEventsSchema.infer

export const GetBackupVaultNotificationsOutputSchema = type({
  'BackupVaultName?': type(BackupVaultNameSchema).and(
    type('unknown').describe(
      'The name of a logical container where backups are stored. Backup vaults are identified by names that are unique to the account used to create them and the Region where they are created. They consist of lowercase letters, numbers, and hyphens.',
    ),
  ),
  'BackupVaultArn?': type(ARNSchema).and(
    type('unknown').describe(
      'An Amazon Resource Name (ARN) that uniquely identifies a backup vault; for example, <code>arn:aws:backup:us-east-1:123456789012:vault:aBackupVault</code>.',
    ),
  ),
  'SNSTopicArn?': type(ARNSchema).and(
    type('unknown').describe(
      'An ARN that uniquely identifies an Amazon Simple Notification Service (Amazon SNS) topic; for example, <code>arn:aws:sns:us-west-2:111122223333:MyTopic</code>.',
    ),
  ),
  'BackupVaultEvents?': type(BackupVaultEventsSchema).and(
    type('unknown').describe(
      'An array of events that indicate the status of jobs to back up resources to the backup vault.',
    ),
  ),
})

export type GetBackupVaultNotificationsOutput = typeof GetBackupVaultNotificationsOutputSchema.infer

export const GetLegalHoldOutputSchema = type({
  'Title?': type(StringSchema).and(
    type('unknown').describe('This is the string title of the legal hold.'),
  ),
  'Status?': type(LegalHoldStatusSchema).and(
    type('unknown').describe(
      'This is the status of the legal hold. Statuses can be <code>ACTIVE</code>, <code>CREATING</code>, <code>CANCELED</code>, and <code>CANCELING</code>.',
    ),
  ),
  'Description?': type(StringSchema).and(
    type('unknown').describe('This is the returned string description of the legal hold.'),
  ),
  'CancelDescription?': type(StringSchema).and(
    type('unknown').describe('String describing the reason for removing the legal hold.'),
  ),
  'LegalHoldId?': type(StringSchema).and(
    type('unknown').describe('This is the returned ID associated with a specified legal hold.'),
  ),
  'LegalHoldArn?': type(ARNSchema).and(
    type('unknown').describe(
      'This is the returned framework ARN for the specified legal hold. An Amazon Resource Name (ARN) uniquely identifies a resource. The format of the ARN depends on the resource type.',
    ),
  ),
  'CreationDate?': type(TimestampSchema).and(
    type('unknown').describe('Time in number format when legal hold was created.'),
  ),
  'CancellationDate?': type(TimestampSchema).and(
    type('unknown').describe('Time in number when legal hold was cancelled.'),
  ),
  'RetainRecordUntil?': type(TimestampSchema).and(
    type('unknown').describe(
      'This is the date and time until which the legal hold record will be retained.',
    ),
  ),
  'RecoveryPointSelection?': type(RecoveryPointSelectionSchema).and(
    type('unknown').describe(
      'This specifies criteria to assign a set of resources, such as resource types or backup vaults.',
    ),
  ),
})

export type GetLegalHoldOutput = typeof GetLegalHoldOutputSchema.infer

export const MetadataValueSchema = type('string')

export type MetadataValue = typeof MetadataValueSchema.infer

export const MetadataSchema = type({ '[string]': MetadataValueSchema })

export type Metadata = typeof MetadataSchema.infer

export const GetRecoveryPointRestoreMetadataOutputSchema = type({
  'BackupVaultArn?': type(ARNSchema).and(
    type('unknown').describe(
      'An ARN that uniquely identifies a backup vault; for example, <code>arn:aws:backup:us-east-1:123456789012:vault:aBackupVault</code>.',
    ),
  ),
  'RecoveryPointArn?': type(ARNSchema).and(
    type('unknown').describe(
      'An ARN that uniquely identifies a recovery point; for example, <code>arn:aws:backup:us-east-1:123456789012:recovery-point:1EB3B5E7-9EB0-435A-A80B-108B488B0D45</code>.',
    ),
  ),
  'RestoreMetadata?': type(MetadataSchema).and(
    type('unknown').describe(
      'The set of metadata key-value pairs that describe the original configuration of the backed-up resource. These values vary depending on the service that is being restored.',
    ),
  ),
})

export type GetRecoveryPointRestoreMetadataOutput =
  typeof GetRecoveryPointRestoreMetadataOutputSchema.infer

export const ResourceTypesSchema = type(ResourceTypeSchema).array()

export type ResourceTypes = typeof ResourceTypesSchema.infer

export const GetSupportedResourceTypesOutputSchema = type({
  'ResourceTypes?': type(ResourceTypesSchema).and(
    type('unknown').describe(
      '<p>Contains a string with the supported Amazon Web Services resource types:</p> <ul> <li> <p> <code>Aurora</code> for Amazon Aurora</p> </li> <li> <p> <code>DynamoDB</code> for Amazon DynamoDB</p> </li> <li> <p> <code>EBS</code> for Amazon Elastic Block Store</p> </li> <li> <p> <code>EC2</code> for Amazon Elastic Compute Cloud</p> </li> <li> <p> <code>EFS</code> for Amazon Elastic File System</p> </li> <li> <p> <code>FSX</code> for Amazon FSx</p> </li> <li> <p> <code>RDS</code> for Amazon Relational Database Service</p> </li> <li> <p> <code>Storage Gateway</code> for Storage Gateway</p> </li> <li> <p> <code>DocDB</code> for Amazon DocumentDB (with MongoDB compatibility)</p> </li> <li> <p> <code>Neptune</code> for Amazon Neptune</p> </li> </ul>',
    ),
  ),
})

export type GetSupportedResourceTypesOutput = typeof GetSupportedResourceTypesOutputSchema.infer

export const BackupJobSchema = type({
  'AccountId?': type(AccountIdSchema).and(
    type('unknown').describe('The account ID that owns the backup job.'),
  ),
  'BackupJobId?': type(StringSchema).and(
    type('unknown').describe('Uniquely identifies a request to Backup to back up a resource.'),
  ),
  'BackupVaultName?': type(BackupVaultNameSchema).and(
    type('unknown').describe(
      'The name of a logical container where backups are stored. Backup vaults are identified by names that are unique to the account used to create them and the Amazon Web Services Region where they are created. They consist of lowercase letters, numbers, and hyphens.',
    ),
  ),
  'BackupVaultArn?': type(ARNSchema).and(
    type('unknown').describe(
      'An Amazon Resource Name (ARN) that uniquely identifies a backup vault; for example, <code>arn:aws:backup:us-east-1:123456789012:vault:aBackupVault</code>.',
    ),
  ),
  'RecoveryPointArn?': type(ARNSchema).and(
    type('unknown').describe(
      'An ARN that uniquely identifies a recovery point; for example, <code>arn:aws:backup:us-east-1:123456789012:recovery-point:1EB3B5E7-9EB0-435A-A80B-108B488B0D45</code>.',
    ),
  ),
  'ResourceArn?': type(ARNSchema).and(
    type('unknown').describe(
      'An ARN that uniquely identifies a resource. The format of the ARN depends on the resource type.',
    ),
  ),
  'CreationDate?': type(TimestampSchema).and(
    type('unknown').describe(
      'The date and time a backup job is created, in Unix format and Coordinated Universal Time (UTC). The value of <code>CreationDate</code> is accurate to milliseconds. For example, the value 1516925490.087 represents Friday, January 26, 2018 12:11:30.087 AM.',
    ),
  ),
  'CompletionDate?': type(TimestampSchema).and(
    type('unknown').describe(
      'The date and time a job to create a backup job is completed, in Unix format and Coordinated Universal Time (UTC). The value of <code>CompletionDate</code> is accurate to milliseconds. For example, the value 1516925490.087 represents Friday, January 26, 2018 12:11:30.087 AM.',
    ),
  ),
  'State?': type(BackupJobStateSchema).and(
    type('unknown').describe('The current state of a resource recovery point.'),
  ),
  'StatusMessage?': type(StringSchema).and(
    type('unknown').describe(
      'A detailed message explaining the status of the job to back up a resource.',
    ),
  ),
  'PercentDone?': type(StringSchema).and(
    type('unknown').describe(
      'Contains an estimated percentage complete of a job at the time the job status was queried.',
    ),
  ),
  'BackupSizeInBytes?': type(LongSchema).and(
    type('unknown').describe('The size, in bytes, of a backup.'),
  ),
  'IamRoleArn?': type(IAMRoleArnSchema).and(
    type('unknown').describe(
      'Specifies the IAM role ARN used to create the target recovery point. IAM roles other than the default role must include either <code>AWSBackup</code> or <code>AwsBackup</code> in the role name. For example, <code>arn:aws:iam::123456789012:role/AWSBackupRDSAccess</code>. Role names without those strings lack permissions to perform backup jobs.',
    ),
  ),
  'CreatedBy?': type(RecoveryPointCreatorSchema).and(
    type('unknown').describe(
      'Contains identifying information about the creation of a backup job, including the <code>BackupPlanArn</code>, <code>BackupPlanId</code>, <code>BackupPlanVersion</code>, and <code>BackupRuleId</code> of the backup plan used to create it.',
    ),
  ),
  'ExpectedCompletionDate?': type(TimestampSchema).and(
    type('unknown').describe(
      'The date and time a job to back up resources is expected to be completed, in Unix format and Coordinated Universal Time (UTC). The value of <code>ExpectedCompletionDate</code> is accurate to milliseconds. For example, the value 1516925490.087 represents Friday, January 26, 2018 12:11:30.087 AM.',
    ),
  ),
  'StartBy?': type(TimestampSchema).and(
    type('unknown').describe(
      'Specifies the time in Unix format and Coordinated Universal Time (UTC) when a backup job must be started before it is canceled. The value is calculated by adding the start window to the scheduled time. So if the scheduled time were 6:00 PM and the start window is 2 hours, the <code>StartBy</code> time would be 8:00 PM on the date specified. The value of <code>StartBy</code> is accurate to milliseconds. For example, the value 1516925490.087 represents Friday, January 26, 2018 12:11:30.087 AM.',
    ),
  ),
  'ResourceType?': type(ResourceTypeSchema).and(
    type('unknown').describe(
      'The type of Amazon Web Services resource to be backed up; for example, an Amazon Elastic Block Store (Amazon EBS) volume or an Amazon Relational Database Service (Amazon RDS) database. For Windows Volume Shadow Copy Service (VSS) backups, the only supported resource type is Amazon EC2.',
    ),
  ),
  'BytesTransferred?': type(LongSchema).and(
    type('unknown').describe(
      'The size in bytes transferred to a backup vault at the time that the job status was queried.',
    ),
  ),
  'BackupOptions?': type(BackupOptionsSchema).and(
    type('unknown').describe(
      '<p>Specifies the backup option for a selected resource. This option is only available for Windows Volume Shadow Copy Service (VSS) backup jobs.</p> <p>Valid values: Set to <code>"WindowsVSS":"enabled"</code> to enable the <code>WindowsVSS</code> backup option and create a Windows VSS backup. Set to <code>"WindowsVSS":"disabled"</code> to create a regular backup. If you specify an invalid option, you get an <code>InvalidParameterValueException</code> exception.</p>',
    ),
  ),
  'BackupType?': type(StringSchema).and(
    type('unknown').describe('Represents the type of backup for a backup job.'),
  ),
  'ParentJobId?': type(StringSchema).and(
    type('unknown').describe(
      'This uniquely identifies a request to Backup to back up a resource. The return will be the parent (composite) job ID.',
    ),
  ),
  'IsParent?': type(BooleanSchema).and(
    type('unknown').describe(
      'This is a boolean value indicating this is a parent (composite) backup job.',
    ),
  ),
  'ResourceName?': type(StringSchema).and(
    type('unknown').describe(
      'This is the non-unique name of the resource that belongs to the specified backup.',
    ),
  ),
}).describe('Contains detailed information about a backup job.')

export type BackupJob = typeof BackupJobSchema.infer

export const BackupJobsListSchema = type(BackupJobSchema).array()

export type BackupJobsList = typeof BackupJobsListSchema.infer

export const ListBackupJobsOutputSchema = type({
  'BackupJobs?': type(BackupJobsListSchema).and(
    type('unknown').describe(
      'An array of structures containing metadata about your backup jobs returned in JSON format.',
    ),
  ),
  'NextToken?': type(StringSchema).and(
    type('unknown').describe(
      'The next item following a partial list of returned items. For example, if a request is made to return <code>maxResults</code> number of items, <code>NextToken</code> allows you to return more items in your list starting at the location pointed to by the next token.',
    ),
  ),
})

export type ListBackupJobsOutput = typeof ListBackupJobsOutputSchema.infer

export const BackupPlanTemplatesListMemberSchema = type({
  'BackupPlanTemplateId?': type(StringSchema).and(
    type('unknown').describe('Uniquely identifies a stored backup plan template.'),
  ),
  'BackupPlanTemplateName?': type(StringSchema).and(
    type('unknown').describe('The optional display name of a backup plan template.'),
  ),
}).describe('An object specifying metadata associated with a backup plan template.')

export type BackupPlanTemplatesListMember = typeof BackupPlanTemplatesListMemberSchema.infer

export const BackupPlanTemplatesListSchema = type(BackupPlanTemplatesListMemberSchema).array()

export type BackupPlanTemplatesList = typeof BackupPlanTemplatesListSchema.infer

export const ListBackupPlanTemplatesOutputSchema = type({
  'NextToken?': type(StringSchema).and(
    type('unknown').describe(
      'The next item following a partial list of returned items. For example, if a request is made to return <code>maxResults</code> number of items, <code>NextToken</code> allows you to return more items in your list starting at the location pointed to by the next token.',
    ),
  ),
  'BackupPlanTemplatesList?': type(BackupPlanTemplatesListSchema).and(
    type('unknown').describe(
      'An array of template list items containing metadata about your saved templates.',
    ),
  ),
})

export type ListBackupPlanTemplatesOutput = typeof ListBackupPlanTemplatesOutputSchema.infer

export const BackupPlansListMemberSchema = type({
  'BackupPlanArn?': type(ARNSchema).and(
    type('unknown').describe(
      'An Amazon Resource Name (ARN) that uniquely identifies a backup plan; for example, <code>arn:aws:backup:us-east-1:123456789012:plan:8F81F553-3A74-4A3F-B93D-B3360DC80C50</code>.',
    ),
  ),
  'BackupPlanId?': type(StringSchema).and(
    type('unknown').describe('Uniquely identifies a backup plan.'),
  ),
  'CreationDate?': type(TimestampSchema).and(
    type('unknown').describe(
      'The date and time a resource backup plan is created, in Unix format and Coordinated Universal Time (UTC). The value of <code>CreationDate</code> is accurate to milliseconds. For example, the value 1516925490.087 represents Friday, January 26, 2018 12:11:30.087 AM.',
    ),
  ),
  'DeletionDate?': type(TimestampSchema).and(
    type('unknown').describe(
      'The date and time a backup plan is deleted, in Unix format and Coordinated Universal Time (UTC). The value of <code>DeletionDate</code> is accurate to milliseconds. For example, the value 1516925490.087 represents Friday, January 26, 2018 12:11:30.087 AM.',
    ),
  ),
  'VersionId?': type(StringSchema).and(
    type('unknown').describe(
      'Unique, randomly generated, Unicode, UTF-8 encoded strings that are at most 1,024 bytes long. Version IDs cannot be edited.',
    ),
  ),
  'BackupPlanName?': type(BackupPlanNameSchema).and(
    type('unknown').describe('The display name of a saved backup plan.'),
  ),
  'CreatorRequestId?': type(StringSchema).and(
    type('unknown').describe(
      "<p>A unique string that identifies the request and allows failed requests to be retried without the risk of running the operation twice. This parameter is optional.</p> <p>If used, this parameter must contain 1 to 50 alphanumeric or '-_.' characters.</p>",
    ),
  ),
  'LastExecutionDate?': type(TimestampSchema).and(
    type('unknown').describe(
      'The last time a job to back up resources was run with this rule. A date and time, in Unix format and Coordinated Universal Time (UTC). The value of <code>LastExecutionDate</code> is accurate to milliseconds. For example, the value 1516925490.087 represents Friday, January 26, 2018 12:11:30.087 AM.',
    ),
  ),
  'AdvancedBackupSettings?': type(AdvancedBackupSettingsSchema).and(
    type('unknown').describe('Contains a list of <code>BackupOptions</code> for a resource type.'),
  ),
}).describe('Contains metadata about a backup plan.')

export type BackupPlansListMember = typeof BackupPlansListMemberSchema.infer

export const BackupPlanVersionsListSchema = type(BackupPlansListMemberSchema).array()

export type BackupPlanVersionsList = typeof BackupPlanVersionsListSchema.infer

export const ListBackupPlanVersionsOutputSchema = type({
  'NextToken?': type(StringSchema).and(
    type('unknown').describe(
      'The next item following a partial list of returned items. For example, if a request is made to return <code>maxResults</code> number of items, <code>NextToken</code> allows you to return more items in your list starting at the location pointed to by the next token.',
    ),
  ),
  'BackupPlanVersionsList?': type(BackupPlanVersionsListSchema).and(
    type('unknown').describe(
      'An array of version list items containing metadata about your backup plans.',
    ),
  ),
})

export type ListBackupPlanVersionsOutput = typeof ListBackupPlanVersionsOutputSchema.infer

export const BackupPlansListSchema = type(BackupPlansListMemberSchema).array()

export type BackupPlansList = typeof BackupPlansListSchema.infer

export const ListBackupPlansOutputSchema = type({
  'NextToken?': type(StringSchema).and(
    type('unknown').describe(
      'The next item following a partial list of returned items. For example, if a request is made to return <code>maxResults</code> number of items, <code>NextToken</code> allows you to return more items in your list starting at the location pointed to by the next token.',
    ),
  ),
  'BackupPlansList?': type(BackupPlansListSchema).and(
    type('unknown').describe(
      'An array of backup plan list items containing metadata about your saved backup plans.',
    ),
  ),
})

export type ListBackupPlansOutput = typeof ListBackupPlansOutputSchema.infer

export const BackupSelectionsListMemberSchema = type({
  'SelectionId?': type(StringSchema).and(
    type('unknown').describe(
      'Uniquely identifies a request to assign a set of resources to a backup plan.',
    ),
  ),
  'SelectionName?': type(BackupSelectionNameSchema).and(
    type('unknown').describe('The display name of a resource selection document.'),
  ),
  'BackupPlanId?': type(StringSchema).and(
    type('unknown').describe('Uniquely identifies a backup plan.'),
  ),
  'CreationDate?': type(TimestampSchema).and(
    type('unknown').describe(
      'The date and time a backup plan is created, in Unix format and Coordinated Universal Time (UTC). The value of <code>CreationDate</code> is accurate to milliseconds. For example, the value 1516925490.087 represents Friday, January 26, 2018 12:11:30.087 AM.',
    ),
  ),
  'CreatorRequestId?': type(StringSchema).and(
    type('unknown').describe(
      "<p>A unique string that identifies the request and allows failed requests to be retried without the risk of running the operation twice. This parameter is optional.</p> <p>If used, this parameter must contain 1 to 50 alphanumeric or '-_.' characters.</p>",
    ),
  ),
  'IamRoleArn?': type(IAMRoleArnSchema).and(
    type('unknown').describe(
      'Specifies the IAM role Amazon Resource Name (ARN) to create the target recovery point; for example, <code>arn:aws:iam::123456789012:role/S3Access</code>.',
    ),
  ),
}).describe('Contains metadata about a <code>BackupSelection</code> object.')

export type BackupSelectionsListMember = typeof BackupSelectionsListMemberSchema.infer

export const BackupSelectionsListSchema = type(BackupSelectionsListMemberSchema).array()

export type BackupSelectionsList = typeof BackupSelectionsListSchema.infer

export const ListBackupSelectionsOutputSchema = type({
  'NextToken?': type(StringSchema).and(
    type('unknown').describe(
      'The next item following a partial list of returned items. For example, if a request is made to return <code>maxResults</code> number of items, <code>NextToken</code> allows you to return more items in your list starting at the location pointed to by the next token.',
    ),
  ),
  'BackupSelectionsList?': type(BackupSelectionsListSchema).and(
    type('unknown').describe(
      'An array of backup selection list items containing metadata about each resource in the list.',
    ),
  ),
})

export type ListBackupSelectionsOutput = typeof ListBackupSelectionsOutputSchema.infer

export const BackupVaultListMemberSchema = type({
  'BackupVaultName?': type(BackupVaultNameSchema).and(
    type('unknown').describe(
      'The name of a logical container where backups are stored. Backup vaults are identified by names that are unique to the account used to create them and the Amazon Web Services Region where they are created. They consist of lowercase letters, numbers, and hyphens.',
    ),
  ),
  'BackupVaultArn?': type(ARNSchema).and(
    type('unknown').describe(
      'An Amazon Resource Name (ARN) that uniquely identifies a backup vault; for example, <code>arn:aws:backup:us-east-1:123456789012:vault:aBackupVault</code>.',
    ),
  ),
  'CreationDate?': type(TimestampSchema).and(
    type('unknown').describe(
      'The date and time a resource backup is created, in Unix format and Coordinated Universal Time (UTC). The value of <code>CreationDate</code> is accurate to milliseconds. For example, the value 1516925490.087 represents Friday, January 26, 2018 12:11:30.087 AM.',
    ),
  ),
  'EncryptionKeyArn?': type(ARNSchema).and(
    type('unknown').describe(
      '<p>A server-side encryption key you can specify to encrypt your backups from services that support full Backup management; for example, <code>arn:aws:kms:us-west-2:111122223333:key/1234abcd-12ab-34cd-56ef-1234567890ab</code>. If you specify a key, you must specify its ARN, not its alias. If you do not specify a key, Backup creates a KMS key for you by default.</p> <p>To learn which Backup services support full Backup management and how Backup handles encryption for backups from services that do not yet support full Backup, see <a href="https://docs.aws.amazon.com/aws-backup/latest/devguide/encryption.html"> Encryption for backups in Backup</a> </p>',
    ),
  ),
  'CreatorRequestId?': type(StringSchema).and(
    type('unknown').describe(
      "<p>A unique string that identifies the request and allows failed requests to be retried without the risk of running the operation twice. This parameter is optional.</p> <p>If used, this parameter must contain 1 to 50 alphanumeric or '-_.' characters.</p>",
    ),
  ),
  'NumberOfRecoveryPoints?': type(Long2Schema).and(
    type('unknown').describe('The number of recovery points that are stored in a backup vault.'),
  ),
  'Locked?': type(Boolean2Schema).and(
    type('unknown').describe(
      'A Boolean value that indicates whether Backup Vault Lock applies to the selected backup vault. If <code>true</code>, Vault Lock prevents delete and update operations on the recovery points in the selected vault.',
    ),
  ),
  'MinRetentionDays?': type(LongSchema).and(
    type('unknown').describe(
      "<p>The Backup Vault Lock setting that specifies the minimum retention period that the vault retains its recovery points. If this parameter is not specified, Vault Lock does not enforce a minimum retention period.</p> <p>If specified, any backup or copy job to the vault must have a lifecycle policy with a retention period equal to or longer than the minimum retention period. If the job's retention period is shorter than that minimum retention period, then the vault fails the backup or copy job, and you should either modify your lifecycle settings or use a different vault. Recovery points already stored in the vault prior to Vault Lock are not affected.</p>",
    ),
  ),
  'MaxRetentionDays?': type(LongSchema).and(
    type('unknown').describe(
      "<p>The Backup Vault Lock setting that specifies the maximum retention period that the vault retains its recovery points. If this parameter is not specified, Vault Lock does not enforce a maximum retention period on the recovery points in the vault (allowing indefinite storage).</p> <p>If specified, any backup or copy job to the vault must have a lifecycle policy with a retention period equal to or shorter than the maximum retention period. If the job's retention period is longer than that maximum retention period, then the vault fails the backup or copy job, and you should either modify your lifecycle settings or use a different vault. Recovery points already stored in the vault prior to Vault Lock are not affected.</p>",
    ),
  ),
  'LockDate?': type(TimestampSchema).and(
    type('unknown').describe(
      '<p>The date and time when Backup Vault Lock configuration becomes immutable, meaning it cannot be changed or deleted.</p> <p>If you applied Vault Lock to your vault without specifying a lock date, you can change your Vault Lock settings, or delete Vault Lock from the vault entirely, at any time.</p> <p>This value is in Unix format, Coordinated Universal Time (UTC), and accurate to milliseconds. For example, the value 1516925490.087 represents Friday, January 26, 2018 12:11:30.087 AM.</p>',
    ),
  ),
}).describe('Contains metadata about a backup vault.')

export type BackupVaultListMember = typeof BackupVaultListMemberSchema.infer

export const BackupVaultListSchema = type(BackupVaultListMemberSchema).array()

export type BackupVaultList = typeof BackupVaultListSchema.infer

export const ListBackupVaultsOutputSchema = type({
  'BackupVaultList?': type(BackupVaultListSchema).and(
    type('unknown').describe(
      'An array of backup vault list members containing vault metadata, including Amazon Resource Name (ARN), display name, creation date, number of saved recovery points, and encryption information if the resources saved in the backup vault are encrypted.',
    ),
  ),
  'NextToken?': type(StringSchema).and(
    type('unknown').describe(
      'The next item following a partial list of returned items. For example, if a request is made to return <code>maxResults</code> number of items, <code>NextToken</code> allows you to return more items in your list starting at the location pointed to by the next token.',
    ),
  ),
})

export type ListBackupVaultsOutput = typeof ListBackupVaultsOutputSchema.infer

export const CopyJobsListSchema = type(CopyJobSchema).array()

export type CopyJobsList = typeof CopyJobsListSchema.infer

export const ListCopyJobsOutputSchema = type({
  'CopyJobs?': type(CopyJobsListSchema).and(
    type('unknown').describe(
      'An array of structures containing metadata about your copy jobs returned in JSON format. ',
    ),
  ),
  'NextToken?': type(StringSchema).and(
    type('unknown').describe(
      'The next item following a partial list of returned items. For example, if a request is made to return maxResults number of items, NextToken allows you to return more items in your list starting at the location pointed to by the next token. ',
    ),
  ),
})

export type ListCopyJobsOutput = typeof ListCopyJobsOutputSchema.infer

export const FrameworkSchema = type({
  'FrameworkName?': type(FrameworkNameSchema).and(
    type('unknown').describe(
      'The unique name of a framework. This name is between 1 and 256 characters, starting with a letter, and consisting of letters (a-z, A-Z), numbers (0-9), and underscores (_).',
    ),
  ),
  'FrameworkArn?': type(ARNSchema).and(
    type('unknown').describe(
      'An Amazon Resource Name (ARN) that uniquely identifies a resource. The format of the ARN depends on the resource type.',
    ),
  ),
  'FrameworkDescription?': type(FrameworkDescriptionSchema).and(
    type('unknown').describe(
      'An optional description of the framework with a maximum 1,024 characters.',
    ),
  ),
  'NumberOfControls?': type(IntegerSchema).and(
    type('unknown').describe('The number of controls contained by the framework.'),
  ),
  'CreationTime?': type(TimestampSchema).and(
    type('unknown').describe(
      'The date and time that a framework is created, in ISO 8601 representation. The value of <code>CreationTime</code> is accurate to milliseconds. For example, 2020-07-10T15:00:00.000-08:00 represents the 10th of July 2020 at 3:00 PM 8 hours behind UTC.',
    ),
  ),
  'DeploymentStatus?': type(StringSchema).and(
    type('unknown').describe(
      '<p>The deployment status of a framework. The statuses are:</p> <p> <code>CREATE_IN_PROGRESS | UPDATE_IN_PROGRESS | DELETE_IN_PROGRESS | COMPLETED | FAILED</code> </p>',
    ),
  ),
}).describe(
  'Contains detailed information about a framework. Frameworks contain controls, which evaluate and report on your backup events and resources. Frameworks generate daily compliance results.',
)

export type Framework = typeof FrameworkSchema.infer

export const FrameworkListSchema = type(FrameworkSchema).array()

export type FrameworkList = typeof FrameworkListSchema.infer

export const ListFrameworksOutputSchema = type({
  'Frameworks?': type(FrameworkListSchema).and(
    type('unknown').describe(
      'A list of frameworks with details for each framework, including the framework name, Amazon Resource Name (ARN), description, number of controls, creation time, and deployment status.',
    ),
  ),
  'NextToken?': type(StringSchema).and(
    type('unknown').describe(
      'An identifier that was returned from the previous call to this operation, which can be used to return the next set of items in the list.',
    ),
  ),
})

export type ListFrameworksOutput = typeof ListFrameworksOutputSchema.infer

export const LegalHoldSchema = type({
  'Title?': type(StringSchema).and(type('unknown').describe('This is the title of a legal hold.')),
  'Status?': type(LegalHoldStatusSchema).and(
    type('unknown').describe(
      'This is the status of the legal hold. Statuses can be <code>ACTIVE</code>, <code>CREATING</code>, <code>CANCELED</code>, and <code>CANCELING</code>.',
    ),
  ),
  'Description?': type(StringSchema).and(
    type('unknown').describe('This is the description of a legal hold.'),
  ),
  'LegalHoldId?': type(StringSchema).and(
    type('unknown').describe('ID of specific legal hold on one or more recovery points.'),
  ),
  'LegalHoldArn?': type(ARNSchema).and(
    type('unknown').describe(
      'This is an Amazon Resource Number (ARN) that uniquely identifies the legal hold; for example, <code>arn:aws:backup:us-east-1:123456789012:recovery-point:1EB3B5E7-9EB0-435A-A80B-108B488B0D45</code>.',
    ),
  ),
  'CreationDate?': type(TimestampSchema).and(
    type('unknown').describe('This is the time in number format when legal hold was created.'),
  ),
  'CancellationDate?': type(TimestampSchema).and(
    type('unknown').describe('This is the time in number format when legal hold was cancelled.'),
  ),
}).describe(
  'A legal hold is an administrative tool that helps prevent backups from being deleted while under a hold. While the hold is in place, backups under a hold cannot be deleted and lifecycle policies that would alter the backup status (such as transition to cold storage) are delayed until the legal hold is removed. A backup can have more than one legal hold. Legal holds are applied to one or more backups (also known as recovery points). These backups can be filtered by resource types and by resource IDs.',
)

export type LegalHold = typeof LegalHoldSchema.infer

export const LegalHoldsListSchema = type(LegalHoldSchema).array()

export type LegalHoldsList = typeof LegalHoldsListSchema.infer

export const ListLegalHoldsOutputSchema = type({
  'NextToken?': type(StringSchema).and(
    type('unknown').describe(
      'The next item following a partial list of returned resources. For example, if a request is made to return <code>maxResults</code> number of resources, <code>NextToken</code> allows you to return more items in your list starting at the location pointed to by the next token.',
    ),
  ),
  'LegalHolds?': type(LegalHoldsListSchema).and(
    type('unknown').describe('This is an array of returned legal holds, both active and previous.'),
  ),
})

export type ListLegalHoldsOutput = typeof ListLegalHoldsOutputSchema.infer

export const ProtectedResourceSchema = type({
  'ResourceArn?': type(ARNSchema).and(
    type('unknown').describe(
      'An Amazon Resource Name (ARN) that uniquely identifies a resource. The format of the ARN depends on the resource type.',
    ),
  ),
  'ResourceType?': type(ResourceTypeSchema).and(
    type('unknown').describe(
      'The type of Amazon Web Services resource; for example, an Amazon Elastic Block Store (Amazon EBS) volume or an Amazon Relational Database Service (Amazon RDS) database. For Windows Volume Shadow Copy Service (VSS) backups, the only supported resource type is Amazon EC2.',
    ),
  ),
  'LastBackupTime?': type(TimestampSchema).and(
    type('unknown').describe(
      'The date and time a resource was last backed up, in Unix format and Coordinated Universal Time (UTC). The value of <code>LastBackupTime</code> is accurate to milliseconds. For example, the value 1516925490.087 represents Friday, January 26, 2018 12:11:30.087 AM.',
    ),
  ),
  'ResourceName?': type(StringSchema).and(
    type('unknown').describe(
      'This is the non-unique name of the resource that belongs to the specified backup.',
    ),
  ),
}).describe('A structure that contains information about a backed-up resource.')

export type ProtectedResource = typeof ProtectedResourceSchema.infer

export const ProtectedResourcesListSchema = type(ProtectedResourceSchema).array()

export type ProtectedResourcesList = typeof ProtectedResourcesListSchema.infer

export const ListProtectedResourcesOutputSchema = type({
  'Results?': type(ProtectedResourcesListSchema).and(
    type('unknown').describe(
      'An array of resources successfully backed up by Backup including the time the resource was saved, an Amazon Resource Name (ARN) of the resource, and a resource type.',
    ),
  ),
  'NextToken?': type(StringSchema).and(
    type('unknown').describe(
      'The next item following a partial list of returned items. For example, if a request is made to return <code>maxResults</code> number of items, <code>NextToken</code> allows you to return more items in your list starting at the location pointed to by the next token.',
    ),
  ),
})

export type ListProtectedResourcesOutput = typeof ListProtectedResourcesOutputSchema.infer

export const RecoveryPointByBackupVaultSchema = type({
  'RecoveryPointArn?': type(ARNSchema).and(
    type('unknown').describe(
      'An Amazon Resource Name (ARN) that uniquely identifies a recovery point; for example, <code>arn:aws:backup:us-east-1:123456789012:recovery-point:1EB3B5E7-9EB0-435A-A80B-108B488B0D45</code>.',
    ),
  ),
  'BackupVaultName?': type(BackupVaultNameSchema).and(
    type('unknown').describe(
      'The name of a logical container where backups are stored. Backup vaults are identified by names that are unique to the account used to create them and the Amazon Web Services Region where they are created. They consist of lowercase letters, numbers, and hyphens.',
    ),
  ),
  'BackupVaultArn?': type(ARNSchema).and(
    type('unknown').describe(
      'An ARN that uniquely identifies a backup vault; for example, <code>arn:aws:backup:us-east-1:123456789012:vault:aBackupVault</code>.',
    ),
  ),
  'SourceBackupVaultArn?': type(ARNSchema).and(
    type('unknown').describe(
      'The backup vault where the recovery point was originally copied from. If the recovery point is restored to the same account this value will be <code>null</code>.',
    ),
  ),
  'ResourceArn?': type(ARNSchema).and(
    type('unknown').describe(
      'An ARN that uniquely identifies a resource. The format of the ARN depends on the resource type.',
    ),
  ),
  'ResourceType?': type(ResourceTypeSchema).and(
    type('unknown').describe(
      'The type of Amazon Web Services resource saved as a recovery point; for example, an Amazon Elastic Block Store (Amazon EBS) volume or an Amazon Relational Database Service (Amazon RDS) database. For Windows Volume Shadow Copy Service (VSS) backups, the only supported resource type is Amazon EC2.',
    ),
  ),
  'CreatedBy?': type(RecoveryPointCreatorSchema).and(
    type('unknown').describe(
      'Contains identifying information about the creation of a recovery point, including the <code>BackupPlanArn</code>, <code>BackupPlanId</code>, <code>BackupPlanVersion</code>, and <code>BackupRuleId</code> of the backup plan that is used to create it.',
    ),
  ),
  'IamRoleArn?': type(IAMRoleArnSchema).and(
    type('unknown').describe(
      'Specifies the IAM role ARN used to create the target recovery point; for example, <code>arn:aws:iam::123456789012:role/S3Access</code>.',
    ),
  ),
  'Status?': type(RecoveryPointStatusSchema).and(
    type('unknown').describe('A status code specifying the state of the recovery point.'),
  ),
  'StatusMessage?': type(StringSchema).and(
    type('unknown').describe(
      'A message explaining the reason of the recovery point deletion failure.',
    ),
  ),
  'CreationDate?': type(TimestampSchema).and(
    type('unknown').describe(
      'The date and time a recovery point is created, in Unix format and Coordinated Universal Time (UTC). The value of <code>CreationDate</code> is accurate to milliseconds. For example, the value 1516925490.087 represents Friday, January 26, 2018 12:11:30.087 AM.',
    ),
  ),
  'CompletionDate?': type(TimestampSchema).and(
    type('unknown').describe(
      'The date and time a job to restore a recovery point is completed, in Unix format and Coordinated Universal Time (UTC). The value of <code>CompletionDate</code> is accurate to milliseconds. For example, the value 1516925490.087 represents Friday, January 26, 2018 12:11:30.087 AM.',
    ),
  ),
  'BackupSizeInBytes?': type(LongSchema).and(
    type('unknown').describe('The size, in bytes, of a backup.'),
  ),
  'CalculatedLifecycle?': type(CalculatedLifecycleSchema).and(
    type('unknown').describe(
      'A <code>CalculatedLifecycle</code> object containing <code>DeleteAt</code> and <code>MoveToColdStorageAt</code> timestamps.',
    ),
  ),
  'Lifecycle?': type(LifecycleSchema).and(
    type('unknown').describe(
      '<p>The lifecycle defines when a protected resource is transitioned to cold storage and when it expires. Backup transitions and expires backups automatically according to the lifecycle that you define. </p> <p>Backups transitioned to cold storage must be stored in cold storage for a minimum of 90 days. Therefore, the “retention” setting must be 90 days greater than the “transition to cold after days” setting. The “transition to cold after days” setting cannot be changed after a backup has been transitioned to cold. </p> <p>Resource types that are able to be transitioned to cold storage are listed in the "Lifecycle to cold storage" section of the <a href="https://docs.aws.amazon.com/aws-backup/latest/devguide/whatisbackup.html#features-by-resource"> Feature availability by resource</a> table. Backup ignores this expression for other resource types.</p>',
    ),
  ),
  'EncryptionKeyArn?': type(ARNSchema).and(
    type('unknown').describe(
      'The server-side encryption key that is used to protect your backups; for example, <code>arn:aws:kms:us-west-2:111122223333:key/1234abcd-12ab-34cd-56ef-1234567890ab</code>.',
    ),
  ),
  'IsEncrypted?': type(BooleanSchema).and(
    type('unknown').describe(
      'A Boolean value that is returned as <code>TRUE</code> if the specified recovery point is encrypted, or <code>FALSE</code> if the recovery point is not encrypted.',
    ),
  ),
  'LastRestoreTime?': type(TimestampSchema).and(
    type('unknown').describe(
      'The date and time a recovery point was last restored, in Unix format and Coordinated Universal Time (UTC). The value of <code>LastRestoreTime</code> is accurate to milliseconds. For example, the value 1516925490.087 represents Friday, January 26, 2018 12:11:30.087 AM.',
    ),
  ),
  'ParentRecoveryPointArn?': type(ARNSchema).and(
    type('unknown').describe(
      'This is the Amazon Resource Name (ARN) of the parent (composite) recovery point.',
    ),
  ),
  'CompositeMemberIdentifier?': type(StringSchema).and(
    type('unknown').describe(
      'This is the identifier of a resource within a composite group, such as nested (child) recovery point belonging to a composite (parent) stack. The ID is transferred from the <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/resources-section-structure.html#resources-section-structure-syntax"> logical ID</a> within a stack.',
    ),
  ),
  'IsParent?': type(BooleanSchema).and(
    type('unknown').describe(
      'This is a boolean value indicating this is a parent (composite) recovery point.',
    ),
  ),
  'ResourceName?': type(StringSchema).and(
    type('unknown').describe(
      'This is the non-unique name of the resource that belongs to the specified backup.',
    ),
  ),
}).describe('Contains detailed information about the recovery points stored in a backup vault.')

export type RecoveryPointByBackupVault = typeof RecoveryPointByBackupVaultSchema.infer

export const RecoveryPointByBackupVaultListSchema = type(RecoveryPointByBackupVaultSchema).array()

export type RecoveryPointByBackupVaultList = typeof RecoveryPointByBackupVaultListSchema.infer

export const ListRecoveryPointsByBackupVaultOutputSchema = type({
  'NextToken?': type(StringSchema).and(
    type('unknown').describe(
      'The next item following a partial list of returned items. For example, if a request is made to return <code>maxResults</code> number of items, <code>NextToken</code> allows you to return more items in your list starting at the location pointed to by the next token.',
    ),
  ),
  'RecoveryPoints?': type(RecoveryPointByBackupVaultListSchema).and(
    type('unknown').describe(
      'An array of objects that contain detailed information about recovery points saved in a backup vault.',
    ),
  ),
})

export type ListRecoveryPointsByBackupVaultOutput =
  typeof ListRecoveryPointsByBackupVaultOutputSchema.infer

export const RecoveryPointMemberSchema = type({
  'RecoveryPointArn?': type(ARNSchema).and(
    type('unknown').describe(
      'This is the Amazon Resource Name (ARN) of the parent (composite) recovery point.',
    ),
  ),
}).describe(
  'This is a recovery point which is a child (nested) recovery point of a parent (composite) recovery point. These recovery points can be disassociated from their parent (composite) recovery point, in which case they will no longer be a member.',
)

export type RecoveryPointMember = typeof RecoveryPointMemberSchema.infer

export const RecoveryPointsListSchema = type(RecoveryPointMemberSchema).array()

export type RecoveryPointsList = typeof RecoveryPointsListSchema.infer

export const ListRecoveryPointsByLegalHoldOutputSchema = type({
  'RecoveryPoints?': type(RecoveryPointsListSchema).and(
    type('unknown').describe(
      'This is a list of the recovery points returned by <code>ListRecoveryPointsByLegalHold</code>.',
    ),
  ),
  'NextToken?': type(StringSchema).and(
    type('unknown').describe(
      'This return is the next item following a partial list of returned resources.',
    ),
  ),
})

export type ListRecoveryPointsByLegalHoldOutput =
  typeof ListRecoveryPointsByLegalHoldOutputSchema.infer

export const RecoveryPointByResourceSchema = type({
  'RecoveryPointArn?': type(ARNSchema).and(
    type('unknown').describe(
      'An Amazon Resource Name (ARN) that uniquely identifies a recovery point; for example, <code>arn:aws:backup:us-east-1:123456789012:recovery-point:1EB3B5E7-9EB0-435A-A80B-108B488B0D45</code>.',
    ),
  ),
  'CreationDate?': type(TimestampSchema).and(
    type('unknown').describe(
      'The date and time a recovery point is created, in Unix format and Coordinated Universal Time (UTC). The value of <code>CreationDate</code> is accurate to milliseconds. For example, the value 1516925490.087 represents Friday, January 26, 2018 12:11:30.087 AM.',
    ),
  ),
  'Status?': type(RecoveryPointStatusSchema).and(
    type('unknown').describe('A status code specifying the state of the recovery point.'),
  ),
  'StatusMessage?': type(StringSchema).and(
    type('unknown').describe(
      'A message explaining the reason of the recovery point deletion failure.',
    ),
  ),
  'EncryptionKeyArn?': type(ARNSchema).and(
    type('unknown').describe(
      'The server-side encryption key that is used to protect your backups; for example, <code>arn:aws:kms:us-west-2:111122223333:key/1234abcd-12ab-34cd-56ef-1234567890ab</code>.',
    ),
  ),
  'BackupSizeBytes?': type(LongSchema).and(
    type('unknown').describe('The size, in bytes, of a backup.'),
  ),
  'BackupVaultName?': type(BackupVaultNameSchema).and(
    type('unknown').describe(
      'The name of a logical container where backups are stored. Backup vaults are identified by names that are unique to the account used to create them and the Amazon Web Services Region where they are created. They consist of lowercase letters, numbers, and hyphens.',
    ),
  ),
  'IsParent?': type(BooleanSchema).and(
    type('unknown').describe(
      'This is a boolean value indicating this is a parent (composite) recovery point.',
    ),
  ),
  'ParentRecoveryPointArn?': type(ARNSchema).and(
    type('unknown').describe(
      'This is the Amazon Resource Name (ARN) of the parent (composite) recovery point.',
    ),
  ),
  'ResourceName?': type(StringSchema).and(
    type('unknown').describe(
      'This is the non-unique name of the resource that belongs to the specified backup.',
    ),
  ),
}).describe('Contains detailed information about a saved recovery point.')

export type RecoveryPointByResource = typeof RecoveryPointByResourceSchema.infer

export const RecoveryPointByResourceListSchema = type(RecoveryPointByResourceSchema).array()

export type RecoveryPointByResourceList = typeof RecoveryPointByResourceListSchema.infer

export const ListRecoveryPointsByResourceOutputSchema = type({
  'NextToken?': type(StringSchema).and(
    type('unknown').describe(
      'The next item following a partial list of returned items. For example, if a request is made to return <code>maxResults</code> number of items, <code>NextToken</code> allows you to return more items in your list starting at the location pointed to by the next token.',
    ),
  ),
  'RecoveryPoints?': type(RecoveryPointByResourceListSchema).and(
    type('unknown').describe(
      '<p>An array of objects that contain detailed information about recovery points of the specified resource type.</p> <note> <p>Only Amazon EFS and Amazon EC2 recovery points return BackupVaultName.</p> </note>',
    ),
  ),
})

export type ListRecoveryPointsByResourceOutput =
  typeof ListRecoveryPointsByResourceOutputSchema.infer

export const ReportJobListSchema = type(ReportJobSchema).array()

export type ReportJobList = typeof ReportJobListSchema.infer

export const ListReportJobsOutputSchema = type({
  'ReportJobs?': type(ReportJobListSchema).and(
    type('unknown').describe('Details about your report jobs in JSON format.'),
  ),
  'NextToken?': type(StringSchema).and(
    type('unknown').describe(
      'An identifier that was returned from the previous call to this operation, which can be used to return the next set of items in the list.',
    ),
  ),
})

export type ListReportJobsOutput = typeof ListReportJobsOutputSchema.infer

export const ReportPlanListSchema = type(ReportPlanSchema).array()

export type ReportPlanList = typeof ReportPlanListSchema.infer

export const ListReportPlansOutputSchema = type({
  'ReportPlans?': type(ReportPlanListSchema).and(
    type('unknown').describe(
      'A list of your report plans with detailed information for each plan. This information includes the Amazon Resource Name (ARN), report plan name, description, settings, delivery channel, deployment status, creation time, and last times the report plan attempted to and successfully ran.',
    ),
  ),
  'NextToken?': type(StringSchema).and(
    type('unknown').describe(
      'An identifier that was returned from the previous call to this operation, which can be used to return the next set of items in the list.',
    ),
  ),
})

export type ListReportPlansOutput = typeof ListReportPlansOutputSchema.infer

export const RestoreJobsListMemberSchema = type({
  'AccountId?': type(AccountIdSchema).and(
    type('unknown').describe('The account ID that owns the restore job.'),
  ),
  'RestoreJobId?': type(StringSchema).and(
    type('unknown').describe('Uniquely identifies the job that restores a recovery point.'),
  ),
  'RecoveryPointArn?': type(ARNSchema).and(
    type('unknown').describe(
      'An ARN that uniquely identifies a recovery point; for example, <code>arn:aws:backup:us-east-1:123456789012:recovery-point:1EB3B5E7-9EB0-435A-A80B-108B488B0D45</code>.',
    ),
  ),
  'CreationDate?': type(TimestampSchema).and(
    type('unknown').describe(
      'The date and time a restore job is created, in Unix format and Coordinated Universal Time (UTC). The value of <code>CreationDate</code> is accurate to milliseconds. For example, the value 1516925490.087 represents Friday, January 26, 2018 12:11:30.087 AM.',
    ),
  ),
  'CompletionDate?': type(TimestampSchema).and(
    type('unknown').describe(
      'The date and time a job to restore a recovery point is completed, in Unix format and Coordinated Universal Time (UTC). The value of <code>CompletionDate</code> is accurate to milliseconds. For example, the value 1516925490.087 represents Friday, January 26, 2018 12:11:30.087 AM.',
    ),
  ),
  'Status?': type(RestoreJobStatusSchema).and(
    type('unknown').describe(
      'A status code specifying the state of the job initiated by Backup to restore a recovery point.',
    ),
  ),
  'StatusMessage?': type(StringSchema).and(
    type('unknown').describe(
      'A detailed message explaining the status of the job to restore a recovery point.',
    ),
  ),
  'PercentDone?': type(StringSchema).and(
    type('unknown').describe(
      'Contains an estimated percentage complete of a job at the time the job status was queried.',
    ),
  ),
  'BackupSizeInBytes?': type(LongSchema).and(
    type('unknown').describe('The size, in bytes, of the restored resource.'),
  ),
  'IamRoleArn?': type(IAMRoleArnSchema).and(
    type('unknown').describe(
      'Specifies the IAM role ARN used to create the target recovery point; for example, <code>arn:aws:iam::123456789012:role/S3Access</code>.',
    ),
  ),
  'ExpectedCompletionTimeMinutes?': type(LongSchema).and(
    type('unknown').describe(
      'The amount of time in minutes that a job restoring a recovery point is expected to take.',
    ),
  ),
  'CreatedResourceArn?': type(ARNSchema).and(
    type('unknown').describe(
      'An Amazon Resource Name (ARN) that uniquely identifies a resource. The format of the ARN depends on the resource type.',
    ),
  ),
  'ResourceType?': type(ResourceTypeSchema).and(
    type('unknown').describe(
      'The resource type of the listed restore jobs; for example, an Amazon Elastic Block Store (Amazon EBS) volume or an Amazon Relational Database Service (Amazon RDS) database. For Windows Volume Shadow Copy Service (VSS) backups, the only supported resource type is Amazon EC2.',
    ),
  ),
}).describe('Contains metadata about a restore job.')

export type RestoreJobsListMember = typeof RestoreJobsListMemberSchema.infer

export const RestoreJobsListSchema = type(RestoreJobsListMemberSchema).array()

export type RestoreJobsList = typeof RestoreJobsListSchema.infer

export const ListRestoreJobsOutputSchema = type({
  'RestoreJobs?': type(RestoreJobsListSchema).and(
    type('unknown').describe(
      'An array of objects that contain detailed information about jobs to restore saved resources.',
    ),
  ),
  'NextToken?': type(StringSchema).and(
    type('unknown').describe(
      'The next item following a partial list of returned items. For example, if a request is made to return <code>maxResults</code> number of items, <code>NextToken</code> allows you to return more items in your list starting at the location pointed to by the next token.',
    ),
  ),
})

export type ListRestoreJobsOutput = typeof ListRestoreJobsOutputSchema.infer

export const ListTagsOutputSchema = type({
  'NextToken?': type(StringSchema).and(
    type('unknown').describe(
      'The next item following a partial list of returned items. For example, if a request is made to return <code>maxResults</code> number of items, <code>NextToken</code> allows you to return more items in your list starting at the location pointed to by the next token.',
    ),
  ),
  'Tags?': type(TagsSchema).and(
    type('unknown').describe(
      'To help organize your resources, you can assign your own metadata to the resources you create. Each tag is a key-value pair.',
    ),
  ),
})

export type ListTagsOutput = typeof ListTagsOutputSchema.infer

export const StartBackupJobOutputSchema = type({
  'BackupJobId?': type(StringSchema).and(
    type('unknown').describe('Uniquely identifies a request to Backup to back up a resource.'),
  ),
  'RecoveryPointArn?': type(ARNSchema).and(
    type('unknown').describe(
      '<p> <i>Note: This field is only returned for Amazon EFS and Advanced DynamoDB resources.</i> </p> <p>An ARN that uniquely identifies a recovery point; for example, <code>arn:aws:backup:us-east-1:123456789012:recovery-point:1EB3B5E7-9EB0-435A-A80B-108B488B0D45</code>.</p>',
    ),
  ),
  'CreationDate?': type(TimestampSchema).and(
    type('unknown').describe(
      'The date and time that a backup job is created, in Unix format and Coordinated Universal Time (UTC). The value of <code>CreationDate</code> is accurate to milliseconds. For example, the value 1516925490.087 represents Friday, January 26, 2018 12:11:30.087 AM.',
    ),
  ),
  'IsParent?': type(BooleanSchema).and(
    type('unknown').describe(
      'This is a returned boolean value indicating this is a parent (composite) backup job.',
    ),
  ),
})

export type StartBackupJobOutput = typeof StartBackupJobOutputSchema.infer

export const StartCopyJobOutputSchema = type({
  'CopyJobId?': type(StringSchema).and(type('unknown').describe('Uniquely identifies a copy job.')),
  'CreationDate?': type(TimestampSchema).and(
    type('unknown').describe(
      'The date and time that a copy job is created, in Unix format and Coordinated Universal Time (UTC). The value of <code>CreationDate</code> is accurate to milliseconds. For example, the value 1516925490.087 represents Friday, January 26, 2018 12:11:30.087 AM.',
    ),
  ),
  'IsParent?': type(BooleanSchema).and(
    type('unknown').describe(
      'This is a returned boolean value indicating this is a parent (composite) copy job.',
    ),
  ),
})

export type StartCopyJobOutput = typeof StartCopyJobOutputSchema.infer

export const StartReportJobOutputSchema = type({
  'ReportJobId?': type(ReportJobIdSchema).and(
    type('unknown').describe(
      'The identifier of the report job. A unique, randomly generated, Unicode, UTF-8 encoded string that is at most 1,024 bytes long. The report job ID cannot be edited.',
    ),
  ),
})

export type StartReportJobOutput = typeof StartReportJobOutputSchema.infer

export const RestoreJobIdSchema = type('string')

export type RestoreJobId = typeof RestoreJobIdSchema.infer

export const StartRestoreJobOutputSchema = type({
  'RestoreJobId?': type(RestoreJobIdSchema).and(
    type('unknown').describe('Uniquely identifies the job that restores a recovery point.'),
  ),
})

export type StartRestoreJobOutput = typeof StartRestoreJobOutputSchema.infer

export const UpdateBackupPlanOutputSchema = type({
  'BackupPlanId?': type(StringSchema).and(
    type('unknown').describe('Uniquely identifies a backup plan.'),
  ),
  'BackupPlanArn?': type(ARNSchema).and(
    type('unknown').describe(
      'An Amazon Resource Name (ARN) that uniquely identifies a backup plan; for example, <code>arn:aws:backup:us-east-1:123456789012:plan:8F81F553-3A74-4A3F-B93D-B3360DC80C50</code>.',
    ),
  ),
  'CreationDate?': type(TimestampSchema).and(
    type('unknown').describe(
      'The date and time a backup plan is created, in Unix format and Coordinated Universal Time (UTC). The value of <code>CreationDate</code> is accurate to milliseconds. For example, the value 1516925490.087 represents Friday, January 26, 2018 12:11:30.087 AM.',
    ),
  ),
  'VersionId?': type(StringSchema).and(
    type('unknown').describe(
      'Unique, randomly generated, Unicode, UTF-8 encoded strings that are at most 1,024 bytes long. Version Ids cannot be edited.',
    ),
  ),
  'AdvancedBackupSettings?': type(AdvancedBackupSettingsSchema).and(
    type('unknown').describe(
      'Contains a list of <code>BackupOptions</code> for each resource type.',
    ),
  ),
})

export type UpdateBackupPlanOutput = typeof UpdateBackupPlanOutputSchema.infer

export const UpdateFrameworkOutputSchema = type({
  'FrameworkName?': type(FrameworkNameSchema).and(
    type('unknown').describe(
      'The unique name of a framework. This name is between 1 and 256 characters, starting with a letter, and consisting of letters (a-z, A-Z), numbers (0-9), and underscores (_).',
    ),
  ),
  'FrameworkArn?': type(ARNSchema).and(
    type('unknown').describe(
      'An Amazon Resource Name (ARN) that uniquely identifies a resource. The format of the ARN depends on the resource type.',
    ),
  ),
  'CreationTime?': type(TimestampSchema).and(
    type('unknown').describe(
      'The date and time that a framework is created, in ISO 8601 representation. The value of <code>CreationTime</code> is accurate to milliseconds. For example, 2020-07-10T15:00:00.000-08:00 represents the 10th of July 2020 at 3:00 PM 8 hours behind UTC.',
    ),
  ),
})

export type UpdateFrameworkOutput = typeof UpdateFrameworkOutputSchema.infer

export const UpdateRecoveryPointLifecycleOutputSchema = type({
  'BackupVaultArn?': type(ARNSchema).and(
    type('unknown').describe(
      'An ARN that uniquely identifies a backup vault; for example, <code>arn:aws:backup:us-east-1:123456789012:vault:aBackupVault</code>.',
    ),
  ),
  'RecoveryPointArn?': type(ARNSchema).and(
    type('unknown').describe(
      'An Amazon Resource Name (ARN) that uniquely identifies a recovery point; for example, <code>arn:aws:backup:us-east-1:123456789012:recovery-point:1EB3B5E7-9EB0-435A-A80B-108B488B0D45</code>.',
    ),
  ),
  'Lifecycle?': type(LifecycleSchema).and(
    type('unknown').describe(
      '<p>The lifecycle defines when a protected resource is transitioned to cold storage and when it expires. Backup transitions and expires backups automatically according to the lifecycle that you define.</p> <p>Backups transitioned to cold storage must be stored in cold storage for a minimum of 90 days. Therefore, the “retention” setting must be 90 days greater than the “transition to cold after days” setting. The “transition to cold after days” setting cannot be changed after a backup has been transitioned to cold.</p> <p>Resource types that are able to be transitioned to cold storage are listed in the "Lifecycle to cold storage" section of the <a href="https://docs.aws.amazon.com/aws-backup/latest/devguide/whatisbackup.html#features-by-resource"> Feature availability by resource</a> table. Backup ignores this expression for other resource types.</p>',
    ),
  ),
  'CalculatedLifecycle?': type(CalculatedLifecycleSchema).and(
    type('unknown').describe(
      'A <code>CalculatedLifecycle</code> object containing <code>DeleteAt</code> and <code>MoveToColdStorageAt</code> timestamps.',
    ),
  ),
})

export type UpdateRecoveryPointLifecycleOutput =
  typeof UpdateRecoveryPointLifecycleOutputSchema.infer

export const UpdateReportPlanOutputSchema = type({
  'ReportPlanName?': type(ReportPlanNameSchema).and(
    type('unknown').describe('The unique name of the report plan.'),
  ),
  'ReportPlanArn?': type(ARNSchema).and(
    type('unknown').describe(
      'An Amazon Resource Name (ARN) that uniquely identifies a resource. The format of the ARN depends on the resource type.',
    ),
  ),
  'CreationTime?': type(TimestampSchema).and(
    type('unknown').describe(
      'The date and time that a report plan is created, in Unix format and Coordinated Universal Time (UTC). The value of <code>CreationTime</code> is accurate to milliseconds. For example, the value 1516925490.087 represents Friday, January 26, 2018 12:11:30.087 AM.',
    ),
  ),
})

export type UpdateReportPlanOutput = typeof UpdateReportPlanOutputSchema.infer

export const BackupOptionKeySchema = type('string').and(/^[a-zA-Z0-9\-\_\.]{1,50}$/)

export type BackupOptionKey = typeof BackupOptionKeySchema.infer

export const BackupPlanInputSchema = type({
  BackupPlanName: type(BackupPlanNameSchema).and(
    type('unknown').describe(
      "The display name of a backup plan. Must contain 1 to 50 alphanumeric or '-_.' characters.",
    ),
  ),
  Rules: type(BackupRulesInputSchema).and(
    type('unknown').describe(
      'An array of <code>BackupRule</code> objects, each of which specifies a scheduled task that is used to back up a selection of resources.',
    ),
  ),
  'AdvancedBackupSettings?': type(AdvancedBackupSettingsSchema).and(
    type('unknown').describe(
      'Specifies a list of <code>BackupOptions</code> for each resource type. These settings are only available for Windows Volume Shadow Copy Service (VSS) backup jobs.',
    ),
  ),
}).describe(
  'Contains an optional backup plan display name and an array of <code>BackupRule</code> objects, each of which specifies a backup rule. Each rule in a backup plan is a separate scheduled task. ',
)

export type BackupPlanInput = typeof BackupPlanInputSchema.infer

export const CancelLegalHoldInputSchema = type({})

export type CancelLegalHoldInput = typeof CancelLegalHoldInputSchema.infer

export const CreateBackupPlanInputSchema = type({
  BackupPlan: type(BackupPlanInputSchema).and(
    type('unknown').describe(
      'Specifies the body of a backup plan. Includes a <code>BackupPlanName</code> and one or more sets of <code>Rules</code>.',
    ),
  ),
  'BackupPlanTags?': type(TagsSchema).and(
    type('unknown').describe(
      'To help organize your resources, you can assign your own metadata to the resources that you create. Each tag is a key-value pair. The specified tags are assigned to all backups created with this plan.',
    ),
  ),
  'CreatorRequestId?': type(StringSchema).and(
    type('unknown').describe(
      "<p>Identifies the request and allows failed requests to be retried without the risk of running the operation twice. If the request includes a <code>CreatorRequestId</code> that matches an existing backup plan, that plan is returned. This parameter is optional.</p> <p>If used, this parameter must contain 1 to 50 alphanumeric or '-_.' characters.</p>",
    ),
  ),
})

export type CreateBackupPlanInput = typeof CreateBackupPlanInputSchema.infer

export const CreateBackupSelectionInputSchema = type({
  BackupSelection: type(BackupSelectionSchema).and(
    type('unknown').describe(
      'Specifies the body of a request to assign a set of resources to a backup plan.',
    ),
  ),
  'CreatorRequestId?': type(StringSchema).and(
    type('unknown').describe(
      "<p>A unique string that identifies the request and allows failed requests to be retried without the risk of running the operation twice. This parameter is optional.</p> <p>If used, this parameter must contain 1 to 50 alphanumeric or '-_.' characters.</p>",
    ),
  ),
})

export type CreateBackupSelectionInput = typeof CreateBackupSelectionInputSchema.infer

export const CreateBackupVaultInputSchema = type({
  'BackupVaultTags?': type(TagsSchema).and(
    type('unknown').describe(
      'Metadata that you can assign to help organize the resources that you create. Each tag is a key-value pair.',
    ),
  ),
  'EncryptionKeyArn?': type(ARNSchema).and(
    type('unknown').describe(
      'The server-side encryption key that is used to protect your backups; for example, <code>arn:aws:kms:us-west-2:111122223333:key/1234abcd-12ab-34cd-56ef-1234567890ab</code>.',
    ),
  ),
  'CreatorRequestId?': type(StringSchema).and(
    type('unknown').describe(
      "<p>A unique string that identifies the request and allows failed requests to be retried without the risk of running the operation twice. This parameter is optional.</p> <p>If used, this parameter must contain 1 to 50 alphanumeric or '-_.' characters.</p>",
    ),
  ),
})

export type CreateBackupVaultInput = typeof CreateBackupVaultInputSchema.infer

export const CreateFrameworkInputSchema = type({
  FrameworkName: type(FrameworkNameSchema).and(
    type('unknown').describe(
      'The unique name of the framework. The name must be between 1 and 256 characters, starting with a letter, and consisting of letters (a-z, A-Z), numbers (0-9), and underscores (_).',
    ),
  ),
  'FrameworkDescription?': type(FrameworkDescriptionSchema).and(
    type('unknown').describe(
      'An optional description of the framework with a maximum of 1,024 characters.',
    ),
  ),
  FrameworkControls: type(FrameworkControlsSchema).and(
    type('unknown').describe(
      'A list of the controls that make up the framework. Each control in the list has a name, input parameters, and scope.',
    ),
  ),
  'IdempotencyToken?': type(StringSchema).and(
    type('unknown').describe(
      'A customer-chosen string that you can use to distinguish between otherwise identical calls to <code>CreateFrameworkInput</code>. Retrying a successful request with the same idempotency token results in a success message with no action taken.',
    ),
  ),
  'FrameworkTags?': type(StringMapSchema).and(
    type('unknown').describe(
      'Metadata that you can assign to help organize the frameworks that you create. Each tag is a key-value pair.',
    ),
  ),
})

export type CreateFrameworkInput = typeof CreateFrameworkInputSchema.infer

export const CreateLegalHoldInputSchema = type({
  Title: type(StringSchema).and(
    type('unknown').describe('This is the string title of the legal hold.'),
  ),
  Description: type(StringSchema).and(
    type('unknown').describe('This is the string description of the legal hold.'),
  ),
  'IdempotencyToken?': type(StringSchema).and(
    type('unknown').describe(
      'This is a user-chosen string used to distinguish between otherwise identical calls. Retrying a successful request with the same idempotency token results in a success message with no action taken.',
    ),
  ),
  'RecoveryPointSelection?': type(RecoveryPointSelectionSchema).and(
    type('unknown').describe(
      'This specifies criteria to assign a set of resources, such as resource types or backup vaults.',
    ),
  ),
  'Tags?': type(TagsSchema).and(
    type('unknown').describe(
      'Optional tags to include. A tag is a key-value pair you can use to manage, filter, and search for your resources. Allowed characters include UTF-8 letters, numbers, spaces, and the following characters: + - = . _ : /. ',
    ),
  ),
})

export type CreateLegalHoldInput = typeof CreateLegalHoldInputSchema.infer

export const CreateReportPlanInputSchema = type({
  ReportPlanName: type(ReportPlanNameSchema).and(
    type('unknown').describe(
      'The unique name of the report plan. The name must be between 1 and 256 characters, starting with a letter, and consisting of letters (a-z, A-Z), numbers (0-9), and underscores (_).',
    ),
  ),
  'ReportPlanDescription?': type(ReportPlanDescriptionSchema).and(
    type('unknown').describe(
      'An optional description of the report plan with a maximum of 1,024 characters.',
    ),
  ),
  ReportDeliveryChannel: type(ReportDeliveryChannelSchema).and(
    type('unknown').describe(
      'A structure that contains information about where and how to deliver your reports, specifically your Amazon S3 bucket name, S3 key prefix, and the formats of your reports.',
    ),
  ),
  ReportSetting: type(ReportSettingSchema).and(
    type('unknown').describe(
      '<p>Identifies the report template for the report. Reports are built using a report template. The report templates are:</p> <p> <code>RESOURCE_COMPLIANCE_REPORT | CONTROL_COMPLIANCE_REPORT | BACKUP_JOB_REPORT | COPY_JOB_REPORT | RESTORE_JOB_REPORT</code> </p> <p>If the report template is <code>RESOURCE_COMPLIANCE_REPORT</code> or <code>CONTROL_COMPLIANCE_REPORT</code>, this API resource also describes the report coverage by Amazon Web Services Regions and frameworks.</p>',
    ),
  ),
  'ReportPlanTags?': type(StringMapSchema).and(
    type('unknown').describe(
      'Metadata that you can assign to help organize the report plans that you create. Each tag is a key-value pair.',
    ),
  ),
  'IdempotencyToken?': type(StringSchema).and(
    type('unknown').describe(
      'A customer-chosen string that you can use to distinguish between otherwise identical calls to <code>CreateReportPlanInput</code>. Retrying a successful request with the same idempotency token results in a success message with no action taken.',
    ),
  ),
})

export type CreateReportPlanInput = typeof CreateReportPlanInputSchema.infer

export const DeleteBackupPlanInputSchema = type({})

export type DeleteBackupPlanInput = typeof DeleteBackupPlanInputSchema.infer

export const DeleteBackupSelectionInputSchema = type({})

export type DeleteBackupSelectionInput = typeof DeleteBackupSelectionInputSchema.infer

export const DeleteBackupVaultAccessPolicyInputSchema = type({})

export type DeleteBackupVaultAccessPolicyInput =
  typeof DeleteBackupVaultAccessPolicyInputSchema.infer

export const DeleteBackupVaultInputSchema = type({})

export type DeleteBackupVaultInput = typeof DeleteBackupVaultInputSchema.infer

export const DeleteBackupVaultLockConfigurationInputSchema = type({})

export type DeleteBackupVaultLockConfigurationInput =
  typeof DeleteBackupVaultLockConfigurationInputSchema.infer

export const DeleteBackupVaultNotificationsInputSchema = type({})

export type DeleteBackupVaultNotificationsInput =
  typeof DeleteBackupVaultNotificationsInputSchema.infer

export const DeleteFrameworkInputSchema = type({})

export type DeleteFrameworkInput = typeof DeleteFrameworkInputSchema.infer

export const DeleteRecoveryPointInputSchema = type({})

export type DeleteRecoveryPointInput = typeof DeleteRecoveryPointInputSchema.infer

export const DeleteReportPlanInputSchema = type({})

export type DeleteReportPlanInput = typeof DeleteReportPlanInputSchema.infer

export const DescribeBackupJobInputSchema = type({})

export type DescribeBackupJobInput = typeof DescribeBackupJobInputSchema.infer

export const DescribeBackupVaultInputSchema = type({})

export type DescribeBackupVaultInput = typeof DescribeBackupVaultInputSchema.infer

export const DescribeCopyJobInputSchema = type({})

export type DescribeCopyJobInput = typeof DescribeCopyJobInputSchema.infer

export const DescribeFrameworkInputSchema = type({})

export type DescribeFrameworkInput = typeof DescribeFrameworkInputSchema.infer

export const DescribeGlobalSettingsInputSchema = type({})

export type DescribeGlobalSettingsInput = typeof DescribeGlobalSettingsInputSchema.infer

export const DescribeProtectedResourceInputSchema = type({})

export type DescribeProtectedResourceInput = typeof DescribeProtectedResourceInputSchema.infer

export const DescribeRecoveryPointInputSchema = type({})

export type DescribeRecoveryPointInput = typeof DescribeRecoveryPointInputSchema.infer

export const DescribeRegionSettingsInputSchema = type({})

export type DescribeRegionSettingsInput = typeof DescribeRegionSettingsInputSchema.infer

export const DescribeReportJobInputSchema = type({})

export type DescribeReportJobInput = typeof DescribeReportJobInputSchema.infer

export const DescribeReportPlanInputSchema = type({})

export type DescribeReportPlanInput = typeof DescribeReportPlanInputSchema.infer

export const DescribeRestoreJobInputSchema = type({})

export type DescribeRestoreJobInput = typeof DescribeRestoreJobInputSchema.infer

export const DisassociateRecoveryPointFromParentInputSchema = type({})

export type DisassociateRecoveryPointFromParentInput =
  typeof DisassociateRecoveryPointFromParentInputSchema.infer

export const DisassociateRecoveryPointInputSchema = type({})

export type DisassociateRecoveryPointInput = typeof DisassociateRecoveryPointInputSchema.infer

export const ExportBackupPlanTemplateInputSchema = type({})

export type ExportBackupPlanTemplateInput = typeof ExportBackupPlanTemplateInputSchema.infer

export const GetBackupPlanFromJSONInputSchema = type({
  BackupPlanTemplateJson: type(StringSchema).and(
    type('unknown').describe('A customer-supplied backup plan document in JSON format.'),
  ),
})

export type GetBackupPlanFromJSONInput = typeof GetBackupPlanFromJSONInputSchema.infer

export const GetBackupPlanFromTemplateInputSchema = type({})

export type GetBackupPlanFromTemplateInput = typeof GetBackupPlanFromTemplateInputSchema.infer

export const GetBackupPlanInputSchema = type({})

export type GetBackupPlanInput = typeof GetBackupPlanInputSchema.infer

export const GetBackupSelectionInputSchema = type({})

export type GetBackupSelectionInput = typeof GetBackupSelectionInputSchema.infer

export const GetBackupVaultAccessPolicyInputSchema = type({})

export type GetBackupVaultAccessPolicyInput = typeof GetBackupVaultAccessPolicyInputSchema.infer

export const GetBackupVaultNotificationsInputSchema = type({})

export type GetBackupVaultNotificationsInput = typeof GetBackupVaultNotificationsInputSchema.infer

export const GetLegalHoldInputSchema = type({})

export type GetLegalHoldInput = typeof GetLegalHoldInputSchema.infer

export const GetRecoveryPointRestoreMetadataInputSchema = type({})

export type GetRecoveryPointRestoreMetadataInput =
  typeof GetRecoveryPointRestoreMetadataInputSchema.infer

export const GlobalSettingsNameSchema = type('string')

export type GlobalSettingsName = typeof GlobalSettingsNameSchema.infer

export const MaxResultsSchema = type('number.integer >= 1 & number.integer <= 1000')

export type MaxResults = typeof MaxResultsSchema.infer

export const ListBackupJobsInputSchema = type({})

export type ListBackupJobsInput = typeof ListBackupJobsInputSchema.infer

export const ListBackupPlanTemplatesInputSchema = type({})

export type ListBackupPlanTemplatesInput = typeof ListBackupPlanTemplatesInputSchema.infer

export const ListBackupPlanVersionsInputSchema = type({})

export type ListBackupPlanVersionsInput = typeof ListBackupPlanVersionsInputSchema.infer

export const ListBackupPlansInputSchema = type({})

export type ListBackupPlansInput = typeof ListBackupPlansInputSchema.infer

export const ListBackupSelectionsInputSchema = type({})

export type ListBackupSelectionsInput = typeof ListBackupSelectionsInputSchema.infer

export const ListBackupVaultsInputSchema = type({})

export type ListBackupVaultsInput = typeof ListBackupVaultsInputSchema.infer

export const ListCopyJobsInputSchema = type({})

export type ListCopyJobsInput = typeof ListCopyJobsInputSchema.infer

export const MaxFrameworkInputsSchema = type('number.integer >= 1 & number.integer <= 1000')

export type MaxFrameworkInputs = typeof MaxFrameworkInputsSchema.infer

export const ListFrameworksInputSchema = type({})

export type ListFrameworksInput = typeof ListFrameworksInputSchema.infer

export const ListLegalHoldsInputSchema = type({})

export type ListLegalHoldsInput = typeof ListLegalHoldsInputSchema.infer

export const ListProtectedResourcesInputSchema = type({})

export type ListProtectedResourcesInput = typeof ListProtectedResourcesInputSchema.infer

export const ListRecoveryPointsByBackupVaultInputSchema = type({})

export type ListRecoveryPointsByBackupVaultInput =
  typeof ListRecoveryPointsByBackupVaultInputSchema.infer

export const ListRecoveryPointsByLegalHoldInputSchema = type({})

export type ListRecoveryPointsByLegalHoldInput =
  typeof ListRecoveryPointsByLegalHoldInputSchema.infer

export const ListRecoveryPointsByResourceInputSchema = type({})

export type ListRecoveryPointsByResourceInput = typeof ListRecoveryPointsByResourceInputSchema.infer

export const ListReportJobsInputSchema = type({})

export type ListReportJobsInput = typeof ListReportJobsInputSchema.infer

export const ListReportPlansInputSchema = type({})

export type ListReportPlansInput = typeof ListReportPlansInputSchema.infer

export const ListRestoreJobsInputSchema = type({})

export type ListRestoreJobsInput = typeof ListRestoreJobsInputSchema.infer

export const ListTagsInputSchema = type({})

export type ListTagsInput = typeof ListTagsInputSchema.infer

export const MetadataKeySchema = type('string')

export type MetadataKey = typeof MetadataKeySchema.infer

export const PutBackupVaultAccessPolicyInputSchema = type({
  'Policy?': type(IAMPolicySchema).and(
    type('unknown').describe('The backup vault access policy document in JSON format.'),
  ),
})

export type PutBackupVaultAccessPolicyInput = typeof PutBackupVaultAccessPolicyInputSchema.infer

export const PutBackupVaultLockConfigurationInputSchema = type({
  'MinRetentionDays?': type(LongSchema).and(
    type('unknown').describe(
      "<p>The Backup Vault Lock configuration that specifies the minimum retention period that the vault retains its recovery points. This setting can be useful if, for example, your organization's policies require you to retain certain data for at least seven years (2555 days).</p> <p>If this parameter is not specified, Vault Lock will not enforce a minimum retention period.</p> <p>If this parameter is specified, any backup or copy job to the vault must have a lifecycle policy with a retention period equal to or longer than the minimum retention period. If the job's retention period is shorter than that minimum retention period, then the vault fails that backup or copy job, and you should either modify your lifecycle settings or use a different vault. The shortest minimum retention period you can specify is 1 day. Recovery points already saved in the vault prior to Vault Lock are not affected.</p>",
    ),
  ),
  'MaxRetentionDays?': type(LongSchema).and(
    type('unknown').describe(
      "<p>The Backup Vault Lock configuration that specifies the maximum retention period that the vault retains its recovery points. This setting can be useful if, for example, your organization's policies require you to destroy certain data after retaining it for four years (1460 days).</p> <p>If this parameter is not included, Vault Lock does not enforce a maximum retention period on the recovery points in the vault. If this parameter is included without a value, Vault Lock will not enforce a maximum retention period.</p> <p>If this parameter is specified, any backup or copy job to the vault must have a lifecycle policy with a retention period equal to or shorter than the maximum retention period. If the job's retention period is longer than that maximum retention period, then the vault fails the backup or copy job, and you should either modify your lifecycle settings or use a different vault. The longest maximum retention period you can specify is 36500 days (approximately 100 years). Recovery points already saved in the vault prior to Vault Lock are not affected.</p>",
    ),
  ),
  'ChangeableForDays?': type(LongSchema).and(
    type('unknown').describe(
      '<p>The Backup Vault Lock configuration that specifies the number of days before the lock date. For example, setting <code>ChangeableForDays</code> to 30 on Jan. 1, 2022 at 8pm UTC will set the lock date to Jan. 31, 2022 at 8pm UTC.</p> <p>Backup enforces a 72-hour cooling-off period before Vault Lock takes effect and becomes immutable. Therefore, you must set <code>ChangeableForDays</code> to 3 or greater.</p> <p>Before the lock date, you can delete Vault Lock from the vault using <code>DeleteBackupVaultLockConfiguration</code> or change the Vault Lock configuration using <code>PutBackupVaultLockConfiguration</code>. On and after the lock date, the Vault Lock becomes immutable and cannot be changed or deleted.</p> <p>If this parameter is not specified, you can delete Vault Lock from the vault using <code>DeleteBackupVaultLockConfiguration</code> or change the Vault Lock configuration using <code>PutBackupVaultLockConfiguration</code> at any time.</p>',
    ),
  ),
})

export type PutBackupVaultLockConfigurationInput =
  typeof PutBackupVaultLockConfigurationInputSchema.infer

export const PutBackupVaultNotificationsInputSchema = type({
  SNSTopicArn: type(ARNSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) that specifies the topic for a backup vault’s events; for example, <code>arn:aws:sns:us-west-2:111122223333:MyVaultTopic</code>.',
    ),
  ),
  BackupVaultEvents: type(BackupVaultEventsSchema).and(
    type('unknown').describe(
      '<p>An array of events that indicate the status of jobs to back up resources to the backup vault.</p> <p>For common use cases and code samples, see <a href="https://docs.aws.amazon.com/aws-backup/latest/devguide/sns-notifications.html">Using Amazon SNS to track Backup events</a>.</p> <p>The following events are supported:</p> <ul> <li> <p> <code>BACKUP_JOB_STARTED</code> | <code>BACKUP_JOB_COMPLETED</code> </p> </li> <li> <p> <code>COPY_JOB_STARTED</code> | <code>COPY_JOB_SUCCESSFUL</code> | <code>COPY_JOB_FAILED</code> </p> </li> <li> <p> <code>RESTORE_JOB_STARTED</code> | <code>RESTORE_JOB_COMPLETED</code> | <code>RECOVERY_POINT_MODIFIED</code> </p> </li> <li> <p> <code>S3_BACKUP_OBJECT_FAILED</code> | <code>S3_RESTORE_OBJECT_FAILED</code> </p> </li> </ul> <note> <p>The list below shows items that are deprecated events (for reference) and are no longer in use. They are no longer supported and will not return statuses or notifications. Refer to the list above for current supported events.</p> </note>',
    ),
  ),
})

export type PutBackupVaultNotificationsInput = typeof PutBackupVaultNotificationsInputSchema.infer

export const StartBackupJobInputSchema = type({
  BackupVaultName: type(BackupVaultNameSchema).and(
    type('unknown').describe(
      'The name of a logical container where backups are stored. Backup vaults are identified by names that are unique to the account used to create them and the Amazon Web Services Region where they are created. They consist of lowercase letters, numbers, and hyphens.',
    ),
  ),
  ResourceArn: type(ARNSchema).and(
    type('unknown').describe(
      'An Amazon Resource Name (ARN) that uniquely identifies a resource. The format of the ARN depends on the resource type.',
    ),
  ),
  IamRoleArn: type(IAMRoleArnSchema).and(
    type('unknown').describe(
      'Specifies the IAM role ARN used to create the target recovery point; for example, <code>arn:aws:iam::123456789012:role/S3Access</code>.',
    ),
  ),
  'IdempotencyToken?': type(StringSchema).and(
    type('unknown').describe(
      'A customer-chosen string that you can use to distinguish between otherwise identical calls to <code>StartBackupJob</code>. Retrying a successful request with the same idempotency token results in a success message with no action taken.',
    ),
  ),
  'StartWindowMinutes?': type(WindowMinutesSchema).and(
    type('unknown').describe(
      "A value in minutes after a backup is scheduled before a job will be canceled if it doesn't start successfully. This value is optional, and the default is 8 hours. If this value is included, it must be at least 60 minutes to avoid errors.",
    ),
  ),
  'CompleteWindowMinutes?': type(WindowMinutesSchema).and(
    type('unknown').describe(
      'A value in minutes during which a successfully started backup must complete, or else Backup will cancel the job. This value is optional. This value begins counting down from when the backup was scheduled. It does not add additional time for <code>StartWindowMinutes</code>, or if the backup started later than scheduled.',
    ),
  ),
  'Lifecycle?': type(LifecycleSchema).and(
    type('unknown').describe(
      '<p>The lifecycle defines when a protected resource is transitioned to cold storage and when it expires. Backup will transition and expire backups automatically according to the lifecycle that you define. </p> <p>Backups transitioned to cold storage must be stored in cold storage for a minimum of 90 days. Therefore, the “retention” setting must be 90 days greater than the “transition to cold after days” setting. The “transition to cold after days” setting cannot be changed after a backup has been transitioned to cold. </p> <p>Resource types that are able to be transitioned to cold storage are listed in the "Lifecycle to cold storage" section of the <a href="https://docs.aws.amazon.com/aws-backup/latest/devguide/whatisbackup.html#features-by-resource"> Feature availability by resource</a> table. Backup ignores this expression for other resource types.</p>',
    ),
  ),
  'RecoveryPointTags?': type(TagsSchema).and(
    type('unknown').describe(
      'To help organize your resources, you can assign your own metadata to the resources that you create. Each tag is a key-value pair.',
    ),
  ),
  'BackupOptions?': type(BackupOptionsSchema).and(
    type('unknown').describe(
      '<p>Specifies the backup option for a selected resource. This option is only available for Windows Volume Shadow Copy Service (VSS) backup jobs.</p> <p>Valid values: Set to <code>"WindowsVSS":"enabled"</code> to enable the <code>WindowsVSS</code> backup option and create a Windows VSS backup. Set to <code>"WindowsVSS""disabled"</code> to create a regular backup. The <code>WindowsVSS</code> option is not enabled by default.</p>',
    ),
  ),
})

export type StartBackupJobInput = typeof StartBackupJobInputSchema.infer

export const StartCopyJobInputSchema = type({
  RecoveryPointArn: type(ARNSchema).and(
    type('unknown').describe(
      'An ARN that uniquely identifies a recovery point to use for the copy job; for example, arn:aws:backup:us-east-1:123456789012:recovery-point:1EB3B5E7-9EB0-435A-A80B-108B488B0D45. ',
    ),
  ),
  SourceBackupVaultName: type(BackupVaultNameSchema).and(
    type('unknown').describe(
      'The name of a logical source container where backups are stored. Backup vaults are identified by names that are unique to the account used to create them and the Amazon Web Services Region where they are created. They consist of lowercase letters, numbers, and hyphens.',
    ),
  ),
  DestinationBackupVaultArn: type(ARNSchema).and(
    type('unknown').describe(
      'An Amazon Resource Name (ARN) that uniquely identifies a destination backup vault to copy to; for example, <code>arn:aws:backup:us-east-1:123456789012:vault:aBackupVault</code>.',
    ),
  ),
  IamRoleArn: type(IAMRoleArnSchema).and(
    type('unknown').describe(
      'Specifies the IAM role ARN used to copy the target recovery point; for example, <code>arn:aws:iam::123456789012:role/S3Access</code>.',
    ),
  ),
  'IdempotencyToken?': type(StringSchema).and(
    type('unknown').describe(
      'A customer-chosen string that you can use to distinguish between otherwise identical calls to <code>StartCopyJob</code>. Retrying a successful request with the same idempotency token results in a success message with no action taken.',
    ),
  ),
  'Lifecycle?': LifecycleSchema,
})

export type StartCopyJobInput = typeof StartCopyJobInputSchema.infer

export const StartReportJobInputSchema = type({
  'IdempotencyToken?': type(StringSchema).and(
    type('unknown').describe(
      'A customer-chosen string that you can use to distinguish between otherwise identical calls to <code>StartReportJobInput</code>. Retrying a successful request with the same idempotency token results in a success message with no action taken.',
    ),
  ),
})

export type StartReportJobInput = typeof StartReportJobInputSchema.infer

export const StartRestoreJobInputSchema = type({
  RecoveryPointArn: type(ARNSchema).and(
    type('unknown').describe(
      'An ARN that uniquely identifies a recovery point; for example, <code>arn:aws:backup:us-east-1:123456789012:recovery-point:1EB3B5E7-9EB0-435A-A80B-108B488B0D45</code>.',
    ),
  ),
  Metadata: type(MetadataSchema).and(
    type('unknown').describe(
      '<p>A set of metadata key-value pairs. Contains information, such as a resource name, required to restore a recovery point.</p> <p> You can get configuration metadata about a resource at the time it was backed up by calling <code>GetRecoveryPointRestoreMetadata</code>. However, values in addition to those provided by <code>GetRecoveryPointRestoreMetadata</code> might be required to restore a resource. For example, you might need to provide a new resource name if the original already exists.</p> <p>You need to specify specific metadata to restore an Amazon Elastic File System (Amazon EFS) instance:</p> <ul> <li> <p> <code>file-system-id</code>: The ID of the Amazon EFS file system that is backed up by Backup. Returned in <code>GetRecoveryPointRestoreMetadata</code>.</p> </li> <li> <p> <code>Encrypted</code>: A Boolean value that, if true, specifies that the file system is encrypted. If <code>KmsKeyId</code> is specified, <code>Encrypted</code> must be set to <code>true</code>.</p> </li> <li> <p> <code>KmsKeyId</code>: Specifies the Amazon Web Services KMS key that is used to encrypt the restored file system. You can specify a key from another Amazon Web Services account provided that key it is properly shared with your account via Amazon Web Services KMS.</p> </li> <li> <p> <code>PerformanceMode</code>: Specifies the throughput mode of the file system.</p> </li> <li> <p> <code>CreationToken</code>: A user-supplied value that ensures the uniqueness (idempotency) of the request.</p> </li> <li> <p> <code>newFileSystem</code>: A Boolean value that, if true, specifies that the recovery point is restored to a new Amazon EFS file system.</p> </li> <li> <p> <code>ItemsToRestore</code>: An array of one to five strings where each string is a file path. Use <code>ItemsToRestore</code> to restore specific files or directories rather than the entire file system. This parameter is optional. For example, <code>"itemsToRestore":"[\\"/my.test\\"]"</code>.</p> </li> </ul>',
    ),
  ),
  'IamRoleArn?': type(IAMRoleArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the IAM role that Backup uses to create the target resource; for example: <code>arn:aws:iam::123456789012:role/S3Access</code>.',
    ),
  ),
  'IdempotencyToken?': type(StringSchema).and(
    type('unknown').describe(
      'A customer-chosen string that you can use to distinguish between otherwise identical calls to <code>StartRestoreJob</code>. Retrying a successful request with the same idempotency token results in a success message with no action taken.',
    ),
  ),
  'ResourceType?': type(ResourceTypeSchema).and(
    type('unknown').describe(
      '<p>Starts a job to restore a recovery point for one of the following resources:</p> <ul> <li> <p> <code>Aurora</code> for Amazon Aurora</p> </li> <li> <p> <code>DocumentDB</code> for Amazon DocumentDB (with MongoDB compatibility)</p> </li> <li> <p> <code>DynamoDB</code> for Amazon DynamoDB</p> </li> <li> <p> <code>EBS</code> for Amazon Elastic Block Store</p> </li> <li> <p> <code>EC2</code> for Amazon Elastic Compute Cloud</p> </li> <li> <p> <code>EFS</code> for Amazon Elastic File System</p> </li> <li> <p> <code>FSx</code> for Amazon FSx</p> </li> <li> <p> <code>Neptune</code> for Amazon Neptune</p> </li> <li> <p> <code>RDS</code> for Amazon Relational Database Service</p> </li> <li> <p> <code>Storage Gateway</code> for Storage Gateway</p> </li> <li> <p> <code>S3</code> for Amazon S3</p> </li> <li> <p> <code>VirtualMachine</code> for virtual machines</p> </li> </ul>',
    ),
  ),
})

export type StartRestoreJobInput = typeof StartRestoreJobInputSchema.infer

export const StopBackupJobInputSchema = type({})

export type StopBackupJobInput = typeof StopBackupJobInputSchema.infer

export const TagKeySchema = type('string')

export type TagKey = typeof TagKeySchema.infer

export const TagKeyListSchema = type(StringSchema).array()

export type TagKeyList = typeof TagKeyListSchema.infer

export const TagResourceInputSchema = type({
  Tags: type(TagsSchema).and(
    type('unknown').describe(
      'Key-value pairs that are used to help organize your resources. You can assign your own metadata to the resources you create. For clarity, this is the structure to assign tags: <code>[{"Key":"string","Value":"string"}]</code>.',
    ),
  ),
})

export type TagResourceInput = typeof TagResourceInputSchema.infer

export const UntagResourceInputSchema = type({
  TagKeyList: type(TagKeyListSchema).and(
    type('unknown').describe(
      'A list of keys to identify which key-value tags to remove from a resource.',
    ),
  ),
})

export type UntagResourceInput = typeof UntagResourceInputSchema.infer

export const UpdateBackupPlanInputSchema = type({
  BackupPlan: type(BackupPlanInputSchema).and(
    type('unknown').describe(
      'Specifies the body of a backup plan. Includes a <code>BackupPlanName</code> and one or more sets of <code>Rules</code>.',
    ),
  ),
})

export type UpdateBackupPlanInput = typeof UpdateBackupPlanInputSchema.infer

export const UpdateFrameworkInputSchema = type({
  'FrameworkDescription?': type(FrameworkDescriptionSchema).and(
    type('unknown').describe(
      'An optional description of the framework with a maximum 1,024 characters.',
    ),
  ),
  'FrameworkControls?': type(FrameworkControlsSchema).and(
    type('unknown').describe(
      'A list of the controls that make up the framework. Each control in the list has a name, input parameters, and scope.',
    ),
  ),
  'IdempotencyToken?': type(StringSchema).and(
    type('unknown').describe(
      'A customer-chosen string that you can use to distinguish between otherwise identical calls to <code>UpdateFrameworkInput</code>. Retrying a successful request with the same idempotency token results in a success message with no action taken.',
    ),
  ),
})

export type UpdateFrameworkInput = typeof UpdateFrameworkInputSchema.infer

export const UpdateGlobalSettingsInputSchema = type({
  'GlobalSettings?': type(GlobalSettingsSchema).and(
    type('unknown').describe(
      'A value for <code>isCrossAccountBackupEnabled</code> and a Region. Example: <code>update-global-settings --global-settings isCrossAccountBackupEnabled=false --region us-west-2</code>.',
    ),
  ),
})

export type UpdateGlobalSettingsInput = typeof UpdateGlobalSettingsInputSchema.infer

export const UpdateRecoveryPointLifecycleInputSchema = type({
  'Lifecycle?': type(LifecycleSchema).and(
    type('unknown').describe(
      '<p>The lifecycle defines when a protected resource is transitioned to cold storage and when it expires. Backup transitions and expires backups automatically according to the lifecycle that you define. </p> <p>Backups transitioned to cold storage must be stored in cold storage for a minimum of 90 days. Therefore, the “retention” setting must be 90 days greater than the “transition to cold after days” setting. The “transition to cold after days” setting cannot be changed after a backup has been transitioned to cold. </p>',
    ),
  ),
})

export type UpdateRecoveryPointLifecycleInput = typeof UpdateRecoveryPointLifecycleInputSchema.infer

export const UpdateRegionSettingsInputSchema = type({
  'ResourceTypeOptInPreference?': type(ResourceTypeOptInPreferenceSchema).and(
    type('unknown').describe(
      'Updates the list of services along with the opt-in preferences for the Region.',
    ),
  ),
  'ResourceTypeManagementPreference?': type(ResourceTypeManagementPreferenceSchema).and(
    type('unknown').describe(
      'Enables or disables full Backup management of backups for a resource type. To enable full Backup management for DynamoDB along with <a href="https://docs.aws.amazon.com/aws-backup/latest/devguide/advanced-ddb-backup.html"> Backup\'s advanced DynamoDB backup features</a>, follow the procedure to <a href="https://docs.aws.amazon.com/aws-backup/latest/devguide/advanced-ddb-backup.html#advanced-ddb-backup-enable-cli"> enable advanced DynamoDB backup programmatically</a>.',
    ),
  ),
})

export type UpdateRegionSettingsInput = typeof UpdateRegionSettingsInputSchema.infer

export const UpdateReportPlanInputSchema = type({
  'ReportPlanDescription?': type(ReportPlanDescriptionSchema).and(
    type('unknown').describe(
      'An optional description of the report plan with a maximum 1,024 characters.',
    ),
  ),
  'ReportDeliveryChannel?': type(ReportDeliveryChannelSchema).and(
    type('unknown').describe(
      'A structure that contains information about where to deliver your reports, specifically your Amazon S3 bucket name, S3 key prefix, and the formats of your reports.',
    ),
  ),
  'ReportSetting?': type(ReportSettingSchema).and(
    type('unknown').describe(
      '<p>Identifies the report template for the report. Reports are built using a report template. The report templates are:</p> <p> <code>RESOURCE_COMPLIANCE_REPORT | CONTROL_COMPLIANCE_REPORT | BACKUP_JOB_REPORT | COPY_JOB_REPORT | RESTORE_JOB_REPORT</code> </p> <p>If the report template is <code>RESOURCE_COMPLIANCE_REPORT</code> or <code>CONTROL_COMPLIANCE_REPORT</code>, this API resource also describes the report coverage by Amazon Web Services Regions and frameworks.</p>',
    ),
  ),
  'IdempotencyToken?': type(StringSchema).and(
    type('unknown').describe(
      'A customer-chosen string that you can use to distinguish between otherwise identical calls to <code>UpdateReportPlanInput</code>. Retrying a successful request with the same idempotency token results in a success message with no action taken.',
    ),
  ),
})

export type UpdateReportPlanInput = typeof UpdateReportPlanInputSchema.infer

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

export const deleteLegalHoldsLegalHoldIdCancelDescriptionHandler = defineHandler({
  param: { '~standard': type({ legalHoldId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      cancelDescription: 'string',
      'retainRecordInDays?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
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
  response: { '~standard': CancelLegalHoldOutputSchema['~standard'] },
})

export const getLegalHoldsIndexHandler = defineHandler({
  query: {
    '~standard': type({
      'nextToken?': 'string',
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 1000'),
      'MaxResults?': 'string',
      'NextToken?': 'string',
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
  response: { '~standard': ListLegalHoldsOutputSchema['~standard'] },
})

export const postLegalHoldsIndexHandler = defineHandler({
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
      Title: type('string').describe('This is the string title of the legal hold.'),
      Description: type('string').describe('This is the string description of the legal hold.'),
      'IdempotencyToken?': type('string').describe(
        'This is a user-chosen string used to distinguish between otherwise identical calls. Retrying a successful request with the same idempotency token results in a success message with no action taken.',
      ),
      'RecoveryPointSelection?': type({
        'VaultNames?': type(VaultNamesSchema).and(
          type('unknown').describe(
            'These are the names of the vaults in which the selected recovery points are contained.',
          ),
        ),
        'ResourceIdentifiers?': type(ResourceIdentifiersSchema).and(
          type('unknown').describe(
            'These are the resources included in the resource selection (including type of resources and vaults).',
          ),
        ),
        'DateRange?': DateRangeSchema,
      }).describe(
        'This specifies criteria to assign a set of resources, such as resource types or backup vaults.',
      ),
      'Tags?': type({ '[string]': TagValueSchema }).describe(
        'Optional tags to include. A tag is a key-value pair you can use to manage, filter, and search for your resources. Allowed characters include UTF-8 letters, numbers, spaces, and the following characters: + - = . _ : /. ',
      ),
    })['~standard'],
  },
  response: { '~standard': CreateLegalHoldOutputSchema['~standard'] },
})

export const getLegalHoldsLegalHoldIdIndexHandler = defineHandler({
  param: { '~standard': type({ legalHoldId: 'string' })['~standard'] },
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
  response: { '~standard': GetLegalHoldOutputSchema['~standard'] },
})

export const getLegalHoldsLegalHoldIdRecoveryPointsHandler = defineHandler({
  param: { '~standard': type({ legalHoldId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'nextToken?': 'string',
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 1000'),
      'MaxResults?': 'string',
      'NextToken?': 'string',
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
  response: { '~standard': ListRecoveryPointsByLegalHoldOutputSchema['~standard'] },
})

export const getBackupPlansIndexHandler = defineHandler({
  query: {
    '~standard': type({
      'nextToken?': 'string',
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 1000'),
      'includeDeleted?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'MaxResults?': 'string',
      'NextToken?': 'string',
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
  response: { '~standard': ListBackupPlansOutputSchema['~standard'] },
})

export const putBackupPlansIndexHandler = defineHandler({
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
      BackupPlan: type({
        'BackupPlanName?': type(BackupPlanNameSchema).and(
          type('unknown').describe(
            "The display name of a backup plan. Must contain 1 to 50 alphanumeric or '-_.' characters.",
          ),
        ),
        'Rules?': type(BackupRulesInputSchema).and(
          type('unknown').describe(
            'An array of <code>BackupRule</code> objects, each of which specifies a scheduled task that is used to back up a selection of resources.',
          ),
        ),
        'AdvancedBackupSettings?': type(AdvancedBackupSettingsSchema).and(
          type('unknown').describe(
            'Specifies a list of <code>BackupOptions</code> for each resource type. These settings are only available for Windows Volume Shadow Copy Service (VSS) backup jobs.',
          ),
        ),
      }).describe(
        'Contains an optional backup plan display name and an array of <code>BackupRule</code> objects, each of which specifies a backup rule. Each rule in a backup plan is a separate scheduled task. ',
      ),
      'BackupPlanTags?': type({ '[string]': TagValueSchema }).describe(
        'To help organize your resources, you can assign your own metadata to the resources that you create. Each tag is a key-value pair. The specified tags are assigned to all backups created with this plan.',
      ),
      'CreatorRequestId?': type('string').describe(
        "<p>Identifies the request and allows failed requests to be retried without the risk of running the operation twice. If the request includes a <code>CreatorRequestId</code> that matches an existing backup plan, that plan is returned. This parameter is optional.</p> <p>If used, this parameter must contain 1 to 50 alphanumeric or '-_.' characters.</p>",
      ),
    })['~standard'],
  },
  response: { '~standard': CreateBackupPlanOutputSchema['~standard'] },
})

export const getBackupPlansBackupPlanIdSelectionsIndexHandler = defineHandler({
  param: { '~standard': type({ backupPlanId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'nextToken?': 'string',
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 1000'),
      'MaxResults?': 'string',
      'NextToken?': 'string',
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
  response: { '~standard': ListBackupSelectionsOutputSchema['~standard'] },
})

export const putBackupPlansBackupPlanIdSelectionsIndexHandler = defineHandler({
  param: { '~standard': type({ backupPlanId: 'string' })['~standard'] },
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
      BackupSelection: type({
        'SelectionName?': type(BackupSelectionNameSchema).and(
          type('unknown').describe(
            "The display name of a resource selection document. Must contain 1 to 50 alphanumeric or '-_.' characters.",
          ),
        ),
        'IamRoleArn?': type(IAMRoleArnSchema).and(
          type('unknown').describe(
            'The ARN of the IAM role that Backup uses to authenticate when backing up the target resource; for example, <code>arn:aws:iam::123456789012:role/S3Access</code>.',
          ),
        ),
        'Resources?': type(ResourceArnsSchema).and(
          type('unknown').describe(
            '<p>A list of Amazon Resource Names (ARNs) to assign to a backup plan. The maximum number of ARNs is 500 without wildcards, or 30 ARNs with wildcards.</p> <p>If you need to assign many resources to a backup plan, consider a different resource selection strategy, such as assigning all resources of a resource type or refining your resource selection using tags.</p>',
          ),
        ),
        'ListOfTags?': type(ListOfTagsSchema).and(
          type('unknown').describe(
            '<p>A list of conditions that you define to assign resources to your backup plans using tags. For example, <code>"StringEquals": { "ConditionKey": "aws:ResourceTag/CreatedByCryo", "ConditionValue": "true" },</code>. Condition operators are case sensitive.</p> <p> <code>ListOfTags</code> differs from <code>Conditions</code> as follows:</p> <ul> <li> <p>When you specify more than one condition, you assign all resources that match AT LEAST ONE condition (using OR logic).</p> </li> <li> <p> <code>ListOfTags</code> only supports <code>StringEquals</code>. <code>Conditions</code> supports <code>StringEquals</code>, <code>StringLike</code>, <code>StringNotEquals</code>, and <code>StringNotLike</code>. </p> </li> </ul>',
          ),
        ),
        'NotResources?': type(ResourceArnsSchema).and(
          type('unknown').describe(
            '<p>A list of Amazon Resource Names (ARNs) to exclude from a backup plan. The maximum number of ARNs is 500 without wildcards, or 30 ARNs with wildcards.</p> <p>If you need to exclude many resources from a backup plan, consider a different resource selection strategy, such as assigning only one or a few resource types or refining your resource selection using tags.</p>',
          ),
        ),
        'Conditions?': type(ConditionsSchema).and(
          type('unknown').describe(
            '<p>A list of conditions that you define to assign resources to your backup plans using tags. For example, <code>"StringEquals": { "ConditionKey": "aws:ResourceTag/CreatedByCryo", "ConditionValue": "true" },</code>. Condition operators are case sensitive.</p> <p> <code>Conditions</code> differs from <code>ListOfTags</code> as follows:</p> <ul> <li> <p>When you specify more than one condition, you only assign the resources that match ALL conditions (using AND logic).</p> </li> <li> <p> <code>Conditions</code> supports <code>StringEquals</code>, <code>StringLike</code>, <code>StringNotEquals</code>, and <code>StringNotLike</code>. <code>ListOfTags</code> only supports <code>StringEquals</code>.</p> </li> </ul>',
          ),
        ),
      }).describe(
        '<p>Used to specify a set of resources to a backup plan.</p> <p>Specifying your desired <code>Conditions</code>, <code>ListOfTags</code>, <code>NotResources</code>, and/or <code>Resources</code> is recommended. If none of these are specified, Backup will attempt to select all supported and opted-in storage resources, which could have unintended cost implications.</p>',
      ),
      'CreatorRequestId?': type('string').describe(
        "<p>A unique string that identifies the request and allows failed requests to be retried without the risk of running the operation twice. This parameter is optional.</p> <p>If used, this parameter must contain 1 to 50 alphanumeric or '-_.' characters.</p>",
      ),
    })['~standard'],
  },
  response: { '~standard': CreateBackupSelectionOutputSchema['~standard'] },
})

export const postBackupPlansBackupPlanIdHandler = defineHandler({
  param: { '~standard': type({ backupPlanId: 'string' })['~standard'] },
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
      BackupPlan: type({
        'BackupPlanName?': type(BackupPlanNameSchema).and(
          type('unknown').describe(
            "The display name of a backup plan. Must contain 1 to 50 alphanumeric or '-_.' characters.",
          ),
        ),
        'Rules?': type(BackupRulesInputSchema).and(
          type('unknown').describe(
            'An array of <code>BackupRule</code> objects, each of which specifies a scheduled task that is used to back up a selection of resources.',
          ),
        ),
        'AdvancedBackupSettings?': type(AdvancedBackupSettingsSchema).and(
          type('unknown').describe(
            'Specifies a list of <code>BackupOptions</code> for each resource type. These settings are only available for Windows Volume Shadow Copy Service (VSS) backup jobs.',
          ),
        ),
      }).describe(
        'Contains an optional backup plan display name and an array of <code>BackupRule</code> objects, each of which specifies a backup rule. Each rule in a backup plan is a separate scheduled task. ',
      ),
    })['~standard'],
  },
  response: { '~standard': UpdateBackupPlanOutputSchema['~standard'] },
})

export const deleteBackupPlansBackupPlanIdHandler = defineHandler({
  param: { '~standard': type({ backupPlanId: 'string' })['~standard'] },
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
  response: { '~standard': DeleteBackupPlanOutputSchema['~standard'] },
})

export const getBackupPlansBackupPlanIdSelectionsSelectionIdHandler = defineHandler({
  param: { '~standard': type({ backupPlanId: 'string', selectionId: 'string' })['~standard'] },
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
  response: { '~standard': GetBackupSelectionOutputSchema['~standard'] },
})

export const deleteBackupPlansBackupPlanIdSelectionsSelectionIdHandler = defineHandler({
  param: { '~standard': type({ backupPlanId: 'string', selectionId: 'string' })['~standard'] },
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
})

export const getBackupPlansBackupPlanIdToTemplateIndexHandler = defineHandler({
  param: { '~standard': type({ backupPlanId: 'string' })['~standard'] },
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
  response: { '~standard': ExportBackupPlanTemplateOutputSchema['~standard'] },
})

export const getBackupPlansBackupPlanIdIndexHandler = defineHandler({
  param: { '~standard': type({ backupPlanId: 'string' })['~standard'] },
  query: { '~standard': type({ 'versionId?': 'string' })['~standard'] },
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
  response: { '~standard': GetBackupPlanOutputSchema['~standard'] },
})

export const postBackupTemplateJsonToPlanHandler = defineHandler({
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
      BackupPlanTemplateJson: type('string').describe(
        'A customer-supplied backup plan document in JSON format.',
      ),
    })['~standard'],
  },
  response: { '~standard': GetBackupPlanFromJSONOutputSchema['~standard'] },
})

export const getBackupTemplatePlansTemplateIdToPlanHandler = defineHandler({
  param: { '~standard': type({ templateId: 'string' })['~standard'] },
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
  response: { '~standard': GetBackupPlanFromTemplateOutputSchema['~standard'] },
})

export const getBackupTemplatePlansHandler = defineHandler({
  query: {
    '~standard': type({
      'nextToken?': 'string',
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 1000'),
      'MaxResults?': 'string',
      'NextToken?': 'string',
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
  response: { '~standard': ListBackupPlanTemplatesOutputSchema['~standard'] },
})

export const getBackupPlansBackupPlanIdVersionsIndexHandler = defineHandler({
  param: { '~standard': type({ backupPlanId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'nextToken?': 'string',
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 1000'),
      'MaxResults?': 'string',
      'NextToken?': 'string',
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
  response: { '~standard': ListBackupPlanVersionsOutputSchema['~standard'] },
})

export const getBackupVaultsBackupVaultNameHandler = defineHandler({
  param: { '~standard': type({ backupVaultName: 'string' })['~standard'] },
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
  response: { '~standard': DescribeBackupVaultOutputSchema['~standard'] },
})

export const putBackupVaultsBackupVaultNameHandler = defineHandler({
  param: {
    '~standard': type({ backupVaultName: type('string').and(/^[a-zA-Z0-9\-\_]{2,50}$/) })[
      '~standard'
    ],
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
      'BackupVaultTags?': type({ '[string]': TagValueSchema }).describe(
        'Metadata that you can assign to help organize the resources that you create. Each tag is a key-value pair.',
      ),
      'EncryptionKeyArn?': type('string').describe(
        'The server-side encryption key that is used to protect your backups; for example, <code>arn:aws:kms:us-west-2:111122223333:key/1234abcd-12ab-34cd-56ef-1234567890ab</code>.',
      ),
      'CreatorRequestId?': type('string').describe(
        "<p>A unique string that identifies the request and allows failed requests to be retried without the risk of running the operation twice. This parameter is optional.</p> <p>If used, this parameter must contain 1 to 50 alphanumeric or '-_.' characters.</p>",
      ),
    })['~standard'],
  },
  response: { '~standard': CreateBackupVaultOutputSchema['~standard'] },
})

export const deleteBackupVaultsBackupVaultNameHandler = defineHandler({
  param: { '~standard': type({ backupVaultName: 'string' })['~standard'] },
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
})

export const getBackupVaultsBackupVaultNameAccessPolicyHandler = defineHandler({
  param: {
    '~standard': type({ backupVaultName: type('string').and(/^[a-zA-Z0-9\-\_]{2,50}$/) })[
      '~standard'
    ],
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
  response: { '~standard': GetBackupVaultAccessPolicyOutputSchema['~standard'] },
})

export const putBackupVaultsBackupVaultNameAccessPolicyHandler = defineHandler({
  param: {
    '~standard': type({ backupVaultName: type('string').and(/^[a-zA-Z0-9\-\_]{2,50}$/) })[
      '~standard'
    ],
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
      'Policy?': type('string').describe('The backup vault access policy document in JSON format.'),
    })['~standard'],
  },
})

export const deleteBackupVaultsBackupVaultNameAccessPolicyHandler = defineHandler({
  param: {
    '~standard': type({ backupVaultName: type('string').and(/^[a-zA-Z0-9\-\_]{2,50}$/) })[
      '~standard'
    ],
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
})

export const putBackupVaultsBackupVaultNameVaultLockHandler = defineHandler({
  param: {
    '~standard': type({ backupVaultName: type('string').and(/^[a-zA-Z0-9\-\_]{2,50}$/) })[
      '~standard'
    ],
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
      'MinRetentionDays?': type('number.integer').describe(
        "<p>The Backup Vault Lock configuration that specifies the minimum retention period that the vault retains its recovery points. This setting can be useful if, for example, your organization's policies require you to retain certain data for at least seven years (2555 days).</p> <p>If this parameter is not specified, Vault Lock will not enforce a minimum retention period.</p> <p>If this parameter is specified, any backup or copy job to the vault must have a lifecycle policy with a retention period equal to or longer than the minimum retention period. If the job's retention period is shorter than that minimum retention period, then the vault fails that backup or copy job, and you should either modify your lifecycle settings or use a different vault. The shortest minimum retention period you can specify is 1 day. Recovery points already saved in the vault prior to Vault Lock are not affected.</p>",
      ),
      'MaxRetentionDays?': type('number.integer').describe(
        "<p>The Backup Vault Lock configuration that specifies the maximum retention period that the vault retains its recovery points. This setting can be useful if, for example, your organization's policies require you to destroy certain data after retaining it for four years (1460 days).</p> <p>If this parameter is not included, Vault Lock does not enforce a maximum retention period on the recovery points in the vault. If this parameter is included without a value, Vault Lock will not enforce a maximum retention period.</p> <p>If this parameter is specified, any backup or copy job to the vault must have a lifecycle policy with a retention period equal to or shorter than the maximum retention period. If the job's retention period is longer than that maximum retention period, then the vault fails the backup or copy job, and you should either modify your lifecycle settings or use a different vault. The longest maximum retention period you can specify is 36500 days (approximately 100 years). Recovery points already saved in the vault prior to Vault Lock are not affected.</p>",
      ),
      'ChangeableForDays?': type('number.integer').describe(
        '<p>The Backup Vault Lock configuration that specifies the number of days before the lock date. For example, setting <code>ChangeableForDays</code> to 30 on Jan. 1, 2022 at 8pm UTC will set the lock date to Jan. 31, 2022 at 8pm UTC.</p> <p>Backup enforces a 72-hour cooling-off period before Vault Lock takes effect and becomes immutable. Therefore, you must set <code>ChangeableForDays</code> to 3 or greater.</p> <p>Before the lock date, you can delete Vault Lock from the vault using <code>DeleteBackupVaultLockConfiguration</code> or change the Vault Lock configuration using <code>PutBackupVaultLockConfiguration</code>. On and after the lock date, the Vault Lock becomes immutable and cannot be changed or deleted.</p> <p>If this parameter is not specified, you can delete Vault Lock from the vault using <code>DeleteBackupVaultLockConfiguration</code> or change the Vault Lock configuration using <code>PutBackupVaultLockConfiguration</code> at any time.</p>',
      ),
    })['~standard'],
  },
})

export const deleteBackupVaultsBackupVaultNameVaultLockHandler = defineHandler({
  param: {
    '~standard': type({ backupVaultName: type('string').and(/^[a-zA-Z0-9\-\_]{2,50}$/) })[
      '~standard'
    ],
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
})

export const getBackupVaultsBackupVaultNameNotificationConfigurationHandler = defineHandler({
  param: {
    '~standard': type({ backupVaultName: type('string').and(/^[a-zA-Z0-9\-\_]{2,50}$/) })[
      '~standard'
    ],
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
  response: { '~standard': GetBackupVaultNotificationsOutputSchema['~standard'] },
})

export const putBackupVaultsBackupVaultNameNotificationConfigurationHandler = defineHandler({
  param: {
    '~standard': type({ backupVaultName: type('string').and(/^[a-zA-Z0-9\-\_]{2,50}$/) })[
      '~standard'
    ],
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
      SNSTopicArn: type('string').describe(
        'The Amazon Resource Name (ARN) that specifies the topic for a backup vault’s events; for example, <code>arn:aws:sns:us-west-2:111122223333:MyVaultTopic</code>.',
      ),
      BackupVaultEvents: type(BackupVaultEventSchema)
        .array()
        .describe(
          '<p>An array of events that indicate the status of jobs to back up resources to the backup vault.</p> <p>For common use cases and code samples, see <a href="https://docs.aws.amazon.com/aws-backup/latest/devguide/sns-notifications.html">Using Amazon SNS to track Backup events</a>.</p> <p>The following events are supported:</p> <ul> <li> <p> <code>BACKUP_JOB_STARTED</code> | <code>BACKUP_JOB_COMPLETED</code> </p> </li> <li> <p> <code>COPY_JOB_STARTED</code> | <code>COPY_JOB_SUCCESSFUL</code> | <code>COPY_JOB_FAILED</code> </p> </li> <li> <p> <code>RESTORE_JOB_STARTED</code> | <code>RESTORE_JOB_COMPLETED</code> | <code>RECOVERY_POINT_MODIFIED</code> </p> </li> <li> <p> <code>S3_BACKUP_OBJECT_FAILED</code> | <code>S3_RESTORE_OBJECT_FAILED</code> </p> </li> </ul> <note> <p>The list below shows items that are deprecated events (for reference) and are no longer in use. They are no longer supported and will not return statuses or notifications. Refer to the list above for current supported events.</p> </note>',
        ),
    })['~standard'],
  },
})

export const deleteBackupVaultsBackupVaultNameNotificationConfigurationHandler = defineHandler({
  param: {
    '~standard': type({ backupVaultName: type('string').and(/^[a-zA-Z0-9\-\_]{2,50}$/) })[
      '~standard'
    ],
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
})

export const getBackupVaultsBackupVaultNameRecoveryPointsRecoveryPointArnHandler = defineHandler({
  param: {
    '~standard': type({
      backupVaultName: type('string').and(/^[a-zA-Z0-9\-\_]{2,50}$/),
      recoveryPointArn: 'string',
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
  response: { '~standard': DescribeRecoveryPointOutputSchema['~standard'] },
})

export const postBackupVaultsBackupVaultNameRecoveryPointsRecoveryPointArnHandler = defineHandler({
  param: {
    '~standard': type({
      backupVaultName: type('string').and(/^[a-zA-Z0-9\-\_]{2,50}$/),
      recoveryPointArn: 'string',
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
      'Lifecycle?': type({
        'MoveToColdStorageAfterDays?': type(LongSchema).and(
          type('unknown').describe(
            'Specifies the number of days after creation that a recovery point is moved to cold storage.',
          ),
        ),
        'DeleteAfterDays?': type(LongSchema).and(
          type('unknown').describe(
            'Specifies the number of days after creation that a recovery point is deleted. Must be greater than 90 days plus <code>MoveToColdStorageAfterDays</code>.',
          ),
        ),
      }).describe(
        '<p>Contains an array of <code>Transition</code> objects specifying how long in days before a recovery point transitions to cold storage or is deleted.</p> <p>Backups transitioned to cold storage must be stored in cold storage for a minimum of 90 days. Therefore, on the console, the “retention” setting must be 90 days greater than the “transition to cold after days” setting. The “transition to cold after days” setting cannot be changed after a backup has been transitioned to cold.</p> <p>Resource types that are able to be transitioned to cold storage are listed in the "Lifecycle to cold storage" section of the <a href="https://docs.aws.amazon.com/aws-backup/latest/devguide/whatisbackup.html#features-by-resource"> Feature availability by resource</a> table. Backup ignores this expression for other resource types.</p>',
      ),
    })['~standard'],
  },
  response: { '~standard': UpdateRecoveryPointLifecycleOutputSchema['~standard'] },
})

export const deleteBackupVaultsBackupVaultNameRecoveryPointsRecoveryPointArnHandler = defineHandler(
  {
    param: {
      '~standard': type({
        backupVaultName: type('string').and(/^[a-zA-Z0-9\-\_]{2,50}$/),
        recoveryPointArn: 'string',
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
  },
)

export const postBackupVaultsBackupVaultNameRecoveryPointsRecoveryPointArnDisassociateHandler =
  defineHandler({
    param: {
      '~standard': type({
        backupVaultName: type('string').and(/^[a-zA-Z0-9\-\_]{2,50}$/),
        recoveryPointArn: 'string',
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
  })

export const deleteBackupVaultsBackupVaultNameRecoveryPointsRecoveryPointArnParentAssociationHandler =
  defineHandler({
    param: {
      '~standard': type({
        backupVaultName: type('string').and(/^[a-zA-Z0-9\-\_]{2,50}$/),
        recoveryPointArn: 'string',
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
  })

export const getBackupVaultsBackupVaultNameRecoveryPointsRecoveryPointArnRestoreMetadataHandler =
  defineHandler({
    param: {
      '~standard': type({
        backupVaultName: type('string').and(/^[a-zA-Z0-9\-\_]{2,50}$/),
        recoveryPointArn: 'string',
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
    response: { '~standard': GetRecoveryPointRestoreMetadataOutputSchema['~standard'] },
  })

export const getBackupVaultsIndexHandler = defineHandler({
  query: {
    '~standard': type({
      'nextToken?': 'string',
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 1000'),
      'MaxResults?': 'string',
      'NextToken?': 'string',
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
  response: { '~standard': ListBackupVaultsOutputSchema['~standard'] },
})

export const getBackupVaultsBackupVaultNameRecoveryPointsIndexHandler = defineHandler({
  param: {
    '~standard': type({ backupVaultName: type('string').and(/^[a-zA-Z0-9\-\_]{2,50}$/) })[
      '~standard'
    ],
  },
  query: {
    '~standard': type({
      'nextToken?': 'string',
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 1000'),
      'resourceArn?': 'string',
      'resourceType?': type('string').and(/^[a-zA-Z0-9\-\_\.]{1,50}$/),
      'backupPlanId?': 'string',
      'createdBefore?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'createdAfter?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'parentRecoveryPointArn?': 'string',
      'MaxResults?': 'string',
      'NextToken?': 'string',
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
  response: { '~standard': ListRecoveryPointsByBackupVaultOutputSchema['~standard'] },
})

export const getAuditFrameworksHandler = defineHandler({
  query: {
    '~standard': type({
      'MaxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 1000'),
      'NextToken?': 'string',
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
  response: { '~standard': ListFrameworksOutputSchema['~standard'] },
})

export const postAuditFrameworksHandler = defineHandler({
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
      FrameworkName: type('string')
        .and(/[a-zA-Z][_a-zA-Z0-9]*/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe(
          'The unique name of the framework. The name must be between 1 and 256 characters, starting with a letter, and consisting of letters (a-z, A-Z), numbers (0-9), and underscores (_).',
        ),
      'FrameworkDescription?': type('string')
        .and(/.*\S.*/)
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
        .describe('An optional description of the framework with a maximum of 1,024 characters.'),
      FrameworkControls: type(FrameworkControlSchema)
        .array()
        .describe(
          'A list of the controls that make up the framework. Each control in the list has a name, input parameters, and scope.',
        ),
      'IdempotencyToken?': type('string').describe(
        'A customer-chosen string that you can use to distinguish between otherwise identical calls to <code>CreateFrameworkInput</code>. Retrying a successful request with the same idempotency token results in a success message with no action taken.',
      ),
      'FrameworkTags?': type({ '[string]': StringSchema }).describe(
        'Metadata that you can assign to help organize the frameworks that you create. Each tag is a key-value pair.',
      ),
    })['~standard'],
  },
  response: { '~standard': CreateFrameworkOutputSchema['~standard'] },
})

export const getAuditReportPlansHandler = defineHandler({
  query: {
    '~standard': type({
      'MaxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 1000'),
      'NextToken?': 'string',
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
  response: { '~standard': ListReportPlansOutputSchema['~standard'] },
})

export const postAuditReportPlansHandler = defineHandler({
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
      ReportPlanName: type('string')
        .and(/[a-zA-Z][_a-zA-Z0-9]*/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe(
          'The unique name of the report plan. The name must be between 1 and 256 characters, starting with a letter, and consisting of letters (a-z, A-Z), numbers (0-9), and underscores (_).',
        ),
      'ReportPlanDescription?': type('string')
        .and(/.*\S.*/)
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
        .describe('An optional description of the report plan with a maximum of 1,024 characters.'),
      ReportDeliveryChannel: type({
        'S3BucketName?': type(StringSchema).and(
          type('unknown').describe('The unique name of the S3 bucket that receives your reports.'),
        ),
        'S3KeyPrefix?': type(StringSchema).and(
          type('unknown').describe(
            'The prefix for where Backup Audit Manager delivers your reports to Amazon S3. The prefix is this part of the following path: s3://your-bucket-name/<code>prefix</code>/Backup/us-west-2/year/month/day/report-name. If not specified, there is no prefix.',
          ),
        ),
        'Formats?': type(FormatListSchema).and(
          type('unknown').describe(
            'A list of the format of your reports: <code>CSV</code>, <code>JSON</code>, or both. If not specified, the default format is <code>CSV</code>.',
          ),
        ),
      }).describe(
        'Contains information from your report plan about where to deliver your reports, specifically your Amazon S3 bucket name, S3 key prefix, and the formats of your reports.',
      ),
      ReportSetting: type({
        'ReportTemplate?': type(StringSchema).and(
          type('unknown').describe(
            '<p>Identifies the report template for the report. Reports are built using a report template. The report templates are:</p> <p> <code>RESOURCE_COMPLIANCE_REPORT | CONTROL_COMPLIANCE_REPORT | BACKUP_JOB_REPORT | COPY_JOB_REPORT | RESTORE_JOB_REPORT</code> </p>',
          ),
        ),
        'FrameworkArns?': type(StringListSchema).and(
          type('unknown').describe(
            'The Amazon Resource Names (ARNs) of the frameworks a report covers.',
          ),
        ),
        'NumberOfFrameworks?': type(IntegerSchema).and(
          type('unknown').describe('The number of frameworks a report covers.'),
        ),
        'Accounts?': type(StringListSchema).and(
          type('unknown').describe('These are the accounts to be included in the report.'),
        ),
        'OrganizationUnits?': type(StringListSchema).and(
          type('unknown').describe(
            'These are the Organizational Units to be included in the report.',
          ),
        ),
        'Regions?': type(StringListSchema).and(
          type('unknown').describe('These are the Regions to be included in the report.'),
        ),
      }).describe('Contains detailed information about a report setting.'),
      'ReportPlanTags?': type({ '[string]': StringSchema }).describe(
        'Metadata that you can assign to help organize the report plans that you create. Each tag is a key-value pair.',
      ),
      'IdempotencyToken?': type('string').describe(
        'A customer-chosen string that you can use to distinguish between otherwise identical calls to <code>CreateReportPlanInput</code>. Retrying a successful request with the same idempotency token results in a success message with no action taken.',
      ),
    })['~standard'],
  },
  response: { '~standard': CreateReportPlanOutputSchema['~standard'] },
})

export const getAuditFrameworksFrameworkNameHandler = defineHandler({
  param: {
    '~standard': type({
      frameworkName: type('string')
        .and(/[a-zA-Z][_a-zA-Z0-9]*/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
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
  response: { '~standard': DescribeFrameworkOutputSchema['~standard'] },
})

export const putAuditFrameworksFrameworkNameHandler = defineHandler({
  param: {
    '~standard': type({
      frameworkName: type('string')
        .and(/[a-zA-Z][_a-zA-Z0-9]*/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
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
      'FrameworkDescription?': type('string')
        .and(/.*\S.*/)
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
        .describe('An optional description of the framework with a maximum 1,024 characters.'),
      'FrameworkControls?': type(FrameworkControlSchema)
        .array()
        .describe(
          'A list of the controls that make up the framework. Each control in the list has a name, input parameters, and scope.',
        ),
      'IdempotencyToken?': type('string').describe(
        'A customer-chosen string that you can use to distinguish between otherwise identical calls to <code>UpdateFrameworkInput</code>. Retrying a successful request with the same idempotency token results in a success message with no action taken.',
      ),
    })['~standard'],
  },
  response: { '~standard': UpdateFrameworkOutputSchema['~standard'] },
})

export const deleteAuditFrameworksFrameworkNameHandler = defineHandler({
  param: {
    '~standard': type({
      frameworkName: type('string')
        .and(/[a-zA-Z][_a-zA-Z0-9]*/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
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
})

export const getAuditReportPlansReportPlanNameHandler = defineHandler({
  param: {
    '~standard': type({
      reportPlanName: type('string')
        .and(/[a-zA-Z][_a-zA-Z0-9]*/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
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
  response: { '~standard': DescribeReportPlanOutputSchema['~standard'] },
})

export const putAuditReportPlansReportPlanNameHandler = defineHandler({
  param: {
    '~standard': type({
      reportPlanName: type('string')
        .and(/[a-zA-Z][_a-zA-Z0-9]*/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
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
      'ReportPlanDescription?': type('string')
        .and(/.*\S.*/)
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
        .describe('An optional description of the report plan with a maximum 1,024 characters.'),
      'ReportDeliveryChannel?': type({
        'S3BucketName?': type(StringSchema).and(
          type('unknown').describe('The unique name of the S3 bucket that receives your reports.'),
        ),
        'S3KeyPrefix?': type(StringSchema).and(
          type('unknown').describe(
            'The prefix for where Backup Audit Manager delivers your reports to Amazon S3. The prefix is this part of the following path: s3://your-bucket-name/<code>prefix</code>/Backup/us-west-2/year/month/day/report-name. If not specified, there is no prefix.',
          ),
        ),
        'Formats?': type(FormatListSchema).and(
          type('unknown').describe(
            'A list of the format of your reports: <code>CSV</code>, <code>JSON</code>, or both. If not specified, the default format is <code>CSV</code>.',
          ),
        ),
      }).describe(
        'Contains information from your report plan about where to deliver your reports, specifically your Amazon S3 bucket name, S3 key prefix, and the formats of your reports.',
      ),
      'ReportSetting?': type({
        'ReportTemplate?': type(StringSchema).and(
          type('unknown').describe(
            '<p>Identifies the report template for the report. Reports are built using a report template. The report templates are:</p> <p> <code>RESOURCE_COMPLIANCE_REPORT | CONTROL_COMPLIANCE_REPORT | BACKUP_JOB_REPORT | COPY_JOB_REPORT | RESTORE_JOB_REPORT</code> </p>',
          ),
        ),
        'FrameworkArns?': type(StringListSchema).and(
          type('unknown').describe(
            'The Amazon Resource Names (ARNs) of the frameworks a report covers.',
          ),
        ),
        'NumberOfFrameworks?': type(IntegerSchema).and(
          type('unknown').describe('The number of frameworks a report covers.'),
        ),
        'Accounts?': type(StringListSchema).and(
          type('unknown').describe('These are the accounts to be included in the report.'),
        ),
        'OrganizationUnits?': type(StringListSchema).and(
          type('unknown').describe(
            'These are the Organizational Units to be included in the report.',
          ),
        ),
        'Regions?': type(StringListSchema).and(
          type('unknown').describe('These are the Regions to be included in the report.'),
        ),
      }).describe('Contains detailed information about a report setting.'),
      'IdempotencyToken?': type('string').describe(
        'A customer-chosen string that you can use to distinguish between otherwise identical calls to <code>UpdateReportPlanInput</code>. Retrying a successful request with the same idempotency token results in a success message with no action taken.',
      ),
    })['~standard'],
  },
  response: { '~standard': UpdateReportPlanOutputSchema['~standard'] },
})

export const deleteAuditReportPlansReportPlanNameHandler = defineHandler({
  param: {
    '~standard': type({
      reportPlanName: type('string')
        .and(/[a-zA-Z][_a-zA-Z0-9]*/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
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
})

export const getAuditReportJobsReportJobIdHandler = defineHandler({
  param: { '~standard': type({ reportJobId: 'string' })['~standard'] },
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
  response: { '~standard': DescribeReportJobOutputSchema['~standard'] },
})

export const getAuditReportJobsHandler = defineHandler({
  query: {
    '~standard': type({
      'ReportPlanName?': type('string')
        .and(/[a-zA-Z][_a-zA-Z0-9]*/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
      'CreationBefore?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'CreationAfter?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'Status?': 'string',
      'MaxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 1000'),
      'NextToken?': 'string',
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
  response: { '~standard': ListReportJobsOutputSchema['~standard'] },
})

export const postAuditReportJobsReportPlanNameHandler = defineHandler({
  param: {
    '~standard': type({
      reportPlanName: type('string')
        .and(/[a-zA-Z][_a-zA-Z0-9]*/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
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
      'IdempotencyToken?': type('string').describe(
        'A customer-chosen string that you can use to distinguish between otherwise identical calls to <code>StartReportJobInput</code>. Retrying a successful request with the same idempotency token results in a success message with no action taken.',
      ),
    })['~standard'],
  },
  response: { '~standard': StartReportJobOutputSchema['~standard'] },
})

export const getBackupJobsBackupJobIdHandler = defineHandler({
  param: { '~standard': type({ backupJobId: 'string' })['~standard'] },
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
  response: { '~standard': DescribeBackupJobOutputSchema['~standard'] },
})

export const postBackupJobsBackupJobIdHandler = defineHandler({
  param: { '~standard': type({ backupJobId: 'string' })['~standard'] },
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
})

export const getBackupJobsIndexHandler = defineHandler({
  query: {
    '~standard': type({
      'nextToken?': 'string',
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 1000'),
      'resourceArn?': 'string',
      'state?':
        "'CREATED' | 'PENDING' | 'RUNNING' | 'ABORTING' | 'ABORTED' | 'COMPLETED' | 'FAILED' | 'EXPIRED' | 'PARTIAL'",
      'backupVaultName?': type('string').and(/^[a-zA-Z0-9\-\_]{2,50}$/),
      'createdBefore?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'createdAfter?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'resourceType?': type('string').and(/^[a-zA-Z0-9\-\_\.]{1,50}$/),
      'accountId?': type('string').and(/^[0-9]{12}$/),
      'completeAfter?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'completeBefore?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'parentJobId?': 'string',
      'MaxResults?': 'string',
      'NextToken?': 'string',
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
  response: { '~standard': ListBackupJobsOutputSchema['~standard'] },
})

export const putBackupJobsHandler = defineHandler({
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
      BackupVaultName: type('string')
        .and(/^[a-zA-Z0-9\-\_]{2,50}$/)
        .describe(
          'The name of a logical container where backups are stored. Backup vaults are identified by names that are unique to the account used to create them and the Amazon Web Services Region where they are created. They consist of lowercase letters, numbers, and hyphens.',
        ),
      ResourceArn: type('string').describe(
        'An Amazon Resource Name (ARN) that uniquely identifies a resource. The format of the ARN depends on the resource type.',
      ),
      IamRoleArn: type('string').describe(
        'Specifies the IAM role ARN used to create the target recovery point; for example, <code>arn:aws:iam::123456789012:role/S3Access</code>.',
      ),
      'IdempotencyToken?': type('string').describe(
        'A customer-chosen string that you can use to distinguish between otherwise identical calls to <code>StartBackupJob</code>. Retrying a successful request with the same idempotency token results in a success message with no action taken.',
      ),
      'StartWindowMinutes?': type('number.integer').describe(
        "A value in minutes after a backup is scheduled before a job will be canceled if it doesn't start successfully. This value is optional, and the default is 8 hours. If this value is included, it must be at least 60 minutes to avoid errors.",
      ),
      'CompleteWindowMinutes?': type('number.integer').describe(
        'A value in minutes during which a successfully started backup must complete, or else Backup will cancel the job. This value is optional. This value begins counting down from when the backup was scheduled. It does not add additional time for <code>StartWindowMinutes</code>, or if the backup started later than scheduled.',
      ),
      'Lifecycle?': type({
        'MoveToColdStorageAfterDays?': type(LongSchema).and(
          type('unknown').describe(
            'Specifies the number of days after creation that a recovery point is moved to cold storage.',
          ),
        ),
        'DeleteAfterDays?': type(LongSchema).and(
          type('unknown').describe(
            'Specifies the number of days after creation that a recovery point is deleted. Must be greater than 90 days plus <code>MoveToColdStorageAfterDays</code>.',
          ),
        ),
      }).describe(
        '<p>Contains an array of <code>Transition</code> objects specifying how long in days before a recovery point transitions to cold storage or is deleted.</p> <p>Backups transitioned to cold storage must be stored in cold storage for a minimum of 90 days. Therefore, on the console, the “retention” setting must be 90 days greater than the “transition to cold after days” setting. The “transition to cold after days” setting cannot be changed after a backup has been transitioned to cold.</p> <p>Resource types that are able to be transitioned to cold storage are listed in the "Lifecycle to cold storage" section of the <a href="https://docs.aws.amazon.com/aws-backup/latest/devguide/whatisbackup.html#features-by-resource"> Feature availability by resource</a> table. Backup ignores this expression for other resource types.</p>',
      ),
      'RecoveryPointTags?': type({ '[string]': TagValueSchema }).describe(
        'To help organize your resources, you can assign your own metadata to the resources that you create. Each tag is a key-value pair.',
      ),
      'BackupOptions?': type({ '[string]': BackupOptionValueSchema }).describe(
        '<p>Specifies the backup option for a selected resource. This option is only available for Windows Volume Shadow Copy Service (VSS) backup jobs.</p> <p>Valid values: Set to <code>"WindowsVSS":"enabled"</code> to enable the <code>WindowsVSS</code> backup option and create a Windows VSS backup. Set to <code>"WindowsVSS""disabled"</code> to create a regular backup. The <code>WindowsVSS</code> option is not enabled by default.</p>',
      ),
    })['~standard'],
  },
  response: { '~standard': StartBackupJobOutputSchema['~standard'] },
})

export const getCopyJobsCopyJobIdHandler = defineHandler({
  param: { '~standard': type({ copyJobId: 'string' })['~standard'] },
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
  response: { '~standard': DescribeCopyJobOutputSchema['~standard'] },
})

export const getCopyJobsIndexHandler = defineHandler({
  query: {
    '~standard': type({
      'nextToken?': 'string',
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 1000'),
      'resourceArn?': 'string',
      'state?': "'CREATED' | 'RUNNING' | 'COMPLETED' | 'FAILED' | 'PARTIAL'",
      'createdBefore?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'createdAfter?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'resourceType?': type('string').and(/^[a-zA-Z0-9\-\_\.]{1,50}$/),
      'destinationVaultArn?': 'string',
      'accountId?': type('string').and(/^[0-9]{12}$/),
      'completeBefore?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'completeAfter?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'parentJobId?': 'string',
      'MaxResults?': 'string',
      'NextToken?': 'string',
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
  response: { '~standard': ListCopyJobsOutputSchema['~standard'] },
})

export const putCopyJobsHandler = defineHandler({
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
      RecoveryPointArn: type('string').describe(
        'An ARN that uniquely identifies a recovery point to use for the copy job; for example, arn:aws:backup:us-east-1:123456789012:recovery-point:1EB3B5E7-9EB0-435A-A80B-108B488B0D45. ',
      ),
      SourceBackupVaultName: type('string')
        .and(/^[a-zA-Z0-9\-\_]{2,50}$/)
        .describe(
          'The name of a logical source container where backups are stored. Backup vaults are identified by names that are unique to the account used to create them and the Amazon Web Services Region where they are created. They consist of lowercase letters, numbers, and hyphens.',
        ),
      DestinationBackupVaultArn: type('string').describe(
        'An Amazon Resource Name (ARN) that uniquely identifies a destination backup vault to copy to; for example, <code>arn:aws:backup:us-east-1:123456789012:vault:aBackupVault</code>.',
      ),
      IamRoleArn: type('string').describe(
        'Specifies the IAM role ARN used to copy the target recovery point; for example, <code>arn:aws:iam::123456789012:role/S3Access</code>.',
      ),
      'IdempotencyToken?': type('string').describe(
        'A customer-chosen string that you can use to distinguish between otherwise identical calls to <code>StartCopyJob</code>. Retrying a successful request with the same idempotency token results in a success message with no action taken.',
      ),
      'Lifecycle?': type({
        'MoveToColdStorageAfterDays?': type(LongSchema).and(
          type('unknown').describe(
            'Specifies the number of days after creation that a recovery point is moved to cold storage.',
          ),
        ),
        'DeleteAfterDays?': type(LongSchema).and(
          type('unknown').describe(
            'Specifies the number of days after creation that a recovery point is deleted. Must be greater than 90 days plus <code>MoveToColdStorageAfterDays</code>.',
          ),
        ),
      }).describe(
        '<p>Contains an array of <code>Transition</code> objects specifying how long in days before a recovery point transitions to cold storage or is deleted.</p> <p>Backups transitioned to cold storage must be stored in cold storage for a minimum of 90 days. Therefore, on the console, the “retention” setting must be 90 days greater than the “transition to cold after days” setting. The “transition to cold after days” setting cannot be changed after a backup has been transitioned to cold.</p> <p>Resource types that are able to be transitioned to cold storage are listed in the "Lifecycle to cold storage" section of the <a href="https://docs.aws.amazon.com/aws-backup/latest/devguide/whatisbackup.html#features-by-resource"> Feature availability by resource</a> table. Backup ignores this expression for other resource types.</p>',
      ),
    })['~standard'],
  },
  response: { '~standard': StartCopyJobOutputSchema['~standard'] },
})

export const getGlobalSettingsHandler = defineHandler({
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
  response: { '~standard': DescribeGlobalSettingsOutputSchema['~standard'] },
})

export const putGlobalSettingsHandler = defineHandler({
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
      'GlobalSettings?': type({ '[string]': GlobalSettingsValueSchema }).describe(
        'A value for <code>isCrossAccountBackupEnabled</code> and a Region. Example: <code>update-global-settings --global-settings isCrossAccountBackupEnabled=false --region us-west-2</code>.',
      ),
    })['~standard'],
  },
})

export const getResourcesResourceArnHandler = defineHandler({
  param: { '~standard': type({ resourceArn: 'string' })['~standard'] },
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
  response: { '~standard': DescribeProtectedResourceOutputSchema['~standard'] },
})

export const getResourcesIndexHandler = defineHandler({
  query: {
    '~standard': type({
      'nextToken?': 'string',
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 1000'),
      'MaxResults?': 'string',
      'NextToken?': 'string',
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
  response: { '~standard': ListProtectedResourcesOutputSchema['~standard'] },
})

export const getResourcesResourceArnRecoveryPointsIndexHandler = defineHandler({
  param: { '~standard': type({ resourceArn: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'nextToken?': 'string',
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 1000'),
      'MaxResults?': 'string',
      'NextToken?': 'string',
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
  response: { '~standard': ListRecoveryPointsByResourceOutputSchema['~standard'] },
})

export const getAccountSettingsHandler = defineHandler({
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
  response: { '~standard': DescribeRegionSettingsOutputSchema['~standard'] },
})

export const putAccountSettingsHandler = defineHandler({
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
      'ResourceTypeOptInPreference?': type({ '[string]': IsEnabledSchema }).describe(
        'Updates the list of services along with the opt-in preferences for the Region.',
      ),
      'ResourceTypeManagementPreference?': type({ '[string]': IsEnabledSchema }).describe(
        'Enables or disables full Backup management of backups for a resource type. To enable full Backup management for DynamoDB along with <a href="https://docs.aws.amazon.com/aws-backup/latest/devguide/advanced-ddb-backup.html"> Backup\'s advanced DynamoDB backup features</a>, follow the procedure to <a href="https://docs.aws.amazon.com/aws-backup/latest/devguide/advanced-ddb-backup.html#advanced-ddb-backup-enable-cli"> enable advanced DynamoDB backup programmatically</a>.',
      ),
    })['~standard'],
  },
})

export const getRestoreJobsRestoreJobIdHandler = defineHandler({
  param: { '~standard': type({ restoreJobId: 'string' })['~standard'] },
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
  response: { '~standard': DescribeRestoreJobOutputSchema['~standard'] },
})

export const getRestoreJobsIndexHandler = defineHandler({
  query: {
    '~standard': type({
      'nextToken?': 'string',
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 1000'),
      'accountId?': type('string').and(/^[0-9]{12}$/),
      'createdBefore?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'createdAfter?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'status?': "'PENDING' | 'RUNNING' | 'COMPLETED' | 'ABORTED' | 'FAILED'",
      'completeBefore?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'completeAfter?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'MaxResults?': 'string',
      'NextToken?': 'string',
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
  response: { '~standard': ListRestoreJobsOutputSchema['~standard'] },
})

export const putRestoreJobsHandler = defineHandler({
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
      RecoveryPointArn: type('string').describe(
        'An ARN that uniquely identifies a recovery point; for example, <code>arn:aws:backup:us-east-1:123456789012:recovery-point:1EB3B5E7-9EB0-435A-A80B-108B488B0D45</code>.',
      ),
      Metadata: type({ '[string]': MetadataValueSchema }).describe(
        '<p>A set of metadata key-value pairs. Contains information, such as a resource name, required to restore a recovery point.</p> <p> You can get configuration metadata about a resource at the time it was backed up by calling <code>GetRecoveryPointRestoreMetadata</code>. However, values in addition to those provided by <code>GetRecoveryPointRestoreMetadata</code> might be required to restore a resource. For example, you might need to provide a new resource name if the original already exists.</p> <p>You need to specify specific metadata to restore an Amazon Elastic File System (Amazon EFS) instance:</p> <ul> <li> <p> <code>file-system-id</code>: The ID of the Amazon EFS file system that is backed up by Backup. Returned in <code>GetRecoveryPointRestoreMetadata</code>.</p> </li> <li> <p> <code>Encrypted</code>: A Boolean value that, if true, specifies that the file system is encrypted. If <code>KmsKeyId</code> is specified, <code>Encrypted</code> must be set to <code>true</code>.</p> </li> <li> <p> <code>KmsKeyId</code>: Specifies the Amazon Web Services KMS key that is used to encrypt the restored file system. You can specify a key from another Amazon Web Services account provided that key it is properly shared with your account via Amazon Web Services KMS.</p> </li> <li> <p> <code>PerformanceMode</code>: Specifies the throughput mode of the file system.</p> </li> <li> <p> <code>CreationToken</code>: A user-supplied value that ensures the uniqueness (idempotency) of the request.</p> </li> <li> <p> <code>newFileSystem</code>: A Boolean value that, if true, specifies that the recovery point is restored to a new Amazon EFS file system.</p> </li> <li> <p> <code>ItemsToRestore</code>: An array of one to five strings where each string is a file path. Use <code>ItemsToRestore</code> to restore specific files or directories rather than the entire file system. This parameter is optional. For example, <code>"itemsToRestore":"[\\"/my.test\\"]"</code>.</p> </li> </ul>',
      ),
      'IamRoleArn?': type('string').describe(
        'The Amazon Resource Name (ARN) of the IAM role that Backup uses to create the target resource; for example: <code>arn:aws:iam::123456789012:role/S3Access</code>.',
      ),
      'IdempotencyToken?': type('string').describe(
        'A customer-chosen string that you can use to distinguish between otherwise identical calls to <code>StartRestoreJob</code>. Retrying a successful request with the same idempotency token results in a success message with no action taken.',
      ),
      'ResourceType?': type('string')
        .and(/^[a-zA-Z0-9\-\_\.]{1,50}$/)
        .describe(
          '<p>Starts a job to restore a recovery point for one of the following resources:</p> <ul> <li> <p> <code>Aurora</code> for Amazon Aurora</p> </li> <li> <p> <code>DocumentDB</code> for Amazon DocumentDB (with MongoDB compatibility)</p> </li> <li> <p> <code>DynamoDB</code> for Amazon DynamoDB</p> </li> <li> <p> <code>EBS</code> for Amazon Elastic Block Store</p> </li> <li> <p> <code>EC2</code> for Amazon Elastic Compute Cloud</p> </li> <li> <p> <code>EFS</code> for Amazon Elastic File System</p> </li> <li> <p> <code>FSx</code> for Amazon FSx</p> </li> <li> <p> <code>Neptune</code> for Amazon Neptune</p> </li> <li> <p> <code>RDS</code> for Amazon Relational Database Service</p> </li> <li> <p> <code>Storage Gateway</code> for Storage Gateway</p> </li> <li> <p> <code>S3</code> for Amazon S3</p> </li> <li> <p> <code>VirtualMachine</code> for virtual machines</p> </li> </ul>',
        ),
    })['~standard'],
  },
  response: { '~standard': StartRestoreJobOutputSchema['~standard'] },
})

export const getSupportedResourceTypesHandler = defineHandler({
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
  response: { '~standard': GetSupportedResourceTypesOutputSchema['~standard'] },
})

export const getTagsResourceArnIndexHandler = defineHandler({
  param: { '~standard': type({ resourceArn: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'nextToken?': 'string',
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 1000'),
      'MaxResults?': 'string',
      'NextToken?': 'string',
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
  response: { '~standard': ListTagsOutputSchema['~standard'] },
})

export const postTagsResourceArnHandler = defineHandler({
  param: { '~standard': type({ resourceArn: 'string' })['~standard'] },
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
      Tags: type({ '[string]': TagValueSchema }).describe(
        'Key-value pairs that are used to help organize your resources. You can assign your own metadata to the resources you create. For clarity, this is the structure to assign tags: <code>[{"Key":"string","Value":"string"}]</code>.',
      ),
    })['~standard'],
  },
})

export const postUntagResourceArnHandler = defineHandler({
  param: { '~standard': type({ resourceArn: 'string' })['~standard'] },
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
      TagKeyList: type(StringSchema)
        .array()
        .describe('A list of keys to identify which key-value tags to remove from a resource.'),
    })['~standard'],
  },
})
