import { t } from 'elysia'

export const StringSchema = t.String({ maxLength: 2147483647 })

export const TStampSchema = t.Date()

export const IntegerSchema = t.Integer({ maximum: 9007199254740991 })

export const DoubleSchema = t.Number({ format: 'double' })

export const RecurringChargeSchema = t.Object(
  {
    RecurringChargeAmount: t.Optional(t.Intersect([DoubleSchema, t.Unknown()])),
    RecurringChargeFrequency: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'Describes a recurring charge.' },
)

export const RecurringChargeListSchema = t.Array(t.Intersect([RecurringChargeSchema, t.Unknown()]))

export const ReservedNodeOfferingTypeSchema = t.UnionEnum(['Regular', 'Upgradable'], {
  default: undefined,
})

export const ReservedNodeSchema = t.Object(
  {
    ReservedNodeId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ReservedNodeOfferingId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    NodeType: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    StartTime: t.Optional(t.Intersect([TStampSchema, t.Unknown()])),
    Duration: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    FixedPrice: t.Optional(t.Intersect([DoubleSchema, t.Unknown()])),
    UsagePrice: t.Optional(t.Intersect([DoubleSchema, t.Unknown()])),
    CurrencyCode: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    NodeCount: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    State: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    OfferingType: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    RecurringCharges: t.Optional(t.Intersect([RecurringChargeListSchema, t.Unknown()])),
    ReservedNodeOfferingType: t.Optional(
      t.Intersect([ReservedNodeOfferingTypeSchema, t.Unknown()]),
    ),
  },
  {
    description:
      'Describes a reserved node. You can call the <a>DescribeReservedNodeOfferings</a> API to obtain the available reserved node offerings. ',
  },
)

export const AcceptReservedNodeExchangeOutputMessageSchema = t.Object({
  ExchangedReservedNode: t.Optional(t.Intersect([ReservedNodeSchema, t.Unknown()])),
})

export const ReservedNodeNotFoundFaultSchema = t.Unknown()

export const InvalidReservedNodeStateFaultSchema = t.Unknown()

export const ReservedNodeAlreadyMigratedFaultSchema = t.Unknown()

export const ReservedNodeOfferingNotFoundFaultSchema = t.Unknown()

export const UnsupportedOperationFaultSchema = t.Unknown()

export const DependentServiceUnavailableFaultSchema = t.Unknown()

export const ReservedNodeAlreadyExistsFaultSchema = t.Unknown()

export const PartnerIntegrationDatabaseNameSchema = t.String({
  pattern: '^[\\p{L}_][\\p{L}\\p{N}@$#_]+$',
  maxLength: 127,
})

export const PartnerIntegrationPartnerNameSchema = t.String({
  pattern: '^[a-zA-Z0-9\\-_]+$',
  maxLength: 255,
})

export const PartnerIntegrationOutputMessageSchema = t.Object({
  DatabaseName: t.Optional(t.Intersect([PartnerIntegrationDatabaseNameSchema, t.Unknown()])),
  PartnerName: t.Optional(t.Intersect([PartnerIntegrationPartnerNameSchema, t.Unknown()])),
})

export const PartnerNotFoundFaultSchema = t.Unknown()

export const ClusterNotFoundFaultSchema = t.Unknown()

export const UnauthorizedPartnerIntegrationFaultSchema = t.Unknown()

export const BooleanSchema = t.Boolean()

export const DataShareStatusSchema = t.UnionEnum(
  ['ACTIVE', 'PENDING_AUTHORIZATION', 'AUTHORIZED', 'DEAUTHORIZED', 'REJECTED', 'AVAILABLE'],
  { default: undefined },
)

export const DataShareAssociationSchema = t.Object(
  {
    ConsumerIdentifier: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Status: t.Optional(t.Intersect([DataShareStatusSchema, t.Unknown()])),
    ConsumerRegion: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    CreatedDate: t.Optional(t.Intersect([TStampSchema, t.Unknown()])),
    StatusChangeDate: t.Optional(t.Intersect([TStampSchema, t.Unknown()])),
  },
  { description: 'The association of a datashare from a producer account with a data consumer. ' },
)

export const DataShareAssociationListSchema = t.Array(DataShareAssociationSchema)

