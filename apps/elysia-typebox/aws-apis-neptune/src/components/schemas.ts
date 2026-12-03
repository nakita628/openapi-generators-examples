import { t } from 'elysia'

export const DBClusterNotFoundFaultSchema = t.Unknown()

export const DBClusterRoleAlreadyExistsFaultSchema = t.Unknown()

export const InvalidDBClusterStateFaultSchema = t.Unknown()

export const DBClusterRoleQuotaExceededFaultSchema = t.Unknown()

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
      'Contains the results of a successful invocation of the <a>DescribeEventSubscriptions</a> action.',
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
    description: 'Metadata assigned to an Amazon Neptune resource consisting of a key-value pair.',
  },
)

export const DBInstanceNotFoundFaultSchema = t.Unknown()

export const DBSnapshotNotFoundFaultSchema = t.Unknown()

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

export const DBClusterParameterGroupSchema = t.Object(
  {
    DBClusterParameterGroupName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    DBParameterGroupFamily: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Description: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    DBClusterParameterGroupArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  {
    description:
      '<p>Contains the details of an Amazon Neptune DB cluster parameter group.</p> <p>This data type is used as a response element in the <a>DescribeDBClusterParameterGroups</a> action.</p>',
  },
)

export const CopyDBClusterParameterGroupResultSchema = t.Object({
  DBClusterParameterGroup: t.Optional(DBClusterParameterGroupSchema),
})

export const DBParameterGroupNotFoundFaultSchema = t.Unknown()

export const DBParameterGroupQuotaExceededFaultSchema = t.Unknown()

export const DBParameterGroupAlreadyExistsFaultSchema = t.Unknown()

export const AvailabilityZonesSchema = t.Array(t.Intersect([StringSchema, t.Unknown()]))

export const IntegerSchema = t.Integer({ maximum: 9007199254740991 })

export const DBClusterSnapshotSchema = t.Object(
  {
    AvailabilityZones: t.Optional(t.Intersect([AvailabilityZonesSchema, t.Unknown()])),
    DBClusterSnapshotIdentifier: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    DBClusterIdentifier: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    SnapshotCreateTime: t.Optional(t.Intersect([TStampSchema, t.Unknown()])),
    Engine: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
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
  },
  {
    description:
      '<p>Contains the details for an Amazon Neptune DB cluster snapshot</p> <p>This data type is used as a response element in the <a>DescribeDBClusterSnapshots</a> action.</p>',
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
      '<p>Contains the details of an Amazon Neptune DB parameter group.</p> <p>This data type is used as a response element in the <a>DescribeDBParameterGroups</a> action.</p>',
  },
)

export const CopyDBParameterGroupResultSchema = t.Object({
  DBParameterGroup: t.Optional(DBParameterGroupSchema),
})

export const IntegerOptionalSchema = t.Integer({ maximum: 9007199254740991 })

export const DBClusterOptionGroupStatusSchema = t.Object(
  {
    DBClusterOptionGroupName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Status: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'Not supported by Neptune.' },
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

export const DBClusterRoleSchema = t.Object(
  {
    RoleArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Status: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    FeatureName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  {
    description:
      'Describes an Amazon Identity and Access Management (IAM) role that is associated with a DB cluster.',
  },
)

export const DBClusterRolesSchema = t.Array(t.Intersect([DBClusterRoleSchema, t.Unknown()]))

export const BooleanOptionalSchema = t.Boolean()

export const LogTypeListSchema = t.Array(StringSchema)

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
    PendingCloudwatchLogsExports: t.Optional(
      t.Intersect([PendingCloudwatchLogsExportsSchema, t.Unknown()]),
    ),
    DBClusterIdentifier: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    IAMDatabaseAuthenticationEnabled: t.Optional(t.Intersect([BooleanOptionalSchema, t.Unknown()])),
    EngineVersion: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    BackupRetentionPeriod: t.Optional(t.Intersect([IntegerOptionalSchema, t.Unknown()])),
    AllocatedStorage: t.Optional(t.Intersect([IntegerOptionalSchema, t.Unknown()])),
    Iops: t.Optional(t.Intersect([IntegerOptionalSchema, t.Unknown()])),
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
      '<p>Shows the scaling configuration for a Neptune Serverless DB cluster.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/neptune/latest/userguide/neptune-serverless-using.html">Using Amazon Neptune Serverless</a> in the <i>Amazon Neptune User Guide</i>.</p>',
  },
)

export const GlobalClusterIdentifierSchema = t.String({
  pattern: '[A-Za-z][0-9A-Za-z-:._]*',
  minLength: 1,
  maxLength: 255,
})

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
    PercentProgress: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    EarliestRestorableTime: t.Optional(t.Intersect([TStampSchema, t.Unknown()])),
    Endpoint: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ReaderEndpoint: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    MultiAZ: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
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
    IAMDatabaseAuthenticationEnabled: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    CloneGroupId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ClusterCreateTime: t.Optional(t.Intersect([TStampSchema, t.Unknown()])),
    CopyTagsToSnapshot: t.Optional(t.Intersect([BooleanOptionalSchema, t.Unknown()])),
    EnabledCloudwatchLogsExports: t.Optional(t.Intersect([LogTypeListSchema, t.Unknown()])),
    PendingModifiedValues: t.Optional(
      t.Intersect([ClusterPendingModifiedValuesSchema, t.Unknown()]),
    ),
    DeletionProtection: t.Optional(t.Intersect([BooleanOptionalSchema, t.Unknown()])),
    CrossAccountClone: t.Optional(t.Intersect([BooleanOptionalSchema, t.Unknown()])),
    AutomaticRestartTime: t.Optional(t.Intersect([TStampSchema, t.Unknown()])),
    ServerlessV2ScalingConfiguration: t.Optional(ServerlessV2ScalingConfigurationInfoSchema),
    GlobalClusterIdentifier: t.Optional(t.Intersect([GlobalClusterIdentifierSchema, t.Unknown()])),
  },
  {
    description:
      '<p>Contains the details of an Amazon Neptune DB cluster.</p> <p>This data type is used as a response element in the <a>DescribeDBClusters</a> action.</p>',
  },
)

export const CreateDBClusterResultSchema = t.Object({ DBCluster: t.Optional(DBClusterSchema) })

export const DBClusterAlreadyExistsFaultSchema = t.Unknown()

export const InsufficientStorageClusterCapacityFaultSchema = t.Unknown()

export const DBClusterQuotaExceededFaultSchema = t.Unknown()

export const StorageQuotaExceededFaultSchema = t.Unknown()

export const DBSubnetGroupNotFoundFaultSchema = t.Unknown()

export const InvalidVPCNetworkStateFaultSchema = t.Unknown()

export const InvalidDBSubnetGroupStateFaultSchema = t.Unknown()

export const InvalidSubnetSchema = t.Unknown()

export const InvalidDBInstanceStateFaultSchema = t.Unknown()

export const DBClusterParameterGroupNotFoundFaultSchema = t.Unknown()

export const DBSubnetGroupDoesNotCoverEnoughAZsSchema = t.Unknown()

export const GlobalClusterNotFoundFaultSchema = t.Unknown()

export const InvalidGlobalClusterStateFaultSchema = t.Unknown()

export const StringListSchema = t.Array(StringSchema)

