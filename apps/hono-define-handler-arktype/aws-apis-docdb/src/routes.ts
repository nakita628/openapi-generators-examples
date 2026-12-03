import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const StringSchema = type('string')

export type String = typeof StringSchema.infer

export const SourceIdsListSchema = type(type(StringSchema).and('unknown')).array()

export type SourceIdsList = typeof SourceIdsListSchema.infer

export const EventCategoriesListSchema = type(type(StringSchema).and('unknown')).array()

export type EventCategoriesList = typeof EventCategoriesListSchema.infer

export const BooleanSchema = type('boolean')

export type Boolean = typeof BooleanSchema.infer

export const EventSubscriptionSchema = type({
  'CustomerAwsId?': type(StringSchema).and(
    type('unknown').describe(
      'The Amazon Web Services customer account that is associated with the Amazon DocumentDB event notification subscription.',
    ),
  ),
  'CustSubscriptionId?': type(StringSchema).and(
    type('unknown').describe('The Amazon DocumentDB event notification subscription ID.'),
  ),
  'SnsTopicArn?': type(StringSchema).and(
    type('unknown').describe(
      'The topic ARN of the Amazon DocumentDB event notification subscription.',
    ),
  ),
  'Status?': type(StringSchema).and(
    type('unknown').describe(
      '<p>The status of the Amazon DocumentDB event notification subscription.</p> <p>Constraints:</p> <p>Can be one of the following: <code>creating</code>, <code>modifying</code>, <code>deleting</code>, <code>active</code>, <code>no-permission</code>, <code>topic-not-exist</code> </p> <p>The <code>no-permission</code> status indicates that Amazon DocumentDB no longer has permission to post to the SNS topic. The <code>topic-not-exist</code> status indicates that the topic was deleted after the subscription was created.</p>',
    ),
  ),
  'SubscriptionCreationTime?': type(StringSchema).and(
    type('unknown').describe(
      'The time at which the Amazon DocumentDB event notification subscription was created.',
    ),
  ),
  'SourceType?': type(StringSchema).and(
    type('unknown').describe(
      'The source type for the Amazon DocumentDB event notification subscription.',
    ),
  ),
  'SourceIdsList?': type(SourceIdsListSchema).and(
    type('unknown').describe(
      'A list of source IDs for the Amazon DocumentDB event notification subscription.',
    ),
  ),
  'EventCategoriesList?': type(EventCategoriesListSchema).and(
    type('unknown').describe(
      'A list of event categories for the Amazon DocumentDB event notification subscription.',
    ),
  ),
  'Enabled?': type(BooleanSchema).and(
    type('unknown').describe(
      'A Boolean value indicating whether the subscription is enabled. A value of <code>true</code> indicates that the subscription is enabled.',
    ),
  ),
  'EventSubscriptionArn?': type(StringSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) for the event subscription.'),
  ),
}).describe('Detailed information about an event to which you have subscribed.')

export type EventSubscription = typeof EventSubscriptionSchema.infer

export const AddSourceIdentifierToSubscriptionResultSchema = type({
  'EventSubscription?': EventSubscriptionSchema,
})

export type AddSourceIdentifierToSubscriptionResult =
  typeof AddSourceIdentifierToSubscriptionResultSchema.infer

export const SubscriptionNotFoundFaultSchema = type('unknown')

export type SubscriptionNotFoundFault = typeof SubscriptionNotFoundFaultSchema.infer

export const SourceNotFoundFaultSchema = type('unknown')

export type SourceNotFoundFault = typeof SourceNotFoundFaultSchema.infer

export const TagSchema = type({
  'Key?': type(StringSchema).and(
    type('unknown').describe(
      "The required name of the tag. The string value can be from 1 to 128 Unicode characters in length and can't be prefixed with \"<code>aws:</code>\" or \"<code>rds:</code>\". The string can contain only the set of Unicode letters, digits, white space, '_', '.', '/', '=', '+', '-' (Java regex: \"^([\\\\p{L}\\\\p{Z}\\\\p{N}_.:/=+\\\\-]*)$\").",
    ),
  ),
  'Value?': type(StringSchema).and(
    type('unknown').describe(
      "The optional value of the tag. The string value can be from 1 to 256 Unicode characters in length and can't be prefixed with \"<code>aws:</code>\" or \"<code>rds:</code>\". The string can contain only the set of Unicode letters, digits, white space, '_', '.', '/', '=', '+', '-' (Java regex: \"^([\\\\p{L}\\\\p{Z}\\\\p{N}_.:/=+\\\\-]*)$\").",
    ),
  ),
}).describe('Metadata assigned to an Amazon DocumentDB resource consisting of a key-value pair.')

export type Tag = typeof TagSchema.infer

export const DBInstanceNotFoundFaultSchema = type('unknown')

export type DBInstanceNotFoundFault = typeof DBInstanceNotFoundFaultSchema.infer

export const DBSnapshotNotFoundFaultSchema = type('unknown')

export type DBSnapshotNotFoundFault = typeof DBSnapshotNotFoundFaultSchema.infer

export const DBClusterNotFoundFaultSchema = type('unknown')

export type DBClusterNotFoundFault = typeof DBClusterNotFoundFaultSchema.infer

export const TStampSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
)

export type TStamp = typeof TStampSchema.infer

export const PendingMaintenanceActionSchema = type({
  'Action?': type(StringSchema).and(
    type('unknown').describe(
      'The type of pending maintenance action that is available for the resource.',
    ),
  ),
  'AutoAppliedAfterDate?': type(TStampSchema).and(
    type('unknown').describe(
      'The date of the maintenance window when the action is applied. The maintenance action is applied to the resource during its first maintenance window after this date. If this date is specified, any <code>next-maintenance</code> opt-in requests are ignored.',
    ),
  ),
  'ForcedApplyDate?': type(TStampSchema).and(
    type('unknown').describe(
      'The date when the maintenance action is automatically applied. The maintenance action is applied to the resource on this date regardless of the maintenance window for the resource. If this date is specified, any <code>immediate</code> opt-in requests are ignored.',
    ),
  ),
  'OptInStatus?': type(StringSchema).and(
    type('unknown').describe(
      'Indicates the type of opt-in request that has been received for the resource.',
    ),
  ),
  'CurrentApplyDate?': type(TStampSchema).and(
    type('unknown').describe(
      'The effective date when the pending maintenance action is applied to the resource.',
    ),
  ),
  'Description?': type(StringSchema).and(
    type('unknown').describe('A description providing more detail about the maintenance action.'),
  ),
}).describe('Provides information about a pending maintenance action for a resource.')

export type PendingMaintenanceAction = typeof PendingMaintenanceActionSchema.infer

export const PendingMaintenanceActionDetailsSchema = type(
  type(PendingMaintenanceActionSchema).and('unknown'),
).array()

export type PendingMaintenanceActionDetails = typeof PendingMaintenanceActionDetailsSchema.infer

export const ResourcePendingMaintenanceActionsSchema = type({
  'ResourceIdentifier?': type(StringSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the resource that has pending maintenance actions.',
    ),
  ),
  'PendingMaintenanceActionDetails?': type(PendingMaintenanceActionDetailsSchema).and(
    type('unknown').describe(
      'A list that provides details about the pending maintenance actions for the resource.',
    ),
  ),
}).describe('Represents the output of <a>ApplyPendingMaintenanceAction</a>. ')

export type ResourcePendingMaintenanceActions = typeof ResourcePendingMaintenanceActionsSchema.infer

export const ApplyPendingMaintenanceActionResultSchema = type({
  'ResourcePendingMaintenanceActions?': ResourcePendingMaintenanceActionsSchema,
})

export type ApplyPendingMaintenanceActionResult =
  typeof ApplyPendingMaintenanceActionResultSchema.infer

export const ResourceNotFoundFaultSchema = type('unknown')

export type ResourceNotFoundFault = typeof ResourceNotFoundFaultSchema.infer

export const InvalidDBClusterStateFaultSchema = type('unknown')

export type InvalidDBClusterStateFault = typeof InvalidDBClusterStateFaultSchema.infer

export const InvalidDBInstanceStateFaultSchema = type('unknown')

export type InvalidDBInstanceStateFault = typeof InvalidDBInstanceStateFaultSchema.infer

export const DBClusterParameterGroupSchema = type({
  'DBClusterParameterGroupName?': type(StringSchema).and(
    type('unknown').describe('Provides the name of the cluster parameter group.'),
  ),
  'DBParameterGroupFamily?': type(StringSchema).and(
    type('unknown').describe(
      'Provides the name of the parameter group family that this cluster parameter group is compatible with.',
    ),
  ),
  'Description?': type(StringSchema).and(
    type('unknown').describe(
      'Provides the customer-specified description for this cluster parameter group.',
    ),
  ),
  'DBClusterParameterGroupArn?': type(StringSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) for the cluster parameter group.'),
  ),
}).describe('Detailed information about a cluster parameter group. ')

export type DBClusterParameterGroup = typeof DBClusterParameterGroupSchema.infer

export const CopyDBClusterParameterGroupResultSchema = type({
  'DBClusterParameterGroup?': DBClusterParameterGroupSchema,
})

export type CopyDBClusterParameterGroupResult = typeof CopyDBClusterParameterGroupResultSchema.infer

export const DBParameterGroupNotFoundFaultSchema = type('unknown')

export type DBParameterGroupNotFoundFault = typeof DBParameterGroupNotFoundFaultSchema.infer

export const DBParameterGroupQuotaExceededFaultSchema = type('unknown')

export type DBParameterGroupQuotaExceededFault =
  typeof DBParameterGroupQuotaExceededFaultSchema.infer

export const DBParameterGroupAlreadyExistsFaultSchema = type('unknown')

export type DBParameterGroupAlreadyExistsFault =
  typeof DBParameterGroupAlreadyExistsFaultSchema.infer

export const AvailabilityZonesSchema = type(type(StringSchema).and('unknown')).array()

export type AvailabilityZones = typeof AvailabilityZonesSchema.infer

export const IntegerSchema = type('number.integer')

export type Integer = typeof IntegerSchema.infer

export const DBClusterSnapshotSchema = type({
  'AvailabilityZones?': type(AvailabilityZonesSchema).and(
    type('unknown').describe(
      'Provides the list of Amazon EC2 Availability Zones that instances in the cluster snapshot can be restored in.',
    ),
  ),
  'DBClusterSnapshotIdentifier?': type(StringSchema).and(
    type('unknown').describe('Specifies the identifier for the cluster snapshot.'),
  ),
  'DBClusterIdentifier?': type(StringSchema).and(
    type('unknown').describe(
      'Specifies the cluster identifier of the cluster that this cluster snapshot was created from.',
    ),
  ),
  'SnapshotCreateTime?': type(TStampSchema).and(
    type('unknown').describe('Provides the time when the snapshot was taken, in UTC.'),
  ),
  'Engine?': type(StringSchema).and(
    type('unknown').describe('Specifies the name of the database engine.'),
  ),
  'Status?': type(StringSchema).and(
    type('unknown').describe('Specifies the status of this cluster snapshot.'),
  ),
  'Port?': type(IntegerSchema).and(
    type('unknown').describe(
      'Specifies the port that the cluster was listening on at the time of the snapshot.',
    ),
  ),
  'VpcId?': type(StringSchema).and(
    type('unknown').describe(
      'Provides the virtual private cloud (VPC) ID that is associated with the cluster snapshot.',
    ),
  ),
  'ClusterCreateTime?': type(TStampSchema).and(
    type('unknown').describe(
      'Specifies the time when the cluster was created, in Universal Coordinated Time (UTC).',
    ),
  ),
  'MasterUsername?': type(StringSchema).and(
    type('unknown').describe('Provides the master user name for the cluster snapshot.'),
  ),
  'EngineVersion?': type(StringSchema).and(
    type('unknown').describe(
      'Provides the version of the database engine for this cluster snapshot.',
    ),
  ),
  'SnapshotType?': type(StringSchema).and(
    type('unknown').describe('Provides the type of the cluster snapshot.'),
  ),
  'PercentProgress?': type(IntegerSchema).and(
    type('unknown').describe(
      'Specifies the percentage of the estimated data that has been transferred.',
    ),
  ),
  'StorageEncrypted?': type(BooleanSchema).and(
    type('unknown').describe('Specifies whether the cluster snapshot is encrypted.'),
  ),
  'KmsKeyId?': type(StringSchema).and(
    type('unknown').describe(
      'If <code>StorageEncrypted</code> is <code>true</code>, the KMS key identifier for the encrypted cluster snapshot.',
    ),
  ),
  'DBClusterSnapshotArn?': type(StringSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) for the cluster snapshot.'),
  ),
  'SourceDBClusterSnapshotArn?': type(StringSchema).and(
    type('unknown').describe(
      'If the cluster snapshot was copied from a source cluster snapshot, the ARN for the source cluster snapshot; otherwise, a null value.',
    ),
  ),
}).describe('Detailed information about a cluster snapshot. ')

export type DBClusterSnapshot = typeof DBClusterSnapshotSchema.infer

export const CopyDBClusterSnapshotResultSchema = type({
  'DBClusterSnapshot?': DBClusterSnapshotSchema,
})

export type CopyDBClusterSnapshotResult = typeof CopyDBClusterSnapshotResultSchema.infer

export const DBClusterSnapshotAlreadyExistsFaultSchema = type('unknown')

export type DBClusterSnapshotAlreadyExistsFault =
  typeof DBClusterSnapshotAlreadyExistsFaultSchema.infer

export const DBClusterSnapshotNotFoundFaultSchema = type('unknown')

export type DBClusterSnapshotNotFoundFault = typeof DBClusterSnapshotNotFoundFaultSchema.infer

export const InvalidDBClusterSnapshotStateFaultSchema = type('unknown')

export type InvalidDBClusterSnapshotStateFault =
  typeof InvalidDBClusterSnapshotStateFaultSchema.infer

export const SnapshotQuotaExceededFaultSchema = type('unknown')

export type SnapshotQuotaExceededFault = typeof SnapshotQuotaExceededFaultSchema.infer

export const KMSKeyNotAccessibleFaultSchema = type('unknown')

export type KMSKeyNotAccessibleFault = typeof KMSKeyNotAccessibleFaultSchema.infer

export const IntegerOptionalSchema = type('number.integer')

export type IntegerOptional = typeof IntegerOptionalSchema.infer

export const ReadReplicaIdentifierListSchema = type(type(StringSchema).and('unknown')).array()

export type ReadReplicaIdentifierList = typeof ReadReplicaIdentifierListSchema.infer

export const DBClusterMemberSchema = type({
  'DBInstanceIdentifier?': type(StringSchema).and(
    type('unknown').describe('Specifies the instance identifier for this member of the cluster.'),
  ),
  'IsClusterWriter?': type(BooleanSchema).and(
    type('unknown').describe(
      'A value that is <code>true</code> if the cluster member is the primary instance for the cluster and <code>false</code> otherwise.',
    ),
  ),
  'DBClusterParameterGroupStatus?': type(StringSchema).and(
    type('unknown').describe(
      'Specifies the status of the cluster parameter group for this member of the DB cluster.',
    ),
  ),
  'PromotionTier?': type(IntegerOptionalSchema).and(
    type('unknown').describe(
      'A value that specifies the order in which an Amazon DocumentDB replica is promoted to the primary instance after a failure of the existing primary instance. ',
    ),
  ),
}).describe('Contains information about an instance that is part of a cluster.')

export type DBClusterMember = typeof DBClusterMemberSchema.infer

export const DBClusterMemberListSchema = type(type(DBClusterMemberSchema).and('unknown')).array()

export type DBClusterMemberList = typeof DBClusterMemberListSchema.infer

export const VpcSecurityGroupMembershipSchema = type({
  'VpcSecurityGroupId?': type(StringSchema).and(
    type('unknown').describe('The name of the VPC security group.'),
  ),
  'Status?': type(StringSchema).and(
    type('unknown').describe('The status of the VPC security group.'),
  ),
}).describe(
  'Used as a response element for queries on virtual private cloud (VPC) security group membership.',
)

export type VpcSecurityGroupMembership = typeof VpcSecurityGroupMembershipSchema.infer

export const VpcSecurityGroupMembershipListSchema = type(
  type(VpcSecurityGroupMembershipSchema).and('unknown'),
).array()

export type VpcSecurityGroupMembershipList = typeof VpcSecurityGroupMembershipListSchema.infer

export const DBClusterRoleSchema = type({
  'RoleArn?': type(StringSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the IAMrole that is associated with the DB cluster.',
    ),
  ),
  'Status?': type(StringSchema).and(
    type('unknown').describe(
      '<p>Describes the state of association between the IAMrole and the cluster. The <code>Status</code> property returns one of the following values:</p> <ul> <li> <p> <code>ACTIVE</code> - The IAMrole ARN is associated with the cluster and can be used to access other Amazon Web Services services on your behalf.</p> </li> <li> <p> <code>PENDING</code> - The IAMrole ARN is being associated with the cluster.</p> </li> <li> <p> <code>INVALID</code> - The IAMrole ARN is associated with the cluster, but the cluster cannot assume the IAMrole to access other Amazon Web Services services on your behalf.</p> </li> </ul>',
    ),
  ),
}).describe(
  'Describes an Identity and Access Management (IAM) role that is associated with a cluster.',
)

export type DBClusterRole = typeof DBClusterRoleSchema.infer

export const DBClusterRolesSchema = type(type(DBClusterRoleSchema).and('unknown')).array()

export type DBClusterRoles = typeof DBClusterRolesSchema.infer

export const LogTypeListSchema = type(StringSchema).array()

export type LogTypeList = typeof LogTypeListSchema.infer

export const DBClusterSchema = type({
  'AvailabilityZones?': type(AvailabilityZonesSchema).and(
    type('unknown').describe(
      'Provides the list of Amazon EC2 Availability Zones that instances in the cluster can be created in.',
    ),
  ),
  'BackupRetentionPeriod?': type(IntegerOptionalSchema).and(
    type('unknown').describe(
      'Specifies the number of days for which automatic snapshots are retained.',
    ),
  ),
  'DBClusterIdentifier?': type(StringSchema).and(
    type('unknown').describe(
      'Contains a user-supplied cluster identifier. This identifier is the unique key that identifies a cluster.',
    ),
  ),
  'DBClusterParameterGroup?': type(StringSchema).and(
    type('unknown').describe('Specifies the name of the cluster parameter group for the cluster.'),
  ),
  'DBSubnetGroup?': type(StringSchema).and(
    type('unknown').describe(
      'Specifies information on the subnet group that is associated with the cluster, including the name, description, and subnets in the subnet group.',
    ),
  ),
  'Status?': type(StringSchema).and(
    type('unknown').describe('Specifies the current state of this cluster.'),
  ),
  'PercentProgress?': type(StringSchema).and(
    type('unknown').describe('Specifies the progress of the operation as a percentage.'),
  ),
  'EarliestRestorableTime?': type(TStampSchema).and(
    type('unknown').describe(
      'The earliest time to which a database can be restored with point-in-time restore.',
    ),
  ),
  'Endpoint?': type(StringSchema).and(
    type('unknown').describe(
      'Specifies the connection endpoint for the primary instance of the cluster.',
    ),
  ),
  'ReaderEndpoint?': type(StringSchema).and(
    type('unknown').describe(
      '<p>The reader endpoint for the cluster. The reader endpoint for a cluster load balances connections across the Amazon DocumentDB replicas that are available in a cluster. As clients request new connections to the reader endpoint, Amazon DocumentDB distributes the connection requests among the Amazon DocumentDB replicas in the cluster. This functionality can help balance your read workload across multiple Amazon DocumentDB replicas in your cluster. </p> <p>If a failover occurs, and the Amazon DocumentDB replica that you are connected to is promoted to be the primary instance, your connection is dropped. To continue sending your read workload to other Amazon DocumentDB replicas in the cluster, you can then reconnect to the reader endpoint.</p>',
    ),
  ),
  'MultiAZ?': type(BooleanSchema).and(
    type('unknown').describe(
      'Specifies whether the cluster has instances in multiple Availability Zones.',
    ),
  ),
  'Engine?': type(StringSchema).and(
    type('unknown').describe(
      'Provides the name of the database engine to be used for this cluster.',
    ),
  ),
  'EngineVersion?': type(StringSchema).and(
    type('unknown').describe('Indicates the database engine version.'),
  ),
  'LatestRestorableTime?': type(TStampSchema).and(
    type('unknown').describe(
      'Specifies the latest time to which a database can be restored with point-in-time restore.',
    ),
  ),
  'Port?': type(IntegerOptionalSchema).and(
    type('unknown').describe('Specifies the port that the database engine is listening on.'),
  ),
  'MasterUsername?': type(StringSchema).and(
    type('unknown').describe('Contains the master user name for the cluster.'),
  ),
  'PreferredBackupWindow?': type(StringSchema).and(
    type('unknown').describe(
      'Specifies the daily time range during which automated backups are created if automated backups are enabled, as determined by the <code>BackupRetentionPeriod</code>. ',
    ),
  ),
  'PreferredMaintenanceWindow?': type(StringSchema).and(
    type('unknown').describe(
      'Specifies the weekly time range during which system maintenance can occur, in Universal Coordinated Time (UTC).',
    ),
  ),
  'ReplicationSourceIdentifier?': type(StringSchema).and(
    type('unknown').describe(
      'Contains the identifier of the source cluster if this cluster is a secondary cluster.',
    ),
  ),
  'ReadReplicaIdentifiers?': type(ReadReplicaIdentifierListSchema).and(
    type('unknown').describe(
      'Contains one or more identifiers of the secondary clusters that are associated with this cluster.',
    ),
  ),
  'DBClusterMembers?': type(DBClusterMemberListSchema).and(
    type('unknown').describe('Provides the list of instances that make up the cluster.'),
  ),
  'VpcSecurityGroups?': type(VpcSecurityGroupMembershipListSchema).and(
    type('unknown').describe(
      'Provides a list of virtual private cloud (VPC) security groups that the cluster belongs to.',
    ),
  ),
  'HostedZoneId?': type(StringSchema).and(
    type('unknown').describe(
      'Specifies the ID that Amazon Route 53 assigns when you create a hosted zone.',
    ),
  ),
  'StorageEncrypted?': type(BooleanSchema).and(
    type('unknown').describe('Specifies whether the cluster is encrypted.'),
  ),
  'KmsKeyId?': type(StringSchema).and(
    type('unknown').describe(
      'If <code>StorageEncrypted</code> is <code>true</code>, the KMS key identifier for the encrypted cluster.',
    ),
  ),
  'DbClusterResourceId?': type(StringSchema).and(
    type('unknown').describe(
      'The Amazon Web Services Region-unique, immutable identifier for the cluster. This identifier is found in CloudTrail log entries whenever the KMS key for the cluster is accessed.',
    ),
  ),
  'DBClusterArn?': type(StringSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) for the cluster.'),
  ),
  'AssociatedRoles?': type(DBClusterRolesSchema).and(
    type('unknown').describe(
      'Provides a list of the Identity and Access Management (IAM) roles that are associated with the cluster. (IAM) roles that are associated with a cluster grant permission for the cluster to access other Amazon Web Services services on your behalf.',
    ),
  ),
  'CloneGroupId?': type(StringSchema).and(
    type('unknown').describe('Identifies the clone group to which the DB cluster is associated.'),
  ),
  'ClusterCreateTime?': type(TStampSchema).and(
    type('unknown').describe(
      'Specifies the time when the cluster was created, in Universal Coordinated Time (UTC).',
    ),
  ),
  'EnabledCloudwatchLogsExports?': type(LogTypeListSchema).and(
    type('unknown').describe(
      'A list of log types that this cluster is configured to export to Amazon CloudWatch Logs.',
    ),
  ),
  'DeletionProtection?': type(BooleanSchema).and(
    type('unknown').describe(
      'Specifies whether this cluster can be deleted. If <code>DeletionProtection</code> is enabled, the cluster cannot be deleted unless it is modified and <code>DeletionProtection</code> is disabled. <code>DeletionProtection</code> protects clusters from being accidentally deleted.',
    ),
  ),
}).describe('Detailed information about a cluster. ')

export type DBCluster = typeof DBClusterSchema.infer

export const CreateDBClusterResultSchema = type({ 'DBCluster?': DBClusterSchema })

export type CreateDBClusterResult = typeof CreateDBClusterResultSchema.infer

export const DBClusterAlreadyExistsFaultSchema = type('unknown')

export type DBClusterAlreadyExistsFault = typeof DBClusterAlreadyExistsFaultSchema.infer

export const InsufficientStorageClusterCapacityFaultSchema = type('unknown')

export type InsufficientStorageClusterCapacityFault =
  typeof InsufficientStorageClusterCapacityFaultSchema.infer

export const DBClusterQuotaExceededFaultSchema = type('unknown')

export type DBClusterQuotaExceededFault = typeof DBClusterQuotaExceededFaultSchema.infer

export const StorageQuotaExceededFaultSchema = type('unknown')

export type StorageQuotaExceededFault = typeof StorageQuotaExceededFaultSchema.infer

export const DBSubnetGroupNotFoundFaultSchema = type('unknown')

export type DBSubnetGroupNotFoundFault = typeof DBSubnetGroupNotFoundFaultSchema.infer

export const InvalidVPCNetworkStateFaultSchema = type('unknown')

export type InvalidVPCNetworkStateFault = typeof InvalidVPCNetworkStateFaultSchema.infer

export const InvalidDBSubnetGroupStateFaultSchema = type('unknown')

export type InvalidDBSubnetGroupStateFault = typeof InvalidDBSubnetGroupStateFaultSchema.infer

export const InvalidSubnetSchema = type('unknown')

export type InvalidSubnet = typeof InvalidSubnetSchema.infer

export const DBClusterParameterGroupNotFoundFaultSchema = type('unknown')

export type DBClusterParameterGroupNotFoundFault =
  typeof DBClusterParameterGroupNotFoundFaultSchema.infer

export const DBSubnetGroupDoesNotCoverEnoughAZsSchema = type('unknown')

export type DBSubnetGroupDoesNotCoverEnoughAZs =
  typeof DBSubnetGroupDoesNotCoverEnoughAZsSchema.infer

export const GlobalClusterNotFoundFaultSchema = type('unknown')

export type GlobalClusterNotFoundFault = typeof GlobalClusterNotFoundFaultSchema.infer

export const InvalidGlobalClusterStateFaultSchema = type('unknown')

export type InvalidGlobalClusterStateFault = typeof InvalidGlobalClusterStateFaultSchema.infer

export const CreateDBClusterParameterGroupResultSchema = type({
  'DBClusterParameterGroup?': DBClusterParameterGroupSchema,
})

export type CreateDBClusterParameterGroupResult =
  typeof CreateDBClusterParameterGroupResultSchema.infer

