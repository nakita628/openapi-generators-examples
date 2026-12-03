import { t } from 'elysia'

export const CancelLegalHoldOutputSchema = t.Object({})

export const InvalidParameterValueExceptionSchema = t.Unknown()

export const InvalidResourceStateExceptionSchema = t.Unknown()

export const MissingParameterValueExceptionSchema = t.Unknown()

export const ServiceUnavailableExceptionSchema = t.Unknown()

export const ResourceNotFoundExceptionSchema = t.Unknown()

export const StringSchema = t.String()

export const ARNSchema = t.String()

export const TimestampSchema = t.Date()

export const ResourceTypeSchema = t.String({ pattern: '^[a-zA-Z0-9\\-\\_\\.]{1,50}$' })

export const BackupOptionValueSchema = t.String({ pattern: '^[a-zA-Z0-9\\-\\_\\.]{1,50}$' })

export const BackupOptionsSchema = t.Record(t.String(), BackupOptionValueSchema)

export const AdvancedBackupSettingSchema = t.Object(
  {
    ResourceType: t.Optional(t.Intersect([ResourceTypeSchema, t.Unknown()])),
    BackupOptions: t.Optional(t.Intersect([BackupOptionsSchema, t.Unknown()])),
  },
  { description: 'A list of backup options for each resource type.' },
)

export const AdvancedBackupSettingsSchema = t.Array(AdvancedBackupSettingSchema)

export const CreateBackupPlanOutputSchema = t.Object({
  BackupPlanId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  BackupPlanArn: t.Optional(t.Intersect([ARNSchema, t.Unknown()])),
  CreationDate: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  VersionId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  AdvancedBackupSettings: t.Optional(t.Intersect([AdvancedBackupSettingsSchema, t.Unknown()])),
})

export const BackupPlanNameSchema = t.String()

export const BackupRuleNameSchema = t.String({ pattern: '^[a-zA-Z0-9\\-\\_\\.]{1,50}$' })

export const BackupVaultNameSchema = t.String({ pattern: '^[a-zA-Z0-9\\-\\_]{2,50}$' })

export const CronExpressionSchema = t.String()

export const WindowMinutesSchema = t.Integer({ maximum: 9007199254740991 })

export const LongSchema = t.Integer({ maximum: 9007199254740991 })

export const LifecycleSchema = t.Object(
  {
    MoveToColdStorageAfterDays: t.Optional(t.Intersect([LongSchema, t.Unknown()])),
    DeleteAfterDays: t.Optional(t.Intersect([LongSchema, t.Unknown()])),
  },
  {
    description:
      '<p>Contains an array of <code>Transition</code> objects specifying how long in days before a recovery point transitions to cold storage or is deleted.</p> <p>Backups transitioned to cold storage must be stored in cold storage for a minimum of 90 days. Therefore, on the console, the “retention” setting must be 90 days greater than the “transition to cold after days” setting. The “transition to cold after days” setting cannot be changed after a backup has been transitioned to cold.</p> <p>Resource types that are able to be transitioned to cold storage are listed in the "Lifecycle to cold storage" section of the <a href="https://docs.aws.amazon.com/aws-backup/latest/devguide/whatisbackup.html#features-by-resource"> Feature availability by resource</a> table. Backup ignores this expression for other resource types.</p>',
  },
)

export const TagValueSchema = t.String()

export const TagsSchema = t.Record(t.String(), TagValueSchema)

export const CopyActionSchema = t.Object(
  {
    Lifecycle: t.Optional(LifecycleSchema),
    DestinationBackupVaultArn: t.Intersect([ARNSchema, t.Unknown()]),
  },
  { description: 'The details of the copy operation.' },
)

export const CopyActionsSchema = t.Array(CopyActionSchema)

export const Boolean2Schema = t.Boolean()

export const BackupRuleInputSchema = t.Object(
  {
    RuleName: t.Intersect([BackupRuleNameSchema, t.Unknown()]),
    TargetBackupVaultName: t.Intersect([BackupVaultNameSchema, t.Unknown()]),
    ScheduleExpression: t.Optional(t.Intersect([CronExpressionSchema, t.Unknown()])),
    StartWindowMinutes: t.Optional(t.Intersect([WindowMinutesSchema, t.Unknown()])),
    CompletionWindowMinutes: t.Optional(t.Intersect([WindowMinutesSchema, t.Unknown()])),
    Lifecycle: t.Optional(t.Intersect([LifecycleSchema, t.Unknown()])),
    RecoveryPointTags: t.Optional(t.Intersect([TagsSchema, t.Unknown()])),
    CopyActions: t.Optional(t.Intersect([CopyActionsSchema, t.Unknown()])),
    EnableContinuousBackup: t.Optional(t.Intersect([Boolean2Schema, t.Unknown()])),
  },
  { description: 'Specifies a scheduled task used to back up a selection of resources.' },
)

export const BackupRulesInputSchema = t.Array(BackupRuleInputSchema)

export const LimitExceededExceptionSchema = t.Unknown()

export const AlreadyExistsExceptionSchema = t.Unknown()

export const CreateBackupSelectionOutputSchema = t.Object({
  SelectionId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  BackupPlanId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  CreationDate: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
})

export const BackupSelectionNameSchema = t.String({ pattern: '^[a-zA-Z0-9\\-\\_\\.]{1,50}$' })

export const IAMRoleArnSchema = t.String()

export const ResourceArnsSchema = t.Array(ARNSchema)

export const ConditionTypeSchema = t.Literal('STRINGEQUALS')

export const ConditionKeySchema = t.String()

export const ConditionValueSchema = t.String()

export const ConditionSchema = t.Object(
  {
    ConditionType: t.Intersect([ConditionTypeSchema, t.Unknown()]),
    ConditionKey: t.Intersect([ConditionKeySchema, t.Unknown()]),
    ConditionValue: t.Intersect([ConditionValueSchema, t.Unknown()]),
  },
  {
    description:
      'Contains an array of triplets made up of a condition type (such as <code>StringEquals</code>), a key, and a value. Used to filter resources using their tags and assign them to a backup plan. Case sensitive.',
  },
)

export const ListOfTagsSchema = t.Array(ConditionSchema)

export const ConditionParameterSchema = t.Object(
  {
    ConditionKey: t.Optional(t.Intersect([ConditionKeySchema, t.Unknown()])),
    ConditionValue: t.Optional(t.Intersect([ConditionValueSchema, t.Unknown()])),
  },
  {
    description:
      'Includes information about tags you define to assign tagged resources to a backup plan.',
  },
)

export const ConditionParametersSchema = t.Array(ConditionParameterSchema)

export const ConditionsSchema = t.Object(
  {
    StringEquals: t.Optional(t.Intersect([ConditionParametersSchema, t.Unknown()])),
    StringNotEquals: t.Optional(t.Intersect([ConditionParametersSchema, t.Unknown()])),
    StringLike: t.Optional(t.Intersect([ConditionParametersSchema, t.Unknown()])),
    StringNotLike: t.Optional(t.Intersect([ConditionParametersSchema, t.Unknown()])),
  },
  {
    description:
      'Contains information about which resources to include or exclude from a backup plan using their tags. Conditions are case sensitive.',
  },
)

export const CreateBackupVaultOutputSchema = t.Object({
  BackupVaultName: t.Optional(t.Intersect([BackupVaultNameSchema, t.Unknown()])),
  BackupVaultArn: t.Optional(t.Intersect([ARNSchema, t.Unknown()])),
  CreationDate: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
})

export const FrameworkNameSchema = t.String({
  pattern: '[a-zA-Z][_a-zA-Z0-9]*',
  minLength: 1,
  maxLength: 256,
})

export const CreateFrameworkOutputSchema = t.Object({
  FrameworkName: t.Optional(t.Intersect([FrameworkNameSchema, t.Unknown()])),
  FrameworkArn: t.Optional(t.Intersect([ARNSchema, t.Unknown()])),
})

export const ControlNameSchema = t.String()

export const ParameterNameSchema = t.String()

export const ParameterValueSchema = t.String()

