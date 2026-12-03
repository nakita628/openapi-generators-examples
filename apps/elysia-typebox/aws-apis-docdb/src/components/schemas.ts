import { t } from 'elysia'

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
  { description: 'Detailed information about an event to which you have subscribed.' },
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
      'Metadata assigned to an Amazon DocumentDB resource consisting of a key-value pair.',
  },
)

export const DBInstanceNotFoundFaultSchema = t.Unknown()

export const DBSnapshotNotFoundFaultSchema = t.Unknown()

export const DBClusterNotFoundFaultSchema = t.Unknown()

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
  { description: 'Represents the output of <a>ApplyPendingMaintenanceAction</a>. ' },
)

export const ApplyPendingMaintenanceActionResultSchema = t.Object({
  ResourcePendingMaintenanceActions: t.Optional(ResourcePendingMaintenanceActionsSchema),
})

export const ResourceNotFoundFaultSchema = t.Unknown()

export const InvalidDBClusterStateFaultSchema = t.Unknown()

export const InvalidDBInstanceStateFaultSchema = t.Unknown()

export const DBClusterParameterGroupSchema = t.Object(
  {
    DBClusterParameterGroupName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    DBParameterGroupFamily: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Description: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    DBClusterParameterGroupArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'Detailed information about a cluster parameter group. ' },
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
    Status: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Port: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    VpcId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ClusterCreateTime: t.Optional(t.Intersect([TStampSchema, t.Unknown()])),
    MasterUsername: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    EngineVersion: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    SnapshotType: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    PercentProgress: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    StorageEncrypted: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    KmsKeyId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    DBClusterSnapshotArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    SourceDBClusterSnapshotArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'Detailed information about a cluster snapshot. ' },
)

export const CopyDBClusterSnapshotResultSchema = t.Object({
  DBClusterSnapshot: t.Optional(DBClusterSnapshotSchema),
})

export const DBClusterSnapshotAlreadyExistsFaultSchema = t.Unknown()

export const DBClusterSnapshotNotFoundFaultSchema = t.Unknown()

export const InvalidDBClusterSnapshotStateFaultSchema = t.Unknown()

export const SnapshotQuotaExceededFaultSchema = t.Unknown()

export const KMSKeyNotAccessibleFaultSchema = t.Unknown()

export const IntegerOptionalSchema = t.Integer({ maximum: 9007199254740991 })

export const ReadReplicaIdentifierListSchema = t.Array(t.Intersect([StringSchema, t.Unknown()]))

export const DBClusterMemberSchema = t.Object(
  {
    DBInstanceIdentifier: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    IsClusterWriter: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    DBClusterParameterGroupStatus: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    PromotionTier: t.Optional(t.Intersect([IntegerOptionalSchema, t.Unknown()])),
  },
  { description: 'Contains information about an instance that is part of a cluster.' },
)

export const DBClusterMemberListSchema = t.Array(t.Intersect([DBClusterMemberSchema, t.Unknown()]))

