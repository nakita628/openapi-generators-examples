import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const DBClusterNotFoundFaultSchema = type('unknown')

export type DBClusterNotFoundFault = typeof DBClusterNotFoundFaultSchema.infer

export const DBClusterRoleAlreadyExistsFaultSchema = type('unknown')

export type DBClusterRoleAlreadyExistsFault = typeof DBClusterRoleAlreadyExistsFaultSchema.infer

export const InvalidDBClusterStateFaultSchema = type('unknown')

export type InvalidDBClusterStateFault = typeof InvalidDBClusterStateFaultSchema.infer

export const DBClusterRoleQuotaExceededFaultSchema = type('unknown')

export type DBClusterRoleQuotaExceededFault = typeof DBClusterRoleQuotaExceededFaultSchema.infer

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
      'The Amazon customer account associated with the event notification subscription.',
    ),
  ),
  'CustSubscriptionId?': type(StringSchema).and(
    type('unknown').describe('The event notification subscription Id.'),
  ),
  'SnsTopicArn?': type(StringSchema).and(
    type('unknown').describe('The topic ARN of the event notification subscription.'),
  ),
  'Status?': type(StringSchema).and(
    type('unknown').describe(
      '<p>The status of the event notification subscription.</p> <p>Constraints:</p> <p>Can be one of the following: creating | modifying | deleting | active | no-permission | topic-not-exist</p> <p>The status "no-permission" indicates that Neptune no longer has permission to post to the SNS topic. The status "topic-not-exist" indicates that the topic was deleted after the subscription was created.</p>',
    ),
  ),
  'SubscriptionCreationTime?': type(StringSchema).and(
    type('unknown').describe('The time the event notification subscription was created.'),
  ),
  'SourceType?': type(StringSchema).and(
    type('unknown').describe('The source type for the event notification subscription.'),
  ),
  'SourceIdsList?': type(SourceIdsListSchema).and(
    type('unknown').describe('A list of source IDs for the event notification subscription.'),
  ),
  'EventCategoriesList?': type(EventCategoriesListSchema).and(
    type('unknown').describe('A list of event categories for the event notification subscription.'),
  ),
  'Enabled?': type(BooleanSchema).and(
    type('unknown').describe(
      'A Boolean value indicating if the subscription is enabled. True indicates the subscription is enabled.',
    ),
  ),
  'EventSubscriptionArn?': type(StringSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) for the event subscription.'),
  ),
}).describe(
  'Contains the results of a successful invocation of the <a>DescribeEventSubscriptions</a> action.',
)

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
      "A key is the required name of the tag. The string value can be from 1 to 128 Unicode characters in length and can't be prefixed with <code>aws:</code> or <code>rds:</code>. The string can only contain the set of Unicode letters, digits, white-space, '_', '.', '/', '=', '+', '-' (Java regex: \"^([\\\\p{L}\\\\p{Z}\\\\p{N}_.:/=+\\\\-]*)$\").",
    ),
  ),
  'Value?': type(StringSchema).and(
    type('unknown').describe(
      "A value is the optional value of the tag. The string value can be from 1 to 256 Unicode characters in length and can't be prefixed with <code>aws:</code> or <code>rds:</code>. The string can only contain the set of Unicode letters, digits, white-space, '_', '.', '/', '=', '+', '-' (Java regex: \"^([\\\\p{L}\\\\p{Z}\\\\p{N}_.:/=+\\\\-]*)$\").",
    ),
  ),
}).describe('Metadata assigned to an Amazon Neptune resource consisting of a key-value pair.')

export type Tag = typeof TagSchema.infer

export const DBInstanceNotFoundFaultSchema = type('unknown')

export type DBInstanceNotFoundFault = typeof DBInstanceNotFoundFaultSchema.infer

export const DBSnapshotNotFoundFaultSchema = type('unknown')

export type DBSnapshotNotFoundFault = typeof DBSnapshotNotFoundFaultSchema.infer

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
      'The effective date when the pending maintenance action is applied to the resource. This date takes into account opt-in requests received from the <a>ApplyPendingMaintenanceAction</a> API, the <code>AutoAppliedAfterDate</code>, and the <code>ForcedApplyDate</code>. This value is blank if an opt-in request has not been received and nothing has been specified as <code>AutoAppliedAfterDate</code> or <code>ForcedApplyDate</code>.',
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
    type('unknown').describe('The ARN of the resource that has pending maintenance actions.'),
  ),
  'PendingMaintenanceActionDetails?': type(PendingMaintenanceActionDetailsSchema).and(
    type('unknown').describe(
      'A list that provides details about the pending maintenance actions for the resource.',
    ),
  ),
}).describe('Describes the pending maintenance actions for a resource.')

export type ResourcePendingMaintenanceActions = typeof ResourcePendingMaintenanceActionsSchema.infer

export const ApplyPendingMaintenanceActionResultSchema = type({
  'ResourcePendingMaintenanceActions?': ResourcePendingMaintenanceActionsSchema,
})

export type ApplyPendingMaintenanceActionResult =
  typeof ApplyPendingMaintenanceActionResultSchema.infer

export const ResourceNotFoundFaultSchema = type('unknown')

export type ResourceNotFoundFault = typeof ResourceNotFoundFaultSchema.infer

export const DBClusterParameterGroupSchema = type({
  'DBClusterParameterGroupName?': type(StringSchema).and(
    type('unknown').describe('Provides the name of the DB cluster parameter group.'),
  ),
  'DBParameterGroupFamily?': type(StringSchema).and(
    type('unknown').describe(
      'Provides the name of the DB parameter group family that this DB cluster parameter group is compatible with.',
    ),
  ),
  'Description?': type(StringSchema).and(
    type('unknown').describe(
      'Provides the customer-specified description for this DB cluster parameter group.',
    ),
  ),
  'DBClusterParameterGroupArn?': type(StringSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) for the DB cluster parameter group.'),
  ),
}).describe(
  '<p>Contains the details of an Amazon Neptune DB cluster parameter group.</p> <p>This data type is used as a response element in the <a>DescribeDBClusterParameterGroups</a> action.</p>',
)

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
      'Provides the list of EC2 Availability Zones that instances in the DB cluster snapshot can be restored in.',
    ),
  ),
  'DBClusterSnapshotIdentifier?': type(StringSchema).and(
    type('unknown').describe(
      "<p>Specifies the identifier for a DB cluster snapshot. Must match the identifier of an existing snapshot.</p> <p>After you restore a DB cluster using a <code>DBClusterSnapshotIdentifier</code>, you must specify the same <code>DBClusterSnapshotIdentifier</code> for any future updates to the DB cluster. When you specify this property for an update, the DB cluster is not restored from the snapshot again, and the data in the database is not changed.</p> <p>However, if you don't specify the <code>DBClusterSnapshotIdentifier</code>, an empty DB cluster is created, and the original DB cluster is deleted. If you specify a property that is different from the previous snapshot restore property, the DB cluster is restored from the snapshot specified by the <code>DBClusterSnapshotIdentifier</code>, and the original DB cluster is deleted.</p>",
    ),
  ),
  'DBClusterIdentifier?': type(StringSchema).and(
    type('unknown').describe(
      'Specifies the DB cluster identifier of the DB cluster that this DB cluster snapshot was created from.',
    ),
  ),
  'SnapshotCreateTime?': type(TStampSchema).and(
    type('unknown').describe(
      'Provides the time when the snapshot was taken, in Universal Coordinated Time (UTC).',
    ),
  ),
  'Engine?': type(StringSchema).and(
    type('unknown').describe('Specifies the name of the database engine.'),
  ),
  'AllocatedStorage?': type(IntegerSchema).and(
    type('unknown').describe('Specifies the allocated storage size in gibibytes (GiB).'),
  ),
  'Status?': type(StringSchema).and(
    type('unknown').describe('Specifies the status of this DB cluster snapshot.'),
  ),
  'Port?': type(IntegerSchema).and(
    type('unknown').describe(
      'Specifies the port that the DB cluster was listening on at the time of the snapshot.',
    ),
  ),
  'VpcId?': type(StringSchema).and(
    type('unknown').describe('Provides the VPC ID associated with the DB cluster snapshot.'),
  ),
  'ClusterCreateTime?': type(TStampSchema).and(
    type('unknown').describe(
      'Specifies the time when the DB cluster was created, in Universal Coordinated Time (UTC).',
    ),
  ),
  'MasterUsername?': type(StringSchema).and(type('unknown').describe('Not supported by Neptune.')),
  'EngineVersion?': type(StringSchema).and(
    type('unknown').describe(
      'Provides the version of the database engine for this DB cluster snapshot.',
    ),
  ),
  'LicenseModel?': type(StringSchema).and(
    type('unknown').describe(
      'Provides the license model information for this DB cluster snapshot.',
    ),
  ),
  'SnapshotType?': type(StringSchema).and(
    type('unknown').describe('Provides the type of the DB cluster snapshot.'),
  ),
  'PercentProgress?': type(IntegerSchema).and(
    type('unknown').describe(
      'Specifies the percentage of the estimated data that has been transferred.',
    ),
  ),
  'StorageEncrypted?': type(BooleanSchema).and(
    type('unknown').describe('Specifies whether the DB cluster snapshot is encrypted.'),
  ),
  'KmsKeyId?': type(StringSchema).and(
    type('unknown').describe(
      'If <code>StorageEncrypted</code> is true, the Amazon KMS key identifier for the encrypted DB cluster snapshot.',
    ),
  ),
  'DBClusterSnapshotArn?': type(StringSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) for the DB cluster snapshot.'),
  ),
  'SourceDBClusterSnapshotArn?': type(StringSchema).and(
    type('unknown').describe(
      'If the DB cluster snapshot was copied from a source DB cluster snapshot, the Amazon Resource Name (ARN) for the source DB cluster snapshot, otherwise, a null value.',
    ),
  ),
  'IAMDatabaseAuthenticationEnabled?': type(BooleanSchema).and(
    type('unknown').describe(
      'True if mapping of Amazon Identity and Access Management (IAM) accounts to database accounts is enabled, and otherwise false.',
    ),
  ),
}).describe(
  '<p>Contains the details for an Amazon Neptune DB cluster snapshot</p> <p>This data type is used as a response element in the <a>DescribeDBClusterSnapshots</a> action.</p>',
)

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

export const DBParameterGroupSchema = type({
  'DBParameterGroupName?': type(StringSchema).and(
    type('unknown').describe('Provides the name of the DB parameter group.'),
  ),
  'DBParameterGroupFamily?': type(StringSchema).and(
    type('unknown').describe(
      'Provides the name of the DB parameter group family that this DB parameter group is compatible with.',
    ),
  ),
  'Description?': type(StringSchema).and(
    type('unknown').describe(
      'Provides the customer-specified description for this DB parameter group.',
    ),
  ),
  'DBParameterGroupArn?': type(StringSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) for the DB parameter group.'),
  ),
}).describe(
  '<p>Contains the details of an Amazon Neptune DB parameter group.</p> <p>This data type is used as a response element in the <a>DescribeDBParameterGroups</a> action.</p>',
)

export type DBParameterGroup = typeof DBParameterGroupSchema.infer

export const CopyDBParameterGroupResultSchema = type({
  'DBParameterGroup?': DBParameterGroupSchema,
})

export type CopyDBParameterGroupResult = typeof CopyDBParameterGroupResultSchema.infer

export const IntegerOptionalSchema = type('number.integer')

export type IntegerOptional = typeof IntegerOptionalSchema.infer

export const DBClusterOptionGroupStatusSchema = type({
  'DBClusterOptionGroupName?': type(StringSchema).and(
    type('unknown').describe('Not supported by Neptune.'),
  ),
  'Status?': type(StringSchema).and(type('unknown').describe('Not supported by Neptune.')),
}).describe('Not supported by Neptune.')

export type DBClusterOptionGroupStatus = typeof DBClusterOptionGroupStatusSchema.infer

export const DBClusterOptionGroupMembershipsSchema = type(
  type(DBClusterOptionGroupStatusSchema).and('unknown'),
).array()

export type DBClusterOptionGroupMemberships = typeof DBClusterOptionGroupMembershipsSchema.infer

export const ReadReplicaIdentifierListSchema = type(type(StringSchema).and('unknown')).array()

export type ReadReplicaIdentifierList = typeof ReadReplicaIdentifierListSchema.infer

export const DBClusterMemberSchema = type({
  'DBInstanceIdentifier?': type(StringSchema).and(
    type('unknown').describe(
      'Specifies the instance identifier for this member of the DB cluster.',
    ),
  ),
  'IsClusterWriter?': type(BooleanSchema).and(
    type('unknown').describe(
      'Value that is <code>true</code> if the cluster member is the primary instance for the DB cluster and <code>false</code> otherwise.',
    ),
  ),
  'DBClusterParameterGroupStatus?': type(StringSchema).and(
    type('unknown').describe(
      'Specifies the status of the DB cluster parameter group for this member of the DB cluster.',
    ),
  ),
  'PromotionTier?': type(IntegerOptionalSchema).and(
    type('unknown').describe(
      'A value that specifies the order in which a Read Replica is promoted to the primary instance after a failure of the existing primary instance.',
    ),
  ),
}).describe('Contains information about an instance that is part of a DB cluster.')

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
  'This data type is used as a response element for queries on VPC security group membership.',
)

export type VpcSecurityGroupMembership = typeof VpcSecurityGroupMembershipSchema.infer

export const VpcSecurityGroupMembershipListSchema = type(
  type(VpcSecurityGroupMembershipSchema).and('unknown'),
).array()

export type VpcSecurityGroupMembershipList = typeof VpcSecurityGroupMembershipListSchema.infer

export const DBClusterRoleSchema = type({
  'RoleArn?': type(StringSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the IAM role that is associated with the DB cluster.',
    ),
  ),
  'Status?': type(StringSchema).and(
    type('unknown').describe(
      '<p>Describes the state of association between the IAM role and the DB cluster. The Status property returns one of the following values:</p> <ul> <li> <p> <code>ACTIVE</code> - the IAM role ARN is associated with the DB cluster and can be used to access other Amazon services on your behalf.</p> </li> <li> <p> <code>PENDING</code> - the IAM role ARN is being associated with the DB cluster.</p> </li> <li> <p> <code>INVALID</code> - the IAM role ARN is associated with the DB cluster, but the DB cluster is unable to assume the IAM role in order to access other Amazon services on your behalf.</p> </li> </ul>',
    ),
  ),
  'FeatureName?': type(StringSchema).and(
    type('unknown').describe(
      'The name of the feature associated with the Amazon Identity and Access Management (IAM) role. For the list of supported feature names, see <a href="https://docs.aws.amazon.com/neptune/latest/userguide/api-other-apis.html#DescribeDBEngineVersions">DescribeDBEngineVersions</a>. ',
    ),
  ),
}).describe(
  'Describes an Amazon Identity and Access Management (IAM) role that is associated with a DB cluster.',
)

export type DBClusterRole = typeof DBClusterRoleSchema.infer

export const DBClusterRolesSchema = type(type(DBClusterRoleSchema).and('unknown')).array()

export type DBClusterRoles = typeof DBClusterRolesSchema.infer

export const BooleanOptionalSchema = type('boolean')

export type BooleanOptional = typeof BooleanOptionalSchema.infer

export const LogTypeListSchema = type(StringSchema).array()

export type LogTypeList = typeof LogTypeListSchema.infer

export const PendingCloudwatchLogsExportsSchema = type({
  'LogTypesToEnable?': type(LogTypeListSchema).and(
    type('unknown').describe(
      "Log types that are in the process of being deactivated. After they are deactivated, these log types aren't exported to CloudWatch Logs.",
    ),
  ),
  'LogTypesToDisable?': type(LogTypeListSchema).and(
    type('unknown').describe(
      'Log types that are in the process of being enabled. After they are enabled, these log types are exported to CloudWatch Logs.',
    ),
  ),
}).describe(
  'A list of the log types whose configuration is still pending. In other words, these log types are in the process of being activated or deactivated.',
)

export type PendingCloudwatchLogsExports = typeof PendingCloudwatchLogsExportsSchema.infer

export const ClusterPendingModifiedValuesSchema = type({
  'PendingCloudwatchLogsExports?': type(PendingCloudwatchLogsExportsSchema).and(
    type('unknown').describe(
      'This <code>PendingCloudwatchLogsExports</code> structure specifies pending changes to which CloudWatch logs are enabled and which are disabled.',
    ),
  ),
  'DBClusterIdentifier?': type(StringSchema).and(
    type('unknown').describe('The DBClusterIdentifier value for the DB cluster.'),
  ),
  'IAMDatabaseAuthenticationEnabled?': type(BooleanOptionalSchema).and(
    type('unknown').describe(
      'A value that indicates whether mapping of Amazon Web Services Identity and Access Management (IAM) accounts to database accounts is enabled.',
    ),
  ),
  'EngineVersion?': type(StringSchema).and(
    type('unknown').describe('The database engine version.'),
  ),
  'BackupRetentionPeriod?': type(IntegerOptionalSchema).and(
    type('unknown').describe('The number of days for which automatic DB snapshots are retained.'),
  ),
  'AllocatedStorage?': type(IntegerOptionalSchema).and(
    type('unknown').describe(
      "The allocated storage size in gibibytes (GiB) for database engines. For Neptune, <code>AllocatedStorage</code> always returns 1, because Neptune DB cluster storage size isn't fixed, but instead automatically adjusts as needed.",
    ),
  ),
  'Iops?': type(IntegerOptionalSchema).and(
    type('unknown').describe(
      'The Provisioned IOPS (I/O operations per second) value. This setting is only for non-Aurora Multi-AZ DB clusters.',
    ),
  ),
}).describe(
  'This data type is used as a response element in the <code>ModifyDBCluster</code> operation and contains changes that will be applied during the next maintenance window.',
)

export type ClusterPendingModifiedValues = typeof ClusterPendingModifiedValuesSchema.infer

export const DoubleOptionalSchema = type('number')

export type DoubleOptional = typeof DoubleOptionalSchema.infer

export const ServerlessV2ScalingConfigurationInfoSchema = type({
  'MinCapacity?': type(DoubleOptionalSchema).and(
    type('unknown').describe(
      'The minimum number of Neptune capacity units (NCUs) for a DB instance in a Neptune Serverless cluster. You can specify NCU values in half-step increments, such as 8, 8.5, 9, and so on.',
    ),
  ),
  'MaxCapacity?': type(DoubleOptionalSchema).and(
    type('unknown').describe(
      'The maximum number of Neptune capacity units (NCUs) for a DB instance in a Neptune Serverless cluster. You can specify NCU values in half-step increments, such as 40, 40.5, 41, and so on.',
    ),
  ),
}).describe(
  '<p>Shows the scaling configuration for a Neptune Serverless DB cluster.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/neptune/latest/userguide/neptune-serverless-using.html">Using Amazon Neptune Serverless</a> in the <i>Amazon Neptune User Guide</i>.</p>',
)

export type ServerlessV2ScalingConfigurationInfo =
  typeof ServerlessV2ScalingConfigurationInfoSchema.infer

export const GlobalClusterIdentifierSchema = type('string')
  .and(/[A-Za-z][0-9A-Za-z-:._]*/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))

export type GlobalClusterIdentifier = typeof GlobalClusterIdentifierSchema.infer

export const DBClusterSchema = type({
  'AllocatedStorage?': type(IntegerOptionalSchema).and(
    type('unknown').describe(
      ' <code>AllocatedStorage</code> always returns 1, because Neptune DB cluster storage size is not fixed, but instead automatically adjusts as needed.',
    ),
  ),
  'AvailabilityZones?': type(AvailabilityZonesSchema).and(
    type('unknown').describe(
      'Provides the list of EC2 Availability Zones that instances in the DB cluster can be created in.',
    ),
  ),
  'BackupRetentionPeriod?': type(IntegerOptionalSchema).and(
    type('unknown').describe(
      'Specifies the number of days for which automatic DB snapshots are retained.',
    ),
  ),
  'CharacterSetName?': type(StringSchema).and(
    type('unknown').describe('Not supported by Neptune.'),
  ),
  'DatabaseName?': type(StringSchema).and(
    type('unknown').describe(
      'Contains the name of the initial database of this DB cluster that was provided at create time, if one was specified when the DB cluster was created. This same name is returned for the life of the DB cluster.',
    ),
  ),
  'DBClusterIdentifier?': type(StringSchema).and(
    type('unknown').describe(
      'Contains a user-supplied DB cluster identifier. This identifier is the unique key that identifies a DB cluster.',
    ),
  ),
  'DBClusterParameterGroup?': type(StringSchema).and(
    type('unknown').describe(
      'Specifies the name of the DB cluster parameter group for the DB cluster.',
    ),
  ),
  'DBSubnetGroup?': type(StringSchema).and(
    type('unknown').describe(
      'Specifies information on the subnet group associated with the DB cluster, including the name, description, and subnets in the subnet group.',
    ),
  ),
  'Status?': type(StringSchema).and(
    type('unknown').describe('Specifies the current state of this DB cluster.'),
  ),
  'PercentProgress?': type(StringSchema).and(
    type('unknown').describe('Specifies the progress of the operation as a percentage.'),
  ),
  'EarliestRestorableTime?': type(TStampSchema).and(
    type('unknown').describe(
      'Specifies the earliest time to which a database can be restored with point-in-time restore.',
    ),
  ),
  'Endpoint?': type(StringSchema).and(
    type('unknown').describe(
      'Specifies the connection endpoint for the primary instance of the DB cluster.',
    ),
  ),
  'ReaderEndpoint?': type(StringSchema).and(
    type('unknown').describe(
      '<p>The reader endpoint for the DB cluster. The reader endpoint for a DB cluster load-balances connections across the Read Replicas that are available in a DB cluster. As clients request new connections to the reader endpoint, Neptune distributes the connection requests among the Read Replicas in the DB cluster. This functionality can help balance your read workload across multiple Read Replicas in your DB cluster.</p> <p>If a failover occurs, and the Read Replica that you are connected to is promoted to be the primary instance, your connection is dropped. To continue sending your read workload to other Read Replicas in the cluster, you can then reconnect to the reader endpoint.</p>',
    ),
  ),
  'MultiAZ?': type(BooleanSchema).and(
    type('unknown').describe(
      'Specifies whether the DB cluster has instances in multiple Availability Zones.',
    ),
  ),
  'Engine?': type(StringSchema).and(
    type('unknown').describe(
      'Provides the name of the database engine to be used for this DB cluster.',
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
  'MasterUsername?': type(StringSchema).and(type('unknown').describe('Not supported by Neptune.')),
  'DBClusterOptionGroupMemberships?': type(DBClusterOptionGroupMembershipsSchema).and(
    type('unknown').describe('Not supported by Neptune.'),
  ),
  'PreferredBackupWindow?': type(StringSchema).and(
    type('unknown').describe(
      'Specifies the daily time range during which automated backups are created if automated backups are enabled, as determined by the <code>BackupRetentionPeriod</code>.',
    ),
  ),
  'PreferredMaintenanceWindow?': type(StringSchema).and(
    type('unknown').describe(
      'Specifies the weekly time range during which system maintenance can occur, in Universal Coordinated Time (UTC).',
    ),
  ),
  'ReplicationSourceIdentifier?': type(StringSchema).and(
    type('unknown').describe('Not supported by Neptune.'),
  ),
  'ReadReplicaIdentifiers?': type(ReadReplicaIdentifierListSchema).and(
    type('unknown').describe(
      'Contains one or more identifiers of the Read Replicas associated with this DB cluster.',
    ),
  ),
  'DBClusterMembers?': type(DBClusterMemberListSchema).and(
    type('unknown').describe('Provides the list of instances that make up the DB cluster.'),
  ),
  'VpcSecurityGroups?': type(VpcSecurityGroupMembershipListSchema).and(
    type('unknown').describe(
      'Provides a list of VPC security groups that the DB cluster belongs to.',
    ),
  ),
  'HostedZoneId?': type(StringSchema).and(
    type('unknown').describe(
      'Specifies the ID that Amazon Route 53 assigns when you create a hosted zone.',
    ),
  ),
  'StorageEncrypted?': type(BooleanSchema).and(
    type('unknown').describe('Specifies whether the DB cluster is encrypted.'),
  ),
  'KmsKeyId?': type(StringSchema).and(
    type('unknown').describe(
      'If <code>StorageEncrypted</code> is true, the Amazon KMS key identifier for the encrypted DB cluster.',
    ),
  ),
  'DbClusterResourceId?': type(StringSchema).and(
    type('unknown').describe(
      'The Amazon Region-unique, immutable identifier for the DB cluster. This identifier is found in Amazon CloudTrail log entries whenever the Amazon KMS key for the DB cluster is accessed.',
    ),
  ),
  'DBClusterArn?': type(StringSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) for the DB cluster.'),
  ),
  'AssociatedRoles?': type(DBClusterRolesSchema).and(
    type('unknown').describe(
      'Provides a list of the Amazon Identity and Access Management (IAM) roles that are associated with the DB cluster. IAM roles that are associated with a DB cluster grant permission for the DB cluster to access other Amazon services on your behalf.',
    ),
  ),
  'IAMDatabaseAuthenticationEnabled?': type(BooleanSchema).and(
    type('unknown').describe(
      'True if mapping of Amazon Identity and Access Management (IAM) accounts to database accounts is enabled, and otherwise false.',
    ),
  ),
  'CloneGroupId?': type(StringSchema).and(
    type('unknown').describe('Identifies the clone group to which the DB cluster is associated.'),
  ),
  'ClusterCreateTime?': type(TStampSchema).and(
    type('unknown').describe(
      'Specifies the time when the DB cluster was created, in Universal Coordinated Time (UTC).',
    ),
  ),
  'CopyTagsToSnapshot?': type(BooleanOptionalSchema).and(
    type('unknown').describe(
      ' <i>If set to <code>true</code>, tags are copied to any snapshot of the DB cluster that is created.</i> ',
    ),
  ),
  'EnabledCloudwatchLogsExports?': type(LogTypeListSchema).and(
    type('unknown').describe(
      'A list of log types that this DB cluster is configured to export to CloudWatch Logs.',
    ),
  ),
  'PendingModifiedValues?': type(ClusterPendingModifiedValuesSchema).and(
    type('unknown').describe(
      'This data type is used as a response element in the <code>ModifyDBCluster</code> operation and contains changes that will be applied during the next maintenance window.',
    ),
  ),
  'DeletionProtection?': type(BooleanOptionalSchema).and(
    type('unknown').describe(
      "Indicates whether or not the DB cluster has deletion protection enabled. The database can't be deleted when deletion protection is enabled.",
    ),
  ),
  'CrossAccountClone?': type(BooleanOptionalSchema).and(
    type('unknown').describe(
      'If set to <code>true</code>, the DB cluster can be cloned across accounts.',
    ),
  ),
  'AutomaticRestartTime?': type(TStampSchema).and(
    type('unknown').describe('Time at which the DB cluster will be automatically restarted.'),
  ),
  'ServerlessV2ScalingConfiguration?': ServerlessV2ScalingConfigurationInfoSchema,
  'GlobalClusterIdentifier?': type(GlobalClusterIdentifierSchema).and(
    type('unknown').describe(
      'Contains a user-supplied global database cluster identifier. This identifier is the unique key that identifies a global database.',
    ),
  ),
}).describe(
  '<p>Contains the details of an Amazon Neptune DB cluster.</p> <p>This data type is used as a response element in the <a>DescribeDBClusters</a> action.</p>',
)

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

export const InvalidDBInstanceStateFaultSchema = type('unknown')

export type InvalidDBInstanceStateFault = typeof InvalidDBInstanceStateFaultSchema.infer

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

export const StringListSchema = type(StringSchema).array()

export type StringList = typeof StringListSchema.infer

export const CreateDBClusterEndpointOutputSchema = type({
  'DBClusterEndpointIdentifier?': type(StringSchema).and(
    type('unknown').describe(
      'The identifier associated with the endpoint. This parameter is stored as a lowercase string.',
    ),
  ),
  'DBClusterIdentifier?': type(StringSchema).and(
    type('unknown').describe(
      'The DB cluster identifier of the DB cluster associated with the endpoint. This parameter is stored as a lowercase string.',
    ),
  ),
  'DBClusterEndpointResourceIdentifier?': type(StringSchema).and(
    type('unknown').describe(
      'A unique system-generated identifier for an endpoint. It remains the same for the whole life of the endpoint.',
    ),
  ),
  'Endpoint?': type(StringSchema).and(type('unknown').describe('The DNS address of the endpoint.')),
  'Status?': type(StringSchema).and(
    type('unknown').describe(
      'The current status of the endpoint. One of: <code>creating</code>, <code>available</code>, <code>deleting</code>, <code>inactive</code>, <code>modifying</code>. The <code>inactive</code> state applies to an endpoint that cannot be used for a certain kind of cluster, such as a <code>writer</code> endpoint for a read-only secondary cluster in a global database.',
    ),
  ),
  'EndpointType?': type(StringSchema).and(
    type('unknown').describe(
      'The type of the endpoint. One of: <code>READER</code>, <code>WRITER</code>, <code>CUSTOM</code>.',
    ),
  ),
  'CustomEndpointType?': type(StringSchema).and(
    type('unknown').describe(
      'The type associated with a custom endpoint. One of: <code>READER</code>, <code>WRITER</code>, <code>ANY</code>.',
    ),
  ),
  'StaticMembers?': type(StringListSchema).and(
    type('unknown').describe(
      'List of DB instance identifiers that are part of the custom endpoint group.',
    ),
  ),
  'ExcludedMembers?': type(StringListSchema).and(
    type('unknown').describe(
      "List of DB instance identifiers that aren't part of the custom endpoint group. All other eligible instances are reachable through the custom endpoint. Only relevant if the list of static members is empty.",
    ),
  ),
  'DBClusterEndpointArn?': type(StringSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) for the endpoint.'),
  ),
}).describe(
  '<p>This data type represents the information you need to connect to an Amazon Neptune DB cluster. This data type is used as a response element in the following actions:</p> <ul> <li> <p> <code>CreateDBClusterEndpoint</code> </p> </li> <li> <p> <code>DescribeDBClusterEndpoints</code> </p> </li> <li> <p> <code>ModifyDBClusterEndpoint</code> </p> </li> <li> <p> <code>DeleteDBClusterEndpoint</code> </p> </li> </ul> <p>For the data structure that represents Amazon Neptune DB instance endpoints, see <code>Endpoint</code>.</p>',
)

export type CreateDBClusterEndpointOutput = typeof CreateDBClusterEndpointOutputSchema.infer

export const DBClusterEndpointQuotaExceededFaultSchema = type('unknown')

export type DBClusterEndpointQuotaExceededFault =
  typeof DBClusterEndpointQuotaExceededFaultSchema.infer

export const DBClusterEndpointAlreadyExistsFaultSchema = type('unknown')

