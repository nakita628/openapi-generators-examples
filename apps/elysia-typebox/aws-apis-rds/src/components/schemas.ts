import { t } from 'elysia'

export const DBClusterNotFoundFaultSchema = t.Unknown()

export const DBClusterRoleAlreadyExistsFaultSchema = t.Unknown()

export const InvalidDBClusterStateFaultSchema = t.Unknown()

export const DBClusterRoleQuotaExceededFaultSchema = t.Unknown()

export const DBInstanceNotFoundFaultSchema = t.Unknown()

export const DBInstanceRoleAlreadyExistsFaultSchema = t.Unknown()

export const InvalidDBInstanceStateFaultSchema = t.Unknown()

export const DBInstanceRoleQuotaExceededFaultSchema = t.Unknown()

export const StringSchema = t.String()

export const SourceIdsListSchema = t.Array(t.Intersect([StringSchema, t.Unknown()]))

export const EventCategoriesListSchema = t.Array(t.Intersect([StringSchema, t.Unknown()]))

export const BooleanSchema = t.Boolean()

export const EventSubscriptionSchema = t.Object(
  {
    CustomerAwsId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    CustSubscriptionId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    SnsTopicArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Status: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    SubscriptionCreationTime: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    SourceType: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    SourceIdsList: t.Optional(t.Intersect([SourceIdsListSchema, t.Unknown()])),
    EventCategoriesList: t.Optional(t.Intersect([EventCategoriesListSchema, t.Unknown()])),
    Enabled: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    EventSubscriptionArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  {
    description:
      'Contains the results of a successful invocation of the <code>DescribeEventSubscriptions</code> action.',
  },
)

export const AddSourceIdentifierToSubscriptionResultSchema = t.Object({
  EventSubscription: t.Optional(EventSubscriptionSchema),
})

export const SubscriptionNotFoundFaultSchema = t.Unknown()

export const SourceNotFoundFaultSchema = t.Unknown()

export const TagSchema = t.Object(
  {
    Key: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Value: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  {
    description:
      '<p>Metadata assigned to an Amazon RDS resource consisting of a key-value pair.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_Tagging.html">Tagging Amazon RDS Resources</a> in the <i>Amazon RDS User Guide.</i> </p>',
  },
)

export const DBSnapshotNotFoundFaultSchema = t.Unknown()

export const DBProxyNotFoundFaultSchema = t.Unknown()

export const DBProxyTargetGroupNotFoundFaultSchema = t.Unknown()

export const BlueGreenDeploymentNotFoundFaultSchema = t.Unknown()

export const TStampSchema = t.Date()

export const PendingMaintenanceActionSchema = t.Object(
  {
    Action: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    AutoAppliedAfterDate: t.Optional(t.Intersect([TStampSchema, t.Unknown()])),
    ForcedApplyDate: t.Optional(t.Intersect([TStampSchema, t.Unknown()])),
    OptInStatus: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    CurrentApplyDate: t.Optional(t.Intersect([TStampSchema, t.Unknown()])),
    Description: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'Provides information about a pending maintenance action for a resource.' },
)

export const PendingMaintenanceActionDetailsSchema = t.Array(
  t.Intersect([PendingMaintenanceActionSchema, t.Unknown()]),
)

export const ResourcePendingMaintenanceActionsSchema = t.Object(
  {
    ResourceIdentifier: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    PendingMaintenanceActionDetails: t.Optional(
      t.Intersect([PendingMaintenanceActionDetailsSchema, t.Unknown()]),
    ),
  },
  { description: 'Describes the pending maintenance actions for a resource.' },
)

export const ApplyPendingMaintenanceActionResultSchema = t.Object({
  ResourcePendingMaintenanceActions: t.Optional(ResourcePendingMaintenanceActionsSchema),
})

export const ResourceNotFoundFaultSchema = t.Unknown()

export const EC2SecurityGroupSchema = t.Object(
  {
    Status: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    EC2SecurityGroupName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    EC2SecurityGroupId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    EC2SecurityGroupOwnerId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  {
    description:
      '<p>This data type is used as a response element in the following actions:</p> <ul> <li> <p> <code>AuthorizeDBSecurityGroupIngress</code> </p> </li> <li> <p> <code>DescribeDBSecurityGroups</code> </p> </li> <li> <p> <code>RevokeDBSecurityGroupIngress</code> </p> </li> </ul>',
  },
)

export const EC2SecurityGroupListSchema = t.Array(
  t.Intersect([EC2SecurityGroupSchema, t.Unknown()]),
)

export const IPRangeSchema = t.Object(
  {
    Status: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    CIDRIP: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  {
    description:
      'This data type is used as a response element in the <code>DescribeDBSecurityGroups</code> action.',
  },
)

export const IPRangeListSchema = t.Array(t.Intersect([IPRangeSchema, t.Unknown()]))

export const DBSecurityGroupSchema = t.Object(
  {
    OwnerId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    DBSecurityGroupName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    DBSecurityGroupDescription: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    VpcId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    EC2SecurityGroups: t.Optional(t.Intersect([EC2SecurityGroupListSchema, t.Unknown()])),
    IPRanges: t.Optional(t.Intersect([IPRangeListSchema, t.Unknown()])),
    DBSecurityGroupArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  {
    description:
      '<p>Contains the details for an Amazon RDS DB security group.</p> <p>This data type is used as a response element in the <code>DescribeDBSecurityGroups</code> action.</p>',
  },
)

export const AuthorizeDBSecurityGroupIngressResultSchema = t.Object({
  DBSecurityGroup: t.Optional(DBSecurityGroupSchema),
})

export const DBSecurityGroupNotFoundFaultSchema = t.Unknown()

export const InvalidDBSecurityGroupStateFaultSchema = t.Unknown()

export const AuthorizationAlreadyExistsFaultSchema = t.Unknown()

export const AuthorizationQuotaExceededFaultSchema = t.Unknown()

export const DBClusterBacktrackSchema = t.Object(
  {
    DBClusterIdentifier: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    BacktrackIdentifier: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    BacktrackTo: t.Optional(t.Intersect([TStampSchema, t.Unknown()])),
    BacktrackedFrom: t.Optional(t.Intersect([TStampSchema, t.Unknown()])),
    BacktrackRequestCreationTime: t.Optional(t.Intersect([TStampSchema, t.Unknown()])),
    Status: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  {
    description:
      'This data type is used as a response element in the <code>DescribeDBClusterBacktracks</code> action.',
  },
)

export const StringListSchema = t.Array(StringSchema)

export const IntegerSchema = t.Integer({ maximum: 9007199254740991 })

export const ExportSourceTypeSchema = t.UnionEnum(['SNAPSHOT', 'CLUSTER'], { default: undefined })

export const ExportTaskSchema = t.Object(
  {
    ExportTaskIdentifier: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    SourceArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ExportOnly: t.Optional(t.Intersect([StringListSchema, t.Unknown()])),
    SnapshotTime: t.Optional(t.Intersect([TStampSchema, t.Unknown()])),
    TaskStartTime: t.Optional(t.Intersect([TStampSchema, t.Unknown()])),
    TaskEndTime: t.Optional(t.Intersect([TStampSchema, t.Unknown()])),
    S3Bucket: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    S3Prefix: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    IamRoleArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    KmsKeyId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Status: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    PercentProgress: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    TotalExtractedDataInGB: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    FailureCause: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    WarningMessage: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    SourceType: t.Optional(t.Intersect([ExportSourceTypeSchema, t.Unknown()])),
  },
  {
    description:
      '<p>Contains the details of a snapshot or cluster export to Amazon S3.</p> <p>This data type is used as a response element in the <code>DescribeExportTasks</code> action.</p>',
  },
)

export const ExportTaskNotFoundFaultSchema = t.Unknown()

export const InvalidExportTaskStateFaultSchema = t.Unknown()

export const DBClusterParameterGroupSchema = t.Object(
  {
    DBClusterParameterGroupName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    DBParameterGroupFamily: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Description: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    DBClusterParameterGroupArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  {
    description:
      '<p>Contains the details of an Amazon RDS DB cluster parameter group.</p> <p>This data type is used as a response element in the <code>DescribeDBClusterParameterGroups</code> action.</p>',
  },
)

export const CopyDBClusterParameterGroupResultSchema = t.Object({
  DBClusterParameterGroup: t.Optional(DBClusterParameterGroupSchema),
})

export const DBParameterGroupNotFoundFaultSchema = t.Unknown()

export const DBParameterGroupQuotaExceededFaultSchema = t.Unknown()

export const DBParameterGroupAlreadyExistsFaultSchema = t.Unknown()

export const AvailabilityZonesSchema = t.Array(t.Intersect([StringSchema, t.Unknown()]))

export const TagListSchema = t.Array(t.Intersect([TagSchema, t.Unknown()]), {
  description:
    'A list of tags. For more information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_Tagging.html">Tagging Amazon RDS Resources</a> in the <i>Amazon RDS User Guide.</i> ',
})

export const DBClusterSnapshotSchema = t.Object(
  {
    AvailabilityZones: t.Optional(t.Intersect([AvailabilityZonesSchema, t.Unknown()])),
    DBClusterSnapshotIdentifier: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    DBClusterIdentifier: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    SnapshotCreateTime: t.Optional(t.Intersect([TStampSchema, t.Unknown()])),
    Engine: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    EngineMode: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    AllocatedStorage: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    Status: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Port: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    VpcId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ClusterCreateTime: t.Optional(t.Intersect([TStampSchema, t.Unknown()])),
    MasterUsername: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    EngineVersion: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    LicenseModel: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    SnapshotType: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    PercentProgress: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    StorageEncrypted: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    KmsKeyId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    DBClusterSnapshotArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    SourceDBClusterSnapshotArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    IAMDatabaseAuthenticationEnabled: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    TagList: t.Optional(TagListSchema),
    DBSystemId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    StorageType: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    DbClusterResourceId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  {
    description:
      '<p>Contains the details for an Amazon RDS DB cluster snapshot</p> <p>This data type is used as a response element in the <code>DescribeDBClusterSnapshots</code> action.</p>',
  },
)

export const CopyDBClusterSnapshotResultSchema = t.Object({
  DBClusterSnapshot: t.Optional(DBClusterSnapshotSchema),
})

export const DBClusterSnapshotAlreadyExistsFaultSchema = t.Unknown()

export const DBClusterSnapshotNotFoundFaultSchema = t.Unknown()

export const InvalidDBClusterSnapshotStateFaultSchema = t.Unknown()

export const SnapshotQuotaExceededFaultSchema = t.Unknown()

export const KMSKeyNotAccessibleFaultSchema = t.Unknown()

export const DBParameterGroupSchema = t.Object(
  {
    DBParameterGroupName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    DBParameterGroupFamily: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Description: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    DBParameterGroupArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  {
    description:
      '<p>Contains the details of an Amazon RDS DB parameter group.</p> <p>This data type is used as a response element in the <code>DescribeDBParameterGroups</code> action.</p>',
  },
)

export const CopyDBParameterGroupResultSchema = t.Object({
  DBParameterGroup: t.Optional(DBParameterGroupSchema),
})

export const IntegerOptionalSchema = t.Integer({ maximum: 9007199254740991 })

export const ProcessorFeatureSchema = t.Object(
  {
    Name: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Value: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  {
    description:
      '<p>Contains the processor features of a DB instance class.</p> <p>To specify the number of CPU cores, use the <code>coreCount</code> feature name for the <code>Name</code> parameter. To specify the number of threads per core, use the <code>threadsPerCore</code> feature name for the <code>Name</code> parameter.</p> <p>You can set the processor features of the DB instance class for a DB instance when you call one of the following actions:</p> <ul> <li> <p> <code>CreateDBInstance</code> </p> </li> <li> <p> <code>ModifyDBInstance</code> </p> </li> <li> <p> <code>RestoreDBInstanceFromDBSnapshot</code> </p> </li> <li> <p> <code>RestoreDBInstanceFromS3</code> </p> </li> <li> <p> <code>RestoreDBInstanceToPointInTime</code> </p> </li> </ul> <p>You can view the valid processor values for a particular instance class by calling the <code>DescribeOrderableDBInstanceOptions</code> action and specifying the instance class for the <code>DBInstanceClass</code> parameter.</p> <p>In addition, you can use the following actions for DB instance class processor information:</p> <ul> <li> <p> <code>DescribeDBInstances</code> </p> </li> <li> <p> <code>DescribeDBSnapshots</code> </p> </li> <li> <p> <code>DescribeValidDBInstanceModifications</code> </p> </li> </ul> <p>If you call <code>DescribeDBInstances</code>, <code>ProcessorFeature</code> returns non-null values only if the following conditions are met:</p> <ul> <li> <p>You are accessing an Oracle DB instance.</p> </li> <li> <p>Your Oracle DB instance class supports configuring the number of CPU cores and threads per core.</p> </li> <li> <p>The current number CPU cores and threads is set to a non-default value.</p> </li> </ul> <p>For more information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/Concepts.DBInstanceClass.html#USER_ConfigureProcessor">Configuring the Processor of the DB Instance Class</a> in the <i>Amazon RDS User Guide. </i> </p>',
  },
)

export const ProcessorFeatureListSchema = t.Array(
  t.Intersect([ProcessorFeatureSchema, t.Unknown()]),
)

export const DBSnapshotSchema = t.Object(
  {
    DBSnapshotIdentifier: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    DBInstanceIdentifier: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    SnapshotCreateTime: t.Optional(t.Intersect([TStampSchema, t.Unknown()])),
    Engine: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    AllocatedStorage: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    Status: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Port: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    AvailabilityZone: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    VpcId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    InstanceCreateTime: t.Optional(t.Intersect([TStampSchema, t.Unknown()])),
    MasterUsername: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    EngineVersion: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    LicenseModel: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    SnapshotType: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Iops: t.Optional(t.Intersect([IntegerOptionalSchema, t.Unknown()])),
    OptionGroupName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    PercentProgress: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    SourceRegion: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    SourceDBSnapshotIdentifier: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    StorageType: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    TdeCredentialArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Encrypted: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    KmsKeyId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    DBSnapshotArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Timezone: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    IAMDatabaseAuthenticationEnabled: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    ProcessorFeatures: t.Optional(t.Intersect([ProcessorFeatureListSchema, t.Unknown()])),
    DbiResourceId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    TagList: t.Optional(TagListSchema),
    OriginalSnapshotCreateTime: t.Optional(t.Intersect([TStampSchema, t.Unknown()])),
    SnapshotDatabaseTime: t.Optional(t.Intersect([TStampSchema, t.Unknown()])),
    SnapshotTarget: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    StorageThroughput: t.Optional(t.Intersect([IntegerOptionalSchema, t.Unknown()])),
    DBSystemId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  {
    description:
      '<p>Contains the details of an Amazon RDS DB snapshot.</p> <p>This data type is used as a response element in the <code>DescribeDBSnapshots</code> action.</p>',
  },
)

export const CopyDBSnapshotResultSchema = t.Object({ DBSnapshot: t.Optional(DBSnapshotSchema) })

export const DBSnapshotAlreadyExistsFaultSchema = t.Unknown()

export const InvalidDBSnapshotStateFaultSchema = t.Unknown()

export const CustomAvailabilityZoneNotFoundFaultSchema = t.Unknown()

export const OptionSettingSchema = t.Object(
  {
    Name: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Value: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    DefaultValue: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Description: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ApplyType: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    DataType: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    AllowedValues: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    IsModifiable: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    IsCollection: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  {
    description:
      'Option settings are the actual settings being applied or configured for that option. It is used when you modify an option group or describe option groups. For example, the NATIVE_NETWORK_ENCRYPTION option has a setting called SQLNET.ENCRYPTION_SERVER that can have several different values.',
  },
)

export const OptionSettingConfigurationListSchema = t.Array(
  t.Intersect([OptionSettingSchema, t.Unknown()]),
)

export const DBSecurityGroupMembershipSchema = t.Object(
  {
    DBSecurityGroupName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Status: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  {
    description:
      '<p>This data type is used as a response element in the following actions:</p> <ul> <li> <p> <code>ModifyDBInstance</code> </p> </li> <li> <p> <code>RebootDBInstance</code> </p> </li> <li> <p> <code>RestoreDBInstanceFromDBSnapshot</code> </p> </li> <li> <p> <code>RestoreDBInstanceToPointInTime</code> </p> </li> </ul>',
  },
)

export const DBSecurityGroupMembershipListSchema = t.Array(
  t.Intersect([DBSecurityGroupMembershipSchema, t.Unknown()]),
)

export const VpcSecurityGroupMembershipSchema = t.Object(
  {
    VpcSecurityGroupId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Status: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  {
    description:
      'This data type is used as a response element for queries on VPC security group membership.',
  },
)

export const VpcSecurityGroupMembershipListSchema = t.Array(
  t.Intersect([VpcSecurityGroupMembershipSchema, t.Unknown()]),
)

export const OptionSchema = t.Object(
  {
    OptionName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    OptionDescription: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Persistent: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    Permanent: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    Port: t.Optional(t.Intersect([IntegerOptionalSchema, t.Unknown()])),
    OptionVersion: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    OptionSettings: t.Optional(t.Intersect([OptionSettingConfigurationListSchema, t.Unknown()])),
    DBSecurityGroupMemberships: t.Optional(
      t.Intersect([DBSecurityGroupMembershipListSchema, t.Unknown()]),
    ),
    VpcSecurityGroupMemberships: t.Optional(
      t.Intersect([VpcSecurityGroupMembershipListSchema, t.Unknown()]),
    ),
  },
  { description: 'Option details.' },
)

export const OptionsListSchema = t.Array(t.Intersect([OptionSchema, t.Unknown()]))

export const OptionGroupSchema = t.Object(
  {
    OptionGroupName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    OptionGroupDescription: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    EngineName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    MajorEngineVersion: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Options: t.Optional(t.Intersect([OptionsListSchema, t.Unknown()])),
    AllowsVpcAndNonVpcInstanceMemberships: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    VpcId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    OptionGroupArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    SourceOptionGroup: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    SourceAccountId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    CopyTimestamp: t.Optional(t.Intersect([TStampSchema, t.Unknown()])),
  },
  { description: '<p/>' },
)

export const CopyOptionGroupResultSchema = t.Object({ OptionGroup: t.Optional(OptionGroupSchema) })

export const OptionGroupAlreadyExistsFaultSchema = t.Unknown()

export const OptionGroupNotFoundFaultSchema = t.Unknown()

export const OptionGroupQuotaExceededFaultSchema = t.Unknown()

export const BlueGreenDeploymentIdentifierSchema = t.String({
  pattern: '[A-Za-z][0-9A-Za-z-:._]*',
  minLength: 1,
  maxLength: 255,
})

export const BlueGreenDeploymentNameSchema = t.String({
  pattern: '[a-zA-Z][a-zA-Z0-9]*(-[a-zA-Z0-9]+)*',
  minLength: 1,
  maxLength: 60,
})

export const DatabaseArnSchema = t.String({
  pattern: '^arn:[A-Za-z][0-9A-Za-z-:._]*',
  minLength: 1,
  maxLength: 2048,
})

export const SwitchoverDetailStatusSchema = t.String()

export const SwitchoverDetailSchema = t.Object(
  {
    SourceMember: t.Optional(t.Intersect([DatabaseArnSchema, t.Unknown()])),
    TargetMember: t.Optional(t.Intersect([DatabaseArnSchema, t.Unknown()])),
    Status: t.Optional(t.Intersect([SwitchoverDetailStatusSchema, t.Unknown()])),
  },
  {
    description:
      '<p>Contains the details about a blue/green deployment.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/blue-green-deployments.html">Using Amazon RDS Blue/Green Deployments for database updates</a> in the <i>Amazon RDS User Guide</i> and <a href="https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/blue-green-deployments.html">Using Amazon RDS Blue/Green Deployments for database updates</a> in the <i>Amazon Aurora User Guide</i>.</p>',
  },
)

export const SwitchoverDetailListSchema = t.Array(SwitchoverDetailSchema)

export const BlueGreenDeploymentTaskNameSchema = t.String()

export const BlueGreenDeploymentTaskStatusSchema = t.String()

export const BlueGreenDeploymentTaskSchema = t.Object(
  {
    Name: t.Optional(t.Intersect([BlueGreenDeploymentTaskNameSchema, t.Unknown()])),
    Status: t.Optional(t.Intersect([BlueGreenDeploymentTaskStatusSchema, t.Unknown()])),
  },
  {
    description:
      '<p>Details about a task for a blue/green deployment.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/blue-green-deployments.html">Using Amazon RDS Blue/Green Deployments for database updates</a> in the <i>Amazon RDS User Guide</i> and <a href="https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/blue-green-deployments.html">Using Amazon RDS Blue/Green Deployments for database updates</a> in the <i>Amazon Aurora User Guide</i>.</p>',
  },
)

export const BlueGreenDeploymentTaskListSchema = t.Array(BlueGreenDeploymentTaskSchema)

export const BlueGreenDeploymentStatusSchema = t.String()

export const BlueGreenDeploymentStatusDetailsSchema = t.String()

export const BlueGreenDeploymentSchema = t.Object(
  {
    BlueGreenDeploymentIdentifier: t.Optional(
      t.Intersect([BlueGreenDeploymentIdentifierSchema, t.Unknown()]),
    ),
    BlueGreenDeploymentName: t.Optional(t.Intersect([BlueGreenDeploymentNameSchema, t.Unknown()])),
    Source: t.Optional(t.Intersect([DatabaseArnSchema, t.Unknown()])),
    Target: t.Optional(t.Intersect([DatabaseArnSchema, t.Unknown()])),
    SwitchoverDetails: t.Optional(t.Intersect([SwitchoverDetailListSchema, t.Unknown()])),
    Tasks: t.Optional(t.Intersect([BlueGreenDeploymentTaskListSchema, t.Unknown()])),
    Status: t.Optional(t.Intersect([BlueGreenDeploymentStatusSchema, t.Unknown()])),
    StatusDetails: t.Optional(t.Intersect([BlueGreenDeploymentStatusDetailsSchema, t.Unknown()])),
    CreateTime: t.Optional(t.Intersect([TStampSchema, t.Unknown()])),
    DeleteTime: t.Optional(t.Intersect([TStampSchema, t.Unknown()])),
    TagList: t.Optional(TagListSchema),
  },
  {
    description:
      '<p>Details about a blue/green deployment.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/blue-green-deployments.html">Using Amazon RDS Blue/Green Deployments for database updates</a> in the <i>Amazon RDS User Guide</i> and <a href="https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/blue-green-deployments.html">Using Amazon RDS Blue/Green Deployments for database updates</a> in the <i>Amazon Aurora User Guide</i>.</p>',
  },
)

export const CreateBlueGreenDeploymentResponseSchema = t.Object({
  BlueGreenDeployment: t.Optional(BlueGreenDeploymentSchema),
})

export const SourceDatabaseNotSupportedFaultSchema = t.Unknown()

export const SourceClusterNotSupportedFaultSchema = t.Unknown()

export const BlueGreenDeploymentAlreadyExistsFaultSchema = t.Unknown()

export const DBClusterParameterGroupNotFoundFaultSchema = t.Unknown()

export const InstanceQuotaExceededFaultSchema = t.Unknown()

export const DBClusterQuotaExceededFaultSchema = t.Unknown()

export const CharacterSetSchema = t.Object(
  {
    CharacterSetName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    CharacterSetDescription: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  {
    description:
      'This data type is used as a response element in the action <code>DescribeDBEngineVersions</code>.',
  },
)

export const CustomDBEngineVersionAMISchema = t.Object(
  {
    ImageId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Status: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'A value that indicates the AMI information.' },
)

export const SupportedCharacterSetsListSchema = t.Array(
  t.Intersect([CharacterSetSchema, t.Unknown()]),
)

export const EngineModeListSchema = t.Array(StringSchema)

export const BooleanOptionalSchema = t.Boolean()

export const UpgradeTargetSchema = t.Object(
  {
    Engine: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    EngineVersion: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Description: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    AutoUpgrade: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    IsMajorVersionUpgrade: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    SupportedEngineModes: t.Optional(t.Intersect([EngineModeListSchema, t.Unknown()])),
    SupportsParallelQuery: t.Optional(t.Intersect([BooleanOptionalSchema, t.Unknown()])),
    SupportsGlobalDatabases: t.Optional(t.Intersect([BooleanOptionalSchema, t.Unknown()])),
    SupportsBabelfish: t.Optional(t.Intersect([BooleanOptionalSchema, t.Unknown()])),
    SupportsLocalWriteForwarding: t.Optional(t.Intersect([BooleanOptionalSchema, t.Unknown()])),
  },
  { description: 'The version of the database engine that a DB instance can be upgraded to.' },
)

export const ValidUpgradeTargetListSchema = t.Array(t.Intersect([UpgradeTargetSchema, t.Unknown()]))

export const TimezoneSchema = t.Object(
  { TimezoneName: t.Optional(t.Intersect([StringSchema, t.Unknown()])) },
  {
    description:
      'A time zone associated with a <code>DBInstance</code> or a <code>DBSnapshot</code>. This data type is an element in the response to the <code>DescribeDBInstances</code>, the <code>DescribeDBSnapshots</code>, and the <code>DescribeDBEngineVersions</code> actions.',
  },
)

export const SupportedTimezonesListSchema = t.Array(t.Intersect([TimezoneSchema, t.Unknown()]))

export const LogTypeListSchema = t.Array(StringSchema)

export const FeatureNameListSchema = t.Array(StringSchema)

export const CustomDBEngineVersionManifestSchema = t.String({
  pattern: '[\\s\\S]*',
  minLength: 1,
  maxLength: 51000,
})

export const CACertificateIdentifiersListSchema = t.Array(StringSchema)

export const DBEngineVersionSchema = t.Object(
  {
    Engine: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    EngineVersion: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    DBParameterGroupFamily: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    DBEngineDescription: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    DBEngineVersionDescription: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    DefaultCharacterSet: t.Optional(t.Intersect([CharacterSetSchema, t.Unknown()])),
    Image: t.Optional(t.Intersect([CustomDBEngineVersionAMISchema, t.Unknown()])),
    DBEngineMediaType: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    SupportedCharacterSets: t.Optional(
      t.Intersect([SupportedCharacterSetsListSchema, t.Unknown()]),
    ),
    SupportedNcharCharacterSets: t.Optional(
      t.Intersect([SupportedCharacterSetsListSchema, t.Unknown()]),
    ),
    ValidUpgradeTarget: t.Optional(t.Intersect([ValidUpgradeTargetListSchema, t.Unknown()])),
    SupportedTimezones: t.Optional(t.Intersect([SupportedTimezonesListSchema, t.Unknown()])),
    ExportableLogTypes: t.Optional(t.Intersect([LogTypeListSchema, t.Unknown()])),
    SupportsLogExportsToCloudwatchLogs: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    SupportsReadReplica: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    SupportedEngineModes: t.Optional(t.Intersect([EngineModeListSchema, t.Unknown()])),
    SupportedFeatureNames: t.Optional(t.Intersect([FeatureNameListSchema, t.Unknown()])),
    Status: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    SupportsParallelQuery: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    SupportsGlobalDatabases: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    MajorEngineVersion: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    DatabaseInstallationFilesS3BucketName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    DatabaseInstallationFilesS3Prefix: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    DBEngineVersionArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    KMSKeyId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    CreateTime: t.Optional(t.Intersect([TStampSchema, t.Unknown()])),
    TagList: t.Optional(TagListSchema),
    SupportsBabelfish: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    CustomDBEngineVersionManifest: t.Optional(
      t.Intersect([CustomDBEngineVersionManifestSchema, t.Unknown()]),
    ),
    SupportsCertificateRotationWithoutRestart: t.Optional(
      t.Intersect([BooleanOptionalSchema, t.Unknown()]),
    ),
    SupportedCACertificateIdentifiers: t.Optional(
      t.Intersect([CACertificateIdentifiersListSchema, t.Unknown()]),
    ),
    SupportsLocalWriteForwarding: t.Optional(t.Intersect([BooleanOptionalSchema, t.Unknown()])),
  },
  {
    description:
      'This data type is used as a response element in the action <code>DescribeDBEngineVersions</code>.',
  },
)

export const CustomDBEngineVersionAlreadyExistsFaultSchema = t.Unknown()

export const CustomDBEngineVersionQuotaExceededFaultSchema = t.Unknown()

export const Ec2ImagePropertiesNotSupportedFaultSchema = t.Unknown()

export const CreateCustomDBEngineVersionFaultSchema = t.Unknown()

export const DBClusterOptionGroupStatusSchema = t.Object(
  {
    DBClusterOptionGroupName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Status: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'Contains status information for a DB cluster option group.' },
)

export const DBClusterOptionGroupMembershipsSchema = t.Array(
  t.Intersect([DBClusterOptionGroupStatusSchema, t.Unknown()]),
)

export const ReadReplicaIdentifierListSchema = t.Array(t.Intersect([StringSchema, t.Unknown()]))

export const DBClusterMemberSchema = t.Object(
  {
    DBInstanceIdentifier: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    IsClusterWriter: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    DBClusterParameterGroupStatus: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    PromotionTier: t.Optional(t.Intersect([IntegerOptionalSchema, t.Unknown()])),
  },
  { description: 'Contains information about an instance that is part of a DB cluster.' },
)

export const DBClusterMemberListSchema = t.Array(t.Intersect([DBClusterMemberSchema, t.Unknown()]))

export const DBClusterRoleSchema = t.Object(
  {
    RoleArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Status: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    FeatureName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  {
    description:
      'Describes an Amazon Web Services Identity and Access Management (IAM) role that is associated with a DB cluster.',
  },
)

export const DBClusterRolesSchema = t.Array(t.Intersect([DBClusterRoleSchema, t.Unknown()]))

export const LongOptionalSchema = t.Integer({ maximum: 9007199254740991 })

export const ScalingConfigurationInfoSchema = t.Object(
  {
    MinCapacity: t.Optional(t.Intersect([IntegerOptionalSchema, t.Unknown()])),
    MaxCapacity: t.Optional(t.Intersect([IntegerOptionalSchema, t.Unknown()])),
    AutoPause: t.Optional(t.Intersect([BooleanOptionalSchema, t.Unknown()])),
    SecondsUntilAutoPause: t.Optional(t.Intersect([IntegerOptionalSchema, t.Unknown()])),
    TimeoutAction: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    SecondsBeforeTimeout: t.Optional(t.Intersect([IntegerOptionalSchema, t.Unknown()])),
  },
  {
    description:
      '<p>The scaling configuration for an Aurora DB cluster in <code>serverless</code> DB engine mode.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/aurora-serverless.html">Using Amazon Aurora Serverless v1</a> in the <i>Amazon Aurora User Guide</i>.</p>',
  },
)

export const ActivityStreamModeSchema = t.UnionEnum(['sync', 'async'], { default: undefined })

export const ActivityStreamStatusSchema = t.UnionEnum(
  ['stopped', 'starting', 'started', 'stopping'],
  { default: undefined },
)

export const DomainMembershipSchema = t.Object(
  {
    Domain: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Status: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    FQDN: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    IAMRoleName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    OU: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    AuthSecretArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    DnsIps: t.Optional(t.Intersect([StringListSchema, t.Unknown()])),
  },
  {
    description:
      'An Active Directory Domain membership record associated with the DB instance or cluster.',
  },
)

export const DomainMembershipListSchema = t.Array(
  t.Intersect([DomainMembershipSchema, t.Unknown()]),
)

export const WriteForwardingStatusSchema = t.UnionEnum(
  ['enabled', 'disabled', 'enabling', 'disabling', 'unknown'],
  { default: undefined },
)

export const PendingCloudwatchLogsExportsSchema = t.Object(
  {
    LogTypesToEnable: t.Optional(t.Intersect([LogTypeListSchema, t.Unknown()])),
    LogTypesToDisable: t.Optional(t.Intersect([LogTypeListSchema, t.Unknown()])),
  },
  {
    description:
      'A list of the log types whose configuration is still pending. In other words, these log types are in the process of being activated or deactivated.',
  },
)

export const ClusterPendingModifiedValuesSchema = t.Object(
  {
    PendingCloudwatchLogsExports: t.Optional(PendingCloudwatchLogsExportsSchema),
    DBClusterIdentifier: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    MasterUserPassword: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    IAMDatabaseAuthenticationEnabled: t.Optional(t.Intersect([BooleanOptionalSchema, t.Unknown()])),
    EngineVersion: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    BackupRetentionPeriod: t.Optional(t.Intersect([IntegerOptionalSchema, t.Unknown()])),
    AllocatedStorage: t.Optional(t.Intersect([IntegerOptionalSchema, t.Unknown()])),
    Iops: t.Optional(t.Intersect([IntegerOptionalSchema, t.Unknown()])),
    StorageType: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  {
    description:
      'This data type is used as a response element in the <code>ModifyDBCluster</code> operation and contains changes that will be applied during the next maintenance window.',
  },
)

export const DoubleOptionalSchema = t.Number({ format: 'double' })

export const ServerlessV2ScalingConfigurationInfoSchema = t.Object(
  {
    MinCapacity: t.Optional(t.Intersect([DoubleOptionalSchema, t.Unknown()])),
    MaxCapacity: t.Optional(t.Intersect([DoubleOptionalSchema, t.Unknown()])),
  },
  {
    description:
      '<p>The scaling configuration for an Aurora Serverless v2 DB cluster.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/aurora-serverless-v2.html">Using Amazon Aurora Serverless v2</a> in the <i>Amazon Aurora User Guide</i>.</p>',
  },
)

export const MasterUserSecretSchema = t.Object(
  {
    SecretArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    SecretStatus: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    KmsKeyId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  {
    description:
      '<p>Contains the secret managed by RDS in Amazon Web Services Secrets Manager for the master user password.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/rds-secrets-manager.html">Password management with Amazon Web Services Secrets Manager</a> in the <i>Amazon RDS User Guide</i> and <a href="https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/rds-secrets-manager.html">Password management with Amazon Web Services Secrets Manager</a> in the <i>Amazon Aurora User Guide.</i> </p>',
  },
)

export const LocalWriteForwardingStatusSchema = t.UnionEnum(
  ['enabled', 'disabled', 'enabling', 'disabling', 'requested'],
  { default: undefined },
)

export const DBClusterSchema = t.Object(
  {
    AllocatedStorage: t.Optional(t.Intersect([IntegerOptionalSchema, t.Unknown()])),
    AvailabilityZones: t.Optional(t.Intersect([AvailabilityZonesSchema, t.Unknown()])),
    BackupRetentionPeriod: t.Optional(t.Intersect([IntegerOptionalSchema, t.Unknown()])),
    CharacterSetName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    DatabaseName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    DBClusterIdentifier: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    DBClusterParameterGroup: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    DBSubnetGroup: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Status: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    AutomaticRestartTime: t.Optional(t.Intersect([TStampSchema, t.Unknown()])),
    PercentProgress: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    EarliestRestorableTime: t.Optional(t.Intersect([TStampSchema, t.Unknown()])),
    Endpoint: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ReaderEndpoint: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    CustomEndpoints: t.Optional(t.Intersect([StringListSchema, t.Unknown()])),
    MultiAZ: t.Optional(t.Intersect([BooleanOptionalSchema, t.Unknown()])),
    Engine: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    EngineVersion: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    LatestRestorableTime: t.Optional(t.Intersect([TStampSchema, t.Unknown()])),
    Port: t.Optional(t.Intersect([IntegerOptionalSchema, t.Unknown()])),
    MasterUsername: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    DBClusterOptionGroupMemberships: t.Optional(
      t.Intersect([DBClusterOptionGroupMembershipsSchema, t.Unknown()]),
    ),
    PreferredBackupWindow: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    PreferredMaintenanceWindow: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ReplicationSourceIdentifier: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ReadReplicaIdentifiers: t.Optional(t.Intersect([ReadReplicaIdentifierListSchema, t.Unknown()])),
    DBClusterMembers: t.Optional(t.Intersect([DBClusterMemberListSchema, t.Unknown()])),
    VpcSecurityGroups: t.Optional(t.Intersect([VpcSecurityGroupMembershipListSchema, t.Unknown()])),
    HostedZoneId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    StorageEncrypted: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    KmsKeyId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    DbClusterResourceId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    DBClusterArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    AssociatedRoles: t.Optional(t.Intersect([DBClusterRolesSchema, t.Unknown()])),
    IAMDatabaseAuthenticationEnabled: t.Optional(t.Intersect([BooleanOptionalSchema, t.Unknown()])),
    CloneGroupId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ClusterCreateTime: t.Optional(t.Intersect([TStampSchema, t.Unknown()])),
    EarliestBacktrackTime: t.Optional(t.Intersect([TStampSchema, t.Unknown()])),
    BacktrackWindow: t.Optional(t.Intersect([LongOptionalSchema, t.Unknown()])),
    BacktrackConsumedChangeRecords: t.Optional(t.Intersect([LongOptionalSchema, t.Unknown()])),
    EnabledCloudwatchLogsExports: t.Optional(t.Intersect([LogTypeListSchema, t.Unknown()])),
    Capacity: t.Optional(t.Intersect([IntegerOptionalSchema, t.Unknown()])),
    EngineMode: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ScalingConfigurationInfo: t.Optional(ScalingConfigurationInfoSchema),
    DeletionProtection: t.Optional(t.Intersect([BooleanOptionalSchema, t.Unknown()])),
    HttpEndpointEnabled: t.Optional(t.Intersect([BooleanOptionalSchema, t.Unknown()])),
    ActivityStreamMode: t.Optional(t.Intersect([ActivityStreamModeSchema, t.Unknown()])),
    ActivityStreamStatus: t.Optional(t.Intersect([ActivityStreamStatusSchema, t.Unknown()])),
    ActivityStreamKmsKeyId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ActivityStreamKinesisStreamName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    CopyTagsToSnapshot: t.Optional(t.Intersect([BooleanOptionalSchema, t.Unknown()])),
    CrossAccountClone: t.Optional(t.Intersect([BooleanOptionalSchema, t.Unknown()])),
    DomainMemberships: t.Optional(t.Intersect([DomainMembershipListSchema, t.Unknown()])),
    TagList: t.Optional(TagListSchema),
    GlobalWriteForwardingStatus: t.Optional(
      t.Intersect([WriteForwardingStatusSchema, t.Unknown()]),
    ),
    GlobalWriteForwardingRequested: t.Optional(t.Intersect([BooleanOptionalSchema, t.Unknown()])),
    PendingModifiedValues: t.Optional(
      t.Intersect([ClusterPendingModifiedValuesSchema, t.Unknown()]),
    ),
    DBClusterInstanceClass: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    StorageType: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Iops: t.Optional(t.Intersect([IntegerOptionalSchema, t.Unknown()])),
    PubliclyAccessible: t.Optional(t.Intersect([BooleanOptionalSchema, t.Unknown()])),
    AutoMinorVersionUpgrade: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    MonitoringInterval: t.Optional(t.Intersect([IntegerOptionalSchema, t.Unknown()])),
    MonitoringRoleArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    PerformanceInsightsEnabled: t.Optional(t.Intersect([BooleanOptionalSchema, t.Unknown()])),
    PerformanceInsightsKMSKeyId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    PerformanceInsightsRetentionPeriod: t.Optional(
      t.Intersect([IntegerOptionalSchema, t.Unknown()]),
    ),
    ServerlessV2ScalingConfiguration: t.Optional(ServerlessV2ScalingConfigurationInfoSchema),
    NetworkType: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    DBSystemId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    MasterUserSecret: t.Optional(t.Intersect([MasterUserSecretSchema, t.Unknown()])),
    IOOptimizedNextAllowedModificationTime: t.Optional(t.Intersect([TStampSchema, t.Unknown()])),
    LocalWriteForwardingStatus: t.Optional(
      t.Intersect([LocalWriteForwardingStatusSchema, t.Unknown()]),
    ),
  },
  {
    description:
      '<p>Contains the details of an Amazon Aurora DB cluster or Multi-AZ DB cluster.</p> <p>For an Amazon Aurora DB cluster, this data type is used as a response element in the operations <code>CreateDBCluster</code>, <code>DeleteDBCluster</code>, <code>DescribeDBClusters</code>, <code>FailoverDBCluster</code>, <code>ModifyDBCluster</code>, <code>PromoteReadReplicaDBCluster</code>, <code>RestoreDBClusterFromS3</code>, <code>RestoreDBClusterFromSnapshot</code>, <code>RestoreDBClusterToPointInTime</code>, <code>StartDBCluster</code>, and <code>StopDBCluster</code>.</p> <p>For a Multi-AZ DB cluster, this data type is used as a response element in the operations <code>CreateDBCluster</code>, <code>DeleteDBCluster</code>, <code>DescribeDBClusters</code>, <code>FailoverDBCluster</code>, <code>ModifyDBCluster</code>, <code>RebootDBCluster</code>, <code>RestoreDBClusterFromSnapshot</code>, and <code>RestoreDBClusterToPointInTime</code>.</p> <p>For more information on Amazon Aurora DB clusters, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/CHAP_AuroraOverview.html"> What is Amazon Aurora?</a> in the <i>Amazon Aurora User Guide.</i> </p> <p>For more information on Multi-AZ DB clusters, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/multi-az-db-clusters-concepts.html"> Multi-AZ deployments with two readable standby DB instances</a> in the <i>Amazon RDS User Guide.</i> </p>',
  },
)

export const CreateDBClusterResultSchema = t.Object({ DBCluster: t.Optional(DBClusterSchema) })

export const DBClusterAlreadyExistsFaultSchema = t.Unknown()

export const InsufficientStorageClusterCapacityFaultSchema = t.Unknown()

export const StorageQuotaExceededFaultSchema = t.Unknown()

export const DBSubnetGroupNotFoundFaultSchema = t.Unknown()

export const InvalidVPCNetworkStateFaultSchema = t.Unknown()

export const InvalidDBSubnetGroupStateFaultSchema = t.Unknown()

export const InvalidSubnetSchema = t.Unknown()

export const DBSubnetGroupDoesNotCoverEnoughAZsSchema = t.Unknown()

export const GlobalClusterNotFoundFaultSchema = t.Unknown()

export const InvalidGlobalClusterStateFaultSchema = t.Unknown()

export const DomainNotFoundFaultSchema = t.Unknown()

export const DBClusterEndpointSchema = t.Object(
  {
    DBClusterEndpointIdentifier: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    DBClusterIdentifier: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    DBClusterEndpointResourceIdentifier: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Endpoint: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Status: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    EndpointType: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    CustomEndpointType: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    StaticMembers: t.Optional(t.Intersect([StringListSchema, t.Unknown()])),
    ExcludedMembers: t.Optional(t.Intersect([StringListSchema, t.Unknown()])),
    DBClusterEndpointArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  {
    description:
      '<p>This data type represents the information you need to connect to an Amazon Aurora DB cluster. This data type is used as a response element in the following actions:</p> <ul> <li> <p> <code>CreateDBClusterEndpoint</code> </p> </li> <li> <p> <code>DescribeDBClusterEndpoints</code> </p> </li> <li> <p> <code>ModifyDBClusterEndpoint</code> </p> </li> <li> <p> <code>DeleteDBClusterEndpoint</code> </p> </li> </ul> <p>For the data structure that represents Amazon RDS DB instance endpoints, see <code>Endpoint</code>.</p>',
  },
)

export const DBClusterEndpointQuotaExceededFaultSchema = t.Unknown()

export const DBClusterEndpointAlreadyExistsFaultSchema = t.Unknown()

export const CreateDBClusterParameterGroupResultSchema = t.Object({
  DBClusterParameterGroup: t.Optional(DBClusterParameterGroupSchema),
})

export const CreateDBClusterSnapshotResultSchema = t.Object({
  DBClusterSnapshot: t.Optional(DBClusterSnapshotSchema),
})

export const EndpointSchema = t.Object(
  {
    Address: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Port: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    HostedZoneId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  {
    description:
      '<p>This data type represents the information you need to connect to an Amazon RDS DB instance. This data type is used as a response element in the following actions:</p> <ul> <li> <p> <code>CreateDBInstance</code> </p> </li> <li> <p> <code>DescribeDBInstances</code> </p> </li> <li> <p> <code>DeleteDBInstance</code> </p> </li> </ul> <p>For the data structure that represents Amazon Aurora DB cluster endpoints, see <code>DBClusterEndpoint</code>.</p>',
  },
)

export const DBParameterGroupStatusSchema = t.Object(
  {
    DBParameterGroupName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ParameterApplyStatus: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  {
    description:
      '<p>The status of the DB parameter group.</p> <p>This data type is used as a response element in the following actions:</p> <ul> <li> <p> <code>CreateDBInstance</code> </p> </li> <li> <p> <code>CreateDBInstanceReadReplica</code> </p> </li> <li> <p> <code>DeleteDBInstance</code> </p> </li> <li> <p> <code>ModifyDBInstance</code> </p> </li> <li> <p> <code>RebootDBInstance</code> </p> </li> <li> <p> <code>RestoreDBInstanceFromDBSnapshot</code> </p> </li> </ul>',
  },
)

export const DBParameterGroupStatusListSchema = t.Array(
  t.Intersect([DBParameterGroupStatusSchema, t.Unknown()]),
)

export const AvailabilityZoneSchema = t.Object(
  { Name: t.Optional(t.Intersect([StringSchema, t.Unknown()])) },
  {
    description:
      '<p>Contains Availability Zone information.</p> <p>This data type is used as an element in the <code>OrderableDBInstanceOption</code> data type.</p>',
  },
)

export const OutpostSchema = t.Object(
  { Arn: t.Optional(t.Intersect([StringSchema, t.Unknown()])) },
  {
    description:
      '<p>A data type that represents an Outpost.</p> <p>For more information about RDS on Outposts, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/rds-on-outposts.html">Amazon RDS on Amazon Web Services Outposts</a> in the <i>Amazon RDS User Guide.</i> </p>',
  },
)

export const SubnetSchema = t.Object(
  {
    SubnetIdentifier: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    SubnetAvailabilityZone: t.Optional(AvailabilityZoneSchema),
    SubnetOutpost: t.Optional(t.Intersect([OutpostSchema, t.Unknown()])),
    SubnetStatus: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  {
    description:
      'This data type is used as a response element for the <code>DescribeDBSubnetGroups</code> operation.',
  },
)

export const SubnetListSchema = t.Array(t.Intersect([SubnetSchema, t.Unknown()]))

export const DBSubnetGroupSchema = t.Object(
  {
    DBSubnetGroupName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    DBSubnetGroupDescription: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    VpcId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    SubnetGroupStatus: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Subnets: t.Optional(t.Intersect([SubnetListSchema, t.Unknown()])),
    DBSubnetGroupArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    SupportedNetworkTypes: t.Optional(t.Intersect([StringListSchema, t.Unknown()])),
  },
  {
    description:
      '<p>Contains the details of an Amazon RDS DB subnet group.</p> <p>This data type is used as a response element in the <code>DescribeDBSubnetGroups</code> action.</p>',
  },
)

export const AutomationModeSchema = t.UnionEnum(['full', 'all-paused'], { default: undefined })

export const PendingModifiedValuesSchema = t.Object(
  {
    DBInstanceClass: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    AllocatedStorage: t.Optional(t.Intersect([IntegerOptionalSchema, t.Unknown()])),
    MasterUserPassword: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Port: t.Optional(t.Intersect([IntegerOptionalSchema, t.Unknown()])),
    BackupRetentionPeriod: t.Optional(t.Intersect([IntegerOptionalSchema, t.Unknown()])),
    MultiAZ: t.Optional(t.Intersect([BooleanOptionalSchema, t.Unknown()])),
    EngineVersion: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    LicenseModel: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Iops: t.Optional(t.Intersect([IntegerOptionalSchema, t.Unknown()])),
    DBInstanceIdentifier: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    StorageType: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    CACertificateIdentifier: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    DBSubnetGroupName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    PendingCloudwatchLogsExports: t.Optional(PendingCloudwatchLogsExportsSchema),
    ProcessorFeatures: t.Optional(t.Intersect([ProcessorFeatureListSchema, t.Unknown()])),
    IAMDatabaseAuthenticationEnabled: t.Optional(t.Intersect([BooleanOptionalSchema, t.Unknown()])),
    AutomationMode: t.Optional(t.Intersect([AutomationModeSchema, t.Unknown()])),
    ResumeFullAutomationModeTime: t.Optional(t.Intersect([TStampSchema, t.Unknown()])),
    StorageThroughput: t.Optional(t.Intersect([IntegerOptionalSchema, t.Unknown()])),
    Engine: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  {
    description:
      'This data type is used as a response element in the <code>ModifyDBInstance</code> operation and contains changes that will be applied during the next maintenance window.',
  },
)

export const ReadReplicaDBInstanceIdentifierListSchema = t.Array(
  t.Intersect([StringSchema, t.Unknown()]),
)

export const ReadReplicaDBClusterIdentifierListSchema = t.Array(
  t.Intersect([StringSchema, t.Unknown()]),
)

export const ReplicaModeSchema = t.UnionEnum(['open-read-only', 'mounted'], { default: undefined })

export const OptionGroupMembershipSchema = t.Object(
  {
    OptionGroupName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Status: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'Provides information on the option groups the DB instance is a member of.' },
)

export const OptionGroupMembershipListSchema = t.Array(
  t.Intersect([OptionGroupMembershipSchema, t.Unknown()]),
)

export const DBInstanceStatusInfoSchema = t.Object(
  {
    StatusType: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Normal: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    Status: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Message: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'Provides a list of status information for a DB instance.' },
)

export const DBInstanceStatusInfoListSchema = t.Array(
  t.Intersect([DBInstanceStatusInfoSchema, t.Unknown()]),
)

export const DBInstanceRoleSchema = t.Object(
  {
    RoleArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    FeatureName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Status: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  {
    description:
      'Describes an Amazon Web Services Identity and Access Management (IAM) role that is associated with a DB instance.',
  },
)

export const DBInstanceRolesSchema = t.Array(t.Intersect([DBInstanceRoleSchema, t.Unknown()]))

export const DBInstanceAutomatedBackupsReplicationSchema = t.Object(
  { DBInstanceAutomatedBackupsArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])) },
  {
    description:
      'Automated backups of a DB instance replicated to another Amazon Web Services Region. They consist of system backups, transaction logs, and database instance properties.',
  },
)

export const DBInstanceAutomatedBackupsReplicationListSchema = t.Array(
  t.Intersect([DBInstanceAutomatedBackupsReplicationSchema, t.Unknown()]),
)

export const ActivityStreamPolicyStatusSchema = t.UnionEnum(
  ['locked', 'unlocked', 'locking-policy', 'unlocking-policy'],
  { default: undefined },
)

export const CertificateDetailsSchema = t.Object(
  {
    CAIdentifier: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ValidTill: t.Optional(t.Intersect([TStampSchema, t.Unknown()])),
  },
  {
    description:
      '<p>Returns the details of the DB instance’s server certificate.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/UsingWithRDS.SSL.html">Using SSL/TLS to encrypt a connection to a DB instance</a> in the <i>Amazon RDS User Guide</i> and <a href="https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/UsingWithRDS.SSL.html"> Using SSL/TLS to encrypt a connection to a DB cluster</a> in the <i>Amazon Aurora User Guide</i>.</p>',
  },
)

export const DBInstanceSchema = t.Object(
  {
    DBInstanceIdentifier: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    DBInstanceClass: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Engine: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    DBInstanceStatus: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    AutomaticRestartTime: t.Optional(t.Intersect([TStampSchema, t.Unknown()])),
    MasterUsername: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    DBName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Endpoint: t.Optional(t.Intersect([EndpointSchema, t.Unknown()])),
    AllocatedStorage: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    InstanceCreateTime: t.Optional(t.Intersect([TStampSchema, t.Unknown()])),
    PreferredBackupWindow: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    BackupRetentionPeriod: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    DBSecurityGroups: t.Optional(t.Intersect([DBSecurityGroupMembershipListSchema, t.Unknown()])),
    VpcSecurityGroups: t.Optional(t.Intersect([VpcSecurityGroupMembershipListSchema, t.Unknown()])),
    DBParameterGroups: t.Optional(t.Intersect([DBParameterGroupStatusListSchema, t.Unknown()])),
    AvailabilityZone: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    DBSubnetGroup: t.Optional(t.Intersect([DBSubnetGroupSchema, t.Unknown()])),
    PreferredMaintenanceWindow: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    PendingModifiedValues: t.Optional(t.Intersect([PendingModifiedValuesSchema, t.Unknown()])),
    LatestRestorableTime: t.Optional(t.Intersect([TStampSchema, t.Unknown()])),
    MultiAZ: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    EngineVersion: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    AutoMinorVersionUpgrade: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    ReadReplicaSourceDBInstanceIdentifier: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ReadReplicaDBInstanceIdentifiers: t.Optional(
      t.Intersect([ReadReplicaDBInstanceIdentifierListSchema, t.Unknown()]),
    ),
    ReadReplicaDBClusterIdentifiers: t.Optional(
      t.Intersect([ReadReplicaDBClusterIdentifierListSchema, t.Unknown()]),
    ),
    ReplicaMode: t.Optional(t.Intersect([ReplicaModeSchema, t.Unknown()])),
    LicenseModel: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Iops: t.Optional(t.Intersect([IntegerOptionalSchema, t.Unknown()])),
    OptionGroupMemberships: t.Optional(t.Intersect([OptionGroupMembershipListSchema, t.Unknown()])),
    CharacterSetName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    NcharCharacterSetName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    SecondaryAvailabilityZone: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    PubliclyAccessible: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    StatusInfos: t.Optional(t.Intersect([DBInstanceStatusInfoListSchema, t.Unknown()])),
    StorageType: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    TdeCredentialArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    DbInstancePort: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    DBClusterIdentifier: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    StorageEncrypted: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    KmsKeyId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    DbiResourceId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    CACertificateIdentifier: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    DomainMemberships: t.Optional(t.Intersect([DomainMembershipListSchema, t.Unknown()])),
    CopyTagsToSnapshot: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    MonitoringInterval: t.Optional(t.Intersect([IntegerOptionalSchema, t.Unknown()])),
    EnhancedMonitoringResourceArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    MonitoringRoleArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    PromotionTier: t.Optional(t.Intersect([IntegerOptionalSchema, t.Unknown()])),
    DBInstanceArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Timezone: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    IAMDatabaseAuthenticationEnabled: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    PerformanceInsightsEnabled: t.Optional(t.Intersect([BooleanOptionalSchema, t.Unknown()])),
    PerformanceInsightsKMSKeyId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    PerformanceInsightsRetentionPeriod: t.Optional(
      t.Intersect([IntegerOptionalSchema, t.Unknown()]),
    ),
    EnabledCloudwatchLogsExports: t.Optional(t.Intersect([LogTypeListSchema, t.Unknown()])),
    ProcessorFeatures: t.Optional(t.Intersect([ProcessorFeatureListSchema, t.Unknown()])),
    DeletionProtection: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    AssociatedRoles: t.Optional(t.Intersect([DBInstanceRolesSchema, t.Unknown()])),
    ListenerEndpoint: t.Optional(t.Intersect([EndpointSchema, t.Unknown()])),
    MaxAllocatedStorage: t.Optional(t.Intersect([IntegerOptionalSchema, t.Unknown()])),
    TagList: t.Optional(TagListSchema),
    DBInstanceAutomatedBackupsReplications: t.Optional(
      t.Intersect([DBInstanceAutomatedBackupsReplicationListSchema, t.Unknown()]),
    ),
    CustomerOwnedIpEnabled: t.Optional(t.Intersect([BooleanOptionalSchema, t.Unknown()])),
    AwsBackupRecoveryPointArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ActivityStreamStatus: t.Optional(t.Intersect([ActivityStreamStatusSchema, t.Unknown()])),
    ActivityStreamKmsKeyId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ActivityStreamKinesisStreamName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ActivityStreamMode: t.Optional(t.Intersect([ActivityStreamModeSchema, t.Unknown()])),
    ActivityStreamEngineNativeAuditFieldsIncluded: t.Optional(
      t.Intersect([BooleanOptionalSchema, t.Unknown()]),
    ),
    AutomationMode: t.Optional(t.Intersect([AutomationModeSchema, t.Unknown()])),
    ResumeFullAutomationModeTime: t.Optional(t.Intersect([TStampSchema, t.Unknown()])),
    CustomIamInstanceProfile: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    BackupTarget: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    NetworkType: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ActivityStreamPolicyStatus: t.Optional(
      t.Intersect([ActivityStreamPolicyStatusSchema, t.Unknown()]),
    ),
    StorageThroughput: t.Optional(t.Intersect([IntegerOptionalSchema, t.Unknown()])),
    DBSystemId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    MasterUserSecret: t.Optional(t.Intersect([MasterUserSecretSchema, t.Unknown()])),
    CertificateDetails: t.Optional(t.Intersect([CertificateDetailsSchema, t.Unknown()])),
    ReadReplicaSourceDBClusterIdentifier: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    PercentProgress: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  {
    description:
      '<p>Contains the details of an Amazon RDS DB instance.</p> <p>This data type is used as a response element in the operations <code>CreateDBInstance</code>, <code>CreateDBInstanceReadReplica</code>, <code>DeleteDBInstance</code>, <code>DescribeDBInstances</code>, <code>ModifyDBInstance</code>, <code>PromoteReadReplica</code>, <code>RebootDBInstance</code>, <code>RestoreDBInstanceFromDBSnapshot</code>, <code>RestoreDBInstanceFromS3</code>, <code>RestoreDBInstanceToPointInTime</code>, <code>StartDBInstance</code>, and <code>StopDBInstance</code>.</p>',
  },
)

export const CreateDBInstanceResultSchema = t.Object({ DBInstance: t.Optional(DBInstanceSchema) })

export const DBInstanceAlreadyExistsFaultSchema = t.Unknown()

export const InsufficientDBInstanceCapacityFaultSchema = t.Unknown()

export const ProvisionedIopsNotAvailableInAZFaultSchema = t.Unknown()

export const StorageTypeNotSupportedFaultSchema = t.Unknown()

export const AuthorizationNotFoundFaultSchema = t.Unknown()

export const BackupPolicyNotFoundFaultSchema = t.Unknown()

export const NetworkTypeNotSupportedSchema = t.Unknown()

export const CertificateNotFoundFaultSchema = t.Unknown()

export const CreateDBInstanceReadReplicaResultSchema = t.Object({
  DBInstance: t.Optional(DBInstanceSchema),
})

export const DBSubnetGroupNotAllowedFaultSchema = t.Unknown()

export const InvalidDBSubnetGroupFaultSchema = t.Unknown()

export const CreateDBParameterGroupResultSchema = t.Object({
  DBParameterGroup: t.Optional(DBParameterGroupSchema),
})

export const DBProxyStatusSchema = t.UnionEnum(
  [
    'available',
    'modifying',
    'incompatible-network',
    'insufficient-resource-limits',
    'creating',
    'deleting',
    'suspended',
    'suspending',
    'reactivating',
  ],
  { default: undefined },
)

export const AuthSchemeSchema = t.Literal('SECRETS')

export const IAMAuthModeSchema = t.UnionEnum(['DISABLED', 'REQUIRED', 'ENABLED'], {
  default: undefined,
})

export const ClientPasswordAuthTypeSchema = t.UnionEnum(
  ['MYSQL_NATIVE_PASSWORD', 'POSTGRES_SCRAM_SHA_256', 'POSTGRES_MD5', 'SQL_SERVER_AUTHENTICATION'],
  { default: undefined },
)

export const UserAuthConfigInfoSchema = t.Object(
  {
    Description: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    UserName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    AuthScheme: t.Optional(t.Intersect([AuthSchemeSchema, t.Unknown()])),
    SecretArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    IAMAuth: t.Optional(t.Intersect([IAMAuthModeSchema, t.Unknown()])),
    ClientPasswordAuthType: t.Optional(t.Intersect([ClientPasswordAuthTypeSchema, t.Unknown()])),
  },
  {
    description:
      'Returns the details of authentication used by a proxy to log in as a specific database user.',
  },
)

export const UserAuthConfigInfoListSchema = t.Array(UserAuthConfigInfoSchema)

export const DBProxySchema = t.Object(
  {
    DBProxyName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    DBProxyArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Status: t.Optional(t.Intersect([DBProxyStatusSchema, t.Unknown()])),
    EngineFamily: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    VpcId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    VpcSecurityGroupIds: t.Optional(t.Intersect([StringListSchema, t.Unknown()])),
    VpcSubnetIds: t.Optional(t.Intersect([StringListSchema, t.Unknown()])),
    Auth: t.Optional(t.Intersect([UserAuthConfigInfoListSchema, t.Unknown()])),
    RoleArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Endpoint: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    RequireTLS: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    IdleClientTimeout: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    DebugLogging: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    CreatedDate: t.Optional(t.Intersect([TStampSchema, t.Unknown()])),
    UpdatedDate: t.Optional(t.Intersect([TStampSchema, t.Unknown()])),
  },
  {
    description:
      '<p>The data structure representing a proxy managed by the RDS Proxy.</p> <p>This data type is used as a response element in the <code>DescribeDBProxies</code> action.</p>',
  },
)

export const CreateDBProxyResponseSchema = t.Object({
  DBProxy: t.Optional(t.Intersect([DBProxySchema, t.Unknown()])),
})

export const UserAuthConfigSchema = t.Object(
  {
    Description: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    UserName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    AuthScheme: t.Optional(t.Intersect([AuthSchemeSchema, t.Unknown()])),
    SecretArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    IAMAuth: t.Optional(t.Intersect([IAMAuthModeSchema, t.Unknown()])),
    ClientPasswordAuthType: t.Optional(t.Intersect([ClientPasswordAuthTypeSchema, t.Unknown()])),
  },
  {
    description:
      'Specifies the details of authentication used by a proxy to log in as a specific database user.',
  },
)

export const DBProxyAlreadyExistsFaultSchema = t.Unknown()

export const DBProxyQuotaExceededFaultSchema = t.Unknown()

export const DBProxyEndpointStatusSchema = t.UnionEnum(
  [
    'available',
    'modifying',
    'incompatible-network',
    'insufficient-resource-limits',
    'creating',
    'deleting',
  ],
  { default: undefined },
)

export const DBProxyEndpointTargetRoleSchema = t.UnionEnum(['READ_WRITE', 'READ_ONLY'], {
  default: undefined,
})

export const DBProxyEndpointSchema = t.Object(
  {
    DBProxyEndpointName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    DBProxyEndpointArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    DBProxyName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Status: t.Optional(t.Intersect([DBProxyEndpointStatusSchema, t.Unknown()])),
    VpcId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    VpcSecurityGroupIds: t.Optional(t.Intersect([StringListSchema, t.Unknown()])),
    VpcSubnetIds: t.Optional(t.Intersect([StringListSchema, t.Unknown()])),
    Endpoint: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    CreatedDate: t.Optional(t.Intersect([TStampSchema, t.Unknown()])),
    TargetRole: t.Optional(t.Intersect([DBProxyEndpointTargetRoleSchema, t.Unknown()])),
    IsDefault: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  {
    description:
      '<p>The data structure representing an endpoint associated with a DB proxy. RDS automatically creates one endpoint for each DB proxy. For Aurora DB clusters, you can associate additional endpoints with the same DB proxy. These endpoints can be read/write or read-only. They can also reside in different VPCs than the associated DB proxy.</p> <p>This data type is used as a response element in the <code>DescribeDBProxyEndpoints</code> operation.</p>',
  },
)

export const CreateDBProxyEndpointResponseSchema = t.Object({
  DBProxyEndpoint: t.Optional(t.Intersect([DBProxyEndpointSchema, t.Unknown()])),
})

export const DBProxyEndpointAlreadyExistsFaultSchema = t.Unknown()

export const DBProxyEndpointQuotaExceededFaultSchema = t.Unknown()

export const InvalidDBProxyStateFaultSchema = t.Unknown()

export const CreateDBSecurityGroupResultSchema = t.Object({
  DBSecurityGroup: t.Optional(DBSecurityGroupSchema),
})

export const DBSecurityGroupAlreadyExistsFaultSchema = t.Unknown()

export const DBSecurityGroupQuotaExceededFaultSchema = t.Unknown()

export const DBSecurityGroupNotSupportedFaultSchema = t.Unknown()

export const CreateDBSnapshotResultSchema = t.Object({ DBSnapshot: t.Optional(DBSnapshotSchema) })

export const CreateDBSubnetGroupResultSchema = t.Object({
  DBSubnetGroup: t.Optional(DBSubnetGroupSchema),
})

export const DBSubnetGroupAlreadyExistsFaultSchema = t.Unknown()

export const DBSubnetGroupQuotaExceededFaultSchema = t.Unknown()

export const DBSubnetQuotaExceededFaultSchema = t.Unknown()

export const CreateEventSubscriptionResultSchema = t.Object({
  EventSubscription: t.Optional(EventSubscriptionSchema),
})

export const EventSubscriptionQuotaExceededFaultSchema = t.Unknown()

export const SubscriptionAlreadyExistFaultSchema = t.Unknown()

export const SNSInvalidTopicFaultSchema = t.Unknown()

export const SNSNoAuthorizationFaultSchema = t.Unknown()

export const SNSTopicArnNotFoundFaultSchema = t.Unknown()

export const SubscriptionCategoryNotFoundFaultSchema = t.Unknown()

export const ReadersArnListSchema = t.Array(StringSchema)

export const GlobalClusterMemberSchema = t.Object(
  {
    DBClusterArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Readers: t.Optional(t.Intersect([ReadersArnListSchema, t.Unknown()])),
    IsWriter: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    GlobalWriteForwardingStatus: t.Optional(
      t.Intersect([WriteForwardingStatusSchema, t.Unknown()]),
    ),
  },
  {
    description:
      'A data structure with information about any primary and secondary clusters associated with an Aurora global database.',
  },
)

export const GlobalClusterMemberListSchema = t.Array(
  t.Intersect([GlobalClusterMemberSchema, t.Unknown()]),
)

export const FailoverStatusSchema = t.UnionEnum(['pending', 'failing-over', 'cancelling'], {
  default: undefined,
})

export const FailoverStateSchema = t.Object(
  {
    Status: t.Optional(t.Intersect([FailoverStatusSchema, t.Unknown()])),
    FromDbClusterArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ToDbClusterArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  {
    description:
      'Contains the state of scheduled or in-process failover operations on an Aurora global database (<a>GlobalCluster</a>). This Data type is empty unless a failover operation is scheduled or is currently underway on the Aurora global database.',
  },
)

export const GlobalClusterSchema = t.Object(
  {
    GlobalClusterIdentifier: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    GlobalClusterResourceId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    GlobalClusterArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Status: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Engine: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    EngineVersion: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    DatabaseName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    StorageEncrypted: t.Optional(t.Intersect([BooleanOptionalSchema, t.Unknown()])),
    DeletionProtection: t.Optional(t.Intersect([BooleanOptionalSchema, t.Unknown()])),
    GlobalClusterMembers: t.Optional(t.Intersect([GlobalClusterMemberListSchema, t.Unknown()])),
    FailoverState: t.Optional(t.Intersect([FailoverStateSchema, t.Unknown()])),
  },
  { description: 'A data type representing an Aurora global database.' },
)

export const CreateGlobalClusterResultSchema = t.Object({
  GlobalCluster: t.Optional(GlobalClusterSchema),
})

export const GlobalClusterAlreadyExistsFaultSchema = t.Unknown()

export const GlobalClusterQuotaExceededFaultSchema = t.Unknown()

export const CreateOptionGroupResultSchema = t.Object({
  OptionGroup: t.Optional(OptionGroupSchema),
})

export const DeleteBlueGreenDeploymentResponseSchema = t.Object({
  BlueGreenDeployment: t.Optional(BlueGreenDeploymentSchema),
})

export const InvalidBlueGreenDeploymentStateFaultSchema = t.Unknown()

export const CustomDBEngineVersionNotFoundFaultSchema = t.Unknown()

export const InvalidCustomDBEngineVersionStateFaultSchema = t.Unknown()

export const DeleteDBClusterResultSchema = t.Object({ DBCluster: t.Optional(DBClusterSchema) })

export const DBClusterAutomatedBackupQuotaExceededFaultSchema = t.Unknown()

export const RestoreWindowSchema = t.Object(
  {
    EarliestTime: t.Optional(t.Intersect([TStampSchema, t.Unknown()])),
    LatestTime: t.Optional(t.Intersect([TStampSchema, t.Unknown()])),
  },
  { description: 'Earliest and latest time an instance can be restored to:' },
)

export const DBClusterAutomatedBackupSchema = t.Object(
  {
    Engine: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    VpcId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    DBClusterAutomatedBackupsArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    DBClusterIdentifier: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    RestoreWindow: t.Optional(RestoreWindowSchema),
    MasterUsername: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    DbClusterResourceId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Region: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    LicenseModel: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Status: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    IAMDatabaseAuthenticationEnabled: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    ClusterCreateTime: t.Optional(t.Intersect([TStampSchema, t.Unknown()])),
    StorageEncrypted: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    AllocatedStorage: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    EngineVersion: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    DBClusterArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    BackupRetentionPeriod: t.Optional(t.Intersect([IntegerOptionalSchema, t.Unknown()])),
    EngineMode: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    AvailabilityZones: t.Optional(t.Intersect([AvailabilityZonesSchema, t.Unknown()])),
    Port: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    KmsKeyId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    StorageType: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Iops: t.Optional(t.Intersect([IntegerOptionalSchema, t.Unknown()])),
  },
  {
    description:
      'An automated backup of a DB cluster. It consists of system backups, transaction logs, and the database cluster properties that existed at the time you deleted the source cluster.',
  },
)

export const DeleteDBClusterAutomatedBackupResultSchema = t.Object({
  DBClusterAutomatedBackup: t.Optional(DBClusterAutomatedBackupSchema),
})

export const InvalidDBClusterAutomatedBackupStateFaultSchema = t.Unknown()

export const DBClusterAutomatedBackupNotFoundFaultSchema = t.Unknown()

export const InvalidDBClusterEndpointStateFaultSchema = t.Unknown()

export const DBClusterEndpointNotFoundFaultSchema = t.Unknown()

export const InvalidDBParameterGroupStateFaultSchema = t.Unknown()

export const DeleteDBClusterSnapshotResultSchema = t.Object({
  DBClusterSnapshot: t.Optional(DBClusterSnapshotSchema),
})

export const DeleteDBInstanceResultSchema = t.Object({ DBInstance: t.Optional(DBInstanceSchema) })

export const DBInstanceAutomatedBackupQuotaExceededFaultSchema = t.Unknown()

export const DBInstanceAutomatedBackupSchema = t.Object(
  {
    DBInstanceArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    DbiResourceId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Region: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    DBInstanceIdentifier: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    RestoreWindow: t.Optional(t.Intersect([RestoreWindowSchema, t.Unknown()])),
    AllocatedStorage: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    Status: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Port: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    AvailabilityZone: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    VpcId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    InstanceCreateTime: t.Optional(t.Intersect([TStampSchema, t.Unknown()])),
    MasterUsername: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Engine: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    EngineVersion: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    LicenseModel: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Iops: t.Optional(t.Intersect([IntegerOptionalSchema, t.Unknown()])),
    OptionGroupName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    TdeCredentialArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Encrypted: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    StorageType: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    KmsKeyId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Timezone: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    IAMDatabaseAuthenticationEnabled: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    BackupRetentionPeriod: t.Optional(t.Intersect([IntegerOptionalSchema, t.Unknown()])),
    DBInstanceAutomatedBackupsArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    DBInstanceAutomatedBackupsReplications: t.Optional(
      t.Intersect([DBInstanceAutomatedBackupsReplicationListSchema, t.Unknown()]),
    ),
    BackupTarget: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    StorageThroughput: t.Optional(t.Intersect([IntegerOptionalSchema, t.Unknown()])),
  },
  {
    description:
      'An automated backup of a DB instance. It consists of system backups, transaction logs, and the database instance properties that existed at the time you deleted the source instance.',
  },
)

export const DeleteDBInstanceAutomatedBackupResultSchema = t.Object({
  DBInstanceAutomatedBackup: t.Optional(DBInstanceAutomatedBackupSchema),
})

export const InvalidDBInstanceAutomatedBackupStateFaultSchema = t.Unknown()

export const DBInstanceAutomatedBackupNotFoundFaultSchema = t.Unknown()

export const DeleteDBProxyResponseSchema = t.Object({
  DBProxy: t.Optional(t.Intersect([DBProxySchema, t.Unknown()])),
})

export const DeleteDBProxyEndpointResponseSchema = t.Object({
  DBProxyEndpoint: t.Optional(t.Intersect([DBProxyEndpointSchema, t.Unknown()])),
})

export const DBProxyEndpointNotFoundFaultSchema = t.Unknown()

export const InvalidDBProxyEndpointStateFaultSchema = t.Unknown()

export const DeleteDBSnapshotResultSchema = t.Object({ DBSnapshot: t.Optional(DBSnapshotSchema) })

export const InvalidDBSubnetStateFaultSchema = t.Unknown()

export const DeleteEventSubscriptionResultSchema = t.Object({
  EventSubscription: t.Optional(EventSubscriptionSchema),
})

export const InvalidEventSubscriptionStateFaultSchema = t.Unknown()

export const DeleteGlobalClusterResultSchema = t.Object({
  GlobalCluster: t.Optional(GlobalClusterSchema),
})

export const InvalidOptionGroupStateFaultSchema = t.Unknown()

export const DeregisterDBProxyTargetsResponseSchema = t.Object({})

export const DBProxyTargetNotFoundFaultSchema = t.Unknown()

export const LongSchema = t.Integer({ maximum: 9007199254740991 })

export const AccountQuotaSchema = t.Object(
  {
    AccountQuotaName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Used: t.Optional(t.Intersect([LongSchema, t.Unknown()])),
    Max: t.Optional(t.Intersect([LongSchema, t.Unknown()])),
  },
  {
    description:
      '<p>Describes a quota for an Amazon Web Services account.</p> <p>The following are account quotas:</p> <ul> <li> <p> <code>AllocatedStorage</code> - The total allocated storage per account, in GiB. The used value is the total allocated storage in the account, in GiB.</p> </li> <li> <p> <code>AuthorizationsPerDBSecurityGroup</code> - The number of ingress rules per DB security group. The used value is the highest number of ingress rules in a DB security group in the account. Other DB security groups in the account might have a lower number of ingress rules.</p> </li> <li> <p> <code>CustomEndpointsPerDBCluster</code> - The number of custom endpoints per DB cluster. The used value is the highest number of custom endpoints in a DB clusters in the account. Other DB clusters in the account might have a lower number of custom endpoints.</p> </li> <li> <p> <code>DBClusterParameterGroups</code> - The number of DB cluster parameter groups per account, excluding default parameter groups. The used value is the count of nondefault DB cluster parameter groups in the account.</p> </li> <li> <p> <code>DBClusterRoles</code> - The number of associated Amazon Web Services Identity and Access Management (IAM) roles per DB cluster. The used value is the highest number of associated IAM roles for a DB cluster in the account. Other DB clusters in the account might have a lower number of associated IAM roles.</p> </li> <li> <p> <code>DBClusters</code> - The number of DB clusters per account. The used value is the count of DB clusters in the account.</p> </li> <li> <p> <code>DBInstanceRoles</code> - The number of associated IAM roles per DB instance. The used value is the highest number of associated IAM roles for a DB instance in the account. Other DB instances in the account might have a lower number of associated IAM roles.</p> </li> <li> <p> <code>DBInstances</code> - The number of DB instances per account. The used value is the count of the DB instances in the account.</p> <p>Amazon RDS DB instances, Amazon Aurora DB instances, Amazon Neptune instances, and Amazon DocumentDB instances apply to this quota.</p> </li> <li> <p> <code>DBParameterGroups</code> - The number of DB parameter groups per account, excluding default parameter groups. The used value is the count of nondefault DB parameter groups in the account.</p> </li> <li> <p> <code>DBSecurityGroups</code> - The number of DB security groups (not VPC security groups) per account, excluding the default security group. The used value is the count of nondefault DB security groups in the account.</p> </li> <li> <p> <code>DBSubnetGroups</code> - The number of DB subnet groups per account. The used value is the count of the DB subnet groups in the account.</p> </li> <li> <p> <code>EventSubscriptions</code> - The number of event subscriptions per account. The used value is the count of the event subscriptions in the account.</p> </li> <li> <p> <code>ManualClusterSnapshots</code> - The number of manual DB cluster snapshots per account. The used value is the count of the manual DB cluster snapshots in the account.</p> </li> <li> <p> <code>ManualSnapshots</code> - The number of manual DB instance snapshots per account. The used value is the count of the manual DB instance snapshots in the account.</p> </li> <li> <p> <code>OptionGroups</code> - The number of DB option groups per account, excluding default option groups. The used value is the count of nondefault DB option groups in the account.</p> </li> <li> <p> <code>ReadReplicasPerMaster</code> - The number of read replicas per DB instance. The used value is the highest number of read replicas for a DB instance in the account. Other DB instances in the account might have a lower number of read replicas.</p> </li> <li> <p> <code>ReservedDBInstances</code> - The number of reserved DB instances per account. The used value is the count of the active reserved DB instances in the account.</p> </li> <li> <p> <code>SubnetsPerDBSubnetGroup</code> - The number of subnets per DB subnet group. The used value is highest number of subnets for a DB subnet group in the account. Other DB subnet groups in the account might have a lower number of subnets.</p> </li> </ul> <p>For more information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/CHAP_Limits.html">Quotas for Amazon RDS</a> in the <i>Amazon RDS User Guide</i> and <a href="https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/CHAP_Limits.html">Quotas for Amazon Aurora</a> in the <i>Amazon Aurora User Guide</i>.</p>',
  },
)

export const AccountQuotaListSchema = t.Array(t.Intersect([AccountQuotaSchema, t.Unknown()]))

export const AccountAttributesMessageSchema = t.Object(
  { AccountQuotas: t.Optional(t.Intersect([AccountQuotaListSchema, t.Unknown()])) },
  { description: 'Data returned by the <b>DescribeAccountAttributes</b> action.' },
)

export const BlueGreenDeploymentListSchema = t.Array(BlueGreenDeploymentSchema)

export const DescribeBlueGreenDeploymentsResponseSchema = t.Object({
  BlueGreenDeployments: t.Optional(t.Intersect([BlueGreenDeploymentListSchema, t.Unknown()])),
  Marker: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const FilterValueListSchema = t.Array(t.Intersect([StringSchema, t.Unknown()]))

export const FilterSchema = t.Object(
  {
    Name: t.Intersect([StringSchema, t.Unknown()]),
    Values: t.Intersect([FilterValueListSchema, t.Unknown()]),
  },
  {
    description:
      '<p>A filter name and value pair that is used to return a more specific list of results from a describe operation. Filters can be used to match a set of resources by specific criteria, such as IDs. The filters supported by a describe operation are documented with the describe operation.</p> <note> <p>Currently, wildcards are not supported in filters.</p> </note> <p>The following actions can be filtered:</p> <ul> <li> <p> <code>DescribeDBClusterBacktracks</code> </p> </li> <li> <p> <code>DescribeDBClusterEndpoints</code> </p> </li> <li> <p> <code>DescribeDBClusters</code> </p> </li> <li> <p> <code>DescribeDBInstances</code> </p> </li> <li> <p> <code>DescribePendingMaintenanceActions</code> </p> </li> </ul>',
  },
)

export const CertificateSchema = t.Object(
  {
    CertificateIdentifier: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    CertificateType: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Thumbprint: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ValidFrom: t.Optional(t.Intersect([TStampSchema, t.Unknown()])),
    ValidTill: t.Optional(t.Intersect([TStampSchema, t.Unknown()])),
    CertificateArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    CustomerOverride: t.Optional(t.Intersect([BooleanOptionalSchema, t.Unknown()])),
    CustomerOverrideValidTill: t.Optional(t.Intersect([TStampSchema, t.Unknown()])),
  },
  {
    description:
      '<p>A CA certificate for an Amazon Web Services account.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/UsingWithRDS.SSL.html">Using SSL/TLS to encrypt a connection to a DB instance</a> in the <i>Amazon RDS User Guide</i> and <a href="https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/UsingWithRDS.SSL.html"> Using SSL/TLS to encrypt a connection to a DB cluster</a> in the <i>Amazon Aurora User Guide</i>.</p>',
  },
)

export const CertificateListSchema = t.Array(t.Intersect([CertificateSchema, t.Unknown()]))

export const CertificateMessageSchema = t.Object(
  {
    Certificates: t.Optional(t.Intersect([CertificateListSchema, t.Unknown()])),
    Marker: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'Data returned by the <b>DescribeCertificates</b> action.' },
)

export const DBClusterAutomatedBackupListSchema = t.Array(
  t.Intersect([DBClusterAutomatedBackupSchema, t.Unknown()]),
)

export const DBClusterAutomatedBackupMessageSchema = t.Object({
  Marker: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  DBClusterAutomatedBackups: t.Optional(
    t.Intersect([DBClusterAutomatedBackupListSchema, t.Unknown()]),
  ),
})

export const DBClusterBacktrackListSchema = t.Array(
  t.Intersect([DBClusterBacktrackSchema, t.Unknown()]),
)

export const DBClusterBacktrackMessageSchema = t.Object(
  {
    Marker: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    DBClusterBacktracks: t.Optional(t.Intersect([DBClusterBacktrackListSchema, t.Unknown()])),
  },
  {
    description:
      'Contains the result of a successful invocation of the <code>DescribeDBClusterBacktracks</code> action.',
  },
)

export const DBClusterBacktrackNotFoundFaultSchema = t.Unknown()

export const DBClusterEndpointListSchema = t.Array(
  t.Intersect([DBClusterEndpointSchema, t.Unknown()]),
)

export const DBClusterEndpointMessageSchema = t.Object({
  Marker: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  DBClusterEndpoints: t.Optional(t.Intersect([DBClusterEndpointListSchema, t.Unknown()])),
})

export const DBClusterParameterGroupListSchema = t.Array(
  t.Intersect([DBClusterParameterGroupSchema, t.Unknown()]),
)

export const DBClusterParameterGroupsMessageSchema = t.Object(
  {
    Marker: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    DBClusterParameterGroups: t.Optional(
      t.Intersect([DBClusterParameterGroupListSchema, t.Unknown()]),
    ),
  },
  { description: '<p/>' },
)

export const ApplyMethodSchema = t.UnionEnum(['immediate', 'pending-reboot'], {
  default: undefined,
})

export const ParameterSchema = t.Object(
  {
    ParameterName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ParameterValue: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Description: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Source: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ApplyType: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    DataType: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    AllowedValues: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    IsModifiable: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    MinimumEngineVersion: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ApplyMethod: t.Optional(t.Intersect([ApplyMethodSchema, t.Unknown()])),
    SupportedEngineModes: t.Optional(t.Intersect([EngineModeListSchema, t.Unknown()])),
  },
  {
    description:
      '<p>This data type is used as a request parameter in the <code>ModifyDBParameterGroup</code> and <code>ResetDBParameterGroup</code> actions.</p> <p>This data type is used as a response element in the <code>DescribeEngineDefaultParameters</code> and <code>DescribeDBParameters</code> actions.</p>',
  },
)

export const ParametersListSchema = t.Array(t.Intersect([ParameterSchema, t.Unknown()]))

export const DBClusterParameterGroupDetailsSchema = t.Object(
  {
    Parameters: t.Optional(t.Intersect([ParametersListSchema, t.Unknown()])),
    Marker: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  {
    description:
      'Provides details about a DB cluster parameter group including the parameters in the DB cluster parameter group.',
  },
)

export const AttributeValueListSchema = t.Array(t.Intersect([StringSchema, t.Unknown()]))

export const DBClusterSnapshotAttributeSchema = t.Object(
  {
    AttributeName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    AttributeValues: t.Optional(t.Intersect([AttributeValueListSchema, t.Unknown()])),
  },
  {
    description:
      '<p>Contains the name and values of a manual DB cluster snapshot attribute.</p> <p>Manual DB cluster snapshot attributes are used to authorize other Amazon Web Services accounts to restore a manual DB cluster snapshot. For more information, see the <code>ModifyDBClusterSnapshotAttribute</code> API action.</p>',
  },
)

export const DBClusterSnapshotAttributeListSchema = t.Array(
  t.Intersect([DBClusterSnapshotAttributeSchema, t.Unknown()]),
)

export const DBClusterSnapshotAttributesResultSchema = t.Object(
  {
    DBClusterSnapshotIdentifier: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    DBClusterSnapshotAttributes: t.Optional(
      t.Intersect([DBClusterSnapshotAttributeListSchema, t.Unknown()]),
    ),
  },
  {
    description:
      '<p>Contains the results of a successful call to the <code>DescribeDBClusterSnapshotAttributes</code> API action.</p> <p>Manual DB cluster snapshot attributes are used to authorize other Amazon Web Services accounts to copy or restore a manual DB cluster snapshot. For more information, see the <code>ModifyDBClusterSnapshotAttribute</code> API action.</p>',
  },
)

export const DescribeDBClusterSnapshotAttributesResultSchema = t.Object({
  DBClusterSnapshotAttributesResult: t.Optional(DBClusterSnapshotAttributesResultSchema),
})

export const DBClusterSnapshotListSchema = t.Array(
  t.Intersect([DBClusterSnapshotSchema, t.Unknown()]),
)

export const DBClusterSnapshotMessageSchema = t.Object(
  {
    Marker: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    DBClusterSnapshots: t.Optional(t.Intersect([DBClusterSnapshotListSchema, t.Unknown()])),
  },
  {
    description:
      'Provides a list of DB cluster snapshots for the user as the result of a call to the <code>DescribeDBClusterSnapshots</code> action.',
  },
)

export const DBClusterListSchema = t.Array(t.Intersect([DBClusterSchema, t.Unknown()]))

export const DBClusterMessageSchema = t.Object(
  {
    Marker: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    DBClusters: t.Optional(t.Intersect([DBClusterListSchema, t.Unknown()])),
  },
  {
    description:
      'Contains the result of a successful invocation of the <code>DescribeDBClusters</code> action.',
  },
)

export const DBEngineVersionListSchema = t.Array(t.Intersect([DBEngineVersionSchema, t.Unknown()]))

export const DBEngineVersionMessageSchema = t.Object(
  {
    Marker: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    DBEngineVersions: t.Optional(t.Intersect([DBEngineVersionListSchema, t.Unknown()])),
  },
  {
    description:
      'Contains the result of a successful invocation of the <code>DescribeDBEngineVersions</code> action.',
  },
)

export const DBInstanceAutomatedBackupListSchema = t.Array(
  t.Intersect([DBInstanceAutomatedBackupSchema, t.Unknown()]),
)

export const DBInstanceAutomatedBackupMessageSchema = t.Object(
  {
    Marker: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    DBInstanceAutomatedBackups: t.Optional(
      t.Intersect([DBInstanceAutomatedBackupListSchema, t.Unknown()]),
    ),
  },
  {
    description:
      'Contains the result of a successful invocation of the <code>DescribeDBInstanceAutomatedBackups</code> action.',
  },
)

export const DBInstanceListSchema = t.Array(t.Intersect([DBInstanceSchema, t.Unknown()]))

export const DBInstanceMessageSchema = t.Object(
  {
    Marker: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    DBInstances: t.Optional(t.Intersect([DBInstanceListSchema, t.Unknown()])),
  },
  {
    description:
      'Contains the result of a successful invocation of the <code>DescribeDBInstances</code> action.',
  },
)

export const DescribeDBLogFilesDetailsSchema = t.Object(
  {
    LogFileName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    LastWritten: t.Optional(t.Intersect([LongSchema, t.Unknown()])),
    Size: t.Optional(t.Intersect([LongSchema, t.Unknown()])),
  },
  {
    description: 'This data type is used as a response element to <code>DescribeDBLogFiles</code>.',
  },
)

export const DescribeDBLogFilesListSchema = t.Array(
  t.Intersect([DescribeDBLogFilesDetailsSchema, t.Unknown()]),
)

export const DescribeDBLogFilesResponseSchema = t.Object(
  {
    DescribeDBLogFiles: t.Optional(t.Intersect([DescribeDBLogFilesListSchema, t.Unknown()])),
    Marker: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'The response from a call to <code>DescribeDBLogFiles</code>.' },
)

export const DBParameterGroupListSchema = t.Array(
  t.Intersect([DBParameterGroupSchema, t.Unknown()]),
)

export const DBParameterGroupsMessageSchema = t.Object(
  {
    Marker: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    DBParameterGroups: t.Optional(t.Intersect([DBParameterGroupListSchema, t.Unknown()])),
  },
  {
    description:
      'Contains the result of a successful invocation of the <code>DescribeDBParameterGroups</code> action.',
  },
)

export const DBParameterGroupDetailsSchema = t.Object(
  {
    Parameters: t.Optional(t.Intersect([ParametersListSchema, t.Unknown()])),
    Marker: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  {
    description:
      'Contains the result of a successful invocation of the <code>DescribeDBParameters</code> action.',
  },
)

export const DBProxyListSchema = t.Array(DBProxySchema)

export const DescribeDBProxiesResponseSchema = t.Object({
  DBProxies: t.Optional(t.Intersect([DBProxyListSchema, t.Unknown()])),
  Marker: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const DBProxyEndpointListSchema = t.Array(DBProxyEndpointSchema)

export const DescribeDBProxyEndpointsResponseSchema = t.Object({
  DBProxyEndpoints: t.Optional(t.Intersect([DBProxyEndpointListSchema, t.Unknown()])),
  Marker: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const ConnectionPoolConfigurationInfoSchema = t.Object(
  {
    MaxConnectionsPercent: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    MaxIdleConnectionsPercent: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    ConnectionBorrowTimeout: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    SessionPinningFilters: t.Optional(t.Intersect([StringListSchema, t.Unknown()])),
    InitQuery: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  {
    description:
      'Displays the settings that control the size and behavior of the connection pool associated with a <code>DBProxyTarget</code>.',
  },
)

export const DBProxyTargetGroupSchema = t.Object(
  {
    DBProxyName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    TargetGroupName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    TargetGroupArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    IsDefault: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    Status: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ConnectionPoolConfig: t.Optional(
      t.Intersect([ConnectionPoolConfigurationInfoSchema, t.Unknown()]),
    ),
    CreatedDate: t.Optional(t.Intersect([TStampSchema, t.Unknown()])),
    UpdatedDate: t.Optional(t.Intersect([TStampSchema, t.Unknown()])),
  },
  {
    description:
      '<p>Represents a set of RDS DB instances, Aurora DB clusters, or both that a proxy can connect to. Currently, each target group is associated with exactly one RDS DB instance or Aurora DB cluster.</p> <p>This data type is used as a response element in the <code>DescribeDBProxyTargetGroups</code> action.</p>',
  },
)

export const TargetGroupListSchema = t.Array(DBProxyTargetGroupSchema)

export const DescribeDBProxyTargetGroupsResponseSchema = t.Object({
  TargetGroups: t.Optional(t.Intersect([TargetGroupListSchema, t.Unknown()])),
  Marker: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const TargetTypeSchema = t.UnionEnum(
  ['RDS_INSTANCE', 'RDS_SERVERLESS_ENDPOINT', 'TRACKED_CLUSTER'],
  { default: undefined },
)

export const TargetRoleSchema = t.UnionEnum(['READ_WRITE', 'READ_ONLY', 'UNKNOWN'], {
  default: undefined,
})

export const TargetStateSchema = t.UnionEnum(['REGISTERING', 'AVAILABLE', 'UNAVAILABLE'], {
  default: undefined,
})

export const TargetHealthReasonSchema = t.UnionEnum(
  [
    'UNREACHABLE',
    'CONNECTION_FAILED',
    'AUTH_FAILURE',
    'PENDING_PROXY_CAPACITY',
    'INVALID_REPLICATION_STATE',
  ],
  { default: undefined },
)

export const TargetHealthSchema = t.Object(
  {
    State: t.Optional(t.Intersect([TargetStateSchema, t.Unknown()])),
    Reason: t.Optional(t.Intersect([TargetHealthReasonSchema, t.Unknown()])),
    Description: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'Information about the connection health of an RDS Proxy target.' },
)

export const DBProxyTargetSchema = t.Object(
  {
    TargetArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Endpoint: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    TrackedClusterId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    RdsResourceId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Port: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    Type: t.Optional(t.Intersect([TargetTypeSchema, t.Unknown()])),
    Role: t.Optional(t.Intersect([TargetRoleSchema, t.Unknown()])),
    TargetHealth: t.Optional(t.Intersect([TargetHealthSchema, t.Unknown()])),
  },
  {
    description:
      '<p>Contains the details for an RDS Proxy target. It represents an RDS DB instance or Aurora DB cluster that the proxy can connect to. One or more targets are associated with an RDS Proxy target group.</p> <p>This data type is used as a response element in the <code>DescribeDBProxyTargets</code> action.</p>',
  },
)

export const TargetListSchema = t.Array(DBProxyTargetSchema)

export const DescribeDBProxyTargetsResponseSchema = t.Object({
  Targets: t.Optional(t.Intersect([TargetListSchema, t.Unknown()])),
  Marker: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const DBSecurityGroupsSchema = t.Array(t.Intersect([DBSecurityGroupSchema, t.Unknown()]))

export const DBSecurityGroupMessageSchema = t.Object(
  {
    Marker: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    DBSecurityGroups: t.Optional(t.Intersect([DBSecurityGroupsSchema, t.Unknown()])),
  },
  {
    description:
      'Contains the result of a successful invocation of the <code>DescribeDBSecurityGroups</code> action.',
  },
)

export const DBSnapshotAttributeSchema = t.Object(
  {
    AttributeName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    AttributeValues: t.Optional(t.Intersect([AttributeValueListSchema, t.Unknown()])),
  },
  {
    description:
      '<p>Contains the name and values of a manual DB snapshot attribute</p> <p>Manual DB snapshot attributes are used to authorize other Amazon Web Services accounts to restore a manual DB snapshot. For more information, see the <code>ModifyDBSnapshotAttribute</code> API.</p>',
  },
)

export const DBSnapshotAttributeListSchema = t.Array(
  t.Intersect([DBSnapshotAttributeSchema, t.Unknown()]),
)

export const DBSnapshotAttributesResultSchema = t.Object(
  {
    DBSnapshotIdentifier: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    DBSnapshotAttributes: t.Optional(t.Intersect([DBSnapshotAttributeListSchema, t.Unknown()])),
  },
  {
    description:
      '<p>Contains the results of a successful call to the <code>DescribeDBSnapshotAttributes</code> API action.</p> <p>Manual DB snapshot attributes are used to authorize other Amazon Web Services accounts to copy or restore a manual DB snapshot. For more information, see the <code>ModifyDBSnapshotAttribute</code> API action.</p>',
  },
)

export const DescribeDBSnapshotAttributesResultSchema = t.Object({
  DBSnapshotAttributesResult: t.Optional(DBSnapshotAttributesResultSchema),
})

export const DBSnapshotListSchema = t.Array(t.Intersect([DBSnapshotSchema, t.Unknown()]))

export const DBSnapshotMessageSchema = t.Object(
  {
    Marker: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    DBSnapshots: t.Optional(t.Intersect([DBSnapshotListSchema, t.Unknown()])),
  },
  {
    description:
      'Contains the result of a successful invocation of the <code>DescribeDBSnapshots</code> action.',
  },
)

export const DBSubnetGroupsSchema = t.Array(t.Intersect([DBSubnetGroupSchema, t.Unknown()]))

export const DBSubnetGroupMessageSchema = t.Object(
  {
    Marker: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    DBSubnetGroups: t.Optional(t.Intersect([DBSubnetGroupsSchema, t.Unknown()])),
  },
  {
    description:
      'Contains the result of a successful invocation of the <code>DescribeDBSubnetGroups</code> action.',
  },
)

export const EngineDefaultsSchema = t.Object(
  {
    DBParameterGroupFamily: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Marker: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Parameters: t.Optional(t.Intersect([ParametersListSchema, t.Unknown()])),
  },
  {
    description:
      'Contains the result of a successful invocation of the <code>DescribeEngineDefaultParameters</code> action.',
  },
)

export const DescribeEngineDefaultClusterParametersResultSchema = t.Object({
  EngineDefaults: t.Optional(EngineDefaultsSchema),
})

export const DescribeEngineDefaultParametersResultSchema = t.Object({
  EngineDefaults: t.Optional(EngineDefaultsSchema),
})

export const EventCategoriesMapSchema = t.Object(
  {
    SourceType: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    EventCategories: t.Optional(t.Intersect([EventCategoriesListSchema, t.Unknown()])),
  },
  {
    description:
      'Contains the results of a successful invocation of the <a href="https://docs.aws.amazon.com/AmazonRDS/latest/APIReference/API_DescribeEventCategories.html">DescribeEventCategories</a> operation.',
  },
)

export const EventCategoriesMapListSchema = t.Array(
  t.Intersect([EventCategoriesMapSchema, t.Unknown()]),
)

export const EventCategoriesMessageSchema = t.Object(
  { EventCategoriesMapList: t.Optional(t.Intersect([EventCategoriesMapListSchema, t.Unknown()])) },
  { description: 'Data returned from the <code>DescribeEventCategories</code> operation.' },
)

export const EventSubscriptionsListSchema = t.Array(
  t.Intersect([EventSubscriptionSchema, t.Unknown()]),
)

export const EventSubscriptionsMessageSchema = t.Object(
  {
    Marker: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    EventSubscriptionsList: t.Optional(t.Intersect([EventSubscriptionsListSchema, t.Unknown()])),
  },
  { description: 'Data returned by the <b>DescribeEventSubscriptions</b> action.' },
)

export const SourceTypeSchema = t.UnionEnum(
  [
    'db-instance',
    'db-parameter-group',
    'db-security-group',
    'db-snapshot',
    'db-cluster',
    'db-cluster-snapshot',
    'custom-engine-version',
    'db-proxy',
    'blue-green-deployment',
  ],
  { default: undefined },
)

export const EventSchema = t.Object(
  {
    SourceIdentifier: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    SourceType: t.Optional(t.Intersect([SourceTypeSchema, t.Unknown()])),
    Message: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    EventCategories: t.Optional(t.Intersect([EventCategoriesListSchema, t.Unknown()])),
    Date: t.Optional(t.Intersect([TStampSchema, t.Unknown()])),
    SourceArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  {
    description:
      'This data type is used as a response element in the <a href="https://docs.aws.amazon.com/AmazonRDS/latest/APIReference/API_DescribeEvents.html">DescribeEvents</a> action.',
  },
)

export const EventListSchema = t.Array(t.Intersect([EventSchema, t.Unknown()]))

export const EventsMessageSchema = t.Object(
  {
    Marker: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Events: t.Optional(t.Intersect([EventListSchema, t.Unknown()])),
  },
  {
    description:
      'Contains the result of a successful invocation of the <code>DescribeEvents</code> action.',
  },
)

export const ExportTasksListSchema = t.Array(t.Intersect([ExportTaskSchema, t.Unknown()]))

export const ExportTasksMessageSchema = t.Object({
  Marker: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  ExportTasks: t.Optional(t.Intersect([ExportTasksListSchema, t.Unknown()])),
})

export const GlobalClusterListSchema = t.Array(t.Intersect([GlobalClusterSchema, t.Unknown()]))

export const GlobalClustersMessageSchema = t.Object({
  Marker: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  GlobalClusters: t.Optional(t.Intersect([GlobalClusterListSchema, t.Unknown()])),
})

export const OptionsDependedOnSchema = t.Array(t.Intersect([StringSchema, t.Unknown()]))

export const OptionsConflictsWithSchema = t.Array(t.Intersect([StringSchema, t.Unknown()]))

export const MinimumEngineVersionPerAllowedValueSchema = t.Object(
  {
    AllowedValue: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    MinimumEngineVersion: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  {
    description:
      'The minimum DB engine version required for each corresponding allowed value for an option setting.',
  },
)

export const MinimumEngineVersionPerAllowedValueListSchema = t.Array(
  t.Intersect([MinimumEngineVersionPerAllowedValueSchema, t.Unknown()]),
)

export const OptionGroupOptionSettingSchema = t.Object(
  {
    SettingName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    SettingDescription: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    DefaultValue: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ApplyType: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    AllowedValues: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    IsModifiable: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    IsRequired: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    MinimumEngineVersionPerAllowedValue: t.Optional(
      t.Intersect([MinimumEngineVersionPerAllowedValueListSchema, t.Unknown()]),
    ),
  },
  {
    description:
      'Option group option settings are used to display settings available for each option with their default values and other information. These values are used with the DescribeOptionGroupOptions action.',
  },
)

export const OptionGroupOptionSettingsListSchema = t.Array(
  t.Intersect([OptionGroupOptionSettingSchema, t.Unknown()]),
)

export const OptionVersionSchema = t.Object(
  {
    Version: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    IsDefault: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  {
    description:
      'The version for an option. Option group option versions are returned by the <code>DescribeOptionGroupOptions</code> action.',
  },
)

export const OptionGroupOptionVersionsListSchema = t.Array(
  t.Intersect([OptionVersionSchema, t.Unknown()]),
)

export const OptionGroupOptionSchema = t.Object(
  {
    Name: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Description: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    EngineName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    MajorEngineVersion: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    MinimumRequiredMinorEngineVersion: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    PortRequired: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    DefaultPort: t.Optional(t.Intersect([IntegerOptionalSchema, t.Unknown()])),
    OptionsDependedOn: t.Optional(t.Intersect([OptionsDependedOnSchema, t.Unknown()])),
    OptionsConflictsWith: t.Optional(t.Intersect([OptionsConflictsWithSchema, t.Unknown()])),
    Persistent: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    Permanent: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    RequiresAutoMinorEngineVersionUpgrade: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    VpcOnly: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    SupportsOptionVersionDowngrade: t.Optional(t.Intersect([BooleanOptionalSchema, t.Unknown()])),
    OptionGroupOptionSettings: t.Optional(
      t.Intersect([OptionGroupOptionSettingsListSchema, t.Unknown()]),
    ),
    OptionGroupOptionVersions: t.Optional(
      t.Intersect([OptionGroupOptionVersionsListSchema, t.Unknown()]),
    ),
    CopyableCrossAccount: t.Optional(t.Intersect([BooleanOptionalSchema, t.Unknown()])),
  },
  { description: 'Available option.' },
)

export const OptionGroupOptionsListSchema = t.Array(
  t.Intersect([OptionGroupOptionSchema, t.Unknown()]),
  { description: 'List of available option group options.' },
)

export const OptionGroupOptionsMessageSchema = t.Object(
  {
    OptionGroupOptions: t.Optional(OptionGroupOptionsListSchema),
    Marker: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: '<p/>' },
)

export const OptionGroupsListSchema = t.Array(t.Intersect([OptionGroupSchema, t.Unknown()]))

export const OptionGroupsSchema = t.Object(
  {
    OptionGroupsList: t.Optional(t.Intersect([OptionGroupsListSchema, t.Unknown()])),
    Marker: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'List of option groups.' },
)

export const AvailabilityZoneListSchema = t.Array(
  t.Intersect([AvailabilityZoneSchema, t.Unknown()]),
)

export const AvailableProcessorFeatureSchema = t.Object(
  {
    Name: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    DefaultValue: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    AllowedValues: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  {
    description:
      '<p>Contains the available processor feature information for the DB instance class of a DB instance.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/Concepts.DBInstanceClass.html#USER_ConfigureProcessor">Configuring the Processor of the DB Instance Class</a> in the <i>Amazon RDS User Guide. </i> </p>',
  },
)

export const AvailableProcessorFeatureListSchema = t.Array(
  t.Intersect([AvailableProcessorFeatureSchema, t.Unknown()]),
)

export const ActivityStreamModeListSchema = t.Array(StringSchema)

export const OrderableDBInstanceOptionSchema = t.Object(
  {
    Engine: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    EngineVersion: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    DBInstanceClass: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    LicenseModel: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    AvailabilityZoneGroup: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    AvailabilityZones: t.Optional(t.Intersect([AvailabilityZoneListSchema, t.Unknown()])),
    MultiAZCapable: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    ReadReplicaCapable: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    Vpc: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    SupportsStorageEncryption: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    StorageType: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    SupportsIops: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    SupportsEnhancedMonitoring: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    SupportsIAMDatabaseAuthentication: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    SupportsPerformanceInsights: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    MinStorageSize: t.Optional(t.Intersect([IntegerOptionalSchema, t.Unknown()])),
    MaxStorageSize: t.Optional(t.Intersect([IntegerOptionalSchema, t.Unknown()])),
    MinIopsPerDbInstance: t.Optional(t.Intersect([IntegerOptionalSchema, t.Unknown()])),
    MaxIopsPerDbInstance: t.Optional(t.Intersect([IntegerOptionalSchema, t.Unknown()])),
    MinIopsPerGib: t.Optional(t.Intersect([DoubleOptionalSchema, t.Unknown()])),
    MaxIopsPerGib: t.Optional(t.Intersect([DoubleOptionalSchema, t.Unknown()])),
    AvailableProcessorFeatures: t.Optional(
      t.Intersect([AvailableProcessorFeatureListSchema, t.Unknown()]),
    ),
    SupportedEngineModes: t.Optional(t.Intersect([EngineModeListSchema, t.Unknown()])),
    SupportsStorageAutoscaling: t.Optional(t.Intersect([BooleanOptionalSchema, t.Unknown()])),
    SupportsKerberosAuthentication: t.Optional(t.Intersect([BooleanOptionalSchema, t.Unknown()])),
    OutpostCapable: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    SupportedActivityStreamModes: t.Optional(
      t.Intersect([ActivityStreamModeListSchema, t.Unknown()]),
    ),
    SupportsGlobalDatabases: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    SupportsClusters: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    SupportedNetworkTypes: t.Optional(t.Intersect([StringListSchema, t.Unknown()])),
    SupportsStorageThroughput: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    MinStorageThroughputPerDbInstance: t.Optional(
      t.Intersect([IntegerOptionalSchema, t.Unknown()]),
    ),
    MaxStorageThroughputPerDbInstance: t.Optional(
      t.Intersect([IntegerOptionalSchema, t.Unknown()]),
    ),
    MinStorageThroughputPerIops: t.Optional(t.Intersect([DoubleOptionalSchema, t.Unknown()])),
    MaxStorageThroughputPerIops: t.Optional(t.Intersect([DoubleOptionalSchema, t.Unknown()])),
  },
  {
    description:
      '<p>Contains a list of available options for a DB instance.</p> <p>This data type is used as a response element in the <code>DescribeOrderableDBInstanceOptions</code> action.</p>',
  },
)

export const OrderableDBInstanceOptionsListSchema = t.Array(
  t.Intersect([OrderableDBInstanceOptionSchema, t.Unknown()]),
)

export const OrderableDBInstanceOptionsMessageSchema = t.Object(
  {
    OrderableDBInstanceOptions: t.Optional(
      t.Intersect([OrderableDBInstanceOptionsListSchema, t.Unknown()]),
    ),
    Marker: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  {
    description:
      'Contains the result of a successful invocation of the <code>DescribeOrderableDBInstanceOptions</code> action.',
  },
)

export const PendingMaintenanceActionsSchema = t.Array(
  t.Intersect([ResourcePendingMaintenanceActionsSchema, t.Unknown()]),
)

export const PendingMaintenanceActionsMessageSchema = t.Object(
  {
    PendingMaintenanceActions: t.Optional(
      t.Intersect([PendingMaintenanceActionsSchema, t.Unknown()]),
    ),
    Marker: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'Data returned from the <b>DescribePendingMaintenanceActions</b> action.' },
)

export const DoubleSchema = t.Number({ format: 'double' })

export const RecurringChargeSchema = t.Object(
  {
    RecurringChargeAmount: t.Optional(t.Intersect([DoubleSchema, t.Unknown()])),
    RecurringChargeFrequency: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  {
    description:
      'This data type is used as a response element in the <code>DescribeReservedDBInstances</code> and <code>DescribeReservedDBInstancesOfferings</code> actions.',
  },
)

export const RecurringChargeListSchema = t.Array(t.Intersect([RecurringChargeSchema, t.Unknown()]))

export const ReservedDBInstanceSchema = t.Object(
  {
    ReservedDBInstanceId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ReservedDBInstancesOfferingId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    DBInstanceClass: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    StartTime: t.Optional(t.Intersect([TStampSchema, t.Unknown()])),
    Duration: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    FixedPrice: t.Optional(t.Intersect([DoubleSchema, t.Unknown()])),
    UsagePrice: t.Optional(t.Intersect([DoubleSchema, t.Unknown()])),
    CurrencyCode: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    DBInstanceCount: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    ProductDescription: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    OfferingType: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    MultiAZ: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    State: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    RecurringCharges: t.Optional(t.Intersect([RecurringChargeListSchema, t.Unknown()])),
    ReservedDBInstanceArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    LeaseId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  {
    description:
      'This data type is used as a response element in the <code>DescribeReservedDBInstances</code> and <code>PurchaseReservedDBInstancesOffering</code> actions.',
  },
)

export const ReservedDBInstanceListSchema = t.Array(
  t.Intersect([ReservedDBInstanceSchema, t.Unknown()]),
)

export const ReservedDBInstanceMessageSchema = t.Object(
  {
    Marker: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ReservedDBInstances: t.Optional(t.Intersect([ReservedDBInstanceListSchema, t.Unknown()])),
  },
  {
    description:
      'Contains the result of a successful invocation of the <code>DescribeReservedDBInstances</code> action.',
  },
)

export const ReservedDBInstanceNotFoundFaultSchema = t.Unknown()

export const ReservedDBInstancesOfferingSchema = t.Object(
  {
    ReservedDBInstancesOfferingId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    DBInstanceClass: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Duration: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    FixedPrice: t.Optional(t.Intersect([DoubleSchema, t.Unknown()])),
    UsagePrice: t.Optional(t.Intersect([DoubleSchema, t.Unknown()])),
    CurrencyCode: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ProductDescription: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    OfferingType: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    MultiAZ: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    RecurringCharges: t.Optional(t.Intersect([RecurringChargeListSchema, t.Unknown()])),
  },
  {
    description:
      'This data type is used as a response element in the <code>DescribeReservedDBInstancesOfferings</code> action.',
  },
)

export const ReservedDBInstancesOfferingListSchema = t.Array(
  t.Intersect([ReservedDBInstancesOfferingSchema, t.Unknown()]),
)

export const ReservedDBInstancesOfferingMessageSchema = t.Object(
  {
    Marker: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ReservedDBInstancesOfferings: t.Optional(
      t.Intersect([ReservedDBInstancesOfferingListSchema, t.Unknown()]),
    ),
  },
  {
    description:
      'Contains the result of a successful invocation of the <code>DescribeReservedDBInstancesOfferings</code> action.',
  },
)

export const ReservedDBInstancesOfferingNotFoundFaultSchema = t.Unknown()

export const SourceRegionSchema = t.Object(
  {
    RegionName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Endpoint: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Status: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    SupportsDBInstanceAutomatedBackupsReplication: t.Optional(
      t.Intersect([BooleanSchema, t.Unknown()]),
    ),
  },
  {
    description:
      'Contains an Amazon Web Services Region name as the result of a successful call to the <code>DescribeSourceRegions</code> action.',
  },
)

export const SourceRegionListSchema = t.Array(t.Intersect([SourceRegionSchema, t.Unknown()]))

export const SourceRegionMessageSchema = t.Object(
  {
    Marker: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    SourceRegions: t.Optional(t.Intersect([SourceRegionListSchema, t.Unknown()])),
  },
  {
    description:
      'Contains the result of a successful invocation of the <code>DescribeSourceRegions</code> action.',
  },
)

export const RangeSchema = t.Object(
  {
    From: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    To: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    Step: t.Optional(t.Intersect([IntegerOptionalSchema, t.Unknown()])),
  },
  { description: 'A range of integer values.' },
)

export const RangeListSchema = t.Array(t.Intersect([RangeSchema, t.Unknown()]))

export const DoubleRangeSchema = t.Object(
  {
    From: t.Optional(t.Intersect([DoubleSchema, t.Unknown()])),
    To: t.Optional(t.Intersect([DoubleSchema, t.Unknown()])),
  },
  { description: 'A range of double values.' },
)

export const DoubleRangeListSchema = t.Array(t.Intersect([DoubleRangeSchema, t.Unknown()]))

export const ValidStorageOptionsSchema = t.Object(
  {
    StorageType: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    StorageSize: t.Optional(t.Intersect([RangeListSchema, t.Unknown()])),
    ProvisionedIops: t.Optional(t.Intersect([RangeListSchema, t.Unknown()])),
    IopsToStorageRatio: t.Optional(t.Intersect([DoubleRangeListSchema, t.Unknown()])),
    SupportsStorageAutoscaling: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    ProvisionedStorageThroughput: t.Optional(t.Intersect([RangeListSchema, t.Unknown()])),
    StorageThroughputToIopsRatio: t.Optional(t.Intersect([DoubleRangeListSchema, t.Unknown()])),
  },
  {
    description:
      'Information about valid modifications that you can make to your DB instance. Contains the result of a successful call to the <code>DescribeValidDBInstanceModifications</code> action.',
  },
)

export const ValidStorageOptionsListSchema = t.Array(
  t.Intersect([ValidStorageOptionsSchema, t.Unknown()]),
)

export const ValidDBInstanceModificationsMessageSchema = t.Object(
  {
    Storage: t.Optional(t.Intersect([ValidStorageOptionsListSchema, t.Unknown()])),
    ValidProcessorFeatures: t.Optional(
      t.Intersect([AvailableProcessorFeatureListSchema, t.Unknown()]),
    ),
  },
  {
    description:
      'Information about valid modifications that you can make to your DB instance. Contains the result of a successful call to the <code>DescribeValidDBInstanceModifications</code> action. You can use this information when you call <code>ModifyDBInstance</code>.',
  },
)

export const DescribeValidDBInstanceModificationsResultSchema = t.Object({
  ValidDBInstanceModificationsMessage: t.Optional(ValidDBInstanceModificationsMessageSchema),
})

export const DownloadDBLogFilePortionDetailsSchema = t.Object(
  {
    LogFileData: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Marker: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    AdditionalDataPending: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  {
    description:
      'This data type is used as a response element to <code>DownloadDBLogFilePortion</code>.',
  },
)

export const DBLogFileNotFoundFaultSchema = t.Unknown()

export const FailoverDBClusterResultSchema = t.Object({ DBCluster: t.Optional(DBClusterSchema) })

export const FailoverGlobalClusterResultSchema = t.Object({
  GlobalCluster: t.Optional(GlobalClusterSchema),
})

export const TagListMessageSchema = t.Object(
  { TagList: t.Optional(t.Intersect([TagListSchema, t.Unknown()])) },
  { description: '<p/>' },
)

export const ModifyActivityStreamResponseSchema = t.Object({
  KmsKeyId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  KinesisStreamName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  Status: t.Optional(t.Intersect([ActivityStreamStatusSchema, t.Unknown()])),
  Mode: t.Optional(t.Intersect([ActivityStreamModeSchema, t.Unknown()])),
  EngineNativeAuditFieldsIncluded: t.Optional(t.Intersect([BooleanOptionalSchema, t.Unknown()])),
  PolicyStatus: t.Optional(t.Intersect([ActivityStreamPolicyStatusSchema, t.Unknown()])),
})

export const ModifyCertificatesResultSchema = t.Object({
  Certificate: t.Optional(CertificateSchema),
})

export const DBClusterCapacityInfoSchema = t.Object({
  DBClusterIdentifier: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  PendingCapacity: t.Optional(t.Intersect([IntegerOptionalSchema, t.Unknown()])),
  CurrentCapacity: t.Optional(t.Intersect([IntegerOptionalSchema, t.Unknown()])),
  SecondsBeforeTimeout: t.Optional(t.Intersect([IntegerOptionalSchema, t.Unknown()])),
  TimeoutAction: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const InvalidDBClusterCapacityFaultSchema = t.Unknown()

export const ModifyDBClusterResultSchema = t.Object({ DBCluster: t.Optional(DBClusterSchema) })

export const StorageTypeNotAvailableFaultSchema = t.Unknown()

export const DBClusterParameterGroupNameMessageSchema = t.Object(
  { DBClusterParameterGroupName: t.Optional(t.Intersect([StringSchema, t.Unknown()])) },
  { description: '<p/>' },
)

export const ModifyDBClusterSnapshotAttributeResultSchema = t.Object({
  DBClusterSnapshotAttributesResult: t.Optional(DBClusterSnapshotAttributesResultSchema),
})

export const SharedSnapshotQuotaExceededFaultSchema = t.Unknown()

export const ModifyDBInstanceResultSchema = t.Object({ DBInstance: t.Optional(DBInstanceSchema) })

export const DBUpgradeDependencyFailureFaultSchema = t.Unknown()

export const DBParameterGroupNameMessageSchema = t.Object(
  { DBParameterGroupName: t.Optional(t.Intersect([StringSchema, t.Unknown()])) },
  {
    description:
      'Contains the result of a successful invocation of the <code>ModifyDBParameterGroup</code> or <code>ResetDBParameterGroup</code> action.',
  },
)

export const ModifyDBProxyResponseSchema = t.Object({
  DBProxy: t.Optional(t.Intersect([DBProxySchema, t.Unknown()])),
})

export const ModifyDBProxyEndpointResponseSchema = t.Object({
  DBProxyEndpoint: t.Optional(t.Intersect([DBProxyEndpointSchema, t.Unknown()])),
})

export const ModifyDBProxyTargetGroupResponseSchema = t.Object({
  DBProxyTargetGroup: t.Optional(t.Intersect([DBProxyTargetGroupSchema, t.Unknown()])),
})

export const ModifyDBSnapshotResultSchema = t.Object({ DBSnapshot: t.Optional(DBSnapshotSchema) })

export const ModifyDBSnapshotAttributeResultSchema = t.Object({
  DBSnapshotAttributesResult: t.Optional(DBSnapshotAttributesResultSchema),
})

export const ModifyDBSubnetGroupResultSchema = t.Object({
  DBSubnetGroup: t.Optional(DBSubnetGroupSchema),
})

export const SubnetAlreadyInUseSchema = t.Unknown()

export const ModifyEventSubscriptionResultSchema = t.Object({
  EventSubscription: t.Optional(EventSubscriptionSchema),
})

export const ModifyGlobalClusterResultSchema = t.Object({
  GlobalCluster: t.Optional(GlobalClusterSchema),
})

export const ModifyOptionGroupResultSchema = t.Object({
  OptionGroup: t.Optional(OptionGroupSchema),
})

export const DBSecurityGroupNameListSchema = t.Array(t.Intersect([StringSchema, t.Unknown()]))

export const VpcSecurityGroupIdListSchema = t.Array(t.Intersect([StringSchema, t.Unknown()]))

export const OptionSettingsListSchema = t.Array(t.Intersect([OptionSettingSchema, t.Unknown()]))

export const OptionConfigurationSchema = t.Object(
  {
    OptionName: t.Intersect([StringSchema, t.Unknown()]),
    Port: t.Optional(t.Intersect([IntegerOptionalSchema, t.Unknown()])),
    OptionVersion: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    DBSecurityGroupMemberships: t.Optional(
      t.Intersect([DBSecurityGroupNameListSchema, t.Unknown()]),
    ),
    VpcSecurityGroupMemberships: t.Optional(
      t.Intersect([VpcSecurityGroupIdListSchema, t.Unknown()]),
    ),
    OptionSettings: t.Optional(t.Intersect([OptionSettingsListSchema, t.Unknown()])),
  },
  { description: 'A list of all available options' },
)

export const PromoteReadReplicaResultSchema = t.Object({ DBInstance: t.Optional(DBInstanceSchema) })

export const PromoteReadReplicaDBClusterResultSchema = t.Object({
  DBCluster: t.Optional(DBClusterSchema),
})

export const PurchaseReservedDBInstancesOfferingResultSchema = t.Object({
  ReservedDBInstance: t.Optional(ReservedDBInstanceSchema),
})

export const ReservedDBInstanceAlreadyExistsFaultSchema = t.Unknown()

export const ReservedDBInstanceQuotaExceededFaultSchema = t.Unknown()

export const RebootDBClusterResultSchema = t.Object({ DBCluster: t.Optional(DBClusterSchema) })

export const RebootDBInstanceResultSchema = t.Object({ DBInstance: t.Optional(DBInstanceSchema) })

export const RegisterDBProxyTargetsResponseSchema = t.Object({
  DBProxyTargets: t.Optional(t.Intersect([TargetListSchema, t.Unknown()])),
})

export const DBProxyTargetAlreadyRegisteredFaultSchema = t.Unknown()

export const InsufficientAvailableIPsInSubnetFaultSchema = t.Unknown()

export const RemoveFromGlobalClusterResultSchema = t.Object({
  GlobalCluster: t.Optional(GlobalClusterSchema),
})

export const DBClusterRoleNotFoundFaultSchema = t.Unknown()

export const DBInstanceRoleNotFoundFaultSchema = t.Unknown()

export const RemoveSourceIdentifierFromSubscriptionResultSchema = t.Object({
  EventSubscription: t.Optional(EventSubscriptionSchema),
})

export const RestoreDBClusterFromS3ResultSchema = t.Object({
  DBCluster: t.Optional(DBClusterSchema),
})

export const InvalidS3BucketFaultSchema = t.Unknown()

export const RestoreDBClusterFromSnapshotResultSchema = t.Object({
  DBCluster: t.Optional(DBClusterSchema),
})

export const InsufficientDBClusterCapacityFaultSchema = t.Unknown()

export const InvalidRestoreFaultSchema = t.Unknown()

export const RestoreDBClusterToPointInTimeResultSchema = t.Object({
  DBCluster: t.Optional(DBClusterSchema),
})

export const RestoreDBInstanceFromDBSnapshotResultSchema = t.Object({
  DBInstance: t.Optional(DBInstanceSchema),
})

export const RestoreDBInstanceFromS3ResultSchema = t.Object({
  DBInstance: t.Optional(DBInstanceSchema),
})

export const RestoreDBInstanceToPointInTimeResultSchema = t.Object({
  DBInstance: t.Optional(DBInstanceSchema),
})

export const PointInTimeRestoreNotEnabledFaultSchema = t.Unknown()

export const RevokeDBSecurityGroupIngressResultSchema = t.Object({
  DBSecurityGroup: t.Optional(DBSecurityGroupSchema),
})

export const StartActivityStreamResponseSchema = t.Object({
  KmsKeyId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  KinesisStreamName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  Status: t.Optional(t.Intersect([ActivityStreamStatusSchema, t.Unknown()])),
  Mode: t.Optional(t.Intersect([ActivityStreamModeSchema, t.Unknown()])),
  ApplyImmediately: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  EngineNativeAuditFieldsIncluded: t.Optional(t.Intersect([BooleanOptionalSchema, t.Unknown()])),
})

export const StartDBClusterResultSchema = t.Object({ DBCluster: t.Optional(DBClusterSchema) })

export const StartDBInstanceResultSchema = t.Object({ DBInstance: t.Optional(DBInstanceSchema) })

export const StartDBInstanceAutomatedBackupsReplicationResultSchema = t.Object({
  DBInstanceAutomatedBackup: t.Optional(DBInstanceAutomatedBackupSchema),
})

export const ExportTaskAlreadyExistsFaultSchema = t.Unknown()

export const IamRoleNotFoundFaultSchema = t.Unknown()

export const IamRoleMissingPermissionsFaultSchema = t.Unknown()

export const InvalidExportOnlyFaultSchema = t.Unknown()

export const InvalidExportSourceStateFaultSchema = t.Unknown()

export const StopActivityStreamResponseSchema = t.Object({
  KmsKeyId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  KinesisStreamName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  Status: t.Optional(t.Intersect([ActivityStreamStatusSchema, t.Unknown()])),
})

export const StopDBClusterResultSchema = t.Object({ DBCluster: t.Optional(DBClusterSchema) })

export const StopDBInstanceResultSchema = t.Object({ DBInstance: t.Optional(DBInstanceSchema) })

export const StopDBInstanceAutomatedBackupsReplicationResultSchema = t.Object({
  DBInstanceAutomatedBackup: t.Optional(DBInstanceAutomatedBackupSchema),
})

export const SwitchoverBlueGreenDeploymentResponseSchema = t.Object({
  BlueGreenDeployment: t.Optional(BlueGreenDeploymentSchema),
})

export const SwitchoverReadReplicaResultSchema = t.Object({
  DBInstance: t.Optional(DBInstanceSchema),
})

export const AddRoleToDBClusterMessageSchema = t.Object(
  {
    DBClusterIdentifier: t.Intersect([StringSchema, t.Unknown()]),
    RoleArn: t.Intersect([StringSchema, t.Unknown()]),
    FeatureName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { title: 'AddRoleToDBClusterMessage' },
)

export const AddRoleToDBInstanceMessageSchema = t.Object(
  {
    DBInstanceIdentifier: t.Intersect([StringSchema, t.Unknown()]),
    RoleArn: t.Intersect([StringSchema, t.Unknown()]),
    FeatureName: t.Intersect([StringSchema, t.Unknown()]),
  },
  { title: 'AddRoleToDBInstanceMessage' },
)

export const AddSourceIdentifierToSubscriptionMessageSchema = t.Object(
  {
    SubscriptionName: t.Intersect([StringSchema, t.Unknown()]),
    SourceIdentifier: t.Intersect([StringSchema, t.Unknown()]),
  },
  { title: 'AddSourceIdentifierToSubscriptionMessage', description: '<p/>' },
)

export const AddTagsToResourceMessageSchema = t.Object(
  {
    ResourceName: t.Intersect([StringSchema, t.Unknown()]),
    Tags: t.Intersect([TagListSchema, t.Unknown()]),
  },
  { title: 'AddTagsToResourceMessage', description: '<p/>' },
)

export const ApplyPendingMaintenanceActionMessageSchema = t.Object(
  {
    ResourceIdentifier: t.Intersect([StringSchema, t.Unknown()]),
    ApplyAction: t.Intersect([StringSchema, t.Unknown()]),
    OptInType: t.Intersect([StringSchema, t.Unknown()]),
  },
  { title: 'ApplyPendingMaintenanceActionMessage', description: '<p/>' },
)

export const AuditPolicyStateSchema = t.UnionEnum(['locked', 'unlocked'], { default: undefined })

export const AuthorizeDBSecurityGroupIngressMessageSchema = t.Object(
  {
    DBSecurityGroupName: t.Intersect([StringSchema, t.Unknown()]),
    CIDRIP: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    EC2SecurityGroupName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    EC2SecurityGroupId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    EC2SecurityGroupOwnerId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { title: 'AuthorizeDBSecurityGroupIngressMessage', description: '<p/>' },
)

export const AwsBackupRecoveryPointArnSchema = t.String({
  pattern:
    '^arn:aws[a-z-]*:backup:[-a-z0-9]+:[0-9]{12}:[-a-z]+:([a-z0-9\\-]+:)?[a-z][a-z0-9\\-]{0,255}$',
  minLength: 43,
  maxLength: 350,
})

export const BacktrackDBClusterMessageSchema = t.Object(
  {
    DBClusterIdentifier: t.Intersect([StringSchema, t.Unknown()]),
    BacktrackTo: t.Intersect([TStampSchema, t.Unknown()]),
    Force: t.Optional(t.Intersect([BooleanOptionalSchema, t.Unknown()])),
    UseEarliestTimeOnPointInTimeUnavailable: t.Optional(
      t.Intersect([BooleanOptionalSchema, t.Unknown()]),
    ),
  },
  { title: 'BacktrackDBClusterMessage', description: '<p/>' },
)

export const BucketNameSchema = t.String({ pattern: '.*', minLength: 3, maxLength: 63 })

export const CancelExportTaskMessageSchema = t.Object(
  { ExportTaskIdentifier: t.Intersect([StringSchema, t.Unknown()]) },
  { title: 'CancelExportTaskMessage' },
)

export const CloudwatchLogsExportConfigurationSchema = t.Object(
  {
    EnableLogTypes: t.Optional(t.Intersect([LogTypeListSchema, t.Unknown()])),
    DisableLogTypes: t.Optional(t.Intersect([LogTypeListSchema, t.Unknown()])),
  },
  {
    description:
      '<p>The configuration setting for the log types to be enabled for export to CloudWatch Logs for a specific DB instance or DB cluster.</p> <p>The <code>EnableLogTypes</code> and <code>DisableLogTypes</code> arrays determine which logs will be exported (or not exported) to CloudWatch Logs. The values within these arrays depend on the DB engine being used.</p> <p>For more information about exporting CloudWatch Logs for Amazon RDS DB instances, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_LogAccess.html#USER_LogAccess.Procedural.UploadtoCloudWatch">Publishing Database Logs to Amazon CloudWatch Logs </a> in the <i>Amazon RDS User Guide</i>.</p> <p>For more information about exporting CloudWatch Logs for Amazon Aurora DB clusters, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/USER_LogAccess.html#USER_LogAccess.Procedural.UploadtoCloudWatch">Publishing Database Logs to Amazon CloudWatch Logs</a> in the <i>Amazon Aurora User Guide</i>.</p>',
  },
)

export const ConnectionPoolConfigurationSchema = t.Object(
  {
    MaxConnectionsPercent: t.Optional(t.Intersect([IntegerOptionalSchema, t.Unknown()])),
    MaxIdleConnectionsPercent: t.Optional(t.Intersect([IntegerOptionalSchema, t.Unknown()])),
    ConnectionBorrowTimeout: t.Optional(t.Intersect([IntegerOptionalSchema, t.Unknown()])),
    SessionPinningFilters: t.Optional(t.Intersect([StringListSchema, t.Unknown()])),
    InitQuery: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  {
    description:
      'Specifies the settings that control the size and behavior of the connection pool associated with a <code>DBProxyTargetGroup</code>.',
  },
)

export const CopyDBClusterParameterGroupMessageSchema = t.Object(
  {
    SourceDBClusterParameterGroupIdentifier: t.Intersect([StringSchema, t.Unknown()]),
    TargetDBClusterParameterGroupIdentifier: t.Intersect([StringSchema, t.Unknown()]),
    TargetDBClusterParameterGroupDescription: t.Intersect([StringSchema, t.Unknown()]),
    Tags: t.Optional(TagListSchema),
  },
  { title: 'CopyDBClusterParameterGroupMessage' },
)

export const CopyDBClusterSnapshotMessageSchema = t.Object(
  {
    SourceDBClusterSnapshotIdentifier: t.Intersect([StringSchema, t.Unknown()]),
    TargetDBClusterSnapshotIdentifier: t.Intersect([StringSchema, t.Unknown()]),
    KmsKeyId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    PreSignedUrl: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    CopyTags: t.Optional(t.Intersect([BooleanOptionalSchema, t.Unknown()])),
    Tags: t.Optional(TagListSchema),
    SourceRegion: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { title: 'CopyDBClusterSnapshotMessage', description: '<p/>' },
)

export const CopyDBParameterGroupMessageSchema = t.Object(
  {
    SourceDBParameterGroupIdentifier: t.Intersect([StringSchema, t.Unknown()]),
    TargetDBParameterGroupIdentifier: t.Intersect([StringSchema, t.Unknown()]),
    TargetDBParameterGroupDescription: t.Intersect([StringSchema, t.Unknown()]),
    Tags: t.Optional(TagListSchema),
  },
  { title: 'CopyDBParameterGroupMessage', description: '<p/>' },
)

export const CopyDBSnapshotMessageSchema = t.Object(
  {
    SourceDBSnapshotIdentifier: t.Intersect([StringSchema, t.Unknown()]),
    TargetDBSnapshotIdentifier: t.Intersect([StringSchema, t.Unknown()]),
    KmsKeyId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Tags: t.Optional(TagListSchema),
    CopyTags: t.Optional(t.Intersect([BooleanOptionalSchema, t.Unknown()])),
    PreSignedUrl: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    OptionGroupName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    TargetCustomAvailabilityZone: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    CopyOptionGroup: t.Optional(t.Intersect([BooleanOptionalSchema, t.Unknown()])),
    SourceRegion: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { title: 'CopyDBSnapshotMessage', description: '<p/>' },
)

export const CopyOptionGroupMessageSchema = t.Object(
  {
    SourceOptionGroupIdentifier: t.Intersect([StringSchema, t.Unknown()]),
    TargetOptionGroupIdentifier: t.Intersect([StringSchema, t.Unknown()]),
    TargetOptionGroupDescription: t.Intersect([StringSchema, t.Unknown()]),
    Tags: t.Optional(TagListSchema),
  },
  { title: 'CopyOptionGroupMessage', description: '<p/>' },
)

export const TargetEngineVersionSchema = t.String({
  pattern: '[0-9A-Za-z-_.]+',
  minLength: 1,
  maxLength: 64,
})

export const TargetDBParameterGroupNameSchema = t.String({
  pattern: '[A-Za-z](?!.*--)[0-9A-Za-z-]*[^-]|^default(?!.*--)(?!.*\\.\\.)[0-9A-Za-z-.]*[^-]',
  minLength: 1,
  maxLength: 255,
})

export const TargetDBClusterParameterGroupNameSchema = t.String({
  pattern: '[A-Za-z](?!.*--)[0-9A-Za-z-]*[^-]|^default(?!.*--)(?!.*\\.\\.)[0-9A-Za-z-.]*[^-]',
  minLength: 1,
  maxLength: 255,
})

export const CreateBlueGreenDeploymentRequestSchema = t.Object(
  {
    BlueGreenDeploymentName: t.Intersect([BlueGreenDeploymentNameSchema, t.Unknown()]),
    Source: t.Intersect([DatabaseArnSchema, t.Unknown()]),
    TargetEngineVersion: t.Optional(t.Intersect([TargetEngineVersionSchema, t.Unknown()])),
    TargetDBParameterGroupName: t.Optional(
      t.Intersect([TargetDBParameterGroupNameSchema, t.Unknown()]),
    ),
    TargetDBClusterParameterGroupName: t.Optional(
      t.Intersect([TargetDBClusterParameterGroupNameSchema, t.Unknown()]),
    ),
    Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
  },
  { title: 'CreateBlueGreenDeploymentRequest' },
)

export const CustomEngineNameSchema = t.String({
  pattern: '^[A-Za-z0-9-]{1,35}$',
  minLength: 1,
  maxLength: 35,
})

export const CustomEngineVersionSchema = t.String({
  pattern: '^[a-z0-9_.-]{1,60}$',
  minLength: 1,
  maxLength: 60,
})

export const String255Schema = t.String({ pattern: '.*', minLength: 1, maxLength: 255 })

export const KmsKeyIdOrArnSchema = t.String({
  pattern: '[a-zA-Z0-9_:\\-\\/]+',
  minLength: 1,
  maxLength: 2048,
})

export const DescriptionSchema = t.String({ pattern: '.*', minLength: 1, maxLength: 1000 })

export const CreateCustomDBEngineVersionMessageSchema = t.Object(
  {
    Engine: t.Intersect([CustomEngineNameSchema, t.Unknown()]),
    EngineVersion: t.Intersect([CustomEngineVersionSchema, t.Unknown()]),
    DatabaseInstallationFilesS3BucketName: t.Optional(t.Intersect([BucketNameSchema, t.Unknown()])),
    DatabaseInstallationFilesS3Prefix: t.Optional(t.Intersect([String255Schema, t.Unknown()])),
    ImageId: t.Optional(t.Intersect([String255Schema, t.Unknown()])),
    KMSKeyId: t.Optional(t.Intersect([KmsKeyIdOrArnSchema, t.Unknown()])),
    Description: t.Optional(t.Intersect([DescriptionSchema, t.Unknown()])),
    Manifest: t.Optional(t.Intersect([CustomDBEngineVersionManifestSchema, t.Unknown()])),
    Tags: t.Optional(TagListSchema),
  },
  { title: 'CreateCustomDBEngineVersionMessage' },
)

export const CreateDBClusterEndpointMessageSchema = t.Object(
  {
    DBClusterIdentifier: t.Intersect([StringSchema, t.Unknown()]),
    DBClusterEndpointIdentifier: t.Intersect([StringSchema, t.Unknown()]),
    EndpointType: t.Intersect([StringSchema, t.Unknown()]),
    StaticMembers: t.Optional(t.Intersect([StringListSchema, t.Unknown()])),
    ExcludedMembers: t.Optional(t.Intersect([StringListSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
  },
  { title: 'CreateDBClusterEndpointMessage' },
)

export const ScalingConfigurationSchema = t.Object(
  {
    MinCapacity: t.Optional(t.Intersect([IntegerOptionalSchema, t.Unknown()])),
    MaxCapacity: t.Optional(t.Intersect([IntegerOptionalSchema, t.Unknown()])),
    AutoPause: t.Optional(t.Intersect([BooleanOptionalSchema, t.Unknown()])),
    SecondsUntilAutoPause: t.Optional(t.Intersect([IntegerOptionalSchema, t.Unknown()])),
    TimeoutAction: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    SecondsBeforeTimeout: t.Optional(t.Intersect([IntegerOptionalSchema, t.Unknown()])),
  },
  {
    description:
      '<p>Contains the scaling configuration of an Aurora Serverless v1 DB cluster.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/aurora-serverless.html">Using Amazon Aurora Serverless v1</a> in the <i>Amazon Aurora User Guide</i>.</p>',
  },
)

export const ServerlessV2ScalingConfigurationSchema = t.Object(
  {
    MinCapacity: t.Optional(t.Intersect([DoubleOptionalSchema, t.Unknown()])),
    MaxCapacity: t.Optional(t.Intersect([DoubleOptionalSchema, t.Unknown()])),
  },
  {
    description:
      '<p>Contains the scaling configuration of an Aurora Serverless v2 DB cluster.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/aurora-serverless-v2.html">Using Amazon Aurora Serverless v2</a> in the <i>Amazon Aurora User Guide</i>.</p>',
  },
)

export const CreateDBClusterMessageSchema = t.Object(
  {
    AvailabilityZones: t.Optional(t.Intersect([AvailabilityZonesSchema, t.Unknown()])),
    BackupRetentionPeriod: t.Optional(t.Intersect([IntegerOptionalSchema, t.Unknown()])),
    CharacterSetName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    DatabaseName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    DBClusterIdentifier: t.Intersect([StringSchema, t.Unknown()]),
    DBClusterParameterGroupName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    VpcSecurityGroupIds: t.Optional(t.Intersect([VpcSecurityGroupIdListSchema, t.Unknown()])),
    DBSubnetGroupName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Engine: t.Intersect([StringSchema, t.Unknown()]),
    EngineVersion: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Port: t.Optional(t.Intersect([IntegerOptionalSchema, t.Unknown()])),
    MasterUsername: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    MasterUserPassword: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    OptionGroupName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    PreferredBackupWindow: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    PreferredMaintenanceWindow: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ReplicationSourceIdentifier: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
    StorageEncrypted: t.Optional(t.Intersect([BooleanOptionalSchema, t.Unknown()])),
    KmsKeyId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    PreSignedUrl: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    EnableIAMDatabaseAuthentication: t.Optional(t.Intersect([BooleanOptionalSchema, t.Unknown()])),
    BacktrackWindow: t.Optional(t.Intersect([LongOptionalSchema, t.Unknown()])),
    EnableCloudwatchLogsExports: t.Optional(t.Intersect([LogTypeListSchema, t.Unknown()])),
    EngineMode: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ScalingConfiguration: t.Optional(t.Intersect([ScalingConfigurationSchema, t.Unknown()])),
    DeletionProtection: t.Optional(t.Intersect([BooleanOptionalSchema, t.Unknown()])),
    GlobalClusterIdentifier: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    EnableHttpEndpoint: t.Optional(t.Intersect([BooleanOptionalSchema, t.Unknown()])),
    CopyTagsToSnapshot: t.Optional(t.Intersect([BooleanOptionalSchema, t.Unknown()])),
    Domain: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    DomainIAMRoleName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    EnableGlobalWriteForwarding: t.Optional(t.Intersect([BooleanOptionalSchema, t.Unknown()])),
    DBClusterInstanceClass: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    AllocatedStorage: t.Optional(t.Intersect([IntegerOptionalSchema, t.Unknown()])),
    StorageType: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Iops: t.Optional(t.Intersect([IntegerOptionalSchema, t.Unknown()])),
    PubliclyAccessible: t.Optional(t.Intersect([BooleanOptionalSchema, t.Unknown()])),
    AutoMinorVersionUpgrade: t.Optional(t.Intersect([BooleanOptionalSchema, t.Unknown()])),
    MonitoringInterval: t.Optional(t.Intersect([IntegerOptionalSchema, t.Unknown()])),
    MonitoringRoleArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    EnablePerformanceInsights: t.Optional(t.Intersect([BooleanOptionalSchema, t.Unknown()])),
    PerformanceInsightsKMSKeyId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    PerformanceInsightsRetentionPeriod: t.Optional(
      t.Intersect([IntegerOptionalSchema, t.Unknown()]),
    ),
    ServerlessV2ScalingConfiguration: t.Optional(ServerlessV2ScalingConfigurationSchema),
    NetworkType: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    DBSystemId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ManageMasterUserPassword: t.Optional(t.Intersect([BooleanOptionalSchema, t.Unknown()])),
    MasterUserSecretKmsKeyId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    EnableLocalWriteForwarding: t.Optional(t.Intersect([BooleanOptionalSchema, t.Unknown()])),
    SourceRegion: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { title: 'CreateDBClusterMessage', description: '<p/>' },
)

export const CreateDBClusterParameterGroupMessageSchema = t.Object(
  {
    DBClusterParameterGroupName: t.Intersect([StringSchema, t.Unknown()]),
    DBParameterGroupFamily: t.Intersect([StringSchema, t.Unknown()]),
    Description: t.Intersect([StringSchema, t.Unknown()]),
    Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
  },
  { title: 'CreateDBClusterParameterGroupMessage', description: '<p/>' },
)

export const CreateDBClusterSnapshotMessageSchema = t.Object(
  {
    DBClusterSnapshotIdentifier: t.Intersect([StringSchema, t.Unknown()]),
    DBClusterIdentifier: t.Intersect([StringSchema, t.Unknown()]),
    Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
  },
  { title: 'CreateDBClusterSnapshotMessage', description: '<p/>' },
)

export const CreateDBInstanceMessageSchema = t.Object(
  {
    DBName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    DBInstanceIdentifier: t.Intersect([StringSchema, t.Unknown()]),
    AllocatedStorage: t.Optional(t.Intersect([IntegerOptionalSchema, t.Unknown()])),
    DBInstanceClass: t.Intersect([StringSchema, t.Unknown()]),
    Engine: t.Intersect([StringSchema, t.Unknown()]),
    MasterUsername: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    MasterUserPassword: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    DBSecurityGroups: t.Optional(t.Intersect([DBSecurityGroupNameListSchema, t.Unknown()])),
    VpcSecurityGroupIds: t.Optional(t.Intersect([VpcSecurityGroupIdListSchema, t.Unknown()])),
    AvailabilityZone: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    DBSubnetGroupName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    PreferredMaintenanceWindow: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    DBParameterGroupName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    BackupRetentionPeriod: t.Optional(t.Intersect([IntegerOptionalSchema, t.Unknown()])),
    PreferredBackupWindow: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Port: t.Optional(t.Intersect([IntegerOptionalSchema, t.Unknown()])),
    MultiAZ: t.Optional(t.Intersect([BooleanOptionalSchema, t.Unknown()])),
    EngineVersion: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    AutoMinorVersionUpgrade: t.Optional(t.Intersect([BooleanOptionalSchema, t.Unknown()])),
    LicenseModel: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Iops: t.Optional(t.Intersect([IntegerOptionalSchema, t.Unknown()])),
    OptionGroupName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    CharacterSetName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    NcharCharacterSetName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    PubliclyAccessible: t.Optional(t.Intersect([BooleanOptionalSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
    DBClusterIdentifier: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    StorageType: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    TdeCredentialArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    TdeCredentialPassword: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    StorageEncrypted: t.Optional(t.Intersect([BooleanOptionalSchema, t.Unknown()])),
    KmsKeyId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Domain: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    DomainFqdn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    DomainOu: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    DomainAuthSecretArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    DomainDnsIps: t.Optional(t.Intersect([StringListSchema, t.Unknown()])),
    CopyTagsToSnapshot: t.Optional(t.Intersect([BooleanOptionalSchema, t.Unknown()])),
    MonitoringInterval: t.Optional(t.Intersect([IntegerOptionalSchema, t.Unknown()])),
    MonitoringRoleArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    DomainIAMRoleName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    PromotionTier: t.Optional(t.Intersect([IntegerOptionalSchema, t.Unknown()])),
    Timezone: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    EnableIAMDatabaseAuthentication: t.Optional(t.Intersect([BooleanOptionalSchema, t.Unknown()])),
    EnablePerformanceInsights: t.Optional(t.Intersect([BooleanOptionalSchema, t.Unknown()])),
    PerformanceInsightsKMSKeyId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    PerformanceInsightsRetentionPeriod: t.Optional(
      t.Intersect([IntegerOptionalSchema, t.Unknown()]),
    ),
    EnableCloudwatchLogsExports: t.Optional(t.Intersect([LogTypeListSchema, t.Unknown()])),
    ProcessorFeatures: t.Optional(t.Intersect([ProcessorFeatureListSchema, t.Unknown()])),
    DeletionProtection: t.Optional(t.Intersect([BooleanOptionalSchema, t.Unknown()])),
    MaxAllocatedStorage: t.Optional(t.Intersect([IntegerOptionalSchema, t.Unknown()])),
    EnableCustomerOwnedIp: t.Optional(t.Intersect([BooleanOptionalSchema, t.Unknown()])),
    CustomIamInstanceProfile: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    BackupTarget: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    NetworkType: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    StorageThroughput: t.Optional(t.Intersect([IntegerOptionalSchema, t.Unknown()])),
    ManageMasterUserPassword: t.Optional(t.Intersect([BooleanOptionalSchema, t.Unknown()])),
    MasterUserSecretKmsKeyId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    CACertificateIdentifier: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    DBSystemId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { title: 'CreateDBInstanceMessage', description: '<p/>' },
)

export const CreateDBInstanceReadReplicaMessageSchema = t.Object(
  {
    DBInstanceIdentifier: t.Intersect([StringSchema, t.Unknown()]),
    SourceDBInstanceIdentifier: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    DBInstanceClass: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    AvailabilityZone: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Port: t.Optional(t.Intersect([IntegerOptionalSchema, t.Unknown()])),
    MultiAZ: t.Optional(t.Intersect([BooleanOptionalSchema, t.Unknown()])),
    AutoMinorVersionUpgrade: t.Optional(t.Intersect([BooleanOptionalSchema, t.Unknown()])),
    Iops: t.Optional(t.Intersect([IntegerOptionalSchema, t.Unknown()])),
    OptionGroupName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    DBParameterGroupName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    PubliclyAccessible: t.Optional(t.Intersect([BooleanOptionalSchema, t.Unknown()])),
    Tags: t.Optional(TagListSchema),
    DBSubnetGroupName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    VpcSecurityGroupIds: t.Optional(t.Intersect([VpcSecurityGroupIdListSchema, t.Unknown()])),
    StorageType: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    CopyTagsToSnapshot: t.Optional(t.Intersect([BooleanOptionalSchema, t.Unknown()])),
    MonitoringInterval: t.Optional(t.Intersect([IntegerOptionalSchema, t.Unknown()])),
    MonitoringRoleArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    KmsKeyId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    PreSignedUrl: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    EnableIAMDatabaseAuthentication: t.Optional(t.Intersect([BooleanOptionalSchema, t.Unknown()])),
    EnablePerformanceInsights: t.Optional(t.Intersect([BooleanOptionalSchema, t.Unknown()])),
    PerformanceInsightsKMSKeyId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    PerformanceInsightsRetentionPeriod: t.Optional(
      t.Intersect([IntegerOptionalSchema, t.Unknown()]),
    ),
    EnableCloudwatchLogsExports: t.Optional(t.Intersect([LogTypeListSchema, t.Unknown()])),
    ProcessorFeatures: t.Optional(t.Intersect([ProcessorFeatureListSchema, t.Unknown()])),
    UseDefaultProcessorFeatures: t.Optional(t.Intersect([BooleanOptionalSchema, t.Unknown()])),
    DeletionProtection: t.Optional(t.Intersect([BooleanOptionalSchema, t.Unknown()])),
    Domain: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    DomainIAMRoleName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    DomainFqdn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    DomainOu: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    DomainAuthSecretArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    DomainDnsIps: t.Optional(t.Intersect([StringListSchema, t.Unknown()])),
    ReplicaMode: t.Optional(t.Intersect([ReplicaModeSchema, t.Unknown()])),
    MaxAllocatedStorage: t.Optional(t.Intersect([IntegerOptionalSchema, t.Unknown()])),
    CustomIamInstanceProfile: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    NetworkType: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    StorageThroughput: t.Optional(t.Intersect([IntegerOptionalSchema, t.Unknown()])),
    EnableCustomerOwnedIp: t.Optional(t.Intersect([BooleanOptionalSchema, t.Unknown()])),
    AllocatedStorage: t.Optional(t.Intersect([IntegerOptionalSchema, t.Unknown()])),
    SourceDBClusterIdentifier: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    SourceRegion: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { title: 'CreateDBInstanceReadReplicaMessage' },
)

export const CreateDBParameterGroupMessageSchema = t.Object(
  {
    DBParameterGroupName: t.Intersect([StringSchema, t.Unknown()]),
    DBParameterGroupFamily: t.Intersect([StringSchema, t.Unknown()]),
    Description: t.Intersect([StringSchema, t.Unknown()]),
    Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
  },
  { title: 'CreateDBParameterGroupMessage', description: '<p/>' },
)

export const DBProxyNameSchema = t.String({
  pattern: '[a-zA-Z][a-zA-Z0-9]*(-[a-zA-Z0-9]+)*',
  minLength: 1,
  maxLength: 63,
})

export const DBProxyEndpointNameSchema = t.String({
  pattern: '[a-zA-Z][a-zA-Z0-9]*(-[a-zA-Z0-9]+)*',
  minLength: 1,
  maxLength: 63,
})

export const CreateDBProxyEndpointRequestSchema = t.Object(
  {
    DBProxyName: t.Intersect([DBProxyNameSchema, t.Unknown()]),
    DBProxyEndpointName: t.Intersect([DBProxyEndpointNameSchema, t.Unknown()]),
    VpcSubnetIds: t.Intersect([StringListSchema, t.Unknown()]),
    VpcSecurityGroupIds: t.Optional(t.Intersect([StringListSchema, t.Unknown()])),
    TargetRole: t.Optional(t.Intersect([DBProxyEndpointTargetRoleSchema, t.Unknown()])),
    Tags: t.Optional(TagListSchema),
  },
  { title: 'CreateDBProxyEndpointRequest' },
)

export const EngineFamilySchema = t.UnionEnum(['MYSQL', 'POSTGRESQL', 'SQLSERVER'], {
  default: undefined,
})

export const UserAuthConfigListSchema = t.Array(UserAuthConfigSchema)

export const CreateDBProxyRequestSchema = t.Object(
  {
    DBProxyName: t.Intersect([StringSchema, t.Unknown()]),
    EngineFamily: t.Intersect([EngineFamilySchema, t.Unknown()]),
    Auth: t.Intersect([UserAuthConfigListSchema, t.Unknown()]),
    RoleArn: t.Intersect([StringSchema, t.Unknown()]),
    VpcSubnetIds: t.Intersect([StringListSchema, t.Unknown()]),
    VpcSecurityGroupIds: t.Optional(t.Intersect([StringListSchema, t.Unknown()])),
    RequireTLS: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    IdleClientTimeout: t.Optional(t.Intersect([IntegerOptionalSchema, t.Unknown()])),
    DebugLogging: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
  },
  { title: 'CreateDBProxyRequest' },
)

export const CreateDBSecurityGroupMessageSchema = t.Object(
  {
    DBSecurityGroupName: t.Intersect([StringSchema, t.Unknown()]),
    DBSecurityGroupDescription: t.Intersect([StringSchema, t.Unknown()]),
    Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
  },
  { title: 'CreateDBSecurityGroupMessage', description: '<p/>' },
)

export const CreateDBSnapshotMessageSchema = t.Object(
  {
    DBSnapshotIdentifier: t.Intersect([StringSchema, t.Unknown()]),
    DBInstanceIdentifier: t.Intersect([StringSchema, t.Unknown()]),
    Tags: t.Optional(TagListSchema),
  },
  { title: 'CreateDBSnapshotMessage', description: '<p/>' },
)

export const SubnetIdentifierListSchema = t.Array(t.Intersect([StringSchema, t.Unknown()]))

export const CreateDBSubnetGroupMessageSchema = t.Object(
  {
    DBSubnetGroupName: t.Intersect([StringSchema, t.Unknown()]),
    DBSubnetGroupDescription: t.Intersect([StringSchema, t.Unknown()]),
    SubnetIds: t.Intersect([SubnetIdentifierListSchema, t.Unknown()]),
    Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
  },
  { title: 'CreateDBSubnetGroupMessage', description: '<p/>' },
)

export const CreateEventSubscriptionMessageSchema = t.Object(
  {
    SubscriptionName: t.Intersect([StringSchema, t.Unknown()]),
    SnsTopicArn: t.Intersect([StringSchema, t.Unknown()]),
    SourceType: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    EventCategories: t.Optional(t.Intersect([EventCategoriesListSchema, t.Unknown()])),
    SourceIds: t.Optional(t.Intersect([SourceIdsListSchema, t.Unknown()])),
    Enabled: t.Optional(t.Intersect([BooleanOptionalSchema, t.Unknown()])),
    Tags: t.Optional(TagListSchema),
  },
  { title: 'CreateEventSubscriptionMessage', description: '<p/>' },
)

export const CreateGlobalClusterMessageSchema = t.Object(
  {
    GlobalClusterIdentifier: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    SourceDBClusterIdentifier: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Engine: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    EngineVersion: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    DeletionProtection: t.Optional(t.Intersect([BooleanOptionalSchema, t.Unknown()])),
    DatabaseName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    StorageEncrypted: t.Optional(t.Intersect([BooleanOptionalSchema, t.Unknown()])),
  },
  { title: 'CreateGlobalClusterMessage' },
)

export const CreateOptionGroupMessageSchema = t.Object(
  {
    OptionGroupName: t.Intersect([StringSchema, t.Unknown()]),
    EngineName: t.Intersect([StringSchema, t.Unknown()]),
    MajorEngineVersion: t.Intersect([StringSchema, t.Unknown()]),
    OptionGroupDescription: t.Intersect([StringSchema, t.Unknown()]),
    Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
  },
  { title: 'CreateOptionGroupMessage', description: '<p/>' },
)

export const CustomEngineVersionStatusSchema = t.UnionEnum(
  ['available', 'inactive', 'inactive-except-restore'],
  { default: undefined },
)

export const DBClusterIdentifierSchema = t.String({
  pattern: '[A-Za-z][0-9A-Za-z-:._]*',
  minLength: 1,
  maxLength: 255,
})

export const DeleteBlueGreenDeploymentRequestSchema = t.Object(
  {
    BlueGreenDeploymentIdentifier: t.Intersect([BlueGreenDeploymentIdentifierSchema, t.Unknown()]),
    DeleteTarget: t.Optional(t.Intersect([BooleanOptionalSchema, t.Unknown()])),
  },
  { title: 'DeleteBlueGreenDeploymentRequest' },
)

export const DeleteCustomDBEngineVersionMessageSchema = t.Object(
  {
    Engine: t.Intersect([CustomEngineNameSchema, t.Unknown()]),
    EngineVersion: t.Intersect([CustomEngineVersionSchema, t.Unknown()]),
  },
  { title: 'DeleteCustomDBEngineVersionMessage' },
)

export const DeleteDBClusterAutomatedBackupMessageSchema = t.Object(
  { DbClusterResourceId: t.Intersect([StringSchema, t.Unknown()]) },
  { title: 'DeleteDBClusterAutomatedBackupMessage' },
)

export const DeleteDBClusterEndpointMessageSchema = t.Object(
  { DBClusterEndpointIdentifier: t.Intersect([StringSchema, t.Unknown()]) },
  { title: 'DeleteDBClusterEndpointMessage' },
)

export const DeleteDBClusterMessageSchema = t.Object(
  {
    DBClusterIdentifier: t.Intersect([StringSchema, t.Unknown()]),
    SkipFinalSnapshot: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    FinalDBSnapshotIdentifier: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    DeleteAutomatedBackups: t.Optional(t.Intersect([BooleanOptionalSchema, t.Unknown()])),
  },
  { title: 'DeleteDBClusterMessage', description: '<p/>' },
)

export const DeleteDBClusterParameterGroupMessageSchema = t.Object(
  { DBClusterParameterGroupName: t.Intersect([StringSchema, t.Unknown()]) },
  { title: 'DeleteDBClusterParameterGroupMessage', description: '<p/>' },
)

export const DeleteDBClusterSnapshotMessageSchema = t.Object(
  { DBClusterSnapshotIdentifier: t.Intersect([StringSchema, t.Unknown()]) },
  { title: 'DeleteDBClusterSnapshotMessage', description: '<p/>' },
)

export const DeleteDBInstanceAutomatedBackupMessageSchema = t.Object(
  {
    DbiResourceId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    DBInstanceAutomatedBackupsArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  {
    title: 'DeleteDBInstanceAutomatedBackupMessage',
    description: 'Parameter input for the <code>DeleteDBInstanceAutomatedBackup</code> operation.',
  },
)

export const DeleteDBInstanceMessageSchema = t.Object(
  {
    DBInstanceIdentifier: t.Intersect([StringSchema, t.Unknown()]),
    SkipFinalSnapshot: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    FinalDBSnapshotIdentifier: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    DeleteAutomatedBackups: t.Optional(t.Intersect([BooleanOptionalSchema, t.Unknown()])),
  },
  { title: 'DeleteDBInstanceMessage', description: '<p/>' },
)

export const DeleteDBParameterGroupMessageSchema = t.Object(
  { DBParameterGroupName: t.Intersect([StringSchema, t.Unknown()]) },
  { title: 'DeleteDBParameterGroupMessage', description: '<p/>' },
)

export const DeleteDBProxyEndpointRequestSchema = t.Object(
  { DBProxyEndpointName: t.Intersect([DBProxyEndpointNameSchema, t.Unknown()]) },
  { title: 'DeleteDBProxyEndpointRequest' },
)

export const DeleteDBProxyRequestSchema = t.Object(
  { DBProxyName: t.Intersect([StringSchema, t.Unknown()]) },
  { title: 'DeleteDBProxyRequest' },
)

export const DeleteDBSecurityGroupMessageSchema = t.Object(
  { DBSecurityGroupName: t.Intersect([StringSchema, t.Unknown()]) },
  { title: 'DeleteDBSecurityGroupMessage', description: '<p/>' },
)

export const DeleteDBSnapshotMessageSchema = t.Object(
  { DBSnapshotIdentifier: t.Intersect([StringSchema, t.Unknown()]) },
  { title: 'DeleteDBSnapshotMessage', description: '<p/>' },
)

export const DeleteDBSubnetGroupMessageSchema = t.Object(
  { DBSubnetGroupName: t.Intersect([StringSchema, t.Unknown()]) },
  { title: 'DeleteDBSubnetGroupMessage', description: '<p/>' },
)

export const DeleteEventSubscriptionMessageSchema = t.Object(
  { SubscriptionName: t.Intersect([StringSchema, t.Unknown()]) },
  { title: 'DeleteEventSubscriptionMessage', description: '<p/>' },
)

export const DeleteGlobalClusterMessageSchema = t.Object(
  { GlobalClusterIdentifier: t.Intersect([StringSchema, t.Unknown()]) },
  { title: 'DeleteGlobalClusterMessage' },
)

export const DeleteOptionGroupMessageSchema = t.Object(
  { OptionGroupName: t.Intersect([StringSchema, t.Unknown()]) },
  { title: 'DeleteOptionGroupMessage', description: '<p/>' },
)

export const DeregisterDBProxyTargetsRequestSchema = t.Object(
  {
    DBProxyName: t.Intersect([StringSchema, t.Unknown()]),
    TargetGroupName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    DBInstanceIdentifiers: t.Optional(t.Intersect([StringListSchema, t.Unknown()])),
    DBClusterIdentifiers: t.Optional(t.Intersect([StringListSchema, t.Unknown()])),
  },
  { title: 'DeregisterDBProxyTargetsRequest' },
)

export const DescribeAccountAttributesMessageSchema = t.Object(
  {},
  { title: 'DescribeAccountAttributesMessage', description: '<p/>' },
)

export const FilterListSchema = t.Array(t.Intersect([FilterSchema, t.Unknown()]))

export const MaxRecordsSchema = t.Integer({ minimum: 20, maximum: 100 })

export const DescribeBlueGreenDeploymentsRequestSchema = t.Object(
  {
    BlueGreenDeploymentIdentifier: t.Optional(
      t.Intersect([BlueGreenDeploymentIdentifierSchema, t.Unknown()]),
    ),
    Filters: t.Optional(t.Intersect([FilterListSchema, t.Unknown()])),
    Marker: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    MaxRecords: t.Optional(t.Intersect([MaxRecordsSchema, t.Unknown()])),
  },
  { title: 'DescribeBlueGreenDeploymentsRequest' },
)

export const DescribeCertificatesMessageSchema = t.Object(
  {
    CertificateIdentifier: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Filters: t.Optional(t.Intersect([FilterListSchema, t.Unknown()])),
    MaxRecords: t.Optional(t.Intersect([IntegerOptionalSchema, t.Unknown()])),
    Marker: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { title: 'DescribeCertificatesMessage', description: '<p/>' },
)

export const DescribeDBClusterAutomatedBackupsMessageSchema = t.Object(
  {
    DbClusterResourceId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    DBClusterIdentifier: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Filters: t.Optional(t.Intersect([FilterListSchema, t.Unknown()])),
    MaxRecords: t.Optional(t.Intersect([IntegerOptionalSchema, t.Unknown()])),
    Marker: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { title: 'DescribeDBClusterAutomatedBackupsMessage' },
)

export const DescribeDBClusterBacktracksMessageSchema = t.Object(
  {
    DBClusterIdentifier: t.Intersect([StringSchema, t.Unknown()]),
    BacktrackIdentifier: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Filters: t.Optional(t.Intersect([FilterListSchema, t.Unknown()])),
    MaxRecords: t.Optional(t.Intersect([IntegerOptionalSchema, t.Unknown()])),
    Marker: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { title: 'DescribeDBClusterBacktracksMessage', description: '<p/>' },
)

export const DescribeDBClusterEndpointsMessageSchema = t.Object(
  {
    DBClusterIdentifier: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    DBClusterEndpointIdentifier: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Filters: t.Optional(t.Intersect([FilterListSchema, t.Unknown()])),
    MaxRecords: t.Optional(t.Intersect([IntegerOptionalSchema, t.Unknown()])),
    Marker: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { title: 'DescribeDBClusterEndpointsMessage' },
)

export const DescribeDBClusterParameterGroupsMessageSchema = t.Object(
  {
    DBClusterParameterGroupName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Filters: t.Optional(t.Intersect([FilterListSchema, t.Unknown()])),
    MaxRecords: t.Optional(t.Intersect([IntegerOptionalSchema, t.Unknown()])),
    Marker: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { title: 'DescribeDBClusterParameterGroupsMessage', description: '<p/>' },
)

export const DescribeDBClusterParametersMessageSchema = t.Object(
  {
    DBClusterParameterGroupName: t.Intersect([StringSchema, t.Unknown()]),
    Source: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Filters: t.Optional(t.Intersect([FilterListSchema, t.Unknown()])),
    MaxRecords: t.Optional(t.Intersect([IntegerOptionalSchema, t.Unknown()])),
    Marker: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { title: 'DescribeDBClusterParametersMessage', description: '<p/>' },
)

export const DescribeDBClusterSnapshotAttributesMessageSchema = t.Object(
  { DBClusterSnapshotIdentifier: t.Intersect([StringSchema, t.Unknown()]) },
  { title: 'DescribeDBClusterSnapshotAttributesMessage', description: '<p/>' },
)

export const DescribeDBClusterSnapshotsMessageSchema = t.Object(
  {
    DBClusterIdentifier: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    DBClusterSnapshotIdentifier: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    SnapshotType: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Filters: t.Optional(t.Intersect([FilterListSchema, t.Unknown()])),
    MaxRecords: t.Optional(t.Intersect([IntegerOptionalSchema, t.Unknown()])),
    Marker: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    IncludeShared: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    IncludePublic: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    DbClusterResourceId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { title: 'DescribeDBClusterSnapshotsMessage', description: '<p/>' },
)

export const DescribeDBClustersMessageSchema = t.Object(
  {
    DBClusterIdentifier: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Filters: t.Optional(t.Intersect([FilterListSchema, t.Unknown()])),
    MaxRecords: t.Optional(t.Intersect([IntegerOptionalSchema, t.Unknown()])),
    Marker: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    IncludeShared: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  { title: 'DescribeDBClustersMessage', description: '<p/>' },
)

export const DescribeDBEngineVersionsMessageSchema = t.Object(
  {
    Engine: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    EngineVersion: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    DBParameterGroupFamily: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Filters: t.Optional(t.Intersect([FilterListSchema, t.Unknown()])),
    MaxRecords: t.Optional(t.Intersect([IntegerOptionalSchema, t.Unknown()])),
    Marker: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    DefaultOnly: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    ListSupportedCharacterSets: t.Optional(t.Intersect([BooleanOptionalSchema, t.Unknown()])),
    ListSupportedTimezones: t.Optional(t.Intersect([BooleanOptionalSchema, t.Unknown()])),
    IncludeAll: t.Optional(t.Intersect([BooleanOptionalSchema, t.Unknown()])),
  },
  { title: 'DescribeDBEngineVersionsMessage' },
)

export const DescribeDBInstanceAutomatedBackupsMessageSchema = t.Object(
  {
    DbiResourceId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    DBInstanceIdentifier: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Filters: t.Optional(t.Intersect([FilterListSchema, t.Unknown()])),
    MaxRecords: t.Optional(t.Intersect([IntegerOptionalSchema, t.Unknown()])),
    Marker: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    DBInstanceAutomatedBackupsArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  {
    title: 'DescribeDBInstanceAutomatedBackupsMessage',
    description: 'Parameter input for DescribeDBInstanceAutomatedBackups.',
  },
)

export const DescribeDBInstancesMessageSchema = t.Object(
  {
    DBInstanceIdentifier: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Filters: t.Optional(t.Intersect([FilterListSchema, t.Unknown()])),
    MaxRecords: t.Optional(t.Intersect([IntegerOptionalSchema, t.Unknown()])),
    Marker: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { title: 'DescribeDBInstancesMessage', description: '<p/>' },
)

export const DescribeDBLogFilesMessageSchema = t.Object(
  {
    DBInstanceIdentifier: t.Intersect([StringSchema, t.Unknown()]),
    FilenameContains: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    FileLastWritten: t.Optional(t.Intersect([LongSchema, t.Unknown()])),
    FileSize: t.Optional(t.Intersect([LongSchema, t.Unknown()])),
    Filters: t.Optional(t.Intersect([FilterListSchema, t.Unknown()])),
    MaxRecords: t.Optional(t.Intersect([IntegerOptionalSchema, t.Unknown()])),
    Marker: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { title: 'DescribeDBLogFilesMessage', description: '<p/>' },
)

export const DescribeDBParameterGroupsMessageSchema = t.Object(
  {
    DBParameterGroupName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Filters: t.Optional(t.Intersect([FilterListSchema, t.Unknown()])),
    MaxRecords: t.Optional(t.Intersect([IntegerOptionalSchema, t.Unknown()])),
    Marker: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { title: 'DescribeDBParameterGroupsMessage', description: '<p/>' },
)

export const DescribeDBParametersMessageSchema = t.Object(
  {
    DBParameterGroupName: t.Intersect([StringSchema, t.Unknown()]),
    Source: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Filters: t.Optional(t.Intersect([FilterListSchema, t.Unknown()])),
    MaxRecords: t.Optional(t.Intersect([IntegerOptionalSchema, t.Unknown()])),
    Marker: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { title: 'DescribeDBParametersMessage' },
)

export const DescribeDBProxiesRequestSchema = t.Object(
  {
    DBProxyName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Filters: t.Optional(t.Intersect([FilterListSchema, t.Unknown()])),
    Marker: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    MaxRecords: t.Optional(t.Intersect([MaxRecordsSchema, t.Unknown()])),
  },
  { title: 'DescribeDBProxiesRequest' },
)

export const DescribeDBProxyEndpointsRequestSchema = t.Object(
  {
    DBProxyName: t.Optional(t.Intersect([DBProxyNameSchema, t.Unknown()])),
    DBProxyEndpointName: t.Optional(t.Intersect([DBProxyEndpointNameSchema, t.Unknown()])),
    Filters: t.Optional(t.Intersect([FilterListSchema, t.Unknown()])),
    Marker: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    MaxRecords: t.Optional(t.Intersect([MaxRecordsSchema, t.Unknown()])),
  },
  { title: 'DescribeDBProxyEndpointsRequest' },
)

export const DescribeDBProxyTargetGroupsRequestSchema = t.Object(
  {
    DBProxyName: t.Intersect([StringSchema, t.Unknown()]),
    TargetGroupName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Filters: t.Optional(t.Intersect([FilterListSchema, t.Unknown()])),
    Marker: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    MaxRecords: t.Optional(t.Intersect([MaxRecordsSchema, t.Unknown()])),
  },
  { title: 'DescribeDBProxyTargetGroupsRequest' },
)

export const DescribeDBProxyTargetsRequestSchema = t.Object(
  {
    DBProxyName: t.Intersect([StringSchema, t.Unknown()]),
    TargetGroupName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Filters: t.Optional(t.Intersect([FilterListSchema, t.Unknown()])),
    Marker: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    MaxRecords: t.Optional(t.Intersect([MaxRecordsSchema, t.Unknown()])),
  },
  { title: 'DescribeDBProxyTargetsRequest' },
)

export const DescribeDBSecurityGroupsMessageSchema = t.Object(
  {
    DBSecurityGroupName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Filters: t.Optional(t.Intersect([FilterListSchema, t.Unknown()])),
    MaxRecords: t.Optional(t.Intersect([IntegerOptionalSchema, t.Unknown()])),
    Marker: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { title: 'DescribeDBSecurityGroupsMessage', description: '<p/>' },
)

export const DescribeDBSnapshotAttributesMessageSchema = t.Object(
  { DBSnapshotIdentifier: t.Intersect([StringSchema, t.Unknown()]) },
  { title: 'DescribeDBSnapshotAttributesMessage', description: '<p/>' },
)

export const DescribeDBSnapshotsMessageSchema = t.Object(
  {
    DBInstanceIdentifier: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    DBSnapshotIdentifier: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    SnapshotType: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Filters: t.Optional(t.Intersect([FilterListSchema, t.Unknown()])),
    MaxRecords: t.Optional(t.Intersect([IntegerOptionalSchema, t.Unknown()])),
    Marker: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    IncludeShared: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    IncludePublic: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    DbiResourceId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { title: 'DescribeDBSnapshotsMessage', description: '<p/>' },
)

export const DescribeDBSubnetGroupsMessageSchema = t.Object(
  {
    DBSubnetGroupName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Filters: t.Optional(t.Intersect([FilterListSchema, t.Unknown()])),
    MaxRecords: t.Optional(t.Intersect([IntegerOptionalSchema, t.Unknown()])),
    Marker: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { title: 'DescribeDBSubnetGroupsMessage', description: '<p/>' },
)

export const DescribeEngineDefaultClusterParametersMessageSchema = t.Object(
  {
    DBParameterGroupFamily: t.Intersect([StringSchema, t.Unknown()]),
    Filters: t.Optional(t.Intersect([FilterListSchema, t.Unknown()])),
    MaxRecords: t.Optional(t.Intersect([IntegerOptionalSchema, t.Unknown()])),
    Marker: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { title: 'DescribeEngineDefaultClusterParametersMessage', description: '<p/>' },
)

export const DescribeEngineDefaultParametersMessageSchema = t.Object(
  {
    DBParameterGroupFamily: t.Intersect([StringSchema, t.Unknown()]),
    Filters: t.Optional(t.Intersect([FilterListSchema, t.Unknown()])),
    MaxRecords: t.Optional(t.Intersect([IntegerOptionalSchema, t.Unknown()])),
    Marker: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { title: 'DescribeEngineDefaultParametersMessage', description: '<p/>' },
)

export const DescribeEventCategoriesMessageSchema = t.Object(
  {
    SourceType: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Filters: t.Optional(t.Intersect([FilterListSchema, t.Unknown()])),
  },
  { title: 'DescribeEventCategoriesMessage', description: '<p/>' },
)

export const DescribeEventSubscriptionsMessageSchema = t.Object(
  {
    SubscriptionName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Filters: t.Optional(t.Intersect([FilterListSchema, t.Unknown()])),
    MaxRecords: t.Optional(t.Intersect([IntegerOptionalSchema, t.Unknown()])),
    Marker: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { title: 'DescribeEventSubscriptionsMessage', description: '<p/>' },
)

export const DescribeEventsMessageSchema = t.Object(
  {
    SourceIdentifier: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    SourceType: t.Optional(t.Intersect([SourceTypeSchema, t.Unknown()])),
    StartTime: t.Optional(t.Intersect([TStampSchema, t.Unknown()])),
    EndTime: t.Optional(t.Intersect([TStampSchema, t.Unknown()])),
    Duration: t.Optional(t.Intersect([IntegerOptionalSchema, t.Unknown()])),
    EventCategories: t.Optional(t.Intersect([EventCategoriesListSchema, t.Unknown()])),
    Filters: t.Optional(t.Intersect([FilterListSchema, t.Unknown()])),
    MaxRecords: t.Optional(t.Intersect([IntegerOptionalSchema, t.Unknown()])),
    Marker: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { title: 'DescribeEventsMessage', description: '<p/>' },
)

export const DescribeExportTasksMessageSchema = t.Object(
  {
    ExportTaskIdentifier: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    SourceArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Filters: t.Optional(t.Intersect([FilterListSchema, t.Unknown()])),
    Marker: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    MaxRecords: t.Optional(t.Intersect([MaxRecordsSchema, t.Unknown()])),
    SourceType: t.Optional(t.Intersect([ExportSourceTypeSchema, t.Unknown()])),
  },
  { title: 'DescribeExportTasksMessage' },
)

export const DescribeGlobalClustersMessageSchema = t.Object(
  {
    GlobalClusterIdentifier: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Filters: t.Optional(t.Intersect([FilterListSchema, t.Unknown()])),
    MaxRecords: t.Optional(t.Intersect([IntegerOptionalSchema, t.Unknown()])),
    Marker: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { title: 'DescribeGlobalClustersMessage' },
)

export const DescribeOptionGroupOptionsMessageSchema = t.Object(
  {
    EngineName: t.Intersect([StringSchema, t.Unknown()]),
    MajorEngineVersion: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Filters: t.Optional(t.Intersect([FilterListSchema, t.Unknown()])),
    MaxRecords: t.Optional(t.Intersect([IntegerOptionalSchema, t.Unknown()])),
    Marker: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { title: 'DescribeOptionGroupOptionsMessage', description: '<p/>' },
)

export const DescribeOptionGroupsMessageSchema = t.Object(
  {
    OptionGroupName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Filters: t.Optional(t.Intersect([FilterListSchema, t.Unknown()])),
    Marker: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    MaxRecords: t.Optional(t.Intersect([IntegerOptionalSchema, t.Unknown()])),
    EngineName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    MajorEngineVersion: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { title: 'DescribeOptionGroupsMessage', description: '<p/>' },
)

export const DescribeOrderableDBInstanceOptionsMessageSchema = t.Object(
  {
    Engine: t.Intersect([StringSchema, t.Unknown()]),
    EngineVersion: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    DBInstanceClass: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    LicenseModel: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    AvailabilityZoneGroup: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Vpc: t.Optional(t.Intersect([BooleanOptionalSchema, t.Unknown()])),
    Filters: t.Optional(t.Intersect([FilterListSchema, t.Unknown()])),
    MaxRecords: t.Optional(t.Intersect([IntegerOptionalSchema, t.Unknown()])),
    Marker: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { title: 'DescribeOrderableDBInstanceOptionsMessage', description: '<p/>' },
)

export const DescribePendingMaintenanceActionsMessageSchema = t.Object(
  {
    ResourceIdentifier: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Filters: t.Optional(t.Intersect([FilterListSchema, t.Unknown()])),
    Marker: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    MaxRecords: t.Optional(t.Intersect([IntegerOptionalSchema, t.Unknown()])),
  },
  { title: 'DescribePendingMaintenanceActionsMessage', description: '<p/>' },
)

export const DescribeReservedDBInstancesMessageSchema = t.Object(
  {
    ReservedDBInstanceId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ReservedDBInstancesOfferingId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    DBInstanceClass: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Duration: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ProductDescription: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    OfferingType: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    MultiAZ: t.Optional(t.Intersect([BooleanOptionalSchema, t.Unknown()])),
    LeaseId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Filters: t.Optional(t.Intersect([FilterListSchema, t.Unknown()])),
    MaxRecords: t.Optional(t.Intersect([IntegerOptionalSchema, t.Unknown()])),
    Marker: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { title: 'DescribeReservedDBInstancesMessage', description: '<p/>' },
)

export const DescribeReservedDBInstancesOfferingsMessageSchema = t.Object(
  {
    ReservedDBInstancesOfferingId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    DBInstanceClass: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Duration: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ProductDescription: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    OfferingType: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    MultiAZ: t.Optional(t.Intersect([BooleanOptionalSchema, t.Unknown()])),
    Filters: t.Optional(t.Intersect([FilterListSchema, t.Unknown()])),
    MaxRecords: t.Optional(t.Intersect([IntegerOptionalSchema, t.Unknown()])),
    Marker: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { title: 'DescribeReservedDBInstancesOfferingsMessage', description: '<p/>' },
)

export const DescribeSourceRegionsMessageSchema = t.Object(
  {
    RegionName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    MaxRecords: t.Optional(t.Intersect([IntegerOptionalSchema, t.Unknown()])),
    Marker: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Filters: t.Optional(t.Intersect([FilterListSchema, t.Unknown()])),
  },
  { title: 'DescribeSourceRegionsMessage', description: '<p/>' },
)

export const DescribeValidDBInstanceModificationsMessageSchema = t.Object(
  { DBInstanceIdentifier: t.Intersect([StringSchema, t.Unknown()]) },
  { title: 'DescribeValidDBInstanceModificationsMessage', description: '<p/>' },
)

export const DownloadDBLogFilePortionMessageSchema = t.Object(
  {
    DBInstanceIdentifier: t.Intersect([StringSchema, t.Unknown()]),
    LogFileName: t.Intersect([StringSchema, t.Unknown()]),
    Marker: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    NumberOfLines: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
  },
  { title: 'DownloadDBLogFilePortionMessage', description: '<p/>' },
)

export const FailoverDBClusterMessageSchema = t.Object(
  {
    DBClusterIdentifier: t.Intersect([StringSchema, t.Unknown()]),
    TargetDBInstanceIdentifier: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { title: 'FailoverDBClusterMessage', description: '<p/>' },
)

export const GlobalClusterIdentifierSchema = t.String({
  pattern: '[A-Za-z][0-9A-Za-z-:._]*',
  minLength: 1,
  maxLength: 255,
})

export const FailoverGlobalClusterMessageSchema = t.Object(
  {
    GlobalClusterIdentifier: t.Intersect([GlobalClusterIdentifierSchema, t.Unknown()]),
    TargetDbClusterIdentifier: t.Intersect([DBClusterIdentifierSchema, t.Unknown()]),
  },
  { title: 'FailoverGlobalClusterMessage' },
)

export const KeyListSchema = t.Array(StringSchema)

export const ListTagsForResourceMessageSchema = t.Object(
  {
    ResourceName: t.Intersect([StringSchema, t.Unknown()]),
    Filters: t.Optional(t.Intersect([FilterListSchema, t.Unknown()])),
  },
  { title: 'ListTagsForResourceMessage', description: '<p/>' },
)

export const ModifyActivityStreamRequestSchema = t.Object(
  {
    ResourceArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    AuditPolicyState: t.Optional(t.Intersect([AuditPolicyStateSchema, t.Unknown()])),
  },
  { title: 'ModifyActivityStreamRequest' },
)

export const ModifyCertificatesMessageSchema = t.Object(
  {
    CertificateIdentifier: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    RemoveCustomerOverride: t.Optional(t.Intersect([BooleanOptionalSchema, t.Unknown()])),
  },
  { title: 'ModifyCertificatesMessage' },
)

export const ModifyCurrentDBClusterCapacityMessageSchema = t.Object(
  {
    DBClusterIdentifier: t.Intersect([StringSchema, t.Unknown()]),
    Capacity: t.Optional(t.Intersect([IntegerOptionalSchema, t.Unknown()])),
    SecondsBeforeTimeout: t.Optional(t.Intersect([IntegerOptionalSchema, t.Unknown()])),
    TimeoutAction: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { title: 'ModifyCurrentDBClusterCapacityMessage' },
)

export const ModifyCustomDBEngineVersionMessageSchema = t.Object(
  {
    Engine: t.Intersect([CustomEngineNameSchema, t.Unknown()]),
    EngineVersion: t.Intersect([CustomEngineVersionSchema, t.Unknown()]),
    Description: t.Optional(t.Intersect([DescriptionSchema, t.Unknown()])),
    Status: t.Optional(t.Intersect([CustomEngineVersionStatusSchema, t.Unknown()])),
  },
  { title: 'ModifyCustomDBEngineVersionMessage' },
)

export const ModifyDBClusterEndpointMessageSchema = t.Object(
  {
    DBClusterEndpointIdentifier: t.Intersect([StringSchema, t.Unknown()]),
    EndpointType: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    StaticMembers: t.Optional(t.Intersect([StringListSchema, t.Unknown()])),
    ExcludedMembers: t.Optional(t.Intersect([StringListSchema, t.Unknown()])),
  },
  { title: 'ModifyDBClusterEndpointMessage' },
)

export const ModifyDBClusterMessageSchema = t.Object(
  {
    DBClusterIdentifier: t.Intersect([StringSchema, t.Unknown()]),
    NewDBClusterIdentifier: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ApplyImmediately: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    BackupRetentionPeriod: t.Optional(t.Intersect([IntegerOptionalSchema, t.Unknown()])),
    DBClusterParameterGroupName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    VpcSecurityGroupIds: t.Optional(t.Intersect([VpcSecurityGroupIdListSchema, t.Unknown()])),
    Port: t.Optional(t.Intersect([IntegerOptionalSchema, t.Unknown()])),
    MasterUserPassword: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    OptionGroupName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    PreferredBackupWindow: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    PreferredMaintenanceWindow: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    EnableIAMDatabaseAuthentication: t.Optional(t.Intersect([BooleanOptionalSchema, t.Unknown()])),
    BacktrackWindow: t.Optional(t.Intersect([LongOptionalSchema, t.Unknown()])),
    CloudwatchLogsExportConfiguration: t.Optional(
      t.Intersect([CloudwatchLogsExportConfigurationSchema, t.Unknown()]),
    ),
    EngineVersion: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    AllowMajorVersionUpgrade: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    DBInstanceParameterGroupName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Domain: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    DomainIAMRoleName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ScalingConfiguration: t.Optional(t.Intersect([ScalingConfigurationSchema, t.Unknown()])),
    DeletionProtection: t.Optional(t.Intersect([BooleanOptionalSchema, t.Unknown()])),
    EnableHttpEndpoint: t.Optional(t.Intersect([BooleanOptionalSchema, t.Unknown()])),
    CopyTagsToSnapshot: t.Optional(t.Intersect([BooleanOptionalSchema, t.Unknown()])),
    EnableGlobalWriteForwarding: t.Optional(t.Intersect([BooleanOptionalSchema, t.Unknown()])),
    DBClusterInstanceClass: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    AllocatedStorage: t.Optional(t.Intersect([IntegerOptionalSchema, t.Unknown()])),
    StorageType: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Iops: t.Optional(t.Intersect([IntegerOptionalSchema, t.Unknown()])),
    AutoMinorVersionUpgrade: t.Optional(t.Intersect([BooleanOptionalSchema, t.Unknown()])),
    MonitoringInterval: t.Optional(t.Intersect([IntegerOptionalSchema, t.Unknown()])),
    MonitoringRoleArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    EnablePerformanceInsights: t.Optional(t.Intersect([BooleanOptionalSchema, t.Unknown()])),
    PerformanceInsightsKMSKeyId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    PerformanceInsightsRetentionPeriod: t.Optional(
      t.Intersect([IntegerOptionalSchema, t.Unknown()]),
    ),
    ServerlessV2ScalingConfiguration: t.Optional(ServerlessV2ScalingConfigurationSchema),
    NetworkType: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ManageMasterUserPassword: t.Optional(t.Intersect([BooleanOptionalSchema, t.Unknown()])),
    RotateMasterUserPassword: t.Optional(t.Intersect([BooleanOptionalSchema, t.Unknown()])),
    MasterUserSecretKmsKeyId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    EngineMode: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    AllowEngineModeChange: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    EnableLocalWriteForwarding: t.Optional(t.Intersect([BooleanOptionalSchema, t.Unknown()])),
  },
  { title: 'ModifyDBClusterMessage', description: '<p/>' },
)

export const ModifyDBClusterParameterGroupMessageSchema = t.Object(
  {
    DBClusterParameterGroupName: t.Intersect([StringSchema, t.Unknown()]),
    Parameters: t.Intersect([ParametersListSchema, t.Unknown()]),
  },
  { title: 'ModifyDBClusterParameterGroupMessage', description: '<p/>' },
)

export const ModifyDBClusterSnapshotAttributeMessageSchema = t.Object(
  {
    DBClusterSnapshotIdentifier: t.Intersect([StringSchema, t.Unknown()]),
    AttributeName: t.Intersect([StringSchema, t.Unknown()]),
    ValuesToAdd: t.Optional(t.Intersect([AttributeValueListSchema, t.Unknown()])),
    ValuesToRemove: t.Optional(t.Intersect([AttributeValueListSchema, t.Unknown()])),
  },
  { title: 'ModifyDBClusterSnapshotAttributeMessage', description: '<p/>' },
)

export const ModifyDBInstanceMessageSchema = t.Object(
  {
    DBInstanceIdentifier: t.Intersect([StringSchema, t.Unknown()]),
    AllocatedStorage: t.Optional(t.Intersect([IntegerOptionalSchema, t.Unknown()])),
    DBInstanceClass: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    DBSubnetGroupName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    DBSecurityGroups: t.Optional(t.Intersect([DBSecurityGroupNameListSchema, t.Unknown()])),
    VpcSecurityGroupIds: t.Optional(t.Intersect([VpcSecurityGroupIdListSchema, t.Unknown()])),
    ApplyImmediately: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    MasterUserPassword: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    DBParameterGroupName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    BackupRetentionPeriod: t.Optional(t.Intersect([IntegerOptionalSchema, t.Unknown()])),
    PreferredBackupWindow: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    PreferredMaintenanceWindow: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    MultiAZ: t.Optional(t.Intersect([BooleanOptionalSchema, t.Unknown()])),
    EngineVersion: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    AllowMajorVersionUpgrade: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    AutoMinorVersionUpgrade: t.Optional(t.Intersect([BooleanOptionalSchema, t.Unknown()])),
    LicenseModel: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Iops: t.Optional(t.Intersect([IntegerOptionalSchema, t.Unknown()])),
    OptionGroupName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    NewDBInstanceIdentifier: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    StorageType: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    TdeCredentialArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    TdeCredentialPassword: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    CACertificateIdentifier: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Domain: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    DomainFqdn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    DomainOu: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    DomainAuthSecretArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    DomainDnsIps: t.Optional(t.Intersect([StringListSchema, t.Unknown()])),
    CopyTagsToSnapshot: t.Optional(t.Intersect([BooleanOptionalSchema, t.Unknown()])),
    MonitoringInterval: t.Optional(t.Intersect([IntegerOptionalSchema, t.Unknown()])),
    DBPortNumber: t.Optional(t.Intersect([IntegerOptionalSchema, t.Unknown()])),
    PubliclyAccessible: t.Optional(t.Intersect([BooleanOptionalSchema, t.Unknown()])),
    MonitoringRoleArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    DomainIAMRoleName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    DisableDomain: t.Optional(t.Intersect([BooleanOptionalSchema, t.Unknown()])),
    PromotionTier: t.Optional(t.Intersect([IntegerOptionalSchema, t.Unknown()])),
    EnableIAMDatabaseAuthentication: t.Optional(t.Intersect([BooleanOptionalSchema, t.Unknown()])),
    EnablePerformanceInsights: t.Optional(t.Intersect([BooleanOptionalSchema, t.Unknown()])),
    PerformanceInsightsKMSKeyId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    PerformanceInsightsRetentionPeriod: t.Optional(
      t.Intersect([IntegerOptionalSchema, t.Unknown()]),
    ),
    CloudwatchLogsExportConfiguration: t.Optional(
      t.Intersect([CloudwatchLogsExportConfigurationSchema, t.Unknown()]),
    ),
    ProcessorFeatures: t.Optional(t.Intersect([ProcessorFeatureListSchema, t.Unknown()])),
    UseDefaultProcessorFeatures: t.Optional(t.Intersect([BooleanOptionalSchema, t.Unknown()])),
    DeletionProtection: t.Optional(t.Intersect([BooleanOptionalSchema, t.Unknown()])),
    MaxAllocatedStorage: t.Optional(t.Intersect([IntegerOptionalSchema, t.Unknown()])),
    CertificateRotationRestart: t.Optional(t.Intersect([BooleanOptionalSchema, t.Unknown()])),
    ReplicaMode: t.Optional(t.Intersect([ReplicaModeSchema, t.Unknown()])),
    EnableCustomerOwnedIp: t.Optional(t.Intersect([BooleanOptionalSchema, t.Unknown()])),
    AwsBackupRecoveryPointArn: t.Optional(
      t.Intersect([AwsBackupRecoveryPointArnSchema, t.Unknown()]),
    ),
    AutomationMode: t.Optional(t.Intersect([AutomationModeSchema, t.Unknown()])),
    ResumeFullAutomationModeMinutes: t.Optional(t.Intersect([IntegerOptionalSchema, t.Unknown()])),
    NetworkType: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    StorageThroughput: t.Optional(t.Intersect([IntegerOptionalSchema, t.Unknown()])),
    ManageMasterUserPassword: t.Optional(t.Intersect([BooleanOptionalSchema, t.Unknown()])),
    RotateMasterUserPassword: t.Optional(t.Intersect([BooleanOptionalSchema, t.Unknown()])),
    MasterUserSecretKmsKeyId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Engine: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { title: 'ModifyDBInstanceMessage', description: '<p/>' },
)

export const ModifyDBParameterGroupMessageSchema = t.Object(
  {
    DBParameterGroupName: t.Intersect([StringSchema, t.Unknown()]),
    Parameters: t.Intersect([ParametersListSchema, t.Unknown()]),
  },
  { title: 'ModifyDBParameterGroupMessage', description: '<p/>' },
)

export const ModifyDBProxyEndpointRequestSchema = t.Object(
  {
    DBProxyEndpointName: t.Intersect([DBProxyEndpointNameSchema, t.Unknown()]),
    NewDBProxyEndpointName: t.Optional(t.Intersect([DBProxyEndpointNameSchema, t.Unknown()])),
    VpcSecurityGroupIds: t.Optional(t.Intersect([StringListSchema, t.Unknown()])),
  },
  { title: 'ModifyDBProxyEndpointRequest' },
)

export const ModifyDBProxyRequestSchema = t.Object(
  {
    DBProxyName: t.Intersect([StringSchema, t.Unknown()]),
    NewDBProxyName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Auth: t.Optional(t.Intersect([UserAuthConfigListSchema, t.Unknown()])),
    RequireTLS: t.Optional(t.Intersect([BooleanOptionalSchema, t.Unknown()])),
    IdleClientTimeout: t.Optional(t.Intersect([IntegerOptionalSchema, t.Unknown()])),
    DebugLogging: t.Optional(t.Intersect([BooleanOptionalSchema, t.Unknown()])),
    RoleArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    SecurityGroups: t.Optional(t.Intersect([StringListSchema, t.Unknown()])),
  },
  { title: 'ModifyDBProxyRequest' },
)

export const ModifyDBProxyTargetGroupRequestSchema = t.Object(
  {
    TargetGroupName: t.Intersect([StringSchema, t.Unknown()]),
    DBProxyName: t.Intersect([StringSchema, t.Unknown()]),
    ConnectionPoolConfig: t.Optional(t.Intersect([ConnectionPoolConfigurationSchema, t.Unknown()])),
    NewName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { title: 'ModifyDBProxyTargetGroupRequest' },
)

export const ModifyDBSnapshotAttributeMessageSchema = t.Object(
  {
    DBSnapshotIdentifier: t.Intersect([StringSchema, t.Unknown()]),
    AttributeName: t.Intersect([StringSchema, t.Unknown()]),
    ValuesToAdd: t.Optional(t.Intersect([AttributeValueListSchema, t.Unknown()])),
    ValuesToRemove: t.Optional(t.Intersect([AttributeValueListSchema, t.Unknown()])),
  },
  { title: 'ModifyDBSnapshotAttributeMessage', description: '<p/>' },
)

export const ModifyDBSnapshotMessageSchema = t.Object(
  {
    DBSnapshotIdentifier: t.Intersect([StringSchema, t.Unknown()]),
    EngineVersion: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    OptionGroupName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { title: 'ModifyDBSnapshotMessage' },
)

export const ModifyDBSubnetGroupMessageSchema = t.Object(
  {
    DBSubnetGroupName: t.Intersect([StringSchema, t.Unknown()]),
    DBSubnetGroupDescription: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    SubnetIds: t.Intersect([SubnetIdentifierListSchema, t.Unknown()]),
  },
  { title: 'ModifyDBSubnetGroupMessage', description: '<p/>' },
)

export const ModifyEventSubscriptionMessageSchema = t.Object(
  {
    SubscriptionName: t.Intersect([StringSchema, t.Unknown()]),
    SnsTopicArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    SourceType: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    EventCategories: t.Optional(t.Intersect([EventCategoriesListSchema, t.Unknown()])),
    Enabled: t.Optional(t.Intersect([BooleanOptionalSchema, t.Unknown()])),
  },
  { title: 'ModifyEventSubscriptionMessage', description: '<p/>' },
)

export const ModifyGlobalClusterMessageSchema = t.Object(
  {
    GlobalClusterIdentifier: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    NewGlobalClusterIdentifier: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    DeletionProtection: t.Optional(t.Intersect([BooleanOptionalSchema, t.Unknown()])),
    EngineVersion: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    AllowMajorVersionUpgrade: t.Optional(t.Intersect([BooleanOptionalSchema, t.Unknown()])),
  },
  { title: 'ModifyGlobalClusterMessage' },
)

export const OptionConfigurationListSchema = t.Array(
  t.Intersect([OptionConfigurationSchema, t.Unknown()]),
)

export const OptionNamesListSchema = t.Array(StringSchema)

export const ModifyOptionGroupMessageSchema = t.Object(
  {
    OptionGroupName: t.Intersect([StringSchema, t.Unknown()]),
    OptionsToInclude: t.Optional(t.Intersect([OptionConfigurationListSchema, t.Unknown()])),
    OptionsToRemove: t.Optional(t.Intersect([OptionNamesListSchema, t.Unknown()])),
    ApplyImmediately: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  { title: 'ModifyOptionGroupMessage', description: '<p/>' },
)

export const PromoteReadReplicaDBClusterMessageSchema = t.Object(
  { DBClusterIdentifier: t.Intersect([StringSchema, t.Unknown()]) },
  { title: 'PromoteReadReplicaDBClusterMessage', description: '<p/>' },
)

export const PromoteReadReplicaMessageSchema = t.Object(
  {
    DBInstanceIdentifier: t.Intersect([StringSchema, t.Unknown()]),
    BackupRetentionPeriod: t.Optional(t.Intersect([IntegerOptionalSchema, t.Unknown()])),
    PreferredBackupWindow: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { title: 'PromoteReadReplicaMessage', description: '<p/>' },
)

export const PurchaseReservedDBInstancesOfferingMessageSchema = t.Object(
  {
    ReservedDBInstancesOfferingId: t.Intersect([StringSchema, t.Unknown()]),
    ReservedDBInstanceId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    DBInstanceCount: t.Optional(t.Intersect([IntegerOptionalSchema, t.Unknown()])),
    Tags: t.Optional(TagListSchema),
  },
  { title: 'PurchaseReservedDBInstancesOfferingMessage', description: '<p/>' },
)

export const RebootDBClusterMessageSchema = t.Object(
  { DBClusterIdentifier: t.Intersect([StringSchema, t.Unknown()]) },
  { title: 'RebootDBClusterMessage' },
)

export const RebootDBInstanceMessageSchema = t.Object(
  {
    DBInstanceIdentifier: t.Intersect([StringSchema, t.Unknown()]),
    ForceFailover: t.Optional(t.Intersect([BooleanOptionalSchema, t.Unknown()])),
  },
  { title: 'RebootDBInstanceMessage', description: '<p/>' },
)

export const RegisterDBProxyTargetsRequestSchema = t.Object(
  {
    DBProxyName: t.Intersect([StringSchema, t.Unknown()]),
    TargetGroupName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    DBInstanceIdentifiers: t.Optional(t.Intersect([StringListSchema, t.Unknown()])),
    DBClusterIdentifiers: t.Optional(t.Intersect([StringListSchema, t.Unknown()])),
  },
  { title: 'RegisterDBProxyTargetsRequest' },
)

export const RemoveFromGlobalClusterMessageSchema = t.Object(
  {
    GlobalClusterIdentifier: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    DbClusterIdentifier: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { title: 'RemoveFromGlobalClusterMessage' },
)

export const RemoveRoleFromDBClusterMessageSchema = t.Object(
  {
    DBClusterIdentifier: t.Intersect([StringSchema, t.Unknown()]),
    RoleArn: t.Intersect([StringSchema, t.Unknown()]),
    FeatureName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { title: 'RemoveRoleFromDBClusterMessage' },
)

export const RemoveRoleFromDBInstanceMessageSchema = t.Object(
  {
    DBInstanceIdentifier: t.Intersect([StringSchema, t.Unknown()]),
    RoleArn: t.Intersect([StringSchema, t.Unknown()]),
    FeatureName: t.Intersect([StringSchema, t.Unknown()]),
  },
  { title: 'RemoveRoleFromDBInstanceMessage' },
)

export const RemoveSourceIdentifierFromSubscriptionMessageSchema = t.Object(
  {
    SubscriptionName: t.Intersect([StringSchema, t.Unknown()]),
    SourceIdentifier: t.Intersect([StringSchema, t.Unknown()]),
  },
  { title: 'RemoveSourceIdentifierFromSubscriptionMessage', description: '<p/>' },
)

export const RemoveTagsFromResourceMessageSchema = t.Object(
  {
    ResourceName: t.Intersect([StringSchema, t.Unknown()]),
    TagKeys: t.Intersect([KeyListSchema, t.Unknown()]),
  },
  { title: 'RemoveTagsFromResourceMessage', description: '<p/>' },
)

export const ResetDBClusterParameterGroupMessageSchema = t.Object(
  {
    DBClusterParameterGroupName: t.Intersect([StringSchema, t.Unknown()]),
    ResetAllParameters: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    Parameters: t.Optional(t.Intersect([ParametersListSchema, t.Unknown()])),
  },
  { title: 'ResetDBClusterParameterGroupMessage', description: '<p/>' },
)

export const ResetDBParameterGroupMessageSchema = t.Object(
  {
    DBParameterGroupName: t.Intersect([StringSchema, t.Unknown()]),
    ResetAllParameters: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    Parameters: t.Optional(t.Intersect([ParametersListSchema, t.Unknown()])),
  },
  { title: 'ResetDBParameterGroupMessage', description: '<p/>' },
)

export const RestoreDBClusterFromS3MessageSchema = t.Object(
  {
    AvailabilityZones: t.Optional(t.Intersect([AvailabilityZonesSchema, t.Unknown()])),
    BackupRetentionPeriod: t.Optional(t.Intersect([IntegerOptionalSchema, t.Unknown()])),
    CharacterSetName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    DatabaseName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    DBClusterIdentifier: t.Intersect([StringSchema, t.Unknown()]),
    DBClusterParameterGroupName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    VpcSecurityGroupIds: t.Optional(t.Intersect([VpcSecurityGroupIdListSchema, t.Unknown()])),
    DBSubnetGroupName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Engine: t.Intersect([StringSchema, t.Unknown()]),
    EngineVersion: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Port: t.Optional(t.Intersect([IntegerOptionalSchema, t.Unknown()])),
    MasterUsername: t.Intersect([StringSchema, t.Unknown()]),
    MasterUserPassword: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    OptionGroupName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    PreferredBackupWindow: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    PreferredMaintenanceWindow: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Tags: t.Optional(TagListSchema),
    StorageEncrypted: t.Optional(t.Intersect([BooleanOptionalSchema, t.Unknown()])),
    KmsKeyId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    EnableIAMDatabaseAuthentication: t.Optional(t.Intersect([BooleanOptionalSchema, t.Unknown()])),
    SourceEngine: t.Intersect([StringSchema, t.Unknown()]),
    SourceEngineVersion: t.Intersect([StringSchema, t.Unknown()]),
    S3BucketName: t.Intersect([StringSchema, t.Unknown()]),
    S3Prefix: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    S3IngestionRoleArn: t.Intersect([StringSchema, t.Unknown()]),
    BacktrackWindow: t.Optional(t.Intersect([LongOptionalSchema, t.Unknown()])),
    EnableCloudwatchLogsExports: t.Optional(t.Intersect([LogTypeListSchema, t.Unknown()])),
    DeletionProtection: t.Optional(t.Intersect([BooleanOptionalSchema, t.Unknown()])),
    CopyTagsToSnapshot: t.Optional(t.Intersect([BooleanOptionalSchema, t.Unknown()])),
    Domain: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    DomainIAMRoleName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ServerlessV2ScalingConfiguration: t.Optional(ServerlessV2ScalingConfigurationSchema),
    NetworkType: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ManageMasterUserPassword: t.Optional(t.Intersect([BooleanOptionalSchema, t.Unknown()])),
    MasterUserSecretKmsKeyId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    StorageType: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { title: 'RestoreDBClusterFromS3Message' },
)

export const RestoreDBClusterFromSnapshotMessageSchema = t.Object(
  {
    AvailabilityZones: t.Optional(t.Intersect([AvailabilityZonesSchema, t.Unknown()])),
    DBClusterIdentifier: t.Intersect([StringSchema, t.Unknown()]),
    SnapshotIdentifier: t.Intersect([StringSchema, t.Unknown()]),
    Engine: t.Intersect([StringSchema, t.Unknown()]),
    EngineVersion: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Port: t.Optional(t.Intersect([IntegerOptionalSchema, t.Unknown()])),
    DBSubnetGroupName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    DatabaseName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    OptionGroupName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    VpcSecurityGroupIds: t.Optional(t.Intersect([VpcSecurityGroupIdListSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
    KmsKeyId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    EnableIAMDatabaseAuthentication: t.Optional(t.Intersect([BooleanOptionalSchema, t.Unknown()])),
    BacktrackWindow: t.Optional(t.Intersect([LongOptionalSchema, t.Unknown()])),
    EnableCloudwatchLogsExports: t.Optional(t.Intersect([LogTypeListSchema, t.Unknown()])),
    EngineMode: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ScalingConfiguration: t.Optional(t.Intersect([ScalingConfigurationSchema, t.Unknown()])),
    DBClusterParameterGroupName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    DeletionProtection: t.Optional(t.Intersect([BooleanOptionalSchema, t.Unknown()])),
    CopyTagsToSnapshot: t.Optional(t.Intersect([BooleanOptionalSchema, t.Unknown()])),
    Domain: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    DomainIAMRoleName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    DBClusterInstanceClass: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    StorageType: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Iops: t.Optional(t.Intersect([IntegerOptionalSchema, t.Unknown()])),
    PubliclyAccessible: t.Optional(t.Intersect([BooleanOptionalSchema, t.Unknown()])),
    ServerlessV2ScalingConfiguration: t.Optional(ServerlessV2ScalingConfigurationSchema),
    NetworkType: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { title: 'RestoreDBClusterFromSnapshotMessage', description: '<p/>' },
)

export const RestoreDBClusterToPointInTimeMessageSchema = t.Object(
  {
    DBClusterIdentifier: t.Intersect([StringSchema, t.Unknown()]),
    RestoreType: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    SourceDBClusterIdentifier: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    RestoreToTime: t.Optional(t.Intersect([TStampSchema, t.Unknown()])),
    UseLatestRestorableTime: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    Port: t.Optional(t.Intersect([IntegerOptionalSchema, t.Unknown()])),
    DBSubnetGroupName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    OptionGroupName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    VpcSecurityGroupIds: t.Optional(t.Intersect([VpcSecurityGroupIdListSchema, t.Unknown()])),
    Tags: t.Optional(TagListSchema),
    KmsKeyId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    EnableIAMDatabaseAuthentication: t.Optional(t.Intersect([BooleanOptionalSchema, t.Unknown()])),
    BacktrackWindow: t.Optional(t.Intersect([LongOptionalSchema, t.Unknown()])),
    EnableCloudwatchLogsExports: t.Optional(t.Intersect([LogTypeListSchema, t.Unknown()])),
    DBClusterParameterGroupName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    DeletionProtection: t.Optional(t.Intersect([BooleanOptionalSchema, t.Unknown()])),
    CopyTagsToSnapshot: t.Optional(t.Intersect([BooleanOptionalSchema, t.Unknown()])),
    Domain: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    DomainIAMRoleName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ScalingConfiguration: t.Optional(t.Intersect([ScalingConfigurationSchema, t.Unknown()])),
    EngineMode: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    DBClusterInstanceClass: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    StorageType: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    PubliclyAccessible: t.Optional(t.Intersect([BooleanOptionalSchema, t.Unknown()])),
    Iops: t.Optional(t.Intersect([IntegerOptionalSchema, t.Unknown()])),
    ServerlessV2ScalingConfiguration: t.Optional(ServerlessV2ScalingConfigurationSchema),
    NetworkType: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    SourceDbClusterResourceId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { title: 'RestoreDBClusterToPointInTimeMessage', description: '<p/>' },
)

export const RestoreDBInstanceFromDBSnapshotMessageSchema = t.Object(
  {
    DBInstanceIdentifier: t.Intersect([StringSchema, t.Unknown()]),
    DBSnapshotIdentifier: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    DBInstanceClass: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Port: t.Optional(t.Intersect([IntegerOptionalSchema, t.Unknown()])),
    AvailabilityZone: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    DBSubnetGroupName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    MultiAZ: t.Optional(t.Intersect([BooleanOptionalSchema, t.Unknown()])),
    PubliclyAccessible: t.Optional(t.Intersect([BooleanOptionalSchema, t.Unknown()])),
    AutoMinorVersionUpgrade: t.Optional(t.Intersect([BooleanOptionalSchema, t.Unknown()])),
    LicenseModel: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    DBName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Engine: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Iops: t.Optional(t.Intersect([IntegerOptionalSchema, t.Unknown()])),
    OptionGroupName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Tags: t.Optional(TagListSchema),
    StorageType: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    TdeCredentialArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    TdeCredentialPassword: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    VpcSecurityGroupIds: t.Optional(t.Intersect([VpcSecurityGroupIdListSchema, t.Unknown()])),
    Domain: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    DomainFqdn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    DomainOu: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    DomainAuthSecretArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    DomainDnsIps: t.Optional(t.Intersect([StringListSchema, t.Unknown()])),
    CopyTagsToSnapshot: t.Optional(t.Intersect([BooleanOptionalSchema, t.Unknown()])),
    DomainIAMRoleName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    EnableIAMDatabaseAuthentication: t.Optional(t.Intersect([BooleanOptionalSchema, t.Unknown()])),
    EnableCloudwatchLogsExports: t.Optional(t.Intersect([LogTypeListSchema, t.Unknown()])),
    ProcessorFeatures: t.Optional(t.Intersect([ProcessorFeatureListSchema, t.Unknown()])),
    UseDefaultProcessorFeatures: t.Optional(t.Intersect([BooleanOptionalSchema, t.Unknown()])),
    DBParameterGroupName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    DeletionProtection: t.Optional(t.Intersect([BooleanOptionalSchema, t.Unknown()])),
    EnableCustomerOwnedIp: t.Optional(t.Intersect([BooleanOptionalSchema, t.Unknown()])),
    CustomIamInstanceProfile: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    BackupTarget: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    NetworkType: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    StorageThroughput: t.Optional(t.Intersect([IntegerOptionalSchema, t.Unknown()])),
    DBClusterSnapshotIdentifier: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    AllocatedStorage: t.Optional(t.Intersect([IntegerOptionalSchema, t.Unknown()])),
  },
  { title: 'RestoreDBInstanceFromDBSnapshotMessage', description: '<p/>' },
)

export const RestoreDBInstanceFromS3MessageSchema = t.Object(
  {
    DBName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    DBInstanceIdentifier: t.Intersect([StringSchema, t.Unknown()]),
    AllocatedStorage: t.Optional(t.Intersect([IntegerOptionalSchema, t.Unknown()])),
    DBInstanceClass: t.Intersect([StringSchema, t.Unknown()]),
    Engine: t.Intersect([StringSchema, t.Unknown()]),
    MasterUsername: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    MasterUserPassword: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    DBSecurityGroups: t.Optional(t.Intersect([DBSecurityGroupNameListSchema, t.Unknown()])),
    VpcSecurityGroupIds: t.Optional(t.Intersect([VpcSecurityGroupIdListSchema, t.Unknown()])),
    AvailabilityZone: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    DBSubnetGroupName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    PreferredMaintenanceWindow: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    DBParameterGroupName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    BackupRetentionPeriod: t.Optional(t.Intersect([IntegerOptionalSchema, t.Unknown()])),
    PreferredBackupWindow: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Port: t.Optional(t.Intersect([IntegerOptionalSchema, t.Unknown()])),
    MultiAZ: t.Optional(t.Intersect([BooleanOptionalSchema, t.Unknown()])),
    EngineVersion: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    AutoMinorVersionUpgrade: t.Optional(t.Intersect([BooleanOptionalSchema, t.Unknown()])),
    LicenseModel: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Iops: t.Optional(t.Intersect([IntegerOptionalSchema, t.Unknown()])),
    OptionGroupName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    PubliclyAccessible: t.Optional(t.Intersect([BooleanOptionalSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
    StorageType: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    StorageEncrypted: t.Optional(t.Intersect([BooleanOptionalSchema, t.Unknown()])),
    KmsKeyId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    CopyTagsToSnapshot: t.Optional(t.Intersect([BooleanOptionalSchema, t.Unknown()])),
    MonitoringInterval: t.Optional(t.Intersect([IntegerOptionalSchema, t.Unknown()])),
    MonitoringRoleArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    EnableIAMDatabaseAuthentication: t.Optional(t.Intersect([BooleanOptionalSchema, t.Unknown()])),
    SourceEngine: t.Intersect([StringSchema, t.Unknown()]),
    SourceEngineVersion: t.Intersect([StringSchema, t.Unknown()]),
    S3BucketName: t.Intersect([StringSchema, t.Unknown()]),
    S3Prefix: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    S3IngestionRoleArn: t.Intersect([StringSchema, t.Unknown()]),
    EnablePerformanceInsights: t.Optional(t.Intersect([BooleanOptionalSchema, t.Unknown()])),
    PerformanceInsightsKMSKeyId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    PerformanceInsightsRetentionPeriod: t.Optional(
      t.Intersect([IntegerOptionalSchema, t.Unknown()]),
    ),
    EnableCloudwatchLogsExports: t.Optional(t.Intersect([LogTypeListSchema, t.Unknown()])),
    ProcessorFeatures: t.Optional(t.Intersect([ProcessorFeatureListSchema, t.Unknown()])),
    UseDefaultProcessorFeatures: t.Optional(t.Intersect([BooleanOptionalSchema, t.Unknown()])),
    DeletionProtection: t.Optional(t.Intersect([BooleanOptionalSchema, t.Unknown()])),
    MaxAllocatedStorage: t.Optional(t.Intersect([IntegerOptionalSchema, t.Unknown()])),
    NetworkType: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    StorageThroughput: t.Optional(t.Intersect([IntegerOptionalSchema, t.Unknown()])),
    ManageMasterUserPassword: t.Optional(t.Intersect([BooleanOptionalSchema, t.Unknown()])),
    MasterUserSecretKmsKeyId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { title: 'RestoreDBInstanceFromS3Message' },
)

export const RestoreDBInstanceToPointInTimeMessageSchema = t.Object(
  {
    SourceDBInstanceIdentifier: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    TargetDBInstanceIdentifier: t.Intersect([StringSchema, t.Unknown()]),
    RestoreTime: t.Optional(t.Intersect([TStampSchema, t.Unknown()])),
    UseLatestRestorableTime: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    DBInstanceClass: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Port: t.Optional(t.Intersect([IntegerOptionalSchema, t.Unknown()])),
    AvailabilityZone: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    DBSubnetGroupName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    MultiAZ: t.Optional(t.Intersect([BooleanOptionalSchema, t.Unknown()])),
    PubliclyAccessible: t.Optional(t.Intersect([BooleanOptionalSchema, t.Unknown()])),
    AutoMinorVersionUpgrade: t.Optional(t.Intersect([BooleanOptionalSchema, t.Unknown()])),
    LicenseModel: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    DBName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Engine: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Iops: t.Optional(t.Intersect([IntegerOptionalSchema, t.Unknown()])),
    OptionGroupName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    CopyTagsToSnapshot: t.Optional(t.Intersect([BooleanOptionalSchema, t.Unknown()])),
    Tags: t.Optional(TagListSchema),
    StorageType: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    TdeCredentialArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    TdeCredentialPassword: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    VpcSecurityGroupIds: t.Optional(t.Intersect([VpcSecurityGroupIdListSchema, t.Unknown()])),
    Domain: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    DomainIAMRoleName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    DomainFqdn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    DomainOu: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    DomainAuthSecretArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    DomainDnsIps: t.Optional(t.Intersect([StringListSchema, t.Unknown()])),
    EnableIAMDatabaseAuthentication: t.Optional(t.Intersect([BooleanOptionalSchema, t.Unknown()])),
    EnableCloudwatchLogsExports: t.Optional(t.Intersect([LogTypeListSchema, t.Unknown()])),
    ProcessorFeatures: t.Optional(t.Intersect([ProcessorFeatureListSchema, t.Unknown()])),
    UseDefaultProcessorFeatures: t.Optional(t.Intersect([BooleanOptionalSchema, t.Unknown()])),
    DBParameterGroupName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    DeletionProtection: t.Optional(t.Intersect([BooleanOptionalSchema, t.Unknown()])),
    SourceDbiResourceId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    MaxAllocatedStorage: t.Optional(t.Intersect([IntegerOptionalSchema, t.Unknown()])),
    SourceDBInstanceAutomatedBackupsArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    EnableCustomerOwnedIp: t.Optional(t.Intersect([BooleanOptionalSchema, t.Unknown()])),
    CustomIamInstanceProfile: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    BackupTarget: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    NetworkType: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    StorageThroughput: t.Optional(t.Intersect([IntegerOptionalSchema, t.Unknown()])),
    AllocatedStorage: t.Optional(t.Intersect([IntegerOptionalSchema, t.Unknown()])),
  },
  { title: 'RestoreDBInstanceToPointInTimeMessage', description: '<p/>' },
)

export const RevokeDBSecurityGroupIngressMessageSchema = t.Object(
  {
    DBSecurityGroupName: t.Intersect([StringSchema, t.Unknown()]),
    CIDRIP: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    EC2SecurityGroupName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    EC2SecurityGroupId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    EC2SecurityGroupOwnerId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { title: 'RevokeDBSecurityGroupIngressMessage', description: '<p/>' },
)

export const StartActivityStreamRequestSchema = t.Object(
  {
    ResourceArn: t.Intersect([StringSchema, t.Unknown()]),
    Mode: t.Intersect([ActivityStreamModeSchema, t.Unknown()]),
    KmsKeyId: t.Intersect([StringSchema, t.Unknown()]),
    ApplyImmediately: t.Optional(t.Intersect([BooleanOptionalSchema, t.Unknown()])),
    EngineNativeAuditFieldsIncluded: t.Optional(t.Intersect([BooleanOptionalSchema, t.Unknown()])),
  },
  { title: 'StartActivityStreamRequest' },
)

export const StartDBClusterMessageSchema = t.Object(
  { DBClusterIdentifier: t.Intersect([StringSchema, t.Unknown()]) },
  { title: 'StartDBClusterMessage' },
)

export const StartDBInstanceAutomatedBackupsReplicationMessageSchema = t.Object(
  {
    SourceDBInstanceArn: t.Intersect([StringSchema, t.Unknown()]),
    BackupRetentionPeriod: t.Optional(t.Intersect([IntegerOptionalSchema, t.Unknown()])),
    KmsKeyId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    PreSignedUrl: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { title: 'StartDBInstanceAutomatedBackupsReplicationMessage' },
)

export const StartDBInstanceMessageSchema = t.Object(
  { DBInstanceIdentifier: t.Intersect([StringSchema, t.Unknown()]) },
  { title: 'StartDBInstanceMessage' },
)

export const StartExportTaskMessageSchema = t.Object(
  {
    ExportTaskIdentifier: t.Intersect([StringSchema, t.Unknown()]),
    SourceArn: t.Intersect([StringSchema, t.Unknown()]),
    S3BucketName: t.Intersect([StringSchema, t.Unknown()]),
    IamRoleArn: t.Intersect([StringSchema, t.Unknown()]),
    KmsKeyId: t.Intersect([StringSchema, t.Unknown()]),
    S3Prefix: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ExportOnly: t.Optional(t.Intersect([StringListSchema, t.Unknown()])),
  },
  { title: 'StartExportTaskMessage' },
)

export const StopActivityStreamRequestSchema = t.Object(
  {
    ResourceArn: t.Intersect([StringSchema, t.Unknown()]),
    ApplyImmediately: t.Optional(t.Intersect([BooleanOptionalSchema, t.Unknown()])),
  },
  { title: 'StopActivityStreamRequest' },
)

export const StopDBClusterMessageSchema = t.Object(
  { DBClusterIdentifier: t.Intersect([StringSchema, t.Unknown()]) },
  { title: 'StopDBClusterMessage' },
)

export const StopDBInstanceAutomatedBackupsReplicationMessageSchema = t.Object(
  { SourceDBInstanceArn: t.Intersect([StringSchema, t.Unknown()]) },
  { title: 'StopDBInstanceAutomatedBackupsReplicationMessage' },
)

export const StopDBInstanceMessageSchema = t.Object(
  {
    DBInstanceIdentifier: t.Intersect([StringSchema, t.Unknown()]),
    DBSnapshotIdentifier: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { title: 'StopDBInstanceMessage' },
)

export const SwitchoverTimeoutSchema = t.Integer({ minimum: 30, maximum: 9007199254740991 })

export const SwitchoverBlueGreenDeploymentRequestSchema = t.Object(
  {
    BlueGreenDeploymentIdentifier: t.Intersect([BlueGreenDeploymentIdentifierSchema, t.Unknown()]),
    SwitchoverTimeout: t.Optional(t.Intersect([SwitchoverTimeoutSchema, t.Unknown()])),
  },
  { title: 'SwitchoverBlueGreenDeploymentRequest' },
)

export const SwitchoverReadReplicaMessageSchema = t.Object(
  { DBInstanceIdentifier: t.Intersect([StringSchema, t.Unknown()]) },
  { title: 'SwitchoverReadReplicaMessage' },
)