export const CreateDBClusterSnapshotResultSchema = type({
  'DBClusterSnapshot?': DBClusterSnapshotSchema,
})

export type CreateDBClusterSnapshotResult = typeof CreateDBClusterSnapshotResultSchema.infer

export const EndpointSchema = type({
  'Address?': type(StringSchema).and(
    type('unknown').describe('Specifies the DNS address of the instance.'),
  ),
  'Port?': type(IntegerSchema).and(
    type('unknown').describe('Specifies the port that the database engine is listening on.'),
  ),
  'HostedZoneId?': type(StringSchema).and(
    type('unknown').describe(
      'Specifies the ID that Amazon Route 53 assigns when you create a hosted zone.',
    ),
  ),
}).describe(
  'Network information for accessing a cluster or instance. Client programs must specify a valid endpoint to access these Amazon DocumentDB resources.',
)

export type Endpoint = typeof EndpointSchema.infer

export const AvailabilityZoneSchema = type({
  'Name?': type(StringSchema).and(type('unknown').describe('The name of the Availability Zone.')),
}).describe('Information about an Availability Zone.')

export type AvailabilityZone = typeof AvailabilityZoneSchema.infer

export const SubnetSchema = type({
  'SubnetIdentifier?': type(StringSchema).and(
    type('unknown').describe('Specifies the identifier of the subnet.'),
  ),
  'SubnetAvailabilityZone?': type(AvailabilityZoneSchema).and(
    type('unknown').describe('Specifies the Availability Zone for the subnet.'),
  ),
  'SubnetStatus?': type(StringSchema).and(
    type('unknown').describe('Specifies the status of the subnet.'),
  ),
}).describe(' Detailed information about a subnet. ')

export type Subnet = typeof SubnetSchema.infer

export const SubnetListSchema = type(type(SubnetSchema).and('unknown')).array()

export type SubnetList = typeof SubnetListSchema.infer

export const DBSubnetGroupSchema = type({
  'DBSubnetGroupName?': type(StringSchema).and(
    type('unknown').describe('The name of the subnet group.'),
  ),
  'DBSubnetGroupDescription?': type(StringSchema).and(
    type('unknown').describe('Provides the description of the subnet group.'),
  ),
  'VpcId?': type(StringSchema).and(
    type('unknown').describe('Provides the virtual private cloud (VPC) ID of the subnet group.'),
  ),
  'SubnetGroupStatus?': type(StringSchema).and(
    type('unknown').describe('Provides the status of the subnet group.'),
  ),
  'Subnets?': type(SubnetListSchema).and(
    type('unknown').describe(
      'Detailed information about one or more subnets within a subnet group.',
    ),
  ),
  'DBSubnetGroupArn?': type(StringSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) for the DB subnet group.'),
  ),
}).describe('Detailed information about a subnet group. ')

export type DBSubnetGroup = typeof DBSubnetGroupSchema.infer

export const BooleanOptionalSchema = type('boolean')

export type BooleanOptional = typeof BooleanOptionalSchema.infer

export const PendingCloudwatchLogsExportsSchema = type({
  'LogTypesToEnable?': type(LogTypeListSchema).and(
    type('unknown').describe(
      "Log types that are in the process of being deactivated. After they are deactivated, these log types aren't exported to CloudWatch Logs.",
    ),
  ),
  'LogTypesToDisable?': type(LogTypeListSchema).and(
    type('unknown').describe(
      'Log types that are in the process of being enabled. After they are enabled, these log types are exported to Amazon CloudWatch Logs.',
    ),
  ),
}).describe(
  'A list of the log types whose configuration is still pending. These log types are in the process of being activated or deactivated.',
)

export type PendingCloudwatchLogsExports = typeof PendingCloudwatchLogsExportsSchema.infer

export const PendingModifiedValuesSchema = type({
  'DBInstanceClass?': type(StringSchema).and(
    type('unknown').describe(
      ' Contains the new <code>DBInstanceClass</code> for the instance that will be applied or is currently being applied. ',
    ),
  ),
  'AllocatedStorage?': type(IntegerOptionalSchema).and(
    type('unknown').describe(
      ' Contains the new <code>AllocatedStorage</code> size for then instance that will be applied or is currently being applied. ',
    ),
  ),
  'MasterUserPassword?': type(StringSchema).and(
    type('unknown').describe(
      'Contains the pending or currently in-progress change of the master credentials for the instance.',
    ),
  ),
  'Port?': type(IntegerOptionalSchema).and(
    type('unknown').describe('Specifies the pending port for the instance.'),
  ),
  'BackupRetentionPeriod?': type(IntegerOptionalSchema).and(
    type('unknown').describe(
      'Specifies the pending number of days for which automated backups are retained.',
    ),
  ),
  'MultiAZ?': type(BooleanOptionalSchema).and(
    type('unknown').describe(
      'Indicates that the Single-AZ instance is to change to a Multi-AZ deployment.',
    ),
  ),
  'EngineVersion?': type(StringSchema).and(
    type('unknown').describe('Indicates the database engine version.'),
  ),
  'LicenseModel?': type(StringSchema).and(
    type('unknown').describe(
      '<p>The license model for the instance.</p> <p>Valid values: <code>license-included</code>, <code>bring-your-own-license</code>, <code>general-public-license</code> </p>',
    ),
  ),
  'Iops?': type(IntegerOptionalSchema).and(
    type('unknown').describe(
      'Specifies the new Provisioned IOPS value for the instance that will be applied or is currently being applied.',
    ),
  ),
  'DBInstanceIdentifier?': type(StringSchema).and(
    type('unknown').describe(
      ' Contains the new <code>DBInstanceIdentifier</code> for the instance that will be applied or is currently being applied. ',
    ),
  ),
  'StorageType?': type(StringSchema).and(
    type('unknown').describe('Specifies the storage type to be associated with the instance.'),
  ),
  'CACertificateIdentifier?': type(StringSchema).and(
    type('unknown').describe(
      'Specifies the identifier of the certificate authority (CA) certificate for the DB instance.',
    ),
  ),
  'DBSubnetGroupName?': type(StringSchema).and(
    type('unknown').describe('The new subnet group for the instance. '),
  ),
  'PendingCloudwatchLogsExports?': type(PendingCloudwatchLogsExportsSchema).and(
    type('unknown').describe(
      'A list of the log types whose configuration is still pending. These log types are in the process of being activated or deactivated.',
    ),
  ),
}).describe(
  " One or more modified settings for an instance. These modified settings have been requested, but haven't been applied yet.",
)

export type PendingModifiedValues = typeof PendingModifiedValuesSchema.infer

export const DBInstanceStatusInfoSchema = type({
  'StatusType?': type(StringSchema).and(
    type('unknown').describe('This value is currently "<code>read replication</code>."'),
  ),
  'Normal?': type(BooleanSchema).and(
    type('unknown').describe(
      'A Boolean value that is <code>true</code> if the instance is operating normally, or <code>false</code> if the instance is in an error state.',
    ),
  ),
  'Status?': type(StringSchema).and(
    type('unknown').describe(
      'Status of the instance. For a <code>StatusType</code> of read replica, the values can be <code>replicating</code>, error, <code>stopped</code>, or <code>terminated</code>.',
    ),
  ),
  'Message?': type(StringSchema).and(
    type('unknown').describe(
      'Details of the error if there is an error for the instance. If the instance is not in an error state, this value is blank.',
    ),
  ),
}).describe('Provides a list of status information for an instance.')

export type DBInstanceStatusInfo = typeof DBInstanceStatusInfoSchema.infer

export const DBInstanceStatusInfoListSchema = type(
  type(DBInstanceStatusInfoSchema).and('unknown'),
).array()

export type DBInstanceStatusInfoList = typeof DBInstanceStatusInfoListSchema.infer

export const DBInstanceSchema = type({
  'DBInstanceIdentifier?': type(StringSchema).and(
    type('unknown').describe(
      'Contains a user-provided database identifier. This identifier is the unique key that identifies an instance.',
    ),
  ),
  'DBInstanceClass?': type(StringSchema).and(
    type('unknown').describe(
      'Contains the name of the compute and memory capacity class of the instance.',
    ),
  ),
  'Engine?': type(StringSchema).and(
    type('unknown').describe(
      'Provides the name of the database engine to be used for this instance.',
    ),
  ),
  'DBInstanceStatus?': type(StringSchema).and(
    type('unknown').describe('Specifies the current state of this database.'),
  ),
  'Endpoint?': type(EndpointSchema).and(
    type('unknown').describe('Specifies the connection endpoint.'),
  ),
  'InstanceCreateTime?': type(TStampSchema).and(
    type('unknown').describe('Provides the date and time that the instance was created.'),
  ),
  'PreferredBackupWindow?': type(StringSchema).and(
    type('unknown').describe(
      ' Specifies the daily time range during which automated backups are created if automated backups are enabled, as determined by the <code>BackupRetentionPeriod</code>. ',
    ),
  ),
  'BackupRetentionPeriod?': type(IntegerSchema).and(
    type('unknown').describe(
      'Specifies the number of days for which automatic snapshots are retained.',
    ),
  ),
  'VpcSecurityGroups?': type(VpcSecurityGroupMembershipListSchema).and(
    type('unknown').describe(
      'Provides a list of VPC security group elements that the instance belongs to.',
    ),
  ),
  'AvailabilityZone?': type(StringSchema).and(
    type('unknown').describe(
      'Specifies the name of the Availability Zone that the instance is located in.',
    ),
  ),
  'DBSubnetGroup?': type(DBSubnetGroupSchema).and(
    type('unknown').describe(
      'Specifies information on the subnet group that is associated with the instance, including the name, description, and subnets in the subnet group.',
    ),
  ),
  'PreferredMaintenanceWindow?': type(StringSchema).and(
    type('unknown').describe(
      'Specifies the weekly time range during which system maintenance can occur, in Universal Coordinated Time (UTC).',
    ),
  ),
  'PendingModifiedValues?': type(PendingModifiedValuesSchema).and(
    type('unknown').describe(
      'Specifies that changes to the instance are pending. This element is included only when changes are pending. Specific changes are identified by subelements.',
    ),
  ),
  'LatestRestorableTime?': type(TStampSchema).and(
    type('unknown').describe(
      'Specifies the latest time to which a database can be restored with point-in-time restore.',
    ),
  ),
  'EngineVersion?': type(StringSchema).and(
    type('unknown').describe('Indicates the database engine version.'),
  ),
  'AutoMinorVersionUpgrade?': type(BooleanSchema).and(
    type('unknown').describe(
      'Does not apply. This parameter does not apply to Amazon DocumentDB. Amazon DocumentDB does not perform minor version upgrades regardless of the value set.',
    ),
  ),
  'PubliclyAccessible?': type(BooleanSchema).and(
    type('unknown').describe(
      'Not supported. Amazon DocumentDB does not currently support public endpoints. The value of <code>PubliclyAccessible</code> is always <code>false</code>.',
    ),
  ),
  'StatusInfos?': type(DBInstanceStatusInfoListSchema).and(
    type('unknown').describe(
      'The status of a read replica. If the instance is not a read replica, this is blank.',
    ),
  ),
  'DBClusterIdentifier?': type(StringSchema).and(
    type('unknown').describe(
      'Contains the name of the cluster that the instance is a member of if the instance is a member of a cluster.',
    ),
  ),
  'StorageEncrypted?': type(BooleanSchema).and(
    type('unknown').describe('Specifies whether or not the instance is encrypted.'),
  ),
  'KmsKeyId?': type(StringSchema).and(
    type('unknown').describe(
      ' If <code>StorageEncrypted</code> is <code>true</code>, the KMS key identifier for the encrypted instance. ',
    ),
  ),
  'DbiResourceId?': type(StringSchema).and(
    type('unknown').describe(
      'The Amazon Web Services Region-unique, immutable identifier for the instance. This identifier is found in CloudTrail log entries whenever the KMS key for the instance is accessed.',
    ),
  ),
  'CACertificateIdentifier?': type(StringSchema).and(
    type('unknown').describe('The identifier of the CA certificate for this DB instance.'),
  ),
  'CopyTagsToSnapshot?': type(BooleanOptionalSchema).and(
    type('unknown').describe(
      'A value that indicates whether to copy tags from the DB instance to snapshots of the DB instance. By default, tags are not copied.',
    ),
  ),
  'PromotionTier?': type(IntegerOptionalSchema).and(
    type('unknown').describe(
      'A value that specifies the order in which an Amazon DocumentDB replica is promoted to the primary instance after a failure of the existing primary instance.',
    ),
  ),
  'DBInstanceArn?': type(StringSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) for the instance.'),
  ),
  'EnabledCloudwatchLogsExports?': type(LogTypeListSchema).and(
    type('unknown').describe(
      'A list of log types that this instance is configured to export to CloudWatch Logs.',
    ),
  ),
}).describe('Detailed information about an instance. ')

export type DBInstance = typeof DBInstanceSchema.infer

export const CreateDBInstanceResultSchema = type({ 'DBInstance?': DBInstanceSchema })

export type CreateDBInstanceResult = typeof CreateDBInstanceResultSchema.infer

export const DBInstanceAlreadyExistsFaultSchema = type('unknown')

export type DBInstanceAlreadyExistsFault = typeof DBInstanceAlreadyExistsFaultSchema.infer

export const InsufficientDBInstanceCapacityFaultSchema = type('unknown')

export type InsufficientDBInstanceCapacityFault =
  typeof InsufficientDBInstanceCapacityFaultSchema.infer

export const DBSecurityGroupNotFoundFaultSchema = type('unknown')

export type DBSecurityGroupNotFoundFault = typeof DBSecurityGroupNotFoundFaultSchema.infer

export const InstanceQuotaExceededFaultSchema = type('unknown')

export type InstanceQuotaExceededFault = typeof InstanceQuotaExceededFaultSchema.infer

export const StorageTypeNotSupportedFaultSchema = type('unknown')

export type StorageTypeNotSupportedFault = typeof StorageTypeNotSupportedFaultSchema.infer

export const AuthorizationNotFoundFaultSchema = type('unknown')

export type AuthorizationNotFoundFault = typeof AuthorizationNotFoundFaultSchema.infer

export const CreateDBSubnetGroupResultSchema = type({ 'DBSubnetGroup?': DBSubnetGroupSchema })

export type CreateDBSubnetGroupResult = typeof CreateDBSubnetGroupResultSchema.infer

export const DBSubnetGroupAlreadyExistsFaultSchema = type('unknown')

export type DBSubnetGroupAlreadyExistsFault = typeof DBSubnetGroupAlreadyExistsFaultSchema.infer

export const DBSubnetGroupQuotaExceededFaultSchema = type('unknown')

export type DBSubnetGroupQuotaExceededFault = typeof DBSubnetGroupQuotaExceededFaultSchema.infer

export const DBSubnetQuotaExceededFaultSchema = type('unknown')

export type DBSubnetQuotaExceededFault = typeof DBSubnetQuotaExceededFaultSchema.infer

export const CreateEventSubscriptionResultSchema = type({
  'EventSubscription?': EventSubscriptionSchema,
})

export type CreateEventSubscriptionResult = typeof CreateEventSubscriptionResultSchema.infer

export const EventSubscriptionQuotaExceededFaultSchema = type('unknown')

export type EventSubscriptionQuotaExceededFault =
  typeof EventSubscriptionQuotaExceededFaultSchema.infer

export const SubscriptionAlreadyExistFaultSchema = type('unknown')

export type SubscriptionAlreadyExistFault = typeof SubscriptionAlreadyExistFaultSchema.infer

export const SNSInvalidTopicFaultSchema = type('unknown')

export type SNSInvalidTopicFault = typeof SNSInvalidTopicFaultSchema.infer

export const SNSNoAuthorizationFaultSchema = type('unknown')

export type SNSNoAuthorizationFault = typeof SNSNoAuthorizationFaultSchema.infer

export const SNSTopicArnNotFoundFaultSchema = type('unknown')

export type SNSTopicArnNotFoundFault = typeof SNSTopicArnNotFoundFaultSchema.infer

export const SubscriptionCategoryNotFoundFaultSchema = type('unknown')

export type SubscriptionCategoryNotFoundFault = typeof SubscriptionCategoryNotFoundFaultSchema.infer

export const GlobalClusterIdentifierSchema = type('string')
  .and(/[A-Za-z][0-9A-Za-z-:._]*/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))

export type GlobalClusterIdentifier = typeof GlobalClusterIdentifierSchema.infer

export const ReadersArnListSchema = type(StringSchema).array()

export type ReadersArnList = typeof ReadersArnListSchema.infer

export const GlobalClusterMemberSchema = type({
  'DBClusterArn?': type(StringSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) for each Amazon DocumentDB cluster.'),
  ),
  'Readers?': type(ReadersArnListSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) for each read-only secondary cluster associated with the Aurora global cluster.',
    ),
  ),
  'IsWriter?': type(BooleanSchema).and(
    type('unknown').describe(
      ' Specifies whether the Amazon DocumentDB cluster is the primary cluster (that is, has read-write capability) for the Amazon DocumentDB global cluster with which it is associated. ',
    ),
  ),
}).describe(
  'A data structure with information about any primary and secondary clusters associated with an Amazon DocumentDB global clusters. ',
)

export type GlobalClusterMember = typeof GlobalClusterMemberSchema.infer

export const GlobalClusterMemberListSchema = type(
  type(GlobalClusterMemberSchema).and('unknown'),
).array()

export type GlobalClusterMemberList = typeof GlobalClusterMemberListSchema.infer

export const GlobalClusterSchema = type({
  'GlobalClusterIdentifier?': type(GlobalClusterIdentifierSchema).and(
    type('unknown').describe(
      'Contains a user-supplied global cluster identifier. This identifier is the unique key that identifies a global cluster. ',
    ),
  ),
  'GlobalClusterResourceId?': type(StringSchema).and(
    type('unknown').describe(
      'The Amazon Web Services Region-unique, immutable identifier for the global database cluster. This identifier is found in CloudTrail log entries whenever the KMS customer master key (CMK) for the cluster is accessed. ',
    ),
  ),
  'GlobalClusterArn?': type(StringSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) for the global cluster.'),
  ),
  'Status?': type(StringSchema).and(
    type('unknown').describe('Specifies the current state of this global cluster.'),
  ),
  'Engine?': type(StringSchema).and(
    type('unknown').describe('The Amazon DocumentDB database engine used by the global cluster. '),
  ),
  'EngineVersion?': type(StringSchema).and(
    type('unknown').describe('Indicates the database engine version.'),
  ),
  'DatabaseName?': type(StringSchema).and(
    type('unknown').describe('The default database name within the new global cluster.'),
  ),
  'StorageEncrypted?': type(BooleanOptionalSchema).and(
    type('unknown').describe('The storage encryption setting for the global cluster.'),
  ),
  'DeletionProtection?': type(BooleanOptionalSchema).and(
    type('unknown').describe('The deletion protection setting for the new global cluster.'),
  ),
  'GlobalClusterMembers?': type(GlobalClusterMemberListSchema).and(
    type('unknown').describe(
      'The list of cluster IDs for secondary clusters within the global cluster. Currently limited to one item. ',
    ),
  ),
}).describe('A data type representing an Amazon DocumentDB global cluster.')

export type GlobalCluster = typeof GlobalClusterSchema.infer

export const CreateGlobalClusterResultSchema = type({ 'GlobalCluster?': GlobalClusterSchema })

export type CreateGlobalClusterResult = typeof CreateGlobalClusterResultSchema.infer

export const GlobalClusterAlreadyExistsFaultSchema = type('unknown')

export type GlobalClusterAlreadyExistsFault = typeof GlobalClusterAlreadyExistsFaultSchema.infer

export const GlobalClusterQuotaExceededFaultSchema = type('unknown')

export type GlobalClusterQuotaExceededFault = typeof GlobalClusterQuotaExceededFaultSchema.infer

export const DeleteDBClusterResultSchema = type({ 'DBCluster?': DBClusterSchema })

export type DeleteDBClusterResult = typeof DeleteDBClusterResultSchema.infer

export const InvalidDBParameterGroupStateFaultSchema = type('unknown')

export type InvalidDBParameterGroupStateFault = typeof InvalidDBParameterGroupStateFaultSchema.infer

export const DeleteDBClusterSnapshotResultSchema = type({
  'DBClusterSnapshot?': DBClusterSnapshotSchema,
})

export type DeleteDBClusterSnapshotResult = typeof DeleteDBClusterSnapshotResultSchema.infer

export const DeleteDBInstanceResultSchema = type({ 'DBInstance?': DBInstanceSchema })

export type DeleteDBInstanceResult = typeof DeleteDBInstanceResultSchema.infer

export const DBSnapshotAlreadyExistsFaultSchema = type('unknown')

export type DBSnapshotAlreadyExistsFault = typeof DBSnapshotAlreadyExistsFaultSchema.infer

export const InvalidDBSubnetStateFaultSchema = type('unknown')

export type InvalidDBSubnetStateFault = typeof InvalidDBSubnetStateFaultSchema.infer

export const DeleteEventSubscriptionResultSchema = type({
  'EventSubscription?': EventSubscriptionSchema,
})

export type DeleteEventSubscriptionResult = typeof DeleteEventSubscriptionResultSchema.infer

export const InvalidEventSubscriptionStateFaultSchema = type('unknown')

export type InvalidEventSubscriptionStateFault =
  typeof InvalidEventSubscriptionStateFaultSchema.infer

export const DeleteGlobalClusterResultSchema = type({ 'GlobalCluster?': GlobalClusterSchema })

export type DeleteGlobalClusterResult = typeof DeleteGlobalClusterResultSchema.infer

export const CertificateSchema = type({
  'CertificateIdentifier?': type(StringSchema).and(
    type('unknown').describe(
      '<p>The unique key that identifies a certificate.</p> <p>Example: <code>rds-ca-2019</code> </p>',
    ),
  ),
  'CertificateType?': type(StringSchema).and(
    type('unknown').describe(
      '<p>The type of the certificate.</p> <p>Example: <code>CA</code> </p>',
    ),
  ),
  'Thumbprint?': type(StringSchema).and(
    type('unknown').describe('The thumbprint of the certificate.'),
  ),
  'ValidFrom?': type(TStampSchema).and(
    type('unknown').describe(
      '<p>The starting date-time from which the certificate is valid.</p> <p>Example: <code>2019-07-31T17:57:09Z</code> </p>',
    ),
  ),
  'ValidTill?': type(TStampSchema).and(
    type('unknown').describe(
      '<p>The date-time after which the certificate is no longer valid.</p> <p>Example: <code>2024-07-31T17:57:09Z</code> </p>',
    ),
  ),
  'CertificateArn?': type(StringSchema).and(
    type('unknown').describe(
      '<p>The Amazon Resource Name (ARN) for the certificate.</p> <p>Example: <code>arn:aws:rds:us-east-1::cert:rds-ca-2019</code> </p>',
    ),
  ),
}).describe('A certificate authority (CA) certificate for an Amazon Web Services account.')

export type Certificate = typeof CertificateSchema.infer

export const CertificateListSchema = type(type(CertificateSchema).and('unknown')).array()

export type CertificateList = typeof CertificateListSchema.infer

export const CertificateMessageSchema = type({
  'Certificates?': type(CertificateListSchema).and(
    type('unknown').describe('A list of certificates for this Amazon Web Services account.'),
  ),
  'Marker?': type(StringSchema).and(
    type('unknown').describe(
      'An optional pagination token provided if the number of records retrieved is greater than <code>MaxRecords</code>. If this parameter is specified, the marker specifies the next record in the list. Including the value of <code>Marker</code> in the next call to <code>DescribeCertificates</code> results in the next page of certificates.',
    ),
  ),
})

export type CertificateMessage = typeof CertificateMessageSchema.infer

export const FilterValueListSchema = type(type(StringSchema).and('unknown')).array()

export type FilterValueList = typeof FilterValueListSchema.infer

export const FilterSchema = type({
  Name: type(StringSchema).and(
    type('unknown').describe('The name of the filter. Filter names are case sensitive.'),
  ),
  Values: type(FilterValueListSchema).and(
    type('unknown').describe('One or more filter values. Filter values are case sensitive.'),
  ),
}).describe(
  '<p>A named set of filter values, used to return a more specific list of results. You can use a filter to match a set of resources by specific criteria, such as IDs.</p> <p>Wildcards are not supported in filters.</p>',
)

export type Filter = typeof FilterSchema.infer

export const CertificateNotFoundFaultSchema = type('unknown')

export type CertificateNotFoundFault = typeof CertificateNotFoundFaultSchema.infer

export const DBClusterParameterGroupListSchema = type(
  type(DBClusterParameterGroupSchema).and('unknown'),
).array()

export type DBClusterParameterGroupList = typeof DBClusterParameterGroupListSchema.infer

export const DBClusterParameterGroupsMessageSchema = type({
  'Marker?': type(StringSchema).and(
    type('unknown').describe(
      'An optional pagination token provided by a previous request. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code>.',
    ),
  ),
  'DBClusterParameterGroups?': type(DBClusterParameterGroupListSchema).and(
    type('unknown').describe('A list of cluster parameter groups.'),
  ),
}).describe('Represents the output of <a>DBClusterParameterGroups</a>.')

export type DBClusterParameterGroupsMessage = typeof DBClusterParameterGroupsMessageSchema.infer

export const ApplyMethodSchema = type("'immediate' | 'pending-reboot'")

export type ApplyMethod = typeof ApplyMethodSchema.infer

export const ParameterSchema = type({
  'ParameterName?': type(StringSchema).and(
    type('unknown').describe('Specifies the name of the parameter.'),
  ),
  'ParameterValue?': type(StringSchema).and(
    type('unknown').describe('Specifies the value of the parameter.'),
  ),
  'Description?': type(StringSchema).and(
    type('unknown').describe('Provides a description of the parameter.'),
  ),
  'Source?': type(StringSchema).and(
    type('unknown').describe('Indicates the source of the parameter value.'),
  ),
  'ApplyType?': type(StringSchema).and(
    type('unknown').describe('Specifies the engine-specific parameters type.'),
  ),
  'DataType?': type(StringSchema).and(
    type('unknown').describe('Specifies the valid data type for the parameter.'),
  ),
  'AllowedValues?': type(StringSchema).and(
    type('unknown').describe('Specifies the valid range of values for the parameter.'),
  ),
  'IsModifiable?': type(BooleanSchema).and(
    type('unknown').describe(
      ' Indicates whether (<code>true</code>) or not (<code>false</code>) the parameter can be modified. Some parameters have security or operational implications that prevent them from being changed. ',
    ),
  ),
  'MinimumEngineVersion?': type(StringSchema).and(
    type('unknown').describe('The earliest engine version to which the parameter can apply.'),
  ),
  'ApplyMethod?': type(ApplyMethodSchema).and(
    type('unknown').describe('Indicates when to apply parameter updates.'),
  ),
}).describe('Detailed information about an individual parameter.')