export const CreateDBClusterEndpointOutputSchema = t.Object(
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
      '<p>This data type represents the information you need to connect to an Amazon Neptune DB cluster. This data type is used as a response element in the following actions:</p> <ul> <li> <p> <code>CreateDBClusterEndpoint</code> </p> </li> <li> <p> <code>DescribeDBClusterEndpoints</code> </p> </li> <li> <p> <code>ModifyDBClusterEndpoint</code> </p> </li> <li> <p> <code>DeleteDBClusterEndpoint</code> </p> </li> </ul> <p>For the data structure that represents Amazon Neptune DB instance endpoints, see <code>Endpoint</code>.</p>',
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
      '<p>Specifies a connection endpoint.</p> <p>For the data structure that represents Amazon Neptune DB cluster endpoints, see <code>DBClusterEndpoint</code>.</p>',
  },
)

export const DBSecurityGroupMembershipSchema = t.Object(
  {
    DBSecurityGroupName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Status: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'Specifies membership in a designated DB security group.' },
)

export const DBSecurityGroupMembershipListSchema = t.Array(
  t.Intersect([DBSecurityGroupMembershipSchema, t.Unknown()]),
)

export const DBParameterGroupStatusSchema = t.Object(
  {
    DBParameterGroupName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ParameterApplyStatus: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  {
    description:
      '<p>The status of the DB parameter group.</p> <p>This data type is used as a response element in the following actions:</p> <ul> <li> <p> <a>CreateDBInstance</a> </p> </li> <li> <p> <a>DeleteDBInstance</a> </p> </li> <li> <p> <a>ModifyDBInstance</a> </p> </li> <li> <p> <a>RebootDBInstance</a> </p> </li> </ul>',
  },
)

export const DBParameterGroupStatusListSchema = t.Array(
  t.Intersect([DBParameterGroupStatusSchema, t.Unknown()]),
)

export const AvailabilityZoneSchema = t.Object(
  { Name: t.Optional(t.Intersect([StringSchema, t.Unknown()])) },
  { description: 'Specifies an Availability Zone.' },
)

export const SubnetSchema = t.Object(
  {
    SubnetIdentifier: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    SubnetAvailabilityZone: t.Optional(t.Intersect([AvailabilityZoneSchema, t.Unknown()])),
    SubnetStatus: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  {
    description:
      '<p>Specifies a subnet.</p> <p> This data type is used as a response element in the <a>DescribeDBSubnetGroups</a> action.</p>',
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
  },
  {
    description:
      '<p>Contains the details of an Amazon Neptune DB subnet group.</p> <p>This data type is used as a response element in the <a>DescribeDBSubnetGroups</a> action.</p>',
  },
)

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
    PendingCloudwatchLogsExports: t.Optional(
      t.Intersect([PendingCloudwatchLogsExportsSchema, t.Unknown()]),
    ),
  },
  {
    description:
      ' This data type is used as a response element in the <a>ModifyDBInstance</a> action.',
  },
)

export const ReadReplicaDBInstanceIdentifierListSchema = t.Array(
  t.Intersect([StringSchema, t.Unknown()]),
)

export const ReadReplicaDBClusterIdentifierListSchema = t.Array(
  t.Intersect([StringSchema, t.Unknown()]),
)

export const OptionGroupMembershipSchema = t.Object(
  {
    OptionGroupName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Status: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'Not supported by Neptune.' },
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

export const DomainMembershipSchema = t.Object(
  {
    Domain: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Status: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    FQDN: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    IAMRoleName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'An Active Directory Domain membership record associated with a DB instance.' },
)

export const DomainMembershipListSchema = t.Array(
  t.Intersect([DomainMembershipSchema, t.Unknown()]),
)

export const DBInstanceSchema = t.Object(
  {
    DBInstanceIdentifier: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    DBInstanceClass: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Engine: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    DBInstanceStatus: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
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
    LicenseModel: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Iops: t.Optional(t.Intersect([IntegerOptionalSchema, t.Unknown()])),
    OptionGroupMemberships: t.Optional(t.Intersect([OptionGroupMembershipListSchema, t.Unknown()])),
    CharacterSetName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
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
    EnabledCloudwatchLogsExports: t.Optional(t.Intersect([LogTypeListSchema, t.Unknown()])),
    DeletionProtection: t.Optional(t.Intersect([BooleanOptionalSchema, t.Unknown()])),
  },
  {
    description:
      '<p>Contains the details of an Amazon Neptune DB instance.</p> <p>This data type is used as a response element in the <a>DescribeDBInstances</a> action.</p>',
  },
)

export const CreateDBInstanceResultSchema = t.Object({ DBInstance: t.Optional(DBInstanceSchema) })

export const DBInstanceAlreadyExistsFaultSchema = t.Unknown()

export const InsufficientDBInstanceCapacityFaultSchema = t.Unknown()

export const DBSecurityGroupNotFoundFaultSchema = t.Unknown()

export const InstanceQuotaExceededFaultSchema = t.Unknown()

export const ProvisionedIopsNotAvailableInAZFaultSchema = t.Unknown()

export const OptionGroupNotFoundFaultSchema = t.Unknown()

export const StorageTypeNotSupportedFaultSchema = t.Unknown()

export const AuthorizationNotFoundFaultSchema = t.Unknown()

export const DomainNotFoundFaultSchema = t.Unknown()

export const CreateDBParameterGroupResultSchema = t.Object({
  DBParameterGroup: t.Optional(DBParameterGroupSchema),
})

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
  },
  {
    description:
      ' A data structure with information about any primary and secondary clusters associated with an Neptune global database. ',
  },
)

export const GlobalClusterMemberListSchema = t.Array(
  t.Intersect([GlobalClusterMemberSchema, t.Unknown()]),
)

export const GlobalClusterSchema = t.Object(
  {
    GlobalClusterIdentifier: t.Optional(t.Intersect([GlobalClusterIdentifierSchema, t.Unknown()])),
    GlobalClusterResourceId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    GlobalClusterArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Status: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Engine: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    EngineVersion: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    StorageEncrypted: t.Optional(t.Intersect([BooleanOptionalSchema, t.Unknown()])),
    DeletionProtection: t.Optional(t.Intersect([BooleanOptionalSchema, t.Unknown()])),
    GlobalClusterMembers: t.Optional(t.Intersect([GlobalClusterMemberListSchema, t.Unknown()])),
  },
  {
    description:
      '<p>Contains the details of an Amazon Neptune global database.</p> <p>This data type is used as a response element for the <a>CreateGlobalCluster</a>, <a>DescribeGlobalClusters</a>, <a>ModifyGlobalCluster</a>, <a>DeleteGlobalCluster</a>, <a>FailoverGlobalCluster</a>, and <a>RemoveFromGlobalCluster</a> actions.</p>',
  },
)

export const CreateGlobalClusterResultSchema = t.Object({
  GlobalCluster: t.Optional(GlobalClusterSchema),
})

export const GlobalClusterAlreadyExistsFaultSchema = t.Unknown()

export const GlobalClusterQuotaExceededFaultSchema = t.Unknown()

export const DeleteDBClusterResultSchema = t.Object({ DBCluster: t.Optional(DBClusterSchema) })