export type DBClusterEndpointAlreadyExistsFault =
  typeof DBClusterEndpointAlreadyExistsFaultSchema.infer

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
    type('unknown').describe('Specifies the DNS address of the DB instance.'),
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
  '<p>Specifies a connection endpoint.</p> <p>For the data structure that represents Amazon Neptune DB cluster endpoints, see <code>DBClusterEndpoint</code>.</p>',
)

export type Endpoint = typeof EndpointSchema.infer

export const DBSecurityGroupMembershipSchema = type({
  'DBSecurityGroupName?': type(StringSchema).and(
    type('unknown').describe('The name of the DB security group.'),
  ),
  'Status?': type(StringSchema).and(
    type('unknown').describe('The status of the DB security group.'),
  ),
}).describe('Specifies membership in a designated DB security group.')

export type DBSecurityGroupMembership = typeof DBSecurityGroupMembershipSchema.infer

export const DBSecurityGroupMembershipListSchema = type(
  type(DBSecurityGroupMembershipSchema).and('unknown'),
).array()

export type DBSecurityGroupMembershipList = typeof DBSecurityGroupMembershipListSchema.infer

export const DBParameterGroupStatusSchema = type({
  'DBParameterGroupName?': type(StringSchema).and(
    type('unknown').describe('The name of the DP parameter group.'),
  ),
  'ParameterApplyStatus?': type(StringSchema).and(
    type('unknown').describe('The status of parameter updates.'),
  ),
}).describe(
  '<p>The status of the DB parameter group.</p> <p>This data type is used as a response element in the following actions:</p> <ul> <li> <p> <a>CreateDBInstance</a> </p> </li> <li> <p> <a>DeleteDBInstance</a> </p> </li> <li> <p> <a>ModifyDBInstance</a> </p> </li> <li> <p> <a>RebootDBInstance</a> </p> </li> </ul>',
)

export type DBParameterGroupStatus = typeof DBParameterGroupStatusSchema.infer

export const DBParameterGroupStatusListSchema = type(
  type(DBParameterGroupStatusSchema).and('unknown'),
).array()

export type DBParameterGroupStatusList = typeof DBParameterGroupStatusListSchema.infer

export const AvailabilityZoneSchema = type({
  'Name?': type(StringSchema).and(type('unknown').describe('The name of the availability zone.')),
}).describe('Specifies an Availability Zone.')

export type AvailabilityZone = typeof AvailabilityZoneSchema.infer

export const SubnetSchema = type({
  'SubnetIdentifier?': type(StringSchema).and(
    type('unknown').describe('Specifies the identifier of the subnet.'),
  ),
  'SubnetAvailabilityZone?': type(AvailabilityZoneSchema).and(
    type('unknown').describe('Specifies the EC2 Availability Zone that the subnet is in.'),
  ),
  'SubnetStatus?': type(StringSchema).and(
    type('unknown').describe('Specifies the status of the subnet.'),
  ),
}).describe(
  '<p>Specifies a subnet.</p> <p> This data type is used as a response element in the <a>DescribeDBSubnetGroups</a> action.</p>',
)

export type Subnet = typeof SubnetSchema.infer

export const SubnetListSchema = type(type(SubnetSchema).and('unknown')).array()

export type SubnetList = typeof SubnetListSchema.infer

export const DBSubnetGroupSchema = type({
  'DBSubnetGroupName?': type(StringSchema).and(
    type('unknown').describe('The name of the DB subnet group.'),
  ),
  'DBSubnetGroupDescription?': type(StringSchema).and(
    type('unknown').describe('Provides the description of the DB subnet group.'),
  ),
  'VpcId?': type(StringSchema).and(
    type('unknown').describe('Provides the VpcId of the DB subnet group.'),
  ),
  'SubnetGroupStatus?': type(StringSchema).and(
    type('unknown').describe('Provides the status of the DB subnet group.'),
  ),
  'Subnets?': type(SubnetListSchema).and(
    type('unknown').describe(' Contains a list of <a>Subnet</a> elements.'),
  ),
  'DBSubnetGroupArn?': type(StringSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) for the DB subnet group.'),
  ),
}).describe(
  '<p>Contains the details of an Amazon Neptune DB subnet group.</p> <p>This data type is used as a response element in the <a>DescribeDBSubnetGroups</a> action.</p>',
)

export type DBSubnetGroup = typeof DBSubnetGroupSchema.infer

export const PendingModifiedValuesSchema = type({
  'DBInstanceClass?': type(StringSchema).and(
    type('unknown').describe(
      ' Contains the new <code>DBInstanceClass</code> for the DB instance that will be applied or is currently being applied.',
    ),
  ),
  'AllocatedStorage?': type(IntegerOptionalSchema).and(
    type('unknown').describe(
      ' Contains the new <code>AllocatedStorage</code> size for the DB instance that will be applied or is currently being applied.',
    ),
  ),
  'MasterUserPassword?': type(StringSchema).and(
    type('unknown').describe('Not supported by Neptune.'),
  ),
  'Port?': type(IntegerOptionalSchema).and(
    type('unknown').describe('Specifies the pending port for the DB instance.'),
  ),
  'BackupRetentionPeriod?': type(IntegerOptionalSchema).and(
    type('unknown').describe(
      'Specifies the pending number of days for which automated backups are retained.',
    ),
  ),
  'MultiAZ?': type(BooleanOptionalSchema).and(
    type('unknown').describe(
      'Indicates that the Single-AZ DB instance is to change to a Multi-AZ deployment.',
    ),
  ),
  'EngineVersion?': type(StringSchema).and(
    type('unknown').describe('Indicates the database engine version.'),
  ),
  'LicenseModel?': type(StringSchema).and(type('unknown').describe('Not supported by Neptune.')),
  'Iops?': type(IntegerOptionalSchema).and(
    type('unknown').describe(
      'Specifies the new Provisioned IOPS value for the DB instance that will be applied or is currently being applied.',
    ),
  ),
  'DBInstanceIdentifier?': type(StringSchema).and(
    type('unknown').describe(
      ' Contains the new <code>DBInstanceIdentifier</code> for the DB instance that will be applied or is currently being applied.',
    ),
  ),
  'StorageType?': type(StringSchema).and(
    type('unknown').describe('Specifies the storage type to be associated with the DB instance.'),
  ),
  'CACertificateIdentifier?': type(StringSchema).and(
    type('unknown').describe('Specifies the identifier of the CA certificate for the DB instance.'),
  ),
  'DBSubnetGroupName?': type(StringSchema).and(
    type('unknown').describe('The new DB subnet group for the DB instance.'),
  ),
  'PendingCloudwatchLogsExports?': type(PendingCloudwatchLogsExportsSchema).and(
    type('unknown').describe(
      'This <code>PendingCloudwatchLogsExports</code> structure specifies pending changes to which CloudWatch logs are enabled and which are disabled.',
    ),
  ),
}).describe(' This data type is used as a response element in the <a>ModifyDBInstance</a> action.')

export type PendingModifiedValues = typeof PendingModifiedValuesSchema.infer

export const ReadReplicaDBInstanceIdentifierListSchema = type(
  type(StringSchema).and('unknown'),
).array()

export type ReadReplicaDBInstanceIdentifierList =
  typeof ReadReplicaDBInstanceIdentifierListSchema.infer

export const ReadReplicaDBClusterIdentifierListSchema = type(
  type(StringSchema).and('unknown'),
).array()

export type ReadReplicaDBClusterIdentifierList =
  typeof ReadReplicaDBClusterIdentifierListSchema.infer

export const OptionGroupMembershipSchema = type({
  'OptionGroupName?': type(StringSchema).and(type('unknown').describe('Not supported by Neptune.')),
  'Status?': type(StringSchema).and(type('unknown').describe('Not supported by Neptune.')),
}).describe('Not supported by Neptune.')

export type OptionGroupMembership = typeof OptionGroupMembershipSchema.infer

export const OptionGroupMembershipListSchema = type(
  type(OptionGroupMembershipSchema).and('unknown'),
).array()

export type OptionGroupMembershipList = typeof OptionGroupMembershipListSchema.infer

export const DBInstanceStatusInfoSchema = type({
  'StatusType?': type(StringSchema).and(
    type('unknown').describe('This value is currently "read replication."'),
  ),
  'Normal?': type(BooleanSchema).and(
    type('unknown').describe(
      'Boolean value that is true if the instance is operating normally, or false if the instance is in an error state.',
    ),
  ),
  'Status?': type(StringSchema).and(
    type('unknown').describe(
      'Status of the DB instance. For a StatusType of read replica, the values can be replicating, error, stopped, or terminated.',
    ),
  ),
  'Message?': type(StringSchema).and(
    type('unknown').describe(
      'Details of the error if there is an error for the instance. If the instance is not in an error state, this value is blank.',
    ),
  ),
}).describe('Provides a list of status information for a DB instance.')

export type DBInstanceStatusInfo = typeof DBInstanceStatusInfoSchema.infer

export const DBInstanceStatusInfoListSchema = type(
  type(DBInstanceStatusInfoSchema).and('unknown'),
).array()

export type DBInstanceStatusInfoList = typeof DBInstanceStatusInfoListSchema.infer

export const DomainMembershipSchema = type({
  'Domain?': type(StringSchema).and(
    type('unknown').describe('The identifier of the Active Directory Domain.'),
  ),
  'Status?': type(StringSchema).and(
    type('unknown').describe(
      "The status of the DB instance's Active Directory Domain membership, such as joined, pending-join, failed etc).",
    ),
  ),
  'FQDN?': type(StringSchema).and(
    type('unknown').describe('The fully qualified domain name of the Active Directory Domain.'),
  ),
  'IAMRoleName?': type(StringSchema).and(
    type('unknown').describe(
      'The name of the IAM role to be used when making API calls to the Directory Service.',
    ),
  ),
}).describe('An Active Directory Domain membership record associated with a DB instance.')

export type DomainMembership = typeof DomainMembershipSchema.infer

export const DomainMembershipListSchema = type(type(DomainMembershipSchema).and('unknown')).array()

export type DomainMembershipList = typeof DomainMembershipListSchema.infer

export const DBInstanceSchema = type({
  'DBInstanceIdentifier?': type(StringSchema).and(
    type('unknown').describe(
      'Contains a user-supplied database identifier. This identifier is the unique key that identifies a DB instance.',
    ),
  ),
  'DBInstanceClass?': type(StringSchema).and(
    type('unknown').describe(
      'Contains the name of the compute and memory capacity class of the DB instance.',
    ),
  ),
  'Engine?': type(StringSchema).and(
    type('unknown').describe(
      'Provides the name of the database engine to be used for this DB instance.',
    ),
  ),
  'DBInstanceStatus?': type(StringSchema).and(
    type('unknown').describe('Specifies the current state of this database.'),
  ),
  'MasterUsername?': type(StringSchema).and(type('unknown').describe('Not supported by Neptune.')),
  'DBName?': type(StringSchema).and(type('unknown').describe('The database name.')),
  'Endpoint?': type(EndpointSchema).and(
    type('unknown').describe('Specifies the connection endpoint.'),
  ),
  'AllocatedStorage?': type(IntegerSchema).and(
    type('unknown').describe('Not supported by Neptune.'),
  ),
  'InstanceCreateTime?': type(TStampSchema).and(
    type('unknown').describe('Provides the date and time the DB instance was created.'),
  ),
  'PreferredBackupWindow?': type(StringSchema).and(
    type('unknown').describe(
      ' Specifies the daily time range during which automated backups are created if automated backups are enabled, as determined by the <code>BackupRetentionPeriod</code>.',
    ),
  ),
  'BackupRetentionPeriod?': type(IntegerSchema).and(
    type('unknown').describe(
      'Specifies the number of days for which automatic DB snapshots are retained.',
    ),
  ),
  'DBSecurityGroups?': type(DBSecurityGroupMembershipListSchema).and(
    type('unknown').describe(
      ' Provides List of DB security group elements containing only <code>DBSecurityGroup.Name</code> and <code>DBSecurityGroup.Status</code> subelements.',
    ),
  ),
  'VpcSecurityGroups?': type(VpcSecurityGroupMembershipListSchema).and(
    type('unknown').describe(
      'Provides a list of VPC security group elements that the DB instance belongs to.',
    ),
  ),
  'DBParameterGroups?': type(DBParameterGroupStatusListSchema).and(
    type('unknown').describe(
      'Provides the list of DB parameter groups applied to this DB instance.',
    ),
  ),
  'AvailabilityZone?': type(StringSchema).and(
    type('unknown').describe(
      'Specifies the name of the Availability Zone the DB instance is located in.',
    ),
  ),
  'DBSubnetGroup?': type(DBSubnetGroupSchema).and(
    type('unknown').describe(
      'Specifies information on the subnet group associated with the DB instance, including the name, description, and subnets in the subnet group.',
    ),
  ),
  'PreferredMaintenanceWindow?': type(StringSchema).and(
    type('unknown').describe(
      'Specifies the weekly time range during which system maintenance can occur, in Universal Coordinated Time (UTC).',
    ),
  ),
  'PendingModifiedValues?': type(PendingModifiedValuesSchema).and(
    type('unknown').describe(
      'Specifies that changes to the DB instance are pending. This element is only included when changes are pending. Specific changes are identified by subelements.',
    ),
  ),
  'LatestRestorableTime?': type(TStampSchema).and(
    type('unknown').describe(
      'Specifies the latest time to which a database can be restored with point-in-time restore.',
    ),
  ),
  'MultiAZ?': type(BooleanSchema).and(
    type('unknown').describe('Specifies if the DB instance is a Multi-AZ deployment.'),
  ),
  'EngineVersion?': type(StringSchema).and(
    type('unknown').describe('Indicates the database engine version.'),
  ),
  'AutoMinorVersionUpgrade?': type(BooleanSchema).and(
    type('unknown').describe('Indicates that minor version patches are applied automatically.'),
  ),
  'ReadReplicaSourceDBInstanceIdentifier?': type(StringSchema).and(
    type('unknown').describe(
      'Contains the identifier of the source DB instance if this DB instance is a Read Replica.',
    ),
  ),
  'ReadReplicaDBInstanceIdentifiers?': type(ReadReplicaDBInstanceIdentifierListSchema).and(
    type('unknown').describe(
      'Contains one or more identifiers of the Read Replicas associated with this DB instance.',
    ),
  ),
  'ReadReplicaDBClusterIdentifiers?': type(ReadReplicaDBClusterIdentifierListSchema).and(
    type('unknown').describe(
      'Contains one or more identifiers of DB clusters that are Read Replicas of this DB instance.',
    ),
  ),
  'LicenseModel?': type(StringSchema).and(
    type('unknown').describe('License model information for this DB instance.'),
  ),
  'Iops?': type(IntegerOptionalSchema).and(
    type('unknown').describe('Specifies the Provisioned IOPS (I/O operations per second) value.'),
  ),
  'OptionGroupMemberships?': type(OptionGroupMembershipListSchema).and(
    type('unknown').describe(' <i>(Not supported by Neptune)</i> '),
  ),
  'CharacterSetName?': type(StringSchema).and(
    type('unknown').describe(' <i>(Not supported by Neptune)</i> '),
  ),
  'SecondaryAvailabilityZone?': type(StringSchema).and(
    type('unknown').describe(
      'If present, specifies the name of the secondary Availability Zone for a DB instance with multi-AZ support.',
    ),
  ),
  'PubliclyAccessible?': type(BooleanSchema).and(
    type('unknown').describe('This flag should no longer be used.'),
  ),
  'StatusInfos?': type(DBInstanceStatusInfoListSchema).and(
    type('unknown').describe(
      'The status of a Read Replica. If the instance is not a Read Replica, this is blank.',
    ),
  ),
  'StorageType?': type(StringSchema).and(
    type('unknown').describe('Specifies the storage type associated with DB instance.'),
  ),
  'TdeCredentialArn?': type(StringSchema).and(
    type('unknown').describe(
      'The ARN from the key store with which the instance is associated for TDE encryption.',
    ),
  ),
  'DbInstancePort?': type(IntegerSchema).and(
    type('unknown').describe(
      'Specifies the port that the DB instance listens on. If the DB instance is part of a DB cluster, this can be a different port than the DB cluster port.',
    ),
  ),
  'DBClusterIdentifier?': type(StringSchema).and(
    type('unknown').describe(
      'If the DB instance is a member of a DB cluster, contains the name of the DB cluster that the DB instance is a member of.',
    ),
  ),
  'StorageEncrypted?': type(BooleanSchema).and(
    type('unknown').describe(
      'Not supported: The encryption for DB instances is managed by the DB cluster.',
    ),
  ),
  'KmsKeyId?': type(StringSchema).and(
    type('unknown').describe(
      ' Not supported: The encryption for DB instances is managed by the DB cluster.',
    ),
  ),
  'DbiResourceId?': type(StringSchema).and(
    type('unknown').describe(
      'The Amazon Region-unique, immutable identifier for the DB instance. This identifier is found in Amazon CloudTrail log entries whenever the Amazon KMS key for the DB instance is accessed.',
    ),
  ),
  'CACertificateIdentifier?': type(StringSchema).and(
    type('unknown').describe('The identifier of the CA certificate for this DB instance.'),
  ),
  'DomainMemberships?': type(DomainMembershipListSchema).and(
    type('unknown').describe('Not supported'),
  ),
  'CopyTagsToSnapshot?': type(BooleanSchema).and(
    type('unknown').describe(
      'Specifies whether tags are copied from the DB instance to snapshots of the DB instance.',
    ),
  ),
  'MonitoringInterval?': type(IntegerOptionalSchema).and(
    type('unknown').describe(
      'The interval, in seconds, between points when Enhanced Monitoring metrics are collected for the DB instance.',
    ),
  ),
  'EnhancedMonitoringResourceArn?': type(StringSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the Amazon CloudWatch Logs log stream that receives the Enhanced Monitoring metrics data for the DB instance.',
    ),
  ),
  'MonitoringRoleArn?': type(StringSchema).and(
    type('unknown').describe(
      'The ARN for the IAM role that permits Neptune to send Enhanced Monitoring metrics to Amazon CloudWatch Logs.',
    ),
  ),
  'PromotionTier?': type(IntegerOptionalSchema).and(
    type('unknown').describe(
      'A value that specifies the order in which a Read Replica is promoted to the primary instance after a failure of the existing primary instance. ',
    ),
  ),
  'DBInstanceArn?': type(StringSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) for the DB instance.'),
  ),
  'Timezone?': type(StringSchema).and(type('unknown').describe('Not supported.')),
  'IAMDatabaseAuthenticationEnabled?': type(BooleanSchema).and(
    type('unknown').describe(
      'True if Amazon Identity and Access Management (IAM) authentication is enabled, and otherwise false.',
    ),
  ),
  'PerformanceInsightsEnabled?': type(BooleanOptionalSchema).and(
    type('unknown').describe(' <i>(Not supported by Neptune)</i> '),
  ),
  'PerformanceInsightsKMSKeyId?': type(StringSchema).and(
    type('unknown').describe(' <i>(Not supported by Neptune)</i> '),
  ),
  'EnabledCloudwatchLogsExports?': type(LogTypeListSchema).and(
    type('unknown').describe(
      'A list of log types that this DB instance is configured to export to CloudWatch Logs.',
    ),
  ),
  'DeletionProtection?': type(BooleanOptionalSchema).and(
    type('unknown').describe(
      'Indicates whether or not the DB instance has deletion protection enabled. The instance can\'t be deleted when deletion protection is enabled. See <a href="https://docs.aws.amazon.com/neptune/latest/userguide/manage-console-instances-delete.html">Deleting a DB Instance</a>.',
    ),
  ),
}).describe(
  '<p>Contains the details of an Amazon Neptune DB instance.</p> <p>This data type is used as a response element in the <a>DescribeDBInstances</a> action.</p>',
)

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

export const ProvisionedIopsNotAvailableInAZFaultSchema = type('unknown')

export type ProvisionedIopsNotAvailableInAZFault =
  typeof ProvisionedIopsNotAvailableInAZFaultSchema.infer

export const OptionGroupNotFoundFaultSchema = type('unknown')

export type OptionGroupNotFoundFault = typeof OptionGroupNotFoundFaultSchema.infer

export const StorageTypeNotSupportedFaultSchema = type('unknown')

export type StorageTypeNotSupportedFault = typeof StorageTypeNotSupportedFaultSchema.infer

export const AuthorizationNotFoundFaultSchema = type('unknown')

export type AuthorizationNotFoundFault = typeof AuthorizationNotFoundFaultSchema.infer

export const DomainNotFoundFaultSchema = type('unknown')

export type DomainNotFoundFault = typeof DomainNotFoundFaultSchema.infer

export const CreateDBParameterGroupResultSchema = type({
  'DBParameterGroup?': DBParameterGroupSchema,
})

export type CreateDBParameterGroupResult = typeof CreateDBParameterGroupResultSchema.infer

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

export const ReadersArnListSchema = type(StringSchema).array()

export type ReadersArnList = typeof ReadersArnListSchema.infer

export const GlobalClusterMemberSchema = type({
  'DBClusterArn?': type(StringSchema).and(
    type('unknown').describe(' The Amazon Resource Name (ARN) for each Neptune cluster. '),
  ),
  'Readers?': type(ReadersArnListSchema).and(
    type('unknown').describe(
      ' The Amazon Resource Name (ARN) for each read-only secondary cluster associated with the Neptune global database. ',
    ),
  ),
  'IsWriter?': type(BooleanSchema).and(
    type('unknown').describe(
      ' Specifies whether the Neptune cluster is the primary cluster (that is, has read-write capability) for the Neptune global database with which it is associated. ',
    ),
  ),
}).describe(
  ' A data structure with information about any primary and secondary clusters associated with an Neptune global database. ',
)

export type GlobalClusterMember = typeof GlobalClusterMemberSchema.infer

export const GlobalClusterMemberListSchema = type(
  type(GlobalClusterMemberSchema).and('unknown'),
).array()

export type GlobalClusterMemberList = typeof GlobalClusterMemberListSchema.infer

export const GlobalClusterSchema = type({
  'GlobalClusterIdentifier?': type(GlobalClusterIdentifierSchema).and(
    type('unknown').describe(
      'Contains a user-supplied global database cluster identifier. This identifier is the unique key that identifies a global database.',
    ),
  ),
  'GlobalClusterResourceId?': type(StringSchema).and(
    type('unknown').describe(
      'An immutable identifier for the global database that is unique within in all regions. This identifier is found in CloudTrail log entries whenever the KMS key for the DB cluster is accessed.',
    ),
  ),
  'GlobalClusterArn?': type(StringSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) for the global database.'),
  ),
  'Status?': type(StringSchema).and(
    type('unknown').describe('Specifies the current state of this global database.'),
  ),
  'Engine?': type(StringSchema).and(
    type('unknown').describe(
      'The Neptune database engine used by the global database (<code>"neptune"</code>).',
    ),
  ),
  'EngineVersion?': type(StringSchema).and(
    type('unknown').describe('The Neptune engine version used by the global database.'),
  ),
  'StorageEncrypted?': type(BooleanOptionalSchema).and(
    type('unknown').describe('The storage encryption setting for the global database.'),
  ),
  'DeletionProtection?': type(BooleanOptionalSchema).and(
    type('unknown').describe('The deletion protection setting for the global database.'),
  ),
  'GlobalClusterMembers?': type(GlobalClusterMemberListSchema).and(
    type('unknown').describe(
      'A list of cluster ARNs and instance ARNs for all the DB clusters that are part of the global database.',
    ),
  ),
}).describe(
  '<p>Contains the details of an Amazon Neptune global database.</p> <p>This data type is used as a response element for the <a>CreateGlobalCluster</a>, <a>DescribeGlobalClusters</a>, <a>ModifyGlobalCluster</a>, <a>DeleteGlobalCluster</a>, <a>FailoverGlobalCluster</a>, and <a>RemoveFromGlobalCluster</a> actions.</p>',
)

export type GlobalCluster = typeof GlobalClusterSchema.infer

export const CreateGlobalClusterResultSchema = type({ 'GlobalCluster?': GlobalClusterSchema })

export type CreateGlobalClusterResult = typeof CreateGlobalClusterResultSchema.infer

export const GlobalClusterAlreadyExistsFaultSchema = type('unknown')

export type GlobalClusterAlreadyExistsFault = typeof GlobalClusterAlreadyExistsFaultSchema.infer

export const GlobalClusterQuotaExceededFaultSchema = type('unknown')

export type GlobalClusterQuotaExceededFault = typeof GlobalClusterQuotaExceededFaultSchema.infer

export const DeleteDBClusterResultSchema = type({ 'DBCluster?': DBClusterSchema })

export type DeleteDBClusterResult = typeof DeleteDBClusterResultSchema.infer

export const DeleteDBClusterEndpointOutputSchema = type({
  'DBClusterEndpointIdentifier?': type(StringSchema).and(
    type('unknown').describe(
      'The identifier associated with the endpoint. This parameter is stored as a lowercase string.',
    ),
  ),
  'DBClusterIdentifier?': type(StringSchema).and(
    type('unknown').describe(
      'The DB cluster identifier of the DB cluster associated with the endpoint. This parameter is stored as a lowercase string.',
    ),
  ),
  'DBClusterEndpointResourceIdentifier?': type(StringSchema).and(
    type('unknown').describe(
      'A unique system-generated identifier for an endpoint. It remains the same for the whole life of the endpoint.',
    ),
  ),
  'Endpoint?': type(StringSchema).and(type('unknown').describe('The DNS address of the endpoint.')),
  'Status?': type(StringSchema).and(
    type('unknown').describe(
      'The current status of the endpoint. One of: <code>creating</code>, <code>available</code>, <code>deleting</code>, <code>inactive</code>, <code>modifying</code>. The <code>inactive</code> state applies to an endpoint that cannot be used for a certain kind of cluster, such as a <code>writer</code> endpoint for a read-only secondary cluster in a global database.',
    ),
  ),
  'EndpointType?': type(StringSchema).and(
    type('unknown').describe(
      'The type of the endpoint. One of: <code>READER</code>, <code>WRITER</code>, <code>CUSTOM</code>.',
    ),
  ),
  'CustomEndpointType?': type(StringSchema).and(
    type('unknown').describe(
      'The type associated with a custom endpoint. One of: <code>READER</code>, <code>WRITER</code>, <code>ANY</code>.',
    ),
  ),
  'StaticMembers?': type(StringListSchema).and(
    type('unknown').describe(
      'List of DB instance identifiers that are part of the custom endpoint group.',
    ),
  ),
  'ExcludedMembers?': type(StringListSchema).and(
    type('unknown').describe(
      "List of DB instance identifiers that aren't part of the custom endpoint group. All other eligible instances are reachable through the custom endpoint. Only relevant if the list of static members is empty.",
    ),
  ),
  'DBClusterEndpointArn?': type(StringSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) for the endpoint.'),
  ),
}).describe(
  '<p>This data type represents the information you need to connect to an Amazon Neptune DB cluster. This data type is used as a response element in the following actions:</p> <ul> <li> <p> <code>CreateDBClusterEndpoint</code> </p> </li> <li> <p> <code>DescribeDBClusterEndpoints</code> </p> </li> <li> <p> <code>ModifyDBClusterEndpoint</code> </p> </li> <li> <p> <code>DeleteDBClusterEndpoint</code> </p> </li> </ul> <p>For the data structure that represents Amazon RDS DB instance endpoints, see <code>Endpoint</code>.</p>',
)

export type DeleteDBClusterEndpointOutput = typeof DeleteDBClusterEndpointOutputSchema.infer

export const InvalidDBClusterEndpointStateFaultSchema = type('unknown')

export type InvalidDBClusterEndpointStateFault =
  typeof InvalidDBClusterEndpointStateFaultSchema.infer

export const DBClusterEndpointNotFoundFaultSchema = type('unknown')

export type DBClusterEndpointNotFoundFault = typeof DBClusterEndpointNotFoundFaultSchema.infer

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

export const DBClusterEndpointSchema = type({
  'DBClusterEndpointIdentifier?': type(StringSchema).and(
    type('unknown').describe(
      'The identifier associated with the endpoint. This parameter is stored as a lowercase string.',
    ),
  ),
  'DBClusterIdentifier?': type(StringSchema).and(
    type('unknown').describe(
      'The DB cluster identifier of the DB cluster associated with the endpoint. This parameter is stored as a lowercase string.',
    ),
  ),
  'DBClusterEndpointResourceIdentifier?': type(StringSchema).and(
    type('unknown').describe(
      'A unique system-generated identifier for an endpoint. It remains the same for the whole life of the endpoint.',
    ),
  ),
  'Endpoint?': type(StringSchema).and(type('unknown').describe('The DNS address of the endpoint.')),
  'Status?': type(StringSchema).and(
    type('unknown').describe(
      'The current status of the endpoint. One of: <code>creating</code>, <code>available</code>, <code>deleting</code>, <code>inactive</code>, <code>modifying</code>. The <code>inactive</code> state applies to an endpoint that cannot be used for a certain kind of cluster, such as a <code>writer</code> endpoint for a read-only secondary cluster in a global database.',
    ),
  ),
  'EndpointType?': type(StringSchema).and(
    type('unknown').describe(
      'The type of the endpoint. One of: <code>READER</code>, <code>WRITER</code>, <code>CUSTOM</code>.',
    ),
  ),
  'CustomEndpointType?': type(StringSchema).and(
    type('unknown').describe(
      'The type associated with a custom endpoint. One of: <code>READER</code>, <code>WRITER</code>, <code>ANY</code>.',
    ),
  ),
  'StaticMembers?': type(StringListSchema).and(
    type('unknown').describe(
      'List of DB instance identifiers that are part of the custom endpoint group.',
    ),
  ),
  'ExcludedMembers?': type(StringListSchema).and(
    type('unknown').describe(
      "List of DB instance identifiers that aren't part of the custom endpoint group. All other eligible instances are reachable through the custom endpoint. Only relevant if the list of static members is empty.",
    ),
  ),
  'DBClusterEndpointArn?': type(StringSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) for the endpoint.'),
  ),
}).describe(
  '<p>This data type represents the information you need to connect to an Amazon Neptune DB cluster. This data type is used as a response element in the following actions:</p> <ul> <li> <p> <code>CreateDBClusterEndpoint</code> </p> </li> <li> <p> <code>DescribeDBClusterEndpoints</code> </p> </li> <li> <p> <code>ModifyDBClusterEndpoint</code> </p> </li> <li> <p> <code>DeleteDBClusterEndpoint</code> </p> </li> </ul> <p>For the data structure that represents Amazon Neptune DB instance endpoints, see <code>Endpoint</code>.</p>',
)

export type DBClusterEndpoint = typeof DBClusterEndpointSchema.infer

export const DBClusterEndpointListSchema = type(
  type(DBClusterEndpointSchema).and('unknown'),
).array()

export type DBClusterEndpointList = typeof DBClusterEndpointListSchema.infer

export const DBClusterEndpointMessageSchema = type({
  'Marker?': type(StringSchema).and(
    type('unknown').describe(
      ' An optional pagination token provided by a previous <code>DescribeDBClusterEndpoints</code> request. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code>. ',
    ),
  ),
  'DBClusterEndpoints?': type(DBClusterEndpointListSchema).and(
    type('unknown').describe(
      'Contains the details of the endpoints associated with the cluster and matching any filter conditions.',
    ),
  ),
})