export type Parameter = typeof ParameterSchema.infer

export const ParametersListSchema = type(type(ParameterSchema).and('unknown')).array()

export type ParametersList = typeof ParametersListSchema.infer

export const DBClusterParameterGroupDetailsSchema = type({
  'Parameters?': type(ParametersListSchema).and(
    type('unknown').describe('Provides a list of parameters for the cluster parameter group.'),
  ),
  'Marker?': type(StringSchema).and(
    type('unknown').describe(
      'An optional pagination token provided by a previous request. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code>.',
    ),
  ),
}).describe('Represents the output of <a>DBClusterParameterGroup</a>.')

export type DBClusterParameterGroupDetails = typeof DBClusterParameterGroupDetailsSchema.infer

export const AttributeValueListSchema = type(type(StringSchema).and('unknown')).array()

export type AttributeValueList = typeof AttributeValueListSchema.infer

export const DBClusterSnapshotAttributeSchema = type({
  'AttributeName?': type(StringSchema).and(
    type('unknown').describe(
      '<p>The name of the manual cluster snapshot attribute.</p> <p>The attribute named <code>restore</code> refers to the list of Amazon Web Services accounts that have permission to copy or restore the manual cluster snapshot.</p>',
    ),
  ),
  'AttributeValues?': type(AttributeValueListSchema).and(
    type('unknown').describe(
      '<p>The values for the manual cluster snapshot attribute.</p> <p>If the <code>AttributeName</code> field is set to <code>restore</code>, then this element returns a list of IDs of the Amazon Web Services accounts that are authorized to copy or restore the manual cluster snapshot. If a value of <code>all</code> is in the list, then the manual cluster snapshot is public and available for any Amazon Web Services account to copy or restore.</p>',
    ),
  ),
}).describe(
  '<p>Contains the name and values of a manual cluster snapshot attribute.</p> <p>Manual cluster snapshot attributes are used to authorize other Amazon Web Services accounts to restore a manual cluster snapshot.</p>',
)

export type DBClusterSnapshotAttribute = typeof DBClusterSnapshotAttributeSchema.infer

export const DBClusterSnapshotAttributeListSchema = type(
  type(DBClusterSnapshotAttributeSchema).and('unknown'),
).array()

export type DBClusterSnapshotAttributeList = typeof DBClusterSnapshotAttributeListSchema.infer

export const DBClusterSnapshotAttributesResultSchema = type({
  'DBClusterSnapshotIdentifier?': type(StringSchema).and(
    type('unknown').describe(
      'The identifier of the cluster snapshot that the attributes apply to.',
    ),
  ),
  'DBClusterSnapshotAttributes?': type(DBClusterSnapshotAttributeListSchema).and(
    type('unknown').describe('The list of attributes and values for the cluster snapshot.'),
  ),
}).describe(
  'Detailed information about the attributes that are associated with a cluster snapshot.',
)

export type DBClusterSnapshotAttributesResult = typeof DBClusterSnapshotAttributesResultSchema.infer

export const DescribeDBClusterSnapshotAttributesResultSchema = type({
  'DBClusterSnapshotAttributesResult?': DBClusterSnapshotAttributesResultSchema,
})

export type DescribeDBClusterSnapshotAttributesResult =
  typeof DescribeDBClusterSnapshotAttributesResultSchema.infer

export const DBClusterSnapshotListSchema = type(
  type(DBClusterSnapshotSchema).and('unknown'),
).array()

export type DBClusterSnapshotList = typeof DBClusterSnapshotListSchema.infer

export const DBClusterSnapshotMessageSchema = type({
  'Marker?': type(StringSchema).and(
    type('unknown').describe(
      'An optional pagination token provided by a previous request. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code>.',
    ),
  ),
  'DBClusterSnapshots?': type(DBClusterSnapshotListSchema).and(
    type('unknown').describe('Provides a list of cluster snapshots.'),
  ),
}).describe('Represents the output of <a>DescribeDBClusterSnapshots</a>.')

export type DBClusterSnapshotMessage = typeof DBClusterSnapshotMessageSchema.infer

export const DBClusterListSchema = type(type(DBClusterSchema).and('unknown')).array()

export type DBClusterList = typeof DBClusterListSchema.infer

export const DBClusterMessageSchema = type({
  'Marker?': type(StringSchema).and(
    type('unknown').describe(
      'An optional pagination token provided by a previous request. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code>.',
    ),
  ),
  'DBClusters?': type(DBClusterListSchema).and(type('unknown').describe('A list of clusters.')),
}).describe('Represents the output of <a>DescribeDBClusters</a>.')

export type DBClusterMessage = typeof DBClusterMessageSchema.infer

export const UpgradeTargetSchema = type({
  'Engine?': type(StringSchema).and(
    type('unknown').describe('The name of the upgrade target database engine.'),
  ),
  'EngineVersion?': type(StringSchema).and(
    type('unknown').describe('The version number of the upgrade target database engine.'),
  ),
  'Description?': type(StringSchema).and(
    type('unknown').describe(
      'The version of the database engine that an instance can be upgraded to.',
    ),
  ),
  'AutoUpgrade?': type(BooleanSchema).and(
    type('unknown').describe(
      'A value that indicates whether the target version is applied to any source DB instances that have <code>AutoMinorVersionUpgrade</code> set to <code>true</code>.',
    ),
  ),
  'IsMajorVersionUpgrade?': type(BooleanSchema).and(
    type('unknown').describe(
      'A value that indicates whether a database engine is upgraded to a major version.',
    ),
  ),
}).describe('The version of the database engine that an instance can be upgraded to.')

export type UpgradeTarget = typeof UpgradeTargetSchema.infer

export const ValidUpgradeTargetListSchema = type(type(UpgradeTargetSchema).and('unknown')).array()

export type ValidUpgradeTargetList = typeof ValidUpgradeTargetListSchema.infer

export const DBEngineVersionSchema = type({
  'Engine?': type(StringSchema).and(type('unknown').describe('The name of the database engine.')),
  'EngineVersion?': type(StringSchema).and(
    type('unknown').describe('The version number of the database engine.'),
  ),
  'DBParameterGroupFamily?': type(StringSchema).and(
    type('unknown').describe('The name of the parameter group family for the database engine.'),
  ),
  'DBEngineDescription?': type(StringSchema).and(
    type('unknown').describe('The description of the database engine.'),
  ),
  'DBEngineVersionDescription?': type(StringSchema).and(
    type('unknown').describe('The description of the database engine version.'),
  ),
  'ValidUpgradeTarget?': type(ValidUpgradeTargetListSchema).and(
    type('unknown').describe(
      'A list of engine versions that this database engine version can be upgraded to.',
    ),
  ),
  'ExportableLogTypes?': type(LogTypeListSchema).and(
    type('unknown').describe(
      'The types of logs that the database engine has available for export to Amazon CloudWatch Logs.',
    ),
  ),
  'SupportsLogExportsToCloudwatchLogs?': type(BooleanSchema).and(
    type('unknown').describe(
      'A value that indicates whether the engine version supports exporting the log types specified by <code>ExportableLogTypes</code> to CloudWatch Logs.',
    ),
  ),
}).describe(' Detailed information about an engine version. ')

export type DBEngineVersion = typeof DBEngineVersionSchema.infer

export const DBEngineVersionListSchema = type(type(DBEngineVersionSchema).and('unknown')).array()

export type DBEngineVersionList = typeof DBEngineVersionListSchema.infer

export const DBEngineVersionMessageSchema = type({
  'Marker?': type(StringSchema).and(
    type('unknown').describe(
      'An optional pagination token provided by a previous request. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code>.',
    ),
  ),
  'DBEngineVersions?': type(DBEngineVersionListSchema).and(
    type('unknown').describe('Detailed information about one or more engine versions.'),
  ),
}).describe('Represents the output of <a>DescribeDBEngineVersions</a>.')

export type DBEngineVersionMessage = typeof DBEngineVersionMessageSchema.infer

export const DBInstanceListSchema = type(type(DBInstanceSchema).and('unknown')).array()

export type DBInstanceList = typeof DBInstanceListSchema.infer

export const DBInstanceMessageSchema = type({
  'Marker?': type(StringSchema).and(
    type('unknown').describe(
      'An optional pagination token provided by a previous request. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code>.',
    ),
  ),
  'DBInstances?': type(DBInstanceListSchema).and(
    type('unknown').describe('Detailed information about one or more instances. '),
  ),
}).describe('Represents the output of <a>DescribeDBInstances</a>.')

export type DBInstanceMessage = typeof DBInstanceMessageSchema.infer

export const DBSubnetGroupsSchema = type(type(DBSubnetGroupSchema).and('unknown')).array()

export type DBSubnetGroups = typeof DBSubnetGroupsSchema.infer

export const DBSubnetGroupMessageSchema = type({
  'Marker?': type(StringSchema).and(
    type('unknown').describe(
      'An optional pagination token provided by a previous request. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code>.',
    ),
  ),
  'DBSubnetGroups?': type(DBSubnetGroupsSchema).and(
    type('unknown').describe('Detailed information about one or more subnet groups.'),
  ),
}).describe('Represents the output of <a>DescribeDBSubnetGroups</a>.')

export type DBSubnetGroupMessage = typeof DBSubnetGroupMessageSchema.infer

export const EngineDefaultsSchema = type({
  'DBParameterGroupFamily?': type(StringSchema).and(
    type('unknown').describe(
      'The name of the cluster parameter group family to return the engine parameter information for.',
    ),
  ),
  'Marker?': type(StringSchema).and(
    type('unknown').describe(
      'An optional pagination token provided by a previous request. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code>.',
    ),
  ),
  'Parameters?': type(ParametersListSchema).and(
    type('unknown').describe('The parameters of a particular cluster parameter group family.'),
  ),
}).describe(
  'Contains the result of a successful invocation of the <code>DescribeEngineDefaultClusterParameters</code> operation. ',
)

export type EngineDefaults = typeof EngineDefaultsSchema.infer

export const DescribeEngineDefaultClusterParametersResultSchema = type({
  'EngineDefaults?': EngineDefaultsSchema,
})

export type DescribeEngineDefaultClusterParametersResult =
  typeof DescribeEngineDefaultClusterParametersResultSchema.infer

export const EventCategoriesMapSchema = type({
  'SourceType?': type(StringSchema).and(
    type('unknown').describe('The source type that the returned categories belong to.'),
  ),
  'EventCategories?': type(EventCategoriesListSchema).and(
    type('unknown').describe('The event categories for the specified source type.'),
  ),
}).describe('An event source type, accompanied by one or more event category names.')

export type EventCategoriesMap = typeof EventCategoriesMapSchema.infer

export const EventCategoriesMapListSchema = type(
  type(EventCategoriesMapSchema).and('unknown'),
).array()

export type EventCategoriesMapList = typeof EventCategoriesMapListSchema.infer

export const EventCategoriesMessageSchema = type({
  'EventCategoriesMapList?': type(EventCategoriesMapListSchema).and(
    type('unknown').describe('A list of event category maps.'),
  ),
}).describe('Represents the output of <a>DescribeEventCategories</a>.')

export type EventCategoriesMessage = typeof EventCategoriesMessageSchema.infer

export const EventSubscriptionsListSchema = type(
  type(EventSubscriptionSchema).and('unknown'),
).array()

export type EventSubscriptionsList = typeof EventSubscriptionsListSchema.infer

export const EventSubscriptionsMessageSchema = type({
  'Marker?': type(StringSchema).and(
    type('unknown').describe(
      'An optional pagination token provided by a previous request. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code>.',
    ),
  ),
  'EventSubscriptionsList?': type(EventSubscriptionsListSchema).and(
    type('unknown').describe('A list of event subscriptions.'),
  ),
}).describe('Represents the output of <a>DescribeEventSubscriptions</a>.')

export type EventSubscriptionsMessage = typeof EventSubscriptionsMessageSchema.infer

export const SourceTypeSchema = type(
  "'db-instance' | 'db-parameter-group' | 'db-security-group' | 'db-snapshot' | 'db-cluster' | 'db-cluster-snapshot'",
)

export type SourceType = typeof SourceTypeSchema.infer

export const EventSchema = type({
  'SourceIdentifier?': type(StringSchema).and(
    type('unknown').describe('Provides the identifier for the source of the event.'),
  ),
  'SourceType?': type(SourceTypeSchema).and(
    type('unknown').describe('Specifies the source type for this event.'),
  ),
  'Message?': type(StringSchema).and(type('unknown').describe('Provides the text of this event.')),
  'EventCategories?': type(EventCategoriesListSchema).and(
    type('unknown').describe('Specifies the category for the event.'),
  ),
  'Date?': type(TStampSchema).and(
    type('unknown').describe('Specifies the date and time of the event.'),
  ),
  'SourceArn?': type(StringSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) for the event.'),
  ),
}).describe('Detailed information about an event.')

export type Event = typeof EventSchema.infer

export const EventListSchema = type(type(EventSchema).and('unknown')).array()

export type EventList = typeof EventListSchema.infer

export const EventsMessageSchema = type({
  'Marker?': type(StringSchema).and(
    type('unknown').describe(
      'An optional pagination token provided by a previous request. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code>.',
    ),
  ),
  'Events?': type(EventListSchema).and(
    type('unknown').describe('Detailed information about one or more events. '),
  ),
}).describe('Represents the output of <a>DescribeEvents</a>.')

export type EventsMessage = typeof EventsMessageSchema.infer

export const GlobalClusterListSchema = type(type(GlobalClusterSchema).and('unknown')).array()

export type GlobalClusterList = typeof GlobalClusterListSchema.infer

export const GlobalClustersMessageSchema = type({
  'Marker?': type(StringSchema).and(type('unknown').describe('<p/>')),
  'GlobalClusters?': type(GlobalClusterListSchema).and(type('unknown').describe('<p/>')),
})

export type GlobalClustersMessage = typeof GlobalClustersMessageSchema.infer

export const AvailabilityZoneListSchema = type(type(AvailabilityZoneSchema).and('unknown')).array()

export type AvailabilityZoneList = typeof AvailabilityZoneListSchema.infer

export const OrderableDBInstanceOptionSchema = type({
  'Engine?': type(StringSchema).and(type('unknown').describe('The engine type of an instance.')),
  'EngineVersion?': type(StringSchema).and(
    type('unknown').describe('The engine version of an instance.'),
  ),
  'DBInstanceClass?': type(StringSchema).and(
    type('unknown').describe('The instance class for an instance.'),
  ),
  'LicenseModel?': type(StringSchema).and(
    type('unknown').describe('The license model for an instance.'),
  ),
  'AvailabilityZones?': type(AvailabilityZoneListSchema).and(
    type('unknown').describe('A list of Availability Zones for an instance.'),
  ),
  'Vpc?': type(BooleanSchema).and(
    type('unknown').describe('Indicates whether an instance is in a virtual private cloud (VPC).'),
  ),
}).describe('The options that are available for an instance.')

export type OrderableDBInstanceOption = typeof OrderableDBInstanceOptionSchema.infer

export const OrderableDBInstanceOptionsListSchema = type(
  type(OrderableDBInstanceOptionSchema).and('unknown'),
).array()

export type OrderableDBInstanceOptionsList = typeof OrderableDBInstanceOptionsListSchema.infer

export const OrderableDBInstanceOptionsMessageSchema = type({
  'OrderableDBInstanceOptions?': type(OrderableDBInstanceOptionsListSchema).and(
    type('unknown').describe('The options that are available for a particular orderable instance.'),
  ),
  'Marker?': type(StringSchema).and(
    type('unknown').describe(
      'An optional pagination token provided by a previous request. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code>.',
    ),
  ),
}).describe('Represents the output of <a>DescribeOrderableDBInstanceOptions</a>.')

export type OrderableDBInstanceOptionsMessage = typeof OrderableDBInstanceOptionsMessageSchema.infer

export const PendingMaintenanceActionsSchema = type(
  type(ResourcePendingMaintenanceActionsSchema).and('unknown'),
).array()

export type PendingMaintenanceActions = typeof PendingMaintenanceActionsSchema.infer

export const PendingMaintenanceActionsMessageSchema = type({
  'PendingMaintenanceActions?': type(PendingMaintenanceActionsSchema).and(
    type('unknown').describe('The maintenance actions to be applied.'),
  ),
  'Marker?': type(StringSchema).and(
    type('unknown').describe(
      'An optional pagination token provided by a previous request. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code>.',
    ),
  ),
}).describe('Represents the output of <a>DescribePendingMaintenanceActions</a>.')

export type PendingMaintenanceActionsMessage = typeof PendingMaintenanceActionsMessageSchema.infer

export const FailoverDBClusterResultSchema = type({ 'DBCluster?': DBClusterSchema })

export type FailoverDBClusterResult = typeof FailoverDBClusterResultSchema.infer

export const TagListSchema = type(type(TagSchema).and('unknown')).array()

export type TagList = typeof TagListSchema.infer

export const TagListMessageSchema = type({
  'TagList?': type(TagListSchema).and(type('unknown').describe('A list of one or more tags.')),
}).describe('Represents the output of <a>ListTagsForResource</a>.')

export type TagListMessage = typeof TagListMessageSchema.infer

export const ModifyDBClusterResultSchema = type({ 'DBCluster?': DBClusterSchema })

export type ModifyDBClusterResult = typeof ModifyDBClusterResultSchema.infer

export const InvalidDBSecurityGroupStateFaultSchema = type('unknown')

export type InvalidDBSecurityGroupStateFault = typeof InvalidDBSecurityGroupStateFaultSchema.infer

export const DBClusterParameterGroupNameMessageSchema = type({
  'DBClusterParameterGroupName?': type(StringSchema).and(
    type('unknown').describe(
      '<p>The name of a cluster parameter group.</p> <p>Constraints:</p> <ul> <li> <p>Must be from 1 to 255 letters or numbers.</p> </li> <li> <p>The first character must be a letter.</p> </li> <li> <p>Cannot end with a hyphen or contain two consecutive hyphens.</p> </li> </ul> <note> <p>This value is stored as a lowercase string.</p> </note>',
    ),
  ),
}).describe('Contains the name of a cluster parameter group.')

export type DBClusterParameterGroupNameMessage =
  typeof DBClusterParameterGroupNameMessageSchema.infer

export const ModifyDBClusterSnapshotAttributeResultSchema = type({
  'DBClusterSnapshotAttributesResult?': DBClusterSnapshotAttributesResultSchema,
})

export type ModifyDBClusterSnapshotAttributeResult =
  typeof ModifyDBClusterSnapshotAttributeResultSchema.infer

export const SharedSnapshotQuotaExceededFaultSchema = type('unknown')

export type SharedSnapshotQuotaExceededFault = typeof SharedSnapshotQuotaExceededFaultSchema.infer

export const ModifyDBInstanceResultSchema = type({ 'DBInstance?': DBInstanceSchema })

export type ModifyDBInstanceResult = typeof ModifyDBInstanceResultSchema.infer

export const DBUpgradeDependencyFailureFaultSchema = type('unknown')

export type DBUpgradeDependencyFailureFault = typeof DBUpgradeDependencyFailureFaultSchema.infer

export const ModifyDBSubnetGroupResultSchema = type({ 'DBSubnetGroup?': DBSubnetGroupSchema })

export type ModifyDBSubnetGroupResult = typeof ModifyDBSubnetGroupResultSchema.infer

export const SubnetAlreadyInUseSchema = type('unknown')

export type SubnetAlreadyInUse = typeof SubnetAlreadyInUseSchema.infer

export const ModifyEventSubscriptionResultSchema = type({
  'EventSubscription?': EventSubscriptionSchema,
})

export type ModifyEventSubscriptionResult = typeof ModifyEventSubscriptionResultSchema.infer

export const ModifyGlobalClusterResultSchema = type({ 'GlobalCluster?': GlobalClusterSchema })

export type ModifyGlobalClusterResult = typeof ModifyGlobalClusterResultSchema.infer

export const RebootDBInstanceResultSchema = type({ 'DBInstance?': DBInstanceSchema })

export type RebootDBInstanceResult = typeof RebootDBInstanceResultSchema.infer

export const RemoveFromGlobalClusterResultSchema = type({ 'GlobalCluster?': GlobalClusterSchema })

export type RemoveFromGlobalClusterResult = typeof RemoveFromGlobalClusterResultSchema.infer

export const RemoveSourceIdentifierFromSubscriptionResultSchema = type({
  'EventSubscription?': EventSubscriptionSchema,
})

export type RemoveSourceIdentifierFromSubscriptionResult =
  typeof RemoveSourceIdentifierFromSubscriptionResultSchema.infer

export const RestoreDBClusterFromSnapshotResultSchema = type({ 'DBCluster?': DBClusterSchema })

export type RestoreDBClusterFromSnapshotResult =
  typeof RestoreDBClusterFromSnapshotResultSchema.infer

export const InsufficientDBClusterCapacityFaultSchema = type('unknown')

export type InsufficientDBClusterCapacityFault =
  typeof InsufficientDBClusterCapacityFaultSchema.infer

export const InvalidDBSnapshotStateFaultSchema = type('unknown')

export type InvalidDBSnapshotStateFault = typeof InvalidDBSnapshotStateFaultSchema.infer

export const InvalidRestoreFaultSchema = type('unknown')

export type InvalidRestoreFault = typeof InvalidRestoreFaultSchema.infer

export const RestoreDBClusterToPointInTimeResultSchema = type({ 'DBCluster?': DBClusterSchema })

export type RestoreDBClusterToPointInTimeResult =
  typeof RestoreDBClusterToPointInTimeResultSchema.infer

export const StartDBClusterResultSchema = type({ 'DBCluster?': DBClusterSchema })

export type StartDBClusterResult = typeof StartDBClusterResultSchema.infer

export const StopDBClusterResultSchema = type({ 'DBCluster?': DBClusterSchema })

export type StopDBClusterResult = typeof StopDBClusterResultSchema.infer

export const AddSourceIdentifierToSubscriptionMessageSchema = type({
  SubscriptionName: type(StringSchema).and(
    type('unknown').describe(
      'The name of the Amazon DocumentDB event notification subscription that you want to add a source identifier to.',
    ),
  ),
  SourceIdentifier: type(StringSchema).and(
    type('unknown').describe(
      '<p>The identifier of the event source to be added:</p> <ul> <li> <p>If the source type is an instance, a <code>DBInstanceIdentifier</code> must be provided.</p> </li> <li> <p>If the source type is a security group, a <code>DBSecurityGroupName</code> must be provided.</p> </li> <li> <p>If the source type is a parameter group, a <code>DBParameterGroupName</code> must be provided.</p> </li> <li> <p>If the source type is a snapshot, a <code>DBSnapshotIdentifier</code> must be provided.</p> </li> </ul>',
    ),
  ),
}).describe('Represents the input to <a>AddSourceIdentifierToSubscription</a>. ')

export type AddSourceIdentifierToSubscriptionMessage =
  typeof AddSourceIdentifierToSubscriptionMessageSchema.infer

export const AddTagsToResourceMessageSchema = type({
  ResourceName: type(StringSchema).and(
    type('unknown').describe(
      'The Amazon DocumentDB resource that the tags are added to. This value is an Amazon Resource Name .',
    ),
  ),
  Tags: type(TagListSchema).and(
    type('unknown').describe('The tags to be assigned to the Amazon DocumentDB resource.'),
  ),
}).describe('Represents the input to <a>AddTagsToResource</a>. ')

export type AddTagsToResourceMessage = typeof AddTagsToResourceMessageSchema.infer

export const ApplyPendingMaintenanceActionMessageSchema = type({
  ResourceIdentifier: type(StringSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the resource that the pending maintenance action applies to.',
    ),
  ),
  ApplyAction: type(StringSchema).and(
    type('unknown').describe(
      '<p>The pending maintenance action to apply to this resource.</p> <p>Valid values: <code>system-update</code>, <code>db-upgrade</code> </p>',
    ),
  ),
  OptInType: type(StringSchema).and(
    type('unknown').describe(
      "<p>A value that specifies the type of opt-in request or undoes an opt-in request. An opt-in request of type <code>immediate</code> can't be undone.</p> <p>Valid values:</p> <ul> <li> <p> <code>immediate</code> - Apply the maintenance action immediately.</p> </li> <li> <p> <code>next-maintenance</code> - Apply the maintenance action during the next maintenance window for the resource. </p> </li> <li> <p> <code>undo-opt-in</code> - Cancel any existing <code>next-maintenance</code> opt-in requests.</p> </li> </ul>",
    ),
  ),
}).describe('Represents the input to <a>ApplyPendingMaintenanceAction</a>. ')

export type ApplyPendingMaintenanceActionMessage =
  typeof ApplyPendingMaintenanceActionMessageSchema.infer

export const CloudwatchLogsExportConfigurationSchema = type({
  'EnableLogTypes?': type(LogTypeListSchema).and(
    type('unknown').describe('The list of log types to enable.'),
  ),
  'DisableLogTypes?': type(LogTypeListSchema).and(
    type('unknown').describe('The list of log types to disable.'),
  ),
}).describe(
  '<p>The configuration setting for the log types to be enabled for export to Amazon CloudWatch Logs for a specific instance or cluster.</p> <p>The <code>EnableLogTypes</code> and <code>DisableLogTypes</code> arrays determine which logs are exported (or not exported) to CloudWatch Logs. The values within these arrays depend on the engine that is being used.</p>',
)

export type CloudwatchLogsExportConfiguration = typeof CloudwatchLogsExportConfigurationSchema.infer

export const CopyDBClusterParameterGroupMessageSchema = type({
  SourceDBClusterParameterGroupIdentifier: type(StringSchema).and(
    type('unknown').describe(
      '<p>The identifier or Amazon Resource Name (ARN) for the source cluster parameter group.</p> <p>Constraints:</p> <ul> <li> <p>Must specify a valid cluster parameter group.</p> </li> <li> <p>If the source cluster parameter group is in the same Amazon Web Services Region as the copy, specify a valid parameter group identifier; for example, <code>my-db-cluster-param-group</code>, or a valid ARN.</p> </li> <li> <p>If the source parameter group is in a different Amazon Web Services Region than the copy, specify a valid cluster parameter group ARN; for example, <code>arn:aws:rds:us-east-1:123456789012:sample-cluster:sample-parameter-group</code>.</p> </li> </ul>',
    ),
  ),
  TargetDBClusterParameterGroupIdentifier: type(StringSchema).and(
    type('unknown').describe(
      '<p>The identifier for the copied cluster parameter group.</p> <p>Constraints:</p> <ul> <li> <p>Cannot be null, empty, or blank.</p> </li> <li> <p>Must contain from 1 to 255 letters, numbers, or hyphens. </p> </li> <li> <p>The first character must be a letter.</p> </li> <li> <p>Cannot end with a hyphen or contain two consecutive hyphens. </p> </li> </ul> <p>Example: <code>my-cluster-param-group1</code> </p>',
    ),
  ),
  TargetDBClusterParameterGroupDescription: type(StringSchema).and(
    type('unknown').describe('A description for the copied cluster parameter group.'),
  ),
  'Tags?': type(TagListSchema).and(
    type('unknown').describe('The tags that are to be assigned to the parameter group.'),
  ),
}).describe('Represents the input to <a>CopyDBClusterParameterGroup</a>. ')