export const DeleteDBClusterEndpointOutputSchema = t.Object(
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
      '<p>This data type represents the information you need to connect to an Amazon Neptune DB cluster. This data type is used as a response element in the following actions:</p> <ul> <li> <p> <code>CreateDBClusterEndpoint</code> </p> </li> <li> <p> <code>DescribeDBClusterEndpoints</code> </p> </li> <li> <p> <code>ModifyDBClusterEndpoint</code> </p> </li> <li> <p> <code>DeleteDBClusterEndpoint</code> </p> </li> </ul> <p>For the data structure that represents Amazon RDS DB instance endpoints, see <code>Endpoint</code>.</p>',
  },
)

export const InvalidDBClusterEndpointStateFaultSchema = t.Unknown()

export const DBClusterEndpointNotFoundFaultSchema = t.Unknown()

export const InvalidDBParameterGroupStateFaultSchema = t.Unknown()

export const DeleteDBClusterSnapshotResultSchema = t.Object({
  DBClusterSnapshot: t.Optional(DBClusterSnapshotSchema),
})

export const DeleteDBInstanceResultSchema = t.Object({ DBInstance: t.Optional(DBInstanceSchema) })

export const DBSnapshotAlreadyExistsFaultSchema = t.Unknown()

export const InvalidDBSubnetStateFaultSchema = t.Unknown()

export const DeleteEventSubscriptionResultSchema = t.Object({
  EventSubscription: t.Optional(EventSubscriptionSchema),
})

export const InvalidEventSubscriptionStateFaultSchema = t.Unknown()

export const DeleteGlobalClusterResultSchema = t.Object({
  GlobalCluster: t.Optional(GlobalClusterSchema),
})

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
      '<p>This data type represents the information you need to connect to an Amazon Neptune DB cluster. This data type is used as a response element in the following actions:</p> <ul> <li> <p> <code>CreateDBClusterEndpoint</code> </p> </li> <li> <p> <code>DescribeDBClusterEndpoints</code> </p> </li> <li> <p> <code>ModifyDBClusterEndpoint</code> </p> </li> <li> <p> <code>DeleteDBClusterEndpoint</code> </p> </li> </ul> <p>For the data structure that represents Amazon Neptune DB instance endpoints, see <code>Endpoint</code>.</p>',
  },
)

export const DBClusterEndpointListSchema = t.Array(
  t.Intersect([DBClusterEndpointSchema, t.Unknown()]),
)

export const DBClusterEndpointMessageSchema = t.Object({
  Marker: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  DBClusterEndpoints: t.Optional(t.Intersect([DBClusterEndpointListSchema, t.Unknown()])),
})

export const FilterValueListSchema = t.Array(t.Intersect([StringSchema, t.Unknown()]))

export const FilterSchema = t.Object(
  {
    Name: t.Intersect([StringSchema, t.Unknown()]),
    Values: t.Intersect([FilterValueListSchema, t.Unknown()]),
  },
  { description: 'This type is not currently supported.' },
)

export const DBClusterParameterGroupListSchema = t.Array(
  t.Intersect([DBClusterParameterGroupSchema, t.Unknown()]),
)

export const DBClusterParameterGroupsMessageSchema = t.Object({
  Marker: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  DBClusterParameterGroups: t.Optional(
    t.Intersect([DBClusterParameterGroupListSchema, t.Unknown()]),
  ),
})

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
  },
  { description: 'Specifies a parameter.' },
)

export const ParametersListSchema = t.Array(t.Intersect([ParameterSchema, t.Unknown()]))