export type DBClusterEndpointMessage = typeof DBClusterEndpointMessageSchema.infer

export const FilterValueListSchema = type(type(StringSchema).and('unknown')).array()

export type FilterValueList = typeof FilterValueListSchema.infer

export const FilterSchema = type({
  Name: type(StringSchema).and(
    type('unknown').describe('This parameter is not currently supported.'),
  ),
  Values: type(FilterValueListSchema).and(
    type('unknown').describe('This parameter is not currently supported.'),
  ),
}).describe('This type is not currently supported.')

export type Filter = typeof FilterSchema.infer

export const DBClusterParameterGroupListSchema = type(
  type(DBClusterParameterGroupSchema).and('unknown'),
).array()

export type DBClusterParameterGroupList = typeof DBClusterParameterGroupListSchema.infer

export const DBClusterParameterGroupsMessageSchema = type({
  'Marker?': type(StringSchema).and(
    type('unknown').describe(
      ' An optional pagination token provided by a previous <code>DescribeDBClusterParameterGroups</code> request. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code>.',
    ),
  ),
  'DBClusterParameterGroups?': type(DBClusterParameterGroupListSchema).and(
    type('unknown').describe('A list of DB cluster parameter groups.'),
  ),
})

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
    type('unknown').describe('Specifies the engine specific parameters type.'),
  ),
  'DataType?': type(StringSchema).and(
    type('unknown').describe('Specifies the valid data type for the parameter.'),
  ),
  'AllowedValues?': type(StringSchema).and(
    type('unknown').describe('Specifies the valid range of values for the parameter.'),
  ),
  'IsModifiable?': type(BooleanSchema).and(
    type('unknown').describe(
      ' Indicates whether (<code>true</code>) or not (<code>false</code>) the parameter can be modified. Some parameters have security or operational implications that prevent them from being changed.',
    ),
  ),
  'MinimumEngineVersion?': type(StringSchema).and(
    type('unknown').describe('The earliest engine version to which the parameter can apply.'),
  ),
  'ApplyMethod?': type(ApplyMethodSchema).and(
    type('unknown').describe('Indicates when to apply parameter updates.'),
  ),
}).describe('Specifies a parameter.')

export type Parameter = typeof ParameterSchema.infer

export const ParametersListSchema = type(type(ParameterSchema).and('unknown')).array()

export type ParametersList = typeof ParametersListSchema.infer

export const DBClusterParameterGroupDetailsSchema = type({
  'Parameters?': type(ParametersListSchema).and(
    type('unknown').describe('Provides a list of parameters for the DB cluster parameter group.'),
  ),
  'Marker?': type(StringSchema).and(
    type('unknown').describe(
      ' An optional pagination token provided by a previous DescribeDBClusterParameters request. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code> .',
    ),
  ),
})

export type DBClusterParameterGroupDetails = typeof DBClusterParameterGroupDetailsSchema.infer

export const AttributeValueListSchema = type(type(StringSchema).and('unknown')).array()

export type AttributeValueList = typeof AttributeValueListSchema.infer

export const DBClusterSnapshotAttributeSchema = type({
  'AttributeName?': type(StringSchema).and(
    type('unknown').describe(
      '<p>The name of the manual DB cluster snapshot attribute.</p> <p>The attribute named <code>restore</code> refers to the list of Amazon accounts that have permission to copy or restore the manual DB cluster snapshot. For more information, see the <a>ModifyDBClusterSnapshotAttribute</a> API action.</p>',
    ),
  ),
  'AttributeValues?': type(AttributeValueListSchema).and(
    type('unknown').describe(
      '<p>The value(s) for the manual DB cluster snapshot attribute.</p> <p>If the <code>AttributeName</code> field is set to <code>restore</code>, then this element returns a list of IDs of the Amazon accounts that are authorized to copy or restore the manual DB cluster snapshot. If a value of <code>all</code> is in the list, then the manual DB cluster snapshot is public and available for any Amazon account to copy or restore.</p>',
    ),
  ),
}).describe(
  '<p>Contains the name and values of a manual DB cluster snapshot attribute.</p> <p>Manual DB cluster snapshot attributes are used to authorize other Amazon accounts to restore a manual DB cluster snapshot. For more information, see the <a>ModifyDBClusterSnapshotAttribute</a> API action.</p>',
)

export type DBClusterSnapshotAttribute = typeof DBClusterSnapshotAttributeSchema.infer

export const DBClusterSnapshotAttributeListSchema = type(
  type(DBClusterSnapshotAttributeSchema).and('unknown'),
).array()

export type DBClusterSnapshotAttributeList = typeof DBClusterSnapshotAttributeListSchema.infer

export const DBClusterSnapshotAttributesResultSchema = type({
  'DBClusterSnapshotIdentifier?': type(StringSchema).and(
    type('unknown').describe(
      'The identifier of the manual DB cluster snapshot that the attributes apply to.',
    ),
  ),
  'DBClusterSnapshotAttributes?': type(DBClusterSnapshotAttributeListSchema).and(
    type('unknown').describe(
      'The list of attributes and values for the manual DB cluster snapshot.',
    ),
  ),
}).describe(
  '<p>Contains the results of a successful call to the <a>DescribeDBClusterSnapshotAttributes</a> API action.</p> <p>Manual DB cluster snapshot attributes are used to authorize other Amazon accounts to copy or restore a manual DB cluster snapshot. For more information, see the <a>ModifyDBClusterSnapshotAttribute</a> API action.</p>',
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
      ' An optional pagination token provided by a previous <a>DescribeDBClusterSnapshots</a> request. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code>. ',
    ),
  ),
  'DBClusterSnapshots?': type(DBClusterSnapshotListSchema).and(
    type('unknown').describe('Provides a list of DB cluster snapshots for the user.'),
  ),
})

export type DBClusterSnapshotMessage = typeof DBClusterSnapshotMessageSchema.infer

export const DBClusterListSchema = type(type(DBClusterSchema).and('unknown')).array()

export type DBClusterList = typeof DBClusterListSchema.infer

export const DBClusterMessageSchema = type({
  'Marker?': type(StringSchema).and(
    type('unknown').describe(
      'A pagination token that can be used in a subsequent DescribeDBClusters request.',
    ),
  ),
  'DBClusters?': type(DBClusterListSchema).and(
    type('unknown').describe('Contains a list of DB clusters for the user.'),
  ),
})

export type DBClusterMessage = typeof DBClusterMessageSchema.infer

export const CharacterSetSchema = type({
  'CharacterSetName?': type(StringSchema).and(
    type('unknown').describe('The name of the character set.'),
  ),
  'CharacterSetDescription?': type(StringSchema).and(
    type('unknown').describe('The description of the character set.'),
  ),
}).describe('Specifies a character set.')

export type CharacterSet = typeof CharacterSetSchema.infer

export const SupportedCharacterSetsListSchema = type(
  type(CharacterSetSchema).and('unknown'),
).array()

export type SupportedCharacterSetsList = typeof SupportedCharacterSetsListSchema.infer

export const UpgradeTargetSchema = type({
  'Engine?': type(StringSchema).and(
    type('unknown').describe('The name of the upgrade target database engine.'),
  ),
  'EngineVersion?': type(StringSchema).and(
    type('unknown').describe('The version number of the upgrade target database engine.'),
  ),
  'Description?': type(StringSchema).and(
    type('unknown').describe(
      'The version of the database engine that a DB instance can be upgraded to.',
    ),
  ),
  'AutoUpgrade?': type(BooleanSchema).and(
    type('unknown').describe(
      'A value that indicates whether the target version is applied to any source DB instances that have AutoMinorVersionUpgrade set to true.',
    ),
  ),
  'IsMajorVersionUpgrade?': type(BooleanSchema).and(
    type('unknown').describe(
      'A value that indicates whether a database engine is upgraded to a major version.',
    ),
  ),
  'SupportsGlobalDatabases?': type(BooleanOptionalSchema).and(
    type('unknown').describe(
      'A value that indicates whether you can use Neptune global databases with the target engine version.',
    ),
  ),
}).describe('The version of the database engine that a DB instance can be upgraded to.')

export type UpgradeTarget = typeof UpgradeTargetSchema.infer

export const ValidUpgradeTargetListSchema = type(type(UpgradeTargetSchema).and('unknown')).array()

export type ValidUpgradeTargetList = typeof ValidUpgradeTargetListSchema.infer

export const TimezoneSchema = type({
  'TimezoneName?': type(StringSchema).and(type('unknown').describe('The name of the time zone.')),
}).describe('A time zone associated with a <a>DBInstance</a>.')

export type Timezone = typeof TimezoneSchema.infer

export const SupportedTimezonesListSchema = type(type(TimezoneSchema).and('unknown')).array()

export type SupportedTimezonesList = typeof SupportedTimezonesListSchema.infer

export const DBEngineVersionSchema = type({
  'Engine?': type(StringSchema).and(type('unknown').describe('The name of the database engine.')),
  'EngineVersion?': type(StringSchema).and(
    type('unknown').describe('The version number of the database engine.'),
  ),
  'DBParameterGroupFamily?': type(StringSchema).and(
    type('unknown').describe('The name of the DB parameter group family for the database engine.'),
  ),
  'DBEngineDescription?': type(StringSchema).and(
    type('unknown').describe('The description of the database engine.'),
  ),
  'DBEngineVersionDescription?': type(StringSchema).and(
    type('unknown').describe('The description of the database engine version.'),
  ),
  'DefaultCharacterSet?': type(CharacterSetSchema).and(
    type('unknown').describe(' <i>(Not supported by Neptune)</i> '),
  ),
  'SupportedCharacterSets?': type(SupportedCharacterSetsListSchema).and(
    type('unknown').describe(' <i>(Not supported by Neptune)</i> '),
  ),
  'ValidUpgradeTarget?': type(ValidUpgradeTargetListSchema).and(
    type('unknown').describe(
      'A list of engine versions that this database engine version can be upgraded to.',
    ),
  ),
  'SupportedTimezones?': type(SupportedTimezonesListSchema).and(
    type('unknown').describe(
      'A list of the time zones supported by this engine for the <code>Timezone</code> parameter of the <code>CreateDBInstance</code> action.',
    ),
  ),
  'ExportableLogTypes?': type(LogTypeListSchema).and(
    type('unknown').describe(
      'The types of logs that the database engine has available for export to CloudWatch Logs.',
    ),
  ),
  'SupportsLogExportsToCloudwatchLogs?': type(BooleanSchema).and(
    type('unknown').describe(
      'A value that indicates whether the engine version supports exporting the log types specified by ExportableLogTypes to CloudWatch Logs.',
    ),
  ),
  'SupportsReadReplica?': type(BooleanSchema).and(
    type('unknown').describe(
      'Indicates whether the database engine version supports read replicas.',
    ),
  ),
  'SupportsGlobalDatabases?': type(BooleanSchema).and(
    type('unknown').describe(
      'A value that indicates whether you can use Aurora global databases with a specific DB engine version.',
    ),
  ),
}).describe(
  ' This data type is used as a response element in the action <a>DescribeDBEngineVersions</a>.',
)

export type DBEngineVersion = typeof DBEngineVersionSchema.infer

export const DBEngineVersionListSchema = type(type(DBEngineVersionSchema).and('unknown')).array()

export type DBEngineVersionList = typeof DBEngineVersionListSchema.infer

export const DBEngineVersionMessageSchema = type({
  'Marker?': type(StringSchema).and(
    type('unknown').describe(
      ' An optional pagination token provided by a previous request. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code>.',
    ),
  ),
  'DBEngineVersions?': type(DBEngineVersionListSchema).and(
    type('unknown').describe(' A list of <code>DBEngineVersion</code> elements.'),
  ),
})

export type DBEngineVersionMessage = typeof DBEngineVersionMessageSchema.infer

export const DBInstanceListSchema = type(type(DBInstanceSchema).and('unknown')).array()

export type DBInstanceList = typeof DBInstanceListSchema.infer

export const DBInstanceMessageSchema = type({
  'Marker?': type(StringSchema).and(
    type('unknown').describe(
      ' An optional pagination token provided by a previous request. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code> .',
    ),
  ),
  'DBInstances?': type(DBInstanceListSchema).and(
    type('unknown').describe(' A list of <a>DBInstance</a> instances.'),
  ),
})

export type DBInstanceMessage = typeof DBInstanceMessageSchema.infer

export const DBParameterGroupListSchema = type(type(DBParameterGroupSchema).and('unknown')).array()

export type DBParameterGroupList = typeof DBParameterGroupListSchema.infer

export const DBParameterGroupsMessageSchema = type({
  'Marker?': type(StringSchema).and(
    type('unknown').describe(
      'An optional pagination token provided by a previous request. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code>.',
    ),
  ),
  'DBParameterGroups?': type(DBParameterGroupListSchema).and(
    type('unknown').describe('A list of <a>DBParameterGroup</a> instances.'),
  ),
})

export type DBParameterGroupsMessage = typeof DBParameterGroupsMessageSchema.infer

export const DBParameterGroupDetailsSchema = type({
  'Parameters?': type(ParametersListSchema).and(
    type('unknown').describe('A list of <a>Parameter</a> values.'),
  ),
  'Marker?': type(StringSchema).and(
    type('unknown').describe(
      'An optional pagination token provided by a previous request. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code>.',
    ),
  ),
})

export type DBParameterGroupDetails = typeof DBParameterGroupDetailsSchema.infer

export const DBSubnetGroupsSchema = type(type(DBSubnetGroupSchema).and('unknown')).array()

export type DBSubnetGroups = typeof DBSubnetGroupsSchema.infer

export const DBSubnetGroupMessageSchema = type({
  'Marker?': type(StringSchema).and(
    type('unknown').describe(
      ' An optional pagination token provided by a previous request. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code>.',
    ),
  ),
  'DBSubnetGroups?': type(DBSubnetGroupsSchema).and(
    type('unknown').describe(' A list of <a>DBSubnetGroup</a> instances.'),
  ),
})

export type DBSubnetGroupMessage = typeof DBSubnetGroupMessageSchema.infer

export const EngineDefaultsSchema = type({
  'DBParameterGroupFamily?': type(StringSchema).and(
    type('unknown').describe(
      'Specifies the name of the DB parameter group family that the engine default parameters apply to.',
    ),
  ),
  'Marker?': type(StringSchema).and(
    type('unknown').describe(
      ' An optional pagination token provided by a previous EngineDefaults request. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code> .',
    ),
  ),
  'Parameters?': type(ParametersListSchema).and(
    type('unknown').describe('Contains a list of engine default parameters.'),
  ),
}).describe(
  ' Contains the result of a successful invocation of the <a>DescribeEngineDefaultParameters</a> action.',
)

export type EngineDefaults = typeof EngineDefaultsSchema.infer

export const DescribeEngineDefaultClusterParametersResultSchema = type({
  'EngineDefaults?': EngineDefaultsSchema,
})

export type DescribeEngineDefaultClusterParametersResult =
  typeof DescribeEngineDefaultClusterParametersResultSchema.infer

export const DescribeEngineDefaultParametersResultSchema = type({
  'EngineDefaults?': EngineDefaultsSchema,
})

export type DescribeEngineDefaultParametersResult =
  typeof DescribeEngineDefaultParametersResultSchema.infer

export const EventCategoriesMapSchema = type({
  'SourceType?': type(StringSchema).and(
    type('unknown').describe('The source type that the returned categories belong to'),
  ),
  'EventCategories?': type(EventCategoriesListSchema).and(
    type('unknown').describe('The event categories for the specified source type'),
  ),
}).describe(
  'Contains the results of a successful invocation of the <a>DescribeEventCategories</a> action.',
)

export type EventCategoriesMap = typeof EventCategoriesMapSchema.infer

export const EventCategoriesMapListSchema = type(
  type(EventCategoriesMapSchema).and('unknown'),
).array()

export type EventCategoriesMapList = typeof EventCategoriesMapListSchema.infer

export const EventCategoriesMessageSchema = type({
  'EventCategoriesMapList?': type(EventCategoriesMapListSchema).and(
    type('unknown').describe('A list of EventCategoriesMap data types.'),
  ),
})

export type EventCategoriesMessage = typeof EventCategoriesMessageSchema.infer

export const EventSubscriptionsListSchema = type(
  type(EventSubscriptionSchema).and('unknown'),
).array()

export type EventSubscriptionsList = typeof EventSubscriptionsListSchema.infer

export const EventSubscriptionsMessageSchema = type({
  'Marker?': type(StringSchema).and(
    type('unknown').describe(
      ' An optional pagination token provided by a previous DescribeOrderableDBInstanceOptions request. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code>.',
    ),
  ),
  'EventSubscriptionsList?': type(EventSubscriptionsListSchema).and(
    type('unknown').describe('A list of EventSubscriptions data types.'),
  ),
})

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
}).describe(' This data type is used as a response element in the <a>DescribeEvents</a> action.')

export type Event = typeof EventSchema.infer

export const EventListSchema = type(type(EventSchema).and('unknown')).array()

export type EventList = typeof EventListSchema.infer

export const EventsMessageSchema = type({
  'Marker?': type(StringSchema).and(
    type('unknown').describe(
      ' An optional pagination token provided by a previous Events request. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code> .',
    ),
  ),
  'Events?': type(EventListSchema).and(
    type('unknown').describe(' A list of <a>Event</a> instances.'),
  ),
})

export type EventsMessage = typeof EventsMessageSchema.infer

export const GlobalClusterListSchema = type(type(GlobalClusterSchema).and('unknown')).array()

export type GlobalClusterList = typeof GlobalClusterListSchema.infer

export const GlobalClustersMessageSchema = type({
  'Marker?': type(StringSchema).and(
    type('unknown').describe(
      'A pagination token. If this parameter is returned in the response, more records are available, which can be retrieved by one or more additional calls to <code>DescribeGlobalClusters</code>.',
    ),
  ),
  'GlobalClusters?': type(GlobalClusterListSchema).and(
    type('unknown').describe('The list of global clusters and instances returned by this request.'),
  ),
})

export type GlobalClustersMessage = typeof GlobalClustersMessageSchema.infer

export const AvailabilityZoneListSchema = type(type(AvailabilityZoneSchema).and('unknown')).array()

export type AvailabilityZoneList = typeof AvailabilityZoneListSchema.infer

export const OrderableDBInstanceOptionSchema = type({
  'Engine?': type(StringSchema).and(type('unknown').describe('The engine type of a DB instance.')),
  'EngineVersion?': type(StringSchema).and(
    type('unknown').describe('The engine version of a DB instance.'),
  ),
  'DBInstanceClass?': type(StringSchema).and(
    type('unknown').describe('The DB instance class for a DB instance.'),
  ),
  'LicenseModel?': type(StringSchema).and(
    type('unknown').describe('The license model for a DB instance.'),
  ),
  'AvailabilityZones?': type(AvailabilityZoneListSchema).and(
    type('unknown').describe('A list of Availability Zones for a DB instance.'),
  ),
  'MultiAZCapable?': type(BooleanSchema).and(
    type('unknown').describe('Indicates whether a DB instance is Multi-AZ capable.'),
  ),
  'ReadReplicaCapable?': type(BooleanSchema).and(
    type('unknown').describe('Indicates whether a DB instance can have a Read Replica.'),
  ),
  'Vpc?': type(BooleanSchema).and(
    type('unknown').describe('Indicates whether a DB instance is in a VPC.'),
  ),
  'SupportsStorageEncryption?': type(BooleanSchema).and(
    type('unknown').describe('Indicates whether a DB instance supports encrypted storage.'),
  ),
  'StorageType?': type(StringSchema).and(
    type('unknown').describe('Indicates the storage type for a DB instance.'),
  ),
  'SupportsIops?': type(BooleanSchema).and(
    type('unknown').describe('Indicates whether a DB instance supports provisioned IOPS.'),
  ),
  'SupportsEnhancedMonitoring?': type(BooleanSchema).and(
    type('unknown').describe(
      'Indicates whether a DB instance supports Enhanced Monitoring at intervals from 1 to 60 seconds.',
    ),
  ),
  'SupportsIAMDatabaseAuthentication?': type(BooleanSchema).and(
    type('unknown').describe(
      'Indicates whether a DB instance supports IAM database authentication.',
    ),
  ),
  'SupportsPerformanceInsights?': type(BooleanSchema).and(
    type('unknown').describe(' <i>(Not supported by Neptune)</i> '),
  ),
  'MinStorageSize?': type(IntegerOptionalSchema).and(
    type('unknown').describe('Minimum storage size for a DB instance.'),
  ),
  'MaxStorageSize?': type(IntegerOptionalSchema).and(
    type('unknown').describe('Maximum storage size for a DB instance.'),
  ),
  'MinIopsPerDbInstance?': type(IntegerOptionalSchema).and(
    type('unknown').describe('Minimum total provisioned IOPS for a DB instance.'),
  ),
  'MaxIopsPerDbInstance?': type(IntegerOptionalSchema).and(
    type('unknown').describe('Maximum total provisioned IOPS for a DB instance.'),
  ),
  'MinIopsPerGib?': type(DoubleOptionalSchema).and(
    type('unknown').describe('Minimum provisioned IOPS per GiB for a DB instance.'),
  ),
  'MaxIopsPerGib?': type(DoubleOptionalSchema).and(
    type('unknown').describe('Maximum provisioned IOPS per GiB for a DB instance.'),
  ),
  'SupportsGlobalDatabases?': type(BooleanSchema).and(
    type('unknown').describe(
      'A value that indicates whether you can use Neptune global databases with a specific combination of other DB engine attributes.',
    ),
  ),
}).describe(
  '<p>Contains a list of available options for a DB instance.</p> <p> This data type is used as a response element in the <a>DescribeOrderableDBInstanceOptions</a> action.</p>',
)

export type OrderableDBInstanceOption = typeof OrderableDBInstanceOptionSchema.infer

export const OrderableDBInstanceOptionsListSchema = type(
  type(OrderableDBInstanceOptionSchema).and('unknown'),
).array()

export type OrderableDBInstanceOptionsList = typeof OrderableDBInstanceOptionsListSchema.infer

export const OrderableDBInstanceOptionsMessageSchema = type({
  'OrderableDBInstanceOptions?': type(OrderableDBInstanceOptionsListSchema).and(
    type('unknown').describe(
      'An <a>OrderableDBInstanceOption</a> structure containing information about orderable options for the DB instance.',
    ),
  ),
  'Marker?': type(StringSchema).and(
    type('unknown').describe(
      ' An optional pagination token provided by a previous OrderableDBInstanceOptions request. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code> .',
    ),
  ),
})

export type OrderableDBInstanceOptionsMessage = typeof OrderableDBInstanceOptionsMessageSchema.infer

export const PendingMaintenanceActionsSchema = type(
  type(ResourcePendingMaintenanceActionsSchema).and('unknown'),
).array()

export type PendingMaintenanceActions = typeof PendingMaintenanceActionsSchema.infer

export const PendingMaintenanceActionsMessageSchema = type({
  'PendingMaintenanceActions?': type(PendingMaintenanceActionsSchema).and(
    type('unknown').describe('A list of the pending maintenance actions for the resource.'),
  ),
  'Marker?': type(StringSchema).and(
    type('unknown').describe(
      ' An optional pagination token provided by a previous <code>DescribePendingMaintenanceActions</code> request. If this parameter is specified, the response includes only records beyond the marker, up to a number of records specified by <code>MaxRecords</code>.',
    ),
  ),
})

export type PendingMaintenanceActionsMessage = typeof PendingMaintenanceActionsMessageSchema.infer

export const RangeSchema = type({
  'From?': type(IntegerSchema).and(type('unknown').describe('The minimum value in the range.')),
  'To?': type(IntegerSchema).and(type('unknown').describe('The maximum value in the range.')),
  'Step?': type(IntegerOptionalSchema).and(
    type('unknown').describe(
      "The step value for the range. For example, if you have a range of 5,000 to 10,000, with a step value of 1,000, the valid values start at 5,000 and step up by 1,000. Even though 7,500 is within the range, it isn't a valid value for the range. The valid values are 5,000, 6,000, 7,000, 8,000...",
    ),
  ),
}).describe('A range of integer values.')

export type Range = typeof RangeSchema.infer

export const RangeListSchema = type(type(RangeSchema).and('unknown')).array()

export type RangeList = typeof RangeListSchema.infer

export const DoubleSchema = type('number')

export type Double = typeof DoubleSchema.infer

export const DoubleRangeSchema = type({
  'From?': type(DoubleSchema).and(type('unknown').describe('The minimum value in the range.')),
  'To?': type(DoubleSchema).and(type('unknown').describe('The maximum value in the range.')),
}).describe('A range of double values.')

export type DoubleRange = typeof DoubleRangeSchema.infer

export const DoubleRangeListSchema = type(type(DoubleRangeSchema).and('unknown')).array()

export type DoubleRangeList = typeof DoubleRangeListSchema.infer

export const ValidStorageOptionsSchema = type({
  'StorageType?': type(StringSchema).and(
    type('unknown').describe(
      'The valid storage types for your DB instance. For example, gp2, io1.',
    ),
  ),
  'StorageSize?': type(RangeListSchema).and(
    type('unknown').describe('The valid range of storage in gibibytes. For example, 100 to 16384.'),
  ),
  'ProvisionedIops?': type(RangeListSchema).and(
    type('unknown').describe('The valid range of provisioned IOPS. For example, 1000-20000.'),
  ),
  'IopsToStorageRatio?': type(DoubleRangeListSchema).and(
    type('unknown').describe(
      'The valid range of Provisioned IOPS to gibibytes of storage multiplier. For example, 3-10, which means that provisioned IOPS can be between 3 and 10 times storage.',
    ),
  ),
}).describe(
  '<p>Information about valid modifications that you can make to your DB instance.</p> <p>Contains the result of a successful call to the <a>DescribeValidDBInstanceModifications</a> action.</p>',
)

export type ValidStorageOptions = typeof ValidStorageOptionsSchema.infer

export const ValidStorageOptionsListSchema = type(
  type(ValidStorageOptionsSchema).and('unknown'),
).array()

export type ValidStorageOptionsList = typeof ValidStorageOptionsListSchema.infer

export const ValidDBInstanceModificationsMessageSchema = type({
  'Storage?': type(ValidStorageOptionsListSchema).and(
    type('unknown').describe('Valid storage options for your DB instance.'),
  ),
}).describe(
  'Information about valid modifications that you can make to your DB instance. Contains the result of a successful call to the <a>DescribeValidDBInstanceModifications</a> action. You can use this information when you call <a>ModifyDBInstance</a>. ',
)

export type ValidDBInstanceModificationsMessage =
  typeof ValidDBInstanceModificationsMessageSchema.infer

export const DescribeValidDBInstanceModificationsResultSchema = type({
  'ValidDBInstanceModificationsMessage?': ValidDBInstanceModificationsMessageSchema,
})

export type DescribeValidDBInstanceModificationsResult =
  typeof DescribeValidDBInstanceModificationsResultSchema.infer

export const FailoverDBClusterResultSchema = type({ 'DBCluster?': DBClusterSchema })

export type FailoverDBClusterResult = typeof FailoverDBClusterResultSchema.infer

export const FailoverGlobalClusterResultSchema = type({ 'GlobalCluster?': GlobalClusterSchema })

export type FailoverGlobalClusterResult = typeof FailoverGlobalClusterResultSchema.infer

export const TagListSchema = type(type(TagSchema).and('unknown')).array()

export type TagList = typeof TagListSchema.infer

export const TagListMessageSchema = type({
  'TagList?': type(TagListSchema).and(
    type('unknown').describe('List of tags returned by the ListTagsForResource operation.'),
  ),
})

export type TagListMessage = typeof TagListMessageSchema.infer

export const ModifyDBClusterResultSchema = type({ 'DBCluster?': DBClusterSchema })

export type ModifyDBClusterResult = typeof ModifyDBClusterResultSchema.infer

export const InvalidDBSecurityGroupStateFaultSchema = type('unknown')

export type InvalidDBSecurityGroupStateFault = typeof InvalidDBSecurityGroupStateFaultSchema.infer

export const ModifyDBClusterEndpointOutputSchema = type({
  'DBClusterEndpointIdentifier?': type(StringSchema).and(
    type('unknown').describe(
      'The identifier associated with the endpoint. This parameter is stored as a lowercase string.',
    ),
  ),
  'DBClusterIdentifier?': type(StringSchema).and(
    type('unknown').describe(
      'The DB cluster identifier of the DB cluster associated with the endpoint. This parameter is stored as a lowercase string.',
    ),
  ),
  'DBClusterEndpointResourceIdentifier?': type(StringSchema).and(
    type('unknown').describe(
      'A unique system-generated identifier for an endpoint. It remains the same for the whole life of the endpoint.',
    ),
  ),
  'Endpoint?': type(StringSchema).and(type('unknown').describe('The DNS address of the endpoint.')),
  'Status?': type(StringSchema).and(
    type('unknown').describe(
      'The current status of the endpoint. One of: <code>creating</code>, <code>available</code>, <code>deleting</code>, <code>inactive</code>, <code>modifying</code>. The <code>inactive</code> state applies to an endpoint that cannot be used for a certain kind of cluster, such as a <code>writer</code> endpoint for a read-only secondary cluster in a global database.',
    ),
  ),
  'EndpointType?': type(StringSchema).and(
    type('unknown').describe(
      'The type of the endpoint. One of: <code>READER</code>, <code>WRITER</code>, <code>CUSTOM</code>.',
    ),
  ),
  'CustomEndpointType?': type(StringSchema).and(
    type('unknown').describe(
      'The type associated with a custom endpoint. One of: <code>READER</code>, <code>WRITER</code>, <code>ANY</code>.',
    ),
  ),
  'StaticMembers?': type(StringListSchema).and(
    type('unknown').describe(
      'List of DB instance identifiers that are part of the custom endpoint group.',
    ),
  ),
  'ExcludedMembers?': type(StringListSchema).and(
    type('unknown').describe(
      "List of DB instance identifiers that aren't part of the custom endpoint group. All other eligible instances are reachable through the custom endpoint. Only relevant if the list of static members is empty.",
    ),
  ),
  'DBClusterEndpointArn?': type(StringSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) for the endpoint.'),
  ),
}).describe(
  '<p>This data type represents the information you need to connect to an Amazon Neptune DB cluster. This data type is used as a response element in the following actions:</p> <ul> <li> <p> <code>CreateDBClusterEndpoint</code> </p> </li> <li> <p> <code>DescribeDBClusterEndpoints</code> </p> </li> <li> <p> <code>ModifyDBClusterEndpoint</code> </p> </li> <li> <p> <code>DeleteDBClusterEndpoint</code> </p> </li> </ul> <p>For the data structure that represents Amazon RDS DB instance endpoints, see <code>Endpoint</code>.</p>',
)