export type CopyDBClusterParameterGroupMessage =
  typeof CopyDBClusterParameterGroupMessageSchema.infer

export const CopyDBClusterSnapshotMessageSchema = type({
  SourceDBClusterSnapshotIdentifier: type(StringSchema).and(
    type('unknown').describe(
      '<p>The identifier of the cluster snapshot to copy. This parameter is not case sensitive.</p> <p>Constraints:</p> <ul> <li> <p>Must specify a valid system snapshot in the <i>available</i> state.</p> </li> <li> <p>If the source snapshot is in the same Amazon Web Services Region as the copy, specify a valid snapshot identifier.</p> </li> <li> <p>If the source snapshot is in a different Amazon Web Services Region than the copy, specify a valid cluster snapshot ARN.</p> </li> </ul> <p>Example: <code>my-cluster-snapshot1</code> </p>',
    ),
  ),
  TargetDBClusterSnapshotIdentifier: type(StringSchema).and(
    type('unknown').describe(
      '<p>The identifier of the new cluster snapshot to create from the source cluster snapshot. This parameter is not case sensitive.</p> <p>Constraints:</p> <ul> <li> <p>Must contain from 1 to 63 letters, numbers, or hyphens. </p> </li> <li> <p>The first character must be a letter.</p> </li> <li> <p>Cannot end with a hyphen or contain two consecutive hyphens. </p> </li> </ul> <p>Example: <code>my-cluster-snapshot2</code> </p>',
    ),
  ),
  'KmsKeyId?': type(StringSchema).and(
    type('unknown').describe(
      "<p>The KMS key ID for an encrypted cluster snapshot. The KMS key ID is the Amazon Resource Name (ARN), KMS key identifier, or the KMS key alias for the KMS encryption key. </p> <p>If you copy an encrypted cluster snapshot from your Amazon Web Services account, you can specify a value for <code>KmsKeyId</code> to encrypt the copy with a new KMS encryption key. If you don't specify a value for <code>KmsKeyId</code>, then the copy of the cluster snapshot is encrypted with the same KMS key as the source cluster snapshot.</p> <p>If you copy an encrypted cluster snapshot that is shared from another Amazon Web Services account, then you must specify a value for <code>KmsKeyId</code>.</p> <p>To copy an encrypted cluster snapshot to another Amazon Web Services Region, set <code>KmsKeyId</code> to the KMS key ID that you want to use to encrypt the copy of the cluster snapshot in the destination Region. KMS encryption keys are specific to the Amazon Web Services Region that they are created in, and you can't use encryption keys from one Amazon Web Services Region in another Amazon Web Services Region.</p> <p>If you copy an unencrypted cluster snapshot and specify a value for the <code>KmsKeyId</code> parameter, an error is returned.</p>",
    ),
  ),
  'PreSignedUrl?': type(StringSchema).and(
    type('unknown').describe(
      "<p>The URL that contains a Signature Version 4 signed request for the<code>CopyDBClusterSnapshot</code> API action in the Amazon Web Services Region that contains the source cluster snapshot to copy. You must use the <code>PreSignedUrl</code> parameter when copying a cluster snapshot from another Amazon Web Services Region.</p> <p>If you are using an Amazon Web Services SDK tool or the CLI, you can specify <code>SourceRegion</code> (or <code>--source-region</code> for the CLI) instead of specifying <code>PreSignedUrl</code> manually. Specifying <code>SourceRegion</code> autogenerates a pre-signed URL that is a valid request for the operation that can be executed in the source Amazon Web Services Region.</p> <p>The presigned URL must be a valid request for the <code>CopyDBClusterSnapshot</code> API action that can be executed in the source Amazon Web Services Region that contains the cluster snapshot to be copied. The presigned URL request must contain the following parameter values:</p> <ul> <li> <p> <code>SourceRegion</code> - The ID of the region that contains the snapshot to be copied.</p> </li> <li> <p> <code>SourceDBClusterSnapshotIdentifier</code> - The identifier for the the encrypted cluster snapshot to be copied. This identifier must be in the Amazon Resource Name (ARN) format for the source Amazon Web Services Region. For example, if you are copying an encrypted cluster snapshot from the us-east-1 Amazon Web Services Region, then your <code>SourceDBClusterSnapshotIdentifier</code> looks something like the following: <code>arn:aws:rds:us-east-1:12345678012:sample-cluster:sample-cluster-snapshot</code>.</p> </li> <li> <p> <code>TargetDBClusterSnapshotIdentifier</code> - The identifier for the new cluster snapshot to be created. This parameter isn't case sensitive.</p> </li> </ul>",
    ),
  ),
  'CopyTags?': type(BooleanOptionalSchema).and(
    type('unknown').describe(
      'Set to <code>true</code> to copy all tags from the source cluster snapshot to the target cluster snapshot, and otherwise <code>false</code>. The default is <code>false</code>.',
    ),
  ),
  'Tags?': type(TagListSchema).and(
    type('unknown').describe('The tags to be assigned to the cluster snapshot.'),
  ),
}).describe('Represents the input to <a>CopyDBClusterSnapshot</a>. ')

export type CopyDBClusterSnapshotMessage = typeof CopyDBClusterSnapshotMessageSchema.infer

export const VpcSecurityGroupIdListSchema = type(type(StringSchema).and('unknown')).array()

export type VpcSecurityGroupIdList = typeof VpcSecurityGroupIdListSchema.infer

export const CreateDBClusterMessageSchema = type({
  'AvailabilityZones?': type(AvailabilityZonesSchema).and(
    type('unknown').describe(
      'A list of Amazon EC2 Availability Zones that instances in the cluster can be created in.',
    ),
  ),
  'BackupRetentionPeriod?': type(IntegerOptionalSchema).and(
    type('unknown').describe(
      '<p>The number of days for which automated backups are retained. You must specify a minimum value of 1.</p> <p>Default: 1</p> <p>Constraints:</p> <ul> <li> <p>Must be a value from 1 to 35.</p> </li> </ul>',
    ),
  ),
  DBClusterIdentifier: type(StringSchema).and(
    type('unknown').describe(
      '<p>The cluster identifier. This parameter is stored as a lowercase string.</p> <p>Constraints:</p> <ul> <li> <p>Must contain from 1 to 63 letters, numbers, or hyphens. </p> </li> <li> <p>The first character must be a letter.</p> </li> <li> <p>Cannot end with a hyphen or contain two consecutive hyphens. </p> </li> </ul> <p>Example: <code>my-cluster</code> </p>',
    ),
  ),
  'DBClusterParameterGroupName?': type(StringSchema).and(
    type('unknown').describe(
      'The name of the cluster parameter group to associate with this cluster.',
    ),
  ),
  'VpcSecurityGroupIds?': type(VpcSecurityGroupIdListSchema).and(
    type('unknown').describe('A list of EC2 VPC security groups to associate with this cluster. '),
  ),
  'DBSubnetGroupName?': type(StringSchema).and(
    type('unknown').describe(
      '<p>A subnet group to associate with this cluster.</p> <p>Constraints: Must match the name of an existing <code>DBSubnetGroup</code>. Must not be default.</p> <p>Example: <code>mySubnetgroup</code> </p>',
    ),
  ),
  Engine: type(StringSchema).and(
    type('unknown').describe(
      '<p>The name of the database engine to be used for this cluster.</p> <p>Valid values: <code>docdb</code> </p>',
    ),
  ),
  'EngineVersion?': type(StringSchema).and(
    type('unknown').describe(
      'The version number of the database engine to use. The <code>--engine-version</code> will default to the latest major engine version. For production workloads, we recommend explicitly declaring this parameter with the intended major engine version.',
    ),
  ),
  'Port?': type(IntegerOptionalSchema).and(
    type('unknown').describe(
      'The port number on which the instances in the cluster accept connections.',
    ),
  ),
  'MasterUsername?': type(StringSchema).and(
    type('unknown').describe(
      '<p>The name of the master user for the cluster.</p> <p>Constraints:</p> <ul> <li> <p>Must be from 1 to 63 letters or numbers.</p> </li> <li> <p>The first character must be a letter.</p> </li> <li> <p>Cannot be a reserved word for the chosen database engine. </p> </li> </ul>',
    ),
  ),
  'MasterUserPassword?': type(StringSchema).and(
    type('unknown').describe(
      '<p>The password for the master database user. This password can contain any printable ASCII character except forward slash (/), double quote ("), or the "at" symbol (@).</p> <p>Constraints: Must contain from 8 to 100 characters.</p>',
    ),
  ),
  'PreferredBackupWindow?': type(StringSchema).and(
    type('unknown').describe(
      '<p>The daily time range during which automated backups are created if automated backups are enabled using the <code>BackupRetentionPeriod</code> parameter. </p> <p>The default is a 30-minute window selected at random from an 8-hour block of time for each Amazon Web Services Region. </p> <p>Constraints:</p> <ul> <li> <p>Must be in the format <code>hh24:mi-hh24:mi</code>.</p> </li> <li> <p>Must be in Universal Coordinated Time (UTC).</p> </li> <li> <p>Must not conflict with the preferred maintenance window. </p> </li> <li> <p>Must be at least 30 minutes.</p> </li> </ul>',
    ),
  ),
  'PreferredMaintenanceWindow?': type(StringSchema).and(
    type('unknown').describe(
      '<p>The weekly time range during which system maintenance can occur, in Universal Coordinated Time (UTC).</p> <p>Format: <code>ddd:hh24:mi-ddd:hh24:mi</code> </p> <p>The default is a 30-minute window selected at random from an 8-hour block of time for each Amazon Web Services Region, occurring on a random day of the week.</p> <p>Valid days: Mon, Tue, Wed, Thu, Fri, Sat, Sun</p> <p>Constraints: Minimum 30-minute window.</p>',
    ),
  ),
  'Tags?': type(TagListSchema).and(
    type('unknown').describe('The tags to be assigned to the cluster.'),
  ),
  'StorageEncrypted?': type(BooleanOptionalSchema).and(
    type('unknown').describe('Specifies whether the cluster is encrypted.'),
  ),
  'KmsKeyId?': type(StringSchema).and(
    type('unknown').describe(
      '<p>The KMS key identifier for an encrypted cluster.</p> <p>The KMS key identifier is the Amazon Resource Name (ARN) for the KMS encryption key. If you are creating a cluster using the same Amazon Web Services account that owns the KMS encryption key that is used to encrypt the new cluster, you can use the KMS key alias instead of the ARN for the KMS encryption key.</p> <p>If an encryption key is not specified in <code>KmsKeyId</code>: </p> <ul> <li> <p>If the <code>StorageEncrypted</code> parameter is <code>true</code>, Amazon DocumentDB uses your default encryption key. </p> </li> </ul> <p>KMS creates the default encryption key for your Amazon Web Services account. Your Amazon Web Services account has a different default encryption key for each Amazon Web Services Regions.</p>',
    ),
  ),
  'PreSignedUrl?': type(StringSchema).and(type('unknown').describe('Not currently supported. ')),
  'EnableCloudwatchLogsExports?': type(LogTypeListSchema).and(
    type('unknown').describe(
      'A list of log types that need to be enabled for exporting to Amazon CloudWatch Logs. You can enable audit logs or profiler logs. For more information, see <a href="https://docs.aws.amazon.com/documentdb/latest/developerguide/event-auditing.html"> Auditing Amazon DocumentDB Events</a> and <a href="https://docs.aws.amazon.com/documentdb/latest/developerguide/profiling.html"> Profiling Amazon DocumentDB Operations</a>. ',
    ),
  ),
  'DeletionProtection?': type(BooleanOptionalSchema).and(
    type('unknown').describe(
      'Specifies whether this cluster can be deleted. If <code>DeletionProtection</code> is enabled, the cluster cannot be deleted unless it is modified and <code>DeletionProtection</code> is disabled. <code>DeletionProtection</code> protects clusters from being accidentally deleted.',
    ),
  ),
  'GlobalClusterIdentifier?': type(GlobalClusterIdentifierSchema).and(
    type('unknown').describe('The cluster identifier of the new global cluster.'),
  ),
}).describe('Represents the input to <a>CreateDBCluster</a>. ')

export type CreateDBClusterMessage = typeof CreateDBClusterMessageSchema.infer

export const CreateDBClusterParameterGroupMessageSchema = type({
  DBClusterParameterGroupName: type(StringSchema).and(
    type('unknown').describe(
      '<p>The name of the cluster parameter group.</p> <p>Constraints:</p> <ul> <li> <p>Must not match the name of an existing <code>DBClusterParameterGroup</code>.</p> </li> </ul> <note> <p>This value is stored as a lowercase string.</p> </note>',
    ),
  ),
  DBParameterGroupFamily: type(StringSchema).and(
    type('unknown').describe('The cluster parameter group family name.'),
  ),
  Description: type(StringSchema).and(
    type('unknown').describe('The description for the cluster parameter group.'),
  ),
  'Tags?': type(TagListSchema).and(
    type('unknown').describe('The tags to be assigned to the cluster parameter group.'),
  ),
}).describe('Represents the input of <a>CreateDBClusterParameterGroup</a>.')

export type CreateDBClusterParameterGroupMessage =
  typeof CreateDBClusterParameterGroupMessageSchema.infer

export const CreateDBClusterSnapshotMessageSchema = type({
  DBClusterSnapshotIdentifier: type(StringSchema).and(
    type('unknown').describe(
      '<p>The identifier of the cluster snapshot. This parameter is stored as a lowercase string.</p> <p>Constraints:</p> <ul> <li> <p>Must contain from 1 to 63 letters, numbers, or hyphens.</p> </li> <li> <p>The first character must be a letter.</p> </li> <li> <p>Cannot end with a hyphen or contain two consecutive hyphens. </p> </li> </ul> <p>Example: <code>my-cluster-snapshot1</code> </p>',
    ),
  ),
  DBClusterIdentifier: type(StringSchema).and(
    type('unknown').describe(
      '<p>The identifier of the cluster to create a snapshot for. This parameter is not case sensitive.</p> <p>Constraints:</p> <ul> <li> <p>Must match the identifier of an existing <code>DBCluster</code>.</p> </li> </ul> <p>Example: <code>my-cluster</code> </p>',
    ),
  ),
  'Tags?': type(TagListSchema).and(
    type('unknown').describe('The tags to be assigned to the cluster snapshot.'),
  ),
}).describe('Represents the input of <a>CreateDBClusterSnapshot</a>.')

export type CreateDBClusterSnapshotMessage = typeof CreateDBClusterSnapshotMessageSchema.infer

export const CreateDBInstanceMessageSchema = type({
  DBInstanceIdentifier: type(StringSchema).and(
    type('unknown').describe(
      '<p>The instance identifier. This parameter is stored as a lowercase string.</p> <p>Constraints:</p> <ul> <li> <p>Must contain from 1 to 63 letters, numbers, or hyphens.</p> </li> <li> <p>The first character must be a letter.</p> </li> <li> <p>Cannot end with a hyphen or contain two consecutive hyphens.</p> </li> </ul> <p>Example: <code>mydbinstance</code> </p>',
    ),
  ),
  DBInstanceClass: type(StringSchema).and(
    type('unknown').describe(
      'The compute and memory capacity of the instance; for example, <code>db.r5.large</code>. ',
    ),
  ),
  Engine: type(StringSchema).and(
    type('unknown').describe(
      '<p>The name of the database engine to be used for this instance.</p> <p>Valid value: <code>docdb</code> </p>',
    ),
  ),
  'AvailabilityZone?': type(StringSchema).and(
    type('unknown').describe(
      "<p>The Amazon EC2 Availability Zone that the instance is created in. </p> <p>Default: A random, system-chosen Availability Zone in the endpoint's Amazon Web Services Region.</p> <p>Example: <code>us-east-1d</code> </p>",
    ),
  ),
  'PreferredMaintenanceWindow?': type(StringSchema).and(
    type('unknown').describe(
      '<p>The time range each week during which system maintenance can occur, in Universal Coordinated Time (UTC).</p> <p> Format: <code>ddd:hh24:mi-ddd:hh24:mi</code> </p> <p>The default is a 30-minute window selected at random from an 8-hour block of time for each Amazon Web Services Region, occurring on a random day of the week. </p> <p>Valid days: Mon, Tue, Wed, Thu, Fri, Sat, Sun</p> <p>Constraints: Minimum 30-minute window.</p>',
    ),
  ),
  'AutoMinorVersionUpgrade?': type(BooleanOptionalSchema).and(
    type('unknown').describe(
      '<p>This parameter does not apply to Amazon DocumentDB. Amazon DocumentDB does not perform minor version upgrades regardless of the value set.</p> <p>Default: <code>false</code> </p>',
    ),
  ),
  'Tags?': type(TagListSchema).and(
    type('unknown').describe(
      'The tags to be assigned to the instance. You can assign up to 10 tags to an instance.',
    ),
  ),
  DBClusterIdentifier: type(StringSchema).and(
    type('unknown').describe('The identifier of the cluster that the instance will belong to.'),
  ),
  'CopyTagsToSnapshot?': type(BooleanOptionalSchema).and(
    type('unknown').describe(
      'A value that indicates whether to copy tags from the DB instance to snapshots of the DB instance. By default, tags are not copied.',
    ),
  ),
  'PromotionTier?': type(IntegerOptionalSchema).and(
    type('unknown').describe(
      '<p>A value that specifies the order in which an Amazon DocumentDB replica is promoted to the primary instance after a failure of the existing primary instance.</p> <p>Default: 1</p> <p>Valid values: 0-15</p>',
    ),
  ),
  'EnablePerformanceInsights?': type(BooleanOptionalSchema).and(
    type('unknown').describe(
      'A value that indicates whether to enable Performance Insights for the DB Instance. For more information, see <a href="https://docs.aws.amazon.com/documentdb/latest/developerguide/performance-insights.html">Using Amazon Performance Insights</a>.',
    ),
  ),
  'PerformanceInsightsKMSKeyId?': type(StringSchema).and(
    type('unknown').describe(
      '<p>The KMS key identifier for encryption of Performance Insights data.</p> <p>The KMS key identifier is the key ARN, key ID, alias ARN, or alias name for the KMS key.</p> <p>If you do not specify a value for PerformanceInsightsKMSKeyId, then Amazon DocumentDB uses your default KMS key. There is a default KMS key for your Amazon Web Services account. Your Amazon Web Services account has a different default KMS key for each Amazon Web Services region.</p>',
    ),
  ),
}).describe('Represents the input to <a>CreateDBInstance</a>.')

export type CreateDBInstanceMessage = typeof CreateDBInstanceMessageSchema.infer

export const SubnetIdentifierListSchema = type(type(StringSchema).and('unknown')).array()

export type SubnetIdentifierList = typeof SubnetIdentifierListSchema.infer

export const CreateDBSubnetGroupMessageSchema = type({
  DBSubnetGroupName: type(StringSchema).and(
    type('unknown').describe(
      '<p>The name for the subnet group. This value is stored as a lowercase string.</p> <p>Constraints: Must contain no more than 255 letters, numbers, periods, underscores, spaces, or hyphens. Must not be default.</p> <p>Example: <code>mySubnetgroup</code> </p>',
    ),
  ),
  DBSubnetGroupDescription: type(StringSchema).and(
    type('unknown').describe('The description for the subnet group.'),
  ),
  SubnetIds: type(SubnetIdentifierListSchema).and(
    type('unknown').describe('The Amazon EC2 subnet IDs for the subnet group.'),
  ),
  'Tags?': type(TagListSchema).and(
    type('unknown').describe('The tags to be assigned to the subnet group.'),
  ),
}).describe('Represents the input to <a>CreateDBSubnetGroup</a>.')

export type CreateDBSubnetGroupMessage = typeof CreateDBSubnetGroupMessageSchema.infer

export const CreateEventSubscriptionMessageSchema = type({
  SubscriptionName: type(StringSchema).and(
    type('unknown').describe(
      '<p>The name of the subscription.</p> <p>Constraints: The name must be fewer than 255 characters.</p>',
    ),
  ),
  SnsTopicArn: type(StringSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the SNS topic created for event notification. Amazon SNS creates the ARN when you create a topic and subscribe to it.',
    ),
  ),
  'SourceType?': type(StringSchema).and(
    type('unknown').describe(
      '<p>The type of source that is generating the events. For example, if you want to be notified of events generated by an instance, you would set this parameter to <code>db-instance</code>. If this value is not specified, all events are returned.</p> <p>Valid values: <code>db-instance</code>, <code>db-cluster</code>, <code>db-parameter-group</code>, <code>db-security-group</code>, <code>db-cluster-snapshot</code> </p>',
    ),
  ),
  'EventCategories?': type(EventCategoriesListSchema).and(
    type('unknown').describe(
      ' A list of event categories for a <code>SourceType</code> that you want to subscribe to. ',
    ),
  ),
  'SourceIds?': type(SourceIdsListSchema).and(
    type('unknown').describe(
      "<p>The list of identifiers of the event sources for which events are returned. If not specified, then all sources are included in the response. An identifier must begin with a letter and must contain only ASCII letters, digits, and hyphens; it can't end with a hyphen or contain two consecutive hyphens.</p> <p>Constraints:</p> <ul> <li> <p>If <code>SourceIds</code> are provided, <code>SourceType</code> must also be provided.</p> </li> <li> <p>If the source type is an instance, a <code>DBInstanceIdentifier</code> must be provided.</p> </li> <li> <p>If the source type is a security group, a <code>DBSecurityGroupName</code> must be provided.</p> </li> <li> <p>If the source type is a parameter group, a <code>DBParameterGroupName</code> must be provided.</p> </li> <li> <p>If the source type is a snapshot, a <code>DBSnapshotIdentifier</code> must be provided.</p> </li> </ul>",
    ),
  ),
  'Enabled?': type(BooleanOptionalSchema).and(
    type('unknown').describe(
      ' A Boolean value; set to <code>true</code> to activate the subscription, set to <code>false</code> to create the subscription but not active it. ',
    ),
  ),
  'Tags?': type(TagListSchema).and(
    type('unknown').describe('The tags to be assigned to the event subscription.'),
  ),
}).describe('Represents the input to <a>CreateEventSubscription</a>.')

export type CreateEventSubscriptionMessage = typeof CreateEventSubscriptionMessageSchema.infer

export const CreateGlobalClusterMessageSchema = type({
  GlobalClusterIdentifier: type(GlobalClusterIdentifierSchema).and(
    type('unknown').describe('The cluster identifier of the new global cluster.'),
  ),
  'SourceDBClusterIdentifier?': type(StringSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) to use as the primary cluster of the global cluster. This parameter is optional.',
    ),
  ),
  'Engine?': type(StringSchema).and(
    type('unknown').describe('The name of the database engine to be used for this cluster.'),
  ),
  'EngineVersion?': type(StringSchema).and(
    type('unknown').describe('The engine version of the global cluster.'),
  ),
  'DeletionProtection?': type(BooleanOptionalSchema).and(
    type('unknown').describe(
      "The deletion protection setting for the new global cluster. The global cluster can't be deleted when deletion protection is enabled. ",
    ),
  ),
  'DatabaseName?': type(StringSchema).and(
    type('unknown').describe(
      'The name for your database of up to 64 alpha-numeric characters. If you do not provide a name, Amazon DocumentDB will not create a database in the global cluster you are creating.',
    ),
  ),
  'StorageEncrypted?': type(BooleanOptionalSchema).and(
    type('unknown').describe('The storage encryption setting for the new global cluster. '),
  ),
}).describe('Represents the input to <a>CreateGlobalCluster</a>.')

export type CreateGlobalClusterMessage = typeof CreateGlobalClusterMessageSchema.infer

export const DeleteDBClusterMessageSchema = type({
  DBClusterIdentifier: type(StringSchema).and(
    type('unknown').describe(
      "<p>The cluster identifier for the cluster to be deleted. This parameter isn't case sensitive.</p> <p>Constraints:</p> <ul> <li> <p>Must match an existing <code>DBClusterIdentifier</code>.</p> </li> </ul>",
    ),
  ),
  'SkipFinalSnapshot?': type(BooleanSchema).and(
    type('unknown').describe(
      '<p> Determines whether a final cluster snapshot is created before the cluster is deleted. If <code>true</code> is specified, no cluster snapshot is created. If <code>false</code> is specified, a cluster snapshot is created before the DB cluster is deleted. </p> <note> <p>If <code>SkipFinalSnapshot</code> is <code>false</code>, you must specify a <code>FinalDBSnapshotIdentifier</code> parameter.</p> </note> <p>Default: <code>false</code> </p>',
    ),
  ),
  'FinalDBSnapshotIdentifier?': type(StringSchema).and(
    type('unknown').describe(
      '<p> The cluster snapshot identifier of the new cluster snapshot created when <code>SkipFinalSnapshot</code> is set to <code>false</code>. </p> <note> <p> Specifying this parameter and also setting the <code>SkipFinalShapshot</code> parameter to <code>true</code> results in an error. </p> </note> <p>Constraints:</p> <ul> <li> <p>Must be from 1 to 255 letters, numbers, or hyphens.</p> </li> <li> <p>The first character must be a letter.</p> </li> <li> <p>Cannot end with a hyphen or contain two consecutive hyphens.</p> </li> </ul>',
    ),
  ),
}).describe('Represents the input to <a>DeleteDBCluster</a>.')

export type DeleteDBClusterMessage = typeof DeleteDBClusterMessageSchema.infer

export const DeleteDBClusterParameterGroupMessageSchema = type({
  DBClusterParameterGroupName: type(StringSchema).and(
    type('unknown').describe(
      "<p>The name of the cluster parameter group.</p> <p>Constraints:</p> <ul> <li> <p>Must be the name of an existing cluster parameter group.</p> </li> <li> <p>You can't delete a default cluster parameter group.</p> </li> <li> <p>Cannot be associated with any clusters.</p> </li> </ul>",
    ),
  ),
}).describe('Represents the input to <a>DeleteDBClusterParameterGroup</a>.')

export type DeleteDBClusterParameterGroupMessage =
  typeof DeleteDBClusterParameterGroupMessageSchema.infer