export const DBClusterParameterGroupDetailsSchema = t.Object({
  Parameters: t.Optional(t.Intersect([ParametersListSchema, t.Unknown()])),
  Marker: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const AttributeValueListSchema = t.Array(t.Intersect([StringSchema, t.Unknown()]))

export const DBClusterSnapshotAttributeSchema = t.Object(
  {
    AttributeName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    AttributeValues: t.Optional(t.Intersect([AttributeValueListSchema, t.Unknown()])),
  },
  {
    description:
      '<p>Contains the name and values of a manual DB cluster snapshot attribute.</p> <p>Manual DB cluster snapshot attributes are used to authorize other Amazon accounts to restore a manual DB cluster snapshot. For more information, see the <a>ModifyDBClusterSnapshotAttribute</a> API action.</p>',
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
      '<p>Contains the results of a successful call to the <a>DescribeDBClusterSnapshotAttributes</a> API action.</p> <p>Manual DB cluster snapshot attributes are used to authorize other Amazon accounts to copy or restore a manual DB cluster snapshot. For more information, see the <a>ModifyDBClusterSnapshotAttribute</a> API action.</p>',
  },
)

export const DescribeDBClusterSnapshotAttributesResultSchema = t.Object({
  DBClusterSnapshotAttributesResult: t.Optional(DBClusterSnapshotAttributesResultSchema),
})

export const DBClusterSnapshotListSchema = t.Array(
  t.Intersect([DBClusterSnapshotSchema, t.Unknown()]),
)

export const DBClusterSnapshotMessageSchema = t.Object({
  Marker: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  DBClusterSnapshots: t.Optional(t.Intersect([DBClusterSnapshotListSchema, t.Unknown()])),
})

export const DBClusterListSchema = t.Array(t.Intersect([DBClusterSchema, t.Unknown()]))

export const DBClusterMessageSchema = t.Object({
  Marker: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  DBClusters: t.Optional(t.Intersect([DBClusterListSchema, t.Unknown()])),
})

export const CharacterSetSchema = t.Object(
  {
    CharacterSetName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    CharacterSetDescription: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'Specifies a character set.' },
)

export const SupportedCharacterSetsListSchema = t.Array(
  t.Intersect([CharacterSetSchema, t.Unknown()]),
)

export const UpgradeTargetSchema = t.Object(
  {
    Engine: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    EngineVersion: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Description: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    AutoUpgrade: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    IsMajorVersionUpgrade: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    SupportsGlobalDatabases: t.Optional(t.Intersect([BooleanOptionalSchema, t.Unknown()])),
  },
  { description: 'The version of the database engine that a DB instance can be upgraded to.' },
)

export const ValidUpgradeTargetListSchema = t.Array(t.Intersect([UpgradeTargetSchema, t.Unknown()]))

export const TimezoneSchema = t.Object(
  { TimezoneName: t.Optional(t.Intersect([StringSchema, t.Unknown()])) },
  { description: 'A time zone associated with a <a>DBInstance</a>.' },
)

export const SupportedTimezonesListSchema = t.Array(t.Intersect([TimezoneSchema, t.Unknown()]))

export const DBEngineVersionSchema = t.Object(
  {
    Engine: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    EngineVersion: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    DBParameterGroupFamily: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    DBEngineDescription: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    DBEngineVersionDescription: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    DefaultCharacterSet: t.Optional(t.Intersect([CharacterSetSchema, t.Unknown()])),
    SupportedCharacterSets: t.Optional(
      t.Intersect([SupportedCharacterSetsListSchema, t.Unknown()]),
    ),
    ValidUpgradeTarget: t.Optional(t.Intersect([ValidUpgradeTargetListSchema, t.Unknown()])),
    SupportedTimezones: t.Optional(t.Intersect([SupportedTimezonesListSchema, t.Unknown()])),
    ExportableLogTypes: t.Optional(t.Intersect([LogTypeListSchema, t.Unknown()])),
    SupportsLogExportsToCloudwatchLogs: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    SupportsReadReplica: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    SupportsGlobalDatabases: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  {
    description:
      ' This data type is used as a response element in the action <a>DescribeDBEngineVersions</a>.',
  },
)

export const DBEngineVersionListSchema = t.Array(t.Intersect([DBEngineVersionSchema, t.Unknown()]))

export const DBEngineVersionMessageSchema = t.Object({
  Marker: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  DBEngineVersions: t.Optional(t.Intersect([DBEngineVersionListSchema, t.Unknown()])),
})

export const DBInstanceListSchema = t.Array(t.Intersect([DBInstanceSchema, t.Unknown()]))

export const DBInstanceMessageSchema = t.Object({
  Marker: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  DBInstances: t.Optional(t.Intersect([DBInstanceListSchema, t.Unknown()])),
})

export const DBParameterGroupListSchema = t.Array(
  t.Intersect([DBParameterGroupSchema, t.Unknown()]),
)

export const DBParameterGroupsMessageSchema = t.Object({
  Marker: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  DBParameterGroups: t.Optional(t.Intersect([DBParameterGroupListSchema, t.Unknown()])),
})

export const DBParameterGroupDetailsSchema = t.Object({
  Parameters: t.Optional(t.Intersect([ParametersListSchema, t.Unknown()])),
  Marker: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const DBSubnetGroupsSchema = t.Array(t.Intersect([DBSubnetGroupSchema, t.Unknown()]))

export const DBSubnetGroupMessageSchema = t.Object({
  Marker: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  DBSubnetGroups: t.Optional(t.Intersect([DBSubnetGroupsSchema, t.Unknown()])),
})

export const EngineDefaultsSchema = t.Object(
  {
    DBParameterGroupFamily: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Marker: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Parameters: t.Optional(t.Intersect([ParametersListSchema, t.Unknown()])),
  },
  {
    description:
      ' Contains the result of a successful invocation of the <a>DescribeEngineDefaultParameters</a> action.',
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
      'Contains the results of a successful invocation of the <a>DescribeEventCategories</a> action.',
  },
)

export const EventCategoriesMapListSchema = t.Array(
  t.Intersect([EventCategoriesMapSchema, t.Unknown()]),
)

export const EventCategoriesMessageSchema = t.Object({
  EventCategoriesMapList: t.Optional(t.Intersect([EventCategoriesMapListSchema, t.Unknown()])),
})

export const EventSubscriptionsListSchema = t.Array(
  t.Intersect([EventSubscriptionSchema, t.Unknown()]),
)

export const EventSubscriptionsMessageSchema = t.Object({
  Marker: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  EventSubscriptionsList: t.Optional(t.Intersect([EventSubscriptionsListSchema, t.Unknown()])),
})

export const SourceTypeSchema = t.UnionEnum(
  [
    'db-instance',
    'db-parameter-group',
    'db-security-group',
    'db-snapshot',
    'db-cluster',
    'db-cluster-snapshot',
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
      ' This data type is used as a response element in the <a>DescribeEvents</a> action.',
  },
)

export const EventListSchema = t.Array(t.Intersect([EventSchema, t.Unknown()]))

export const EventsMessageSchema = t.Object({
  Marker: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  Events: t.Optional(t.Intersect([EventListSchema, t.Unknown()])),
})

export const GlobalClusterListSchema = t.Array(t.Intersect([GlobalClusterSchema, t.Unknown()]))

export const GlobalClustersMessageSchema = t.Object({
  Marker: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  GlobalClusters: t.Optional(t.Intersect([GlobalClusterListSchema, t.Unknown()])),
})

export const AvailabilityZoneListSchema = t.Array(
  t.Intersect([AvailabilityZoneSchema, t.Unknown()]),
)

export const OrderableDBInstanceOptionSchema = t.Object(
  {
    Engine: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    EngineVersion: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    DBInstanceClass: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    LicenseModel: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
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
    SupportsGlobalDatabases: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  {
    description:
      '<p>Contains a list of available options for a DB instance.</p> <p> This data type is used as a response element in the <a>DescribeOrderableDBInstanceOptions</a> action.</p>',
  },
)

export const OrderableDBInstanceOptionsListSchema = t.Array(
  t.Intersect([OrderableDBInstanceOptionSchema, t.Unknown()]),
)

export const OrderableDBInstanceOptionsMessageSchema = t.Object({
  OrderableDBInstanceOptions: t.Optional(
    t.Intersect([OrderableDBInstanceOptionsListSchema, t.Unknown()]),
  ),
  Marker: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const PendingMaintenanceActionsSchema = t.Array(
  t.Intersect([ResourcePendingMaintenanceActionsSchema, t.Unknown()]),
)

export const PendingMaintenanceActionsMessageSchema = t.Object({
  PendingMaintenanceActions: t.Optional(
    t.Intersect([PendingMaintenanceActionsSchema, t.Unknown()]),
  ),
  Marker: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const RangeSchema = t.Object(
  {
    From: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    To: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    Step: t.Optional(t.Intersect([IntegerOptionalSchema, t.Unknown()])),
  },
  { description: 'A range of integer values.' },
)

export const RangeListSchema = t.Array(t.Intersect([RangeSchema, t.Unknown()]))

export const DoubleSchema = t.Number({ format: 'double' })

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
  },
  {
    description:
      '<p>Information about valid modifications that you can make to your DB instance.</p> <p>Contains the result of a successful call to the <a>DescribeValidDBInstanceModifications</a> action.</p>',
  },
)

export const ValidStorageOptionsListSchema = t.Array(
  t.Intersect([ValidStorageOptionsSchema, t.Unknown()]),
)

export const ValidDBInstanceModificationsMessageSchema = t.Object(
  { Storage: t.Optional(t.Intersect([ValidStorageOptionsListSchema, t.Unknown()])) },
  {
    description:
      'Information about valid modifications that you can make to your DB instance. Contains the result of a successful call to the <a>DescribeValidDBInstanceModifications</a> action. You can use this information when you call <a>ModifyDBInstance</a>. ',
  },
)

export const DescribeValidDBInstanceModificationsResultSchema = t.Object({
  ValidDBInstanceModificationsMessage: t.Optional(ValidDBInstanceModificationsMessageSchema),
})

export const FailoverDBClusterResultSchema = t.Object({ DBCluster: t.Optional(DBClusterSchema) })

export const FailoverGlobalClusterResultSchema = t.Object({
  GlobalCluster: t.Optional(GlobalClusterSchema),
})

export const TagListSchema = t.Array(t.Intersect([TagSchema, t.Unknown()]))

export const TagListMessageSchema = t.Object({
  TagList: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
})

export const ModifyDBClusterResultSchema = t.Object({ DBCluster: t.Optional(DBClusterSchema) })

export const InvalidDBSecurityGroupStateFaultSchema = t.Unknown()

export const ModifyDBClusterEndpointOutputSchema = t.Object(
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
      '<p>This data type represents the information you need to connect to an Amazon Neptune DB cluster. This data type is used as a response element in the following actions:</p> <ul> <li> <p> <code>CreateDBClusterEndpoint</code> </p> </li> <li> <p> <code>DescribeDBClusterEndpoints</code> </p> </li> <li> <p> <code>ModifyDBClusterEndpoint</code> </p> </li> <li> <p> <code>DeleteDBClusterEndpoint</code> </p> </li> </ul> <p>For the data structure that represents Amazon RDS DB instance endpoints, see <code>Endpoint</code>.</p>',
  },
)

export const DBClusterParameterGroupNameMessageSchema = t.Object({
  DBClusterParameterGroupName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const ModifyDBClusterSnapshotAttributeResultSchema = t.Object({
  DBClusterSnapshotAttributesResult: t.Optional(DBClusterSnapshotAttributesResultSchema),
})

export const SharedSnapshotQuotaExceededFaultSchema = t.Unknown()

export const ModifyDBInstanceResultSchema = t.Object({ DBInstance: t.Optional(DBInstanceSchema) })

export const DBUpgradeDependencyFailureFaultSchema = t.Unknown()

export const CertificateNotFoundFaultSchema = t.Unknown()

export const DBParameterGroupNameMessageSchema = t.Object({
  DBParameterGroupName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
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

export const PromoteReadReplicaDBClusterResultSchema = t.Object({
  DBCluster: t.Optional(DBClusterSchema),
})

export const RebootDBInstanceResultSchema = t.Object({ DBInstance: t.Optional(DBInstanceSchema) })

export const RemoveFromGlobalClusterResultSchema = t.Object({
  GlobalCluster: t.Optional(GlobalClusterSchema),
})

export const DBClusterRoleNotFoundFaultSchema = t.Unknown()

export const RemoveSourceIdentifierFromSubscriptionResultSchema = t.Object({
  EventSubscription: t.Optional(EventSubscriptionSchema),
})

export const RestoreDBClusterFromSnapshotResultSchema = t.Object({
  DBCluster: t.Optional(DBClusterSchema),
})

export const InsufficientDBClusterCapacityFaultSchema = t.Unknown()

export const InvalidDBSnapshotStateFaultSchema = t.Unknown()

export const InvalidRestoreFaultSchema = t.Unknown()

export const RestoreDBClusterToPointInTimeResultSchema = t.Object({
  DBCluster: t.Optional(DBClusterSchema),
})

export const StartDBClusterResultSchema = t.Object({ DBCluster: t.Optional(DBClusterSchema) })

export const StopDBClusterResultSchema = t.Object({ DBCluster: t.Optional(DBClusterSchema) })

export const AddRoleToDBClusterMessageSchema = t.Object(
  {
    DBClusterIdentifier: t.Intersect([StringSchema, t.Unknown()]),
    RoleArn: t.Intersect([StringSchema, t.Unknown()]),
    FeatureName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { title: 'AddRoleToDBClusterMessage' },
)

export const AddSourceIdentifierToSubscriptionMessageSchema = t.Object(
  {
    SubscriptionName: t.Intersect([StringSchema, t.Unknown()]),
    SourceIdentifier: t.Intersect([StringSchema, t.Unknown()]),
  },
  { title: 'AddSourceIdentifierToSubscriptionMessage' },
)

export const AddTagsToResourceMessageSchema = t.Object(
  {
    ResourceName: t.Intersect([StringSchema, t.Unknown()]),
    Tags: t.Intersect([TagListSchema, t.Unknown()]),
  },
  { title: 'AddTagsToResourceMessage' },
)

export const ApplyPendingMaintenanceActionMessageSchema = t.Object(
  {
    ResourceIdentifier: t.Intersect([StringSchema, t.Unknown()]),
    ApplyAction: t.Intersect([StringSchema, t.Unknown()]),
    OptInType: t.Intersect([StringSchema, t.Unknown()]),
  },
  { title: 'ApplyPendingMaintenanceActionMessage' },
)

export const CloudwatchLogsExportConfigurationSchema = t.Object(
  {
    EnableLogTypes: t.Optional(t.Intersect([LogTypeListSchema, t.Unknown()])),
    DisableLogTypes: t.Optional(t.Intersect([LogTypeListSchema, t.Unknown()])),
  },
  {
    description:
      '<p>The configuration setting for the log types to be enabled for export to CloudWatch Logs for a specific DB instance or DB cluster.</p> <p>The <code>EnableLogTypes</code> and <code>DisableLogTypes</code> arrays determine which logs will be exported (or not exported) to CloudWatch Logs.</p>',
  },
)

export const CopyDBClusterParameterGroupMessageSchema = t.Object(
  {
    SourceDBClusterParameterGroupIdentifier: t.Intersect([StringSchema, t.Unknown()]),
    TargetDBClusterParameterGroupIdentifier: t.Intersect([StringSchema, t.Unknown()]),
    TargetDBClusterParameterGroupDescription: t.Intersect([StringSchema, t.Unknown()]),
    Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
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
    Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
  },
  { title: 'CopyDBClusterSnapshotMessage' },
)

export const CopyDBParameterGroupMessageSchema = t.Object(
  {
    SourceDBParameterGroupIdentifier: t.Intersect([StringSchema, t.Unknown()]),
    TargetDBParameterGroupIdentifier: t.Intersect([StringSchema, t.Unknown()]),
    TargetDBParameterGroupDescription: t.Intersect([StringSchema, t.Unknown()]),
    Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
  },
  { title: 'CopyDBParameterGroupMessage' },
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

export const VpcSecurityGroupIdListSchema = t.Array(t.Intersect([StringSchema, t.Unknown()]))

export const ServerlessV2ScalingConfigurationSchema = t.Object(
  {
    MinCapacity: t.Optional(t.Intersect([DoubleOptionalSchema, t.Unknown()])),
    MaxCapacity: t.Optional(t.Intersect([DoubleOptionalSchema, t.Unknown()])),
  },
  {
    description:
      '<p>Contains the scaling configuration of a Neptune Serverless DB cluster.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/neptune/latest/userguide/neptune-serverless-using.html">Using Amazon Neptune Serverless</a> in the <i>Amazon Neptune User Guide</i>.</p>',
  },
)

export const CreateDBClusterMessageSchema = t.Object(
  {
    AvailabilityZones: t.Optional(t.Intersect([AvailabilityZonesSchema, t.Unknown()])),
    BackupRetentionPeriod: t.Optional(t.Intersect([IntegerOptionalSchema, t.Unknown()])),
    CharacterSetName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    CopyTagsToSnapshot: t.Optional(t.Intersect([BooleanOptionalSchema, t.Unknown()])),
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
    EnableCloudwatchLogsExports: t.Optional(t.Intersect([LogTypeListSchema, t.Unknown()])),
    DeletionProtection: t.Optional(t.Intersect([BooleanOptionalSchema, t.Unknown()])),
    ServerlessV2ScalingConfiguration: t.Optional(ServerlessV2ScalingConfigurationSchema),
    GlobalClusterIdentifier: t.Optional(t.Intersect([GlobalClusterIdentifierSchema, t.Unknown()])),
  },
  { title: 'CreateDBClusterMessage' },
)

export const CreateDBClusterParameterGroupMessageSchema = t.Object(
  {
    DBClusterParameterGroupName: t.Intersect([StringSchema, t.Unknown()]),
    DBParameterGroupFamily: t.Intersect([StringSchema, t.Unknown()]),
    Description: t.Intersect([StringSchema, t.Unknown()]),
    Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
  },
  { title: 'CreateDBClusterParameterGroupMessage' },
)

export const CreateDBClusterSnapshotMessageSchema = t.Object(
  {
    DBClusterSnapshotIdentifier: t.Intersect([StringSchema, t.Unknown()]),
    DBClusterIdentifier: t.Intersect([StringSchema, t.Unknown()]),
    Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
  },
  { title: 'CreateDBClusterSnapshotMessage' },
)

export const DBSecurityGroupNameListSchema = t.Array(t.Intersect([StringSchema, t.Unknown()]))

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
    PubliclyAccessible: t.Optional(t.Intersect([BooleanOptionalSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
    DBClusterIdentifier: t.Intersect([StringSchema, t.Unknown()]),
    StorageType: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    TdeCredentialArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    TdeCredentialPassword: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    StorageEncrypted: t.Optional(t.Intersect([BooleanOptionalSchema, t.Unknown()])),
    KmsKeyId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Domain: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    CopyTagsToSnapshot: t.Optional(t.Intersect([BooleanOptionalSchema, t.Unknown()])),
    MonitoringInterval: t.Optional(t.Intersect([IntegerOptionalSchema, t.Unknown()])),
    MonitoringRoleArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    DomainIAMRoleName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    PromotionTier: t.Optional(t.Intersect([IntegerOptionalSchema, t.Unknown()])),
    Timezone: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    EnableIAMDatabaseAuthentication: t.Optional(t.Intersect([BooleanOptionalSchema, t.Unknown()])),
    EnablePerformanceInsights: t.Optional(t.Intersect([BooleanOptionalSchema, t.Unknown()])),
    PerformanceInsightsKMSKeyId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    EnableCloudwatchLogsExports: t.Optional(t.Intersect([LogTypeListSchema, t.Unknown()])),
    DeletionProtection: t.Optional(t.Intersect([BooleanOptionalSchema, t.Unknown()])),
  },
  { title: 'CreateDBInstanceMessage' },
)

export const CreateDBParameterGroupMessageSchema = t.Object(
  {
    DBParameterGroupName: t.Intersect([StringSchema, t.Unknown()]),
    DBParameterGroupFamily: t.Intersect([StringSchema, t.Unknown()]),
    Description: t.Intersect([StringSchema, t.Unknown()]),
    Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
  },
  { title: 'CreateDBParameterGroupMessage' },
)

export const SubnetIdentifierListSchema = t.Array(t.Intersect([StringSchema, t.Unknown()]))

export const CreateDBSubnetGroupMessageSchema = t.Object(
  {
    DBSubnetGroupName: t.Intersect([StringSchema, t.Unknown()]),
    DBSubnetGroupDescription: t.Intersect([StringSchema, t.Unknown()]),
    SubnetIds: t.Intersect([SubnetIdentifierListSchema, t.Unknown()]),
    Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
  },
  { title: 'CreateDBSubnetGroupMessage' },
)

export const CreateEventSubscriptionMessageSchema = t.Object(
  {
    SubscriptionName: t.Intersect([StringSchema, t.Unknown()]),
    SnsTopicArn: t.Intersect([StringSchema, t.Unknown()]),
    SourceType: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    EventCategories: t.Optional(t.Intersect([EventCategoriesListSchema, t.Unknown()])),
    SourceIds: t.Optional(t.Intersect([SourceIdsListSchema, t.Unknown()])),
    Enabled: t.Optional(t.Intersect([BooleanOptionalSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
  },
  { title: 'CreateEventSubscriptionMessage' },
)

export const CreateGlobalClusterMessageSchema = t.Object(
  {
    GlobalClusterIdentifier: t.Intersect([GlobalClusterIdentifierSchema, t.Unknown()]),
    SourceDBClusterIdentifier: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Engine: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    EngineVersion: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    DeletionProtection: t.Optional(t.Intersect([BooleanOptionalSchema, t.Unknown()])),
    StorageEncrypted: t.Optional(t.Intersect([BooleanOptionalSchema, t.Unknown()])),
  },
  { title: 'CreateGlobalClusterMessage' },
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
  },
  { title: 'DeleteDBClusterMessage' },
)

export const DeleteDBClusterParameterGroupMessageSchema = t.Object(
  { DBClusterParameterGroupName: t.Intersect([StringSchema, t.Unknown()]) },
  { title: 'DeleteDBClusterParameterGroupMessage' },
)

export const DeleteDBClusterSnapshotMessageSchema = t.Object(
  { DBClusterSnapshotIdentifier: t.Intersect([StringSchema, t.Unknown()]) },
  { title: 'DeleteDBClusterSnapshotMessage' },
)

export const DeleteDBInstanceMessageSchema = t.Object(
  {
    DBInstanceIdentifier: t.Intersect([StringSchema, t.Unknown()]),
    SkipFinalSnapshot: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    FinalDBSnapshotIdentifier: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { title: 'DeleteDBInstanceMessage' },
)

export const DeleteDBParameterGroupMessageSchema = t.Object(
  { DBParameterGroupName: t.Intersect([StringSchema, t.Unknown()]) },
  { title: 'DeleteDBParameterGroupMessage' },
)

export const DeleteDBSubnetGroupMessageSchema = t.Object(
  { DBSubnetGroupName: t.Intersect([StringSchema, t.Unknown()]) },
  { title: 'DeleteDBSubnetGroupMessage' },
)

export const DeleteEventSubscriptionMessageSchema = t.Object(
  { SubscriptionName: t.Intersect([StringSchema, t.Unknown()]) },
  { title: 'DeleteEventSubscriptionMessage' },
)

export const DeleteGlobalClusterMessageSchema = t.Object(
  { GlobalClusterIdentifier: t.Intersect([GlobalClusterIdentifierSchema, t.Unknown()]) },
  { title: 'DeleteGlobalClusterMessage' },
)

export const FilterListSchema = t.Array(t.Intersect([FilterSchema, t.Unknown()]))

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
  { title: 'DescribeDBClusterParameterGroupsMessage' },
)

export const DescribeDBClusterParametersMessageSchema = t.Object(
  {
    DBClusterParameterGroupName: t.Intersect([StringSchema, t.Unknown()]),
    Source: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Filters: t.Optional(t.Intersect([FilterListSchema, t.Unknown()])),
    MaxRecords: t.Optional(t.Intersect([IntegerOptionalSchema, t.Unknown()])),
    Marker: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { title: 'DescribeDBClusterParametersMessage' },
)

export const DescribeDBClusterSnapshotAttributesMessageSchema = t.Object(
  { DBClusterSnapshotIdentifier: t.Intersect([StringSchema, t.Unknown()]) },
  { title: 'DescribeDBClusterSnapshotAttributesMessage' },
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
  },
  { title: 'DescribeDBClusterSnapshotsMessage' },
)

export const DescribeDBClustersMessageSchema = t.Object(
  {
    DBClusterIdentifier: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Filters: t.Optional(t.Intersect([FilterListSchema, t.Unknown()])),
    MaxRecords: t.Optional(t.Intersect([IntegerOptionalSchema, t.Unknown()])),
    Marker: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { title: 'DescribeDBClustersMessage' },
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
  },
  { title: 'DescribeDBEngineVersionsMessage' },
)

export const DescribeDBInstancesMessageSchema = t.Object(
  {
    DBInstanceIdentifier: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Filters: t.Optional(t.Intersect([FilterListSchema, t.Unknown()])),
    MaxRecords: t.Optional(t.Intersect([IntegerOptionalSchema, t.Unknown()])),
    Marker: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { title: 'DescribeDBInstancesMessage' },
)

export const DescribeDBParameterGroupsMessageSchema = t.Object(
  {
    DBParameterGroupName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Filters: t.Optional(t.Intersect([FilterListSchema, t.Unknown()])),
    MaxRecords: t.Optional(t.Intersect([IntegerOptionalSchema, t.Unknown()])),
    Marker: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { title: 'DescribeDBParameterGroupsMessage' },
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

export const DescribeDBSubnetGroupsMessageSchema = t.Object(
  {
    DBSubnetGroupName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Filters: t.Optional(t.Intersect([FilterListSchema, t.Unknown()])),
    MaxRecords: t.Optional(t.Intersect([IntegerOptionalSchema, t.Unknown()])),
    Marker: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { title: 'DescribeDBSubnetGroupsMessage' },
)

export const DescribeEngineDefaultClusterParametersMessageSchema = t.Object(
  {
    DBParameterGroupFamily: t.Intersect([StringSchema, t.Unknown()]),
    Filters: t.Optional(t.Intersect([FilterListSchema, t.Unknown()])),
    MaxRecords: t.Optional(t.Intersect([IntegerOptionalSchema, t.Unknown()])),
    Marker: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { title: 'DescribeEngineDefaultClusterParametersMessage' },
)

export const DescribeEngineDefaultParametersMessageSchema = t.Object(
  {
    DBParameterGroupFamily: t.Intersect([StringSchema, t.Unknown()]),
    Filters: t.Optional(t.Intersect([FilterListSchema, t.Unknown()])),
    MaxRecords: t.Optional(t.Intersect([IntegerOptionalSchema, t.Unknown()])),
    Marker: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { title: 'DescribeEngineDefaultParametersMessage' },
)

export const DescribeEventCategoriesMessageSchema = t.Object(
  {
    SourceType: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Filters: t.Optional(t.Intersect([FilterListSchema, t.Unknown()])),
  },
  { title: 'DescribeEventCategoriesMessage' },
)

export const DescribeEventSubscriptionsMessageSchema = t.Object(
  {
    SubscriptionName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Filters: t.Optional(t.Intersect([FilterListSchema, t.Unknown()])),
    MaxRecords: t.Optional(t.Intersect([IntegerOptionalSchema, t.Unknown()])),
    Marker: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { title: 'DescribeEventSubscriptionsMessage' },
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
  { title: 'DescribeEventsMessage' },
)

export const DescribeGlobalClustersMessageSchema = t.Object(
  {
    GlobalClusterIdentifier: t.Optional(t.Intersect([GlobalClusterIdentifierSchema, t.Unknown()])),
    MaxRecords: t.Optional(t.Intersect([IntegerOptionalSchema, t.Unknown()])),
    Marker: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { title: 'DescribeGlobalClustersMessage' },
)

export const DescribeOrderableDBInstanceOptionsMessageSchema = t.Object(
  {
    Engine: t.Intersect([StringSchema, t.Unknown()]),
    EngineVersion: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    DBInstanceClass: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    LicenseModel: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Vpc: t.Optional(t.Intersect([BooleanOptionalSchema, t.Unknown()])),
    Filters: t.Optional(t.Intersect([FilterListSchema, t.Unknown()])),
    MaxRecords: t.Optional(t.Intersect([IntegerOptionalSchema, t.Unknown()])),
    Marker: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { title: 'DescribeOrderableDBInstanceOptionsMessage' },
)

export const DescribePendingMaintenanceActionsMessageSchema = t.Object(
  {
    ResourceIdentifier: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Filters: t.Optional(t.Intersect([FilterListSchema, t.Unknown()])),
    Marker: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    MaxRecords: t.Optional(t.Intersect([IntegerOptionalSchema, t.Unknown()])),
  },
  { title: 'DescribePendingMaintenanceActionsMessage' },
)

export const DescribeValidDBInstanceModificationsMessageSchema = t.Object(
  { DBInstanceIdentifier: t.Intersect([StringSchema, t.Unknown()]) },
  { title: 'DescribeValidDBInstanceModificationsMessage' },
)

export const FailoverDBClusterMessageSchema = t.Object(
  {
    DBClusterIdentifier: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    TargetDBInstanceIdentifier: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { title: 'FailoverDBClusterMessage' },
)

export const FailoverGlobalClusterMessageSchema = t.Object(
  {
    GlobalClusterIdentifier: t.Intersect([GlobalClusterIdentifierSchema, t.Unknown()]),
    TargetDbClusterIdentifier: t.Intersect([StringSchema, t.Unknown()]),
  },
  { title: 'FailoverGlobalClusterMessage' },
)

export const KeyListSchema = t.Array(StringSchema)

export const ListTagsForResourceMessageSchema = t.Object(
  {
    ResourceName: t.Intersect([StringSchema, t.Unknown()]),
    Filters: t.Optional(t.Intersect([FilterListSchema, t.Unknown()])),
  },
  { title: 'ListTagsForResourceMessage' },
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
    CloudwatchLogsExportConfiguration: t.Optional(
      t.Intersect([CloudwatchLogsExportConfigurationSchema, t.Unknown()]),
    ),
    EngineVersion: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    AllowMajorVersionUpgrade: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    DBInstanceParameterGroupName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    DeletionProtection: t.Optional(t.Intersect([BooleanOptionalSchema, t.Unknown()])),
    CopyTagsToSnapshot: t.Optional(t.Intersect([BooleanOptionalSchema, t.Unknown()])),
    ServerlessV2ScalingConfiguration: t.Optional(ServerlessV2ScalingConfigurationSchema),
  },
  { title: 'ModifyDBClusterMessage' },
)

export const ModifyDBClusterParameterGroupMessageSchema = t.Object(
  {
    DBClusterParameterGroupName: t.Intersect([StringSchema, t.Unknown()]),
    Parameters: t.Intersect([ParametersListSchema, t.Unknown()]),
  },
  { title: 'ModifyDBClusterParameterGroupMessage' },
)

export const ModifyDBClusterSnapshotAttributeMessageSchema = t.Object(
  {
    DBClusterSnapshotIdentifier: t.Intersect([StringSchema, t.Unknown()]),
    AttributeName: t.Intersect([StringSchema, t.Unknown()]),
    ValuesToAdd: t.Optional(t.Intersect([AttributeValueListSchema, t.Unknown()])),
    ValuesToRemove: t.Optional(t.Intersect([AttributeValueListSchema, t.Unknown()])),
  },
  { title: 'ModifyDBClusterSnapshotAttributeMessage' },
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
    CopyTagsToSnapshot: t.Optional(t.Intersect([BooleanOptionalSchema, t.Unknown()])),
    MonitoringInterval: t.Optional(t.Intersect([IntegerOptionalSchema, t.Unknown()])),
    DBPortNumber: t.Optional(t.Intersect([IntegerOptionalSchema, t.Unknown()])),
    PubliclyAccessible: t.Optional(t.Intersect([BooleanOptionalSchema, t.Unknown()])),
    MonitoringRoleArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    DomainIAMRoleName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    PromotionTier: t.Optional(t.Intersect([IntegerOptionalSchema, t.Unknown()])),
    EnableIAMDatabaseAuthentication: t.Optional(t.Intersect([BooleanOptionalSchema, t.Unknown()])),
    EnablePerformanceInsights: t.Optional(t.Intersect([BooleanOptionalSchema, t.Unknown()])),
    PerformanceInsightsKMSKeyId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    CloudwatchLogsExportConfiguration: t.Optional(
      t.Intersect([CloudwatchLogsExportConfigurationSchema, t.Unknown()]),
    ),
    DeletionProtection: t.Optional(t.Intersect([BooleanOptionalSchema, t.Unknown()])),
  },
  { title: 'ModifyDBInstanceMessage' },
)

export const ModifyDBParameterGroupMessageSchema = t.Object(
  {
    DBParameterGroupName: t.Intersect([StringSchema, t.Unknown()]),
    Parameters: t.Intersect([ParametersListSchema, t.Unknown()]),
  },
  { title: 'ModifyDBParameterGroupMessage' },
)

export const ModifyDBSubnetGroupMessageSchema = t.Object(
  {
    DBSubnetGroupName: t.Intersect([StringSchema, t.Unknown()]),
    DBSubnetGroupDescription: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    SubnetIds: t.Intersect([SubnetIdentifierListSchema, t.Unknown()]),
  },
  { title: 'ModifyDBSubnetGroupMessage' },
)

export const ModifyEventSubscriptionMessageSchema = t.Object(
  {
    SubscriptionName: t.Intersect([StringSchema, t.Unknown()]),
    SnsTopicArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    SourceType: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    EventCategories: t.Optional(t.Intersect([EventCategoriesListSchema, t.Unknown()])),
    Enabled: t.Optional(t.Intersect([BooleanOptionalSchema, t.Unknown()])),
  },
  { title: 'ModifyEventSubscriptionMessage' },
)

export const ModifyGlobalClusterMessageSchema = t.Object(
  {
    GlobalClusterIdentifier: t.Intersect([GlobalClusterIdentifierSchema, t.Unknown()]),
    NewGlobalClusterIdentifier: t.Optional(
      t.Intersect([GlobalClusterIdentifierSchema, t.Unknown()]),
    ),
    DeletionProtection: t.Optional(t.Intersect([BooleanOptionalSchema, t.Unknown()])),
    EngineVersion: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    AllowMajorVersionUpgrade: t.Optional(t.Intersect([BooleanOptionalSchema, t.Unknown()])),
  },
  { title: 'ModifyGlobalClusterMessage' },
)

export const PromoteReadReplicaDBClusterMessageSchema = t.Object(
  { DBClusterIdentifier: t.Intersect([StringSchema, t.Unknown()]) },
  { title: 'PromoteReadReplicaDBClusterMessage' },
)

export const RebootDBInstanceMessageSchema = t.Object(
  {
    DBInstanceIdentifier: t.Intersect([StringSchema, t.Unknown()]),
    ForceFailover: t.Optional(t.Intersect([BooleanOptionalSchema, t.Unknown()])),
  },
  { title: 'RebootDBInstanceMessage' },
)

export const RemoveFromGlobalClusterMessageSchema = t.Object(
  {
    GlobalClusterIdentifier: t.Intersect([GlobalClusterIdentifierSchema, t.Unknown()]),
    DbClusterIdentifier: t.Intersect([StringSchema, t.Unknown()]),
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

export const RemoveSourceIdentifierFromSubscriptionMessageSchema = t.Object(
  {
    SubscriptionName: t.Intersect([StringSchema, t.Unknown()]),
    SourceIdentifier: t.Intersect([StringSchema, t.Unknown()]),
  },
  { title: 'RemoveSourceIdentifierFromSubscriptionMessage' },
)

export const RemoveTagsFromResourceMessageSchema = t.Object(
  {
    ResourceName: t.Intersect([StringSchema, t.Unknown()]),
    TagKeys: t.Intersect([KeyListSchema, t.Unknown()]),
  },
  { title: 'RemoveTagsFromResourceMessage' },
)

export const ResetDBClusterParameterGroupMessageSchema = t.Object(
  {
    DBClusterParameterGroupName: t.Intersect([StringSchema, t.Unknown()]),
    ResetAllParameters: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    Parameters: t.Optional(t.Intersect([ParametersListSchema, t.Unknown()])),
  },
  { title: 'ResetDBClusterParameterGroupMessage' },
)

export const ResetDBParameterGroupMessageSchema = t.Object(
  {
    DBParameterGroupName: t.Intersect([StringSchema, t.Unknown()]),
    ResetAllParameters: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    Parameters: t.Optional(t.Intersect([ParametersListSchema, t.Unknown()])),
  },
  { title: 'ResetDBParameterGroupMessage' },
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
    EnableCloudwatchLogsExports: t.Optional(t.Intersect([LogTypeListSchema, t.Unknown()])),
    DBClusterParameterGroupName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    DeletionProtection: t.Optional(t.Intersect([BooleanOptionalSchema, t.Unknown()])),
    CopyTagsToSnapshot: t.Optional(t.Intersect([BooleanOptionalSchema, t.Unknown()])),
    ServerlessV2ScalingConfiguration: t.Optional(ServerlessV2ScalingConfigurationSchema),
  },
  { title: 'RestoreDBClusterFromSnapshotMessage' },
)

export const RestoreDBClusterToPointInTimeMessageSchema = t.Object(
  {
    DBClusterIdentifier: t.Intersect([StringSchema, t.Unknown()]),
    RestoreType: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    SourceDBClusterIdentifier: t.Intersect([StringSchema, t.Unknown()]),
    RestoreToTime: t.Optional(t.Intersect([TStampSchema, t.Unknown()])),
    UseLatestRestorableTime: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    Port: t.Optional(t.Intersect([IntegerOptionalSchema, t.Unknown()])),
    DBSubnetGroupName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    OptionGroupName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    VpcSecurityGroupIds: t.Optional(t.Intersect([VpcSecurityGroupIdListSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
    KmsKeyId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    EnableIAMDatabaseAuthentication: t.Optional(t.Intersect([BooleanOptionalSchema, t.Unknown()])),
    EnableCloudwatchLogsExports: t.Optional(t.Intersect([LogTypeListSchema, t.Unknown()])),
    DBClusterParameterGroupName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    DeletionProtection: t.Optional(t.Intersect([BooleanOptionalSchema, t.Unknown()])),
    ServerlessV2ScalingConfiguration: t.Optional(ServerlessV2ScalingConfigurationSchema),
  },
  { title: 'RestoreDBClusterToPointInTimeMessage' },
)

export const StartDBClusterMessageSchema = t.Object(
  { DBClusterIdentifier: t.Intersect([StringSchema, t.Unknown()]) },
  { title: 'StartDBClusterMessage' },
)

export const StopDBClusterMessageSchema = t.Object(
  { DBClusterIdentifier: t.Intersect([StringSchema, t.Unknown()]) },
  { title: 'StopDBClusterMessage' },
)