export type ModifyDBClusterEndpointOutput = typeof ModifyDBClusterEndpointOutputSchema.infer

export const DBClusterParameterGroupNameMessageSchema = type({
  'DBClusterParameterGroupName?': type(StringSchema).and(
    type('unknown').describe(
      '<p>The name of the DB cluster parameter group.</p> <p>Constraints:</p> <ul> <li> <p>Must be 1 to 255 letters or numbers.</p> </li> <li> <p>First character must be a letter</p> </li> <li> <p>Cannot end with a hyphen or contain two consecutive hyphens</p> </li> </ul> <note> <p>This value is stored as a lowercase string.</p> </note>',
    ),
  ),
})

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

export const CertificateNotFoundFaultSchema = type('unknown')

export type CertificateNotFoundFault = typeof CertificateNotFoundFaultSchema.infer

export const DBParameterGroupNameMessageSchema = type({
  'DBParameterGroupName?': type(StringSchema).and(
    type('unknown').describe('Provides the name of the DB parameter group.'),
  ),
})

export type DBParameterGroupNameMessage = typeof DBParameterGroupNameMessageSchema.infer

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

export const PromoteReadReplicaDBClusterResultSchema = type({ 'DBCluster?': DBClusterSchema })

export type PromoteReadReplicaDBClusterResult = typeof PromoteReadReplicaDBClusterResultSchema.infer

export const RebootDBInstanceResultSchema = type({ 'DBInstance?': DBInstanceSchema })

export type RebootDBInstanceResult = typeof RebootDBInstanceResultSchema.infer

export const RemoveFromGlobalClusterResultSchema = type({ 'GlobalCluster?': GlobalClusterSchema })

export type RemoveFromGlobalClusterResult = typeof RemoveFromGlobalClusterResultSchema.infer

export const DBClusterRoleNotFoundFaultSchema = type('unknown')

export type DBClusterRoleNotFoundFault = typeof DBClusterRoleNotFoundFaultSchema.infer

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

export const AddRoleToDBClusterMessageSchema = type({
  DBClusterIdentifier: type(StringSchema).and(
    type('unknown').describe('The name of the DB cluster to associate the IAM role with.'),
  ),
  RoleArn: type(StringSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the IAM role to associate with the Neptune DB cluster, for example <code>arn:aws:iam::123456789012:role/NeptuneAccessRole</code>.',
    ),
  ),
  'FeatureName?': type(StringSchema).and(
    type('unknown').describe(
      'The name of the feature for the Neptune DB cluster that the IAM role is to be associated with. For the list of supported feature names, see <a href="neptune/latest/userguide/api-other-apis.html#DBEngineVersion">DBEngineVersion</a>.',
    ),
  ),
})

export type AddRoleToDBClusterMessage = typeof AddRoleToDBClusterMessageSchema.infer

export const AddSourceIdentifierToSubscriptionMessageSchema = type({
  SubscriptionName: type(StringSchema).and(
    type('unknown').describe(
      'The name of the event notification subscription you want to add a source identifier to.',
    ),
  ),
  SourceIdentifier: type(StringSchema).and(
    type('unknown').describe(
      '<p>The identifier of the event source to be added.</p> <p>Constraints:</p> <ul> <li> <p>If the source type is a DB instance, then a <code>DBInstanceIdentifier</code> must be supplied.</p> </li> <li> <p>If the source type is a DB security group, a <code>DBSecurityGroupName</code> must be supplied.</p> </li> <li> <p>If the source type is a DB parameter group, a <code>DBParameterGroupName</code> must be supplied.</p> </li> <li> <p>If the source type is a DB snapshot, a <code>DBSnapshotIdentifier</code> must be supplied.</p> </li> </ul>',
    ),
  ),
})

export type AddSourceIdentifierToSubscriptionMessage =
  typeof AddSourceIdentifierToSubscriptionMessageSchema.infer

export const AddTagsToResourceMessageSchema = type({
  ResourceName: type(StringSchema).and(
    type('unknown').describe(
      'The Amazon Neptune resource that the tags are added to. This value is an Amazon Resource Name (ARN). For information about creating an ARN, see <a href="https://docs.aws.amazon.com/neptune/latest/UserGuide/tagging.ARN.html#tagging.ARN.Constructing"> Constructing an Amazon Resource Name (ARN)</a>.',
    ),
  ),
  Tags: type(TagListSchema).and(
    type('unknown').describe('The tags to be assigned to the Amazon Neptune resource.'),
  ),
})

export type AddTagsToResourceMessage = typeof AddTagsToResourceMessageSchema.infer

export const ApplyPendingMaintenanceActionMessageSchema = type({
  ResourceIdentifier: type(StringSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the resource that the pending maintenance action applies to. For information about creating an ARN, see <a href="https://docs.aws.amazon.com/neptune/latest/UserGuide/tagging.ARN.html#tagging.ARN.Constructing"> Constructing an Amazon Resource Name (ARN)</a>.',
    ),
  ),
  ApplyAction: type(StringSchema).and(
    type('unknown').describe(
      '<p>The pending maintenance action to apply to this resource.</p> <p>Valid values: <code>system-update</code>, <code>db-upgrade</code> </p>',
    ),
  ),
  OptInType: type(StringSchema).and(
    type('unknown').describe(
      "<p>A value that specifies the type of opt-in request, or undoes an opt-in request. An opt-in request of type <code>immediate</code> can't be undone.</p> <p>Valid values:</p> <ul> <li> <p> <code>immediate</code> - Apply the maintenance action immediately.</p> </li> <li> <p> <code>next-maintenance</code> - Apply the maintenance action during the next maintenance window for the resource.</p> </li> <li> <p> <code>undo-opt-in</code> - Cancel any existing <code>next-maintenance</code> opt-in requests.</p> </li> </ul>",
    ),
  ),
})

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
  '<p>The configuration setting for the log types to be enabled for export to CloudWatch Logs for a specific DB instance or DB cluster.</p> <p>The <code>EnableLogTypes</code> and <code>DisableLogTypes</code> arrays determine which logs will be exported (or not exported) to CloudWatch Logs.</p>',
)

export type CloudwatchLogsExportConfiguration = typeof CloudwatchLogsExportConfigurationSchema.infer

export const CopyDBClusterParameterGroupMessageSchema = type({
  SourceDBClusterParameterGroupIdentifier: type(StringSchema).and(
    type('unknown').describe(
      '<p>The identifier or Amazon Resource Name (ARN) for the source DB cluster parameter group. For information about creating an ARN, see <a href="https://docs.aws.amazon.com/neptune/latest/UserGuide/tagging.ARN.html#tagging.ARN.Constructing"> Constructing an Amazon Resource Name (ARN)</a>.</p> <p>Constraints:</p> <ul> <li> <p>Must specify a valid DB cluster parameter group.</p> </li> <li> <p>If the source DB cluster parameter group is in the same Amazon Region as the copy, specify a valid DB parameter group identifier, for example <code>my-db-cluster-param-group</code>, or a valid ARN.</p> </li> <li> <p>If the source DB parameter group is in a different Amazon Region than the copy, specify a valid DB cluster parameter group ARN, for example <code>arn:aws:rds:us-east-1:123456789012:cluster-pg:custom-cluster-group1</code>.</p> </li> </ul>',
    ),
  ),
  TargetDBClusterParameterGroupIdentifier: type(StringSchema).and(
    type('unknown').describe(
      '<p>The identifier for the copied DB cluster parameter group.</p> <p>Constraints:</p> <ul> <li> <p>Cannot be null, empty, or blank</p> </li> <li> <p>Must contain from 1 to 255 letters, numbers, or hyphens</p> </li> <li> <p>First character must be a letter</p> </li> <li> <p>Cannot end with a hyphen or contain two consecutive hyphens</p> </li> </ul> <p>Example: <code>my-cluster-param-group1</code> </p>',
    ),
  ),
  TargetDBClusterParameterGroupDescription: type(StringSchema).and(
    type('unknown').describe('A description for the copied DB cluster parameter group.'),
  ),
  'Tags?': type(TagListSchema).and(
    type('unknown').describe('The tags to be assigned to the copied DB cluster parameter group.'),
  ),
})

export type CopyDBClusterParameterGroupMessage =
  typeof CopyDBClusterParameterGroupMessageSchema.infer

export const CopyDBClusterSnapshotMessageSchema = type({
  SourceDBClusterSnapshotIdentifier: type(StringSchema).and(
    type('unknown').describe(
      '<p>The identifier of the DB cluster snapshot to copy. This parameter is not case-sensitive.</p> <p>Constraints:</p> <ul> <li> <p>Must specify a valid system snapshot in the "available" state.</p> </li> <li> <p>Specify a valid DB snapshot identifier.</p> </li> </ul> <p>Example: <code>my-cluster-snapshot1</code> </p>',
    ),
  ),
  TargetDBClusterSnapshotIdentifier: type(StringSchema).and(
    type('unknown').describe(
      '<p>The identifier of the new DB cluster snapshot to create from the source DB cluster snapshot. This parameter is not case-sensitive.</p> <p>Constraints:</p> <ul> <li> <p>Must contain from 1 to 63 letters, numbers, or hyphens.</p> </li> <li> <p>First character must be a letter.</p> </li> <li> <p>Cannot end with a hyphen or contain two consecutive hyphens.</p> </li> </ul> <p>Example: <code>my-cluster-snapshot2</code> </p>',
    ),
  ),
  'KmsKeyId?': type(StringSchema).and(
    type('unknown').describe(
      "<p>The Amazon Amazon KMS key ID for an encrypted DB cluster snapshot. The KMS key ID is the Amazon Resource Name (ARN), KMS key identifier, or the KMS key alias for the KMS encryption key.</p> <p>If you copy an encrypted DB cluster snapshot from your Amazon account, you can specify a value for <code>KmsKeyId</code> to encrypt the copy with a new KMS encryption key. If you don't specify a value for <code>KmsKeyId</code>, then the copy of the DB cluster snapshot is encrypted with the same KMS key as the source DB cluster snapshot.</p> <p>If you copy an encrypted DB cluster snapshot that is shared from another Amazon account, then you must specify a value for <code>KmsKeyId</code>.</p> <p> KMS encryption keys are specific to the Amazon Region that they are created in, and you can't use encryption keys from one Amazon Region in another Amazon Region.</p> <p>You cannot encrypt an unencrypted DB cluster snapshot when you copy it. If you try to copy an unencrypted DB cluster snapshot and specify a value for the KmsKeyId parameter, an error is returned.</p>",
    ),
  ),
  'PreSignedUrl?': type(StringSchema).and(type('unknown').describe('Not currently supported.')),
  'CopyTags?': type(BooleanOptionalSchema).and(
    type('unknown').describe(
      'True to copy all tags from the source DB cluster snapshot to the target DB cluster snapshot, and otherwise false. The default is false.',
    ),
  ),
  'Tags?': type(TagListSchema).and(
    type('unknown').describe('The tags to assign to the new DB cluster snapshot copy.'),
  ),
})

export type CopyDBClusterSnapshotMessage = typeof CopyDBClusterSnapshotMessageSchema.infer

export const CopyDBParameterGroupMessageSchema = type({
  SourceDBParameterGroupIdentifier: type(StringSchema).and(
    type('unknown').describe(
      '<p>The identifier or ARN for the source DB parameter group. For information about creating an ARN, see <a href="https://docs.aws.amazon.com/neptune/latest/UserGuide/tagging.ARN.html#tagging.ARN.Constructing"> Constructing an Amazon Resource Name (ARN)</a>.</p> <p>Constraints:</p> <ul> <li> <p>Must specify a valid DB parameter group.</p> </li> <li> <p>Must specify a valid DB parameter group identifier, for example <code>my-db-param-group</code>, or a valid ARN.</p> </li> </ul>',
    ),
  ),
  TargetDBParameterGroupIdentifier: type(StringSchema).and(
    type('unknown').describe(
      '<p>The identifier for the copied DB parameter group.</p> <p>Constraints:</p> <ul> <li> <p>Cannot be null, empty, or blank.</p> </li> <li> <p>Must contain from 1 to 255 letters, numbers, or hyphens.</p> </li> <li> <p>First character must be a letter.</p> </li> <li> <p>Cannot end with a hyphen or contain two consecutive hyphens.</p> </li> </ul> <p>Example: <code>my-db-parameter-group</code> </p>',
    ),
  ),
  TargetDBParameterGroupDescription: type(StringSchema).and(
    type('unknown').describe('A description for the copied DB parameter group.'),
  ),
  'Tags?': type(TagListSchema).and(
    type('unknown').describe('The tags to be assigned to the copied DB parameter group.'),
  ),
})

export type CopyDBParameterGroupMessage = typeof CopyDBParameterGroupMessageSchema.infer

export const CreateDBClusterEndpointMessageSchema = type({
  DBClusterIdentifier: type(StringSchema).and(
    type('unknown').describe(
      'The DB cluster identifier of the DB cluster associated with the endpoint. This parameter is stored as a lowercase string.',
    ),
  ),
  DBClusterEndpointIdentifier: type(StringSchema).and(
    type('unknown').describe(
      'The identifier to use for the new endpoint. This parameter is stored as a lowercase string.',
    ),
  ),
  EndpointType: type(StringSchema).and(
    type('unknown').describe(
      'The type of the endpoint. One of: <code>READER</code>, <code>WRITER</code>, <code>ANY</code>.',
    ),
  ),
  'StaticMembers?': type(StringListSchema).and(
    type('unknown').describe(
      'List of DB instance identifiers that are part of the custom endpoint group.',
    ),
  ),
  'ExcludedMembers?': type(StringListSchema).and(
    type('unknown').describe(
      "List of DB instance identifiers that aren't part of the custom endpoint group. All other eligible instances are reachable through the custom endpoint. Only relevant if the list of static members is empty.",
    ),
  ),
  'Tags?': type(TagListSchema).and(
    type('unknown').describe('The tags to be assigned to the Amazon Neptune resource.'),
  ),
})

export type CreateDBClusterEndpointMessage = typeof CreateDBClusterEndpointMessageSchema.infer

export const VpcSecurityGroupIdListSchema = type(type(StringSchema).and('unknown')).array()

export type VpcSecurityGroupIdList = typeof VpcSecurityGroupIdListSchema.infer

export const ServerlessV2ScalingConfigurationSchema = type({
  'MinCapacity?': type(DoubleOptionalSchema).and(
    type('unknown').describe(
      'The minimum number of Neptune capacity units (NCUs) for a DB instance in a Neptune Serverless cluster. You can specify NCU values in half-step increments, such as 8, 8.5, 9, and so on.',
    ),
  ),
  'MaxCapacity?': type(DoubleOptionalSchema).and(
    type('unknown').describe(
      'The maximum number of Neptune capacity units (NCUs) for a DB instance in a Neptune Serverless cluster. You can specify NCU values in half-step increments, such as 40, 40.5, 41, and so on.',
    ),
  ),
}).describe(
  '<p>Contains the scaling configuration of a Neptune Serverless DB cluster.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/neptune/latest/userguide/neptune-serverless-using.html">Using Amazon Neptune Serverless</a> in the <i>Amazon Neptune User Guide</i>.</p>',
)

export type ServerlessV2ScalingConfiguration = typeof ServerlessV2ScalingConfigurationSchema.infer

export const CreateDBClusterMessageSchema = type({
  'AvailabilityZones?': type(AvailabilityZonesSchema).and(
    type('unknown').describe(
      'A list of EC2 Availability Zones that instances in the DB cluster can be created in.',
    ),
  ),
  'BackupRetentionPeriod?': type(IntegerOptionalSchema).and(
    type('unknown').describe(
      '<p>The number of days for which automated backups are retained. You must specify a minimum value of 1.</p> <p>Default: 1</p> <p>Constraints:</p> <ul> <li> <p>Must be a value from 1 to 35</p> </li> </ul>',
    ),
  ),
  'CharacterSetName?': type(StringSchema).and(
    type('unknown').describe(' <i>(Not supported by Neptune)</i> '),
  ),
  'CopyTagsToSnapshot?': type(BooleanOptionalSchema).and(
    type('unknown').describe(
      ' <i>If set to <code>true</code>, tags are copied to any snapshot of the DB cluster that is created.</i> ',
    ),
  ),
  'DatabaseName?': type(StringSchema).and(
    type('unknown').describe(
      'The name for your database of up to 64 alpha-numeric characters. If you do not provide a name, Amazon Neptune will not create a database in the DB cluster you are creating.',
    ),
  ),
  DBClusterIdentifier: type(StringSchema).and(
    type('unknown').describe(
      '<p>The DB cluster identifier. This parameter is stored as a lowercase string.</p> <p>Constraints:</p> <ul> <li> <p>Must contain from 1 to 63 letters, numbers, or hyphens.</p> </li> <li> <p>First character must be a letter.</p> </li> <li> <p>Cannot end with a hyphen or contain two consecutive hyphens.</p> </li> </ul> <p>Example: <code>my-cluster1</code> </p>',
    ),
  ),
  'DBClusterParameterGroupName?': type(StringSchema).and(
    type('unknown').describe(
      '<p> The name of the DB cluster parameter group to associate with this DB cluster. If this argument is omitted, the default is used.</p> <p>Constraints:</p> <ul> <li> <p>If supplied, must match the name of an existing DBClusterParameterGroup.</p> </li> </ul>',
    ),
  ),
  'VpcSecurityGroupIds?': type(VpcSecurityGroupIdListSchema).and(
    type('unknown').describe(
      'A list of EC2 VPC security groups to associate with this DB cluster.',
    ),
  ),
  'DBSubnetGroupName?': type(StringSchema).and(
    type('unknown').describe(
      '<p>A DB subnet group to associate with this DB cluster.</p> <p>Constraints: Must match the name of an existing DBSubnetGroup. Must not be default.</p> <p>Example: <code>mySubnetgroup</code> </p>',
    ),
  ),
  Engine: type(StringSchema).and(
    type('unknown').describe(
      '<p>The name of the database engine to be used for this DB cluster.</p> <p>Valid Values: <code>neptune</code> </p>',
    ),
  ),
  'EngineVersion?': type(StringSchema).and(
    type('unknown').describe(
      '<p>The version number of the database engine to use for the new DB cluster.</p> <p>Example: <code>1.0.2.1</code> </p>',
    ),
  ),
  'Port?': type(IntegerOptionalSchema).and(
    type('unknown').describe(
      '<p>The port number on which the instances in the DB cluster accept connections.</p> <p> Default: <code>8182</code> </p>',
    ),
  ),
  'MasterUsername?': type(StringSchema).and(type('unknown').describe('Not supported by Neptune.')),
  'MasterUserPassword?': type(StringSchema).and(
    type('unknown').describe('Not supported by Neptune.'),
  ),
  'OptionGroupName?': type(StringSchema).and(
    type('unknown').describe(' <i>(Not supported by Neptune)</i> '),
  ),
  'PreferredBackupWindow?': type(StringSchema).and(
    type('unknown').describe(
      '<p>The daily time range during which automated backups are created if automated backups are enabled using the <code>BackupRetentionPeriod</code> parameter.</p> <p>The default is a 30-minute window selected at random from an 8-hour block of time for each Amazon Region. To see the time blocks available, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/AdjustingTheMaintenanceWindow.html"> Adjusting the Preferred Maintenance Window</a> in the <i>Amazon Neptune User Guide.</i> </p> <p>Constraints:</p> <ul> <li> <p>Must be in the format <code>hh24:mi-hh24:mi</code>.</p> </li> <li> <p>Must be in Universal Coordinated Time (UTC).</p> </li> <li> <p>Must not conflict with the preferred maintenance window.</p> </li> <li> <p>Must be at least 30 minutes.</p> </li> </ul>',
    ),
  ),
  'PreferredMaintenanceWindow?': type(StringSchema).and(
    type('unknown').describe(
      '<p>The weekly time range during which system maintenance can occur, in Universal Coordinated Time (UTC).</p> <p>Format: <code>ddd:hh24:mi-ddd:hh24:mi</code> </p> <p>The default is a 30-minute window selected at random from an 8-hour block of time for each Amazon Region, occurring on a random day of the week. To see the time blocks available, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/AdjustingTheMaintenanceWindow.html"> Adjusting the Preferred Maintenance Window</a> in the <i>Amazon Neptune User Guide.</i> </p> <p>Valid Days: Mon, Tue, Wed, Thu, Fri, Sat, Sun.</p> <p>Constraints: Minimum 30-minute window.</p>',
    ),
  ),
  'ReplicationSourceIdentifier?': type(StringSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the source DB instance or DB cluster if this DB cluster is created as a Read Replica.',
    ),
  ),
  'Tags?': type(TagListSchema).and(
    type('unknown').describe('The tags to assign to the new DB cluster.'),
  ),
  'StorageEncrypted?': type(BooleanOptionalSchema).and(
    type('unknown').describe('Specifies whether the DB cluster is encrypted.'),
  ),
  'KmsKeyId?': type(StringSchema).and(
    type('unknown').describe(
      '<p>The Amazon KMS key identifier for an encrypted DB cluster.</p> <p>The KMS key identifier is the Amazon Resource Name (ARN) for the KMS encryption key. If you are creating a DB cluster with the same Amazon account that owns the KMS encryption key used to encrypt the new DB cluster, then you can use the KMS key alias instead of the ARN for the KMS encryption key.</p> <p>If an encryption key is not specified in <code>KmsKeyId</code>:</p> <ul> <li> <p>If <code>ReplicationSourceIdentifier</code> identifies an encrypted source, then Amazon Neptune will use the encryption key used to encrypt the source. Otherwise, Amazon Neptune will use your default encryption key.</p> </li> <li> <p>If the <code>StorageEncrypted</code> parameter is true and <code>ReplicationSourceIdentifier</code> is not specified, then Amazon Neptune will use your default encryption key.</p> </li> </ul> <p>Amazon KMS creates the default encryption key for your Amazon account. Your Amazon account has a different default encryption key for each Amazon Region.</p> <p>If you create a Read Replica of an encrypted DB cluster in another Amazon Region, you must set <code>KmsKeyId</code> to a KMS key ID that is valid in the destination Amazon Region. This key is used to encrypt the Read Replica in that Amazon Region.</p>',
    ),
  ),
  'PreSignedUrl?': type(StringSchema).and(
    type('unknown').describe('This parameter is not currently supported.'),
  ),
  'EnableIAMDatabaseAuthentication?': type(BooleanOptionalSchema).and(
    type('unknown').describe(
      '<p>If set to <code>true</code>, enables Amazon Identity and Access Management (IAM) authentication for the entire DB cluster (this cannot be set at an instance level).</p> <p>Default: <code>false</code>.</p>',
    ),
  ),
  'EnableCloudwatchLogsExports?': type(LogTypeListSchema).and(
    type('unknown').describe(
      'The list of log types that need to be enabled for exporting to CloudWatch Logs.',
    ),
  ),
  'DeletionProtection?': type(BooleanOptionalSchema).and(
    type('unknown').describe(
      "A value that indicates whether the DB cluster has deletion protection enabled. The database can't be deleted when deletion protection is enabled. By default, deletion protection is enabled.",
    ),
  ),
  'ServerlessV2ScalingConfiguration?': ServerlessV2ScalingConfigurationSchema,
  'GlobalClusterIdentifier?': type(GlobalClusterIdentifierSchema).and(
    type('unknown').describe(
      'The ID of the Neptune global database to which this new DB cluster should be added.',
    ),
  ),
})

export type CreateDBClusterMessage = typeof CreateDBClusterMessageSchema.infer

export const CreateDBClusterParameterGroupMessageSchema = type({
  DBClusterParameterGroupName: type(StringSchema).and(
    type('unknown').describe(
      '<p>The name of the DB cluster parameter group.</p> <p>Constraints:</p> <ul> <li> <p>Must match the name of an existing DBClusterParameterGroup.</p> </li> </ul> <note> <p>This value is stored as a lowercase string.</p> </note>',
    ),
  ),
  DBParameterGroupFamily: type(StringSchema).and(
    type('unknown').describe(
      'The DB cluster parameter group family name. A DB cluster parameter group can be associated with one and only one DB cluster parameter group family, and can be applied only to a DB cluster running a database engine and engine version compatible with that DB cluster parameter group family.',
    ),
  ),
  Description: type(StringSchema).and(
    type('unknown').describe('The description for the DB cluster parameter group.'),
  ),
  'Tags?': type(TagListSchema).and(
    type('unknown').describe('The tags to be assigned to the new DB cluster parameter group.'),
  ),
})

export type CreateDBClusterParameterGroupMessage =
  typeof CreateDBClusterParameterGroupMessageSchema.infer

export const CreateDBClusterSnapshotMessageSchema = type({
  DBClusterSnapshotIdentifier: type(StringSchema).and(
    type('unknown').describe(
      '<p>The identifier of the DB cluster snapshot. This parameter is stored as a lowercase string.</p> <p>Constraints:</p> <ul> <li> <p>Must contain from 1 to 63 letters, numbers, or hyphens.</p> </li> <li> <p>First character must be a letter.</p> </li> <li> <p>Cannot end with a hyphen or contain two consecutive hyphens.</p> </li> </ul> <p>Example: <code>my-cluster1-snapshot1</code> </p>',
    ),
  ),
  DBClusterIdentifier: type(StringSchema).and(
    type('unknown').describe(
      '<p>The identifier of the DB cluster to create a snapshot for. This parameter is not case-sensitive.</p> <p>Constraints:</p> <ul> <li> <p>Must match the identifier of an existing DBCluster.</p> </li> </ul> <p>Example: <code>my-cluster1</code> </p>',
    ),
  ),
  'Tags?': type(TagListSchema).and(
    type('unknown').describe('The tags to be assigned to the DB cluster snapshot.'),
  ),
})

export type CreateDBClusterSnapshotMessage = typeof CreateDBClusterSnapshotMessageSchema.infer

export const DBSecurityGroupNameListSchema = type(type(StringSchema).and('unknown')).array()

export type DBSecurityGroupNameList = typeof DBSecurityGroupNameListSchema.infer