export const VpcSecurityGroupMembershipSchema = t.Object(
  {
    VpcSecurityGroupId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Status: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  {
    description:
      'Used as a response element for queries on virtual private cloud (VPC) security group membership.',
  },
)

export const VpcSecurityGroupMembershipListSchema = t.Array(
  t.Intersect([VpcSecurityGroupMembershipSchema, t.Unknown()]),
)

export const DBClusterRoleSchema = t.Object(
  {
    RoleArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Status: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  {
    description:
      'Describes an Identity and Access Management (IAM) role that is associated with a cluster.',
  },
)

export const DBClusterRolesSchema = t.Array(t.Intersect([DBClusterRoleSchema, t.Unknown()]))

export const LogTypeListSchema = t.Array(StringSchema)

export const DBClusterSchema = t.Object(
  {
    AvailabilityZones: t.Optional(t.Intersect([AvailabilityZonesSchema, t.Unknown()])),
    BackupRetentionPeriod: t.Optional(t.Intersect([IntegerOptionalSchema, t.Unknown()])),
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
    CloneGroupId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ClusterCreateTime: t.Optional(t.Intersect([TStampSchema, t.Unknown()])),
    EnabledCloudwatchLogsExports: t.Optional(t.Intersect([LogTypeListSchema, t.Unknown()])),
    DeletionProtection: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  { description: 'Detailed information about a cluster. ' },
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

export const DBClusterParameterGroupNotFoundFaultSchema = t.Unknown()

export const DBSubnetGroupDoesNotCoverEnoughAZsSchema = t.Unknown()

export const GlobalClusterNotFoundFaultSchema = t.Unknown()

export const InvalidGlobalClusterStateFaultSchema = t.Unknown()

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
      'Network information for accessing a cluster or instance. Client programs must specify a valid endpoint to access these Amazon DocumentDB resources.',
  },
)

export const AvailabilityZoneSchema = t.Object(
  { Name: t.Optional(t.Intersect([StringSchema, t.Unknown()])) },
  { description: 'Information about an Availability Zone.' },
)

export const SubnetSchema = t.Object(
  {
    SubnetIdentifier: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    SubnetAvailabilityZone: t.Optional(t.Intersect([AvailabilityZoneSchema, t.Unknown()])),
    SubnetStatus: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: ' Detailed information about a subnet. ' },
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
  { description: 'Detailed information about a subnet group. ' },
)

export const BooleanOptionalSchema = t.Boolean()

export const PendingCloudwatchLogsExportsSchema = t.Object(
  {
    LogTypesToEnable: t.Optional(t.Intersect([LogTypeListSchema, t.Unknown()])),
    LogTypesToDisable: t.Optional(t.Intersect([LogTypeListSchema, t.Unknown()])),
  },
  {
    description:
      'A list of the log types whose configuration is still pending. These log types are in the process of being activated or deactivated.',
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
      " One or more modified settings for an instance. These modified settings have been requested, but haven't been applied yet.",
  },
)

export const DBInstanceStatusInfoSchema = t.Object(
  {
    StatusType: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Normal: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    Status: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Message: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'Provides a list of status information for an instance.' },
)

export const DBInstanceStatusInfoListSchema = t.Array(
  t.Intersect([DBInstanceStatusInfoSchema, t.Unknown()]),
)

export const DBInstanceSchema = t.Object(
  {
    DBInstanceIdentifier: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    DBInstanceClass: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Engine: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    DBInstanceStatus: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Endpoint: t.Optional(t.Intersect([EndpointSchema, t.Unknown()])),
    InstanceCreateTime: t.Optional(t.Intersect([TStampSchema, t.Unknown()])),
    PreferredBackupWindow: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    BackupRetentionPeriod: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    VpcSecurityGroups: t.Optional(t.Intersect([VpcSecurityGroupMembershipListSchema, t.Unknown()])),
    AvailabilityZone: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    DBSubnetGroup: t.Optional(t.Intersect([DBSubnetGroupSchema, t.Unknown()])),
    PreferredMaintenanceWindow: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    PendingModifiedValues: t.Optional(t.Intersect([PendingModifiedValuesSchema, t.Unknown()])),
    LatestRestorableTime: t.Optional(t.Intersect([TStampSchema, t.Unknown()])),
    EngineVersion: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    AutoMinorVersionUpgrade: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    PubliclyAccessible: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    StatusInfos: t.Optional(t.Intersect([DBInstanceStatusInfoListSchema, t.Unknown()])),
    DBClusterIdentifier: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    StorageEncrypted: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    KmsKeyId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    DbiResourceId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    CACertificateIdentifier: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    CopyTagsToSnapshot: t.Optional(t.Intersect([BooleanOptionalSchema, t.Unknown()])),
    PromotionTier: t.Optional(t.Intersect([IntegerOptionalSchema, t.Unknown()])),
    DBInstanceArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    EnabledCloudwatchLogsExports: t.Optional(t.Intersect([LogTypeListSchema, t.Unknown()])),
  },
  { description: 'Detailed information about an instance. ' },
)

export const CreateDBInstanceResultSchema = t.Object({ DBInstance: t.Optional(DBInstanceSchema) })

export const DBInstanceAlreadyExistsFaultSchema = t.Unknown()

export const InsufficientDBInstanceCapacityFaultSchema = t.Unknown()

export const DBSecurityGroupNotFoundFaultSchema = t.Unknown()

export const InstanceQuotaExceededFaultSchema = t.Unknown()

export const StorageTypeNotSupportedFaultSchema = t.Unknown()

export const AuthorizationNotFoundFaultSchema = t.Unknown()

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

export const GlobalClusterIdentifierSchema = t.String({
  pattern: '[A-Za-z][0-9A-Za-z-:._]*',
  minLength: 1,
  maxLength: 255,
})

export const ReadersArnListSchema = t.Array(StringSchema)

export const GlobalClusterMemberSchema = t.Object(
  {
    DBClusterArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Readers: t.Optional(t.Intersect([ReadersArnListSchema, t.Unknown()])),
    IsWriter: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  {
    description:
      'A data structure with information about any primary and secondary clusters associated with an Amazon DocumentDB global clusters. ',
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
    DatabaseName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    StorageEncrypted: t.Optional(t.Intersect([BooleanOptionalSchema, t.Unknown()])),
    DeletionProtection: t.Optional(t.Intersect([BooleanOptionalSchema, t.Unknown()])),
    GlobalClusterMembers: t.Optional(t.Intersect([GlobalClusterMemberListSchema, t.Unknown()])),
  },
  { description: 'A data type representing an Amazon DocumentDB global cluster.' },
)

export const CreateGlobalClusterResultSchema = t.Object({
  GlobalCluster: t.Optional(GlobalClusterSchema),
})

export const GlobalClusterAlreadyExistsFaultSchema = t.Unknown()

export const GlobalClusterQuotaExceededFaultSchema = t.Unknown()

export const DeleteDBClusterResultSchema = t.Object({ DBCluster: t.Optional(DBClusterSchema) })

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

export const CertificateSchema = t.Object(
  {
    CertificateIdentifier: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    CertificateType: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Thumbprint: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ValidFrom: t.Optional(t.Intersect([TStampSchema, t.Unknown()])),
    ValidTill: t.Optional(t.Intersect([TStampSchema, t.Unknown()])),
    CertificateArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'A certificate authority (CA) certificate for an Amazon Web Services account.' },
)

export const CertificateListSchema = t.Array(t.Intersect([CertificateSchema, t.Unknown()]))

export const CertificateMessageSchema = t.Object({
  Certificates: t.Optional(t.Intersect([CertificateListSchema, t.Unknown()])),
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
      '<p>A named set of filter values, used to return a more specific list of results. You can use a filter to match a set of resources by specific criteria, such as IDs.</p> <p>Wildcards are not supported in filters.</p>',
  },
)

export const CertificateNotFoundFaultSchema = t.Unknown()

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
  { description: 'Represents the output of <a>DBClusterParameterGroups</a>.' },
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
  },
  { description: 'Detailed information about an individual parameter.' },
)

export const ParametersListSchema = t.Array(t.Intersect([ParameterSchema, t.Unknown()]))

export const DBClusterParameterGroupDetailsSchema = t.Object(
  {
    Parameters: t.Optional(t.Intersect([ParametersListSchema, t.Unknown()])),
    Marker: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'Represents the output of <a>DBClusterParameterGroup</a>.' },
)

export const AttributeValueListSchema = t.Array(t.Intersect([StringSchema, t.Unknown()]))

export const DBClusterSnapshotAttributeSchema = t.Object(
  {
    AttributeName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    AttributeValues: t.Optional(t.Intersect([AttributeValueListSchema, t.Unknown()])),
  },
  {
    description:
      '<p>Contains the name and values of a manual cluster snapshot attribute.</p> <p>Manual cluster snapshot attributes are used to authorize other Amazon Web Services accounts to restore a manual cluster snapshot.</p>',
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
      'Detailed information about the attributes that are associated with a cluster snapshot.',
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
  { description: 'Represents the output of <a>DescribeDBClusterSnapshots</a>.' },
)

export const DBClusterListSchema = t.Array(t.Intersect([DBClusterSchema, t.Unknown()]))

export const DBClusterMessageSchema = t.Object(
  {
    Marker: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    DBClusters: t.Optional(t.Intersect([DBClusterListSchema, t.Unknown()])),
  },
  { description: 'Represents the output of <a>DescribeDBClusters</a>.' },
)

export const UpgradeTargetSchema = t.Object(
  {
    Engine: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    EngineVersion: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Description: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    AutoUpgrade: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    IsMajorVersionUpgrade: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  { description: 'The version of the database engine that an instance can be upgraded to.' },
)

export const ValidUpgradeTargetListSchema = t.Array(t.Intersect([UpgradeTargetSchema, t.Unknown()]))

export const DBEngineVersionSchema = t.Object(
  {
    Engine: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    EngineVersion: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    DBParameterGroupFamily: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    DBEngineDescription: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    DBEngineVersionDescription: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ValidUpgradeTarget: t.Optional(t.Intersect([ValidUpgradeTargetListSchema, t.Unknown()])),
    ExportableLogTypes: t.Optional(t.Intersect([LogTypeListSchema, t.Unknown()])),
    SupportsLogExportsToCloudwatchLogs: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  { description: ' Detailed information about an engine version. ' },
)

export const DBEngineVersionListSchema = t.Array(t.Intersect([DBEngineVersionSchema, t.Unknown()]))

export const DBEngineVersionMessageSchema = t.Object(
  {
    Marker: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    DBEngineVersions: t.Optional(t.Intersect([DBEngineVersionListSchema, t.Unknown()])),
  },
  { description: 'Represents the output of <a>DescribeDBEngineVersions</a>.' },
)

export const DBInstanceListSchema = t.Array(t.Intersect([DBInstanceSchema, t.Unknown()]))

export const DBInstanceMessageSchema = t.Object(
  {
    Marker: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    DBInstances: t.Optional(t.Intersect([DBInstanceListSchema, t.Unknown()])),
  },
  { description: 'Represents the output of <a>DescribeDBInstances</a>.' },
)

export const DBSubnetGroupsSchema = t.Array(t.Intersect([DBSubnetGroupSchema, t.Unknown()]))

export const DBSubnetGroupMessageSchema = t.Object(
  {
    Marker: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    DBSubnetGroups: t.Optional(t.Intersect([DBSubnetGroupsSchema, t.Unknown()])),
  },
  { description: 'Represents the output of <a>DescribeDBSubnetGroups</a>.' },
)

export const EngineDefaultsSchema = t.Object(
  {
    DBParameterGroupFamily: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Marker: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Parameters: t.Optional(t.Intersect([ParametersListSchema, t.Unknown()])),
  },
  {
    description:
      'Contains the result of a successful invocation of the <code>DescribeEngineDefaultClusterParameters</code> operation. ',
  },
)

export const DescribeEngineDefaultClusterParametersResultSchema = t.Object({
  EngineDefaults: t.Optional(EngineDefaultsSchema),
})

export const EventCategoriesMapSchema = t.Object(
  {
    SourceType: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    EventCategories: t.Optional(t.Intersect([EventCategoriesListSchema, t.Unknown()])),
  },
  { description: 'An event source type, accompanied by one or more event category names.' },
)

export const EventCategoriesMapListSchema = t.Array(
  t.Intersect([EventCategoriesMapSchema, t.Unknown()]),
)

export const EventCategoriesMessageSchema = t.Object(
  { EventCategoriesMapList: t.Optional(t.Intersect([EventCategoriesMapListSchema, t.Unknown()])) },
  { description: 'Represents the output of <a>DescribeEventCategories</a>.' },
)

export const EventSubscriptionsListSchema = t.Array(
  t.Intersect([EventSubscriptionSchema, t.Unknown()]),
)

export const EventSubscriptionsMessageSchema = t.Object(
  {
    Marker: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    EventSubscriptionsList: t.Optional(t.Intersect([EventSubscriptionsListSchema, t.Unknown()])),
  },
  { description: 'Represents the output of <a>DescribeEventSubscriptions</a>.' },
)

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
  { description: 'Detailed information about an event.' },
)

export const EventListSchema = t.Array(t.Intersect([EventSchema, t.Unknown()]))

export const EventsMessageSchema = t.Object(
  {
    Marker: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Events: t.Optional(t.Intersect([EventListSchema, t.Unknown()])),
  },
  { description: 'Represents the output of <a>DescribeEvents</a>.' },
)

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
    Vpc: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  { description: 'The options that are available for an instance.' },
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
  { description: 'Represents the output of <a>DescribeOrderableDBInstanceOptions</a>.' },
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
  { description: 'Represents the output of <a>DescribePendingMaintenanceActions</a>.' },
)

export const FailoverDBClusterResultSchema = t.Object({ DBCluster: t.Optional(DBClusterSchema) })

export const TagListSchema = t.Array(t.Intersect([TagSchema, t.Unknown()]))

export const TagListMessageSchema = t.Object(
  { TagList: t.Optional(t.Intersect([TagListSchema, t.Unknown()])) },
  { description: 'Represents the output of <a>ListTagsForResource</a>.' },
)

export const ModifyDBClusterResultSchema = t.Object({ DBCluster: t.Optional(DBClusterSchema) })

export const InvalidDBSecurityGroupStateFaultSchema = t.Unknown()

export const DBClusterParameterGroupNameMessageSchema = t.Object(
  { DBClusterParameterGroupName: t.Optional(t.Intersect([StringSchema, t.Unknown()])) },
  { description: 'Contains the name of a cluster parameter group.' },
)

export const ModifyDBClusterSnapshotAttributeResultSchema = t.Object({
  DBClusterSnapshotAttributesResult: t.Optional(DBClusterSnapshotAttributesResultSchema),
})

export const SharedSnapshotQuotaExceededFaultSchema = t.Unknown()

export const ModifyDBInstanceResultSchema = t.Object({ DBInstance: t.Optional(DBInstanceSchema) })

export const DBUpgradeDependencyFailureFaultSchema = t.Unknown()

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

export const RebootDBInstanceResultSchema = t.Object({ DBInstance: t.Optional(DBInstanceSchema) })

export const RemoveFromGlobalClusterResultSchema = t.Object({
  GlobalCluster: t.Optional(GlobalClusterSchema),
})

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

export const AddSourceIdentifierToSubscriptionMessageSchema = t.Object(
  {
    SubscriptionName: t.Intersect([StringSchema, t.Unknown()]),
    SourceIdentifier: t.Intersect([StringSchema, t.Unknown()]),
  },
  {
    title: 'AddSourceIdentifierToSubscriptionMessage',
    description: 'Represents the input to <a>AddSourceIdentifierToSubscription</a>. ',
  },
)

export const AddTagsToResourceMessageSchema = t.Object(
  {
    ResourceName: t.Intersect([StringSchema, t.Unknown()]),
    Tags: t.Intersect([TagListSchema, t.Unknown()]),
  },
  {
    title: 'AddTagsToResourceMessage',
    description: 'Represents the input to <a>AddTagsToResource</a>. ',
  },
)

export const ApplyPendingMaintenanceActionMessageSchema = t.Object(
  {
    ResourceIdentifier: t.Intersect([StringSchema, t.Unknown()]),
    ApplyAction: t.Intersect([StringSchema, t.Unknown()]),
    OptInType: t.Intersect([StringSchema, t.Unknown()]),
  },
  {
    title: 'ApplyPendingMaintenanceActionMessage',
    description: 'Represents the input to <a>ApplyPendingMaintenanceAction</a>. ',
  },
)

export const CloudwatchLogsExportConfigurationSchema = t.Object(
  {
    EnableLogTypes: t.Optional(t.Intersect([LogTypeListSchema, t.Unknown()])),
    DisableLogTypes: t.Optional(t.Intersect([LogTypeListSchema, t.Unknown()])),
  },
  {
    description:
      '<p>The configuration setting for the log types to be enabled for export to Amazon CloudWatch Logs for a specific instance or cluster.</p> <p>The <code>EnableLogTypes</code> and <code>DisableLogTypes</code> arrays determine which logs are exported (or not exported) to CloudWatch Logs. The values within these arrays depend on the engine that is being used.</p>',
  },
)

export const CopyDBClusterParameterGroupMessageSchema = t.Object(
  {
    SourceDBClusterParameterGroupIdentifier: t.Intersect([StringSchema, t.Unknown()]),
    TargetDBClusterParameterGroupIdentifier: t.Intersect([StringSchema, t.Unknown()]),
    TargetDBClusterParameterGroupDescription: t.Intersect([StringSchema, t.Unknown()]),
    Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
  },
  {
    title: 'CopyDBClusterParameterGroupMessage',
    description: 'Represents the input to <a>CopyDBClusterParameterGroup</a>. ',
  },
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
  {
    title: 'CopyDBClusterSnapshotMessage',
    description: 'Represents the input to <a>CopyDBClusterSnapshot</a>. ',
  },
)

export const VpcSecurityGroupIdListSchema = t.Array(t.Intersect([StringSchema, t.Unknown()]))

export const CreateDBClusterMessageSchema = t.Object(
  {
    AvailabilityZones: t.Optional(t.Intersect([AvailabilityZonesSchema, t.Unknown()])),
    BackupRetentionPeriod: t.Optional(t.Intersect([IntegerOptionalSchema, t.Unknown()])),
    DBClusterIdentifier: t.Intersect([StringSchema, t.Unknown()]),
    DBClusterParameterGroupName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    VpcSecurityGroupIds: t.Optional(t.Intersect([VpcSecurityGroupIdListSchema, t.Unknown()])),
    DBSubnetGroupName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Engine: t.Intersect([StringSchema, t.Unknown()]),
    EngineVersion: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Port: t.Optional(t.Intersect([IntegerOptionalSchema, t.Unknown()])),
    MasterUsername: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    MasterUserPassword: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    PreferredBackupWindow: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    PreferredMaintenanceWindow: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
    StorageEncrypted: t.Optional(t.Intersect([BooleanOptionalSchema, t.Unknown()])),
    KmsKeyId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    PreSignedUrl: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    EnableCloudwatchLogsExports: t.Optional(t.Intersect([LogTypeListSchema, t.Unknown()])),
    DeletionProtection: t.Optional(t.Intersect([BooleanOptionalSchema, t.Unknown()])),
    GlobalClusterIdentifier: t.Optional(t.Intersect([GlobalClusterIdentifierSchema, t.Unknown()])),
  },
  {
    title: 'CreateDBClusterMessage',
    description: 'Represents the input to <a>CreateDBCluster</a>. ',
  },
)

export const CreateDBClusterParameterGroupMessageSchema = t.Object(
  {
    DBClusterParameterGroupName: t.Intersect([StringSchema, t.Unknown()]),
    DBParameterGroupFamily: t.Intersect([StringSchema, t.Unknown()]),
    Description: t.Intersect([StringSchema, t.Unknown()]),
    Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
  },
  {
    title: 'CreateDBClusterParameterGroupMessage',
    description: 'Represents the input of <a>CreateDBClusterParameterGroup</a>.',
  },
)

export const CreateDBClusterSnapshotMessageSchema = t.Object(
  {
    DBClusterSnapshotIdentifier: t.Intersect([StringSchema, t.Unknown()]),
    DBClusterIdentifier: t.Intersect([StringSchema, t.Unknown()]),
    Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
  },
  {
    title: 'CreateDBClusterSnapshotMessage',
    description: 'Represents the input of <a>CreateDBClusterSnapshot</a>.',
  },
)

export const CreateDBInstanceMessageSchema = t.Object(
  {
    DBInstanceIdentifier: t.Intersect([StringSchema, t.Unknown()]),
    DBInstanceClass: t.Intersect([StringSchema, t.Unknown()]),
    Engine: t.Intersect([StringSchema, t.Unknown()]),
    AvailabilityZone: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    PreferredMaintenanceWindow: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    AutoMinorVersionUpgrade: t.Optional(t.Intersect([BooleanOptionalSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
    DBClusterIdentifier: t.Intersect([StringSchema, t.Unknown()]),
    CopyTagsToSnapshot: t.Optional(t.Intersect([BooleanOptionalSchema, t.Unknown()])),
    PromotionTier: t.Optional(t.Intersect([IntegerOptionalSchema, t.Unknown()])),
    EnablePerformanceInsights: t.Optional(t.Intersect([BooleanOptionalSchema, t.Unknown()])),
    PerformanceInsightsKMSKeyId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  {
    title: 'CreateDBInstanceMessage',
    description: 'Represents the input to <a>CreateDBInstance</a>.',
  },
)

export const SubnetIdentifierListSchema = t.Array(t.Intersect([StringSchema, t.Unknown()]))

export const CreateDBSubnetGroupMessageSchema = t.Object(
  {
    DBSubnetGroupName: t.Intersect([StringSchema, t.Unknown()]),
    DBSubnetGroupDescription: t.Intersect([StringSchema, t.Unknown()]),
    SubnetIds: t.Intersect([SubnetIdentifierListSchema, t.Unknown()]),
    Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
  },
  {
    title: 'CreateDBSubnetGroupMessage',
    description: 'Represents the input to <a>CreateDBSubnetGroup</a>.',
  },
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
  {
    title: 'CreateEventSubscriptionMessage',
    description: 'Represents the input to <a>CreateEventSubscription</a>.',
  },
)

export const CreateGlobalClusterMessageSchema = t.Object(
  {
    GlobalClusterIdentifier: t.Intersect([GlobalClusterIdentifierSchema, t.Unknown()]),
    SourceDBClusterIdentifier: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Engine: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    EngineVersion: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    DeletionProtection: t.Optional(t.Intersect([BooleanOptionalSchema, t.Unknown()])),
    DatabaseName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    StorageEncrypted: t.Optional(t.Intersect([BooleanOptionalSchema, t.Unknown()])),
  },
  {
    title: 'CreateGlobalClusterMessage',
    description: 'Represents the input to <a>CreateGlobalCluster</a>.',
  },
)

export const DeleteDBClusterMessageSchema = t.Object(
  {
    DBClusterIdentifier: t.Intersect([StringSchema, t.Unknown()]),
    SkipFinalSnapshot: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    FinalDBSnapshotIdentifier: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  {
    title: 'DeleteDBClusterMessage',
    description: 'Represents the input to <a>DeleteDBCluster</a>.',
  },
)

export const DeleteDBClusterParameterGroupMessageSchema = t.Object(
  { DBClusterParameterGroupName: t.Intersect([StringSchema, t.Unknown()]) },
  {
    title: 'DeleteDBClusterParameterGroupMessage',
    description: 'Represents the input to <a>DeleteDBClusterParameterGroup</a>.',
  },
)

export const DeleteDBClusterSnapshotMessageSchema = t.Object(
  { DBClusterSnapshotIdentifier: t.Intersect([StringSchema, t.Unknown()]) },
  {
    title: 'DeleteDBClusterSnapshotMessage',
    description: 'Represents the input to <a>DeleteDBClusterSnapshot</a>.',
  },
)

export const DeleteDBInstanceMessageSchema = t.Object(
  { DBInstanceIdentifier: t.Intersect([StringSchema, t.Unknown()]) },
  {
    title: 'DeleteDBInstanceMessage',
    description: 'Represents the input to <a>DeleteDBInstance</a>.',
  },
)

export const DeleteDBSubnetGroupMessageSchema = t.Object(
  { DBSubnetGroupName: t.Intersect([StringSchema, t.Unknown()]) },
  {
    title: 'DeleteDBSubnetGroupMessage',
    description: 'Represents the input to <a>DeleteDBSubnetGroup</a>.',
  },
)

export const DeleteEventSubscriptionMessageSchema = t.Object(
  { SubscriptionName: t.Intersect([StringSchema, t.Unknown()]) },
  {
    title: 'DeleteEventSubscriptionMessage',
    description: 'Represents the input to <a>DeleteEventSubscription</a>.',
  },
)

export const DeleteGlobalClusterMessageSchema = t.Object(
  { GlobalClusterIdentifier: t.Intersect([GlobalClusterIdentifierSchema, t.Unknown()]) },
  {
    title: 'DeleteGlobalClusterMessage',
    description: 'Represents the input to <a>DeleteGlobalCluster</a>.',
  },
)

export const FilterListSchema = t.Array(t.Intersect([FilterSchema, t.Unknown()]))

export const DescribeCertificatesMessageSchema = t.Object(
  {
    CertificateIdentifier: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Filters: t.Optional(t.Intersect([FilterListSchema, t.Unknown()])),
    MaxRecords: t.Optional(t.Intersect([IntegerOptionalSchema, t.Unknown()])),
    Marker: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { title: 'DescribeCertificatesMessage' },
)

export const DescribeDBClusterParameterGroupsMessageSchema = t.Object(
  {
    DBClusterParameterGroupName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Filters: t.Optional(t.Intersect([FilterListSchema, t.Unknown()])),
    MaxRecords: t.Optional(t.Intersect([IntegerOptionalSchema, t.Unknown()])),
    Marker: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  {
    title: 'DescribeDBClusterParameterGroupsMessage',
    description: 'Represents the input to <a>DescribeDBClusterParameterGroups</a>.',
  },
)

export const DescribeDBClusterParametersMessageSchema = t.Object(
  {
    DBClusterParameterGroupName: t.Intersect([StringSchema, t.Unknown()]),
    Source: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Filters: t.Optional(t.Intersect([FilterListSchema, t.Unknown()])),
    MaxRecords: t.Optional(t.Intersect([IntegerOptionalSchema, t.Unknown()])),
    Marker: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  {
    title: 'DescribeDBClusterParametersMessage',
    description: 'Represents the input to <a>DescribeDBClusterParameters</a>.',
  },
)

export const DescribeDBClusterSnapshotAttributesMessageSchema = t.Object(
  { DBClusterSnapshotIdentifier: t.Intersect([StringSchema, t.Unknown()]) },
  {
    title: 'DescribeDBClusterSnapshotAttributesMessage',
    description: 'Represents the input to <a>DescribeDBClusterSnapshotAttributes</a>.',
  },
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
  {
    title: 'DescribeDBClusterSnapshotsMessage',
    description: 'Represents the input to <a>DescribeDBClusterSnapshots</a>.',
  },
)

export const DescribeDBClustersMessageSchema = t.Object(
  {
    DBClusterIdentifier: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Filters: t.Optional(t.Intersect([FilterListSchema, t.Unknown()])),
    MaxRecords: t.Optional(t.Intersect([IntegerOptionalSchema, t.Unknown()])),
    Marker: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  {
    title: 'DescribeDBClustersMessage',
    description: 'Represents the input to <a>DescribeDBClusters</a>.',
  },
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
  {
    title: 'DescribeDBEngineVersionsMessage',
    description: 'Represents the input to <a>DescribeDBEngineVersions</a>.',
  },
)

export const DescribeDBInstancesMessageSchema = t.Object(
  {
    DBInstanceIdentifier: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Filters: t.Optional(t.Intersect([FilterListSchema, t.Unknown()])),
    MaxRecords: t.Optional(t.Intersect([IntegerOptionalSchema, t.Unknown()])),
    Marker: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  {
    title: 'DescribeDBInstancesMessage',
    description: 'Represents the input to <a>DescribeDBInstances</a>.',
  },
)

export const DescribeDBSubnetGroupsMessageSchema = t.Object(
  {
    DBSubnetGroupName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Filters: t.Optional(t.Intersect([FilterListSchema, t.Unknown()])),
    MaxRecords: t.Optional(t.Intersect([IntegerOptionalSchema, t.Unknown()])),
    Marker: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  {
    title: 'DescribeDBSubnetGroupsMessage',
    description: 'Represents the input to <a>DescribeDBSubnetGroups</a>.',
  },
)

export const DescribeEngineDefaultClusterParametersMessageSchema = t.Object(
  {
    DBParameterGroupFamily: t.Intersect([StringSchema, t.Unknown()]),
    Filters: t.Optional(t.Intersect([FilterListSchema, t.Unknown()])),
    MaxRecords: t.Optional(t.Intersect([IntegerOptionalSchema, t.Unknown()])),
    Marker: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  {
    title: 'DescribeEngineDefaultClusterParametersMessage',
    description: 'Represents the input to <a>DescribeEngineDefaultClusterParameters</a>.',
  },
)

export const DescribeEventCategoriesMessageSchema = t.Object(
  {
    SourceType: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Filters: t.Optional(t.Intersect([FilterListSchema, t.Unknown()])),
  },
  {
    title: 'DescribeEventCategoriesMessage',
    description: 'Represents the input to <a>DescribeEventCategories</a>.',
  },
)

export const DescribeEventSubscriptionsMessageSchema = t.Object(
  {
    SubscriptionName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Filters: t.Optional(t.Intersect([FilterListSchema, t.Unknown()])),
    MaxRecords: t.Optional(t.Intersect([IntegerOptionalSchema, t.Unknown()])),
    Marker: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  {
    title: 'DescribeEventSubscriptionsMessage',
    description: 'Represents the input to <a>DescribeEventSubscriptions</a>.',
  },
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
  { title: 'DescribeEventsMessage', description: 'Represents the input to <a>DescribeEvents</a>.' },
)

export const DescribeGlobalClustersMessageSchema = t.Object(
  {
    GlobalClusterIdentifier: t.Optional(t.Intersect([GlobalClusterIdentifierSchema, t.Unknown()])),
    Filters: t.Optional(t.Intersect([FilterListSchema, t.Unknown()])),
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
  {
    title: 'DescribeOrderableDBInstanceOptionsMessage',
    description: 'Represents the input to <a>DescribeOrderableDBInstanceOptions</a>.',
  },
)

export const DescribePendingMaintenanceActionsMessageSchema = t.Object(
  {
    ResourceIdentifier: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Filters: t.Optional(t.Intersect([FilterListSchema, t.Unknown()])),
    Marker: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    MaxRecords: t.Optional(t.Intersect([IntegerOptionalSchema, t.Unknown()])),
  },
  {
    title: 'DescribePendingMaintenanceActionsMessage',
    description: 'Represents the input to <a>DescribePendingMaintenanceActions</a>.',
  },
)

export const FailoverDBClusterMessageSchema = t.Object(
  {
    DBClusterIdentifier: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    TargetDBInstanceIdentifier: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  {
    title: 'FailoverDBClusterMessage',
    description: 'Represents the input to <a>FailoverDBCluster</a>.',
  },
)

export const KeyListSchema = t.Array(StringSchema)

export const ListTagsForResourceMessageSchema = t.Object(
  {
    ResourceName: t.Intersect([StringSchema, t.Unknown()]),
    Filters: t.Optional(t.Intersect([FilterListSchema, t.Unknown()])),
  },
  {
    title: 'ListTagsForResourceMessage',
    description: 'Represents the input to <a>ListTagsForResource</a>.',
  },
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
    PreferredBackupWindow: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    PreferredMaintenanceWindow: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    CloudwatchLogsExportConfiguration: t.Optional(
      t.Intersect([CloudwatchLogsExportConfigurationSchema, t.Unknown()]),
    ),
    EngineVersion: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    DeletionProtection: t.Optional(t.Intersect([BooleanOptionalSchema, t.Unknown()])),
  },
  {
    title: 'ModifyDBClusterMessage',
    description: 'Represents the input to <a>ModifyDBCluster</a>.',
  },
)

export const ModifyDBClusterParameterGroupMessageSchema = t.Object(
  {
    DBClusterParameterGroupName: t.Intersect([StringSchema, t.Unknown()]),
    Parameters: t.Intersect([ParametersListSchema, t.Unknown()]),
  },
  {
    title: 'ModifyDBClusterParameterGroupMessage',
    description: 'Represents the input to <a>ModifyDBClusterParameterGroup</a>.',
  },
)

export const ModifyDBClusterSnapshotAttributeMessageSchema = t.Object(
  {
    DBClusterSnapshotIdentifier: t.Intersect([StringSchema, t.Unknown()]),
    AttributeName: t.Intersect([StringSchema, t.Unknown()]),
    ValuesToAdd: t.Optional(t.Intersect([AttributeValueListSchema, t.Unknown()])),
    ValuesToRemove: t.Optional(t.Intersect([AttributeValueListSchema, t.Unknown()])),
  },
  {
    title: 'ModifyDBClusterSnapshotAttributeMessage',
    description: 'Represents the input to <a>ModifyDBClusterSnapshotAttribute</a>.',
  },
)

export const ModifyDBInstanceMessageSchema = t.Object(
  {
    DBInstanceIdentifier: t.Intersect([StringSchema, t.Unknown()]),
    DBInstanceClass: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ApplyImmediately: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    PreferredMaintenanceWindow: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    AutoMinorVersionUpgrade: t.Optional(t.Intersect([BooleanOptionalSchema, t.Unknown()])),
    NewDBInstanceIdentifier: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    CACertificateIdentifier: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    CopyTagsToSnapshot: t.Optional(t.Intersect([BooleanOptionalSchema, t.Unknown()])),
    PromotionTier: t.Optional(t.Intersect([IntegerOptionalSchema, t.Unknown()])),
    EnablePerformanceInsights: t.Optional(t.Intersect([BooleanOptionalSchema, t.Unknown()])),
    PerformanceInsightsKMSKeyId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  {
    title: 'ModifyDBInstanceMessage',
    description: 'Represents the input to <a>ModifyDBInstance</a>.',
  },
)

export const ModifyDBSubnetGroupMessageSchema = t.Object(
  {
    DBSubnetGroupName: t.Intersect([StringSchema, t.Unknown()]),
    DBSubnetGroupDescription: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    SubnetIds: t.Intersect([SubnetIdentifierListSchema, t.Unknown()]),
  },
  {
    title: 'ModifyDBSubnetGroupMessage',
    description: 'Represents the input to <a>ModifyDBSubnetGroup</a>.',
  },
)

export const ModifyEventSubscriptionMessageSchema = t.Object(
  {
    SubscriptionName: t.Intersect([StringSchema, t.Unknown()]),
    SnsTopicArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    SourceType: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    EventCategories: t.Optional(t.Intersect([EventCategoriesListSchema, t.Unknown()])),
    Enabled: t.Optional(t.Intersect([BooleanOptionalSchema, t.Unknown()])),
  },
  {
    title: 'ModifyEventSubscriptionMessage',
    description: 'Represents the input to <a>ModifyEventSubscription</a>.',
  },
)

export const ModifyGlobalClusterMessageSchema = t.Object(
  {
    GlobalClusterIdentifier: t.Intersect([GlobalClusterIdentifierSchema, t.Unknown()]),
    NewGlobalClusterIdentifier: t.Optional(
      t.Intersect([GlobalClusterIdentifierSchema, t.Unknown()]),
    ),
    DeletionProtection: t.Optional(t.Intersect([BooleanOptionalSchema, t.Unknown()])),
  },
  {
    title: 'ModifyGlobalClusterMessage',
    description: 'Represents the input to <a>ModifyGlobalCluster</a>.',
  },
)

export const RebootDBInstanceMessageSchema = t.Object(
  {
    DBInstanceIdentifier: t.Intersect([StringSchema, t.Unknown()]),
    ForceFailover: t.Optional(t.Intersect([BooleanOptionalSchema, t.Unknown()])),
  },
  {
    title: 'RebootDBInstanceMessage',
    description: 'Represents the input to <a>RebootDBInstance</a>.',
  },
)

export const RemoveFromGlobalClusterMessageSchema = t.Object(
  {
    GlobalClusterIdentifier: t.Intersect([GlobalClusterIdentifierSchema, t.Unknown()]),
    DbClusterIdentifier: t.Intersect([StringSchema, t.Unknown()]),
  },
  {
    title: 'RemoveFromGlobalClusterMessage',
    description: 'Represents the input to <a>RemoveFromGlobalCluster</a>.',
  },
)

export const RemoveSourceIdentifierFromSubscriptionMessageSchema = t.Object(
  {
    SubscriptionName: t.Intersect([StringSchema, t.Unknown()]),
    SourceIdentifier: t.Intersect([StringSchema, t.Unknown()]),
  },
  {
    title: 'RemoveSourceIdentifierFromSubscriptionMessage',
    description: 'Represents the input to <a>RemoveSourceIdentifierFromSubscription</a>.',
  },
)

export const RemoveTagsFromResourceMessageSchema = t.Object(
  {
    ResourceName: t.Intersect([StringSchema, t.Unknown()]),
    TagKeys: t.Intersect([KeyListSchema, t.Unknown()]),
  },
  {
    title: 'RemoveTagsFromResourceMessage',
    description: 'Represents the input to <a>RemoveTagsFromResource</a>.',
  },
)

export const ResetDBClusterParameterGroupMessageSchema = t.Object(
  {
    DBClusterParameterGroupName: t.Intersect([StringSchema, t.Unknown()]),
    ResetAllParameters: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    Parameters: t.Optional(t.Intersect([ParametersListSchema, t.Unknown()])),
  },
  {
    title: 'ResetDBClusterParameterGroupMessage',
    description: 'Represents the input to <a>ResetDBClusterParameterGroup</a>.',
  },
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
    VpcSecurityGroupIds: t.Optional(t.Intersect([VpcSecurityGroupIdListSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
    KmsKeyId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    EnableCloudwatchLogsExports: t.Optional(t.Intersect([LogTypeListSchema, t.Unknown()])),
    DeletionProtection: t.Optional(t.Intersect([BooleanOptionalSchema, t.Unknown()])),
    DBClusterParameterGroupName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  {
    title: 'RestoreDBClusterFromSnapshotMessage',
    description: 'Represents the input to <a>RestoreDBClusterFromSnapshot</a>.',
  },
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
    VpcSecurityGroupIds: t.Optional(t.Intersect([VpcSecurityGroupIdListSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
    KmsKeyId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    EnableCloudwatchLogsExports: t.Optional(t.Intersect([LogTypeListSchema, t.Unknown()])),
    DeletionProtection: t.Optional(t.Intersect([BooleanOptionalSchema, t.Unknown()])),
  },
  {
    title: 'RestoreDBClusterToPointInTimeMessage',
    description: 'Represents the input to <a>RestoreDBClusterToPointInTime</a>.',
  },
)

export const StartDBClusterMessageSchema = t.Object(
  { DBClusterIdentifier: t.Intersect([StringSchema, t.Unknown()]) },
  { title: 'StartDBClusterMessage' },
)

export const StopDBClusterMessageSchema = t.Object(
  { DBClusterIdentifier: t.Intersect([StringSchema, t.Unknown()]) },
  { title: 'StopDBClusterMessage' },
)