export const DeleteDBClusterSnapshotMessageSchema = type({
  DBClusterSnapshotIdentifier: type(StringSchema).and(
    type('unknown').describe(
      '<p>The identifier of the cluster snapshot to delete.</p> <p>Constraints: Must be the name of an existing cluster snapshot in the <code>available</code> state.</p>',
    ),
  ),
}).describe('Represents the input to <a>DeleteDBClusterSnapshot</a>.')

export type DeleteDBClusterSnapshotMessage = typeof DeleteDBClusterSnapshotMessageSchema.infer

export const DeleteDBInstanceMessageSchema = type({
  DBInstanceIdentifier: type(StringSchema).and(
    type('unknown').describe(
      "<p>The instance identifier for the instance to be deleted. This parameter isn't case sensitive.</p> <p>Constraints:</p> <ul> <li> <p>Must match the name of an existing instance.</p> </li> </ul>",
    ),
  ),
}).describe('Represents the input to <a>DeleteDBInstance</a>.')

export type DeleteDBInstanceMessage = typeof DeleteDBInstanceMessageSchema.infer

export const DeleteDBSubnetGroupMessageSchema = type({
  DBSubnetGroupName: type(StringSchema).and(
    type('unknown').describe(
      "<p>The name of the database subnet group to delete.</p> <note> <p>You can't delete the default subnet group.</p> </note> <p>Constraints:</p> <p>Must match the name of an existing <code>DBSubnetGroup</code>. Must not be default.</p> <p>Example: <code>mySubnetgroup</code> </p>",
    ),
  ),
}).describe('Represents the input to <a>DeleteDBSubnetGroup</a>.')

export type DeleteDBSubnetGroupMessage = typeof DeleteDBSubnetGroupMessageSchema.infer

export const DeleteEventSubscriptionMessageSchema = type({
  SubscriptionName: type(StringSchema).and(
    type('unknown').describe(
      'The name of the Amazon DocumentDB event notification subscription that you want to delete.',
    ),
  ),
}).describe('Represents the input to <a>DeleteEventSubscription</a>.')

export type DeleteEventSubscriptionMessage = typeof DeleteEventSubscriptionMessageSchema.infer

export const DeleteGlobalClusterMessageSchema = type({
  GlobalClusterIdentifier: type(GlobalClusterIdentifierSchema).and(
    type('unknown').describe('The cluster identifier of the global cluster being deleted.'),
  ),
}).describe('Represents the input to <a>DeleteGlobalCluster</a>.')

export type DeleteGlobalClusterMessage = typeof DeleteGlobalClusterMessageSchema.infer

export const FilterListSchema = type(type(FilterSchema).and('unknown')).array()

export type FilterList = typeof FilterListSchema.infer

export const DescribeCertificatesMessageSchema = type({
  'CertificateIdentifier?': type(StringSchema).and(
    type('unknown').describe(
      '<p>The user-supplied certificate identifier. If this parameter is specified, information for only the specified certificate is returned. If this parameter is omitted, a list of up to <code>MaxRecords</code> certificates is returned. This parameter is not case sensitive.</p> <p>Constraints</p> <ul> <li> <p>Must match an existing <code>CertificateIdentifier</code>.</p> </li> </ul>',
    ),
  ),
  'Filters?': type(FilterListSchema).and(
    type('unknown').describe('This parameter is not currently supported.'),
  ),
  'MaxRecords?': type(IntegerOptionalSchema).and(
    type('unknown').describe(
      '<p>The maximum number of records to include in the response. If more records exist than the specified <code>MaxRecords</code> value, a pagination token called a marker is included in the response so that the remaining results can be retrieved.</p> <p>Default: 100</p> <p>Constraints:</p> <ul> <li> <p>Minimum: 20</p> </li> <li> <p>Maximum: 100</p> </li> </ul>',
    ),
  ),
  'Marker?': type(StringSchema).and(
    type('unknown').describe(
      'An optional pagination token provided by a previous <code>DescribeCertificates</code> request. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code>.',
    ),
  ),
})

export type DescribeCertificatesMessage = typeof DescribeCertificatesMessageSchema.infer

export const DescribeDBClusterParameterGroupsMessageSchema = type({
  'DBClusterParameterGroupName?': type(StringSchema).and(
    type('unknown').describe(
      '<p>The name of a specific cluster parameter group to return details for.</p> <p>Constraints:</p> <ul> <li> <p>If provided, must match the name of an existing <code>DBClusterParameterGroup</code>.</p> </li> </ul>',
    ),
  ),
  'Filters?': type(FilterListSchema).and(
    type('unknown').describe('This parameter is not currently supported.'),
  ),
  'MaxRecords?': type(IntegerOptionalSchema).and(
    type('unknown').describe(
      '<p> The maximum number of records to include in the response. If more records exist than the specified <code>MaxRecords</code> value, a pagination token (marker) is included in the response so that the remaining results can be retrieved.</p> <p>Default: 100</p> <p>Constraints: Minimum 20, maximum 100.</p>',
    ),
  ),
  'Marker?': type(StringSchema).and(
    type('unknown').describe(
      'An optional pagination token provided by a previous request. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code>.',
    ),
  ),
}).describe('Represents the input to <a>DescribeDBClusterParameterGroups</a>.')

export type DescribeDBClusterParameterGroupsMessage =
  typeof DescribeDBClusterParameterGroupsMessageSchema.infer

export const DescribeDBClusterParametersMessageSchema = type({
  DBClusterParameterGroupName: type(StringSchema).and(
    type('unknown').describe(
      '<p>The name of a specific cluster parameter group to return parameter details for.</p> <p>Constraints:</p> <ul> <li> <p>If provided, must match the name of an existing <code>DBClusterParameterGroup</code>.</p> </li> </ul>',
    ),
  ),
  'Source?': type(StringSchema).and(
    type('unknown').describe(
      ' A value that indicates to return only parameters for a specific source. Parameter sources can be <code>engine</code>, <code>service</code>, or <code>customer</code>. ',
    ),
  ),
  'Filters?': type(FilterListSchema).and(
    type('unknown').describe('This parameter is not currently supported.'),
  ),
  'MaxRecords?': type(IntegerOptionalSchema).and(
    type('unknown').describe(
      '<p> The maximum number of records to include in the response. If more records exist than the specified <code>MaxRecords</code> value, a pagination token (marker) is included in the response so that the remaining results can be retrieved.</p> <p>Default: 100</p> <p>Constraints: Minimum 20, maximum 100.</p>',
    ),
  ),
  'Marker?': type(StringSchema).and(
    type('unknown').describe(
      'An optional pagination token provided by a previous request. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code>.',
    ),
  ),
}).describe('Represents the input to <a>DescribeDBClusterParameters</a>.')

export type DescribeDBClusterParametersMessage =
  typeof DescribeDBClusterParametersMessageSchema.infer

export const DescribeDBClusterSnapshotAttributesMessageSchema = type({
  DBClusterSnapshotIdentifier: type(StringSchema).and(
    type('unknown').describe(
      'The identifier for the cluster snapshot to describe the attributes for.',
    ),
  ),
}).describe('Represents the input to <a>DescribeDBClusterSnapshotAttributes</a>.')

export type DescribeDBClusterSnapshotAttributesMessage =
  typeof DescribeDBClusterSnapshotAttributesMessageSchema.infer

export const DescribeDBClusterSnapshotsMessageSchema = type({
  'DBClusterIdentifier?': type(StringSchema).and(
    type('unknown').describe(
      "<p>The ID of the cluster to retrieve the list of cluster snapshots for. This parameter can't be used with the <code>DBClusterSnapshotIdentifier</code> parameter. This parameter is not case sensitive. </p> <p>Constraints:</p> <ul> <li> <p>If provided, must match the identifier of an existing <code>DBCluster</code>.</p> </li> </ul>",
    ),
  ),
  'DBClusterSnapshotIdentifier?': type(StringSchema).and(
    type('unknown').describe(
      "<p>A specific cluster snapshot identifier to describe. This parameter can't be used with the <code>DBClusterIdentifier</code> parameter. This value is stored as a lowercase string. </p> <p>Constraints:</p> <ul> <li> <p>If provided, must match the identifier of an existing <code>DBClusterSnapshot</code>.</p> </li> <li> <p>If this identifier is for an automated snapshot, the <code>SnapshotType</code> parameter must also be specified.</p> </li> </ul>",
    ),
  ),
  'SnapshotType?': type(StringSchema).and(
    type('unknown').describe(
      "<p>The type of cluster snapshots to be returned. You can specify one of the following values:</p> <ul> <li> <p> <code>automated</code> - Return all cluster snapshots that Amazon DocumentDB has automatically created for your Amazon Web Services account.</p> </li> <li> <p> <code>manual</code> - Return all cluster snapshots that you have manually created for your Amazon Web Services account.</p> </li> <li> <p> <code>shared</code> - Return all manual cluster snapshots that have been shared to your Amazon Web Services account.</p> </li> <li> <p> <code>public</code> - Return all cluster snapshots that have been marked as public.</p> </li> </ul> <p>If you don't specify a <code>SnapshotType</code> value, then both automated and manual cluster snapshots are returned. You can include shared cluster snapshots with these results by setting the <code>IncludeShared</code> parameter to <code>true</code>. You can include public cluster snapshots with these results by setting the<code>IncludePublic</code> parameter to <code>true</code>.</p> <p>The <code>IncludeShared</code> and <code>IncludePublic</code> parameters don't apply for <code>SnapshotType</code> values of <code>manual</code> or <code>automated</code>. The <code>IncludePublic</code> parameter doesn't apply when <code>SnapshotType</code> is set to <code>shared</code>. The <code>IncludeShared</code> parameter doesn't apply when <code>SnapshotType</code> is set to <code>public</code>.</p>",
    ),
  ),
  'Filters?': type(FilterListSchema).and(
    type('unknown').describe('This parameter is not currently supported.'),
  ),
  'MaxRecords?': type(IntegerOptionalSchema).and(
    type('unknown').describe(
      '<p> The maximum number of records to include in the response. If more records exist than the specified <code>MaxRecords</code> value, a pagination token (marker) is included in the response so that the remaining results can be retrieved.</p> <p>Default: 100</p> <p>Constraints: Minimum 20, maximum 100.</p>',
    ),
  ),
  'Marker?': type(StringSchema).and(
    type('unknown').describe(
      'An optional pagination token provided by a previous request. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code>.',
    ),
  ),
  'IncludeShared?': type(BooleanSchema).and(
    type('unknown').describe(
      'Set to <code>true</code> to include shared manual cluster snapshots from other Amazon Web Services accounts that this Amazon Web Services account has been given permission to copy or restore, and otherwise <code>false</code>. The default is <code>false</code>.',
    ),
  ),
  'IncludePublic?': type(BooleanSchema).and(
    type('unknown').describe(
      'Set to <code>true</code> to include manual cluster snapshots that are public and can be copied or restored by any Amazon Web Services account, and otherwise <code>false</code>. The default is <code>false</code>.',
    ),
  ),
}).describe('Represents the input to <a>DescribeDBClusterSnapshots</a>.')

export type DescribeDBClusterSnapshotsMessage = typeof DescribeDBClusterSnapshotsMessageSchema.infer

export const DescribeDBClustersMessageSchema = type({
  'DBClusterIdentifier?': type(StringSchema).and(
    type('unknown').describe(
      "<p>The user-provided cluster identifier. If this parameter is specified, information from only the specific cluster is returned. This parameter isn't case sensitive.</p> <p>Constraints:</p> <ul> <li> <p>If provided, must match an existing <code>DBClusterIdentifier</code>.</p> </li> </ul>",
    ),
  ),
  'Filters?': type(FilterListSchema).and(
    type('unknown').describe(
      '<p>A filter that specifies one or more clusters to describe.</p> <p>Supported filters:</p> <ul> <li> <p> <code>db-cluster-id</code> - Accepts cluster identifiers and cluster Amazon Resource Names (ARNs). The results list only includes information about the clusters identified by these ARNs.</p> </li> </ul>',
    ),
  ),
  'MaxRecords?': type(IntegerOptionalSchema).and(
    type('unknown').describe(
      '<p> The maximum number of records to include in the response. If more records exist than the specified <code>MaxRecords</code> value, a pagination token (marker) is included in the response so that the remaining results can be retrieved.</p> <p>Default: 100</p> <p>Constraints: Minimum 20, maximum 100.</p>',
    ),
  ),
  'Marker?': type(StringSchema).and(
    type('unknown').describe(
      'An optional pagination token provided by a previous request. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code>.',
    ),
  ),
}).describe('Represents the input to <a>DescribeDBClusters</a>.')

export type DescribeDBClustersMessage = typeof DescribeDBClustersMessageSchema.infer

export const DescribeDBEngineVersionsMessageSchema = type({
  'Engine?': type(StringSchema).and(type('unknown').describe('The database engine to return.')),
  'EngineVersion?': type(StringSchema).and(
    type('unknown').describe(
      '<p>The database engine version to return.</p> <p>Example: <code>3.6.0</code> </p>',
    ),
  ),
  'DBParameterGroupFamily?': type(StringSchema).and(
    type('unknown').describe(
      '<p>The name of a specific parameter group family to return details for.</p> <p>Constraints:</p> <ul> <li> <p>If provided, must match an existing <code>DBParameterGroupFamily</code>.</p> </li> </ul>',
    ),
  ),
  'Filters?': type(FilterListSchema).and(
    type('unknown').describe('This parameter is not currently supported.'),
  ),
  'MaxRecords?': type(IntegerOptionalSchema).and(
    type('unknown').describe(
      '<p> The maximum number of records to include in the response. If more records exist than the specified <code>MaxRecords</code> value, a pagination token (marker) is included in the response so that the remaining results can be retrieved.</p> <p>Default: 100</p> <p>Constraints: Minimum 20, maximum 100.</p>',
    ),
  ),
  'Marker?': type(StringSchema).and(
    type('unknown').describe(
      'An optional pagination token provided by a previous request. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code>.',
    ),
  ),
  'DefaultOnly?': type(BooleanSchema).and(
    type('unknown').describe(
      'Indicates that only the default version of the specified engine or engine and major version combination is returned.',
    ),
  ),
  'ListSupportedCharacterSets?': type(BooleanOptionalSchema).and(
    type('unknown').describe(
      'If this parameter is specified and the requested engine supports the <code>CharacterSetName</code> parameter for <code>CreateDBInstance</code>, the response includes a list of supported character sets for each engine version. ',
    ),
  ),
  'ListSupportedTimezones?': type(BooleanOptionalSchema).and(
    type('unknown').describe(
      'If this parameter is specified and the requested engine supports the <code>TimeZone</code> parameter for <code>CreateDBInstance</code>, the response includes a list of supported time zones for each engine version. ',
    ),
  ),
}).describe('Represents the input to <a>DescribeDBEngineVersions</a>.')

export type DescribeDBEngineVersionsMessage = typeof DescribeDBEngineVersionsMessageSchema.infer

export const DescribeDBInstancesMessageSchema = type({
  'DBInstanceIdentifier?': type(StringSchema).and(
    type('unknown').describe(
      "<p>The user-provided instance identifier. If this parameter is specified, information from only the specific instance is returned. This parameter isn't case sensitive.</p> <p>Constraints:</p> <ul> <li> <p>If provided, must match the identifier of an existing <code>DBInstance</code>.</p> </li> </ul>",
    ),
  ),
  'Filters?': type(FilterListSchema).and(
    type('unknown').describe(
      '<p>A filter that specifies one or more instances to describe.</p> <p>Supported filters:</p> <ul> <li> <p> <code>db-cluster-id</code> - Accepts cluster identifiers and cluster Amazon Resource Names (ARNs). The results list includes only the information about the instances that are associated with the clusters that are identified by these ARNs.</p> </li> <li> <p> <code>db-instance-id</code> - Accepts instance identifiers and instance ARNs. The results list includes only the information about the instances that are identified by these ARNs.</p> </li> </ul>',
    ),
  ),
  'MaxRecords?': type(IntegerOptionalSchema).and(
    type('unknown').describe(
      '<p> The maximum number of records to include in the response. If more records exist than the specified <code>MaxRecords</code> value, a pagination token (marker) is included in the response so that the remaining results can be retrieved.</p> <p>Default: 100</p> <p>Constraints: Minimum 20, maximum 100.</p>',
    ),
  ),
  'Marker?': type(StringSchema).and(
    type('unknown').describe(
      'An optional pagination token provided by a previous request. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code>.',
    ),
  ),
}).describe('Represents the input to <a>DescribeDBInstances</a>.')

export type DescribeDBInstancesMessage = typeof DescribeDBInstancesMessageSchema.infer

export const DescribeDBSubnetGroupsMessageSchema = type({
  'DBSubnetGroupName?': type(StringSchema).and(
    type('unknown').describe('The name of the subnet group to return details for.'),
  ),
  'Filters?': type(FilterListSchema).and(
    type('unknown').describe('This parameter is not currently supported.'),
  ),
  'MaxRecords?': type(IntegerOptionalSchema).and(
    type('unknown').describe(
      '<p> The maximum number of records to include in the response. If more records exist than the specified <code>MaxRecords</code> value, a pagination token (marker) is included in the response so that the remaining results can be retrieved.</p> <p>Default: 100</p> <p>Constraints: Minimum 20, maximum 100.</p>',
    ),
  ),
  'Marker?': type(StringSchema).and(
    type('unknown').describe(
      'An optional pagination token provided by a previous request. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code>.',
    ),
  ),
}).describe('Represents the input to <a>DescribeDBSubnetGroups</a>.')

export type DescribeDBSubnetGroupsMessage = typeof DescribeDBSubnetGroupsMessageSchema.infer

export const DescribeEngineDefaultClusterParametersMessageSchema = type({
  DBParameterGroupFamily: type(StringSchema).and(
    type('unknown').describe(
      'The name of the cluster parameter group family to return the engine parameter information for.',
    ),
  ),
  'Filters?': type(FilterListSchema).and(
    type('unknown').describe('This parameter is not currently supported.'),
  ),
  'MaxRecords?': type(IntegerOptionalSchema).and(
    type('unknown').describe(
      '<p> The maximum number of records to include in the response. If more records exist than the specified <code>MaxRecords</code> value, a pagination token (marker) is included in the response so that the remaining results can be retrieved.</p> <p>Default: 100</p> <p>Constraints: Minimum 20, maximum 100.</p>',
    ),
  ),
  'Marker?': type(StringSchema).and(
    type('unknown').describe(
      'An optional pagination token provided by a previous request. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code>.',
    ),
  ),
}).describe('Represents the input to <a>DescribeEngineDefaultClusterParameters</a>.')

export type DescribeEngineDefaultClusterParametersMessage =
  typeof DescribeEngineDefaultClusterParametersMessageSchema.infer

export const DescribeEventCategoriesMessageSchema = type({
  'SourceType?': type(StringSchema).and(
    type('unknown').describe(
      '<p>The type of source that is generating the events.</p> <p>Valid values: <code>db-instance</code>, <code>db-parameter-group</code>, <code>db-security-group</code> </p>',
    ),
  ),
  'Filters?': type(FilterListSchema).and(
    type('unknown').describe('This parameter is not currently supported.'),
  ),
}).describe('Represents the input to <a>DescribeEventCategories</a>.')

export type DescribeEventCategoriesMessage = typeof DescribeEventCategoriesMessageSchema.infer

export const DescribeEventSubscriptionsMessageSchema = type({
  'SubscriptionName?': type(StringSchema).and(
    type('unknown').describe(
      'The name of the Amazon DocumentDB event notification subscription that you want to describe.',
    ),
  ),
  'Filters?': type(FilterListSchema).and(
    type('unknown').describe('This parameter is not currently supported.'),
  ),
  'MaxRecords?': type(IntegerOptionalSchema).and(
    type('unknown').describe(
      '<p> The maximum number of records to include in the response. If more records exist than the specified <code>MaxRecords</code> value, a pagination token (marker) is included in the response so that the remaining results can be retrieved.</p> <p>Default: 100</p> <p>Constraints: Minimum 20, maximum 100.</p>',
    ),
  ),
  'Marker?': type(StringSchema).and(
    type('unknown').describe(
      'An optional pagination token provided by a previous request. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code>.',
    ),
  ),
}).describe('Represents the input to <a>DescribeEventSubscriptions</a>.')

export type DescribeEventSubscriptionsMessage = typeof DescribeEventSubscriptionsMessageSchema.infer

export const DescribeEventsMessageSchema = type({
  'SourceIdentifier?': type(StringSchema).and(
    type('unknown').describe(
      '<p>The identifier of the event source for which events are returned. If not specified, then all sources are included in the response.</p> <p>Constraints:</p> <ul> <li> <p>If <code>SourceIdentifier</code> is provided, <code>SourceType</code> must also be provided.</p> </li> <li> <p>If the source type is <code>DBInstance</code>, a <code>DBInstanceIdentifier</code> must be provided.</p> </li> <li> <p>If the source type is <code>DBSecurityGroup</code>, a <code>DBSecurityGroupName</code> must be provided.</p> </li> <li> <p>If the source type is <code>DBParameterGroup</code>, a <code>DBParameterGroupName</code> must be provided.</p> </li> <li> <p>If the source type is <code>DBSnapshot</code>, a <code>DBSnapshotIdentifier</code> must be provided.</p> </li> <li> <p>Cannot end with a hyphen or contain two consecutive hyphens.</p> </li> </ul>',
    ),
  ),
  'SourceType?': type(SourceTypeSchema).and(
    type('unknown').describe(
      'The event source to retrieve events for. If no value is specified, all events are returned.',
    ),
  ),
  'StartTime?': type(TStampSchema).and(
    type('unknown').describe(
      '<p> The beginning of the time interval to retrieve events for, specified in ISO 8601 format. </p> <p>Example: 2009-07-08T18:00Z</p>',
    ),
  ),
  'EndTime?': type(TStampSchema).and(
    type('unknown').describe(
      '<p> The end of the time interval for which to retrieve events, specified in ISO 8601 format. </p> <p>Example: 2009-07-08T18:00Z</p>',
    ),
  ),
  'Duration?': type(IntegerOptionalSchema).and(
    type('unknown').describe(
      '<p>The number of minutes to retrieve events for.</p> <p>Default: 60</p>',
    ),
  ),
  'EventCategories?': type(EventCategoriesListSchema).and(
    type('unknown').describe(
      'A list of event categories that trigger notifications for an event notification subscription.',
    ),
  ),
  'Filters?': type(FilterListSchema).and(
    type('unknown').describe('This parameter is not currently supported.'),
  ),
  'MaxRecords?': type(IntegerOptionalSchema).and(
    type('unknown').describe(
      '<p> The maximum number of records to include in the response. If more records exist than the specified <code>MaxRecords</code> value, a pagination token (marker) is included in the response so that the remaining results can be retrieved.</p> <p>Default: 100</p> <p>Constraints: Minimum 20, maximum 100.</p>',
    ),
  ),
  'Marker?': type(StringSchema).and(
    type('unknown').describe(
      'An optional pagination token provided by a previous request. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code>.',
    ),
  ),
}).describe('Represents the input to <a>DescribeEvents</a>.')

export type DescribeEventsMessage = typeof DescribeEventsMessageSchema.infer

export const DescribeGlobalClustersMessageSchema = type({
  'GlobalClusterIdentifier?': type(GlobalClusterIdentifierSchema).and(
    type('unknown').describe(
      "The user-supplied cluster identifier. If this parameter is specified, information from only the specific cluster is returned. This parameter isn't case-sensitive.",
    ),
  ),
  'Filters?': type(FilterListSchema).and(
    type('unknown').describe(
      '<p>A filter that specifies one or more global DB clusters to describe.</p> <p>Supported filters: <code>db-cluster-id</code> accepts cluster identifiers and cluster Amazon Resource Names (ARNs). The results list will only include information about the clusters identified by these ARNs.</p>',
    ),
  ),
  'MaxRecords?': type(IntegerOptionalSchema).and(
    type('unknown').describe(
      'The maximum number of records to include in the response. If more records exist than the specified <code>MaxRecords</code> value, a pagination token called a marker is included in the response so that you can retrieve the remaining results. ',
    ),
  ),
  'Marker?': type(StringSchema).and(
    type('unknown').describe(
      'An optional pagination token provided by a previous <code>DescribeGlobalClusters</code> request. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code>.',
    ),
  ),
})

export type DescribeGlobalClustersMessage = typeof DescribeGlobalClustersMessageSchema.infer

export const DescribeOrderableDBInstanceOptionsMessageSchema = type({
  Engine: type(StringSchema).and(
    type('unknown').describe('The name of the engine to retrieve instance options for.'),
  ),
  'EngineVersion?': type(StringSchema).and(
    type('unknown').describe(
      'The engine version filter value. Specify this parameter to show only the available offerings that match the specified engine version.',
    ),
  ),
  'DBInstanceClass?': type(StringSchema).and(
    type('unknown').describe(
      'The instance class filter value. Specify this parameter to show only the available offerings that match the specified instance class.',
    ),
  ),
  'LicenseModel?': type(StringSchema).and(
    type('unknown').describe(
      'The license model filter value. Specify this parameter to show only the available offerings that match the specified license model.',
    ),
  ),
  'Vpc?': type(BooleanOptionalSchema).and(
    type('unknown').describe(
      'The virtual private cloud (VPC) filter value. Specify this parameter to show only the available VPC or non-VPC offerings.',
    ),
  ),
  'Filters?': type(FilterListSchema).and(
    type('unknown').describe('This parameter is not currently supported.'),
  ),
  'MaxRecords?': type(IntegerOptionalSchema).and(
    type('unknown').describe(
      '<p> The maximum number of records to include in the response. If more records exist than the specified <code>MaxRecords</code> value, a pagination token (marker) is included in the response so that the remaining results can be retrieved.</p> <p>Default: 100</p> <p>Constraints: Minimum 20, maximum 100.</p>',
    ),
  ),
  'Marker?': type(StringSchema).and(
    type('unknown').describe(
      'An optional pagination token provided by a previous request. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code>.',
    ),
  ),
}).describe('Represents the input to <a>DescribeOrderableDBInstanceOptions</a>.')

export type DescribeOrderableDBInstanceOptionsMessage =
  typeof DescribeOrderableDBInstanceOptionsMessageSchema.infer