export const CreateDBInstanceMessageSchema = type({
  'DBName?': type(StringSchema).and(type('unknown').describe('Not supported.')),
  DBInstanceIdentifier: type(StringSchema).and(
    type('unknown').describe(
      '<p>The DB instance identifier. This parameter is stored as a lowercase string.</p> <p>Constraints:</p> <ul> <li> <p>Must contain from 1 to 63 letters, numbers, or hyphens.</p> </li> <li> <p>First character must be a letter.</p> </li> <li> <p>Cannot end with a hyphen or contain two consecutive hyphens.</p> </li> </ul> <p>Example: <code>mydbinstance</code> </p>',
    ),
  ),
  'AllocatedStorage?': type(IntegerOptionalSchema).and(
    type('unknown').describe('Not supported by Neptune.'),
  ),
  DBInstanceClass: type(StringSchema).and(
    type('unknown').describe(
      'The compute and memory capacity of the DB instance, for example, <code>db.m4.large</code>. Not all DB instance classes are available in all Amazon Regions.',
    ),
  ),
  Engine: type(StringSchema).and(
    type('unknown').describe(
      '<p>The name of the database engine to be used for this instance.</p> <p>Valid Values: <code>neptune</code> </p>',
    ),
  ),
  'MasterUsername?': type(StringSchema).and(type('unknown').describe('Not supported by Neptune.')),
  'MasterUserPassword?': type(StringSchema).and(
    type('unknown').describe('Not supported by Neptune.'),
  ),
  'DBSecurityGroups?': type(DBSecurityGroupNameListSchema).and(
    type('unknown').describe(
      '<p>A list of DB security groups to associate with this DB instance.</p> <p>Default: The default DB security group for the database engine.</p>',
    ),
  ),
  'VpcSecurityGroupIds?': type(VpcSecurityGroupIdListSchema).and(
    type('unknown').describe(
      "<p>A list of EC2 VPC security groups to associate with this DB instance.</p> <p>Not applicable. The associated list of EC2 VPC security groups is managed by the DB cluster. For more information, see <a>CreateDBCluster</a>.</p> <p>Default: The default EC2 VPC security group for the DB subnet group's VPC.</p>",
    ),
  ),
  'AvailabilityZone?': type(StringSchema).and(
    type('unknown').describe(
      "<p> The EC2 Availability Zone that the DB instance is created in</p> <p>Default: A random, system-chosen Availability Zone in the endpoint's Amazon Region.</p> <p> Example: <code>us-east-1d</code> </p> <p> Constraint: The AvailabilityZone parameter can't be specified if the MultiAZ parameter is set to <code>true</code>. The specified Availability Zone must be in the same Amazon Region as the current endpoint.</p>",
    ),
  ),
  'DBSubnetGroupName?': type(StringSchema).and(
    type('unknown').describe(
      '<p>A DB subnet group to associate with this DB instance.</p> <p>If there is no DB subnet group, then it is a non-VPC DB instance.</p>',
    ),
  ),
  'PreferredMaintenanceWindow?': type(StringSchema).and(
    type('unknown').describe(
      '<p>The time range each week during which system maintenance can occur, in Universal Coordinated Time (UTC).</p> <p> Format: <code>ddd:hh24:mi-ddd:hh24:mi</code> </p> <p>The default is a 30-minute window selected at random from an 8-hour block of time for each Amazon Region, occurring on a random day of the week.</p> <p>Valid Days: Mon, Tue, Wed, Thu, Fri, Sat, Sun.</p> <p>Constraints: Minimum 30-minute window.</p>',
    ),
  ),
  'DBParameterGroupName?': type(StringSchema).and(
    type('unknown').describe(
      '<p>The name of the DB parameter group to associate with this DB instance. If this argument is omitted, the default DBParameterGroup for the specified engine is used.</p> <p>Constraints:</p> <ul> <li> <p>Must be 1 to 255 letters, numbers, or hyphens.</p> </li> <li> <p>First character must be a letter</p> </li> <li> <p>Cannot end with a hyphen or contain two consecutive hyphens</p> </li> </ul>',
    ),
  ),
  'BackupRetentionPeriod?': type(IntegerOptionalSchema).and(
    type('unknown').describe(
      '<p>The number of days for which automated backups are retained.</p> <p>Not applicable. The retention period for automated backups is managed by the DB cluster. For more information, see <a>CreateDBCluster</a>.</p> <p>Default: 1</p> <p>Constraints:</p> <ul> <li> <p>Must be a value from 0 to 35</p> </li> <li> <p>Cannot be set to 0 if the DB instance is a source to Read Replicas</p> </li> </ul>',
    ),
  ),
  'PreferredBackupWindow?': type(StringSchema).and(
    type('unknown').describe(
      '<p> The daily time range during which automated backups are created.</p> <p>Not applicable. The daily time range for creating automated backups is managed by the DB cluster. For more information, see <a>CreateDBCluster</a>.</p>',
    ),
  ),
  'Port?': type(IntegerOptionalSchema).and(
    type('unknown').describe(
      '<p>The port number on which the database accepts connections.</p> <p>Not applicable. The port is managed by the DB cluster. For more information, see <a>CreateDBCluster</a>.</p> <p> Default: <code>8182</code> </p> <p>Type: Integer</p>',
    ),
  ),
  'MultiAZ?': type(BooleanOptionalSchema).and(
    type('unknown').describe(
      "Specifies if the DB instance is a Multi-AZ deployment. You can't set the AvailabilityZone parameter if the MultiAZ parameter is set to true.",
    ),
  ),
  'EngineVersion?': type(StringSchema).and(
    type('unknown').describe(
      'The version number of the database engine to use. Currently, setting this parameter has no effect.',
    ),
  ),
  'AutoMinorVersionUpgrade?': type(BooleanOptionalSchema).and(
    type('unknown').describe(
      '<p>Indicates that minor engine upgrades are applied automatically to the DB instance during the maintenance window.</p> <p>Default: <code>true</code> </p>',
    ),
  ),
  'LicenseModel?': type(StringSchema).and(
    type('unknown').describe(
      '<p>License model information for this DB instance.</p> <p> Valid values: <code>license-included</code> | <code>bring-your-own-license</code> | <code>general-public-license</code> </p>',
    ),
  ),
  'Iops?': type(IntegerOptionalSchema).and(
    type('unknown').describe(
      'The amount of Provisioned IOPS (input/output operations per second) to be initially allocated for the DB instance.',
    ),
  ),
  'OptionGroupName?': type(StringSchema).and(
    type('unknown').describe(' <i>(Not supported by Neptune)</i> '),
  ),
  'CharacterSetName?': type(StringSchema).and(
    type('unknown').describe(' <i>(Not supported by Neptune)</i> '),
  ),
  'PubliclyAccessible?': type(BooleanOptionalSchema).and(
    type('unknown').describe('This flag should no longer be used.'),
  ),
  'Tags?': type(TagListSchema).and(
    type('unknown').describe('The tags to assign to the new instance.'),
  ),
  DBClusterIdentifier: type(StringSchema).and(
    type('unknown').describe(
      '<p>The identifier of the DB cluster that the instance will belong to.</p> <p>For information on creating a DB cluster, see <a>CreateDBCluster</a>.</p> <p>Type: String</p>',
    ),
  ),
  'StorageType?': type(StringSchema).and(
    type('unknown').describe(
      '<p>Specifies the storage type to be associated with the DB instance.</p> <p>Not applicable. Storage is managed by the DB Cluster.</p>',
    ),
  ),
  'TdeCredentialArn?': type(StringSchema).and(
    type('unknown').describe(
      'The ARN from the key store with which to associate the instance for TDE encryption.',
    ),
  ),
  'TdeCredentialPassword?': type(StringSchema).and(
    type('unknown').describe(
      'The password for the given ARN from the key store in order to access the device.',
    ),
  ),
  'StorageEncrypted?': type(BooleanOptionalSchema).and(
    type('unknown').describe(
      '<p>Specifies whether the DB instance is encrypted.</p> <p>Not applicable. The encryption for DB instances is managed by the DB cluster. For more information, see <a>CreateDBCluster</a>.</p> <p>Default: false</p>',
    ),
  ),
  'KmsKeyId?': type(StringSchema).and(
    type('unknown').describe(
      '<p>The Amazon KMS key identifier for an encrypted DB instance.</p> <p>The KMS key identifier is the Amazon Resource Name (ARN) for the KMS encryption key. If you are creating a DB instance with the same Amazon account that owns the KMS encryption key used to encrypt the new DB instance, then you can use the KMS key alias instead of the ARN for the KM encryption key.</p> <p>Not applicable. The KMS key identifier is managed by the DB cluster. For more information, see <a>CreateDBCluster</a>.</p> <p>If the <code>StorageEncrypted</code> parameter is true, and you do not specify a value for the <code>KmsKeyId</code> parameter, then Amazon Neptune will use your default encryption key. Amazon KMS creates the default encryption key for your Amazon account. Your Amazon account has a different default encryption key for each Amazon Region.</p>',
    ),
  ),
  'Domain?': type(StringSchema).and(
    type('unknown').describe('Specify the Active Directory Domain to create the instance in.'),
  ),
  'CopyTagsToSnapshot?': type(BooleanOptionalSchema).and(
    type('unknown').describe(
      'True to copy all tags from the DB instance to snapshots of the DB instance, and otherwise false. The default is false.',
    ),
  ),
  'MonitoringInterval?': type(IntegerOptionalSchema).and(
    type('unknown').describe(
      '<p>The interval, in seconds, between points when Enhanced Monitoring metrics are collected for the DB instance. To disable collecting Enhanced Monitoring metrics, specify 0. The default is 0.</p> <p>If <code>MonitoringRoleArn</code> is specified, then you must also set <code>MonitoringInterval</code> to a value other than 0.</p> <p>Valid Values: <code>0, 1, 5, 10, 15, 30, 60</code> </p>',
    ),
  ),
  'MonitoringRoleArn?': type(StringSchema).and(
    type('unknown').describe(
      '<p>The ARN for the IAM role that permits Neptune to send enhanced monitoring metrics to Amazon CloudWatch Logs. For example, <code>arn:aws:iam:123456789012:role/emaccess</code>.</p> <p>If <code>MonitoringInterval</code> is set to a value other than 0, then you must supply a <code>MonitoringRoleArn</code> value.</p>',
    ),
  ),
  'DomainIAMRoleName?': type(StringSchema).and(
    type('unknown').describe(
      'Specify the name of the IAM role to be used when making API calls to the Directory Service.',
    ),
  ),
  'PromotionTier?': type(IntegerOptionalSchema).and(
    type('unknown').describe(
      '<p>A value that specifies the order in which an Read Replica is promoted to the primary instance after a failure of the existing primary instance. </p> <p>Default: 1</p> <p>Valid Values: 0 - 15</p>',
    ),
  ),
  'Timezone?': type(StringSchema).and(
    type('unknown').describe('The time zone of the DB instance.'),
  ),
  'EnableIAMDatabaseAuthentication?': type(BooleanOptionalSchema).and(
    type('unknown').describe('Not supported by Neptune (ignored).'),
  ),
  'EnablePerformanceInsights?': type(BooleanOptionalSchema).and(
    type('unknown').describe(' <i>(Not supported by Neptune)</i> '),
  ),
  'PerformanceInsightsKMSKeyId?': type(StringSchema).and(
    type('unknown').describe(' <i>(Not supported by Neptune)</i> '),
  ),
  'EnableCloudwatchLogsExports?': type(LogTypeListSchema).and(
    type('unknown').describe(
      'The list of log types that need to be enabled for exporting to CloudWatch Logs.',
    ),
  ),
  'DeletionProtection?': type(BooleanOptionalSchema).and(
    type('unknown').describe(
      '<p>A value that indicates whether the DB instance has deletion protection enabled. The database can\'t be deleted when deletion protection is enabled. By default, deletion protection is disabled. See <a href="https://docs.aws.amazon.com/neptune/latest/userguide/manage-console-instances-delete.html">Deleting a DB Instance</a>.</p> <p>DB instances in a DB cluster can be deleted even when deletion protection is enabled in their parent DB cluster.</p>',
    ),
  ),
})

export type CreateDBInstanceMessage = typeof CreateDBInstanceMessageSchema.infer

export const CreateDBParameterGroupMessageSchema = type({
  DBParameterGroupName: type(StringSchema).and(
    type('unknown').describe(
      '<p>The name of the DB parameter group.</p> <p>Constraints:</p> <ul> <li> <p>Must be 1 to 255 letters, numbers, or hyphens.</p> </li> <li> <p>First character must be a letter</p> </li> <li> <p>Cannot end with a hyphen or contain two consecutive hyphens</p> </li> </ul> <note> <p>This value is stored as a lowercase string.</p> </note>',
    ),
  ),
  DBParameterGroupFamily: type(StringSchema).and(
    type('unknown').describe(
      'The DB parameter group family name. A DB parameter group can be associated with one and only one DB parameter group family, and can be applied only to a DB instance running a database engine and engine version compatible with that DB parameter group family.',
    ),
  ),
  Description: type(StringSchema).and(
    type('unknown').describe('The description for the DB parameter group.'),
  ),
  'Tags?': type(TagListSchema).and(
    type('unknown').describe('The tags to be assigned to the new DB parameter group.'),
  ),
})

export type CreateDBParameterGroupMessage = typeof CreateDBParameterGroupMessageSchema.infer

export const SubnetIdentifierListSchema = type(type(StringSchema).and('unknown')).array()

export type SubnetIdentifierList = typeof SubnetIdentifierListSchema.infer

export const CreateDBSubnetGroupMessageSchema = type({
  DBSubnetGroupName: type(StringSchema).and(
    type('unknown').describe(
      '<p>The name for the DB subnet group. This value is stored as a lowercase string.</p> <p>Constraints: Must contain no more than 255 letters, numbers, periods, underscores, spaces, or hyphens. Must not be default.</p> <p>Example: <code>mySubnetgroup</code> </p>',
    ),
  ),
  DBSubnetGroupDescription: type(StringSchema).and(
    type('unknown').describe('The description for the DB subnet group.'),
  ),
  SubnetIds: type(SubnetIdentifierListSchema).and(
    type('unknown').describe('The EC2 Subnet IDs for the DB subnet group.'),
  ),
  'Tags?': type(TagListSchema).and(
    type('unknown').describe('The tags to be assigned to the new DB subnet group.'),
  ),
})

export type CreateDBSubnetGroupMessage = typeof CreateDBSubnetGroupMessageSchema.infer

export const CreateEventSubscriptionMessageSchema = type({
  SubscriptionName: type(StringSchema).and(
    type('unknown').describe(
      '<p>The name of the subscription.</p> <p>Constraints: The name must be less than 255 characters.</p>',
    ),
  ),
  SnsTopicArn: type(StringSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the SNS topic created for event notification. The ARN is created by Amazon SNS when you create a topic and subscribe to it.',
    ),
  ),
  'SourceType?': type(StringSchema).and(
    type('unknown').describe(
      '<p>The type of source that is generating the events. For example, if you want to be notified of events generated by a DB instance, you would set this parameter to db-instance. if this value is not specified, all events are returned.</p> <p>Valid values: <code>db-instance</code> | <code>db-cluster</code> | <code>db-parameter-group</code> | <code>db-security-group</code> | <code>db-snapshot</code> | <code>db-cluster-snapshot</code> </p>',
    ),
  ),
  'EventCategories?': type(EventCategoriesListSchema).and(
    type('unknown').describe(
      ' A list of event categories for a SourceType that you want to subscribe to. You can see a list of the categories for a given SourceType by using the <b>DescribeEventCategories</b> action.',
    ),
  ),
  'SourceIds?': type(SourceIdsListSchema).and(
    type('unknown').describe(
      "<p>The list of identifiers of the event sources for which events are returned. If not specified, then all sources are included in the response. An identifier must begin with a letter and must contain only ASCII letters, digits, and hyphens; it can't end with a hyphen or contain two consecutive hyphens.</p> <p>Constraints:</p> <ul> <li> <p>If SourceIds are supplied, SourceType must also be provided.</p> </li> <li> <p>If the source type is a DB instance, then a <code>DBInstanceIdentifier</code> must be supplied.</p> </li> <li> <p>If the source type is a DB security group, a <code>DBSecurityGroupName</code> must be supplied.</p> </li> <li> <p>If the source type is a DB parameter group, a <code>DBParameterGroupName</code> must be supplied.</p> </li> <li> <p>If the source type is a DB snapshot, a <code>DBSnapshotIdentifier</code> must be supplied.</p> </li> </ul>",
    ),
  ),
  'Enabled?': type(BooleanOptionalSchema).and(
    type('unknown').describe(
      ' A Boolean value; set to <b>true</b> to activate the subscription, set to <b>false</b> to create the subscription but not active it.',
    ),
  ),
  'Tags?': type(TagListSchema).and(
    type('unknown').describe('The tags to be applied to the new event subscription.'),
  ),
})

export type CreateEventSubscriptionMessage = typeof CreateEventSubscriptionMessageSchema.infer

export const CreateGlobalClusterMessageSchema = type({
  GlobalClusterIdentifier: type(GlobalClusterIdentifierSchema).and(
    type('unknown').describe('The cluster identifier of the new global database cluster.'),
  ),
  'SourceDBClusterIdentifier?': type(StringSchema).and(
    type('unknown').describe(
      '(<i>Optional</i>) The Amazon Resource Name (ARN) of an existing Neptune DB cluster to use as the primary cluster of the new global database.',
    ),
  ),
  'Engine?': type(StringSchema).and(
    type('unknown').describe(
      '<p>The name of the database engine to be used in the global database.</p> <p>Valid values: <code>neptune</code> </p>',
    ),
  ),
  'EngineVersion?': type(StringSchema).and(
    type('unknown').describe(
      '<p>The Neptune engine version to be used by the global database.</p> <p>Valid values: <code>1.2.0.0</code> or above.</p>',
    ),
  ),
  'DeletionProtection?': type(BooleanOptionalSchema).and(
    type('unknown').describe(
      "The deletion protection setting for the new global database. The global database can't be deleted when deletion protection is enabled.",
    ),
  ),
  'StorageEncrypted?': type(BooleanOptionalSchema).and(
    type('unknown').describe('The storage encryption setting for the new global database cluster.'),
  ),
})

export type CreateGlobalClusterMessage = typeof CreateGlobalClusterMessageSchema.infer

export const DeleteDBClusterEndpointMessageSchema = type({
  DBClusterEndpointIdentifier: type(StringSchema).and(
    type('unknown').describe(
      'The identifier associated with the custom endpoint. This parameter is stored as a lowercase string.',
    ),
  ),
})

export type DeleteDBClusterEndpointMessage = typeof DeleteDBClusterEndpointMessageSchema.infer

export const DeleteDBClusterMessageSchema = type({
  DBClusterIdentifier: type(StringSchema).and(
    type('unknown').describe(
      "<p>The DB cluster identifier for the DB cluster to be deleted. This parameter isn't case-sensitive.</p> <p>Constraints:</p> <ul> <li> <p>Must match an existing DBClusterIdentifier.</p> </li> </ul>",
    ),
  ),
  'SkipFinalSnapshot?': type(BooleanSchema).and(
    type('unknown').describe(
      '<p> Determines whether a final DB cluster snapshot is created before the DB cluster is deleted. If <code>true</code> is specified, no DB cluster snapshot is created. If <code>false</code> is specified, a DB cluster snapshot is created before the DB cluster is deleted.</p> <note> <p>You must specify a <code>FinalDBSnapshotIdentifier</code> parameter if <code>SkipFinalSnapshot</code> is <code>false</code>.</p> </note> <p>Default: <code>false</code> </p>',
    ),
  ),
  'FinalDBSnapshotIdentifier?': type(StringSchema).and(
    type('unknown').describe(
      '<p> The DB cluster snapshot identifier of the new DB cluster snapshot created when <code>SkipFinalSnapshot</code> is set to <code>false</code>.</p> <note> <p> Specifying this parameter and also setting the <code>SkipFinalShapshot</code> parameter to true results in an error.</p> </note> <p>Constraints:</p> <ul> <li> <p>Must be 1 to 255 letters, numbers, or hyphens.</p> </li> <li> <p>First character must be a letter</p> </li> <li> <p>Cannot end with a hyphen or contain two consecutive hyphens</p> </li> </ul>',
    ),
  ),
})

export type DeleteDBClusterMessage = typeof DeleteDBClusterMessageSchema.infer

export const DeleteDBClusterParameterGroupMessageSchema = type({
  DBClusterParameterGroupName: type(StringSchema).and(
    type('unknown').describe(
      "<p>The name of the DB cluster parameter group.</p> <p>Constraints:</p> <ul> <li> <p>Must be the name of an existing DB cluster parameter group.</p> </li> <li> <p>You can't delete a default DB cluster parameter group.</p> </li> <li> <p>Cannot be associated with any DB clusters.</p> </li> </ul>",
    ),
  ),
})

export type DeleteDBClusterParameterGroupMessage =
  typeof DeleteDBClusterParameterGroupMessageSchema.infer

export const DeleteDBClusterSnapshotMessageSchema = type({
  DBClusterSnapshotIdentifier: type(StringSchema).and(
    type('unknown').describe(
      '<p>The identifier of the DB cluster snapshot to delete.</p> <p>Constraints: Must be the name of an existing DB cluster snapshot in the <code>available</code> state.</p>',
    ),
  ),
})

export type DeleteDBClusterSnapshotMessage = typeof DeleteDBClusterSnapshotMessageSchema.infer

export const DeleteDBInstanceMessageSchema = type({
  DBInstanceIdentifier: type(StringSchema).and(
    type('unknown').describe(
      "<p>The DB instance identifier for the DB instance to be deleted. This parameter isn't case-sensitive.</p> <p>Constraints:</p> <ul> <li> <p>Must match the name of an existing DB instance.</p> </li> </ul>",
    ),
  ),
  'SkipFinalSnapshot?': type(BooleanSchema).and(
    type('unknown').describe(
      "<p> Determines whether a final DB snapshot is created before the DB instance is deleted. If <code>true</code> is specified, no DBSnapshot is created. If <code>false</code> is specified, a DB snapshot is created before the DB instance is deleted.</p> <p>Note that when a DB instance is in a failure state and has a status of 'failed', 'incompatible-restore', or 'incompatible-network', it can only be deleted when the SkipFinalSnapshot parameter is set to \"true\".</p> <p>Specify <code>true</code> when deleting a Read Replica.</p> <note> <p>The FinalDBSnapshotIdentifier parameter must be specified if SkipFinalSnapshot is <code>false</code>.</p> </note> <p>Default: <code>false</code> </p>",
    ),
  ),
  'FinalDBSnapshotIdentifier?': type(StringSchema).and(
    type('unknown').describe(
      '<p> The DBSnapshotIdentifier of the new DBSnapshot created when SkipFinalSnapshot is set to <code>false</code>.</p> <note> <p>Specifying this parameter and also setting the SkipFinalShapshot parameter to true results in an error.</p> </note> <p>Constraints:</p> <ul> <li> <p>Must be 1 to 255 letters or numbers.</p> </li> <li> <p>First character must be a letter</p> </li> <li> <p>Cannot end with a hyphen or contain two consecutive hyphens</p> </li> <li> <p>Cannot be specified when deleting a Read Replica.</p> </li> </ul>',
    ),
  ),
})

export type DeleteDBInstanceMessage = typeof DeleteDBInstanceMessageSchema.infer

export const DeleteDBParameterGroupMessageSchema = type({
  DBParameterGroupName: type(StringSchema).and(
    type('unknown').describe(
      "<p>The name of the DB parameter group.</p> <p>Constraints:</p> <ul> <li> <p>Must be the name of an existing DB parameter group</p> </li> <li> <p>You can't delete a default DB parameter group</p> </li> <li> <p>Cannot be associated with any DB instances</p> </li> </ul>",
    ),
  ),
})

export type DeleteDBParameterGroupMessage = typeof DeleteDBParameterGroupMessageSchema.infer

export const DeleteDBSubnetGroupMessageSchema = type({
  DBSubnetGroupName: type(StringSchema).and(
    type('unknown').describe(
      "<p>The name of the database subnet group to delete.</p> <note> <p>You can't delete the default subnet group.</p> </note> <p>Constraints:</p> <p>Constraints: Must match the name of an existing DBSubnetGroup. Must not be default.</p> <p>Example: <code>mySubnetgroup</code> </p>",
    ),
  ),
})

export type DeleteDBSubnetGroupMessage = typeof DeleteDBSubnetGroupMessageSchema.infer

export const DeleteEventSubscriptionMessageSchema = type({
  SubscriptionName: type(StringSchema).and(
    type('unknown').describe('The name of the event notification subscription you want to delete.'),
  ),
})

export type DeleteEventSubscriptionMessage = typeof DeleteEventSubscriptionMessageSchema.infer

export const DeleteGlobalClusterMessageSchema = type({
  GlobalClusterIdentifier: type(GlobalClusterIdentifierSchema).and(
    type('unknown').describe(
      'The cluster identifier of the global database cluster being deleted.',
    ),
  ),
})

export type DeleteGlobalClusterMessage = typeof DeleteGlobalClusterMessageSchema.infer

export const FilterListSchema = type(type(FilterSchema).and('unknown')).array()

export type FilterList = typeof FilterListSchema.infer

export const DescribeDBClusterEndpointsMessageSchema = type({
  'DBClusterIdentifier?': type(StringSchema).and(
    type('unknown').describe(
      'The DB cluster identifier of the DB cluster associated with the endpoint. This parameter is stored as a lowercase string.',
    ),
  ),
  'DBClusterEndpointIdentifier?': type(StringSchema).and(
    type('unknown').describe(
      'The identifier of the endpoint to describe. This parameter is stored as a lowercase string.',
    ),
  ),
  'Filters?': type(FilterListSchema).and(
    type('unknown').describe(
      'A set of name-value pairs that define which endpoints to include in the output. The filters are specified as name-value pairs, in the format <code>Name=<i>endpoint_type</i>,Values=<i>endpoint_type1</i>,<i>endpoint_type2</i>,...</code>. <code>Name</code> can be one of: <code>db-cluster-endpoint-type</code>, <code>db-cluster-endpoint-custom-type</code>, <code>db-cluster-endpoint-id</code>, <code>db-cluster-endpoint-status</code>. <code>Values</code> for the <code> db-cluster-endpoint-type</code> filter can be one or more of: <code>reader</code>, <code>writer</code>, <code>custom</code>. <code>Values</code> for the <code>db-cluster-endpoint-custom-type</code> filter can be one or more of: <code>reader</code>, <code>any</code>. <code>Values</code> for the <code>db-cluster-endpoint-status</code> filter can be one or more of: <code>available</code>, <code>creating</code>, <code>deleting</code>, <code>inactive</code>, <code>modifying</code>. ',
    ),
  ),
  'MaxRecords?': type(IntegerOptionalSchema).and(
    type('unknown').describe(
      '<p>The maximum number of records to include in the response. If more records exist than the specified <code>MaxRecords</code> value, a pagination token called a marker is included in the response so you can retrieve the remaining results. </p> <p>Default: 100</p> <p>Constraints: Minimum 20, maximum 100.</p>',
    ),
  ),
  'Marker?': type(StringSchema).and(
    type('unknown').describe(
      ' An optional pagination token provided by a previous <code>DescribeDBClusterEndpoints</code> request. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code>. ',
    ),
  ),
})

export type DescribeDBClusterEndpointsMessage = typeof DescribeDBClusterEndpointsMessageSchema.infer

export const DescribeDBClusterParameterGroupsMessageSchema = type({
  'DBClusterParameterGroupName?': type(StringSchema).and(
    type('unknown').describe(
      '<p>The name of a specific DB cluster parameter group to return details for.</p> <p>Constraints:</p> <ul> <li> <p>If supplied, must match the name of an existing DBClusterParameterGroup.</p> </li> </ul>',
    ),
  ),
  'Filters?': type(FilterListSchema).and(
    type('unknown').describe('This parameter is not currently supported.'),
  ),
  'MaxRecords?': type(IntegerOptionalSchema).and(
    type('unknown').describe(
      '<p> The maximum number of records to include in the response. If more records exist than the specified <code>MaxRecords</code> value, a pagination token called a marker is included in the response so that the remaining results can be retrieved.</p> <p>Default: 100</p> <p>Constraints: Minimum 20, maximum 100.</p>',
    ),
  ),
  'Marker?': type(StringSchema).and(
    type('unknown').describe(
      ' An optional pagination token provided by a previous <code>DescribeDBClusterParameterGroups</code> request. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code>.',
    ),
  ),
})

export type DescribeDBClusterParameterGroupsMessage =
  typeof DescribeDBClusterParameterGroupsMessageSchema.infer

export const DescribeDBClusterParametersMessageSchema = type({
  DBClusterParameterGroupName: type(StringSchema).and(
    type('unknown').describe(
      '<p>The name of a specific DB cluster parameter group to return parameter details for.</p> <p>Constraints:</p> <ul> <li> <p>If supplied, must match the name of an existing DBClusterParameterGroup.</p> </li> </ul>',
    ),
  ),
  'Source?': type(StringSchema).and(
    type('unknown').describe(
      ' A value that indicates to return only parameters for a specific source. Parameter sources can be <code>engine</code>, <code>service</code>, or <code>customer</code>.',
    ),
  ),
  'Filters?': type(FilterListSchema).and(
    type('unknown').describe('This parameter is not currently supported.'),
  ),
  'MaxRecords?': type(IntegerOptionalSchema).and(
    type('unknown').describe(
      '<p> The maximum number of records to include in the response. If more records exist than the specified <code>MaxRecords</code> value, a pagination token called a marker is included in the response so that the remaining results can be retrieved.</p> <p>Default: 100</p> <p>Constraints: Minimum 20, maximum 100.</p>',
    ),
  ),
  'Marker?': type(StringSchema).and(
    type('unknown').describe(
      ' An optional pagination token provided by a previous <code>DescribeDBClusterParameters</code> request. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code>. ',
    ),
  ),
})

export type DescribeDBClusterParametersMessage =
  typeof DescribeDBClusterParametersMessageSchema.infer

export const DescribeDBClusterSnapshotAttributesMessageSchema = type({
  DBClusterSnapshotIdentifier: type(StringSchema).and(
    type('unknown').describe(
      'The identifier for the DB cluster snapshot to describe the attributes for.',
    ),
  ),
})

export type DescribeDBClusterSnapshotAttributesMessage =
  typeof DescribeDBClusterSnapshotAttributesMessageSchema.infer

export const DescribeDBClusterSnapshotsMessageSchema = type({
  'DBClusterIdentifier?': type(StringSchema).and(
    type('unknown').describe(
      "<p>The ID of the DB cluster to retrieve the list of DB cluster snapshots for. This parameter can't be used in conjunction with the <code>DBClusterSnapshotIdentifier</code> parameter. This parameter is not case-sensitive.</p> <p>Constraints:</p> <ul> <li> <p>If supplied, must match the identifier of an existing DBCluster.</p> </li> </ul>",
    ),
  ),
  'DBClusterSnapshotIdentifier?': type(StringSchema).and(
    type('unknown').describe(
      "<p>A specific DB cluster snapshot identifier to describe. This parameter can't be used in conjunction with the <code>DBClusterIdentifier</code> parameter. This value is stored as a lowercase string.</p> <p>Constraints:</p> <ul> <li> <p>If supplied, must match the identifier of an existing DBClusterSnapshot.</p> </li> <li> <p>If this identifier is for an automated snapshot, the <code>SnapshotType</code> parameter must also be specified.</p> </li> </ul>",
    ),
  ),
  'SnapshotType?': type(StringSchema).and(
    type('unknown').describe(
      "<p>The type of DB cluster snapshots to be returned. You can specify one of the following values:</p> <ul> <li> <p> <code>automated</code> - Return all DB cluster snapshots that have been automatically taken by Amazon Neptune for my Amazon account.</p> </li> <li> <p> <code>manual</code> - Return all DB cluster snapshots that have been taken by my Amazon account.</p> </li> <li> <p> <code>shared</code> - Return all manual DB cluster snapshots that have been shared to my Amazon account.</p> </li> <li> <p> <code>public</code> - Return all DB cluster snapshots that have been marked as public.</p> </li> </ul> <p>If you don't specify a <code>SnapshotType</code> value, then both automated and manual DB cluster snapshots are returned. You can include shared DB cluster snapshots with these results by setting the <code>IncludeShared</code> parameter to <code>true</code>. You can include public DB cluster snapshots with these results by setting the <code>IncludePublic</code> parameter to <code>true</code>.</p> <p>The <code>IncludeShared</code> and <code>IncludePublic</code> parameters don't apply for <code>SnapshotType</code> values of <code>manual</code> or <code>automated</code>. The <code>IncludePublic</code> parameter doesn't apply when <code>SnapshotType</code> is set to <code>shared</code>. The <code>IncludeShared</code> parameter doesn't apply when <code>SnapshotType</code> is set to <code>public</code>.</p>",
    ),
  ),
  'Filters?': type(FilterListSchema).and(
    type('unknown').describe('This parameter is not currently supported.'),
  ),
  'MaxRecords?': type(IntegerOptionalSchema).and(
    type('unknown').describe(
      '<p>The maximum number of records to include in the response. If more records exist than the specified <code>MaxRecords</code> value, a pagination token called a marker is included in the response so that the remaining results can be retrieved.</p> <p>Default: 100</p> <p>Constraints: Minimum 20, maximum 100.</p>',
    ),
  ),
  'Marker?': type(StringSchema).and(
    type('unknown').describe(
      'An optional pagination token provided by a previous <code>DescribeDBClusterSnapshots</code> request. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code>. ',
    ),
  ),
  'IncludeShared?': type(BooleanSchema).and(
    type('unknown').describe(
      '<p>True to include shared manual DB cluster snapshots from other Amazon accounts that this Amazon account has been given permission to copy or restore, and otherwise false. The default is <code>false</code>.</p> <p>You can give an Amazon account permission to restore a manual DB cluster snapshot from another Amazon account by the <a>ModifyDBClusterSnapshotAttribute</a> API action.</p>',
    ),
  ),
  'IncludePublic?': type(BooleanSchema).and(
    type('unknown').describe(
      '<p>True to include manual DB cluster snapshots that are public and can be copied or restored by any Amazon account, and otherwise false. The default is <code>false</code>. The default is false.</p> <p>You can share a manual DB cluster snapshot as public by using the <a>ModifyDBClusterSnapshotAttribute</a> API action.</p>',
    ),
  ),
})

export type DescribeDBClusterSnapshotsMessage = typeof DescribeDBClusterSnapshotsMessageSchema.infer

export const DescribeDBClustersMessageSchema = type({
  'DBClusterIdentifier?': type(StringSchema).and(
    type('unknown').describe(
      "<p>The user-supplied DB cluster identifier. If this parameter is specified, information from only the specific DB cluster is returned. This parameter isn't case-sensitive.</p> <p>Constraints:</p> <ul> <li> <p>If supplied, must match an existing DBClusterIdentifier.</p> </li> </ul>",
    ),
  ),
  'Filters?': type(FilterListSchema).and(
    type('unknown').describe(
      '<p>A filter that specifies one or more DB clusters to describe.</p> <p>Supported filters:</p> <ul> <li> <p> <code>db-cluster-id</code> - Accepts DB cluster identifiers and DB cluster Amazon Resource Names (ARNs). The results list will only include information about the DB clusters identified by these ARNs.</p> </li> <li> <p> <code>engine</code> - Accepts an engine name (such as <code>neptune</code>), and restricts the results list to DB clusters created by that engine.</p> </li> </ul> <p>For example, to invoke this API from the Amazon CLI and filter so that only Neptune DB clusters are returned, you could use the following command:</p>',
    ),
  ),
  'MaxRecords?': type(IntegerOptionalSchema).and(
    type('unknown').describe(
      '<p>The maximum number of records to include in the response. If more records exist than the specified <code>MaxRecords</code> value, a pagination token called a marker is included in the response so that the remaining results can be retrieved.</p> <p>Default: 100</p> <p>Constraints: Minimum 20, maximum 100.</p>',
    ),
  ),
  'Marker?': type(StringSchema).and(
    type('unknown').describe(
      'An optional pagination token provided by a previous <a>DescribeDBClusters</a> request. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code>.',
    ),
  ),
})