export const ControlInputParameterSchema = t.Object(
  {
    ParameterName: t.Optional(t.Intersect([ParameterNameSchema, t.Unknown()])),
    ParameterValue: t.Optional(t.Intersect([ParameterValueSchema, t.Unknown()])),
  },
  {
    description:
      'A list of parameters for a control. A control can have zero, one, or more than one parameter. An example of a control with two parameters is: "backup plan frequency is at least <code>daily</code> and the retention period is at least <code>1 year</code>". The first parameter is <code>daily</code>. The second parameter is <code>1 year</code>.',
  },
)

export const ControlInputParametersSchema = t.Array(ControlInputParameterSchema)

export const ComplianceResourceIdListSchema = t.Array(StringSchema, { minItems: 1, maxItems: 100 })

export const ResourceTypeListSchema = t.Array(ARNSchema)

export const StringMapSchema = t.Record(t.String(), StringSchema)

export const ControlScopeSchema = t.Object(
  {
    ComplianceResourceIds: t.Optional(t.Intersect([ComplianceResourceIdListSchema, t.Unknown()])),
    ComplianceResourceTypes: t.Optional(t.Intersect([ResourceTypeListSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([StringMapSchema, t.Unknown()])),
  },
  {
    description:
      '<p>A framework consists of one or more controls. Each control has its own control scope. The control scope can include one or more resource types, a combination of a tag key and value, or a combination of one resource type and one resource ID. If no scope is specified, evaluations for the rule are triggered when any resource in your recording group changes in configuration.</p> <note> <p>To set a control scope that includes all of a particular resource, leave the <code>ControlScope</code> empty or do not pass it when calling <code>CreateFramework</code>.</p> </note>',
  },
)

export const FrameworkControlSchema = t.Object(
  {
    ControlName: t.Intersect([ControlNameSchema, t.Unknown()]),
    ControlInputParameters: t.Optional(t.Intersect([ControlInputParametersSchema, t.Unknown()])),
    ControlScope: t.Optional(t.Intersect([ControlScopeSchema, t.Unknown()])),
  },
  {
    description:
      'Contains detailed information about all of the controls of a framework. Each framework must contain at least one control.',
  },
)

export const LegalHoldStatusSchema = t.UnionEnum(['CREATING', 'ACTIVE', 'CANCELING', 'CANCELED'], {
  default: undefined,
})

export const VaultNamesSchema = t.Array(StringSchema)

export const ResourceIdentifiersSchema = t.Array(StringSchema)

export const DateRangeSchema = t.Object(
  {
    FromDate: t.Intersect([TimestampSchema, t.Unknown()]),
    ToDate: t.Intersect([TimestampSchema, t.Unknown()]),
  },
  {
    description:
      '<p>This is a resource filter containing FromDate: DateTime and ToDate: DateTime. Both values are required. Future DateTime values are not permitted.</p> <p>The date and time are in Unix format and Coordinated Universal Time (UTC), and it is accurate to milliseconds ((milliseconds are optional). For example, the value 1516925490.087 represents Friday, January 26, 2018 12:11:30.087 AM.</p>',
  },
)

export const RecoveryPointSelectionSchema = t.Object(
  {
    VaultNames: t.Optional(t.Intersect([VaultNamesSchema, t.Unknown()])),
    ResourceIdentifiers: t.Optional(t.Intersect([ResourceIdentifiersSchema, t.Unknown()])),
    DateRange: t.Optional(DateRangeSchema),
  },
  {
    description:
      'This specifies criteria to assign a set of resources, such as resource types or backup vaults.',
  },
)

export const CreateLegalHoldOutputSchema = t.Object({
  Title: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  Status: t.Optional(t.Intersect([LegalHoldStatusSchema, t.Unknown()])),
  Description: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  LegalHoldId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  LegalHoldArn: t.Optional(t.Intersect([ARNSchema, t.Unknown()])),
  CreationDate: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  RecoveryPointSelection: t.Optional(t.Intersect([RecoveryPointSelectionSchema, t.Unknown()])),
})

export const ReportPlanNameSchema = t.String({
  pattern: '[a-zA-Z][_a-zA-Z0-9]*',
  minLength: 1,
  maxLength: 256,
})

export const CreateReportPlanOutputSchema = t.Object({
  ReportPlanName: t.Optional(t.Intersect([ReportPlanNameSchema, t.Unknown()])),
  ReportPlanArn: t.Optional(t.Intersect([ARNSchema, t.Unknown()])),
  CreationTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
})

export const FormatListSchema = t.Array(StringSchema)

export const StringListSchema = t.Array(StringSchema)

export const IntegerSchema = t.Integer({ maximum: 9007199254740991 })

export const DeleteBackupPlanOutputSchema = t.Object({
  BackupPlanId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  BackupPlanArn: t.Optional(t.Intersect([ARNSchema, t.Unknown()])),
  DeletionDate: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  VersionId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const InvalidRequestExceptionSchema = t.Unknown()

export const ConflictExceptionSchema = t.Unknown()

export const AccountIdSchema = t.String({ pattern: '^[0-9]{12}$' })

export const BackupJobStateSchema = t.UnionEnum(
  [
    'CREATED',
    'PENDING',
    'RUNNING',
    'ABORTING',
    'ABORTED',
    'COMPLETED',
    'FAILED',
    'EXPIRED',
    'PARTIAL',
  ],
  { default: undefined },
)

export const RecoveryPointCreatorSchema = t.Object(
  {
    BackupPlanId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    BackupPlanArn: t.Optional(t.Intersect([ARNSchema, t.Unknown()])),
    BackupPlanVersion: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    BackupRuleId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  {
    description:
      'Contains information about the backup plan and rule that Backup used to initiate the recovery point backup.',
  },
)

export const BooleanSchema = t.Boolean()

export const BackupJobChildJobsInStateSchema = t.Record(t.String(), LongSchema)

export const DescribeBackupJobOutputSchema = t.Object({
  AccountId: t.Optional(t.Intersect([AccountIdSchema, t.Unknown()])),
  BackupJobId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  BackupVaultName: t.Optional(t.Intersect([BackupVaultNameSchema, t.Unknown()])),
  BackupVaultArn: t.Optional(t.Intersect([ARNSchema, t.Unknown()])),
  RecoveryPointArn: t.Optional(t.Intersect([ARNSchema, t.Unknown()])),
  ResourceArn: t.Optional(t.Intersect([ARNSchema, t.Unknown()])),
  CreationDate: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  CompletionDate: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  State: t.Optional(t.Intersect([BackupJobStateSchema, t.Unknown()])),
  StatusMessage: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  PercentDone: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  BackupSizeInBytes: t.Optional(t.Intersect([LongSchema, t.Unknown()])),
  IamRoleArn: t.Optional(t.Intersect([IAMRoleArnSchema, t.Unknown()])),
  CreatedBy: t.Optional(t.Intersect([RecoveryPointCreatorSchema, t.Unknown()])),
  ResourceType: t.Optional(t.Intersect([ResourceTypeSchema, t.Unknown()])),
  BytesTransferred: t.Optional(t.Intersect([LongSchema, t.Unknown()])),
  ExpectedCompletionDate: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  StartBy: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  BackupOptions: t.Optional(t.Intersect([BackupOptionsSchema, t.Unknown()])),
  BackupType: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  ParentJobId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  IsParent: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  NumberOfChildJobs: t.Optional(t.Intersect([LongSchema, t.Unknown()])),
  ChildJobsInState: t.Optional(t.Intersect([BackupJobChildJobsInStateSchema, t.Unknown()])),
  ResourceName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const DependencyFailureExceptionSchema = t.Unknown()

export const Long2Schema = t.Integer({ maximum: 9007199254740991 })

export const DescribeBackupVaultOutputSchema = t.Object({
  BackupVaultName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  BackupVaultArn: t.Optional(t.Intersect([ARNSchema, t.Unknown()])),
  EncryptionKeyArn: t.Optional(t.Intersect([ARNSchema, t.Unknown()])),
  CreationDate: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  CreatorRequestId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  NumberOfRecoveryPoints: t.Optional(t.Intersect([Long2Schema, t.Unknown()])),
  Locked: t.Optional(t.Intersect([Boolean2Schema, t.Unknown()])),
  MinRetentionDays: t.Optional(t.Intersect([LongSchema, t.Unknown()])),
  MaxRetentionDays: t.Optional(t.Intersect([LongSchema, t.Unknown()])),
  LockDate: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
})

export const CopyJobStateSchema = t.UnionEnum(
  ['CREATED', 'RUNNING', 'COMPLETED', 'FAILED', 'PARTIAL'],
  { default: undefined },
)

export const CopyJobChildJobsInStateSchema = t.Record(t.String(), LongSchema)

export const CopyJobSchema = t.Object(
  {
    AccountId: t.Optional(t.Intersect([AccountIdSchema, t.Unknown()])),
    CopyJobId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    SourceBackupVaultArn: t.Optional(t.Intersect([ARNSchema, t.Unknown()])),
    SourceRecoveryPointArn: t.Optional(t.Intersect([ARNSchema, t.Unknown()])),
    DestinationBackupVaultArn: t.Optional(t.Intersect([ARNSchema, t.Unknown()])),
    DestinationRecoveryPointArn: t.Optional(t.Intersect([ARNSchema, t.Unknown()])),
    ResourceArn: t.Optional(t.Intersect([ARNSchema, t.Unknown()])),
    CreationDate: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    CompletionDate: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    State: t.Optional(t.Intersect([CopyJobStateSchema, t.Unknown()])),
    StatusMessage: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    BackupSizeInBytes: t.Optional(t.Intersect([LongSchema, t.Unknown()])),
    IamRoleArn: t.Optional(t.Intersect([IAMRoleArnSchema, t.Unknown()])),
    CreatedBy: t.Optional(RecoveryPointCreatorSchema),
    ResourceType: t.Optional(t.Intersect([ResourceTypeSchema, t.Unknown()])),
    ParentJobId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    IsParent: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    CompositeMemberIdentifier: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    NumberOfChildJobs: t.Optional(t.Intersect([LongSchema, t.Unknown()])),
    ChildJobsInState: t.Optional(t.Intersect([CopyJobChildJobsInStateSchema, t.Unknown()])),
    ResourceName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'Contains detailed information about a copy job.' },
)

export const DescribeCopyJobOutputSchema = t.Object({
  CopyJob: t.Optional(t.Intersect([CopyJobSchema, t.Unknown()])),
})

export const FrameworkDescriptionSchema = t.String({
  pattern: '.*\\S.*',
  minLength: 0,
  maxLength: 1024,
})

export const FrameworkControlsSchema = t.Array(FrameworkControlSchema)

export const DescribeFrameworkOutputSchema = t.Object({
  FrameworkName: t.Optional(t.Intersect([FrameworkNameSchema, t.Unknown()])),
  FrameworkArn: t.Optional(t.Intersect([ARNSchema, t.Unknown()])),
  FrameworkDescription: t.Optional(t.Intersect([FrameworkDescriptionSchema, t.Unknown()])),
  FrameworkControls: t.Optional(t.Intersect([FrameworkControlsSchema, t.Unknown()])),
  CreationTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  DeploymentStatus: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  FrameworkStatus: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  IdempotencyToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const GlobalSettingsValueSchema = t.String()

export const GlobalSettingsSchema = t.Record(t.String(), GlobalSettingsValueSchema)

export const DescribeGlobalSettingsOutputSchema = t.Object({
  GlobalSettings: t.Optional(t.Intersect([GlobalSettingsSchema, t.Unknown()])),
  LastUpdateTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
})

export const DescribeProtectedResourceOutputSchema = t.Object({
  ResourceArn: t.Optional(t.Intersect([ARNSchema, t.Unknown()])),
  ResourceType: t.Optional(t.Intersect([ResourceTypeSchema, t.Unknown()])),
  LastBackupTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  ResourceName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const RecoveryPointStatusSchema = t.UnionEnum(
  ['COMPLETED', 'PARTIAL', 'DELETING', 'EXPIRED'],
  { default: undefined },
)

export const CalculatedLifecycleSchema = t.Object(
  {
    MoveToColdStorageAt: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    DeleteAt: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  },
  {
    description:
      '<p>Contains <code>DeleteAt</code> and <code>MoveToColdStorageAt</code> timestamps, which are used to specify a lifecycle for a recovery point.</p> <p>The lifecycle defines when a protected resource is transitioned to cold storage and when it expires. Backup transitions and expires backups automatically according to the lifecycle that you define.</p> <p>Backups transitioned to cold storage must be stored in cold storage for a minimum of 90 days. Therefore, the “retention” setting must be 90 days greater than the “transition to cold after days” setting. The “transition to cold after days” setting cannot be changed after a backup has been transitioned to cold.</p> <p>Resource types that are able to be transitioned to cold storage are listed in the "Lifecycle to cold storage" section of the <a href="https://docs.aws.amazon.com/aws-backup/latest/devguide/whatisbackup.html#features-by-resource"> Feature availability by resource</a> table. Backup ignores this expression for other resource types.</p>',
  },
)

export const StorageClassSchema = t.UnionEnum(['WARM', 'COLD', 'DELETED'], { default: undefined })

export const DescribeRecoveryPointOutputSchema = t.Object({
  RecoveryPointArn: t.Optional(t.Intersect([ARNSchema, t.Unknown()])),
  BackupVaultName: t.Optional(t.Intersect([BackupVaultNameSchema, t.Unknown()])),
  BackupVaultArn: t.Optional(t.Intersect([ARNSchema, t.Unknown()])),
  SourceBackupVaultArn: t.Optional(t.Intersect([ARNSchema, t.Unknown()])),
  ResourceArn: t.Optional(t.Intersect([ARNSchema, t.Unknown()])),
  ResourceType: t.Optional(t.Intersect([ResourceTypeSchema, t.Unknown()])),
  CreatedBy: t.Optional(t.Intersect([RecoveryPointCreatorSchema, t.Unknown()])),
  IamRoleArn: t.Optional(t.Intersect([IAMRoleArnSchema, t.Unknown()])),
  Status: t.Optional(t.Intersect([RecoveryPointStatusSchema, t.Unknown()])),
  StatusMessage: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  CreationDate: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  CompletionDate: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  BackupSizeInBytes: t.Optional(t.Intersect([LongSchema, t.Unknown()])),
  CalculatedLifecycle: t.Optional(t.Intersect([CalculatedLifecycleSchema, t.Unknown()])),
  Lifecycle: t.Optional(t.Intersect([LifecycleSchema, t.Unknown()])),
  EncryptionKeyArn: t.Optional(t.Intersect([ARNSchema, t.Unknown()])),
  IsEncrypted: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  StorageClass: t.Optional(t.Intersect([StorageClassSchema, t.Unknown()])),
  LastRestoreTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  ParentRecoveryPointArn: t.Optional(t.Intersect([ARNSchema, t.Unknown()])),
  CompositeMemberIdentifier: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  IsParent: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  ResourceName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const IsEnabledSchema = t.Boolean()

export const ResourceTypeOptInPreferenceSchema = t.Record(t.String(), IsEnabledSchema)

export const ResourceTypeManagementPreferenceSchema = t.Record(t.String(), IsEnabledSchema)

export const DescribeRegionSettingsOutputSchema = t.Object({
  ResourceTypeOptInPreference: t.Optional(
    t.Intersect([ResourceTypeOptInPreferenceSchema, t.Unknown()]),
  ),
  ResourceTypeManagementPreference: t.Optional(
    t.Intersect([ResourceTypeManagementPreferenceSchema, t.Unknown()]),
  ),
})

export const ReportJobIdSchema = t.String()

export const ReportDestinationSchema = t.Object(
  {
    S3BucketName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    S3Keys: t.Optional(t.Intersect([StringListSchema, t.Unknown()])),
  },
  { description: 'Contains information from your report job about your report destination.' },
)

export const ReportJobSchema = t.Object(
  {
    ReportJobId: t.Optional(t.Intersect([ReportJobIdSchema, t.Unknown()])),
    ReportPlanArn: t.Optional(t.Intersect([ARNSchema, t.Unknown()])),
    ReportTemplate: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    CreationTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    CompletionTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    Status: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    StatusMessage: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ReportDestination: t.Optional(t.Intersect([ReportDestinationSchema, t.Unknown()])),
  },
  {
    description:
      'Contains detailed information about a report job. A report job compiles a report based on a report plan and publishes it to Amazon S3.',
  },
)

export const DescribeReportJobOutputSchema = t.Object({
  ReportJob: t.Optional(t.Intersect([ReportJobSchema, t.Unknown()])),
})

export const ReportPlanDescriptionSchema = t.String({
  pattern: '.*\\S.*',
  minLength: 0,
  maxLength: 1024,
})

export const ReportSettingSchema = t.Object(
  {
    ReportTemplate: t.Intersect([StringSchema, t.Unknown()]),
    FrameworkArns: t.Optional(t.Intersect([StringListSchema, t.Unknown()])),
    NumberOfFrameworks: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    Accounts: t.Optional(t.Intersect([StringListSchema, t.Unknown()])),
    OrganizationUnits: t.Optional(t.Intersect([StringListSchema, t.Unknown()])),
    Regions: t.Optional(t.Intersect([StringListSchema, t.Unknown()])),
  },
  { description: 'Contains detailed information about a report setting.' },
)

export const ReportDeliveryChannelSchema = t.Object(
  {
    S3BucketName: t.Intersect([StringSchema, t.Unknown()]),
    S3KeyPrefix: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Formats: t.Optional(t.Intersect([FormatListSchema, t.Unknown()])),
  },
  {
    description:
      'Contains information from your report plan about where to deliver your reports, specifically your Amazon S3 bucket name, S3 key prefix, and the formats of your reports.',
  },
)

export const ReportPlanSchema = t.Object(
  {
    ReportPlanArn: t.Optional(t.Intersect([ARNSchema, t.Unknown()])),
    ReportPlanName: t.Optional(t.Intersect([ReportPlanNameSchema, t.Unknown()])),
    ReportPlanDescription: t.Optional(t.Intersect([ReportPlanDescriptionSchema, t.Unknown()])),
    ReportSetting: t.Optional(t.Intersect([ReportSettingSchema, t.Unknown()])),
    ReportDeliveryChannel: t.Optional(t.Intersect([ReportDeliveryChannelSchema, t.Unknown()])),
    DeploymentStatus: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    CreationTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    LastAttemptedExecutionTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    LastSuccessfulExecutionTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  },
  { description: 'Contains detailed information about a report plan.' },
)

export const DescribeReportPlanOutputSchema = t.Object({
  ReportPlan: t.Optional(t.Intersect([ReportPlanSchema, t.Unknown()])),
})

export const RestoreJobStatusSchema = t.UnionEnum(
  ['PENDING', 'RUNNING', 'COMPLETED', 'ABORTED', 'FAILED'],
  { default: undefined },
)

export const DescribeRestoreJobOutputSchema = t.Object({
  AccountId: t.Optional(t.Intersect([AccountIdSchema, t.Unknown()])),
  RestoreJobId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  RecoveryPointArn: t.Optional(t.Intersect([ARNSchema, t.Unknown()])),
  CreationDate: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  CompletionDate: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  Status: t.Optional(t.Intersect([RestoreJobStatusSchema, t.Unknown()])),
  StatusMessage: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  PercentDone: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  BackupSizeInBytes: t.Optional(t.Intersect([LongSchema, t.Unknown()])),
  IamRoleArn: t.Optional(t.Intersect([IAMRoleArnSchema, t.Unknown()])),
  ExpectedCompletionTimeMinutes: t.Optional(t.Intersect([LongSchema, t.Unknown()])),
  CreatedResourceArn: t.Optional(t.Intersect([ARNSchema, t.Unknown()])),
  ResourceType: t.Optional(t.Intersect([ResourceTypeSchema, t.Unknown()])),
})

export const ExportBackupPlanTemplateOutputSchema = t.Object({
  BackupPlanTemplateJson: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const BackupRuleSchema = t.Object(
  {
    RuleName: t.Intersect([BackupRuleNameSchema, t.Unknown()]),
    TargetBackupVaultName: t.Intersect([BackupVaultNameSchema, t.Unknown()]),
    ScheduleExpression: t.Optional(t.Intersect([CronExpressionSchema, t.Unknown()])),
    StartWindowMinutes: t.Optional(t.Intersect([WindowMinutesSchema, t.Unknown()])),
    CompletionWindowMinutes: t.Optional(t.Intersect([WindowMinutesSchema, t.Unknown()])),
    Lifecycle: t.Optional(t.Intersect([LifecycleSchema, t.Unknown()])),
    RecoveryPointTags: t.Optional(t.Intersect([TagsSchema, t.Unknown()])),
    RuleId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    CopyActions: t.Optional(t.Intersect([CopyActionsSchema, t.Unknown()])),
    EnableContinuousBackup: t.Optional(t.Intersect([Boolean2Schema, t.Unknown()])),
  },
  { description: 'Specifies a scheduled task used to back up a selection of resources.' },
)

export const BackupRulesSchema = t.Array(BackupRuleSchema)

export const BackupPlanSchema = t.Object(
  {
    BackupPlanName: t.Intersect([BackupPlanNameSchema, t.Unknown()]),
    Rules: t.Intersect([BackupRulesSchema, t.Unknown()]),
    AdvancedBackupSettings: t.Optional(t.Intersect([AdvancedBackupSettingsSchema, t.Unknown()])),
  },
  {
    description:
      'Contains an optional backup plan display name and an array of <code>BackupRule</code> objects, each of which specifies a backup rule. Each rule in a backup plan is a separate scheduled task and can back up a different selection of Amazon Web Services resources.',
  },
)

export const GetBackupPlanOutputSchema = t.Object({
  BackupPlan: t.Optional(t.Intersect([BackupPlanSchema, t.Unknown()])),
  BackupPlanId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  BackupPlanArn: t.Optional(t.Intersect([ARNSchema, t.Unknown()])),
  VersionId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  CreatorRequestId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  CreationDate: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  DeletionDate: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  LastExecutionDate: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  AdvancedBackupSettings: t.Optional(t.Intersect([AdvancedBackupSettingsSchema, t.Unknown()])),
})

export const GetBackupPlanFromJSONOutputSchema = t.Object({
  BackupPlan: t.Optional(t.Intersect([BackupPlanSchema, t.Unknown()])),
})

export const GetBackupPlanFromTemplateOutputSchema = t.Object({
  BackupPlanDocument: t.Optional(t.Intersect([BackupPlanSchema, t.Unknown()])),
})

export const BackupSelectionSchema = t.Object(
  {
    SelectionName: t.Intersect([BackupSelectionNameSchema, t.Unknown()]),
    IamRoleArn: t.Intersect([IAMRoleArnSchema, t.Unknown()]),
    Resources: t.Optional(t.Intersect([ResourceArnsSchema, t.Unknown()])),
    ListOfTags: t.Optional(t.Intersect([ListOfTagsSchema, t.Unknown()])),
    NotResources: t.Optional(t.Intersect([ResourceArnsSchema, t.Unknown()])),
    Conditions: t.Optional(t.Intersect([ConditionsSchema, t.Unknown()])),
  },
  {
    description:
      '<p>Used to specify a set of resources to a backup plan.</p> <p>Specifying your desired <code>Conditions</code>, <code>ListOfTags</code>, <code>NotResources</code>, and/or <code>Resources</code> is recommended. If none of these are specified, Backup will attempt to select all supported and opted-in storage resources, which could have unintended cost implications.</p>',
  },
)

export const GetBackupSelectionOutputSchema = t.Object({
  BackupSelection: t.Optional(t.Intersect([BackupSelectionSchema, t.Unknown()])),
  SelectionId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  BackupPlanId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  CreationDate: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  CreatorRequestId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const IAMPolicySchema = t.String()

export const GetBackupVaultAccessPolicyOutputSchema = t.Object({
  BackupVaultName: t.Optional(t.Intersect([BackupVaultNameSchema, t.Unknown()])),
  BackupVaultArn: t.Optional(t.Intersect([ARNSchema, t.Unknown()])),
  Policy: t.Optional(t.Intersect([IAMPolicySchema, t.Unknown()])),
})

export const BackupVaultEventSchema = t.UnionEnum(
  [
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
  ],
  { default: undefined },
)

export const BackupVaultEventsSchema = t.Array(BackupVaultEventSchema)

export const GetBackupVaultNotificationsOutputSchema = t.Object({
  BackupVaultName: t.Optional(t.Intersect([BackupVaultNameSchema, t.Unknown()])),
  BackupVaultArn: t.Optional(t.Intersect([ARNSchema, t.Unknown()])),
  SNSTopicArn: t.Optional(t.Intersect([ARNSchema, t.Unknown()])),
  BackupVaultEvents: t.Optional(t.Intersect([BackupVaultEventsSchema, t.Unknown()])),
})

export const GetLegalHoldOutputSchema = t.Object({
  Title: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  Status: t.Optional(t.Intersect([LegalHoldStatusSchema, t.Unknown()])),
  Description: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  CancelDescription: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  LegalHoldId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  LegalHoldArn: t.Optional(t.Intersect([ARNSchema, t.Unknown()])),
  CreationDate: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  CancellationDate: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  RetainRecordUntil: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  RecoveryPointSelection: t.Optional(t.Intersect([RecoveryPointSelectionSchema, t.Unknown()])),
})

export const MetadataValueSchema = t.String()

export const MetadataSchema = t.Record(t.String(), MetadataValueSchema)

export const GetRecoveryPointRestoreMetadataOutputSchema = t.Object({
  BackupVaultArn: t.Optional(t.Intersect([ARNSchema, t.Unknown()])),
  RecoveryPointArn: t.Optional(t.Intersect([ARNSchema, t.Unknown()])),
  RestoreMetadata: t.Optional(t.Intersect([MetadataSchema, t.Unknown()])),
})

export const ResourceTypesSchema = t.Array(ResourceTypeSchema)

export const GetSupportedResourceTypesOutputSchema = t.Object({
  ResourceTypes: t.Optional(t.Intersect([ResourceTypesSchema, t.Unknown()])),
})

export const BackupJobSchema = t.Object(
  {
    AccountId: t.Optional(t.Intersect([AccountIdSchema, t.Unknown()])),
    BackupJobId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    BackupVaultName: t.Optional(t.Intersect([BackupVaultNameSchema, t.Unknown()])),
    BackupVaultArn: t.Optional(t.Intersect([ARNSchema, t.Unknown()])),
    RecoveryPointArn: t.Optional(t.Intersect([ARNSchema, t.Unknown()])),
    ResourceArn: t.Optional(t.Intersect([ARNSchema, t.Unknown()])),
    CreationDate: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    CompletionDate: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    State: t.Optional(t.Intersect([BackupJobStateSchema, t.Unknown()])),
    StatusMessage: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    PercentDone: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    BackupSizeInBytes: t.Optional(t.Intersect([LongSchema, t.Unknown()])),
    IamRoleArn: t.Optional(t.Intersect([IAMRoleArnSchema, t.Unknown()])),
    CreatedBy: t.Optional(t.Intersect([RecoveryPointCreatorSchema, t.Unknown()])),
    ExpectedCompletionDate: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    StartBy: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    ResourceType: t.Optional(t.Intersect([ResourceTypeSchema, t.Unknown()])),
    BytesTransferred: t.Optional(t.Intersect([LongSchema, t.Unknown()])),
    BackupOptions: t.Optional(t.Intersect([BackupOptionsSchema, t.Unknown()])),
    BackupType: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ParentJobId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    IsParent: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    ResourceName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'Contains detailed information about a backup job.' },
)

export const BackupJobsListSchema = t.Array(BackupJobSchema)

export const ListBackupJobsOutputSchema = t.Object({
  BackupJobs: t.Optional(t.Intersect([BackupJobsListSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const BackupPlanTemplatesListMemberSchema = t.Object(
  {
    BackupPlanTemplateId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    BackupPlanTemplateName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'An object specifying metadata associated with a backup plan template.' },
)

export const BackupPlanTemplatesListSchema = t.Array(BackupPlanTemplatesListMemberSchema)

export const ListBackupPlanTemplatesOutputSchema = t.Object({
  NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  BackupPlanTemplatesList: t.Optional(t.Intersect([BackupPlanTemplatesListSchema, t.Unknown()])),
})

export const BackupPlansListMemberSchema = t.Object(
  {
    BackupPlanArn: t.Optional(t.Intersect([ARNSchema, t.Unknown()])),
    BackupPlanId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    CreationDate: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    DeletionDate: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    VersionId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    BackupPlanName: t.Optional(t.Intersect([BackupPlanNameSchema, t.Unknown()])),
    CreatorRequestId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    LastExecutionDate: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    AdvancedBackupSettings: t.Optional(t.Intersect([AdvancedBackupSettingsSchema, t.Unknown()])),
  },
  { description: 'Contains metadata about a backup plan.' },
)

export const BackupPlanVersionsListSchema = t.Array(BackupPlansListMemberSchema)

export const ListBackupPlanVersionsOutputSchema = t.Object({
  NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  BackupPlanVersionsList: t.Optional(t.Intersect([BackupPlanVersionsListSchema, t.Unknown()])),
})

export const BackupPlansListSchema = t.Array(BackupPlansListMemberSchema)

export const ListBackupPlansOutputSchema = t.Object({
  NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  BackupPlansList: t.Optional(t.Intersect([BackupPlansListSchema, t.Unknown()])),
})

export const BackupSelectionsListMemberSchema = t.Object(
  {
    SelectionId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    SelectionName: t.Optional(t.Intersect([BackupSelectionNameSchema, t.Unknown()])),
    BackupPlanId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    CreationDate: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    CreatorRequestId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    IamRoleArn: t.Optional(t.Intersect([IAMRoleArnSchema, t.Unknown()])),
  },
  { description: 'Contains metadata about a <code>BackupSelection</code> object.' },
)

export const BackupSelectionsListSchema = t.Array(BackupSelectionsListMemberSchema)

export const ListBackupSelectionsOutputSchema = t.Object({
  NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  BackupSelectionsList: t.Optional(t.Intersect([BackupSelectionsListSchema, t.Unknown()])),
})

export const BackupVaultListMemberSchema = t.Object(
  {
    BackupVaultName: t.Optional(t.Intersect([BackupVaultNameSchema, t.Unknown()])),
    BackupVaultArn: t.Optional(t.Intersect([ARNSchema, t.Unknown()])),
    CreationDate: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    EncryptionKeyArn: t.Optional(t.Intersect([ARNSchema, t.Unknown()])),
    CreatorRequestId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    NumberOfRecoveryPoints: t.Optional(t.Intersect([Long2Schema, t.Unknown()])),
    Locked: t.Optional(t.Intersect([Boolean2Schema, t.Unknown()])),
    MinRetentionDays: t.Optional(t.Intersect([LongSchema, t.Unknown()])),
    MaxRetentionDays: t.Optional(t.Intersect([LongSchema, t.Unknown()])),
    LockDate: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  },
  { description: 'Contains metadata about a backup vault.' },
)

export const BackupVaultListSchema = t.Array(BackupVaultListMemberSchema)

export const ListBackupVaultsOutputSchema = t.Object({
  BackupVaultList: t.Optional(t.Intersect([BackupVaultListSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const CopyJobsListSchema = t.Array(CopyJobSchema)

export const ListCopyJobsOutputSchema = t.Object({
  CopyJobs: t.Optional(t.Intersect([CopyJobsListSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const FrameworkSchema = t.Object(
  {
    FrameworkName: t.Optional(t.Intersect([FrameworkNameSchema, t.Unknown()])),
    FrameworkArn: t.Optional(t.Intersect([ARNSchema, t.Unknown()])),
    FrameworkDescription: t.Optional(t.Intersect([FrameworkDescriptionSchema, t.Unknown()])),
    NumberOfControls: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    CreationTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    DeploymentStatus: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  {
    description:
      'Contains detailed information about a framework. Frameworks contain controls, which evaluate and report on your backup events and resources. Frameworks generate daily compliance results.',
  },
)

export const FrameworkListSchema = t.Array(FrameworkSchema)

export const ListFrameworksOutputSchema = t.Object({
  Frameworks: t.Optional(t.Intersect([FrameworkListSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const LegalHoldSchema = t.Object(
  {
    Title: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Status: t.Optional(t.Intersect([LegalHoldStatusSchema, t.Unknown()])),
    Description: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    LegalHoldId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    LegalHoldArn: t.Optional(t.Intersect([ARNSchema, t.Unknown()])),
    CreationDate: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    CancellationDate: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  },
  {
    description:
      'A legal hold is an administrative tool that helps prevent backups from being deleted while under a hold. While the hold is in place, backups under a hold cannot be deleted and lifecycle policies that would alter the backup status (such as transition to cold storage) are delayed until the legal hold is removed. A backup can have more than one legal hold. Legal holds are applied to one or more backups (also known as recovery points). These backups can be filtered by resource types and by resource IDs.',
  },
)

export const LegalHoldsListSchema = t.Array(LegalHoldSchema)

export const ListLegalHoldsOutputSchema = t.Object({
  NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  LegalHolds: t.Optional(t.Intersect([LegalHoldsListSchema, t.Unknown()])),
})

export const ProtectedResourceSchema = t.Object(
  {
    ResourceArn: t.Optional(t.Intersect([ARNSchema, t.Unknown()])),
    ResourceType: t.Optional(t.Intersect([ResourceTypeSchema, t.Unknown()])),
    LastBackupTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    ResourceName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'A structure that contains information about a backed-up resource.' },
)

export const ProtectedResourcesListSchema = t.Array(ProtectedResourceSchema)

export const ListProtectedResourcesOutputSchema = t.Object({
  Results: t.Optional(t.Intersect([ProtectedResourcesListSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const RecoveryPointByBackupVaultSchema = t.Object(
  {
    RecoveryPointArn: t.Optional(t.Intersect([ARNSchema, t.Unknown()])),
    BackupVaultName: t.Optional(t.Intersect([BackupVaultNameSchema, t.Unknown()])),
    BackupVaultArn: t.Optional(t.Intersect([ARNSchema, t.Unknown()])),
    SourceBackupVaultArn: t.Optional(t.Intersect([ARNSchema, t.Unknown()])),
    ResourceArn: t.Optional(t.Intersect([ARNSchema, t.Unknown()])),
    ResourceType: t.Optional(t.Intersect([ResourceTypeSchema, t.Unknown()])),
    CreatedBy: t.Optional(t.Intersect([RecoveryPointCreatorSchema, t.Unknown()])),
    IamRoleArn: t.Optional(t.Intersect([IAMRoleArnSchema, t.Unknown()])),
    Status: t.Optional(t.Intersect([RecoveryPointStatusSchema, t.Unknown()])),
    StatusMessage: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    CreationDate: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    CompletionDate: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    BackupSizeInBytes: t.Optional(t.Intersect([LongSchema, t.Unknown()])),
    CalculatedLifecycle: t.Optional(t.Intersect([CalculatedLifecycleSchema, t.Unknown()])),
    Lifecycle: t.Optional(t.Intersect([LifecycleSchema, t.Unknown()])),
    EncryptionKeyArn: t.Optional(t.Intersect([ARNSchema, t.Unknown()])),
    IsEncrypted: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    LastRestoreTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    ParentRecoveryPointArn: t.Optional(t.Intersect([ARNSchema, t.Unknown()])),
    CompositeMemberIdentifier: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    IsParent: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    ResourceName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  {
    description:
      'Contains detailed information about the recovery points stored in a backup vault.',
  },
)

export const RecoveryPointByBackupVaultListSchema = t.Array(RecoveryPointByBackupVaultSchema)

export const ListRecoveryPointsByBackupVaultOutputSchema = t.Object({
  NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  RecoveryPoints: t.Optional(t.Intersect([RecoveryPointByBackupVaultListSchema, t.Unknown()])),
})

export const RecoveryPointMemberSchema = t.Object(
  { RecoveryPointArn: t.Optional(t.Intersect([ARNSchema, t.Unknown()])) },
  {
    description:
      'This is a recovery point which is a child (nested) recovery point of a parent (composite) recovery point. These recovery points can be disassociated from their parent (composite) recovery point, in which case they will no longer be a member.',
  },
)

export const RecoveryPointsListSchema = t.Array(RecoveryPointMemberSchema)

export const ListRecoveryPointsByLegalHoldOutputSchema = t.Object({
  RecoveryPoints: t.Optional(t.Intersect([RecoveryPointsListSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const RecoveryPointByResourceSchema = t.Object(
  {
    RecoveryPointArn: t.Optional(t.Intersect([ARNSchema, t.Unknown()])),
    CreationDate: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    Status: t.Optional(t.Intersect([RecoveryPointStatusSchema, t.Unknown()])),
    StatusMessage: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    EncryptionKeyArn: t.Optional(t.Intersect([ARNSchema, t.Unknown()])),
    BackupSizeBytes: t.Optional(t.Intersect([LongSchema, t.Unknown()])),
    BackupVaultName: t.Optional(t.Intersect([BackupVaultNameSchema, t.Unknown()])),
    IsParent: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    ParentRecoveryPointArn: t.Optional(t.Intersect([ARNSchema, t.Unknown()])),
    ResourceName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'Contains detailed information about a saved recovery point.' },
)

export const RecoveryPointByResourceListSchema = t.Array(RecoveryPointByResourceSchema)

export const ListRecoveryPointsByResourceOutputSchema = t.Object({
  NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  RecoveryPoints: t.Optional(t.Intersect([RecoveryPointByResourceListSchema, t.Unknown()])),
})

export const ReportJobListSchema = t.Array(ReportJobSchema)

export const ListReportJobsOutputSchema = t.Object({
  ReportJobs: t.Optional(t.Intersect([ReportJobListSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const ReportPlanListSchema = t.Array(ReportPlanSchema)

export const ListReportPlansOutputSchema = t.Object({
  ReportPlans: t.Optional(t.Intersect([ReportPlanListSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const RestoreJobsListMemberSchema = t.Object(
  {
    AccountId: t.Optional(t.Intersect([AccountIdSchema, t.Unknown()])),
    RestoreJobId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    RecoveryPointArn: t.Optional(t.Intersect([ARNSchema, t.Unknown()])),
    CreationDate: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    CompletionDate: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    Status: t.Optional(t.Intersect([RestoreJobStatusSchema, t.Unknown()])),
    StatusMessage: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    PercentDone: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    BackupSizeInBytes: t.Optional(t.Intersect([LongSchema, t.Unknown()])),
    IamRoleArn: t.Optional(t.Intersect([IAMRoleArnSchema, t.Unknown()])),
    ExpectedCompletionTimeMinutes: t.Optional(t.Intersect([LongSchema, t.Unknown()])),
    CreatedResourceArn: t.Optional(t.Intersect([ARNSchema, t.Unknown()])),
    ResourceType: t.Optional(t.Intersect([ResourceTypeSchema, t.Unknown()])),
  },
  { description: 'Contains metadata about a restore job.' },
)

export const RestoreJobsListSchema = t.Array(RestoreJobsListMemberSchema)

export const ListRestoreJobsOutputSchema = t.Object({
  RestoreJobs: t.Optional(t.Intersect([RestoreJobsListSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const ListTagsOutputSchema = t.Object({
  NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  Tags: t.Optional(t.Intersect([TagsSchema, t.Unknown()])),
})

export const StartBackupJobOutputSchema = t.Object({
  BackupJobId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  RecoveryPointArn: t.Optional(t.Intersect([ARNSchema, t.Unknown()])),
  CreationDate: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  IsParent: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
})

export const StartCopyJobOutputSchema = t.Object({
  CopyJobId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  CreationDate: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  IsParent: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
})

export const StartReportJobOutputSchema = t.Object({
  ReportJobId: t.Optional(t.Intersect([ReportJobIdSchema, t.Unknown()])),
})

export const RestoreJobIdSchema = t.String()

export const StartRestoreJobOutputSchema = t.Object({
  RestoreJobId: t.Optional(t.Intersect([RestoreJobIdSchema, t.Unknown()])),
})

export const UpdateBackupPlanOutputSchema = t.Object({
  BackupPlanId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  BackupPlanArn: t.Optional(t.Intersect([ARNSchema, t.Unknown()])),
  CreationDate: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  VersionId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  AdvancedBackupSettings: t.Optional(t.Intersect([AdvancedBackupSettingsSchema, t.Unknown()])),
})

export const UpdateFrameworkOutputSchema = t.Object({
  FrameworkName: t.Optional(t.Intersect([FrameworkNameSchema, t.Unknown()])),
  FrameworkArn: t.Optional(t.Intersect([ARNSchema, t.Unknown()])),
  CreationTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
})

export const UpdateRecoveryPointLifecycleOutputSchema = t.Object({
  BackupVaultArn: t.Optional(t.Intersect([ARNSchema, t.Unknown()])),
  RecoveryPointArn: t.Optional(t.Intersect([ARNSchema, t.Unknown()])),
  Lifecycle: t.Optional(t.Intersect([LifecycleSchema, t.Unknown()])),
  CalculatedLifecycle: t.Optional(t.Intersect([CalculatedLifecycleSchema, t.Unknown()])),
})

export const UpdateReportPlanOutputSchema = t.Object({
  ReportPlanName: t.Optional(t.Intersect([ReportPlanNameSchema, t.Unknown()])),
  ReportPlanArn: t.Optional(t.Intersect([ARNSchema, t.Unknown()])),
  CreationTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
})

export const BackupOptionKeySchema = t.String({ pattern: '^[a-zA-Z0-9\\-\\_\\.]{1,50}$' })

export const BackupPlanInputSchema = t.Object(
  {
    BackupPlanName: t.Intersect([BackupPlanNameSchema, t.Unknown()]),
    Rules: t.Intersect([BackupRulesInputSchema, t.Unknown()]),
    AdvancedBackupSettings: t.Optional(t.Intersect([AdvancedBackupSettingsSchema, t.Unknown()])),
  },
  {
    description:
      'Contains an optional backup plan display name and an array of <code>BackupRule</code> objects, each of which specifies a backup rule. Each rule in a backup plan is a separate scheduled task. ',
  },
)

export const CancelLegalHoldInputSchema = t.Object({}, { title: 'CancelLegalHoldInput' })

export const CreateBackupPlanInputSchema = t.Object(
  {
    BackupPlan: t.Intersect([BackupPlanInputSchema, t.Unknown()]),
    BackupPlanTags: t.Optional(t.Intersect([TagsSchema, t.Unknown()])),
    CreatorRequestId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { title: 'CreateBackupPlanInput' },
)

export const CreateBackupSelectionInputSchema = t.Object(
  {
    BackupSelection: t.Intersect([BackupSelectionSchema, t.Unknown()]),
    CreatorRequestId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { title: 'CreateBackupSelectionInput' },
)

export const CreateBackupVaultInputSchema = t.Object(
  {
    BackupVaultTags: t.Optional(t.Intersect([TagsSchema, t.Unknown()])),
    EncryptionKeyArn: t.Optional(t.Intersect([ARNSchema, t.Unknown()])),
    CreatorRequestId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { title: 'CreateBackupVaultInput' },
)

export const CreateFrameworkInputSchema = t.Object(
  {
    FrameworkName: t.Intersect([FrameworkNameSchema, t.Unknown()]),
    FrameworkDescription: t.Optional(t.Intersect([FrameworkDescriptionSchema, t.Unknown()])),
    FrameworkControls: t.Intersect([FrameworkControlsSchema, t.Unknown()]),
    IdempotencyToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    FrameworkTags: t.Optional(t.Intersect([StringMapSchema, t.Unknown()])),
  },
  { title: 'CreateFrameworkInput' },
)

export const CreateLegalHoldInputSchema = t.Object(
  {
    Title: t.Intersect([StringSchema, t.Unknown()]),
    Description: t.Intersect([StringSchema, t.Unknown()]),
    IdempotencyToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    RecoveryPointSelection: t.Optional(t.Intersect([RecoveryPointSelectionSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagsSchema, t.Unknown()])),
  },
  { title: 'CreateLegalHoldInput' },
)

export const CreateReportPlanInputSchema = t.Object(
  {
    ReportPlanName: t.Intersect([ReportPlanNameSchema, t.Unknown()]),
    ReportPlanDescription: t.Optional(t.Intersect([ReportPlanDescriptionSchema, t.Unknown()])),
    ReportDeliveryChannel: t.Intersect([ReportDeliveryChannelSchema, t.Unknown()]),
    ReportSetting: t.Intersect([ReportSettingSchema, t.Unknown()]),
    ReportPlanTags: t.Optional(t.Intersect([StringMapSchema, t.Unknown()])),
    IdempotencyToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { title: 'CreateReportPlanInput' },
)

export const DeleteBackupPlanInputSchema = t.Object({}, { title: 'DeleteBackupPlanInput' })

export const DeleteBackupSelectionInputSchema = t.Object(
  {},
  { title: 'DeleteBackupSelectionInput' },
)

export const DeleteBackupVaultAccessPolicyInputSchema = t.Object(
  {},
  { title: 'DeleteBackupVaultAccessPolicyInput' },
)

export const DeleteBackupVaultInputSchema = t.Object({}, { title: 'DeleteBackupVaultInput' })

export const DeleteBackupVaultLockConfigurationInputSchema = t.Object(
  {},
  { title: 'DeleteBackupVaultLockConfigurationInput' },
)

export const DeleteBackupVaultNotificationsInputSchema = t.Object(
  {},
  { title: 'DeleteBackupVaultNotificationsInput' },
)

export const DeleteFrameworkInputSchema = t.Object({}, { title: 'DeleteFrameworkInput' })

export const DeleteRecoveryPointInputSchema = t.Object({}, { title: 'DeleteRecoveryPointInput' })

export const DeleteReportPlanInputSchema = t.Object({}, { title: 'DeleteReportPlanInput' })

export const DescribeBackupJobInputSchema = t.Object({}, { title: 'DescribeBackupJobInput' })

export const DescribeBackupVaultInputSchema = t.Object({}, { title: 'DescribeBackupVaultInput' })

export const DescribeCopyJobInputSchema = t.Object({}, { title: 'DescribeCopyJobInput' })

export const DescribeFrameworkInputSchema = t.Object({}, { title: 'DescribeFrameworkInput' })

export const DescribeGlobalSettingsInputSchema = t.Object(
  {},
  { title: 'DescribeGlobalSettingsInput' },
)

export const DescribeProtectedResourceInputSchema = t.Object(
  {},
  { title: 'DescribeProtectedResourceInput' },
)

export const DescribeRecoveryPointInputSchema = t.Object(
  {},
  { title: 'DescribeRecoveryPointInput' },
)

export const DescribeRegionSettingsInputSchema = t.Object(
  {},
  { title: 'DescribeRegionSettingsInput' },
)

export const DescribeReportJobInputSchema = t.Object({}, { title: 'DescribeReportJobInput' })

export const DescribeReportPlanInputSchema = t.Object({}, { title: 'DescribeReportPlanInput' })

export const DescribeRestoreJobInputSchema = t.Object({}, { title: 'DescribeRestoreJobInput' })

export const DisassociateRecoveryPointFromParentInputSchema = t.Object(
  {},
  { title: 'DisassociateRecoveryPointFromParentInput' },
)

export const DisassociateRecoveryPointInputSchema = t.Object(
  {},
  { title: 'DisassociateRecoveryPointInput' },
)

export const ExportBackupPlanTemplateInputSchema = t.Object(
  {},
  { title: 'ExportBackupPlanTemplateInput' },
)

export const GetBackupPlanFromJSONInputSchema = t.Object(
  { BackupPlanTemplateJson: t.Intersect([StringSchema, t.Unknown()]) },
  { title: 'GetBackupPlanFromJSONInput' },
)

export const GetBackupPlanFromTemplateInputSchema = t.Object(
  {},
  { title: 'GetBackupPlanFromTemplateInput' },
)

export const GetBackupPlanInputSchema = t.Object({}, { title: 'GetBackupPlanInput' })

export const GetBackupSelectionInputSchema = t.Object({}, { title: 'GetBackupSelectionInput' })

export const GetBackupVaultAccessPolicyInputSchema = t.Object(
  {},
  { title: 'GetBackupVaultAccessPolicyInput' },
)

export const GetBackupVaultNotificationsInputSchema = t.Object(
  {},
  { title: 'GetBackupVaultNotificationsInput' },
)

export const GetLegalHoldInputSchema = t.Object({}, { title: 'GetLegalHoldInput' })

export const GetRecoveryPointRestoreMetadataInputSchema = t.Object(
  {},
  { title: 'GetRecoveryPointRestoreMetadataInput' },
)

export const GlobalSettingsNameSchema = t.String()

export const MaxResultsSchema = t.Integer({ minimum: 1, maximum: 1000 })

export const ListBackupJobsInputSchema = t.Object({}, { title: 'ListBackupJobsInput' })

export const ListBackupPlanTemplatesInputSchema = t.Object(
  {},
  { title: 'ListBackupPlanTemplatesInput' },
)

export const ListBackupPlanVersionsInputSchema = t.Object(
  {},
  { title: 'ListBackupPlanVersionsInput' },
)

export const ListBackupPlansInputSchema = t.Object({}, { title: 'ListBackupPlansInput' })

export const ListBackupSelectionsInputSchema = t.Object({}, { title: 'ListBackupSelectionsInput' })

export const ListBackupVaultsInputSchema = t.Object({}, { title: 'ListBackupVaultsInput' })

export const ListCopyJobsInputSchema = t.Object({}, { title: 'ListCopyJobsInput' })

export const MaxFrameworkInputsSchema = t.Integer({ minimum: 1, maximum: 1000 })

export const ListFrameworksInputSchema = t.Object({}, { title: 'ListFrameworksInput' })

export const ListLegalHoldsInputSchema = t.Object({}, { title: 'ListLegalHoldsInput' })

export const ListProtectedResourcesInputSchema = t.Object(
  {},
  { title: 'ListProtectedResourcesInput' },
)

export const ListRecoveryPointsByBackupVaultInputSchema = t.Object(
  {},
  { title: 'ListRecoveryPointsByBackupVaultInput' },
)

export const ListRecoveryPointsByLegalHoldInputSchema = t.Object(
  {},
  { title: 'ListRecoveryPointsByLegalHoldInput' },
)

export const ListRecoveryPointsByResourceInputSchema = t.Object(
  {},
  { title: 'ListRecoveryPointsByResourceInput' },
)

export const ListReportJobsInputSchema = t.Object({}, { title: 'ListReportJobsInput' })

export const ListReportPlansInputSchema = t.Object({}, { title: 'ListReportPlansInput' })

export const ListRestoreJobsInputSchema = t.Object({}, { title: 'ListRestoreJobsInput' })

export const ListTagsInputSchema = t.Object({}, { title: 'ListTagsInput' })

export const MetadataKeySchema = t.String()

export const PutBackupVaultAccessPolicyInputSchema = t.Object(
  { Policy: t.Optional(t.Intersect([IAMPolicySchema, t.Unknown()])) },
  { title: 'PutBackupVaultAccessPolicyInput' },
)

export const PutBackupVaultLockConfigurationInputSchema = t.Object(
  {
    MinRetentionDays: t.Optional(t.Intersect([LongSchema, t.Unknown()])),
    MaxRetentionDays: t.Optional(t.Intersect([LongSchema, t.Unknown()])),
    ChangeableForDays: t.Optional(t.Intersect([LongSchema, t.Unknown()])),
  },
  { title: 'PutBackupVaultLockConfigurationInput' },
)

export const PutBackupVaultNotificationsInputSchema = t.Object(
  {
    SNSTopicArn: t.Intersect([ARNSchema, t.Unknown()]),
    BackupVaultEvents: t.Intersect([BackupVaultEventsSchema, t.Unknown()]),
  },
  { title: 'PutBackupVaultNotificationsInput' },
)

export const StartBackupJobInputSchema = t.Object(
  {
    BackupVaultName: t.Intersect([BackupVaultNameSchema, t.Unknown()]),
    ResourceArn: t.Intersect([ARNSchema, t.Unknown()]),
    IamRoleArn: t.Intersect([IAMRoleArnSchema, t.Unknown()]),
    IdempotencyToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    StartWindowMinutes: t.Optional(t.Intersect([WindowMinutesSchema, t.Unknown()])),
    CompleteWindowMinutes: t.Optional(t.Intersect([WindowMinutesSchema, t.Unknown()])),
    Lifecycle: t.Optional(t.Intersect([LifecycleSchema, t.Unknown()])),
    RecoveryPointTags: t.Optional(t.Intersect([TagsSchema, t.Unknown()])),
    BackupOptions: t.Optional(t.Intersect([BackupOptionsSchema, t.Unknown()])),
  },
  { title: 'StartBackupJobInput' },
)

export const StartCopyJobInputSchema = t.Object(
  {
    RecoveryPointArn: t.Intersect([ARNSchema, t.Unknown()]),
    SourceBackupVaultName: t.Intersect([BackupVaultNameSchema, t.Unknown()]),
    DestinationBackupVaultArn: t.Intersect([ARNSchema, t.Unknown()]),
    IamRoleArn: t.Intersect([IAMRoleArnSchema, t.Unknown()]),
    IdempotencyToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Lifecycle: t.Optional(LifecycleSchema),
  },
  { title: 'StartCopyJobInput' },
)

export const StartReportJobInputSchema = t.Object(
  { IdempotencyToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])) },
  { title: 'StartReportJobInput' },
)

export const StartRestoreJobInputSchema = t.Object(
  {
    RecoveryPointArn: t.Intersect([ARNSchema, t.Unknown()]),
    Metadata: t.Intersect([MetadataSchema, t.Unknown()]),
    IamRoleArn: t.Optional(t.Intersect([IAMRoleArnSchema, t.Unknown()])),
    IdempotencyToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ResourceType: t.Optional(t.Intersect([ResourceTypeSchema, t.Unknown()])),
  },
  { title: 'StartRestoreJobInput' },
)

export const StopBackupJobInputSchema = t.Object({}, { title: 'StopBackupJobInput' })

export const TagKeySchema = t.String()

export const TagKeyListSchema = t.Array(StringSchema)

export const TagResourceInputSchema = t.Object(
  { Tags: t.Intersect([TagsSchema, t.Unknown()]) },
  { title: 'TagResourceInput' },
)

export const UntagResourceInputSchema = t.Object(
  { TagKeyList: t.Intersect([TagKeyListSchema, t.Unknown()]) },
  { title: 'UntagResourceInput' },
)

export const UpdateBackupPlanInputSchema = t.Object(
  { BackupPlan: t.Intersect([BackupPlanInputSchema, t.Unknown()]) },
  { title: 'UpdateBackupPlanInput' },
)

export const UpdateFrameworkInputSchema = t.Object(
  {
    FrameworkDescription: t.Optional(t.Intersect([FrameworkDescriptionSchema, t.Unknown()])),
    FrameworkControls: t.Optional(t.Intersect([FrameworkControlsSchema, t.Unknown()])),
    IdempotencyToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { title: 'UpdateFrameworkInput' },
)

export const UpdateGlobalSettingsInputSchema = t.Object(
  { GlobalSettings: t.Optional(t.Intersect([GlobalSettingsSchema, t.Unknown()])) },
  { title: 'UpdateGlobalSettingsInput' },
)

export const UpdateRecoveryPointLifecycleInputSchema = t.Object(
  { Lifecycle: t.Optional(t.Intersect([LifecycleSchema, t.Unknown()])) },
  { title: 'UpdateRecoveryPointLifecycleInput' },
)

export const UpdateRegionSettingsInputSchema = t.Object(
  {
    ResourceTypeOptInPreference: t.Optional(
      t.Intersect([ResourceTypeOptInPreferenceSchema, t.Unknown()]),
    ),
    ResourceTypeManagementPreference: t.Optional(
      t.Intersect([ResourceTypeManagementPreferenceSchema, t.Unknown()]),
    ),
  },
  { title: 'UpdateRegionSettingsInput' },
)

export const UpdateReportPlanInputSchema = t.Object(
  {
    ReportPlanDescription: t.Optional(t.Intersect([ReportPlanDescriptionSchema, t.Unknown()])),
    ReportDeliveryChannel: t.Optional(t.Intersect([ReportDeliveryChannelSchema, t.Unknown()])),
    ReportSetting: t.Optional(t.Intersect([ReportSettingSchema, t.Unknown()])),
    IdempotencyToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { title: 'UpdateReportPlanInput' },
)