export const DescribePendingMaintenanceActionsMessageSchema = type({
  'ResourceIdentifier?': type(StringSchema).and(
    type('unknown').describe('The ARN of a resource to return pending maintenance actions for.'),
  ),
  'Filters?': type(FilterListSchema).and(
    type('unknown').describe(
      '<p>A filter that specifies one or more resources to return pending maintenance actions for.</p> <p>Supported filters:</p> <ul> <li> <p> <code>db-cluster-id</code> - Accepts cluster identifiers and cluster Amazon Resource Names (ARNs). The results list includes only pending maintenance actions for the clusters identified by these ARNs.</p> </li> <li> <p> <code>db-instance-id</code> - Accepts instance identifiers and instance ARNs. The results list includes only pending maintenance actions for the DB instances identified by these ARNs.</p> </li> </ul>',
    ),
  ),
  'Marker?': type(StringSchema).and(
    type('unknown').describe(
      'An optional pagination token provided by a previous request. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code>.',
    ),
  ),
  'MaxRecords?': type(IntegerOptionalSchema).and(
    type('unknown').describe(
      '<p> The maximum number of records to include in the response. If more records exist than the specified <code>MaxRecords</code> value, a pagination token (marker) is included in the response so that the remaining results can be retrieved.</p> <p>Default: 100</p> <p>Constraints: Minimum 20, maximum 100.</p>',
    ),
  ),
}).describe('Represents the input to <a>DescribePendingMaintenanceActions</a>.')

export type DescribePendingMaintenanceActionsMessage =
  typeof DescribePendingMaintenanceActionsMessageSchema.infer

export const FailoverDBClusterMessageSchema = type({
  'DBClusterIdentifier?': type(StringSchema).and(
    type('unknown').describe(
      '<p>A cluster identifier to force a failover for. This parameter is not case sensitive.</p> <p>Constraints:</p> <ul> <li> <p>Must match the identifier of an existing <code>DBCluster</code>.</p> </li> </ul>',
    ),
  ),
  'TargetDBInstanceIdentifier?': type(StringSchema).and(
    type('unknown').describe(
      '<p>The name of the instance to promote to the primary instance.</p> <p>You must specify the instance identifier for an Amazon DocumentDB replica in the cluster. For example, <code>mydbcluster-replica1</code>.</p>',
    ),
  ),
}).describe('Represents the input to <a>FailoverDBCluster</a>.')

export type FailoverDBClusterMessage = typeof FailoverDBClusterMessageSchema.infer

export const KeyListSchema = type(StringSchema).array()

export type KeyList = typeof KeyListSchema.infer

export const ListTagsForResourceMessageSchema = type({
  ResourceName: type(StringSchema).and(
    type('unknown').describe(
      'The Amazon DocumentDB resource with tags to be listed. This value is an Amazon Resource Name (ARN).',
    ),
  ),
  'Filters?': type(FilterListSchema).and(
    type('unknown').describe('This parameter is not currently supported.'),
  ),
}).describe('Represents the input to <a>ListTagsForResource</a>.')

export type ListTagsForResourceMessage = typeof ListTagsForResourceMessageSchema.infer

export const ModifyDBClusterMessageSchema = type({
  DBClusterIdentifier: type(StringSchema).and(
    type('unknown').describe(
      '<p>The cluster identifier for the cluster that is being modified. This parameter is not case sensitive.</p> <p>Constraints:</p> <ul> <li> <p>Must match the identifier of an existing <code>DBCluster</code>.</p> </li> </ul>',
    ),
  ),
  'NewDBClusterIdentifier?': type(StringSchema).and(
    type('unknown').describe(
      '<p>The new cluster identifier for the cluster when renaming a cluster. This value is stored as a lowercase string.</p> <p>Constraints:</p> <ul> <li> <p>Must contain from 1 to 63 letters, numbers, or hyphens.</p> </li> <li> <p>The first character must be a letter.</p> </li> <li> <p>Cannot end with a hyphen or contain two consecutive hyphens.</p> </li> </ul> <p>Example: <code>my-cluster2</code> </p>',
    ),
  ),
  'ApplyImmediately?': type(BooleanSchema).and(
    type('unknown').describe(
      '<p>A value that specifies whether the changes in this request and any pending changes are asynchronously applied as soon as possible, regardless of the <code>PreferredMaintenanceWindow</code> setting for the cluster. If this parameter is set to <code>false</code>, changes to the cluster are applied during the next maintenance window.</p> <p>The <code>ApplyImmediately</code> parameter affects only the <code>NewDBClusterIdentifier</code> and <code>MasterUserPassword</code> values. If you set this parameter value to <code>false</code>, the changes to the <code>NewDBClusterIdentifier</code> and <code>MasterUserPassword</code> values are applied during the next maintenance window. All other changes are applied immediately, regardless of the value of the <code>ApplyImmediately</code> parameter.</p> <p>Default: <code>false</code> </p>',
    ),
  ),
  'BackupRetentionPeriod?': type(IntegerOptionalSchema).and(
    type('unknown').describe(
      '<p>The number of days for which automated backups are retained. You must specify a minimum value of 1.</p> <p>Default: 1</p> <p>Constraints:</p> <ul> <li> <p>Must be a value from 1 to 35.</p> </li> </ul>',
    ),
  ),
  'DBClusterParameterGroupName?': type(StringSchema).and(
    type('unknown').describe('The name of the cluster parameter group to use for the cluster.'),
  ),
  'VpcSecurityGroupIds?': type(VpcSecurityGroupIdListSchema).and(
    type('unknown').describe(
      'A list of virtual private cloud (VPC) security groups that the cluster will belong to.',
    ),
  ),
  'Port?': type(IntegerOptionalSchema).and(
    type('unknown').describe(
      '<p>The port number on which the cluster accepts connections.</p> <p>Constraints: Must be a value from <code>1150</code> to <code>65535</code>. </p> <p>Default: The same port as the original cluster.</p>',
    ),
  ),
  'MasterUserPassword?': type(StringSchema).and(
    type('unknown').describe(
      '<p>The password for the master database user. This password can contain any printable ASCII character except forward slash (/), double quote ("), or the "at" symbol (@).</p> <p>Constraints: Must contain from 8 to 100 characters.</p>',
    ),
  ),
  'PreferredBackupWindow?': type(StringSchema).and(
    type('unknown').describe(
      '<p>The daily time range during which automated backups are created if automated backups are enabled, using the <code>BackupRetentionPeriod</code> parameter. </p> <p>The default is a 30-minute window selected at random from an 8-hour block of time for each Amazon Web Services Region. </p> <p>Constraints:</p> <ul> <li> <p>Must be in the format <code>hh24:mi-hh24:mi</code>.</p> </li> <li> <p>Must be in Universal Coordinated Time (UTC).</p> </li> <li> <p>Must not conflict with the preferred maintenance window.</p> </li> <li> <p>Must be at least 30 minutes.</p> </li> </ul>',
    ),
  ),
  'PreferredMaintenanceWindow?': type(StringSchema).and(
    type('unknown').describe(
      '<p>The weekly time range during which system maintenance can occur, in Universal Coordinated Time (UTC).</p> <p>Format: <code>ddd:hh24:mi-ddd:hh24:mi</code> </p> <p>The default is a 30-minute window selected at random from an 8-hour block of time for each Amazon Web Services Region, occurring on a random day of the week. </p> <p>Valid days: Mon, Tue, Wed, Thu, Fri, Sat, Sun</p> <p>Constraints: Minimum 30-minute window.</p>',
    ),
  ),
  'CloudwatchLogsExportConfiguration?': type(CloudwatchLogsExportConfigurationSchema).and(
    type('unknown').describe(
      'The configuration setting for the log types to be enabled for export to Amazon CloudWatch Logs for a specific instance or cluster. The <code>EnableLogTypes</code> and <code>DisableLogTypes</code> arrays determine which logs are exported (or not exported) to CloudWatch Logs.',
    ),
  ),
  'EngineVersion?': type(StringSchema).and(
    type('unknown').describe(
      'The version number of the database engine to which you want to upgrade. Modifying engine version is not supported on Amazon DocumentDB.',
    ),
  ),
  'DeletionProtection?': type(BooleanOptionalSchema).and(
    type('unknown').describe(
      'Specifies whether this cluster can be deleted. If <code>DeletionProtection</code> is enabled, the cluster cannot be deleted unless it is modified and <code>DeletionProtection</code> is disabled. <code>DeletionProtection</code> protects clusters from being accidentally deleted.',
    ),
  ),
}).describe('Represents the input to <a>ModifyDBCluster</a>.')

export type ModifyDBClusterMessage = typeof ModifyDBClusterMessageSchema.infer

export const ModifyDBClusterParameterGroupMessageSchema = type({
  DBClusterParameterGroupName: type(StringSchema).and(
    type('unknown').describe('The name of the cluster parameter group to modify.'),
  ),
  Parameters: type(ParametersListSchema).and(
    type('unknown').describe('A list of parameters in the cluster parameter group to modify.'),
  ),
}).describe('Represents the input to <a>ModifyDBClusterParameterGroup</a>.')

export type ModifyDBClusterParameterGroupMessage =
  typeof ModifyDBClusterParameterGroupMessageSchema.infer

export const ModifyDBClusterSnapshotAttributeMessageSchema = type({
  DBClusterSnapshotIdentifier: type(StringSchema).and(
    type('unknown').describe(
      'The identifier for the cluster snapshot to modify the attributes for.',
    ),
  ),
  AttributeName: type(StringSchema).and(
    type('unknown').describe(
      '<p>The name of the cluster snapshot attribute to modify.</p> <p>To manage authorization for other Amazon Web Services accounts to copy or restore a manual cluster snapshot, set this value to <code>restore</code>.</p>',
    ),
  ),
  'ValuesToAdd?': type(AttributeValueListSchema).and(
    type('unknown').describe(
      "<p>A list of cluster snapshot attributes to add to the attribute specified by <code>AttributeName</code>.</p> <p>To authorize other Amazon Web Services accounts to copy or restore a manual cluster snapshot, set this list to include one or more Amazon Web Services account IDs. To make the manual cluster snapshot restorable by any Amazon Web Services account, set it to <code>all</code>. Do not add the <code>all</code> value for any manual cluster snapshots that contain private information that you don't want to be available to all Amazon Web Services accounts.</p>",
    ),
  ),
  'ValuesToRemove?': type(AttributeValueListSchema).and(
    type('unknown').describe(
      '<p>A list of cluster snapshot attributes to remove from the attribute specified by <code>AttributeName</code>.</p> <p>To remove authorization for other Amazon Web Services accounts to copy or restore a manual cluster snapshot, set this list to include one or more Amazon Web Services account identifiers. To remove authorization for any Amazon Web Services account to copy or restore the cluster snapshot, set it to <code>all</code> . If you specify <code>all</code>, an Amazon Web Services account whose account ID is explicitly added to the <code>restore</code> attribute can still copy or restore a manual cluster snapshot.</p>',
    ),
  ),
}).describe('Represents the input to <a>ModifyDBClusterSnapshotAttribute</a>.')

export type ModifyDBClusterSnapshotAttributeMessage =
  typeof ModifyDBClusterSnapshotAttributeMessageSchema.infer

export const ModifyDBInstanceMessageSchema = type({
  DBInstanceIdentifier: type(StringSchema).and(
    type('unknown').describe(
      '<p>The instance identifier. This value is stored as a lowercase string.</p> <p>Constraints:</p> <ul> <li> <p>Must match the identifier of an existing <code>DBInstance</code>.</p> </li> </ul>',
    ),
  ),
  'DBInstanceClass?': type(StringSchema).and(
    type('unknown').describe(
      '<p>The new compute and memory capacity of the instance; for example, <code>db.r5.large</code>. Not all instance classes are available in all Amazon Web Services Regions. </p> <p>If you modify the instance class, an outage occurs during the change. The change is applied during the next maintenance window, unless <code>ApplyImmediately</code> is specified as <code>true</code> for this request. </p> <p>Default: Uses existing setting.</p>',
    ),
  ),
  'ApplyImmediately?': type(BooleanSchema).and(
    type('unknown').describe(
      '<p>Specifies whether the modifications in this request and any pending modifications are asynchronously applied as soon as possible, regardless of the <code>PreferredMaintenanceWindow</code> setting for the instance. </p> <p> If this parameter is set to <code>false</code>, changes to the instance are applied during the next maintenance window. Some parameter changes can cause an outage and are applied on the next reboot.</p> <p>Default: <code>false</code> </p>',
    ),
  ),
  'PreferredMaintenanceWindow?': type(StringSchema).and(
    type('unknown').describe(
      "<p>The weekly time range (in UTC) during which system maintenance can occur, which might result in an outage. Changing this parameter doesn't result in an outage except in the following situation, and the change is asynchronously applied as soon as possible. If there are pending actions that cause a reboot, and the maintenance window is changed to include the current time, changing this parameter causes a reboot of the instance. If you are moving this window to the current time, there must be at least 30 minutes between the current time and end of the window to ensure that pending changes are applied.</p> <p>Default: Uses existing setting.</p> <p>Format: <code>ddd:hh24:mi-ddd:hh24:mi</code> </p> <p>Valid days: Mon, Tue, Wed, Thu, Fri, Sat, Sun</p> <p>Constraints: Must be at least 30 minutes.</p>",
    ),
  ),
  'AutoMinorVersionUpgrade?': type(BooleanOptionalSchema).and(
    type('unknown').describe(
      'This parameter does not apply to Amazon DocumentDB. Amazon DocumentDB does not perform minor version upgrades regardless of the value set.',
    ),
  ),
  'NewDBInstanceIdentifier?': type(StringSchema).and(
    type('unknown').describe(
      '<p> The new instance identifier for the instance when renaming an instance. When you change the instance identifier, an instance reboot occurs immediately if you set <code>Apply Immediately</code> to <code>true</code>. It occurs during the next maintenance window if you set <code>Apply Immediately</code> to <code>false</code>. This value is stored as a lowercase string. </p> <p>Constraints:</p> <ul> <li> <p>Must contain from 1 to 63 letters, numbers, or hyphens.</p> </li> <li> <p>The first character must be a letter.</p> </li> <li> <p>Cannot end with a hyphen or contain two consecutive hyphens.</p> </li> </ul> <p>Example: <code>mydbinstance</code> </p>',
    ),
  ),
  'CACertificateIdentifier?': type(StringSchema).and(
    type('unknown').describe(
      'Indicates the certificate that needs to be associated with the instance.',
    ),
  ),
  'CopyTagsToSnapshot?': type(BooleanOptionalSchema).and(
    type('unknown').describe(
      'A value that indicates whether to copy all tags from the DB instance to snapshots of the DB instance. By default, tags are not copied.',
    ),
  ),
  'PromotionTier?': type(IntegerOptionalSchema).and(
    type('unknown').describe(
      '<p>A value that specifies the order in which an Amazon DocumentDB replica is promoted to the primary instance after a failure of the existing primary instance.</p> <p>Default: 1</p> <p>Valid values: 0-15</p>',
    ),
  ),
  'EnablePerformanceInsights?': type(BooleanOptionalSchema).and(
    type('unknown').describe(
      'A value that indicates whether to enable Performance Insights for the DB Instance. For more information, see <a href="https://docs.aws.amazon.com/documentdb/latest/developerguide/performance-insights.html">Using Amazon Performance Insights</a>.',
    ),
  ),
  'PerformanceInsightsKMSKeyId?': type(StringSchema).and(
    type('unknown').describe(
      '<p>The KMS key identifier for encryption of Performance Insights data.</p> <p>The KMS key identifier is the key ARN, key ID, alias ARN, or alias name for the KMS key.</p> <p>If you do not specify a value for PerformanceInsightsKMSKeyId, then Amazon DocumentDB uses your default KMS key. There is a default KMS key for your Amazon Web Services account. Your Amazon Web Services account has a different default KMS key for each Amazon Web Services region.</p>',
    ),
  ),
}).describe('Represents the input to <a>ModifyDBInstance</a>.')

export type ModifyDBInstanceMessage = typeof ModifyDBInstanceMessageSchema.infer

export const ModifyDBSubnetGroupMessageSchema = type({
  DBSubnetGroupName: type(StringSchema).and(
    type('unknown').describe(
      "<p>The name for the subnet group. This value is stored as a lowercase string. You can't modify the default subnet group. </p> <p>Constraints: Must match the name of an existing <code>DBSubnetGroup</code>. Must not be default.</p> <p>Example: <code>mySubnetgroup</code> </p>",
    ),
  ),
  'DBSubnetGroupDescription?': type(StringSchema).and(
    type('unknown').describe('The description for the subnet group.'),
  ),
  SubnetIds: type(SubnetIdentifierListSchema).and(
    type('unknown').describe('The Amazon EC2 subnet IDs for the subnet group.'),
  ),
}).describe('Represents the input to <a>ModifyDBSubnetGroup</a>.')

export type ModifyDBSubnetGroupMessage = typeof ModifyDBSubnetGroupMessageSchema.infer

export const ModifyEventSubscriptionMessageSchema = type({
  SubscriptionName: type(StringSchema).and(
    type('unknown').describe('The name of the Amazon DocumentDB event notification subscription.'),
  ),
  'SnsTopicArn?': type(StringSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the SNS topic created for event notification. The ARN is created by Amazon SNS when you create a topic and subscribe to it.',
    ),
  ),
  'SourceType?': type(StringSchema).and(
    type('unknown').describe(
      '<p>The type of source that is generating the events. For example, if you want to be notified of events generated by an instance, set this parameter to <code>db-instance</code>. If this value is not specified, all events are returned.</p> <p>Valid values: <code>db-instance</code>, <code>db-parameter-group</code>, <code>db-security-group</code> </p>',
    ),
  ),
  'EventCategories?': type(EventCategoriesListSchema).and(
    type('unknown').describe(
      ' A list of event categories for a <code>SourceType</code> that you want to subscribe to.',
    ),
  ),
  'Enabled?': type(BooleanOptionalSchema).and(
    type('unknown').describe(
      ' A Boolean value; set to <code>true</code> to activate the subscription. ',
    ),
  ),
}).describe('Represents the input to <a>ModifyEventSubscription</a>.')

export type ModifyEventSubscriptionMessage = typeof ModifyEventSubscriptionMessageSchema.infer

export const ModifyGlobalClusterMessageSchema = type({
  GlobalClusterIdentifier: type(GlobalClusterIdentifierSchema).and(
    type('unknown').describe(
      "<p>The identifier for the global cluster being modified. This parameter isn't case-sensitive.</p> <p>Constraints:</p> <ul> <li> <p>Must match the identifier of an existing global cluster.</p> </li> </ul>",
    ),
  ),
  'NewGlobalClusterIdentifier?': type(GlobalClusterIdentifierSchema).and(
    type('unknown').describe(
      "<p>The new identifier for a global cluster when you modify a global cluster. This value is stored as a lowercase string.</p> <ul> <li> <p>Must contain from 1 to 63 letters, numbers, or hyphens</p> <p>The first character must be a letter</p> <p>Can't end with a hyphen or contain two consecutive hyphens</p> </li> </ul> <p>Example: <code>my-cluster2</code> </p>",
    ),
  ),
  'DeletionProtection?': type(BooleanOptionalSchema).and(
    type('unknown').describe(
      "Indicates if the global cluster has deletion protection enabled. The global cluster can't be deleted when deletion protection is enabled. ",
    ),
  ),
}).describe('Represents the input to <a>ModifyGlobalCluster</a>.')

export type ModifyGlobalClusterMessage = typeof ModifyGlobalClusterMessageSchema.infer

export const RebootDBInstanceMessageSchema = type({
  DBInstanceIdentifier: type(StringSchema).and(
    type('unknown').describe(
      '<p>The instance identifier. This parameter is stored as a lowercase string.</p> <p>Constraints:</p> <ul> <li> <p>Must match the identifier of an existing <code>DBInstance</code>.</p> </li> </ul>',
    ),
  ),
  'ForceFailover?': type(BooleanOptionalSchema).and(
    type('unknown').describe(
      "<p> When <code>true</code>, the reboot is conducted through a Multi-AZ failover. </p> <p>Constraint: You can't specify <code>true</code> if the instance is not configured for Multi-AZ.</p>",
    ),
  ),
}).describe('Represents the input to <a>RebootDBInstance</a>.')

export type RebootDBInstanceMessage = typeof RebootDBInstanceMessageSchema.infer

export const RemoveFromGlobalClusterMessageSchema = type({
  GlobalClusterIdentifier: type(GlobalClusterIdentifierSchema).and(
    type('unknown').describe(
      'The cluster identifier to detach from the Amazon DocumentDB global cluster. ',
    ),
  ),
  DbClusterIdentifier: type(StringSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) identifying the cluster that was detached from the Amazon DocumentDB global cluster. ',
    ),
  ),
}).describe('Represents the input to <a>RemoveFromGlobalCluster</a>.')

export type RemoveFromGlobalClusterMessage = typeof RemoveFromGlobalClusterMessageSchema.infer

export const RemoveSourceIdentifierFromSubscriptionMessageSchema = type({
  SubscriptionName: type(StringSchema).and(
    type('unknown').describe(
      'The name of the Amazon DocumentDB event notification subscription that you want to remove a source identifier from.',
    ),
  ),
  SourceIdentifier: type(StringSchema).and(
    type('unknown').describe(
      ' The source identifier to be removed from the subscription, such as the instance identifier for an instance, or the name of a security group. ',
    ),
  ),
}).describe('Represents the input to <a>RemoveSourceIdentifierFromSubscription</a>.')

export type RemoveSourceIdentifierFromSubscriptionMessage =
  typeof RemoveSourceIdentifierFromSubscriptionMessageSchema.infer

export const RemoveTagsFromResourceMessageSchema = type({
  ResourceName: type(StringSchema).and(
    type('unknown').describe(
      'The Amazon DocumentDB resource that the tags are removed from. This value is an Amazon Resource Name (ARN).',
    ),
  ),
  TagKeys: type(KeyListSchema).and(
    type('unknown').describe('The tag key (name) of the tag to be removed.'),
  ),
}).describe('Represents the input to <a>RemoveTagsFromResource</a>.')

export type RemoveTagsFromResourceMessage = typeof RemoveTagsFromResourceMessageSchema.infer

export const ResetDBClusterParameterGroupMessageSchema = type({
  DBClusterParameterGroupName: type(StringSchema).and(
    type('unknown').describe('The name of the cluster parameter group to reset.'),
  ),
  'ResetAllParameters?': type(BooleanSchema).and(
    type('unknown').describe(
      "A value that is set to <code>true</code> to reset all parameters in the cluster parameter group to their default values, and <code>false</code> otherwise. You can't use this parameter if there is a list of parameter names specified for the <code>Parameters</code> parameter.",
    ),
  ),
  'Parameters?': type(ParametersListSchema).and(
    type('unknown').describe(
      "A list of parameter names in the cluster parameter group to reset to the default values. You can't use this parameter if the <code>ResetAllParameters</code> parameter is set to <code>true</code>.",
    ),
  ),
}).describe('Represents the input to <a>ResetDBClusterParameterGroup</a>.')

export type ResetDBClusterParameterGroupMessage =
  typeof ResetDBClusterParameterGroupMessageSchema.infer

export const RestoreDBClusterFromSnapshotMessageSchema = type({
  'AvailabilityZones?': type(AvailabilityZonesSchema).and(
    type('unknown').describe(
      'Provides the list of Amazon EC2 Availability Zones that instances in the restored DB cluster can be created in.',
    ),
  ),
  DBClusterIdentifier: type(StringSchema).and(
    type('unknown').describe(
      "<p>The name of the cluster to create from the snapshot or cluster snapshot. This parameter isn't case sensitive.</p> <p>Constraints:</p> <ul> <li> <p>Must contain from 1 to 63 letters, numbers, or hyphens.</p> </li> <li> <p>The first character must be a letter.</p> </li> <li> <p>Cannot end with a hyphen or contain two consecutive hyphens.</p> </li> </ul> <p>Example: <code>my-snapshot-id</code> </p>",
    ),
  ),
  SnapshotIdentifier: type(StringSchema).and(
    type('unknown').describe(
      '<p>The identifier for the snapshot or cluster snapshot to restore from.</p> <p>You can use either the name or the Amazon Resource Name (ARN) to specify a cluster snapshot. However, you can use only the ARN to specify a snapshot.</p> <p>Constraints:</p> <ul> <li> <p>Must match the identifier of an existing snapshot.</p> </li> </ul>',
    ),
  ),
  Engine: type(StringSchema).and(
    type('unknown').describe(
      '<p>The database engine to use for the new cluster.</p> <p>Default: The same as source.</p> <p>Constraint: Must be compatible with the engine of the source.</p>',
    ),
  ),
  'EngineVersion?': type(StringSchema).and(
    type('unknown').describe('The version of the database engine to use for the new cluster.'),
  ),
  'Port?': type(IntegerOptionalSchema).and(
    type('unknown').describe(
      '<p>The port number on which the new cluster accepts connections.</p> <p>Constraints: Must be a value from <code>1150</code> to <code>65535</code>.</p> <p>Default: The same port as the original cluster.</p>',
    ),
  ),
  'DBSubnetGroupName?': type(StringSchema).and(
    type('unknown').describe(
      '<p>The name of the subnet group to use for the new cluster.</p> <p>Constraints: If provided, must match the name of an existing <code>DBSubnetGroup</code>.</p> <p>Example: <code>mySubnetgroup</code> </p>',
    ),
  ),
  'VpcSecurityGroupIds?': type(VpcSecurityGroupIdListSchema).and(
    type('unknown').describe(
      'A list of virtual private cloud (VPC) security groups that the new cluster will belong to.',
    ),
  ),
  'Tags?': type(TagListSchema).and(
    type('unknown').describe('The tags to be assigned to the restored cluster.'),
  ),
  'KmsKeyId?': type(StringSchema).and(
    type('unknown').describe(
      '<p>The KMS key identifier to use when restoring an encrypted cluster from a DB snapshot or cluster snapshot.</p> <p>The KMS key identifier is the Amazon Resource Name (ARN) for the KMS encryption key. If you are restoring a cluster with the same Amazon Web Services account that owns the KMS encryption key used to encrypt the new cluster, then you can use the KMS key alias instead of the ARN for the KMS encryption key.</p> <p>If you do not specify a value for the <code>KmsKeyId</code> parameter, then the following occurs:</p> <ul> <li> <p>If the snapshot or cluster snapshot in <code>SnapshotIdentifier</code> is encrypted, then the restored cluster is encrypted using the KMS key that was used to encrypt the snapshot or the cluster snapshot.</p> </li> <li> <p>If the snapshot or the cluster snapshot in <code>SnapshotIdentifier</code> is not encrypted, then the restored DB cluster is not encrypted.</p> </li> </ul>',
    ),
  ),
  'EnableCloudwatchLogsExports?': type(LogTypeListSchema).and(
    type('unknown').describe(
      'A list of log types that must be enabled for exporting to Amazon CloudWatch Logs.',
    ),
  ),
  'DeletionProtection?': type(BooleanOptionalSchema).and(
    type('unknown').describe(
      'Specifies whether this cluster can be deleted. If <code>DeletionProtection</code> is enabled, the cluster cannot be deleted unless it is modified and <code>DeletionProtection</code> is disabled. <code>DeletionProtection</code> protects clusters from being accidentally deleted.',
    ),
  ),
  'DBClusterParameterGroupName?': type(StringSchema).and(
    type('unknown').describe(
      '<p>The name of the DB cluster parameter group to associate with this DB cluster.</p> <p> <i>Type:</i> String.       <i>Required:</i> No.</p> <p>If this argument is omitted, the default DB cluster parameter group is used. If supplied, must match the name of an existing default DB cluster parameter group. The string must consist of from 1 to 255 letters, numbers or hyphens. Its first character must be a letter, and it cannot end with a hyphen or contain two consecutive hyphens.</p>',
    ),
  ),
}).describe('Represents the input to <a>RestoreDBClusterFromSnapshot</a>.')