export type DescribeDBClustersMessage = typeof DescribeDBClustersMessageSchema.infer

export const DescribeDBEngineVersionsMessageSchema = type({
  'Engine?': type(StringSchema).and(type('unknown').describe('The database engine to return.')),
  'EngineVersion?': type(StringSchema).and(
    type('unknown').describe(
      '<p>The database engine version to return.</p> <p>Example: <code>5.1.49</code> </p>',
    ),
  ),
  'DBParameterGroupFamily?': type(StringSchema).and(
    type('unknown').describe(
      '<p>The name of a specific DB parameter group family to return details for.</p> <p>Constraints:</p> <ul> <li> <p>If supplied, must match an existing DBParameterGroupFamily.</p> </li> </ul>',
    ),
  ),
  'Filters?': type(FilterListSchema).and(type('unknown').describe('Not currently supported.')),
  'MaxRecords?': type(IntegerOptionalSchema).and(
    type('unknown').describe(
      '<p> The maximum number of records to include in the response. If more than the <code>MaxRecords</code> value is available, a pagination token called a marker is included in the response so that the following results can be retrieved.</p> <p>Default: 100</p> <p>Constraints: Minimum 20, maximum 100.</p>',
    ),
  ),
  'Marker?': type(StringSchema).and(
    type('unknown').describe(
      ' An optional pagination token provided by a previous request. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code>.',
    ),
  ),
  'DefaultOnly?': type(BooleanSchema).and(
    type('unknown').describe(
      'Indicates that only the default version of the specified engine or engine and major version combination is returned.',
    ),
  ),
  'ListSupportedCharacterSets?': type(BooleanOptionalSchema).and(
    type('unknown').describe(
      'If this parameter is specified and the requested engine supports the <code>CharacterSetName</code> parameter for <code>CreateDBInstance</code>, the response includes a list of supported character sets for each engine version.',
    ),
  ),
  'ListSupportedTimezones?': type(BooleanOptionalSchema).and(
    type('unknown').describe(
      'If this parameter is specified and the requested engine supports the <code>TimeZone</code> parameter for <code>CreateDBInstance</code>, the response includes a list of supported time zones for each engine version.',
    ),
  ),
})

export type DescribeDBEngineVersionsMessage = typeof DescribeDBEngineVersionsMessageSchema.infer

export const DescribeDBInstancesMessageSchema = type({
  'DBInstanceIdentifier?': type(StringSchema).and(
    type('unknown').describe(
      "<p>The user-supplied instance identifier. If this parameter is specified, information from only the specific DB instance is returned. This parameter isn't case-sensitive.</p> <p>Constraints:</p> <ul> <li> <p>If supplied, must match the identifier of an existing DBInstance.</p> </li> </ul>",
    ),
  ),
  'Filters?': type(FilterListSchema).and(
    type('unknown').describe(
      '<p>A filter that specifies one or more DB instances to describe.</p> <p>Supported filters:</p> <ul> <li> <p> <code>db-cluster-id</code> - Accepts DB cluster identifiers and DB cluster Amazon Resource Names (ARNs). The results list will only include information about the DB instances associated with the DB clusters identified by these ARNs.</p> </li> <li> <p> <code>engine</code> - Accepts an engine name (such as <code>neptune</code>), and restricts the results list to DB instances created by that engine.</p> </li> </ul> <p>For example, to invoke this API from the Amazon CLI and filter so that only Neptune DB instances are returned, you could use the following command:</p>',
    ),
  ),
  'MaxRecords?': type(IntegerOptionalSchema).and(
    type('unknown').describe(
      '<p> The maximum number of records to include in the response. If more records exist than the specified <code>MaxRecords</code> value, a pagination token called a marker is included in the response so that the remaining results can be retrieved.</p> <p>Default: 100</p> <p>Constraints: Minimum 20, maximum 100.</p>',
    ),
  ),
  'Marker?': type(StringSchema).and(
    type('unknown').describe(
      ' An optional pagination token provided by a previous <code>DescribeDBInstances</code> request. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code>.',
    ),
  ),
})

export type DescribeDBInstancesMessage = typeof DescribeDBInstancesMessageSchema.infer

export const DescribeDBParameterGroupsMessageSchema = type({
  'DBParameterGroupName?': type(StringSchema).and(
    type('unknown').describe(
      '<p>The name of a specific DB parameter group to return details for.</p> <p>Constraints:</p> <ul> <li> <p>If supplied, must match the name of an existing DBClusterParameterGroup.</p> </li> </ul>',
    ),
  ),
  'Filters?': type(FilterListSchema).and(
    type('unknown').describe('This parameter is not currently supported.'),
  ),
  'MaxRecords?': type(IntegerOptionalSchema).and(
    type('unknown').describe(
      '<p>The maximum number of records to include in the response. If more records exist than the specified <code>MaxRecords</code> value, a pagination token called a marker is included in the response so that the remaining results can be retrieved.</p> <p>Default: 100</p> <p>Constraints: Minimum 20, maximum 100.</p>',
    ),
  ),
  'Marker?': type(StringSchema).and(
    type('unknown').describe(
      'An optional pagination token provided by a previous <code>DescribeDBParameterGroups</code> request. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code>.',
    ),
  ),
})

export type DescribeDBParameterGroupsMessage = typeof DescribeDBParameterGroupsMessageSchema.infer

export const DescribeDBParametersMessageSchema = type({
  DBParameterGroupName: type(StringSchema).and(
    type('unknown').describe(
      '<p>The name of a specific DB parameter group to return details for.</p> <p>Constraints:</p> <ul> <li> <p>If supplied, must match the name of an existing DBParameterGroup.</p> </li> </ul>',
    ),
  ),
  'Source?': type(StringSchema).and(
    type('unknown').describe(
      '<p>The parameter types to return.</p> <p>Default: All parameter types returned</p> <p>Valid Values: <code>user | system | engine-default</code> </p>',
    ),
  ),
  'Filters?': type(FilterListSchema).and(
    type('unknown').describe('This parameter is not currently supported.'),
  ),
  'MaxRecords?': type(IntegerOptionalSchema).and(
    type('unknown').describe(
      '<p>The maximum number of records to include in the response. If more records exist than the specified <code>MaxRecords</code> value, a pagination token called a marker is included in the response so that the remaining results can be retrieved.</p> <p>Default: 100</p> <p>Constraints: Minimum 20, maximum 100.</p>',
    ),
  ),
  'Marker?': type(StringSchema).and(
    type('unknown').describe(
      'An optional pagination token provided by a previous <code>DescribeDBParameters</code> request. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code>.',
    ),
  ),
})

export type DescribeDBParametersMessage = typeof DescribeDBParametersMessageSchema.infer

export const DescribeDBSubnetGroupsMessageSchema = type({
  'DBSubnetGroupName?': type(StringSchema).and(
    type('unknown').describe('The name of the DB subnet group to return details for.'),
  ),
  'Filters?': type(FilterListSchema).and(
    type('unknown').describe('This parameter is not currently supported.'),
  ),
  'MaxRecords?': type(IntegerOptionalSchema).and(
    type('unknown').describe(
      '<p> The maximum number of records to include in the response. If more records exist than the specified <code>MaxRecords</code> value, a pagination token called a marker is included in the response so that the remaining results can be retrieved.</p> <p>Default: 100</p> <p>Constraints: Minimum 20, maximum 100.</p>',
    ),
  ),
  'Marker?': type(StringSchema).and(
    type('unknown').describe(
      ' An optional pagination token provided by a previous DescribeDBSubnetGroups request. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code>.',
    ),
  ),
})

export type DescribeDBSubnetGroupsMessage = typeof DescribeDBSubnetGroupsMessageSchema.infer

export const DescribeEngineDefaultClusterParametersMessageSchema = type({
  DBParameterGroupFamily: type(StringSchema).and(
    type('unknown').describe(
      'The name of the DB cluster parameter group family to return engine parameter information for.',
    ),
  ),
  'Filters?': type(FilterListSchema).and(
    type('unknown').describe('This parameter is not currently supported.'),
  ),
  'MaxRecords?': type(IntegerOptionalSchema).and(
    type('unknown').describe(
      '<p> The maximum number of records to include in the response. If more records exist than the specified <code>MaxRecords</code> value, a pagination token called a marker is included in the response so that the remaining results can be retrieved.</p> <p>Default: 100</p> <p>Constraints: Minimum 20, maximum 100.</p>',
    ),
  ),
  'Marker?': type(StringSchema).and(
    type('unknown').describe(
      ' An optional pagination token provided by a previous <code>DescribeEngineDefaultClusterParameters</code> request. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code>.',
    ),
  ),
})

export type DescribeEngineDefaultClusterParametersMessage =
  typeof DescribeEngineDefaultClusterParametersMessageSchema.infer

export const DescribeEngineDefaultParametersMessageSchema = type({
  DBParameterGroupFamily: type(StringSchema).and(
    type('unknown').describe('The name of the DB parameter group family.'),
  ),
  'Filters?': type(FilterListSchema).and(type('unknown').describe('Not currently supported.')),
  'MaxRecords?': type(IntegerOptionalSchema).and(
    type('unknown').describe(
      '<p> The maximum number of records to include in the response. If more records exist than the specified <code>MaxRecords</code> value, a pagination token called a marker is included in the response so that the remaining results can be retrieved.</p> <p>Default: 100</p> <p>Constraints: Minimum 20, maximum 100.</p>',
    ),
  ),
  'Marker?': type(StringSchema).and(
    type('unknown').describe(
      ' An optional pagination token provided by a previous <code>DescribeEngineDefaultParameters</code> request. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code>.',
    ),
  ),
})

export type DescribeEngineDefaultParametersMessage =
  typeof DescribeEngineDefaultParametersMessageSchema.infer

export const DescribeEventCategoriesMessageSchema = type({
  'SourceType?': type(StringSchema).and(
    type('unknown').describe(
      '<p>The type of source that is generating the events.</p> <p>Valid values: db-instance | db-parameter-group | db-security-group | db-snapshot</p>',
    ),
  ),
  'Filters?': type(FilterListSchema).and(
    type('unknown').describe('This parameter is not currently supported.'),
  ),
})

export type DescribeEventCategoriesMessage = typeof DescribeEventCategoriesMessageSchema.infer

export const DescribeEventSubscriptionsMessageSchema = type({
  'SubscriptionName?': type(StringSchema).and(
    type('unknown').describe(
      'The name of the event notification subscription you want to describe.',
    ),
  ),
  'Filters?': type(FilterListSchema).and(
    type('unknown').describe('This parameter is not currently supported.'),
  ),
  'MaxRecords?': type(IntegerOptionalSchema).and(
    type('unknown').describe(
      '<p> The maximum number of records to include in the response. If more records exist than the specified <code>MaxRecords</code> value, a pagination token called a marker is included in the response so that the remaining results can be retrieved.</p> <p>Default: 100</p> <p>Constraints: Minimum 20, maximum 100.</p>',
    ),
  ),
  'Marker?': type(StringSchema).and(
    type('unknown').describe(
      ' An optional pagination token provided by a previous DescribeOrderableDBInstanceOptions request. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code> .',
    ),
  ),
})

export type DescribeEventSubscriptionsMessage = typeof DescribeEventSubscriptionsMessageSchema.infer

export const DescribeEventsMessageSchema = type({
  'SourceIdentifier?': type(StringSchema).and(
    type('unknown').describe(
      '<p>The identifier of the event source for which events are returned. If not specified, then all sources are included in the response.</p> <p>Constraints:</p> <ul> <li> <p>If SourceIdentifier is supplied, SourceType must also be provided.</p> </li> <li> <p>If the source type is <code>DBInstance</code>, then a <code>DBInstanceIdentifier</code> must be supplied.</p> </li> <li> <p>If the source type is <code>DBSecurityGroup</code>, a <code>DBSecurityGroupName</code> must be supplied.</p> </li> <li> <p>If the source type is <code>DBParameterGroup</code>, a <code>DBParameterGroupName</code> must be supplied.</p> </li> <li> <p>If the source type is <code>DBSnapshot</code>, a <code>DBSnapshotIdentifier</code> must be supplied.</p> </li> <li> <p>Cannot end with a hyphen or contain two consecutive hyphens.</p> </li> </ul>',
    ),
  ),
  'SourceType?': type(SourceTypeSchema).and(
    type('unknown').describe(
      'The event source to retrieve events for. If no value is specified, all events are returned.',
    ),
  ),
  'StartTime?': type(TStampSchema).and(
    type('unknown').describe(
      '<p> The beginning of the time interval to retrieve events for, specified in ISO 8601 format. For more information about ISO 8601, go to the <a href="http://en.wikipedia.org/wiki/ISO_8601">ISO8601 Wikipedia page.</a> </p> <p>Example: 2009-07-08T18:00Z</p>',
    ),
  ),
  'EndTime?': type(TStampSchema).and(
    type('unknown').describe(
      '<p> The end of the time interval for which to retrieve events, specified in ISO 8601 format. For more information about ISO 8601, go to the <a href="http://en.wikipedia.org/wiki/ISO_8601">ISO8601 Wikipedia page.</a> </p> <p>Example: 2009-07-08T18:00Z</p>',
    ),
  ),
  'Duration?': type(IntegerOptionalSchema).and(
    type('unknown').describe(
      '<p>The number of minutes to retrieve events for.</p> <p>Default: 60</p>',
    ),
  ),
  'EventCategories?': type(EventCategoriesListSchema).and(
    type('unknown').describe(
      'A list of event categories that trigger notifications for a event notification subscription.',
    ),
  ),
  'Filters?': type(FilterListSchema).and(
    type('unknown').describe('This parameter is not currently supported.'),
  ),
  'MaxRecords?': type(IntegerOptionalSchema).and(
    type('unknown').describe(
      '<p> The maximum number of records to include in the response. If more records exist than the specified <code>MaxRecords</code> value, a pagination token called a marker is included in the response so that the remaining results can be retrieved.</p> <p>Default: 100</p> <p>Constraints: Minimum 20, maximum 100.</p>',
    ),
  ),
  'Marker?': type(StringSchema).and(
    type('unknown').describe(
      ' An optional pagination token provided by a previous DescribeEvents request. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code>.',
    ),
  ),
})

export type DescribeEventsMessage = typeof DescribeEventsMessageSchema.infer

export const DescribeGlobalClustersMessageSchema = type({
  'GlobalClusterIdentifier?': type(GlobalClusterIdentifierSchema).and(
    type('unknown').describe(
      '<p>The user-supplied DB cluster identifier. If this parameter is specified, only information about the specified DB cluster is returned. This parameter is not case-sensitive.</p> <p>Constraints: If supplied, must match an existing DB cluster identifier.</p>',
    ),
  ),
  'MaxRecords?': type(IntegerOptionalSchema).and(
    type('unknown').describe(
      '<p>The maximum number of records to include in the response. If more records exist than the specified <code>MaxRecords</code> value, a pagination marker token is included in the response that you can use to retrieve the remaining results.</p> <p>Default: <code>100</code> </p> <p>Constraints: Minimum 20, maximum 100.</p>',
    ),
  ),
  'Marker?': type(StringSchema).and(
    type('unknown').describe(
      '(<i>Optional</i>) A pagination token returned by a previous call to <code>DescribeGlobalClusters</code>. If this parameter is specified, the response will only include records beyond the marker, up to the number specified by <code>MaxRecords</code>.',
    ),
  ),
})

export type DescribeGlobalClustersMessage = typeof DescribeGlobalClustersMessageSchema.infer

export const DescribeOrderableDBInstanceOptionsMessageSchema = type({
  Engine: type(StringSchema).and(
    type('unknown').describe('The name of the engine to retrieve DB instance options for.'),
  ),
  'EngineVersion?': type(StringSchema).and(
    type('unknown').describe(
      'The engine version filter value. Specify this parameter to show only the available offerings matching the specified engine version.',
    ),
  ),
  'DBInstanceClass?': type(StringSchema).and(
    type('unknown').describe(
      'The DB instance class filter value. Specify this parameter to show only the available offerings matching the specified DB instance class.',
    ),
  ),
  'LicenseModel?': type(StringSchema).and(
    type('unknown').describe(
      'The license model filter value. Specify this parameter to show only the available offerings matching the specified license model.',
    ),
  ),
  'Vpc?': type(BooleanOptionalSchema).and(
    type('unknown').describe(
      'The VPC filter value. Specify this parameter to show only the available VPC or non-VPC offerings.',
    ),
  ),
  'Filters?': type(FilterListSchema).and(
    type('unknown').describe('This parameter is not currently supported.'),
  ),
  'MaxRecords?': type(IntegerOptionalSchema).and(
    type('unknown').describe(
      '<p> The maximum number of records to include in the response. If more records exist than the specified <code>MaxRecords</code> value, a pagination token called a marker is included in the response so that the remaining results can be retrieved.</p> <p>Default: 100</p> <p>Constraints: Minimum 20, maximum 100.</p>',
    ),
  ),
  'Marker?': type(StringSchema).and(
    type('unknown').describe(
      ' An optional pagination token provided by a previous DescribeOrderableDBInstanceOptions request. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code> .',
    ),
  ),
})

export type DescribeOrderableDBInstanceOptionsMessage =
  typeof DescribeOrderableDBInstanceOptionsMessageSchema.infer

export const DescribePendingMaintenanceActionsMessageSchema = type({
  'ResourceIdentifier?': type(StringSchema).and(
    type('unknown').describe('The ARN of a resource to return pending maintenance actions for.'),
  ),
  'Filters?': type(FilterListSchema).and(
    type('unknown').describe(
      '<p>A filter that specifies one or more resources to return pending maintenance actions for.</p> <p>Supported filters:</p> <ul> <li> <p> <code>db-cluster-id</code> - Accepts DB cluster identifiers and DB cluster Amazon Resource Names (ARNs). The results list will only include pending maintenance actions for the DB clusters identified by these ARNs.</p> </li> <li> <p> <code>db-instance-id</code> - Accepts DB instance identifiers and DB instance ARNs. The results list will only include pending maintenance actions for the DB instances identified by these ARNs.</p> </li> </ul>',
    ),
  ),
  'Marker?': type(StringSchema).and(
    type('unknown').describe(
      ' An optional pagination token provided by a previous <code>DescribePendingMaintenanceActions</code> request. If this parameter is specified, the response includes only records beyond the marker, up to a number of records specified by <code>MaxRecords</code>.',
    ),
  ),
  'MaxRecords?': type(IntegerOptionalSchema).and(
    type('unknown').describe(
      '<p> The maximum number of records to include in the response. If more records exist than the specified <code>MaxRecords</code> value, a pagination token called a marker is included in the response so that the remaining results can be retrieved.</p> <p>Default: 100</p> <p>Constraints: Minimum 20, maximum 100.</p>',
    ),
  ),
})

export type DescribePendingMaintenanceActionsMessage =
  typeof DescribePendingMaintenanceActionsMessageSchema.infer

export const DescribeValidDBInstanceModificationsMessageSchema = type({
  DBInstanceIdentifier: type(StringSchema).and(
    type('unknown').describe('The customer identifier or the ARN of your DB instance.'),
  ),
})

export type DescribeValidDBInstanceModificationsMessage =
  typeof DescribeValidDBInstanceModificationsMessageSchema.infer

export const FailoverDBClusterMessageSchema = type({
  'DBClusterIdentifier?': type(StringSchema).and(
    type('unknown').describe(
      '<p>A DB cluster identifier to force a failover for. This parameter is not case-sensitive.</p> <p>Constraints:</p> <ul> <li> <p>Must match the identifier of an existing DBCluster.</p> </li> </ul>',
    ),
  ),
  'TargetDBInstanceIdentifier?': type(StringSchema).and(
    type('unknown').describe(
      '<p>The name of the instance to promote to the primary instance.</p> <p>You must specify the instance identifier for an Read Replica in the DB cluster. For example, <code>mydbcluster-replica1</code>.</p>',
    ),
  ),
})

export type FailoverDBClusterMessage = typeof FailoverDBClusterMessageSchema.infer

export const FailoverGlobalClusterMessageSchema = type({
  GlobalClusterIdentifier: type(GlobalClusterIdentifierSchema).and(
    type('unknown').describe(
      "<p>Identifier of the Neptune global database that should be failed over. The identifier is the unique key assigned by the user when the Neptune global database was created. In other words, it's the name of the global database that you want to fail over.</p> <p>Constraints: Must match the identifier of an existing Neptune global database.</p>",
    ),
  ),
  TargetDbClusterIdentifier: type(StringSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the secondary Neptune DB cluster that you want to promote to primary for the global database.',
    ),
  ),
})

export type FailoverGlobalClusterMessage = typeof FailoverGlobalClusterMessageSchema.infer

export const KeyListSchema = type(StringSchema).array()

export type KeyList = typeof KeyListSchema.infer

export const ListTagsForResourceMessageSchema = type({
  ResourceName: type(StringSchema).and(
    type('unknown').describe(
      'The Amazon Neptune resource with tags to be listed. This value is an Amazon Resource Name (ARN). For information about creating an ARN, see <a href="https://docs.aws.amazon.com/neptune/latest/UserGuide/tagging.ARN.html#tagging.ARN.Constructing"> Constructing an Amazon Resource Name (ARN)</a>.',
    ),
  ),
  'Filters?': type(FilterListSchema).and(
    type('unknown').describe('This parameter is not currently supported.'),
  ),
})

export type ListTagsForResourceMessage = typeof ListTagsForResourceMessageSchema.infer

export const ModifyDBClusterEndpointMessageSchema = type({
  DBClusterEndpointIdentifier: type(StringSchema).and(
    type('unknown').describe(
      'The identifier of the endpoint to modify. This parameter is stored as a lowercase string.',
    ),
  ),
  'EndpointType?': type(StringSchema).and(
    type('unknown').describe(
      'The type of the endpoint. One of: <code>READER</code>, <code>WRITER</code>, <code>ANY</code>.',
    ),
  ),
  'StaticMembers?': type(StringListSchema).and(
    type('unknown').describe(
      'List of DB instance identifiers that are part of the custom endpoint group.',
    ),
  ),
  'ExcludedMembers?': type(StringListSchema).and(
    type('unknown').describe(
      "List of DB instance identifiers that aren't part of the custom endpoint group. All other eligible instances are reachable through the custom endpoint. Only relevant if the list of static members is empty.",
    ),
  ),
})

export type ModifyDBClusterEndpointMessage = typeof ModifyDBClusterEndpointMessageSchema.infer

export const ModifyDBClusterMessageSchema = type({
  DBClusterIdentifier: type(StringSchema).and(
    type('unknown').describe(
      '<p>The DB cluster identifier for the cluster being modified. This parameter is not case-sensitive.</p> <p>Constraints:</p> <ul> <li> <p>Must match the identifier of an existing DBCluster.</p> </li> </ul>',
    ),
  ),
  'NewDBClusterIdentifier?': type(StringSchema).and(
    type('unknown').describe(
      '<p>The new DB cluster identifier for the DB cluster when renaming a DB cluster. This value is stored as a lowercase string.</p> <p>Constraints:</p> <ul> <li> <p>Must contain from 1 to 63 letters, numbers, or hyphens</p> </li> <li> <p>The first character must be a letter</p> </li> <li> <p>Cannot end with a hyphen or contain two consecutive hyphens</p> </li> </ul> <p>Example: <code>my-cluster2</code> </p>',
    ),
  ),
  'ApplyImmediately?': type(BooleanSchema).and(
    type('unknown').describe(
      '<p>A value that specifies whether the modifications in this request and any pending modifications are asynchronously applied as soon as possible, regardless of the <code>PreferredMaintenanceWindow</code> setting for the DB cluster. If this parameter is set to <code>false</code>, changes to the DB cluster are applied during the next maintenance window.</p> <p>The <code>ApplyImmediately</code> parameter only affects <code>NewDBClusterIdentifier</code> values. If you set the <code>ApplyImmediately</code> parameter value to false, then changes to <code>NewDBClusterIdentifier</code> values are applied during the next maintenance window. All other changes are applied immediately, regardless of the value of the <code>ApplyImmediately</code> parameter.</p> <p>Default: <code>false</code> </p>',
    ),
  ),
  'BackupRetentionPeriod?': type(IntegerOptionalSchema).and(
    type('unknown').describe(
      '<p>The number of days for which automated backups are retained. You must specify a minimum value of 1.</p> <p>Default: 1</p> <p>Constraints:</p> <ul> <li> <p>Must be a value from 1 to 35</p> </li> </ul>',
    ),
  ),
  'DBClusterParameterGroupName?': type(StringSchema).and(
    type('unknown').describe(
      'The name of the DB cluster parameter group to use for the DB cluster.',
    ),
  ),
  'VpcSecurityGroupIds?': type(VpcSecurityGroupIdListSchema).and(
    type('unknown').describe('A list of VPC security groups that the DB cluster will belong to.'),
  ),
  'Port?': type(IntegerOptionalSchema).and(
    type('unknown').describe(
      '<p>The port number on which the DB cluster accepts connections.</p> <p>Constraints: Value must be <code>1150-65535</code> </p> <p>Default: The same port as the original DB cluster.</p>',
    ),
  ),
  'MasterUserPassword?': type(StringSchema).and(
    type('unknown').describe('Not supported by Neptune.'),
  ),
  'OptionGroupName?': type(StringSchema).and(
    type('unknown').describe(' <i>Not supported by Neptune.</i> '),
  ),
  'PreferredBackupWindow?': type(StringSchema).and(
    type('unknown').describe(
      '<p>The daily time range during which automated backups are created if automated backups are enabled, using the <code>BackupRetentionPeriod</code> parameter.</p> <p>The default is a 30-minute window selected at random from an 8-hour block of time for each Amazon Region.</p> <p>Constraints:</p> <ul> <li> <p>Must be in the format <code>hh24:mi-hh24:mi</code>.</p> </li> <li> <p>Must be in Universal Coordinated Time (UTC).</p> </li> <li> <p>Must not conflict with the preferred maintenance window.</p> </li> <li> <p>Must be at least 30 minutes.</p> </li> </ul>',
    ),
  ),
  'PreferredMaintenanceWindow?': type(StringSchema).and(
    type('unknown').describe(
      '<p>The weekly time range during which system maintenance can occur, in Universal Coordinated Time (UTC).</p> <p>Format: <code>ddd:hh24:mi-ddd:hh24:mi</code> </p> <p>The default is a 30-minute window selected at random from an 8-hour block of time for each Amazon Region, occurring on a random day of the week.</p> <p>Valid Days: Mon, Tue, Wed, Thu, Fri, Sat, Sun.</p> <p>Constraints: Minimum 30-minute window.</p>',
    ),
  ),
  'EnableIAMDatabaseAuthentication?': type(BooleanOptionalSchema).and(
    type('unknown').describe(
      '<p>True to enable mapping of Amazon Identity and Access Management (IAM) accounts to database accounts, and otherwise false.</p> <p>Default: <code>false</code> </p>',
    ),
  ),
  'CloudwatchLogsExportConfiguration?': type(CloudwatchLogsExportConfigurationSchema).and(
    type('unknown').describe(
      'The configuration setting for the log types to be enabled for export to CloudWatch Logs for a specific DB cluster.',
    ),
  ),
  'EngineVersion?': type(StringSchema).and(
    type('unknown').describe(
      '<p>The version number of the database engine to which you want to upgrade. Changing this parameter results in an outage. The change is applied during the next maintenance window unless the <code>ApplyImmediately</code> parameter is set to true.</p> <p>For a list of valid engine versions, see <a href="https://docs.aws.amazon.com/neptune/latest/userguide/engine-releases.html">Engine Releases for Amazon Neptune</a>, or call <a href="https://docs.aws.amazon.com/neptune/latest/userguide/api-other-apis.html#DescribeDBEngineVersions">DescribeDBEngineVersions</a>.</p>',
    ),
  ),
  'AllowMajorVersionUpgrade?': type(BooleanSchema).and(
    type('unknown').describe(
      "<p>A value that indicates whether upgrades between different major versions are allowed.</p> <p>Constraints: You must set the allow-major-version-upgrade flag when providing an <code>EngineVersion</code> parameter that uses a different major version than the DB cluster's current version.</p>",
    ),
  ),
  'DBInstanceParameterGroupName?': type(StringSchema).and(
    type('unknown').describe(
      "<p>The name of the DB parameter group to apply to all instances of the DB cluster. </p> <note> <p>When you apply a parameter group using <code>DBInstanceParameterGroupName</code>, parameter changes aren't applied during the next maintenance window but instead are applied immediately.</p> </note> <p>Default: The existing name setting</p> <p>Constraints:</p> <ul> <li> <p>The DB parameter group must be in the same DB parameter group family as the target DB cluster version.</p> </li> <li> <p>The <code>DBInstanceParameterGroupName</code> parameter is only valid in combination with the <code>AllowMajorVersionUpgrade</code> parameter.</p> </li> </ul>",
    ),
  ),
  'DeletionProtection?': type(BooleanOptionalSchema).and(
    type('unknown').describe(
      "A value that indicates whether the DB cluster has deletion protection enabled. The database can't be deleted when deletion protection is enabled. By default, deletion protection is disabled.",
    ),
  ),
  'CopyTagsToSnapshot?': type(BooleanOptionalSchema).and(
    type('unknown').describe(
      ' <i>If set to <code>true</code>, tags are copied to any snapshot of the DB cluster that is created.</i> ',
    ),
  ),
  'ServerlessV2ScalingConfiguration?': ServerlessV2ScalingConfigurationSchema,
})

export type ModifyDBClusterMessage = typeof ModifyDBClusterMessageSchema.infer

export const ModifyDBClusterParameterGroupMessageSchema = type({
  DBClusterParameterGroupName: type(StringSchema).and(
    type('unknown').describe('The name of the DB cluster parameter group to modify.'),
  ),
  Parameters: type(ParametersListSchema).and(
    type('unknown').describe('A list of parameters in the DB cluster parameter group to modify.'),
  ),
})

export type ModifyDBClusterParameterGroupMessage =
  typeof ModifyDBClusterParameterGroupMessageSchema.infer