export const DataShareSchema = t.Object({
  DataShareArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  ProducerArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  AllowPubliclyAccessibleConsumers: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  DataShareAssociations: t.Optional(t.Intersect([DataShareAssociationListSchema, t.Unknown()])),
  ManagedBy: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const InvalidDataShareFaultSchema = t.Unknown()

export const InvalidNamespaceFaultSchema = t.Unknown()

export const TagSchema = t.Object(
  {
    Key: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Value: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'A tag consisting of a name/value pair for a resource.' },
)

export const TagListSchema = t.Array(t.Intersect([TagSchema, t.Unknown()]))

export const EC2SecurityGroupSchema = t.Object(
  {
    Status: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    EC2SecurityGroupName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    EC2SecurityGroupOwnerId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
  },
  { description: 'Describes an Amazon EC2 security group.' },
)

export const EC2SecurityGroupListSchema = t.Array(
  t.Intersect([EC2SecurityGroupSchema, t.Unknown()]),
)

export const IPRangeSchema = t.Object(
  {
    Status: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    CIDRIP: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
  },
  { description: 'Describes an IP range used in a security group.' },
)

export const IPRangeListSchema = t.Array(t.Intersect([IPRangeSchema, t.Unknown()]))

export const ClusterSecurityGroupSchema = t.Object(
  {
    ClusterSecurityGroupName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Description: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    EC2SecurityGroups: t.Optional(t.Intersect([EC2SecurityGroupListSchema, t.Unknown()])),
    IPRanges: t.Optional(t.Intersect([IPRangeListSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
  },
  { description: 'Describes a security group.' },
)

export const AuthorizeClusterSecurityGroupIngressResultSchema = t.Object({
  ClusterSecurityGroup: t.Optional(ClusterSecurityGroupSchema),
})

export const ClusterSecurityGroupNotFoundFaultSchema = t.Unknown()

export const InvalidClusterSecurityGroupStateFaultSchema = t.Unknown()

export const AuthorizationAlreadyExistsFaultSchema = t.Unknown()

export const AuthorizationQuotaExceededFaultSchema = t.Unknown()

export const AuthorizationStatusSchema = t.UnionEnum(['Authorized', 'Revoking'], {
  default: undefined,
})

export const VpcIdentifierListSchema = t.Array(t.Intersect([StringSchema, t.Unknown()]))

export const EndpointAuthorizationSchema = t.Object(
  {
    Grantor: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Grantee: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ClusterIdentifier: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    AuthorizeTime: t.Optional(t.Intersect([TStampSchema, t.Unknown()])),
    ClusterStatus: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Status: t.Optional(t.Intersect([AuthorizationStatusSchema, t.Unknown()])),
    AllowedAllVPCs: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    AllowedVPCs: t.Optional(t.Intersect([VpcIdentifierListSchema, t.Unknown()])),
    EndpointCount: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
  },
  {
    description:
      'Describes an endpoint authorization for authorizing Redshift-managed VPC endpoint access to a cluster across Amazon Web Services accounts.',
  },
)

export const EndpointAuthorizationsPerClusterLimitExceededFaultSchema = t.Unknown()

export const EndpointAuthorizationAlreadyExistsFaultSchema = t.Unknown()

export const InvalidAuthorizationStateFaultSchema = t.Unknown()

export const InvalidClusterStateFaultSchema = t.Unknown()

export const AccountWithRestoreAccessSchema = t.Object(
  {
    AccountId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    AccountAlias: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'Describes an Amazon Web Services account authorized to restore a snapshot.' },
)

export const AccountsWithRestoreAccessListSchema = t.Array(
  t.Intersect([AccountWithRestoreAccessSchema, t.Unknown()]),
)

export const LongSchema = t.Integer({ maximum: 9007199254740991 })

export const RestorableNodeTypeListSchema = t.Array(t.Intersect([StringSchema, t.Unknown()]))

export const IntegerOptionalSchema = t.Integer({ maximum: 9007199254740991 })

export const SnapshotSchema = t.Object(
  {
    SnapshotIdentifier: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ClusterIdentifier: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    SnapshotCreateTime: t.Optional(t.Intersect([TStampSchema, t.Unknown()])),
    Status: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Port: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    AvailabilityZone: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ClusterCreateTime: t.Optional(t.Intersect([TStampSchema, t.Unknown()])),
    MasterUsername: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ClusterVersion: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    EngineFullVersion: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    SnapshotType: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    NodeType: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    NumberOfNodes: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    DBName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    VpcId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Encrypted: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    KmsKeyId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    EncryptedWithHSM: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    AccountsWithRestoreAccess: t.Optional(
      t.Intersect([AccountsWithRestoreAccessListSchema, t.Unknown()]),
    ),
    OwnerAccount: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    TotalBackupSizeInMegaBytes: t.Optional(t.Intersect([DoubleSchema, t.Unknown()])),
    ActualIncrementalBackupSizeInMegaBytes: t.Optional(t.Intersect([DoubleSchema, t.Unknown()])),
    BackupProgressInMegaBytes: t.Optional(t.Intersect([DoubleSchema, t.Unknown()])),
    CurrentBackupRateInMegaBytesPerSecond: t.Optional(t.Intersect([DoubleSchema, t.Unknown()])),
    EstimatedSecondsToCompletion: t.Optional(t.Intersect([LongSchema, t.Unknown()])),
    ElapsedTimeInSeconds: t.Optional(t.Intersect([LongSchema, t.Unknown()])),
    SourceRegion: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
    RestorableNodeTypes: t.Optional(t.Intersect([RestorableNodeTypeListSchema, t.Unknown()])),
    EnhancedVpcRouting: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    MaintenanceTrackName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ManualSnapshotRetentionPeriod: t.Optional(t.Intersect([IntegerOptionalSchema, t.Unknown()])),
    ManualSnapshotRemainingDays: t.Optional(t.Intersect([IntegerOptionalSchema, t.Unknown()])),
    SnapshotRetentionStartTime: t.Optional(t.Intersect([TStampSchema, t.Unknown()])),
  },
  { description: 'Describes a snapshot.' },
)

export const AuthorizeSnapshotAccessResultSchema = t.Object({
  Snapshot: t.Optional(SnapshotSchema),
})

export const ClusterSnapshotNotFoundFaultSchema = t.Unknown()

export const DependentServiceRequestThrottlingFaultSchema = t.Unknown()

export const InvalidClusterSnapshotStateFaultSchema = t.Unknown()

export const LimitExceededFaultSchema = t.Unknown()

export const SnapshotIdentifierListSchema = t.Array(t.Intersect([StringSchema, t.Unknown()]))

export const SnapshotErrorMessageSchema = t.Object(
  {
    SnapshotIdentifier: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    SnapshotClusterIdentifier: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    FailureCode: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    FailureReason: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'Describes the errors returned by a snapshot.' },
)

export const BatchSnapshotOperationErrorListSchema = t.Array(
  t.Intersect([SnapshotErrorMessageSchema, t.Unknown()]),
)

export const BatchDeleteClusterSnapshotsResultSchema = t.Object({
  Resources: t.Optional(t.Intersect([SnapshotIdentifierListSchema, t.Unknown()])),
  Errors: t.Optional(t.Intersect([BatchSnapshotOperationErrorListSchema, t.Unknown()])),
})

export const DeleteClusterSnapshotMessageSchema = t.Object(
  {
    SnapshotIdentifier: t.Intersect([StringSchema, t.Unknown()]),
    SnapshotClusterIdentifier: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { title: 'DeleteClusterSnapshotMessage', description: '<p/>' },
)

export const BatchDeleteRequestSizeExceededFaultSchema = t.Unknown()

export const BatchSnapshotOperationErrorsSchema = t.Array(
  t.Intersect([SnapshotErrorMessageSchema, t.Unknown()]),
)

export const BatchModifyClusterSnapshotsOutputMessageSchema = t.Object({
  Resources: t.Optional(t.Intersect([SnapshotIdentifierListSchema, t.Unknown()])),
  Errors: t.Optional(t.Intersect([BatchSnapshotOperationErrorsSchema, t.Unknown()])),
})

export const InvalidRetentionPeriodFaultSchema = t.Unknown()

export const BatchModifyClusterSnapshotsLimitExceededFaultSchema = t.Unknown()

export const ImportTablesCompletedSchema = t.Array(StringSchema)

export const ImportTablesInProgressSchema = t.Array(StringSchema)

export const ImportTablesNotStartedSchema = t.Array(StringSchema)

export const DoubleOptionalSchema = t.Number({ format: 'double' })

export const LongOptionalSchema = t.Integer({ maximum: 9007199254740991 })

export const ResizeProgressMessageSchema = t.Object(
  {
    TargetNodeType: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    TargetNumberOfNodes: t.Optional(t.Intersect([IntegerOptionalSchema, t.Unknown()])),
    TargetClusterType: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Status: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ImportTablesCompleted: t.Optional(t.Intersect([ImportTablesCompletedSchema, t.Unknown()])),
    ImportTablesInProgress: t.Optional(t.Intersect([ImportTablesInProgressSchema, t.Unknown()])),
    ImportTablesNotStarted: t.Optional(t.Intersect([ImportTablesNotStartedSchema, t.Unknown()])),
    AvgResizeRateInMegaBytesPerSecond: t.Optional(t.Intersect([DoubleOptionalSchema, t.Unknown()])),
    TotalResizeDataInMegaBytes: t.Optional(t.Intersect([LongOptionalSchema, t.Unknown()])),
    ProgressInMegaBytes: t.Optional(t.Intersect([LongOptionalSchema, t.Unknown()])),
    ElapsedTimeInSeconds: t.Optional(t.Intersect([LongOptionalSchema, t.Unknown()])),
    EstimatedTimeToCompletionInSeconds: t.Optional(t.Intersect([LongOptionalSchema, t.Unknown()])),
    ResizeType: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Message: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    TargetEncryptionType: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    DataTransferProgressPercent: t.Optional(t.Intersect([DoubleOptionalSchema, t.Unknown()])),
  },
  { description: 'Describes the result of a cluster resize operation.' },
)

export const ResizeNotFoundFaultSchema = t.Unknown()

export const CopyClusterSnapshotResultSchema = t.Object({ Snapshot: t.Optional(SnapshotSchema) })

export const ClusterSnapshotAlreadyExistsFaultSchema = t.Unknown()

export const ClusterSnapshotQuotaExceededFaultSchema = t.Unknown()

export const AuthenticationProfileNameStringSchema = t.String({
  pattern: '^[a-zA-Z0-9\\-]+$',
  maxLength: 63,
})

export const CreateAuthenticationProfileResultSchema = t.Object({
  AuthenticationProfileName: t.Optional(
    t.Intersect([AuthenticationProfileNameStringSchema, t.Unknown()]),
  ),
  AuthenticationProfileContent: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const AuthenticationProfileAlreadyExistsFaultSchema = t.Unknown()

export const AuthenticationProfileQuotaExceededFaultSchema = t.Unknown()

export const InvalidAuthenticationProfileRequestFaultSchema = t.Unknown()

export const NetworkInterfaceSchema = t.Object(
  {
    NetworkInterfaceId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    SubnetId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    PrivateIpAddress: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    AvailabilityZone: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'Describes a network interface. ' },
)

export const NetworkInterfaceListSchema = t.Array(
  t.Intersect([NetworkInterfaceSchema, t.Unknown()]),
)

export const VpcEndpointSchema = t.Object(
  {
    VpcEndpointId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    VpcId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    NetworkInterfaces: t.Optional(t.Intersect([NetworkInterfaceListSchema, t.Unknown()])),
  },
  {
    description:
      'The connection endpoint for connecting to an Amazon Redshift cluster through the proxy.',
  },
)

export const VpcEndpointsListSchema = t.Array(t.Intersect([VpcEndpointSchema, t.Unknown()]))

export const EndpointSchema = t.Object(
  {
    Address: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Port: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    VpcEndpoints: t.Optional(t.Intersect([VpcEndpointsListSchema, t.Unknown()])),
  },
  { description: 'Describes a connection endpoint.' },
)

export const ClusterSecurityGroupMembershipSchema = t.Object(
  {
    ClusterSecurityGroupName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Status: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'Describes a cluster security group.' },
)

export const ClusterSecurityGroupMembershipListSchema = t.Array(
  t.Intersect([ClusterSecurityGroupMembershipSchema, t.Unknown()]),
)

export const VpcSecurityGroupMembershipSchema = t.Object(
  {
    VpcSecurityGroupId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Status: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'Describes the members of a VPC security group.' },
)

export const VpcSecurityGroupMembershipListSchema = t.Array(
  t.Intersect([VpcSecurityGroupMembershipSchema, t.Unknown()]),
)

export const ClusterParameterStatusSchema = t.Object(
  {
    ParameterName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ParameterApplyStatus: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ParameterApplyErrorDescription: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'Describes the status of a parameter group.' },
)

export const ClusterParameterStatusListSchema = t.Array(ClusterParameterStatusSchema)

export const ClusterParameterGroupStatusSchema = t.Object(
  {
    ParameterGroupName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ParameterApplyStatus: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ClusterParameterStatusList: t.Optional(
      t.Intersect([ClusterParameterStatusListSchema, t.Unknown()]),
    ),
  },
  { description: 'Describes the status of a parameter group.' },
)

export const ClusterParameterGroupStatusListSchema = t.Array(
  t.Intersect([ClusterParameterGroupStatusSchema, t.Unknown()]),
)

export const BooleanOptionalSchema = t.Boolean()

export const PendingModifiedValuesSchema = t.Object(
  {
    MasterUserPassword: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    NodeType: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    NumberOfNodes: t.Optional(t.Intersect([IntegerOptionalSchema, t.Unknown()])),
    ClusterType: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ClusterVersion: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    AutomatedSnapshotRetentionPeriod: t.Optional(t.Intersect([IntegerOptionalSchema, t.Unknown()])),
    ClusterIdentifier: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    PubliclyAccessible: t.Optional(t.Intersect([BooleanOptionalSchema, t.Unknown()])),
    EnhancedVpcRouting: t.Optional(t.Intersect([BooleanOptionalSchema, t.Unknown()])),
    MaintenanceTrackName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    EncryptionType: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  {
    description:
      'Describes cluster attributes that are in a pending state. A change to one or more the attributes was requested and is in progress or will be applied.',
  },
)

export const RestoreStatusSchema = t.Object(
  {
    Status: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    CurrentRestoreRateInMegaBytesPerSecond: t.Optional(t.Intersect([DoubleSchema, t.Unknown()])),
    SnapshotSizeInMegaBytes: t.Optional(t.Intersect([LongSchema, t.Unknown()])),
    ProgressInMegaBytes: t.Optional(t.Intersect([LongSchema, t.Unknown()])),
    ElapsedTimeInSeconds: t.Optional(t.Intersect([LongSchema, t.Unknown()])),
    EstimatedTimeToCompletionInSeconds: t.Optional(t.Intersect([LongSchema, t.Unknown()])),
  },
  {
    description:
      'Describes the status of a cluster restore action. Returns null if the cluster was not created by restoring a snapshot.',
  },
)

export const DataTransferProgressSchema = t.Object(
  {
    Status: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    CurrentRateInMegaBytesPerSecond: t.Optional(t.Intersect([DoubleOptionalSchema, t.Unknown()])),
    TotalDataInMegaBytes: t.Optional(t.Intersect([LongSchema, t.Unknown()])),
    DataTransferredInMegaBytes: t.Optional(t.Intersect([LongSchema, t.Unknown()])),
    EstimatedTimeToCompletionInSeconds: t.Optional(t.Intersect([LongOptionalSchema, t.Unknown()])),
    ElapsedTimeInSeconds: t.Optional(t.Intersect([LongOptionalSchema, t.Unknown()])),
  },
  {
    description:
      'Describes the status of a cluster while it is in the process of resizing with an incremental resize.',
  },
)

export const HsmStatusSchema = t.Object(
  {
    HsmClientCertificateIdentifier: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    HsmConfigurationIdentifier: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Status: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'Describes the status of changes to HSM settings.' },
)

export const ClusterSnapshotCopyStatusSchema = t.Object(
  {
    DestinationRegion: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    RetentionPeriod: t.Optional(t.Intersect([LongSchema, t.Unknown()])),
    ManualSnapshotRetentionPeriod: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    SnapshotCopyGrantName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  {
    description:
      'Returns the destination region and retention period that are configured for cross-region snapshot copy.',
  },
)

export const ClusterNodeSchema = t.Object(
  {
    NodeRole: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    PrivateIPAddress: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    PublicIPAddress: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'The identifier of a node in a cluster.' },
)

export const ClusterNodesListSchema = t.Array(ClusterNodeSchema)

export const ElasticIpStatusSchema = t.Object(
  {
    ElasticIp: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Status: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'Describes the status of the elastic IP (EIP) address.' },
)

export const ClusterIamRoleSchema = t.Object(
  {
    IamRoleArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ApplyStatus: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  {
    description:
      'An Identity and Access Management (IAM) role that can be used by the associated Amazon Redshift cluster to access other Amazon Web Services services.',
  },
)

export const ClusterIamRoleListSchema = t.Array(t.Intersect([ClusterIamRoleSchema, t.Unknown()]))

export const PendingActionsListSchema = t.Array(StringSchema)

export const DeferredMaintenanceWindowSchema = t.Object(
  {
    DeferMaintenanceIdentifier: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    DeferMaintenanceStartTime: t.Optional(t.Intersect([TStampSchema, t.Unknown()])),
    DeferMaintenanceEndTime: t.Optional(t.Intersect([TStampSchema, t.Unknown()])),
  },
  { description: 'Describes a deferred maintenance window' },
)

export const DeferredMaintenanceWindowsListSchema = t.Array(
  t.Intersect([DeferredMaintenanceWindowSchema, t.Unknown()]),
)

export const ScheduleStateSchema = t.UnionEnum(['MODIFYING', 'ACTIVE', 'FAILED'], {
  default: undefined,
})

export const ResizeInfoSchema = t.Object(
  {
    ResizeType: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    AllowCancelResize: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  { description: 'Describes a resize operation.' },
)

export const AquaStatusSchema = t.UnionEnum(['enabled', 'disabled', 'applying'], {
  default: undefined,
})

export const AquaConfigurationStatusSchema = t.UnionEnum(['enabled', 'disabled', 'auto'], {
  default: undefined,
})

export const AquaConfigurationSchema = t.Object(
  {
    AquaStatus: t.Optional(t.Intersect([AquaStatusSchema, t.Unknown()])),
    AquaConfigurationStatus: t.Optional(t.Intersect([AquaConfigurationStatusSchema, t.Unknown()])),
  },
  {
    description:
      'The operation that uses this structure is retired. Amazon Redshift automatically determines whether to use AQUA (Advanced Query Accelerator).',
  },
)

export const ReservedNodeExchangeStatusTypeSchema = t.UnionEnum(
  ['REQUESTED', 'PENDING', 'IN_PROGRESS', 'RETRYING', 'SUCCEEDED', 'FAILED'],
  { default: undefined },
)

export const ReservedNodeExchangeStatusSchema = t.Object(
  {
    ReservedNodeExchangeRequestId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Status: t.Optional(t.Intersect([ReservedNodeExchangeStatusTypeSchema, t.Unknown()])),
    RequestTime: t.Optional(t.Intersect([TStampSchema, t.Unknown()])),
    SourceReservedNodeId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    SourceReservedNodeType: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    SourceReservedNodeCount: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    TargetReservedNodeOfferingId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    TargetReservedNodeType: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    TargetReservedNodeCount: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
  },
  {
    description:
      'Reserved-node status details, such as the source reserved-node identifier, the target reserved-node identifier, the node type, the node count, and other details.',
  },
)

export const ClusterSchema = t.Object(
  {
    ClusterIdentifier: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    NodeType: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ClusterStatus: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ClusterAvailabilityStatus: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ModifyStatus: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    MasterUsername: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    DBName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Endpoint: t.Optional(t.Intersect([EndpointSchema, t.Unknown()])),
    ClusterCreateTime: t.Optional(t.Intersect([TStampSchema, t.Unknown()])),
    AutomatedSnapshotRetentionPeriod: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    ManualSnapshotRetentionPeriod: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    ClusterSecurityGroups: t.Optional(
      t.Intersect([ClusterSecurityGroupMembershipListSchema, t.Unknown()]),
    ),
    VpcSecurityGroups: t.Optional(t.Intersect([VpcSecurityGroupMembershipListSchema, t.Unknown()])),
    ClusterParameterGroups: t.Optional(
      t.Intersect([ClusterParameterGroupStatusListSchema, t.Unknown()]),
    ),
    ClusterSubnetGroupName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    VpcId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    AvailabilityZone: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    PreferredMaintenanceWindow: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    PendingModifiedValues: t.Optional(t.Intersect([PendingModifiedValuesSchema, t.Unknown()])),
    ClusterVersion: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    AllowVersionUpgrade: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    NumberOfNodes: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    PubliclyAccessible: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    Encrypted: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    RestoreStatus: t.Optional(t.Intersect([RestoreStatusSchema, t.Unknown()])),
    DataTransferProgress: t.Optional(t.Intersect([DataTransferProgressSchema, t.Unknown()])),
    HsmStatus: t.Optional(t.Intersect([HsmStatusSchema, t.Unknown()])),
    ClusterSnapshotCopyStatus: t.Optional(
      t.Intersect([ClusterSnapshotCopyStatusSchema, t.Unknown()]),
    ),
    ClusterPublicKey: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ClusterNodes: t.Optional(t.Intersect([ClusterNodesListSchema, t.Unknown()])),
    ElasticIpStatus: t.Optional(t.Intersect([ElasticIpStatusSchema, t.Unknown()])),
    ClusterRevisionNumber: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
    KmsKeyId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    EnhancedVpcRouting: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    IamRoles: t.Optional(t.Intersect([ClusterIamRoleListSchema, t.Unknown()])),
    PendingActions: t.Optional(t.Intersect([PendingActionsListSchema, t.Unknown()])),
    MaintenanceTrackName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ElasticResizeNumberOfNodeOptions: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    DeferredMaintenanceWindows: t.Optional(
      t.Intersect([DeferredMaintenanceWindowsListSchema, t.Unknown()]),
    ),
    SnapshotScheduleIdentifier: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    SnapshotScheduleState: t.Optional(t.Intersect([ScheduleStateSchema, t.Unknown()])),
    ExpectedNextSnapshotScheduleTime: t.Optional(t.Intersect([TStampSchema, t.Unknown()])),
    ExpectedNextSnapshotScheduleTimeStatus: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    NextMaintenanceWindowStartTime: t.Optional(t.Intersect([TStampSchema, t.Unknown()])),
    ResizeInfo: t.Optional(t.Intersect([ResizeInfoSchema, t.Unknown()])),
    AvailabilityZoneRelocationStatus: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ClusterNamespaceArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    TotalStorageCapacityInMegaBytes: t.Optional(t.Intersect([LongOptionalSchema, t.Unknown()])),
    AquaConfiguration: t.Optional(t.Intersect([AquaConfigurationSchema, t.Unknown()])),
    DefaultIamRoleArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ReservedNodeExchangeStatus: t.Optional(
      t.Intersect([ReservedNodeExchangeStatusSchema, t.Unknown()]),
    ),
  },
  { description: 'Describes a cluster.' },
)

export const CreateClusterResultSchema = t.Object({ Cluster: t.Optional(ClusterSchema) })

export const ClusterAlreadyExistsFaultSchema = t.Unknown()

export const InsufficientClusterCapacityFaultSchema = t.Unknown()

export const ClusterParameterGroupNotFoundFaultSchema = t.Unknown()

export const ClusterQuotaExceededFaultSchema = t.Unknown()

export const NumberOfNodesQuotaExceededFaultSchema = t.Unknown()

export const NumberOfNodesPerClusterLimitExceededFaultSchema = t.Unknown()

export const ClusterSubnetGroupNotFoundFaultSchema = t.Unknown()

export const InvalidVPCNetworkStateFaultSchema = t.Unknown()

export const InvalidClusterSubnetGroupStateFaultSchema = t.Unknown()

export const InvalidSubnetSchema = t.Unknown()

export const UnauthorizedOperationSchema = t.Unknown()

export const HsmClientCertificateNotFoundFaultSchema = t.Unknown()

export const HsmConfigurationNotFoundFaultSchema = t.Unknown()

export const InvalidElasticIpFaultSchema = t.Unknown()

export const TagLimitExceededFaultSchema = t.Unknown()

export const InvalidTagFaultSchema = t.Unknown()

export const InvalidClusterTrackFaultSchema = t.Unknown()

export const SnapshotScheduleNotFoundFaultSchema = t.Unknown()

export const ClusterParameterGroupSchema = t.Object(
  {
    ParameterGroupName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ParameterGroupFamily: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Description: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
  },
  { description: 'Describes a parameter group.' },
)

export const CreateClusterParameterGroupResultSchema = t.Object({
  ClusterParameterGroup: t.Optional(ClusterParameterGroupSchema),
})

export const ClusterParameterGroupQuotaExceededFaultSchema = t.Unknown()

export const ClusterParameterGroupAlreadyExistsFaultSchema = t.Unknown()

export const CreateClusterSecurityGroupResultSchema = t.Object({
  ClusterSecurityGroup: t.Optional(ClusterSecurityGroupSchema),
})

export const ClusterSecurityGroupAlreadyExistsFaultSchema = t.Unknown()

export const ClusterSecurityGroupQuotaExceededFaultSchema = t.Unknown()

export const CreateClusterSnapshotResultSchema = t.Object({ Snapshot: t.Optional(SnapshotSchema) })

export const SupportedPlatformSchema = t.Object(
  { Name: t.Optional(t.Intersect([StringSchema, t.Unknown()])) },
  { description: 'A list of supported platforms for orderable clusters.' },
)

export const SupportedPlatformsListSchema = t.Array(
  t.Intersect([SupportedPlatformSchema, t.Unknown()]),
)

export const AvailabilityZoneSchema = t.Object(
  {
    Name: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    SupportedPlatforms: t.Optional(t.Intersect([SupportedPlatformsListSchema, t.Unknown()])),
  },
  { description: 'Describes an availability zone.' },
)

export const SubnetSchema = t.Object(
  {
    SubnetIdentifier: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    SubnetAvailabilityZone: t.Optional(t.Intersect([AvailabilityZoneSchema, t.Unknown()])),
    SubnetStatus: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'Describes a subnet.' },
)

export const SubnetListSchema = t.Array(t.Intersect([SubnetSchema, t.Unknown()]))

export const ClusterSubnetGroupSchema = t.Object(
  {
    ClusterSubnetGroupName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Description: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    VpcId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    SubnetGroupStatus: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Subnets: t.Optional(t.Intersect([SubnetListSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
  },
  { description: 'Describes a subnet group.' },
)

export const CreateClusterSubnetGroupResultSchema = t.Object({
  ClusterSubnetGroup: t.Optional(ClusterSubnetGroupSchema),
})

export const ClusterSubnetGroupAlreadyExistsFaultSchema = t.Unknown()

export const ClusterSubnetGroupQuotaExceededFaultSchema = t.Unknown()

export const ClusterSubnetQuotaExceededFaultSchema = t.Unknown()

export const EndpointAccessSchema = t.Object(
  {
    ClusterIdentifier: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ResourceOwner: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    SubnetGroupName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    EndpointStatus: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    EndpointName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    EndpointCreateTime: t.Optional(t.Intersect([TStampSchema, t.Unknown()])),
    Port: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    Address: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    VpcSecurityGroups: t.Optional(t.Intersect([VpcSecurityGroupMembershipListSchema, t.Unknown()])),
    VpcEndpoint: t.Optional(VpcEndpointSchema),
  },
  { description: 'Describes a Redshift-managed VPC endpoint.' },
)

export const AccessToClusterDeniedFaultSchema = t.Unknown()

export const EndpointsPerClusterLimitExceededFaultSchema = t.Unknown()

export const EndpointsPerAuthorizationLimitExceededFaultSchema = t.Unknown()

export const EndpointAlreadyExistsFaultSchema = t.Unknown()

export const SourceIdsListSchema = t.Array(t.Intersect([StringSchema, t.Unknown()]))

export const EventCategoriesListSchema = t.Array(t.Intersect([StringSchema, t.Unknown()]))

export const EventSubscriptionSchema = t.Object(
  {
    CustomerAwsId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    CustSubscriptionId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    SnsTopicArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Status: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    SubscriptionCreationTime: t.Optional(t.Intersect([TStampSchema, t.Unknown()])),
    SourceType: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    SourceIdsList: t.Optional(t.Intersect([SourceIdsListSchema, t.Unknown()])),
    EventCategoriesList: t.Optional(t.Intersect([EventCategoriesListSchema, t.Unknown()])),
    Severity: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Enabled: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
  },
  { description: 'Describes event subscriptions.' },
)

export const CreateEventSubscriptionResultSchema = t.Object({
  EventSubscription: t.Optional(EventSubscriptionSchema),
})

export const EventSubscriptionQuotaExceededFaultSchema = t.Unknown()

export const SubscriptionAlreadyExistFaultSchema = t.Unknown()

export const SNSInvalidTopicFaultSchema = t.Unknown()

export const SNSNoAuthorizationFaultSchema = t.Unknown()

export const SNSTopicArnNotFoundFaultSchema = t.Unknown()

export const SubscriptionEventIdNotFoundFaultSchema = t.Unknown()

export const SubscriptionCategoryNotFoundFaultSchema = t.Unknown()

export const SubscriptionSeverityNotFoundFaultSchema = t.Unknown()

export const SourceNotFoundFaultSchema = t.Unknown()

export const HsmClientCertificateSchema = t.Object(
  {
    HsmClientCertificateIdentifier: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    HsmClientCertificatePublicKey: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
  },
  {
    description:
      'Returns information about an HSM client certificate. The certificate is stored in a secure Hardware Storage Module (HSM), and used by the Amazon Redshift cluster to encrypt data files.',
  },
)

export const CreateHsmClientCertificateResultSchema = t.Object({
  HsmClientCertificate: t.Optional(HsmClientCertificateSchema),
})

export const HsmClientCertificateAlreadyExistsFaultSchema = t.Unknown()

export const HsmClientCertificateQuotaExceededFaultSchema = t.Unknown()

export const HsmConfigurationSchema = t.Object(
  {
    HsmConfigurationIdentifier: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Description: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    HsmIpAddress: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    HsmPartitionName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
  },
  {
    description:
      'Returns information about an HSM configuration, which is an object that describes to Amazon Redshift clusters the information they require to connect to an HSM where they can store database encryption keys.',
  },
)

export const CreateHsmConfigurationResultSchema = t.Object({
  HsmConfiguration: t.Optional(HsmConfigurationSchema),
})

export const HsmConfigurationAlreadyExistsFaultSchema = t.Unknown()

export const HsmConfigurationQuotaExceededFaultSchema = t.Unknown()

export const ResizeClusterMessageSchema = t.Object(
  {
    ClusterIdentifier: t.Intersect([StringSchema, t.Unknown()]),
    ClusterType: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    NodeType: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    NumberOfNodes: t.Optional(t.Intersect([IntegerOptionalSchema, t.Unknown()])),
    Classic: t.Optional(t.Intersect([BooleanOptionalSchema, t.Unknown()])),
    ReservedNodeId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    TargetReservedNodeOfferingId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  {
    title: 'ResizeClusterMessage',
    description:
      'Describes a resize cluster operation. For example, a scheduled action to run the <code>ResizeCluster</code> API operation. ',
  },
)

export const PauseClusterMessageSchema = t.Object(
  { ClusterIdentifier: t.Intersect([StringSchema, t.Unknown()]) },
  {
    title: 'PauseClusterMessage',
    description:
      'Describes a pause cluster operation. For example, a scheduled action to run the <code>PauseCluster</code> API operation. ',
  },
)

export const ResumeClusterMessageSchema = t.Object(
  { ClusterIdentifier: t.Intersect([StringSchema, t.Unknown()]) },
  {
    title: 'ResumeClusterMessage',
    description:
      'Describes a resume cluster operation. For example, a scheduled action to run the <code>ResumeCluster</code> API operation. ',
  },
)

export const ScheduledActionTypeSchema = t.Object(
  {
    ResizeCluster: t.Optional(t.Intersect([ResizeClusterMessageSchema, t.Unknown()])),
    PauseCluster: t.Optional(t.Intersect([PauseClusterMessageSchema, t.Unknown()])),
    ResumeCluster: t.Optional(t.Intersect([ResumeClusterMessageSchema, t.Unknown()])),
  },
  {
    description:
      'The action type that specifies an Amazon Redshift API operation that is supported by the Amazon Redshift scheduler. ',
  },
)

export const ScheduledActionStateSchema = t.UnionEnum(['ACTIVE', 'DISABLED'], {
  default: undefined,
})

export const ScheduledActionTimeListSchema = t.Array(t.Intersect([TStampSchema, t.Unknown()]))

export const ScheduledActionSchema = t.Object(
  {
    ScheduledActionName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    TargetAction: t.Optional(t.Intersect([ScheduledActionTypeSchema, t.Unknown()])),
    Schedule: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    IamRole: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ScheduledActionDescription: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    State: t.Optional(t.Intersect([ScheduledActionStateSchema, t.Unknown()])),
    NextInvocations: t.Optional(t.Intersect([ScheduledActionTimeListSchema, t.Unknown()])),
    StartTime: t.Optional(t.Intersect([TStampSchema, t.Unknown()])),
    EndTime: t.Optional(t.Intersect([TStampSchema, t.Unknown()])),
  },
  {
    description:
      'Describes a scheduled action. You can use a scheduled action to trigger some Amazon Redshift API operations on a schedule. For information about which API operations can be scheduled, see <a>ScheduledActionType</a>. ',
  },
)

export const ScheduledActionAlreadyExistsFaultSchema = t.Unknown()

export const ScheduledActionQuotaExceededFaultSchema = t.Unknown()

export const ScheduledActionTypeUnsupportedFaultSchema = t.Unknown()

export const InvalidScheduleFaultSchema = t.Unknown()

export const InvalidScheduledActionFaultSchema = t.Unknown()

export const SnapshotCopyGrantSchema = t.Object(
  {
    SnapshotCopyGrantName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    KmsKeyId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
  },
  {
    description:
      '<p>The snapshot copy grant that grants Amazon Redshift permission to encrypt copied snapshots with the specified encrypted symmetric key from Amazon Web Services KMS in the destination region.</p> <p> For more information about managing snapshot copy grants, go to <a href="https://docs.aws.amazon.com/redshift/latest/mgmt/working-with-db-encryption.html">Amazon Redshift Database Encryption</a> in the <i>Amazon Redshift Cluster Management Guide</i>. </p>',
  },
)

export const CreateSnapshotCopyGrantResultSchema = t.Object({
  SnapshotCopyGrant: t.Optional(SnapshotCopyGrantSchema),
})

export const SnapshotCopyGrantAlreadyExistsFaultSchema = t.Unknown()

export const SnapshotCopyGrantQuotaExceededFaultSchema = t.Unknown()

export const ScheduleDefinitionListSchema = t.Array(t.Intersect([StringSchema, t.Unknown()]))

export const ScheduledSnapshotTimeListSchema = t.Array(t.Intersect([TStampSchema, t.Unknown()]))

export const ClusterAssociatedToScheduleSchema = t.Object(
  {
    ClusterIdentifier: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ScheduleAssociationState: t.Optional(t.Intersect([ScheduleStateSchema, t.Unknown()])),
  },
  { description: '<p/>' },
)

export const AssociatedClusterListSchema = t.Array(
  t.Intersect([ClusterAssociatedToScheduleSchema, t.Unknown()]),
)

export const SnapshotScheduleSchema = t.Object(
  {
    ScheduleDefinitions: t.Optional(t.Intersect([ScheduleDefinitionListSchema, t.Unknown()])),
    ScheduleIdentifier: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ScheduleDescription: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
    NextInvocations: t.Optional(t.Intersect([ScheduledSnapshotTimeListSchema, t.Unknown()])),
    AssociatedClusterCount: t.Optional(t.Intersect([IntegerOptionalSchema, t.Unknown()])),
    AssociatedClusters: t.Optional(t.Intersect([AssociatedClusterListSchema, t.Unknown()])),
  },
  {
    description:
      'Describes a snapshot schedule. You can set a regular interval for creating snapshots of a cluster. You can also schedule snapshots for specific dates. ',
  },
)

export const SnapshotScheduleAlreadyExistsFaultSchema = t.Unknown()

export const SnapshotScheduleQuotaExceededFaultSchema = t.Unknown()

export const ScheduleDefinitionTypeUnsupportedFaultSchema = t.Unknown()

export const ResourceNotFoundFaultSchema = t.Unknown()

export const UsageLimitFeatureTypeSchema = t.UnionEnum(
  ['spectrum', 'concurrency-scaling', 'cross-region-datasharing'],
  { default: undefined },
)

export const UsageLimitLimitTypeSchema = t.UnionEnum(['time', 'data-scanned'], {
  default: undefined,
})

export const UsageLimitPeriodSchema = t.UnionEnum(['daily', 'weekly', 'monthly'], {
  default: undefined,
})

export const UsageLimitBreachActionSchema = t.UnionEnum(['log', 'emit-metric', 'disable'], {
  default: undefined,
})

export const UsageLimitSchema = t.Object(
  {
    UsageLimitId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ClusterIdentifier: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    FeatureType: t.Optional(t.Intersect([UsageLimitFeatureTypeSchema, t.Unknown()])),
    LimitType: t.Optional(t.Intersect([UsageLimitLimitTypeSchema, t.Unknown()])),
    Amount: t.Optional(t.Intersect([LongSchema, t.Unknown()])),
    Period: t.Optional(t.Intersect([UsageLimitPeriodSchema, t.Unknown()])),
    BreachAction: t.Optional(t.Intersect([UsageLimitBreachActionSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
  },
  { description: 'Describes a usage limit object for a cluster. ' },
)

export const UsageLimitAlreadyExistsFaultSchema = t.Unknown()

export const InvalidUsageLimitFaultSchema = t.Unknown()

export const DeleteAuthenticationProfileResultSchema = t.Object({
  AuthenticationProfileName: t.Optional(
    t.Intersect([AuthenticationProfileNameStringSchema, t.Unknown()]),
  ),
})

export const AuthenticationProfileNotFoundFaultSchema = t.Unknown()

export const DeleteClusterResultSchema = t.Object({ Cluster: t.Optional(ClusterSchema) })

export const InvalidClusterParameterGroupStateFaultSchema = t.Unknown()

export const DeleteClusterSnapshotResultSchema = t.Object({ Snapshot: t.Optional(SnapshotSchema) })

export const InvalidClusterSubnetStateFaultSchema = t.Unknown()

export const InvalidEndpointStateFaultSchema = t.Unknown()

export const EndpointNotFoundFaultSchema = t.Unknown()

export const SubscriptionNotFoundFaultSchema = t.Unknown()

export const InvalidSubscriptionStateFaultSchema = t.Unknown()

export const InvalidHsmClientCertificateStateFaultSchema = t.Unknown()

export const InvalidHsmConfigurationStateFaultSchema = t.Unknown()

export const ScheduledActionNotFoundFaultSchema = t.Unknown()

export const InvalidSnapshotCopyGrantStateFaultSchema = t.Unknown()

export const SnapshotCopyGrantNotFoundFaultSchema = t.Unknown()

export const InvalidClusterSnapshotScheduleStateFaultSchema = t.Unknown()

export const UsageLimitNotFoundFaultSchema = t.Unknown()

export const AttributeValueTargetSchema = t.Object(
  { AttributeValue: t.Optional(t.Intersect([StringSchema, t.Unknown()])) },
  { description: 'Describes an attribute value.' },
)

export const AttributeValueListSchema = t.Array(
  t.Intersect([AttributeValueTargetSchema, t.Unknown()]),
)

export const AccountAttributeSchema = t.Object(
  {
    AttributeName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    AttributeValues: t.Optional(t.Intersect([AttributeValueListSchema, t.Unknown()])),
  },
  { description: 'A name value pair that describes an aspect of an account. ' },
)

export const AttributeListSchema = t.Array(t.Intersect([AccountAttributeSchema, t.Unknown()]))

export const AccountAttributeListSchema = t.Object({
  AccountAttributes: t.Optional(t.Intersect([AttributeListSchema, t.Unknown()])),
})

export const AuthenticationProfileSchema = t.Object(
  {
    AuthenticationProfileName: t.Optional(
      t.Intersect([AuthenticationProfileNameStringSchema, t.Unknown()]),
    ),
    AuthenticationProfileContent: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'Describes an authentication profile.' },
)

export const AuthenticationProfileListSchema = t.Array(AuthenticationProfileSchema)

export const DescribeAuthenticationProfilesResultSchema = t.Object({
  AuthenticationProfiles: t.Optional(t.Intersect([AuthenticationProfileListSchema, t.Unknown()])),
})

export const RevisionTargetSchema = t.Object(
  {
    DatabaseRevision: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Description: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    DatabaseRevisionReleaseDate: t.Optional(t.Intersect([TStampSchema, t.Unknown()])),
  },
  { description: 'Describes a <code>RevisionTarget</code>.' },
)

export const RevisionTargetsListSchema = t.Array(t.Intersect([RevisionTargetSchema, t.Unknown()]))

export const ClusterDbRevisionSchema = t.Object(
  {
    ClusterIdentifier: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    CurrentDatabaseRevision: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    DatabaseRevisionReleaseDate: t.Optional(t.Intersect([TStampSchema, t.Unknown()])),
    RevisionTargets: t.Optional(t.Intersect([RevisionTargetsListSchema, t.Unknown()])),
  },
  { description: 'Describes a <code>ClusterDbRevision</code>.' },
)

export const ClusterDbRevisionsListSchema = t.Array(
  t.Intersect([ClusterDbRevisionSchema, t.Unknown()]),
)

export const ClusterDbRevisionsMessageSchema = t.Object({
  Marker: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  ClusterDbRevisions: t.Optional(t.Intersect([ClusterDbRevisionsListSchema, t.Unknown()])),
})

export const ParameterGroupListSchema = t.Array(
  t.Intersect([ClusterParameterGroupSchema, t.Unknown()]),
)

export const ClusterParameterGroupsMessageSchema = t.Object(
  {
    Marker: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ParameterGroups: t.Optional(t.Intersect([ParameterGroupListSchema, t.Unknown()])),
  },
  { description: 'Contains the output from the <a>DescribeClusterParameterGroups</a> action. ' },
)

export const ParameterApplyTypeSchema = t.UnionEnum(['static', 'dynamic'], { default: undefined })

export const ParameterSchema = t.Object(
  {
    ParameterName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ParameterValue: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Description: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Source: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    DataType: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    AllowedValues: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ApplyType: t.Optional(t.Intersect([ParameterApplyTypeSchema, t.Unknown()])),
    IsModifiable: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    MinimumEngineVersion: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'Describes a parameter in a cluster parameter group.' },
)

export const ParametersListSchema = t.Array(t.Intersect([ParameterSchema, t.Unknown()]))

export const ClusterParameterGroupDetailsSchema = t.Object(
  {
    Parameters: t.Optional(t.Intersect([ParametersListSchema, t.Unknown()])),
    Marker: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'Contains the output from the <a>DescribeClusterParameters</a> action. ' },
)

export const ClusterSecurityGroupsSchema = t.Array(
  t.Intersect([ClusterSecurityGroupSchema, t.Unknown()]),
)

export const ClusterSecurityGroupMessageSchema = t.Object(
  {
    Marker: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ClusterSecurityGroups: t.Optional(t.Intersect([ClusterSecurityGroupsSchema, t.Unknown()])),
  },
  { description: '<p/>' },
)

export const SnapshotListSchema = t.Array(t.Intersect([SnapshotSchema, t.Unknown()]))

export const SnapshotMessageSchema = t.Object(
  {
    Marker: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Snapshots: t.Optional(t.Intersect([SnapshotListSchema, t.Unknown()])),
  },
  { description: 'Contains the output from the <a>DescribeClusterSnapshots</a> action. ' },
)

export const SnapshotAttributeToSortBySchema = t.UnionEnum(
  ['SOURCE_TYPE', 'TOTAL_SIZE', 'CREATE_TIME'],
  { default: undefined },
)

export const SortByOrderSchema = t.UnionEnum(['ASC', 'DESC'], { default: undefined })

export const SnapshotSortingEntitySchema = t.Object(
  {
    Attribute: t.Intersect([SnapshotAttributeToSortBySchema, t.Unknown()]),
    SortOrder: t.Optional(t.Intersect([SortByOrderSchema, t.Unknown()])),
  },
  { description: 'Describes a sorting entity' },
)

export const ClusterSubnetGroupsSchema = t.Array(
  t.Intersect([ClusterSubnetGroupSchema, t.Unknown()]),
)

export const ClusterSubnetGroupMessageSchema = t.Object(
  {
    Marker: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ClusterSubnetGroups: t.Optional(t.Intersect([ClusterSubnetGroupsSchema, t.Unknown()])),
  },
  { description: 'Contains the output from the <a>DescribeClusterSubnetGroups</a> action. ' },
)

export const SupportedOperationSchema = t.Object(
  { OperationName: t.Optional(t.Intersect([StringSchema, t.Unknown()])) },
  { description: 'Describes the operations that are allowed on a maintenance track.' },
)

export const SupportedOperationListSchema = t.Array(
  t.Intersect([SupportedOperationSchema, t.Unknown()]),
)

export const UpdateTargetSchema = t.Object(
  {
    MaintenanceTrackName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    DatabaseVersion: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    SupportedOperations: t.Optional(t.Intersect([SupportedOperationListSchema, t.Unknown()])),
  },
  { description: 'A maintenance track that you can switch the current track to.' },
)

export const EligibleTracksToUpdateListSchema = t.Array(
  t.Intersect([UpdateTargetSchema, t.Unknown()]),
)

export const MaintenanceTrackSchema = t.Object(
  {
    MaintenanceTrackName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    DatabaseVersion: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    UpdateTargets: t.Optional(t.Intersect([EligibleTracksToUpdateListSchema, t.Unknown()])),
  },
  {
    description:
      'Defines a maintenance track that determines which Amazon Redshift version to apply during a maintenance window. If the value for <code>MaintenanceTrack</code> is <code>current</code>, the cluster is updated to the most recently certified maintenance release. If the value is <code>trailing</code>, the cluster is updated to the previously certified maintenance release. ',
  },
)

export const TrackListSchema = t.Array(t.Intersect([MaintenanceTrackSchema, t.Unknown()]))

export const TrackListMessageSchema = t.Object({
  MaintenanceTracks: t.Optional(t.Intersect([TrackListSchema, t.Unknown()])),
  Marker: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const ClusterVersionSchema = t.Object(
  {
    ClusterVersion: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ClusterParameterGroupFamily: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Description: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  {
    description:
      'Describes a cluster version, including the parameter group family and description of the version.',
  },
)

export const ClusterVersionListSchema = t.Array(t.Intersect([ClusterVersionSchema, t.Unknown()]))

export const ClusterVersionsMessageSchema = t.Object(
  {
    Marker: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ClusterVersions: t.Optional(t.Intersect([ClusterVersionListSchema, t.Unknown()])),
  },
  { description: 'Contains the output from the <a>DescribeClusterVersions</a> action. ' },
)

export const ClusterListSchema = t.Array(t.Intersect([ClusterSchema, t.Unknown()]))

export const ClustersMessageSchema = t.Object(
  {
    Marker: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Clusters: t.Optional(t.Intersect([ClusterListSchema, t.Unknown()])),
  },
  { description: 'Contains the output from the <a>DescribeClusters</a> action. ' },
)

export const DataShareListSchema = t.Array(DataShareSchema)

export const DescribeDataSharesResultSchema = t.Object({
  DataShares: t.Optional(t.Intersect([DataShareListSchema, t.Unknown()])),
  Marker: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const DescribeDataSharesForConsumerResultSchema = t.Object({
  DataShares: t.Optional(t.Intersect([DataShareListSchema, t.Unknown()])),
  Marker: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const DescribeDataSharesForProducerResultSchema = t.Object({
  DataShares: t.Optional(t.Intersect([DataShareListSchema, t.Unknown()])),
  Marker: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const DefaultClusterParametersSchema = t.Object(
  {
    ParameterGroupFamily: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Marker: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Parameters: t.Optional(t.Intersect([ParametersListSchema, t.Unknown()])),
  },
  { description: 'Describes the default cluster parameters for a parameter group family.' },
)

export const DescribeDefaultClusterParametersResultSchema = t.Object({
  DefaultClusterParameters: t.Optional(DefaultClusterParametersSchema),
})

export const EndpointAccessesSchema = t.Array(EndpointAccessSchema)

export const EndpointAccessListSchema = t.Object({
  EndpointAccessList: t.Optional(t.Intersect([EndpointAccessesSchema, t.Unknown()])),
  Marker: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const EndpointAuthorizationsSchema = t.Array(EndpointAuthorizationSchema)

export const EndpointAuthorizationListSchema = t.Object({
  EndpointAuthorizationList: t.Optional(t.Intersect([EndpointAuthorizationsSchema, t.Unknown()])),
  Marker: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const EventInfoMapSchema = t.Object(
  {
    EventId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    EventCategories: t.Optional(t.Intersect([EventCategoriesListSchema, t.Unknown()])),
    EventDescription: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Severity: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'Describes event information.' },
)

export const EventInfoMapListSchema = t.Array(t.Intersect([EventInfoMapSchema, t.Unknown()]))

export const EventCategoriesMapSchema = t.Object(
  {
    SourceType: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Events: t.Optional(t.Intersect([EventInfoMapListSchema, t.Unknown()])),
  },
  { description: 'Describes event categories.' },
)

export const EventCategoriesMapListSchema = t.Array(
  t.Intersect([EventCategoriesMapSchema, t.Unknown()]),
)

export const EventCategoriesMessageSchema = t.Object(
  { EventCategoriesMapList: t.Optional(t.Intersect([EventCategoriesMapListSchema, t.Unknown()])) },
  { description: '<p/>' },
)

export const EventSubscriptionsListSchema = t.Array(
  t.Intersect([EventSubscriptionSchema, t.Unknown()]),
)

export const EventSubscriptionsMessageSchema = t.Object(
  {
    Marker: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    EventSubscriptionsList: t.Optional(t.Intersect([EventSubscriptionsListSchema, t.Unknown()])),
  },
  { description: '<p/>' },
)

export const SourceTypeSchema = t.UnionEnum(
  [
    'cluster',
    'cluster-parameter-group',
    'cluster-security-group',
    'cluster-snapshot',
    'scheduled-action',
  ],
  { default: undefined },
)

export const EventSchema = t.Object(
  {
    SourceIdentifier: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    SourceType: t.Optional(t.Intersect([SourceTypeSchema, t.Unknown()])),
    Message: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    EventCategories: t.Optional(t.Intersect([EventCategoriesListSchema, t.Unknown()])),
    Severity: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Date: t.Optional(t.Intersect([TStampSchema, t.Unknown()])),
    EventId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'Describes an event.' },
)

export const EventListSchema = t.Array(t.Intersect([EventSchema, t.Unknown()]))

export const EventsMessageSchema = t.Object(
  {
    Marker: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Events: t.Optional(t.Intersect([EventListSchema, t.Unknown()])),
  },
  { description: '<p/>' },
)

export const HsmClientCertificateListSchema = t.Array(
  t.Intersect([HsmClientCertificateSchema, t.Unknown()]),
)

export const HsmClientCertificateMessageSchema = t.Object(
  {
    Marker: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    HsmClientCertificates: t.Optional(t.Intersect([HsmClientCertificateListSchema, t.Unknown()])),
  },
  { description: '<p/>' },
)

export const HsmConfigurationListSchema = t.Array(
  t.Intersect([HsmConfigurationSchema, t.Unknown()]),
)

export const HsmConfigurationMessageSchema = t.Object(
  {
    Marker: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    HsmConfigurations: t.Optional(t.Intersect([HsmConfigurationListSchema, t.Unknown()])),
  },
  { description: '<p/>' },
)

export const LogDestinationTypeSchema = t.UnionEnum(['s3', 'cloudwatch'], { default: undefined })

export const LogTypeListSchema = t.Array(StringSchema)

export const LoggingStatusSchema = t.Object(
  {
    LoggingEnabled: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    BucketName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    S3KeyPrefix: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    LastSuccessfulDeliveryTime: t.Optional(t.Intersect([TStampSchema, t.Unknown()])),
    LastFailureTime: t.Optional(t.Intersect([TStampSchema, t.Unknown()])),
    LastFailureMessage: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    LogDestinationType: t.Optional(t.Intersect([LogDestinationTypeSchema, t.Unknown()])),
    LogExports: t.Optional(t.Intersect([LogTypeListSchema, t.Unknown()])),
  },
  { description: 'Describes the status of logging for a cluster.' },
)

export const ModeSchema = t.UnionEnum(['standard', 'high-performance'], { default: undefined })

export const NodeConfigurationOptionSchema = t.Object(
  {
    NodeType: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    NumberOfNodes: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    EstimatedDiskUtilizationPercent: t.Optional(t.Intersect([DoubleOptionalSchema, t.Unknown()])),
    Mode: t.Optional(t.Intersect([ModeSchema, t.Unknown()])),
  },
  { description: 'A list of node configurations.' },
)

export const NodeConfigurationOptionListSchema = t.Array(
  t.Intersect([NodeConfigurationOptionSchema, t.Unknown()]),
)

export const NodeConfigurationOptionsMessageSchema = t.Object({
  NodeConfigurationOptionList: t.Optional(
    t.Intersect([NodeConfigurationOptionListSchema, t.Unknown()]),
  ),
  Marker: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const NodeConfigurationOptionsFilterNameSchema = t.UnionEnum(
  ['NodeType', 'NumberOfNodes', 'EstimatedDiskUtilizationPercent', 'Mode'],
  { default: undefined },
)

export const OperatorTypeSchema = t.UnionEnum(['eq', 'lt', 'gt', 'le', 'ge', 'in', 'between'], {
  default: undefined,
})

export const ValueStringListSchema = t.Array(t.Intersect([StringSchema, t.Unknown()]))

export const NodeConfigurationOptionsFilterSchema = t.Object(
  {
    Name: t.Optional(t.Intersect([NodeConfigurationOptionsFilterNameSchema, t.Unknown()])),
    Operator: t.Optional(t.Intersect([OperatorTypeSchema, t.Unknown()])),
    Values: t.Optional(t.Intersect([ValueStringListSchema, t.Unknown()])),
  },
  { description: 'A set of elements to filter the returned node configurations.' },
)

export const AccessToSnapshotDeniedFaultSchema = t.Unknown()

export const AvailabilityZoneListSchema = t.Array(
  t.Intersect([AvailabilityZoneSchema, t.Unknown()]),
)

export const OrderableClusterOptionSchema = t.Object(
  {
    ClusterVersion: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ClusterType: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    NodeType: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    AvailabilityZones: t.Optional(t.Intersect([AvailabilityZoneListSchema, t.Unknown()])),
  },
  { description: 'Describes an orderable cluster option.' },
)

export const OrderableClusterOptionsListSchema = t.Array(
  t.Intersect([OrderableClusterOptionSchema, t.Unknown()]),
)

export const OrderableClusterOptionsMessageSchema = t.Object(
  {
    OrderableClusterOptions: t.Optional(
      t.Intersect([OrderableClusterOptionsListSchema, t.Unknown()]),
    ),
    Marker: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'Contains the output from the <a>DescribeOrderableClusterOptions</a> action. ' },
)

export const PartnerIntegrationStatusSchema = t.UnionEnum(
  ['Active', 'Inactive', 'RuntimeFailure', 'ConnectionFailure'],
  { default: undefined },
)

export const PartnerIntegrationStatusMessageSchema = t.String({
  pattern: '^[\\x20-\\x7E]+$',
  maxLength: 262144,
})

export const PartnerIntegrationInfoSchema = t.Object(
  {
    DatabaseName: t.Optional(t.Intersect([PartnerIntegrationDatabaseNameSchema, t.Unknown()])),
    PartnerName: t.Optional(t.Intersect([PartnerIntegrationPartnerNameSchema, t.Unknown()])),
    Status: t.Optional(t.Intersect([PartnerIntegrationStatusSchema, t.Unknown()])),
    StatusMessage: t.Optional(t.Intersect([PartnerIntegrationStatusMessageSchema, t.Unknown()])),
    CreatedAt: t.Optional(t.Intersect([TStampSchema, t.Unknown()])),
    UpdatedAt: t.Optional(t.Intersect([TStampSchema, t.Unknown()])),
  },
  { description: 'Describes a partner integration.' },
)

export const PartnerIntegrationInfoListSchema = t.Array(
  t.Intersect([PartnerIntegrationInfoSchema, t.Unknown()]),
)

export const DescribePartnersOutputMessageSchema = t.Object({
  PartnerIntegrationInfoList: t.Optional(
    t.Intersect([PartnerIntegrationInfoListSchema, t.Unknown()]),
  ),
})

export const ReservedNodeExchangeStatusListSchema = t.Array(
  t.Intersect([ReservedNodeExchangeStatusSchema, t.Unknown()]),
)

export const DescribeReservedNodeExchangeStatusOutputMessageSchema = t.Object({
  ReservedNodeExchangeStatusDetails: t.Optional(
    t.Intersect([ReservedNodeExchangeStatusListSchema, t.Unknown()]),
  ),
  Marker: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const ReservedNodeExchangeNotFoundFaultSchema = t.Unknown()

export const ReservedNodeOfferingSchema = t.Object(
  {
    ReservedNodeOfferingId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    NodeType: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Duration: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    FixedPrice: t.Optional(t.Intersect([DoubleSchema, t.Unknown()])),
    UsagePrice: t.Optional(t.Intersect([DoubleSchema, t.Unknown()])),
    CurrencyCode: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    OfferingType: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    RecurringCharges: t.Optional(t.Intersect([RecurringChargeListSchema, t.Unknown()])),
    ReservedNodeOfferingType: t.Optional(
      t.Intersect([ReservedNodeOfferingTypeSchema, t.Unknown()]),
    ),
  },
  { description: 'Describes a reserved node offering.' },
)

export const ReservedNodeOfferingListSchema = t.Array(
  t.Intersect([ReservedNodeOfferingSchema, t.Unknown()]),
)

export const ReservedNodeOfferingsMessageSchema = t.Object(
  {
    Marker: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ReservedNodeOfferings: t.Optional(t.Intersect([ReservedNodeOfferingListSchema, t.Unknown()])),
  },
  { description: '<p/>' },
)

export const ReservedNodeListSchema = t.Array(t.Intersect([ReservedNodeSchema, t.Unknown()]))

export const ReservedNodesMessageSchema = t.Object(
  {
    Marker: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ReservedNodes: t.Optional(t.Intersect([ReservedNodeListSchema, t.Unknown()])),
  },
  { description: '<p/>' },
)

export const ScheduledActionListSchema = t.Array(t.Intersect([ScheduledActionSchema, t.Unknown()]))

export const ScheduledActionsMessageSchema = t.Object({
  Marker: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  ScheduledActions: t.Optional(t.Intersect([ScheduledActionListSchema, t.Unknown()])),
})

export const ScheduledActionFilterNameSchema = t.UnionEnum(['cluster-identifier', 'iam-role'], {
  default: undefined,
})

export const ScheduledActionFilterSchema = t.Object(
  {
    Name: t.Intersect([ScheduledActionFilterNameSchema, t.Unknown()]),
    Values: t.Intersect([ValueStringListSchema, t.Unknown()]),
  },
  { description: 'A set of elements to filter the returned scheduled actions. ' },
)

export const SnapshotCopyGrantListSchema = t.Array(
  t.Intersect([SnapshotCopyGrantSchema, t.Unknown()]),
)

export const SnapshotCopyGrantMessageSchema = t.Object(
  {
    Marker: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    SnapshotCopyGrants: t.Optional(t.Intersect([SnapshotCopyGrantListSchema, t.Unknown()])),
  },
  { description: '<p/>' },
)

export const SnapshotScheduleListSchema = t.Array(
  t.Intersect([SnapshotScheduleSchema, t.Unknown()]),
)

export const DescribeSnapshotSchedulesOutputMessageSchema = t.Object({
  SnapshotSchedules: t.Optional(t.Intersect([SnapshotScheduleListSchema, t.Unknown()])),
  Marker: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const CustomerStorageMessageSchema = t.Object({
  TotalBackupSizeInMegaBytes: t.Optional(t.Intersect([DoubleSchema, t.Unknown()])),
  TotalProvisionedStorageInMegaBytes: t.Optional(t.Intersect([DoubleSchema, t.Unknown()])),
})

export const TableRestoreStatusTypeSchema = t.UnionEnum(
  ['PENDING', 'IN_PROGRESS', 'SUCCEEDED', 'FAILED', 'CANCELED'],
  { default: undefined },
)

export const TableRestoreStatusSchema = t.Object(
  {
    TableRestoreRequestId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Status: t.Optional(t.Intersect([TableRestoreStatusTypeSchema, t.Unknown()])),
    Message: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    RequestTime: t.Optional(t.Intersect([TStampSchema, t.Unknown()])),
    ProgressInMegaBytes: t.Optional(t.Intersect([LongOptionalSchema, t.Unknown()])),
    TotalDataInMegaBytes: t.Optional(t.Intersect([LongOptionalSchema, t.Unknown()])),
    ClusterIdentifier: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    SnapshotIdentifier: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    SourceDatabaseName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    SourceSchemaName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    SourceTableName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    TargetDatabaseName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    TargetSchemaName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    NewTableName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'Describes the status of a <a>RestoreTableFromClusterSnapshot</a> operation.' },
)

export const TableRestoreStatusListSchema = t.Array(
  t.Intersect([TableRestoreStatusSchema, t.Unknown()]),
)

export const TableRestoreStatusMessageSchema = t.Object(
  {
    TableRestoreStatusDetails: t.Optional(t.Intersect([TableRestoreStatusListSchema, t.Unknown()])),
    Marker: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: '<p/>' },
)

export const TableRestoreNotFoundFaultSchema = t.Unknown()

export const TaggedResourceSchema = t.Object(
  {
    Tag: t.Optional(t.Intersect([TagSchema, t.Unknown()])),
    ResourceName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ResourceType: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'A tag and its associated resource.' },
)

export const TaggedResourceListSchema = t.Array(t.Intersect([TaggedResourceSchema, t.Unknown()]))

export const TaggedResourceListMessageSchema = t.Object(
  {
    TaggedResources: t.Optional(t.Intersect([TaggedResourceListSchema, t.Unknown()])),
    Marker: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: '<p/>' },
)

export const UsageLimitsSchema = t.Array(UsageLimitSchema)

export const UsageLimitListSchema = t.Object({
  UsageLimits: t.Optional(t.Intersect([UsageLimitsSchema, t.Unknown()])),
  Marker: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const DisableSnapshotCopyResultSchema = t.Object({ Cluster: t.Optional(ClusterSchema) })

export const SnapshotCopyAlreadyDisabledFaultSchema = t.Unknown()

export const BucketNotFoundFaultSchema = t.Unknown()

export const InsufficientS3BucketPolicyFaultSchema = t.Unknown()

export const InvalidS3KeyPrefixFaultSchema = t.Unknown()

export const InvalidS3BucketNameFaultSchema = t.Unknown()

export const EnableSnapshotCopyResultSchema = t.Object({ Cluster: t.Optional(ClusterSchema) })

export const IncompatibleOrderableOptionsSchema = t.Unknown()

export const CopyToRegionDisabledFaultSchema = t.Unknown()

export const SnapshotCopyAlreadyEnabledFaultSchema = t.Unknown()

export const UnknownSnapshotCopyRegionFaultSchema = t.Unknown()

export const SensitiveStringSchema = t.String()

export const ClusterCredentialsSchema = t.Object(
  {
    DbUser: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    DbPassword: t.Optional(t.Intersect([SensitiveStringSchema, t.Unknown()])),
    Expiration: t.Optional(t.Intersect([TStampSchema, t.Unknown()])),
  },
  {
    description:
      'Temporary credentials with authorization to log on to an Amazon Redshift database. ',
  },
)

export const ClusterExtendedCredentialsSchema = t.Object({
  DbUser: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  DbPassword: t.Optional(t.Intersect([SensitiveStringSchema, t.Unknown()])),
  Expiration: t.Optional(t.Intersect([TStampSchema, t.Unknown()])),
  NextRefreshTime: t.Optional(t.Intersect([TStampSchema, t.Unknown()])),
})

export const ReservedNodeConfigurationOptionSchema = t.Object(
  {
    SourceReservedNode: t.Optional(ReservedNodeSchema),
    TargetReservedNodeCount: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    TargetReservedNodeOffering: t.Optional(ReservedNodeOfferingSchema),
  },
  {
    description:
      "Details for a reserved-node exchange. Examples include the node type for a reserved node, the price for a node, the node's state, and other details.",
  },
)

export const ReservedNodeConfigurationOptionListSchema = t.Array(
  t.Intersect([ReservedNodeConfigurationOptionSchema, t.Unknown()]),
)

export const GetReservedNodeExchangeConfigurationOptionsOutputMessageSchema = t.Object({
  Marker: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  ReservedNodeConfigurationOptionList: t.Optional(
    t.Intersect([ReservedNodeConfigurationOptionListSchema, t.Unknown()]),
  ),
})

export const GetReservedNodeExchangeOfferingsOutputMessageSchema = t.Object({
  Marker: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  ReservedNodeOfferings: t.Optional(t.Intersect([ReservedNodeOfferingListSchema, t.Unknown()])),
})

export const ModifyAquaOutputMessageSchema = t.Object({
  AquaConfiguration: t.Optional(t.Intersect([AquaConfigurationSchema, t.Unknown()])),
})

export const ModifyAuthenticationProfileResultSchema = t.Object({
  AuthenticationProfileName: t.Optional(
    t.Intersect([AuthenticationProfileNameStringSchema, t.Unknown()]),
  ),
  AuthenticationProfileContent: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const ModifyClusterResultSchema = t.Object({ Cluster: t.Optional(ClusterSchema) })

export const UnsupportedOptionFaultSchema = t.Unknown()

export const TableLimitExceededFaultSchema = t.Unknown()

export const ModifyClusterDbRevisionResultSchema = t.Object({ Cluster: t.Optional(ClusterSchema) })

export const ClusterOnLatestRevisionFaultSchema = t.Unknown()

export const ModifyClusterIamRolesResultSchema = t.Object({ Cluster: t.Optional(ClusterSchema) })

export const ModifyClusterMaintenanceResultSchema = t.Object({ Cluster: t.Optional(ClusterSchema) })

export const ClusterParameterGroupNameMessageSchema = t.Object(
  {
    ParameterGroupName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ParameterGroupStatus: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: '<p/>' },
)

export const ModifyClusterSnapshotResultSchema = t.Object({ Snapshot: t.Optional(SnapshotSchema) })

export const ModifyClusterSubnetGroupResultSchema = t.Object({
  ClusterSubnetGroup: t.Optional(ClusterSubnetGroupSchema),
})

export const SubnetAlreadyInUseSchema = t.Unknown()

export const ModifyEventSubscriptionResultSchema = t.Object({
  EventSubscription: t.Optional(EventSubscriptionSchema),
})

export const ModifySnapshotCopyRetentionPeriodResultSchema = t.Object({
  Cluster: t.Optional(ClusterSchema),
})

export const SnapshotCopyDisabledFaultSchema = t.Unknown()

export const SnapshotScheduleUpdateInProgressFaultSchema = t.Unknown()

export const PauseClusterResultSchema = t.Object({ Cluster: t.Optional(ClusterSchema) })

export const PurchaseReservedNodeOfferingResultSchema = t.Object({
  ReservedNode: t.Optional(ReservedNodeSchema),
})

export const ReservedNodeQuotaExceededFaultSchema = t.Unknown()

export const RebootClusterResultSchema = t.Object({ Cluster: t.Optional(ClusterSchema) })

export const ResizeClusterResultSchema = t.Object({ Cluster: t.Optional(ClusterSchema) })

export const RestoreFromClusterSnapshotResultSchema = t.Object({
  Cluster: t.Optional(ClusterSchema),
})

export const InvalidRestoreFaultSchema = t.Unknown()

export const RestoreTableFromClusterSnapshotResultSchema = t.Object({
  TableRestoreStatus: t.Optional(TableRestoreStatusSchema),
})

export const InProgressTableRestoreQuotaExceededFaultSchema = t.Unknown()

export const InvalidTableRestoreArgumentFaultSchema = t.Unknown()

export const ResumeClusterResultSchema = t.Object({ Cluster: t.Optional(ClusterSchema) })

export const RevokeClusterSecurityGroupIngressResultSchema = t.Object({
  ClusterSecurityGroup: t.Optional(ClusterSecurityGroupSchema),
})

export const AuthorizationNotFoundFaultSchema = t.Unknown()

export const EndpointAuthorizationNotFoundFaultSchema = t.Unknown()

export const RevokeSnapshotAccessResultSchema = t.Object({ Snapshot: t.Optional(SnapshotSchema) })

export const RotateEncryptionKeyResultSchema = t.Object({ Cluster: t.Optional(ClusterSchema) })

export const AcceptReservedNodeExchangeInputMessageSchema = t.Object(
  {
    ReservedNodeId: t.Intersect([StringSchema, t.Unknown()]),
    TargetReservedNodeOfferingId: t.Intersect([StringSchema, t.Unknown()]),
  },
  { title: 'AcceptReservedNodeExchangeInputMessage' },
)

export const ActionTypeSchema = t.UnionEnum(
  ['restore-cluster', 'recommend-node-config', 'resize-cluster'],
  { default: undefined },
)

export const AssociateDataShareConsumerMessageSchema = t.Object(
  {
    DataShareArn: t.Intersect([StringSchema, t.Unknown()]),
    AssociateEntireAccount: t.Optional(t.Intersect([BooleanOptionalSchema, t.Unknown()])),
    ConsumerArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ConsumerRegion: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { title: 'AssociateDataShareConsumerMessage' },
)

export const AttributeNameListSchema = t.Array(t.Intersect([StringSchema, t.Unknown()]))

export const AuthorizeClusterSecurityGroupIngressMessageSchema = t.Object(
  {
    ClusterSecurityGroupName: t.Intersect([StringSchema, t.Unknown()]),
    CIDRIP: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    EC2SecurityGroupName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    EC2SecurityGroupOwnerId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { title: 'AuthorizeClusterSecurityGroupIngressMessage', description: '<p/>' },
)

export const AuthorizeDataShareMessageSchema = t.Object(
  {
    DataShareArn: t.Intersect([StringSchema, t.Unknown()]),
    ConsumerIdentifier: t.Intersect([StringSchema, t.Unknown()]),
  },
  { title: 'AuthorizeDataShareMessage' },
)

export const AuthorizeEndpointAccessMessageSchema = t.Object(
  {
    ClusterIdentifier: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Account: t.Intersect([StringSchema, t.Unknown()]),
    VpcIds: t.Optional(t.Intersect([VpcIdentifierListSchema, t.Unknown()])),
  },
  { title: 'AuthorizeEndpointAccessMessage' },
)

export const AuthorizeSnapshotAccessMessageSchema = t.Object(
  {
    SnapshotIdentifier: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    SnapshotArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    SnapshotClusterIdentifier: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    AccountWithRestoreAccess: t.Intersect([StringSchema, t.Unknown()]),
  },
  { title: 'AuthorizeSnapshotAccessMessage', description: '<p/>' },
)

export const DeleteClusterSnapshotMessageListSchema = t.Array(
  t.Intersect([DeleteClusterSnapshotMessageSchema, t.Unknown()]),
)

export const BatchDeleteClusterSnapshotsRequestSchema = t.Object(
  { Identifiers: t.Intersect([DeleteClusterSnapshotMessageListSchema, t.Unknown()]) },
  { title: 'BatchDeleteClusterSnapshotsRequest' },
)

export const BatchModifyClusterSnapshotsMessageSchema = t.Object(
  {
    SnapshotIdentifierList: t.Intersect([SnapshotIdentifierListSchema, t.Unknown()]),
    ManualSnapshotRetentionPeriod: t.Optional(t.Intersect([IntegerOptionalSchema, t.Unknown()])),
    Force: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  { title: 'BatchModifyClusterSnapshotsMessage' },
)

export const CancelResizeMessageSchema = t.Object(
  { ClusterIdentifier: t.Intersect([StringSchema, t.Unknown()]) },
  { title: 'CancelResizeMessage' },
)

export const ClusterSecurityGroupNameListSchema = t.Array(t.Intersect([StringSchema, t.Unknown()]))

export const CopyClusterSnapshotMessageSchema = t.Object(
  {
    SourceSnapshotIdentifier: t.Intersect([StringSchema, t.Unknown()]),
    SourceSnapshotClusterIdentifier: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    TargetSnapshotIdentifier: t.Intersect([StringSchema, t.Unknown()]),
    ManualSnapshotRetentionPeriod: t.Optional(t.Intersect([IntegerOptionalSchema, t.Unknown()])),
  },
  { title: 'CopyClusterSnapshotMessage', description: '<p/>' },
)

export const CreateAuthenticationProfileMessageSchema = t.Object(
  {
    AuthenticationProfileName: t.Intersect([AuthenticationProfileNameStringSchema, t.Unknown()]),
    AuthenticationProfileContent: t.Intersect([StringSchema, t.Unknown()]),
  },
  { title: 'CreateAuthenticationProfileMessage' },
)

export const VpcSecurityGroupIdListSchema = t.Array(t.Intersect([StringSchema, t.Unknown()]))

export const IamRoleArnListSchema = t.Array(t.Intersect([StringSchema, t.Unknown()]))

export const CreateClusterMessageSchema = t.Object(
  {
    DBName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ClusterIdentifier: t.Intersect([StringSchema, t.Unknown()]),
    ClusterType: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    NodeType: t.Intersect([StringSchema, t.Unknown()]),
    MasterUsername: t.Intersect([StringSchema, t.Unknown()]),
    MasterUserPassword: t.Intersect([StringSchema, t.Unknown()]),
    ClusterSecurityGroups: t.Optional(
      t.Intersect([ClusterSecurityGroupNameListSchema, t.Unknown()]),
    ),
    VpcSecurityGroupIds: t.Optional(t.Intersect([VpcSecurityGroupIdListSchema, t.Unknown()])),
    ClusterSubnetGroupName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    AvailabilityZone: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    PreferredMaintenanceWindow: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ClusterParameterGroupName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    AutomatedSnapshotRetentionPeriod: t.Optional(t.Intersect([IntegerOptionalSchema, t.Unknown()])),
    ManualSnapshotRetentionPeriod: t.Optional(t.Intersect([IntegerOptionalSchema, t.Unknown()])),
    Port: t.Optional(t.Intersect([IntegerOptionalSchema, t.Unknown()])),
    ClusterVersion: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    AllowVersionUpgrade: t.Optional(t.Intersect([BooleanOptionalSchema, t.Unknown()])),
    NumberOfNodes: t.Optional(t.Intersect([IntegerOptionalSchema, t.Unknown()])),
    PubliclyAccessible: t.Optional(t.Intersect([BooleanOptionalSchema, t.Unknown()])),
    Encrypted: t.Optional(t.Intersect([BooleanOptionalSchema, t.Unknown()])),
    HsmClientCertificateIdentifier: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    HsmConfigurationIdentifier: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ElasticIp: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
    KmsKeyId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    EnhancedVpcRouting: t.Optional(t.Intersect([BooleanOptionalSchema, t.Unknown()])),
    AdditionalInfo: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    IamRoles: t.Optional(t.Intersect([IamRoleArnListSchema, t.Unknown()])),
    MaintenanceTrackName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    SnapshotScheduleIdentifier: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    AvailabilityZoneRelocation: t.Optional(t.Intersect([BooleanOptionalSchema, t.Unknown()])),
    AquaConfigurationStatus: t.Optional(t.Intersect([AquaConfigurationStatusSchema, t.Unknown()])),
    DefaultIamRoleArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    LoadSampleData: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { title: 'CreateClusterMessage', description: '<p/>' },
)

export const CreateClusterParameterGroupMessageSchema = t.Object(
  {
    ParameterGroupName: t.Intersect([StringSchema, t.Unknown()]),
    ParameterGroupFamily: t.Intersect([StringSchema, t.Unknown()]),
    Description: t.Intersect([StringSchema, t.Unknown()]),
    Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
  },
  { title: 'CreateClusterParameterGroupMessage', description: '<p/>' },
)

export const CreateClusterSecurityGroupMessageSchema = t.Object(
  {
    ClusterSecurityGroupName: t.Intersect([StringSchema, t.Unknown()]),
    Description: t.Intersect([StringSchema, t.Unknown()]),
    Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
  },
  { title: 'CreateClusterSecurityGroupMessage', description: '<p/>' },
)

export const CreateClusterSnapshotMessageSchema = t.Object(
  {
    SnapshotIdentifier: t.Intersect([StringSchema, t.Unknown()]),
    ClusterIdentifier: t.Intersect([StringSchema, t.Unknown()]),
    ManualSnapshotRetentionPeriod: t.Optional(t.Intersect([IntegerOptionalSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
  },
  { title: 'CreateClusterSnapshotMessage', description: '<p/>' },
)

export const SubnetIdentifierListSchema = t.Array(t.Intersect([StringSchema, t.Unknown()]))

export const CreateClusterSubnetGroupMessageSchema = t.Object(
  {
    ClusterSubnetGroupName: t.Intersect([StringSchema, t.Unknown()]),
    Description: t.Intersect([StringSchema, t.Unknown()]),
    SubnetIds: t.Intersect([SubnetIdentifierListSchema, t.Unknown()]),
    Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
  },
  { title: 'CreateClusterSubnetGroupMessage', description: '<p/>' },
)

export const CreateEndpointAccessMessageSchema = t.Object(
  {
    ClusterIdentifier: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ResourceOwner: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    EndpointName: t.Intersect([StringSchema, t.Unknown()]),
    SubnetGroupName: t.Intersect([StringSchema, t.Unknown()]),
    VpcSecurityGroupIds: t.Optional(t.Intersect([VpcSecurityGroupIdListSchema, t.Unknown()])),
  },
  { title: 'CreateEndpointAccessMessage' },
)

export const CreateEventSubscriptionMessageSchema = t.Object(
  {
    SubscriptionName: t.Intersect([StringSchema, t.Unknown()]),
    SnsTopicArn: t.Intersect([StringSchema, t.Unknown()]),
    SourceType: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    SourceIds: t.Optional(t.Intersect([SourceIdsListSchema, t.Unknown()])),
    EventCategories: t.Optional(t.Intersect([EventCategoriesListSchema, t.Unknown()])),
    Severity: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Enabled: t.Optional(t.Intersect([BooleanOptionalSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
  },
  { title: 'CreateEventSubscriptionMessage', description: '<p/>' },
)

export const CreateHsmClientCertificateMessageSchema = t.Object(
  {
    HsmClientCertificateIdentifier: t.Intersect([StringSchema, t.Unknown()]),
    Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
  },
  { title: 'CreateHsmClientCertificateMessage', description: '<p/>' },
)

export const CreateHsmConfigurationMessageSchema = t.Object(
  {
    HsmConfigurationIdentifier: t.Intersect([StringSchema, t.Unknown()]),
    Description: t.Intersect([StringSchema, t.Unknown()]),
    HsmIpAddress: t.Intersect([StringSchema, t.Unknown()]),
    HsmPartitionName: t.Intersect([StringSchema, t.Unknown()]),
    HsmPartitionPassword: t.Intersect([StringSchema, t.Unknown()]),
    HsmServerPublicCertificate: t.Intersect([StringSchema, t.Unknown()]),
    Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
  },
  { title: 'CreateHsmConfigurationMessage', description: '<p/>' },
)

export const CreateScheduledActionMessageSchema = t.Object(
  {
    ScheduledActionName: t.Intersect([StringSchema, t.Unknown()]),
    TargetAction: t.Intersect([ScheduledActionTypeSchema, t.Unknown()]),
    Schedule: t.Intersect([StringSchema, t.Unknown()]),
    IamRole: t.Intersect([StringSchema, t.Unknown()]),
    ScheduledActionDescription: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    StartTime: t.Optional(t.Intersect([TStampSchema, t.Unknown()])),
    EndTime: t.Optional(t.Intersect([TStampSchema, t.Unknown()])),
    Enable: t.Optional(t.Intersect([BooleanOptionalSchema, t.Unknown()])),
  },
  { title: 'CreateScheduledActionMessage' },
)

export const CreateSnapshotCopyGrantMessageSchema = t.Object(
  {
    SnapshotCopyGrantName: t.Intersect([StringSchema, t.Unknown()]),
    KmsKeyId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
  },
  {
    title: 'CreateSnapshotCopyGrantMessage',
    description: 'The result of the <code>CreateSnapshotCopyGrant</code> action.',
  },
)

export const CreateSnapshotScheduleMessageSchema = t.Object(
  {
    ScheduleDefinitions: t.Optional(t.Intersect([ScheduleDefinitionListSchema, t.Unknown()])),
    ScheduleIdentifier: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ScheduleDescription: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
    DryRun: t.Optional(t.Intersect([BooleanOptionalSchema, t.Unknown()])),
    NextInvocations: t.Optional(t.Intersect([IntegerOptionalSchema, t.Unknown()])),
  },
  { title: 'CreateSnapshotScheduleMessage' },
)

export const CreateTagsMessageSchema = t.Object(
  {
    ResourceName: t.Intersect([StringSchema, t.Unknown()]),
    Tags: t.Intersect([TagListSchema, t.Unknown()]),
  },
  {
    title: 'CreateTagsMessage',
    description: 'Contains the output from the <code>CreateTags</code> action. ',
  },
)

export const CreateUsageLimitMessageSchema = t.Object(
  {
    ClusterIdentifier: t.Intersect([StringSchema, t.Unknown()]),
    FeatureType: t.Intersect([UsageLimitFeatureTypeSchema, t.Unknown()]),
    LimitType: t.Intersect([UsageLimitLimitTypeSchema, t.Unknown()]),
    Amount: t.Intersect([LongSchema, t.Unknown()]),
    Period: t.Optional(t.Intersect([UsageLimitPeriodSchema, t.Unknown()])),
    BreachAction: t.Optional(t.Intersect([UsageLimitBreachActionSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
  },
  { title: 'CreateUsageLimitMessage' },
)

export const DataShareStatusForConsumerSchema = t.UnionEnum(['ACTIVE', 'AVAILABLE'], {
  default: undefined,
})

export const DataShareStatusForProducerSchema = t.UnionEnum(
  ['ACTIVE', 'AUTHORIZED', 'PENDING_AUTHORIZATION', 'DEAUTHORIZED', 'REJECTED'],
  { default: undefined },
)

export const DbGroupListSchema = t.Array(t.Intersect([StringSchema, t.Unknown()]))

export const DeauthorizeDataShareMessageSchema = t.Object(
  {
    DataShareArn: t.Intersect([StringSchema, t.Unknown()]),
    ConsumerIdentifier: t.Intersect([StringSchema, t.Unknown()]),
  },
  { title: 'DeauthorizeDataShareMessage' },
)

export const DeleteAuthenticationProfileMessageSchema = t.Object(
  { AuthenticationProfileName: t.Intersect([AuthenticationProfileNameStringSchema, t.Unknown()]) },
  { title: 'DeleteAuthenticationProfileMessage' },
)

export const DeleteClusterMessageSchema = t.Object(
  {
    ClusterIdentifier: t.Intersect([StringSchema, t.Unknown()]),
    SkipFinalClusterSnapshot: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    FinalClusterSnapshotIdentifier: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    FinalClusterSnapshotRetentionPeriod: t.Optional(
      t.Intersect([IntegerOptionalSchema, t.Unknown()]),
    ),
  },
  { title: 'DeleteClusterMessage', description: '<p/>' },
)

export const DeleteClusterParameterGroupMessageSchema = t.Object(
  { ParameterGroupName: t.Intersect([StringSchema, t.Unknown()]) },
  { title: 'DeleteClusterParameterGroupMessage', description: '<p/>' },
)

export const DeleteClusterSecurityGroupMessageSchema = t.Object(
  { ClusterSecurityGroupName: t.Intersect([StringSchema, t.Unknown()]) },
  { title: 'DeleteClusterSecurityGroupMessage', description: '<p/>' },
)

export const DeleteClusterSubnetGroupMessageSchema = t.Object(
  { ClusterSubnetGroupName: t.Intersect([StringSchema, t.Unknown()]) },
  { title: 'DeleteClusterSubnetGroupMessage', description: '<p/>' },
)

export const DeleteEndpointAccessMessageSchema = t.Object(
  { EndpointName: t.Intersect([StringSchema, t.Unknown()]) },
  { title: 'DeleteEndpointAccessMessage' },
)

export const DeleteEventSubscriptionMessageSchema = t.Object(
  { SubscriptionName: t.Intersect([StringSchema, t.Unknown()]) },
  { title: 'DeleteEventSubscriptionMessage', description: '<p/>' },
)

export const DeleteHsmClientCertificateMessageSchema = t.Object(
  { HsmClientCertificateIdentifier: t.Intersect([StringSchema, t.Unknown()]) },
  { title: 'DeleteHsmClientCertificateMessage', description: '<p/>' },
)

export const DeleteHsmConfigurationMessageSchema = t.Object(
  { HsmConfigurationIdentifier: t.Intersect([StringSchema, t.Unknown()]) },
  { title: 'DeleteHsmConfigurationMessage', description: '<p/>' },
)

export const DeleteScheduledActionMessageSchema = t.Object(
  { ScheduledActionName: t.Intersect([StringSchema, t.Unknown()]) },
  { title: 'DeleteScheduledActionMessage' },
)

export const DeleteSnapshotCopyGrantMessageSchema = t.Object(
  { SnapshotCopyGrantName: t.Intersect([StringSchema, t.Unknown()]) },
  {
    title: 'DeleteSnapshotCopyGrantMessage',
    description: 'The result of the <code>DeleteSnapshotCopyGrant</code> action.',
  },
)

export const DeleteSnapshotScheduleMessageSchema = t.Object(
  { ScheduleIdentifier: t.Intersect([StringSchema, t.Unknown()]) },
  { title: 'DeleteSnapshotScheduleMessage' },
)

export const TagKeyListSchema = t.Array(t.Intersect([StringSchema, t.Unknown()]))

export const DeleteTagsMessageSchema = t.Object(
  {
    ResourceName: t.Intersect([StringSchema, t.Unknown()]),
    TagKeys: t.Intersect([TagKeyListSchema, t.Unknown()]),
  },
  {
    title: 'DeleteTagsMessage',
    description: 'Contains the output from the <code>DeleteTags</code> action. ',
  },
)

export const DeleteUsageLimitMessageSchema = t.Object(
  { UsageLimitId: t.Intersect([StringSchema, t.Unknown()]) },
  { title: 'DeleteUsageLimitMessage' },
)

export const DescribeAccountAttributesMessageSchema = t.Object(
  { AttributeNames: t.Optional(t.Intersect([AttributeNameListSchema, t.Unknown()])) },
  { title: 'DescribeAccountAttributesMessage' },
)

export const DescribeAuthenticationProfilesMessageSchema = t.Object(
  {
    AuthenticationProfileName: t.Optional(
      t.Intersect([AuthenticationProfileNameStringSchema, t.Unknown()]),
    ),
  },
  { title: 'DescribeAuthenticationProfilesMessage' },
)

export const DescribeClusterDbRevisionsMessageSchema = t.Object(
  {
    ClusterIdentifier: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    MaxRecords: t.Optional(t.Intersect([IntegerOptionalSchema, t.Unknown()])),
    Marker: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { title: 'DescribeClusterDbRevisionsMessage' },
)

export const TagValueListSchema = t.Array(t.Intersect([StringSchema, t.Unknown()]))

export const DescribeClusterParameterGroupsMessageSchema = t.Object(
  {
    ParameterGroupName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    MaxRecords: t.Optional(t.Intersect([IntegerOptionalSchema, t.Unknown()])),
    Marker: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    TagKeys: t.Optional(t.Intersect([TagKeyListSchema, t.Unknown()])),
    TagValues: t.Optional(t.Intersect([TagValueListSchema, t.Unknown()])),
  },
  { title: 'DescribeClusterParameterGroupsMessage', description: '<p/>' },
)

export const DescribeClusterParametersMessageSchema = t.Object(
  {
    ParameterGroupName: t.Intersect([StringSchema, t.Unknown()]),
    Source: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    MaxRecords: t.Optional(t.Intersect([IntegerOptionalSchema, t.Unknown()])),
    Marker: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { title: 'DescribeClusterParametersMessage', description: '<p/>' },
)

export const DescribeClusterSecurityGroupsMessageSchema = t.Object(
  {
    ClusterSecurityGroupName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    MaxRecords: t.Optional(t.Intersect([IntegerOptionalSchema, t.Unknown()])),
    Marker: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    TagKeys: t.Optional(t.Intersect([TagKeyListSchema, t.Unknown()])),
    TagValues: t.Optional(t.Intersect([TagValueListSchema, t.Unknown()])),
  },
  { title: 'DescribeClusterSecurityGroupsMessage', description: '<p/>' },
)

export const SnapshotSortingEntityListSchema = t.Array(
  t.Intersect([SnapshotSortingEntitySchema, t.Unknown()]),
)

export const DescribeClusterSnapshotsMessageSchema = t.Object(
  {
    ClusterIdentifier: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    SnapshotIdentifier: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    SnapshotArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    SnapshotType: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    StartTime: t.Optional(t.Intersect([TStampSchema, t.Unknown()])),
    EndTime: t.Optional(t.Intersect([TStampSchema, t.Unknown()])),
    MaxRecords: t.Optional(t.Intersect([IntegerOptionalSchema, t.Unknown()])),
    Marker: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    OwnerAccount: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    TagKeys: t.Optional(t.Intersect([TagKeyListSchema, t.Unknown()])),
    TagValues: t.Optional(t.Intersect([TagValueListSchema, t.Unknown()])),
    ClusterExists: t.Optional(t.Intersect([BooleanOptionalSchema, t.Unknown()])),
    SortingEntities: t.Optional(t.Intersect([SnapshotSortingEntityListSchema, t.Unknown()])),
  },
  { title: 'DescribeClusterSnapshotsMessage', description: '<p/>' },
)

export const DescribeClusterSubnetGroupsMessageSchema = t.Object(
  {
    ClusterSubnetGroupName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    MaxRecords: t.Optional(t.Intersect([IntegerOptionalSchema, t.Unknown()])),
    Marker: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    TagKeys: t.Optional(t.Intersect([TagKeyListSchema, t.Unknown()])),
    TagValues: t.Optional(t.Intersect([TagValueListSchema, t.Unknown()])),
  },
  { title: 'DescribeClusterSubnetGroupsMessage', description: '<p/>' },
)

export const DescribeClusterTracksMessageSchema = t.Object(
  {
    MaintenanceTrackName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    MaxRecords: t.Optional(t.Intersect([IntegerOptionalSchema, t.Unknown()])),
    Marker: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { title: 'DescribeClusterTracksMessage' },
)

export const DescribeClusterVersionsMessageSchema = t.Object(
  {
    ClusterVersion: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ClusterParameterGroupFamily: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    MaxRecords: t.Optional(t.Intersect([IntegerOptionalSchema, t.Unknown()])),
    Marker: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { title: 'DescribeClusterVersionsMessage', description: '<p/>' },
)

export const DescribeClustersMessageSchema = t.Object(
  {
    ClusterIdentifier: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    MaxRecords: t.Optional(t.Intersect([IntegerOptionalSchema, t.Unknown()])),
    Marker: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    TagKeys: t.Optional(t.Intersect([TagKeyListSchema, t.Unknown()])),
    TagValues: t.Optional(t.Intersect([TagValueListSchema, t.Unknown()])),
  },
  { title: 'DescribeClustersMessage', description: '<p/>' },
)

export const DescribeDataSharesForConsumerMessageSchema = t.Object(
  {
    ConsumerArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Status: t.Optional(t.Intersect([DataShareStatusForConsumerSchema, t.Unknown()])),
    MaxRecords: t.Optional(t.Intersect([IntegerOptionalSchema, t.Unknown()])),
    Marker: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { title: 'DescribeDataSharesForConsumerMessage' },
)

export const DescribeDataSharesForProducerMessageSchema = t.Object(
  {
    ProducerArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Status: t.Optional(t.Intersect([DataShareStatusForProducerSchema, t.Unknown()])),
    MaxRecords: t.Optional(t.Intersect([IntegerOptionalSchema, t.Unknown()])),
    Marker: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { title: 'DescribeDataSharesForProducerMessage' },
)

export const DescribeDataSharesMessageSchema = t.Object(
  {
    DataShareArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    MaxRecords: t.Optional(t.Intersect([IntegerOptionalSchema, t.Unknown()])),
    Marker: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { title: 'DescribeDataSharesMessage' },
)

export const DescribeDefaultClusterParametersMessageSchema = t.Object(
  {
    ParameterGroupFamily: t.Intersect([StringSchema, t.Unknown()]),
    MaxRecords: t.Optional(t.Intersect([IntegerOptionalSchema, t.Unknown()])),
    Marker: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { title: 'DescribeDefaultClusterParametersMessage', description: '<p/>' },
)

export const DescribeEndpointAccessMessageSchema = t.Object(
  {
    ClusterIdentifier: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ResourceOwner: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    EndpointName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    VpcId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    MaxRecords: t.Optional(t.Intersect([IntegerOptionalSchema, t.Unknown()])),
    Marker: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { title: 'DescribeEndpointAccessMessage' },
)

export const DescribeEndpointAuthorizationMessageSchema = t.Object(
  {
    ClusterIdentifier: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Account: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Grantee: t.Optional(t.Intersect([BooleanOptionalSchema, t.Unknown()])),
    MaxRecords: t.Optional(t.Intersect([IntegerOptionalSchema, t.Unknown()])),
    Marker: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { title: 'DescribeEndpointAuthorizationMessage' },
)

export const DescribeEventCategoriesMessageSchema = t.Object(
  { SourceType: t.Optional(t.Intersect([StringSchema, t.Unknown()])) },
  { title: 'DescribeEventCategoriesMessage', description: '<p/>' },
)

export const DescribeEventSubscriptionsMessageSchema = t.Object(
  {
    SubscriptionName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    MaxRecords: t.Optional(t.Intersect([IntegerOptionalSchema, t.Unknown()])),
    Marker: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    TagKeys: t.Optional(t.Intersect([TagKeyListSchema, t.Unknown()])),
    TagValues: t.Optional(t.Intersect([TagValueListSchema, t.Unknown()])),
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
    MaxRecords: t.Optional(t.Intersect([IntegerOptionalSchema, t.Unknown()])),
    Marker: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { title: 'DescribeEventsMessage', description: '<p/>' },
)

export const DescribeHsmClientCertificatesMessageSchema = t.Object(
  {
    HsmClientCertificateIdentifier: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    MaxRecords: t.Optional(t.Intersect([IntegerOptionalSchema, t.Unknown()])),
    Marker: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    TagKeys: t.Optional(t.Intersect([TagKeyListSchema, t.Unknown()])),
    TagValues: t.Optional(t.Intersect([TagValueListSchema, t.Unknown()])),
  },
  { title: 'DescribeHsmClientCertificatesMessage', description: '<p/>' },
)

export const DescribeHsmConfigurationsMessageSchema = t.Object(
  {
    HsmConfigurationIdentifier: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    MaxRecords: t.Optional(t.Intersect([IntegerOptionalSchema, t.Unknown()])),
    Marker: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    TagKeys: t.Optional(t.Intersect([TagKeyListSchema, t.Unknown()])),
    TagValues: t.Optional(t.Intersect([TagValueListSchema, t.Unknown()])),
  },
  { title: 'DescribeHsmConfigurationsMessage', description: '<p/>' },
)

export const DescribeLoggingStatusMessageSchema = t.Object(
  { ClusterIdentifier: t.Intersect([StringSchema, t.Unknown()]) },
  { title: 'DescribeLoggingStatusMessage', description: '<p/>' },
)

export const NodeConfigurationOptionsFilterListSchema = t.Array(
  t.Intersect([NodeConfigurationOptionsFilterSchema, t.Unknown()]),
)

export const DescribeNodeConfigurationOptionsMessageSchema = t.Object(
  {
    ActionType: t.Intersect([ActionTypeSchema, t.Unknown()]),
    ClusterIdentifier: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    SnapshotIdentifier: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    SnapshotArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    OwnerAccount: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Filters: t.Optional(t.Intersect([NodeConfigurationOptionsFilterListSchema, t.Unknown()])),
    Marker: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    MaxRecords: t.Optional(t.Intersect([IntegerOptionalSchema, t.Unknown()])),
  },
  { title: 'DescribeNodeConfigurationOptionsMessage' },
)

export const DescribeOrderableClusterOptionsMessageSchema = t.Object(
  {
    ClusterVersion: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    NodeType: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    MaxRecords: t.Optional(t.Intersect([IntegerOptionalSchema, t.Unknown()])),
    Marker: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { title: 'DescribeOrderableClusterOptionsMessage', description: '<p/>' },
)

export const PartnerIntegrationAccountIdSchema = t.String({
  pattern: '^[0-9]+$',
  minLength: 12,
  maxLength: 12,
})

export const PartnerIntegrationClusterIdentifierSchema = t.String({
  pattern: '^[a-zA-Z0-9\\-]+$',
  maxLength: 63,
})

export const DescribePartnersInputMessageSchema = t.Object(
  {
    AccountId: t.Intersect([PartnerIntegrationAccountIdSchema, t.Unknown()]),
    ClusterIdentifier: t.Intersect([PartnerIntegrationClusterIdentifierSchema, t.Unknown()]),
    DatabaseName: t.Optional(t.Intersect([PartnerIntegrationDatabaseNameSchema, t.Unknown()])),
    PartnerName: t.Optional(t.Intersect([PartnerIntegrationPartnerNameSchema, t.Unknown()])),
  },
  { title: 'DescribePartnersInputMessage' },
)

export const DescribeReservedNodeExchangeStatusInputMessageSchema = t.Object(
  {
    ReservedNodeId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ReservedNodeExchangeRequestId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    MaxRecords: t.Optional(t.Intersect([IntegerOptionalSchema, t.Unknown()])),
    Marker: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { title: 'DescribeReservedNodeExchangeStatusInputMessage' },
)

export const DescribeReservedNodeOfferingsMessageSchema = t.Object(
  {
    ReservedNodeOfferingId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    MaxRecords: t.Optional(t.Intersect([IntegerOptionalSchema, t.Unknown()])),
    Marker: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { title: 'DescribeReservedNodeOfferingsMessage', description: '<p/>' },
)

export const DescribeReservedNodesMessageSchema = t.Object(
  {
    ReservedNodeId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    MaxRecords: t.Optional(t.Intersect([IntegerOptionalSchema, t.Unknown()])),
    Marker: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { title: 'DescribeReservedNodesMessage', description: '<p/>' },
)

export const DescribeResizeMessageSchema = t.Object(
  { ClusterIdentifier: t.Intersect([StringSchema, t.Unknown()]) },
  { title: 'DescribeResizeMessage', description: '<p/>' },
)

export const ScheduledActionTypeValuesSchema = t.UnionEnum(
  ['ResizeCluster', 'PauseCluster', 'ResumeCluster'],
  { default: undefined },
)

export const ScheduledActionFilterListSchema = t.Array(
  t.Intersect([ScheduledActionFilterSchema, t.Unknown()]),
)

export const DescribeScheduledActionsMessageSchema = t.Object(
  {
    ScheduledActionName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    TargetActionType: t.Optional(t.Intersect([ScheduledActionTypeValuesSchema, t.Unknown()])),
    StartTime: t.Optional(t.Intersect([TStampSchema, t.Unknown()])),
    EndTime: t.Optional(t.Intersect([TStampSchema, t.Unknown()])),
    Active: t.Optional(t.Intersect([BooleanOptionalSchema, t.Unknown()])),
    Filters: t.Optional(t.Intersect([ScheduledActionFilterListSchema, t.Unknown()])),
    Marker: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    MaxRecords: t.Optional(t.Intersect([IntegerOptionalSchema, t.Unknown()])),
  },
  { title: 'DescribeScheduledActionsMessage' },
)

export const DescribeSnapshotCopyGrantsMessageSchema = t.Object(
  {
    SnapshotCopyGrantName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    MaxRecords: t.Optional(t.Intersect([IntegerOptionalSchema, t.Unknown()])),
    Marker: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    TagKeys: t.Optional(t.Intersect([TagKeyListSchema, t.Unknown()])),
    TagValues: t.Optional(t.Intersect([TagValueListSchema, t.Unknown()])),
  },
  {
    title: 'DescribeSnapshotCopyGrantsMessage',
    description: 'The result of the <code>DescribeSnapshotCopyGrants</code> action.',
  },
)

export const DescribeSnapshotSchedulesMessageSchema = t.Object(
  {
    ClusterIdentifier: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ScheduleIdentifier: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    TagKeys: t.Optional(t.Intersect([TagKeyListSchema, t.Unknown()])),
    TagValues: t.Optional(t.Intersect([TagValueListSchema, t.Unknown()])),
    Marker: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    MaxRecords: t.Optional(t.Intersect([IntegerOptionalSchema, t.Unknown()])),
  },
  { title: 'DescribeSnapshotSchedulesMessage' },
)

export const DescribeTableRestoreStatusMessageSchema = t.Object(
  {
    ClusterIdentifier: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    TableRestoreRequestId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    MaxRecords: t.Optional(t.Intersect([IntegerOptionalSchema, t.Unknown()])),
    Marker: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { title: 'DescribeTableRestoreStatusMessage', description: '<p/>' },
)

export const DescribeTagsMessageSchema = t.Object(
  {
    ResourceName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ResourceType: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    MaxRecords: t.Optional(t.Intersect([IntegerOptionalSchema, t.Unknown()])),
    Marker: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    TagKeys: t.Optional(t.Intersect([TagKeyListSchema, t.Unknown()])),
    TagValues: t.Optional(t.Intersect([TagValueListSchema, t.Unknown()])),
  },
  { title: 'DescribeTagsMessage', description: '<p/>' },
)

export const DescribeUsageLimitsMessageSchema = t.Object(
  {
    UsageLimitId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ClusterIdentifier: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    FeatureType: t.Optional(t.Intersect([UsageLimitFeatureTypeSchema, t.Unknown()])),
    MaxRecords: t.Optional(t.Intersect([IntegerOptionalSchema, t.Unknown()])),
    Marker: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    TagKeys: t.Optional(t.Intersect([TagKeyListSchema, t.Unknown()])),
    TagValues: t.Optional(t.Intersect([TagValueListSchema, t.Unknown()])),
  },
  { title: 'DescribeUsageLimitsMessage' },
)

export const DisableLoggingMessageSchema = t.Object(
  { ClusterIdentifier: t.Intersect([StringSchema, t.Unknown()]) },
  { title: 'DisableLoggingMessage', description: '<p/>' },
)

export const DisableSnapshotCopyMessageSchema = t.Object(
  { ClusterIdentifier: t.Intersect([StringSchema, t.Unknown()]) },
  { title: 'DisableSnapshotCopyMessage', description: '<p/>' },
)

export const DisassociateDataShareConsumerMessageSchema = t.Object(
  {
    DataShareArn: t.Intersect([StringSchema, t.Unknown()]),
    DisassociateEntireAccount: t.Optional(t.Intersect([BooleanOptionalSchema, t.Unknown()])),
    ConsumerArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ConsumerRegion: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { title: 'DisassociateDataShareConsumerMessage' },
)

export const EnableLoggingMessageSchema = t.Object(
  {
    ClusterIdentifier: t.Intersect([StringSchema, t.Unknown()]),
    BucketName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    S3KeyPrefix: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    LogDestinationType: t.Optional(t.Intersect([LogDestinationTypeSchema, t.Unknown()])),
    LogExports: t.Optional(t.Intersect([LogTypeListSchema, t.Unknown()])),
  },
  { title: 'EnableLoggingMessage', description: '<p/>' },
)

export const EnableSnapshotCopyMessageSchema = t.Object(
  {
    ClusterIdentifier: t.Intersect([StringSchema, t.Unknown()]),
    DestinationRegion: t.Intersect([StringSchema, t.Unknown()]),
    RetentionPeriod: t.Optional(t.Intersect([IntegerOptionalSchema, t.Unknown()])),
    SnapshotCopyGrantName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ManualSnapshotRetentionPeriod: t.Optional(t.Intersect([IntegerOptionalSchema, t.Unknown()])),
  },
  { title: 'EnableSnapshotCopyMessage', description: '<p/>' },
)

export const GetClusterCredentialsMessageSchema = t.Object(
  {
    DbUser: t.Intersect([StringSchema, t.Unknown()]),
    DbName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ClusterIdentifier: t.Intersect([StringSchema, t.Unknown()]),
    DurationSeconds: t.Optional(t.Intersect([IntegerOptionalSchema, t.Unknown()])),
    AutoCreate: t.Optional(t.Intersect([BooleanOptionalSchema, t.Unknown()])),
    DbGroups: t.Optional(t.Intersect([DbGroupListSchema, t.Unknown()])),
  },
  {
    title: 'GetClusterCredentialsMessage',
    description: 'The request parameters to get cluster credentials.',
  },
)

export const GetClusterCredentialsWithIAMMessageSchema = t.Object(
  {
    DbName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ClusterIdentifier: t.Intersect([StringSchema, t.Unknown()]),
    DurationSeconds: t.Optional(t.Intersect([IntegerOptionalSchema, t.Unknown()])),
  },
  { title: 'GetClusterCredentialsWithIAMMessage' },
)

export const ReservedNodeExchangeActionTypeSchema = t.UnionEnum(
  ['restore-cluster', 'resize-cluster'],
  { default: undefined },
)

export const GetReservedNodeExchangeConfigurationOptionsInputMessageSchema = t.Object(
  {
    ActionType: t.Intersect([ReservedNodeExchangeActionTypeSchema, t.Unknown()]),
    ClusterIdentifier: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    SnapshotIdentifier: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    MaxRecords: t.Optional(t.Intersect([IntegerOptionalSchema, t.Unknown()])),
    Marker: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { title: 'GetReservedNodeExchangeConfigurationOptionsInputMessage' },
)

export const GetReservedNodeExchangeOfferingsInputMessageSchema = t.Object(
  {
    ReservedNodeId: t.Intersect([StringSchema, t.Unknown()]),
    MaxRecords: t.Optional(t.Intersect([IntegerOptionalSchema, t.Unknown()])),
    Marker: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { title: 'GetReservedNodeExchangeOfferingsInputMessage', description: '<p/>' },
)

export const ModifyAquaInputMessageSchema = t.Object(
  {
    ClusterIdentifier: t.Intersect([StringSchema, t.Unknown()]),
    AquaConfigurationStatus: t.Optional(t.Intersect([AquaConfigurationStatusSchema, t.Unknown()])),
  },
  { title: 'ModifyAquaInputMessage' },
)

export const ModifyAuthenticationProfileMessageSchema = t.Object(
  {
    AuthenticationProfileName: t.Intersect([AuthenticationProfileNameStringSchema, t.Unknown()]),
    AuthenticationProfileContent: t.Intersect([StringSchema, t.Unknown()]),
  },
  { title: 'ModifyAuthenticationProfileMessage' },
)

export const ModifyClusterDbRevisionMessageSchema = t.Object(
  {
    ClusterIdentifier: t.Intersect([StringSchema, t.Unknown()]),
    RevisionTarget: t.Intersect([StringSchema, t.Unknown()]),
  },
  { title: 'ModifyClusterDbRevisionMessage' },
)

export const ModifyClusterIamRolesMessageSchema = t.Object(
  {
    ClusterIdentifier: t.Intersect([StringSchema, t.Unknown()]),
    AddIamRoles: t.Optional(t.Intersect([IamRoleArnListSchema, t.Unknown()])),
    RemoveIamRoles: t.Optional(t.Intersect([IamRoleArnListSchema, t.Unknown()])),
    DefaultIamRoleArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { title: 'ModifyClusterIamRolesMessage', description: '<p/>' },
)

export const ModifyClusterMaintenanceMessageSchema = t.Object(
  {
    ClusterIdentifier: t.Intersect([StringSchema, t.Unknown()]),
    DeferMaintenance: t.Optional(t.Intersect([BooleanOptionalSchema, t.Unknown()])),
    DeferMaintenanceIdentifier: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    DeferMaintenanceStartTime: t.Optional(t.Intersect([TStampSchema, t.Unknown()])),
    DeferMaintenanceEndTime: t.Optional(t.Intersect([TStampSchema, t.Unknown()])),
    DeferMaintenanceDuration: t.Optional(t.Intersect([IntegerOptionalSchema, t.Unknown()])),
  },
  { title: 'ModifyClusterMaintenanceMessage' },
)

export const ModifyClusterMessageSchema = t.Object(
  {
    ClusterIdentifier: t.Intersect([StringSchema, t.Unknown()]),
    ClusterType: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    NodeType: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    NumberOfNodes: t.Optional(t.Intersect([IntegerOptionalSchema, t.Unknown()])),
    ClusterSecurityGroups: t.Optional(
      t.Intersect([ClusterSecurityGroupNameListSchema, t.Unknown()]),
    ),
    VpcSecurityGroupIds: t.Optional(t.Intersect([VpcSecurityGroupIdListSchema, t.Unknown()])),
    MasterUserPassword: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ClusterParameterGroupName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    AutomatedSnapshotRetentionPeriod: t.Optional(t.Intersect([IntegerOptionalSchema, t.Unknown()])),
    ManualSnapshotRetentionPeriod: t.Optional(t.Intersect([IntegerOptionalSchema, t.Unknown()])),
    PreferredMaintenanceWindow: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ClusterVersion: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    AllowVersionUpgrade: t.Optional(t.Intersect([BooleanOptionalSchema, t.Unknown()])),
    HsmClientCertificateIdentifier: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    HsmConfigurationIdentifier: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    NewClusterIdentifier: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    PubliclyAccessible: t.Optional(t.Intersect([BooleanOptionalSchema, t.Unknown()])),
    ElasticIp: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    EnhancedVpcRouting: t.Optional(t.Intersect([BooleanOptionalSchema, t.Unknown()])),
    MaintenanceTrackName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Encrypted: t.Optional(t.Intersect([BooleanOptionalSchema, t.Unknown()])),
    KmsKeyId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    AvailabilityZoneRelocation: t.Optional(t.Intersect([BooleanOptionalSchema, t.Unknown()])),
    AvailabilityZone: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Port: t.Optional(t.Intersect([IntegerOptionalSchema, t.Unknown()])),
  },
  { title: 'ModifyClusterMessage', description: '<p/>' },
)

export const ModifyClusterParameterGroupMessageSchema = t.Object(
  {
    ParameterGroupName: t.Intersect([StringSchema, t.Unknown()]),
    Parameters: t.Intersect([ParametersListSchema, t.Unknown()]),
  },
  {
    title: 'ModifyClusterParameterGroupMessage',
    description: 'Describes a modify cluster parameter group operation. ',
  },
)

export const ModifyClusterSnapshotMessageSchema = t.Object(
  {
    SnapshotIdentifier: t.Intersect([StringSchema, t.Unknown()]),
    ManualSnapshotRetentionPeriod: t.Optional(t.Intersect([IntegerOptionalSchema, t.Unknown()])),
    Force: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  { title: 'ModifyClusterSnapshotMessage' },
)

export const ModifyClusterSnapshotScheduleMessageSchema = t.Object(
  {
    ClusterIdentifier: t.Intersect([StringSchema, t.Unknown()]),
    ScheduleIdentifier: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    DisassociateSchedule: t.Optional(t.Intersect([BooleanOptionalSchema, t.Unknown()])),
  },
  { title: 'ModifyClusterSnapshotScheduleMessage' },
)

export const ModifyClusterSubnetGroupMessageSchema = t.Object(
  {
    ClusterSubnetGroupName: t.Intersect([StringSchema, t.Unknown()]),
    Description: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    SubnetIds: t.Intersect([SubnetIdentifierListSchema, t.Unknown()]),
  },
  { title: 'ModifyClusterSubnetGroupMessage', description: '<p/>' },
)

export const ModifyEndpointAccessMessageSchema = t.Object(
  {
    EndpointName: t.Intersect([StringSchema, t.Unknown()]),
    VpcSecurityGroupIds: t.Optional(t.Intersect([VpcSecurityGroupIdListSchema, t.Unknown()])),
  },
  { title: 'ModifyEndpointAccessMessage' },
)

export const ModifyEventSubscriptionMessageSchema = t.Object(
  {
    SubscriptionName: t.Intersect([StringSchema, t.Unknown()]),
    SnsTopicArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    SourceType: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    SourceIds: t.Optional(t.Intersect([SourceIdsListSchema, t.Unknown()])),
    EventCategories: t.Optional(t.Intersect([EventCategoriesListSchema, t.Unknown()])),
    Severity: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Enabled: t.Optional(t.Intersect([BooleanOptionalSchema, t.Unknown()])),
  },
  { title: 'ModifyEventSubscriptionMessage', description: '<p/>' },
)

export const ModifyScheduledActionMessageSchema = t.Object(
  {
    ScheduledActionName: t.Intersect([StringSchema, t.Unknown()]),
    TargetAction: t.Optional(t.Intersect([ScheduledActionTypeSchema, t.Unknown()])),
    Schedule: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    IamRole: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ScheduledActionDescription: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    StartTime: t.Optional(t.Intersect([TStampSchema, t.Unknown()])),
    EndTime: t.Optional(t.Intersect([TStampSchema, t.Unknown()])),
    Enable: t.Optional(t.Intersect([BooleanOptionalSchema, t.Unknown()])),
  },
  { title: 'ModifyScheduledActionMessage' },
)

export const ModifySnapshotCopyRetentionPeriodMessageSchema = t.Object(
  {
    ClusterIdentifier: t.Intersect([StringSchema, t.Unknown()]),
    RetentionPeriod: t.Intersect([IntegerSchema, t.Unknown()]),
    Manual: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  { title: 'ModifySnapshotCopyRetentionPeriodMessage', description: '<p/>' },
)

export const ModifySnapshotScheduleMessageSchema = t.Object(
  {
    ScheduleIdentifier: t.Intersect([StringSchema, t.Unknown()]),
    ScheduleDefinitions: t.Intersect([ScheduleDefinitionListSchema, t.Unknown()]),
  },
  { title: 'ModifySnapshotScheduleMessage' },
)

export const ModifyUsageLimitMessageSchema = t.Object(
  {
    UsageLimitId: t.Intersect([StringSchema, t.Unknown()]),
    Amount: t.Optional(t.Intersect([LongOptionalSchema, t.Unknown()])),
    BreachAction: t.Optional(t.Intersect([UsageLimitBreachActionSchema, t.Unknown()])),
  },
  { title: 'ModifyUsageLimitMessage' },
)

export const PartnerIntegrationInputMessageSchema = t.Object(
  {
    AccountId: t.Intersect([PartnerIntegrationAccountIdSchema, t.Unknown()]),
    ClusterIdentifier: t.Intersect([PartnerIntegrationClusterIdentifierSchema, t.Unknown()]),
    DatabaseName: t.Intersect([PartnerIntegrationDatabaseNameSchema, t.Unknown()]),
    PartnerName: t.Intersect([PartnerIntegrationPartnerNameSchema, t.Unknown()]),
  },
  { title: 'PartnerIntegrationInputMessage' },
)

export const PurchaseReservedNodeOfferingMessageSchema = t.Object(
  {
    ReservedNodeOfferingId: t.Intersect([StringSchema, t.Unknown()]),
    NodeCount: t.Optional(t.Intersect([IntegerOptionalSchema, t.Unknown()])),
  },
  { title: 'PurchaseReservedNodeOfferingMessage', description: '<p/>' },
)

export const RebootClusterMessageSchema = t.Object(
  { ClusterIdentifier: t.Intersect([StringSchema, t.Unknown()]) },
  { title: 'RebootClusterMessage', description: '<p/>' },
)

export const RejectDataShareMessageSchema = t.Object(
  { DataShareArn: t.Intersect([StringSchema, t.Unknown()]) },
  { title: 'RejectDataShareMessage' },
)

export const ResetClusterParameterGroupMessageSchema = t.Object(
  {
    ParameterGroupName: t.Intersect([StringSchema, t.Unknown()]),
    ResetAllParameters: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    Parameters: t.Optional(t.Intersect([ParametersListSchema, t.Unknown()])),
  },
  { title: 'ResetClusterParameterGroupMessage', description: '<p/>' },
)

export const RestoreFromClusterSnapshotMessageSchema = t.Object(
  {
    ClusterIdentifier: t.Intersect([StringSchema, t.Unknown()]),
    SnapshotIdentifier: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    SnapshotArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    SnapshotClusterIdentifier: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Port: t.Optional(t.Intersect([IntegerOptionalSchema, t.Unknown()])),
    AvailabilityZone: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    AllowVersionUpgrade: t.Optional(t.Intersect([BooleanOptionalSchema, t.Unknown()])),
    ClusterSubnetGroupName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    PubliclyAccessible: t.Optional(t.Intersect([BooleanOptionalSchema, t.Unknown()])),
    OwnerAccount: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    HsmClientCertificateIdentifier: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    HsmConfigurationIdentifier: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ElasticIp: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ClusterParameterGroupName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ClusterSecurityGroups: t.Optional(
      t.Intersect([ClusterSecurityGroupNameListSchema, t.Unknown()]),
    ),
    VpcSecurityGroupIds: t.Optional(t.Intersect([VpcSecurityGroupIdListSchema, t.Unknown()])),
    PreferredMaintenanceWindow: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    AutomatedSnapshotRetentionPeriod: t.Optional(t.Intersect([IntegerOptionalSchema, t.Unknown()])),
    ManualSnapshotRetentionPeriod: t.Optional(t.Intersect([IntegerOptionalSchema, t.Unknown()])),
    KmsKeyId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    NodeType: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    EnhancedVpcRouting: t.Optional(t.Intersect([BooleanOptionalSchema, t.Unknown()])),
    AdditionalInfo: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    IamRoles: t.Optional(t.Intersect([IamRoleArnListSchema, t.Unknown()])),
    MaintenanceTrackName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    SnapshotScheduleIdentifier: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    NumberOfNodes: t.Optional(t.Intersect([IntegerOptionalSchema, t.Unknown()])),
    AvailabilityZoneRelocation: t.Optional(t.Intersect([BooleanOptionalSchema, t.Unknown()])),
    AquaConfigurationStatus: t.Optional(t.Intersect([AquaConfigurationStatusSchema, t.Unknown()])),
    DefaultIamRoleArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ReservedNodeId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    TargetReservedNodeOfferingId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Encrypted: t.Optional(t.Intersect([BooleanOptionalSchema, t.Unknown()])),
  },
  { title: 'RestoreFromClusterSnapshotMessage', description: '<p/>' },
)

export const RestoreTableFromClusterSnapshotMessageSchema = t.Object(
  {
    ClusterIdentifier: t.Intersect([StringSchema, t.Unknown()]),
    SnapshotIdentifier: t.Intersect([StringSchema, t.Unknown()]),
    SourceDatabaseName: t.Intersect([StringSchema, t.Unknown()]),
    SourceSchemaName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    SourceTableName: t.Intersect([StringSchema, t.Unknown()]),
    TargetDatabaseName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    TargetSchemaName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    NewTableName: t.Intersect([StringSchema, t.Unknown()]),
    EnableCaseSensitiveIdentifier: t.Optional(t.Intersect([BooleanOptionalSchema, t.Unknown()])),
  },
  { title: 'RestoreTableFromClusterSnapshotMessage', description: '<p/>' },
)

export const RevokeClusterSecurityGroupIngressMessageSchema = t.Object(
  {
    ClusterSecurityGroupName: t.Intersect([StringSchema, t.Unknown()]),
    CIDRIP: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    EC2SecurityGroupName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    EC2SecurityGroupOwnerId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { title: 'RevokeClusterSecurityGroupIngressMessage', description: '<p/>' },
)

export const RevokeEndpointAccessMessageSchema = t.Object(
  {
    ClusterIdentifier: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Account: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    VpcIds: t.Optional(t.Intersect([VpcIdentifierListSchema, t.Unknown()])),
    Force: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  { title: 'RevokeEndpointAccessMessage' },
)

export const RevokeSnapshotAccessMessageSchema = t.Object(
  {
    SnapshotIdentifier: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    SnapshotArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    SnapshotClusterIdentifier: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    AccountWithRestoreAccess: t.Intersect([StringSchema, t.Unknown()]),
  },
  { title: 'RevokeSnapshotAccessMessage', description: '<p/>' },
)

export const RotateEncryptionKeyMessageSchema = t.Object(
  { ClusterIdentifier: t.Intersect([StringSchema, t.Unknown()]) },
  { title: 'RotateEncryptionKeyMessage', description: '<p/>' },
)

export const UpdatePartnerStatusInputMessageSchema = t.Object(
  {
    AccountId: t.Intersect([PartnerIntegrationAccountIdSchema, t.Unknown()]),
    ClusterIdentifier: t.Intersect([PartnerIntegrationClusterIdentifierSchema, t.Unknown()]),
    DatabaseName: t.Intersect([PartnerIntegrationDatabaseNameSchema, t.Unknown()]),
    PartnerName: t.Intersect([PartnerIntegrationPartnerNameSchema, t.Unknown()]),
    Status: t.Intersect([PartnerIntegrationStatusSchema, t.Unknown()]),
    StatusMessage: t.Optional(t.Intersect([PartnerIntegrationStatusMessageSchema, t.Unknown()])),
  },
  { title: 'UpdatePartnerStatusInputMessage' },
)