export type RestoreDBClusterFromSnapshotMessage =
  typeof RestoreDBClusterFromSnapshotMessageSchema.infer

export const RestoreDBClusterToPointInTimeMessageSchema = type({
  DBClusterIdentifier: type(StringSchema).and(
    type('unknown').describe(
      '<p>The name of the new cluster to be created.</p> <p>Constraints:</p> <ul> <li> <p>Must contain from 1 to 63 letters, numbers, or hyphens.</p> </li> <li> <p>The first character must be a letter.</p> </li> <li> <p>Cannot end with a hyphen or contain two consecutive hyphens.</p> </li> </ul>',
    ),
  ),
  'RestoreType?': type(StringSchema).and(
    type('unknown').describe(
      "<p>The type of restore to be performed. You can specify one of the following values:</p> <ul> <li> <p> <code>full-copy</code> - The new DB cluster is restored as a full copy of the source DB cluster.</p> </li> <li> <p> <code>copy-on-write</code> - The new DB cluster is restored as a clone of the source DB cluster.</p> </li> </ul> <p>Constraints: You can't specify <code>copy-on-write</code> if the engine version of the source DB cluster is earlier than 1.11.</p> <p>If you don't specify a <code>RestoreType</code> value, then the new DB cluster is restored as a full copy of the source DB cluster.</p>",
    ),
  ),
  SourceDBClusterIdentifier: type(StringSchema).and(
    type('unknown').describe(
      '<p>The identifier of the source cluster from which to restore.</p> <p>Constraints:</p> <ul> <li> <p>Must match the identifier of an existing <code>DBCluster</code>.</p> </li> </ul>',
    ),
  ),
  'RestoreToTime?': type(TStampSchema).and(
    type('unknown').describe(
      '<p>The date and time to restore the cluster to.</p> <p>Valid values: A time in Universal Coordinated Time (UTC) format.</p> <p>Constraints:</p> <ul> <li> <p>Must be before the latest restorable time for the instance.</p> </li> <li> <p>Must be specified if the <code>UseLatestRestorableTime</code> parameter is not provided.</p> </li> <li> <p>Cannot be specified if the <code>UseLatestRestorableTime</code> parameter is <code>true</code>.</p> </li> <li> <p>Cannot be specified if the <code>RestoreType</code> parameter is <code>copy-on-write</code>.</p> </li> </ul> <p>Example: <code>2015-03-07T23:45:00Z</code> </p>',
    ),
  ),
  'UseLatestRestorableTime?': type(BooleanSchema).and(
    type('unknown').describe(
      '<p>A value that is set to <code>true</code> to restore the cluster to the latest restorable backup time, and <code>false</code> otherwise. </p> <p>Default: <code>false</code> </p> <p>Constraints: Cannot be specified if the <code>RestoreToTime</code> parameter is provided.</p>',
    ),
  ),
  'Port?': type(IntegerOptionalSchema).and(
    type('unknown').describe(
      '<p>The port number on which the new cluster accepts connections.</p> <p>Constraints: Must be a value from <code>1150</code> to <code>65535</code>. </p> <p>Default: The default port for the engine.</p>',
    ),
  ),
  'DBSubnetGroupName?': type(StringSchema).and(
    type('unknown').describe(
      '<p>The subnet group name to use for the new cluster.</p> <p>Constraints: If provided, must match the name of an existing <code>DBSubnetGroup</code>.</p> <p>Example: <code>mySubnetgroup</code> </p>',
    ),
  ),
  'VpcSecurityGroupIds?': type(VpcSecurityGroupIdListSchema).and(
    type('unknown').describe('A list of VPC security groups that the new cluster belongs to.'),
  ),
  'Tags?': type(TagListSchema).and(
    type('unknown').describe('The tags to be assigned to the restored cluster.'),
  ),
  'KmsKeyId?': type(StringSchema).and(
    type('unknown').describe(
      '<p>The KMS key identifier to use when restoring an encrypted cluster from an encrypted cluster.</p> <p>The KMS key identifier is the Amazon Resource Name (ARN) for the KMS encryption key. If you are restoring a cluster with the same Amazon Web Services account that owns the KMS encryption key used to encrypt the new cluster, then you can use the KMS key alias instead of the ARN for the KMS encryption key.</p> <p>You can restore to a new cluster and encrypt the new cluster with an KMS key that is different from the KMS key used to encrypt the source cluster. The new DB cluster is encrypted with the KMS key identified by the <code>KmsKeyId</code> parameter.</p> <p>If you do not specify a value for the <code>KmsKeyId</code> parameter, then the following occurs:</p> <ul> <li> <p>If the cluster is encrypted, then the restored cluster is encrypted using the KMS key that was used to encrypt the source cluster.</p> </li> <li> <p>If the cluster is not encrypted, then the restored cluster is not encrypted.</p> </li> </ul> <p>If <code>DBClusterIdentifier</code> refers to a cluster that is not encrypted, then the restore request is rejected.</p>',
    ),
  ),
  'EnableCloudwatchLogsExports?': type(LogTypeListSchema).and(
    type('unknown').describe(
      'A list of log types that must be enabled for exporting to Amazon CloudWatch Logs.',
    ),
  ),
  'DeletionProtection?': type(BooleanOptionalSchema).and(
    type('unknown').describe(
      'Specifies whether this cluster can be deleted. If <code>DeletionProtection</code> is enabled, the cluster cannot be deleted unless it is modified and <code>DeletionProtection</code> is disabled. <code>DeletionProtection</code> protects clusters from being accidentally deleted.',
    ),
  ),
}).describe('Represents the input to <a>RestoreDBClusterToPointInTime</a>.')

export type RestoreDBClusterToPointInTimeMessage =
  typeof RestoreDBClusterToPointInTimeMessageSchema.infer

export const StartDBClusterMessageSchema = type({
  DBClusterIdentifier: type(StringSchema).and(
    type('unknown').describe(
      'The identifier of the cluster to restart. Example: <code>docdb-2019-05-28-15-24-52</code> ',
    ),
  ),
})

export type StartDBClusterMessage = typeof StartDBClusterMessageSchema.infer

export const StopDBClusterMessageSchema = type({
  DBClusterIdentifier: type(StringSchema).and(
    type('unknown').describe(
      'The identifier of the cluster to stop. Example: <code>docdb-2019-05-28-15-24-52</code> ',
    ),
  ),
})

export type StopDBClusterMessage = typeof StopDBClusterMessageSchema.infer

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