export const ModifyDBClusterSnapshotAttributeMessageSchema = type({
  DBClusterSnapshotIdentifier: type(StringSchema).and(
    type('unknown').describe(
      'The identifier for the DB cluster snapshot to modify the attributes for.',
    ),
  ),
  AttributeName: type(StringSchema).and(
    type('unknown').describe(
      '<p>The name of the DB cluster snapshot attribute to modify.</p> <p>To manage authorization for other Amazon accounts to copy or restore a manual DB cluster snapshot, set this value to <code>restore</code>.</p>',
    ),
  ),
  'ValuesToAdd?': type(AttributeValueListSchema).and(
    type('unknown').describe(
      "<p>A list of DB cluster snapshot attributes to add to the attribute specified by <code>AttributeName</code>.</p> <p>To authorize other Amazon accounts to copy or restore a manual DB cluster snapshot, set this list to include one or more Amazon account IDs, or <code>all</code> to make the manual DB cluster snapshot restorable by any Amazon account. Do not add the <code>all</code> value for any manual DB cluster snapshots that contain private information that you don't want available to all Amazon accounts.</p>",
    ),
  ),
  'ValuesToRemove?': type(AttributeValueListSchema).and(
    type('unknown').describe(
      '<p>A list of DB cluster snapshot attributes to remove from the attribute specified by <code>AttributeName</code>.</p> <p>To remove authorization for other Amazon accounts to copy or restore a manual DB cluster snapshot, set this list to include one or more Amazon account identifiers, or <code>all</code> to remove authorization for any Amazon account to copy or restore the DB cluster snapshot. If you specify <code>all</code>, an Amazon account whose account ID is explicitly added to the <code>restore</code> attribute can still copy or restore a manual DB cluster snapshot.</p>',
    ),
  ),
})

export type ModifyDBClusterSnapshotAttributeMessage =
  typeof ModifyDBClusterSnapshotAttributeMessageSchema.infer

export const ModifyDBInstanceMessageSchema = type({
  DBInstanceIdentifier: type(StringSchema).and(
    type('unknown').describe(
      '<p>The DB instance identifier. This value is stored as a lowercase string.</p> <p>Constraints:</p> <ul> <li> <p>Must match the identifier of an existing DBInstance.</p> </li> </ul>',
    ),
  ),
  'AllocatedStorage?': type(IntegerOptionalSchema).and(
    type('unknown').describe('Not supported by Neptune.'),
  ),
  'DBInstanceClass?': type(StringSchema).and(
    type('unknown').describe(
      '<p>The new compute and memory capacity of the DB instance, for example, <code>db.m4.large</code>. Not all DB instance classes are available in all Amazon Regions.</p> <p>If you modify the DB instance class, an outage occurs during the change. The change is applied during the next maintenance window, unless <code>ApplyImmediately</code> is specified as <code>true</code> for this request.</p> <p>Default: Uses existing setting</p>',
    ),
  ),
  'DBSubnetGroupName?': type(StringSchema).and(
    type('unknown').describe(
      '<p>The new DB subnet group for the DB instance. You can use this parameter to move your DB instance to a different VPC.</p> <p>Changing the subnet group causes an outage during the change. The change is applied during the next maintenance window, unless you specify <code>true</code> for the <code>ApplyImmediately</code> parameter.</p> <p>Constraints: If supplied, must match the name of an existing DBSubnetGroup.</p> <p>Example: <code>mySubnetGroup</code> </p>',
    ),
  ),
  'DBSecurityGroups?': type(DBSecurityGroupNameListSchema).and(
    type('unknown').describe(
      "<p>A list of DB security groups to authorize on this DB instance. Changing this setting doesn't result in an outage and the change is asynchronously applied as soon as possible.</p> <p>Constraints:</p> <ul> <li> <p>If supplied, must match existing DBSecurityGroups.</p> </li> </ul>",
    ),
  ),
  'VpcSecurityGroupIds?': type(VpcSecurityGroupIdListSchema).and(
    type('unknown').describe(
      '<p>A list of EC2 VPC security groups to authorize on this DB instance. This change is asynchronously applied as soon as possible.</p> <p>Not applicable. The associated list of EC2 VPC security groups is managed by the DB cluster. For more information, see <a>ModifyDBCluster</a>.</p> <p>Constraints:</p> <ul> <li> <p>If supplied, must match existing VpcSecurityGroupIds.</p> </li> </ul>',
    ),
  ),
  'ApplyImmediately?': type(BooleanSchema).and(
    type('unknown').describe(
      '<p>Specifies whether the modifications in this request and any pending modifications are asynchronously applied as soon as possible, regardless of the <code>PreferredMaintenanceWindow</code> setting for the DB instance.</p> <p> If this parameter is set to <code>false</code>, changes to the DB instance are applied during the next maintenance window. Some parameter changes can cause an outage and are applied on the next call to <a>RebootDBInstance</a>, or the next failure reboot.</p> <p>Default: <code>false</code> </p>',
    ),
  ),
  'MasterUserPassword?': type(StringSchema).and(
    type('unknown').describe('Not supported by Neptune.'),
  ),
  'DBParameterGroupName?': type(StringSchema).and(
    type('unknown').describe(
      "<p>The name of the DB parameter group to apply to the DB instance. Changing this setting doesn't result in an outage. The parameter group name itself is changed immediately, but the actual parameter changes are not applied until you reboot the instance without failover. The db instance will NOT be rebooted automatically and the parameter changes will NOT be applied during the next maintenance window.</p> <p>Default: Uses existing setting</p> <p>Constraints: The DB parameter group must be in the same DB parameter group family as this DB instance.</p>",
    ),
  ),
  'BackupRetentionPeriod?': type(IntegerOptionalSchema).and(
    type('unknown').describe(
      '<p>Not applicable. The retention period for automated backups is managed by the DB cluster. For more information, see <a>ModifyDBCluster</a>.</p> <p>Default: Uses existing setting</p>',
    ),
  ),
  'PreferredBackupWindow?': type(StringSchema).and(
    type('unknown').describe(
      '<p> The daily time range during which automated backups are created if automated backups are enabled.</p> <p>Not applicable. The daily time range for creating automated backups is managed by the DB cluster. For more information, see <a>ModifyDBCluster</a>.</p> <p>Constraints:</p> <ul> <li> <p>Must be in the format hh24:mi-hh24:mi</p> </li> <li> <p>Must be in Universal Time Coordinated (UTC)</p> </li> <li> <p>Must not conflict with the preferred maintenance window</p> </li> <li> <p>Must be at least 30 minutes</p> </li> </ul>',
    ),
  ),
  'PreferredMaintenanceWindow?': type(StringSchema).and(
    type('unknown').describe(
      "<p>The weekly time range (in UTC) during which system maintenance can occur, which might result in an outage. Changing this parameter doesn't result in an outage, except in the following situation, and the change is asynchronously applied as soon as possible. If there are pending actions that cause a reboot, and the maintenance window is changed to include the current time, then changing this parameter will cause a reboot of the DB instance. If moving this window to the current time, there must be at least 30 minutes between the current time and end of the window to ensure pending changes are applied.</p> <p>Default: Uses existing setting</p> <p>Format: ddd:hh24:mi-ddd:hh24:mi</p> <p>Valid Days: Mon | Tue | Wed | Thu | Fri | Sat | Sun</p> <p>Constraints: Must be at least 30 minutes</p>",
    ),
  ),
  'MultiAZ?': type(BooleanOptionalSchema).and(
    type('unknown').describe(
      "Specifies if the DB instance is a Multi-AZ deployment. Changing this parameter doesn't result in an outage and the change is applied during the next maintenance window unless the <code>ApplyImmediately</code> parameter is set to <code>true</code> for this request.",
    ),
  ),
  'EngineVersion?': type(StringSchema).and(
    type('unknown').describe(
      'The version number of the database engine to upgrade to. Currently, setting this parameter has no effect. To upgrade your database engine to the most recent release, use the <a>ApplyPendingMaintenanceAction</a> API.',
    ),
  ),
  'AllowMajorVersionUpgrade?': type(BooleanSchema).and(
    type('unknown').describe(
      "Indicates that major version upgrades are allowed. Changing this parameter doesn't result in an outage and the change is asynchronously applied as soon as possible.",
    ),
  ),
  'AutoMinorVersionUpgrade?': type(BooleanOptionalSchema).and(
    type('unknown').describe(
      " Indicates that minor version upgrades are applied automatically to the DB instance during the maintenance window. Changing this parameter doesn't result in an outage except in the following case and the change is asynchronously applied as soon as possible. An outage will result if this parameter is set to <code>true</code> during the maintenance window, and a newer minor version is available, and Neptune has enabled auto patching for that engine version.",
    ),
  ),
  'LicenseModel?': type(StringSchema).and(type('unknown').describe('Not supported by Neptune.')),
  'Iops?': type(IntegerOptionalSchema).and(
    type('unknown').describe(
      "<p>The new Provisioned IOPS (I/O operations per second) value for the instance.</p> <p>Changing this setting doesn't result in an outage and the change is applied during the next maintenance window unless the <code>ApplyImmediately</code> parameter is set to <code>true</code> for this request.</p> <p>Default: Uses existing setting</p>",
    ),
  ),
  'OptionGroupName?': type(StringSchema).and(
    type('unknown').describe(' <i>(Not supported by Neptune)</i> '),
  ),
  'NewDBInstanceIdentifier?': type(StringSchema).and(
    type('unknown').describe(
      '<p> The new DB instance identifier for the DB instance when renaming a DB instance. When you change the DB instance identifier, an instance reboot will occur immediately if you set <code>Apply Immediately</code> to true, or will occur during the next maintenance window if <code>Apply Immediately</code> to false. This value is stored as a lowercase string.</p> <p>Constraints:</p> <ul> <li> <p>Must contain from 1 to 63 letters, numbers, or hyphens.</p> </li> <li> <p>The first character must be a letter.</p> </li> <li> <p>Cannot end with a hyphen or contain two consecutive hyphens.</p> </li> </ul> <p>Example: <code>mydbinstance</code> </p>',
    ),
  ),
  'StorageType?': type(StringSchema).and(type('unknown').describe('Not supported.')),
  'TdeCredentialArn?': type(StringSchema).and(
    type('unknown').describe(
      'The ARN from the key store with which to associate the instance for TDE encryption.',
    ),
  ),
  'TdeCredentialPassword?': type(StringSchema).and(
    type('unknown').describe(
      'The password for the given ARN from the key store in order to access the device.',
    ),
  ),
  'CACertificateIdentifier?': type(StringSchema).and(
    type('unknown').describe(
      'Indicates the certificate that needs to be associated with the instance.',
    ),
  ),
  'Domain?': type(StringSchema).and(type('unknown').describe('Not supported.')),
  'CopyTagsToSnapshot?': type(BooleanOptionalSchema).and(
    type('unknown').describe(
      'True to copy all tags from the DB instance to snapshots of the DB instance, and otherwise false. The default is false.',
    ),
  ),
  'MonitoringInterval?': type(IntegerOptionalSchema).and(
    type('unknown').describe(
      '<p>The interval, in seconds, between points when Enhanced Monitoring metrics are collected for the DB instance. To disable collecting Enhanced Monitoring metrics, specify 0. The default is 0.</p> <p>If <code>MonitoringRoleArn</code> is specified, then you must also set <code>MonitoringInterval</code> to a value other than 0.</p> <p>Valid Values: <code>0, 1, 5, 10, 15, 30, 60</code> </p>',
    ),
  ),
  'DBPortNumber?': type(IntegerOptionalSchema).and(
    type('unknown').describe(
      '<p>The port number on which the database accepts connections.</p> <p>The value of the <code>DBPortNumber</code> parameter must not match any of the port values specified for options in the option group for the DB instance.</p> <p>Your database will restart when you change the <code>DBPortNumber</code> value regardless of the value of the <code>ApplyImmediately</code> parameter.</p> <p> Default: <code>8182</code> </p>',
    ),
  ),
  'PubliclyAccessible?': type(BooleanOptionalSchema).and(
    type('unknown').describe('This flag should no longer be used.'),
  ),
  'MonitoringRoleArn?': type(StringSchema).and(
    type('unknown').describe(
      '<p>The ARN for the IAM role that permits Neptune to send enhanced monitoring metrics to Amazon CloudWatch Logs. For example, <code>arn:aws:iam:123456789012:role/emaccess</code>.</p> <p>If <code>MonitoringInterval</code> is set to a value other than 0, then you must supply a <code>MonitoringRoleArn</code> value.</p>',
    ),
  ),
  'DomainIAMRoleName?': type(StringSchema).and(type('unknown').describe('Not supported')),
  'PromotionTier?': type(IntegerOptionalSchema).and(
    type('unknown').describe(
      '<p>A value that specifies the order in which a Read Replica is promoted to the primary instance after a failure of the existing primary instance.</p> <p>Default: 1</p> <p>Valid Values: 0 - 15</p>',
    ),
  ),
  'EnableIAMDatabaseAuthentication?': type(BooleanOptionalSchema).and(
    type('unknown').describe(
      '<p>True to enable mapping of Amazon Identity and Access Management (IAM) accounts to database accounts, and otherwise false.</p> <p>You can enable IAM database authentication for the following database engines</p> <p>Not applicable. Mapping Amazon IAM accounts to database accounts is managed by the DB cluster. For more information, see <a>ModifyDBCluster</a>.</p> <p>Default: <code>false</code> </p>',
    ),
  ),
  'EnablePerformanceInsights?': type(BooleanOptionalSchema).and(
    type('unknown').describe(' <i>(Not supported by Neptune)</i> '),
  ),
  'PerformanceInsightsKMSKeyId?': type(StringSchema).and(
    type('unknown').describe(' <i>(Not supported by Neptune)</i> '),
  ),
  'CloudwatchLogsExportConfiguration?': type(CloudwatchLogsExportConfigurationSchema).and(
    type('unknown').describe(
      'The configuration setting for the log types to be enabled for export to CloudWatch Logs for a specific DB instance or DB cluster.',
    ),
  ),
  'DeletionProtection?': type(BooleanOptionalSchema).and(
    type('unknown').describe(
      'A value that indicates whether the DB instance has deletion protection enabled. The database can\'t be deleted when deletion protection is enabled. By default, deletion protection is disabled. See <a href="https://docs.aws.amazon.com/neptune/latest/userguide/manage-console-instances-delete.html">Deleting a DB Instance</a>.',
    ),
  ),
})

export type ModifyDBInstanceMessage = typeof ModifyDBInstanceMessageSchema.infer

export const ModifyDBParameterGroupMessageSchema = type({
  DBParameterGroupName: type(StringSchema).and(
    type('unknown').describe(
      '<p>The name of the DB parameter group.</p> <p>Constraints:</p> <ul> <li> <p>If supplied, must match the name of an existing DBParameterGroup.</p> </li> </ul>',
    ),
  ),
  Parameters: type(ParametersListSchema).and(
    type('unknown').describe(
      '<p>An array of parameter names, values, and the apply method for the parameter update. At least one parameter name, value, and apply method must be supplied; subsequent arguments are optional. A maximum of 20 parameters can be modified in a single request.</p> <p>Valid Values (for the application method): <code>immediate | pending-reboot</code> </p> <note> <p>You can use the immediate value with dynamic parameters only. You can use the pending-reboot value for both dynamic and static parameters, and changes are applied when you reboot the DB instance without failover.</p> </note>',
    ),
  ),
})

export type ModifyDBParameterGroupMessage = typeof ModifyDBParameterGroupMessageSchema.infer

export const ModifyDBSubnetGroupMessageSchema = type({
  DBSubnetGroupName: type(StringSchema).and(
    type('unknown').describe(
      "<p>The name for the DB subnet group. This value is stored as a lowercase string. You can't modify the default subnet group.</p> <p>Constraints: Must match the name of an existing DBSubnetGroup. Must not be default.</p> <p>Example: <code>mySubnetgroup</code> </p>",
    ),
  ),
  'DBSubnetGroupDescription?': type(StringSchema).and(
    type('unknown').describe('The description for the DB subnet group.'),
  ),
  SubnetIds: type(SubnetIdentifierListSchema).and(
    type('unknown').describe('The EC2 subnet IDs for the DB subnet group.'),
  ),
})

export type ModifyDBSubnetGroupMessage = typeof ModifyDBSubnetGroupMessageSchema.infer

export const ModifyEventSubscriptionMessageSchema = type({
  SubscriptionName: type(StringSchema).and(
    type('unknown').describe('The name of the event notification subscription.'),
  ),
  'SnsTopicArn?': type(StringSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the SNS topic created for event notification. The ARN is created by Amazon SNS when you create a topic and subscribe to it.',
    ),
  ),
  'SourceType?': type(StringSchema).and(
    type('unknown').describe(
      '<p>The type of source that is generating the events. For example, if you want to be notified of events generated by a DB instance, you would set this parameter to db-instance. if this value is not specified, all events are returned.</p> <p>Valid values: db-instance | db-parameter-group | db-security-group | db-snapshot</p>',
    ),
  ),
  'EventCategories?': type(EventCategoriesListSchema).and(
    type('unknown').describe(
      ' A list of event categories for a SourceType that you want to subscribe to. You can see a list of the categories for a given SourceType by using the <b>DescribeEventCategories</b> action.',
    ),
  ),
  'Enabled?': type(BooleanOptionalSchema).and(
    type('unknown').describe(' A Boolean value; set to <b>true</b> to activate the subscription.'),
  ),
})

export type ModifyEventSubscriptionMessage = typeof ModifyEventSubscriptionMessageSchema.infer

export const ModifyGlobalClusterMessageSchema = type({
  GlobalClusterIdentifier: type(GlobalClusterIdentifierSchema).and(
    type('unknown').describe(
      '<p>The DB cluster identifier for the global cluster being modified. This parameter is not case-sensitive.</p> <p>Constraints: Must match the identifier of an existing global database cluster.</p>',
    ),
  ),
  'NewGlobalClusterIdentifier?': type(GlobalClusterIdentifierSchema).and(
    type('unknown').describe(
      "<p>A new cluster identifier to assign to the global database. This value is stored as a lowercase string.</p> <p>Constraints:</p> <ul> <li> <p>Must contain from 1 to 63 letters, numbers, or hyphens.</p> </li> <li> <p>The first character must be a letter.</p> </li> <li> <p>Can't end with a hyphen or contain two consecutive hyphens</p> </li> </ul> <p>Example: <code>my-cluster2</code> </p>",
    ),
  ),
  'DeletionProtection?': type(BooleanOptionalSchema).and(
    type('unknown').describe(
      'Indicates whether the global database has deletion protection enabled. The global database cannot be deleted when deletion protection is enabled.',
    ),
  ),
  'EngineVersion?': type(StringSchema).and(
    type('unknown').describe(
      '<p>The version number of the database engine to which you want to upgrade. Changing this parameter will result in an outage. The change is applied during the next maintenance window unless <code>ApplyImmediately</code> is enabled.</p> <p>To list all of the available Neptune engine versions, use the following command:</p>',
    ),
  ),
  'AllowMajorVersionUpgrade?': type(BooleanOptionalSchema).and(
    type('unknown').describe(
      "<p>A value that indicates whether major version upgrades are allowed.</p> <p>Constraints: You must allow major version upgrades if you specify a value for the <code>EngineVersion</code> parameter that is a different major version than the DB cluster's current version.</p> <p>If you upgrade the major version of a global database, the cluster and DB instance parameter groups are set to the default parameter groups for the new version, so you will need to apply any custom parameter groups after completing the upgrade.</p>",
    ),
  ),
})

export type ModifyGlobalClusterMessage = typeof ModifyGlobalClusterMessageSchema.infer

export const PromoteReadReplicaDBClusterMessageSchema = type({
  DBClusterIdentifier: type(StringSchema).and(type('unknown').describe('Not supported.')),
})

export type PromoteReadReplicaDBClusterMessage =
  typeof PromoteReadReplicaDBClusterMessageSchema.infer

export const RebootDBInstanceMessageSchema = type({
  DBInstanceIdentifier: type(StringSchema).and(
    type('unknown').describe(
      '<p>The DB instance identifier. This parameter is stored as a lowercase string.</p> <p>Constraints:</p> <ul> <li> <p>Must match the identifier of an existing DBInstance.</p> </li> </ul>',
    ),
  ),
  'ForceFailover?': type(BooleanOptionalSchema).and(
    type('unknown').describe(
      "<p> When <code>true</code>, the reboot is conducted through a MultiAZ failover.</p> <p>Constraint: You can't specify <code>true</code> if the instance is not configured for MultiAZ.</p>",
    ),
  ),
})

export type RebootDBInstanceMessage = typeof RebootDBInstanceMessageSchema.infer

export const RemoveFromGlobalClusterMessageSchema = type({
  GlobalClusterIdentifier: type(GlobalClusterIdentifierSchema).and(
    type('unknown').describe(
      'The identifier of the Neptune global database from which to detach the specified Neptune DB cluster.',
    ),
  ),
  DbClusterIdentifier: type(StringSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) identifying the cluster to be detached from the Neptune global database cluster.',
    ),
  ),
})

export type RemoveFromGlobalClusterMessage = typeof RemoveFromGlobalClusterMessageSchema.infer

export const RemoveRoleFromDBClusterMessageSchema = type({
  DBClusterIdentifier: type(StringSchema).and(
    type('unknown').describe('The name of the DB cluster to disassociate the IAM role from.'),
  ),
  RoleArn: type(StringSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the IAM role to disassociate from the DB cluster, for example <code>arn:aws:iam::123456789012:role/NeptuneAccessRole</code>.',
    ),
  ),
  'FeatureName?': type(StringSchema).and(
    type('unknown').describe(
      'The name of the feature for the DB cluster that the IAM role is to be disassociated from. For the list of supported feature names, see <a href="https://docs.aws.amazon.com/neptune/latest/userguide/api-other-apis.html#DescribeDBEngineVersions">DescribeDBEngineVersions</a>.',
    ),
  ),
})

export type RemoveRoleFromDBClusterMessage = typeof RemoveRoleFromDBClusterMessageSchema.infer

export const RemoveSourceIdentifierFromSubscriptionMessageSchema = type({
  SubscriptionName: type(StringSchema).and(
    type('unknown').describe(
      'The name of the event notification subscription you want to remove a source identifier from.',
    ),
  ),
  SourceIdentifier: type(StringSchema).and(
    type('unknown').describe(
      ' The source identifier to be removed from the subscription, such as the <b>DB instance identifier</b> for a DB instance or the name of a security group.',
    ),
  ),
})

export type RemoveSourceIdentifierFromSubscriptionMessage =
  typeof RemoveSourceIdentifierFromSubscriptionMessageSchema.infer

export const RemoveTagsFromResourceMessageSchema = type({
  ResourceName: type(StringSchema).and(
    type('unknown').describe(
      'The Amazon Neptune resource that the tags are removed from. This value is an Amazon Resource Name (ARN). For information about creating an ARN, see <a href="https://docs.aws.amazon.com/neptune/latest/UserGuide/tagging.ARN.html#tagging.ARN.Constructing"> Constructing an Amazon Resource Name (ARN)</a>.',
    ),
  ),
  TagKeys: type(KeyListSchema).and(
    type('unknown').describe('The tag key (name) of the tag to be removed.'),
  ),
})

export type RemoveTagsFromResourceMessage = typeof RemoveTagsFromResourceMessageSchema.infer

export const ResetDBClusterParameterGroupMessageSchema = type({
  DBClusterParameterGroupName: type(StringSchema).and(
    type('unknown').describe('The name of the DB cluster parameter group to reset.'),
  ),
  'ResetAllParameters?': type(BooleanSchema).and(
    type('unknown').describe(
      "A value that is set to <code>true</code> to reset all parameters in the DB cluster parameter group to their default values, and <code>false</code> otherwise. You can't use this parameter if there is a list of parameter names specified for the <code>Parameters</code> parameter.",
    ),
  ),
  'Parameters?': type(ParametersListSchema).and(
    type('unknown').describe(
      "A list of parameter names in the DB cluster parameter group to reset to the default values. You can't use this parameter if the <code>ResetAllParameters</code> parameter is set to <code>true</code>.",
    ),
  ),
})

export type ResetDBClusterParameterGroupMessage =
  typeof ResetDBClusterParameterGroupMessageSchema.infer

export const ResetDBParameterGroupMessageSchema = type({
  DBParameterGroupName: type(StringSchema).and(
    type('unknown').describe(
      '<p>The name of the DB parameter group.</p> <p>Constraints:</p> <ul> <li> <p>Must match the name of an existing DBParameterGroup.</p> </li> </ul>',
    ),
  ),
  'ResetAllParameters?': type(BooleanSchema).and(
    type('unknown').describe(
      '<p>Specifies whether (<code>true</code>) or not (<code>false</code>) to reset all parameters in the DB parameter group to default values.</p> <p>Default: <code>true</code> </p>',
    ),
  ),
  'Parameters?': type(ParametersListSchema).and(
    type('unknown').describe(
      '<p>To reset the entire DB parameter group, specify the <code>DBParameterGroup</code> name and <code>ResetAllParameters</code> parameters. To reset specific parameters, provide a list of the following: <code>ParameterName</code> and <code>ApplyMethod</code>. A maximum of 20 parameters can be modified in a single request.</p> <p>Valid Values (for Apply method): <code>pending-reboot</code> </p>',
    ),
  ),
})

export type ResetDBParameterGroupMessage = typeof ResetDBParameterGroupMessageSchema.infer

export const RestoreDBClusterFromSnapshotMessageSchema = type({
  'AvailabilityZones?': type(AvailabilityZonesSchema).and(
    type('unknown').describe(
      'Provides the list of EC2 Availability Zones that instances in the restored DB cluster can be created in.',
    ),
  ),
  DBClusterIdentifier: type(StringSchema).and(
    type('unknown').describe(
      "<p>The name of the DB cluster to create from the DB snapshot or DB cluster snapshot. This parameter isn't case-sensitive.</p> <p>Constraints:</p> <ul> <li> <p>Must contain from 1 to 63 letters, numbers, or hyphens</p> </li> <li> <p>First character must be a letter</p> </li> <li> <p>Cannot end with a hyphen or contain two consecutive hyphens</p> </li> </ul> <p>Example: <code>my-snapshot-id</code> </p>",
    ),
  ),
  SnapshotIdentifier: type(StringSchema).and(
    type('unknown').describe(
      '<p>The identifier for the DB snapshot or DB cluster snapshot to restore from.</p> <p>You can use either the name or the Amazon Resource Name (ARN) to specify a DB cluster snapshot. However, you can use only the ARN to specify a DB snapshot.</p> <p>Constraints:</p> <ul> <li> <p>Must match the identifier of an existing Snapshot.</p> </li> </ul>',
    ),
  ),
  Engine: type(StringSchema).and(
    type('unknown').describe(
      '<p>The database engine to use for the new DB cluster.</p> <p>Default: The same as source</p> <p>Constraint: Must be compatible with the engine of the source</p>',
    ),
  ),
  'EngineVersion?': type(StringSchema).and(
    type('unknown').describe('The version of the database engine to use for the new DB cluster.'),
  ),
  'Port?': type(IntegerOptionalSchema).and(
    type('unknown').describe(
      '<p>The port number on which the new DB cluster accepts connections.</p> <p>Constraints: Value must be <code>1150-65535</code> </p> <p>Default: The same port as the original DB cluster.</p>',
    ),
  ),
  'DBSubnetGroupName?': type(StringSchema).and(
    type('unknown').describe(
      '<p>The name of the DB subnet group to use for the new DB cluster.</p> <p>Constraints: If supplied, must match the name of an existing DBSubnetGroup.</p> <p>Example: <code>mySubnetgroup</code> </p>',
    ),
  ),
  'DatabaseName?': type(StringSchema).and(type('unknown').describe('Not supported.')),
  'OptionGroupName?': type(StringSchema).and(
    type('unknown').describe(' <i>(Not supported by Neptune)</i> '),
  ),
  'VpcSecurityGroupIds?': type(VpcSecurityGroupIdListSchema).and(
    type('unknown').describe(
      'A list of VPC security groups that the new DB cluster will belong to.',
    ),
  ),
  'Tags?': type(TagListSchema).and(
    type('unknown').describe('The tags to be assigned to the restored DB cluster.'),
  ),
  'KmsKeyId?': type(StringSchema).and(
    type('unknown').describe(
      '<p>The Amazon KMS key identifier to use when restoring an encrypted DB cluster from a DB snapshot or DB cluster snapshot.</p> <p>The KMS key identifier is the Amazon Resource Name (ARN) for the KMS encryption key. If you are restoring a DB cluster with the same Amazon account that owns the KMS encryption key used to encrypt the new DB cluster, then you can use the KMS key alias instead of the ARN for the KMS encryption key.</p> <p>If you do not specify a value for the <code>KmsKeyId</code> parameter, then the following will occur:</p> <ul> <li> <p>If the DB snapshot or DB cluster snapshot in <code>SnapshotIdentifier</code> is encrypted, then the restored DB cluster is encrypted using the KMS key that was used to encrypt the DB snapshot or DB cluster snapshot.</p> </li> <li> <p>If the DB snapshot or DB cluster snapshot in <code>SnapshotIdentifier</code> is not encrypted, then the restored DB cluster is not encrypted.</p> </li> </ul>',
    ),
  ),
  'EnableIAMDatabaseAuthentication?': type(BooleanOptionalSchema).and(
    type('unknown').describe(
      '<p>True to enable mapping of Amazon Identity and Access Management (IAM) accounts to database accounts, and otherwise false.</p> <p>Default: <code>false</code> </p>',
    ),
  ),
  'EnableCloudwatchLogsExports?': type(LogTypeListSchema).and(
    type('unknown').describe(
      'The list of logs that the restored DB cluster is to export to Amazon CloudWatch Logs.',
    ),
  ),
  'DBClusterParameterGroupName?': type(StringSchema).and(
    type('unknown').describe(
      '<p>The name of the DB cluster parameter group to associate with the new DB cluster.</p> <p>Constraints:</p> <ul> <li> <p>If supplied, must match the name of an existing DBClusterParameterGroup.</p> </li> </ul>',
    ),
  ),
  'DeletionProtection?': type(BooleanOptionalSchema).and(
    type('unknown').describe(
      "A value that indicates whether the DB cluster has deletion protection enabled. The database can't be deleted when deletion protection is enabled. By default, deletion protection is disabled. ",
    ),
  ),
  'CopyTagsToSnapshot?': type(BooleanOptionalSchema).and(
    type('unknown').describe(
      ' <i>If set to <code>true</code>, tags are copied to any snapshot of the restored DB cluster that is created.</i> ',
    ),
  ),
  'ServerlessV2ScalingConfiguration?': ServerlessV2ScalingConfigurationSchema,
})

export type RestoreDBClusterFromSnapshotMessage =
  typeof RestoreDBClusterFromSnapshotMessageSchema.infer