export const getActionAddSourceIdentifierToSubscriptionHandler = defineHandler({
  query: {
    '~standard': type({
      SubscriptionName: 'string',
      SourceIdentifier: 'string',
      Action: "'AddSourceIdentifierToSubscription'",
      Version: "'2014-10-31'",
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

export const postActionAddSourceIdentifierToSubscriptionHandler = defineHandler({
  query: {
    '~standard': type({ Action: "'AddSourceIdentifierToSubscription'", Version: "'2014-10-31'" })[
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

export const getActionAddTagsToResourceHandler = defineHandler({
  query: {
    '~standard': type({
      ResourceName: 'string',
      Tags: type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type(TagSchema).and('unknown')).array(),
      ),
      Action: "'AddTagsToResource'",
      Version: "'2014-10-31'",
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

export const postActionAddTagsToResourceHandler = defineHandler({
  query: {
    '~standard': type({ Action: "'AddTagsToResource'", Version: "'2014-10-31'" })['~standard'],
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

export const getActionApplyPendingMaintenanceActionHandler = defineHandler({
  query: {
    '~standard': type({
      ResourceIdentifier: 'string',
      ApplyAction: 'string',
      OptInType: 'string',
      Action: "'ApplyPendingMaintenanceAction'",
      Version: "'2014-10-31'",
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

export const postActionApplyPendingMaintenanceActionHandler = defineHandler({
  query: {
    '~standard': type({ Action: "'ApplyPendingMaintenanceAction'", Version: "'2014-10-31'" })[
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

export const getActionCopyDBClusterParameterGroupHandler = defineHandler({
  query: {
    '~standard': type({
      SourceDBClusterParameterGroupIdentifier: 'string',
      TargetDBClusterParameterGroupIdentifier: 'string',
      TargetDBClusterParameterGroupDescription: 'string',
      'Tags?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type(TagSchema).and('unknown')).array(),
      ),
      Action: "'CopyDBClusterParameterGroup'",
      Version: "'2014-10-31'",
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

export const postActionCopyDBClusterParameterGroupHandler = defineHandler({
  query: {
    '~standard': type({ Action: "'CopyDBClusterParameterGroup'", Version: "'2014-10-31'" })[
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

export const getActionCopyDBClusterSnapshotHandler = defineHandler({
  query: {
    '~standard': type({
      SourceDBClusterSnapshotIdentifier: 'string',
      TargetDBClusterSnapshotIdentifier: 'string',
      'KmsKeyId?': 'string',
      'PreSignedUrl?': 'string',
      'CopyTags?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'Tags?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type(TagSchema).and('unknown')).array(),
      ),
      Action: "'CopyDBClusterSnapshot'",
      Version: "'2014-10-31'",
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

export const postActionCopyDBClusterSnapshotHandler = defineHandler({
  query: {
    '~standard': type({ Action: "'CopyDBClusterSnapshot'", Version: "'2014-10-31'" })['~standard'],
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

export const getActionCreateDBClusterHandler = defineHandler({
  query: {
    '~standard': type({
      'AvailabilityZones?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type(StringSchema).and('unknown')).array(),
      ),
      'BackupRetentionPeriod?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      DBClusterIdentifier: 'string',
      'DBClusterParameterGroupName?': 'string',
      'VpcSecurityGroupIds?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type(StringSchema).and('unknown')).array(),
      ),
      'DBSubnetGroupName?': 'string',
      Engine: 'string',
      'EngineVersion?': 'string',
      'Port?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'MasterUsername?': 'string',
      'MasterUserPassword?': 'string',
      'PreferredBackupWindow?': 'string',
      'PreferredMaintenanceWindow?': 'string',
      'Tags?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type(TagSchema).and('unknown')).array(),
      ),
      'StorageEncrypted?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'KmsKeyId?': 'string',
      'PreSignedUrl?': 'string',
      'EnableCloudwatchLogsExports?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(StringSchema).array(),
      ),
      'DeletionProtection?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'GlobalClusterIdentifier?': type('string')
        .and(/[A-Za-z][0-9A-Za-z-:._]*/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
      Action: "'CreateDBCluster'",
      Version: "'2014-10-31'",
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

export const postActionCreateDBClusterHandler = defineHandler({
  query: {
    '~standard': type({ Action: "'CreateDBCluster'", Version: "'2014-10-31'" })['~standard'],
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

export const getActionCreateDBClusterParameterGroupHandler = defineHandler({
  query: {
    '~standard': type({
      DBClusterParameterGroupName: 'string',
      DBParameterGroupFamily: 'string',
      Description: 'string',
      'Tags?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type(TagSchema).and('unknown')).array(),
      ),
      Action: "'CreateDBClusterParameterGroup'",
      Version: "'2014-10-31'",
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

export const postActionCreateDBClusterParameterGroupHandler = defineHandler({
  query: {
    '~standard': type({ Action: "'CreateDBClusterParameterGroup'", Version: "'2014-10-31'" })[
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

export const getActionCreateDBClusterSnapshotHandler = defineHandler({
  query: {
    '~standard': type({
      DBClusterSnapshotIdentifier: 'string',
      DBClusterIdentifier: 'string',
      'Tags?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type(TagSchema).and('unknown')).array(),
      ),
      Action: "'CreateDBClusterSnapshot'",
      Version: "'2014-10-31'",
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

export const postActionCreateDBClusterSnapshotHandler = defineHandler({
  query: {
    '~standard': type({ Action: "'CreateDBClusterSnapshot'", Version: "'2014-10-31'" })[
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

export const getActionCreateDBInstanceHandler = defineHandler({
  query: {
    '~standard': type({
      DBInstanceIdentifier: 'string',
      DBInstanceClass: 'string',
      Engine: 'string',
      'AvailabilityZone?': 'string',
      'PreferredMaintenanceWindow?': 'string',
      'AutoMinorVersionUpgrade?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'Tags?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type(TagSchema).and('unknown')).array(),
      ),
      DBClusterIdentifier: 'string',
      'CopyTagsToSnapshot?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'PromotionTier?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'EnablePerformanceInsights?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'PerformanceInsightsKMSKeyId?': 'string',
      Action: "'CreateDBInstance'",
      Version: "'2014-10-31'",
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

export const postActionCreateDBInstanceHandler = defineHandler({
  query: {
    '~standard': type({ Action: "'CreateDBInstance'", Version: "'2014-10-31'" })['~standard'],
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

export const getActionCreateDBSubnetGroupHandler = defineHandler({
  query: {
    '~standard': type({
      DBSubnetGroupName: 'string',
      DBSubnetGroupDescription: 'string',
      SubnetIds: type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type(StringSchema).and('unknown')).array(),
      ),
      'Tags?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type(TagSchema).and('unknown')).array(),
      ),
      Action: "'CreateDBSubnetGroup'",
      Version: "'2014-10-31'",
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

export const postActionCreateDBSubnetGroupHandler = defineHandler({
  query: {
    '~standard': type({ Action: "'CreateDBSubnetGroup'", Version: "'2014-10-31'" })['~standard'],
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

export const getActionCreateEventSubscriptionHandler = defineHandler({
  query: {
    '~standard': type({
      SubscriptionName: 'string',
      SnsTopicArn: 'string',
      'SourceType?': 'string',
      'EventCategories?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type(StringSchema).and('unknown')).array(),
      ),
      'SourceIds?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type(StringSchema).and('unknown')).array(),
      ),
      'Enabled?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'Tags?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type(TagSchema).and('unknown')).array(),
      ),
      Action: "'CreateEventSubscription'",
      Version: "'2014-10-31'",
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

export const postActionCreateEventSubscriptionHandler = defineHandler({
  query: {
    '~standard': type({ Action: "'CreateEventSubscription'", Version: "'2014-10-31'" })[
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

export const getActionCreateGlobalClusterHandler = defineHandler({
  query: {
    '~standard': type({
      GlobalClusterIdentifier: type('string')
        .and(/[A-Za-z][0-9A-Za-z-:._]*/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
      'SourceDBClusterIdentifier?': 'string',
      'Engine?': 'string',
      'EngineVersion?': 'string',
      'DeletionProtection?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'DatabaseName?': 'string',
      'StorageEncrypted?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      Action: "'CreateGlobalCluster'",
      Version: "'2014-10-31'",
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

export const postActionCreateGlobalClusterHandler = defineHandler({
  query: {
    '~standard': type({ Action: "'CreateGlobalCluster'", Version: "'2014-10-31'" })['~standard'],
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

export const getActionDeleteDBClusterHandler = defineHandler({
  query: {
    '~standard': type({
      DBClusterIdentifier: 'string',
      'SkipFinalSnapshot?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'FinalDBSnapshotIdentifier?': 'string',
      Action: "'DeleteDBCluster'",
      Version: "'2014-10-31'",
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

export const postActionDeleteDBClusterHandler = defineHandler({
  query: {
    '~standard': type({ Action: "'DeleteDBCluster'", Version: "'2014-10-31'" })['~standard'],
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

export const getActionDeleteDBClusterParameterGroupHandler = defineHandler({
  query: {
    '~standard': type({
      DBClusterParameterGroupName: 'string',
      Action: "'DeleteDBClusterParameterGroup'",
      Version: "'2014-10-31'",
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

export const postActionDeleteDBClusterParameterGroupHandler = defineHandler({
  query: {
    '~standard': type({ Action: "'DeleteDBClusterParameterGroup'", Version: "'2014-10-31'" })[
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

export const getActionDeleteDBClusterSnapshotHandler = defineHandler({
  query: {
    '~standard': type({
      DBClusterSnapshotIdentifier: 'string',
      Action: "'DeleteDBClusterSnapshot'",
      Version: "'2014-10-31'",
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

export const postActionDeleteDBClusterSnapshotHandler = defineHandler({
  query: {
    '~standard': type({ Action: "'DeleteDBClusterSnapshot'", Version: "'2014-10-31'" })[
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

export const getActionDeleteDBInstanceHandler = defineHandler({
  query: {
    '~standard': type({
      DBInstanceIdentifier: 'string',
      Action: "'DeleteDBInstance'",
      Version: "'2014-10-31'",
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

export const postActionDeleteDBInstanceHandler = defineHandler({
  query: {
    '~standard': type({ Action: "'DeleteDBInstance'", Version: "'2014-10-31'" })['~standard'],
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

export const getActionDeleteDBSubnetGroupHandler = defineHandler({
  query: {
    '~standard': type({
      DBSubnetGroupName: 'string',
      Action: "'DeleteDBSubnetGroup'",
      Version: "'2014-10-31'",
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

export const postActionDeleteDBSubnetGroupHandler = defineHandler({
  query: {
    '~standard': type({ Action: "'DeleteDBSubnetGroup'", Version: "'2014-10-31'" })['~standard'],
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

export const getActionDeleteEventSubscriptionHandler = defineHandler({
  query: {
    '~standard': type({
      SubscriptionName: 'string',
      Action: "'DeleteEventSubscription'",
      Version: "'2014-10-31'",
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

export const postActionDeleteEventSubscriptionHandler = defineHandler({
  query: {
    '~standard': type({ Action: "'DeleteEventSubscription'", Version: "'2014-10-31'" })[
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

export const getActionDeleteGlobalClusterHandler = defineHandler({
  query: {
    '~standard': type({
      GlobalClusterIdentifier: type('string')
        .and(/[A-Za-z][0-9A-Za-z-:._]*/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
      Action: "'DeleteGlobalCluster'",
      Version: "'2014-10-31'",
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

export const postActionDeleteGlobalClusterHandler = defineHandler({
  query: {
    '~standard': type({ Action: "'DeleteGlobalCluster'", Version: "'2014-10-31'" })['~standard'],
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

export const getActionDescribeCertificatesHandler = defineHandler({
  query: {
    '~standard': type({
      'CertificateIdentifier?': 'string',
      'Filters?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type(
            type({
              Name: type(StringSchema).and(
                type('unknown').describe(
                  'The name of the filter. Filter names are case sensitive.',
                ),
              ),
              Values: type(
                type('unknown').pipe(
                  (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                  type(type(StringSchema).and('unknown')).array(),
                ),
              ).and(
                type('unknown').describe(
                  'One or more filter values. Filter values are case sensitive.',
                ),
              ),
            }).describe(
              '<p>A named set of filter values, used to return a more specific list of results. You can use a filter to match a set of resources by specific criteria, such as IDs.</p> <p>Wildcards are not supported in filters.</p>',
            ),
          ).and('unknown'),
        ).array(),
      ),
      'MaxRecords?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'Marker?': 'string',
      Action: "'DescribeCertificates'",
      Version: "'2014-10-31'",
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

export const postActionDescribeCertificatesHandler = defineHandler({
  query: {
    '~standard': type({
      'MaxRecords?': 'string',
      'Marker?': 'string',
      Action: "'DescribeCertificates'",
      Version: "'2014-10-31'",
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

export const getActionDescribeDBClusterParameterGroupsHandler = defineHandler({
  query: {
    '~standard': type({
      'DBClusterParameterGroupName?': 'string',
      'Filters?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type(
            type({
              Name: type(StringSchema).and(
                type('unknown').describe(
                  'The name of the filter. Filter names are case sensitive.',
                ),
              ),
              Values: type(
                type('unknown').pipe(
                  (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                  type(type(StringSchema).and('unknown')).array(),
                ),
              ).and(
                type('unknown').describe(
                  'One or more filter values. Filter values are case sensitive.',
                ),
              ),
            }).describe(
              '<p>A named set of filter values, used to return a more specific list of results. You can use a filter to match a set of resources by specific criteria, such as IDs.</p> <p>Wildcards are not supported in filters.</p>',
            ),
          ).and('unknown'),
        ).array(),
      ),
      'MaxRecords?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'Marker?': 'string',
      Action: "'DescribeDBClusterParameterGroups'",
      Version: "'2014-10-31'",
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

export const postActionDescribeDBClusterParameterGroupsHandler = defineHandler({
  query: {
    '~standard': type({
      'MaxRecords?': 'string',
      'Marker?': 'string',
      Action: "'DescribeDBClusterParameterGroups'",
      Version: "'2014-10-31'",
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

export const getActionDescribeDBClusterParametersHandler = defineHandler({
  query: {
    '~standard': type({
      DBClusterParameterGroupName: 'string',
      'Source?': 'string',
      'Filters?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type(
            type({
              Name: type(StringSchema).and(
                type('unknown').describe(
                  'The name of the filter. Filter names are case sensitive.',
                ),
              ),
              Values: type(
                type('unknown').pipe(
                  (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                  type(type(StringSchema).and('unknown')).array(),
                ),
              ).and(
                type('unknown').describe(
                  'One or more filter values. Filter values are case sensitive.',
                ),
              ),
            }).describe(
              '<p>A named set of filter values, used to return a more specific list of results. You can use a filter to match a set of resources by specific criteria, such as IDs.</p> <p>Wildcards are not supported in filters.</p>',
            ),
          ).and('unknown'),
        ).array(),
      ),
      'MaxRecords?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'Marker?': 'string',
      Action: "'DescribeDBClusterParameters'",
      Version: "'2014-10-31'",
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

export const postActionDescribeDBClusterParametersHandler = defineHandler({
  query: {
    '~standard': type({
      'MaxRecords?': 'string',
      'Marker?': 'string',
      Action: "'DescribeDBClusterParameters'",
      Version: "'2014-10-31'",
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

export const getActionDescribeDBClusterSnapshotAttributesHandler = defineHandler({
  query: {
    '~standard': type({
      DBClusterSnapshotIdentifier: 'string',
      Action: "'DescribeDBClusterSnapshotAttributes'",
      Version: "'2014-10-31'",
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

export const postActionDescribeDBClusterSnapshotAttributesHandler = defineHandler({
  query: {
    '~standard': type({ Action: "'DescribeDBClusterSnapshotAttributes'", Version: "'2014-10-31'" })[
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

export const getActionDescribeDBClusterSnapshotsHandler = defineHandler({
  query: {
    '~standard': type({
      'DBClusterIdentifier?': 'string',
      'DBClusterSnapshotIdentifier?': 'string',
      'SnapshotType?': 'string',
      'Filters?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type(
            type({
              Name: type(StringSchema).and(
                type('unknown').describe(
                  'The name of the filter. Filter names are case sensitive.',
                ),
              ),
              Values: type(
                type('unknown').pipe(
                  (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                  type(type(StringSchema).and('unknown')).array(),
                ),
              ).and(
                type('unknown').describe(
                  'One or more filter values. Filter values are case sensitive.',
                ),
              ),
            }).describe(
              '<p>A named set of filter values, used to return a more specific list of results. You can use a filter to match a set of resources by specific criteria, such as IDs.</p> <p>Wildcards are not supported in filters.</p>',
            ),
          ).and('unknown'),
        ).array(),
      ),
      'MaxRecords?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'Marker?': 'string',
      'IncludeShared?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'IncludePublic?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      Action: "'DescribeDBClusterSnapshots'",
      Version: "'2014-10-31'",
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

export const postActionDescribeDBClusterSnapshotsHandler = defineHandler({
  query: {
    '~standard': type({
      'MaxRecords?': 'string',
      'Marker?': 'string',
      Action: "'DescribeDBClusterSnapshots'",
      Version: "'2014-10-31'",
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

export const getActionDescribeDBClustersHandler = defineHandler({
  query: {
    '~standard': type({
      'DBClusterIdentifier?': 'string',
      'Filters?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type(
            type({
              Name: type(StringSchema).and(
                type('unknown').describe(
                  'The name of the filter. Filter names are case sensitive.',
                ),
              ),
              Values: type(
                type('unknown').pipe(
                  (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                  type(type(StringSchema).and('unknown')).array(),
                ),
              ).and(
                type('unknown').describe(
                  'One or more filter values. Filter values are case sensitive.',
                ),
              ),
            }).describe(
              '<p>A named set of filter values, used to return a more specific list of results. You can use a filter to match a set of resources by specific criteria, such as IDs.</p> <p>Wildcards are not supported in filters.</p>',
            ),
          ).and('unknown'),
        ).array(),
      ),
      'MaxRecords?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'Marker?': 'string',
      Action: "'DescribeDBClusters'",
      Version: "'2014-10-31'",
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

export const postActionDescribeDBClustersHandler = defineHandler({
  query: {
    '~standard': type({
      'MaxRecords?': 'string',
      'Marker?': 'string',
      Action: "'DescribeDBClusters'",
      Version: "'2014-10-31'",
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

export const getActionDescribeDBEngineVersionsHandler = defineHandler({
  query: {
    '~standard': type({
      'Engine?': 'string',
      'EngineVersion?': 'string',
      'DBParameterGroupFamily?': 'string',
      'Filters?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type(
            type({
              Name: type(StringSchema).and(
                type('unknown').describe(
                  'The name of the filter. Filter names are case sensitive.',
                ),
              ),
              Values: type(
                type('unknown').pipe(
                  (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                  type(type(StringSchema).and('unknown')).array(),
                ),
              ).and(
                type('unknown').describe(
                  'One or more filter values. Filter values are case sensitive.',
                ),
              ),
            }).describe(
              '<p>A named set of filter values, used to return a more specific list of results. You can use a filter to match a set of resources by specific criteria, such as IDs.</p> <p>Wildcards are not supported in filters.</p>',
            ),
          ).and('unknown'),
        ).array(),
      ),
      'MaxRecords?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'Marker?': 'string',
      'DefaultOnly?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'ListSupportedCharacterSets?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'ListSupportedTimezones?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      Action: "'DescribeDBEngineVersions'",
      Version: "'2014-10-31'",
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

export const postActionDescribeDBEngineVersionsHandler = defineHandler({
  query: {
    '~standard': type({
      'MaxRecords?': 'string',
      'Marker?': 'string',
      Action: "'DescribeDBEngineVersions'",
      Version: "'2014-10-31'",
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

export const getActionDescribeDBInstancesHandler = defineHandler({
  query: {
    '~standard': type({
      'DBInstanceIdentifier?': 'string',
      'Filters?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type(
            type({
              Name: type(StringSchema).and(
                type('unknown').describe(
                  'The name of the filter. Filter names are case sensitive.',
                ),
              ),
              Values: type(
                type('unknown').pipe(
                  (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                  type(type(StringSchema).and('unknown')).array(),
                ),
              ).and(
                type('unknown').describe(
                  'One or more filter values. Filter values are case sensitive.',
                ),
              ),
            }).describe(
              '<p>A named set of filter values, used to return a more specific list of results. You can use a filter to match a set of resources by specific criteria, such as IDs.</p> <p>Wildcards are not supported in filters.</p>',
            ),
          ).and('unknown'),
        ).array(),
      ),
      'MaxRecords?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'Marker?': 'string',
      Action: "'DescribeDBInstances'",
      Version: "'2014-10-31'",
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

export const postActionDescribeDBInstancesHandler = defineHandler({
  query: {
    '~standard': type({
      'MaxRecords?': 'string',
      'Marker?': 'string',
      Action: "'DescribeDBInstances'",
      Version: "'2014-10-31'",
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

export const getActionDescribeDBSubnetGroupsHandler = defineHandler({
  query: {
    '~standard': type({
      'DBSubnetGroupName?': 'string',
      'Filters?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type(
            type({
              Name: type(StringSchema).and(
                type('unknown').describe(
                  'The name of the filter. Filter names are case sensitive.',
                ),
              ),
              Values: type(
                type('unknown').pipe(
                  (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                  type(type(StringSchema).and('unknown')).array(),
                ),
              ).and(
                type('unknown').describe(
                  'One or more filter values. Filter values are case sensitive.',
                ),
              ),
            }).describe(
              '<p>A named set of filter values, used to return a more specific list of results. You can use a filter to match a set of resources by specific criteria, such as IDs.</p> <p>Wildcards are not supported in filters.</p>',
            ),
          ).and('unknown'),
        ).array(),
      ),
      'MaxRecords?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'Marker?': 'string',
      Action: "'DescribeDBSubnetGroups'",
      Version: "'2014-10-31'",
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

export const postActionDescribeDBSubnetGroupsHandler = defineHandler({
  query: {
    '~standard': type({
      'MaxRecords?': 'string',
      'Marker?': 'string',
      Action: "'DescribeDBSubnetGroups'",
      Version: "'2014-10-31'",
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

export const getActionDescribeEngineDefaultClusterParametersHandler = defineHandler({
  query: {
    '~standard': type({
      DBParameterGroupFamily: 'string',
      'Filters?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type(
            type({
              Name: type(StringSchema).and(
                type('unknown').describe(
                  'The name of the filter. Filter names are case sensitive.',
                ),
              ),
              Values: type(
                type('unknown').pipe(
                  (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                  type(type(StringSchema).and('unknown')).array(),
                ),
              ).and(
                type('unknown').describe(
                  'One or more filter values. Filter values are case sensitive.',
                ),
              ),
            }).describe(
              '<p>A named set of filter values, used to return a more specific list of results. You can use a filter to match a set of resources by specific criteria, such as IDs.</p> <p>Wildcards are not supported in filters.</p>',
            ),
          ).and('unknown'),
        ).array(),
      ),
      'MaxRecords?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'Marker?': 'string',
      Action: "'DescribeEngineDefaultClusterParameters'",
      Version: "'2014-10-31'",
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

export const postActionDescribeEngineDefaultClusterParametersHandler = defineHandler({
  query: {
    '~standard': type({
      Action: "'DescribeEngineDefaultClusterParameters'",
      Version: "'2014-10-31'",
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

export const getActionDescribeEventCategoriesHandler = defineHandler({
  query: {
    '~standard': type({
      'SourceType?': 'string',
      'Filters?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type(
            type({
              Name: type(StringSchema).and(
                type('unknown').describe(
                  'The name of the filter. Filter names are case sensitive.',
                ),
              ),
              Values: type(
                type('unknown').pipe(
                  (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                  type(type(StringSchema).and('unknown')).array(),
                ),
              ).and(
                type('unknown').describe(
                  'One or more filter values. Filter values are case sensitive.',
                ),
              ),
            }).describe(
              '<p>A named set of filter values, used to return a more specific list of results. You can use a filter to match a set of resources by specific criteria, such as IDs.</p> <p>Wildcards are not supported in filters.</p>',
            ),
          ).and('unknown'),
        ).array(),
      ),
      Action: "'DescribeEventCategories'",
      Version: "'2014-10-31'",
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

export const postActionDescribeEventCategoriesHandler = defineHandler({
  query: {
    '~standard': type({ Action: "'DescribeEventCategories'", Version: "'2014-10-31'" })[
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

export const getActionDescribeEventSubscriptionsHandler = defineHandler({
  query: {
    '~standard': type({
      'SubscriptionName?': 'string',
      'Filters?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type(
            type({
              Name: type(StringSchema).and(
                type('unknown').describe(
                  'The name of the filter. Filter names are case sensitive.',
                ),
              ),
              Values: type(
                type('unknown').pipe(
                  (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                  type(type(StringSchema).and('unknown')).array(),
                ),
              ).and(
                type('unknown').describe(
                  'One or more filter values. Filter values are case sensitive.',
                ),
              ),
            }).describe(
              '<p>A named set of filter values, used to return a more specific list of results. You can use a filter to match a set of resources by specific criteria, such as IDs.</p> <p>Wildcards are not supported in filters.</p>',
            ),
          ).and('unknown'),
        ).array(),
      ),
      'MaxRecords?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'Marker?': 'string',
      Action: "'DescribeEventSubscriptions'",
      Version: "'2014-10-31'",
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

export const postActionDescribeEventSubscriptionsHandler = defineHandler({
  query: {
    '~standard': type({
      'MaxRecords?': 'string',
      'Marker?': 'string',
      Action: "'DescribeEventSubscriptions'",
      Version: "'2014-10-31'",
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

export const getActionDescribeEventsHandler = defineHandler({
  query: {
    '~standard': type({
      'SourceIdentifier?': 'string',
      'SourceType?':
        "'db-instance' | 'db-parameter-group' | 'db-security-group' | 'db-snapshot' | 'db-cluster' | 'db-cluster-snapshot'",
      'StartTime?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'EndTime?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'Duration?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'EventCategories?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type(StringSchema).and('unknown')).array(),
      ),
      'Filters?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type(
            type({
              Name: type(StringSchema).and(
                type('unknown').describe(
                  'The name of the filter. Filter names are case sensitive.',
                ),
              ),
              Values: type(
                type('unknown').pipe(
                  (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                  type(type(StringSchema).and('unknown')).array(),
                ),
              ).and(
                type('unknown').describe(
                  'One or more filter values. Filter values are case sensitive.',
                ),
              ),
            }).describe(
              '<p>A named set of filter values, used to return a more specific list of results. You can use a filter to match a set of resources by specific criteria, such as IDs.</p> <p>Wildcards are not supported in filters.</p>',
            ),
          ).and('unknown'),
        ).array(),
      ),
      'MaxRecords?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'Marker?': 'string',
      Action: "'DescribeEvents'",
      Version: "'2014-10-31'",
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

export const postActionDescribeEventsHandler = defineHandler({
  query: {
    '~standard': type({
      'MaxRecords?': 'string',
      'Marker?': 'string',
      Action: "'DescribeEvents'",
      Version: "'2014-10-31'",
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

export const getActionDescribeGlobalClustersHandler = defineHandler({
  query: {
    '~standard': type({
      'GlobalClusterIdentifier?': type('string')
        .and(/[A-Za-z][0-9A-Za-z-:._]*/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
      'Filters?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type(
            type({
              Name: type(StringSchema).and(
                type('unknown').describe(
                  'The name of the filter. Filter names are case sensitive.',
                ),
              ),
              Values: type(
                type('unknown').pipe(
                  (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                  type(type(StringSchema).and('unknown')).array(),
                ),
              ).and(
                type('unknown').describe(
                  'One or more filter values. Filter values are case sensitive.',
                ),
              ),
            }).describe(
              '<p>A named set of filter values, used to return a more specific list of results. You can use a filter to match a set of resources by specific criteria, such as IDs.</p> <p>Wildcards are not supported in filters.</p>',
            ),
          ).and('unknown'),
        ).array(),
      ),
      'MaxRecords?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'Marker?': 'string',
      Action: "'DescribeGlobalClusters'",
      Version: "'2014-10-31'",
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

export const postActionDescribeGlobalClustersHandler = defineHandler({
  query: {
    '~standard': type({
      'MaxRecords?': 'string',
      'Marker?': 'string',
      Action: "'DescribeGlobalClusters'",
      Version: "'2014-10-31'",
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

export const getActionDescribeOrderableDBInstanceOptionsHandler = defineHandler({
  query: {
    '~standard': type({
      Engine: 'string',
      'EngineVersion?': 'string',
      'DBInstanceClass?': 'string',
      'LicenseModel?': 'string',
      'Vpc?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'Filters?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type(
            type({
              Name: type(StringSchema).and(
                type('unknown').describe(
                  'The name of the filter. Filter names are case sensitive.',
                ),
              ),
              Values: type(
                type('unknown').pipe(
                  (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                  type(type(StringSchema).and('unknown')).array(),
                ),
              ).and(
                type('unknown').describe(
                  'One or more filter values. Filter values are case sensitive.',
                ),
              ),
            }).describe(
              '<p>A named set of filter values, used to return a more specific list of results. You can use a filter to match a set of resources by specific criteria, such as IDs.</p> <p>Wildcards are not supported in filters.</p>',
            ),
          ).and('unknown'),
        ).array(),
      ),
      'MaxRecords?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'Marker?': 'string',
      Action: "'DescribeOrderableDBInstanceOptions'",
      Version: "'2014-10-31'",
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

export const postActionDescribeOrderableDBInstanceOptionsHandler = defineHandler({
  query: {
    '~standard': type({
      'MaxRecords?': 'string',
      'Marker?': 'string',
      Action: "'DescribeOrderableDBInstanceOptions'",
      Version: "'2014-10-31'",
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

export const getActionDescribePendingMaintenanceActionsHandler = defineHandler({
  query: {
    '~standard': type({
      'ResourceIdentifier?': 'string',
      'Filters?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type(
            type({
              Name: type(StringSchema).and(
                type('unknown').describe(
                  'The name of the filter. Filter names are case sensitive.',
                ),
              ),
              Values: type(
                type('unknown').pipe(
                  (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                  type(type(StringSchema).and('unknown')).array(),
                ),
              ).and(
                type('unknown').describe(
                  'One or more filter values. Filter values are case sensitive.',
                ),
              ),
            }).describe(
              '<p>A named set of filter values, used to return a more specific list of results. You can use a filter to match a set of resources by specific criteria, such as IDs.</p> <p>Wildcards are not supported in filters.</p>',
            ),
          ).and('unknown'),
        ).array(),
      ),
      'Marker?': 'string',
      'MaxRecords?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      Action: "'DescribePendingMaintenanceActions'",
      Version: "'2014-10-31'",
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

export const postActionDescribePendingMaintenanceActionsHandler = defineHandler({
  query: {
    '~standard': type({
      'MaxRecords?': 'string',
      'Marker?': 'string',
      Action: "'DescribePendingMaintenanceActions'",
      Version: "'2014-10-31'",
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

export const getActionFailoverDBClusterHandler = defineHandler({
  query: {
    '~standard': type({
      'DBClusterIdentifier?': 'string',
      'TargetDBInstanceIdentifier?': 'string',
      Action: "'FailoverDBCluster'",
      Version: "'2014-10-31'",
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

export const postActionFailoverDBClusterHandler = defineHandler({
  query: {
    '~standard': type({ Action: "'FailoverDBCluster'", Version: "'2014-10-31'" })['~standard'],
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

export const getActionListTagsForResourceHandler = defineHandler({
  query: {
    '~standard': type({
      ResourceName: 'string',
      'Filters?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type(
            type({
              Name: type(StringSchema).and(
                type('unknown').describe(
                  'The name of the filter. Filter names are case sensitive.',
                ),
              ),
              Values: type(
                type('unknown').pipe(
                  (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                  type(type(StringSchema).and('unknown')).array(),
                ),
              ).and(
                type('unknown').describe(
                  'One or more filter values. Filter values are case sensitive.',
                ),
              ),
            }).describe(
              '<p>A named set of filter values, used to return a more specific list of results. You can use a filter to match a set of resources by specific criteria, such as IDs.</p> <p>Wildcards are not supported in filters.</p>',
            ),
          ).and('unknown'),
        ).array(),
      ),
      Action: "'ListTagsForResource'",
      Version: "'2014-10-31'",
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

export const postActionListTagsForResourceHandler = defineHandler({
  query: {
    '~standard': type({ Action: "'ListTagsForResource'", Version: "'2014-10-31'" })['~standard'],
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

export const getActionModifyDBClusterHandler = defineHandler({
  query: {
    '~standard': type({
      DBClusterIdentifier: 'string',
      'NewDBClusterIdentifier?': 'string',
      'ApplyImmediately?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'BackupRetentionPeriod?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'DBClusterParameterGroupName?': 'string',
      'VpcSecurityGroupIds?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type(StringSchema).and('unknown')).array(),
      ),
      'Port?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'MasterUserPassword?': 'string',
      'PreferredBackupWindow?': 'string',
      'PreferredMaintenanceWindow?': 'string',
      'CloudwatchLogsExportConfiguration?': type({
        'EnableLogTypes?': type(
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(StringSchema).array(),
          ),
        ).and(type('unknown').describe('The list of log types to enable.')),
        'DisableLogTypes?': type(
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(StringSchema).array(),
          ),
        ).and(type('unknown').describe('The list of log types to disable.')),
      }).describe(
        '<p>The configuration setting for the log types to be enabled for export to Amazon CloudWatch Logs for a specific instance or cluster.</p> <p>The <code>EnableLogTypes</code> and <code>DisableLogTypes</code> arrays determine which logs are exported (or not exported) to CloudWatch Logs. The values within these arrays depend on the engine that is being used.</p>',
      ),
      'EngineVersion?': 'string',
      'DeletionProtection?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      Action: "'ModifyDBCluster'",
      Version: "'2014-10-31'",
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

export const postActionModifyDBClusterHandler = defineHandler({
  query: {
    '~standard': type({ Action: "'ModifyDBCluster'", Version: "'2014-10-31'" })['~standard'],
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

export const getActionModifyDBClusterParameterGroupHandler = defineHandler({
  query: {
    '~standard': type({
      DBClusterParameterGroupName: 'string',
      Parameters: type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type(
            type({
              'ParameterName?': type(StringSchema).and(
                type('unknown').describe('Specifies the name of the parameter.'),
              ),
              'ParameterValue?': type(StringSchema).and(
                type('unknown').describe('Specifies the value of the parameter.'),
              ),
              'Description?': type(StringSchema).and(
                type('unknown').describe('Provides a description of the parameter.'),
              ),
              'Source?': type(StringSchema).and(
                type('unknown').describe('Indicates the source of the parameter value.'),
              ),
              'ApplyType?': type(StringSchema).and(
                type('unknown').describe('Specifies the engine-specific parameters type.'),
              ),
              'DataType?': type(StringSchema).and(
                type('unknown').describe('Specifies the valid data type for the parameter.'),
              ),
              'AllowedValues?': type(StringSchema).and(
                type('unknown').describe('Specifies the valid range of values for the parameter.'),
              ),
              'IsModifiable?': type(
                type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
                  /^(?:true|1|yes|on|y|enabled)$/i.test(data),
                ),
              ).and(
                type('unknown').describe(
                  ' Indicates whether (<code>true</code>) or not (<code>false</code>) the parameter can be modified. Some parameters have security or operational implications that prevent them from being changed. ',
                ),
              ),
              'MinimumEngineVersion?': type(StringSchema).and(
                type('unknown').describe(
                  'The earliest engine version to which the parameter can apply.',
                ),
              ),
              'ApplyMethod?': type(ApplyMethodSchema).and(
                type('unknown').describe('Indicates when to apply parameter updates.'),
              ),
            }).describe('Detailed information about an individual parameter.'),
          ).and('unknown'),
        ).array(),
      ),
      Action: "'ModifyDBClusterParameterGroup'",
      Version: "'2014-10-31'",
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

export const postActionModifyDBClusterParameterGroupHandler = defineHandler({
  query: {
    '~standard': type({ Action: "'ModifyDBClusterParameterGroup'", Version: "'2014-10-31'" })[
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

export const getActionModifyDBClusterSnapshotAttributeHandler = defineHandler({
  query: {
    '~standard': type({
      DBClusterSnapshotIdentifier: 'string',
      AttributeName: 'string',
      'ValuesToAdd?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type(StringSchema).and('unknown')).array(),
      ),
      'ValuesToRemove?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type(StringSchema).and('unknown')).array(),
      ),
      Action: "'ModifyDBClusterSnapshotAttribute'",
      Version: "'2014-10-31'",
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

export const postActionModifyDBClusterSnapshotAttributeHandler = defineHandler({
  query: {
    '~standard': type({ Action: "'ModifyDBClusterSnapshotAttribute'", Version: "'2014-10-31'" })[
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

export const getActionModifyDBInstanceHandler = defineHandler({
  query: {
    '~standard': type({
      DBInstanceIdentifier: 'string',
      'DBInstanceClass?': 'string',
      'ApplyImmediately?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'PreferredMaintenanceWindow?': 'string',
      'AutoMinorVersionUpgrade?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'NewDBInstanceIdentifier?': 'string',
      'CACertificateIdentifier?': 'string',
      'CopyTagsToSnapshot?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'PromotionTier?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'EnablePerformanceInsights?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'PerformanceInsightsKMSKeyId?': 'string',
      Action: "'ModifyDBInstance'",
      Version: "'2014-10-31'",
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

export const postActionModifyDBInstanceHandler = defineHandler({
  query: {
    '~standard': type({ Action: "'ModifyDBInstance'", Version: "'2014-10-31'" })['~standard'],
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

export const getActionModifyDBSubnetGroupHandler = defineHandler({
  query: {
    '~standard': type({
      DBSubnetGroupName: 'string',
      'DBSubnetGroupDescription?': 'string',
      SubnetIds: type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type(StringSchema).and('unknown')).array(),
      ),
      Action: "'ModifyDBSubnetGroup'",
      Version: "'2014-10-31'",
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

export const postActionModifyDBSubnetGroupHandler = defineHandler({
  query: {
    '~standard': type({ Action: "'ModifyDBSubnetGroup'", Version: "'2014-10-31'" })['~standard'],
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

export const getActionModifyEventSubscriptionHandler = defineHandler({
  query: {
    '~standard': type({
      SubscriptionName: 'string',
      'SnsTopicArn?': 'string',
      'SourceType?': 'string',
      'EventCategories?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type(StringSchema).and('unknown')).array(),
      ),
      'Enabled?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      Action: "'ModifyEventSubscription'",
      Version: "'2014-10-31'",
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

export const postActionModifyEventSubscriptionHandler = defineHandler({
  query: {
    '~standard': type({ Action: "'ModifyEventSubscription'", Version: "'2014-10-31'" })[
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

export const getActionModifyGlobalClusterHandler = defineHandler({
  query: {
    '~standard': type({
      GlobalClusterIdentifier: type('string')
        .and(/[A-Za-z][0-9A-Za-z-:._]*/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
      'NewGlobalClusterIdentifier?': type('string')
        .and(/[A-Za-z][0-9A-Za-z-:._]*/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
      'DeletionProtection?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      Action: "'ModifyGlobalCluster'",
      Version: "'2014-10-31'",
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

export const postActionModifyGlobalClusterHandler = defineHandler({
  query: {
    '~standard': type({ Action: "'ModifyGlobalCluster'", Version: "'2014-10-31'" })['~standard'],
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

export const getActionRebootDBInstanceHandler = defineHandler({
  query: {
    '~standard': type({
      DBInstanceIdentifier: 'string',
      'ForceFailover?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      Action: "'RebootDBInstance'",
      Version: "'2014-10-31'",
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

export const postActionRebootDBInstanceHandler = defineHandler({
  query: {
    '~standard': type({ Action: "'RebootDBInstance'", Version: "'2014-10-31'" })['~standard'],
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

export const getActionRemoveFromGlobalClusterHandler = defineHandler({
  query: {
    '~standard': type({
      GlobalClusterIdentifier: type('string')
        .and(/[A-Za-z][0-9A-Za-z-:._]*/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
      DbClusterIdentifier: 'string',
      Action: "'RemoveFromGlobalCluster'",
      Version: "'2014-10-31'",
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

export const postActionRemoveFromGlobalClusterHandler = defineHandler({
  query: {
    '~standard': type({ Action: "'RemoveFromGlobalCluster'", Version: "'2014-10-31'" })[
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

export const getActionRemoveSourceIdentifierFromSubscriptionHandler = defineHandler({
  query: {
    '~standard': type({
      SubscriptionName: 'string',
      SourceIdentifier: 'string',
      Action: "'RemoveSourceIdentifierFromSubscription'",
      Version: "'2014-10-31'",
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

export const postActionRemoveSourceIdentifierFromSubscriptionHandler = defineHandler({
  query: {
    '~standard': type({
      Action: "'RemoveSourceIdentifierFromSubscription'",
      Version: "'2014-10-31'",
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

export const getActionRemoveTagsFromResourceHandler = defineHandler({
  query: {
    '~standard': type({
      ResourceName: 'string',
      TagKeys: type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(StringSchema).array(),
      ),
      Action: "'RemoveTagsFromResource'",
      Version: "'2014-10-31'",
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

export const postActionRemoveTagsFromResourceHandler = defineHandler({
  query: {
    '~standard': type({ Action: "'RemoveTagsFromResource'", Version: "'2014-10-31'" })['~standard'],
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

export const getActionResetDBClusterParameterGroupHandler = defineHandler({
  query: {
    '~standard': type({
      DBClusterParameterGroupName: 'string',
      'ResetAllParameters?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'Parameters?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type(
            type({
              'ParameterName?': type(StringSchema).and(
                type('unknown').describe('Specifies the name of the parameter.'),
              ),
              'ParameterValue?': type(StringSchema).and(
                type('unknown').describe('Specifies the value of the parameter.'),
              ),
              'Description?': type(StringSchema).and(
                type('unknown').describe('Provides a description of the parameter.'),
              ),
              'Source?': type(StringSchema).and(
                type('unknown').describe('Indicates the source of the parameter value.'),
              ),
              'ApplyType?': type(StringSchema).and(
                type('unknown').describe('Specifies the engine-specific parameters type.'),
              ),
              'DataType?': type(StringSchema).and(
                type('unknown').describe('Specifies the valid data type for the parameter.'),
              ),
              'AllowedValues?': type(StringSchema).and(
                type('unknown').describe('Specifies the valid range of values for the parameter.'),
              ),
              'IsModifiable?': type(
                type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
                  /^(?:true|1|yes|on|y|enabled)$/i.test(data),
                ),
              ).and(
                type('unknown').describe(
                  ' Indicates whether (<code>true</code>) or not (<code>false</code>) the parameter can be modified. Some parameters have security or operational implications that prevent them from being changed. ',
                ),
              ),
              'MinimumEngineVersion?': type(StringSchema).and(
                type('unknown').describe(
                  'The earliest engine version to which the parameter can apply.',
                ),
              ),
              'ApplyMethod?': type(ApplyMethodSchema).and(
                type('unknown').describe('Indicates when to apply parameter updates.'),
              ),
            }).describe('Detailed information about an individual parameter.'),
          ).and('unknown'),
        ).array(),
      ),
      Action: "'ResetDBClusterParameterGroup'",
      Version: "'2014-10-31'",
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

export const postActionResetDBClusterParameterGroupHandler = defineHandler({
  query: {
    '~standard': type({ Action: "'ResetDBClusterParameterGroup'", Version: "'2014-10-31'" })[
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

export const getActionRestoreDBClusterFromSnapshotHandler = defineHandler({
  query: {
    '~standard': type({
      'AvailabilityZones?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type(StringSchema).and('unknown')).array(),
      ),
      DBClusterIdentifier: 'string',
      SnapshotIdentifier: 'string',
      Engine: 'string',
      'EngineVersion?': 'string',
      'Port?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'DBSubnetGroupName?': 'string',
      'VpcSecurityGroupIds?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type(StringSchema).and('unknown')).array(),
      ),
      'Tags?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type(TagSchema).and('unknown')).array(),
      ),
      'KmsKeyId?': 'string',
      'EnableCloudwatchLogsExports?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(StringSchema).array(),
      ),
      'DeletionProtection?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'DBClusterParameterGroupName?': 'string',
      Action: "'RestoreDBClusterFromSnapshot'",
      Version: "'2014-10-31'",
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

export const postActionRestoreDBClusterFromSnapshotHandler = defineHandler({
  query: {
    '~standard': type({ Action: "'RestoreDBClusterFromSnapshot'", Version: "'2014-10-31'" })[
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

export const getActionRestoreDBClusterToPointInTimeHandler = defineHandler({
  query: {
    '~standard': type({
      DBClusterIdentifier: 'string',
      'RestoreType?': 'string',
      SourceDBClusterIdentifier: 'string',
      'RestoreToTime?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'UseLatestRestorableTime?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'Port?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'DBSubnetGroupName?': 'string',
      'VpcSecurityGroupIds?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type(StringSchema).and('unknown')).array(),
      ),
      'Tags?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type(TagSchema).and('unknown')).array(),
      ),
      'KmsKeyId?': 'string',
      'EnableCloudwatchLogsExports?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(StringSchema).array(),
      ),
      'DeletionProtection?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      Action: "'RestoreDBClusterToPointInTime'",
      Version: "'2014-10-31'",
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

export const postActionRestoreDBClusterToPointInTimeHandler = defineHandler({
  query: {
    '~standard': type({ Action: "'RestoreDBClusterToPointInTime'", Version: "'2014-10-31'" })[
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

export const getActionStartDBClusterHandler = defineHandler({
  query: {
    '~standard': type({
      DBClusterIdentifier: 'string',
      Action: "'StartDBCluster'",
      Version: "'2014-10-31'",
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

export const postActionStartDBClusterHandler = defineHandler({
  query: {
    '~standard': type({ Action: "'StartDBCluster'", Version: "'2014-10-31'" })['~standard'],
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

export const getActionStopDBClusterHandler = defineHandler({
  query: {
    '~standard': type({
      DBClusterIdentifier: 'string',
      Action: "'StopDBCluster'",
      Version: "'2014-10-31'",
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

export const postActionStopDBClusterHandler = defineHandler({
  query: { '~standard': type({ Action: "'StopDBCluster'", Version: "'2014-10-31'" })['~standard'] },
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