export const RestoreDBClusterToPointInTimeMessageSchema = type({
  DBClusterIdentifier: type(StringSchema).and(
    type('unknown').describe(
      '<p>The name of the new DB cluster to be created.</p> <p>Constraints:</p> <ul> <li> <p>Must contain from 1 to 63 letters, numbers, or hyphens</p> </li> <li> <p>First character must be a letter</p> </li> <li> <p>Cannot end with a hyphen or contain two consecutive hyphens</p> </li> </ul>',
    ),
  ),
  'RestoreType?': type(StringSchema).and(
    type('unknown').describe(
      "<p>The type of restore to be performed. You can specify one of the following values:</p> <ul> <li> <p> <code>full-copy</code> - The new DB cluster is restored as a full copy of the source DB cluster.</p> </li> <li> <p> <code>copy-on-write</code> - The new DB cluster is restored as a clone of the source DB cluster.</p> </li> </ul> <p>If you don't specify a <code>RestoreType</code> value, then the new DB cluster is restored as a full copy of the source DB cluster.</p>",
    ),
  ),
  SourceDBClusterIdentifier: type(StringSchema).and(
    type('unknown').describe(
      '<p>The identifier of the source DB cluster from which to restore.</p> <p>Constraints:</p> <ul> <li> <p>Must match the identifier of an existing DBCluster.</p> </li> </ul>',
    ),
  ),
  'RestoreToTime?': type(TStampSchema).and(
    type('unknown').describe(
      '<p>The date and time to restore the DB cluster to.</p> <p>Valid Values: Value must be a time in Universal Coordinated Time (UTC) format</p> <p>Constraints:</p> <ul> <li> <p>Must be before the latest restorable time for the DB instance</p> </li> <li> <p>Must be specified if <code>UseLatestRestorableTime</code> parameter is not provided</p> </li> <li> <p>Cannot be specified if <code>UseLatestRestorableTime</code> parameter is true</p> </li> <li> <p>Cannot be specified if <code>RestoreType</code> parameter is <code>copy-on-write</code> </p> </li> </ul> <p>Example: <code>2015-03-07T23:45:00Z</code> </p>',
    ),
  ),
  'UseLatestRestorableTime?': type(BooleanSchema).and(
    type('unknown').describe(
      '<p>A value that is set to <code>true</code> to restore the DB cluster to the latest restorable backup time, and <code>false</code> otherwise.</p> <p>Default: <code>false</code> </p> <p>Constraints: Cannot be specified if <code>RestoreToTime</code> parameter is provided.</p>',
    ),
  ),
  'Port?': type(IntegerOptionalSchema).and(
    type('unknown').describe(
      '<p>The port number on which the new DB cluster accepts connections.</p> <p>Constraints: Value must be <code>1150-65535</code> </p> <p>Default: The same port as the original DB cluster.</p>',
    ),
  ),
  'DBSubnetGroupName?': type(StringSchema).and(
    type('unknown').describe(
      '<p>The DB subnet group name to use for the new DB cluster.</p> <p>Constraints: If supplied, must match the name of an existing DBSubnetGroup.</p> <p>Example: <code>mySubnetgroup</code> </p>',
    ),
  ),
  'OptionGroupName?': type(StringSchema).and(
    type('unknown').describe(' <i>(Not supported by Neptune)</i> '),
  ),
  'VpcSecurityGroupIds?': type(VpcSecurityGroupIdListSchema).and(
    type('unknown').describe('A list of VPC security groups that the new DB cluster belongs to.'),
  ),
  'Tags?': type(TagListSchema).and(
    type('unknown').describe('The tags to be applied to the restored DB cluster.'),
  ),
  'KmsKeyId?': type(StringSchema).and(
    type('unknown').describe(
      '<p>The Amazon KMS key identifier to use when restoring an encrypted DB cluster from an encrypted DB cluster.</p> <p>The KMS key identifier is the Amazon Resource Name (ARN) for the KMS encryption key. If you are restoring a DB cluster with the same Amazon account that owns the KMS encryption key used to encrypt the new DB cluster, then you can use the KMS key alias instead of the ARN for the KMS encryption key.</p> <p>You can restore to a new DB cluster and encrypt the new DB cluster with a KMS key that is different than the KMS key used to encrypt the source DB cluster. The new DB cluster is encrypted with the KMS key identified by the <code>KmsKeyId</code> parameter.</p> <p>If you do not specify a value for the <code>KmsKeyId</code> parameter, then the following will occur:</p> <ul> <li> <p>If the DB cluster is encrypted, then the restored DB cluster is encrypted using the KMS key that was used to encrypt the source DB cluster.</p> </li> <li> <p>If the DB cluster is not encrypted, then the restored DB cluster is not encrypted.</p> </li> </ul> <p>If <code>DBClusterIdentifier</code> refers to a DB cluster that is not encrypted, then the restore request is rejected.</p>',
    ),
  ),
  'EnableIAMDatabaseAuthentication?': type(BooleanOptionalSchema).and(
    type('unknown').describe(
      '<p>True to enable mapping of Amazon Identity and Access Management (IAM) accounts to database accounts, and otherwise false.</p> <p>Default: <code>false</code> </p>',
    ),
  ),
  'EnableCloudwatchLogsExports?': type(LogTypeListSchema).and(
    type('unknown').describe(
      'The list of logs that the restored DB cluster is to export to CloudWatch Logs.',
    ),
  ),
  'DBClusterParameterGroupName?': type(StringSchema).and(
    type('unknown').describe(
      '<p>The name of the DB cluster parameter group to associate with the new DB cluster.</p> <p>Constraints:</p> <ul> <li> <p>If supplied, must match the name of an existing DBClusterParameterGroup.</p> </li> </ul>',
    ),
  ),
  'DeletionProtection?': type(BooleanOptionalSchema).and(
    type('unknown').describe(
      "A value that indicates whether the DB cluster has deletion protection enabled. The database can't be deleted when deletion protection is enabled. By default, deletion protection is disabled. ",
    ),
  ),
  'ServerlessV2ScalingConfiguration?': ServerlessV2ScalingConfigurationSchema,
})

export type RestoreDBClusterToPointInTimeMessage =
  typeof RestoreDBClusterToPointInTimeMessageSchema.infer

export const StartDBClusterMessageSchema = type({
  DBClusterIdentifier: type(StringSchema).and(
    type('unknown').describe(
      'The DB cluster identifier of the Neptune DB cluster to be started. This parameter is stored as a lowercase string.',
    ),
  ),
})

export type StartDBClusterMessage = typeof StartDBClusterMessageSchema.infer

export const StopDBClusterMessageSchema = type({
  DBClusterIdentifier: type(StringSchema).and(
    type('unknown').describe(
      'The DB cluster identifier of the Neptune DB cluster to be stopped. This parameter is stored as a lowercase string.',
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

export const getActionAddRoleToDBClusterHandler = defineHandler({
  query: {
    '~standard': type({
      DBClusterIdentifier: 'string',
      RoleArn: 'string',
      'FeatureName?': 'string',
      Action: "'AddRoleToDBCluster'",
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

export const postActionAddRoleToDBClusterHandler = defineHandler({
  query: {
    '~standard': type({ Action: "'AddRoleToDBCluster'", Version: "'2014-10-31'" })['~standard'],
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

export const getActionCopyDBParameterGroupHandler = defineHandler({
  query: {
    '~standard': type({
      SourceDBParameterGroupIdentifier: 'string',
      TargetDBParameterGroupIdentifier: 'string',
      TargetDBParameterGroupDescription: 'string',
      'Tags?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type(TagSchema).and('unknown')).array(),
      ),
      Action: "'CopyDBParameterGroup'",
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

export const postActionCopyDBParameterGroupHandler = defineHandler({
  query: {
    '~standard': type({ Action: "'CopyDBParameterGroup'", Version: "'2014-10-31'" })['~standard'],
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
      'CharacterSetName?': 'string',
      'CopyTagsToSnapshot?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'DatabaseName?': 'string',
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
      'OptionGroupName?': 'string',
      'PreferredBackupWindow?': 'string',
      'PreferredMaintenanceWindow?': 'string',
      'ReplicationSourceIdentifier?': 'string',
      'Tags?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type(TagSchema).and('unknown')).array(),
      ),
      'StorageEncrypted?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'KmsKeyId?': 'string',
      'PreSignedUrl?': 'string',
      'EnableIAMDatabaseAuthentication?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'EnableCloudwatchLogsExports?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(StringSchema).array(),
      ),
      'DeletionProtection?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'ServerlessV2ScalingConfiguration?': type({
        'MinCapacity?': type(
          type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          }),
        ).and(
          type('unknown').describe(
            'The minimum number of Neptune capacity units (NCUs) for a DB instance in a Neptune Serverless cluster. You can specify NCU values in half-step increments, such as 8, 8.5, 9, and so on.',
          ),
        ),
        'MaxCapacity?': type(
          type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          }),
        ).and(
          type('unknown').describe(
            'The maximum number of Neptune capacity units (NCUs) for a DB instance in a Neptune Serverless cluster. You can specify NCU values in half-step increments, such as 40, 40.5, 41, and so on.',
          ),
        ),
      }).describe(
        '<p>Contains the scaling configuration of a Neptune Serverless DB cluster.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/neptune/latest/userguide/neptune-serverless-using.html">Using Amazon Neptune Serverless</a> in the <i>Amazon Neptune User Guide</i>.</p>',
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

export const getActionCreateDBClusterEndpointHandler = defineHandler({
  query: {
    '~standard': type({
      DBClusterIdentifier: 'string',
      DBClusterEndpointIdentifier: 'string',
      EndpointType: 'string',
      'StaticMembers?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(StringSchema).array(),
      ),
      'ExcludedMembers?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(StringSchema).array(),
      ),
      'Tags?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type(TagSchema).and('unknown')).array(),
      ),
      Action: "'CreateDBClusterEndpoint'",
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

export const postActionCreateDBClusterEndpointHandler = defineHandler({
  query: {
    '~standard': type({ Action: "'CreateDBClusterEndpoint'", Version: "'2014-10-31'" })[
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
      'DBName?': 'string',
      DBInstanceIdentifier: 'string',
      'AllocatedStorage?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      DBInstanceClass: 'string',
      Engine: 'string',
      'MasterUsername?': 'string',
      'MasterUserPassword?': 'string',
      'DBSecurityGroups?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type(StringSchema).and('unknown')).array(),
      ),
      'VpcSecurityGroupIds?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type(StringSchema).and('unknown')).array(),
      ),
      'AvailabilityZone?': 'string',
      'DBSubnetGroupName?': 'string',
      'PreferredMaintenanceWindow?': 'string',
      'DBParameterGroupName?': 'string',
      'BackupRetentionPeriod?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'PreferredBackupWindow?': 'string',
      'Port?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'MultiAZ?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'EngineVersion?': 'string',
      'AutoMinorVersionUpgrade?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'LicenseModel?': 'string',
      'Iops?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'OptionGroupName?': 'string',
      'CharacterSetName?': 'string',
      'PubliclyAccessible?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'Tags?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type(TagSchema).and('unknown')).array(),
      ),
      DBClusterIdentifier: 'string',
      'StorageType?': 'string',
      'TdeCredentialArn?': 'string',
      'TdeCredentialPassword?': 'string',
      'StorageEncrypted?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'KmsKeyId?': 'string',
      'Domain?': 'string',
      'CopyTagsToSnapshot?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'MonitoringInterval?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'MonitoringRoleArn?': 'string',
      'DomainIAMRoleName?': 'string',
      'PromotionTier?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'Timezone?': 'string',
      'EnableIAMDatabaseAuthentication?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'EnablePerformanceInsights?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'PerformanceInsightsKMSKeyId?': 'string',
      'EnableCloudwatchLogsExports?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(StringSchema).array(),
      ),
      'DeletionProtection?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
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

export const getActionCreateDBParameterGroupHandler = defineHandler({
  query: {
    '~standard': type({
      DBParameterGroupName: 'string',
      DBParameterGroupFamily: 'string',
      Description: 'string',
      'Tags?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type(TagSchema).and('unknown')).array(),
      ),
      Action: "'CreateDBParameterGroup'",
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

export const postActionCreateDBParameterGroupHandler = defineHandler({
  query: {
    '~standard': type({ Action: "'CreateDBParameterGroup'", Version: "'2014-10-31'" })['~standard'],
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

export const getActionDeleteDBClusterEndpointHandler = defineHandler({
  query: {
    '~standard': type({
      DBClusterEndpointIdentifier: 'string',
      Action: "'DeleteDBClusterEndpoint'",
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

export const postActionDeleteDBClusterEndpointHandler = defineHandler({
  query: {
    '~standard': type({ Action: "'DeleteDBClusterEndpoint'", Version: "'2014-10-31'" })[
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
      'SkipFinalSnapshot?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'FinalDBSnapshotIdentifier?': 'string',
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

export const getActionDeleteDBParameterGroupHandler = defineHandler({
  query: {
    '~standard': type({
      DBParameterGroupName: 'string',
      Action: "'DeleteDBParameterGroup'",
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

export const postActionDeleteDBParameterGroupHandler = defineHandler({
  query: {
    '~standard': type({ Action: "'DeleteDBParameterGroup'", Version: "'2014-10-31'" })['~standard'],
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

export const getActionDescribeDBClusterEndpointsHandler = defineHandler({
  query: {
    '~standard': type({
      'DBClusterIdentifier?': 'string',
      'DBClusterEndpointIdentifier?': 'string',
      'Filters?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type(
            type({
              Name: type(StringSchema).and(
                type('unknown').describe('This parameter is not currently supported.'),
              ),
              Values: type(
                type('unknown').pipe(
                  (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                  type(type(StringSchema).and('unknown')).array(),
                ),
              ).and(type('unknown').describe('This parameter is not currently supported.')),
            }).describe('This type is not currently supported.'),
          ).and('unknown'),
        ).array(),
      ),
      'MaxRecords?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'Marker?': 'string',
      Action: "'DescribeDBClusterEndpoints'",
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

export const postActionDescribeDBClusterEndpointsHandler = defineHandler({
  query: {
    '~standard': type({
      'MaxRecords?': 'string',
      'Marker?': 'string',
      Action: "'DescribeDBClusterEndpoints'",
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
                type('unknown').describe('This parameter is not currently supported.'),
              ),
              Values: type(
                type('unknown').pipe(
                  (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                  type(type(StringSchema).and('unknown')).array(),
                ),
              ).and(type('unknown').describe('This parameter is not currently supported.')),
            }).describe('This type is not currently supported.'),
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
                type('unknown').describe('This parameter is not currently supported.'),
              ),
              Values: type(
                type('unknown').pipe(
                  (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                  type(type(StringSchema).and('unknown')).array(),
                ),
              ).and(type('unknown').describe('This parameter is not currently supported.')),
            }).describe('This type is not currently supported.'),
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
                type('unknown').describe('This parameter is not currently supported.'),
              ),
              Values: type(
                type('unknown').pipe(
                  (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                  type(type(StringSchema).and('unknown')).array(),
                ),
              ).and(type('unknown').describe('This parameter is not currently supported.')),
            }).describe('This type is not currently supported.'),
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
                type('unknown').describe('This parameter is not currently supported.'),
              ),
              Values: type(
                type('unknown').pipe(
                  (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                  type(type(StringSchema).and('unknown')).array(),
                ),
              ).and(type('unknown').describe('This parameter is not currently supported.')),
            }).describe('This type is not currently supported.'),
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
                type('unknown').describe('This parameter is not currently supported.'),
              ),
              Values: type(
                type('unknown').pipe(
                  (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                  type(type(StringSchema).and('unknown')).array(),
                ),
              ).and(type('unknown').describe('This parameter is not currently supported.')),
            }).describe('This type is not currently supported.'),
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
                type('unknown').describe('This parameter is not currently supported.'),
              ),
              Values: type(
                type('unknown').pipe(
                  (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                  type(type(StringSchema).and('unknown')).array(),
                ),
              ).and(type('unknown').describe('This parameter is not currently supported.')),
            }).describe('This type is not currently supported.'),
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

export const getActionDescribeDBParameterGroupsHandler = defineHandler({
  query: {
    '~standard': type({
      'DBParameterGroupName?': 'string',
      'Filters?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type(
            type({
              Name: type(StringSchema).and(
                type('unknown').describe('This parameter is not currently supported.'),
              ),
              Values: type(
                type('unknown').pipe(
                  (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                  type(type(StringSchema).and('unknown')).array(),
                ),
              ).and(type('unknown').describe('This parameter is not currently supported.')),
            }).describe('This type is not currently supported.'),
          ).and('unknown'),
        ).array(),
      ),
      'MaxRecords?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'Marker?': 'string',
      Action: "'DescribeDBParameterGroups'",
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

export const postActionDescribeDBParameterGroupsHandler = defineHandler({
  query: {
    '~standard': type({
      'MaxRecords?': 'string',
      'Marker?': 'string',
      Action: "'DescribeDBParameterGroups'",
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

export const getActionDescribeDBParametersHandler = defineHandler({
  query: {
    '~standard': type({
      DBParameterGroupName: 'string',
      'Source?': 'string',
      'Filters?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type(
            type({
              Name: type(StringSchema).and(
                type('unknown').describe('This parameter is not currently supported.'),
              ),
              Values: type(
                type('unknown').pipe(
                  (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                  type(type(StringSchema).and('unknown')).array(),
                ),
              ).and(type('unknown').describe('This parameter is not currently supported.')),
            }).describe('This type is not currently supported.'),
          ).and('unknown'),
        ).array(),
      ),
      'MaxRecords?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'Marker?': 'string',
      Action: "'DescribeDBParameters'",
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

export const postActionDescribeDBParametersHandler = defineHandler({
  query: {
    '~standard': type({
      'MaxRecords?': 'string',
      'Marker?': 'string',
      Action: "'DescribeDBParameters'",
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
                type('unknown').describe('This parameter is not currently supported.'),
              ),
              Values: type(
                type('unknown').pipe(
                  (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                  type(type(StringSchema).and('unknown')).array(),
                ),
              ).and(type('unknown').describe('This parameter is not currently supported.')),
            }).describe('This type is not currently supported.'),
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
                type('unknown').describe('This parameter is not currently supported.'),
              ),
              Values: type(
                type('unknown').pipe(
                  (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                  type(type(StringSchema).and('unknown')).array(),
                ),
              ).and(type('unknown').describe('This parameter is not currently supported.')),
            }).describe('This type is not currently supported.'),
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

export const getActionDescribeEngineDefaultParametersHandler = defineHandler({
  query: {
    '~standard': type({
      DBParameterGroupFamily: 'string',
      'Filters?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type(
            type({
              Name: type(StringSchema).and(
                type('unknown').describe('This parameter is not currently supported.'),
              ),
              Values: type(
                type('unknown').pipe(
                  (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                  type(type(StringSchema).and('unknown')).array(),
                ),
              ).and(type('unknown').describe('This parameter is not currently supported.')),
            }).describe('This type is not currently supported.'),
          ).and('unknown'),
        ).array(),
      ),
      'MaxRecords?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'Marker?': 'string',
      Action: "'DescribeEngineDefaultParameters'",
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

export const postActionDescribeEngineDefaultParametersHandler = defineHandler({
  query: {
    '~standard': type({
      'MaxRecords?': 'string',
      'Marker?': 'string',
      Action: "'DescribeEngineDefaultParameters'",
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
                type('unknown').describe('This parameter is not currently supported.'),
              ),
              Values: type(
                type('unknown').pipe(
                  (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                  type(type(StringSchema).and('unknown')).array(),
                ),
              ).and(type('unknown').describe('This parameter is not currently supported.')),
            }).describe('This type is not currently supported.'),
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
                type('unknown').describe('This parameter is not currently supported.'),
              ),
              Values: type(
                type('unknown').pipe(
                  (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                  type(type(StringSchema).and('unknown')).array(),
                ),
              ).and(type('unknown').describe('This parameter is not currently supported.')),
            }).describe('This type is not currently supported.'),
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
                type('unknown').describe('This parameter is not currently supported.'),
              ),
              Values: type(
                type('unknown').pipe(
                  (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                  type(type(StringSchema).and('unknown')).array(),
                ),
              ).and(type('unknown').describe('This parameter is not currently supported.')),
            }).describe('This type is not currently supported.'),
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
                type('unknown').describe('This parameter is not currently supported.'),
              ),
              Values: type(
                type('unknown').pipe(
                  (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                  type(type(StringSchema).and('unknown')).array(),
                ),
              ).and(type('unknown').describe('This parameter is not currently supported.')),
            }).describe('This type is not currently supported.'),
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
                type('unknown').describe('This parameter is not currently supported.'),
              ),
              Values: type(
                type('unknown').pipe(
                  (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                  type(type(StringSchema).and('unknown')).array(),
                ),
              ).and(type('unknown').describe('This parameter is not currently supported.')),
            }).describe('This type is not currently supported.'),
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

export const getActionDescribeValidDBInstanceModificationsHandler = defineHandler({
  query: {
    '~standard': type({
      DBInstanceIdentifier: 'string',
      Action: "'DescribeValidDBInstanceModifications'",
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

export const postActionDescribeValidDBInstanceModificationsHandler = defineHandler({
  query: {
    '~standard': type({
      Action: "'DescribeValidDBInstanceModifications'",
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

export const getActionFailoverGlobalClusterHandler = defineHandler({
  query: {
    '~standard': type({
      GlobalClusterIdentifier: type('string')
        .and(/[A-Za-z][0-9A-Za-z-:._]*/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
      TargetDbClusterIdentifier: 'string',
      Action: "'FailoverGlobalCluster'",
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

export const postActionFailoverGlobalClusterHandler = defineHandler({
  query: {
    '~standard': type({ Action: "'FailoverGlobalCluster'", Version: "'2014-10-31'" })['~standard'],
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
                type('unknown').describe('This parameter is not currently supported.'),
              ),
              Values: type(
                type('unknown').pipe(
                  (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                  type(type(StringSchema).and('unknown')).array(),
                ),
              ).and(type('unknown').describe('This parameter is not currently supported.')),
            }).describe('This type is not currently supported.'),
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
      'OptionGroupName?': 'string',
      'PreferredBackupWindow?': 'string',
      'PreferredMaintenanceWindow?': 'string',
      'EnableIAMDatabaseAuthentication?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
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
        '<p>The configuration setting for the log types to be enabled for export to CloudWatch Logs for a specific DB instance or DB cluster.</p> <p>The <code>EnableLogTypes</code> and <code>DisableLogTypes</code> arrays determine which logs will be exported (or not exported) to CloudWatch Logs.</p>',
      ),
      'EngineVersion?': 'string',
      'AllowMajorVersionUpgrade?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'DBInstanceParameterGroupName?': 'string',
      'DeletionProtection?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'CopyTagsToSnapshot?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'ServerlessV2ScalingConfiguration?': type({
        'MinCapacity?': type(
          type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          }),
        ).and(
          type('unknown').describe(
            'The minimum number of Neptune capacity units (NCUs) for a DB instance in a Neptune Serverless cluster. You can specify NCU values in half-step increments, such as 8, 8.5, 9, and so on.',
          ),
        ),
        'MaxCapacity?': type(
          type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          }),
        ).and(
          type('unknown').describe(
            'The maximum number of Neptune capacity units (NCUs) for a DB instance in a Neptune Serverless cluster. You can specify NCU values in half-step increments, such as 40, 40.5, 41, and so on.',
          ),
        ),
      }).describe(
        '<p>Contains the scaling configuration of a Neptune Serverless DB cluster.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/neptune/latest/userguide/neptune-serverless-using.html">Using Amazon Neptune Serverless</a> in the <i>Amazon Neptune User Guide</i>.</p>',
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

export const getActionModifyDBClusterEndpointHandler = defineHandler({
  query: {
    '~standard': type({
      DBClusterEndpointIdentifier: 'string',
      'EndpointType?': 'string',
      'StaticMembers?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(StringSchema).array(),
      ),
      'ExcludedMembers?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(StringSchema).array(),
      ),
      Action: "'ModifyDBClusterEndpoint'",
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

export const postActionModifyDBClusterEndpointHandler = defineHandler({
  query: {
    '~standard': type({ Action: "'ModifyDBClusterEndpoint'", Version: "'2014-10-31'" })[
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
                type('unknown').describe('Specifies the engine specific parameters type.'),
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
                  ' Indicates whether (<code>true</code>) or not (<code>false</code>) the parameter can be modified. Some parameters have security or operational implications that prevent them from being changed.',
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
            }).describe('Specifies a parameter.'),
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
      'AllocatedStorage?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'DBInstanceClass?': 'string',
      'DBSubnetGroupName?': 'string',
      'DBSecurityGroups?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type(StringSchema).and('unknown')).array(),
      ),
      'VpcSecurityGroupIds?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type(StringSchema).and('unknown')).array(),
      ),
      'ApplyImmediately?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'MasterUserPassword?': 'string',
      'DBParameterGroupName?': 'string',
      'BackupRetentionPeriod?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'PreferredBackupWindow?': 'string',
      'PreferredMaintenanceWindow?': 'string',
      'MultiAZ?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'EngineVersion?': 'string',
      'AllowMajorVersionUpgrade?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'AutoMinorVersionUpgrade?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'LicenseModel?': 'string',
      'Iops?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'OptionGroupName?': 'string',
      'NewDBInstanceIdentifier?': 'string',
      'StorageType?': 'string',
      'TdeCredentialArn?': 'string',
      'TdeCredentialPassword?': 'string',
      'CACertificateIdentifier?': 'string',
      'Domain?': 'string',
      'CopyTagsToSnapshot?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'MonitoringInterval?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'DBPortNumber?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'PubliclyAccessible?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'MonitoringRoleArn?': 'string',
      'DomainIAMRoleName?': 'string',
      'PromotionTier?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'EnableIAMDatabaseAuthentication?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'EnablePerformanceInsights?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'PerformanceInsightsKMSKeyId?': 'string',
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
        '<p>The configuration setting for the log types to be enabled for export to CloudWatch Logs for a specific DB instance or DB cluster.</p> <p>The <code>EnableLogTypes</code> and <code>DisableLogTypes</code> arrays determine which logs will be exported (or not exported) to CloudWatch Logs.</p>',
      ),
      'DeletionProtection?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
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

export const getActionModifyDBParameterGroupHandler = defineHandler({
  query: {
    '~standard': type({
      DBParameterGroupName: 'string',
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
                type('unknown').describe('Specifies the engine specific parameters type.'),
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
                  ' Indicates whether (<code>true</code>) or not (<code>false</code>) the parameter can be modified. Some parameters have security or operational implications that prevent them from being changed.',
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
            }).describe('Specifies a parameter.'),
          ).and('unknown'),
        ).array(),
      ),
      Action: "'ModifyDBParameterGroup'",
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

export const postActionModifyDBParameterGroupHandler = defineHandler({
  query: {
    '~standard': type({ Action: "'ModifyDBParameterGroup'", Version: "'2014-10-31'" })['~standard'],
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
      'EngineVersion?': 'string',
      'AllowMajorVersionUpgrade?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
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

export const getActionPromoteReadReplicaDBClusterHandler = defineHandler({
  query: {
    '~standard': type({
      DBClusterIdentifier: 'string',
      Action: "'PromoteReadReplicaDBCluster'",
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

export const postActionPromoteReadReplicaDBClusterHandler = defineHandler({
  query: {
    '~standard': type({ Action: "'PromoteReadReplicaDBCluster'", Version: "'2014-10-31'" })[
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

export const getActionRemoveRoleFromDBClusterHandler = defineHandler({
  query: {
    '~standard': type({
      DBClusterIdentifier: 'string',
      RoleArn: 'string',
      'FeatureName?': 'string',
      Action: "'RemoveRoleFromDBCluster'",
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

export const postActionRemoveRoleFromDBClusterHandler = defineHandler({
  query: {
    '~standard': type({ Action: "'RemoveRoleFromDBCluster'", Version: "'2014-10-31'" })[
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
                type('unknown').describe('Specifies the engine specific parameters type.'),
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
                  ' Indicates whether (<code>true</code>) or not (<code>false</code>) the parameter can be modified. Some parameters have security or operational implications that prevent them from being changed.',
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
            }).describe('Specifies a parameter.'),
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

export const getActionResetDBParameterGroupHandler = defineHandler({
  query: {
    '~standard': type({
      DBParameterGroupName: 'string',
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
                type('unknown').describe('Specifies the engine specific parameters type.'),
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
                  ' Indicates whether (<code>true</code>) or not (<code>false</code>) the parameter can be modified. Some parameters have security or operational implications that prevent them from being changed.',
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
            }).describe('Specifies a parameter.'),
          ).and('unknown'),
        ).array(),
      ),
      Action: "'ResetDBParameterGroup'",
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

export const postActionResetDBParameterGroupHandler = defineHandler({
  query: {
    '~standard': type({ Action: "'ResetDBParameterGroup'", Version: "'2014-10-31'" })['~standard'],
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
      'DatabaseName?': 'string',
      'OptionGroupName?': 'string',
      'VpcSecurityGroupIds?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type(StringSchema).and('unknown')).array(),
      ),
      'Tags?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type(TagSchema).and('unknown')).array(),
      ),
      'KmsKeyId?': 'string',
      'EnableIAMDatabaseAuthentication?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'EnableCloudwatchLogsExports?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(StringSchema).array(),
      ),
      'DBClusterParameterGroupName?': 'string',
      'DeletionProtection?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'CopyTagsToSnapshot?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'ServerlessV2ScalingConfiguration?': type({
        'MinCapacity?': type(
          type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          }),
        ).and(
          type('unknown').describe(
            'The minimum number of Neptune capacity units (NCUs) for a DB instance in a Neptune Serverless cluster. You can specify NCU values in half-step increments, such as 8, 8.5, 9, and so on.',
          ),
        ),
        'MaxCapacity?': type(
          type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          }),
        ).and(
          type('unknown').describe(
            'The maximum number of Neptune capacity units (NCUs) for a DB instance in a Neptune Serverless cluster. You can specify NCU values in half-step increments, such as 40, 40.5, 41, and so on.',
          ),
        ),
      }).describe(
        '<p>Contains the scaling configuration of a Neptune Serverless DB cluster.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/neptune/latest/userguide/neptune-serverless-using.html">Using Amazon Neptune Serverless</a> in the <i>Amazon Neptune User Guide</i>.</p>',
      ),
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
      'OptionGroupName?': 'string',
      'VpcSecurityGroupIds?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type(StringSchema).and('unknown')).array(),
      ),
      'Tags?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type(TagSchema).and('unknown')).array(),
      ),
      'KmsKeyId?': 'string',
      'EnableIAMDatabaseAuthentication?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'EnableCloudwatchLogsExports?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(StringSchema).array(),
      ),
      'DBClusterParameterGroupName?': 'string',
      'DeletionProtection?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'ServerlessV2ScalingConfiguration?': type({
        'MinCapacity?': type(
          type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          }),
        ).and(
          type('unknown').describe(
            'The minimum number of Neptune capacity units (NCUs) for a DB instance in a Neptune Serverless cluster. You can specify NCU values in half-step increments, such as 8, 8.5, 9, and so on.',
          ),
        ),
        'MaxCapacity?': type(
          type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          }),
        ).and(
          type('unknown').describe(
            'The maximum number of Neptune capacity units (NCUs) for a DB instance in a Neptune Serverless cluster. You can specify NCU values in half-step increments, such as 40, 40.5, 41, and so on.',
          ),
        ),
      }).describe(
        '<p>Contains the scaling configuration of a Neptune Serverless DB cluster.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/neptune/latest/userguide/neptune-serverless-using.html">Using Amazon Neptune Serverless</a> in the <i>Amazon Neptune User Guide</i>.</p>',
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
